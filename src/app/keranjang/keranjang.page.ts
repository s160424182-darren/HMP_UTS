import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CartService } from '../services/cart.service';
import { TransactionService } from '../services/transaction.service';
import { Router } from '@angular/router';
import { Customer } from '../models/simobile.model';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})
export class KeranjangPage implements OnInit {
  isAlertOpen = false;
  alertHeader = 'Informasi';
  alertMessage = '';
  isLoading = false;

  customerName: string = '';
  customerPhone: string = '';
  customerAddress: string = '';

  constructor(
    private cartService: CartService,
    private transactionService: TransactionService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
  }

  get cartItems(): any[] {
    return this.cartService.getCart();
  }

  get total(): number {
    return this.cartService.getTotal();
  }

  removeItem(index: number) {
    this.cartService.removeItem(index);
  }

  increase(index: number) {
    const ok = this.cartService.increaseQuantity(index);
    if (!ok) {
      this.alertHeader = 'Peringatan';
      this.alertMessage = 'Stok produk tidak mencukupi';
      this.isAlertOpen = true;
    }
  }

  decrease(index: number) {
    this.cartService.decreaseQuantity(index);
  }

  checkout() {
    if (this.cartItems.length === 0) {
      return;
    }

    if (!this.customerName.trim() || !this.customerPhone.trim() || !this.customerAddress.trim()) {
      this.alertHeader = 'Peringatan';
      this.alertMessage = 'Nama, No. HP, dan Alamat pelanggan wajib diisi!';
      this.isAlertOpen = true;
      return;
    }

    let canCheckout = true;
    for (let i in this.cartItems) {
      if (this.cartItems[i].product.stock < this.cartItems[i].quantity) {
        canCheckout = false;
      }
    }

    if (canCheckout === false) {
      this.alertHeader = 'Peringatan';
      this.alertMessage = 'Stok tidak mencukupi';
      this.isAlertOpen = true;
      return;
    }

    const customer: Customer = {
      name: this.customerName.trim(),
      phone: this.customerPhone.trim(),
      address: this.customerAddress.trim()
    };

    this.isLoading = true;
    this.cdr.markForCheck();

    this.transactionService.addTransaction(customer, this.cartItems, this.total).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        if (response.result === 'success') {
          this.cartService.clearCart();
          this.customerName = '';
          this.customerPhone = '';
          this.customerAddress = '';
          this.alertHeader = 'Sukses';
          this.alertMessage = 'Transaksi Berhasil';
        } else {
          this.alertHeader = 'Gagal';
          this.alertMessage = response.message ? response.message : 'Gagal menyimpan transaksi';
        }
        this.isAlertOpen = true;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.isLoading = false;
        this.alertHeader = 'Error';
        this.alertMessage = 'Gagal terhubung ke server. Periksa koneksi internet Anda.';
        this.isAlertOpen = true;
        this.cdr.markForCheck();
      }
    });
  }

  setOpen(isOpen: boolean) {
    this.isAlertOpen = isOpen;
    if (isOpen === false && this.alertMessage === 'Transaksi Berhasil') {
      this.router.navigate(['/transaksi']);
    }
  }
}
