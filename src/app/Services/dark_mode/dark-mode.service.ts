import {Injectable} from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/**
 * Switches the whole app between light and dark.
 * It sets <html data-theme="..."> (our CSS variables) and
 * <html data-bs-theme="..."> (Bootstrap 5.3 components), and remembers
 * the choice in localStorage. index.html applies the saved theme before
 * Angular starts, so the page never flashes the wrong colors.
 */
@Injectable({
  providedIn: 'root'
})
export class DarkModeService {
  theme: Theme = this.initialTheme();

  constructor() {
    this.apply(this.theme);
  }

  get isDark(): boolean {
    return this.theme === 'dark';
  }

  toggle(): void {
    this.setTheme(this.isDark ? 'light' : 'dark');
  }

  setTheme(theme: Theme): void {
    this.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // storage unavailable (private mode) — theme still applies for this visit
    }
    const root = document.documentElement;
    root.classList.add('theme-transition');
    this.apply(theme);
    setTimeout(() => root.classList.remove('theme-transition'), 300);
  }

  private apply(theme: Theme): void {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-bs-theme', theme);
  }

  private initialTheme(): Theme {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
    }
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
