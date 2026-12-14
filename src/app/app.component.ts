import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private router: Router) {
    // Terapkan Dark Mode tersimpan dari localStorage saat aplikasi dibuka
    const isDark = localStorage.getItem('simobile_dark_mode') === 'true';
    document.documentElement.classList.toggle('ion-palette-dark', isDark);
    document.body.classList.toggle('dark', isDark);
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }
}
