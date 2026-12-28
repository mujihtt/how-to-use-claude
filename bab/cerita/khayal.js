{
  const bersihRantai = r => (Array.isArray(r) ? r : []).filter(x => Array.isArray(x) && typeof x[1] === 'string');
  const jadiTeks = r => r.map(([s, t]) => `${s ? s + ' ' : ''}${t}`).map(t => t[0].toUpperCase() + t.slice(1).replace(/[.,]+$/, '') + (/[!?”]$/.test(t) ? '' : '.')).join(' ');
  bab({
    id: 'cerita-khayal', nama: 'Cerita yang tidak pernah ada',
    html: () => pintu('Mengarang dimulai dari hal yang pernah terjadi', 'Geser perlahan. Kejadian kecil yang nyata berubah menjadi cerita yang tidak pernah ada.',
      `<div class="kertas"><label for="y-t">Seberapa jauh dari kenyataan? <output id="y-n"></output></label><input type="range" id="y-t" min="0" max="${GESER_KHAYAL.length - 1}" step="1"><div aria-live="polite" style="min-height:250px;margin-top:14px"><h3 id="y-j"></h3><p id="y-c" style="font-size:19px;margin-top:8px"></p><p class="kecil" id="y-k" style="margin-top:14px"></p></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Rantai kejadian</h2><p>Sambungkan setiap kejadian dengan “tetapi” atau “karena itu”. Kalau hanya cocok dengan “lalu”, kejadiannya berjajar, belum menjadi cerita.</p>${rujuk('ceritasebab')}
        <div style="margin-top:18px"><label for="y-baru" id="y-label"></label><div class="baris" id="y-sambung" role="group" aria-label="Kata penyambung" style="margin-bottom:10px">${['tetapi', 'karena itu', 'lalu'].map(s => `<button type="button" class="t" data-s="${s}" style="padding:10px 12px">${s}</button>`).join('')}</div><input type="text" id="y-baru" maxlength="240" autocomplete="off"><div class="baris" style="margin-top:12px"><button type="button" class="t u" id="y-tambah">Tambahkan</button><button type="button" class="t" id="y-hapus">Hapus yang terakhir</button></div></div></div>
      <div class="kertas" style="box-shadow:none;background:var(--lembut)"><p class="kecil" id="y-milik"></p><ol id="y-rantai" aria-live="polite" style="margin-top:8px;overflow-wrap:anywhere"></ol><p id="y-saran" style="margin-top:14px;font-weight:600"></p><div class="baris" style="margin-top:14px"><button type="button" class="t" id="y-salin">Salin rantainya</button><button type="button" class="t" id="y-kosong">Mulai baru</button></div></div></div></section>
    <section class="pita lembut"><h2>Supaya yang mustahil terasa benar</h2><div class="petak tiga">${ATURAN_KHAYAL.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div></section>
    <section class="pita"><h2>Pinjam rasanya dari hidupmu</h2><p>Kamu tidak harus pernah mengalami kejadiannya. Cukup pernah merasakan hal yang sama.</p><table class="stack" style="margin-top:18px"><thead><tr><th>Yang pernah kamu rasakan</th><th>Cerita yang tidak pernah ada</th></tr></thead><tbody>${PINJAM_KHAYAL.map(([a, b]) => `<tr><td data-l="Rasa">${a}</td><td data-l="Cerita">${b}</td></tr>`).join('')}</tbody></table></section>
    <section class="pita lembut"><div class="dua"><div><h2>Mengarang bukan berbohong</h2><p>Bedanya ada pada kesepakatan. Pembaca cerpen tahu ia membaca karangan. Penonton video “kisah nyata” tidak.</p><p style="margin-top:12px">Kejujuran itu juga tidak merugikan ceritamu. Menurut rangkuman penelitian, label fakta atau rekaan umumnya tidak mengubah seberapa jauh orang hanyut dalam cerita.</p>${rujuk('ceritalabel')}</div>
      <div><h2>Kalau terinspirasi orang nyata</h2><ul><li>Ubah paling sedikit tiga hal: pekerjaan, tempat, dan urutan kejadian.</li><li>Jangan memakai nama, foto, atau ciri yang hanya ia miliki.</li><li>Kalau ia tetap bisa menebak dirinya, minta izin atau ganti ceritanya.</li></ul></div></div></section>
    <section class="pita"><h2>Minta AI menguji karanganmu</h2>${kotakSalin(`Aku sedang mengarang cerita. Ini rantai kejadiannya:

<rantai>
(tempel rantaimu)
</rantai>

Satu hal yang mustahil di ceritaku: [isi, atau tulis "tidak ada"]

Jangan menambah kejadian dan jangan menulis ceritanya. Tugasmu menguji:
1. Untuk setiap sambungan, apakah kejadian berikutnya memang terjadi KARENA yang sebelumnya? Tandai yang hanya kebetulan
2. Di mana tokohnya memilih, dan di mana ia hanya terbawa?
3. Apakah aturan hal mustahil itu pernah dilanggar?
4. Ajukan tiga pertanyaan yang akan ditanyakan pembaca pintar
5. Tunjukkan satu bagian yang paling mudah ditebak. Jangan beri gantinya, tanyakan dulu apa yang kutakutkan sebagai penulis di bagian itu`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 15 menit</h2><ol class="alir"><li><h3>Ambil satu kejadian</h3><p>Dari <a href="#cerita-ide">catatan idemu</a>. Yang biasa lebih baik.</p></li><li><h3>Ubah tiga kali</h3><p>Ganti orangnya, akibatnya, lalu tambahkan rahasia.</p></li><li><h3>Sambung lima kejadian</h3><p>Pakai rantai di atas, tanpa “lalu”.</p></li><li><h3>Tulis</h3><p>Kembangkan di <a href="#cerita-dunia">Membangun dunia</a>, lanjutkan di <a href="#cerpen-tulis">Tulis ceritamu</a>, atau jadikan konten di <a href="#cerita-bengkel">Bengkel cerita</a>.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let i = 0, s = 'tetapi', r = bersihRantai(ambil('rantai-cerita', []));
      const geser = () => { $('#y-n').textContent = `${i + 1} dari ${GESER_KHAYAL.length}`; ['j', 'c', 'k'].forEach((x, k) => { $('#y-' + x).textContent = GESER_KHAYAL[i][k]; }); };
      const gambar = () => {
        const x = r.length ? r : CONTOH_RANTAI, n = r.filter(y => y[0] === 'lalu').length;
        $('#y-milik').textContent = r.length ? 'Rantaimu' : 'Contoh rekaan, sampai kamu mengisi';
        $('#y-rantai').innerHTML = x.map(([a, t]) => `<li>${a ? `<strong>${a}</strong> ` : ''}${esc(t)}</li>`).join('');
        $('#y-saran').textContent = !r.length ? 'Tidak ada “lalu” di sini. Setiap kejadian menimbulkan yang berikutnya.' : r.length < 3 ? 'Lanjutkan. Apa yang terjadi karena itu?' : n ? `${n} sambungan memakai “lalu”. Coba ganti dengan akibat atau halangan.` : r.length < 6 ? 'Sambungannya kuat. Teruskan sampai ada yang berubah.' : 'Cukup untuk satu cerita. Apakah tokohnya sudah memilih sesuatu?';
        $('#y-label').textContent = r.length ? 'Kejadian berikutnya' : 'Siapa, dan ia ingin apa?'; $('#y-baru').placeholder = r.length ? 'pintunya terkunci dari luar' : CONTOH_RANTAI[0][1];
        $('#y-sambung').hidden = !r.length; $('#y-hapus').hidden = $('#y-kosong').hidden = !r.length;
        akar.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s));
      };
      const ubah = baru => { r = baru; simpan('rantai-cerita', r); gambar(); };
      const tambah = () => { const t = $('#y-baru').value.trim().replace(/^(tetapi|tapi|karena itu|lalu),?\s+/i, ''); if (t) { $('#y-baru').value = ''; ubah([...r, [r.length ? s : '', t]].slice(0, 20)); } $('#y-baru').focus(); };
      $('#y-t').value = 0;
      akar.oninput = e => { if (e.target.id === 'y-t') { i = +e.target.value; geser(); } };
      akar.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'y-baru') { e.preventDefault(); tambah(); } };
      akar.onclick = e => {
        const b = e.target;
        if (b.dataset.s) { s = b.dataset.s; gambar(); }
        if (b.id === 'y-tambah') tambah();
        if (b.id === 'y-hapus') ubah(r.slice(0, -1));
        if (b.id === 'y-kosong') { if (b.dataset.yakin) { delete b.dataset.yakin; b.textContent = 'Mulai baru'; ubah([]); } else { b.dataset.yakin = 1; b.textContent = 'Hapus semuanya?'; setTimeout(() => { delete b.dataset.yakin; b.textContent = 'Mulai baru'; }, 3000); } }
        if (b.id === 'y-salin') salinTeks(jadiTeks(r.length ? r : CONTOH_RANTAI), b);
      };
      geser(); gambar();
      return () => { akar.oninput = akar.onclick = akar.onkeydown = null; };
    },
  });
}
