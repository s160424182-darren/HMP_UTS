import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-offline',
  templateUrl: './offline.page.html',
  styleUrls: ['./offline.page.scss'],
  standalone: false,
})
export class OfflinePage implements OnInit {
  constructor(private router: Router) { }

  ngOnInit() { }

  goToProduk() {
    this.router.navigate(['/produk']);
  }

  retryConnection() {
    if (navigator.onLine) {
      this.router.navigate(['/dashboard']);
    } else {
      window.location.reload();
    }
  }
}