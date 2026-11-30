import { Routes } from '@angular/router';
import { ClientList } from './features/client-list/client-list';
import { ClientDetail } from './features/client-detail/client-detail';
import { Login } from './features/login/login';
import { authGuard } from './core/auth/auth.guard';
export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'clients', component: ClientList, canActivate: [authGuard] },
  { path: 'clients/:id', component: ClientDetail, canActivate: [authGuard] },
  { path: '', pathMatch: 'full', redirectTo: 'clients' },
];