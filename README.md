# Express Starter Template

Template boilerplate untuk memulai project backend menggunakan Express.js, TypeScript, dan Prisma. Cocok digunakan untuk membangun REST API yang scalable dan maintainable.

---

## ✨ Fitur

- ⚡️ Built with **Express.js** + **TypeScript**
- 🗃️ ORM menggunakan **Prisma**
- 📦 Struktur project yang modular dan mudah dikembangkan
- 🔐 Dukungan untuk JWT Authentication
- 📁 Support `.env` configuration
- 🛠️ Siap untuk development dan production build

## 🚀 Instalasi

### 1. Persyaratan

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [PostgreSQL](https://www.postgresql.org/) (atau database lain yang didukung Prisma)

### 2. Clone Repository

```bash
git clone https://github.com/daffahaidar/express-starter-template.git
```

```bash
cd express-starter-template
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Konfigurasi Environment

Buat file `.env` berdasarkan file `.env.example`:

```bash
HOST=
PORT=
BASE_URL=
DATABASE_URL=
JWT_SECRET_KEY=
```

### 5. Setup Database

```bash
npx prisma generate
```

```bash
npx prisma db push
```

### 6. Jalankan Aplikasi (Development)

```bash
npm run dev
```

### 7. Build untuk Production

```bash
npm run build
```

### 8. Jalankan Aplikasi (Production)

```bash
npm start
```

## 📚 Dokumentasi

### Struktur Project

```plaintext
 express-starter-template/
├── dist/                  # Build hasil compile TypeScript
├── node_modules/          # Dependencies project
├── prisma/                # File konfigurasi Prisma & schema DB
│   └── schema.prisma
├── src/                   # Source code utama
│   ├── app.ts             # Entry point aplikasi
│   ├── exceptions/        # Kumpulan custom error/exception
│   ├── handlers/          # Logic handler global (seperti notFound, errorHandler)
│   ├── middlewares/       # Middleware custom (auth, logging, dsb)
│   ├── modules/           # Feature module (auth, user, product, dsb)
│   ├── routes/            # Routing utama / grouping route dari module
│   ├── secrets/           # Konfigurasi rahasia (JWT key, dsb)
│   └── validators/        # Validasi request (Zod)
├── .env.example           # Contoh file konfigurasi environment
├── .gitignore             # Git ignore file
├── dist-alias.ts          # Alias config untuk runtime
├── nodemon.json           # Konfigurasi nodemon
├── package.json           # Dependency dan script npm
├── tsconfig.json          # Konfigurasi TypeScript
└── README.md              # Dokumentasi project ini
```
