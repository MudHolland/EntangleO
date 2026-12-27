import { Component } from '@angular/core';
import { IconComponent, IconName } from '../shared/icon.component';

interface Capability {
  index: string;
  label: string;
  title: string;
  description: string;
  footer: string;
  icon: IconName;
  tone: 'primary' | 'accent';
}

@Component({
  selector: 'app-capabilities',
  imports: [IconComponent],
  template: `
    <section id="capabilities" class="section-space border-t border-border">
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="mb-10 sm:mb-14">
          <p class="eyebrow mb-4">Four powerful capabilities</p>
          <h2 class="section-title">
            From connection<br />
            to <span class="text-gradient-primary">understanding.</span>
          </h2>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          @for (item of capabilities; track item.title) {
            <article class="capability-card group">
              <div class="mb-7 flex items-center justify-between">
                <div
                  class="rounded-lg border p-3"
                  [class]="
                    item.tone === 'primary'
                      ? 'rounded-lg border p-3 border-primary/20 bg-primary/5 text-primary'
                      : 'rounded-lg border p-3 border-accent/20 bg-accent/5 text-accent'
                  "
                >
                  <app-icon [name]="item.icon" [size]="23" />
                </div>
                <span class="font-mono text-xs text-muted-foreground">{{ item.index }}</span>
              </div>
              <p
                class="mb-2 font-mono text-[11px] uppercase tracking-[0.16em]"
                [class.text-primary]="item.tone === 'primary'"
                [class.text-accent]="item.tone === 'accent'"
              >
                {{ item.label }}
              </p>
              <h3 class="mb-4 text-2xl font-semibold tracking-tight">{{ item.title }}</h3>
              <p class="text-sm leading-[1.8] text-muted-foreground">{{ item.description }}</p>
              <div class="mt-auto pt-7">
                <p
                  class="flex justify-between gap-3 border-t border-border pt-4 text-xs text-secondary-foreground"
                >
                  {{ item.footer }}
                  <app-icon name="arrow-up-right" [size]="14" class="text-muted-foreground" />
                </p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class CapabilitiesComponent {
  readonly capabilities: Capability[] = [
    {
      index: '01 / 04',
      label: 'Connect',
      title: 'EO SDK',
      description:
        'A simple developer interface that allows applications and services to connect to EO and interact in four different ways: requesting information, submitting actions, receiving continuous updates and communicating interactively.',
      footer: 'Bring your applications together.',
      icon: 'code-xml',
      tone: 'primary',
    },
    {
      index: '02 / 04',
      label: 'Execute',
      title: 'EO Core',
      description:
        'The engine at the heart of EntangleO. It coordinates operations through one unified execution architecture, while allowing businesses to implement their own application logic.',
      footer: 'One unified execution engine.',
      icon: 'cpu',
      tone: 'primary',
    },
    {
      index: '03 / 04',
      label: 'Preserve',
      title: 'EO Archival',
      description:
        'Execution observations can be recorded and retained beyond the lifetime of the operation itself, making past execution available for later investigation.',
      footer: 'Execution ends. Evidence remains.',
      icon: 'database',
      tone: 'accent',
    },
    {
      index: '04 / 04',
      label: 'Investigate',
      title: 'EO DevTools',
      description:
        'A visual intelligence environment where users can explore live and historical execution, identify unusual activity, collect relevant evidence and investigate individual operations in detail.',
      footer: 'Explore what actually happened.',
      icon: 'search',
      tone: 'accent',
    },
  ];
}
