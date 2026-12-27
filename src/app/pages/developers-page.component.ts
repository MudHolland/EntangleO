import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExecutionTimelineComponent } from '../sections/execution-timeline.component';
import { IconComponent } from '../shared/icon.component';
import { BrandLogoComponent } from '../shared/brand-logo.component';
import { InterestFormComponent } from '../shared/interest-form.component';

@Component({
  selector: 'app-developers-page',
  imports: [RouterLink, IconComponent, ExecutionTimelineComponent, InterestFormComponent, BrandLogoComponent],
  template: `
    <div id="top" class="min-h-screen">
      <header class="border-b border-border bg-background/90">
        <nav
          aria-label="Developer navigation"
          class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          <a routerLink="/" class="inline-flex" aria-label="EntangleO home">
            <app-brand-logo size="sm" />
          </a>
          <div class="flex gap-5 text-xs text-muted-foreground sm:gap-8">
            <a href="#connect" class="nav-link">Connect</a>
            <a href="#observe" class="nav-link hidden sm:inline">Observe</a>
            <a routerLink="/overview" class="nav-link hidden sm:inline">Overview</a>
            <a href="#register" class="nav-link text-foreground">Pioneers Release</a>
          </div>
        </nav>
      </header>

      <main>
        <section class="mesh-gradient relative overflow-hidden pb-16 pt-16 sm:pt-20">
          <div class="hero-grid pointer-events-none absolute inset-0" aria-hidden="true"></div>
          <div class="relative mx-auto max-w-6xl px-5 sm:px-8">
            <p class="eyebrow mb-5">First meeting · for developers</p>
            <h1 class="max-w-3xl text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.08] tracking-[-0.05em]">
              The execution layer between your applications, services and AI.
            </h1>
            <p class="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              EntangleO is not an AI model, a database or a business application. It is the
              infrastructure those systems run on: connect them, execute work, preserve evidence and
              investigate what actually happened.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a class="primary-cta" href="#connect">
                See the four interaction patterns
                <app-icon name="arrow-down" [size]="15" />
              </a>
              <a class="secondary-cta" href="#register">Register interest</a>
            </div>
          </div>
        </section>

        <section class="section-space border-t border-border">
          <div class="mx-auto grid max-w-6xl gap-4 px-5 sm:px-8 md:grid-cols-3">
            <article class="rounded-xl border border-border bg-card p-6">
              <p class="eyebrow mb-3">It is</p>
              <h2 class="text-xl font-semibold">Execution infrastructure</h2>
              <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                A common foundation through which applications, business services and AI agents can
                interact, with every operation observable.
              </p>
            </article>
            <article class="rounded-xl border border-border bg-card p-6">
              <p class="eyebrow mb-3">It is not</p>
              <h2 class="text-xl font-semibold">A model or a database</h2>
              <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                EO does not replace your application logic, your data store or your AI. It coordinates
                execution and keeps the evidence.
              </p>
            </article>
            <article class="rounded-xl border border-border bg-card p-6">
              <p class="eyebrow mb-3">You get</p>
              <h2 class="text-xl font-semibold">Connect. Execute. Preserve. Investigate.</h2>
              <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                One architecture for live operations and historical investigation, including work
                performed by AI agents.
              </p>
            </article>
          </div>
        </section>

        <section id="connect" class="section-space border-t border-border">
          <div class="mx-auto max-w-6xl px-5 sm:px-8">
            <p class="eyebrow mb-4">EO SDK · Connect</p>
            <h2 class="section-title mb-4">Four ways to talk to the engine.</h2>
            <p class="mb-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Applications and services connect through a simple developer interface and interact in
              four patterns. EO Core runs the work. Your code stays yours.
            </p>
            <div class="grid gap-4 md:grid-cols-2">
              <article class="capability-card">
                <p class="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">RR</p>
                <h3 class="mt-2 text-xl font-semibold">Request / Response</h3>
                <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Ask for information and wait for the answer. Use this when the caller needs a result
                  before it can continue.
                </p>
              </article>
              <article class="capability-card">
                <p class="font-mono text-[11px] uppercase tracking-[0.16em] text-timeline-action">FF</p>
                <h3 class="mt-2 text-xl font-semibold">Fire &amp; Forget</h3>
                <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Submit an action and move on. Use this for commands that should be executed without
                  blocking the caller.
                </p>
              </article>
              <article class="capability-card">
                <p class="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Stream</p>
                <h3 class="mt-2 text-xl font-semibold">Continuous updates</h3>
                <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Receive an ongoing flow of updates. Use this when state changes over time and the
                  consumer needs to stay current.
                </p>
              </article>
              <article class="capability-card">
                <p class="font-mono text-[11px] uppercase tracking-[0.16em] text-timeline-channel">
                  Channel
                </p>
                <h3 class="mt-2 text-xl font-semibold">Interactive communication</h3>
                <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Hold a two-way conversation. Use this when both sides need to exchange messages
                  during the same operation.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="observe" class="section-space border-t border-border">
          <div class="mx-auto max-w-6xl px-5 sm:px-8">
            <p class="eyebrow mb-4">EO Archival · EO DevTools</p>
            <h2 class="section-title mb-4">Now is on the right. The past is still there.</h2>
            <p class="mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Execution observations can be recorded beyond the lifetime of the operation. DevTools
              lets you explore live and historical execution, identify unusual activity and inspect
              individual operations. The newest communication enters at 0:00 and moves left as it
              becomes history. Dot size shows volume.
            </p>
            <app-execution-timeline />
            <div class="mt-10 grid gap-4 md:grid-cols-2">
              <article class="rounded-xl border border-border bg-card p-6">
                <p class="eyebrow mb-3">Preserve</p>
                <h3 class="text-xl font-semibold">Execution ends. Evidence remains.</h3>
                <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Archival keeps the observations so a completed operation can still be investigated
                  later.
                </p>
              </article>
              <article class="rounded-xl border border-border bg-card p-6">
                <p class="eyebrow mb-3">Investigate</p>
                <h3 class="text-xl font-semibold">Explore what actually happened.</h3>
                <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Rather than relying on what an AI says it did, inspect the execution evidence
                  produced by its interactions.
                </p>
              </article>
            </div>
            <p class="mt-12 text-center text-2xl font-semibold tracking-tight sm:text-3xl">
              See what your AI executes.
            </p>
            <p class="mt-2 text-center text-muted-foreground">Beyond what your AI says it did.</p>
          </div>
        </section>

        <section id="register" class="section-space border-t border-border">
          <div class="mx-auto max-w-3xl px-5 text-center">
            <p class="eyebrow mb-4">Coming soon</p>
            <h2 class="section-title">Pioneers Release</h2>
            <p class="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
              The first commercial release introduces this execution platform to its first users.
              Register interest if you want to evaluate EO with your own applications, services or
              agents.
            </p>
            <div class="mt-8">
              <app-interest-form />
            </div>
          </div>
        </section>
      </main>

      <footer class="border-t border-border py-8 text-center text-xs text-muted-foreground">
        <p>© 2026 EntangleO · Connect. Execute. Preserve. Investigate.</p>
      </footer>
    </div>
  `,
})
export class DevelopersPageComponent {}
