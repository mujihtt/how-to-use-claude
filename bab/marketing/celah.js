{
  const TAHAP = ['Tidak ada yang tahu', 'Dilihat, tidak ditanya', 'Ditanya, tidak dibeli', 'Dibeli sekali, lalu hilang'];
  /* [nama, tahap, penjelasan, tindakan, sumber, dugaan]. dugaan = 1: sumbernya menjelaskan aturan atau alat, bukan hasilnya. */
  const C = [
    ['Judul yang diketik pembeli', 0, 'Orang mencari di TikTok seperti mencari di Google. Dalam satu survei Jakpat, 41% responden memakai TikTok untuk mencari produk dan 42% untuk mencari ulasannya. Banyak penjual masih menulis judul seperti slogan.', 'Pakai pertanyaan pembeli sebagai judul, teks di layar, dan kalimat pertama: “sepatu kerja untuk kaki lebar”.', ['jakpat']],
    ['Disebut oleh AI', 0, 'Survei BrightLocal menunjukkan pemakaian AI untuk mencari usaha lokal naik dari 6% menjadi 45% dalam setahun. Laporan lain menemukan data usaha di ChatGPT hanya sekitar 68% akurat. Keduanya dari penjual alat marketing dan bukan data Indonesia.', 'Samakan nama, alamat, jam, dan layanan di semua tempat. Tulis halaman tanya jawab. Lalu tanyakan usahamu ke tiga AI dan catat yang salah.', ['bright', 'soci']],
    ['Kreator kecil di kotamu', 0, 'Di Instagram, tingkat interaksi kreator dengan kurang dari 5.000 pengikut tercatat 2,53%, dibanding 0,92% untuk kelompok terbesar. Angkanya global, dan interaksi belum tentu penjualan.', 'Pilih lima kreator lokal, bukan satu yang besar. Beri kode berbeda supaya kamu tahu siapa yang menghasilkan pembeli.', ['nano']],
    ['Menumpang keramaian orang', 0, 'Penatu dekat kos dan warung makan punya pembeli yang sama tetapi tidak bersaing. Saling menitipkan kartu atau pesan hampir tidak butuh biaya.', 'Tulis tiga usaha yang didatangi pembelimu sebelum atau sesudah kamu. Tawarkan uji dua minggu dengan kupon berkode.', []],
    ['Iklan pesaing bisa dibaca gratis', 1, 'Perpustakaan Iklan Meta menampilkan iklan yang sedang tayang di Facebook dan Instagram. Iklan yang lama bertahan memberi petunjuk, tetapi bukan bukti, bahwa hasilnya baik.', 'Catat 10 iklan: janji, bukti, dan tawarannya. Cari yang belum dikatakan siapa pun. Pelajari sudutnya, jangan menyalin gambar atau kalimatnya.', ['pustaka'], 1],
    ['Bahasa pembeli dari ulasan', 1, 'Pembeli menjelaskan masalahnya lebih tajam daripada penjual. “Tidak bau walau dipakai seharian” lebih kuat daripada “bahan premium”.', 'Kumpulkan 30 ulasan, termasuk milik pesaing. Pakai kata yang berulang, bukan kutipan orang tanpa izin.', []],
    ['Mengatakan “ini bukan untukmu”', 1, 'Banyak penjual mengaku cocok untuk semua orang. Menyebut siapa yang sebaiknya tidak membeli bisa membuat sisanya lebih percaya dan mengurangi retur.', 'Tambahkan satu kalimat: “Jangan beli ini kalau …”. Bandingkan jumlah chat dan retur sebelum dan sesudahnya.', []],
    ['Lima ulasan pertama', 2, 'Penelitian Spiegel menemukan produk dengan lima ulasan 270% lebih mungkin dibeli daripada yang tanpa ulasan. Setelah itu tambahannya mengecil.', 'Kejar lima ulasan jujur untuk setiap produk, bukan seratus untuk satu produk. Minta setelah barang dipakai, tanpa imbalan.', ['bintang', 'ulasan']],
    ['Ulasan yang tidak sempurna', 2, 'Kemungkinan membeli paling tinggi saat nilainya sekitar 4,0 sampai 4,7, lalu turun mendekati 5,0. Nilai sempurna terlihat mencurigakan.', 'Jangan sembunyikan ulasan bintang tiga. Balas dengan tindakan yang kamu ambil. Calon pembeli membaca balasanmu.', ['bintang2']],
    ['Ongkir disebut di awal', 2, 'Rata-rata 70% keranjang belanja ditinggalkan. Biaya tambahan seperti ongkir adalah alasan terbesar di luar yang memang hanya melihat-lihat.', 'Tulis total sampai rumah untuk satu kota contoh. Uji juga harga yang sudah termasuk ongkir.', ['keranjang']],
    ['Pesan hari ketiga', 3, 'Setelah barang sampai, banyak toko diam. Padahal saat itulah pembeli mungkin bingung memakainya, dan masih ingat padamu.', 'Hari ke-3 kirim cara memakai. Menjelang habis, kirim pengingat. Minta izin menerima pesan sejak pembelian dan sediakan cara berhenti.', ['izinwa'], 1],
    ['Pelanggan yang datang dari teman', 3, 'Penelitian di Journal of Marketing Research menemukan pelanggan hasil ajakan cenderung memberi keuntungan lebih tinggi dan lebih jarang pergi.', 'Minta tepat setelah mereka memuji, bukan saat membayar. Beri hadiah untuk temannya, supaya mengajak terasa baik. Ini untuk pembelian, bukan untuk ulasan.', ['ajak']],
  ];
  bab({
    id: 'celah-marketing', nama: '12 celah marketing',
    html: () => pintu('Dua belas celah yang masih terbuka, tanpa trik kotor', 'Pilih masalah yang paling mirip dengan usahamu. Kerjakan satu celah selama dua minggu, ukur, baru pindah ke yang lain.',
      `<div class="kertas"><h3>Masalahnya sekarang</h3><div class="baris">${TAHAP.map((t, i) => `<button type="button" class="t" data-h="${i}" aria-pressed="false">${t}</button>`).join('')}</div><p id="cm-n" aria-live="polite" style="margin-top:16px"></p></div>`) + `
    <section class="pita">${C.map(([n, t, k, l, s, duga = !s.length]) => `<article class="temuan" data-t="${t}"><div><h2 style="font-size:26px">${n}</h2><span class="vonis ${duga ? '' : 'ya'}">${duga ? 'Masih dugaan' : 'Ada data'}</span><small>${TAHAP[t]}</small></div><div><p>${k}</p>${s.length ? rujuk(...s) : ''}</div><p><strong>Lakukan:</strong> ${l}</p></article>`).join('')}</section>
    <section class="pita lembut"><h2>Kenapa celah cepat tertutup</h2><p>Daftar ini pilihan penyusun. Periksa dulu apakah pesaing di daerahmu sudah memakainya.</p><p>Begitu semua orang memakainya, celah berubah menjadi kebiasaan biasa. Yang lebih tahan lama adalah kebiasaan menguji: satu perubahan, satu angka, dua minggu. Catat yang gagal juga, supaya kamu tidak membayar pelajaran yang sama dua kali.</p></section>`,
    mulai(akar) {
      let pilih = null;
      const gambar = () => {
        akar.querySelectorAll('[data-h]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.h === pilih));
        let n = 0; akar.querySelectorAll('[data-t]').forEach(a => { a.hidden = pilih !== null && +a.dataset.t !== pilih; n += !a.hidden; });
        akar.querySelector('#cm-n').textContent = pilih === null ? 'Menampilkan semua 12 celah.' : `${n} celah untuk masalah ini. Klik lagi untuk menampilkan semuanya.`;
      };
      akar.onclick = e => { const b = e.target.closest('[data-h]'); if (b) { pilih = pilih === +b.dataset.h ? null : +b.dataset.h; gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
