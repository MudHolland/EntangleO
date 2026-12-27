import { Routes } from '@angular/router';
import { DevelopersPageComponent } from './pages/developers-page.component';
import { OverviewPageComponent } from './pages/overview-page.component';
import { SplashPageComponent } from './pages/splash-page.component';

export const routes: Routes = [
  { path: '', component: SplashPageComponent, title: 'EntangleO — Execution. Visibility. Intelligence.' },
  {
    path: 'overview',
    component: OverviewPageComponent,
    title: 'EntangleO — Platform overview',
  },
  {
    path: 'developers',
    component: DevelopersPageComponent,
    title: 'EntangleO — For developers',
  },
  { path: '**', redirectTo: '' },
];
