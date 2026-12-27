import {
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { IconComponent } from '../shared/icon.component';

type LaneId = 'request' | 'stream' | 'channel' | 'action';

interface TimelineEvent {
  id: number;
  lane: LaneId;
  bornAt: number;
  size: number;
  top: number;
  payload: number;
}

interface RenderedEvent {
  id: number;
  left: string;
  top: string;
  size: string;
  opacity: string;
}

interface TimelineLane {
  id: LaneId;
  className: string;
  label: string;
  caption: string;
}

const WINDOW_MS = 60_000;
const AXIS = ['-1:00', '-0:45', '-0:30', '-0:15', '0:00'];

@Component({
  selector: 'app-execution-timeline',
  imports: [IconComponent],
  template: `
    <div class="execution-window" aria-label="Illustrative execution timeline">
      <div class="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
        <div class="flex items-center gap-3">
          <span class="text-sm font-semibold">Execution timeline</span>
          <span class="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-accent">
            <app-icon name="radio" [size]="11" />
            Illustrative
          </span>
        </div>
        <button
          type="button"
          class="rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          [attr.aria-label]="paused() ? 'Play timeline animation' : 'Pause timeline animation'"
          (click)="togglePaused()"
        >
          <app-icon [name]="paused() ? 'play' : 'pause'" [size]="14" />
        </button>
      </div>

      <div class="timeline-body">
        @for (lane of lanes; track lane.id) {
          <div class="timeline-lane {{ lane.className }}">
            <div class="timeline-label">
              <span>{{ lane.label }}</span>
              <span class="mt-1 hidden font-sans text-[10px] text-muted-foreground lg:block">
                {{ lane.caption }}
              </span>
            </div>
            <div class="timeline-track" aria-hidden="true">
              <span class="timeline-now"></span>
              @for (event of rendered()[lane.id]; track event.id) {
                <span
                  class="execution-dot"
                  [style.left]="event.left"
                  [style.top]="event.top"
                  [style.width]="event.size"
                  [style.height]="event.size"
                  [style.opacity]="event.opacity"
                ></span>
              }
            </div>
          </div>
        }

        <div class="timeline-axis font-mono text-[10px] text-muted-foreground">
          @for (label of axis; track label) {
            <span [class.text-primary]="label === '0:00'">{{ label }}</span>
          }
        </div>
      </div>

      <div
        class="flex flex-wrap justify-between gap-2 border-t border-border px-5 py-3 font-mono text-[10px] text-muted-foreground"
      >
        <span>PAST ← NOW · FOUR INTERACTION PATTERNS</span>
        <span>Dot size shows communication volume — illustrative</span>
      </div>
    </div>
  `,
})
export class ExecutionTimelineComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private nextId = 1;
  private frame = 0;
  private pauseStartedAt: number | null = null;
  private pausedAccumulated = 0;
  private lastSpawn: Record<LaneId, number> = {
    request: 0,
    stream: 0,
    channel: 0,
    action: 0,
  };

  readonly paused = signal(false);
  readonly axis = AXIS;
  readonly lanes: TimelineLane[] = [
    { id: 'request', className: 'timeline-request', label: 'RR', caption: 'Request / Response' },
    { id: 'stream', className: 'timeline-stream', label: 'Stream', caption: 'Continuous updates' },
    { id: 'channel', className: 'timeline-channel', label: 'Channel', caption: 'Interactive communication' },
    { id: 'action', className: 'timeline-action', label: 'FF', caption: 'Fire & Forget' },
  ];

  private readonly events = signal<TimelineEvent[]>([]);
  private readonly clock = signal(Date.now());

  readonly rendered = computed(() => {
    const now = this.clock();
    const grouped: Record<LaneId, RenderedEvent[]> = {
      request: [],
      stream: [],
      channel: [],
      action: [],
    };

    for (const event of this.events()) {
      const age = now - event.bornAt;
      if (age < 0 || age > WINDOW_MS) {
        continue;
      }

      const freshness = 1 - age / WINDOW_MS;
      grouped[event.lane].push({
        id: event.id,
        left: `${Math.min(98, Math.max(2, freshness * 100)).toFixed(2)}%`,
        top: `${event.top}%`,
        size: `${event.size}px`,
        opacity: (0.28 + event.payload * 0.42 + freshness * 0.3).toFixed(2),
      });
    }

    return grouped;
  });

  ngOnInit(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.seedHistory(this.now());

    if (reduceMotion) {
      this.clock.set(this.now());
      return;
    }

    const tick = () => {
      const now = this.now();
      this.clock.set(now);
      if (!this.paused()) {
        this.spawnDue(now);
        this.prune(now);
      }
      this.frame = requestAnimationFrame(tick);
    };

    this.frame = requestAnimationFrame(tick);
    this.destroyRef.onDestroy(() => cancelAnimationFrame(this.frame));
  }

  togglePaused(): void {
    if (this.paused()) {
      if (this.pauseStartedAt !== null) {
        this.pausedAccumulated += Date.now() - this.pauseStartedAt;
      }
      this.pauseStartedAt = null;
      this.paused.set(false);
      return;
    }

    this.pauseStartedAt = Date.now();
    this.paused.set(true);
  }

  private now(): number {
    const frozen = this.pauseStartedAt ?? Date.now();
    return frozen - this.pausedAccumulated;
  }

  private seedHistory(now: number): void {
    const seeded: TimelineEvent[] = [];
    for (let age = WINDOW_MS; age >= 0; age -= 180) {
      const bornAt = now - age;
      for (const lane of this.lanes) {
        if (this.shouldSpawn(lane.id, bornAt, true)) {
          seeded.push(this.createEvent(lane.id, bornAt));
        }
      }
    }
    this.events.set(seeded);
  }

  private spawnDue(now: number): void {
    const spawned: TimelineEvent[] = [];
    for (const lane of this.lanes) {
      if (this.shouldSpawn(lane.id, now, false)) {
        spawned.push(this.createEvent(lane.id, now));
        this.lastSpawn[lane.id] = now;
      }
    }
    if (spawned.length > 0) {
      this.events.update((current) => [...current, ...spawned]);
    }
  }

  private prune(now: number): void {
    this.events.update((current) => current.filter((event) => now - event.bornAt <= WINDOW_MS));
  }

  private shouldSpawn(lane: LaneId, at: number, seeding: boolean): boolean {
    const elapsed = at - this.lastSpawn[lane];
    const gap = this.gapFor(lane);
    if (!seeding && elapsed < gap) {
      return false;
    }
    if (seeding && elapsed < gap) {
      return false;
    }
    this.lastSpawn[lane] = at;
    return true;
  }

  private gapFor(lane: LaneId): number {
    switch (lane) {
      case 'request':
        return 900 + Math.random() * 1400;
      case 'stream':
        return 280 + Math.random() * 420;
      case 'channel':
        return 700 + Math.random() * 1600;
      case 'action':
        return 1100 + Math.random() * 1800;
    }
  }

  private createEvent(lane: LaneId, bornAt: number): TimelineEvent {
    const payload = this.payloadFor(lane);
    return {
      id: this.nextId++,
      lane,
      bornAt,
      payload,
      size: 4 + payload * 8,
      top: 22 + Math.random() * 56,
    };
  }

  private payloadFor(lane: LaneId): number {
    switch (lane) {
      case 'request':
        return 0.35 + Math.random() * 0.65;
      case 'stream':
        return 0.15 + Math.random() * 0.45;
      case 'channel':
        return 0.25 + Math.random() * 0.6;
      case 'action':
        return 0.2 + Math.random() * 0.8;
    }
  }
}
