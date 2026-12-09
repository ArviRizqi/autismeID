/**
 * Isi model card. Nilai `undefined` tampil sebagai "Belum dipublikasikan". Isi hanya dengan fakta yang bisa diperiksa.
 *
 * Sumber angka: skripsi "Analisis Komparatif Model Deep Learning Pretrained untuk Deteksi Dini Autisme pada Anak
 * Berbasis Citra Wajah" (Arvi Rizqi Fadhila, Universitas Amikom Yogyakarta, 2026), Bab III dan Bab IV.
 * Interval kepercayaan 95% pada metrik berbasis hitungan dihitung dari confusion matrix pada Tabel 4.8 (metode Wilson).
 */

type Maybe<T> = T | undefined

export const modelCard = {
  version: 'mobilevitv2_100_fusion_v1' as Maybe<string>,
  updatedAt: '9 Desember 2026' as Maybe<string>,

  data: {
    dataset:
      'Autism_Image_Data (Cihan Senol), dataset publik di Kaggle: foto wajah anak dengan dua kelas, autistik dan non-autistik.' as Maybe<string>,
    counts: '2.940 gambar: 1.470 autistik dan 1.470 non-autistik (seimbang). Jumlah anak yang berbeda tidak dilaporkan.' as Maybe<string>,
    labeling:
      'Memakai label bawaan dataset. Skripsi tidak menjelaskan bagaimana label dibuat atau diverifikasi oleh tenaga profesional.' as Maybe<string>,
    demographics: undefined as Maybe<string>,
    ethnicity: undefined as Maybe<string>,
    license: undefined as Maybe<string>,
    splitNote:
      'Dibagi berlapis (stratified, random_state 42): latih 2.058 (70%), validasi 441 (15%), uji 441 (15%; 220 autistik dan 221 non-autistik). Seluruhnya dari satu dataset. Skripsi tidak melaporkan apakah foto anak yang sama dipisahkan antar subset.' as Maybe<string>,
  },

  pipeline: {
    detector:
      'MTCNN memangkas area wajah sebelum masuk model. Ini disengaja: model memang dilatih dan diuji pada varian wajah-terpangkas (Cropped Dataset) agar lebih tahan terhadap latar belakang dan variasi foto, walau skor uji sedikit lebih rendah daripada varian Default.' as Maybe<string>,
    classifier:
      'MobileViTV2-100 (pustaka timm, pralatih ImageNet) dengan penggabungan fitur dari tiga tingkat jaringan (lebar fusi 768), dua kelas keluaran. Sekitar 5,8 juta parameter, ukuran berkas sekitar 41 MB. Bobot diunduh dari Hugging Face Hub.' as Maybe<string>,
    tta:
      'Opsional, aktif secara bawaan. Empat tampilan gambar dirata-rata berbobot: asli (bobot 1,5), cermin horizontal, perbesaran 300 lalu pangkas 224, dan rotasi acak sampai 10 derajat. Karena rotasinya acak, skor bisa berbeda tipis antar pemanggilan.' as Maybe<string>,
    training:
      'Tiga fase. (1) Baseline 40 epoch dengan tulang punggung dibekukan. (2) Pencarian hiperparameter Optuna (15 percobaan) lalu fine-tuning sekitar 30% lapisan teratas, maksimal 60 epoch. (3) Evaluasi dengan TTA. Focal Loss (α 1,0; γ 1,5), AdamW, Mixup, penghentian dini. Dilatih di Google Colab (GPU T4).' as Maybe<string>,
    runtime:
      'Layanan Flask di Hugging Face Space (Docker), berjalan di CPU. Wajah hasil pangkas diperkecil ke 256 lalu dipangkas tengah 224 × 224 piksel sebelum masuk model.' as Maybe<string>,
  },

  /** Kinerja MobileViTv2 pada Cropped Dataset (konfigurasi yang dipakai demo), dengan TTA, 441 gambar uji. Ambang 50%. */
  metrics: [
    { label: 'AUC', value: '0,9346' as Maybe<string>, ci: '-' },
    { label: 'Akurasi (ambang 50%)', value: '0,8639 (381 dari 441)', ci: '82,9% sampai 89,3%' },
    { label: 'Sensitivitas (ambang 50%)', value: '0,8864 (195 dari 220 autistik)', ci: '83,8% sampai 92,2%' },
    { label: 'Spesifisitas (ambang 50%)', value: '0,8416 (186 dari 221 non-autistik)', ci: '78,8% sampai 88,4%' },
    { label: 'Nilai prediksi positif (PPV, data uji seimbang)', value: '0,8478 (195 dari 230)', ci: '79,6% sampai 88,9%' },
  ],


  /** Perbandingan tiga arsitektur, Default Dataset (wajah penuh dari dataset), dengan TTA (skripsi Tabel 4.9 dan 4.14). */
  architectures: [
    { name: 'MobileViTv2-100 (dipakai)', params: '± 5,8 juta', size: '± 41 MB', auc: '0,9575', acc: '0,9002', sens: '0,8864', spec: '0,9140' },
    { name: 'EfficientNetV2-S', params: '± 21,5 juta', size: '± 110 MB', auc: '0,9520', acc: '0,8843', sens: '0,8863', spec: '0,8824' },
    { name: 'MobileNetV3-Large', params: '± 5,4 juta', size: '± 43 MB', auc: '0,9475', acc: '0,8662', sens: '0,9454', spec: '0,7873' },
  ],

  /** MobileViTv2 dengan TTA: Default dibanding Cropped (skripsi Tabel 4.13). */
  preprocessing: [
    { name: 'Default Dataset (tanpa pemangkasan tambahan)', auc: '0,9575', acc: '0,9002', sens: '0,8864', spec: '0,9140' },
    { name: 'Cropped Dataset (wajah dipangkas MTCNN, dipakai demo)', auc: '0,9346', acc: '0,8639', sens: '0,8864', spec: '0,8416' },
  ],

  thresholdMethod:
    'batas 40% dan 70% adalah nilai sementara yang ditetapkan manual dan belum diturunkan dari kurva ROC pada data validasi. Angka kinerja di bagian 4 dihitung pada ambang 50%, jadi tidak otomatis berlaku untuk batas level ini' as Maybe<string>,

  /** Contoh hitungan PPV pada prevalensi rendah. Angka ilustrasi, bukan klaim prevalensi. */
  ppvIllustration:
    'Dengan sensitivitas 88,64% dan spesifisitas 84,16%, jika 1 dari 100 anak yang diperiksa memang autistik, hanya sekitar 5 dari 100 hasil positif yang benar (PPV ≈ 5,3%). Jika 2 dari 100, sekitar 10%. Ini hitungan ilustrasi dari angka uji, bukan hasil pengujian di populasi.',

  /** Skripsi tidak menganalisis subkelompok, jadi semuanya belum diuji. */
  subgroups: [
    { name: 'Usia', n: 'Belum diuji' as Maybe<string>, auc: 'Belum diuji' as Maybe<string>, sens: 'Belum diuji' as Maybe<string>, spec: 'Belum diuji' as Maybe<string> },
    { name: 'Jenis kelamin: laki-laki', n: 'Belum diuji', auc: 'Belum diuji', sens: 'Belum diuji', spec: 'Belum diuji' },
    { name: 'Jenis kelamin: perempuan', n: 'Belum diuji', auc: 'Belum diuji', sens: 'Belum diuji', spec: 'Belum diuji' },
    { name: 'Kelompok etnis', n: 'Belum diuji', auc: 'Belum diuji', sens: 'Belum diuji', spec: 'Belum diuji' },
  ],

  privacy: {
    stored:
      'Tidak. Foto diproses di memori dan dibuang setelah hasil dikirim. Log server hanya mencatat ukuran gambar dan apakah wajah terdeteksi, bukan isinya.' as Maybe<string>,
    processedWhere:
      'Di layanan model (Hugging Face Space). Permintaan melewati server situs ini (Vercel) sebagai perantara; aplikasi tidak menyimpan isi foto di sana.' as Maybe<string>,
    protection:
      'Koneksi terenkripsi (HTTPS). Layanan model hanya menerima permintaan dari server situs ini, dan ukuran unggahan dibatasi.' as Maybe<string>,
    access: 'Tidak ada salinan foto yang bisa diakses, karena foto tidak disimpan.' as Maybe<string>,
    deletion: 'Tidak ada data foto yang tersimpan untuk dihapus.' as Maybe<string>,
    legalBasis:
      'Persetujuan orang tua atau wali yang dicentang sebelum foto diunggah (mengacu pada UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi).' as Maybe<string>,
  },

  versions: [
    {
      version: 'mobilevitv2_100_fusion_v1',
      date: '2026-11',
      change: 'Versi yang dipakai di demo /ai. Bobot hasil fine-tuning Phase 2 dengan hiperparameter Optuna.',
    },
  ] as Array<{ version: string; date: string; change: string }>,
  reportEmail: undefined as Maybe<string>,
}

/** Rujukan. Periksa ulang terhadap sumber aslinya sebelum tayang. */
export const modelCardReferences = [
  'Lu A, Perkowski M. Deep Learning Approach for Screening Autism Spectrum Disorder in Children with Facial Images and Analysis of Ethnoracial Factors in Model Development and Application. Brain Sciences 2021;11(11):1446.',
  'Autism Answers Back. "When Machines Learn to See Autism, What They See Is a Problem." Blog komunitas autistik.',
  'Aledhari M, Rahouti M, Alfatemi A. Towards Equitable ASD Diagnostics: A Comparative Study of Machine and Deep Learning Models Using Behavioral and Facial Data. arXiv:2411.05880.',
  'Mitchell M dkk. Model Cards for Model Reporting. Proceedings of FAT*, 2019. Kerangka yang menjadi acuan format dokumen ini.',
  'Fadhila AR. Analisis Komparatif Model Deep Learning Pretrained untuk Deteksi Dini Autisme pada Anak Berbasis Citra Wajah. Skripsi S1 Informatika, Universitas Amikom Yogyakarta, 2026. Sumber seluruh angka kinerja dan rincian pelatihan di dokumen ini.',
  'Senol C. Autism_Image_Data. Kaggle: kaggle.com/datasets/cihan063/autism-image-data. Dataset pelatihan dan pengujian.',
  'Mehta S, Rastegari M. Separable Self-attention for Mobile Vision Transformers (MobileViTv2). arXiv:2206.02680.',
  'Akiba T dkk. Optuna: A Next-generation Hyperparameter Optimization Framework. arXiv:1907.10902.',
]
