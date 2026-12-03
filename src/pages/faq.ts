/**
 * FAQ dasar yang ditulis tim AutismeID. Tiap jawaban berpijak pada sumber yang disebut di bawahnya dan
 * pada konten halaman lain situs ini (src/data/content.ts). Periksa ulang terhadap sumber aslinya sebelum diubah.
 *
 * Jawaban di sini TIDAK dibuat oleh chat. Pertanyaan yang paling sering diajukan di chat muncul terpisah,
 * di bawah daftar ini (lihat pages/Faq.tsx).
 *
 * Gunakan baris kosong untuk paragraf, "- " untuk daftar, dan **teks** untuk huruf tebal.
 */
export interface StaticFaq {
  id: string
  question: string
  answer: string
  sources: { title: string; url?: string }[]
}

export const baseFaq: StaticFaq[] = [
  {
    id: 'mchat',
    question: 'Apa itu M-CHAT-R/F, dan untuk anak usia berapa?',
    answer: [
      'M-CHAT-R/F (Modified Checklist for Autism in Toddlers, Revised with Follow-Up) adalah kuesioner skrining 20 butir yang diisi orang tua atau pengasuh, untuk anak usia **16 sampai 30 bulan**.',
      'Hasilnya berupa tingkat risiko:',
      '- Skor 0 sampai 2: risiko rendah.\n- Skor 3 sampai 7: risiko sedang. Perlu wawancara lanjutan (Follow-Up) oleh tenaga kesehatan.\n- Skor 8 sampai 20: risiko tinggi. Sebaiknya langsung dirujuk untuk pemeriksaan lebih lanjut.',
      'M-CHAT-R/F adalah alat skrining, bukan diagnosis. Di halaman Skrining, kami menuntun Anda mengisi formulir resminya dan menghitung skornya.',
    ].join('\n\n'),
    sources: [
      { title: 'M-CHAT-R/F, situs resmi (Robins, Fein, Barton)', url: 'https://www.mchatscreen.com' },
      {
        title: 'M-CHAT-R/F terjemahan Indonesia (Soetjiningsih dkk., 2014)',
        url: 'https://www.mchatscreen.com/wp-content/uploads/2015/05/M-CHAT-R_F_Indonesian.pdf',
      },
    ],
  },
  {
    id: 'foto-wajah',
    question: 'Apakah autisme bisa dideteksi dari foto wajah?',
    answer: [
      '**Tidak.** Autisme tidak didiagnosis dari foto wajah. Diagnosis berasal dari asesmen perkembangan dan perilaku anak oleh dokter, psikolog, atau psikiater anak.',
      'Alat di halaman Eksperimen AI hanyalah demonstrasi teknologi. Ia memberi skor dan tingkat risiko dari sebuah foto, bukan label diagnosis, dan hasilnya tidak boleh menjadi dasar keputusan apa pun tentang anak.',
      'Ada keterbatasan penting: penelitian serupa menunjukkan faktor ras dan etnis sangat memengaruhi akurasi, dan komunitas autistik mempertanyakan premis bahwa autisme bisa "dilihat" dari wajah. Rinciannya ada di Model card.',
    ].join('\n\n'),
    sources: [{ title: 'Model card AutismeID (halaman Model card di situs ini)' }],
  },
  {
    id: 'skrining-diagnosis',
    question: 'Apa bedanya skrining dan diagnosis?',
    answer: [
      '**Skrining** adalah pemeriksaan singkat untuk melihat apakah seorang anak perlu diperiksa lebih lanjut. Hasilnya berupa tingkat risiko, bukan diagnosis. Skrining bisa terlewat atau keliru, jadi hasilnya selalu perlu dikonfirmasi tenaga kesehatan.',
      '**Diagnosis** adalah asesmen lengkap oleh dokter, psikolog, atau psikiater anak, yang menilai perkembangan anak secara menyeluruh dan mengacu pada kriteria DSM-5.',
      'Urutan yang umum: skrining, konsultasi ke Puskesmas atau dokter anak, asesmen lengkap, lalu dukungan dan intervensi sesuai kebutuhan anak.',
    ].join('\n\n'),
    sources: [
      { title: 'Langkah setelah skrining, AutismeID' },
      { title: 'Paediatrica Indonesiana, studi diagnostik M-CHAT di RS Sanglah, Denpasar' },
    ],
  },
  {
    id: 'akurasi',
    question: 'Seberapa akurat skrining M-CHAT?',
    answer: [
      'Pada studi di RS Sanglah, Denpasar, M-CHAT versi Indonesia (versi awal, bukan M-CHAT-R/F) untuk anak usia 18 sampai 48 bulan memiliki sensitivitas **82,35%** dan spesifisitas **89,68%**.',
      'Artinya sebagian anak yang memang membutuhkan pemeriksaan bisa terlewat, dan sebagian lain bisa mendapat hasil berisiko padahal tidak. Karena itu hasil skrining selalu perlu dikonfirmasi tenaga kesehatan.',
    ].join('\n\n'),
    sources: [{ title: 'Paediatrica Indonesiana, studi diagnostik M-CHAT di RS Sanglah, Denpasar' }],
  },
  {
    id: 'tunggu-diagnosis',
    question: 'Apakah perlu menunggu diagnosis resmi untuk mencari dukungan?',
    answer: [
      'Tidak. Anda tidak perlu menunggu diagnosis resmi untuk mulai mencari dukungan. Bila ada kekhawatiran tentang perkembangan anak, bicarakan dengan Puskesmas, posyandu, atau dokter anak.',
      'Menurut IDAI, banyak anak baru dikenali sebagai autistik di atas usia 4 tahun karena akses ke skrining dan terapi masih terbatas dan stigma masih kuat. Skrining sejak usia 16 bulan membuka peluang dukungan yang lebih awal.',
    ].join('\n\n'),
    sources: [{ title: 'IDAI, dikutip Investortrust' }, { title: 'Langkah setelah skrining, AutismeID' }],
  },
  {
    id: 'vaksin',
    question: 'Apakah vaksin menyebabkan autisme?',
    answer: 'Tidak. Ada bukti kuat bahwa vaksinasi tidak menyebabkan autisme.',
    sources: [{ title: 'MSD Manual' }],
  },
  {
    id: 'pola-asuh',
    question: 'Apakah autisme disebabkan pola asuh yang salah?',
    answer:
      'Tidak. Autisme bukan disebabkan oleh pola asuh yang buruk atau kondisi masa kecil yang buruk. Orang tua tidak perlu menyalahkan diri sendiri.',
    sources: [{ title: 'MSD Manual' }],
  },
  {
    id: 'sembuh',
    question: 'Apakah autisme bisa disembuhkan?',
    answer:
      'Autisme tidak bisa disembuhkan, tetapi dukungan yang tepat dan dini membantu anak menjalani kehidupan sehari-hari. Waspadai klaim "terapi penyembuhan" tertentu, dan bicarakan pilihan dukungan dengan dokter atau terapis.',
    sources: [{ title: 'Alodokter' }],
  },
  {
    id: 'jumlah',
    question: 'Seberapa banyak orang yang autistik?',
    answer:
      'WHO memperkirakan 1 dari 127 orang di dunia autistik pada 2021. Angka ini rata-rata, dan di banyak negara berpenghasilan rendah dan menengah angka sebenarnya belum diketahui.',
    sources: [{ title: 'WHO, lembar fakta autisme (September 2025)' }],
  },
]

/**
 * Lima pertanyaan yang tampil di beranda (bagian FAQ), sesuai urutan di sini.
 * Ganti daftar id ini untuk mengubah isinya. Pertanyaan lain tetap tersimpan di baseFaq.
 */
export const HOME_FAQ_IDS = ['skrining-diagnosis', 'mchat', 'vaksin', 'sembuh', 'foto-wajah'] as const

export const homeFaq: StaticFaq[] = HOME_FAQ_IDS.map((id) => baseFaq.find((f) => f.id === id)).filter(
  (f): f is StaticFaq => Boolean(f),
)
