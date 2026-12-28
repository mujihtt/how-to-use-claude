{
  const RISET = [
    ['+15%', 'Layanan pelanggan', '5.172 agen layanan pelanggan mendapat saran jawaban dari AI. Percakapan yang selesai per jam naik rata-rata 15%. Versi awal riset ini mencatat kenaikan 34% untuk pekerja baru dan hampir tidak ada untuk yang ahli.', 'AI menyebarkan cara kerja orang terbaik. Kumpulkan contoh jawaban terbaikmu, lalu jadikan bahan prompt.', ['cs']],
    ['−40% waktu', 'Menulis dokumen kerja', '453 profesional mengerjakan tugas menulis. Kelompok yang memakai ChatGPT selesai 40% lebih cepat, dan mutunya dinilai 18% lebih baik oleh penilai independen.', 'Penelitinya mengingatkan: tugas itu tidak menuntut ketepatan fakta. Di pekerjaan nyata, sisakan waktu untuk memeriksa.', ['tulis']],
    ['Rata-rata nol', 'Usaha kecil', '640 pengusaha kecil di Kenya mendapat asisten AI lewat WhatsApp selama lima bulan. Rata-rata tidak ada kenaikan. Usaha yang sudah kuat mungkin naik lebih dari 15%, sedangkan yang lemah turun hampir 10%.', 'Bedanya bukan pada mutu pertanyaan, melainkan saran mana yang dipilih dan cara menjalankannya. Uji saran AI dalam skala kecil.', ['kenya']],
    ['−17% nilai', 'Belajar tanpa pagar', 'Hampir 1.000 siswa SMA di Turki berlatih matematika. Dengan chat biasa, nilai latihan naik 48%, tetapi nilai ujian tanpa AI turun 17%. Versi tutor yang menahan jawaban menaikkan latihan 127% tanpa penurunan nilai ujian.', 'Minta petunjuk, bukan jawaban. Resepnya ada di bab Prompt belajar dan mengajar.', ['turki']],
    ['+0,3 SD', 'Belajar dengan guru', 'Program enam minggu di Nigeria memasangkan siswa, AI, dan guru pendamping. Nilai tes naik sekitar 0,3 simpangan baku.', 'Yang bekerja adalah satu paket: prompt terstruktur, kurikulum, guru, dan teman belajar.', ['nigeria']],
    ['Berubah cepat', 'Programmer ahli', 'Awal 2025, 16 pengembang berpengalaman 19% lebih lambat dengan AI, padahal mereka merasa 20% lebih cepat. Data 2026 untuk peserta baru condong 4% lebih cepat, dengan rentang ketidakpastian −15% sampai +9%, dan METR menyebut data itu kurang andal.', 'Rasa cepat bukan ukuran. Catat waktu nyata dan perbarui pendapatmu ketika alatnya berubah.', ['metr1', 'metr2']],
  ];
  const USAHA = [
    ['6 jam → 30 menit', 'MVB Bank, Amerika Serikat', 'AI membaca berkas pinjaman dan mengambil angkanya. Hasil yang kurang meyakinkan diserahkan ke manusia.', 'Mulai dari satu dokumen yang bentuknya selalu sama. Tentukan kapan AI harus menyerah.', 'mvb'],
    ['99 → 11 jam', 'Bank pangan Montgomery County, Texas', 'Lembaga nirlaba memakai Claude untuk harga, perbandingan laporan, ucapan terima kasih, dan data. Lembur dua mingguan sopir dan gudang turun dari 99 menjadi 11 jam.', 'Tidak perlu tim teknologi. Lihat dulu data yang selama ini tidak sempat dibaca.', 'pangan'],
    ['±30%', 'Capitec, Afrika Selatan', 'AI merangkum alasan nasabah menelepon sebelum telepon tersambung. Waktu di pusat panggilan turun sekitar 30%.', 'Pakai AI untuk menyiapkan manusia, bukan menggantikan percakapannya.', 'capitec'],
    ['±60%', 'Solve Intelligence, bidang paten', 'Firma hukum memakainya untuk menyusun draf paten dan membandingkannya dengan penemuan lama. Efisiensi rata-rata dilaporkan sekitar 60%.', 'Perbandingan dokumen adalah tugas yang kuat, asalkan setiap klaim punya kutipan.', 'solve'],
    ['2 bulan → 5 menit', 'Bristol Myers Squibb, farmasi', 'Peneliti bertanya langsung pada 30 sampai 40 basis data rekam medis dan klaim lewat Claude.', 'Nilainya datang dari data yang tersambung, bukan dari prompt yang indah.', 'bms'],
    ['Jam → menit', 'Tim pemasaran Anthropic', 'Dua subagen membaca CSV berisi ratusan iklan, mencari yang lemah, dan menulis variasi baru sesuai batas huruf.', 'Pisahkan tugas mencari masalah dan menulis solusi. Beri batas yang bisa dihitung.', 'tim'],
  ];
  const baris = (a, j, t, l, s) => `<div class="temuan"><div><span class="angka">${a}</span><h3 style="margin-top:8px">${j}</h3></div><div><p>${t}</p>${rujuk(...[].concat(s))}</div><p><strong>Yang bisa ditiru:</strong> ${l}</p></div>`;
  bab({
    id: 'kasus', nama: 'Hasil terukur',
    html: () => pintu('AI sangat membantu, tetapi hanya di dalam batas kemampuannya',
      'Dalam percobaan pada 758 konsultan BCG, alat yang sama membuat kerja lebih baik di satu tugas dan lebih buruk di tugas lain. Batas itu tidak terlihat dari luar.',
      `<div class="dua" style="gap:14px"><div class="kertas" style="background:var(--kuning);color:#2a0d24"><h3>Tugas di dalam batas</h3><span class="angka" style="margin-top:18px">+12,2%</span>tugas selesai<span class="angka" style="margin-top:18px">±25%</span>lebih cepat</div>
       <div class="kertas"><h3>Tugas di luar batas</h3><span class="angka" style="margin-top:18px">−19 poin</span>peluang menjawab benar<p style="margin-top:18px">Analisisnya terdengar meyakinkan, jadi banyak yang mengikutinya ke kesimpulan yang salah.</p></div></div>
       <p style="margin-top:14px">${rujuk('bcg')}</p>`) + `
    <section class="pita"><h2>Riset dengan pembanding</h2><p>Hasil dengan AI dibandingkan dengan hasil tanpa AI. Ini bukti paling kuat di bab ini.</p>${RISET.map(r => baris(...r)).join('')}</section>
    <section class="pita lembut"><h2>Cerita dari perusahaan</h2><p>Angka berikut dilaporkan sendiri oleh perusahaan dan dimuat di situs Claude, jadi condong menampilkan keberhasilan. Ambil pola kerjanya, jangan jadikan angkanya janji.</p>${USAHA.map(r => baris(...r)).join('')}</section>
    <section class="pita"><h2>Di Indonesia</h2><div class="petak">
      <div><span class="angka">±105 juta</span><p>pengguna AI generatif, menurut pemberitaan atas laporan e-Conomy SEA 2026.</p>${rujuk('sea')}</div>
      <div><span class="angka">40%</span><p>bisnis disebut sudah memakai AI dalam studi AWS 2026, dan 38% untuk UMKM. Sumber yang sama mengutip Menteri UMKM: lebih dari 90% UMKM belum memakainya dalam proses bisnis. Kedua angka ini bertentangan, mungkin karena definisinya berbeda.</p>${rujuk('aws')}</div>
      <div><span class="angka">64%</span><p>dari 103 pelaku UMKM di Medan memakai ChatGPT untuk mencari ide bisnis, dan 60% untuk menulis deskripsi produk.</p>${rujuk('medan')}</div>
      <div><span class="angka">1 cerita</span><p>Pemilik Mie Aceh 769 Pijay bercerita memakai ChatGPT untuk memahami selera pelanggan, membuat konten, dan membalas ulasan. Belum ada data hasil usahanya.</p>${rujuk('grab')}</div></div>
      <p style="margin-top:28px"><strong>Yang sengaja tidak dimuat:</strong> cerita “omzet naik 300% berkat AI” dan sejenisnya. Beberapa beredar luas, tetapi nama usaha, data, atau sumbernya tidak bisa dilacak.</p></section>
    <section class="pita gelap"><h2>Pola dari kasus yang berhasil</h2><ol class="alir">
      <li><h3>Tugasnya sempit</h3><p>Satu jenis dokumen atau satu jenis pertanyaan, berulang banyak kali.</p></li><li><h3>Bahannya tersedia</h3><p>AI membaca data asli, bukan mengandalkan ingatan.</p></li><li><h3>Hasilnya bisa dicek</h3><p>Ada angka, kutipan, atau tes yang membuktikan.</p></li><li><h3>Manusia di titik penting</h3><p>Kasus yang meragukan selalu kembali ke orang.</p></li></ol></section>`,
  });
}
