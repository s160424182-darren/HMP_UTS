import { Injectable } from '@angular/core';
import Dexie from 'dexie';
import { Product } from '../models/simobile.model';

@Injectable({
  providedIn: 'root'
})
export class ProductCacheService extends Dexie {
  productsTable: Dexie.Table<Product, string>;

  constructor() {
    super('SimobileCacheDB');
    this.version(1).stores({
      productsTable: 'id, name, category'
    });
    this.productsTable = this.table('productsTable');
  }

  async saveProducts(products: Product[]): Promise<void> {
    await this.productsTable.clear();
    for (let i = 0; i < products.length; i++) {
      await this.productsTable.put(products[i]);
    }
  }

  async getCachedProducts(): Promise<Product[]> {
    return await this.productsTable.toArray();
  }

  async getCachedProductById(id: string): Promise<Product | undefined> {
    return await this.productsTable.get(id);
  }

  async clearCache(): Promise<void> {
    await this.productsTable.clear();
  }
}
