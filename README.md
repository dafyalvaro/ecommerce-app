# TokoKita - E-Commerce Website

Aplikasi e-commerce fullstack dibangun dengan **Next.js 14**, **PostgreSQL**, **Prisma ORM**, dan **Tailwind CSS**.

## Fitur

- **Autentikasi** — Register & Login menggunakan NextAuth.js (JWT + bcrypt)
- **Daftar Produk** — Grid produk dengan pencarian, filter kategori, dan pagination
- **Detail Produk** — Halaman detail lengkap dengan pilihan quantity
- **Keranjang Belanja** — Tambah, ubah quantity, hapus item (tersimpan di database)
- **Checkout** — Form data pengiriman dengan ringkasan pesanan
- **Riwayat Pesanan** — Lihat semua pesanan dengan status

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL |
| ORM | Prisma v5 |
| Auth | NextAuth.js v4 |
| Icons | Lucide React |

## Prasyarat

- Node.js 18+
- PostgreSQL database (lokal atau cloud — [Supabase](https://supabase.com), [Neon](https://neon.tech), [Railway](https://railway.app))

## Cara Menjalankan Secara Lokal

### 1. Clone repository

```bash
git clone <url-repo>
cd ecommerce-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Konfigurasi environment

Salin file `.env.example` menjadi `.env` dan isi dengan data Anda:

```bash
cp .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="jalankan: openssl rand -base64 32"
```

### 4. Setup database

```bash
# Buat tabel di database
npm run db:push

# Isi data awal (12 produk + akun demo)
npm run db:seed
```

### 5. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

### Akun Demo

Setelah menjalankan seed:
- **Email:** demo@tokokita.com
- **Password:** password123

## Struktur Project

```
ecommerce-app/
├── prisma/
│   ├── schema.prisma        # Model database
│   └── seed.ts              # Data awal
├── src/
│   ├── app/
│   │   ├── (auth)/          # Halaman login & register
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── api/             # API Routes
│   │   │   ├── auth/        # NextAuth + Register
│   │   │   ├── products/    # CRUD produk
│   │   │   ├── cart/        # Keranjang belanja
│   │   │   ├── categories/  # Kategori produk
│   │   │   └── orders/      # Pesanan
│   │   ├── cart/            # Halaman keranjang
│   │   ├── checkout/        # Halaman checkout
│   │   ├── orders/          # Riwayat pesanan
│   │   └── products/[id]/   # Detail produk
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   └── SessionProvider.tsx
│   ├── lib/
│   │   ├── auth.ts          # Konfigurasi NextAuth
│   │   ├── prisma.ts        # Prisma client singleton
│   │   └── utils.ts         # Helper functions
│   └── types/               # TypeScript types
├── .env.example
└── README.md
```

## Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Development server |
| `npm run build` | Build production |
| `npm run db:push` | Push schema ke database |
| `npm run db:seed` | Isi data awal |
| `npm run db:migrate` | Jalankan migration |
| `npm run db:studio` | Buka Prisma Studio |

## Deployment ke Vercel

1. Push ke GitHub
2. Import repo di [vercel.com](https://vercel.com)
3. Tambahkan environment variables:
   - `DATABASE_URL` — dari Neon/Supabase
   - `NEXTAUTH_URL` — URL deployment Anda
   - `NEXTAUTH_SECRET` — `openssl rand -base64 32`
4. Deploy

## API Endpoints

| Method | Endpoint | Deskripsi | Auth? |
|--------|----------|-----------|-------|
| POST | `/api/auth/register` | Registrasi user | No |
| POST | `/api/auth/signin` | Login | No |
| GET | `/api/products` | Daftar produk | No |
| GET | `/api/products/:id` | Detail produk | No |
| GET | `/api/categories` | Daftar kategori | No |
| GET | `/api/cart` | Lihat keranjang | Yes |
| POST | `/api/cart` | Tambah ke keranjang | Yes |
| PATCH | `/api/cart/:id` | Update quantity | Yes |
| DELETE | `/api/cart/:id` | Hapus item | Yes |
| GET | `/api/orders` | Riwayat pesanan | Yes |
| POST | `/api/orders` | Buat pesanan | Yes |
