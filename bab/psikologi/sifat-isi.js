/* Dua puluh sifat. Pengamatan penyusun, bukan hasil tes atau penelitian.
   [nama, gunanya, kalau berlebihan, yang terlihat, kalau kamu menghadapinya] */
const SIFAT = [
  ['Kepada orang lain', [
    ['Jujur', 'Ucapannya bisa dipegang.', 'Melukai tanpa perlu, lalu berlindung di balik “aku cuma jujur”.', 'Mengembalikan uang lebih sebelum ditanya.', 'Tanya pendapatnya, dan sebutkan bagian mana yang ingin kamu dengar.'],
    ['Dermawan', 'Orang di sekitarnya merasa aman.', 'Memberi sampai dirinya kekurangan, lalu diam-diam kecewa.', 'Membayar dulu, berdebat belakangan.', 'Balas dengan hal kecil. Jangan menunggu ia meminta.'],
    ['Setia', 'Tetap ada saat keadaan buruk.', 'Membela orang yang jelas salah.', 'Masih menyimpan nomor teman yang sudah lama tidak membalas.', 'Beri fakta pelan-pelan. Jangan memaksanya memilih pihak.'],
    ['Tidak enakan', 'Peka pada perasaan orang.', 'Berkata ya, lalu menghilang.', 'Tertawa pada permintaan yang memberatkannya.', 'Beri jalan keluar: “Tidak bisa juga tidak apa-apa.”'],
    ['Pencemburu', 'Tahu apa yang berharga baginya.', 'Kepedulian berubah menjadi pengawasan.', 'Bertanya “sama siapa?” sebelum “bagaimana acaranya?”.', 'Jelaskan sekali dengan tenang. Mengatur siapa yang boleh kamu temui sudah melewati batas.'],
  ]],
  ['Kepada diri sendiri', [
    ['Rendah hati', 'Mau belajar dari siapa pun.', 'Menolak pujian sampai kemampuannya tidak terlihat.', 'Menyebut nama rekannya saat dipuji.', 'Puji pekerjaannya secara rinci, supaya sulit ditepis.'],
    ['Percaya diri', 'Berani mencoba dan memutuskan.', 'Berhenti memeriksa apakah ia salah.', 'Menjawab lebih dulu, sering tanpa “mungkin”.', 'Minta alasannya, bukan keyakinannya.'],
    ['Sombong', 'Kadang melindungi harga diri yang rapuh.', 'Tidak ada lagi yang memberitahunya saat ia salah.', 'Memindahkan percakapan kembali ke dirinya.', 'Jangan berlomba. Kembali ke urusan yang dibicarakan.'],
    ['Iri', 'Menunjukkan apa yang sebenarnya diinginkan.', 'Senang saat orang lain jatuh.', 'Memuji dengan ekor: “Bagus, untung ada orang dalam.”', 'Ceritakan juga susahnya, bukan hanya hasilnya.'],
    ['Pemalu', 'Mengamati sebelum bicara.', 'Kesempatannya diambil orang lain.', 'Datang awal supaya tidak perlu masuk ke ruangan yang penuh.', 'Tanya lewat pesan atau berdua saja.'],
  ]],
  ['Saat bekerja', [
    ['Tekun', 'Menyelesaikan yang ditinggalkan orang.', 'Meneruskan sesuatu yang seharusnya dihentikan.', 'Masih memegang catatan dari percobaan pertama.', 'Tanyakan tanda apa yang membuatnya mau berhenti.'],
    ['Teliti', 'Menemukan kesalahan sebelum pembeli.', 'Tidak pernah merasa selesai.', 'Menghitung ulang uang yang sudah dihitung.', 'Sepakati sejak awal seperti apa hasil yang cukup.'],
    ['Ambisius', 'Mendorong orang bergerak.', 'Orang lain menjadi anak tangga.', 'Bertanya “habis ini apa?” sebelum pestanya selesai.', 'Sepakati pembagian hasil dan nama sebelum mulai.'],
    ['Santai', 'Menenangkan saat orang lain panik.', 'Tenggat orang lain ikut terlewat.', 'Berkata “gampang” sebelum mendengar soalnya.', 'Minta tanggal, bukan janji.'],
    ['Nekat', 'Membuka jalan yang belum dicoba.', 'Risikonya ditanggung keluarga.', 'Sudah membeli tiket, baru memberi tahu.', 'Tanya siapa yang ikut rugi kalau gagal.'],
  ]],
  ['Saat tertekan', [
    ['Sabar', 'Tidak memutuskan saat marah.', 'Membiarkan perlakuan buruk terlalu lama.', 'Mengulang penjelasan dengan nada yang sama.', 'Jangan menguji batasnya hanya karena ia diam.'],
    ['Pemarah', 'Berani menyebut yang tidak adil.', 'Orang berhenti memberinya kabar buruk.', 'Barang di tangannya diletakkan lebih keras.', 'Tunda sampai tenang. Kalau ada ancaman, utamakan keselamatanmu.'],
    ['Pendendam', 'Tidak mudah ditipu dua kali.', 'Hidupnya diatur orang yang ia benci.', 'Ingat tanggal dan kalimat persisnya.', 'Akui kesalahannya dengan jelas, tanpa “tetapi”.'],
    ['Keras kepala', 'Tidak goyah oleh ejekan.', 'Lebih memilih benar daripada selesai.', 'Berkata “pokoknya” saat alasannya habis.', 'Beri dua pilihan. Biarkan ia yang memutuskan.'],
    ['Pencemas', 'Memikirkan cadangan sejak awal.', 'Tidak pernah berangkat.', 'Kembali untuk memeriksa pintu yang sudah dikunci.', 'Jangan bilang “jangan dipikirkan”. Tanyakan langkah pertamanya.'],
  ]],
];
