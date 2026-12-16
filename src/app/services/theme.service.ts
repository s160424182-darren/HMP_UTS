import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private themeKey = 'simobile_theme';
  private currentTheme: string = 'light';

  constructor() {
    const saved = localStorage.getItem(this.themeKey);
    if (saved) {
      this.currentTheme = saved;
    }
  }

  getTheme(): string {
    return this.currentTheme;
  }

  setTheme(mode: string) {
    this.currentTheme = mode;
    localStorage.setItem(this.themeKey, mode);
  }

  getThemeStyle(): any {
    if (this.currentTheme === 'dark') {
      return {
        '--ion-color-primary': '#1e7e34',
        '--ion-color-secondary': '#d39e00',
        '--ion-background-color': '#121212',
        '--ion-text-color': '#ffffff',
        '--ion-item-background': '#1e1e1e',
        '--ion-card-background': '#1e1e1e',
        '--ion-tab-bar-background': '#1f1f1f',
        '--ion-color-light': '#222428',
        '--ion-color-light-contrast': '#ffffff',
        'background-color': '#121212',
        'color': '#ffffff'
      };
    }
    return {};
  }
}
