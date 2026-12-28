babResep({
  id: 'resep-freelance', nama: 'Prompt freelancer',
  judul: 'Enam resep untuk freelancer', teks: 'Klien tidak membeli teks buatan AI, karena mereka bisa membuatnya sendiri. Mereka membeli orang yang memahami masalahnya dan bertanggung jawab atas hasilnya.',
  resep: [
    {n: 'Merumuskan jasa', w: 'Bisa banyak hal, tetapi klien tidak tahu harus membayarmu untuk apa.', s: ['Pekerjaan yang pernah selesai', 'Orang yang mudah kamu hubungi'],
      p: `Yang pernah saya kerjakan dan hasilnya: (…)
Orang yang bisa saya hubungi minggu ini: (pemilik klinik gigi, 2 toko bangunan, …)

Bantu merumuskan satu jasa yang mudah dibeli.
1. Usulkan 4 masalah nyata milik orang di daftar itu yang bisa saya selesaikan dalam seminggu
2. Untuk tiap masalah: kerugian mereka saat ini, hasil akhir yang bisa dilihat, dan kenapa mereka tidak cukup memakai AI sendiri
3. Pilih satu. Tulis: “Saya membantu (siapa) mendapatkan (hasil) dalam (waktu)”
4. Buat 5 pertanyaan wawancara untuk memastikan masalahnya nyata, tanpa menawarkan jasa`,
      l: ['Hubungi 5 orang, lalu tempel catatannya dan minta rumusannya diperbaiki.'], c: 'Jangan menjanjikan hasil yang belum pernah kamu capai.'},
    {n: 'Proposal untuk klien', w: 'Melamar puluhan proyek tanpa balasan.', s: ['Teks lowongan', 'Satu bukti kerja yang paling mirip'],
      p: `<lowongan>(…)</lowongan>
<bukti_saya>(proyek serupa, hasilnya, tautan)</bukti_saya>

Sebelum menulis:
- Apa masalah sebenarnya di balik lowongan ini? Kutip petunjuknya
- Apakah saya cocok? Katakan terus terang kalau tidak

Lalu tulis proposal paling banyak 130 kata:
1. Kalimat pertama menyebut masalah mereka dengan spesifik
2. Satu bukti yang relevan
3. Dua langkah awal yang akan saya kerjakan
4. Satu pertanyaan cerdas yang mudah dijawab

Tanpa “saya sangat tertarik”, tanpa daftar keahlian.`,
      l: ['Catat proposal yang dibalas. Setelah 20 kiriman, minta pola perbedaannya.'], c: 'Lima proposal yang dipikirkan lebih baik daripada lima puluh salinan. Pastikan buktinya benar.'},
    {n: 'Portofolio tanpa klien', w: 'Baru mulai dan belum punya contoh kerja.', s: ['Satu usaha atau masalah nyata di sekitarmu'],
      p: `Saya ingin membuat contoh kerja sebagai (penulis halaman produk). Belum punya klien.

Usulkan 3 proyek latihan memakai masalah nyata yang bisa saya amati langsung. Untuk yang terbaik, susun:
- Brief seperti dari klien sungguhan, termasuk batasannya
- Kriteria penilaian agar saya bisa menilai hasil sendiri
- Kerangka studi kasus: masalah, pilihan yang dipertimbangkan, keputusan, hasil, yang akan saya ubah

Tandai jelas bahwa ini proyek latihan. Jangan membuat nama klien, testimoni, atau angka hasil.`,
      l: ['Setelah kamu mengerjakannya sendiri: “Kritik hasil ini seperti direktur kreatif yang sibuk.”'], c: 'Setiap studi kasus menyebutkan mana yang latihan dan mana yang dipesan klien.'},
    {n: 'Menentukan tarif', w: 'Takut kemahalan, akhirnya selalu kemurahan.', s: ['Kebutuhan bulanan', 'Jam yang benar-benar bisa ditagih'],
      p: `Bantu saya menghitung tarif. Tampilkan rumusnya.

Kebutuhan sebulan: Rp(…)
Biaya kerja: Rp(internet, alat, langganan)
Perkiraan pajak dan dana cadangan: (…)%
Jam kerja sebulan: (120). Yang bisa ditagih ke klien: (60)%

1. Tarif minimum per jam
2. Harga proyek untuk (halaman produk, 12 jam) dengan cadangan revisi 20%
3. Tiga paket: hanya inti, inti dengan pendampingan, dan langganan bulanan. Isinya harus berbeda
4. Kalimat menjawab “kok mahal, kan bisa pakai AI?” dengan jujur dan tenang`,
      l: ['“Klien hanya punya setengah anggaran. Bagian mana yang bisa dikurangi?”'], c: 'Catat jam nyata di tiga proyek pertama, lalu hitung ulang.'},
    {n: 'Brief dan kesepakatan', w: 'Revisi tidak pernah selesai karena permintaannya berubah terus.', s: ['Percakapan dengan klien, data pribadi disamarkan'],
      p: `<percakapan>(…)</percakapan>

Ubah menjadi ringkasan kesepakatan satu halaman:
- Tujuan dan ukuran keberhasilan
- Yang dikerjakan dan yang tidak termasuk
- Bahan dari klien dan tenggatnya
- Jadwal, jumlah revisi, dan biaya di luar itu
- Uang muka, pelunasan, dan kapan hak pakai berpindah
- Bagaimana AI dipakai dalam pekerjaan ini dan data apa yang tidak akan dimasukkan

Tandai yang belum disepakati sebagai pertanyaan. Jangan mengisinya sendiri.
Lalu tulis pesan pengantar 3 kalimat untuk meminta persetujuan tertulis.`,
      l: ['“Klien meminta tambahan ini. Termasuk kesepakatan atau tidak? Tulis balasannya.”'], c: 'Untuk nilai besar, minta ahli hukum memeriksa kontraknya.'},
    {n: 'Jasa merapikan kerja dengan AI', w: 'Membantu usaha kecil memakai AI untuk satu pekerjaan yang menyita waktu.', s: ['Satu proses nyata milik klien', 'Contoh bahan dan hasilnya, disamarkan'],
      p: `Klien saya (klinik gigi) menghabiskan (2 jam sehari) untuk (menjawab pertanyaan jadwal di WhatsApp).
Contoh pertanyaan: (…)
Aturan mereka: (…)

Rancang bantuan paling sederhana yang bisa dipakai staf besok, tanpa membuat aplikasi.
1. Alur kerja sekarang dan bagian yang paling boros
2. Bagian mana yang dibantu AI, dan mana yang wajib ditangani orang
3. Prompt atau instruksi Project untuk staf
4. 10 kasus uji, termasuk pasien darurat dan pertanyaan yang tidak ada jawabannya
5. Cara mengukur waktu sebelum dan sesudah selama dua minggu

Sebutkan data yang tidak boleh dimasukkan.`,
      l: ['Pakai lembar uji di bab Uji promptmu untuk menunjukkan hasilnya ke klien.'], c: 'Izin klien atas datanya. Laporkan hasil ukur apa adanya, termasuk kalau tidak menghemat waktu.'},
  ],
});
