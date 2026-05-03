import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from './storage.service';
import { User, AuthState } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  authState = signal<AuthState>({ isAuthenticated: false, currentUser: null });

  constructor(private storage: StorageService, private router: Router) {
    this.loadState();
  }

  private loadState() {
    const user = this.storage.get<User>('ktf_current_user');
    if (user) this.authState.set({ isAuthenticated: true, currentUser: user });
  }

  signUp(name: string, email: string, password: string): boolean {
    const users = this.storage.get<User[]>('ktf_users') || [];
    if (users.find(u => u.email === email)) return false;
    const user: User = {
      id: crypto.randomUUID(), name, email, password,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0ea5a4&color=fff`,
      role: 'admin', createdAt: new Date().toISOString()
    };
    users.push(user);
    this.storage.set('ktf_users', users);
    this.storage.set('ktf_current_user', user);
    this.authState.set({ isAuthenticated: true, currentUser: user });
    return true;
  }

  signIn(email: string, password: string): boolean {
    const users = this.storage.get<User[]>('ktf_users') || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return false;
    this.storage.set('ktf_current_user', user);
    this.authState.set({ isAuthenticated: true, currentUser: user });
    return true;
  }

  signOut() {
    this.storage.remove('ktf_current_user');
    this.authState.set({ isAuthenticated: false, currentUser: null });
    this.router.navigate(['/']);
  }

  /** Wipe ALL app data — useful if user wants a completely fresh start */
  clearAllData() {
    this.storage.clear();
    this.authState.set({ isAuthenticated: false, currentUser: null });
    this.router.navigate(['/auth/sign-up']);
  }

  isAuthenticated(): boolean {
    return this.authState().isAuthenticated;
  }
}
