import { Routes } from '@angular/router';

import { Login } from './components/login/login';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: Login
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  }
];