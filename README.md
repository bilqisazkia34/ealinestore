# ✦ Ealine Smart Store

Ealine Smart Store adalah antarmuka web e-commerce modern yang menjual berbagai aksesoris dan gadget premium seperti Headphone ANC, Smartwatch, Keyboard Mekanis, dan Lampu Pintar. Proyek ini dibangun murni menggunakan HTML, CSS, dan Vanilla JavaScript.

## 🚀 Fitur Utama

* **Antarmuka Responsif & Modern:** Desain antarmuka yang bersih (clean UI) dengan elemen *glassmorphism* dan gradien warna yang menarik.
* **Navigasi Dinamis:** Dilengkapi dengan sistem navigasi yang rapi dan indikator *badge* untuk keranjang belanja (cart).
* **Kategori Produk Terstruktur:** Memudahkan pengguna mencari produk berdasarkan kategori utama:
* 🎧 Audio (Headphone & TWS)
* ⌚ Wearables (Smartwatch & Pelacak)
* ⌨️ Perangkat Input (Keyboard & Mouse)
* 💡 Pencahayaan (Lampu Pintar RGB)


* **Render Produk Dinamis:** Menampilkan daftar produk unggulan/terlaris yang dirender secara dinamis melalui JavaScript (`products.js`).
* **Sistem Keranjang Belanja:** Terintegrasi dengan fungsi `addToCart` untuk menambahkan barang secara instan (menggunakan Vanilla JS).
* **Formulir Newsletter:** Fitur langganan *newsletter* dengan validasi sederhana dan pop-up *toast notification*.

## 🛠️ Teknologi yang Digunakan

* **HTML5:** Struktur semantik web.
* **CSS3:** Desain kustom, variabel CSS, efek visual, dan layout responsif (tanpa framework).
* **Vanilla JavaScript (ES6+):** Manipulasi DOM, render data dinamis, dan fungsionalitas interaktif toko.

## 📁 Struktur Folder (Asumsi)

Berdasarkan *resource* yang dipanggil di dalam file `index.html`, berikut adalah struktur direktori yang dibutuhkan agar website berjalan dengan baik:

```text
ealine-smart-store/
│
├── assets/
│   └── lumina-headphones.jpg    # Gambar untuk hero section
├── css/
│   └── style.css                # File styling utama
├── js/
│   ├── app.js                   # Logika utama aplikasi (cart, navigasi, UI/UX)
│   └── products.js              # Database/array produk dalam bentuk JSON/JS object
├── index.html                   # Halaman beranda
├── shop.html                    # Halaman katalog produk
├── product.html                 # Halaman detail produk
└── cart.html                    # Halaman keranjang belanja

```

## 💻 Cara Menjalankan Proyek

Proyek ini tidak memerlukan *build tools* atau dependensi khusus. Untuk menjalankannya:

1. Unduh atau *clone* repositori ini.
2. Pastikan semua file berada dalam struktur folder yang benar sesuai daftar di atas.
3. Buka file `index.html` menggunakan peramban web (browser) modern apa pun (Chrome, Firefox, Safari, Edge).
4. *Opsional:* Untuk pengalaman pengembangan terbaik, Anda bisa menggunakan ekstensi seperti **Live Server** di VS Code.

## 📞 Informasi Kontak & Hak Cipta

Proyek ini merupakan karya berhak cipta tahun 2026.

* **Pengembang:** Bilqis Azkia Nur Azizah
* **Email:** bilqisazkia34@gmail.com
* **Telepon:** (+62) 877-7552-4383
* **Lokasi:** Tasikmalaya, Indonesia
