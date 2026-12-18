import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { NAV_ITEMS } from './nav-items';
import { PlaceholderPage } from './placeholder-page';

const placeholders: Routes = NAV_ITEMS
  .filter(item => item.path !== 'insights')
  .map(item => ({ path: item.path, component: PlaceholderPage, data: { title: item.label } }));

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'insights',
    loadChildren: () =>
      loadRemoteModule('merchant-insights', './routes').then(m => m.INSIGHTS_ROUTES),
  },
  ...placeholders,
];