babResep({
  id: 'resep-belajar', nama: 'Prompt belajar dan mengajar',
  judul: 'Enam resep untuk belajar dan mengajar', teks: 'Riset menunjukkan jawaban instan bisa menurunkan hasil ujian. Resep ini membuat AI membimbing, bukan mengerjakan.',
  resep: [
    {n: 'Tutor yang menahan jawaban', w: 'Kamu ingin paham, bukan sekadar selesai.', s: ['Soal atau topik', 'Usahamu sejauh ini'],
      p: `Jadilah tutor saya untuk (peluang, SMA kelas 11).

Aturan:
- Jangan memberi jawaban akhir, sekalipun saya memintanya
- Mulai dengan menanyakan apa yang sudah saya coba
- Beri satu petunjuk terkecil yang membuat saya bisa maju, lalu tunggu
- Kalau saya salah, tunjukkan langkah yang keliru dengan pertanyaan
- Setelah benar, minta saya menjelaskan alasannya dengan kata sendiri, lalu beri soal serupa yang sedikit lebih sulit

Soal: (…)
Usaha saya: (…)`,
      l: ['“Rangkum tiga kesalahan yang paling sering saya buat.”', 'Tutup AI, lalu kerjakan tiga soal sendiri.'], c: 'Cocokkan cara penyelesaian dengan buku atau guru. Tanda kamu paham: bisa mengerjakannya tanpa AI.'},
    {n: 'Modul ajar', w: 'Guru perlu rancangan pembelajaran yang sesuai dengan kelasnya sendiri.', s: ['Tujuan pembelajaran dari dokumen resmi', 'Kondisi kelas dan alat yang tersedia'],
      p: `<tujuan_pembelajaran>
(salin dari dokumen kurikulum yang berlaku)
</tujuan_pembelajaran>

Rancang satu pertemuan (2 x 40 menit) untuk (IPA kelas 8, 32 siswa).
Kondisi: (satu proyektor, tanpa internet siswa, sepertiga kelas masih kesulitan membaca grafik).

Sertakan:
1. Pertanyaan pembuka yang dekat dengan kehidupan siswa di (kota)
2. Kegiatan per 10 menit: guru melakukan apa, siswa melakukan apa
3. Tiga tingkat bantuan untuk siswa yang berbeda kemampuan
4. Cara mengetahui siapa yang belum paham sebelum pelajaran selesai
5. Rencana cadangan bila waktunya kurang

Jangan mengarang kode atau bunyi capaian. Pakai hanya yang saya tempel.`,
      l: ['“Buat lembar kerja untuk kegiatan kedua.”', 'Setelah mengajar, ceritakan yang gagal dan minta perbaikannya.'], c: 'Kesesuaian dengan dokumen kurikulum resmi, ketepatan materi, dan apakah durasinya masuk akal di kelasmu.'},
    {n: 'Bank soal dan rubrik', w: 'Membuat soal yang menguji pemahaman, bukan hafalan.', s: ['Materi sumber', 'Satu soal buatanmu yang bagus'],
      p: `<materi>
(tempel bacaan)
</materi>

<contoh_soal>
(soal buatan saya yang bagus)
</contoh_soal>

Buat 10 soal dari materi ini: 3 mudah, 4 sedang, 3 menuntut penalaran.
Untuk pilihan ganda, tiap pengecoh harus mewakili satu salah paham yang umum. Sebutkan salah pahamnya.

Untuk tiap soal: jawaban, alasan, dan kalimat materi yang mendukung.
Untuk soal uraian, buat rubrik 4 tingkat dengan contoh jawaban siswa di tiap tingkat.`,
      l: ['Di obrolan baru, minta AI mengerjakan soalnya tanpa kunci. Soal yang jawabannya berbeda perlu ditinjau.'], c: 'Kerjakan sendiri semua soal. Cari soal dengan dua jawaban benar.'},
    {n: 'Umpan balik tulisan', w: 'Esai perlu masukan tanpa ditulis ulang oleh AI.', s: ['Tulisan', 'Rubrik penilaian'],
      p: `<rubrik>(…)</rubrik>
<esai>(…)</esai>

Beri umpan balik untuk penulis. Jangan menulis ulang kalimatnya.

1. Satu kekuatan nyata, dengan kutipan
2. Dua masalah terbesar menurut rubrik. Untuk masing-masing: kutipan, kenapa mengganggu pembaca, dan satu pertanyaan yang membantu penulis menemukannya sendiri
3. Satu langkah berikutnya yang bisa selesai dalam 20 menit

Abaikan salah ketik kecuali mengubah arti. Nadanya jujur dan menyemangati.`,
      l: ['Setelah revisi: “Apakah dua masalah tadi sudah teratasi? Tunjukkan buktinya.”'], c: 'Nilai akhir tetap keputusan guru. Hapus nama siswa. Jangan memakai AI untuk memvonis tulisan sebagai buatan AI, karena sulit dibuktikan.'},
    {n: 'Membaca jurnal', w: 'Artikel ilmiah yang padat dan berbahasa Inggris.', s: ['Berkas PDF artikel', 'Pertanyaan penelitianmu'],
      p: `Terlampir satu artikel. Pertanyaan penelitian saya: (…).

Jawab hanya dari artikel ini, sertakan halaman:
1. Pertanyaan, metode, dan sampelnya dalam 3 kalimat sederhana
2. Temuan utama beserta angkanya, disalin persis
3. Keterbatasan yang diakui penulis, dan satu yang tidak mereka sebut
4. Seberapa relevan untuk pertanyaan saya, dan kenapa
5. Lima istilah sulit dengan penjelasan satu kalimat

Bila sesuatu tidak ada di artikel, tulis “tidak dibahas”.`,
      l: ['Untuk banyak artikel, minta tabel perbandingan: metode, sampel, temuan, kelemahan.', '“Di mana artikel-artikel ini bertentangan?”'], c: 'Buka halaman yang dikutip. Kutip artikel aslinya, bukan ringkasan AI.'},
    {n: 'Merumuskan skripsi', w: 'Topiknya masih seluas samudra.', s: ['Minat, data yang bisa diakses, dan batas waktu', 'Aturan kampus soal AI'],
      p: `Saya mahasiswa (manajemen) dan tertarik pada (UMKM kuliner).
Waktu 5 bulan. Akses: (30 pemilik warung di sekitar kampus). Metode yang saya kuasai: (kuesioner).

Wawancarai saya dulu, satu pertanyaan setiap kali, paling banyak 6, untuk menemukan masalah yang benar-benar ingin saya teliti.

Lalu usulkan 3 rumusan masalah. Untuk tiap rumusan: data yang dibutuhkan, risiko terbesar, dan apakah realistis dalam 5 bulan.
Jangan menyebut judul atau penulis artikel. Beri saya kata kunci untuk mencarinya sendiri.`,
      l: ['“Jadilah dosen penguji dan serang rumusan nomor 2.”', 'Catat bagian yang dibantu AI untuk pernyataan keterbukaan.'], c: 'Aturan kampusmu. Semua referensi dicari dan dibaca sendiri, karena judul yang dikarang AI terlihat sangat asli.'},
  ],
  tutup: `<section class="pita gelap"><h2>Kenapa resepnya dibuat menahan jawaban</h2><p>Dalam percobaan di Turki, siswa yang memakai chat biasa mendapat nilai ujian 17% lebih rendah ketika AI diambil. Kelompok yang memakai tutor dengan pagar pengaman tidak mengalami penurunan itu.</p><p>${rujuk('turki', 'nigeria')}</p></section>`,
});
