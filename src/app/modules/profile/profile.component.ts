import { Component, inject, computed } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { DarkModeService } from '../../core/services/dark-mode.service';
import { BoardService } from '../../core/services/board.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink, TitleCasePipe],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  auth   = inject(AuthService);
  darkMode = inject(DarkModeService);
  board  = inject(BoardService);

  // Live signal — re-reads every time authState changes
  user = computed(() => this.auth.authState().currentUser);

  initials = computed(() => {
    const name = this.user()?.name ?? '';
    return name
      .split(' ')
      .filter(w => w.length)
      .map(w => w[0].toUpperCase())
      .join('')
      .slice(0, 2) || '?';
  });

  stats = computed(() => {
    const s = this.board.getStats();
    return [
      { label: 'Total Tasks',  value: s.total,      icon: 'assignment',   color: '#0ea5a4' },
      { label: 'Completed',    value: s.completed,  icon: 'check_circle', color: '#10b981' },
      { label: 'In Progress',  value: s.inProgress, icon: 'pending',      color: '#f97316' },
      { label: 'Overdue',      value: s.overdue,    icon: 'warning',      color: '#ef4444' },
    ];
  });

  memberSince = computed(() => {
    const d = this.user()?.createdAt;
    if (!d) return '—';
    return new Date(d).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  });
}
