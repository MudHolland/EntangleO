import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExecutionTimelineComponent } from '../sections/execution-timeline.component';
import { PlatformComponent } from '../sections/platform.component';
import { IconComponent } from '../shared/icon.component';
import { BrandLogoComponent } from '../shared/brand-logo.component';
import { InterestFormComponent } from '../shared/interest-form.component';

@Component({
  selector: 'app-splash-page',
  imports: [
    RouterLink,
    IconComponent,
    ExecutionTimelineComponent,
    PlatformComponent,
    InterestFormComponent,
    BrandLogoComponent,
  ],
  template: `
    <div id="top" class="min-h-screen">
      <header class="border-b border-border bg-background/90">
        <nav
          aria-label="Splash navigation"
          class="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8"
        >
          <a routerLink="/" aria-label="EntangleO home" class="inline-flex">
            <app-brand-logo size="sm" />
          </a>
          <div class="flex items-center gap-5 text-xs text-muted-foreground">
            <a routerLink="/developers" class="nav-link hidden sm:inline">Developers</a>
            <a routerLink="/overview" class="nav-link hidden sm:inline">Overview</a>
            <a href="#register" class="font-semibold tracking-tight text-foreground">EntangleO</a>
          </div>
        </nav>
      </header>

      <p
        class="border-b border-border bg-secondary/50 px-5 py-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        Under construction · Pioneers Release coming soon
      </p>

      <main>
        <section class="mesh-gradient relative overflow-hidden pb-12 pt-14 sm:pb-16 sm:pt-16">
          <div class="hero-grid pointer-events-none absolute inset-0" aria-hidden="true"></div>
          <div class="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
            <p class="eyebrow mb-5">Introducing EntangleO</p>
            <h1 class="text-[clamp(2.4rem,6vw,4.4rem)] font-semibold leading-[1.05] tracking-[-0.05em]">
              Execution.<br />
              Visibility.<br />
              <span class="text-gradient-primary">Intelligence.</span>
            </h1>
            <p class="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              A unified execution platform for applications, services and artificial intelligence.
            </p>

            <div class="mt-10 grid grid-cols-4 border-t border-border pt-6">
              <a href="#capabilities" class="flex flex-col items-center gap-2 text-xs text-secondary-foreground">
                <app-icon name="code-xml" [size]="20" class="text-primary" />
                Connect
              </a>
              <a href="#capabilities" class="flex flex-col items-center gap-2 text-xs text-secondary-foreground">
                <app-icon name="cpu" [size]="20" class="text-primary" />
                Execute
              </a>
              <a href="#capabilities" class="flex flex-col items-center gap-2 text-xs text-secondary-foreground">
                <app-icon name="database" [size]="20" class="text-accent" />
                Preserve
              </a>
              <a href="#capabilities" class="flex flex-col items-center gap-2 text-xs text-secondary-foreground">
                <app-icon name="search" [size]="20" class="text-accent" />
                Investigate
              </a>
            </div>

            <div class="mt-8 text-left">
              <app-execution-timeline />
              <p class="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Execution intelligence — illustrative visualization
              </p>
            </div>

            <p class="mt-8 text-lg font-semibold">See what your AI executes.</p>
            <p class="mt-2 text-sm text-muted-foreground">Beyond what your AI says it did.</p>
          </div>
        </section>

        <section id="capabilities" class="border-t border-border">
          <app-platform />
        </section>

        <section id="register" class="section-space border-t border-border">
          <div class="mx-auto max-w-3xl px-5 text-center">
            <p class="eyebrow mb-4">Coming soon</p>
            <h2 class="section-title">Pioneers Release</h2>
            <p class="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
              See what EntangleO can do, then register interest for the first commercial release.
            </p>
            <p class="mt-3 text-sm text-secondary-foreground">One architecture. Multiple possibilities.</p>
            <div class="mt-8">
              <app-interest-form />
            </div>
          </div>
        </section>
      </main>

      <footer class="border-t border-border py-8 text-center text-xs text-muted-foreground">
        <p>© 2026 EntangleO</p>
        <p class="mt-2">Connect. Execute. Preserve. Investigate.</p>
      </footer>
    </div>
  `,
})
export class SplashPageComponent {}
