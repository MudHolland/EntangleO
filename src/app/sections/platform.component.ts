import { Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-platform',
  imports: [IconComponent],
  template: `
    <section id="platform" class="section-space border-t border-border">
      <div
        class="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20"
      >
        <div>
          <p class="eyebrow mb-4">The infrastructure behind execution</p>
          <h2 class="section-title mb-7">
            What is<br />
            <span class="text-gradient-primary">EntangleO?</span>
          </h2>
          <div class="space-y-5 text-[15px] leading-[1.85] text-muted-foreground">
            <p>
              EntangleO (EO) is a software execution platform that helps developers and businesses
              coordinate digital operations, observe what happens and investigate what has happened.
            </p>
            <p>
              Whether connecting applications, business services or artificial intelligence, EO
              provides a common foundation through which these systems can interact.
            </p>
            <p>
              EO is not an AI model, a database or a business application. It is the execution
              infrastructure upon which such applications can operate.
            </p>
          </div>
          <p class="mt-8 border-l-2 border-accent pl-5 text-lg font-medium">
            One architecture.<br />
            <span class="text-muted-foreground">Infinite possibilities.</span>
          </p>
        </div>

        <div class="architecture-diagram" aria-label="EntangleO platform architecture">
          <div class="grid grid-cols-3 gap-2">
            <div
              class="flex flex-col items-center gap-3 rounded-lg border border-border bg-secondary/60 px-2 py-4 text-[11px] sm:text-xs"
            >
              <app-icon name="monitor" [size]="20" class="text-muted-foreground" />
              Applications
            </div>
            <div
              class="flex flex-col items-center gap-3 rounded-lg border border-border bg-secondary/60 px-2 py-4 text-[11px] sm:text-xs"
            >
              <app-icon name="server" [size]="20" class="text-muted-foreground" />
              Services
            </div>
            <div
              class="flex flex-col items-center gap-3 rounded-lg border border-border bg-secondary/60 px-2 py-4 text-[11px] sm:text-xs"
            >
              <app-icon name="brain-circuit" [size]="20" class="text-muted-foreground" />
              AI Agents
            </div>
          </div>

          <div class="architecture-join" aria-hidden="true"></div>

          <div class="architecture-node border-primary/40">
            <app-icon name="code-xml" [size]="21" class="mx-auto mb-2 text-primary" />
            <p class="eyebrow !text-[10px]">Connect</p>
            <h3 class="mt-1 text-lg font-semibold">EO SDK</h3>
            <p class="mt-2 text-xs text-muted-foreground">Bring your applications together.</p>
          </div>

          <div class="my-3 flex justify-center text-primary/60" aria-hidden="true">
            <app-icon name="arrow-down" [size]="18" />
          </div>

          <div class="architecture-node border-primary/40 bg-primary/5">
            <app-icon name="cpu" [size]="22" class="mx-auto mb-2 text-primary" />
            <p class="eyebrow !text-[10px]">Execute</p>
            <h3 class="mt-1 text-lg font-semibold">EO Core</h3>
            <p class="mt-2 text-xs text-muted-foreground">One unified execution engine.</p>
            <div class="mt-5 grid grid-cols-4 gap-2">
              <div class="pattern-pill pattern-0">
                <span class="mb-1 inline-block h-1.5 w-1.5 rounded-full bg-current"></span>
                <span class="block">RR</span>
              </div>
              <div class="pattern-pill pattern-1">
                <span class="mb-1 inline-block h-1.5 w-1.5 rounded-full bg-current"></span>
                <span class="block">FF</span>
              </div>
              <div class="pattern-pill pattern-2">
                <span class="mb-1 inline-block h-1.5 w-1.5 rounded-full bg-current"></span>
                <span class="block">Stream</span>
              </div>
              <div class="pattern-pill pattern-3">
                <span class="mb-1 inline-block h-1.5 w-1.5 rounded-full bg-current"></span>
                <span class="block">Channel</span>
              </div>
            </div>
          </div>

          <div class="architecture-fork" aria-hidden="true"></div>

          <div class="grid grid-cols-2 gap-3">
            <div class="architecture-node border-accent/25 !px-3">
              <p class="mb-3 font-mono text-[10px] uppercase tracking-wider text-accent">Preserve</p>
              <app-icon name="database" [size]="22" class="mx-auto mb-3 text-accent" />
              <h3 class="text-sm font-semibold">EO Archival</h3>
              <p class="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                Execution ends. Evidence remains.
              </p>
            </div>
            <div class="architecture-node border-accent/25 !px-3">
              <p class="mb-3 font-mono text-[10px] uppercase tracking-wider text-accent">Investigate</p>
              <app-icon name="search" [size]="22" class="mx-auto mb-3 text-accent" />
              <h3 class="text-sm font-semibold">EO DevTools</h3>
              <p class="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                Explore what actually happened.
              </p>
            </div>
          </div>

          <p class="mt-5 text-center font-mono text-[10px] text-muted-foreground">
            Archival <span class="mx-2 text-accent">→</span> Historical investigation
          </p>
        </div>
      </div>
    </section>
  `,
})
export class PlatformComponent {}
