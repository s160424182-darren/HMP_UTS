import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { ProductCacheService } from '../services/product-cache';
import { Product } from '../models/simobile.model';

@Component({
  selector: 'app-produk-detail',
  templateUrl: './produk-detail.page.html',
  styleUrls: ['./produk-detail.page.scss'],
  standalone: false,
})
export class ProdukDetailPage implements OnInit {
  product: Product | undefined;
  isLoading: boolean = false;
  errorMessage: string = '';
  isAlertOpen: boolean = false;
  alertHeader: string = 'Informasi';
  alertMessage: string = '';
  shouldNavigateBack: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cacheService: ProductCacheService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  async loadData() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id === null) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    if (!navigator.onLine) {
      await this.loadFromCache(id);
      return;
    }

    this.productService.getProductById(id).subscribe({
      next: (data: Product) => {
        this.product = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: async () => {
        await this.loadFromCache(id);
      }
    });
  }

  private async loadFromCache(id: string) {
    const cachedProduct = await this.cacheService.getCachedProductById(id);
    this.isLoading = false;
    if (cachedProduct) {
      this.product = cachedProduct;
      this.errorMessage = '';
    } else {
      this.errorMessage = 'Gagal memuat detail produk dari server.';
      this.alertHeader = 'Error';
      this.alertMessage = this.errorMessage;
      this.shouldNavigateBack = false;
      this.isAlertOpen = true;
    }
    this.cdr.markForCheck();
  }

  goToEdit() {
    if (this.product) {
      this.router.navigate(['/produk-form', this.product.id]);
    }
  }

  deleteProduct() {
    if (!this.product) {
      return;
    }

    this.isLoading = true;
    this.cdr.markForCheck();

    this.productService.removeProduct(this.product.id).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        if (response.result === 'success') {
          this.alertHeader = 'Sukses';
          this.alertMessage = 'Produk berhasil dihapus';
          this.shouldNavigateBack = true;
        } else {
          this.alertHeader = 'Gagal';
          this.alertMessage = response.message ? response.message : 'Gagal menghapus produk';
          this.shouldNavigateBack = false;
        }
        this.isAlertOpen = true;
        this.cdr.markForCheck();
      },
      error: () => {
        this.isLoading = false;
        this.alertHeader = 'Error';
        this.alertMessage = 'Gagal terhubung ke server saat menghapus produk.';
        this.shouldNavigateBack = false;
        this.isAlertOpen = true;
        this.cdr.markForCheck();
      }
    });
  }

  onAlertDismiss() {
    this.isAlertOpen = false;
    if (this.shouldNavigateBack) {
      this.router.navigate(['/produk']);
    }
  }
}
