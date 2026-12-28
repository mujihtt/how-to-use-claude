/* Contoh awal, bentuk promosi, dan aturan pemeriksa untuk bab Tulis promosi. */
const PROMOSI_CONTOH = {produk: 'Sepatu kerja Langkah', pembeli: 'orang yang berdiri seharian', masalah: 'telapak kaki pegal sebelum jam makan siang', bukti: 'dicoba 6 pelayan kafe selama 2 minggu, dan 5 orang memakainya setiap hari kerja', harga: 'Rp289.000, sudah termasuk ongkir ke Malang', batas: 'kamu butuh sepatu untuk hujan, karena bahannya tidak kedap air', ajakan: 'Kirim panjang telapak kakimu, dan aku pilihkan ukurannya'};
const hurufBesar = s => s.charAt(0).toUpperCase() + s.slice(1);
const BENTUK_PROMOSI = [
  ['Caption', v => `${hurufBesar(v.masalah)}?\n\n${v.produk} dibuat untuk ${v.pembeli}.\n${hurufBesar(v.bukti)}.\n\n${v.harga}.\nJangan beli kalau ${v.batas}.\n\n${v.ajakan}.`, 'Satu masalah per unggahan. Baris pertama harus bisa dipahami tanpa membuka selengkapnya.'],
  ['Status WhatsApp', v => `1. ${hurufBesar(v.masalah)}? Siapa yang sering begini?\n\n2. (Foto ${v.produk} sedang dipakai)\n${hurufBesar(v.bukti)}.\n\n3. ${v.harga}.\n${v.ajakan}.`, 'Tiga status berurutan: masalah, bukti, tawaran. Beri jeda beberapa jam.'],
  ['Pelanggan lama', v => `Halo (nama), ini (namamu). Terakhir kamu beli (barang) bulan (…).\n\nSekarang ada ${v.produk}, untuk ${v.pembeli}. ${v.harga}.\n\n${v.ajakan}. Kalau tidak ingin menerima kabar seperti ini, balas “stop”.`, 'Hanya untuk yang mengizinkan. Sebut pembelian terakhirnya supaya tidak terasa seperti pesan massal.'],
  ['Video 20 detik', v => `Detik 0 sampai 3\nUcapkan: “${hurufBesar(v.masalah)}?”\nTampilkan: kejadiannya, bukan wajahmu\n\nDetik 3 sampai 12\nUcapkan: “Ini ${v.produk}, untuk ${v.pembeli}. ${hurufBesar(v.bukti)}.”\nTampilkan: barang dipakai, lalu buktinya\n\nDetik 12 sampai 17\nUcapkan: “Jangan beli kalau ${v.batas}.”\nTampilkan: bagian yang dimaksud dari dekat\n\nDetik 17 sampai 20\nUcapkan: “${v.ajakan}.”\nTampilkan: harga, ${v.harga}`, 'Bacakan sambil menghitung waktu. Kalau lewat 20 detik, potong kalimat yang tidak punya bukti.'],
  ['Marketplace', v => `NAMA PRODUK\n${v.produk} untuk ${v.pembeli} (tambahkan ukuran dan bahan)\n\nDESKRIPSI\nUntuk siapa: ${v.pembeli}.\nMasalah yang dibantu: ${v.masalah}.\nBukti: ${v.bukti}.\nHarga: ${v.harga}.\nTidak cocok kalau ${v.batas}.\n\nIsi paket: (…)\nUkuran: (…)\nTukar barang: (aturanmu)`, 'Kata yang diketik pembeli diletakkan di depan. Lengkapi bagian dalam kurung.'],
  ['Spanduk', v => `${v.masalah.toUpperCase()}?\n\n${v.produk}\n${v.harga}\n\n(nomor WhatsApp yang besar)`, 'Harus terbaca dalam tiga detik dari seberang jalan. Buang semua yang lain.'],
];
/* [pola, judul temuan, saran] */
const PERIKSA_PROMOSI = [
  [/\b(ter(baik|murah|laris|bagus|enak|percaya|depan|lengkap)|nomor satu|no\.? ?1|#1|paling (?!lambat|lama|banyak|sedikit|cepat|besar|kecil)\w+)/gi, 'Mengaku paling hebat', 'Ganti dengan satu fakta yang bisa diperiksa pembeli.'],
  [/\b(berkualitas|premium|solusi|inovatif|kekinian|terjangkau|profesional|eksklusif|luar biasa|berpengalaman|high quality)\b/gi, 'Kata kosong', 'Semua pesaing bisa memakainya. Tulis bahan, ukuran, waktu, atau jumlahnya.'],
  [/\b(dijamin|pasti|100 ?%|tanpa risiko|auto \w+|garansi seumur hidup)/gi, 'Janji yang harus dibuktikan', 'Tulis syarat dan batasnya, atau hapus.'],
  [/\b(buruan|terbatas|hari ini saja|jangan sampai kehabisan|sebelum kehabisan|slot terakhir|segera habis|keburu habis)\b/gi, 'Tekanan waktu', 'Boleh kalau benar. Tulis jumlah stok atau tanggalnya.'],
];
