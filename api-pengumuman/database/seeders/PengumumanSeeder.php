<?php

namespace Database\Seeders;

use App\Models\Pengumuman;
use Illuminate\Database\Seeder;

class PengumumanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $pengumuman = [
            [
                'judul' => 'Selamat Datang di Sistem Pengumuman Digital',
                'konten' => 'Sistem pengumuman digital telah diluncurkan. Semua pengumuman penting akan ditampilkan di sini.',
                'status' => 'published',
                'prioritas' => 'tinggi',
                'tanggal_mulai' => now(),
                'tanggal_selesai' => now()->addDays(30),
            ],
            [
                'judul' => 'Pemeliharaan Sistem Terjadwal',
                'konten' => 'Akan ada pemeliharaan sistem pada hari Minggu pukul 02:00 - 04:00 WIB. Mohon maaf atas ketidaknyamanannya.',
                'status' => 'published',
                'prioritas' => 'sedang',
                'tanggal_mulai' => now()->addDays(5),
                'tanggal_selesai' => now()->addDays(7),
            ],
            [
                'judul' => 'Fitur Baru: Upload Gambar',
                'konten' => 'Sekarang Anda dapat mengunggah gambar untuk setiap pengumuman. Ukuran maksimal 2MB.',
                'status' => 'published',
                'prioritas' => 'rendah',
                'tanggal_mulai' => now()->subDays(2),
                'tanggal_selesai' => now()->addDays(15),
            ],
            [
                'judul' => 'Draft: Pengumuman Mendatang',
                'konten' => 'Ini adalah draft pengumuman yang belum dipublikasikan.',
                'status' => 'draft',
                'prioritas' => 'sedang',
                'tanggal_mulai' => null,
                'tanggal_selesai' => null,
            ],
        ];

        foreach ($pengumuman as $item) {
            Pengumuman::create($item);
        }
    }
}
