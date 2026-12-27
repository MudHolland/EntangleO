import { Component } from '@angular/core';
import { InterestFormComponent } from '../shared/interest-form.component';

@Component({
  selector: 'app-pioneers',
  imports: [InterestFormComponent],
  template: `
    <section id="pioneers" class="section-space relative overflow-hidden border-t border-border">
      <div class="mx-auto max-w-3xl px-5 text-center">
        <p class="eyebrow mb-5">
          <span class="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent"></span>
          Coming soon
        </p>
        <h2 class="section-title">The Pioneers Release.</h2>
        <p class="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          The EntangleO Pioneers Release introduces the foundation of this execution platform to its
          first commercial users.
        </p>
        <p class="mt-4 text-sm text-secondary-foreground">One architecture. Multiple possibilities.</p>
        <div class="mt-8">
          <app-interest-form />
        </div>
      </div>
    </section>
  `,
})
export class PioneersComponent {}
