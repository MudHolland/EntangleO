import { Component } from '@angular/core';
import { CapabilitiesComponent } from '../sections/capabilities.component';
import { HeroComponent } from '../sections/hero.component';
import { IntelligenceComponent } from '../sections/intelligence.component';
import { PioneersComponent } from '../sections/pioneers.component';
import { PlatformComponent } from '../sections/platform.component';
import { SiteFooterComponent } from '../sections/site-footer.component';
import { SiteHeaderComponent } from '../sections/site-header.component';

@Component({
  selector: 'app-overview-page',
  imports: [
    SiteHeaderComponent,
    HeroComponent,
    PlatformComponent,
    CapabilitiesComponent,
    IntelligenceComponent,
    PioneersComponent,
    SiteFooterComponent,
  ],
  template: `
    <div id="top" class="min-h-screen">
      <app-site-header />
      <main>
        <app-hero />
        <app-platform />
        <app-capabilities />
        <app-intelligence />
      </main>
      <app-pioneers />
      <app-site-footer />
    </div>
  `,
})
export class OverviewPageComponent {}
