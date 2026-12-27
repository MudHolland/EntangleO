import { Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { ExecutionTimelineComponent } from './execution-timeline.component';

@Component({
  selector: 'app-hero',
  imports: [IconComponent, ExecutionTimelineComponent],
  template: `
    <section class="mesh-gradient relative overflow-hidden pb-16 pt-16 sm:pb-24 sm:pt-24">
      <div class="hero-grid pointer-events-none absolute inset-0" aria-hidden="true"></div>
      <div class="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow mb-6">
            <span class="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent"></span>
            Introducing EntangleO
          </p>
          <h1
            class="text-[clamp(3rem,6.5vw,5.8rem)] font-semibold leading-[1.05] tracking-[-0.055em]"
          >
            Execution. Visibility.<br />
            <span class="text-gradient-primary">Intelligence.</span>
          </h1>
          <p class="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A unified execution platform for applications, services and artificial intelligence.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <a class="primary-cta" href="#pioneers">
              Discover the Pioneers Release
              <app-icon name="arrow-up-right" [size]="16" />
            </a>
            <a class="secondary-cta" href="#platform">
              Explore the platform
              <app-icon name="arrow-down" [size]="15" />
            </a>
          </div>
        </div>

        <div class="mx-auto mt-14 max-w-4xl sm:mt-16">
          <div class="grid grid-cols-4 border-t border-border pb-6 pt-6">
            <a
              href="#capabilities"
              class="group flex flex-col items-center gap-2 rounded text-xs text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm"
            >
              <app-icon name="code-xml" [size]="21" class="text-primary" />
              <span class="transition-colors group-hover:text-primary">Connect</span>
            </a>
            <a
              href="#capabilities"
              class="group flex flex-col items-center gap-2 rounded text-xs text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm"
            >
              <app-icon name="cpu" [size]="21" class="text-primary" />
              <span class="transition-colors group-hover:text-primary">Execute</span>
            </a>
            <a
              href="#capabilities"
              class="group flex flex-col items-center gap-2 rounded text-xs text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm"
            >
              <app-icon name="database" [size]="21" class="text-accent" />
              <span class="transition-colors group-hover:text-primary">Preserve</span>
            </a>
            <a
              href="#capabilities"
              class="group flex flex-col items-center gap-2 rounded text-xs text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm"
            >
              <app-icon name="search" [size]="21" class="text-accent" />
              <span class="transition-colors group-hover:text-primary">Investigate</span>
            </a>
          </div>

          <app-execution-timeline />

          <p class="mt-7 text-center text-sm text-secondary-foreground">
            <span class="font-semibold text-foreground">See what your AI executes.</span>
            <span class="mt-1 block text-muted-foreground sm:ml-2 sm:mt-0 sm:inline">
              Beyond what your AI says it did.
            </span>
          </p>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {}
