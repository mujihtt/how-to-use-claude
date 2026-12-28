bab({
  id: 'cerita-bengkel', nama: 'Bengkel cerita',
  html: () => pintu('Satu cerita, enam bentuk', 'Isi bahannya sekali. Ceritamu langsung tersusun untuk obrolan, video, carousel, caption, cerita pendek, atau presentasi.',
    `<div class="kertas"><div class="baris" role="group" aria-label="Jenis cerita"><button type="button" class="t" data-j="nyata" style="padding:10px 12px">Benar terjadi</button><button type="button" class="t" data-j="rekaan" style="padding:10px 12px">Rekaan</button></div><div class="dua" style="gap:12px 22px;margin-top:16px">${BAHAN_BENGKEL.map(([k, n]) => `<div><label for="w-${k}">${n}</label><input type="text" id="w-${k}" data-w="${k}" maxlength="240" autocomplete="off"></div>`).join('')}</div>
      <div class="baris" style="margin-top:16px"><button type="button" class="t" id="w-ambil">Ambil dari Cerita pertamamu</button></div><p class="kecil" id="w-info" aria-live="polite" style="margin-top:10px">Isianmu tersimpan di browser ini saja.</p></div>`) + `
  <section class="pita"><h2>Mau dijadikan apa?</h2><div class="baris" role="group" aria-label="Bentuk">${BENTUK_BENGKEL.map(([n], i) => `<button type="button" class="t" data-b="${i}">${n}</button>`).join('')}</div>
    <p id="w-ket" style="margin-top:18px"></p><div id="w-hasil" aria-live="polite"></div><div class="baris" style="margin-top:18px"><button type="button" class="t u" id="w-salin">Salin susunannya</button></div>
    <p class="kecil" style="margin-top:14px">Ini kerangka, bukan naskah jadi. Ucapkan keras-keras, lalu ganti semua kata yang tidak biasa kamu pakai.</p></section>
  <section class="pita lembut"><h2>Bentuknya berubah, bahannya tetap</h2><div class="petak tiga"><div><h3>Yang pindah tempat</h3><p>Konten membuka dengan masalahnya. Obrolan membuka dengan keinginannya, karena temanmu sudah mau mendengar.</p></div><div><h3>Yang tidak boleh hilang</h3><p>Keinginan, halangan, dan pilihan. Tanpa salah satunya, yang tersisa hanya kejadian.</p></div><div><h3>Yang boleh dibuang</h3><p>Nama, tanggal, dan latar belakang. Kembalikan hanya kalau orang menjadi bingung.</p></div></div></section>
  <section class="pita"><div class="dua"><div><h2>Minta AI mencari kelemahannya</h2><p>Promptnya berubah mengikuti bahan dan bentuk yang kamu pilih. AI diminta menunjuk, bukan menulis ulang.</p><div style="margin-top:18px">${kotakClaude('w-claude', 'Tanya Claude')}</div></div><div class="kotak baik"><strong>Prompt</strong><pre id="w-prompt"></pre><button type="button" class="salin">Salin</button></div></div></section>
  <section class="pita gelap"><h2>Latihan: pakai cerita yang sama tiga kali</h2><ol class="alir"><li><h3>Hari pertama</h3><p>Ceritakan ke satu orang memakai bentuk obrolan.</p></li><li><h3>Hari kedua</h3><p>Rekam sebagai video pendek. Satu kali ambil saja.</p></li><li><h3>Hari ketiga</h3><p>Tulis sebagai cerita pendek. Bagian mana yang baru muncul?</p></li><li><h3>Hari keempat</h3><p>Pilih bentuk yang paling hidup, lalu selesaikan. Catat di <a href="#cerita-jalur">Jalan sampai bisa</a>.</p></li></ol></section>`,
  mulai(akar) {
    const $ = s => akar.querySelector(s), d = {j: 'nyata', b: 1, w: {}, ...ambil('bengkel-cerita', {})};
    const terisi = () => BAHAN_BENGKEL.some(([k]) => (d.w[k] || '').trim());
    const nilai = () => Object.fromEntries(BAHAN_BENGKEL.map(([k, , a, b]) => { const t = (d.w[k] || '').trim().replace(/\s+/g, ' ').replace(/[.,]+$/, ''); return [k, terisi() ? t || '...' : d.j === 'nyata' ? a : b]; }));
    const inti = () => BENTUK_BENGKEL[d.b][3](nilai());
    const baris = () => {
      const konten = BENTUK_BENGKEL[d.b][2], x = inti();
      if (d.j === 'rekaan' && konten) x.push(['Keterangan', 'Cerita ini rekaan.', 'Tulis di caption atau di layar, supaya tidak ada yang merasa ditipu.']);
      if (d.j === 'nyata') x.push(['Sebelum dibagikan', 'Adakah orang lain yang bisa dikenali?', 'Minta izin, atau samarkan.']);
      return x;
    };
    const prompt = () => `Aku membuat cerita ${d.j === 'nyata' ? 'dari kejadian nyata' : 'rekaan'} untuk ${BENTUK_BENGKEL[d.b][0].toLowerCase()}. Ini susunannya:

<susunan>
${inti().map(([a, b]) => `${a}: ${b}`).join('\n')}
</susunan>

Jangan menulis ulang. Jawab ini saja:
1. Setelah bagian pertama, pertanyaan apa yang muncul di kepala orang? Kalau tidak ada, katakan
2. Apakah tokohnya memilih sesuatu, atau hanya mengalami?
3. Bagian mana yang bisa dibuang tanpa merusak cerita?
4. Bagian mana yang masih bisa terjadi pada siapa saja? Ajukan satu pertanyaan supaya aku menemukan detail yang lebih khas
5. Apakah akhirnya mudah ditebak?

${d.j === 'nyata' ? 'Ceritanya benar terjadi, jadi jangan menyarankan kejadian tambahan.' : 'Ceritanya rekaan. Kalau ada yang tidak masuk akal, tunjukkan.'} Jangan memuji supaya aku senang.`;
    const gambar = () => {
      const x = baris(); $('#w-ket').textContent = (terisi() ? '' : 'Contoh, sampai kamu mengisi bahannya. ') + BENTUK_BENGKEL[d.b][1];
      $('#w-hasil').innerHTML = x.map(([a, b, c]) => `<div class="temuan"><h3>${a}</h3><p style="font-weight:600;overflow-wrap:anywhere">${esc(b)}</p><p class="kecil">${c}</p></div>`).join('');
      $('#w-prompt').textContent = prompt();
      BAHAN_BENGKEL.forEach(([k, , a, b]) => { $('#w-' + k).placeholder = d.j === 'nyata' ? a : b; });
      akar.querySelectorAll('[data-j]').forEach(b => b.setAttribute('aria-pressed', b.dataset.j === d.j)); akar.querySelectorAll('[data-b]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.b === d.b));
      simpan('bengkel-cerita', d);
    };
    const isiKotak = () => BAHAN_BENGKEL.forEach(([k]) => { $('#w-' + k).value = d.w[k] || ''; });
    akar.oninput = e => { const k = e.target.dataset.w; if (k) { d.w[k] = e.target.value; gambar(); } };
    akar.onclick = e => {
      const b = e.target;
      if (b.dataset.j) { d.j = b.dataset.j; gambar(); }
      if (b.dataset.b) { d.b = +b.dataset.b; gambar(); }
      if (b.id === 'w-salin') salinTeks(`${BENTUK_BENGKEL[d.b][0]}\n\n` + baris().map(([a, t, c]) => `${a}\n${t}\n(${c})`).join('\n\n'), b);
      if (b.id === 'w-ambil') {
        const p = ambil('cerita-pertama', {}), t = k => (p[k] || '').trim();
        if (!t('ingin')) return $('#w-info').textContent = 'Cerita pertamamu masih kosong. Isi dulu di babnya, atau tulis langsung di sini.';
        const sumber = {tokoh: 'Aku', ingin: t('ingin').replace(/^(aku|saya)\s+(ingin|mau)\s+/i, ''), halang: t('halang').replace(/^(tapi|tetapi)\s+/i, ''), pilih: t('laku') && 'aku ' + t('laku').replace(/^(jadi\s+)?(aku|saya)\s+|^jadi\s+/i, ''), akhir: t('akhir').replace(/^akhirnya,?\s+/i, ''), detail: t('detail')};
        let n = 0; for (const [k, s] of Object.entries(sumber)) if (s && !(d.w[k] || '').trim()) { d.w[k] = s; n++; }
        isiKotak(); gambar(); $('#w-info').textContent = n ? `${n} kotak terisi. Yang sudah kamu tulis tidak diubah.` : 'Semua kotak sudah berisi, jadi tidak ada yang diubah.';
      }
    };
    isiKotak(); gambar();
    const lepas = pasangClaude($('#w-claude'), () => terisi() ? {teks: prompt()} : {galat: 'Isi bahan ceritamu dulu.'});
    return () => { akar.oninput = akar.onclick = null; lepas(); };
  },
});
