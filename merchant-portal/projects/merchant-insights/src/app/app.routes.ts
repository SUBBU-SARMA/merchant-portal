import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadChildren: () => import ('./insights/insights.routes').then(m => m.INSIGHTS_ROUTES) },
];