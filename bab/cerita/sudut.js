{
  const MATA = [
    ['Pemilik toko', '“Aku”, orang yang mengalaminya', 'Tinggal satu roti. Sejak pagi aku melarang diriku menghitung. Anak itu menaruh lima ribu di meja, dilipat kecil sekali. Harganya tujuh ribu. “Pas,” kataku.', 'Kita tahu isi kepalanya, termasuk yang ia sembunyikan dari pembeli.', 'Ia tidak bisa menceritakan apa pun yang tidak ia lihat.'],
    ['Si anak', '“Aku” yang belum mengerti', 'Uangku kurang dua ribu. Aku tahu, soalnya tulisannya besar sekali di kaca. Tapi Bapak itu bilang pas. Orang dewasa kadang tidak bisa berhitung.', 'Pembaca lebih paham daripada penceritanya. Jarak itu yang membuatnya lucu sekaligus haru.', 'Kata-katanya harus sesuai umurnya, dari awal sampai akhir.'],
    ['Istrinya', '“Ia”, tetapi dekat', 'Sri melihat suaminya menerima uang itu tanpa membuka laci. Dua puluh tiga tahun ia mengomelinya soal uang kembalian. Sore ini ia menyapu lantai yang sudah bersih, dan tidak berkata apa-apa.', 'Lebih leluasa daripada “aku”, tetapi tetap berada di satu kepala.', 'Mudah tergelincir menceritakan pikiran suaminya juga.'],
    ['Kamera di sudut', 'Tanpa isi kepala siapa pun', 'Pukul 17.40. Seorang anak menaruh uang di meja. Laki-laki itu memasukkan satu roti ke kantong, lalu melipat ujungnya dua kali. Setelah anak itu keluar, ia membalik tulisan di pintu.', 'Dingin dan jujur. Pembaca harus menyimpulkan semuanya sendiri.', 'Kalau terlalu lama, terasa jauh.'],
  ];
  const BANYAK = {
    sifat: ['suka menolong, tetapi tidak bisa menerima bantuan', 'sangat rapi, tetapi menyimpan satu laci yang tidak boleh dibuka', 'pandai menghibur orang, tetapi tidak pernah menelepon balik', 'takut ketinggian dan bekerja sebagai pemasang antena', 'jujur soal uang, tetapi berbohong soal umur', 'pendiam di rumah dan paling ramai di pos ronda', 'selalu datang paling awal, lalu menunggu di luar', 'ingat semua ulang tahun orang, tetapi mengaku lupa ulang tahunnya sendiri'],
    ingin: ['meminta maaf tanpa harus mengucapkannya', 'mengembalikan barang yang ia pinjam sembilan tahun lalu', 'pulang sebelum lampu teras dimatikan', 'membatalkan janji yang ia buat sendiri', 'menjual sesuatu yang bukan miliknya', 'menang sekali saja dari adiknya', 'membaca surat yang salah alamat', 'membuat satu orang tinggal lebih lama'],
    tempat: ['di ruang tunggu puskesmas', 'di warung yang sebentar lagi tutup', 'di dalam angkot yang mogok', 'di dapur saat ada hajatan', 'di antrean tukang cukur', 'di teras rumah orang yang tidak ia kenal', 'di belakang panggung lomba kampung', 'di loket yang salah'],
  };
  bab({
    id: 'cerita-sudut', nama: 'Sudut pandang dan tokoh',
    html: () => pintu('Satu roti terakhir, empat cerita yang berbeda', 'Toko roti ini tutup selamanya sore ini. Pilih mata siapa yang kamu pinjam.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Sudut pandang">${MATA.map(([n], i) => `<button type="button" class="t" data-m="${i}">${n}</button>`).join('')}</div><div id="s-isi" aria-live="polite" style="margin-top:16px;min-height:330px"></div></div>`) + `
    <section class="pita"><h2>Cara memilihnya</h2><div class="petak tiga"><div><h3>Siapa yang paling bisa kehilangan?</h3><p>Biasanya ceritanya paling kuat dari dekat orang itu.</p></div><div><h3>Siapa yang tahu terlalu banyak?</h3><p>Kalau penceritanya sudah tahu rahasianya sejak awal, kamu harus punya alasan untuk menundanya.</p></div><div><h3>Siapa yang salah paham?</h3><p>Orang yang keliru sering menjadi pencerita yang paling menarik.</p></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Sudut pandang yang bocor</h2><p>Di dalam satu adegan, tetaplah di satu kepala. Tanda bocornya: penceritamu mengetahui hal yang mustahil ia ketahui.</p><p>Kalau ingin berpindah kepala, beri jarak satu baris kosong atau mulai adegan baru.</p></div><div style="display:grid;gap:14px">${kotak('Sri menyapu lantai. Suaminya teringat hari pertama toko itu buka dan merasa gagal.', 'Bocor: Sri tidak bisa membaca pikirannya')}<div class="kotak" style="background:var(--kuning);color:#2a0d24"><strong>Diperbaiki</strong><pre>Sri menyapu lantai. Suaminya berdiri menghadap foto hari pertama toko itu buka, membelakanginya, lebih lama daripada yang diperlukan untuk mengelap bingkai.</pre></div></div></div></section>
    <section class="pita"><div class="dua"><div><h2>Tokoh lahir dari dua hal yang tidak cocok</h2><p>“Baik hati” belum menjadi tokoh. “Suka menolong, tetapi tidak bisa menerima bantuan” sudah punya cerita, karena suatu hari ia pasti butuh ditolong.</p><p>Tekan tombolnya sampai ada yang membuatmu bertanya “kenapa?”. Lalu jawab sendiri dalam lima kalimat.</p></div>
      <div class="kotak"><p id="s-acak" aria-live="polite" style="font:600 21px/1.45 var(--judul);min-height:9em"></p><div class="baris"><button type="button" class="t u" id="s-lagi">Tokoh lain</button><button type="button" class="t" id="s-salin">Salin</button></div></div></div></section>
    <section class="pita gelap"><h2>Empat pertanyaan untuk mengenal tokohmu</h2><ol class="alir"><li><h3>Apa yang ia katakan ia inginkan?</h3><p>Yang ia akui kepada orang lain.</p></li><li><h3>Apa yang sebenarnya ia butuhkan?</h3><p>Sering berbeda dari jawaban pertama.</p></li><li><h3>Kebohongan apa yang ia ulang?</h3><p>“Aku tidak apa-apa sendirian.”</p></li><li><h3>Apa yang ia lakukan saat tidak dilihat?</h3><p>Satu tindakan kecil sudah cukup.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let kini = '';
      const ambilSatu = a => a[Math.floor(Math.random() * a.length)];
      const acak = () => { const lama = kini; do kini = `Seseorang yang ${ambilSatu(BANYAK.sifat)}. Hari ini ia ingin ${ambilSatu(BANYAK.ingin)}, ${ambilSatu(BANYAK.tempat)}.`; while (kini === lama); $('#s-acak').textContent = kini; };
      const gambar = i => {
        const [, j, t, a, b] = MATA[i];
        $('#s-isi').innerHTML = `<p class="kecil">${j}</p><p style="font-size:19px;line-height:1.65;margin-top:8px">${t}</p><div class="kotak" style="margin-top:18px"><p><strong>Untungnya:</strong> ${a}</p><p style="margin-top:8px"><strong>Batasnya:</strong> ${b}</p></div>`;
        akar.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.m === i));
      };
      akar.onclick = e => { const m = e.target.dataset.m; if (m) gambar(+m); if (e.target.id === 's-lagi') acak(); if (e.target.id === 's-salin') salinTeks(kini, e.target); };
      gambar(0); acak(); return () => { akar.onclick = null; };
    },
  });
}
