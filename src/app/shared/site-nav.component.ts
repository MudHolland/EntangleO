import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandLogoComponent } from './brand-logo.component';

@Component({
  selector: 'app-site-nav',
  imports: [RouterLink, BrandLogoComponent],
  template: `
    <header class="border-b border-border bg-background/90">
      <nav
        aria-label="Main navigation"
        class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a routerLink="/" aria-label="EntangleO home" class="inline-flex">
          <app-brand-logo size="sm" />
        </a>
        <div class="flex items-center gap-4 sm:gap-6">
          @if (page() === 'home') {
            <a routerLink="/developers" class="nav-link text-xs text-muted-foreground">Developers</a>
          } @else {
            <a routerLink="/" class="nav-link text-xs text-muted-foreground">Home</a>
          }
          <a
            [routerLink]="page() === 'home' ? '/' : '/developers'"
            fragment="register"
            class="nav-cta"
          >
            Pioneers Release
          </a>
        </div>
      </nav>
    </header>
  `,
})
export class SiteNavComponent {
  readonly page = input<'home' | 'developers'>('home');
}
