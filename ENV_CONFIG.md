# Environment Variables Configuration

## Laravel Backend (.env)

File: `api-pengumuman/.env`

### Application Settings
```env
APP_NAME=Laravel
APP_ENV=local                    # local, production, staging
APP_DEBUG=true                   # true untuk development, false untuk production
APP_URL=http://localhost:8000    # URL aplikasi
```

### Database Configuration
```env
DB_CONNECTION=mysql
DB_HOST=mysql                    # Hostname MySQL container (jangan ubah)
DB_PORT=3306
DB_DATABASE=pengumuman_db        # Nama database
DB_USERNAME=user                 # Username database
DB_PASSWORD=user123              # Password database
```

### Session & Cache
```env
SESSION_DRIVER=database          # database, file, redis
CACHE_STORE=database            # database, file, redis
QUEUE_CONNECTION=database       # database, sync, redis
```

### File Storage
```env
FILESYSTEM_DISK=local           # local, public, s3
```

## Next.js Frontend (.env.local)

File: `ui-pengumuman/.env.local` (buat file ini jika belum ada)

### API Configuration
```env
# URL Backend API (internal Docker network)
NEXT_PUBLIC_API_URL=http://api-pengumuman:8000/api

# URL untuk akses asset/gambar (external)
NEXT_PUBLIC_ASSET_URL=http://localhost:8000/storage
```

### Development Settings
```env
# Disable telemetry
NEXT_TELEMETRY_DISABLED=1
```

## Docker Compose Environment Variables

File: `docker-compose.yml`

### MySQL Container
```yaml
environment:
  MYSQL_ROOT_PASSWORD: root          # Password root MySQL
  MYSQL_DATABASE: pengumuman_db      # Nama database yang akan dibuat
  MYSQL_USER: user                   # User database
  MYSQL_PASSWORD: user123            # Password user database
```

### Laravel API Container
```yaml
environment:
  DB_CONNECTION: mysql
  DB_HOST: mysql                     # Hostname MySQL (nama service)
  DB_PORT: 3306
  DB_DATABASE: pengumuman_db
  DB_USERNAME: user
  DB_PASSWORD: user123
  APP_ENV: local
  APP_DEBUG: "true"
  APP_KEY: base64:...                # Auto-generated saat setup
```

### Next.js UI Container
```yaml
environment:
  # URL API internal (antar container)
  NEXT_PUBLIC_API_URL: http://api-pengumuman:8000/api
  
  # URL asset untuk browser
  NEXT_PUBLIC_ASSET_URL: http://localhost:8000/storage
```

### phpMyAdmin Container
```yaml
environment:
  PMA_HOST: mysql                    # Hostname MySQL
  PMA_USER: root                     # Username untuk login
  PMA_PASSWORD: root                 # Password untuk login
```

## Port Configuration

### Default Ports
```yaml
MySQL:          3306:3306
phpMyAdmin:     8080:80
Laravel API:    8000:8000
Next.js UI:     3000:3000
Asset Storage:  8081:80
```

### Mengubah Port (jika konflik)

Edit `docker-compose.yml`:

```yaml
services:
  api-pengumuman:
    ports:
      - "8001:8000"  # Ubah port external menjadi 8001
  
  ui-pengumuman:
    ports:
      - "3001:3000"  # Ubah port external menjadi 3001
```

Jangan lupa update URL di `.env.local`:
```env
NEXT_PUBLIC_ASSET_URL=http://localhost:8001/storage
```

## Security Notes

### Production Environment

Untuk production, ubah nilai berikut:

**Laravel (.env):**
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com

# Gunakan password yang kuat
DB_PASSWORD=your_strong_password_here
```

**Docker Compose:**
```yaml
environment:
  MYSQL_ROOT_PASSWORD: your_strong_root_password
  MYSQL_PASSWORD: your_strong_password
  APP_DEBUG: "false"
```

### Sensitive Data

**JANGAN commit file berikut ke Git:**
- `api-pengumuman/.env`
- `ui-pengumuman/.env.local`
- `docker-compose.override.yml`

File `.gitignore` sudah dikonfigurasi untuk mengabaikan file-file ini.

## Troubleshooting

### Database Connection Failed

1. Pastikan `DB_HOST=mysql` (bukan `localhost`)
2. Pastikan credentials sama dengan yang di `docker-compose.yml`
3. Tunggu MySQL container siap (10-15 detik setelah start)

### API Not Accessible from Frontend

1. Pastikan `NEXT_PUBLIC_API_URL` menggunakan hostname container (`api-pengumuman`)
2. Pastikan semua container dalam network yang sama
3. Check logs: `docker-compose logs -f`

### Image Upload Failed

1. Pastikan storage link sudah dibuat:
   ```cmd
   docker exec -it api_pengumuman php artisan storage:link
   ```

2. Pastikan permissions correct:
   ```cmd
   docker exec -it api_pengumuman chmod -R 755 storage
   ```

## Environment Variables Checklist

### Setup Baru

- [ ] Copy `api-pengumuman/.env.example` ke `api-pengumuman/.env`
- [ ] Generate APP_KEY: `php artisan key:generate`
- [ ] Sesuaikan DB credentials jika perlu
- [ ] Buat `ui-pengumuman/.env.local` jika perlu custom config
- [ ] Verify port tidak konflik dengan aplikasi lain

### Before Production

- [ ] Set `APP_ENV=production`
- [ ] Set `APP_DEBUG=false`
- [ ] Ganti semua password dengan yang kuat
- [ ] Set `APP_URL` ke domain production
- [ ] Update `NEXT_PUBLIC_API_URL` dan `NEXT_PUBLIC_ASSET_URL`
- [ ] Enable HTTPS
- [ ] Configure proper CORS settings

---

**Catatan:** Setelah mengubah environment variables, restart container:
```cmd
docker-compose down
docker-compose up -d
```
