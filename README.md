# SI MOBILE (Sistem Informasi Penjualan Mobile)

SI MOBILE adalah aplikasi kasir dan manajemen inventaris berbasis **Ionic-Angular** dan **Progressive Web App (PWA)** untuk mengelola data produk, keranjang belanja, riwayat transaksi, dan lokasi cabang toko secara interaktif.

## 1. Link Aplikasi & Server
- **URL PWA:** https://pwa160424182.ubaya.fun
- **Backend API Base URL:** https://ubaya.fun/hybrid/160424182/

## 2. Cara Instalasi & Menjalankan Frontend
Pastikan sudah menginstall [Node.js](https://nodejs.org/) dan [Ionic CLI](https://ionicframework.com/docs/intro/cli).

1. Clone repository dan masuk ke folder proyek:
   ```bash
   git clone https://github.com/s160424182-darren/HMP_UTS.git
   cd HMP_UTS
   ```
2. Install seluruh dependency yang dibutuhkan:
   ```bash
   npm install --force
   ```
3. Jalankan aplikasi di browser secara lokal:
   ```bash
   ionic serve
   ```
4. Untuk build production PWA (output masuk ke folder `www/`):
   ```bash
   ionic build --prod
   ```

## 3. Cara Menjalankan & Konfigurasi Backend / Web Service
Backend menggunakan **PHP + MySQL** (mysqli prepared statements) yang di-host di `https://ubaya.fun/hybrid/160424182/`.

1. **Setup Database MySQL (`hybrid_160424182`):**
   - Buka phpMyAdmin dan pilih database `hybrid_160424182`.
   - Jalankan atau import file `backend/simobile.sql` untuk membuat tabel `products`, `transactions`, `transaction_items` beserta data awal produk.
   - Kredensial database di file PHP:
     - Host: `localhost`
     - Username / Database: `hybrid_160424182`
     - Password: `ubaya`
2. **Upload File PHP (`backend/*.php`):**
   - Upload seluruh file PHP dari folder `backend/` ke direktori server `hybrid/160424182/`:
     - `get_products.php` — mengambil seluruh daftar produk
     - `get_product_detail.php` — mengambil detail 1 produk berdasarkan `id`
     - `add_product.php` — menambahkan produk baru ke database
     - `update_product.php` — mengubah data produk
     - `delete_product.php` — menghapus produk
     - `get_transactions.php` — mengambil riwayat transaksi dalam format **Nested JSON** (`customer` + `items[]`)
     - `add_transaction.php` — menyimpan transaksi baru, detail item, dan mengurangi stok produk
     - `upload_image.php` — menyimpan foto produk Base64 dari kamera ke folder `images/`
   - Pastikan folder `images/` pada server memiliki hak akses tulis (`chmod 777 images/`).
3. **Konfigurasi Base URL di Frontend:**
   - `src/app/services/product.service.ts` (`baseUrl`)
   - `src/app/services/transaction.service.ts` (`baseUrl`)
   - `src/app/produk-form/produk-form.page.ts` (`uploadImageIfNeeded`)

## 4. Cara Menguji PWA & Mode Offline
1. Buka `https://pwa160424182.ubaya.fun` di browser Chrome/Android, lalu pilih **Install App / Add to Home Screen** untuk memasang aplikasi beserta icon dan splash screen.
2. Buka halaman **Produk** saat online terlebih dahulu agar data tersimpan ke **IndexedDB (Dexie)**.
3. Matikan koneksi internet (atau aktifkan mode **Offline** di Chrome DevTools -> Network):
   - Buka ulang PWA yang terinstall → aplikasi tetap terbuka tanpa error browser.
   - Halaman **Produk** tetap menampilkan data produk terakhir dari cache IndexedDB beserta banner Mode Offline.
   - Halaman **Keranjang** dan **Mode Gelap** tetap tersimpan menggunakan **Local Storage**.
   - Menu yang membutuhkan internet akan mengarahkan ke halaman fallback `/offline`.
4. Nyalakan kembali koneksi internet → halaman **Produk** otomatis melakukan sinkronisasi ulang ke server.

## 5. Daftar Fitur yang Berhasil Diimplementasikan

### Fitur Operasional Toko (UTS)
1. **Dashboard Interaktif:** Ringkasan total produk, total transaksi hari ini, produk terlaris, dan produk kurang laris.
2. **Manajemen Produk (CRUD):** Katalog produk, pencarian, detail produk, tambah, edit, dan hapus produk.
3. **Sistem Keranjang Belanja:** Tambah ke keranjang, atur kuantitas (`+`/`-`), hapus item dengan sliding, kalkulasi total otomatis, dan validasi stok.
4. **Checkout & Transaksi:** Mengurangi stok produk di database, menyimpan transaksi + data pelanggan, mengosongkan keranjang, dan menampilkan alert konfirmasi.
5. **Riwayat Transaksi:** Menampilkan seluruh transaksi beserta detail pelanggan dan rincian barang menggunakan accordion.
6. **Pengaturan & Profil:** Pengaturan Dark Mode, halaman Profil, dan halaman Tentang Aplikasi.
7. **Navigasi:** Side Menu dan Bottom Tabs.

### Fitur Lanjutan (UAS)
1. **Integrasi Web Service (REST API):** Seluruh data produk dan transaksi diambil dari backend PHP/MySQL melalui `HttpClient` dengan indikator loading dan pesan error yang jelas.
2. **Penanganan Nested JSON:** Endpoint `get_transactions.php` mengembalikan transaksi dengan objek `customer` dan array `items` yang dipetakan dengan interface TypeScript di `src/app/models/simobile.model.ts`.
3. **CRUD Produk via API:** Tambah, ubah, dan hapus produk tersimpan permanen di database server.
4. **Local Storage:** Menyimpan isi keranjang yang belum checkout (`simobile_cart`) dan preferensi tema gelap/terang (`simobile_dark_mode`).
5. **Camera Handling:** Mengambil dan mengunggah foto produk menggunakan `@capacitor/camera` + `@ionic/pwa-elements` dengan penanganan jika izin kamera ditolak.
6. **IndexedDB untuk Mode Offline:** Menyimpan cache katalog produk menggunakan `Dexie.js` (`ProductCacheService`) dan melakukan sinkronisasi otomatis saat koneksi internet kembali tersedia.
7. **Konversi ke PWA:** Dilengkapi `manifest.webmanifest`, icon aplikasi, Service Worker (`ngsw-worker.js`), splash screen, dan halaman fallback `/offline`.
8. **Peta Cabang dengan Leaflet:** Halaman `/lokasi` menampilkan 3 lokasi cabang toko beserta marker interaktif dan popup info (nama, alamat, jam operasional) menggunakan `Leaflet` dan `Geolocation`.
