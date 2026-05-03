import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { Router } from '@angular/router';

const authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isAuthenticated()) { router.navigate(['/auth/sign-in']); return false; }
  return true;
};

export const routes: Routes = [
  { path: '', loadComponent: () => import('./modules/landing/landing.component').then(m => m.LandingComponent) },
  { path: 'auth/sign-in', loadComponent: () => import('./modules/auth/components/sign-in/sign-in.component').then(m => m.SignInComponent) },
  { path: 'auth/sign-up', loadComponent: () => import('./modules/auth/components/sign-up/sign-up.component').then(m => m.SignUpComponent) },
  { path: 'dashboard', loadComponent: () => import('./modules/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [authGuard] },
  { path: 'board', loadComponent: () => import('./modules/board/board.component').then(m => m.BoardComponent), canActivate: [authGuard] },
  { path: 'teams', loadComponent: () => import('./modules/teams/teams.component').then(m => m.TeamsComponent), canActivate: [authGuard] },
  { path: 'profile', loadComponent: () => import('./modules/profile/profile.component').then(m => m.ProfileComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
