# 🚀 Quick Start Guide

## Langkah Cepat untuk Menjalankan Aplikasi

### Opsi 1: Menggunakan Script Otomatis (Recommended)

1. **Jalankan Setup Script**
   ```cmd
   setup.bat
   ```
   Script ini akan:
   - Build semua Docker containers
   - Menunggu MySQL siap
   - Menjalankan database migration
   - Menjalankan seeder untuk data dummy
   - Membuat symbolic link untuk storage

2. **Akses Aplikasi**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - phpMyAdmin: http://localhost:8080
   - Asset Storage: http://localhost:8081

### Opsi 2: Manual Step-by-Step

1. **Build dan Start Containers**
   ```cmd
   docker-compose up -d --build
   ```

2. **Tunggu MySQL Siap (sekitar 10-15 detik)**
   ```cmd
   timeout /t 15
   ```

3. **Jalankan Migration dan Seeder**
   ```cmd
   docker exec -it api_pengumuman php artisan migrate:fresh --seed
   ```

4. **Buat Storage Link**
   ```cmd
   docker exec -it api_pengumuman php artisan storage:link
   ```

5. **Akses Aplikasi**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000

## 📝 Perintah Berguna

### Start/Stop Aplikasi

**Start:**
```cmd
start.bat
```
atau
```cmd
docker-compose up -d
```

**Stop:**
```cmd
stop.bat
```
atau
```cmd
docker-compose down
```

### Melihat Logs

**Semua Services:**
```cmd
docker-compose logs -f
```

**Service Tertentu:**
```cmd
docker-compose logs -f api-pengumuman
docker-compose logs -f ui-pengumuman
```

### Masuk ke Container

**Laravel Container:**
```cmd
docker exec -it api_pengumuman bash
```

**Next.js Container:**
```cmd
docker exec -it ui_pengumuman sh
```

### Database Commands

**Jalankan Migration:**
```cmd
docker exec -it api_pengumuman php artisan migrate
```

**Rollback Migration:**
```cmd
docker exec -it api_pengumuman php artisan migrate:rollback
```

**Fresh Migration dengan Seeder:**
```cmd
docker exec -it api_pengumuman php artisan migrate:fresh --seed
```

**Jalankan Seeder Saja:**
```cmd
docker exec -it api_pengumuman php artisan db:seed
```

## 🧪 Testing API

### Test dengan Browser
Buka browser dan akses:
```
http://localhost:8000/api/health
http://localhost:8000/api/pengumuman
http://localhost:8000/api/pengumuman/active
```

### Test dengan PowerShell

**Get All Pengumuman:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/pengumuman" -Method Get
```

**Get Active Pengumuman:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/pengumuman/active" -Method Get
```

**Create Pengumuman:**
```powershell
$body = @{
    judul = "Test Pengumuman"
    konten = "Ini adalah test"
    status = "published"
    prioritas = "sedang"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/pengumuman" -Method Post -Body $body -ContentType "application/json"
```

## 🔧 Troubleshooting

### Port Sudah Digunakan
Jika ada error port sudah digunakan, ubah port di `docker-compose.yml`:
```yaml
ports:
  - "8001:8000"  # Ubah 8000 menjadi 8001
```

### Container Tidak Bisa Start
```cmd
# Stop semua container
docker-compose down

# Hapus semua container dan volume
docker-compose down -v

# Build ulang
docker-compose up -d --build
```

### Database Connection Error
```cmd
# Restart MySQL container
docker-compose restart mysql

# Tunggu beberapa detik
timeout /t 10

# Coba lagi migration
docker exec -it api_pengumuman php artisan migrate
```

### Clear Cache Laravel
```cmd
docker exec -it api_pengumuman php artisan cache:clear
docker exec -it api_pengumuman php artisan config:clear
docker exec -it api_pengumuman php artisan route:clear
```

### Rebuild Next.js
```cmd
docker-compose restart ui-pengumuman
```

## 📊 Akses phpMyAdmin

1. Buka: http://localhost:8080
2. Login dengan:
   - Server: `mysql`
   - Username: `root`
   - Password: `root`

## 🎯 Next Steps

1. ✅ Aplikasi sudah berjalan
2. 📖 Baca [README.md](README.md) untuk dokumentasi lengkap
3. 🧪 Baca [API_TESTING.md](API_TESTING.md) untuk testing API
4. 🎨 Customize UI di folder `ui-pengumuman`
5. 🔧 Tambah fitur di Laravel API di folder `api-pengumuman`

## 💡 Tips

- Gunakan `docker-compose logs -f` untuk debug
- Akses phpMyAdmin untuk melihat data di database
- Frontend akan auto-reload saat ada perubahan code
- Backend perlu restart container jika ada perubahan code

---

**Selamat Menggunakan Sistem Pengumuman Digital! 🎉**
