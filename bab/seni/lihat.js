{
  /* Gambar buatan sendiri. Setiap g diberi nama supaya bisa disorot. */
  const ADEGAN = `<svg viewBox="0 0 400 290" role="img" aria-label="Warung kecil pada malam hari. Satu lampu menyala di atas meja. Ada dua gelas, satu penuh dan satu kosong, satu kursi terguling, seekor kucing, dan pintu yang terbuka sedikit." style="width:100%;height:auto;display:block;border-radius:5px;background:#17233f">
    <g data-b="dinding"><rect width="400" height="200" fill="#1f3157"/></g><g data-b="lantai"><path d="M0 200H400V290H0Z" fill="#3a2a35"/></g>
    <g data-b="papan" stroke="#6d5060" stroke-width="2" fill="none"><path d="M0 290 335 200M80 290 340 200M165 290 345 200M250 290 350 200M335 290 356 200M400 268 364 200"/></g>
    <g data-b="bata" stroke="#2f4675" stroke-width="2"><path d="M0 40H88M0 62H72M0 84H80M30 40V62M58 62V84M20 84V104M0 104H66"/></g>
    <g data-b="pintu"><rect x="318" y="72" width="60" height="130" fill="#4a2f2a"/><path d="M318 72h13v130h-13z" fill="#ffb347"/><path d="M318 202 331 202 300 262 262 262Z" fill="#ffb347" opacity=".5"/><circle cx="369" cy="140" r="3" fill="#ffd23f"/></g>
    <g data-b="cahaya"><path d="M170 58 70 226H270Z" fill="#ffd23f" opacity=".28"/></g><g data-b="lampu"><path d="M170 0V44" stroke="#0d1426" stroke-width="3"/><path d="M150 60Q170 26 190 60Z" fill="#f4604f"/><circle cx="170" cy="61" r="7" fill="#fff3c4"/></g>
    <g data-b="meja"><path d="M92 158H248V170H92Z" fill="#8a5a3b"/><path d="M104 170V240M236 170V240" stroke="#6b4229" stroke-width="8"/></g>
    <g data-b="gelas"><path d="M130 128H150L147 158H133Z" fill="#cfe7f5" opacity=".95"/><path d="M131 134H149L147 158H133Z" fill="#a5512b"/><path d="M190 128H210L207 158H193Z" fill="#cfe7f5" opacity=".55"/></g>
    <g data-b="kursi" stroke="#c07a4e" stroke-width="7" stroke-linecap="round" fill="none"><path d="M262 252H306M262 252V226M306 252 322 230M284 252V222"/></g>
    <g data-b="kucing" fill="#0d1426"><path d="M58 246Q50 208 70 200L68 186 77 193H86L94 185 93 202Q104 220 98 246Z"/><path d="M58 244Q38 240 42 216" stroke="#0d1426" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="87" cy="200" r="2.2" fill="#ffd23f"/></g></svg>`;
  /* [unsur, bagian yang disorot, yang terlihat, pertanyaan] */
  const UNSUR = [
    ['Semua', null, 'Lihat dulu setengah menit tanpa menebak ceritanya.', 'Apa hal ketiga yang kamu lihat? Yang pertama dan kedua biasanya terlalu mudah.'],
    ['Garis', ['papan', 'lantai', 'lampu'], 'Garis papan di lantai berkumpul ke arah kanan.', 'Matamu dibawa ke mana? Siapa yang mungkin lewat situ?'],
    ['Bentuk', ['cahaya', 'meja', 'kursi'], 'Segitiga cahaya dan meja terasa kokoh. Kursi yang miring merusak ketenangan itu.', 'Apa yang berubah kalau kursinya berdiri?'],
    ['Terang dan gelap', ['cahaya', 'lampu', 'pintu'], 'Hanya ada dua tempat terang: meja dan celah pintu.', 'Mana yang lebih menarik matamu? Kenapa?'],
    ['Warna', ['dinding', 'pintu', 'lampu', 'cahaya'], 'Biru yang dingin mengisi hampir semuanya. Warna hangat hanya sedikit, jadi terasa penting.', 'Bagaimana rasanya kalau dindingnya kuning?'],
    ['Ruang', ['pintu', 'dinding'], 'Dinding di antara lampu dan pintu dibiarkan kosong.', 'Apa yang kamu bayangkan terjadi di tempat kosong itu?'],
    ['Tekstur', ['bata', 'papan'], 'Beberapa garis saja sudah terbaca sebagai bata dan papan.', 'Berapa banyak yang sebenarnya digambar, dan berapa yang kamu isi sendiri?'],
  ];
  const TANYA = [['Aku melihat', 'dua gelas, satu masih penuh'], ['Aku menduga', 'seseorang pergi terburu-buru'], ['Yang membuatku berpikir begitu', 'kursinya terguling dan pintunya masih terbuka']];
  bab({
    id: 'seni-lihat', nama: 'Membaca gambar',
    html: () => pintu('Sebelum bisa menggambar, belajarlah melihat', 'Pilih satu unsur. Bagian lain diredupkan supaya kamu melihat cara gambar ini bekerja.',
      `<div class="kertas">${ADEGAN}<div style="margin-top:14px">${barisPilih('l', UNSUR.map(r => r[0]), 'Unsur')}</div><div aria-live="polite" style="min-height:120px;margin-top:14px"><p id="l-lihat" style="font:600 19px/1.45 var(--judul)"></p><p id="l-tanya"></p></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Lihat, duga, buktikan</h2><p>Kebanyakan orang langsung berkata “bagus” atau “aneh”. Pisahkan dulu yang terlihat dari yang kamu simpulkan.</p><div style="display:grid;gap:12px;margin-top:18px">${TANYA.map(([l, c], i) => `<div><label for="l-${i}">${l}</label><input type="text" id="l-${i}" data-i="${i}" maxlength="160" autocomplete="off" placeholder="${c}"></div>`).join('')}</div></div><div><div class="kotak baik"><strong>Bacaanmu</strong><pre id="l-hasil" aria-live="polite"></pre><button type="button" class="salin">Salin</button></div><p style="margin-top:16px">Cara bertanya seperti ini dipakai di museum dan sekolah. Dalam satu penelitian, mahasiswa kedokteran hewan menjadi lebih teliti membaca foto rontgen setelah berlatih dengan karya seni. Hasilnya tidak ikut naik saat mereka membaca catatan pasien.</p>${rujuk('senilihat')}</div></div></section>
    <section class="pita lembut"><h2>Tujuh unsur yang membentuk hampir semua gambar</h2>${tabelIsi(['Unsur', 'Artinya', 'Cari di rumahmu'], [['Garis', 'Jejak titik yang bergerak. Bisa tebal, tipis, tenang, atau gelisah', 'Kabel, retakan dinding, lipatan baju'], ['Bidang', 'Bentuk datar, punya lebar dan tinggi', 'Bayangan jendela di lantai'], ['Bentuk ruang', 'Punya kedalaman, seperti bola dan kotak', 'Galon, kardus, telur'], ['Ruang', 'Tempat yang diisi benda, dan tempat kosong di sekitarnya', 'Celah di antara kaki kursi'], ['Gelap terang', 'Seberapa terang sebuah warna', 'Sisi gelap telur di dekat jendela'], ['Warna', 'Nama warna, gelap terangnya, dan kuat lemahnya', 'Hijau daun muda dan daun tua'], ['Tekstur', 'Kasar atau halus, sungguhan atau hanya terlihat begitu', 'Karung beras, kulit salak']])}${rujuk('seniunsur')}</section>
    <section class="pita"><h2>Seni atau bukan? Pakai pertanyaan yang lebih berguna</h2><div class="petak tiga"><div><h3>Apa yang dicoba?</h3><p>Mirip dengan kenyataan bukan satu-satunya tujuan. Ada karya yang ingin menghibur, mengingatkan, atau mengganggu.</p></div><div><h3>Berhasilkah?</h3><p>Nilai dengan tujuannya sendiri. Poster obral tidak perlu misterius. Lukisan duka tidak perlu cantik.</p></div><div><h3>Aku suka?</h3><p>Boleh tidak suka karya yang bagus, dan boleh suka karya yang lemah. Sebut alasannya, lalu lanjut melihat.</p></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Berkunjung ke pameran tanpa bingung</h2><ul><li>Keliling cepat dulu. Pilih tiga karya saja.</li><li>Lihat satu menit sebelum membaca keterangannya.</li><li>Mundur beberapa langkah, lalu mendekat. Jangan menyentuh.</li><li>Tanya izin sebelum memotret, dan matikan lampu kilat.</li></ul></div><div><h2>Latihan satu gambar sehari</h2><p>Ambil satu gambar yang kamu lewati hari ini: spanduk, bungkus kopi, atau foto keluarga. Tulis satu unsur yang paling berperan.</p><p style="margin-top:12px">Setelah dua minggu, kamu punya empat belas catatan tentang cara orang menarik perhatianmu.</p></div></div></section>
    <section class="pita"><h2>Prompt: teman melihat gambar</h2>${kotakSalin(`Aku ingin belajar membaca gambar ini. [Lampirkan gambar.] Jadilah teman diskusi, bukan penjelas.

1. Tanyakan apa yang kulihat. Tunggu jawabanku
2. Setiap kali aku menyimpulkan, tanyakan bagian mana yang membuatku berpikir begitu
3. Tunjukkan satu hal yang belum kusebut, dan minta aku menduga gunanya
4. Setelah itu, jelaskan garis, gelap terang, warna, dan ruangnya dalam empat kalimat
5. Kalau kamu menyebut judul, seniman, atau tahun, beri tahu seberapa yakin dan bagaimana aku memeriksanya`)}</section>
    <section class="pita gelap"><h2>Sekarang giliran tanganmu</h2><p>Lanjutkan ke <a href="#seni-gambar">Mulai menggambar</a>. Kalau gambarnya membuatmu ingin bercerita, bawa ke <a href="#cerita-ide">Mendapatkan ide cerita</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = [];
      const unsur = i => { const [, b, l, t] = UNSUR[i]; akar.querySelectorAll('[data-b]').forEach(g => { g.style.opacity = !b || b.includes(g.dataset.b) ? 1 : .12; }); $('#l-lihat').textContent = l; $('#l-tanya').textContent = t; tandaiPilih(akar, 'l', i); };
      const hasil = () => { $('#l-hasil').textContent = TANYA.map(([l, c], i) => `${l}: ${(v[i] || '').trim() || c}.`).join('\n'); };
      akar.onclick = e => { if (e.target.dataset.l) unsur(+e.target.dataset.l); };
      akar.oninput = e => { const i = e.target.dataset.i; if (i) { v[i] = e.target.value; hasil(); } };
      unsur(0); hasil();
      return () => { akar.onclick = akar.oninput = null; };
    },
  });
}
