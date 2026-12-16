import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  showSplash: boolean = true;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    const isDark = localStorage.getItem('simobile_dark_mode') === 'true';
    document.documentElement.classList.toggle('ion-palette-dark', isDark);
    document.body.classList.toggle('dark', isDark);

    setTimeout(() => {
      this.showSplash = false;
      this.cdr.markForCheck();
    }, 1500);
  }

  navigate(path: string) {
    if (!navigator.onLine && (path === '/lokasi' || path === '/transaksi' || path === '/dashboard')) {
      this.router.navigate(['/offline']);
      return;
    }
    this.router.navigate([path]);
  }
}