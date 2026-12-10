# AutismeID

Situs edukasi dan deteksi dini autisme untuk keluarga di Indonesia: informasi tumbuh kembang, skrining M-CHAT-R/F, demo klasifikasi wajah berbasis AI, tanya jawab bersumber, dan model card yang terbuka.

> AutismeID adalah proyek pribadi dan eksperimen riset. Hasilnya bukan diagnosis dan tidak menggantikan skrining atau pemeriksaan tenaga profesional.

**Situs:** https://autisme.arvrzq.my.id

## Fitur

- **Skrining M-CHAT-R/F** dengan perhitungan skor mengikuti algoritma resmi.
- **Demo AI** yang menghitung skor dan level risiko dari foto wajah (MobileViTv2 dengan Test-Time Augmentation).
- **Chat bersumber** yang menjawab dari dokumen referensi dan menolak bila tidak ada sumbernya.
- **Model card** yang menjelaskan data, kinerja, batas, dan privasi model.
- **Aksesibilitas:** ukuran teks, mode tenang, dan navigasi keyboard.

## Teknologi

Vite, React 18, TypeScript, Tailwind CSS 3, React Router 6, Vitest. Dideploy di Vercel. Layanan model dan chat ada di repositori terpisah (Flask di Hugging Face Space).

## Menjalankan

```bash
npm install
cp .env.example .env    # isi BACKEND_URL dan PROXY_SECRET bila layanan model sudah ada
npm run dev
```

Tanpa `BACKEND_URL`, `npm run dev` memakai mode contoh (simulasi di browser).

Pemeriksaan sebelum deploy:

```bash
npm run typecheck && npm test && npm run build
```

## Konfigurasi

| Variabel | Fungsi | Di mana |
|---|---|---|
| `BACKEND_URL` | Alamat layanan model | Vercel (server) dan `.env` |
| `PROXY_SECRET` | Rahasia bersama dengan backend | Vercel (server) dan Secrets Space |

Jangan memakai awalan `VITE_` untuk keduanya, karena variabel berawalan itu ikut terkirim ke browser. Semua panggilan browser memakai `/api/*` di domain situs sendiri, lalu `api/gateway.ts` meneruskannya ke backend dengan menambahkan `X-Proxy-Secret`. Alamat Space tidak pernah sampai ke browser.

## Struktur

```
src/
  pages/        Home, Screening, AIDemo, Chat, ModelCard, Directory, Admin
  components/   komponen UI, layout, dan chat
  lib/          scoring, klien API, mock
  content/      model card dan teks
  data/         konten statis
  config/       saklar fitur dan kontak situs
api/            proxy Vercel (gateway.ts)
```

`src/config/features.ts` mengatur fitur yang belum dibuka (`chat`, `faq`, `directory`). Bila `false`, rutenya menampilkan halaman "Akan datang".

## Catatan penting

- **M-CHAT-R/F:** pemilik instrumen mewajibkan butir dipakai utuh, dan penggunaannya di perangkat lunak butuh izin penulis. Selama izin belum ada, `/skrining` menautkan ke formulir resmi dan menyediakan penghitung skor.
- **Model card:** isi dan angkanya ada di `src/content/modelCard.ts`, bersumber dari skripsi pengembangan model.
- **Batas level risiko** (40% dan 70%) ditetapkan manual, belum diturunkan dari kurva ROC.
- **Direktori layanan** hanya diisi dengan data yang sudah diverifikasi.

## Pengembang

Arvi Rizqi Fadhila, Informatika, Universitas Amikom Yogyakarta.