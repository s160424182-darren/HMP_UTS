import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer, Transaction } from '../models/simobile.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  // Sama dengan baseUrl di ProductService (Person 1)
  private baseUrl = 'https://ubaya.fun/hybrid/160424182/';

  constructor(private http: HttpClient) {}

  // Mengambil daftar transaksi beserta Nested JSON (customer & items)
  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.baseUrl + 'get_transactions.php');
  }

  // Mengirim transaksi baru + data pelanggan + array item ke server
  addTransaction(customer: Customer, items: any[], total: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    const formattedItems: any[] = [];
    for (let i = 0; i < items.length; i++) {
      formattedItems.push({
        product_id: items[i].product.id,
        product_name: items[i].product.name,
        sellPrice: items[i].product.sellPrice,
        quantity: items[i].quantity
      });
    }

    const body = new URLSearchParams();
    body.set('customer_name', customer.name);
    body.set('customer_phone', customer.phone);
    body.set('customer_address', customer.address);
    body.set('total', total.toString());
    body.set('items', JSON.stringify(formattedItems));
    const urlEncodedData = body.toString();

    return this.http.post(
      this.baseUrl + 'add_transaction.php',
      urlEncodedData,
      { headers }
    );
  }
}
