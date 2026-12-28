/* 30 latihan: [judul, tugas, contoh]. */
const LATIHAN = [
  ['Mengamati', [
    ['Satu ruangan, tiga detail', 'Tulis tiga hal di ruangan ini yang tidak akan dilihat tamu.', 'Kalender masih di bulan Oktober. Satu kaki meja diganjal lipatan struk. Di gagang pintu ada bekas cat biru.'],
    ['Tangan orang', 'Perhatikan tangan satu orang hari ini. Tebak pekerjaannya dari tangannya saja, dalam tiga kalimat.', 'Kukunya bersih kecuali satu garis hitam di jempol. Ia memegang gelas dengan ujung jari, seperti takut mengotori.'],
    ['Tanpa mata', 'Gambarkan satu tempat dengan bunyi dan bau saja.', 'Minyak panas, lalu desis. Radio dangdut dari kios sebelah. Hujan mulai di atap seng.'],
    ['Perasaan tanpa namanya', 'Tulis seseorang yang marah. Dilarang memakai kata marah atau membentak.', 'Ibu mencuci piring yang sudah bersih. Dua kali.'],
    ['Satu benda tua', 'Pilih satu benda di rumah. Tulis dari mana asalnya dan siapa yang terakhir memakainya.', 'Payung itu dipinjam dari Bu Lurah pada 2014. Tidak ada yang berani mengembalikannya sekarang.'],
    ['Percakapan curian', 'Catat satu kalimat orang lain yang kamu dengar hari ini. Tulis apa yang mungkin terjadi sebelumnya.', '“Ya sudah, kuncinya kamu bawa saja.” Mungkin mereka baru sepakat siapa yang tinggal.']]],
  ['Tokoh dan keinginan', [
    ['Ingin yang kecil', 'Buat tokoh yang ingin sesuatu seharga di bawah Rp50 ribu, tetapi penting baginya.', 'Pak Mul ingin membeli pulpen yang sama dengan yang ia hilangkan, sebelum anaknya sadar.'],
    ['Isi tas', 'Tulis lima benda di dalam tas tokohmu. Salah satunya tidak cocok dengan yang lain.', 'Dompet, obat maag, payung, buku tabungan, dan satu sepatu bayi.'],
    ['Pilihan yang ada harganya', 'Beri tokohmu dua pilihan yang sama-sama merugikan. Tulis saat ia memilih.', 'Ia bisa mengaku menumpahkan kopinya, atau membiarkan anak magang itu diam saja. Ia mengangkat tangan.'],
    ['Kebohongan kecil', 'Tulis tokoh yang berbohong demi kebaikan. Jangan jelaskan alasannya.', '“Enak,” kata Kakek, lalu menambah lagi. Garamnya masih terasa di lidahku sampai sore.'],
    ['Musuh yang masuk akal', 'Tulis lima kalimat dari sisi orang yang menyebalkan dalam hidupmu.', 'Aku selalu datang lebih pagi untuk memeriksa pekerjaan mereka. Dulu tidak ada yang memeriksa pekerjaanku, dan aku dipecat.'],
    ['Kamu, umur sepuluh', 'Ceritakan satu kejadian masa kecil memakai kata yang kamu tahu waktu itu.', 'Kata Ibu, Ayah kerja jauh. Tapi sandalnya tidak dibawa.']]],
  ['Dialog', [
    ['Bicara soal lain', 'Dua orang membahas cuaca. Yang sebenarnya dibahas adalah utang.', '“Mendung terus, ya.” “Iya. Katanya sampai akhir bulan.” “Akhir bulan ini?”'],
    ['Tanpa “katanya”', 'Tulis delapan baris dialog tanpa keterangan siapa yang bicara. Pembaca harus tetap paham.', '“Bu, helmnya dipakai.” “Cuma ke depan.” “Kemarin juga cuma ke depan.”'],
    ['Jawaban yang menghindar', 'Setiap pertanyaan dijawab dengan hal lain.', '“Kamu jadi pindah?” “Nasinya sudah matang.”'],
    ['Diam', 'Tulis percakapan yang berhenti. Isi diamnya dengan satu tindakan.', '“Dia tanya kabarmu.” Lina melipat serbet itu menjadi empat, lalu delapan.'],
    ['Dua cara bicara', 'Orang pertama memakai kalimat pendek. Orang kedua tidak bisa berhenti bicara.', '“Berapa?” “Nah, begini Pak, kalau biasanya kan lima puluh, tapi karena hujan, ditambah ban saya tadi...” “Berapa?”'],
    ['Telepon', 'Tulis satu sisi percakapan telepon. Pembaca harus bisa menebak sisi lainnya.', '“Sudah. Sudah, Ma. Tidak, bukan yang itu. Yang ada fotonya Papa. Iya. Aku bawa sekarang.”']]],
  ['Susunan', [
    ['Kalimat pertama', 'Tulis lima kalimat pembuka berbeda untuk satu cerita. Pilih yang paling membuatmu bertanya.', 'Orang yang membeli motorku datang lagi, membawa sesuatu yang ia temukan di bawah jok.'],
    ['Mulai di tengah', 'Ambil cerita lamamu. Buang semua sebelum masalahnya muncul.', 'Remnya tidak menggigit. Baru sesudah itu kita tahu ia sedang menuju ke mana.'],
    ['Gabungkan kalimat', 'Tulis empat kalimat pendek. Gabungkan menjadi dua tanpa menghilangkan isinya.', 'Hujan turun. Ia menunggu. Tokonya tutup. Ia tidak pulang. Menjadi: Hujan turun saat ia menunggu di depan toko yang sudah tutup. Ia tidak pulang.'],
    ['Tahan satu hal', 'Tulis 100 kata. Sembunyikan satu fakta sampai kalimat terakhir. Pembaca tidak boleh merasa ditipu.', 'Selama satu paragraf ia menyiapkan dua piring. Di akhir, satu piring ia masukkan lagi ke rak.'],
    ['Akhir tanpa pesan', 'Tulis tiga akhir untuk satu cerita. Ketiganya harus berupa tindakan.', 'Ia menghapus nomor itu. Ia menekan panggil. Ia menyerahkan ponselnya kepada anaknya.'],
    ['Enam kalimat', 'Tulis satu cerita utuh dalam enam kalimat: ingin, halangan, pilihan, akibat, perubahan, dan satu benda.', 'Periksa: apakah kalimat pertama dan terakhir menunjukkan orang yang sama dalam keadaan berbeda?']]],
  ['Selesaikan', [
    ['Pilih bahan', 'Baca semua tulisanmu sejak hari pertama. Pilih satu yang masih mengganggumu.', 'Yang mengganggu lebih baik daripada yang paling rapi.'],
    ['Naskah pertama', 'Tulis 250 kata tanpa berhenti dan tanpa menghapus.', 'Kalau macet, tulis “lalu ia...” dan teruskan.'],
    ['Potong seperlima', 'Buang 50 kata. Jangan menambah apa pun.', 'Mulai dari kata sifat, lalu kalimat yang mengulang.'],
    ['Suarakan dan rekam', 'Baca keras-keras dan rekam. Perbaiki tiga tempat yang tersandung.', 'Kalau napasmu habis sebelum titik, kalimatnya terlalu panjang.'],
    ['Satu pembaca', 'Minta satu orang membaca. Tanyakan: apa yang kamu ingat? Jangan membela ceritamu.', 'Kalau ia mengingat hal yang tidak kamu maksud, catat. Mungkin itu cerita yang sebenarnya.'],
    ['Selesai', 'Perbaiki sekali lagi, beri judul, simpan, lalu tulis tanggalnya.', 'Bandingkan dengan tulisan hari pertama. Tulis satu hal yang sekarang bisa kamu lakukan.']]],
];
