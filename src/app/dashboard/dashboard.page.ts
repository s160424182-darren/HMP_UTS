import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';
import { TransactionService } from '../services/transaction.service';
import { AnimationController } from '@ionic/angular';
import { Router } from '@angular/router';
import { Product, Transaction } from '../models/simobile.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false,
})
export class DashboardPage implements OnInit {
  totalProducts: number = 0;
  totalTransactionsToday: number = 0;
  bestSellerName: string = 'Belum ada data';
  leastSoldName: string = 'Belum ada data';

  isLoading: boolean = false;
  errorMessage: string = '';
  isAlertOpen: boolean = false;

  constructor(
    private productService: ProductService,
    private transactionService: TransactionService,
    private animationCtrl: AnimationController,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  ionViewDidEnter() {
    this.animateCards();
  }

  animateCards() {
    const cards = document.querySelectorAll('ion-card');
    const cardsArray: HTMLElement[] = [];
    for (let i = 0; i < cards.length; i++) {
      cardsArray.push(cards[i] as HTMLElement);
    }

    if (cardsArray.length === 0) return;

    const animation = this.animationCtrl
      .create()
      .addElement(cardsArray)
      .duration(500)
      .iterations(1)
      .keyframes([
        { offset: 0, opacity: '0', transform: 'translateY(20px)' },
        { offset: 1, opacity: '1', transform: 'translateY(0)' }
      ]);

    animation.play();
  }

  loadData() {
    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.totalProducts = products.length;

        this.transactionService.getTransactions().subscribe({
          next: (transactions: Transaction[]) => {
            this.calculateTransactionStats(products, transactions);
            this.isLoading = false;
            this.cdr.markForCheck();
          },
          error: (err) => {
            this.isLoading = false;
            this.errorMessage = 'Gagal mengambil data transaksi dari server.';
            this.isAlertOpen = true;
            this.cdr.markForCheck();
          }
        });
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 0) {
          this.cdr.markForCheck();
          this.router.navigate(['/offline']);
        } else {
          this.errorMessage = 'Gagal mengambil data produk dari server.';
          this.isAlertOpen = true;
          this.cdr.markForCheck();
        }
      }
    });
  }

  private calculateTransactionStats(allProducts: Product[], transactions: Transaction[]) {
    const today = new Date();
    let countToday = 0;
    for (let i = 0; i < transactions.length; i++) {
      const txDate = new Date(transactions[i].date);
      if (txDate.getDate() === today.getDate() &&
        txDate.getMonth() === today.getMonth() &&
        txDate.getFullYear() === today.getFullYear()) {
        countToday++;
      }
    }
    this.totalTransactionsToday = countToday;

    let maxQty = 0;
    let bestId: any = null;
    let productIds: string[] = [];
    let productQtys: number[] = [];

    for (let i = 0; i < transactions.length; i++) {
      const tx = transactions[i];
      for (let j = 0; j < tx.items.length; j++) {
        const item = tx.items[j];
        let foundIndex = -1;
        for (let k = 0; k < productIds.length; k++) {
          if (productIds[k] === item.product_id) {
            foundIndex = k;
          }
        }
        if (foundIndex > -1) {
          productQtys[foundIndex] += item.quantity;
        } else {
          productIds.push(item.product_id);
          productQtys.push(item.quantity);
        }
      }
    }

    for (let i = 0; i < productIds.length; i++) {
      if (productQtys[i] > maxQty) {
        maxQty = productQtys[i];
        bestId = productIds[i];
      }
    }

    if (bestId !== null) {
      let bestName = '-';
      for (let i = 0; i < allProducts.length; i++) {
        if (allProducts[i].id === bestId) {
          bestName = allProducts[i].name;
          break;
        }
      }
      this.bestSellerName = bestName;
    } else {
      this.bestSellerName = 'Belum ada data';
    }

    let minQty = Infinity;
    let leastId: any = null;
    if (allProducts.length > 0) {
      for (let i = 0; i < allProducts.length; i++) {
        const pId = allProducts[i].id;
        let qty = 0;
        let foundIndex = -1;
        for (let j = 0; j < productIds.length; j++) {
          if (productIds[j] === pId) {
            foundIndex = j;
            break;
          }
        }
        if (foundIndex > -1) {
          qty = productQtys[foundIndex];
        }
        if (qty < minQty) {
          minQty = qty;
          leastId = pId;
        }
      }
    }

    if (leastId !== null) {
      let leastName = '-';
      for (let i = 0; i < allProducts.length; i++) {
        if (allProducts[i].id === leastId) {
          leastName = allProducts[i].name;
          break;
        }
      }
      this.leastSoldName = leastName;
    } else {
      this.leastSoldName = 'Belum ada data';
    }
  }

  setOpen(isOpen: boolean) {
    this.isAlertOpen = isOpen;
  }
}
