/* Satu usaha rekaan, delapan minggu. {m: minggu, n: judul, t: penjelasan, h: [judul kotak, hasil jadi], j: jam, c: cek}. */
const SEO_MINGGU = [
  {m: 'Minggu 1', n: 'Lihat keadaan awal', j: 2, t: 'Andi mencuci AC sendirian di Depok. Pelanggannya dari tetangga. Situsnya satu halaman berjudul “Home”. Profil Maps ada, tetapi belum diklaim.', h: ['Catatan awal', `Tanggal: 4 Januari 2027
Chat baru per minggu: 3, semuanya dari kenalan
Profil Maps: belum diklaim, 2 ulasan, jam buka kosong
site:dinginjaya.example: 1 halaman
Search Console: belum dipasang
Batas waktu: 3 jam per minggu, dinilai 1 Maret`], c: 'Tanpa catatan awal, kamu tidak akan tahu apakah ada yang berubah.'},
  {m: 'Minggu 2', n: 'Beresi Google Maps', j: 3, t: 'Klaim, verifikasi, isi jam, daerah layanan, harga mulai, dan 12 foto kerja. Lalu minta ulasan kepada lima pelanggan terakhir, tanpa imbalan.', h: ['Pesan yang dikirim', `Bu Sri, AC kamar depan bagaimana, sudah tidak menetes?

Kalau sempat, boleh ceritakan pengalaman Ibu di Google: (tautan). Apa adanya saja, Bu.`], c: 'Tiga dari lima mengulas. Satu memberi bintang empat karena teknisinya terlambat. Dibalas dan diperbaiki.'},
  {m: 'Minggu 3', n: 'Pilih tiga halaman', j: 2, t: 'Dari 24 kata di chat dan saran Google, hanya tiga maksud yang dipilih. Yang lain dicatat dulu.', h: ['Peta halaman', `/cuci-ac-depok
  Menjawab: cuci AC Depok, jasa cuci AC di Depok, cuci AC panggilan
  Maksud: siap membayar

/ac-bocor-setelah-dicuci
  Menjawab: AC netes habis dicuci, AC bocor setelah servis
  Maksud: ingin tahu, lalu memanggil

/harga
  Menjawab: harga cuci AC, biaya periksa AC
  Maksud: siap membayar

Ditunda: merek AC terbaik, cara kerja AC`], c: 'Tidak ada dua halaman untuk maksud yang sama.'},
  {m: 'Minggu 4', n: 'Tulis halaman layanan', j: 4, t: 'Harga ditaruh di atas. Fotonya diambil dari pekerjaan minggu itu, dengan izin pemilik rumah.', h: ['Teks halaman', `Cuci AC di Depok, mulai Rp75 ribu

AC sampai 1 PK Rp75 ribu, 1,5 sampai 2 PK Rp95 ribu. Kami datang ke Beji, Pancoran Mas, dan Sukmajaya, Senin sampai Sabtu. Satu unit sekitar 45 menit.

Termasuk: cuci filter, evaporator, talang, dan kipas dalam. Teknisi membawa alas lantai.
Tidak termasuk: isi freon, bongkar pasang, dan AC sentral.

Kapan belum perlu dicuci? Kalau AC masih dingin dan filternya bersih, cukup cuci filternya sendiri. Kami akan bilang begitu saat datang.

Pertanyaan yang sering masuk
Apakah lantai jadi basah? Sedikit. Kami memasang alas dan mengepel area kerja.
Kalau setelah dicuci menetes? Hubungi kami dalam 7 hari. Pemeriksaannya tanpa biaya.`], c: 'Dibaca keras-keras oleh istrinya. Dua kalimat dibuang.'},
  {m: 'Minggu 5', n: 'Tulis satu artikel nyata', j: 3, t: 'AI hanya menyusun kerangka dari catatan 12 kunjungan. Isinya dan fotonya milik Andi.', h: ['Pembuka artikel', `AC menetes setelah dicuci? Matikan dulu dan tampung airnya. Ini belum tentu rusak.

Dari 12 kunjungan kami karena AC menetes, 7 di antaranya hanya masalah selang buangan: tersumbat atau tertekuk. Kamu bisa memeriksanya dengan segelas air.

1. Matikan AC dan tunggu 10 menit.
2. Buka tutup depan, tuang segelas air ke talang.
3. Lihat ujung selang di luar. Air harus keluar dalam satu menit.

Kalau tidak keluar, selangnya bermasalah. Kalau keluar lancar tetapi tetap menetes, panggil teknisi.`], c: 'Angka 12 dan 7 berasal dari catatan kerja, bukan dari AI. Dalam contoh ini angkanya rekaan.'},
  {m: 'Minggu 6', n: 'Pasang alat dan tautan', j: 2, t: 'Search Console dipasang, dan peta situs dikirim. Pemasok filter setuju mencantumkan Dingin Jaya di halaman rekanan.', h: ['Daftar periksa', `[x] Search Console terverifikasi
[x] Peta situs terkirim
[x] Judul “Home” diganti
[x] Data usaha dipasang dan diuji
[x] Foto dikecilkan dari 4 MB menjadi 180 KB
[x] Halaman harga menaut ke cuci AC dan sebaliknya
[x] 1 tautan dari pemasok
[ ] Media lokal: belum dibalas`], c: 'Tidak ada tautan yang dibeli.'},
  {m: 'Minggu 7', n: 'Perbaiki satu hal', j: 1, t: 'Halaman harga sudah muncul 180 kali, tetapi baru diklik sekali. Judulnya diganti. Halaman lain tidak disentuh.', h: ['Judul lama dan baru', `Lama: Harga | Dingin Jaya
Baru: Harga Cuci AC Depok 2027: Rp75 Ribu sampai Rp95 Ribu | Dingin Jaya

Ringkasan baru: Daftar harga cuci AC per PK, biaya periksa Rp50 ribu, dan yang tidak termasuk. Harga berlaku sampai Juni 2027.

Dinilai lagi: 4 minggu setelah diubah`], c: 'Tahun di judul harus diperbarui bersama harganya. Kalau tidak sempat, jangan pakai tahun.'},
  {m: 'Minggu 8', n: 'Putuskan', j: 2, t: 'Andi menghitung uangnya, bukan peringkatnya.', h: ['Hasil rekaan', `Jam total: 19
Chat baru dari Maps: 14, jadi bekerja: 6
Chat baru dari situs: 3, jadi bekerja: 1
Laba dari 7 pekerjaan: Rp700.000
Per jam: sekitar Rp37.000

Keputusan:
- Maps: teruskan 30 menit setiap Senin
- Situs: tambah satu artikel nyata per bulan
- Merek AC terbaik: dibatalkan
- Dinilai lagi: 1 Mei`], c: 'Hampir semua hasilnya dari Maps. Itu masuk akal untuk jasa lokal, dan tidak menjamin hasilmu sama.'},
];
