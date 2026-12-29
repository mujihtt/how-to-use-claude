{
  const L = 480, T = 360, BATAS = 48, TINTA = [['Hitam', '#2a0d24'], ['Merah', '#d94838'], ['Penghapus', '#ffffff']];
  const PALET = [[255, 255, 255], [42, 13, 36], [217, 72, 56], [149, 134, 146], [236, 164, 156], [96, 73, 91], [130, 43, 46], [213, 207, 211]];
  /* Contoh pembuka: satu putaran bola memantul, gambar demi gambar. */
  const contoh = () => [0, 40, 95, 140, 160, 162, 146, 104, 48, 8].map((h, i) => {
    const gepeng = i === 0 ? .62 : i === 2 || i === 8 ? 1.2 : 1, ry = 34 * gepeng, rx = 34 / Math.sqrt(gepeng) / (gepeng < 1 ? Math.sqrt(gepeng) : 1), y = 312 - ry - h * 1.35;
    return [{c: '#2a0d24', w: 5, t: [[30, 315], [450, 315]]}, {c: '#d94838', w: 7, t: Array.from({length: 33}, (_, k) => [240 + rx * Math.cos(k * Math.PI / 16), y + ry * Math.sin(k * Math.PI / 16)])}];
  });
  bab({
    id: 'animasi-lembar', nama: 'Flipbook di layar',
    html: () => pintu('Gambar, balik, gambar lagi', 'Bolanya hanya contoh. Putar dulu, lalu kosongkan dan buat milikmu.',
      `<div class="kertas"><canvas id="h-kanvas" width="${L}" height="${T}" aria-label="Lembar gambar animasi" style="${gayaKanvas};background:#fff;touch-action:none;cursor:crosshair"></canvas><div class="baris" style="margin-top:10px;justify-content:space-between"><button type="button" class="t" id="h-mundur" aria-label="Lembar sebelumnya">←</button><strong id="h-nomor" aria-live="polite"></strong><button type="button" class="t" id="h-maju" aria-label="Lembar berikutnya">→</button></div>
        <div class="baris" style="margin-top:10px"><button type="button" class="t u" id="h-putar">Putar</button><button type="button" class="t" id="h-baru">Lembar baru</button><button type="button" class="t" id="h-salin">Gandakan</button><button type="button" class="t" id="h-urung">Urungkan</button><button type="button" class="t" id="h-buang">Hapus lembar</button><button type="button" class="t" id="h-kosong">Kosongkan semua</button></div><div style="margin-top:12px">${barisPilih('h', TINTA.map(r => r[0]), 'Tinta')}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:4px 18px;margin-top:10px"><div><label for="h-tebal">Tebal <output id="h-otebal"></output></label><input type="range" id="h-tebal" min="2" max="30" value="6"></div><div><label for="h-laju">Gambar per detik <output id="h-olaju"></output></label><input type="range" id="h-laju" min="2" max="24" value="12"></div></div>
        <label style="display:flex;gap:10px;align-items:center;font-weight:400;min-height:44px"><input type="checkbox" id="h-bayang" checked style="width:22px;height:22px;accent-color:#d94838"> Tampilkan bayangan lembar sebelumnya</label><div class="baris"><button type="button" class="t u" id="h-gif">Unduh GIF</button><span id="h-pesan" class="kecil" aria-live="polite"></span></div></div>`) + `
    <section class="pita"><h2>Sebelum mulai</h2><div class="petak tiga"><div><h3>Tidak tersimpan</h3><p>Gambarmu hilang kalau halaman ditutup atau dimuat ulang. Unduh GIF-nya dulu. Tidak ada yang dikirim ke internet.</p></div><div><h3>Paling banyak ${BATAS} lembar</h3><p>Empat detik pada 12 gambar per detik. Itu lebih dari cukup untuk belajar.</p></div><div><h3>Bayangan adalah kertas tipismu</h3><p>Lembar sebelumnya terlihat samar supaya kamu tahu seberapa jauh harus menggeser.</p></div></div></section>
    <section class="pita lembut"><h2>Tujuh latihan, dari lima menit sampai satu sore</h2>${tabelIsi(['Latihan', 'Lembar', 'Caranya', 'Yang dipelajari'], LATIH_FLIPBOOK)}</section>
    <section class="pita"><h2>Cara bekerja supaya tidak tersesat</h2>${alirIsi([['Pose penting dulu', 'Buat hanya lembar awal, tengah, dan akhir. Putar. Kalau maksudnya belum terbaca, jangan lanjut.'], ['Sisipkan', 'Kembali ke satu lembar, tekan “Lembar baru”, lalu gambar di antaranya.'], ['Putar setiap dua lembar', 'Kesalahan kecil lebih mudah dibetulkan sekarang.'], ['Tahan dengan menggandakan', 'Butuh jeda? Gandakan lembarnya dua atau tiga kali.'], ['Rapikan terakhir', 'Coretan kasar yang bergerak benar lebih baik daripada gambar rapi yang kaku.']])}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Versi kertas</h2><ul><li>Pakai buku catatan kecil yang agak tebal.</li><li>Mulai dari halaman paling belakang. Gambar di bawahnya akan tembus.</li><li>Gambar di pojok luar, jauh dari jilidan.</li><li>Dua puluh halaman cukup untuk dua detik.</li></ul></div><div><h2>Versi benda nyata</h2><ul><li>Sandarkan ponsel dan jangan disentuh lagi. Pakai timer untuk memotret.</li><li>Tutup jendela. Awan yang lewat membuat hasilnya berkedip.</li><li>Kunci fokus dan terangnya.</li><li>Geser bendanya paling jauh setebal jari, lalu potret. Dua belas foto menjadi satu detik.</li></ul></div></div></section>
    <section class="pita"><h2>Prompt: soal latihan animasi</h2>${kotakSalin(`Beri aku satu latihan animasi yang selesai dalam [30] menit dengan flipbook sederhana, paling banyak [16] lembar, hanya garis.

Yang sudah bisa kubuat: [misalnya bola memantul].
Yang masih sulit: [misalnya membuat benda terasa berat].

1. Tulis satu adegan yang jelas awal dan akhirnya, tanpa kata-kata
2. Buat daftar nomor lembar: apa yang berubah, dan seberapa jauh
3. Tandai lembar mana yang digambar lebih dulu
4. Beri satu pertanyaan untuk memeriksa hasilnya tanpa melihat contoh
5. Jangan membuat gambarnya. Setelah aku mengirim hasilku, beri satu perbaikan saja`)}</section>
    <section class="pita gelap"><h2>Satu adegan sudah jadi. Bagaimana kalau dua puluh?</h2><p>Lanjutkan ke <a href="#animasi-alur">Dari ide sampai tayang</a> untuk menghitung waktu dan menyusun urutan kerjanya.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), k = $('#h-kanvas'), c = k.getContext('2d', {willReadFrequently: true}); let lembar = contoh(), i = 0, tinta = 0, kini = null, detak = 0, yakin = 0;
      const garis = (g, warna) => { c.globalAlpha = 1; ruas(c, g.t.length > 1 ? g.t : [g.t[0], [g.t[0][0] + .1, g.t[0][1]]], g.w, warna || g.c); };
      const lukis = (n, bayang) => { c.fillStyle = '#fff'; c.fillRect(0, 0, L, T); if (bayang && lembar[n - 1]) lembar[n - 1].forEach(g => garis(g, g.c === '#ffffff' ? g.c : '#f3c9c2')); lembar[n].forEach(g => garis(g)); };
      const segar = () => { lukis(i, !detak && $('#h-bayang').checked); $('#h-nomor').textContent = `Lembar ${i + 1} dari ${lembar.length}`; $('#h-otebal').textContent = $('#h-tebal').value; $('#h-olaju').textContent = $('#h-laju').value; $('#h-baru').disabled = $('#h-salin').disabled = lembar.length >= BATAS; $('#h-urung').disabled = !lembar[i].length; tandaiPilih(akar, 'h', tinta); };
      const henti = () => { clearInterval(detak); detak = 0; $('#h-putar').textContent = 'Putar'; };
      const putar = () => { clearInterval(detak); detak = setInterval(() => { i = (i + 1) % lembar.length; segar(); }, 1000 / $('#h-laju').value); $('#h-putar').textContent = 'Berhenti'; };
      const batal = () => { clearTimeout(yakin); yakin = 0; $('#h-kosong').textContent = 'Kosongkan semua'; };
      const titik = e => { const r = k.getBoundingClientRect(); return [(e.clientX - r.left) * L / r.width, (e.clientY - r.top) * T / r.height]; };
      k.onpointerdown = e => { if (e.button) return; e.preventDefault(); henti(); k.setPointerCapture(e.pointerId); kini = {c: TINTA[tinta][1], w: +$('#h-tebal').value * (tinta === 2 ? 2.5 : 1), t: [titik(e)]}; lembar[i].push(kini); segar(); };
      k.onpointermove = e => { if (!kini) return; (e.getCoalescedEvents?.() || []).concat(e).forEach(x => kini.t.push(titik(x))); segar(); };
      k.onpointerup = k.onpointercancel = () => { kini = null; };
      const unduh = () => {
        henti(); const dekat = new Map(), cari = (r, g, b) => { const n = r << 16 | g << 8 | b; let h = dekat.get(n); if (h === undefined) { let m = 1e9; PALET.forEach(([x, y, z], q) => { const s = (r - x) ** 2 + (g - y) ** 2 + (b - z) ** 2; if (s < m) { m = s; h = q; } }); dekat.set(n, h); } return h; };
        const semua = lembar.map((_, n) => { lukis(n); const a = c.getImageData(0, 0, L, T).data, px = new Uint8Array(L * T); for (let q = 0; q < px.length; q++) px[q] = cari(a[q * 4], a[q * 4 + 1], a[q * 4 + 2]); return px; });
        const f = buatGif(semua, L, T, Math.round(100 / $('#h-laju').value), PALET); unduhBerkas(f, 'animasiku.gif'); $('#h-pesan').textContent = `GIF dibuat: ${lembar.length} lembar, ${angka(f.size / 1024)} KB.`; segar();
      };
      const aksi = {
        'h-mundur': () => { henti(); i = (i - 1 + lembar.length) % lembar.length; }, 'h-maju': () => { henti(); i = (i + 1) % lembar.length; },
        'h-putar': () => (detak ? henti() : putar()), 'h-baru': () => { henti(); lembar.splice(++i, 0, []); }, 'h-salin': () => { henti(); lembar.splice(i + 1, 0, lembar[i].map(g => ({...g, t: [...g.t]}))); i++; },
        'h-urung': () => { henti(); lembar[i].pop(); }, 'h-buang': () => { henti(); if (lembar.length > 1) { lembar.splice(i, 1); i = Math.min(i, lembar.length - 1); } else lembar = [[]]; }, 'h-gif': unduh,
        'h-kosong': () => { if (yakin) { batal(); henti(); lembar = [[]]; i = 0; } else { $('#h-kosong').textContent = 'Klik lagi untuk mengosongkan'; yakin = setTimeout(batal, 4000); } },
      };
      akar.onclick = e => { const {id, dataset} = e.target; if (dataset.h) tinta = +dataset.h; if (aksi[id]) aksi[id](); if (dataset.h || aksi[id]) segar(); };
      akar.oninput = e => { if (e.target.id === 'h-laju' && detak) putar(); segar(); };
      segar();
      return () => { clearInterval(detak); clearTimeout(yakin); akar.onclick = akar.oninput = null; };
    },
  });
}
