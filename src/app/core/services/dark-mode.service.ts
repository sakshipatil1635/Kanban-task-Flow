import { Injectable, signal, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DarkModeService {
  isDark = signal<boolean>(false);

  constructor() {
    const saved = localStorage.getItem('ktf_dark_mode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved !== null ? saved === 'true' : prefersDark;
    this.isDark.set(initial);
    this.applyTheme(initial);
    effect(() => {
      this.applyTheme(this.isDark());
      localStorage.setItem('ktf_dark_mode', String(this.isDark()));
    });
  }

  toggle() { this.isDark.update(v => !v); }

  private applyTheme(dark: boolean) {
    document.documentElement.classList.toggle('dark', dark);
  }
}
