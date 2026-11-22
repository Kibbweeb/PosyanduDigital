# Posyandu Digital: Deteksi Dini Risiko Stunting

Platform Posyandu digital untuk membantu kader, bidan, orang tua, dan dinas kesehatan memantau tumbuh kembang balita. Salah satu fiturnya adalah model *machine learning* yang memberi **skor risiko stunting**.

Proyek Studi Independen S1 Teknik Informatika, Universitas Negeri Surabaya.
Mitra: Posyandu / Dinas Kesehatan Binaan Desa Murtajih, Kec. Pademawu, Kab. Pamekasan.

> **Baca dulu:** skor dari model adalah alat bantu prioritisasi, **bukan diagnosis**. Status stunting tetap ditentukan dari pengukuran tinggi dan umur anak. Lihat bagian [Model ML](#model-ml-yang-perlu-diketahui-tim).

---

## Mulai dari sini (anggota baru)

Urutan yang disarankan di hari pertama:

1. Baca bagian [Tech stack](#tech-stack), [Siapa mengerjakan apa](#siapa-mengerjakan-apa), dan [Alur kerja Git](#alur-kerja-git).
2. Ikuti [Persiapan awal](#persiapan-awal-sekali-per-laptop).
3. Jalankan [backend](#menjalankan-backend) dan [frontend](#menjalankan-frontend) di laptop Anda.
4. Ambil satu tugas, buat cabang sesuai area Anda, dan kerjakan lewat Pull Request.

Kalau ada langkah yang gagal, cek [Masalah yang sering muncul](#masalah-yang-sering-muncul) sebelum bertanya.

---

## Tech stack

| Lapisan | Teknologi |
|---|---|
| Frontend | React + TypeScript, dibuat dengan Vite. Paket utama: `@supabase/supabase-js`, `react-router-dom`, `@tanstack/react-query`, `recharts` |
| Backend | Python + FastAPI (server: Uvicorn) |
| Database dan autentikasi | Supabase (PostgreSQL, Supabase Auth, Row Level Security) |
| Model ML | scikit-learn, dimuat langsung oleh backend lewat berkas `.joblib` |
| Pencarian dokumen (RAG) | FAISS + pypdf (dalam pengerjaan) |

Pembagian tugas antar bagian:

- **Data biasa** (daftar anak, pengukuran, imunisasi) dibaca dan ditulis frontend **langsung ke Supabase**, dan dilindungi RLS.
- **Hal yang butuh Python** (`/predict`, `/tanya`, pemrosesan batch) lewat **backend FastAPI**. Frontend mengirim token login Supabase di header `Authorization`.

## Status proyek

Perbarui tabel ini setiap ada perubahan besar.

| Bagian | Status |
|---|---|
| Model ML skor risiko stunting (v2) | Selesai, dokumentasi di `docs/model-card.md` menyusul |
| Kerangka backend FastAPI dan `POST /predict` | Dalam pengerjaan |
| Pencarian dokumen untuk asisten edukasi (RAG) | Dalam pengerjaan |
| Proyek Supabase, skema database, RLS | Belum dimulai |
| Autentikasi dan peran pengguna | Belum dimulai |
| Frontend | Kerangka React (Vite) terpasang, halaman belum dibuat |

## Peran pengguna

Sistem punya empat peran. Hak akses ditegakkan di dua lapis: **backend (verifikasi token + pemeriksaan peran)** dan **database (Row Level Security)**.

| Peran | Fitur utama |
|---|---|
| Orang tua | Grafik Z-score WHO dan KMS digital, tracker milestone, kalender imunisasi, asisten edukasi MPASI. Hanya boleh melihat data anak sendiri |
| Kader Posyandu | Input antropometri massal (batch), antrean digital, penanda anak berisiko |
| Bidan / Faskes | Validasi status gizi dan skor risiko, pencatatan intervensi (PMT), e-rujukan |
| Admin / Dinas | Dasbor pemetaan wilayah, pengelolaan data master (vaksin, standar WHO) |

Aturan pendaftaran: pendaftaran terbuka hanya menghasilkan peran **orang tua**. Peran kader, bidan, dan admin hanya bisa diberikan oleh admin. Peran disimpan di tabel `profiles`, **bukan** di `user_metadata` (pengguna bisa mengubah metadata mereka sendiri).

---

## Struktur repositori

```
posyandu_digital/
├── README.md
├── .gitignore
├── .gitattributes             # filter nbstripout untuk notebook
├── backend/                   # API (FastAPI)
│   ├── app/
│   │   ├── main.py            # titik masuk aplikasi
│   │   ├── core/
│   │   │   └── config.py      # membaca backend/.env
│   │   ├── api/
│   │   │   └── routes/        # satu file per kelompok endpoint
│   │   ├── ml/
│   │   │   └── predict.py     # memuat model, menghitung skor risiko
│   │   ├── schemas/           # (nanti) model request/response Pydantic
│   │   ├── services/          # (nanti) logika bisnis
│   │   ├── db/                # (nanti) klien Supabase
│   │   └── rag/               # (nanti) pencarian dokumen, asisten edukasi
│   ├── tests/
│   ├── requirements.txt       # inti API, versi di-pin
│   ├── requirements-dev.txt   # + pytest, ruff
│   ├── requirements-rag.txt   # + FAISS, pypdf
│   └── .env.example
├── frontend/                  # React + Vite
│   ├── src/
│   ├── package.json
│   └── .env.example
├── supabase/                  # (nanti) migrasi SQL dan kebijakan RLS
│   ├── migrations/
│   └── seed.sql               # data contoh SINTETIS
├── notebooks/                 # eksplorasi, pelatihan, tuning model (tim ML)
│   └── requirements.txt
├── models/                    # berkas model terlatih (.joblib), tidak di Git
├── data/                      # data mentah dan olahan, TIDAK masuk Git
├── reports/                   # gambar dan tabel hasil evaluasi
└── docs/                      # (nanti) arsitektur, kontrak API, model card
```

Folder bertanda "(nanti)" dibuat saat fiturnya mulai dikerjakan, supaya repositori tidak penuh folder kosong.

Rencana isi `frontend/src/` (dibuat bertahap):

```
src/
├── lib/          # supabase.ts (klien Supabase), api.ts (klien ke backend)
├── routes/       # router, ProtectedRoute, RoleRoute
├── features/     # auth, anak, pengukuran, pertumbuhan, risiko, imunisasi, ...
├── pages/        # LoginPage, lalu orangtua/, kader/, bidan/, admin/
├── components/   # ui/, layout/, TingkatRisikoBadge.tsx
└── types/        # tipe hasil generate (database.ts, api.ts), jangan ditulis tangan
```

## Siapa mengerjakan apa

| Area | Folder | Penanggung jawab |
|---|---|---|
| Backend, autentikasi, endpoint | `backend/` | @isi-username-be |
| Database, RLS, migrasi | `supabase/` | @isi-username-be |
| Frontend | `frontend/` | @isi-username-fe |
| Model ML, RAG, evaluasi | `notebooks/`, `models/`, `backend/app/ml/`, `backend/app/rag/` | @isi-username-ml |

Aturan sederhana: ubah file di luar area Anda lewat Pull Request dan beri tahu penanggung jawabnya.

---

## Persiapan awal (sekali per laptop)

Yang perlu dipasang:

| Alat | Catatan |
|---|---|
| Git | wajib |
| Python 3.14 | versi yang dipakai saat model dilatih. Versi lain mungkin bisa, tetapi belum diuji |
| Node.js (versi LTS terbaru) | untuk frontend. Catat versi yang dipakai tim di `frontend/README.md` |
| Supabase CLI | untuk migrasi database. Ikuti panduan instalasi di dokumentasi Supabase |
| Docker Desktop | opsional, hanya jika memakai database lokal (`supabase start`) |

Langkah:

```powershell
git clone https://github.com/<username>/posyandu-digital.git
cd posyandu-digital

# virtual environment Python (satu .venv di folder utama)
python -m venv .venv
.venv\Scripts\Activate.ps1            # macOS/Linux: source .venv/bin/activate

# WAJIB: filter yang membuang output notebook sebelum commit (lihat bagian Data dan privasi)
pip install nbstripout
nbstripout --install --attributes .gitattributes
```

Perintah `nbstripout --install` harus dijalankan **setiap anggota, sekali per laptop**, karena pengaturannya tersimpan di konfigurasi Git lokal, bukan di repositori. Tanpa ini, output notebook (termasuk tabel data) bisa ikut ter-commit.

Kalau PowerShell menolak menjalankan `Activate.ps1`, jalankan sekali:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Menjalankan backend

```powershell
# dari folder utama repositori, venv aktif
pip install -r backend\requirements-dev.txt

cd backend
copy .env.example .env                # lalu isi nilainya (jangan di-commit)
uvicorn app.main:app --reload
```

**Selalu jalankan `uvicorn` dari dalam folder `backend/`.** Seluruh import memakai awalan `app.` (misalnya `from app.ml.predict import ...`), bukan `backend.app.`.

Lalu buka:

- `http://127.0.0.1:8000/docs`: dokumentasi interaktif (coba endpoint langsung dari browser)
- `http://127.0.0.1:8000/openapi.json`: skema API. Tim FE bisa memakainya untuk membuat tipe TypeScript otomatis

**Berkas model.** `POST /predict` membutuhkan `models/model_stunting_v2.joblib`. Berkas ini tidak ada di Git. Minta dari penanggung jawab ML dan letakkan di folder `models/` di folder utama repositori. Lokasinya diatur oleh `MODEL_PATH` di `backend/.env`. Model dimuat saat pertama dipakai. Jika berkas tidak ada, `/predict` gagal dengan `FileNotFoundError` yang menyebut path-nya. Hanya muat berkas model dari sumber yang tepercaya (format `.joblib` setara pickle dan bisa menjalankan kode).

Tes cepat modul prediksi (dari folder `backend/`):

```powershell
python -m tests.tes_cepat
```

Menjalankan tes dan lint (dari folder `backend/`):

```powershell
pytest
ruff check .
```

### Variabel lingkungan backend (`backend/.env`)

| Variabel | Isi |
|---|---|
| `APP_ENV` | `development` |
| `ALLOWED_ORIGINS` | alamat frontend, lokal: `http://localhost:5173` |
| `MODEL_PATH` | lokasi model, relatif terhadap `backend/`. Bawaan: `../models/model_stunting_v2.joblib` |
| `SUPABASE_URL` | URL proyek Supabase |
| `SUPABASE_PUBLISHABLE_KEY` | kunci publik (`sb_publishable_...`) |
| `SUPABASE_SECRET_KEY` | kunci rahasia (`sb_secret_...`). **Hanya di backend** |

`backend/.env.example` berisi daftar nama variabel tanpa nilai rahasia. Kalau menambah variabel baru, perbarui `.env.example` dan `backend/app/core/config.py` bersamaan.

## Menjalankan frontend

```powershell
cd frontend
npm install
copy .env.example .env                # lalu isi nilainya (jangan di-commit)
npm run dev
```

Buka `http://localhost:5173`.

### Variabel lingkungan frontend (`frontend/.env`)

| Variabel | Isi |
|---|---|
| `VITE_API_BASE_URL` | alamat backend, lokal: `http://127.0.0.1:8000` |
| `VITE_SUPABASE_URL` | URL proyek Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | kunci publik. **Jangan pernah mengisi dengan kunci secret** |

Semua variabel di frontend harus berawalan `VITE_`, dan **semuanya terlihat oleh pengguna** di browser. Jangan taruh rahasia apa pun di sini.

Membuat tipe TypeScript otomatis (jangan menulis tipe API atau tabel dengan tangan):

```powershell
# dari frontend/, backend sedang berjalan
npm install -D openapi-typescript
npx openapi-typescript http://127.0.0.1:8000/openapi.json -o src/types/api.ts
```

## Notebook (tim ML)

```powershell
pip install -r notebooks\requirements.txt
jupyter lab
```

- Data mentah diletakkan di `data/` (tidak masuk Git). Muat data lewat kode, **jangan menempelkan baris data ke dalam sel kode atau markdown**.
- Notebook yang di-commit tidak boleh memuat data. Filter `nbstripout` membuang outputnya otomatis, tetapi periksa sebelum commit: `git diff --cached notebooks/<nama>.ipynb` harus menunjukkan `"outputs": []`.
- Pakai versi `scikit-learn` yang sama dengan `backend/requirements.txt`, karena berkas model bergantung padanya.

---

## Supabase (database dan autentikasi)

### Akses

Proyek Supabase dibuat dan dikelola oleh penanggung jawab backend/database. Anggota lain meminta diundang ke organisasinya. **Nilai kunci dibagikan lewat pengelola kata sandi atau pesan pribadi, bukan lewat Git, README, atau grup chat umum.**

Supabase sedang mengganti kunci lama `anon` dan `service_role` dengan kunci baru. Pakai yang baru:

| Kunci | Bentuk | Dipakai di |
|---|---|---|
| Publishable | `sb_publishable_...` | frontend dan backend |
| Secret | `sb_secret_...` | **hanya backend**, melewati RLS. Jangan pernah masuk frontend, repositori, atau log |

Kunci ada di dasbor Supabase: **Project Settings → API Keys**.

### Migrasi

Skema dan kebijakan RLS ditulis sebagai berkas SQL di `supabase/migrations/`, **bukan diubah manual lewat dasbor**, supaya bisa ditinjau di Pull Request.

```powershell
# sekali per laptop, dari folder utama repositori
supabase login
supabase link --project-ref <project-ref>

# membuat migrasi baru
supabase migration new nama_perubahan
# tulis SQL di berkas yang dibuat, lalu ajukan lewat Pull Request

# menerapkan migrasi ke proyek (setelah PR digabung, oleh penanggung jawab database)
supabase db push
```

### Aturan database

- **Nyalakan RLS di setiap tabel baru**, di migrasi yang sama dengan pembuatan tabelnya. Tabel tanpa RLS bisa dibaca siapa saja yang memegang kunci publik.
- Kebijakan RLS membaca peran dari tabel `profiles`, **bukan** dari `user_metadata`.
- Orang tua hanya melihat anaknya sendiri. Kader dan bidan dibatasi sesuai wilayah.
- Hak akses harus diuji: setiap peran dicoba mengakses data yang tidak seharusnya, dan hasilnya dicatat di `docs/uji-hak-akses.md`.
- Akun uji dan `seed.sql` memakai **data sintetis** saja.

---

## Kontrak API

Semua endpoint diakses lewat `API_BASE_URL` (lokal: `http://127.0.0.1:8000`). Perubahan pada kontrak harus didiskusikan FE dan BE bersama, lalu dicatat di `docs/`.

### `POST /predict`

Menghitung skor risiko stunting dari karakteristik anak, orang tua, dan rumah tangga. Semua field selain `umur_bln` dan `jenis_kelamin` boleh dikosongkan (`null` atau tidak dikirim).

| Field | Tipe | Aturan |
|---|---|---|
| `umur_bln` | angka | wajib, 0 sampai 60 |
| `jenis_kelamin` | teks | wajib, `"L"` atau `"P"` |
| `tinggi_ibu` | angka (cm) | 120 sampai 200 |
| `tinggi_ayah` | angka (cm) | usulan 140 sampai 210, **belum final**, perlu disepakati tim ML dan BE |
| `bmi_ibu` | angka | 13 sampai 45 |
| `ibu_umur_melahirkan` | angka (tahun) | 14 sampai 50 |
| `ibu_sekolah`, `ayah_sekolah` | bilangan bulat | 0 sampai 5: 0 tidak sekolah, 1 SD/MI, 2 SMP/MTs, 3 SMA/SMK/MA, 4 diploma, 5 S1 ke atas |
| `perkotaan` | bilangan bulat | 0 perdesaan, 1 perkotaan |
| `jumlah_ruang` | angka | 1 sampai 30 |
| `berat_lahir` | angka (kg) | 1,0 sampai 5,5 |

Contoh permintaan:

```json
{
  "umur_bln": 18,
  "jenis_kelamin": "L",
  "tinggi_ibu": 148,
  "bmi_ibu": 21,
  "ibu_umur_melahirkan": 22,
  "ibu_sekolah": 1,
  "ayah_sekolah": 1,
  "perkotaan": 0,
  "jumlah_ruang": 3,
  "berat_lahir": 2.6
}
```

Contoh respons:

```json
{
  "skor": 0.74,
  "tingkat_risiko": "tinggi",
  "data_kosong": [],
  "catatan": ""
}
```

Aturan yang harus dipatuhi FE saat menampilkan hasil:

- `tingkat_risiko` bernilai `"tinggi"`, `"sedang"`, `"rendah"`, atau `"tidak dapat dinilai"`. Tangani keempatnya. Disarankan satu komponen bersama (`TingkatRisikoBadge`) supaya aturan ini ditegakkan di satu tempat.
- `"tidak dapat dinilai"` muncul bila tiga atau lebih data kunci kosong (`tinggi_ibu`, `berat_lahir`, `ibu_sekolah`, `ayah_sekolah`). Pada kasus ini `skor` bernilai `null`. **Jangan tampilkan sebagai "rendah" atau "aman".**
- `skor` adalah **skor risiko relatif, bukan probabilitas**. Jangan menampilkannya sebagai persen peluang.
- Tampilkan `catatan` bila tidak kosong, dan beri keterangan bahwa hasil bukan diagnosis.
- Input yang tidak valid ditolak dengan kode HTTP 422.

### Endpoint yang direncanakan (usulan, belum final)

| Endpoint | Fungsi | Peran |
|---|---|---|
| `GET /health` | Cek server hidup | semua |
| `POST /anak/{id}/pengukuran` | Tambah pengukuran | kader, bidan |
| `POST /pengukuran/batch` | Input massal | kader |
| `GET /anak/{id}/pertumbuhan` | Data grafik Z-score | orang tua, kader, bidan |
| `POST /tanya` | Asisten edukasi (RAG) | orang tua, kader, bidan |
| `GET /admin/pemetaan` | Ringkasan wilayah | admin |

Login, pendaftaran, dan data biasa (daftar anak) ditangani Supabase Auth dan Supabase langsung, bukan endpoint FastAPI.

---

## Model ML: yang perlu diketahui tim

- Model dilatih pada data survei IFLS5 (2014 sampai 2015), 5.201 balita. Label stunting dihitung dari standar WHO 2006 (HAZ < -2).
- Kinerja pada data uji (angka versi 1): AUC sekitar 0,70 (selang kepercayaan 95% sekitar 0,67 sampai 0,73). Ini **kinerja sedang**: model lebih baik dari tebakan, tetapi belum cukup untuk dipakai sendirian. *Tim ML: perbarui angka dan daftar fitur untuk v2 di `docs/model-card.md`.*
- Cara pakai yang tepat: **memprioritaskan anak yang perlu diperiksa ulang**, bukan menetapkan status stunting.
- Keterbatasan: data survei nasional (bukan data Posyandu), tidak mewakili Pamekasan secara khusus, berat lahir berasal dari ingatan ibu, dan belum divalidasi pada data lokal.
- Fitur yang bisa dikumpulkan di lapangan: umur dan jenis kelamin anak, berat lahir (buku KIA), tinggi dan BMI ibu, tinggi ayah, umur dan pendidikan ibu, pendidikan ayah, jumlah ruang rumah, wilayah perkotaan atau perdesaan.
- Rincian evaluasi akan ada di `docs/model-card.md`.

## Data dan privasi

- **Jangan commit data apa pun di folder `data/`.** Data IFLS memiliki ketentuan penggunaan dari penyedianya, dan data anak adalah data kesehatan yang sensitif.
- Untuk pengembangan dan demo, pakai **data sintetis** (`supabase/seed.sql`). Jangan memakai data anak sungguhan.
- Output notebook bisa memuat data. Pastikan `nbstripout` aktif di laptop Anda (lihat Persiapan awal).
- Dokumen sumber untuk asisten edukasi (PDF resmi) tidak di-commit karena alasan hak cipta dan ukuran. Daftar judul dan tahunnya dicatat di `docs/sumber-dokumen.md`.
- Jangan mengirim data anak atau ibu ke layanan pihak ketiga (termasuk API model bahasa).
- Berkas `.env` tidak pernah di-commit. Yang di-commit hanya `.env.example` berisi nama variabel tanpa nilai rahasia.
- Kalau kunci rahasia terlanjur ter-commit atau terkirim ke tempat umum, anggap sudah bocor: **segera beri tahu tim dan ganti (rotasi) kuncinya di dasbor Supabase.** Menghapusnya di commit berikutnya tidak cukup karena tetap ada di riwayat Git.

---

## Alur kerja Git

- Cabang `main` selalu dalam keadaan bisa dijalankan. **Jangan push langsung ke `main`.**
- Buat cabang per pekerjaan, dengan awalan sesuai area: `be/auth-login`, `fe/halaman-input`, `ml/tuning`, `db/rls-anak`.
- Satu Pull Request, satu topik. Minta minimal satu anggota lain meninjau sebelum digabung.
- Pesan commit singkat dan jelas, dengan awalan area, misalnya `be: tambah endpoint health`.

Alur sehari-hari:

```powershell
git switch main
git pull
git switch -c be/health-endpoint

# ... ubah kode ...
git add <berkas yang diubah>
git status                              # periksa apa yang ikut
git commit -m "be: tambah endpoint health"
git push -u origin be/health-endpoint
# lalu buka Pull Request di GitHub
```

Checklist sebelum commit:

- [ ] `git status` tidak menampilkan `.env`, berkas di `data/`, berkas model, atau kunci
- [ ] Backend: `pytest` dan `ruff check .` lolos (dari folder `backend/`)
- [ ] Frontend: `npm run lint` dan `npm run build` tidak error (dari folder `frontend/`)
- [ ] Menambah paket Python: perbarui berkas requirements yang sesuai dengan **versi yang di-pin** (`nama==versi`)
- [ ] Menambah paket npm: `package.json` dan `package-lock.json` ikut di-commit
- [ ] Mengubah kontrak API atau skema database: beri tahu penanggung jawab FE dan BE, dan catat di `docs/`

---

## Masalah yang sering muncul

| Gejala | Penyebab dan solusi |
|---|---|
| `ModuleNotFoundError: No module named 'backend'` atau `'src'` | Import memakai awalan lama. Gunakan `from app....`, dan jalankan `uvicorn` dari folder `backend/` |
| `FileNotFoundError: ... model_stunting_v2.joblib` | Berkas model belum ada. Minta dari penanggung jawab ML, letakkan di `models/`, dan cek `MODEL_PATH` di `backend/.env` |
| `Activate.ps1 cannot be loaded` | Jalankan `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` sekali |
| Error aneh saat memuat model | Versi `scikit-learn` berbeda dari saat model dilatih. Pasang ulang dari `backend/requirements.txt` |
| Frontend terblokir CORS saat memanggil API | Pastikan `ALLOWED_ORIGINS` di `backend/.env` berisi alamat frontend, dan backend memakainya di `CORSMiddleware` |
| Variabel `VITE_...` bernilai `undefined` | Frontend perlu dijalankan ulang (`npm run dev`) setelah `.env` diubah, dan nama variabel harus berawalan `VITE_` |
| Port 8000 atau 5173 sudah dipakai | Tutup proses lama, atau jalankan di port lain (`uvicorn ... --port 8001`) |
| Notebook muncul dengan output di `git diff` | `nbstripout` belum aktif. Jalankan `nbstripout --install --attributes .gitattributes` dan cek dengan `nbstripout --status` |

---

## Keputusan yang belum final

Sudah diputuskan: frontend React (Vite), backend Python (FastAPI), database dan autentikasi Supabase.

Belum final:

- Alur autentikasi backend: memverifikasi token Supabase (cara verifikasinya mengikuti pengaturan JWT proyek) atau cara lain
- Model bahasa untuk asisten edukasi (mode awal: hanya menampilkan kutipan dokumen tanpa LLM)
- Skema tabel: anak, orang tua, pengukuran, kunjungan, wilayah, pengguna dan peran
- Aturan validasi `tinggi_ayah` di `/predict`
- Apakah berkas model dibagikan lewat Git atau cara lain (jika lewat Git, hapus aturan `models/*.joblib` di `.gitignore`)
- Hosting frontend dan backend, serta apakah Docker dipakai untuk deploy
- Frontend web saja atau juga mobile

## Urutan pengerjaan yang disarankan

1. Backend: `GET /health`, skema Pydantic, route `POST /predict`, tes, dan CI (`ruff` + `pytest`)
2. Supabase: proyek, migrasi pertama (`wilayah`, `profiles`, trigger peran), RLS
3. Frontend: `lib/supabase.ts`, `lib/api.ts`, halaman login, dan `ProtectedRoute`
4. Tabel `anak` dan `pengukuran` beserta RLS, daftar anak dan form input
5. Menampilkan hasil `/predict` dengan `TingkatRisikoBadge`
6. Grafik Z-score, imunisasi, dan milestone
7. RAG asisten edukasi dan dasbor admin
