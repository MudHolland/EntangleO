import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandLogoComponent } from '../shared/brand-logo.component';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, BrandLogoComponent],
  template: `
    <footer class="border-t border-border bg-card/40">
      <div class="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div class="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <a routerLink="/" aria-label="EntangleO home" class="inline-flex">
              <app-brand-logo />
            </a>
            <p class="mt-3 text-xs text-muted-foreground">Connect. Execute. Preserve. Investigate.</p>
          </div>
          <div class="sm:text-right">
            <p class="mb-2 text-sm font-medium">EntangleO</p>
            <address class="text-xs not-italic leading-6 text-muted-foreground">
              Harnas 106<br />
              5346 WR Oss, Nederland
            </address>
          </div>
        </div>
        <div
          class="mt-8 flex flex-col justify-between gap-3 border-t border-border pt-5 text-[11px] text-muted-foreground sm:flex-row"
        >
          <p>© 2026 EntangleO.</p>
          <div class="flex flex-wrap gap-x-6 gap-y-2 font-mono">
            <span>KvK-nr: 42205845</span>
            <span>Btw-nr: NL005584671B39</span>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {}
