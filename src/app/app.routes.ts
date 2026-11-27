
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'users',
    loadComponent: () =>
      import('./pages/users/users').then(m => m.Users)
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./pages/products/products').then(m => m.Products)
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./pages/transactions/transactions').then(m => m.Transactions)
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./pages/reports/reports').then(m => m.Reports)
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings').then(m => m.Settings)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
