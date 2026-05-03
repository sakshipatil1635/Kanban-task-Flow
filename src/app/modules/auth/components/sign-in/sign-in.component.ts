import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-sign-in', standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './sign-in.component.html', styleUrl: './sign-in.component.css'
})
export class SignInComponent {
  auth = inject(AuthService); notify = inject(NotificationService); router = inject(Router);
  email = signal(''); password = signal(''); loading = signal(false); showPass = signal(false); error = signal('');
  togglePass() { this.showPass.update(v => !v); }

  onSubmit() {
    this.loading.set(true); this.error.set('');
    setTimeout(() => {
      const ok = this.auth.signIn(this.email(), this.password());
      this.loading.set(false);
      if (ok) { this.notify.success('Welcome back! 👋'); this.router.navigate(['/dashboard']); }
      else this.error.set('Invalid email or password.');
    }, 800);
  }
}
