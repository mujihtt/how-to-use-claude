babResep({
  id: 'resep-harian', nama: 'Kehidupan sehari-hari',
  judul: 'Enam resep untuk urusan sehari-hari', teks: 'Melamar kerja, memahami kontrak, merencanakan perjalanan, sampai menyiapkan percakapan yang sulit.',
  resep: [
    {n: 'Lamaran kerja', w: 'Setiap lowongan butuh CV yang berbeda.', s: ['CV lengkap', 'Teks lowongan'],
      p: `<lowongan>(…)</lowongan>
<cv>(tanpa alamat dan nomor KTP)</cv>

1. Tabel: syarat lowongan | bukti di CV saya | kuat, lemah, atau tidak ada
2. Tulis ulang 5 poin pengalaman agar bukti terkuat mudah terlihat. Jangan menambah keahlian atau angka yang tidak ada di CV
3. Surat lamaran paling banyak 180 kata. Kalimat pertama tentang kebutuhan perusahaan, bukan tentang saya
4. Untuk syarat yang tidak saya penuhi, beri cara jujur menjelaskannya saat wawancara`,
      l: ['Lanjutkan dengan templat Latihan wawancara di bab Rakit prompt.'], c: 'Semua isinya benar-benar bisa kamu ceritakan saat ditanya. Ubah kalimat yang tidak terdengar seperti dirimu.'},
    {n: 'Memahami kontrak', w: 'Sewa rumah, asuransi, atau pinjaman dengan bahasa yang berbelit.', s: ['Teks dokumen, data pribadi dihapus', 'Yang paling kamu khawatirkan'],
      p: `<dokumen>
(tempel, nama dan nomor identitas dihapus)
</dokumen>

Saya akan menandatangani ini sebagai (penyewa). Jelaskan dalam bahasa sehari-hari:
1. Apa kewajiban saya, kapan, dan berapa biayanya
2. Apa yang terjadi bila saya berhenti di tengah jalan
3. Lima kalimat yang paling merugikan saya. Kutip, jelaskan, dan usulkan perubahannya
4. Hal wajar yang tidak disebut di dokumen ini
5. Pertanyaan untuk pihak lain sebelum tanda tangan

Pisahkan isi dokumen dari pengetahuan umummu.`,
      l: ['“Tulis pesan sopan untuk meminta perubahan pada poin 1 dan 3.”'], c: 'Untuk nilai besar atau sengketa, bawa daftar pertanyaan ini ke ahli hukum. AI membantu kamu datang lebih siap.'},
    {n: 'Rencana perjalanan', w: 'Banyak keinginan, anggaran terbatas.', s: ['Tanggal, anggaran, dan siapa yang ikut', 'Hal yang tidak kamu suka'],
      p: `Susun perjalanan (3 hari 2 malam) ke (Yogyakarta) untuk (2 dewasa, 1 anak usia 5 tahun).
Anggaran total Rp(3 juta), belum termasuk tiket. Naik (motor sewaan).
Kami suka: (makanan lokal, tempat teduh). Tidak suka: (antre lama, jadwal padat).

Paling banyak 2 kegiatan utama per hari, dengan waktu tidur siang.
Untuk tiap kegiatan: alasan cocok untuk kami, perkiraan biaya, dan pengganti bila hujan.
Tutup dengan tabel anggaran dan sisa uangnya.

Tandai jam buka dan harga yang harus saya cek karena mungkin sudah berubah.`,
      l: ['Aktifkan pencarian web untuk memeriksa jam buka.', '“Potong anggaran 20% tanpa menghilangkan makan enak.”'], c: 'Jam buka, harga, dan jarak tempuh. Pastikan tempatnya benar-benar ada di peta.'},
    {n: 'Menu dan belanja', w: 'Bingung masak apa, bahan sering terbuang.', s: ['Isi kulkas', 'Anggaran, alergi, dan waktu memasak'],
      p: `Buat menu makan malam 5 hari untuk (4 orang).
Di kulkas: (setengah kol, 6 telur, tempe, 300 g ayam).
Anggaran tambahan Rp(200 ribu). Alergi: (udang). Waktu masak paling lama 30 menit.

Pakai bahan yang cepat busuk lebih dulu. Satu bahan belanjaan dipakai di minimal dua menu.
Berikan: menu per hari, daftar belanja menurut bagian pasar dengan perkiraan harga, dan persiapan yang bisa dikerjakan hari Minggu.`,
      l: ['“Rabu kami makan di luar. Sesuaikan tanpa membuang bahan.”'], c: 'Alergi, periksa juga saus dan bumbu jadi. Harga hanya perkiraan. Untuk diet karena penyakit, tanyakan ke dokter atau ahli gizi.'},
    {n: 'Percakapan sulit', w: 'Menolak permintaan, menagih utang, atau menyampaikan kabar buruk.', s: ['Hubungan dan sejarah singkatnya', 'Hasil yang kamu harapkan'],
      p: `Saya harus (menagih uang yang dipinjam sahabat, sudah lewat 4 bulan).
Yang saya inginkan: (uang kembali, boleh dicicil, dan tetap berteman).
Yang saya takutkan: (ia tersinggung).

1. Jelaskan kemungkinan perasaannya dari sudut pandangnya
2. Tulis 2 versi pembuka, untuk bertemu langsung dan untuk WhatsApp, paling banyak 4 kalimat, jelas tanpa menyindir
3. Berperanlah sebagai dirinya: awalnya mengelak, lalu tersinggung. Satu balasan setiap kali
4. Setelah 5 balasan, beri tahu kalimat saya yang membuat keadaan memburuk`,
      l: ['“Beri saya satu kalimat penutup kalau ia menolak.”'], c: 'AI hanya mendengar ceritamu, bukan ceritanya. Bila menyangkut keselamatan atau kekerasan, hubungi orang tepercaya dan layanan resmi.'},
    {n: 'Belajar bahasa', w: 'Tahu tata bahasa, tetapi macet saat berbicara.', s: ['Tingkat kemampuan', 'Situasi yang akan kamu hadapi'],
      p: `Latih bahasa (Inggris) saya. Tingkat: (menengah bawah).
Situasi: (memesan kamar hotel dan mengeluh soal kebisingan).

Berperanlah sebagai resepsionis. Satu atau dua kalimat setiap giliran, dengan kosakata sesuai tingkat saya.
Jangan mengoreksi di tengah percakapan kecuali maksud saya tidak bisa dipahami.

Setelah 8 giliran, berhenti lalu beri:
- 3 kalimat saya yang paling perlu diperbaiki, versi alaminya, dan alasannya dalam bahasa Indonesia
- 5 ungkapan yang layak dihafal
- Tantangan untuk besok`,
      l: ['Pakai mode suara bila tersedia.', '“Ulangi situasinya, tapi kamu lebih tidak sabar.”'], c: 'Ungkapan gaul atau sangat formal sebaiknya dicek ke penutur asli atau kamus.'},
  ],
});
