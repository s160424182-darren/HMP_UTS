import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';
import { TransactionService } from '../services/transaction.service';
import { AnimationController } from '@ionic/angular';
import { Product } from '../models/simobile.model';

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

  constructor(
    private productService: ProductService,
    private transactionService: TransactionService,
    private animationCtrl: AnimationController,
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
    const today = new Date();
    let countToday = 0;
    let transactions = this.transactionService.getTransactions();

    for (let i = 0; i < transactions.length; i++) {
      let tx = transactions[i];
      if (tx.date.getDate() === today.getDate() &&
        tx.date.getMonth() === today.getMonth() &&
        tx.date.getFullYear() === today.getFullYear()) {
        countToday++;
      }
    }
    this.totalTransactionsToday = countToday;

    let maxQty = 0;
    let bestId: string | null = null;
    let productIds: string[] = [];
    let productQtys: number[] = [];

    for (let i = 0; i < transactions.length; i++) {
      let tx = transactions[i];
      for (let j = 0; j < tx.items.length; j++) {
        let item = tx.items[j];

        let foundIndex = -1;
        for (let k = 0; k < productIds.length; k++) {
          if (productIds[k] === item.product.id) {
            foundIndex = k;
          }
        }

        if (foundIndex > -1) {
          productQtys[foundIndex] += item.quantity;
        } else {
          productIds.push(item.product.id);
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

    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.totalProducts = products.length;
        if (bestId !== null) {
          let bestName = '-';
          for (let i = 0; i < products.length; i++) {
            if (products[i].id === bestId) {
              bestName = products[i].name;
              break;
            }
          }
          this.bestSellerName = bestName;
        } else {
          this.bestSellerName = 'Belum ada data';
        }
        this.cdr.markForCheck();
      },
      error: () => {
        this.cdr.markForCheck();
      }
    });
  }
}
