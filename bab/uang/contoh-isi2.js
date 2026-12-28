CONTOH.push(
  {n: 'Rekap omzet warung', l: 'celah', harga: 150000, biaya: 5000, untuk: 'Warung sembako dengan buku catatan. Rekap sebulan, dikerjakan dari foto. Di bawah ini hanya minggu pertamanya.',
    pesan: `Bu, saya (nama), yang sering beli di sini.

Kalau ada yang minta catatan omzet, misalnya untuk pinjaman atau pajak, Ibu harus menghitung ulang dari buku. Saya bisa merapikannya setiap bulan. Ibu cukup memfoto bukunya, saya kirim totalnya setiap tanggal 3.

Bulan pertama Rp150 ribu. Mau saya coba dulu untuk satu minggu, gratis?`,
    catat: 'Kamu hanya merapikan catatan. Menghitung dan melaporkan pajak adalah urusan orang yang berizin.',
    mentah: `Sen  820rb, qris 310. ambil 50 beli gas
Sel  765 + qris 280
Rab  TUTUP hajatan
Kam  900, qris 355. bayar mi 400
Jum  1jt lebih dikit, qris 290
Sab  1.150 qris 420. dipinjam anak 100
Min  880 qris 365. anak balikin 100. setor modal 500`,
    prompt: `Ubah catatan warung ini menjadi tabel: hari, tunai, QRIS, total.
<catatan>
{mentah}
</catatan>

Aturan:
- Omzet hanya uang dari penjualan
- Setoran modal, pinjaman, dan uang kembali bukan omzet. Tulis di daftar terpisah
- Pengeluaran jangan dikurangkan dari omzet
- Angka yang tidak pasti ditulis (TANYA), jangan ditebak
Di akhir, tulis penjumlahannya langkah demi langkah supaya bisa saya cek dengan kalkulator.`,
    hasil: `Senin: 820.000 + 310.000 = 1.130.000
Selasa: 765.000 + 280.000 = 1.045.000
Rabu: tutup
Kamis: 900.000 + 355.000 = 1.255.000
Jumat: (TANYA), dijawab pemilik 1.040.000
Jumat: 1.040.000 + 290.000 = 1.330.000
Sabtu: 1.150.000 + 420.000 = 1.570.000
Minggu: 880.000 + 365.000 = 1.245.000

Omzet seminggu: Rp7.575.000
Bukan omzet: modal 500.000, uang kembali 100.000
Pengeluaran: gas 50.000, mi 400.000`,
    salah: 'Draf pertama menulis omzet Rp8.175.000.', benar: 'Modal Rp500 ribu dan uang kembali Rp100 ribu ikut dijumlahkan. Selisihnya Rp600 ribu dalam seminggu. Jumlahkan ulang dengan kalkulator setiap kali.',
    tolak: 'Tidak apa-apa, Bu. Saya titip satu lembar format catatan kosong, siapa tahu berguna.',
    jam: [['Menawarkan dan menjelaskan', 1, 0], ['Menyalin dan memeriksa', 2, 1], ['Menanyakan angka yang tidak jelas', .5, 0], ['Mengirim dan menagih', .5, 0]]},
  {n: 'Les pecahan kelas 5', l: 'resep-belajar', harga: 400000, biaya: 40000, untuk: 'Empat pertemuan sejam, Rp100 ribu per pertemuan, muridnya sepuluh menit dari rumah.',
    pesan: `Selamat malam, Bu. Saya (nama), (jurusan atau pekerjaan), kenalan Bu Rina.

Bu Rina bilang nilai matematika Dimas turun di bab pecahan. Pertemuan pertama saya pakai untuk mencari di mana salahnya, bukan langsung memberi soal. Setelah itu Ibu saya kirimi catatan singkat.

Biayanya Rp100 ribu per pertemuan, satu jam. Apakah Sabtu pukul 09.00 bisa?`,
    catat: 'Nama hanya contoh. Minta izin sebelum menyebut orang yang merekomendasikanmu.',
    mentah: `Jawaban murid pada pertemuan pertama:
1/2 + 1/3 = 2/5
2/5 + 1/5 = 3/10
3/4 + 1/4 = 4/8`,
    prompt: `Murid kelas 5 SD menjawab begini.
<jawaban>
{mentah}
</jawaban>

1. Jelaskan pola salahnya dalam satu kalimat
2. Tulis cara menjelaskannya dengan potongan kue, untuk 5 menit
3. Buat 6 soal bertingkat: 3 penyebut sama, lalu 3 penyebut berbeda
4. Tulis kunci dengan langkahnya

Angka penyebut paling besar 12. Periksa ulang setiap kunci.`,
    hasil: `POLANYA
Dimas menjumlahkan atas dengan atas dan bawah dengan bawah.

SOAL DAN KUNCI
1. 1/4 + 2/4 = 3/4
2. 2/6 + 3/6 = 5/6
3. 3/8 + 3/8 = 3/4
4. 1/2 + 1/4 = 3/4
5. 1/3 + 1/6 = 1/2
6. 2/3 + 1/4 = 11/12

CATATAN UNTUK ORANG TUA
Hari ini Dimas sudah benar 3 dari 3 soal dengan penyebut sama. Penyebut berbeda masih 1 dari 3. Latihan di rumah cukup 2 soal sehari. Sabtu depan kami lanjutkan bagian itu.`,
    salah: 'Kunci pertama untuk 1/3 + 1/6 tertulis 2/9.', benar: 'Itu kesalahan yang sama dengan muridnya. Kerjakan semua kunci sendiri sebelum mengajar.',
    tolak: 'Baik, Bu. Kalau mau, saya kirim dua soal untuk mengecek di rumah. Dari jawabannya sudah kelihatan bagian mana yang perlu dibantu.',
    jam: [['Mengajar', 4, 1], ['Menyiapkan soal', 1.5, 1], ['Perjalanan pulang pergi', 1.5, 0], ['Catatan orang tua dan jadwal', 1, 0]]},
  {n: 'Klip untuk pembicara', l: 'celah-2', harga: 1000000, biaya: 100000, untuk: 'Pengajar keuangan yang punya rekaman webinar. Paket 12 klip sebulan. Di bawah ini cara memilih satu klipnya.',
    pesan: `Selamat pagi, Pak. Saya ikut webinar Bapak tentang modal usaha hari Kamis.

Bagian tentang utang di menit ke-31 menurut saya paling berguna, tetapi terkubur di rekaman satu jam. Saya sudah potong menjadi 25 detik dan belum saya unggah di mana pun.

Boleh saya kirim untuk Bapak lihat? Kalau cocok, saya bisa membuat 12 klip sebulan dengan biaya Rp1 juta.`,
    catat: 'Jangan mengunggah potongan orang sebelum ada izin tertulis.',
    mentah: `[31:02] Jangan berutang untuk membuka usaha,
[31:05] kecuali pembelinya sudah ada dan sudah pesan.
[31:10] Saya dulu pinjam dua puluh juta untuk stok,
[31:14] yang laku cuma sepertiganya.
[31:19] Jadi urutannya: pesanan dulu, baru stok.`,
    prompt: `<transkrip>
{mentah}
</transkrip>

Pilih bagian 25 sampai 45 detik yang bisa dipahami tanpa menonton sisanya.
Untuk tiap pilihan tulis:
- Waktu mulai dan selesai
- Kalimat pembuka, disalin persis dari transkrip
- Syarat atau pengecualian yang tidak boleh terpotong
- Teks layar paling banyak 6 kata

Jangan mengubah kata pembicara. Tandai kalimat yang artinya berubah kalau dipotong.`,
    hasil: `KLIP 1: 31:02 sampai 31:27
Pembuka: “Jangan berutang untuk membuka usaha, kecuali pembelinya sudah ada dan sudah pesan.”
Tidak boleh terpotong: “kecuali pembelinya sudah ada”
Teks layar: Pesanan dulu, baru stok

Dikirim ke pembicara dulu. Diunggah setelah ia membalas “oke”.`,
    salah: 'Potongan pertama berhenti di “Jangan berutang untuk membuka usaha”.', benar: 'Pengecualiannya hilang, jadi pembicara terdengar melarang semua utang. Dengarkan lima detik sebelum dan sesudah setiap potongan.',
    tolak: 'Terima kasih, Pak. Klipnya tetap boleh Bapak pakai. Bulan depan saya kabari lagi kalau ada webinar baru.',
    jam: [['Mencari klien dan membuat contoh', 3, 0], ['Memilih bagian', 4, 1], ['Memotong dan memberi teks', 12, 1], ['Mendengarkan ulang', 2, 1], ['Revisi dan persetujuan', 3, 0]]},
);
