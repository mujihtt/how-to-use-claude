babResep({
  id: 'resep-kode', nama: 'Prompt kode dan data',
  judul: 'Enam resep untuk kode dan data', teks: 'Ditulis untuk Claude Code, tetapi bisa dipakai di alat lain. Kuncinya satu: beri AI sesuatu yang bisa dijalankan untuk membuktikan hasilnya benar. Belum tahu alasannya? Mulai dari bab Prompt untuk membuat kode.',
  resep: [
    {n: 'Memahami proyek asing', w: 'Baru bergabung, atau membuka kode lama yang tak seorang pun ingat.', s: ['Akses ke repositori', 'Satu alur yang ingin dipahami'],
      p: `Saya baru di proyek ini. Jangan ubah apa pun.

Telusuri apa yang terjadi sejak pengguna menekan tombol Bayar sampai pesanan tersimpan.
Sebutkan berkas dan fungsi yang dilewati secara berurutan, data apa yang berpindah, dan di mana kesalahan ditangani.

Baca berkasnya sebelum menyimpulkan. Pisahkan yang kamu lihat di kode dari yang kamu duga.
Tutup dengan 3 bagian yang paling berisiko diubah, dan alasannya.`,
      l: ['“Gambarkan sebagai diagram.”', '“Perintah apa yang harus saya jalankan untuk membuktikannya?”'], c: 'Buka dua atau tiga berkas yang disebut dan pastikan alurnya memang begitu.'},
    {n: 'Memburu bug', w: 'Ada gejala, penyebabnya belum jelas.', s: ['Pesan kesalahan lengkap', 'Cara memunculkannya'],
      p: `Pengguna gagal masuk lagi setelah sesinya habis.
Pesan kesalahan: (tempel lengkap)
Cara memunculkan: masuk, tunggu 30 menit, muat ulang.

Periksa pembaruan token di src/auth/.
1. Tulis tes yang gagal dan memunculkan masalah ini
2. Jelaskan akar penyebabnya sebelum mengubah kode
3. Perbaiki akarnya, bukan menutupi gejalanya
4. Jalankan seluruh tes dan tunjukkan hasilnya

Kalau masalahnya tidak bisa kamu munculkan, berhenti dan katakan.`,
      l: ['“Adakah tempat lain dengan pola kesalahan yang sama?”'], c: 'Tes barunya memang gagal sebelum perbaikan. Baca seluruh perubahannya.'},
    {n: 'Fitur baru bertahap', w: 'Perubahan menyentuh beberapa berkas.', s: ['Tujuan dan alasan', 'Fitur serupa sebagai contoh'],
      p: `Saya ingin pelanggan bisa menyimpan produk favorit.

Tahap 1, sekarang: wawancarai saya sampai kamu bisa menulis spesifikasinya. Tanyakan hal yang mungkin tidak terpikir oleh saya, terutama kasus tepi. Lalu tulis ke SPEC.md dan berhenti.

Batasan:
- Ikuti pola fitur keranjang di src/cart/
- Jangan menambah paket baru
- Selesai berarti: ada tes untuk tambah, hapus, dan pengguna yang belum masuk`,
      l: ['Buka sesi baru: “Kerjakan SPEC.md. Jalankan tes setelah tiap bagian.”', 'Sesi lain meninjau hasilnya tanpa melihat proses pembuatannya.'], c: 'Coba fiturnya sendiri. Tes yang lolos tidak menjamin fiturnya enak dipakai.'},
    {n: 'Tinjau perubahan', w: 'Sebelum menggabungkan kode, buatan manusia maupun AI.', s: ['Cabang atau diff', 'Tujuan perubahannya'],
      p: `Tinjau perubahan di cabang ini terhadap main.
Tujuannya: (…).

Cari hanya masalah yang berdampak nyata: hasil salah, data hilang, celah keamanan, dan kasus tepi yang terlewat.
Lewati soal gaya penulisan.

Untuk tiap temuan: berkas dan baris, contoh masukan yang memicunya, akibatnya, dan tingkat keyakinanmu.
Kalau tidak ada masalah berarti, katakan begitu. Jangan mencari-cari.`,
      l: ['“Buktikan temuan nomor 1 dengan sebuah tes.”'], c: 'Setiap temuan bisa dimunculkan. Peninjau AI kadang yakin pada masalah yang tidak ada.'},
    {n: 'Membersihkan data', w: 'Ribuan baris dengan format yang campur aduk.', s: ['Salinan berkas, bukan aslinya', 'Aturan format yang benar'],
      p: `Bersihkan data/pelanggan.csv. Simpan hasilnya ke berkas baru, jangan menimpa yang asli.

Pertama, laporkan kondisinya: jumlah baris, kolom kosong, format tanggal yang ditemukan, dan dugaan data ganda. Berhenti di situ.

Setelah saya setuju:
- Tanggal menjadi TTTT-BB-HH
- Nomor telepon menjadi +62…
- Data ganda ditandai di kolom baru, jangan dihapus

Buat skripnya bisa dijalankan ulang. Laporkan jumlah baris sebelum dan sesudah, serta 10 contoh perubahan yang paling meragukan.`,
      l: ['Coba pada 100 baris dulu.', 'Simpan skripnya untuk bulan depan.'], c: 'Jumlah baris masuk akal, dan periksa 20 baris acak dengan mata. Tanggal 03/04 bisa berarti dua hal.'},
    {n: 'Skrip pekerjaan berulang', w: 'Hal membosankan yang kamu kerjakan tiap minggu.', s: ['Langkah manual, ditulis apa adanya', 'Contoh berkas masuk dan hasilnya'],
      p: `Setiap Senin saya melakukan ini dengan tangan:
1. Buka 12 berkas Excel di folder laporan/
2. Salin baris Total dari tiap berkas
3. Gabungkan ke satu tabel dan kirim ke atasan

Buat skrip (Python) untuk langkah 1 dan 2 dan sebagian langkah 3. Pengirimannya tetap saya lakukan.
Saya bukan programmer: jelaskan cara menjalankannya dengan bahasa sederhana.

Skrip harus berhenti dan memberi tahu bila ada berkas yang hilang atau formatnya berubah. Jangan pernah menebak angka.
Uji dengan dua berkas contoh terlampir dan tunjukkan hasilnya.`,
      l: ['“Tambahkan mode uji yang tidak menulis apa pun.”'], c: 'Bandingkan dengan hasil manual selama dua minggu sebelum benar-benar mengandalkannya.'},
  ],
});
