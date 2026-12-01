# Antarmuka SMK Negeri 1 Kemangkon

Frontend React dan Vite yang berdiri sendiri untuk situs sekolah dan Portal Akademik. Setiap halaman memiliki berkas tersendiri. Komponen bersama, gaya, dan komunikasi API dipisahkan agar mudah dirawat.

## Menjalankan proyek

Persyaratan: Node.js 20.19+ atau 22.12+.

```sh
npm install
```

Salin `.env.example` menjadi `.env.local`, lalu sesuaikan alamat backend jika diperlukan. Pengaturan bawaan memakai Vite proxy ke Laravel pada `http://localhost:8000`:

```env
VITE_API_BASE_URL=/api
VITE_BACKEND_ORIGIN=http://localhost:8000
```

Pastikan Laravel berjalan pada alamat tersebut, kemudian jalankan frontend:

```sh
npm run dev
```

Untuk produksi, arahkan `VITE_API_BASE_URL` ke alamat API yang dapat dicapai browser, misalnya `https://domain-sekolah/api`, dan siapkan CORS pada backend.

## Struktur proyek

```text
src/
├── aplikasi.jsx                 # Pemetaan URL dan pembatasan akses berdasarkan peran
├── inisialisasi.jsx             # Titik masuk React
├── konteks/AuthContext.jsx      # Sesi, autentikasi, dan route guards
├── halaman/
│   ├── umum/                    # Halaman publik sekolah dan SPMB
│   ├── portal-siswa/            # Login dan halaman akademik siswa
│   ├── portal-guru/             # Dashboard, jadwal, dan input nilai guru
│   └── admin/                   # Dashboard dan manajemen akademik admin
├── komponen/                    # Tata letak dan komponen bersama
├── layanan/layananAkademik.js   # Klien API Laravel
├── data/                        # Konten halaman publik dan referensi tampilan
└── gaya/                        # Gaya halaman dan komponen
public/gambar/                   # Gambar dan logo
```

## Integrasi API dan alur kerja

- Login mengirim `username` dan `password` ke `POST /api/login`, menyimpan Sanctum token, lalu mengarahkan pengguna berdasarkan peran `admin`, `guru`, atau `siswa`.
- Permintaan terproteksi mengirim `Authorization: Bearer <token>`. Sesi diverifikasi melalui `GET /api/me`, dan logout menggunakan `POST /api/logout`.
- Portal siswa: dashboard, profil, nilai, jadwal, dan rapor menggunakan endpoint API yang tersedia.
- Portal guru: dashboard, jadwal mengajar, dan pengelolaan nilai menggunakan endpoint API yang tersedia. Frontend mengirim nilai tugas, UTS, dan UAS; nilai akhir dihitung backend.
- Portal admin: statistik serta pengelolaan pengguna, siswa, guru, kelas, mata pelajaran, dan jadwal; nilai dapat dilihat.
- Status sesi kedaluwarsa, akses ditolak, dan validasi form mengikuti respons API.
- Halaman portal yang tidak memiliki endpoint pada dokumentasi, seperti presensi, tugas, dan pengumuman siswa, tidak ditampilkan agar frontend tidak menyajikan data fiktif.

## Titik pengubahan

- Ubah tampilan halaman pada berkas yang sesuai di `src/halaman/`.
- Ubah elemen bersama pada `src/komponen/`.
- Ubah permintaan API pada `src/layanan/layananAkademik.js`.
- Ubah tampilan visual pada berkas di `src/gaya/`; `utama.css` mengimpor seluruh gaya.
- Tambahkan gambar ke `public/gambar/` dan perbarui referensinya sesuai nama berkas.

## Pemeriksaan build

Jalankan `npm run build` untuk membangun versi produksi dan memeriksa proses bundling. Pengujian endpoint langsung memerlukan Laravel aktif beserta konfigurasi basis datanya.
