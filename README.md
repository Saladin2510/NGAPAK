# 🍘 NGAPAK — Pusat Oleh-Oleh Khas Purwokerto

Website Company Profile, Katalog Produk, Sistem Pemesanan Inquiry/WhatsApp Checkout, serta Admin Dashboard Fullstack untuk **NGAPAK — Pusat Oleh-Oleh Khas Purwokerto**.

---

## 📌 Fitur Utama Website

### 🌐 Public Site:
1. **Beranda & Hero Section Interactive:**
   - Animasi GSAP reveal produk signature **Mino Kukus**.
   - Indikator **Status Buka/Tutup Toko Real-time** (09.00 – 21.00 WIB).
   - Card highlight 3 kategori utama (*Mino Kukus*, *Merchandise Lokal*, *Camilan Tradisional*).
   - Showcase 5 varian rasa Mino Kukus (*Cokelat, Keju, Matcha, Red Velvet, Kacang Hijau*).
2. **Katalog Produk (`/katalog`):**
   - Filter kategori produk interaktif & pencarian produk real-time.
   - Pilihan varian rasa Mino Kukus dengan badge warna khusus.
3. **Detail Produk (`/produk/[slug]`):**
   - Rincian deskripsi, varian rasa, harga, dan kalkulasi jumlah pesanan.
4. **Keranjang & Checkout Inquiry (`/keranjang`):**
   - Pengelolaan keranjang belanja (*add/edit/remove*).
   - Form data pembeli (Nama, No. WhatsApp, Catatan/Waktu Pengambilan).
   - Penyimpanan otomatis ke database & tombol direct redirect ke WhatsApp Admin toko.
5. **Lokasi Toko (`/lokasi`) & Kontak (`/kontak`):**
   - Embed Google Maps interaktif & petunjuk arah.
   - Form inquiry khusus pre-order rombongan bus wisata / instansi.

### 🛡️ Admin Dashboard (`/admin`):
- **Otentikasi Login Aman:** Session/JWT berbasis cookie HTTP-only dengan hashed password (`bcryptjs`).
- **Overview Dashboard (`/admin/dashboard`):** Grafik omset penjualan, total order, order pending, dan list pesanan terbaru.
- **CRUD Produk & Varian (`/admin/produk`):** Tambah/edit/hapus produk, override harga varian rasa, serta toggle stok (*Ready/Habis*).
- **CRUD Kategori (`/admin/kategori`):** Manajemen kategori produk.
- **Manajemen Pesanan (`/admin/pesanan`):** Perbarui status order (*PENDING*, *DIPROSES*, *SIAP DIAMBIL*, *SELESAI*, *BATAL*) & catatan internal.
- **Pengaturan Konten Toko (`/admin/konten`):** Ubah alamat, jam operasional, link Maps, dan profil cerita toko tanpa sentuh kode.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS (Custom Theme Token & Visual Motif Banyumas)
- **Database & ORM:** Prisma ORM dengan SQLite (zero-config local database)
- **Animasi:** GSAP + `@gsap/react` + `ScrollTrigger` + `Lenis` (Smooth Scroll)
- **Icons & Auth:** `lucide-react`, `bcryptjs`, `jsonwebtoken`

---

## 🚀 Panduan Setup & Menjalankan Project (Untuk Tim Developer)

Ikuti langkah-langkah di bawah ini untuk menjalankan project ini di komputer masing-masing dari GitHub:

### 1. Prasyarat Sistem
Pastikan perangkat Anda sudah terinstall:
- **Node.js** (Versi 18.x atau versi 20.x direkomendasikan)
- **Git**

Cek versi Node.js di terminal:
```bash
node -v
```

---

### 2. Clone Repository dari GitHub
Buka terminal / Command Prompt / Git Bash, lalu jalankan:
```bash
git clone <URL_REPOSITORY_GITHUB_ANDA>
cd website-ngapak
```

---

### 3. Install Dependensi NPM
Jalankan perintah berikut untuk meng-install seluruh package dependensi yang dibutuhkan:
```bash
npm install --legacy-peer-deps
```

---

### 4. Setup Environment Variable (`.env`)
Buat berkas bernama `.env` di root direktori project (atau salin dari `.env.example`):

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="ngapak_purwokerto_super_secret_key_2026"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_WHATSAPP_NUMBER="6281234567890"
```

---

### 5. Setup & Generate Database (Prisma SQLite)
Jalankan perintah berikut untuk membuat struktur tabel database SQLite dan mengisi data awal (*seed data* produk & admin):

```bash
# 1. Buat struktur tabel database
npx prisma db push

# 2. Isi data awal (Admin, Kategori, Produk Mino Kukus, Varian, Settings)
node prisma/seed.mjs
```

---

### 6. Jalankan Server Development
Jalankan dev server dengan perintah:
```bash
npm run dev
```

Buka browser dan akses alamat berikut:
- **Website Publik:** [http://localhost:3000](http://localhost:3000)
- **Admin Dashboard:** [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

---

## 🔑 Kredensial Login Admin Default

| Parameter | Kredensial |
|---|---|
| **URL Login** | `http://localhost:3000/admin/login` |
| **Username** | `admin` |
| **Password** | `adminngapak123` |

---

## 📁 Struktur Direktori Project

```
WEBSITE NGAPAK/
├── prisma/
│   ├── schema.prisma          # Skema Database Prisma (SQLite)
│   └── seed.mjs               # Seed script data awal
├── public/
│   └── images/                # Asset gambar produk & kategori
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root Layout + Font & Providers
│   │   ├── page.tsx           # Home Page (Hero, Signature Mino, Categories, Location)
│   │   ├── tentang/           # Halaman Tentang NGAPAK & Filosofi
│   │   ├── katalog/           # Halaman Katalog Produk (Filter, Search)
│   │   ├── produk/[slug]/     # Halaman Detail Produk & Varian Selector
│   │   ├── keranjang/         # Halaman Keranjang & Form Checkout Inquiry
│   │   ├── lokasi/            # Halaman Lokasi & Jam Buka (Embed Map, Live Indicator)
│   │   ├── kontak/            # Halaman Kontak & Pre-Order Rombongan
│   │   ├── admin/             # Portal Admin Dashboard (/login, /dashboard, /produk, /pesanan, /konten)
│   │   └── api/               # API Routes (Products, Categories, Orders, Auth, Content)
│   ├── components/
│   │   ├── ui/                # Navbar, Footer, CartDrawer
│   │   ├── public/            # HeroSection, CategoryGrid, SignatureMinoSection, LocationWidget
│   │   ├── admin/             # AdminSidebar
│   │   └── animations/        # SmoothScroll (Lenis)
│   ├── lib/
│   │   ├── prisma.ts          # Singleton Prisma Client
│   │   ├── auth.ts            # JWT Authentication Helpers
│   │   ├── cart-context.tsx   # React Cart State Context
│   │   └── utils.ts           # Format Rupiah, Store Open Status Checker, WhatsApp Link Generator
│   └── globals.css            # Custom Design System Tokens & Motif Banyumas Utilities
├── README.md
├── package.json
└── tailwind.config.ts
```

---

## 📝 Hak Cipta & Lisensi
© 2026 **NGAPAK — Pusat Oleh-Oleh Khas Purwokerto**.
Dibuat untuk memajukan industri pariwisata & kuliner khas Banyumas.
