import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: 'insights',
    loadChildren: () => loadRemoteModule('merchant-insights', './routes').then(m => m.INSIGHTS_ROUTES),
  },
];