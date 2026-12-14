import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TransactionService } from '../services/transaction.service';
import { Transaction } from '../models/simobile.model';

@Component({
  selector: 'app-transaksi',
  templateUrl: './transaksi.page.html',
  styleUrls: ['./transaksi.page.scss'],
  standalone: false,
})
export class TransaksiPage implements OnInit {
  transactions: Transaction[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  isAlertOpen: boolean = false;

  constructor(
    private transactionService: TransactionService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadData();
  }

  // Pengganti ngDoCheck(): hanya jalan sekali tiap halaman akan tampil
  ionViewWillEnter() {
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.transactionService.getTransactions().subscribe({
      next: (data: Transaction[]) => {
        this.transactions = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Gagal memuat riwayat transaksi dari server.';
        this.isAlertOpen = true;
        this.cdr.markForCheck();
      }
    });
  }

  setOpen(isOpen: boolean) {
    this.isAlertOpen = isOpen;
  }
}
