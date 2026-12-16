import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { ProductCacheService } from '../services/product-cache';
import { Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { Product } from '../models/simobile.model';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false,
})
export class ProdukPage implements OnInit, OnDestroy {
  searchQuery: string = '';
  isAlertOpen = false;
  alertHeader = 'Informasi';
  alertMessage = '';
  isLoading: boolean = false;
  errorMessage: string = '';
  isOffline: boolean = false;
  isFromCache: boolean = false;

  localProducts: Product[] = [];

  private onlineHandler = () => {
    this.isOffline = false;
    this.isFromCache = false;
    this.loadData();
    this.cdr.markForCheck();
  };

  private offlineHandler = () => {
    this.isOffline = true;
    this.cdr.markForCheck();
  };

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private cacheService: ProductCacheService,
    private router: Router,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.isOffline = !navigator.onLine;
    window.addEventListener('online', this.onlineHandler);
    window.addEventListener('offline', this.offlineHandler);
    this.loadData();
  }

  ngOnDestroy() {
    window.removeEventListener('online', this.onlineHandler);
    window.removeEventListener('offline', this.offlineHandler);
  }

  ionViewWillEnter() {
    this.isOffline = !navigator.onLine;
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

  async loadData() {
    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    if (!navigator.onLine) {
      this.isOffline = true;
      await this.loadFromCache();
      return;
    }

    this.productService.getProducts().subscribe({
      next: async (data: Product[]) => {
        this.localProducts = data;
        this.isOffline = false;
        this.isFromCache = false;
        this.isLoading = false;
        await this.cacheService.saveProducts(data);
        this.cdr.markForCheck();
      },
      error: async () => {
        await this.loadFromCache();
      }
    });
  }

  private async loadFromCache() {
    const cached = await this.cacheService.getCachedProducts();
    this.isLoading = false;
    if (cached.length > 0) {
      this.localProducts = cached;
      this.isFromCache = true;
      this.errorMessage = '';
    } else {
      this.errorMessage = 'Gagal memuat daftar produk dari server.';
      this.alertHeader = 'Error';
      this.alertMessage = this.errorMessage;
      this.isAlertOpen = true;
    }
    this.cdr.markForCheck();
  }

  get filteredProducts() {
    if (this.searchQuery === '') {
      return this.localProducts;
    }
    let result: Product[] = [];
    for (let i = 0; i < this.localProducts.length; i++) {
      let p = this.localProducts[i];
      if (p.name.toLowerCase().indexOf(this.searchQuery.toLowerCase()) > -1) {
        result.push(p);
      }
    }
    return result;
  }

  trackById(index: number, product: Product) {
    return product.id;
  }

  addToCart(product: Product, event: Event) {
    event.stopPropagation();
    if (product.stock > 0) {
      this.cartService.addToCart(product, 1);

      this.alertHeader = 'Informasi';
      this.alertMessage = product.name + ' ditambahkan ke keranjang';
      this.isAlertOpen = true;
    }
  }

  setOpen(isOpen: boolean) {
    this.isAlertOpen = isOpen;
  }

  goToDetail(id: string) {
    this.router.navigate(['/produk-detail', id]);
  }

  goToCart() {
    this.router.navigate(['/keranjang']);
  }

  goToAdd() {
    this.router.navigate(['/produk-form']);
  }

  chunkArray(arr: any[], chunkSize: number): any[][] {
    const result: any[][] = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      const chunk: any[] = [];
      for (let j = i; j < i + chunkSize && j < arr.length; j++) {
        chunk.push(arr[j]);
      }
      result.push(chunk);
    }
    return result;
  }

  get chunkedProducts(): any[][] {
    return this.chunkArray(this.filteredProducts, 2);
  }
}
