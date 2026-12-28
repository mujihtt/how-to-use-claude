{
  const LETAK = [
    ['Di awal', ['<strong>Perempuan di rumah nomor delapan itu ibu kandung Arman. Arman tahu. Perempuan itu tidak.</strong>', 'Arman menekan bel sambil menenteng contoh saringan air. “Murah, Bu. Bisa dicoba dulu.”', 'Perempuan itu membuka pintu lebih lebar. “Masuk, Mas. Minum dulu.”', 'Arman melepas sepatunya. Lama sekali, untuk sepatu tanpa tali.'],
      'Cemas', 'Kamu tahu lebih banyak daripada si ibu. Obrolan tentang saringan air pun jadi menegangkan, karena kamu menunggu kapan Arman mengaku.', 'Cocok kalau yang menarik adalah “bagaimana”, bukan “siapa”.'],
    ['Sedikit demi sedikit', ['Arman sudah tiga kali melewati rumah nomor delapan sebelum berani menekan bel.', '“Murah, Bu. Bisa dicoba dulu.” Perempuan itu membuka pintu lebih lebar. “Masuk, Mas. Minum dulu.”', '<strong>Di dinding ada foto bayi dengan tanda lahir di pelipis.</strong>', 'Arman menurunkan topinya sampai menutupi alis. “Fotonya siapa, Bu?”'],
      'Penasaran', 'Tidak ada yang memberitahumu. Kamu menyusunnya sendiri dari tiga kali lewat, tanda lahir, dan topi. Pembaca yang menebak akan bertahan untuk memastikan tebakannya.', 'Cocok untuk kebanyakan cerita. Pastikan setiap petunjuk punya alasan lain untuk ada di sana.'],
    ['Di akhir', ['Arman menekan bel rumah nomor delapan. “Murah, Bu. Bisa dicoba dulu.” “Masuk, Mas. Minum dulu.”', 'Ia menjelaskan saringan itu dua kali, lebih lama daripada di rumah lain. Ia lupa menyebut harganya.', 'Di pintu, perempuan itu menanyakan namanya. “Arman.” “Anak saya dulu juga Arman.”', '<strong>“Saya tahu, Bu.”</strong>'],
      'Kaget', 'Tiga kata terakhir mengubah arti semua yang sebelumnya. Ini adil karena petunjuknya sudah ada: ia terlalu lama menjelaskan dan lupa harga.', 'Cocok untuk cerita pendek. Kalau petunjuknya tidak ada, pembaca merasa ditipu.'],
  ];
  const ALAT = [['Pasang tenggat', 'Kapal berangkat pukul empat. Sekarang pukul tiga lewat lima puluh.'], ['Jawab, lalu buka lagi', 'Pertanyaan pertama dijawab, tetapi jawabannya menimbulkan pertanyaan baru.'], ['Lambatkan saat genting', 'Tulis pegangan pintunya, bunyinya, dinginnya. Pada bagian yang tidak penting, lompat.'], ['Sebut akibatnya', 'Pembaca hanya cemas kalau tahu apa yang bisa hilang.'], ['Tahan jawabannya', 'Seseorang bertanya. Tokohmu malah mengambil piring.'], ['Beri petunjuk palsu yang jujur', 'Semua yang tertulis benar, tetapi pembaca wajar menafsirkannya keliru.']];
  const JEJAK = [['Nasi di meja sudah dingin. Piringnya dua.', 'Siapa yang ditunggu?', '1'], ['Bu Ani memeriksa ponsel, lalu menaruhnya terbalik.', 'Kenapa orang itu belum memberi kabar?', '2'], ['Pukul sembilan, terdengar motor. Bukan motor Joko.', 'Yang ditunggu Joko. Lalu siapa yang datang?', '2'], ['“Bu, Joko titip ini.” Tetangganya menyerahkan sebuah kunci.', 'Joko pergi ke mana?', '1']];
  bab({
    id: 'cerita-tegang', nama: 'Membuat orang penasaran',
    html: () => pintu('Kejadiannya sama. Yang kamu atur adalah kapan orang tahu', 'Arman punya satu rahasia. Pindahkan letaknya, lalu rasakan bedanya.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Letak rahasia">${LETAK.map(([n], i) => `<button type="button" class="t" data-l="${i}">${n}</button>`).join('')}</div><div id="k-isi" aria-live="polite" style="margin-top:16px;min-height:330px"></div></div>`) + `
    <section class="pita"><h2>Pembaca bertahan karena ada pertanyaan yang belum dijawab</h2><p>Setelah menulis satu paragraf, tulis pertanyaan yang muncul di kepala pembaca. Kalau jumlahnya nol, di situlah mereka berhenti.</p>
      <table class="stack" style="margin-top:16px"><thead><tr><th>Yang tertulis</th><th>Yang ditanyakan pembaca</th><th>Pertanyaan terbuka</th></tr></thead><tbody>${JEJAK.map(([a, b, c]) => `<tr><td>${a}</td><td data-l="Yang ditanyakan">${b}</td><td data-l="Terbuka"><strong>${c}</strong></td></tr>`).join('')}</tbody></table>
      <p style="margin-top:16px">Setiap kali satu pertanyaan terjawab, yang lain muncul. Di baris terakhir, dua pertanyaan terjawab sekaligus dan satu yang lebih besar terbuka. Jangan biarkan lebih dari tiga atau empat pertanyaan terbuka bersamaan. Itu pegangan penyusun, bukan hasil penelitian.</p></section>
    <section class="pita lembut"><h2>Enam alat untuk menaikkan tegangan</h2><div class="petak tiga">${ALAT.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div></section>
    <section class="pita"><div class="dua"><div><h2>Rahasia bukan segalanya</h2><p>Apakah cerita rusak kalau akhirnya sudah diketahui? Hasil penelitiannya bertentangan. Percobaan Leavitt dan Christenfeld pada 2011 menemukan pembaca malah lebih menikmatinya. Percobaan lain di University of Arkansas menemukan bocoran di awal mengurangi kenikmatan, sedangkan bocoran di tengah tidak berpengaruh.</p><p>Jadi jangan menggantungkan seluruh cerita pada satu kejutan. Kalau ceritamu tidak enak dibaca dua kali, yang kurang mungkin tokohnya.</p>${rujuk('ceritabocor')}</div>
      <div><h2>Penasaran yang curang</h2><ul><li>Tokohnya tahu, tetapi penulis menyembunyikannya tanpa alasan</li><li>“Ternyata hanya mimpi”</li><li>Bahaya besar yang selesai karena kebetulan</li><li>Bab berhenti di teriakan, lalu ternyata cuma kucing</li><li>“Kalian pasti tidak percaya apa yang terjadi berikutnya”</li></ul></div></div></section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><ol class="alir"><li><h3>Pilih satu rahasia</h3><p>Sesuatu yang diketahui satu tokoh saja.</p></li><li><h3>Tulis tiga kali</h3><p>Rahasianya di awal, sedikit demi sedikit, lalu di akhir. Empat kalimat setiap kali.</p></li><li><h3>Bacakan ketiganya</h3><p>Tanyakan mana yang membuat pendengarmu ingin tahu lanjutannya.</p></li></ol></section>`,
    mulai(akar) {
      const gambar = i => {
        const [, p, n, t, c] = LETAK[i];
        akar.querySelector('#k-isi').innerHTML = `${p.map(x => `<p style="font-size:18px;margin-top:10px">${x}</p>`).join('')}<div class="kotak" style="margin-top:18px"><strong>Yang terasa: ${n.toLowerCase()}</strong><p>${t}</p><p class="kecil" style="margin-top:8px">${c}</p></div>`;
        akar.querySelectorAll('[data-l]').forEach(b => b.matches('button') && b.setAttribute('aria-pressed', +b.dataset.l === i));
      };
      akar.onclick = e => { const b = e.target.closest('button[data-l]'); if (b) gambar(+b.dataset.l); };
      gambar(0); return () => { akar.onclick = null; };
    },
  });
}
