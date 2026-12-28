{
  const PER_KATA = 60 / 130, JEDA = {'/': .6, '//': 1.6};
  const NASKAH = [
    ['Datar', 'Aku salah masuk hajatan sudah salaman sudah makan sate baru sadar pengantinnya tidak kukenal. Masalahnya amplopku sudah masuk kotak dan di amplop itu ada namaku.'],
    ['Dengan jeda', 'Aku salah masuk hajatan. // Sudah salaman, / sudah makan sate, / baru sadar / *pengantinnya* tidak kukenal. // Masalahnya, / amplopku sudah masuk kotak. // Dan di amplop itu, / ada *namaku*.'],
  ];
  const ALAT = [['Jeda', 'Sebelum bagian penting, untuk membuat orang menunggu. Sesudahnya, supaya sempat terasa.'], ['Lambat', 'Saat ada yang genting atau perlu dibayangkan.'], ['Cepat', 'Saat panik, atau untuk melewati bagian yang tidak penting.'], ['Lirih', 'Orang mendekat untuk mendengar. Pakai sekali dalam satu cerita.'], ['Tekanan', 'Satu kata saja di setiap kalimat. Kalau semuanya ditekan, tidak ada yang menonjol.'], ['Diam di akhir', 'Hitung sampai dua di dalam hati. Jangan menutup dengan “ya gitu deh”.']];
  const DENGAR = [['Matanya ke ponsel', 'Lompat ke bagian masalahnya. Jangan menambah penjelasan.'], ['Dahinya berkerut', 'Ada yang tidak jelas. Ulangi siapa dan di mana dengan satu kalimat.'], ['Badannya maju', 'Lambatkan. Mereka sedang menunggu.'], ['Memotong dengan ceritanya sendiri', 'Biarkan. Ceritamu berhasil mengingatkannya pada sesuatu.'], ['Tertawa', 'Berhenti sampai tawanya turun. Kalimat berikutnya tidak akan terdengar.'], ['Tidak ada reaksi', 'Selesaikan dengan tenang. Jangan bertanya “lucu, kan?”.']];
  const urai = t => (t.match(/\*[^*]+\*[^\s*]*|\S+/g) || []).flatMap(x => JEDA[x] ? [{j: JEDA[x], t: x}] : x.replace(/\*/g, '').split(/\s+/).filter(Boolean).map(k => ({k, tekan: /^\*[^*]+\*/.test(x)})));
  const lama = u => u.reduce((n, x) => n + (x.j || PER_KATA * (x.tekan ? 1.5 : 1)), 0);
  bab({
    id: 'cerita-suara', nama: 'Suara, jeda, dan tubuh',
    html: () => pintu('Kalimatnya sama. Jedanya yang membuat orang menunggu', 'Tekan putar, lalu baca keras-keras mengikuti kata yang menyala. Coba kedua versinya.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Versi">${NASKAH.map(([n], i) => `<button type="button" class="t" data-v="${i}">${n}</button>`).join('')}</div><p id="u-layar" style="font:600 22px/1.75 var(--judul);margin:16px 0;min-height:9em"></p><div class="baris"><button type="button" class="t u" id="u-main">Putar</button><span id="u-lama" class="kecil" aria-live="polite"></span></div>
        <label for="u-teks" style="margin-top:18px">Atau tulis ceritamu sendiri</label><textarea id="u-teks" rows="4" maxlength="4000"></textarea><p class="kecil" style="margin-top:8px"><strong>/</strong> jeda pendek, <strong>//</strong> jeda panjang, <strong>*kata*</strong> ditekan. Lamanya dihitung dengan 130 kata per menit, pegangan penyusun.</p></div>`) + `
    <section class="pita"><h2>Enam alat yang sudah kamu punya</h2><div class="petak tiga">${ALAT.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Hafalkan jalannya, bukan kalimatnya</h2><p>Kalau semua kata dihafal, satu kata yang lupa bisa menghentikan segalanya. Cukup hafalkan ini:</p><ol><li><strong>Kalimat pertama</strong>, persis. Di situ gugupmu paling besar.</li><li><strong>Tiga titik</strong> di tengah, masing-masing satu kata. Misalnya: sate, amplop, nama.</li><li><strong>Kalimat terakhir</strong>, persis. Supaya kamu tahu kapan berhenti.</li></ol></div>
      <div><h2>Tubuhmu</h2><ul><li><strong>Mata:</strong> satu orang untuk satu kalimat, lalu pindah.</li><li><strong>Tangan:</strong> tunjukkan ukuran, arah, atau benda. Selain itu, biarkan diam.</li><li><strong>Kaki:</strong> berhenti berjalan saat mengucapkan bagian penting.</li><li><strong>Napas:</strong> buang napas sebelum mulai. Kalimat pertama akan terdengar lebih rendah dan tenang.</li><li><strong>Gugup:</strong> pegang satu benda kecil di dalam cerita, misalnya amplopnya.</li></ul></div></div></section>
    <section class="pita"><h2>Membaca wajah pendengar</h2><table class="stack"><thead><tr><th>Yang kamu lihat</th><th>Yang bisa dilakukan</th></tr></thead><tbody>${DENGAR.map(([a, b]) => `<tr><td><strong>${a}</strong></td><td data-l="Lakukan">${b}</td></tr>`).join('')}</tbody></table><p class="kecil" style="margin-top:14px">Ini tebakan yang masuk akal, bukan rumus. Orang yang menunduk bisa saja sedang mendengarkan.</p></section>
    <section class="pita gelap"><h2>Latihan seminggu</h2><ol class="alir"><li><h3>Hari 1 dan 2</h3><p>Rekam satu cerita. Hitung berapa kali kamu berkata “terus” dan “jadi”.</p></li><li><h3>Hari 3 dan 4</h3><p>Ganti setiap “terus” dengan diam. Rasanya lama sekali. Di rekaman, tidak.</p></li><li><h3>Hari 5 dan 6</h3><p>Ceritakan sambil berdiri di depan cermin, tangan kosong.</p></li><li><h3>Hari 7</h3><p>Ceritakan ke satu orang, tanpa mengatakan bahwa kamu sedang berlatih.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let u = [], jam = 0, main = false;
      const tampil = i => { $('#u-layar').innerHTML = u.map((x, k) => { const kini = main && k === i; return `<span style="padding:2px 3px;border-radius:3px;${kini ? 'background:var(--kuning);color:#2a0d24;' : ''}${x.j ? 'opacity:.55;' : ''}${x.tekan ? 'text-decoration:underline;text-underline-offset:5px;' : ''}">${esc(x.k || x.t)}</span>`; }).join(' '); };
      const henti = () => { clearTimeout(jam); main = false; $('#u-main').textContent = 'Putar'; tampil(-1); };
      const maju = i => { if (i >= u.length) return henti(); tampil(i); jam = setTimeout(() => maju(i + 1), 1000 * lama([u[i]])); };
      const muat = t => { u = urai(t); henti(); $('#u-lama').textContent = u.length ? `Sekitar ${Math.round(lama(u))} detik, ${u.filter(x => x.k).length} kata, ${u.filter(x => x.j).length} jeda` : 'Belum ada tulisan.'; akar.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', NASKAH[b.dataset.v][1] === t)); };
      const isi = t => { $('#u-teks').value = t; simpan('partitur', t); muat(t); };
      akar.oninput = e => { if (e.target.id === 'u-teks') { simpan('partitur', e.target.value); muat(e.target.value); } };
      akar.onclick = e => { const v = e.target.dataset.v; if (v) isi(NASKAH[v][1]); if (e.target.id === 'u-main') { if (main) return henti(); if (!u.length) return; main = true; e.target.textContent = 'Berhenti'; maju(0); } };
      $('#u-teks').value = ambil('partitur', NASKAH[1][1]); muat($('#u-teks').value);
      return () => { clearTimeout(jam); akar.oninput = akar.onclick = null; };
    },
  });
}
