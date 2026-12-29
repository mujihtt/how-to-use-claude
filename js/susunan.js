/* Susunan kitab: bagian > kelompok > bab.
   Menambah bab: buat berkasnya, muat di index.html, lalu tulis id-nya di kelompok yang cocok.
   pintas: [keadaan pembaca, id bab]. Muncul di halaman depan setiap bagian. */
const JILID = [
  {id: 'bagian-uang', nama: 'Cari uang', judul: 'Dari belum punya ide sampai dibayar klien', ringkas: 'Memilih sampingan yang layak, mengambil ide jasa, lalu mendapatkan klien pertama.',
    pintas: [['Belum punya ide', 'uang'], ['Sudah punya pekerjaan utama', 'sampingan'], ['Ingin dituntun setiap hari', 'jalur']],
    kelompok: [
      ['Pilih jalan', 'Bandingkan dulu sebelum mengeluarkan waktu.', ['uang', 'sampingan', 'sampingan-daftar', 'kisah', 'ramai', 'aturan-penghasilan']],
      ['Ide jasa', 'Dua puluh ide, lengkap dengan harga uji dan prompt.', ['celah', 'celah-2', 'celah-3']],
      ['Dapat klien', 'Dari pesan pertama sampai tagihan.', ['klien', 'contoh-sampingan', 'dokumen', 'jalur', 'jurnal']]]},
  {id: 'bagian-marketing', nama: 'Marketing', judul: 'Lebih banyak yang membeli, dengan laba yang tersisa', ringkas: 'Mencari kebocoran penjualan, menulis promosi, membalas chat, dan membaca rival.',
    pintas: [['Jualan sepi dan tidak tahu sebabnya', 'bocor'], ['Ramai, tetapi uangnya tidak terasa', 'laba-bersih'], ['Banyak chat, sedikit yang membayar', 'chat-bayar']],
    kelompok: [
      ['Periksa dulu', 'Temukan yang bocor sebelum menambah iklan.', ['bocor', 'laba-bersih']],
      ['Promosi sampai dibayar', 'Pilih tempat, tulis, balas, lalu uji.', ['saluran', 'tulis-promosi', 'chat-bayar', 'uji-promosi', 'lebaran']],
      ['Celah dan rival', 'Yang masih terbuka, dan trik kotor yang perlu dikenali.', ['celah-marketing', 'bukti-marketing', 'peta-rival', 'trik-rival', 'marketing-kotor']]]},
  {id: 'bagian-seo', nama: 'SEO', judul: 'Muncul saat orang mencari yang kamu jual', ringkas: 'Google Maps, pencarian Google, marketplace, dan jawaban AI.',
    pintas: [['Punya usaha yang didatangi atau mendatangi orang', 'seo-maps'], ['Berjualan di marketplace', 'seo-toko'], ['Ingin melihat contohnya dulu', 'seo-contoh']],
    kelompok: [
      ['Dasar', 'Hitung nilainya, cari katanya, lalu tulis halamannya.', ['seo', 'seo-kata', 'seo-halaman', 'seo-konten']],
      ['Tempat muncul', 'Tidak semuanya butuh website.', ['seo-maps', 'seo-toko', 'seo-ai']],
      ['Rawat dan ukur', 'Dikerjakan setelah halamannya ada.', ['seo-teknis', 'seo-tautan', 'seo-ukur']],
      ['Praktik', 'Satu contoh utuh, lalu cara menjual jasanya.', ['seo-contoh', 'seo-jasa']]]},
  {id: 'bagian-konten', nama: 'Konten dan afiliasi', judul: 'Dibayar dari tontonan, tautan, dan rekomendasi', ringkas: 'YouTube dan afiliasi, dihitung sampai rupiah yang benar-benar masuk.',
    pintas: [['Ingin mulai channel YouTube', 'youtube'], ['Baru mau mencoba afiliasi', 'jalur-komisi'], ['Sudah jalan, komisinya kecil', 'afiliasi-baik']],
    kelompok: [
      ['Hitung dulu', 'Berapa tayangan dan pesanan yang dibutuhkan.', ['penghasilan', 'jalur-komisi']],
      ['YouTube', 'Aturan baru 2027 dan jalan selain iklan.', ['youtube', 'youtube-jalan']],
      ['Afiliasi yang bertahan', 'Cara yang aman, termasuk lewat Google.', ['afiliasi-baik', 'seo-afiliasi', 'afiliasi-artikel']],
      ['Curang dan batasnya', 'Supaya kamu tidak meniru yang salah.', ['afiliasi-curang', 'afiliasi-abu']]]},
  {id: 'bagian-prompt', nama: 'Prompt siap pakai', judul: 'Salin, isi, lalu pakai', ringkas: 'Semua resep prompt di satu tempat, dikelompokkan menurut pekerjaan.',
    pintas: [['Berjualan atau punya usaha', 'resep-usaha'], ['Bekerja di kantor', 'resep-kantor'], ['Ingin membuat prompt sendiri', 'rakit']],
    kelompok: [
      ['Untuk penghasilan', 'Dipakai saat mencari pembeli dan klien.', ['resep-usaha', 'resep-jualan', 'resep-marketing', 'resep-seo', 'resep-kreator', 'resep-media', 'resep-afiliasi', 'resep-freelance']],
      ['Untuk kerja dan hidup', 'Dipakai sehari-hari.', ['resep-kantor', 'resep-belajar', 'resep-kode', 'resep-harian']]]},
  {id: 'bagian-menyuruh', nama: 'Menyuruh AI', judul: 'Dari jawaban biasa menjadi hasil yang bisa dipakai', ringkas: 'Menulis prompt untuk teks, gambar, video, musik, dan kode, lalu menghemat biaya dan memakai agen.',
    pintas: [['Baru pertama kali belajar', 'anatomi'], ['Hasil AI mengecewakan', 'perbaiki'], ['Tidak mau menulis prompt sendiri', 'buatkan'], ['Ingin membuat kode dengan AI', 'kode-prompt'], ['Kodenya error terus', 'kode-bug']],
    kelompok: [
      ['Menulis prompt', 'Dari bagian dasar sampai prompt milikmu.', ['anatomi', 'teknik', 'perbaiki', 'rakit', 'buatkan', 'bukti']],
      ['Gambar, video, musik', 'Prompt untuk alat yang menghasilkan gambar dan suara.', ['prompt-gambar', 'prompt-video', 'prompt-musik', 'media-contoh', 'media-izin']],
      ['Hemat dan tepat', 'Pilih tugas dan fitur, lalu ukur hasilnya.', ['pilah', 'fitur', 'hemat', 'ukur']],
      ['Membuat kode', 'Menyusun prompt, memburu bug, lalu memeriksa hasilnya.', ['kode-prompt', 'kode-bug', 'kode-periksa']],
      ['AI yang bekerja sendiri', 'Untuk tugas panjang dan kode.', ['agen', 'claude-code']]]},
  {id: 'bagian-memahami', nama: 'Memahami AI', judul: 'Tahu kapan bisa dipercaya, dan kapan harus dicek', ringkas: 'Pola pikir, cara kerja, bukti, keamanan, dan rujukan.',
    pintas: [['Merasa tertinggal atau takut digantikan', 'pola-pikir'], ['Kuota cepat habis', 'konteks'], ['Akan menempel data penting', 'aman'], ['Bertemu istilah asing', 'kamus']],
    kelompok: [
      ['Cara memandangnya', 'Sebelum memilih alat.', ['pola-pikir']],
      ['Cara kerjanya', 'Lima hal di balik layar, tanpa matematika.', ['mulai', 'alur', 'token', 'latih', 'konteks']],
      ['Bukti di lapangan', 'Yang berhasil dan yang mahal kesalahannya.', ['kasus', 'gagal']],
      ['Keamanan', 'Melindungi data, bot, dan namamu.', ['aman', 'terlarang', 'uji-bot']],
      ['Latihan dan rujukan', 'Uji pemahaman atau cari asal angkanya.', ['kuis', 'kamus', 'sumber']]]},
  {id: 'bagian-psikologi', nama: 'Psikologi', judul: 'Memahami orang, termasuk dirimu sendiri', ringkas: 'Sifat manusia, emosi dan stres, percaya diri, kebiasaan, kreativitas, cara pikiran memperlakukan uang, dan cara penipu memengaruhinya.',
    pintas: [['Ingin memahami sifat orang', 'sifat-manusia'], ['Niat banyak, mulainya sulit', 'menunda'], ['Rajin tiga hari, lalu berhenti', 'kebiasaan'], ['Mudah marah atau terbawa perasaan', 'emosi'], ['Kepala penuh dan tertekan', 'stres'], ['Kurang percaya diri', 'percaya-diri'], ['Takut ditolak', 'takut-ditolak'], ['Kehabisan ide', 'gali-ide'], ['Merasa tidak kreatif', 'kreatif'], ['Uang selalu cepat habis', 'psikologi-uang'], ['Baru tertipu, atau takut tertipu', 'psikologi-tipu']],
    kelompok: [
      ['Mengenal manusia', 'Dua puluh sifat dan lima ukuran kepribadian.', ['sifat-manusia']],
      ['Emosi dan stres', 'Beri nama, redakan, lalu ubah yang bisa diubah.', ['emosi', 'stres']],
      ['Yakin dan berani', 'Kumpulkan bukti, lalu berani meminta.', ['percaya-diri', 'takut-ditolak']],
      ['Mulai dan bertahan', 'Dari niat menjadi gerakan, lalu kebiasaan.', ['menunda', 'kebiasaan']],
      ['Kreativitas', 'Latih dulu, lalu pakai untuk masalah nyata.', ['kreatif', 'gali-ide']],
      ['Uang dan penipuan', 'Menjaga yang sudah kamu dapat.', ['psikologi-uang', 'psikologi-tipu']]]},
  {id: 'bagian-cerita', nama: 'Bercerita', judul: 'Bisa membuat cerita tentang apa saja', ringkas: 'Cerita nyata, cerita yang tidak pernah ada, dan konten. Untuk dirimu sendiri, mulai dari empat kalimat.',
    pintas: [['Ingin bisa dari nol sampai punya karya', 'cerita-jalur'], ['Belum pernah bercerita sama sekali', 'cerita-mulai'], ['Malu atau takut ditertawakan', 'cerita-berani'], ['Ingin mengarang cerita', 'cerita-khayal'], ['Bingung memilih tokoh', 'cerita-tokoh'], ['Ingin menjadikan cerita sebagai konten', 'cerita-konten'], ['Ingin membuat explainer yang tidak membosankan', 'cerita-explainer'], ['Topikku membosankan', 'cerita-apa-saja'], ['Ceritaku terasa datar', 'cerita-klinik'], ['Ingin dibantu AI tanpa diambil alih', 'cerita-ai']],
    kelompok: [
      ['Mulai dari nol', 'Jalurnya, cerita pertama, dan sumber idenya.', ['cerita-jalur', 'cerita-mulai', 'cerita-ide']],
      ['Keberanian', 'Untuk yang masih gugup.', ['cerita-berani', 'cerita-tangga', 'cerita-darurat']],
      ['Membuat cerita', 'Bahan, kerangka, konflik, dan akhirnya.', ['bercerita', 'cerita-kerangka', 'cerita-konflik', 'cerita-akhir', 'cerita-bengkel']],
      ['Mengarang', 'Yang tidak pernah ada.', ['cerita-khayal', 'cerita-tokoh', 'cerita-dunia', 'cerita-rakyat']],
      ['Cerita manusia', 'Tentang dirimu dan orang di sekitarmu.', ['cerita-diri', 'cerita-orang']],
      ['Konten dan hal lain', 'Memakai cerita untuk apa pun.', ['cerita-konten', 'cerita-seri', 'cerita-explainer', 'explainer-susun', 'cerita-apa-saja']],
      ['Bercerita langsung', 'Di depan teman, rapat, atau acara.', ['cerita-lisan', 'cerita-suara', 'cerita-bentuk', 'cerita-lucu', 'cerita-seram']],
      ['Cerita pendek', 'Baca, bedah, lalu tulis milikmu.', ['cerpen', 'cerpen-tulis', 'cerita-revisi']],
      ['Memperdalam', 'Satu alat untuk satu masalah.', ['cerita-detail', 'cerita-tegang', 'cerita-dialog', 'cerita-sudut']],
      ['Dibantu AI', 'AI bertanya, kamu yang bercerita.', ['cerita-ai', 'resep-cerita']],
      ['Berlatih', 'Periksa, main, dan ulangi.', ['cerita-klinik', 'cerita-dadu', 'latihan-cerita']]]},
  {id: 'bagian-seni', nama: 'Seni visual', judul: 'Melihat lebih teliti, lalu membuat sendiri', ringkas: 'Membaca gambar, menggambar dari nol, warna, tatanan, poster, seni rupa Indonesia, dan animasi.',
    pintas: [['Merasa tidak bisa menggambar', 'seni-gambar'], ['Tidak paham cara menikmati karya seni', 'seni-lihat'], ['Bingung memadukan warna', 'seni-warna'], ['Fotoku terasa biasa saja', 'seni-komposisi'], ['Poster jualanku berantakan', 'seni-poster'], ['Ingin membuat pola sendiri', 'seni-nusantara'], ['Ingin membuat animasi pertama', 'animasi-lembar'], ['Animasiku terasa kaku', 'animasi-prinsip'], ['Ingin tahu berapa lama membuat animasi', 'animasi-alur']],
    kelompok: [
      ['Mata dan tangan', 'Belajar melihat, lalu menggambar.', ['seni-lihat', 'seni-gambar']],
      ['Warna dan tatanan', 'Dua keputusan di balik setiap gambar.', ['seni-warna', 'seni-komposisi']],
      ['Dipakai dan diwarisi', 'Untuk jualan, dan dari yang datang lebih dulu.', ['seni-poster', 'seni-nusantara']],
      ['Dasar animasi', 'Kenapa gambar terasa hidup.', ['animasi-dasar', 'animasi-prinsip', 'animasi-waktu', 'animasi-jalan']],
      ['Membuat animasi', 'Dari satu lembar sampai tayang.', ['animasi-lembar', 'animasi-alur', 'animasi-konten']]]},
];
JILID.forEach(j => { j.bab = j.kelompok.flatMap(k => k[2]); });
