babIde({
  id: 'celah-3', nama: '5 ide yang belum terbukti',
  judul: 'Lima ide yang belum terbukti, jadi ujilah lebih dulu', teks: 'Belum ada data untuk ide di halaman ini. Kabar baiknya, menghubungi beberapa orang selama tujuh hari sudah memberi petunjuk, dengan modal kecil.',
  ide: [
    {n: 'Pengingat tagihan yang sopan', c: ['rapi', 'ngobrol'], q: 1, i: 'Barang sudah dikirim, uangnya belum datang, dan pemiliknya sungkan menagih. Jual keberaniannya dalam bentuk sistem.',
      b: 'Pemasok, percetakan, katering kantor, dan freelancer yang memberi tempo pembayaran.', k: 'Orang malu mengakui uangnya tertahan, jadi masalah ini jarang dibicarakan.', d: '',
      m: 'Tanya tiga pemilik usaha: “Berapa tagihan yang sudah lewat tempo hari ini?” Lihat apakah mereka bisa menjawab.', h: 'Rp300 ribu untuk merapikan daftar dan pesannya, lalu Rp200 ribu sebulan. Pesan dikirim dari nomor klien.', x: 'Menjadi penagih utang, mengancam, atau memberi tahu orang lain tentang utang seseorang.',
      p: `<piutang>
(kode pelanggan | nomor nota | nilai | jatuh tempo | sudah diingatkan?)
</piutang>
Hari ini: (tanggal). Hubungan dengan pelanggan: (langganan lama)

1. Urutkan menurut lama terlambat dan nilainya. Tampilkan totalnya
2. Tulis 4 pesan paling banyak 50 kata: sebelum jatuh tempo, hari jatuh tempo, terlambat 7 hari, terlambat 30 hari
3. Beri pilihan mencicil yang harus disetujui pemilik lebih dulu
4. Tandai nota yang datanya janggal supaya dicek sebelum pesan dikirim

Nadanya sopan dan jelas. Tanpa ancaman dan tanpa menyindir.`},
    {n: 'Laporan untuk donatur', c: ['rapi', 'bahasa'], q: 1, i: 'Donatur berhenti memberi kalau tidak tahu uangnya menjadi apa. Jual laporan yang selalu tepat waktu.',
      b: 'Yayasan, panitia acara, komunitas, dan pengurus rumah ibadah yang menerima sumbangan.', k: 'Pengurusnya relawan. Foto dan nota ada, tetapi tidak ada yang sempat menyusunnya.', d: '',
      m: 'Minta laporan terakhir dari satu lembaga yang kamu kenal. Kalau tidak ada, tawarkan membuat satu halaman contoh.', h: 'Rp400 ribu untuk laporan bulanan dua halaman. Pertimbangkan harga lebih ringan untuk lembaga kecil.', x: 'Mengarang jumlah penerima atau kutipan, dan memasang wajah anak tanpa izin orang tua.',
      p: `<kegiatan>(tanggal, tempat, yang dilakukan, jumlah penerima yang tercatat)</kegiatan>
<uang>(tanggal | keterangan | masuk | keluar | ada nota?)</uang>
Pembaca: donatur perorangan yang membaca di ponsel.

Susun laporan dua halaman: apa yang terjadi, uangnya ke mana, yang belum tercapai, rencana bulan depan.
- Setiap angka harus berasal dari data di atas
- Tampilkan penjumlahan pemasukan dan pengeluaran
- Pisahkan pengeluaran tanpa nota ke daftar pertanyaan
- Usulkan 4 foto yang dibutuhkan, beserta izin yang harus diminta

Jangan melebih-lebihkan dampaknya.`},
    {n: 'Pembedah retur toko online', c: ['rapi', 'visual'], q: 1, i: 'Setiap retur memakan ongkos dan waktu. Jual perbaikan halaman produk yang membuat pembeli tidak salah harap.',
      b: 'Penjual pakaian, sepatu, perabot, dan aksesori yang ulasannya berisi “tidak sesuai”.', k: 'Penjual menyalahkan pembeli. Padahal keluhan yang sama berulang karena satu kalimat atau foto yang kurang jelas.', d: '',
      m: 'Buka satu toko, baca 30 ulasan bintang satu sampai tiga, lalu hitung alasan yang berulang.', h: 'Rp50 ribu per halaman produk, minimal 10 halaman. Catat jumlah retur sebelum dan 30 hari sesudahnya.', x: 'Menyuruh orang menghapus ulasan, atau menjanjikan angka retur turun sekian persen.',
      p: `<ulasan>(ulasan bintang 1 sampai 3 dan alasan retur, nama dihapus)</ulasan>
<halaman_produk>(judul, deskripsi, ukuran, daftar foto)</halaman_produk>
<fakta>(ukuran dan bahan yang diukur langsung oleh penjual)</fakta>

1. Kelompokkan alasan, hitung jumlahnya, dan beri satu kutipan asli per kelompok
2. Pisahkan masalah barang dari masalah penjelasan. Penjelasan yang baik tidak memperbaiki barang yang jelek
3. Untuk masalah penjelasan, tulis kalimat pengganti dan foto yang harus ditambah
4. Tandai ukuran yang belum ada di fakta supaya diukur

Tulis juga siapa yang sebaiknya tidak membeli produk ini.`},
    {n: 'Buku kisah orang tua', c: ['ngobrol', 'bahasa'], i: 'Banyak orang ingin menyimpan cerita kakeknya, lalu menundanya sampai terlambat. Jual wawancara dan bukunya.',
      b: 'Anak yang merantau, keluarga yang menyiapkan ulang tahun ke-70, dan perayaan pernikahan emas.', k: 'Terasa terlalu pribadi untuk dijadikan jasa. Justru karena itu mesin tidak bisa menggantikannya.', d: '',
      m: 'Wawancarai satu orang tua di keluargamu selama 30 menit. Susun empat halaman, lalu lihat reaksi keluarga.', h: 'Rp1,5 juta untuk dua kali wawancara dan naskah 30 halaman. Biaya cetak terpisah.', x: 'Menambah adegan yang tidak diceritakan, atau memuat rahasia keluarga tanpa persetujuan orang yang bercerita.',
      p: `<transkrip>(wawancara, nama yang dirahasiakan sudah diganti)</transkrip>

Susun menjadi bab berjudul (masa kecil di pelabuhan), sekitar 800 kata.
- Pertahankan ucapan khas dan bahasa daerahnya, beri arti seperlunya
- Jangan menambah peristiwa, perasaan, atau tahun yang tidak disebut
- Tandai cerita yang bertentangan untuk ditanyakan dengan halus
- Buat daftar bagian sensitif yang butuh persetujuan sebelum dicetak

Lalu tulis 8 pertanyaan lanjutan untuk wawancara kedua, mulai dari benda atau tempat, bukan dari perasaan.`},
    {n: 'Paket iklan kamar kos', c: ['visual', 'ngobrol'], q: 1, i: 'Satu kamar kosong berarti sewa sebulan yang hilang. Jual iklan yang menjawab semua pertanyaan calon penghuni.',
      b: 'Pemilik kos dan kontrakan di dekat kampus, pabrik, atau rumah sakit.', k: 'Pemiliknya sering orang tua yang mengandalkan papan di pagar. Mereka tidak mencari jasa ini, jadi kamu yang harus datang.', d: '',
      m: 'Jalan kaki di satu daerah kos dan catat 10 papan “terima kos”. Cek mana yang tidak ada di internet.', h: 'Rp250 ribu per rumah kos: foto, teks iklan, dan jawaban siap kirim. Tawarkan sebelum tahun ajaran baru.', x: 'Memperbagus kamar dengan gambar AI, menyembunyikan banjir atau jam malam, dan menerima uang sewa atas nama pemilik.',
      p: `Data kos dari pemilik: (alamat, ukuran kamar, harga, listrik, air, aturan, jarak ke kampus yang sudah diukur)
Kekurangan yang diakui: (kamar mandi di luar, jalan sempit)

1. Tulis iklan paling banyak 120 kata. Harga dan aturan harus terlihat di awal
2. Tulis satu kalimat jujur tentang kekurangannya
3. Buat 10 jawaban siap kirim untuk pertanyaan yang sering muncul
4. Susun daftar 9 foto, termasuk kamar mandi dan jalan masuk
5. Tandai data yang belum ada. Jangan menebak jarak atau fasilitas`},
  ],
});
