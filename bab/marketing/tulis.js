{
  const ISI = [['produk', 'Yang dijual'], ['pembeli', 'Untuk siapa'], ['masalah', 'Masalahnya, dengan kata-kata pembeli'], ['bukti', 'Satu bukti yang benar'], ['harga', 'Harga yang benar-benar dibayar'], ['batas', 'Jangan beli kalau…'], ['ajakan', 'Langkah pertama pembeli']];
  const BEDAH = [
    ['Katering', 'Catering terbaik dengan harga terjangkau! Cocok untuk segala acara. Order sekarang!', 'Rapat 20 orang besok siang? Nasi kotak Rp28.000 diantar jam 11.30 di Sukun. Pesan sebelum jam 5 sore. Kirim jumlah orangnya.'],
    ['Servis AC', 'Melayani jasa AC profesional dan berpengalaman. Hubungi kami.', 'AC menetes ke kasur? Cek dan cuci Rp85.000. Kalau perlu suku cadang, harganya kami kirim dulu sebelum dipasang.'],
    ['Kelas Excel', 'Kuasai Excel dan raih kesuksesan kariermu bersama mentor ahli!', 'Masih menyalin laporan bulanan satu per satu? Dalam 2 jam kamu membuat satu laporan otomatis dari datamu sendiri. Rp120.000, maksimal 10 orang.'],
  ];
  const periksa = t => {
    const h = PERIKSA_PROMOSI.map(([p, j, s]) => [j, [...new Set((t.match(p) || []).map(x => x.toLowerCase()))], s]).filter(x => x[1].length);
    const kurang = [];
    if (!/rp\s?\d|\d+\s?(ribu|rb|k|juta|jt)\b/i.test(t)) kurang.push(['Belum ada harga', 'Tulis harga atau kisarannya, supaya yang bertanya memang sanggup.']);
    if (!/\d/.test(t.replace(/rp\s?[\d.,]+|\d+\s?(ribu|rb|k|juta|jt)\b/gi, ''))) kurang.push(['Belum ada angka lain', 'Tambahkan ukuran, waktu, jumlah, atau jarak.']);
    if (!/\b(chat|kirim|pesan|klik|hubungi|datang|balas|telepon|daftar|tulis|wa)\b/i.test(t)) kurang.push(['Belum ada langkah', 'Tutup dengan satu hal yang harus dilakukan pembeli.']);
    if ((t.match(/!/g) || []).length > 1) kurang.push(['Terlalu banyak tanda seru', 'Sisakan paling banyak satu.']);
    if (t.trim().split(/\s+/).length > 90) kurang.push(['Terlalu panjang', 'Pisahkan menjadi dua unggahan, satu masalah masing-masing.']);
    return {h, kurang};
  };
  bab({
    id: 'tulis-promosi', nama: 'Tulis promosi',
    html: () => pintu('Tujuh isian, enam promosi yang siap diperbaiki', 'Isian awalnya contoh toko sepatu. Ganti dengan milikmu, dan hasilnya langsung berubah.',
      `<div class="kertas" style="display:grid;gap:10px">${ISI.map(([k, j]) => `<div><label for="w-${k}">${j}</label><input type="text" id="w-${k}" data-w="${k}" maxlength="160" autocomplete="off"></div>`).join('')}<div class="baris"><button type="button" class="t" id="w-kosong">Kosongkan</button><button type="button" class="t" id="w-contoh">Isi contoh lagi</button></div></div>`) + `
    <section class="pita"><h2>Promosimu</h2><div class="baris">${BENTUK_PROMOSI.map(([n], i) => `<button type="button" class="t" data-b="${i}" aria-pressed="false">${n}</button>`).join('')}</div><p id="w-saran" style="margin-top:16px"></p><div class="kotak baik" style="margin-top:12px"><strong id="w-judul"></strong><pre id="w-hasil"></pre><button type="button" class="salin">Salin</button></div>
      <p class="kecil" style="margin-top:12px">Ini kerangka, bukan tulisan jadi. Baca keras-keras dan ubah sampai terdengar seperti kamu. Bukti yang tidak benar harus dihapus.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Periksa tulisan yang sudah ada</h2><label for="w-cek">Tempel promosimu</label><textarea id="w-cek" rows="7" maxlength="3000">Sepatu premium terbaik! Harga terjangkau, dijamin nyaman! Buruan, stok terbatas!</textarea><p class="kecil">Diperiksa di peramban ini dengan daftar kata sederhana. Tulisanmu tidak dikirim ke mana pun.</p></div><div id="w-temuan" aria-live="polite"></div></div></section>
    <section class="pita"><h2>Tiga promosi yang dibedah</h2>${BEDAH.map(([n, a, b]) => `<div class="temuan"><h3>${n}</h3><p><strong>Sebelum:</strong> ${a}</p><p><strong>Sesudah:</strong> ${b}</p></div>`).join('')}<p style="margin-top:20px">Semua contoh di atas karangan. Yang berubah selalu sama: masalah yang spesifik, angka, dan satu langkah.</p></section>
    <section class="pita gelap"><h2>Minta AI membuat variasinya</h2><div class="kotak baik"><strong>Prompt</strong><pre id="w-prompt"></pre><button type="button" class="salin">Salin</button></div><p style="margin-top:18px">Pilih dua yang paling berbeda, lalu bandingkan di <a href="#uji-promosi">Uji dua versi</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), kosong = Object.fromEntries(ISI.map(([k]) => [k, ''])); let v = {...PROMOSI_CONTOH, ...ambil('promosi', {})}, b = 0;
      const isian = () => akar.querySelectorAll('[data-w]').forEach(e => { e.value = v[e.dataset.w]; });
      const gambar = () => {
        simpan('promosi', v); const x = Object.fromEntries(ISI.map(([k]) => [k, String(v[k] || '').trim().replace(/[.?!]+$/, '') || '(…)'])), [n, f, s] = BENTUK_PROMOSI[b];
        akar.querySelectorAll('[data-b]').forEach(e => e.setAttribute('aria-pressed', +e.dataset.b === b)); $('#w-judul').textContent = n; $('#w-hasil').textContent = f(x); $('#w-saran').textContent = s;
        $('#w-prompt').textContent = `Produk: ${x.produk}\nPembeli: ${x.pembeli}\nMasalah dalam kata-kata mereka: ${x.masalah}\nBukti yang benar: ${x.bukti}\nHarga: ${x.harga}\nTidak cocok kalau: ${x.batas}\nLangkah pertama: ${x.ajakan}\n\nTulis 6 caption paling banyak 60 kata. Setiap caption memakai sudut berbeda: masalah, bukti, proses, perbandingan, keberatan pembeli, dan bukan untuk siapa.\n\n- Pakai hanya fakta di atas. Tulis [butuh bukti] kalau ada yang kurang\n- Tanpa “terbaik”, “berkualitas”, “solusi”, dan tekanan waktu\n- Satu langkah di akhir\n- Setelah selesai, tunjuk dua yang paling berbeda untuk diuji dan jelaskan apa yang bisa dipelajari dari hasilnya`;
      };
      const cek = () => {
        const t = $('#w-cek').value; if (!t.trim()) { $('#w-temuan').innerHTML = '<h3>Tempel tulisanmu dulu</h3>'; return; }
        const {h, kurang} = periksa(t), n = h.length + kurang.length;
        $('#w-temuan').innerHTML = `<h3>${n ? `${n} hal untuk diperbaiki` : 'Tidak ada masalah dari daftar ini'}</h3>` + h.map(([j, k, s]) => `<p><strong>${j}:</strong> ${k.map(esc).join(', ')}. ${s}</p>`).join('') + kurang.map(([j, s]) => `<p><strong>${j}.</strong> ${s}</p>`).join('') + (n ? '' : '<p>Tetap periksa kebenaran faktanya. Daftar kata tidak bisa mengetahuinya.</p>');
      };
      akar.oninput = e => { if (e.target.id === 'w-cek') cek(); else if (e.target.dataset.w) { v[e.target.dataset.w] = e.target.value; gambar(); } };
      akar.onclick = e => { const t = e.target; if (t.dataset.b) { b = +t.dataset.b; gambar(); } else if (t.id === 'w-kosong' || t.id === 'w-contoh') { v = {...(t.id === 'w-kosong' ? kosong : PROMOSI_CONTOH)}; isian(); gambar(); } };
      isian(); gambar(); cek();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
