bab({
  id: 'explainer-susun', nama: 'Susun explainermu',
  html: () => pintu('Dari topik kering ke naskah yang ditunggu', 'Isi delapan bahan. Urutannya disusun supaya jawabannya tidak keluar terlalu cepat.',
    `<div class="kertas"><div class="dua" style="gap:12px 22px">${BAHAN_JELAS.map(([k, n, c]) => `<div><label for="q-${k}">${n}</label><input type="text" id="q-${k}" data-q="${k}" maxlength="240" autocomplete="off" placeholder="${c}"></div>`).join('')}</div><p class="kecil" style="margin-top:14px">Isianmu tersimpan di browser ini saja.</p></div>`) + `
  <section class="pita"><h2>Susunannya</h2><div class="dua"><div><p class="kecil">Cara membuka</p><div class="baris" role="group" aria-label="Cara membuka">${BUKA_JELAS.map(([n], i) => `<button type="button" class="t" data-b="${i}">${n}</button>`).join('')}</div></div><div><p class="kecil">Panjang</p><div class="baris" role="group" aria-label="Panjang">${DURASI_JELAS.map(([n], i) => `<button type="button" class="t" data-d="${i}">${n}</button>`).join('')}</div></div></div>
    <p id="q-ket" style="margin-top:18px"></p><div id="q-hasil" aria-live="polite"></div><div class="baris" style="margin-top:18px"><button type="button" class="t u" id="q-salin">Salin susunannya</button></div><p class="kecil" style="margin-top:12px">Pembagian waktu dan 130 kata per menit adalah pegangan penyusun.</p></section>
  <section class="pita lembut"><div class="dua"><div><h2>Di mana penonton bisa bosan?</h2><label for="q-naskah">Tempel naskahmu, satu paragraf untuk satu bagian</label><textarea id="q-naskah" rows="14" maxlength="20000"></textarea><div class="baris" style="margin-top:12px"><button type="button" class="t" id="q-contoh">Pakai contoh yang datar</button></div><p class="kecil" style="margin-top:10px">Pemeriksaan ini hanya mencari pola kata. Naskah yang lolos belum tentu seru, dan yang ditandai belum tentu buruk.</p></div><div><h2>Hasilnya</h2><div id="q-periksa" aria-live="polite" style="margin-top:14px"></div></div></div></section>
  <section class="pita"><div class="dua"><div><h2>Minta AI memeriksa faktanya</h2><p>Kesalahan di dalam cerita yang lancar sulit terlihat. Jadi faktanya diperiksa dulu, gayanya belakangan. AI juga bisa keliru, jadi buka sendiri sumbernya.</p><div style="margin-top:18px">${kotakClaude('q-claude', 'Tanya Claude')}</div></div><div class="kotak baik"><strong>Prompt</strong><pre id="q-prompt"></pre><button type="button" class="salin">Salin</button></div></div></section>
  <section class="pita gelap"><h2>Sebelum direkam</h2><ol class="alir"><li><h3>Tes tetangga</h3><p>Bacakan sampai pertanyaannya, lalu berhenti. Kalau ia tidak bertanya “terus?”, ganti pembukanya.</p></li><li><h3>Tes balik</h3><p>Sesudah selesai, minta ia menjelaskan kembali. Yang hilang adalah bagian yang belum jelas.</p></li><li><h3>Tes gunting</h3><p>Hapus lelucon atau selingan. Kalau penjelasannya tetap utuh, biarkan terhapus.</p></li><li><h3>Rekam sekali</h3><p>Dengarkan bagian “ternyata”. Terlalu cepat? Tambah jeda sebelumnya.</p></li></ol></section>`,
  mulai(akar) {
    const $ = s => akar.querySelector(s), d = {b: 0, d: 0, v: {}, n: '', ...ambil('explainer', {})};
    const terisi = () => BAHAN_JELAS.some(([k]) => (d.v[k] || '').trim());
    const nilai = () => Object.fromEntries(BAHAN_JELAS.map(([k, , c]) => { const t = (d.v[k] || '').trim().replace(/\s+/g, ' ').replace(/[.,]+$/, ''); return [k, terisi() ? t || '...' : c]; }));
    const baris = () => {
      const v = nilai(), tanya = v.tanya === '...' || /\?$/.test(v.tanya) ? v.tanya : v.tanya + '?'; let t = 0;
      const isi = [...BUKA_JELAS[d.b][1]({...v, tanya}), [v.satu, v.dua], [`Ternyata ${v.jawab}`], [/^(seperti|mirip|ibarat)\b/i.test(v.umpama) || v.umpama === '...' ? v.umpama : `seperti ${v.umpama}`, 'Baru sebut istilahnya di sini'], [v.guna]];
      return LANGKAH_JELAS.map(([n, , p], i) => { const lama = p * DURASI_JELAS[d.d][1], x = {n: BUKA_JELAS[d.b][2][i] || n, jam: `${jamJelas(t)} sampai ${jamJelas(t + lama)}`, kata: Math.round(lama / 60 * 130 / 5) * 5, isi: isi[i].map(jadiKalimat).join(' ')}; t += lama; return x; });
    };
    const prompt = () => `Aku membuat explainer ${DURASI_JELAS[d.d][0]} yang dibawakan sebagai cerita. Ini susunannya:

<susunan>
${baris().map(x => `${x.jam} | ${x.n}: ${x.isi}`).join('\n')}
</susunan>

Kerjakan berurutan dan jangan menulis naskahnya:
1. Periksa faktanya. Untuk setiap pernyataan, tulis: benar, keliru, terlalu disederhanakan, atau kamu tidak yakin. Sebutkan jenis sumber yang harus kubuka untuk memastikannya. Jangan mengarang judul atau tautan
2. Apakah jawabannya bocor sebelum bagian "Ternyata"? Tunjukkan kalimatnya
3. Apakah kedua petunjuk benar-benar mengarah ke jawabannya?
4. Di mana perumpamaannya berhenti cocok? Satu kalimat
5. Pertanyaan apa yang masih tersisa di kepala penonton di akhir setiap bagian? Kalau ada bagian tanpa pertanyaan, katakan
6. Ajukan dua pertanyaan kepadaku supaya kejadian pembukanya lebih khas

Kalau di langkah 1 ada yang keliru, mulai jawabanmu dari situ.`;
    const tekan = () => { for (const k of ['b', 'd']) akar.querySelectorAll(`[data-${k}]`).forEach(b => b.setAttribute('aria-pressed', +b.dataset[k] === d[k])); };
    const gambar = () => {
      $('#q-ket').textContent = (terisi() ? '' : 'Contoh, sampai kamu mengisi bahannya. ') + DURASI_JELAS[d.d][2];
      $('#q-hasil').innerHTML = baris().map(x => `<div class="temuan"><h3>${x.n}</h3><p style="font-weight:600;overflow-wrap:anywhere">${esc(x.isi)}</p><p class="kecil">${x.jam}, sekitar ${x.kata} kata</p></div>`).join('');
      $('#q-prompt').textContent = prompt(); tekan(); simpan('explainer', d);
    };
    const periksa = () => {
      const x = periksaJelas(d.n), rawan = x.filter(y => y.c.length).length;
      $('#q-periksa').innerHTML = !x.length ? '<p>Setiap paragraf akan diberi perkiraan waktu dan catatan.</p>' : `<p><strong>${rawan ? `${rawan} dari ${x.length} bagian perlu dilihat lagi` : 'Tidak ada pola yang mencurigakan'}</strong>, total sekitar ${jamJelas(x.at(-1).akhir)}.</p>` + x.map(y => `<div style="border-top:1px solid var(--garis);padding:12px 0;margin-top:12px"><p class="kecil">${jamJelas(y.awal)} sampai ${jamJelas(y.akhir)}</p><p style="overflow-wrap:anywhere">${esc(y.t.length > 90 ? y.t.slice(0, 90).trimEnd() + '…' : y.t)}</p>${y.c.length ? `<ul style="margin-top:6px">${y.c.map(c => `<li>${c}</li>`).join('')}</ul>` : ''}</div>`).join('');
    };
    BAHAN_JELAS.forEach(([k]) => { $('#q-' + k).value = d.v[k] || ''; }); $('#q-naskah').value = d.n;
    akar.oninput = e => { const k = e.target.dataset.q; if (k) { d.v[k] = e.target.value; gambar(); } if (e.target.id === 'q-naskah') { d.n = e.target.value; simpan('explainer', d); periksa(); } };
    akar.onclick = e => {
      const b = e.target;
      if (b.dataset.b) { d.b = +b.dataset.b; gambar(); }
      if (b.dataset.d) { d.d = +b.dataset.d; gambar(); }
      if (b.id === 'q-salin') salinTeks(baris().map(x => `${x.jam} | ${x.n}\n${x.isi}`).join('\n\n'), b);
      if (b.id === 'q-contoh') { if (d.n.trim() && d.n !== NASKAH_JELEK && !b.dataset.yakin) { b.dataset.yakin = 1; b.textContent = 'Ganti naskahmu dengan contoh?'; return; } delete b.dataset.yakin; b.textContent = 'Pakai contoh yang datar'; $('#q-naskah').value = d.n = NASKAH_JELEK; simpan('explainer', d); periksa(); }
    };
    gambar(); periksa();
    const lepas = pasangClaude($('#q-claude'), () => terisi() ? {teks: prompt()} : {galat: 'Isi bahan explainermu dulu.'});
    return () => { akar.oninput = akar.onclick = null; lepas(); };
  },
});
