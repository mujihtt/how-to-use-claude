{
  const KOLOM = [
    ['tugas', 'Tugas', 'Kata kerja dan hasil yang kamu mau', 2],
    ['konteks', 'Konteks dan tujuan', 'Situasinya apa, dan kenapa kamu butuh ini?', 3],
    ['pembaca', 'Pembaca dan nada', 'Siapa yang membaca, bagaimana nadanya?', 2],
    ['contoh', 'Contoh hasil yang kamu suka', 'Boleh kosong. Sangat membantu untuk nada dan format.', 2],
    ['format', 'Format', 'Bentuk, panjang, bagian yang harus ada', 2],
    ['ukur', 'Tolok ukur', 'Syarat yang bisa dicek', 2],
    ['bahan', 'Bahan', 'Dokumen, data, atau kode. Boleh kosong.', 3],
  ];
  /* Bahan panjang di atas, permintaan di bawah. */
  const susun = (v, tag) => {
    const t = k => (v[k] || '').trim(), h = [];
    if (tag) {
      for (const k of ['bahan', 'konteks', 'pembaca', 'contoh']) if (t(k)) h.push(`<${k}>\n${t(k)}\n</${k}>`);
      if (t('tugas')) h.push(`<tugas>\n${t('tugas')}\n</tugas>`);
      for (const k of ['format', 'ukur']) if (t(k)) h.push(`<${k === 'ukur' ? 'tolok_ukur' : k}>\n${t(k)}\n</${k === 'ukur' ? 'tolok_ukur' : k}>`);
    } else {
      if (t('bahan')) h.push(`Bahan:\n${t('bahan')}`);
      if (t('tugas')) h.push(t('tugas'));
      for (const [k, j] of [['konteks', 'Konteks'], ['pembaca', 'Pembaca dan nada'], ['contoh', 'Contoh yang saya suka'], ['format', 'Format'], ['ukur', 'Pastikan']]) if (t(k)) h.push(`${j}: ${t(k)}`);
    }
    return h.join('\n\n');
  };
  /* Saran sederhana berbasis aturan, bukan penilaian AI. */
  const saran = v => {
    const s = [], t = k => (v[k] || '').trim();
    if (t('tugas').split(/\s+/).length < 5) s.push('Tugasnya masih sangat pendek. Tulis kata kerja dan wujud hasilnya.');
    if (!t('konteks')) s.push('Tambahkan tujuan. Tanpa itu AI menebak situasimu.');
    if (!t('format')) s.push('Tentukan bentuk dan panjang hasil.');
    if (!t('ukur')) s.push('Tulis satu syarat yang bisa dicek.');
    if (/\b(bagus|menarik|keren|terbaik|maksimal|profesional)\b/i.test(t('tugas') + t('format'))) s.push('Ada kata kabur seperti “bagus” atau “menarik”. Ganti dengan ciri yang terlihat.');
    if (/\(tempel|\(lampirkan/.test(t('bahan') + t('contoh'))) s.push('Ganti tanda (tempel …) dengan bahan aslimu.');
    return s;
  };

  bab({
    id: 'rakit', nama: 'Rakit prompt',
    html: () => pintu('Rakit prompt milikmu', 'Pilih kebutuhan yang paling dekat, lalu ubah isinya. Prompt di bawah tersusun otomatis.',
      `<div class="papan">${TEMPLAT.map((t, i) => `<button type="button" class="m" data-i="${i}">${t.n}</button>`).join('')}<button type="button" class="m p" data-i="-1">Kosongkan</button></div>`) + `
    <section class="pita">
      <div class="dua">
        <form id="r-form" style="display:grid;gap:16px">${KOLOM.map(([k, j, p, b]) => `<div><label for="r-${k}">${j}</label><textarea id="r-${k}" rows="${b}" placeholder="${p}"></textarea></div>`).join('')}</form>
        <div style="display:grid;gap:16px">
          <div class="baris"><button type="button" class="t" id="r-tag" aria-pressed="false">Pakai tag</button><span class="kecil">Tag berguna bila bahannya panjang.</span></div>
          <div class="kotak baik"><strong>Prompt siap pakai</strong><pre id="r-hasil"></pre><button type="button" class="salin">Salin</button></div>
          <div id="r-saran" aria-live="polite"></div>
          <div id="r-coba" hidden><button type="button" class="t u" id="r-kirim">Coba ke Claude</button> <button type="button" class="t" id="r-stop" hidden>Hentikan</button>
            <p class="kecil" style="margin-top:8px">Memakai kuota akun Claude milikmu. Jangan sertakan data rahasia.</p><div class="kotak" id="r-jwb" hidden><strong>Jawaban Claude</strong><pre></pre></div></div>
        </div>
      </div>
    </section>`,

    mulai(akar) {
      const $ = s => akar.querySelector(s), form = $('#r-form');
      let tag = ambil('rakit-tag', false), batal = null, hidup = true;
      const baca = () => Object.fromEntries(KOLOM.map(([k]) => [k, $('#r-' + k).value]));
      const isi = v => { for (const [k] of KOLOM) $('#r-' + k).value = v[k] || ''; };
      const gambar = () => {
        const v = baca(), s = saran(v);
        $('#r-hasil').textContent = susun(v, tag) || 'Isi kolom Tugas untuk memulai.';
        $('#r-tag').setAttribute('aria-pressed', tag);
        $('#r-saran').innerHTML = s.length ? `<h3>Bisa lebih kuat</h3><ul>${s.map(x => `<li>${x}</li>`).join('')}</ul>` : '<h3>Siap dikirim</h3><p>Semua bagian penting sudah terisi.</p>';
        simpan('rakit', v); simpan('rakit-tag', tag);
      };
      isi(ambil('rakit', TEMPLAT[0])); gambar();
      form.oninput = gambar; form.onsubmit = e => e.preventDefault();

      let sample = null;
      window.claude?.use?.('sample').then(s => { sample = s; if (s && hidup) $('#r-coba').hidden = false; }).catch(() => {});
      const kirim = async () => {
        const v = baca(), kotakJ = $('#r-jwb'), pre = kotakJ.querySelector('pre'), tb = $('#r-kirim');
        kotakJ.hidden = false;
        if (!v.tugas.trim()) { pre.textContent = 'Isi kolom Tugas dulu.'; return; }
        const kendali = batal = new AbortController(); tb.disabled = true; $('#r-stop').hidden = false; pre.textContent = 'Menunggu jawaban…';
        try {
          const r = await sample(susun(v, tag), {signal: kendali.signal, modelTier: 'default', onText: ({text}) => { pre.textContent = text; }});
          pre.textContent = r.text + (r.truncated ? '\n\n(Jawaban terpotong karena terlalu panjang.)' : '');
        } catch (e) {
          pre.textContent = kendali.signal.aborted ? (e?.text || 'Dihentikan.')
            : e?.code === 'rate_limited' ? 'Batas pemakaian tercapai. Coba lagi nanti.'
            : e?.code === 'not_granted' ? 'Izin tidak diberikan. Kamu tetap bisa menyalin promptnya.'
            : 'Claude belum bisa menjawab. Salin promptnya dan coba langsung di aplikasi.';
          if (e?.code === 'not_granted') tb.hidden = true;
        } finally { tb.disabled = false; $('#r-stop') && ($('#r-stop').hidden = true); }
      };
      akar.onclick = e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.dataset.i) { isi(TEMPLAT[t.dataset.i] || {}); gambar(); $('#r-tugas').focus({preventScroll: t.dataset.i !== '-1'}); }
        else if (t.id === 'r-tag') { tag = !tag; gambar(); }
        else if (t.id === 'r-kirim') kirim();
        else if (t.id === 'r-stop') batal?.abort();
      };
      return () => { hidup = false; batal?.abort(); akar.onclick = null; };
    },
  });
}
