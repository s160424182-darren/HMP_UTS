import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/simobile.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl: string = 'https://ubaya.fun/hybrid/160424182/';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.baseUrl + 'get_products.php');
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(this.baseUrl + 'get_product_detail.php?id=' + encodeURIComponent(id));
  }

  addProduct(product: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams();
    body.set('name', product.name);
    body.set('category', product.category);
    body.set('stock', product.stock.toString());
    body.set('buyPrice', product.buyPrice.toString());
    body.set('sellPrice', product.sellPrice.toString());
    body.set('image', product.image ? product.image : '');
    const urlEncodedData = body.toString();
    return this.http.post(this.baseUrl + 'add_product.php', urlEncodedData, { headers });
  }

  updateProduct(updatedProduct: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams();
    body.set('id', updatedProduct.id.toString());
    body.set('name', updatedProduct.name);
    body.set('category', updatedProduct.category);
    body.set('stock', updatedProduct.stock.toString());
    body.set('buyPrice', updatedProduct.buyPrice.toString());
    body.set('sellPrice', updatedProduct.sellPrice.toString());
    body.set('image', updatedProduct.image ? updatedProduct.image : '');
    const urlEncodedData = body.toString();
    return this.http.post(this.baseUrl + 'update_product.php', urlEncodedData, { headers });
  }

  removeProduct(id: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams();
    body.set('id', id.toString());
    const urlEncodedData = body.toString();
    return this.http.post(this.baseUrl + 'delete_product.php', urlEncodedData, { headers });
  }

  uploadImage(p_name: string, p_base64: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams();
    body.set('name', p_name.toString());
    body.set('base64', p_base64.toString());
    const urlEncodedData = body.toString();
    return this.http.post(this.baseUrl + 'upload_image.php', urlEncodedData, { headers });
  }
}
