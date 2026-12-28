babResep({
  id: 'resep-marketing', nama: 'Prompt marketing',
  judul: 'Delapan resep marketing dengan modal kecil', teks: 'AI cepat menulis iklan, tetapi tidak tahu siapa pembelimu. Karena itu, setiap resep meminta bahan nyata lebih dulu.',
  resep: [
    {n: 'Menemukan bahasa pembeli', w: 'Iklanmu terdengar sama dengan semua orang.', s: ['30 ulasan atau chat, nama dihapus', 'Ulasan produk pesaing'],
      p: `<suara_pembeli>(…)</suara_pembeli>

Cari pola, jangan menulis iklan dulu.
1. Masalah yang mendorong mereka mencari, dengan kutipan persis dan jumlah kemunculannya
2. Yang hampir membuat mereka batal
3. Hasil yang mereka ceritakan setelah membeli
4. Kata yang mereka pakai, tetapi tidak pernah dipakai penjual

Tandai pola yang muncul kurang dari 3 kali sebagai lemah.`,
      l: ['“Tulis 5 kalimat pembuka memakai kata-kata mereka.”'], c: 'Cocokkan kutipannya dengan data asli. AI kadang merapikan ucapan orang.'},
    {n: 'Tawaran yang sulit ditunda', w: 'Orang bilang “nanti dulu ya”.', s: ['Isi produk', 'Alasan orang menunda'],
      p: `Produk: (…). Harga: Rp(…). Laba kotor: Rp(…)
Alasan orang menunda: (…)

Buat 3 bentuk tawaran: mengurangi risiko, mempermudah mulai, dan menambah hal yang murah bagi saya tetapi berharga bagi pembeli.
Untuk tiap tawaran: satu kalimat, biaya bagi saya, dan kemungkinan disalahgunakan.
Jangan memakai kelangkaan atau diskon palsu.
Pilih satu untuk diuji dua minggu dan jelaskan alasannya.`,
      l: ['“Hitung kerugian terburuk kalau 20% pembeli memakai garansinya.”'], c: 'Kamu sanggup menepati tawarannya saat pesanan sedang ramai.'},
    {n: 'Membedah iklan pesaing', w: 'Ingin tahu sudut yang belum dipakai siapa pun.', s: ['10 iklan dari Perpustakaan Iklan Meta', 'Tanggal mulai tayang'],
      p: `<iklan_pesaing>
(nama | mulai tayang | teks | keterangan gambar | tawaran)
</iklan_pesaing>
Kelebihan saya yang bisa dibuktikan: (…)

1. Petakan janji, bukti, pembaca, dan tawaran dalam tabel
2. Tunjukkan yang dikatakan hampir semua orang
3. Temukan 3 sudut yang kosong dan cocok dengan kelebihan saya
4. Untuk tiap sudut, tulis alasan mungkin kosong karena memang tidak laku

Jangan meniru kalimat mereka. Jangan menyimpulkan iklan lama pasti menguntungkan.`,
      l: ['Uji satu sudut kosong sebagai unggahan biasa sebelum membayar iklan.'], c: 'Tidak menyebut atau merendahkan nama pesaing di iklanmu.'},
    {n: 'Sepuluh pembuka untuk diuji', w: 'Konten bagus, tetapi orang lewat di detik pertama.', s: ['Hasil resep bahasa pembeli', 'Satu bukti nyata'],
      p: `Pembeli: (…). Masalah dalam kata-kata mereka: (…). Bukti saya: (…)

Tulis 10 kalimat pembuka paling banyak 12 kata, masing-masing dengan sudut berbeda:
masalah, kesalahan umum, angka nyata, pertanyaan yang diketik di pencarian, perbandingan, pengakuan, bukan untuk siapa, proses, keberatan, hasil.

Untuk tiap kalimat: gambar pertama yang harus terlihat dan bukti yang dibutuhkan.
Buang yang bisa dipakai pesaing tanpa mengubah satu kata pun.`,
      l: ['Unggah tiga pembuka dengan isi yang sama. Bandingkan setelah tayangannya setara.'], c: 'Isinya memenuhi janji di pembuka.'},
    {n: 'Uji iklan Rp300 ribu', w: 'Ingin beriklan tanpa membakar uang.', s: ['Laba kotor per pesanan', 'Tiga gambar atau video'],
      p: `Produk: (…). Laba kotor per pesanan: Rp(…). Anggaran uji: Rp300.000. Wilayah: (…)

Rancang uji 6 hari.
1. Biaya maksimal per pembeli agar tidak rugi. Tampilkan hitungannya
2. Satu hal yang diuji dan hal lain yang dibuat sama
3. Angka yang dicatat setiap hari
4. Aturan berhenti, ditulis sekarang sebelum saya berharap
5. Apa yang bisa dan tidak bisa disimpulkan dari anggaran sekecil ini

Jangan memperkirakan jumlah penjualan. Katakan kalau datanya akan terlalu sedikit.`,
      l: ['Tempel hasilnya: “Lanjutkan, ubah, atau hentikan? Pakai aturan yang tadi.”'], c: 'Batas belanja sudah dipasang di akun iklan. Jangan memakai uang pinjaman.'},
    {n: 'Pesan setelah membeli', w: 'Pelanggan membeli sekali, lalu tidak terdengar lagi.', s: ['Cara memakai produk', 'Perkiraan waktu habis', 'Izin menerima pesan'],
      p: `Produk: (kopi bubuk 250 gram). Biasanya habis: (3 minggu)
Pertanyaan yang sering muncul setelah membeli: (…)

Tulis rangkaian 4 pesan, masing-masing paling banyak 50 kata:
hari ke-1 kabar pengiriman, hari ke-3 cara memakai, hari ke-10 menanyakan kendala, hari ke-18 pengingat.
- Satu tujuan per pesan
- Hanya satu pesan yang menawarkan pembelian
- Kalau pembeli mengeluh, hentikan rangkaian dan alihkan ke saya
- Sertakan cara berhenti menerima pesan`,
      l: ['“Buat tabel untuk mencatat siapa yang membeli lagi dan setelah pesan keberapa.”'], c: 'Hanya untuk orang yang memberi izin.'},
    {n: 'Kerja sama dengan usaha tetangga', w: 'Tidak punya anggaran iklan, tetapi punya lokasi.', s: ['Daftar usaha di sekitar', 'Kebiasaan pembelimu'],
      p: `Usaha saya: (penatu dekat kampus). Pembeli saya: (…)
Usaha di sekitar: (…)

1. Pilih 5 yang pembelinya sama tetapi tidak bersaing
2. Untuk tiap usaha: untung mereka, untung saya, dan biaya masing-masing
3. Pilih satu. Rancang uji 14 hari dengan kupon berkode
4. Tulis ajakan lisan paling lama 30 detik
5. Sebutkan hal yang bisa membuat hubungan jadi tidak enak, dan cara mencegahnya`,
      l: ['Setelah dua minggu, bagikan angkanya ke mitra, termasuk kalau jelek.'], c: 'Jangan bertukar daftar nomor pelanggan tanpa persetujuan mereka.'},
    {n: 'Mudah ditemukan pencarian dan AI', w: 'Orang bertanya ke Google atau AI, dan usahamu tidak disebut.', s: ['Data resmi usaha', '15 pertanyaan pelanggan'],
      p: `<data_resmi>(nama, alamat, jam, layanan, wilayah, harga)</data_resmi>
<pertanyaan>(…)</pertanyaan>
<tampilan_sekarang>(salinan profil Maps, Instagram, dan marketplace)</tampilan_sekarang>

1. Tabel perbedaan antara data resmi dan setiap profil
2. Tulis tanya jawab: jawaban langsung di kalimat pertama, lalu rinciannya
3. Tandai pertanyaan yang butuh foto, harga, atau bukti dari saya
4. Buat 5 pertanyaan untuk menguji apakah AI mengenal usaha saya

Jangan menjanjikan peringkat. Jangan mengulang kata kunci secara tidak wajar.`,
      l: ['Uji lima pertanyaan itu sebulan sekali di tiga AI dan simpan jawabannya.'], c: 'Setiap data benar hari ini, terutama jam buka dan harga.'},
  ],
});
