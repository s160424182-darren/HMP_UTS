import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'simobile_cart';
  private cartItems: any[] = [];

  constructor() {
    this.loadCart();
  }

  // Baca keranjang dari localStorage saat aplikasi dibuka
  private loadCart() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      try {
        this.cartItems = JSON.parse(saved);
      } catch (e) {
        this.cartItems = [];
      }
    } else {
      this.cartItems = [];
    }
  }

  // Simpan keranjang ke localStorage setiap kali isinya berubah
  private saveCart() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.cartItems));
  }

  getCart() {
    return this.cartItems;
  }

  addToCart(product: any, quantity: number = 1) {
    let found = false;
    for (let i in this.cartItems) {
      if (this.cartItems[i].product.id === product.id) {
        this.cartItems[i].quantity += quantity;
        found = true;
      }
    }

    if (!found) {
      this.cartItems.push({ product: product, quantity: quantity });
    }
    this.saveCart();
  }

  increaseQuantity(index: number): boolean {
    if (this.cartItems[index].quantity < this.cartItems[index].product.stock) {
      this.cartItems[index].quantity += 1;
      this.saveCart();
      return true;
    }
    return false;
  }

  decreaseQuantity(index: number) {
    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity -= 1;
      this.saveCart();
    } else {
      this.removeItem(index);
    }
  }

  getTotal(): number {
    let total = 0;
    for (let i in this.cartItems) {
      total += (this.cartItems[i].product.sellPrice * this.cartItems[i].quantity);
    }
    return total;
  }

  removeItem(index: number) {
    let newArray = [];
    for (let i = 0; i < this.cartItems.length; i++) {
      if (i !== index) {
        newArray.push(this.cartItems[i]);
      }
    }
    this.cartItems = newArray;
    this.saveCart();
  }

  clearCart() {
    this.cartItems = [];
    localStorage.removeItem(this.storageKey);
  }
}
