import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';

export const routes: Routes = [

  // 👉 ROOT redirect ke login
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // 👉 AUTH LAYOUT
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/login/login')
            .then(c => c.LoginComponent)
      }
    ]
  },

  // 👉 MAIN LAYOUT (PROTECTED)
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(c => c.DashboardComponent)
      },
      {
        path: 'products',
        loadChildren: () =>
          import('./features/products/products.routes')
            .then(m => m.productsRoutes),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/users')
            .then(c => c.Users)
      }
    ]
  },

  // 👉 FALLBACK
  { path: '**', redirectTo: 'login' },
];
