bab({
  id: 'prompt-musik', nama: 'Prompt musik',
  html: () => pintu('“Lagu yang enak” tidak berbunyi apa-apa. Sebutkan tempo dan alatnya', 'Pilih, lalu dengarkan. Empat pilihan ini saja sudah mengubah rasanya.',
    `<div class="kertas">${Object.entries(BUNYI).map(([k, [n, o]]) => `<div class="baris" style="margin-bottom:10px" role="group" aria-label="${n}"><strong style="width:5.4em">${n}</strong>${o.map(([x], i) => `<button type="button" class="t" data-b="${k}" data-n="${i}" style="padding:10px 12px">${x}</button>`).join('')}</div>`).join('')}
      <p id="m-kata" aria-live="polite" style="margin:14px 0;min-height:4.8em"></p><button type="button" class="t u" id="m-main">Dengarkan</button><p class="kecil" style="margin-top:8px">Nada sederhana dari browser, bukan hasil AI.</p></div>`) + `
  <section class="pita"><h2>Rakit prompt musikmu</h2><p>Jenis musik ditulis paling depan. Kalau ada lirik, tulis satu kalimat per baris.</p>${rakitMedia(RAKIT_MUSIK)}
    <div id="m-suku" style="margin:24px 0 18px"></div>${rujuk('mlyria', 'mlyriapro')}</section>
  <section class="pita lembut"><h2>Menempelkannya di alat yang berbeda</h2><div class="dua"><div><h3>Gemini</h3><p>Tempel semuanya sekaligus. Tulisan “Lyrics:” memberi tahu bagian mana yang harus dinyanyikan. Kata di dalam kurung dinyanyikan suara latar.</p></div><div><h3>Suno</h3><p>Pindah ke mode lanjutan. Bagian sebelum “Lyrics:” masuk ke kolom gaya, liriknya masuk ke kolom lirik, dan isi “Tanpa” masuk ke Exclude Styles.</p></div></div>${rujuk('mlyria', 'msunocatatan', 'msunokata')}</section>
  <section class="pita"><h2>Arti tanda bagian</h2><table class="stack"><thead><tr><th>Tanda</th><th>Tugasnya</th><th>Isinya</th></tr></thead><tbody>${[
    ['[Intro]', 'Pembuka', 'Beberapa detik saja untuk video pendek'], ['[Verse]', 'Cerita', 'Kata-katanya berganti setiap bait'], ['[Chorus]', 'Bagian yang diingat', 'Kata yang sama, diulang'], ['[Bridge]', 'Belokan', 'Nada atau sudut cerita yang lain, sekali saja'], ['[Outro]', 'Penutup', 'Mereda, atau berhenti tegas'],
  ].map(([a, b, c]) => `<tr><td><strong>${a}</strong></td><td data-l="Tugasnya">${b}</td><td data-l="Isinya">${c}</td></tr>`).join('')}</tbody></table>${rujuk('mlyria', 'msunokata')}</section>
  <section class="pita lembut"><h2>Kalau hasilnya meleset</h2><div class="petak"><div><h3>Pengucapannya aneh</h3><p>Tulis kata sesuai bunyinya. “UMKM” menjadi “u em ka em”, dan “25 ribu” menjadi “dua puluh lima ribu”.</p></div><div><h3>Liriknya terasa kosong</h3><p>Ganti kata perasaan dengan benda. “Aku rindu ibu” menjadi “lampu dapur masih menyala”.</p></div><div><h3>Terlalu ramai untuk video</h3><p>Tulis “tanpa vokal, tanpa melodi yang menonjol”. Musik latar tidak perlu menarik perhatian.</p></div><div><h3>Hampir pas</h3><p>Jangan ulang dari awal. Sebutkan bagian dan perubahannya: “Di chorus kedua, kurangi drum. Yang lain tetap sama.”</p></div></div></section>
  <section class="pita gelap"><h2>Alatnya, per 28 Desember 2026</h2><p>Gemini memakai Lyria dan menawarkan lagu pendek sekitar 1 menit atau lagu penuh 2 sampai 3 menit, untuk usia 18 tahun ke atas. Bahasa Indonesia tidak ada di daftar bahasa yang diumumkan Google untuk Lyria 3, jadi dengarkan pelafalannya sebelum dipakai.</p><p>Di Suno, lagu dari paket gratis tidak boleh dipakai mencari uang. Rinciannya ada di <a href="#media-izin">Boleh dipakai jualan?</a></p>${rujuk('mmusikapp', 'mlyriapro', 'msunopribadi')}</section>`,
  mulai(akar) {
    const $ = s => akar.querySelector(s), v = {tempo: 1, nada: 0, alat: 0, gebuk: 0};
    let main = false;
    const p = pemutarBunyi(() => { main = false; gambar(); });
    const gambar = () => {
      const k = Object.keys(BUNYI).map(x => BUNYI[x][1][v[x]][1]).join(', ');
      $('#m-kata').textContent = `“${k[0].toUpperCase() + k.slice(1)}.”`; $('#m-main').textContent = main ? 'Hentikan' : 'Dengarkan';
      akar.querySelectorAll('[data-b]').forEach(b => b.setAttribute('aria-pressed', v[b.dataset.b] === +b.dataset.n));
    };
    akar.onclick = e => {
      const {b, n} = e.target.dataset;
      if (b) { v[b] = +n; if (main) p.main(v); gambar(); }
      if (e.target.id === 'm-main') { main = !main; main ? p.main(v) : p.henti(); gambar(); }
    };
    gambar();
    const lepas = pasangRakit(akar, RAKIT_MUSIK, x => {
      const b = barisLirik(x.lirik);
      $('#m-suku').innerHTML = b.length ? `<h3>Panjang setiap baris</h3><p class="kecil">Hitungan suku kata perkiraan. Suara latar di dalam kurung tidak dihitung.</p>${b.map(t => { const n = sukuKata(t.replace(/\(.*?\)/g, '')); return `<div style="display:grid;grid-template-columns:2em minmax(0,1fr);gap:4px 12px;align-items:center;margin-top:8px"><strong>${n}</strong><div><span>${esc(t)}</span><div style="height:8px;border-radius:2px;background:var(--koral,#d94838);width:${Math.min(100, n * 6)}%"></div></div></div>`; }).join('')}` : '';
    });
    return () => { akar.onclick = null; p.henti(); lepas(); };
  },
});
