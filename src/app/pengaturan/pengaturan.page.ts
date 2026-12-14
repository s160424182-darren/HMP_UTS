import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pengaturan',
  templateUrl: './pengaturan.page.html',
  styleUrls: ['./pengaturan.page.scss'],
  standalone: false,
})
export class PengaturanPage implements OnInit {
  isDarkMode = false;
  private themeKey = 'simobile_dark_mode';

  constructor() { }

  ngOnInit() {
    const savedTheme = localStorage.getItem(this.themeKey);
    if (savedTheme !== null) {
      this.isDarkMode = (savedTheme === 'true');
    } else {
      this.isDarkMode = document.body.classList.contains('dark');
    }
  }

  toggleDarkMode(event: any) {
    const isDark = event.detail.checked;
    this.isDarkMode = isDark;
    document.documentElement.classList.toggle('ion-palette-dark', isDark);
    document.body.classList.toggle('dark', isDark);
    localStorage.setItem(this.themeKey, isDark ? 'true' : 'false');
  }
}
