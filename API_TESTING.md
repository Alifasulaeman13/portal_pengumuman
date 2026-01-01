# API Testing Guide

## Base URL
```
http://localhost:8000/api
```

## 1. Health Check

### Request
```bash
curl http://localhost:8000/api/health
```

### Response
```json
{
  "status": "ok",
  "message": "API Pengumuman is running",
  "timestamp": "2024-01-01T00:00:00.000000Z"
}
```

## 2. Get All Pengumuman

### Request
```bash
curl http://localhost:8000/api/pengumuman
```

### With Query Parameters
```bash
curl "http://localhost:8000/api/pengumuman?status=published&prioritas=tinggi&per_page=5&page=1"
```

### Response
```json
{
  "success": true,
  "message": "Data pengumuman berhasil diambil",
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "judul": "Selamat Datang",
        "konten": "Sistem pengumuman digital telah diluncurkan...",
        "gambar": null,
        "status": "published",
        "prioritas": "tinggi",
        "tanggal_mulai": "2024-01-01T00:00:00.000000Z",
        "tanggal_selesai": "2024-12-31T23:59:59.000000Z",
        "created_by": null,
        "created_at": "2024-01-01T00:00:00.000000Z",
        "updated_at": "2024-01-01T00:00:00.000000Z"
      }
    ],
    "first_page_url": "http://localhost:8000/api/pengumuman?page=1",
    "last_page": 1,
    "per_page": 10,
    "total": 1
  }
}
```

## 3. Get Active Pengumuman Only

### Request
```bash
curl http://localhost:8000/api/pengumuman/active
```

### Response
```json
{
  "success": true,
  "message": "Pengumuman aktif berhasil diambil",
  "data": [
    {
      "id": 1,
      "judul": "Selamat Datang",
      "konten": "Sistem pengumuman digital...",
      "gambar": null,
      "status": "published",
      "prioritas": "tinggi",
      "tanggal_mulai": "2024-01-01T00:00:00.000000Z",
      "tanggal_selesai": "2024-12-31T23:59:59.000000Z",
      "created_by": null,
      "created_at": "2024-01-01T00:00:00.000000Z",
      "updated_at": "2024-01-01T00:00:00.000000Z"
    }
  ]
}
```

## 4. Get Single Pengumuman

### Request
```bash
curl http://localhost:8000/api/pengumuman/1
```

### Response
```json
{
  "success": true,
  "message": "Detail pengumuman berhasil diambil",
  "data": {
    "id": 1,
    "judul": "Selamat Datang",
    "konten": "Sistem pengumuman digital...",
    "gambar": null,
    "status": "published",
    "prioritas": "tinggi",
    "tanggal_mulai": "2024-01-01T00:00:00.000000Z",
    "tanggal_selesai": "2024-12-31T23:59:59.000000Z",
    "created_by": null,
    "created_at": "2024-01-01T00:00:00.000000Z",
    "updated_at": "2024-01-01T00:00:00.000000Z"
  }
}
```

## 5. Create Pengumuman (Without Image)

### Request
```bash
curl -X POST http://localhost:8000/api/pengumuman \
  -H "Content-Type: application/json" \
  -d '{
    "judul": "Pengumuman Baru",
    "konten": "Ini adalah konten pengumuman baru",
    "status": "published",
    "prioritas": "sedang",
    "tanggal_mulai": "2024-01-01 00:00:00",
    "tanggal_selesai": "2024-12-31 23:59:59"
  }'
```

### Response
```json
{
  "success": true,
  "message": "Pengumuman berhasil dibuat",
  "data": {
    "id": 5,
    "judul": "Pengumuman Baru",
    "konten": "Ini adalah konten pengumuman baru",
    "gambar": null,
    "status": "published",
    "prioritas": "sedang",
    "tanggal_mulai": "2024-01-01T00:00:00.000000Z",
    "tanggal_selesai": "2024-12-31T23:59:59.000000Z",
    "created_by": null,
    "created_at": "2024-01-01T00:00:00.000000Z",
    "updated_at": "2024-01-01T00:00:00.000000Z"
  }
}
```

## 6. Create Pengumuman (With Image)

### Request (PowerShell)
```powershell
$form = @{
    judul = "Pengumuman dengan Gambar"
    konten = "Ini pengumuman dengan gambar"
    status = "published"
    prioritas = "tinggi"
    tanggal_mulai = "2024-01-01 00:00:00"
    tanggal_selesai = "2024-12-31 23:59:59"
    gambar = Get-Item -Path "C:\path\to\image.jpg"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/pengumuman" -Method Post -Form $form
```

### Request (cURL)
```bash
curl -X POST http://localhost:8000/api/pengumuman \
  -F "judul=Pengumuman dengan Gambar" \
  -F "konten=Ini pengumuman dengan gambar" \
  -F "status=published" \
  -F "prioritas=tinggi" \
  -F "tanggal_mulai=2024-01-01 00:00:00" \
  -F "tanggal_selesai=2024-12-31 23:59:59" \
  -F "gambar=@/path/to/image.jpg"
```

## 7. Update Pengumuman

### Request
```bash
curl -X PUT http://localhost:8000/api/pengumuman/1 \
  -H "Content-Type: application/json" \
  -d '{
    "judul": "Judul yang Diupdate",
    "konten": "Konten yang diupdate",
    "status": "published",
    "prioritas": "rendah"
  }'
```

### Response
```json
{
  "success": true,
  "message": "Pengumuman berhasil diupdate",
  "data": {
    "id": 1,
    "judul": "Judul yang Diupdate",
    "konten": "Konten yang diupdate",
    "gambar": null,
    "status": "published",
    "prioritas": "rendah",
    "tanggal_mulai": "2024-01-01T00:00:00.000000Z",
    "tanggal_selesai": "2024-12-31T23:59:59.000000Z",
    "created_by": null,
    "created_at": "2024-01-01T00:00:00.000000Z",
    "updated_at": "2024-01-01T12:00:00.000000Z"
  }
}
```

## 8. Delete Pengumuman

### Request
```bash
curl -X DELETE http://localhost:8000/api/pengumuman/1
```

### Response
```json
{
  "success": true,
  "message": "Pengumuman berhasil dihapus"
}
```

## Error Responses

### Validation Error (422)
```json
{
  "success": false,
  "message": "Validasi gagal",
  "errors": {
    "judul": ["The judul field is required."],
    "konten": ["The konten field is required."]
  }
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Pengumuman tidak ditemukan"
}
```

## Testing with Postman

1. Import the collection from `postman_collection.json`
2. Set base URL to `http://localhost:8000/api`
3. Test all endpoints

## Testing with Browser

Visit these URLs directly in your browser:
- http://localhost:8000/api/health
- http://localhost:8000/api/pengumuman
- http://localhost:8000/api/pengumuman/active
- http://localhost:8000/api/pengumuman/1
