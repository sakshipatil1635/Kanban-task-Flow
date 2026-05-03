import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-sign-up', standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './sign-up.component.html', styleUrl: './sign-up.component.css'
})
export class SignUpComponent {
  auth = inject(AuthService);
  notify = inject(NotificationService);
  router = inject(Router);

  // Plain properties for reliable two-way [(ngModel)] binding
  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  // Signals only for UI state (not form values)
  loading = signal(false);
  showPass = signal(false);
  showConfirmPass = signal(false);
  error = signal('');

  togglePass() { this.showPass.update(v => !v); }
  toggleConfirmPass() { this.showConfirmPass.update(v => !v); }

  get passwordMismatch(): boolean {
    return this.confirmPassword.length > 0 && this.password !== this.confirmPassword;
  }

  get passwordsMatch(): boolean {
    return this.confirmPassword.length > 0 && this.password === this.confirmPassword;
  }

  clearAndRetry() {
    this.auth.clearAllData();
    this.error.set('');
    this.name = '';
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
  }

  onSubmit() {
    this.error.set('');

    if (!this.name.trim()) {
      this.error.set('Full name is required.');
      return;
    }
    if (!this.email.trim()) {
      this.error.set('Email is required.');
      return;
    }
    if (this.password.length < 6) {
      this.error.set('Password must be at least 6 characters.');
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error.set('Passwords do not match.');
      return;
    }

    this.loading.set(true);
    setTimeout(() => {
      const ok = this.auth.signUp(this.name.trim(), this.email.trim(), this.password);
      this.loading.set(false);
      if (ok) {
        this.notify.success('Account created! Welcome 🎉');
        this.router.navigate(['/dashboard']);
      } else {
        this.error.set('This email is already registered. Please sign in instead.');
      }
    }, 800);
  }
}