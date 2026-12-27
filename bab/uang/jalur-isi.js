/* Isi Jalur 30 hari. {a|b|c} = angka untuk 30 menit, 1 jam, dan 2 jam sehari.
   [judul, tugas, bab, judul lain bila belum ada klien, tugas lain, bab lain] */
const MINGGU = [
  {n: 'Minggu 1: pilih dan buat bukti', k: 'Belum ada yang dijual. Tujuannya satu ide, satu contoh, dan satu harga.', h: [
    ['Pilih satu ide', 'Jawab dua pertanyaan di bab ini, lalu ambil satu ide. Tulis satu ide cadangan, dan jangan memikirkannya lagi minggu ini.', 'uang'],
    ['Cari alasan idemu gagal', 'Uji idemu dengan empat pertanyaan di bab ini. Kalau dua jawabannya lemah, pakai ide cadangan.', 'ramai'],
    ['Dengarkan {2|3|5} pemilik usaha', 'Tanyakan apa yang paling menyita waktu mereka minggu ini. Jangan menawarkan apa pun. Tulis kalimat mereka apa adanya.', 'klien'],
    ['Susun satu prompt untuk idemu', 'Pakai bahan nyata dari percakapan kemarin. Coba tiga kali, dan ubah satu bagian setiap kali.', 'anatomi'],
    ['Kerjakan satu contoh kecil', 'Ambil masalah yang terlihat dari luar, misalnya jam buka yang salah. Batasi satu jam, walau belum sempurna.', 'resep-freelance'],
    ['Periksa contohmu', 'Cocokkan setiap nama, angka, dan jam dengan sumber aslinya. Minta satu orang membacanya.', 'aman'],
    ['Tentukan paket dan harga', 'Satu paket saja: apa yang didapat, apa yang tidak termasuk, dan berapa harganya. Isi di bab ini.', 'dokumen']]},
  {n: 'Minggu 2: hubungi orang', k: 'Minggu yang paling mudah ditunda, padahal di sinilah uangnya dimulai.', h: [
    ['Tulis {10|15|30} nama', 'Pilih usaha yang masalahnya kamu lihat sendiri. Tulis masalahnya di samping setiap nama.', 'klien'],
    ['Tulis pesan pertama', 'Paling banyak 60 kata, satu masalah nyata, dan satu perbaikan gratis. Bacakan keras-keras sebelum dikirim.', 'klien'],
    ['Hubungi {3|5|10} orang', 'Kirim satu per satu dengan kalimat yang disesuaikan. Catat semuanya, termasuk yang diam.', 'jurnal'],
    ['Hubungi {3|5|10} orang dengan cara lain', 'Kalau kemarin lewat chat, hari ini datangi atau telepon. Bandingkan hasilnya.', 'jurnal'],
    ['Ubah satu hal', 'Baca semua balasan. Ubah kalimat pertama, harga, atau jenis usahanya. Jangan ketiganya sekaligus.', 'jurnal'],
    ['Hubungi {4|5|10} orang lagi', 'Pakai versi yang baru. Jangan mengirim ulang ke orang yang sudah menolak.', 'jurnal'],
    ['Susul sekali, lalu baca angkanya', 'Kirim satu susulan ke yang diam, kemudian berhenti. Lihat kesimpulan di jurnalmu.', 'jurnal']]},
  {n: 'Minggu 3: kerjakan dan tagih', k: 'Tugasnya berbeda kalau belum ada klien. Belum ada klien di hari ke-15 itu biasa, dan jalurnya tetap berjalan.', h: [
    ['Kirim kesepakatan dan tagihan uang muka', 'Mulai bekerja setelah klien menjawab setuju dan uang mukanya masuk.', 'dokumen', 'Tanyakan alasannya', 'Pilih 3 orang yang membalas tetapi tidak membeli. Tanyakan apa yang kurang, tanpa menawar lagi.', 'jurnal'],
    ['Kumpulkan bahan', 'Minta semua foto, data, dan contoh dalam satu daftar. Tetapkan tanggal terakhirnya.', 'dokumen', 'Kecilkan paketmu', 'Potong separuh isinya sampai bisa selesai dalam dua hari. Turunkan harganya sesuai isi, bukan karena panik.', 'dokumen'],
    ['Kerjakan versi pertama', 'Biarkan AI mengerjakan bagian yang berulang. Kamu memegang bagian yang butuh penilaian.', 'pilah', 'Pilih jenis usaha lain', 'Masalah yang sama sering terasa lebih mahal di usaha lain. Baca ulang idemu dan cari sasaran kedua.', 'celah'],
    ['Periksa, lalu kirim', 'Periksa semua fakta. Kirim dengan satu pertanyaan: “Bagian mana yang belum sesuai?”', 'aman', 'Hubungi {3|5|8} orang baru', 'Pakai paket kecil dan sasaran yang baru. Catat di jurnal yang sama.', 'jurnal'],
    ['Kerjakan satu putaran perbaikan', 'Kumpulkan semua perubahan menjadi satu daftar. Yang di luar kesepakatan diberi harga terpisah.', 'perbaiki', 'Minta dikenalkan', 'Hubungi 5 orang yang sudah mengenalmu. Tanyakan siapa yang punya masalah ini, bukan apakah mereka mau membeli.', 'klien'],
    ['Serahkan dan tagih sisanya', 'Kirim hasil dan tagihan pelunasan di hari yang sama. Jangan menunggu ditanya.', 'dokumen', 'Hubungi {3|5|8} orang lagi', 'Sebut nama orang yang mengenalkan, kalau ia mengizinkan.', 'jurnal'],
    ['Minta ulasan dan izin', 'Minta satu kalimat jujur tentang hasilnya, dan izin menjadikannya contoh.', 'klien', 'Putuskan: ubah atau ganti', 'Kalau sudah {15|20|40} orang lebih dan tidak ada yang tertarik, ganti ide. Contoh dan daftar namamu tetap berguna.', 'jurnal']]},
  {n: 'Minggu 4: ulangi yang berhasil', k: 'Satu klien bisa kebetulan. Minggu ini mencari tahu apakah hasilnya bisa diulang.', h: [
    ['Hitung upah per jammu', 'Bagi uang yang masuk dengan semua jam, termasuk mencari klien. Bandingkan dengan pekerjaan lain yang bisa kamu ambil.', 'resep-freelance'],
    ['Simpan cara kerjamu', 'Ubah prompt yang berhasil menjadi templat dengan bagian kosong yang jelas.', 'rakit'],
    ['Tawarkan pekerjaan bulanan', 'Pilih satu hal yang memang perlu diulang tiap bulan. Tulis isinya, harganya, dan cara berhentinya.', 'klien', 'Tawarkan uji kecil berbayar', 'Satu masalah, satu hari kerja, satu harga kecil. Tujuannya mendapat pembayaran pertama.', 'klien'],
    ['Tunjukkan contohmu', 'Pasang satu contoh di tempat calon klien melihat. Pakai judul yang akan mereka ketik di pencarian.', 'celah-marketing'],
    ['Minta satu kenalan', 'Hubungi orang yang paling puas, atau paling ramah menolakmu. Minta satu nama saja.', 'klien'],
    ['Hubungi {3|5|10} orang yang mirip', 'Cari yang mirip dengan orang yang membayar, atau yang paling lama berbicara denganmu.', 'jurnal'],
    ['Petakan tiga rival', 'Cari tahu siapa yang juga mereka pertimbangkan, dan pembeli mana yang belum terlayani.', 'peta-rival'],
    ['Rapikan catatan uang', 'Catat uang masuk, biaya, dan tanggalnya. Pisahkan dari uang pribadi, lalu baca aturan yang berlaku untukmu.', 'aturan-penghasilan'],
    ['Putuskan 30 hari berikutnya', 'Lanjutkan, ubah, atau berhenti. Tulis alasannya dari angka, bukan dari suasana hati hari ini.', 'jurnal']]},
];
