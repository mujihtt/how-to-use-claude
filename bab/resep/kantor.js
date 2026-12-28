babResep({
  id: 'resep-kantor', nama: 'Prompt kerja kantor',
  judul: 'Enam resep untuk pekerjaan kantor', teks: 'Rapat, laporan, surat, dan perbandingan dokumen. Pastikan dulu aturan perusahaanmu membolehkan dokumennya masuk ke AI.',
  resep: [
    {n: 'Notulen jadi tindakan', w: 'Rapat selesai, tetapi tidak jelas siapa mengerjakan apa.', s: ['Transkrip atau catatan kasar', 'Daftar peserta'],
      p: `<transkrip>
(tempel)
</transkrip>

Ubah menjadi catatan rapat satu halaman untuk orang yang tidak hadir.

1. Keputusan: hanya yang benar-benar disepakati, sertakan kutipan singkatnya
2. Tugas: siapa | apa | tenggat. Bila orang atau tenggatnya tidak disebut, tulis “belum ditentukan”
3. Yang masih diperdebatkan dan posisi tiap pihak
4. Tiga pertanyaan yang harus dijawab sebelum rapat berikutnya

Jangan menyimpulkan persetujuan dari diamnya seseorang.`,
      l: ['“Tulis pesan tindak lanjut untuk tiap orang, dua kalimat.”', 'Minta dibandingkan dengan notulen sebelumnya: tugas mana yang macet?'], c: 'Nama penanggung jawab dan tenggat. Transkrip otomatis sering salah mengenali nama.'},
    {n: 'Laporan mingguan', w: 'Setiap Jumat habis satu jam untuk merangkai catatan yang berserakan.', s: ['Catatan harian mentah', 'Laporan lama yang disukai atasan'],
      p: `<contoh_laporan>
(laporan lama yang bagus)
</contoh_laporan>

<catatan_minggu_ini>
(tempel apa adanya)
</catatan_minggu_ini>

Tulis laporan mingguan untuk (kepala divisi) yang membacanya di ponsel selama satu menit.
Mulai dari hal yang butuh keputusannya. Lalu hasil, hambatan, rencana.
Ikuti panjang dan nada contoh. Ubah daftar kegiatan menjadi hasil: apa yang sekarang berbeda?

Di luar laporan, sebutkan angka atau bukti yang sebaiknya saya tambahkan.`,
      l: ['Simpan contoh dan instruksinya di Project. Minggu depan cukup tempel catatan.', 'Bila formatnya sudah tetap, jadikan Skill.'], c: 'Jangan sampai kemajuan terdengar lebih besar daripada kenyataannya.'},
    {n: 'Surat resmi', w: 'Undangan, permohonan, atau balasan dinas yang harus baku.', s: ['Contoh surat dari instansimu', 'Nomor, tanggal, dan pihak terkait'],
      p: `<contoh_surat>
(surat instansi yang formatnya benar)
</contoh_surat>

Tulis surat (permohonan peminjaman aula) dengan susunan dan kebakuan seperti contoh.

Dari: (…)  Kepada: (…)
Keperluan: (…)  Waktu: (…)
Yang diminta: (…)

Bahasa Indonesia baku, kalimat pendek, tanpa basa-basi berlebihan.
Tandai (ISI) untuk nomor surat dan data yang belum saya berikan.
Setelah surat, sebutkan informasi yang biasanya ditanyakan penerima tetapi belum ada.`,
      l: ['“Buat versi lebih tegas untuk pengingat kedua.”'], c: 'Nama, gelar, jabatan, dasar hukum, dan tanggal. Jangan pernah memakai nomor peraturan dari AI tanpa membuka teks resminya.'},
    {n: 'Bandingkan penawaran', w: 'Tiga vendor, tiga format, sulit disandingkan.', s: ['Semua dokumen penawaran', 'Kriteria yang paling penting bagimu'],
      p: `<vendor_a>(…)</vendor_a>
<vendor_b>(…)</vendor_b>
<vendor_c>(…)</vendor_c>

Saya harus memilih satu untuk (layanan kebersihan kantor 12 bulan).
Urutan kepentingan: (keandalan, total biaya setahun, fleksibilitas).

1. Tabel perbandingan. Tiap sel menyertakan halaman sumber. Yang tidak disebut ditulis “tidak disebut”
2. Samakan dasar hitungnya: total setahun termasuk pajak dan biaya tambahan
3. Klausul yang merugikan pembeli, dengan kutipan
4. Rekomendasi, dan pertanyaan untuk tiap vendor sebelum tanda tangan`,
      l: ['“Anggap saya memilih B. Apa yang paling mungkin saya sesali enam bulan lagi?”'], c: 'Total biaya dan kutipan klausul. Hapus harga rahasia bila perjanjian melarang membagikannya.'},
    {n: 'Rumus spreadsheet', w: 'Kamu tahu hasil yang diinginkan, tetapi tidak tahu rumusnya.', s: ['Nama kolom dan 5 baris contoh', 'Versi aplikasinya'],
      p: `Saya memakai (Google Sheets, format angka Indonesia).

Kolom: A tanggal, B cabang, C produk, D jumlah, E harga
Contoh 5 baris:
(tempel, data disamarkan)

Saya ingin: total penjualan per cabang untuk bulan yang saya ketik di sel H1.

Berikan rumus siap tempel, sel tempat menaruhnya, dan penjelasan tiap bagian dalam satu kalimat.
Lalu beri 2 kasus uji: bulan tanpa data dan sel harga kosong, beserta hasil yang seharusnya muncul.`,
      l: ['Tempel pesan kesalahan persis seperti yang muncul.', '“Ubah supaya tetap benar saat baris bertambah.”'], c: 'Uji pada data kecil yang jawabannya sudah kamu ketahui. Perhatikan pemisah titik koma atau koma.'},
    {n: 'Siapkan presentasi', w: 'Bahannya banyak, waktunya sepuluh menit.', s: ['Dokumen bahan', 'Siapa yang hadir dan apa keputusannya'],
      p: `<bahan>
(tempel)
</bahan>

Saya presentasi 10 menit kepada (direksi) supaya mereka (menyetujui anggaran tahap dua).
Yang mereka khawatirkan: (biaya dan keterlambatan tahap satu).

Jangan buat slide dulu. Berikan:
1. Satu kalimat yang harus mereka ingat
2. Alur paling banyak 7 slide. Judul tiap slide adalah kesimpulan, bukan topik
3. Untuk tiap slide: bukti dari bahan dan bentuk gambarnya
4. Lima pertanyaan tersulit yang mungkin muncul, beserta jawaban jujurnya`,
      l: ['Setelah alurnya disetujui, minta isi slide.', 'Berlatih: “Jadilah direktur keuangan dan ajukan pertanyaan satu per satu.”'], c: 'Setiap angka di slide ada di bahan. Coba sampaikan dengan suara keras dan hitung waktunya.'},
  ],
});
