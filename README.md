# 📢 Sistem Pengumuman Digital

Aplikasi website pengumuman digital dengan arsitektur semi-microservice menggunakan Docker.

## 🏗️ Arsitektur

Aplikasi ini menggunakan arsitektur semi-microservice dengan komponen berikut:

### Services:
1. **MySQL Database** - Database utama untuk menyimpan data
2. **phpMyAdmin** - Interface manajemen database
3. **Laravel API** - Backend API untuk CRUD pengumuman
4. **Next.js UI** - Frontend untuk menampilkan pengumuman
5. **Nginx Asset Storage** - Server untuk menyimpan dan melayani file gambar

## 🚀 Cara Menjalankan

### Prerequisites
- Docker Desktop sudah terinstall
- Docker Compose sudah terinstall

### Langkah-langkah:

1. **Clone atau masuk ke direktori project**
   ```bash
   cd container-mysql-phpmyadmin
   ```

2. **Setup Laravel Environment**
   ```bash
   # Masuk ke direktori api-pengumuman
   cd api-pengumuman
   
   # Copy .env.example ke .env
   cp .env.example .env
   
   # Generate application key
   php artisan key:generate
   
   # Kembali ke root directory
   cd ..
   ```

3. **Build dan jalankan semua container**
   ```bash
   docker-compose up -d --build
   ```

4. **Setup Database (pertama kali)**
   ```bash
   # Masuk ke container Laravel
   docker exec -it api_pengumuman bash
   
   # Jalankan migration dan seeder
   php artisan migrate:fresh --seed
   
   # Keluar dari container
   exit
   ```

5. **Akses Aplikasi**
   - Frontend (Next.js): http://localhost:3000
   - Backend API: http://localhost:8000
   - phpMyAdmin: http://localhost:8080
   - Asset Storage: http://localhost:8081

## 📁 Struktur Project

```
container-mysql-phpmyadmin/
├── docker-compose.yml          # Konfigurasi semua services
├── nginx-asset.conf            # Konfigurasi Nginx untuk asset
├── api-pengumuman/             # Laravel Backend API
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   │   └── PengumumanController.php
│   │   └── Models/
│   │       └── Pengumuman.php
│   ├── database/
│   │   ├── migrations/
│   │   │   └── 2024_01_01_000001_create_pengumuman_table.php
│   │   └── seeders/
│   │       └── PengumumanSeeder.php
│   ├── routes/
│   │   └── api.php
│   └── Dockerfile
└── ui-pengumuman/              # Next.js Frontend
    ├── app/
    │   └── page.tsx
    ├── components/
    │   └── PengumumanCard.tsx
    ├── lib/
    │   └── api.ts
    ├── next.config.ts
    └── Dockerfile
```

## 🔌 API Endpoints

### Base URL: `http://localhost:8000/api`

#### Pengumuman Endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/pengumuman` | Get all pengumuman (with pagination) |
| GET | `/pengumuman/active` | Get active pengumuman only |
| GET | `/pengumuman/{id}` | Get specific pengumuman |
| POST | `/pengumuman` | Create new pengumuman |
| PUT | `/pengumuman/{id}` | Update pengumuman |
| DELETE | `/pengumuman/{id}` | Delete pengumuman |
| GET | `/health` | Health check |

#### Query Parameters untuk GET `/pengumuman`:
- `status` - Filter by status (draft, published, archived)
- `prioritas` - Filter by priority (rendah, sedang, tinggi)
- `active` - Show only active announcements (true/false)
- `sort_by` - Sort field (default: created_at)
- `sort_order` - Sort order (asc/desc, default: desc)
- `per_page` - Items per page (default: 10)
- `page` - Page number

#### Request Body untuk POST/PUT:
```json
{
  "judul": "Judul Pengumuman",
  "konten": "Konten pengumuman...",
  "gambar": "file upload",
  "status": "published",
  "prioritas": "tinggi",
  "tanggal_mulai": "2024-01-01 00:00:00",
  "tanggal_selesai": "2024-12-31 23:59:59"
}
```

## 🗄️ Database Schema

### Tabel: `pengumuman`

| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT | Primary key |
| judul | VARCHAR(255) | Judul pengumuman |
| konten | TEXT | Konten pengumuman |
| gambar | VARCHAR(255) | Path gambar (nullable) |
| status | ENUM | draft, published, archived |
| prioritas | ENUM | rendah, sedang, tinggi |
| tanggal_mulai | TIMESTAMP | Tanggal mulai tampil (nullable) |
| tanggal_selesai | TIMESTAMP | Tanggal selesai tampil (nullable) |
| created_by | BIGINT | Foreign key ke users (nullable) |
| created_at | TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | Waktu diupdate |
| deleted_at | TIMESTAMP | Soft delete (nullable) |

## 🛠️ Development

### Menghentikan Container
```bash
docker-compose down
```

### Melihat Logs
```bash
# Semua services
docker-compose logs -f

# Specific service
docker-compose logs -f api-pengumuman
docker-compose logs -f ui-pengumuman
```

### Rebuild Container
```bash
docker-compose up -d --build
```

### Menghapus Semua (termasuk volumes)
```bash
docker-compose down -v
```

## 📝 Catatan Penting

1. **Database Connection**: Laravel API terhubung ke MySQL melalui Docker network (hostname: `mysql`)
2. **Asset Storage**: Gambar disimpan di shared volume antara Laravel dan Nginx
3. **CORS**: Sudah dikonfigurasi di Nginx untuk asset storage
4. **Environment Variables**: Pastikan `.env` di Laravel sudah dikonfigurasi dengan benar

## 🔐 Credentials Default

### Database:
- Host: localhost:3306
- Database: pengumuman_db
- Username: user
- Password: user123

### phpMyAdmin:
- URL: http://localhost:8080
- Username: root
- Password: root

## 🎨 Features

- ✅ CRUD Pengumuman
- ✅ Upload gambar
- ✅ Filter berdasarkan status dan prioritas
- ✅ Pengumuman aktif berdasarkan tanggal
- ✅ Soft delete
- ✅ Pagination
- ✅ Responsive design
- ✅ Modern UI dengan Tailwind CSS
- ✅ Docker containerization

## 📞 Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.

---

**Happy Coding! 🚀**
