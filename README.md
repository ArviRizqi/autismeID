# AutismeID Web

Antarmuka web untuk AutismeID, platform edukasi dan skrining awal autisme dalam Bahasa Indonesia.

> **Catatan:** AutismeID adalah alat edukasi dan skrining awal, **bukan alat diagnosis**. Hasilnya tidak menggantikan penilaian tenaga profesional.

## Fitur

- **Edukasi autisme**: konten pengenalan yang mudah dipahami.
- **Skrining M-CHAT-R/F**: penghitung skor dengan algoritma resmi dan penjelasan hasil (rendah, sedang, tinggi).
- **Demo klasifikasi wajah**: menampilkan skor persentase dan level risiko dari model ML.
- **Chat RAG bersumber**: tanya jawab berbasis dokumen dengan rujukan sumber.
- **Model card**: transparansi dataset, metrik, dan keterbatasan model.
- **Direktori layanan**: daftar layanan terkait autisme.
- **Aksesibilitas**: pengaturan ukuran teks dan mode tenang.

## Tech Stack

- Vite, React 18, TypeScript
- Tailwind CSS 3
- React Router 6
- Vitest
- Deploy: Vercel

## Memulai

```bash
npm install
cp .env.example .env   # isi BACKEND_URL (dan PROXY_SECRET) bila backend tersedia
npm run dev
```

Pemeriksaan sebelum rilis:

```bash
npm run typecheck && npm test && npm run build
```

Jika `BACKEND_URL` dikosongkan, aplikasi berjalan dalam mode contoh (simulasi di browser, hanya pada `npm run dev`).

## Arsitektur

Frontend ini tidak memanggil layanan model secara langsung. Semua permintaan memakai `/api/*` pada domain situs sendiri:

- **Produksi:** fungsi serverless Vercel (`api/gateway.ts`) meneruskan permintaan ke `BACKEND_URL` dan menambahkan header `X-Proxy-Secret` dari environment variable.
- **Pengembangan:** server dev Vite meneruskan `/api/*` ke `BACKEND_URL` (lihat `vite.config.ts`).

Dengan pola ini, alamat dan kredensial backend tidak pernah masuk ke bundel browser. Jangan memakai awalan `VITE_` untuk nilai rahasia.

### Kontrak API

| Endpoint | Fungsi |
| --- | --- |
| `POST /api/predict` | Klasifikasi gambar (multipart: `image`, `use_tta`) |
| `POST /api/chat` | Chat RAG (JSON: `message`, `history`) |
| `GET /api/chat/jobs/:id` | Polling hasil chat |
| `GET /api/faq` | Daftar FAQ |
| `GET /api/health` | Health check |

Tipe data ada di `src/types/api.ts`.

## Skrining M-CHAT-R/F

Skor dihitung dengan algoritma resmi di `src/lib/scoring.ts`: butir 2, 5, 12 berisiko bila dijawab "Ya", sedangkan 17 butir lainnya berisiko bila dijawab "Tidak".

| Skor | Level |
| --- | --- |
| 0-2 | Rendah |
| 3-7 | Sedang (perlu wawancara tindak lanjut) |
| 8-20 | Tinggi |

Pemilik instrumen mewajibkan butir dipakai utuh, dan penggunaannya dalam perangkat lunak memerlukan izin penulis. Karena itu, 20 butir resmi belum dimasukkan ke repositori ini. Halaman `/skrining` saat ini menautkan ke formulir resmi dan menyediakan penghitung skor.

## Saklar Fitur

`src/config/features.ts` mengatur fitur yang belum dibuka (`chat`, `faq`, `directory`). Bila bernilai `false`, rute menampilkan halaman "Akan datang". Ubah menjadi `true`, lalu build ulang untuk membukanya.

## Struktur Proyek

```
src/
  components/{ui,layout,chat}   komponen UI
  pages/                        Home, Screening, AIDemo, Chat, Faq, ModelCard, Directory, NotFound
  api/                          proxy Vercel (gateway.ts)
  lib/                          scoring, levels, storage, klien API
  hooks/                        useA11y, useChat
  data/ content/ config/        konten, direktori, konfigurasi situs
  styles/                       token tema dan gaya global
```

## Status

Proyek ini masih dalam pengembangan. Yang masih perlu dilengkapi:

- [ ] Izin dan pemasangan 20 butir M-CHAT-R/F resmi
- [ ] Penetapan ambang level dari hasil validasi model
- [ ] Pengisian model card (dataset, metrik, subkelompok, privasi)
- [ ] Direktori layanan yang sudah diverifikasi
- [ ] Verifikasi rujukan dan nomor darurat
- [ ] Peninjauan konten oleh individu autistik dan profesional

## Lisensi

Belum ditentukan.