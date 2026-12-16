# SI MOBILE (Sistem Informasi Penjualan Mobile)

SI MOBILE adalah aplikasi berbasis Ionic-Angular (PWA) yang dibuat untuk mengelola data produk, keranjang belanja, riwayat transaksi, dan lokasi cabang toko secara interaktif. Aplikasi ini dibuat dengan struktur navigasi Side Menu dan Tabs.

- **URL PWA:** https://pwa160424182.ubaya.fun
- **Backend API Base URL:** https://ubaya.fun/hybrid/160424182/

##  Cara Instalasi

Pastikan telah menginstall [Node.js](https://nodejs.org/) dan [Ionic CLI](https://ionicframework.com/docs/intro/cli) di perangkat Anda.

1. **Clone repositori** ini atau ekstrak folder proyek ke komputer Anda.
2. Buka Terminal atau Command Prompt, lalu arahkan ke dalam direktori proyek:
   ```bash
   cd SIMOBILE
   ```
3. Install Dependency yang dibutuhkan:
   ```bash
   npm install --force
   ```

##  Cara Menjalankan Aplikasi

Setelah proses instalasi selesai, Anda dapat menjalankan aplikasi secara lokal di browser dengan perintah berikut:
1.  ```bash
    ionic serve
    ```
2. Untuk build production PWA (hasil di folder `www/`):
    ```bash
    ionic build --prod
    ```

##  Cara Menjalankan & Konfigurasi Backend (Web Service)

Aplikasi ini terhubung ke backend **PHP + MySQL** yang di-host pada `https://ubaya.fun/hybrid/160424182/`.

1. **Setup Database MySQL:**
   - Buka phpMyAdmin dan pilih database `hybrid_160424182`.
   - Import atau jalankan isi file `backend/simobile.sql` untuk membuat tabel `products`, `transactions`, `transaction_items` serta data awal produk.
   - Kredensial database di file PHP:
     - Host: `localhost`
     - Username / Database: `hybrid_160424182`
     - Password: `ubaya`
2. **Upload File Web Service (`backend/*.php`):**
   - Upload seluruh file PHP dari folder `backend/` ke direktori server `hybrid/160424182/`:
     - `get_products.php` (ambil daftar produk)
     - `get_product_detail.php` (ambil detail 1 produk berdasarkan `id`)
     - `add_product.php` (tambah produk baru)
     - `update_product.php` (ubah data produk)
     - `delete_product.php` (hapus produk)
     - `get_transactions.php` (ambil riwayat transaksi dalam format Nested JSON)
     - `add_transaction.php` (simpan transaksi baru, item transaksi, dan kurangi stok produk)
     - `upload_image.php` (simpan foto kamera Base64 ke folder `images/`)
   - Pastikan folder `images/` pada server memiliki hak akses tulis (`chmod 777 images/`).
3. **Konfigurasi Endpoint di Frontend:**
   - `src/app/services/product.service.ts` (`baseUrl`)
   - `src/app/services/transaction.service.ts` (`baseUrl`)
   - `src/app/produk-form/produk-form.page.ts` (URL folder `images/` saat upload kamera)
4. **Pengujian PWA & Mode Offline:**
   - Buka `https://pwa160424182.ubaya.fun`, install ke Home Screen, lalu buka halaman **Produk** saat online agar data tersimpan di IndexedDB.
   - Matikan koneksi internet: halaman **Produk** tetap menampilkan cache terakhir dari IndexedDB, **Keranjang** dan **Tema** tetap tersimpan di Local Storage, dan halaman fallback `/offline` tersedia saat koneksi terputus total. Nyalakan kembali internet untuk sinkronisasi otomatis.

#  Daftar Fitur yang Berhasil Diimplementasikan

Aplikasi ini mencakup seluruh fitur operasional sistem manajemen toko yang terhubung ke REST API dan mendukung mode offline (IndexedDB & PWA).

## 1. Dashboard Interaktif
-  Menampilkan ringkasan data toko secara real-time dari server.
-  Menghitung total produk yang terdaftar.
-  Menghitung total transaksi yang terjadi pada hari ini.
-  Menampilkan nama produk dengan penjualan terbanyak (Best Seller) dan penjualan paling sedikit (Produk Kurang Laris).
## 2. Manajemen Produk (CRUD)
-  Katalog Produk: Menampilkan daftar seluruh produk dengan gambar thumbnail, nama, kategori, harga, dan sisa stok.
-  Detail Produk: Menampilkan informasi spesifik produk yang diklik serta tombol edit dan hapus.
-  Tambah Produk: Form input untuk menambahkan produk baru ke dalam katalog via API.
-  Edit Produk: Memperbarui data produk yang sudah ada (harga, stok, nama, gambar) dan menyimpannya kembali ke server via API.
## 3. Sistem Keranjang Belanja (Cart)
-  Memasukkan produk dari katalog ke dalam keranjang belanja.
-  Tombol action untuk mengatur jumlah barang (`+`/`-`) dan menghapus barang dari keranjang belanja.
-  Kalkulasi total harga belanjaan secara otomatis.
-  Menampilkan alert peringatan apabila stok produk tidak mencukupi permintaan.
## 4. Checkout & Transaksi
-  Input data pelanggan (Nama, No. HP, Alamat) sebelum konfirmasi transaksi.
-  Tombol Konfirmasi Transaksi yang secara otomatis:
-  Mengurangi stok asli dari produk yang dibeli di database server.
-  Menyimpan data transaksi beserta data pelanggan dan item ke server melalui API.
-  Mengosongkan keranjang belanja.
-  Menampilkan Alert Box bahwa transaksi berhasil.
## 5. Riwayat Transaksi (History)
-  Menampilkan seluruh daftar riwayat transaksi dari server.
-  Dilengkapi dengan tanggal transaksi, total pembayaran, data pelanggan, dan rincian kuantitas produk yang dibeli.
## 6. Fitur Tambahan (Settings & Profile)
-  Pengaturan Dark Mode: Pilihan tema Mode Terang / Mode Gelap yang tersimpan di Local Storage.
-  Profil Pengguna.
-  Halaman Tentang: Menampilkan informasi mengenai aplikasi ini.
## 7. Navigasi Lanjutan
- Side Menu: Akses cepat ke halaman Dashboard, Produk, Transaksi, Lokasi Cabang, Profil, Pengaturan, dan Tentang Aplikasi.
- Bottom Tabs: Navigasi bawah untuk Dashboard, Produk, Transaksi, dan Profil.
## 8. Integrasi Web Service & CRUD API
- Seluruh data produk dan transaksi diambil dan disimpan ke backend PHP/MySQL melalui `HttpClient` dan `URLSearchParams` dengan indikator loading dan pesan error yang jelas di setiap pemanggilan API.
## 9. Penanganan Nested JSON
- Endpoint `get_transactions.php` mengembalikan struktur JSON bersarang (objek `customer` dan array `items` di dalam setiap transaksi) yang dipetakan menggunakan interface TypeScript di `src/app/models/simobile.model.ts`.
## 10. Local Storage
- Menyimpan preferensi tema gelap/terang (`simobile_theme`) dan isi keranjang yang belum checkout (`simobile_cart`) agar tidak hilang saat aplikasi ditutup.
## 11. Camera Handling
- Mengambil foto produk langsung dari kamera perangkat menggunakan `@capacitor/camera` + `@ionic/pwa-elements` dan mengunggahnya ke server (`upload_image.php`), dilengkapi penanganan jika izin kamera ditolak.
## 12. IndexedDB untuk Mode Offline
- Menyimpan cache data katalog produk menggunakan `Dexie.js` (`ProductCacheService`) agar daftar produk tetap dapat dilihat saat offline, serta melakukan sinkronisasi otomatis berkala saat koneksi internet kembali tersedia.
## 13. Progressive Web App (PWA)
- Dapat di-install ke home screen menggunakan `@angular/pwa` (`manifest.webmanifest`, icon aplikasi, splash screen, dan service worker `ngsw-worker.js`) serta menyediakan halaman fallback `/offline`.
## 14. Peta Cabang dengan Leaflet
- Halaman `/lokasi` menampilkan 3 lokasi cabang toko Bu Marni menggunakan `Leaflet` dan `Geolocation`; setiap marker dapat diklik untuk menampilkan popup informasi cabang (nama, alamat, jam operasional).
