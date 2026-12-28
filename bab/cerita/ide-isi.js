/* Pemancing ide: [nama jalur, penjelasan, pertanyaan]. */
const JALUR_IDE = [
  ['Hari ini', 'Tidak perlu besar. Cari satu saat yang membuatmu berhenti sebentar.', ['Apa yang hari ini tidak berjalan sesuai rencana?', 'Siapa yang membuatmu heran hari ini, dan karena apa?', 'Apa yang hampir kamu katakan, lalu tidak jadi?', 'Kapan hari ini kamu menunggu? Apa yang terlihat di sana?', 'Apa yang kamu lakukan diam-diam hari ini?']],
  ['Ingatan lama', 'Yang masih teringat setelah bertahun-tahun biasanya punya alasan.', ['Apa kebohongan kecil yang pernah kamu katakan waktu kecil?', 'Hadiah apa yang membuatmu pura-pura senang?', 'Guru mana yang masih kamu ingat, dan satu ucapannya?', 'Apa yang pernah kamu hilangkan dan tidak pernah kamu ceritakan?', 'Rumah siapa yang dulu paling kamu suka? Baunya seperti apa?']],
  ['Orang lain', 'Amati dari luar, lalu bayangkan sisanya. Ganti nama dan ciri-cirinya.', ['Siapa yang selalu duduk di tempat yang sama? Apa yang terjadi kalau tempatnya diambil?', 'Kebiasaan aneh apa yang dimiliki orang di rumahmu?', 'Percakapan apa yang kamu dengar sepotong? Apa sambungannya?', 'Siapa yang membawa barang tidak biasa hari ini? Untuk siapa?', 'Siapa yang selalu bilang “tidak apa-apa”? Kapan terakhir kali itu benar?']],
  ['Khayalan', 'Mulai dari hal biasa, lalu ubah satu saja.', ['Bagaimana kalau pesan yang salah kirim justru dibalas dengan “akhirnya”?', 'Bagaimana kalau semua orang di gang ini lupa satu hari yang sama?', 'Bagaimana kalau tukang servis menemukan suaranya sendiri di radio tua?', 'Bagaimana kalau seseorang datang ke reuni sekolah yang salah, dan semua orang mengenalnya?', 'Bagaimana kalau jam dinding hanya berhenti saat ada yang berbohong?']],
];
/* Tempat ide bersembunyi: [nama, yang dicari, bahan mentah, ceritanya]. */
const SARANG_IDE = [
  ['Kukira, ternyata', 'Saat dugaanmu salah.', 'Kukira tetanggaku sombong.', 'Dua tahun ia tidak pernah membalas salamku. Kemarin aku melihat alat bantu dengarnya di meja tukang servis.'],
  ['Yang diulang orang', 'Kebiasaan yang tidak pernah dijelaskan.', 'Ibu selalu memasak lebih satu porsi.', 'Porsi itu tidak pernah disentuh. Kakakku pindah tujuh tahun lalu, tanpa pamit.'],
  ['Yang tidak cocok', 'Benda atau orang di tempat yang salah.', 'Ada sepatu pesta di parkiran proyek.', 'Mandornya menikah siang itu. Ia kembali sore harinya karena cornya belum kering.'],
  ['Yang memalukan', 'Kesalahan kecil yang sekarang bisa ditertawakan.', 'Aku melambai ke orang yang ternyata melambai ke belakangku.', 'Supaya tidak malu, aku terus melambai sampai naik ke angkot. Angkotnya ke arah yang salah.'],
  ['Benda yang disimpan', 'Barang tidak berguna yang tidak dibuang.', 'Ayah menyimpan karcis parkir tahun 2009.', 'Di belakangnya ada nomor kamar rumah sakit. Itu malam aku lahir, dan ia lupa di mana memarkir motornya.'],
  ['Kalimat yang menempel', 'Ucapan orang yang masih kamu ingat.', '“Jangan bilang Ibu, ya.”', 'Kakek mengatakannya setiap kali memberiku uang jajan. Ibu mengatakan hal yang sama tentang uang yang ia titipkan kepada Kakek.'],
];
/* Mesin "bagaimana kalau": [kejadian biasa, empat perubahan]. */
const UBAH_IDE = [
  ['Seorang kurir mengantar paket.', ['Penerimanya sudah pindah, dan kurir itu tahu ke mana.', 'Paketnya dikirim dua puluh tahun lalu.', 'Nama pengirimnya adalah nama kurir itu sendiri.', 'Ini paket terakhir sebelum ia berhenti bekerja.']],
  ['Seorang anak kehilangan sandal di masjid.', ['Yang tertinggal hanya sandal kirinya.', 'Sandal itu milik kakaknya, dan kakaknya belum tahu.', 'Keesokan harinya sandal itu kembali, lebih bersih.', 'Ia melihat siapa yang memakainya, dan memilih diam.']],
  ['Dua orang terjebak hujan di halte.', ['Mereka pernah menikah.', 'Salah satunya membawa payung dan tidak mengatakannya.', 'Busnya sudah lewat, dan keduanya pura-pura tidak melihat.', 'Mereka menunggu orang yang sama.']],
];
