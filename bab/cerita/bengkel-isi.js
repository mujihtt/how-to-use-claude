/* Bahan cerita: [kunci, pertanyaan, contoh nyata, contoh rekaan]. */
const BAHAN_BENGKEL = [
  ['tokoh', 'Siapa tokohnya?', 'Aku', 'Seorang penjaga perpustakaan'],
  ['ingin', 'Ia ingin apa?', 'memperbaiki kipas angin sendiri', 'menutup tepat waktu'],
  ['halang', 'Apa yang menghalangi?', 'baut terakhir jatuh ke dalam mesin', 'satu anak tidak mau pulang'],
  ['pilih', 'Lalu ia melakukan apa?', 'aku menggoyangnya di halaman sampai tetangga keluar', 'ia membiarkannya membaca sampai lampu dimatikan'],
  ['akhir', 'Bagaimana akhirnya?', 'kipasnya menyala, dan bautnya tidak pernah ketemu', 'ia menemukan namanya sendiri di buku anak itu'],
  ['detail', 'Satu hal yang terlihat atau terdengar', 'bunyi kelotak setiap kali baling-balingnya berputar', 'bau kapur barus di rak paling bawah'],
  ['maksud', 'Apa yang ingin kamu tinggalkan di kepala orang?', 'coba perbaiki dulu sebelum membeli baru', 'jangan buru-buru menyuruh orang pulang'],
];
const awalKapital = s => s && s[0].toUpperCase() + s.slice(1);
const jadiKalimat = s => awalKapital(s) + (/[.!?…”]$/.test(s) ? '' : '.');
/* Setiap bentuk: [nama, keterangan, konten atau bukan, v => [[bagian, isi, petunjuk]]]. */
const BENTUK_BENGKEL = [
  ['Obrolan', 'Sekitar 45 detik. Hafalkan kalimat pertama dan terakhir saja.', false, v => [
    ['Buka', jadiKalimat(`${v.tokoh} ingin ${v.ingin}`), 'Langsung ke sini, tanpa “jadi ceritanya begini”.'], ['Halangan', jadiKalimat(`Masalahnya, ${v.halang}`), 'Berhenti sebentar sesudahnya.'],
    ['Bayangkan', jadiKalimat(v.detail), 'Sebut sekali. Tidak perlu dijelaskan.'], ['Pilihan', jadiKalimat(`Akhirnya ${v.pilih}`), 'Boleh lebih cepat di sini.'], ['Tutup', jadiKalimat(v.akhir), 'Lalu diam dua detik.']]],
  ['Video pendek', 'Sekitar 45 detik. Waktunya pegangan penyusun, sesuaikan dengan ceritamu.', true, v => [
    ['0 sampai 3 detik', jadiKalimat(v.halang), 'Perlihatkan masalahnya. Menyapa bisa belakangan, atau tidak usah.'], ['3 sampai 10', jadiKalimat(`${v.tokoh} ingin ${v.ingin}`), 'Gambar wajah atau tangan yang sedang bekerja.'],
    ['10 sampai 18', jadiKalimat(v.detail), 'Rekam dari dekat. Biarkan bunyi aslinya terdengar.'], ['18 sampai 33', jadiKalimat(v.pilih), 'Satu tindakan untuk satu potongan gambar.'],
    ['33 sampai 41', jadiKalimat(v.akhir), 'Tahan gambarnya satu detik tanpa bicara.'], ['41 sampai 45', jadiKalimat(v.maksud), 'Ucapkan dengan kata-katamu, atau tulis di layar.']]],
  ['Carousel', 'Tujuh gambar. Satu kalimat setiap gambar.', true, v => [
    ['Gambar 1', jadiKalimat(v.halang), 'Huruf paling besar. Belum ada penjelasan.'], ['Gambar 2', jadiKalimat(`${v.tokoh} ingin ${v.ingin}`), 'Siapa dan apa taruhannya.'], ['Gambar 3', jadiKalimat(v.detail), 'Foto dekat, atau kalimat ini saja.'],
    ['Gambar 4', 'Berhenti di sini, atau terus?', 'Tulis dua pilihan tokohmu. Inilah alasan orang menggeser lagi.'], ['Gambar 5', jadiKalimat(v.pilih), 'Pilihannya.'], ['Gambar 6', jadiKalimat(v.akhir), 'Jangan ditambah pelajaran.'], ['Gambar 7', jadiKalimat(v.maksud), 'Satu ajakan saja.']]],
  ['Caption', 'Tempel, lalu ubah sampai terdengar seperti kamu.', true, v => [
    ['Baris pertama', jadiKalimat(v.halang), 'Yang terbaca sebelum tombol “selengkapnya”.'], ['Isi', [`${v.tokoh} ingin ${v.ingin}`, v.detail, v.pilih].map(jadiKalimat).join(' '), 'Pecah menjadi paragraf pendek.'], ['Akhir', jadiKalimat(v.akhir), 'Beri satu baris kosong sebelumnya.'], ['Ajakan', jadiKalimat(v.maksud), 'Atau ganti dengan pertanyaan yang mudah dijawab.']]],
  ['Cerita pendek', 'Rencana untuk 300 kata.', false, v => [
    ['Paragraf 1', jadiKalimat(`${v.tokoh} ingin ${v.ingin}`), 'Tulis saat ia sudah mulai melakukannya. Jangan memperkenalkan dulu.'], ['Paragraf 2', jadiKalimat(v.detail), 'Tempatnya hidup lewat satu detail ini.'], ['Paragraf 3', jadiKalimat(`Tetapi ${v.halang}`), 'Tulis percakapannya kalau ada orang lain.'],
    ['Paragraf 4', 'Dua pilihan, dan keduanya ada harganya.', 'Apa yang hilang kalau ia berhenti? Apa yang hilang kalau ia terus?'], ['Paragraf 5', jadiKalimat(v.pilih), 'Tindakan, bukan pikirannya.'], ['Paragraf 6', jadiKalimat(v.akhir), 'Kalimat terakhir. Jangan dijelaskan.']]],
  ['Presentasi', 'Pembuka sekitar satu menit, lalu masuk ke pokok bahasan.', false, v => [
    ['Tanpa salam panjang', jadiKalimat(`${v.tokoh} ingin ${v.ingin}`), 'Layar masih kosong. Orang melihatmu.'], ['Halangan', jadiKalimat(`Lalu ${v.halang}`), 'Berhenti satu napas.'], ['Pilihan', jadiKalimat(v.pilih), 'Pelankan.'],
    ['Akhir', jadiKalimat(v.akhir), 'Baru sekarang tampilkan gambar pertama.'], ['Jembatan', jadiKalimat(`Itu alasan saya berdiri di sini: ${v.maksud}`), 'Sambungkan ke topikmu. Kalau tidak nyambung, ganti ceritanya.']]],
];
