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
    await this.clearCache();
    for (let i = 0; i < products.length; i++) {
      const existing = await this.productsTable.where('id').equals(products[i].id).first();
      if (existing) {
        await this.productsTable.update(products[i].id, products[i]);
      } else {
        await this.productsTable.add(products[i]);
      }
    }
  }

  async getCachedProducts(): Promise<Product[]> {
    return await this.productsTable.toArray();
  }

  async getCachedProductById(id: string): Promise<any> {
    return await this.productsTable.get(id);
  }

  async clearCache(): Promise<void> {
    const allItems = await this.productsTable.toArray();
    for (let i = 0; i < allItems.length; i++) {
      await this.productsTable.delete(allItems[i].id);
    }
  }
}
