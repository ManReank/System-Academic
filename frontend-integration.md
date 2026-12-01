# Panduan Integrasi Frontend — Sistem Akademik SMK Kemangkon

**Versi:** 1.0.0
**Base URL:** `http://localhost/api`
**Format:** JSON (`application/json`)
**Autentikasi:** Bearer Token (Laravel Sanctum)

---

## Daftar Isi

1. [Ketentuan Umum](#1-ketentuan-umum)
2. [Autentikasi](#2-autentikasi)
3. [Konvensi Response](#3-konvensi-response)
4. [Matriks Akses per Role](#4-matriks-akses-per-role)
5. [Endpoint: Auth](#5-endpoint-auth)
6. [Endpoint: Manajemen User](#6-endpoint-manajemen-user)
7. [Endpoint: Siswa](#7-endpoint-siswa)
8. [Endpoint: Guru](#8-endpoint-guru)
9. [Endpoint: Kelas](#9-endpoint-kelas)
10. [Endpoint: Mata Pelajaran](#10-endpoint-mata-pelajaran)
11. [Endpoint: Jadwal](#11-endpoint-jadwal)
12. [Endpoint: Nilai](#12-endpoint-nilai)
13. [Endpoint: Self-Service](#13-endpoint-self-service)
14. [Endpoint: Dashboard](#14-endpoint-dashboard)
15. [Common Helpers](#15-common-helpers)
16. [Checklist Integrasi](#16-checklist-integrasi)

---

## 1. Ketentuan Umum

### 1.1 Header Wajib

```http
Accept: application/json
Content-Type: application/json
```

`Accept: application/json` **wajib** di setiap request. Tanpa ini, error validasi akan dikembalikan sebagai HTML, bukan JSON.

### 1.2 Base URL

| Environment | Base URL |
| :--- | :--- |
| Development | `http://localhost/api` |
| Production | _(isi saat deploy)_ |

### 1.3 Autentikasi

Semua endpoint kecuali `/api/login` memerlukan header:

```http
Authorization: Bearer {token}
```

### 1.4 Tipe Data Umum

| Field | Tipe | Catatan |
| :--- | :--- | :--- |
| `id_*` | integer | Primary key |
| `*_count` | integer | Count relasi, bisa `0` |
| `nilai_*` | number (float) | Rentang 0–100 |
| `tanggal_lahir` | string `YYYY-MM-DD` | Date format |
| `jam_mulai`, `jam_selesai` | string `HH:MM:SS` | Time format |
| `tahun_ajaran` | string `YYYY/YYYY` | Contoh: `2024/2025` |
| `semester` | enum | `Ganjil` atau `Genap` |
| `jenis_kelamin` | enum | `L` atau `P` |
| `created_at`, `updated_at` | string ISO 8601 | Contoh: `2026-11-21T12:08:25+00:00` |

---

## 2. Autentikasi

### 2.1 Alur

```
[Login] → dapat token → simpan token → kirim di setiap request
[Logout] → token dicabut → hapus token dari storage
```

### 2.2 Penyimpanan Token

Gunakan `localStorage` atau `sessionStorage` (untuk web) atau `SecureStorage` (untuk mobile).

```javascript
// Simpan setelah login
localStorage.setItem('token', response.token);
localStorage.setItem('user', JSON.stringify(response.user));

// Ambil saat request
const token = localStorage.getItem('token');
```

### 2.3 Response 401 (Token Invalid/Expired)

```json
{
    "message": "Unauthenticated."
}
```

**Tindakan:** hapus token, redirect ke halaman login.

### 2.4 Response 403 (Role Tidak Sesuai)

```json
{
    "message": "Akses ditolak. Halaman ini hanya untuk Admin."
}
```

**Tindakan:** tampilkan notifikasi, jangan redirect ke login (karena user masih login).

---

## 3. Konvensi Response

### 3.1 Single Object

```json
{
    "data": {
        "id": 1,
        "nama": "Contoh"
    }
}
```

### 3.2 List dengan Paginasi

```json
{
    "data": [ { ... }, { ... } ],
    "links": {
        "first": "http://localhost/api/siswa?page=1",
        "last": "http://localhost/api/siswa?page=7",
        "prev": null,
        "next": "http://localhost/api/siswa?page=2"
    },
    "meta": {
        "current_page": 1,
        "from": 1,
        "last_page": 7,
        "per_page": 3,
        "to": 3,
        "total": 20
    }
}
```

### 3.3 Message Only

```json
{
    "message": "Data berhasil dihapus."
}
```

### 3.4 Response 422 (Validasi Gagal)

```json
{
    "message": "The nama field is required. (and 2 more errors)",
    "errors": {
        "nama": ["The nama field is required."],
        "jenis_kelamin": ["The jenis kelamin field must be one of: L, P."]
    }
}
```

**Tindakan:** ekstrak `errors` dan tampilkan di bawah field masing-masing.

---

## 4. Matriks Akses per Role

| Endpoint | Admin | Guru | Siswa |
| :--- | :---: | :---: | :---: |
| `POST /api/login` | ✅ | ✅ | ✅ |
| `POST /api/logout` | ✅ | ✅ | ✅ |
| `GET /api/me` | ✅ | ✅ | ✅ |
| `PUT /api/me` | ✅ | ✅ | ✅ |
| `PUT /api/me/password` | ✅ | ✅ | ✅ |
| `GET /api/dashboard/stats` | ✅ | ❌ | ❌ |
| `POST /api/users` | ✅ | ❌ | ❌ |
| `GET /api/users` | ✅ | ❌ | ❌ |
| `PUT /api/users/{id}` | ✅ | ❌ | ❌ |
| `DELETE /api/users/{id}` | ✅ | ❌ | ❌ |
| `GET /api/siswa` | ✅ | ✅ | ✅ |
| `POST/PUT/DELETE /api/siswa` | ✅ | ❌ | ❌ |
| `GET /api/guru` | ✅ | ✅ | ✅ |
| `POST/PUT/DELETE /api/guru` | ✅ | ❌ | ❌ |
| `GET /api/kelas` | ✅ | ✅ | ✅ |
| `POST/PUT/DELETE /api/kelas` | ✅ | ❌ | ❌ |
| `GET /api/mata-pelajaran` | ✅ | ✅ | ✅ |
| `POST/PUT/DELETE /api/mata-pelajaran` | ✅ | ❌ | ❌ |
| `GET /api/jadwal` | ✅ | ✅ | ✅ |
| `POST/PUT/DELETE /api/jadwal` | ✅ | ❌ | ❌ |
| `GET /api/jadwal-saya` | ❌ | ✅ | ✅ |
| `GET /api/nilai` | ✅ | ✅ | ✅ |
| `POST/PUT/DELETE /api/nilai` | ❌ | ✅ | ❌ |
| `GET /api/nilai-saya` | ❌ | ❌ | ✅ |
| `GET /api/rapor-saya` | ❌ | ❌ | ✅ |

---

## 5. Endpoint Auth

### 5.1 Login

```
POST /api/login
```

**Request:**
```json
{
    "username": "admin",
    "password": "password"
}
```

**Response 200 (asli):**
```json
{
    "message": "Login berhasil",
    "user": {
        "id": 1,
        "name": "Administrator",
        "username": "admin",
        "role": "admin"
    },
    "token": "1|kyJyTrjVy6UGQLBNWqDFMHrhuXV2Um3OFHz6jUSnfb3cebaf"
}
```

**Keterangan Field:**
| Field | Tipe | Keterangan |
| :--- | :--- | :--- |
| `user.id` | integer | User ID |
| `user.name` | string | Nama lengkap |
| `user.username` | string | Username login |
| `user.role` | enum | `admin` / `guru` / `siswa` |
| `token` | string | Bearer token untuk request selanjutnya |

**Frontend Action:**
1. Simpan `token` di storage
2. Simpan `user` di state management
3. Redirect berdasarkan `user.role`:
   - `admin` → `/admin/dashboard`
   - `guru` → `/guru/dashboard`
   - `siswa` → `/siswa/dashboard`

**Response 422 (salah password):**
```json
{
    "message": "Username atau password salah.",
    "errors": {
        "username": ["Username atau password salah."]
    }
}
```

---

### 5.2 Cek Profil

```
GET /api/me
```

**Response 200 (asli):**
```json
{
    "id": 1,
    "name": "Administrator",
    "username": "admin",
    "email": "admin@smk-kemangkon.sch.id",
    "role": "admin"
}
```

**Keterangan:** Response tanpa wrapper `data`. Langsung object user.

---

### 5.3 Update Profil

```
PUT /api/me
```

**Request (semua field opsional):**
```json
{
    "name": "Administrator Baru",
    "email": "admin2@smk.sch.id"
}
```

**Response 200:**
```json
{
    "message": "Profil berhasil diupdate.",
    "user": {
        "id": 1,
        "name": "Administrator Baru",
        "username": "admin",
        "email": "admin2@smk.sch.id",
        "role": "admin"
    }
}
```

---

### 5.4 Ubah Password

```
PUT /api/me/password
```

**Request:**
```json
{
    "current_password": "password",
    "new_password": "newpassword123",
    "new_password_confirmation": "newpassword123"
}
```

**Response 200:**
```json
{
    "message": "Password berhasil diubah."
}
```

**Response 422 (password lama salah):**
```json
{
    "errors": {
        "current_password": ["Password lama salah."]
    }
}
```

---

### 5.5 Logout

```
POST /api/logout
```

**Response 200:**
```json
{
    "message": "Logout berhasil"
}
```

**Frontend Action:** hapus `token` dan `user` dari storage, redirect ke `/login`.

---

## 6. Endpoint Manajemen User

**Hak Akses:** Admin only

### 6.1 List User

```
GET /api/users?search=budi&role=guru&per_page=10&page=1
```

**Query Parameters:**
| Param | Tipe | Default | Keterangan |
| :--- | :--- | :--- | :--- |
| `search` | string | — | Cari di `name`, `username`, `email` |
| `role` | enum | — | Filter: `admin` / `guru` / `siswa` |
| `per_page` | int | 15 | Jumlah per halaman |
| `page` | int | 1 | Halaman |

**Response 200 (asli — disederhanakan):**
```json
{
    "data": [
        {
            "id": 2,
            "name": "Budi Santoso, S.Pd",
            "username": "budi",
            "email": "budi@smk.sch.id",
            "role": "guru",
            "has_profile": {
                "guru": true,
                "siswa": false
            },
            "created_at": "2026-11-21T12:08:25+00:00"
        }
    ],
    "links": { "first": "...", "last": "...", "prev": null, "next": null },
    "meta": {
        "current_page": 1,
        "last_page": 1,
        "per_page": 15,
        "total": 1
    }
}
```

**Keterangan Field:**
| Field | Tipe | Keterangan |
| :--- | :--- | :--- |
| `has_profile.guru` | boolean | `true` jika user punya profil guru |
| `has_profile.siswa` | boolean | `true` jika user punya profil siswa |

> **Catatan Frontend:** `has_profile` berguna untuk menampilkan badge/status di tabel user. Kalau `false`, berarti admin perlu lengkapi data profil (lewat `/api/guru` atau `/api/siswa`).

---

### 6.2 Detail User

```
GET /api/users/{id}
```

**Response 200:** single object dengan format `data` sama seperti item di list.

---

### 6.3 Buat User

```
POST /api/users
```

**Request:**
```json
{
    "name": "Guru Baru Test",
    "username": "gurubaru",
    "email": "gurubaru@smk.sch.id",
    "password": "password",
    "role": "guru"
}
```

**Response 201 (asli):**
```json
{
    "data": {
        "id": 30,
        "name": "Guru Baru Test",
        "username": "gurubaru",
        "email": "gurubaru@smk.sch.id",
        "role": "guru",
        "has_profile": {
            "guru": false,
            "siswa": false
        },
        "created_at": "2026-11-21T19:33:11+00:00"
    }
}
```

**Response 422 (duplikat):**
```json
{
    "errors": {
        "username": ["The username has already been taken."],
        "email": ["The email has already been taken."]
    }
}
```

---

### 6.4 Update User

```
PUT /api/users/{id}
```

**Request (semua opsional):**
```json
{
    "name": "Guru Updated",
    "password": "newpass"
}
```

> **Penting:** Kalau `password` tidak dikirim atau kosong, password lama tidak diubah.

---

### 6.5 Delete User

```
DELETE /api/users/{id}
```

**Response 200:**
```json
{
    "message": "User berhasil dihapus."
}
```

**Response 422 (hapus diri sendiri):**
```json
{
    "message": "Tidak bisa menghapus akun sendiri."
}
```

**Frontend Action:** tampilkan tombol hapus disabled/hidden untuk user yang sedang login.

---

## 7. Endpoint Siswa

### 7.1 Struktur Model Siswa

```json
{
    "id_siswa": 1,
    "nama": "Siswa 1",
    "jenis_kelamin": "L",
    "tanggal_lahir": "2007-01-15",
    "alamat": "Jl. Siswa No. 1, Kemangkon",
    "kelas": {
        "id_kelas": 1,
        "nama_kelas": "X RPL 1",
        "tingkat": "X"
    },
    "user": {
        "id": 10,
        "username": "siswa1",
        "email": "siswa1@smk.sch.id"
    },
    "created_at": "2026-11-21T12:08:25+00:00"
}
```

**Keterangan Field:**
| Field | Tipe | Nullable | Keterangan |
| :--- | :--- | :---: | :--- |
| `id_siswa` | integer | ❌ | PK siswa |
| `nama` | string | ❌ | Nama lengkap |
| `jenis_kelamin` | enum | ❌ | `L` atau `P` |
| `tanggal_lahir` | string | ✅ | `YYYY-MM-DD` |
| `alamat` | string | ✅ | Alamat |
| `kelas` | object | ✅ | Null jika belum punya kelas |
| `user` | object | ✅ | Data user terkait |

> **Catatan:** `kelas` bisa `null` (jika siswa belum ditempatkan di kelas). Frontend wajib handle case ini.

### 7.2 List Siswa

```
GET /api/siswa?search=siswa&id_kelas=1&per_page=15
```

**Response 200 (asli):**
```json
{
    "data": [
        {
            "id_siswa": 1,
            "nama": "Siswa 1",
            "jenis_kelamin": "L",
            "tanggal_lahir": "2007-01-15",
            "alamat": "Jl. Siswa No. 1, Kemangkon",
            "kelas": {
                "id_kelas": 1,
                "nama_kelas": "X RPL 1",
                "tingkat": "X"
            },
            "user": {
                "id": 10,
                "username": "siswa1",
                "email": "siswa1@smk.sch.id"
            },
            "created_at": "2026-11-21T12:08:25+00:00"
        }
    ],
    "links": { "..." },
    "meta": {
        "current_page": 1,
        "last_page": 7,
        "per_page": 3,
        "total": 20
    }
}
```

### 7.3 Detail Siswa

```
GET /api/siswa/{id_siswa}
```

**Perbedaan dengan list:** response `show` juga menyertakan `nilai` (array), dengan relasi `nilai.mataPelajaran` di-preload.

### 7.4 Create/Update Siswa

```
POST /api/siswa
PUT /api/siswa/{id_siswa}
```

**Request:**
```json
{
    "user_id": 10,
    "id_kelas": 1,
    "nama": "Siswa 1",
    "jenis_kelamin": "L",
    "tanggal_lahir": "2007-01-15",
    "alamat": "Jl. Siswa No. 1"
}
```

**Aturan Validasi:**
| Field | Rule |
| :--- | :--- |
| `user_id` | Required, exists di `users`, unique (1 user = 1 profil siswa) |
| `id_kelas` | Nullable, exists di `kelas` |
| `nama` | Required, max 100 |
| `jenis_kelamin` | Required, in `L`, `P` |
| `tanggal_lahir` | Nullable, date |
| `alamat` | Nullable, string |

---

## 8. Endpoint Guru

### 8.1 Struktur Model Guru

```json
{
    "id_guru": 1,
    "nip": "198001000001",
    "nama": "Budi Santoso, S.Pd",
    "jenis_kelamin": "L",
    "no_telp": "08123456780",
    "alamat": "Jl. Pendidikan No. 1, Kemangkon",
    "user": {
        "id": 2,
        "username": "budi",
        "email": "budi@smk.sch.id"
    },
    "kelas_wali": [
        {
            "id_kelas": 1,
            "nama_kelas": "X RPL 1",
            "tingkat": "X"
        }
    ],
    "created_at": "2026-11-21T12:08:25+00:00"
}
```

> **Catatan:** `kelas_wali` adalah **array** (1 guru bisa jadi wali di banyak kelas, meski praktiknya biasanya 1).

### 8.2 Endpoints

| Method | Endpoint | Akses |
| :--- | :--- | :--- |
| GET | `/api/guru?search=budi&per_page=10` | All |
| GET | `/api/guru/{id_guru}` | All (include `jadwal`, `kelas_wali`) |
| POST | `/api/guru` | Admin |
| PUT | `/api/guru/{id_guru}` | Admin |
| DELETE | `/api/guru/{id_guru}` | Admin |

### 8.3 Request Body

```json
{
    "user_id": 2,
    "nip": "198001000001",
    "nama": "Budi Santoso, S.Pd",
    "jenis_kelamin": "L",
    "no_telp": "08123456780",
    "alamat": "Jl. Pendidikan No. 1"
}
```

**Aturan Validasi:** `user_id` unique, `nip` unique, `nip` max 30.

---

## 9. Endpoint Kelas

### 9.1 Struktur Model Kelas

```json
{
    "id_kelas": 1,
    "nama_kelas": "X RPL 1",
    "tingkat": "X",
    "wali_kelas": {
        "id_guru": 1,
        "nip": "198001000001",
        "nama": "Budi Santoso, S.Pd"
    },
    "siswa_count": 4,
    "jadwal_count": 10,
    "created_at": "2026-11-21T12:08:25+00:00"
}
```

**Keterangan Field:**
| Field | Tipe | Nullable | Keterangan |
| :--- | :--- | :---: | :--- |
| `wali_kelas` | object | ✅ | `null` jika belum ada wali kelas |
| `siswa_count` | integer | ❌ | Jumlah siswa (via `withCount`) |
| `jadwal_count` | integer | ❌ | Jumlah jadwal (via `withCount`) |

### 9.2 Endpoints

| Method | Endpoint | Akses |
| :--- | :--- | :--- |
| GET | `/api/kelas?search=rpl&tingkat=X` | All |
| GET | `/api/kelas/{id_kelas}` | All (include `siswa.user`, `jadwal`) |
| POST | `/api/kelas` | Admin |
| PUT | `/api/kelas/{id_kelas}` | Admin |
| DELETE | `/api/kelas/{id_kelas}` | Admin |

### 9.3 Request Body

```json
{
    "nama_kelas": "X RPL 1",
    "tingkat": "X",
    "id_wali_kelas": 1
}
```

**Aturan Validasi:** `nama_kelas` unique, `tingkat` in `X`, `XI`, `XII`.

---

## 10. Endpoint Mata Pelajaran

### 10.1 Struktur Model Mapel

```json
{
    "id_mapel": 1,
    "kode_mapel": "MTK",
    "nama_mapel": "Matematika",
    "jadwal_count": 10,
    "nilai_count": 20,
    "created_at": "2026-11-21T12:08:25+00:00"
}
```

### 10.2 Endpoints

| Method | Endpoint | Akses |
| :--- | :--- | :--- |
| GET | `/api/mata-pelajaran?search=mat` | All |
| GET | `/api/mata-pelajaran/{id_mapel}` | All |
| POST | `/api/mata-pelajaran` | Admin |
| PUT | `/api/mata-pelajaran/{id_mapel}` | Admin |
| DELETE | `/api/mata-pelajaran/{id_mapel}` | Admin |

### 10.3 Request Body

```json
{
    "kode_mapel": "MTK",
    "nama_mapel": "Matematika"
}
```

**Aturan Validasi:** `kode_mapel` unique, max 10 char.

---

## 11. Endpoint Jadwal

### 11.1 Struktur Model Jadwal

```json
{
    "id_jadwal": 1,
    "hari": "Senin",
    "jam_mulai": "07:00:00",
    "jam_selesai": "08:30:00",
    "kelas": {
        "id_kelas": 1,
        "nama_kelas": "X RPL 1",
        "tingkat": "X"
    },
    "mata_pelajaran": {
        "id_mapel": 3,
        "kode_mapel": "BIG",
        "nama_mapel": "Bahasa Inggris"
    },
    "guru": {
        "id_guru": 2,
        "nip": "198001000002",
        "nama": "Siti Aminah, S.Pd"
    },
    "created_at": "2026-11-21T12:08:25+00:00"
}
```

### 11.2 Endpoints

| Method | Endpoint | Akses |
| :--- | :--- | :--- |
| GET | `/api/jadwal?id_kelas=1&id_guru=2&hari=Senin` | All |
| GET | `/api/jadwal/{id_jadwal}` | All |
| POST | `/api/jadwal` | Admin |
| PUT | `/api/jadwal/{id_jadwal}` | Admin |
| DELETE | `/api/jadwal/{id_jadwal}` | Admin |

### 11.3 Query Parameters

| Param | Tipe | Keterangan |
| :--- | :--- | :--- |
| `id_kelas` | integer | Filter by kelas |
| `id_guru` | integer | Filter by guru |
| `hari` | enum | `Senin` / `Selasa` / `Rabu` / `Kamis` / `Jumat` / `Sabtu` |
| `per_page` | integer | Default 15 |

> **Ordering default:** `hari` (Senin → Sabtu), lalu `jam_mulai` (ascending). Cocok untuk tampilan jadwal mingguan.

### 11.4 Request Body

```json
{
    "id_kelas": 1,
    "id_mapel": 3,
    "id_guru": 2,
    "hari": "Senin",
    "jam_mulai": "07:00:00",
    "jam_selesai": "08:30:00"
}
```

### 11.5 ⚠️ Validasi Bisnis — Deteksi Bentrok

Backend otomatis ngecek bentrok:

1. **Bentrok Guru:** guru yang sama di hari & jam sama di kelas lain
2. **Bentrok Kelas:** kelas yang sama di hari & jam sama

**Response 422 (contoh asli — bentrok kelas):**
```json
{
    "message": "Kelas ini sudah punya jadwal di hari Senin jam 07:00:00.",
    "errors": {
        "id_kelas": ["Kelas ini sudah punya jadwal di hari Senin jam 07:00:00."]
    }
}
```

**Response 422 (contoh asli — bentrok guru):**
```json
{
    "message": "Guru ini sudah mengajar di hari Senin jam 07:00:00 di kelas lain.",
    "errors": {
        "id_guru": ["Guru ini sudah mengajar di hari Senin jam 07:00:00 di kelas lain."]
    }
}
```

**Frontend Action:** tampilkan error di bawah field `id_guru` dan/atau `id_kelas` sesuai key `errors`.

### 11.6 Validasi Format

- `jam_mulai` dan `jam_selesai`: format `HH:MM:SS` (contoh: `"07:00:00"`)
- `jam_selesai` **harus >** `jam_mulai`

---

## 12. Endpoint Nilai

### 12.1 Struktur Model Nilai

```json
{
    "id_nilai": 161,
    "nilai_tugas": 80,
    "nilai_uts": 90,
    "nilai_uas": 85,
    "nilai_akhir": 85,
    "tahun_ajaran": "2024/2025",
    "semester": "Genap",
    "siswa": {
        "id_siswa": 1,
        "nama": "Siswa 1"
    },
    "mata_pelajaran": {
        "id_mapel": 1,
        "kode_mapel": "MTK",
        "nama_mapel": "Matematika"
    },
    "guru": {
        "id_guru": 1,
        "nip": "198001000001",
        "nama": "Budi Santoso, S.Pd"
    },
    "created_at": "2026-11-21T19:07:37+00:00"
}
```

**Keterangan Field:**
| Field | Tipe | Keterangan |
| :--- | :--- | :--- |
| `nilai_tugas` | float | 0–100 |
| `nilai_uts` | float | 0–100 |
| `nilai_uas` | float | 0–100 |
| `nilai_akhir` | float | **Read-only**, dihitung backend |

### 12.2 Endpoints

| Method | Endpoint | Akses |
| :--- | :--- | :--- |
| GET | `/api/nilai?id_siswa=1&id_mapel=2&semester=Ganjil` | All |
| GET | `/api/nilai/{id_nilai}` | All |
| POST | `/api/nilai` | **Guru** |
| PUT | `/api/nilai/{id_nilai}` | **Guru** |
| DELETE | `/api/nilai/{id_nilai}` | **Guru** |

### 12.3 Query Parameters

| Param | Tipe | Keterangan |
| :--- | :--- | :--- |
| `id_siswa` | integer | Filter by siswa |
| `id_mapel` | integer | Filter by mapel |
| `id_kelas` | integer | Filter by kelas (via siswa) |
| `id_guru` | integer | Filter by guru pengampu |
| `semester` | enum | `Ganjil` / `Genap` |
| `tahun_ajaran` | string | Contoh: `2024/2025` |

### 12.4 Request Body

```json
{
    "id_siswa": 1,
    "id_mapel": 1,
    "id_guru": 1,
    "nilai_tugas": 80,
    "nilai_uts": 90,
    "nilai_uas": 85,
    "tahun_ajaran": "2024/2025",
    "semester": "Genap"
}
```

> ⚠️ **PENTING:** Field `nilai_akhir` **TIDAK BOLEH** dikirim frontend. Backend menghitung otomatis:

```
nilai_akhir = (nilai_tugas × 0.3) + (nilai_uts × 0.3) + (nilai_uas × 0.4)
```

Contoh hasil (dari data di atas): `(80×0.3) + (90×0.3) + (85×0.4) = 24 + 27 + 34 = 85.0`

### 12.5 Aturan Validasi

| Field | Rule |
| :--- | :--- |
| `nilai_tugas`, `nilai_uts`, `nilai_uas` | Required, numeric, 0–100 |
| `tahun_ajaran` | Required, format `YYYY/YYYY` |
| `semester` | Required, `Ganjil` / `Genap` |
| Kombinasi `(id_siswa, id_mapel, tahun_ajaran, semester)` | **UNIQUE** — 1 siswa hanya boleh punya 1 nilai per mapel per semester |

### 12.6 Response 422 (tahun ajaran salah format)

```json
{
    "message": "Format tahun ajaran harus YYYY/YYYY, contoh: 2024/2025.",
    "errors": {
        "tahun_ajaran": ["Format tahun ajaran harus YYYY/YYYY, contoh: 2024/2025."]
    }
}
```

---

## 13. Endpoint Self-Service

Endpoint khusus user yang sedang login. Data otomatis difilter berdasarkan identitas.

### 13.1 Jadwal Saya

```
GET /api/jadwal-saya
```

**Akses:** Guru, Siswa

**Response 200:**
- **Guru:** array jadwal mengajar guru tersebut
- **Siswa:** array jadwal kelasnya

Format response mengikuti `JadwalResource`.

**Response 403 (admin):**
```json
{
    "message": "Endpoint hanya untuk guru/siswa."
}
```

---

### 13.2 Nilai Saya

```
GET /api/nilai-saya?semester=Ganjil&tahun_ajaran=2024/2025
```

**Akses:** Siswa

**Response 200:** array `NilaiResource` milik siswa yang login.

**Response 403:**
```json
{
    "message": "Endpoint ini hanya untuk siswa."
}
```

---

### 13.3 Rapor Saya

```
GET /api/rapor-saya
```

**Akses:** Siswa

**Response 200 (asli — disederhanakan):**
```json
{
    "siswa": {
        "nama": "Siswa 1",
        "kelas": "X RPL 1"
    },
    "rapor": [
        {
            "periode": "2024/2025 - Ganjil",
            "nilai": [
                {
                    "mata_pelajaran": "Matematika",
                    "kode_mapel": "MTK",
                    "guru": "Fitri Handayani, S.Pd",
                    "nilai_tugas": 94,
                    "nilai_uts": 82,
                    "nilai_uas": 80,
                    "nilai_akhir": 84.8
                }
            ],
            "rata_rata": 82.14
        },
        {
            "periode": "2024/2025 - Genap",
            "nilai": [
                {
                    "mata_pelajaran": "Matematika",
                    "kode_mapel": "MTK",
                    "guru": "Budi Santoso, S.Pd",
                    "nilai_tugas": 80,
                    "nilai_uts": 90,
                    "nilai_uas": 85,
                    "nilai_akhir": 85
                }
            ],
            "rata_rata": 85
        }
    ]
}
```

**Keterangan:**
| Field | Tipe | Keterangan |
| :--- | :--- | :--- |
| `siswa.kelas` | string | Nama kelas (bisa `null` kalau belum punya kelas) |
| `rapor[].periode` | string | Format `{tahun_ajaran} - {semester}` |
| `rapor[].rata_rata` | float | Rata-rata `nilai_akhir` di periode tsb |

> **Cocok langsung untuk halaman rapor siswa.** Data udah grouped per periode.

---

## 14. Endpoint Dashboard

```
GET /api/dashboard/stats
```

**Akses:** Admin only

**Response 200 (asli):**
```json
{
    "totals": {
        "siswa": 20,
        "guru": 8,
        "kelas": 6,
        "mata_pelajaran": 8,
        "jadwal": 60,
        "nilai": 161
    },
    "siswa_per_tingkat": {
        "X": 2,
        "XI": 2,
        "XII": 2
    },
    "guru_per_gender": {
        "L": 4,
        "P": 4
    },
    "nilai_rata_rata": {
        "tugas": 80.74,
        "uts": 79.94,
        "uas": 80.32,
        "akhir": 80.33
    }
}
```

**Keterangan:**
| Section | Tipe | Keterangan |
| :--- | :--- | :--- |
| `totals` | object | Count per entitas |
| `siswa_per_tingkat` | object | Key = tingkat, value = jumlah kelas (bukan siswa) |
| `guru_per_gender` | object | Key = `L`/`P`, value = jumlah guru |
| `nilai_rata_rata` | object | Rata-rata nasional per komponen nilai |

> **Cocok untuk chart dashboard.** Frontend bisa render:
> - Cards: pakai `totals`
> - Bar chart: pakai `siswa_per_tingkat` atau `guru_per_gender`
> - Gauge/stat: pakai `nilai_rata_rata`

---

## 15. Common Helpers

### 15.1 Axios Interceptor (Auto-handle 401)

```javascript
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost/api',
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    }
});

// Request: otomatis attach token
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response: auto-redirect kalau 401
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
```

### 15.2 Extract Validation Errors

```javascript
function extractErrors(error) {
    const errors = error.response?.data?.errors || {};
    const result = {};
    Object.keys(errors).forEach(key => {
        result[key] = errors[key][0]; // ambil pesan pertama
    });
    return result;
    // Contoh output: { nama: "The nama field is required.", email: "..." }
}
```

### 15.3 Adapter Pattern (Opsional)

Kalau frontend mau pakai naming convention sendiri, bikin adapter:

```javascript
// Contoh: ubah snake_case backend → camelCase frontend
function adaptSiswa(raw) {
    return {
        id: raw.id_siswa,
        name: raw.nama,
        gender: raw.jenis_kelamin,
        birthDate: raw.tanggal_lahir,
        address: raw.alamat,
        className: raw.kelas?.nama_kelas ?? null,
        username: raw.user?.username,
    };
}

// Pemakaian
const students = response.data.map(adaptSiswa);
```

### 15.4 Paginasi Helper

```javascript
function getPaginationInfo(meta) {
    return {
        currentPage: meta.current_page,
        lastPage: meta.last_page,
        perPage: meta.per_page,
        total: meta.total,
        hasNext: meta.current_page < meta.last_page,
        hasPrev: meta.current_page > 1,
    };
}
```

---

## 16. Checklist Integrasi

Gunakan checklist ini saat build frontend, tandai ✅ setelah integrasi berhasil:

### Autentikasi
- [ ] Login form + simpan token
- [ ] Redirect berdasarkan role
- [ ] Axios interceptor auto-attach token
- [ ] Handle 401 → redirect ke login
- [ ] Logout + hapus token
- [ ] Halaman update profil
- [ ] Halaman change password

### Admin — Manajemen User
- [ ] List user + search + filter role + paginasi
- [ ] Form create user (validasi tampil di field)
- [ ] Form edit user
- [ ] Konfirmasi hapus user
- [ ] Handle `has_profile` badge

### Admin — Data Master
- [ ] List Siswa + filter kelas + search
- [ ] Form Siswa (dropdown `user_id`, `id_kelas`)
- [ ] List Guru + search
- [ ] Form Guru
- [ ] List Kelas + filter tingkat
- [ ] Form Kelas (dropdown `id_wali_kelas`)
- [ ] List Mapel + search
- [ ] Form Mapel

### Admin — Jadwal
- [ ] List jadwal + filter (kelas/guru/hari)
- [ ] Tampilan grid mingguan (hari × jam)
- [ ] Form create jadwal
- [ ] **Handle error 422 bentrok** (tampilkan di field `id_guru`/`id_kelas`)
- [ ] Konfirmasi hapus

### Admin — Dashboard
- [ ] Cards stats (`totals`)
- [ ] Chart `siswa_per_tingkat`
- [ ] Chart `guru_per_gender`
- [ ] Stat `nilai_rata_rata`

### Guru
- [ ] Dashboard guru
- [ ] List nilai yang diinput
- [ ] Form input nilai (dropdown siswa + mapel)
- [ ] Form edit nilai
- [ ] Halaman jadwal mengajar (`/api/jadwal-saya`)

### Siswa
- [ ] Dashboard siswa
- [ ] Halaman rapor (`/api/rapor-saya`)
- [ ] Halaman jadwal kelas (`/api/jadwal-saya`)
- [ ] Halaman nilai per mapel (`/api/nilai-saya`)

---

## Kontak

**Tim Backend:** _(isi nama & kontak)_
**Versi Dokumen:** 1.0.0 (22 November 2026)

Apabila menemukan perbedaan antara dokumentasi dan hasil aktual, hubungi tim backend untuk klarifikasi.
