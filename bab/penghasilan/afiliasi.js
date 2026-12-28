babResep({
  id: 'resep-afiliasi', nama: 'Prompt afiliator',
  judul: 'Enam resep untuk afiliator', teks: 'Komisi datang dari kepercayaan. Resep ini memakai AI untuk memilih dan memeriksa, bukan untuk mengarang pengalaman memakai barang.',
  resep: [
    {n: 'Menyaring produk', w: 'Ribuan produk, waktumu hanya cukup untuk beberapa.', s: ['Data 10 sampai 20 produk dari dasbor afiliasi', 'Siapa penontonmu'],
      p: `<produk>
(nama | harga | komisi % | nilai ulasan | jumlah ulasan | terjual | tingkat retur bila ada)
</produk>

Penonton saya: (ibu bekerja, dapur kecil, belanja di bawah Rp150 ribu).
Saya hanya sanggup membuat konten untuk 3 produk.

1. Hitung komisi rupiah per penjualan
2. Coret produk yang tidak cocok dengan penonton atau berisiko: klaim kesehatan, merek tiruan, ulasan mencurigakan
3. Beri nilai sisanya: kecocokan, mudah diperagakan dalam 30 detik, komisi, dan risiko kecewa. Jelaskan alasannya
4. Pilih 3, dan sebutkan apa yang harus saya cek saat barangnya datang

Jangan menganggap komisi tertinggi otomatis terbaik.`,
      l: ['Tempel 30 ulasan bintang 1 sampai 3 dan minta keluhan yang berulang.'], c: 'Beli atau pinjam barangnya. Cek toko, izin edar, dan syarat program afiliasinya.'},
    {n: 'Naskah ulasan jujur', w: 'Semua ulasan terdengar seperti iklan.', s: ['Catatan setelah memakai barang', 'Foto atau video sendiri'],
      p: `<catatan_pemakaian>
(berapa lama dipakai, untuk apa, yang bagus, yang mengecewakan, hasil ukur)
</catatan_pemakaian>

Tulis naskah ulasan 45 detik dalam bahasa sehari-hari.
Urutan: masalah yang saya alami, cara memakainya, hasil yang saya lihat, satu kekurangan nyata, siapa yang sebaiknya tidak membeli, lalu ajakan melihat tautan.

Aturan:
- Hanya memakai isi catatan. Jangan menambah pengalaman, angka, atau perbandingan
- Kekurangannya harus sungguhan, bukan pujian yang menyamar
- Sebutkan di awal bahwa saya mendapat komisi

Beri 3 pilihan pembuka dan daftar gambar yang harus saya rekam.`,
      l: ['“Bagian mana yang masih terdengar seperti iklan?”'], c: 'Setiap kalimat cocok dengan pengalamanmu. Jangan pernah membuat testimoni atau foto sebelum-sesudah memakai AI.'},
    {n: 'Konten perbandingan', w: 'Penonton bingung memilih antara dua barang.', s: ['Data kedua produk', 'Hasil uji yang sama untuk keduanya'],
      p: `<produk_a>(spesifikasi, harga, catatan uji)</produk_a>
<produk_b>(spesifikasi, harga, catatan uji)</produk_b>

Buat perbandingan untuk (mahasiswa kos).
1. Tabel paling banyak 6 baris, hanya hal yang terasa saat dipakai
2. “Pilih A kalau …, pilih B kalau …, jangan beli keduanya kalau …”
3. Naskah 40 detik dari tabel itu
4. Tandai data yang berasal dari penjual, bukan dari pengujian saya

Komisi A dan B berbeda. Jangan biarkan itu memengaruhi kesimpulan.`,
      l: ['Minta versi artikel atau carousel dari tabel yang sama.'], c: 'Harga terbaru dan cara uji yang adil. Tulis tanggal pengecekan harga.'},
    {n: 'Alur siaran langsung', w: 'Baru sepuluh menit live, sudah kehabisan bahan.', s: ['Daftar produk dan stok', 'Pertanyaan yang sering muncul', 'Lama siaran'],
      p: `Susun alur live (60 menit) untuk (3 produk). Saya sendirian tanpa asisten.

Buat putaran 15 menit yang bisa diulang, karena penonton terus berganti:
- Pembuka 20 detik yang bisa dipahami orang yang baru masuk
- Peragaan: apa yang saya tunjukkan, bukan hanya apa yang saya katakan
- Jawaban singkat untuk 5 pertanyaan tersering
- Ajakan membeli yang jujur

Tambahkan 5 permainan atau pertanyaan untuk saat sepi, dan kalimat untuk pertanyaan yang tidak saya ketahui jawabannya.
Jangan memakai stok palsu, hitung mundur palsu, atau harga coret karangan.`,
      l: ['Setelah live, tempel komentar dan minta daftar pertanyaan baru.'], c: 'Stok, harga, dan masa promo sesuai dengan toko.'},
    {n: 'Pemeriksa klaim', w: 'Sebelum mengunggah konten kosmetik, suplemen, keuangan, atau apa pun.', s: ['Naskah akhir', 'Teks kemasan atau halaman resmi produk'],
      p: `<naskah>(…)</naskah>
<info_resmi>(teks kemasan, halaman resmi, nomor izin)</info_resmi>

Periksa sebagai petugas kepatuhan yang teliti. Tabel:
kalimat | jenis klaim | bukti di info_resmi | risiko | versi yang lebih aman

Tandai khusus:
- Janji kesembuhan, efek instan, “pasti”, “paling”, “100% aman”
- Janji keuntungan atau ajakan membeli produk keuangan
- Klaim pengalaman pribadi yang harus saya pastikan benar
- Hubungan komisi yang belum disebutkan
- Gambar atau suara AI realistis yang belum diberi label

Jangan menyatakan naskah ini “sah secara hukum”. Sebutkan apa yang harus saya cek ke sumber resmi.`,
      l: ['Simpan sebagai Skill supaya dijalankan untuk setiap naskah.'], c: 'Nomor izin edar di situs BPOM, dan izin produk keuangan di OJK. Rinciannya ada di bab Aturan dan jebakan.'},
    {n: 'Evaluasi 30 hari', w: 'Tidak tahu konten mana yang benar-benar menghasilkan.', s: ['Ekspor data: tayangan, klik, pesanan, pembatalan, komisi', 'Jam kerja per konten'],
      p: `Terlampir data 30 hari dan jam kerja saya.

Hitung memakai kode:
1. Komisi bersih per jam untuk tiap konten dan tiap produk, setelah pembatalan
2. Di mana orang paling banyak hilang: tayangan ke klik, atau klik ke pembelian? Apa artinya masing-masing?
3. Konten dengan sedikit tayangan tetapi banyak pembelian
4. Tiga keputusan: teruskan, perbaiki, hentikan. Beri alasan angkanya

Sebutkan kesimpulan yang belum bisa diambil karena datanya terlalu sedikit.`,
      l: ['Masukkan angkanya ke kalkulator di bab Hitung target tayangan.'], c: 'Status komisi: masih menunggu, disetujui, atau dibatalkan. Hanya yang sudah cair yang boleh dihitung sebagai penghasilan.'},
  ],
});
