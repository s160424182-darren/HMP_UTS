export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  buyPrice: number;
  sellPrice: number;
  image: string;
}

export interface Customer {
  name: string;
  phone: string;
  address: string;
}

export interface TransactionItem {
  product_id: string;
  product_name: string;
  sellPrice: number;
  quantity: number;
}

export interface Transaction {
  id: string;
  date: string;
  total: number;
  customer: Customer;
  items: TransactionItem[];
}

export interface Branch {
  name: string;
  address: string;
  hours: string;
  lat: number;
  lon: number;
}
