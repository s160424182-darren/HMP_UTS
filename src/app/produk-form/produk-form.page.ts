import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/simobile.model';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-produk-form',
  templateUrl: './produk-form.page.html',
  styleUrls: ['./produk-form.page.scss'],
  standalone: false,
})
export class ProdukFormPage implements OnInit {

  new_name: string = '';
  new_category: string = '';
  new_stock: number = 0;
  new_buyPrice: number = 0;
  new_sellPrice: number = 0;
  new_image: string = '';

  imageType: string = 'URL';
  base64: any = '';

  errors: { [key: string]: string } = {};
  showAlert: boolean = false;
  alertHeader: string = 'Sukses';
  alertMessage: string = '';
  alertButtons = ['OK'];
  isLoading: boolean = false;
  shouldNavigateBack: boolean = false;

  editId: any = null;

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.editId = this.route.snapshot.paramMap.get('id');

    if (this.editId !== null) {
      this.isLoading = true;
      this.cdr.markForCheck();

      this.productService.getProductById(this.editId).subscribe({
        next: (product: Product) => {
          this.isLoading = false;
          if (product) {
            this.new_name = product.name;
            this.new_category = product.category;
            this.new_stock = product.stock;
            this.new_buyPrice = product.buyPrice;
            this.new_sellPrice = product.sellPrice;
            this.new_image = product.image;
          }
          this.cdr.markForCheck();
        },
        error: () => {
          this.isLoading = false;
          this.alertHeader = 'Error';
          this.alertMessage = 'Gagal mengambil data produk dari server.';
          this.shouldNavigateBack = false;
          this.showAlert = true;
          this.cdr.markForCheck();
        }
      });
    }
  }

  async captureImage() {
    try {
      const image = await Camera.getPhoto({
        quality: 50,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera
      });
      const base64Image = 'data:image/png;base64,' + image.base64String;
      this.base64 = base64Image;
      this.cdr.markForCheck();
    } catch (error) {
      this.alertHeader = 'Error';
      this.alertMessage = 'Izin kamera ditolak atau kamera tidak tersedia.';
      this.shouldNavigateBack = false;
      this.showAlert = true;
      this.cdr.markForCheck();
    }
  }

  validate(): boolean {
    this.errors = {};
    let isValid: boolean = true;

    if (!this.new_name || this.new_name.trim() === '') {
      this.errors['name'] = 'Nama produk wajib diisi';
      isValid = false;
    }
    if (!this.new_category || this.new_category.trim() === '') {
      this.errors['category'] = 'Kategori wajib diisi';
      isValid = false;
    }
    if (this.new_stock === null || this.new_stock === undefined || this.new_stock < 0) {
      this.errors['stock'] = 'Stok tidak boleh negatif';
      isValid = false;
    }
    if (!this.new_buyPrice || this.new_buyPrice <= 0) {
      this.errors['buyPrice'] = 'Harga beli harus lebih dari 0';
      isValid = false;
    }
    if (!this.new_sellPrice || this.new_sellPrice <= 0) {
      this.errors['sellPrice'] = 'Harga jual harus lebih dari 0';
      isValid = false;
    }
    return isValid;
  }

  deleteProduct() {
    if (this.editId !== null) {
      this.isLoading = true;
      this.cdr.markForCheck();

      this.productService.removeProduct(this.editId).subscribe({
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
          this.showAlert = true;
          this.cdr.markForCheck();
        },
        error: () => {
          this.isLoading = false;
          this.alertHeader = 'Error';
          this.alertMessage = 'Gagal terhubung ke server saat menghapus produk.';
          this.shouldNavigateBack = false;
          this.showAlert = true;
          this.cdr.markForCheck();
        }
      });
    }
  }

  saveProduct() {
    if (!this.validate()) {
      return;
    }

    if (this.imageType === 'Camera' && this.base64) {
      this.isLoading = true;
      this.cdr.markForCheck();
      this.productService.uploadImage(this.new_name, this.base64).subscribe({
        next: (res: any) => {
          if (res && res.result === 'success') {
            this.new_image = 'https://ubaya.fun/hybrid/160424182/images/' + (res.filename ? res.filename : this.new_name + '.png');
            this.submitProduct();
          } else {
            this.isLoading = false;
            this.alertHeader = 'Error';
            this.alertMessage = 'Gagal upload foto ke server.';
            this.shouldNavigateBack = false;
            this.showAlert = true;
            this.cdr.markForCheck();
          }
        },
        error: () => {
          this.isLoading = false;
          this.alertHeader = 'Error';
          this.alertMessage = 'Gagal upload foto ke server.';
          this.shouldNavigateBack = false;
          this.showAlert = true;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.submitProduct();
    }
  }

  submitProduct() {
    this.isLoading = true;
    this.cdr.markForCheck();

    if (this.editId !== null) {
      const updatedProduct: Product = {
        id: this.editId,
        name: this.new_name,
        category: this.new_category,
        stock: this.new_stock,
        buyPrice: this.new_buyPrice,
        sellPrice: this.new_sellPrice,
        image: this.new_image
      };
      this.productService.updateProduct(updatedProduct).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          if (response.result === 'success') {
            this.alertHeader = 'Sukses';
            this.alertMessage = 'Produk berhasil diedit';
            this.shouldNavigateBack = true;
          } else {
            this.alertHeader = 'Gagal';
            this.alertMessage = response.message ? response.message : 'Gagal update produk';
            this.shouldNavigateBack = false;
          }
          this.showAlert = true;
          this.cdr.markForCheck();
        },
        error: () => {
          this.isLoading = false;
          this.alertHeader = 'Error';
          this.alertMessage = 'Gagal terhubung ke server saat update produk.';
          this.shouldNavigateBack = false;
          this.showAlert = true;
          this.cdr.markForCheck();
        }
      });
    } else {
      const newProduct = {
        name: this.new_name,
        category: this.new_category,
        stock: this.new_stock,
        buyPrice: this.new_buyPrice,
        sellPrice: this.new_sellPrice,
        image: this.new_image
      };
      this.productService.addProduct(newProduct).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          if (response.result === 'success') {
            this.alertHeader = 'Sukses';
            this.alertMessage = 'Produk berhasil ditambahkan';
            this.shouldNavigateBack = true;
          } else {
            this.alertHeader = 'Gagal';
            this.alertMessage = response.message ? response.message : 'Gagal menambah produk';
            this.shouldNavigateBack = false;
          }
          this.showAlert = true;
          this.cdr.markForCheck();
        },
        error: () => {
          this.isLoading = false;
          this.alertHeader = 'Error';
          this.alertMessage = 'Gagal terhubung ke server saat menambah produk.';
          this.shouldNavigateBack = false;
          this.showAlert = true;
          this.cdr.markForCheck();
        }
      });
    }
  }

  onAlertDismiss() {
    this.showAlert = false;
    if (this.shouldNavigateBack) {
      this.router.navigate(['/produk']);
    }
  }
}
