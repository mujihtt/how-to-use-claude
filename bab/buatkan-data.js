/* Cara meminta AI menulis prompt. b(ide) menghasilkan permintaan yang siap dikirim. */
const SYARAT_PROMPT = `Prompt yang kamu tulis harus:
- bisa dipakai di obrolan baru tanpa penjelasan tambahan
- memuat tugas, tujuan, pembaca, bahan, format, dan syarat yang bisa dicek, sejauh relevan
- menandai data yang belum ada dengan (ISI: …). Jangan mengarang data saya
- sependek mungkin. Buang kalimat yang tidak mengubah hasil

Tulis promptnya dalam satu blok yang mudah disalin. Di bawahnya, sebutkan paling banyak 3 anggapan yang kamu buat.`;

const CARA_BUATKAN = [
  {n: 'Wawancarai saya dulu', k: 'Paling disarankan bila kebutuhanmu masih kabur. AI menggali dulu, baru menulis.', c: 'caption jualan sambal buatan ibu, pembelinya anak kos, jangan terdengar seperti iklan',
    b: x => `Saya ingin dibuatkan prompt untuk kebutuhan ini:
<kebutuhan>
${x}
</kebutuhan>

Jangan kerjakan tugasnya dan jangan tulis promptnya dulu.
Ajukan paling banyak 5 pertanyaan yang jawabannya paling mengubah hasil. Beri nomor, dan beri contoh jawaban singkat di tiap pertanyaan supaya mudah saya isi.

Setelah saya menjawab, barulah tulis promptnya.
${SYARAT_PROMPT}`},
  {n: 'Langsung buatkan', k: 'Cepat, untuk kebutuhan yang sudah jelas. Periksa anggapan yang dibuat AI.', c: 'meringkas laporan keuangan bulanan jadi satu halaman untuk rapat pengurus koperasi yang bukan orang akuntansi',
    b: x => `Tulis prompt untuk kebutuhan ini. Jangan kerjakan tugasnya, cukup promptnya.
<kebutuhan>
${x}
</kebutuhan>

${SYARAT_PROMPT}`},
  {n: 'Perbaiki prompt lama', k: 'Tempel prompt yang hasilnya mengecewakan. Ceritakan juga hasilnya salah di mana.', c: 'Prompt: "Buatkan artikel menarik tentang tanaman hias." Hasilnya terlalu umum, panjang, dan tidak cocok untuk pemula yang tinggal di apartemen.',
    b: x => `Prompt saya dan masalah pada hasilnya ada di sini:
<prompt_dan_masalah>
${x}
</prompt_dan_masalah>

Jangan kerjakan tugasnya.
1. Jelaskan bagian mana yang menyebabkan tiap masalah. Kutip kata-katanya
2. Tulis versi perbaikan dengan perubahan sesedikit mungkin
3. Untuk tiap perubahan, sebutkan masalah yang diatasinya

${SYARAT_PROMPT}`},
  {n: 'Tiru dari contoh hasil', k: 'Kamu punya hasil yang bagus dan ingin mengulanginya. AI menebak prompt di baliknya.', c: '(tempel satu atau dua contoh hasil yang kamu suka)',
    b: x => `Saya suka hasil seperti ini dan ingin mendapatkannya lagi untuk topik lain:
<contoh_hasil>
${x}
</contoh_hasil>

1. Sebutkan ciri yang membuatnya berhasil: susunan, panjang, nada, pilihan kata, dan yang sengaja tidak dilakukan. Kutip buktinya
2. Tulis prompt yang menghasilkan ciri itu untuk topik apa pun. Pakai (ISI: topik) dan penanda lain yang perlu
3. Jangan menyalin isi contohnya ke dalam prompt sebagai fakta

${SYARAT_PROMPT}`},
  {n: 'Jadikan templat', k: 'Untuk pekerjaan yang berulang setiap minggu. Bagian yang berubah dijadikan isian.', c: 'membalas ulasan pelanggan warung kopi, baik yang memuji maupun yang mengeluh',
    b: x => `Saya mengerjakan ini berulang kali dengan bahan yang berbeda:
<pekerjaan>
${x}
</pekerjaan>

Tulis satu templat prompt yang bisa dipakai setiap kali.
- Pisahkan bagian yang selalu sama dari bagian yang berubah. Taruh yang sama di depan
- Bagian yang berubah ditulis (ISI: …), paling banyak 4
- Tulis apa yang harus dilakukan bila bahannya kurang atau kasusnya tidak biasa
- Setelah templat, beri 3 kasus uji: biasa, aneh, dan bahan yang tidak lengkap

${SYARAT_PROMPT}`},
  {n: 'Untuk AI gambar atau video', k: 'Claude menulis promptnya, lalu kamu tempel ke alat pembuat gambar atau video.', c: 'foto produk sambal botol di meja kayu dapur rumah, suasana pagi, untuk unggahan Instagram',
    b: x => `Tulis prompt untuk alat pembuat gambar atau video (ISI: nama alat dan versinya).
<yang_saya_bayangkan>
${x}
</yang_saya_bayangkan>

Tanyakan dulu hal penting yang belum jelas, paling banyak 3.
Lalu tulis satu prompt yang menyebutkan: subjek, tindakan, tempat, cahaya, sudut kamera, gaya, warna, dan rasio gambar. Untuk video, tambahkan gerakan kamera dan durasi.

- Pakai ciri yang terlihat, bukan kata seperti “indah” atau “epik”
- Beri 2 variasi yang masing-masing mengubah satu hal saja
- Jangan memakai nama seniman yang masih hidup atau wajah orang nyata
- Bila kamu tidak yakin dengan format khusus alat itu, katakan. Jangan mengarang parameternya`},
];
