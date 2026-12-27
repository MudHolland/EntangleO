import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandLogoComponent } from '../shared/brand-logo.component';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, BrandLogoComponent],
  template: `
    <header class="border-b border-border bg-background/90">
      <nav
        aria-label="Main navigation"
        class="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a routerLink="/overview" fragment="top" aria-label="EntangleO home" class="flex items-center">
          <app-brand-logo />
        </a>
        <div class="flex gap-5 text-xs text-muted-foreground sm:gap-8">
          <a href="#platform" class="nav-link">Platform</a>
          <a href="#intelligence" class="nav-link hidden sm:block">Intelligence</a>
          <a routerLink="/developers" class="nav-link hidden sm:block">Developers</a>
          <a href="#pioneers" class="nav-link text-foreground">
            Pioneers Release <span class="ml-1 text-primary">↗</span>
          </a>
        </div>
      </nav>
    </header>
  `,
})
export class SiteHeaderComponent {}
