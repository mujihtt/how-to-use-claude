/* Tujuh langkah explainer: [nama, alasannya, bagian dari waktu]. */
const LANGKAH_JELAS = [
  ['Kejadian', 'Mulai dari saat orang mengalaminya. Istilahnya belum disebut.', .12],
  ['Pertanyaan', 'Ucapkan satu pertanyaan, lalu diam dua detik. Biarkan penonton menebak.', .06],
  ['Tebakan yang keliru', 'Sebut dugaan yang wajar, dan akui kamu pernah mengira begitu juga. Tidak ada yang merasa bodoh.', .12],
  ['Petunjuk', 'Perlihatkan yang janggal. Biarkan penonton hampir sampai ke jawabannya sendiri.', .28],
  ['Ternyata', 'Jawabannya baru keluar sekarang, saat orang sudah menginginkannya.', .22],
  ['Nama dan perumpamaan', 'Istilahnya datang terakhir, ditempel ke gambar yang sudah ada di kepala.', .12],
  ['Bawa pulang', 'Satu hal yang bisa dilakukan. Kalau bisa, kembali ke kejadian pertama.', .08],
];
/* Contoh: [topik, cara biasa, [[diucapkan, terlihat, pertanyaan di kepala penonton] x 7], kunci sumber]. */
const TOPIK_JELAS = [
  ['Macet tanpa sebab', 'Kemacetan adalah kondisi ketika kepadatan kendaraan melebihi kapasitas jalan. Pada video ini kita akan membahas gelombang kemacetan.', [
    ['Kamu terjebak macet empat puluh menit. Akhirnya jalan lancar lagi. Kamu mencari penyebabnya di pinggir jalan. Tidak ada apa-apa.', 'Jalan kosong dari kaca depan', 'Lalu tadi macet karena apa?'],
    ['Tidak ada kecelakaan. Tidak ada lampu merah. Jadi siapa yang membuat macetnya?', 'Layar diam, hanya bunyi mesin', 'Siapa?'],
    ['Aku selalu mengira di depan ada yang mogok. Peneliti di Jepang menguji hal yang lebih aneh: bagaimana kalau memang tidak ada penyebabnya?', 'Deretan lampu rem', 'Memangnya bisa?'],
    ['Mereka menaruh 22 mobil di lintasan melingkar sepanjang 230 meter. Tidak ada lampu, tidak ada persimpangan. Semua sopir diminta berjalan 30 kilometer per jam.', 'Gambar lingkaran dengan 22 titik yang berputar', 'Apa yang bisa salah?'],
    ['Awalnya lancar. Lalu satu sopir mengubah kecepatannya. Yang di belakangnya ikut mengerem. Yang di belakangnya lagi mengerem juga. Sampai ada yang berhenti.', 'Titik-titiknya merapat di satu sisi', 'Kenapa aku tidak pernah melihatnya?'],
    ['Remnya menjalar ke belakang seperti gelombang. Mobilnya maju, macetnya mundur. Waktu kamu sampai di depan, gelombangnya sudah lewat.', 'Panah mobil ke depan, panah macet ke belakang', 'Aku bisa apa?'],
    ['Lain kali jalan padat, jaga jarak supaya kamu tidak perlu mengerem mendadak. Bisa jadi gelombangnya berhenti di kamu.', 'Kembali ke kaca depan', 'Tidak ada lagi. Ceritanya selesai.'],
  ], ['jelasmacet']],
  ['Bawang bikin menangis', 'Bawang mengandung senyawa sin-propanetial-S-oksida, yaitu gas yang mengiritasi mata.', [
    ['Ibuku tidak pernah menangis di depan kami. Kecuali setiap jam lima sore, waktu mengiris bawang.', 'Tangan, pisau, talenan', 'Kenapa bawang?'],
    ['Bawangnya tidak menyentuh mata Ibu. Jadi apa yang sampai ke sana?', 'Jarak antara talenan dan wajah', 'Apa, ya?'],
    ['Dulu kukira karena baunya menyengat. Tetapi durian lebih menyengat, dan tidak ada yang menangis membukanya.', 'Durian di meja yang sama', 'Kalau bukan bau, apa?'],
    ['Pegang bawang yang utuh. Matamu tidak perih. Baru perih setelah diiris. Berarti ada yang terjadi saat pisau lewat.', 'Bawang utuh, lalu irisan pertama dari dekat', 'Apa yang dilakukan pisaunya?'],
    ['Di dalam selnya ada bahan yang disimpan terpisah. Pisau memecahkan kantongnya, bahannya bercampur, dan terbentuk gas yang tadinya tidak ada. Gas itu sampai ke matamu. Matamu menyiramnya dengan air.', 'Dua kantong yang pecah dan bercampur', 'Untuk apa bawang melakukan itu?'],
    ['Supaya tidak dimakan. Bawang punya alarm, dan pisau yang menekannya. Nama gasnya panjang: sin-propanetial-S-oksida. Tidak usah dihafal.', 'Istilahnya muncul kecil di sudut', 'Alarmnya bisa dimatikan?'],
    ['Tidak bisa, tetapi bisa dipelankan. Dinginkan bawangnya sebentar dan pakai pisau yang tajam. Besok jam lima, kucoba di dapur Ibu.', 'Bawang keluar dari kulkas', 'Tidak ada lagi. Ceritanya selesai.'],
  ], ['jelasbawang', 'jelaspisau']],
  ['Bunga flat', 'Bunga flat adalah metode perhitungan bunga berdasarkan pokok pinjaman awal selama masa kredit.', [
    ['Dewi meminjam 12 juta. Bunganya cuma satu persen sebulan. Ia mencicil Rp1.120.000 selama setahun, dan merasa dapat murah.', 'Brosur dengan angka 1% yang besar', 'Memangnya tidak murah?'],
    ['Di bulan terakhir, utangnya tinggal satu juta. Bunganya masih Rp120 ribu. Satu persen dari apa?', 'Dua angka itu saja di layar', 'Iya, dari apa?'],
    ['Kukira kalau utangnya mengecil, bunganya ikut mengecil. Wajar, kan?', 'Tumpukan koin yang makin pendek', 'Memangnya tidak begitu?'],
    ['Lihat catatannya. Bulan pertama, utang 12 juta, bunga Rp120 ribu. Bulan keenam, utang tinggal 7 juta, bunga Rp120 ribu.', 'Dua baris tabel, tidak lebih', 'Kenapa angkanya tetap?'],
    ['Karena bunganya dihitung dari 12 juta terus, sampai bulan terakhir. Dewi membayar bunga untuk uang yang sudah ia kembalikan.', 'Tulisan “12 juta” yang tidak pernah berubah', 'Itu namanya apa?'],
    ['Bunga flat. Seperti menyewa dua belas kursi, mengembalikan satu setiap bulan, tetapi terus ditagih untuk dua belas.', 'Kursi yang berkurang, tagihan yang tetap', 'Jadi ruginya berapa?'],
    ['Total bunganya Rp1.440.000. Kalau satu persen itu dihitung dari sisa utang, Rp780 ribu. Jadi sebelum tanda tangan, tanyakan: bunganya dihitung dari apa?', 'Brosur tadi, dengan satu lingkaran merah', 'Tidak ada lagi. Ceritanya selesai.'],
  ], []],
];
