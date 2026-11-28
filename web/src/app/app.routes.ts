import { Routes } from '@angular/router';
import { ClientList } from './features/client-list/client-list';
import { ClientDetail } from './features/client-detail/client-detail';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'clients' },
  { path: 'clients', component: ClientList },
  { path: 'clients/:id', component: ClientDetail },
];