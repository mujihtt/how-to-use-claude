{
  const L = 640, T = 380, TANAH = 336, RUAS = 64;
  /* [nama, letak dalam satu langkah, penjelasan] */
  const POSE = [['Kontak', 0, 'Tumit depan baru menyentuh lantai. Jarak kedua kaki paling lebar. Gambar pose ini lebih dulu.'], ['Turun', .25, 'Berat jatuh ke kaki depan. Lututnya menekuk dan badan berada di titik paling rendah.'], ['Lewat', .5, 'Satu kaki menopang, kaki lain lewat di sampingnya. Badan harus berada di atas kaki yang menopang.'], ['Naik', .75, 'Kaki belakang mendorong. Badan berada di titik paling tinggi sebelum jatuh ke langkah berikutnya.']];
  const GESER = [['n', 'Bingkai per langkah', 6, 28], ['s', 'Panjang langkah', 12, 56], ['b', 'Naik turun badan', 0, 18], ['c', 'Condong badan', -25, 40], ['a', 'Ayunan tangan', 0, 110]];
  bab({
    id: 'animasi-jalan', nama: 'Siklus jalan',
    html: () => pintu('Berjalan adalah jatuh yang terus dibatalkan', 'Pilih gaya, ubah angkanya, atau hentikan di empat pose penting.',
      `<div class="kertas"><canvas id="j-kanvas" width="${L}" height="${T}" role="img" aria-label="Tokoh sederhana berjalan di tempat" style="${gayaKanvas}"></canvas><div style="margin-top:12px">${barisPilih('j', GAYA_JALAN.map(r => r[0]), 'Gaya jalan')}</div><p id="j-kata" aria-live="polite" style="margin-top:12px;min-height:3.2em"></p><div class="baris"><button type="button" class="t u" id="j-putar">Putar</button>${POSE.map(([p], i) => `<button type="button" class="t" data-q="${i}" style="padding:10px 12px">${p}</button>`).join('')}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:4px 18px;margin-top:12px">${GESER.map(([k, n, a, b]) => `<div><label for="j-${k}">${n} <output id="j-o${k}"></output></label><input type="range" id="j-${k}" data-k="${k}" min="${a}" max="${b}"></div>`).join('')}</div></div>`) + `
    <section class="pita"><h2>Empat pose untuk satu langkah</h2><div class="petak">${POSE.map(([n, , t], i) => `<div><h3>${i + 1}. ${n}</h3><p>${t}</p></div>`).join('')}</div><p style="margin-top:20px">Satu putaran penuh berisi dua langkah, jadi ada delapan pose. Pada langkah kedua, posenya sama tetapi kaki dan tangannya bertukar.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Lembar waktu untuk jalan biasa</h2>${tabelIsi(['Bingkai', 'Pose', 'Badan'], [['1', 'Kontak, kaki kanan di depan', 'Sedang'], ['4', 'Turun', 'Paling rendah'], ['7', 'Lewat', 'Sedang'], ['10', 'Naik', 'Paling tinggi'], ['13', 'Kontak, kaki kiri di depan', 'Sedang'], ['16, 19, 22', 'Turun, lewat, naik', 'Seperti langkah pertama'], ['25', 'Sama dengan bingkai 1', 'Jangan digambar dua kali']])}${rujuk('animjalan')}</div><div><h2>Kenapa bingkai 25 dibuang</h2><p>Kalau gambar pertama muncul lagi di akhir, tokohmu tersendat sekejap di setiap putaran. Siklusnya 24 bingkai: dari 1 sampai 24, lalu kembali ke 1.</p><p style="margin-top:12px">Dengan satu gambar untuk dua bingkai, kamu hanya perlu <strong>12 gambar</strong>. Itu cukup untuk tokoh yang berjalan sejauh apa pun.</p></div></div></section>
    <section class="pita"><h2>Urutan mengerjakannya</h2>${alirIsi([['Dua kontak', 'Kaki kanan depan, lalu kaki kiri depan. Samakan jaraknya.'], ['Lewat', 'Naikkan sedikit badannya, karena kaki penopang lurus.'], ['Turun dan naik', 'Di sinilah berat muncul. Jangan dilewati.'], ['Pinggul dan bahu', 'Bergerak berlawanan. Pinggul kanan maju, bahu kanan mundur.'], ['Tangan', 'Berlawanan dengan kaki, dan sedikit terlambat.'], ['Kepala, rambut, baju', 'Terakhir. Semuanya menyusul badan.']])}<p style="margin-top:18px">Kerjakan kaki dan pinggul sampai benar sebelum menyentuh tangan. Naik turun badan lebih menentukan rasa berat daripada gerak ke samping.</p>${rujuk('animberat')}</section>
    <section class="pita lembut"><h2>Kalau jalannya terasa aneh</h2>${tabelIsi(['Yang terlihat', 'Penyebabnya', 'Perbaikannya'], [['Melayang', 'Badan tidak turun setelah kontak', 'Rendahkan pose “turun”, lalu tekuk lututnya'], ['Kaki tergelincir', 'Kaki yang menapak tidak bergeser rata', 'Samakan jarak geser kaki di setiap gambar, dan samakan dengan latar'], ['Pincang', 'Jarak langkah kanan dan kiri berbeda', 'Tumpuk kedua pose kontak, lalu samakan'], ['Kaki memendek', 'Panjang paha dan betis berubah', 'Gambar kerangkanya dulu dengan panjang tetap'], ['Lutut tersentak', 'Kaki lurus penuh tiba-tiba menekuk', 'Sisakan sedikit tekukan di lutut'], ['Seperti robot', 'Semua bagian berhenti bersamaan', 'Geser gerak tangan dan kepala dua gambar lebih lambat']])}</section>
    <section class="pita"><div class="dua"><div><h2>Watak ada di pinggul dan irama</h2><p>Coba tiga hal ini di alat di atas, satu per satu:</p><ul><li>Tambah bingkai per langkah tanpa mengubah yang lain. Apa ia sedih, atau hanya santai?</li><li>Kembalikan, lalu condongkan badannya ke depan. Mau ke mana ia?</li><li>Nolkan ayunan tangan. Apa yang sedang ia bawa atau sembunyikan?</li></ul></div><div><h2>Amati di jalan</h2><p>Duduk sepuluh menit di tempat ramai. Pilih satu orang, lalu jawab: bagian mana yang memimpin, dada, perut, kepala, atau lutut?</p><p style="margin-top:12px">Jangan merekam orang tanpa izin. Catat dengan coretan garis saja. Jangan pula meniru cara jalan penyandang disabilitas sebagai lelucon.</p></div></div></section>
    <section class="pita lembut"><h2>Prompt: merancang cara jalan tokoh</h2>${kotakSalin(`Bantu aku merancang cara berjalan tokoh ini: [umur, badan, pekerjaan, dan perasaannya saat ini].

1. Ajukan tiga pertanyaan tentang tokohnya. Tunggu jawabanku
2. Tentukan bagian tubuh yang memimpin, dan alasannya
3. Beri angka awal: bingkai per langkah, panjang langkah dibanding tinggi badan, naik turun, dan condongnya
4. Jelaskan perbedaannya dari jalan biasa di empat pose: kontak, turun, lewat, dan naik
5. Beri satu gerak pendukung yang menunjukkan perasaannya
6. Hindari ciri yang mengejek suku, umur, atau disabilitas. Kalau tokohku mengarah ke sana, katakan`)}</section>
    <section class="pita gelap"><h2>Sekarang gambar sendiri</h2><p>Buka <a href="#animasi-lembar">Flipbook di layar</a>. Mulai dari bola, dan simpan siklus jalan untuk minggu ketiga.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), c = $('#j-kanvas').getContext('2d'); let g, i = 0, pose = -1;
      /* Letak telapak terhadap pinggul. u: 0 sampai 1 untuk satu putaran penuh. */
      const telapak = u => { u = ((u % 1) + 1) % 1; if (u < .5) return [g.s * (1 - 4 * u), 0, u < .06 ? -.35 * (1 - u / .06) : u > .38 ? (u - .38) * 5 : 0]; const w = (u - .5) * 2, h = w * w * (3 - 2 * w); return [-g.s + 2 * g.s * h, -g.k * Math.sin(Math.PI * w) ** .8, .6 * (1 - w) - .35 * w]; };
      const kaki = (px, py, u, tebal, warna) => {
        const [fx, fy, putar] = telapak(u), ax = L / 2 + fx, ay = TANAH - 10 + fy - 21 * Math.sin(Math.max(0, putar)), dx = ax - px, dy = ay - py, d = Math.min(Math.hypot(dx, dy), 2 * RUAS - .5), arah = Math.atan2(dy, dx), b = Math.acos(d / (2 * RUAS)), lx = px + RUAS * Math.cos(arah - b), ly = py + RUAS * Math.sin(arah - b), qx = px + d * Math.cos(arah), qy = py + d * Math.sin(arah);
        ruas(c, [[px, py], [lx, ly], [qx, qy]], tebal, warna); ruas(c, [[qx - 5 * Math.cos(putar), qy + 3 - 5 * Math.sin(putar)], [qx + 21 * Math.cos(putar), qy + 3 + 21 * Math.sin(putar)]], tebal * .85, warna);
      };
      const tangan = (bx, by, u, warna) => { const a = Math.PI / 2 + g.a / 100 * Math.cos(2 * Math.PI * (u - .04)), k = a - .25 - g.a / 260; const sx = bx + 44 * Math.cos(a), sy = by + 44 * Math.sin(a); ruas(c, [[bx, by], [sx, sy], [sx + 40 * Math.cos(k), sy + 40 * Math.sin(k)]], 12, warna); };
      const gambar = t => {
        const satu = 2 * g.n / 24, u = pose >= 0 ? POSE[pose][1] / 2 : Math.floor(t * 24) / 24 / satu % 1, m = g.c / 100;
        const px = L / 2, kontak = Math.sqrt((2 * RUAS - 3) ** 2 - (g.s * .85) ** 2), py = TANAH - 10 - kontak + g.rendah + g.b * (.25 - Math.cos(4 * Math.PI * (u - .375))) - (2 * RUAS - 3 - kontak) * .35 * (1 - Math.cos(4 * Math.PI * u)), bx = px + 84 * Math.sin(m), by = py - 84 * Math.cos(m);
        c.fillStyle = '#fff6ec'; c.fillRect(0, 0, L, T); ruas(c, [[0, TANAH], [L, TANAH]], 3, '#2a0d24');
        for (let q = -1; q < 7; q++) { const x = q * 110 + 110 - (pose >= 0 ? u : t / satu) * 4 * g.s % 110; ruas(c, [[x, TANAH + 14], [x + 34, TANAH + 14]], 3, '#2a0d2455'); }
        tangan(bx, by, u, '#8f3a30'); kaki(px, py, u + .5, 17, '#6a4d63');
        ruas(c, [[px, py], [bx, by]], 36, '#d94838'); kaki(px, py, u, 17, '#2a0d24'); tangan(bx, by, u + .5, '#f08a78');
        const hx = bx + 36 * Math.sin(m + g.h), hy = by - 40 * Math.cos((m + g.h) * .8); lingkaran(c, hx, hy, 25, '#c98a62'); lingkaran(c, hx + 14 * Math.cos(g.h), hy - 2 + 14 * Math.sin(g.h), 3.4, '#2a0d24');
      };
      const p = buatPutar($('#j-putar'), t => g && gambar(t));
      const main = $('#j-putar').onclick; $('#j-putar').onclick = () => { pose = -1; tandaiPilih(akar, 'q', -1); main(); };
      const segar = () => { GESER.forEach(([k]) => { $('#j-' + k).value = g[k]; $('#j-o' + k).textContent = Math.round(g[k]); }); tandaiPilih(akar, 'j', i); p.segar(); };
      const gaya = x => { i = x; const [, n, s, b, m, a, h, k, t] = GAYA_JALAN[x]; g = {n, s, b, c: m * 100, a: a * 100, h, k, rendah: x === 3 ? 14 : 0}; $('#j-kata').textContent = t; segar(); };
      akar.onclick = e => { const x = e.target.dataset; if (x.j) gaya(+x.j); if (x.q) { pose = +x.q; p.henti(); p.ke(0); $('#j-kata').textContent = POSE[pose][2]; tandaiPilih(akar, 'q', pose); } };
      akar.oninput = e => { const k = e.target.dataset.k; if (k) { g[k] = +e.target.value; i = -1; $('#j-kata').textContent = `Gayamu sendiri. Satu langkah ${(g.n / 24).toLocaleString('id-ID', {maximumFractionDigits: 2})} detik. Siapa orang ini?`; segar(); } };
      gaya(0);
      return () => { p.henti(); akar.onclick = akar.oninput = null; };
    },
  });
}
