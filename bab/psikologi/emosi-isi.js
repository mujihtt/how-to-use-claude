/* Bahan bab mengelola emosi. Pegangan penyusun, bukan alat diagnosis. */
/* [nama, kata yang lebih tepat, yang mungkin ia sampaikan, dorongan yang sering disesali, langkah kecil] */
const RASA_EMOSI = [
  ['Marah', ['kesal', 'tersinggung', 'merasa tidak dihargai', 'merasa diperlakukan tidak adil'], 'Ada batasmu yang dilewati, atau sesuatu yang kamu anggap tidak adil.', 'Membalas pesan saat itu juga.', 'Tulis batas mana yang dilewati, dalam satu kalimat.'],
  ['Takut', ['khawatir', 'gugup', 'waswas', 'panik'], 'Ada yang ingin kamu lindungi. Bahayanya bisa nyata, bisa juga hanya bayangan.', 'Menghindar, lalu semakin takut.', 'Tulis yang kamu bayangkan akan terjadi. Lalu tulis satu hal yang bisa disiapkan.'],
  ['Sedih', ['kecewa', 'kehilangan', 'kesepian', 'putus asa'], 'Ada yang berharga dan sekarang hilang, atau tidak jadi kamu dapatkan.', 'Menyendiri terlalu lama.', 'Kabari satu orang: “Aku lagi sedih. Tidak perlu dikasih solusi, temani saja.”'],
  ['Malu', ['canggung', 'minder', 'merasa bersalah', 'merasa hina'], 'Kamu takut dinilai buruk, atau merasa melanggar nilaimu sendiri.', 'Bersembunyi, atau balik menyalahkan orang.', 'Pisahkan: “aku melakukan hal yang salah” berbeda dengan “aku orang yang salah”. Perbaiki yang pertama.'],
  ['Iri', ['cemburu', 'tersaingi', 'merasa tertinggal'], 'Orang itu punya sesuatu yang juga kamu inginkan.', 'Mengecilkan keberhasilannya.', 'Tulis tepatnya apa yang kamu inginkan. Tanya satu langkah yang dulu ia lakukan.'],
  ['Kewalahan', ['lelah', 'jenuh', 'tertekan', 'mati rasa'], 'Permintaan yang datang lebih banyak daripada tenagamu.', 'Mengerjakan semuanya sekaligus, atau tidak sama sekali.', 'Pindahkan isi kepalamu ke daftar di bab Menghadapi stres.'],
];
/* [ukuran, saran] */
const UKUR_EMOSI = [
  ['Kecil', 'Kamu masih bisa berpikir jernih. Sebut namanya, lalu kerjakan langkah kecil di bawah.'],
  ['Sedang', 'Beri jeda sepuluh menit sebelum menjawab siapa pun. Setelah itu, baru langkah kecilnya.'],
  ['Besar', 'Jangan memutuskan apa pun sekarang. Menjauh sebentar, duduk, dan pelankan napas. Kembali ke sini setelah reda.'],
];
/* Untuk bab stres. [sumber, langkah, kalimat] */
const SUMBER_STRES = [
  ['Pekerjaan menumpuk', 'Minta urutan, jangan hanya minta waktu', '“Saya pegang tiga tugas. Mana yang harus selesai dulu?”'],
  ['Pesan kerja malam hari', 'Tentukan jam membalas', '“Saya balas besok jam delapan, ya.”'],
  ['Cicilan dan utang', 'Hubungi pemberi pinjaman resmi sebelum jatuh tempo', '“Saya ingin membahas keringanan sebelum terlambat.”'],
  ['Merawat keluarga sendirian', 'Bagi tugas yang spesifik', '“Bisa jaga Ibu Sabtu pagi, jam delapan sampai sebelas?”'],
  ['Ponsel tidak berhenti berbunyi', 'Matikan notifikasi grup selama sehari', '“Kalau mendesak, telepon saja.”'],
];
