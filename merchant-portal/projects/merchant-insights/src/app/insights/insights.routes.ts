import { Routes } from '@angular/router';
import { InsightsApi, MockInsightsApi } from '../data/insights-api';
import { FiltersStore } from './filters.store';
import { ReportStore } from './report.store';
import { InsightsPage } from './insights-page';

export const INSIGHTS_ROUTES: Routes = [
  {
    path: '',
    component: InsightsPage,
    providers: [FiltersStore, ReportStore, { provide: InsightsApi, useClass: MockInsightsApi }],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
      { path: 'overview', loadComponent: () => import('./overview').then(m => m.Overview) },
      { path: 'sales', loadComponent: () => import('./sales').then(m => m.Sales) },
    ],
  },
];