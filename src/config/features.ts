/**
 * Saklar fitur. `false` = halaman menampilkan "Akan datang" dan tautannya diberi label "segera".
 * Kode halamannya (pages/Chat.tsx, Directory.tsx, Faq.tsx) tetap ada utuh; cukup ubah nilainya menjadi `true`
 * dan deploy ulang untuk membukanya.
 *
 * chat      : Tanya AutismeID (RAG). Buka setelah dokumen terunggah dan jawabannya sudah kamu uji.
 * faq       : Pertanyaan umum; isinya berasal dari chat, jadi ikut chat.
 * directory : Direktori layanan. Buka hanya bila ada entri yang datanya sudah diverifikasi (src/data/directory.ts).
 */
export const FEATURES = {
  chat: true,
  faq: false,
  directory: false,
} as const
