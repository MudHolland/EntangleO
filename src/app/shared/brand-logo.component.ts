import { Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  template: `
    <img
      src="logo-on-light.png"
      alt="EntangleO"
      class="brand-logo"
      [class.brand-logo-sm]="size() === 'sm'"
    />
  `,
})
export class BrandLogoComponent {
  readonly size = input<'sm' | 'md'>('md');
}
