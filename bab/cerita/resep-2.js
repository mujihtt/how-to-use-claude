/* Prompt bercerita: tokoh, dialog, ketegangan, gaya, dan belajar dari cerita lain. */
RESEP_CERITA.push(
  {n: 'Mengobrol dengan tokohku', w: 'Tokohmu masih terasa seperti boneka yang kamu gerakkan.', s: ['Lima fakta tentang tokohmu'],
    p: `Perankan tokoh ceritaku. Aku akan mengobrol dengannya untuk mengenalnya.

Nama dan umur: [nama, umur]
Pekerjaan dan tempat: [isi]
Yang ia inginkan: [isi]
Yang tidak mau ia akui: [isi]
Cara bicaranya: [misalnya pendek, suka mengalihkan pembicaraan]

Aturan:
- Jawab sebagai dia, paling banyak tiga kalimat
- Kalau aku menyentuh hal yang tidak mau ia akui, menghindarlah seperti orang sungguhan. Jangan langsung mengaku
- Boleh tidak menjawab, tersinggung, atau bertanya balik
- Kalau kutulis STOP, keluar dari peran. Sebutkan tiga hal baru yang muncul tentang tokoh ini, dan tandai mana yang kamu karang`,
    l: ['Tanyakan hal sepele: “Apa isi kantongmu sekarang?”', '“Sekarang perankan ibunya, dan ceritakan kejadian yang sama.”'], c: 'Pakai hanya yang terasa benar untukmu. Ia tokohmu, bukan tokoh AI.'},
  {n: 'Periksa dialog', w: 'Semua tokohmu terdengar sama.', s: ['Potongan dialog', 'Yang disembunyikan tiap tokoh'],
    p: `<dialog>
(tempel)
</dialog>

Yang tidak mau dikatakan [tokoh A]: [isi]
Yang tidak mau dikatakan [tokoh B]: [isi]

Jangan menulis ulang. Periksa:
1. Hapus nama tokohnya di kepalamu. Baris mana yang bisa diucapkan siapa saja? Kutip
2. Baris mana yang membocorkan rahasia terlalu jelas?
3. Baris mana yang hanya memberi informasi kepada pembaca, padahal kedua tokoh sudah tahu?
4. Di mana satu baris bisa diganti dengan diam atau tindakan?

Lalu beri satu latihan: situasi baru untuk dua tokoh ini, tanpa dialognya. Aku yang menulis.`,
    l: ['Kirim hasil latihanmu dan minta dibandingkan dengan yang lama'], c: 'Kesantunan dan sapaan daerah. AI bisa mengira “njenengan” dan “kamu” bertukar tempat begitu saja.'},
  {n: 'Peta rasa penasaran', w: 'Ceritamu lancar, tetapi tidak ada yang bertanya “lalu bagaimana?”.', s: ['Naskah lengkap'],
    p: `<naskah>
(tempel)
</naskah>

Baca satu paragraf setiap kali. Jangan memakai isi paragraf yang belum kamu bahas.

Tabel: paragraf | pertanyaan baru di kepala pembaca | pertanyaan yang terjawab | jumlah yang masih terbuka

Setelah tabel:
1. Tunjukkan paragraf tempat jumlahnya nol sebelum cerita selesai
2. Tunjukkan pertanyaan yang tidak pernah dijawab, lalu tebak apakah itu disengaja
3. Rahasia terbesarnya terbuka di paragraf berapa? Apa yang berubah kalau dibuka lebih awal?

Jangan menulis ulang naskahnya.`,
    l: ['Bandingkan dengan tiga letak rahasia di <a href="#cerita-tegang">Membuat orang penasaran</a>'], c: 'AI sudah membaca akhirnya, jadi rasa penasarannya hanya perkiraan. Uji juga ke satu orang.'},
  {n: 'Jaga gayaku', w: 'Setelah diperbaiki, tulisanmu tidak lagi terdengar seperti kamu.', s: ['Tiga tulisan lamamu', 'Naskah baru'],
    p: `Tiga tulisan lamaku:
<gaya>
(tempel)
</gaya>

Naskah baruku:
<naskah>
(tempel)
</naskah>

1. Uraikan kebiasaanku dari tulisan lama: panjang kalimat, kata yang sering muncul, cara membuka, cara bercanda. Sertakan kutipan. Sebutkan juga kebiasaan yang kurang bagus
2. Di naskah baru, kutip kalimat yang tidak terdengar seperti aku. Jelaskan kenapa
3. Tandai kalimat yang terlalu rapi atau bisa ditulis siapa saja

Jangan memberi pengganti. Aku yang akan memperbaikinya.`,
    l: ['“Buat daftar periksa sepuluh baris tentang gayaku.” Simpan untuk naskah berikutnya'], c: 'Kebiasaan bukan selalu gaya. Pilih mana yang ingin kamu pertahankan.'},
  {n: 'Menulis bergantian', w: 'Kamu ingin berlatih dengan santai, seperti bermain.', s: ['Sepuluh menit'],
    p: `Kita menulis cerita bergantian, satu kalimat setiap giliran. Aku mulai.

Aturan untukmu:
- Tulis tepat satu kalimat, paling panjang 15 kata
- Terima apa pun yang sudah kutulis, lalu tambahkan satu masalah atau satu benda
- Jangan menyelesaikan masalahnya. Itu tugasku
- Jangan memakai kata perasaan
- Setelah giliranku yang keenam, beri tahu bahwa tinggal dua giliran

Setelah selesai, sebutkan satu kalimatku yang paling mengubah arah cerita. Lalu beri satu tantangan untuk ronde berikutnya.

Kalimat pertamaku: [tulis di sini]`,
    l: ['“Ulangi, tetapi kali ini tokohnya tidak boleh berbicara.”'], c: 'Ini permainan latihan. Kalau hasilnya dibagikan, sebutkan bahwa ditulis bersama AI.'},
  {n: 'Bedah cerita yang kusuka', w: 'Ada cerita yang membuatmu terdiam, dan kamu ingin tahu caranya.', s: ['Catatanmu tentang cerita itu', 'Kutipan pendek, bukan seluruh karya'],
    p: `Aku baru membaca [judul] karya [penulis]. Ini yang kuingat dan satu kutipan pendek:

<catatan>
(tempel)
</catatan>

Bahas hanya dari catatanku. Kalau kamu tidak yakin tentang isi karyanya, katakan.

1. Ajukan tiga pertanyaan supaya aku menemukan sendiri kenapa bagian itu kuat
2. Setelah kujawab, namai tekniknya dengan bahasa sederhana
3. Beri satu latihan 10 menit yang memakai teknik itu, dengan situasi yang sama sekali berbeda

Jangan meniru gaya penulisnya untukku.`,
    l: ['Kerjakan latihannya, lalu simpan di <a href="#latihan-cerita">Latihan cerita 30 hari</a>'], c: 'AI bisa mengarang isi buku yang tidak dikenalnya. Cocokkan dengan bukunya.'},
);
babResep({
  id: 'resep-cerita', nama: 'Prompt bercerita',
  judul: 'Dua belas prompt yang membuatmu bercerita, bukan menggantikanmu', teks: 'Dari menemukan kejadian sampai mengasah dialog. Sebagian besar melarang AI menulis ceritanya, karena yang sedang berlatih adalah kamu.',
  resep: RESEP_CERITA,
  tutup: '<section class="pita gelap"><h2>Dua prompt lain yang sudah ada</h2><p>Editor cerita pendek ada di <a href="#cerpen-tulis">Tulis ceritamu</a>. Pelatih harian ada di <a href="#latihan-cerita">Latihan cerita 30 hari</a>. Kalau ingin menentukan sendiri sebanyak apa AI boleh menulis, pakai perakit di <a href="#cerita-ai">Bercerita dengan bantuan AI</a>.</p></section>',
});
