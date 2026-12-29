{
  const SAKLAR = [['gepeng', 'Gepeng dan mulur'], ['ancang', 'Ancang-ancang'], ['lengkung', 'Lengkung'], ['lambat', 'Melambat di puncak'], ['susul', 'Susulan'], ['lebih', 'Melebihkan']];
  const L = 640, T = 340, TANAH = 296, LAMA = 2.2;
  bab({
    id: 'animasi-prinsip', nama: 'Dua belas prinsip animasi',
    html: () => pintu('Matikan semuanya, dan lompatannya mati', 'Nyalakan satu prinsip setiap kali. Rasakan apa yang ditambahkannya.',
      `<div class="kertas"><canvas id="r-kanvas" width="${L}" height="${T}" role="img" aria-label="Makhluk bulat melompat bolak-balik" style="${gayaKanvas}"></canvas><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:0 14px;margin-top:10px">${SAKLAR.map(([k, n]) => `<label style="display:flex;gap:10px;align-items:center;font-weight:400;min-height:44px;cursor:pointer"><input type="checkbox" data-v="${k}" style="width:22px;height:22px;flex:none;accent-color:#d94838">${n}</label>`).join('')}</div>
        <div class="baris" style="margin-top:8px"><button type="button" class="t u" id="r-putar">Putar</button><button type="button" class="t" id="r-semua">Nyalakan semua</button><button type="button" class="t" id="r-mati">Matikan semua</button></div><label style="margin-top:10px" for="r-pelan">Kecepatan putar</label><input type="range" id="r-pelan" min="15" max="100" value="100"><p id="r-kata" aria-live="polite" style="min-height:3.2em"></p></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Dari mana datangnya</h2><p>Frank Thomas dan Ollie Johnston, dua animator Disney, merangkum dua belas prinsip ini dalam buku <em>The Illusion of Life</em> pada 1981. Tujuannya membuat gambar terasa punya berat, niat, dan perasaan.</p>${rujuk('animprinsip')}</div><div><h2>Masih berlaku di komputer</h2><p>Pada 1987 John Lasseter, yang kemudian menyutradarai <em>Toy Story</em>, menulis cara memakainya di animasi tiga dimensi. Kekhawatirannya: komputer memudahkan lebih banyak orang membuat animasi yang buruk.</p>${rujuk('animlasseter')}<p style="margin-top:12px">Hal yang sama bisa dikatakan tentang video AI sekarang.</p></div></div></section>
    <section class="pita lembut"><h2>Kedua belasnya, dengan kesalahannya</h2>${tabelIsi(['Prinsip', 'Intinya', 'Lihat di sekitarmu', 'Kesalahan pemula'], PRINSIP_ANIMASI.map(([n, a, i, c, s], x) => [`${x + 1}. ${n}<br><small><em>${a}</em></small>`, i, c, s]))}<p class="kecil" style="margin-top:14px">Contoh sehari-hari dan daftar kesalahan adalah pegangan penyusun.</p></section>
    <section class="pita"><h2>Pelajari dalam urutan ini</h2><p>Dua belas sekaligus terlalu banyak. Setiap latihan di bawah memakai benda yang mudah digambar, supaya perhatianmu ada di geraknya.</p>${alirIsi([['Bola karet', 'Waktu, jarak antargambar, gepeng dan mulur.'], ['Bola besi', 'Benda yang sama, berat yang lain. Pantulannya rendah dan cepat berhenti.'], ['Bandul', 'Lengkung dan melambat di ujung.'], ['Karung beras', 'Ancang-ancang dan perasaan, tanpa wajah.'], ['Bola berekor', 'Susulan. Ekornya selalu terlambat.'], ['Orang menoleh', 'Penataan adegan dan niat. Mata bergerak lebih dulu, lalu kepala, lalu bahu.']])}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Berat adalah soal waktu</h2><p>Bola karet dan bola besi bisa digambar dengan lingkaran yang persis sama. Penonton membedakannya dari tiga hal:</p><ul><li>Seberapa tinggi pantulannya dibanding yang sebelumnya.</li><li>Seberapa lama ia diam di puncak.</li><li>Seberapa banyak bentuknya berubah saat menyentuh lantai.</li></ul></div><div><h2>Kapan prinsip ini dilanggar</h2><ul><li>Robot dan mesin: matikan lengkung dan lambatnya.</li><li>Komedi: berhenti mendadak, tanpa susulan, bisa lebih lucu.</li><li>Tombol aplikasi: bentuk yang terlalu kenyal membuat orang tidak sabar.</li><li>Film realistis: tetap dipakai, tetapi halus sampai tidak disadari.</li></ul></div></div></section>
    <section class="pita"><h2>Prompt: pemeriksa animasi</h2>${kotakSalin(`Periksa animasiku. [Lampirkan GIF, video, atau gambar berurutan.] Maksud adegannya: [tokoh melakukan apa, dan perasaannya].

1. Tulis dulu apa yang kamu tangkap dari geraknya, tanpa membaca maksudku. Apakah cocok?
2. Pilih paling banyak dua dari dua belas prinsip animasi yang paling lemah. Tunjukkan di gambar keberapa
3. Untuk masing-masing, beri satu perbaikan yang bisa dikerjakan dalam setengah jam: tambah, buang, geser, atau tahan gambar tertentu
4. Sebutkan satu bagian yang sudah berhasil dan jangan diubah
5. Kalau kamu tidak bisa melihat semua gambarnya, katakan. Jangan menebak`)}</section>
    <section class="pita gelap"><h2>Prinsip yang paling sering menentukan</h2><p>Kalau hanya sempat mempelajari satu, pelajari waktu. Lanjutkan ke <a href="#animasi-waktu">Waktu dan jarak</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), c = $('#r-kanvas').getContext('2d'), v = {}; let laju = 1, t = 0, lama = 0;
      const jepit = x => Math.min(1, Math.max(0, x)), halus = x => jepit(x) * jepit(x) * (3 - 2 * jepit(x));
      /* Letak dan bentuk makhluk pada waktu t. */
      const badan = w => {
        const putaran = Math.floor(w / LAMA), u = w - putaran * LAMA, kanan = ((putaran % 2) + 2) % 2 === 0, q = v.lebih ? 1.5 : 1, tinggi = v.lebih ? 165 : 115, A = .75, B = 1.35;
        let p = jepit((u - A) / (B - A)), y = 0, sy = 1, miring = 0;
        if (v.lambat) p += .55 * Math.sin(2 * Math.PI * p) / (2 * Math.PI);
        if (u > A && u < B) { y = tinggi * (v.lengkung ? 4 * p * (1 - p) : 1 - Math.abs(2 * p - 1)); if (v.gepeng) { sy = 1 + .28 * q * Math.abs(1 - 2 * p); miring = (p < .5 ? 1 : -1) * .3 * Math.abs(1 - 2 * p); } }
        if (v.ancang && u > .3 && u <= A) sy = 1 - .26 * q * Math.sin(Math.PI * jepit((u - .3) / (A - .3)) ** 1.6);
        if (v.gepeng && u >= B) sy = 1 - .34 * q * Math.exp(-5 * (u - B)) * Math.cos(16 * (u - B));
        const geser = v.ancang && u > .3 && u <= A ? -14 * Math.sin(Math.PI * jepit((u - .3) / (A - .3))) : 0, arah = kanan ? 1 : -1;
        return {x: L / 2 + arah * (-200 + 400 * p + geser), y: TANAH - y, sy, sx: 1 / Math.sqrt(sy) / (sy < 1 ? Math.sqrt(sy) : 1), miring: miring * arah, arah: u > 1.9 ? -arah * halus((u - 1.9) / .3) + arah * (1 - halus((u - 1.9) / .3)) : arah};
      };
      const gambar = asli => {
        t += Math.max(0, asli - lama) * laju; lama = asli;
        const b = badan(t), R = 36, antena = v.susul ? badan(t - .11) : b;
        c.fillStyle = '#fff6ec'; c.fillRect(0, 0, L, T); ruas(c, [[0, TANAH], [L, TANAH]], 3, '#2a0d24');
        c.fillStyle = '#2a0d2430'; c.beginPath(); c.ellipse(b.x, TANAH + 3, R * (1 - (TANAH - b.y) / 420), 6, 0, 0, 7); c.fill();
        const atas = b.y - 2 * R * b.sy, ujung = [b.x + (antena.x - b.x) * .9, atas - 34 + (antena.y - b.y) * .55 + (v.susul ? (antena.sy - b.sy) * -40 : 0)];
        c.strokeStyle = '#2a0d24'; c.lineWidth = 5; c.beginPath(); c.moveTo(b.x, atas + 5); c.quadraticCurveTo(b.x, atas - 18, ...ujung); c.stroke(); lingkaran(c, ...ujung, 8, '#ffd23f');
        c.save(); c.translate(b.x, b.y - R * b.sy); c.rotate(b.miring); c.scale(b.sx, b.sy); lingkaran(c, 0, 0, R, '#d94838'); [-9, 13].forEach(x => { lingkaran(c, x * b.arah + 6 * b.arah, -8, 7, '#fff'); lingkaran(c, x * b.arah + 8 * b.arah, -8, 3.4, '#2a0d24'); }); c.restore();
      };
      const kata = () => { const n = SAKLAR.filter(([k]) => v[k]).length; $('#r-kata').textContent = !n ? 'Lompat dari titik ke titik. Benar secara letak, tetapi tidak ada yang hidup.' : n === SAKLAR.length ? 'Semua menyala. Bandingkan dengan mematikan satu, terutama ancang-ancang.' : v.lebih && n === 1 ? 'Dilebihkan tanpa dasar yang lain. Lebih tinggi, tetapi tetap kaku.' : `${n} menyala. Mana yang paling mengubah rasanya?`; };
      const p = buatPutar($('#r-putar'), gambar);
      const segar = () => { akar.querySelectorAll('[data-v]').forEach(x => { x.checked = !!v[x.dataset.v]; }); kata(); p.segar(); };
      akar.onchange = e => { const k = e.target.dataset.v; if (k) { v[k] = e.target.checked; segar(); } };
      akar.oninput = e => { if (e.target.id === 'r-pelan') laju = e.target.value / 100; };
      akar.onclick = e => { const y = {'r-semua': true, 'r-mati': false}[e.target.id]; if (y !== undefined) { SAKLAR.forEach(([k]) => { v[k] = y; }); segar(); } };
      segar();
      return () => { p.henti(); akar.onchange = akar.oninput = akar.onclick = null; };
    },
  });
}
