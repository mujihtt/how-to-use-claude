babResep({
  id: 'resep-usaha', nama: 'Prompt usaha kecil',
  judul: 'Enam resep untuk usaha kecil', teks: 'Dari deskripsi produk sampai membaca laporan penjualan. Mulai dari yang paling sering kamu kerjakan setiap minggu.',
  resep: [
    {n: 'Deskripsi banyak produk', w: 'Puluhan produk belum punya deskripsi, atau semuanya terdengar sama.', s: ['Tabel produk: nama, bahan, ukuran, harga', 'Satu deskripsi yang kamu suka'],
      p: `<produk>
(tempel tabel: nama | bahan | ukuran | harga | keunggulan)
</produk>

<contoh_gaya>
(tempel satu deskripsi favoritmu)
</contoh_gaya>

Tulis deskripsi untuk setiap produk dengan gaya seperti contoh.
Pembeli: (misalnya ibu muda yang belanja lewat ponsel malam hari).

Format tiap produk:
- Judul paling banyak 60 huruf, kata yang dicari pembeli ada di depan
- Satu kalimat tentang masalah yang diselesaikan produk
- 3 poin manfaat dan ukuran

Pakai hanya data di tabel. Bila data kosong, tulis (LENGKAPI).
Kerjakan 3 produk pertama dulu, lalu tunggu koreksi saya.`,
      l: ['Koreksi tiga contoh pertama sampai pas, baru lanjutkan sisanya.', 'Minta hasil akhir berupa tabel supaya mudah disalin ke toko.'], c: 'Ukuran, bahan, dan klaim seperti “tahan air” atau “asli” harus benar. Klaim yang salah menjadi tanggung jawabmu.'},
    {n: 'Balasan pelanggan', w: 'Pertanyaan yang sama datang setiap hari, dan nada balasan berubah-ubah.', s: ['20 percakapan nyata, nama dan nomor disamarkan', 'Aturan ongkir, retur, dan garansi'],
      p: `<aturan_toko>
(ongkir, retur, garansi, jam buka)
</aturan_toko>

<percakapan>
(20 chat lama, nama disamarkan)
</percakapan>

Buat bank balasan dari percakapan ini.
1. Kelompokkan pertanyaan, urutkan dari yang paling sering
2. Untuk tiap kelompok, tulis satu balasan paling banyak 3 kalimat, ramah dan langsung menjawab
3. Tandai pertanyaan yang belum terjawab oleh aturan_toko. Jangan mengarang aturannya
4. Sebutkan situasi yang harus saya tangani sendiri, misalnya marah, minta uang kembali, atau barang rusak`,
      l: ['Isi aturan yang ditandai kosong, lalu minta versi akhirnya.', 'Simpan aturan toko di Project supaya tidak ditempel ulang.'], c: 'Setiap janji soal uang dan tenggat. Ingat kasus chatbot maskapai di bab Kegagalan mahal.'},
    {n: 'Harga jual dan laba', w: 'Kamu ragu apakah harga sekarang benar-benar untung.', s: ['Biaya bahan per resep', 'Biaya tetap bulanan', 'Potongan aplikasi'],
      p: `Bantu saya menghitung harga jual (nama produk).

Bahan untuk (20) porsi: (daftar bahan dan harga)
Kemasan per porsi: Rp(…)
Biaya tetap sebulan: Rp(sewa, listrik, gaji)
Perkiraan terjual sebulan: (…) porsi
Potongan aplikasi: (…)%

Hitung memakai kode atau tabel yang bisa saya telusuri:
1. Biaya pokok per porsi, termasuk bagian biaya tetap
2. Laba per porsi pada harga Rp(…), Rp(…), dan Rp(…), dijual langsung dan lewat aplikasi
3. Jumlah porsi agar balik modal pada tiap harga

Tampilkan rumusnya. Jika ada biaya yang biasanya dilupakan usaha seperti ini, tanyakan sebelum menghitung.`,
      l: ['“Bagaimana hasilnya kalau harga bahan naik 15%?”', '“Buatkan versi spreadsheet dengan rumus hidup.”'], c: 'Hitung satu baris dengan kalkulator. Pastikan potongan aplikasi dihitung dari harga jual, bukan dari laba.'},
    {n: 'Konten sebulan', w: 'Ide habis di minggu kedua, dan semua unggahan terasa jualan.', s: ['Pertanyaan pelanggan yang sering muncul', 'Tanggal penting bulan ini', '3 unggahan terbaikmu'],
      p: `<unggahan_terbaik>
(tempel 3 caption yang paling ramai)
</unggahan_terbaik>

<pertanyaan_pelanggan>
(5 sampai 10 pertanyaan nyata)
</pertanyaan_pelanggan>

Susun rencana konten 4 minggu untuk (usaha), 3 unggahan seminggu.
Saya sendirian, hanya punya ponsel, dan waktu 30 menit per unggahan.

Tabel: tanggal | tujuan | ide | kalimat pembuka | foto yang harus saya ambil.
Paling banyak seperempatnya jualan langsung. Sisanya menjawab pertanyaan pelanggan atau memperlihatkan proses.
Kelompokkan foto supaya bisa diambil dalam dua sesi.`,
      l: ['Minta caption lengkap hanya untuk minggu pertama.', 'Setelah sebulan, tempel hasilnya dan minta pola yang berhasil.'], c: 'Tanggal, promo, dan kesesuaian dengan suaramu. Ganti kalimat yang tidak akan pernah kamu ucapkan.'},
    {n: 'Membaca penjualan', w: 'Datanya ada di aplikasi kasir, tetapi tidak pernah dibuka.', s: ['Unduhan CSV penjualan 2 atau 3 bulan', 'Satu keputusan yang ingin kamu ambil'],
      p: `Terlampir data penjualan (3 bulan). Keputusan yang harus saya ambil: (menu apa yang dihentikan).

Sebelum menganalisis, periksa datanya: baris ganda, tanggal kosong, dan harga yang janggal. Laporkan dulu.

Lalu jawab memakai kode:
1. Produk mana yang menyumbang 80% laba?
2. Hari dan jam tersepi, dan apakah polanya sama setiap minggu?
3. Produk yang sering dibeli bersama

Tutup dengan satu rekomendasi, tingkat keyakinanmu, dan data tambahan yang akan mengubah pendapatmu.`,
      l: ['“Apa penjelasan lain untuk temuan nomor 2?”', 'Rancang uji kecil dua minggu sebelum mengubah semuanya.'], c: 'Cocokkan total penjualan dengan aplikasi kasir. Hapus nama dan nomor pelanggan sebelum mengunggah.'},
    {n: 'Negosiasi pemasok', w: 'Harga bahan naik dan kamu harus bicara dengan pemasok lama.', s: ['Riwayat pembelian', 'Harga pembanding', 'Batas paling jauh yang bisa kamu terima'],
      p: `Saya akan menawar harga (tepung) ke pemasok langganan 3 tahun.
Harga baru Rp(…), harga lama Rp(…), pesaing menawarkan Rp(…) tetapi pengirimannya sering telat.
Pembelian saya (…) kg sebulan. Batas saya Rp(…).

1. Tebak apa yang penting bagi pemasok selain harga
2. Usulkan 3 bentuk kesepakatan yang menguntungkan keduanya
3. Tulis pesan pembuka WhatsApp paling banyak 60 kata, hangat dan jujur
4. Lalu berperanlah sebagai pemasok yang keberatan dan berlatihlah dengan saya, satu balasan setiap kali`,
      l: ['Setelah latihan, minta tiga kelemahan argumenmu.', 'Minta ringkasan kesepakatan untuk dikirim tertulis.'], c: 'Jangan memakai harga pesaing yang tidak benar. Pastikan angka batasmu tidak ikut terkirim.'},
  ],
});
