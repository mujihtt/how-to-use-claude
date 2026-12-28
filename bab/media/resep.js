babResep({
  id: 'resep-media', nama: 'Prompt gambar, video, musik',
  judul: 'Enam resep supaya AI chat menulis prompt visual dan musik untukmu', teks: 'Kirim resep ini ke Claude atau AI chat lain. Jawabannya berupa prompt yang kamu tempel di alat pembuat gambar, video, atau musik.',
  resep: [
    {n: 'Ide kabur jadi prompt', w: 'Kamu tahu suasananya, tetapi tidak tahu istilahnya.', s: ['Satu kalimat tentang yang kamu bayangkan', 'Nama alat yang akan dipakai'],
      p: `Aku ingin membuat [gambar / video / musik] di [nama alat] untuk [tujuan].
Yang kubayangkan: [satu kalimat].

Tanyakan paling banyak lima hal yang benar-benar mengubah hasilnya, sekaligus dalam satu pesan. Beri dua pilihan jawaban untuk setiap pertanyaan.

Setelah kujawab, tulis satu prompt siap tempel. Aturannya:
- Hanya hal yang bisa dilihat atau didengar. Jangan pakai kata seperti “estetik”, “sinematik”, atau “berkualitas tinggi”.
- Jangan menyebut nama seniman, penyanyi, film, atau merek orang lain.
- Tandai dengan [ANGGAPAN] setiap detail yang kamu tambahkan sendiri.`,
      l: ['“Buat dua versi yang hanya berbeda pada cahayanya.”', '“Terjemahkan ke bahasa Inggris tanpa menambah detail.”'], c: 'Bagian [ANGGAPAN]. Di situlah hasilnya biasanya mulai berbeda dari bayanganmu.'},
    {n: 'Bedah foto acuan', w: 'Ada foto yang suasananya cocok, dan kamu ingin menerapkannya pada barangmu sendiri.', s: ['Foto acuan', 'Keterangan barangmu'],
      p: `Lihat foto terlampir. Uraikan cara foto ini dibuat, bukan isinya:

1. Jarak dan sudut kamera
2. Arah, kelembutan, dan warna cahaya
3. Letak benda utama dan ruang kosong
4. Tiga sampai lima warna yang paling banyak muncul
5. Bahan dan permukaan

Lalu tulis prompt baru untuk barangku: [bahan, warna, ukuran].
Pakai hanya cahaya, sudut, dan susunannya. Jangan menyalin tokoh, logo, tulisan, atau rancangan khas dari foto acuan.
Kalau ada yang tidak terlihat jelas, tulis “tidak pasti”.`,
      l: ['“Sederhanakan menjadi lima kalimat.”', '“Apa yang harus kusiapkan kalau ingin memotretnya sendiri?”'], c: 'Hasilnya tidak boleh terlihat seperti salinan foto orang lain.'},
    {n: 'Papan cerita video', w: 'Videomu lebih panjang daripada batas alat, jadi harus dibuat per potongan.', s: ['Pesan utama', 'Panjang total', 'Batas detik alatmu'],
      p: `Buat papan cerita untuk video [panjang total] detik, bentuk [9:16 / 16:9].
Pesan utama: [satu kalimat]. Penonton: [siapa].
Alatku hanya bisa membuat [8] detik per potongan.

Tabel: nomor | detik | yang terlihat | gerak kamera | suara | tulisan di layar
Setiap potongan hanya berisi satu kejadian. Tiga detik pertama harus bisa dipahami tanpa suara.

Setelah tabel, tulis “Catatan tetap”: ciri orang, pakaian, barang, tempat, dan cahaya yang harus sama di semua potongan.
Lalu tulis prompt untuk setiap potongan. Salin catatan tetap ke dalam setiap prompt, karena alatnya tidak mengingat potongan sebelumnya.`,
      l: ['“Potongan mana yang lebih baik kurekam sendiri dengan ponsel?”', '“Pendekkan menjadi 15 detik. Buang yang tidak menambah pesan.”'], c: 'Jumlah detiknya, dan apakah catatan tetapnya sama kata per kata di setiap prompt.'},
    {n: 'Lirik yang bisa dinyanyikan', w: 'Liriknya bagus dibaca, tetapi tersendat saat dinyanyikan.', s: ['Untuk siapa lagunya', 'Tiga kejadian atau benda nyata'],
      p: `Tulis lirik lagu berbahasa Indonesia untuk [siapa / usaha].
Bahan nyata: [tiga kejadian atau benda].
Jenis musik: [jenis], tempo [angka] BPM, panjang sekitar [30 detik / 2 menit].

Aturan:
- Beri tanda [Verse], [Chorus], dan seterusnya.
- Setiap baris 7 sampai 9 suku kata. Tulis jumlahnya di ujung baris supaya bisa kuperiksa.
- Chorus paling banyak empat baris dan mengulang satu kalimat.
- Pakai benda dan kejadian, bukan kata seperti “cinta abadi” atau “selamanya”.
- Hindari singkatan dan angka. Tulis sesuai bunyinya.
- Jangan meniru lirik lagu yang sudah ada.

Setelah itu tulis versi bersih tanpa jumlah suku kata, siap ditempel.`,
      l: ['“Baris mana yang sulit diucapkan pada tempo itu?”', '“Beri tiga pilihan untuk baris pertama chorus.”'], c: 'Nyanyikan sendiri sambil menepuk meja. Lalu cari dua barisnya di mesin pencari untuk memastikan bukan lirik lagu lain.'},
    {n: 'Satu perbaikan saja', w: 'Hasilnya sudah dekat, tetapi setiap perbaikan merusak bagian lain.', s: ['Prompt yang dipakai', 'Hasilnya, atau penjelasan tentang hasilnya'],
      p: `Ini prompt yang kupakai:
[tempel]

Ini hasilnya: [lampirkan, atau jelaskan yang terlihat dan terdengar]
Yang kuinginkan: [satu kalimat]

1. Sebutkan perbedaan terbesar antara hasil dan keinginanku.
2. Tunjukkan kata di prompt yang mungkin menyebabkannya, atau keterangan yang belum ada.
3. Tulis satu perintah perbaikan yang pendek. Sertakan apa saja yang harus tetap sama.
4. Tulis juga prompt awal yang sudah diperbaiki, untuk dipakai kalau aku mulai dari awal.

Perbaiki satu hal dulu. Jangan menulis ulang semuanya.`,
      l: ['“Kalau cara ini gagal dua kali, apa yang sebaiknya kuedit manual?”'], c: 'Bagian yang tadinya sudah benar. Bandingkan hasil lama dan baru berdampingan.'},
    {n: 'Paket satu produk', w: 'Kamu perlu foto, video, dan lagu yang terasa berasal dari usaha yang sama.', s: ['Foto asli barang', 'Data barang yang benar', 'Tempat jualan'],
      p: `Barang: [nama, bahan, ukuran, warna, harga]
Pembeli: [siapa, kapan mereka memakainya]
Dijual di: [tempat]

Tulis “Catatan tetap” paling banyak enam baris: warna, cahaya, suasana, yang selalu ada, dan yang tidak pernah ada.

Lalu tulis empat prompt yang memakai catatan itu:
1. Foto utama 1:1, dimulai dari foto asli. Bentuk, warna, dan label tidak boleh berubah.
2. Foto suasana 9:16 dengan ruang kosong di atas untuk tulisan.
3. Video 8 detik yang dimulai dari foto nomor 2. Satu gerakan kecil, satu gerak kamera, tanpa musik.
4. Musik latar 30 detik tanpa vokal.

Jangan menambahkan khasiat, penghargaan, atau testimoni yang tidak kutulis.
Akhiri dengan daftar hal yang harus kucocokkan dengan barang asli.`,
      l: ['“Buat versi untuk [hari raya] dengan mengubah satu baris di catatan tetap.”'], c: 'Barang di layar harus sama dengan yang diterima pembeli. Baca juga <a href="#media-izin">Boleh dipakai jualan?</a>'},
  ],
});
