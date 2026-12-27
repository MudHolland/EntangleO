import { Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-intelligence',
  imports: [IconComponent],
  template: `
    <section id="intelligence" class="section-space mesh-gradient border-t border-border">
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="mb-12 grid items-end gap-8 md:grid-cols-2 md:gap-16">
          <div>
            <p class="eyebrow mb-4">EntangleO &amp; artificial intelligence</p>
            <h2 class="section-title">
              Beyond the answer.<br />
              <span class="text-gradient-accent">Into the evidence.</span>
            </h2>
          </div>
          <div class="space-y-4 text-sm leading-[1.85] text-muted-foreground">
            <p>AI is an exciting new participant in the EntangleO ecosystem.</p>
            <p>
              We have already demonstrated multiple AI agents interacting with business operations
              through EO, with their execution visible and available for historical investigation.
            </p>
            <p>
              Rather than relying solely on what an AI says it has done, EO allows users to examine
              the execution evidence produced by its interactions.
            </p>
          </div>
        </div>

        <figure class="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
          <div class="flex items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
            <div class="flex items-center gap-3">
              <app-icon name="scan-line" [size]="19" class="text-accent" />
              <span class="text-sm font-semibold">EO DevTools</span>
              <span class="hidden text-xs text-muted-foreground sm:inline">Execution intelligence</span>
            </div>
            <span class="font-mono text-[10px] uppercase text-muted-foreground">Product preview</span>
          </div>

          <div
            class="grid gap-0 lg:grid-cols-[220px_1fr]"
            role="img"
            aria-label="EO DevTools showing an execution timeline with Request/Response, Stream, Channel and Fire & Forget activity, historical intervals and operation discovery."
          >
            <aside class="border-b border-border bg-secondary/40 p-4 lg:border-b-0 lg:border-r">
              <p class="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Operations
              </p>
              <ul class="space-y-2 text-xs">
                <li class="rounded-md border border-primary/30 bg-primary/10 px-3 py-2">
                  checkout.authorize
                </li>
                <li class="rounded-md border border-border px-3 py-2 text-muted-foreground">
                  inventory.reserve
                </li>
                <li class="rounded-md border border-border px-3 py-2 text-muted-foreground">
                  agent.plan-route
                </li>
                <li class="rounded-md border border-border px-3 py-2 text-muted-foreground">
                  notify.customer
                </li>
              </ul>
              <p class="mb-3 mt-6 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Intervals
              </p>
              <div class="space-y-2 text-[11px] text-muted-foreground">
                <p>Live · 00:42</p>
                <p>History · 12:08–12:14</p>
                <p>History · 09:31–09:36</p>
              </div>
            </aside>

            <div class="p-4 sm:p-5">
              <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p class="text-sm font-medium">checkout.authorize</p>
                <p class="font-mono text-[10px] text-muted-foreground">trace 8f2c · 184 ms</p>
              </div>
              <div class="space-y-2">
                <div class="flex items-center gap-3">
                  <span class="w-16 font-mono text-[10px] text-primary">RR</span>
                  <div class="relative h-8 flex-1 overflow-hidden rounded bg-secondary/70">
                    <span class="absolute left-[8%] top-3 h-1.5 w-1.5 rounded-full bg-primary"></span>
                    <span class="absolute left-[28%] top-3 h-1.5 w-1.5 rounded-full bg-primary"></span>
                    <span class="absolute left-[61%] top-3 h-1.5 w-1.5 rounded-full bg-primary"></span>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <span class="w-16 font-mono text-[10px] text-accent">Stream</span>
                  <div class="relative h-8 flex-1 overflow-hidden rounded bg-secondary/70">
                    <span class="absolute left-[14%] top-3 h-1.5 w-1.5 rounded-full bg-accent"></span>
                    <span class="absolute left-[33%] top-3 h-1.5 w-1.5 rounded-full bg-accent"></span>
                    <span class="absolute left-[49%] top-3 h-1.5 w-1.5 rounded-full bg-accent"></span>
                    <span class="absolute left-[72%] top-3 h-1.5 w-1.5 rounded-full bg-accent"></span>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <span class="w-16 font-mono text-[10px] text-timeline-channel">Channel</span>
                  <div class="relative h-8 flex-1 overflow-hidden rounded bg-secondary/70">
                    <span
                      class="absolute left-[22%] top-3 h-1.5 w-1.5 rounded-full bg-timeline-channel"
                    ></span>
                    <span
                      class="absolute left-[57%] top-3 h-1.5 w-1.5 rounded-full bg-timeline-channel"
                    ></span>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <span class="w-16 font-mono text-[10px] text-timeline-action">FF</span>
                  <div class="relative h-8 flex-1 overflow-hidden rounded bg-secondary/70">
                    <span
                      class="absolute left-[18%] top-3 h-1.5 w-1.5 rounded-full bg-timeline-action"
                    ></span>
                    <span
                      class="absolute left-[44%] top-3 h-1.5 w-1.5 rounded-full bg-timeline-action"
                    ></span>
                    <span
                      class="absolute left-[81%] top-3 h-1.5 w-1.5 rounded-full bg-timeline-action"
                    ></span>
                  </div>
                </div>
              </div>
              <div class="mt-5 grid gap-3 sm:grid-cols-3">
                <div class="rounded-lg border border-border bg-secondary/40 p-3">
                  <p class="font-mono text-[10px] uppercase text-muted-foreground">Evidence</p>
                  <p class="mt-1 text-sm">12 observations</p>
                </div>
                <div class="rounded-lg border border-border bg-secondary/40 p-3">
                  <p class="font-mono text-[10px] uppercase text-muted-foreground">Actors</p>
                  <p class="mt-1 text-sm">App · Service · Agent</p>
                </div>
                <div class="rounded-lg border border-border bg-secondary/40 p-3">
                  <p class="font-mono text-[10px] uppercase text-muted-foreground">Status</p>
                  <p class="mt-1 text-sm text-accent">Completed</p>
                </div>
              </div>
            </div>
          </div>

          <figcaption
            class="flex justify-between gap-4 border-t border-border px-4 py-4 text-[11px] text-muted-foreground sm:px-6"
          >
            <span>Live execution. Historical context. Evidence you can explore.</span>
            <app-icon name="arrow-up-right" [size]="15" class="shrink-0 text-accent" />
          </figcaption>
        </figure>

        <div class="mt-12 text-center sm:mt-16">
          <p class="text-2xl font-semibold tracking-tight sm:text-4xl">See what your AI executes.</p>
          <p class="mt-3 text-lg text-muted-foreground sm:text-2xl">Beyond what your AI says it did.</p>
        </div>
      </div>
    </section>
  `,
})
export class IntelligenceComponent {}
