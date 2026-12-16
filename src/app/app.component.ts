import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { ThemeService } from './services/theme.service';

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
    private cdr: ChangeDetectorRef,
    public themeService: ThemeService
  ) {
    defineCustomElements(window);

    setTimeout(() => {
      this.showSplash = false;
      this.cdr.markForCheck();
    }, 1500);
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }
}
