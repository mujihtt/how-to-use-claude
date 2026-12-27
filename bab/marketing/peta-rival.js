{
  const KUAT = ['Produk', 'Harga', 'Layanan', 'Jangkauan'], TINGKAT = ['Tidak terlihat', 'Ada tanda', 'Ada bukti'];
  const nol = () => TRIK.map(() => 0), isi = (...p) => { const t = nol(); p.forEach(([i, v]) => { t[i] = v; }); return t; };
  const contoh = () => [{n: 'Rival A', k: [5, 3, 4, 4], t: nol()}, {n: 'Rival B', k: [2, 5, 3, 5], t: isi([0, 1], [1, 1], [3, 2])}, {n: 'Rival C', k: [2, 3, 2, 2], t: isi([10, 2])}];
  const kosong = () => ['Rival A', 'Rival B', 'Rival C'].map(n => ({n, k: [3, 3, 3, 3], t: nol()}));
  /* Batas 3 dari 5 dan bobot tanda atau bukti adalah pegangan penyusun. Tanpa bukti, titik tidak pernah melewati garis tengah. */
  const nilai = r => {
    const kuat = r.k.reduce((a, b) => a + b, 0) / 4, bukti = r.t.filter(x => x === 2).length, tanda = r.t.filter(x => x === 1).length;
    return {kuat, bukti, tanda, x: (kuat - 1) / 4, y: bukti ? Math.min(1, .58 + bukti * .08 + tanda * .02) : Math.min(.45, tanda * .08)};
  };
  const vonis = h => h.bukti ? (h.kuat > 3
      ? ['Kuat, dan terbukti memakai trik', 'Pisahkan dua hal. Pelajari kekuatan aslinya, dan jangan mengejar angkanya karena sebagian mungkin tidak nyata.', 'Laporkan yang terbukti, lalu tonjolkan bukti yang tidak bisa mereka tiru.']
      : ['Lemah, dan bersandar pada trik', 'Ancamannya lebih kecil daripada kelihatannya. Pembeli yang kecewa akan mencari pengganti.', 'Lindungi tokomu, lalu buat halaman yang menjawab keluhan pembeli mereka. Jangan menyebut namanya.'])
    : h.kuat > 3
      ? ['Kuat, tanpa bukti curang', 'Ini rival yang sebenarnya. Mereka menang karena sesuatu yang disukai pembeli.', 'Beli satu produknya sebagai pembeli biasa. Catat tiga hal yang lebih baik darimu, lalu pilih pembeli yang belum mereka layani.']
      : ['Belum menjadi ancaman', 'Mereka tidak menonjol, dan belum ada bukti curang.', 'Periksa lagi sebulan sekali. Pakai waktumu untuk rival yang lebih kuat.'];
  bab({
    id: 'peta-rival', nama: 'Peta rival',
    html: () => pintu('Petakan rivalmu: mana yang benar-benar kuat, mana yang hanya terlihat ramai', 'Titik awalnya contoh. Ganti dengan pengamatanmu sendiri. Catatan hanya tersimpan di peramban ini.',
      `<div class="kertas dua" style="gap:22px 32px"><div><div class="baris" id="r-pilih"></div>
        <label for="r-nama" style="margin-top:14px">Nama samaran</label><input type="text" id="r-nama" maxlength="30" autocomplete="off">
        ${KUAT.map((k, i) => `<div style="margin-top:8px"><label for="r-k${i}">${k} <output id="r-o${i}"></output></label><input type="range" id="r-k${i}" data-k="${i}" min="1" max="5" step="1"></div>`).join('')}</div>
        <div><svg viewBox="0 0 320 330" id="r-peta" role="img" aria-label="Peta kekuatan dan bukti kecurangan rival" style="width:100%;height:auto;display:block"></svg><div aria-live="polite"><h3 id="r-vonis" style="margin-top:14px"></h3><p id="r-ket"></p><p id="r-aksi"></p></div></div></div>`) + `
    <section class="pita"><h2>Apa yang kamu lihat dari <span id="r-siapa"></span>?</h2><p>Pilih “Ada bukti” hanya kalau kamu punya catatan bertanggal dan penjelasan wajarnya sudah tersingkir. Tanda dan cara memeriksanya ada di <a href="#trik-rival">12 trik curang rival</a>.</p>
      <div class="petak" style="margin-top:22px">${KELOMPOK_TRIK.map((k, g) => `<div><h3>${k}</h3>${TRIK.map((t, i) => t[1] === g ? `<label for="r-t${i}" style="display:block;margin-top:12px">${t[0]}</label><select id="r-t${i}" data-t="${i}">${TINGKAT.map((x, v) => `<option value="${v}">${x}</option>`).join('')}</select>` : '').join('')}</div>`).join('')}</div>
      <div class="baris" style="margin-top:26px"><button type="button" class="t" id="r-kosong">Kosongkan peta</button><button type="button" class="t" id="r-contoh">Tampilkan contoh</button></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Bahan yang boleh dikumpulkan</h2><ul><li>Halaman toko, harga, ulasan, dan unggahan yang terbuka untuk umum.</li><li>Iklan yang tayang di Perpustakaan Iklan Meta.</li><li>Pengalamanmu membeli satu produk dan menghubungi layanan mereka.</li><li>Cerita pembeli yang pindah kepadamu.</li></ul></div>
      <div><h2>Batas peta ini</h2><ul><li>Nilainya penilaianmu, jadi mudah condong. Minta satu orang lain mengisinya juga.</li><li>Pengirim ulasan buruk, pesanan fiktif, atau klik palsu jarang bisa dipastikan. Jangan memasangkannya ke satu rival tanpa bukti yang menghubungkan keduanya.</li><li>Bukti di peta ini adalah catatan kerja, bukan putusan bersalah.</li><li>Rival yang curang tidak otomatis membuat produkmu lebih baik.</li></ul></div></div></section>
    <section class="pita gelap"><h2>Minta AI menguji kesimpulanmu</h2><p>Terisi dari petamu, tanpa nama yang kamu tulis.</p><div class="kotak baik" style="margin-top:18px"><strong>Prompt</strong><pre id="r-prompt"></pre><button type="button" class="salin">Salin</button></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let d = ambil('rival', null), p = 0, yakin = '';
      const LABEL = {'r-kosong': 'Kosongkan peta', 'r-contoh': 'Tampilkan contoh'}, batal = () => { yakin = ''; for (const k in LABEL) $('#' + k).textContent = LABEL[k]; };
      if (!Array.isArray(d) || d.length !== 3 || d.some(r => r?.t?.length !== TRIK.length || r?.k?.length !== 4)) d = contoh();
      const nama = r => r.n.trim() || 'Tanpa nama', daftar = (r, v) => TRIK.filter((_, i) => r.t[i] === v).map(t => t[0]).join(', ') || 'tidak ada';
      const gambar = () => {
        const r = d[p], h = nilai(r), v = vonis(h);
        $('#r-pilih').innerHTML = d.map((x, i) => `<button type="button" class="t" data-r="${i}" aria-pressed="${i === p}">${esc(nama(x))}</button>`).join('');
        KUAT.forEach((_, i) => { $('#r-k' + i).value = r.k[i]; $('#r-o' + i).textContent = r.k[i] + ' dari 5'; });
        TRIK.forEach((_, i) => { $('#r-t' + i).value = r.t[i]; });
        $('#r-siapa').textContent = nama(r); $('#r-vonis').textContent = v[0]; $('#r-ket').textContent = v[1]; $('#r-aksi').innerHTML = `<strong>Lakukan:</strong> ${v[2]}`;
        const teks = (x, y, s, a = 'start') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="12" fill="var(--redup)">${s}</text>`;
        const titik = d.map((x, i) => { const n = nilai(x); return {i, x: 26 + n.x * 268, y: 274 - n.y * 228}; });
        /* Arah geser ditetapkan sekali supaya titik yang bertumpuk tidak saling mendorong bolak-balik. */
        titik.forEach((a, i) => { const geser = a.x > 160 ? -26 : 26; while (titik.slice(0, i).some(b => Math.hypot(a.x - b.x, a.y - b.y) < 25)) a.x += geser; });
        $('#r-peta').innerHTML = `<rect x="4" y="24" width="312" height="272" fill="none" stroke="var(--garis)" stroke-width="2"/><path d="M160 24V296M4 160H316" stroke="var(--garis)" stroke-width="2"/>${teks(4, 15, 'Ada bukti curang')}${teks(4, 314, 'Lemah')}${teks(316, 314, 'Kuat', 'end')}${teks(160, 314, 'Belum ada bukti', 'middle')}`
          + titik.map(t => `<g data-r="${t.i}" style="cursor:pointer"><circle cx="${t.x}" cy="${t.y}" r="13" fill="${t.i === p ? 'var(--kuning)' : 'var(--batang)'}" stroke="var(--ink)" stroke-width="2"/><text x="${t.x}" y="${t.y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#2a0d24">${'ABC'[t.i]}</text></g>`).join('');
        $('#r-prompt').textContent = `Bantu saya menilai tiga rival secara dingin. Tugasmu membantah kesimpulan saya, bukan mendukungnya.

Usaha saya: (…). Pembeli saya: (…)
${d.map((x, i) => `
Rival ${'ABC'[i]}
Kekuatan 1 sampai 5: ${KUAT.map((k, j) => `${k.toLowerCase()} ${x.k[j]}`).join(', ')}
Ada tanda: ${daftar(x, 1)}
Ada bukti: ${daftar(x, 2)}
Catatan bertanggal: (…)`).join('\n')}

1. Untuk tiap tanda, tulis penjelasan wajar yang belum saya singkirkan
2. Bukti mana yang lemah, dan apa yang harus dicatat selama 14 hari?
3. Rival mana yang paling mungkin mengambil pembeli saya, dan karena kekuatan apa?
4. Pembeli mana yang belum dilayani ketiganya?
5. Pilih satu langkah untuk minggu ini yang jujur dan bisa diukur

Jangan menyimpulkan siapa pun bersalah. Jangan menyarankan membalas dengan trik yang sama.`;
      };
      const ubah = () => { simpan('rival', d); gambar(); };
      akar.oninput = e => {
        const t = e.target;
        if (t.id === 'r-nama') d[p].n = t.value; else if (t.dataset.k) d[p].k[t.dataset.k] = +t.value; else if (t.dataset.t) d[p].t[t.dataset.t] = +t.value; else return;
        ubah();
      };
      akar.onclick = e => {
        const r = e.target.closest('[data-r]'), id = e.target.id;
        if (LABEL[id] && yakin !== id) { batal(); yakin = id; e.target.textContent = 'Klik lagi, catatanmu akan diganti'; return; }
        batal();
        if (r) { p = +r.dataset.r; const tombol = r.tagName === 'BUTTON'; $('#r-nama').value = d[p].n; gambar(); if (tombol) $(`#r-pilih [data-r="${p}"]`).focus(); }
        else if (LABEL[id]) { d = id === 'r-kosong' ? kosong() : contoh(); p = 0; $('#r-nama').value = d[0].n; ubah(); }
      };
      $('#r-nama').value = d[0].n; gambar();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
