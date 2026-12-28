/* Urutan kitab. Menambah bab: buat berkasnya, muat di index.html, lalu tulis id-nya di sini. */
const JILID = [
  {nama: 'Cari uang', ringkas: '20 ide yang jarang ditawarkan, penilaian jujur atas cara yang sudah ramai, jalur 30 hari, dan paket dokumen untuk klien pertama.', bab: ['uang', 'jalur', 'celah', 'celah-2', 'celah-3', 'ramai', 'klien', 'dokumen', 'jurnal', 'penghasilan']},
  {nama: 'Marketing', ringkas: 'Mencari kebocoran penjualan, menghitung laba setelah potongan, memilih saluran, menulis promosi, membalas chat sampai dibayar, menguji dua versi, 12 mitos yang diadu dengan penelitian, rencana Lebaran 2027, 12 celah yang masih terbuka, peta rival, 12 trik curang yang perlu dikenali, dan 8 resep.', bab: ['bocor', 'laba-bersih', 'saluran', 'tulis-promosi', 'chat-bayar', 'uji-promosi', 'bukti-marketing', 'lebaran', 'celah-marketing', 'peta-rival', 'trik-rival', 'resep-marketing', 'marketing-kotor']},
  {nama: 'Afiliasi', ringkas: 'Kalkulator komisi yang benar-benar masuk, 18 cara curang dan akhirnya, 14 cara baik dengan dasarnya, zona abu-abu, dan 6 resep.', bab: ['jalur-komisi', 'afiliasi-curang', 'afiliasi-baik', 'afiliasi-abu', 'resep-afiliasi']},
  {nama: 'Resep penghasilan', ringkas: '18 prompt untuk kreator, freelancer, dan penjual, serta aturan dan jebakannya.', bab: ['resep-kreator', 'resep-freelance', 'resep-jualan', 'aturan-penghasilan']},
  {nama: 'Cara menyuruh', ringkas: 'Menyusun prompt, memperbaiki hasil, menguji mitos, meminta AI menuliskannya, dan mengenali prompt terlarang.', bab: ['anatomi', 'teknik', 'perbaiki', 'bukti', 'rakit', 'buatkan', 'terlarang', 'uji-bot']},
  {nama: 'Efektif dan efisien', ringkas: 'Memilih tugas, menghitung biaya, memakai fitur yang tepat, dan menguji prompt.', bab: ['pilah', 'hemat', 'fitur', 'agen', 'claude-code', 'ukur']},
  {nama: 'Kasus nyata', ringkas: 'Hasil terukur, kegagalan yang mahal, dan 30 resep siap pakai.', bab: ['kasus', 'gagal', 'resep-usaha', 'resep-kantor', 'resep-belajar', 'resep-kode', 'resep-harian']},
  {nama: 'Cara kerja AI', ringkas: 'Apa yang terjadi di balik layar, termasuk kenapa kuota cepat habis.', bab: ['mulai', 'alur', 'token', 'latih', 'konteks']},
  {nama: 'Bekal', ringkas: 'Keamanan, kuis, kamus, daftar isi, dan semua sumber.', bab: ['aman', 'kuis', 'kamus', 'isi', 'sumber']},
];
