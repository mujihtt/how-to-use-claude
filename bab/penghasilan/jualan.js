babResep({
  id: 'resep-jualan', nama: 'Produk digital dan reseller',
  judul: 'Enam resep untuk produk digital dan reseller', teks: 'Membuat produk sekarang mudah. Yang sulit adalah memastikan ada orang yang mau membayar, jadi resep pertama dimulai dari sana.',
  resep: [
    {n: 'Menguji ide sebelum membuat', w: 'Takut berbulan-bulan membuat sesuatu yang tidak laku.', s: ['Ide dalam satu kalimat', '10 orang yang mungkin membeli'],
      p: `Ide saya: (templat pencatatan keuangan untuk pemilik katering rumahan, Rp49.000).

Jadilah calon investor yang skeptis.
1. Sebutkan 3 anggapan yang paling berbahaya kalau ternyata salah
2. Apa yang dipakai orang sekarang, termasuk yang gratis? Kenapa mereka mau pindah?
3. Rancang uji 7 hari dengan biaya di bawah Rp100.000 dan angka lulus yang ditentukan sekarang
4. Tulis 6 pertanyaan wawancara tentang kebiasaan mereka selama ini, bukan “apakah kamu akan membeli?”
5. Tulis pesan prapesan yang jujur bahwa produknya belum jadi, beserta janji pengembalian uang`,
      l: ['Tempel catatan wawancara. Minta bukti yang melemahkan idemu lebih dulu.'], c: 'Pujian bukan bukti. Uang muka atau pesanan adalah bukti.'},
    {n: 'Panduan dari pengalaman', w: 'Punya keahlian yang sering ditanyakan orang.', s: ['Rekaman atau catatan saat kamu menjelaskan', 'Pertanyaan nyata dari orang'],
      p: `<rekaman_penjelasan>
(transkrip saya menjelaskan cara …)
</rekaman_penjelasan>
<pertanyaan_orang>(…)</pertanyaan_orang>

Susun kerangka panduan 25 halaman untuk (pemula yang …).
- Janji: setelah selesai, pembaca bisa (…)
- Tiap bab: satu hasil, langkah, kesalahan umum, dan latihan 10 menit
- Tandai bagian yang belum ada di rekaman sebagai (PERLU DARI SAYA), lengkap dengan pertanyaannya

Jangan mengisi kekosongan dengan pengetahuan umum. Nilai panduan ini adalah pengalaman saya.`,
      l: ['Tulis per bab di obrolan terpisah dengan kerangka yang sama.', 'Minta 3 pembaca mencoba, lalu perbaiki bagian yang membuat mereka berhenti.'], c: 'Kamu bisa mempertanggungjawabkan setiap langkahnya. Buku hasil AI tanpa keahlian mudah dikenali dan sulit dipercaya.'},
    {n: 'Templat siap pakai', w: 'Spreadsheet atau dokumen buatanmu dipakai juga oleh teman.', s: ['Versi yang kamu pakai sendiri', '3 orang penguji'],
      p: `Saya punya spreadsheet (stok dan pesanan katering). Kolomnya: (…). Rumus penting: (…).

Ubah menjadi templat yang bisa dipakai orang lain tanpa bertanya.
1. Bagian yang terlalu khusus untuk saya dan penggantinya
2. Lembar “Mulai di sini” paling banyak 5 langkah
3. Data contoh yang jelas-jelas contoh
4. 8 cara pengguna bisa merusaknya, dan cara mencegah tiap kerusakan
5. Kasus uji untuk memastikan setiap rumus benar, beserta hasil yang seharusnya`,
      l: ['Amati penguji memakainya tanpa kamu bantu. Catat di mana mereka berhenti.'], c: 'Rumus diuji dengan data kosong, data besar, dan salah ketik.'},
    {n: 'Halaman penjualan jujur', w: 'Produknya bagus, halamannya tidak meyakinkan.', s: ['Isi produk', 'Ucapan pembeli asli beserta izinnya', 'Keberatan yang sering muncul'],
      p: `<produk>(isi, harga, format, garansi)</produk>
<ucapan_pembeli>(kutipan asli, atau tulis “belum ada”)</ucapan_pembeli>
<keberatan>(…)</keberatan>

Tulis halaman penjualan untuk (…).
Urutan: masalah dengan kata-kata pembeli, hasil yang didapat, isi persisnya, untuk siapa dan bukan untuk siapa, jawaban atas keberatan, harga, garansi.

Aturan: tanpa hitung mundur palsu, tanpa harga coret karangan, tanpa janji penghasilan. Kalau belum ada ucapan pembeli, tulis versi yang jujur untuk pembeli pertama.

Beri 5 pilihan judul dan jelaskan alasan masing-masing.`,
      l: ['Minta seseorang membaca 10 detik, lalu tanyakan apa yang dijual dan untuk siapa.'], c: 'Semua yang dijanjikan ada di dalam produk.'},
    {n: 'Merancang kelas kecil', w: 'Ingin mengajar tanpa membuat kursus berjam-jam.', s: ['Kemampuan yang ingin diajarkan', 'Kondisi awal peserta'],
      p: `Rancang kelas daring 2 x 90 menit untuk (10 pemilik warung) supaya bisa (memotret menu dengan ponsel).

1. Bukti kelulusan: apa yang dibawa pulang peserta?
2. Rencana per 15 menit. Paling banyak sepertiga waktu untuk ceramah
3. Tiga titik saat peserta kemungkinan tertinggal dan cara menolongnya
4. Lembar kerja satu halaman
5. Pesan tindak lanjut setelah 7 hari untuk melihat apakah ilmunya dipakai

Hitung juga jumlah peserta minimal agar waktu saya terbayar: harga Rp(…), persiapan (…) jam.`,
      l: ['Adakan satu kelas percobaan kecil sebelum merekam apa pun.'], c: 'Kamu sudah pernah mempraktikkan yang diajarkan. Jangan menjual kelas “cara kaya” dari teori.'},
    {n: 'Memilih barang reseller', w: 'Bingung barang apa yang layak dijual ulang.', s: ['Penawaran 3 pemasok', 'Harga pasar yang kamu cek sendiri', 'Modal maksimal'],
      p: `<pemasok>
(barang | harga beli | minimal beli | ongkir | lama kirim | aturan retur)
</pemasok>
Harga jual pesaing yang saya cek hari ini: (…)
Modal: Rp(…). Potongan marketplace: (…)%. Iklan: Rp(…) per pesanan.

Hitung memakai tabel dan tampilkan rumusnya:
1. Laba bersih per barang setelah potongan, iklan, kemasan, dan retur (…)%
2. Jumlah terjual agar modal kembali
3. Kerugian terburuk kalau hanya 30% yang laku
4. Pemasok mana yang paling aman, dan 5 pertanyaan sebelum membayar

Tandai angka yang masih berupa tebakan saya.`,
      l: ['“Bagaimana kalau pesaing menurunkan harga 10%?”'], c: 'Pesan contoh barang dulu. Pastikan keaslian merek dan izin edarnya, serta siapa yang menanggung retur.'},
  ],
});
