import { Component, inject, signal, HostListener, computed } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { DarkModeService } from '../../core/services/dark-mode.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  auth = inject(AuthService);
  darkMode = inject(DarkModeService);
  router = inject(Router);

  isScrolled = signal(false);
  mobileMenuOpen = signal(false);
  profileMenuOpen = signal(false);

  // Computed user info — falls back to mock data if no real user
  currentUserName = computed(() =>
    this.auth.authState().currentUser?.name || 'Demo User'
  );
  currentUserEmail = computed(() =>
    this.auth.authState().currentUser?.email || 'demo@kanbanflow.app'
  );
  currentUserInitial = computed(() =>
    (this.auth.authState().currentUser?.name || 'D').charAt(0).toUpperCase()
  );

  @HostListener('window:scroll')
  onScroll() { this.isScrolled.set(window.scrollY > 20); }

  // Close profile dropdown when clicking outside
  @HostListener('document:click')
  onDocumentClick() { this.profileMenuOpen.set(false); }

  toggleMenu() { this.mobileMenuOpen.update(v => !v); }

  toggleProfileMenu() { this.profileMenuOpen.update(v => !v); }

  scrollTo(sectionId: string): void {
    this.mobileMenuOpen.set(false);
    // If on a different page, navigate to home first then scroll
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      // Navigate to home, then scroll after route loads
      window.location.href = '/#' + sectionId;
    }
  }

  onMyProfile(): void {
    this.profileMenuOpen.set(false);
    this.router.navigate(['/profile']);
  }

  onSettings(): void {
    this.profileMenuOpen.set(false);
  }
}
