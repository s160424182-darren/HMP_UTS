import { Component, OnInit } from '@angular/core';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-pengaturan',
  templateUrl: './pengaturan.page.html',
  styleUrls: ['./pengaturan.page.scss'],
  standalone: false,
})
export class PengaturanPage implements OnInit {
  themeMode: string = 'light';
  isAlertOpen: boolean = false;
  alertMessage: string = '';

  constructor(private themeService: ThemeService) { }

  ngOnInit() {
    this.themeMode = this.themeService.getTheme();
  }

  ionViewWillEnter() {
    this.themeMode = this.themeService.getTheme();
  }

  saveTheme() {
    this.themeService.setTheme(this.themeMode);
    this.alertMessage = 'Tema berhasil disimpan ke Local Storage';
    this.isAlertOpen = true;
  }

  setOpen(isOpen: boolean) {
    this.isAlertOpen = isOpen;
  }
}
