bab({
  id: 'cerita-dunia', nama: 'Membangun dunia',
  html: () => pintu('Ubah satu aturan, lalu ikuti akibatnya', 'Dunia rekaan tidak dimulai dari peta atau nama kerajaan. Mulailah dari satu hal yang berbeda.',
    `<div class="kertas">${barisPilih('d', DUNIA_ISI.map(d => d[0]), 'Dunia')}<div aria-live="polite" style="min-height:430px;margin-top:16px"><p id="v-aturan" style="font:600 21px/1.45 var(--judul)"></p><div id="v-akibat" class="dua" style="gap:12px 22px;margin-top:14px"></div><p style="margin-top:16px"><strong>Benih cerita:</strong> <span id="v-benih"></span></p></div></div>`) + `
  <section class="pita"><h2>Bangun duniamu</h2><p>Isi enam akibat. Yang terakhir biasanya langsung memberimu tokoh.</p><div class="dua" style="margin-top:20px"><div style="display:grid;gap:12px"><div><label for="v-atur">Satu aturan yang berbeda</label><input type="text" id="v-atur" data-v="atur" maxlength="200" autocomplete="off" placeholder="Bayangan orang bisa dipinjam"></div>${BIDANG_DUNIA.map(([k, n, t]) => `<div><label for="v-${k}">${n}: ${t.toLowerCase()}</label><input type="text" id="v-${k}" data-v="${k}" maxlength="200" autocomplete="off"></div>`).join('')}</div>
    <div class="kotak baik" style="align-self:start"><strong>Prompt untuk menguji duniamu</strong><pre id="v-prompt"></pre><button type="button" class="salin">Salin</button></div></div><p class="kecil" id="v-info" aria-live="polite" style="margin-top:14px"></p></section>
  <section class="pita lembut"><h2>Perlihatkan lewat kebiasaan</h2>${tabelIsi(['Jangan dijelaskan', 'Biarkan terlihat'], [['<span style="font-weight:400">Di negeri ini, setiap kebohongan meninggalkan noda di tangan.</span>', '“Kok pakai sarung tangan?” tanya kasir. Antrean di belakangku mendadak diam.'], ['<span style="font-weight:400">Orang bisa meminjamkan umurnya.</span>', '“Bayar tunai atau jam?” Aku menghitung sisa jamku, lalu mengeluarkan dompet.'], ['<span style="font-weight:400">Hujan turun kalau ada yang bercerita.</span>', 'Ibu mengangkat jemuran begitu Paman berkata, “Dulu, waktu saya muda…”']])}</section>
  <section class="pita"><h2>Empat aturan pembangun dunia</h2>${alirIsi([['Satu perbedaan dulu', 'Dunia yang berbeda dalam sepuluh hal sulit diikuti. Selesaikan akibat dari satu hal.'], ['Tulis banyak, pakai sedikit', 'Kamu tahu dua puluh hal. Pembaca cukup melihat tiga, dan merasakan sisanya.'], ['Orangnya tetap orang', 'Mereka masih iri, lapar, dan malas mengantre.'], ['Jangan mengubah aturan', 'Kalau tokohmu terjepit, jangan menambah kemampuan baru. Biarkan ia mencari jalan.']])}</section>
  <section class="pita lembut"><div class="dua"><div><h2>Dunia nyata juga perlu dibangun</h2><p>Kantor, pasar ikan, asrama, dan ruang gawat darurat punya uang, sopan santun, dan kecurangannya sendiri. Pakai enam pertanyaan yang sama.</p><p style="margin-top:12px">Pekerjaanmu adalah dunia asing bagi orang lain. Itu bahan cerita yang tidak perlu kamu karang.</p></div><div><h2>Tanda duniamu terlalu berat</h2><ul><li>Kamu butuh satu halaman penjelasan sebelum ada yang terjadi.</li><li>Ada lima nama baru di paragraf pertama.</li><li>Ceritanya tetap sama kalau aturannya dihapus. Berarti aturannya belum dipakai.</li></ul></div></div></section>
  <section class="pita gelap"><h2>Coba sekarang, 15 menit</h2><p>Isi satu aturan dan enam akibat di atas. Lalu tulis lima kalimat tentang orang yang paling dirugikan, pada pagi yang biasa. Lanjutkan di <a href="#cerpen-tulis">Tulis ceritamu</a>.</p></section>`,
  mulai(akar) {
    const $ = s => akar.querySelector(s), v = ambil('dunia', {}); let d = 0;
    const isi = k => (v[k] || '').trim();
    const gambar = () => { const [, a, x, b] = DUNIA_ISI[d]; $('#v-aturan').textContent = a; $('#v-akibat').innerHTML = BIDANG_DUNIA.map(([, n], i) => `<div><p class="kecil">${n}</p><p>${x[i]}</p></div>`).join(''); $('#v-benih').textContent = b; tandaiPilih(akar, 'd', d); };
    const rakit = () => {
      const n = BIDANG_DUNIA.filter(([k]) => isi(k)).length;
      $('#v-info').textContent = !isi('atur') && !n ? 'Isianmu tersimpan di browser ini saja.' : n < 6 ? `${n} dari 6 akibat terisi.` : 'Enam akibat terisi. Sekarang pilih satu orang yang hidupnya paling terganggu.';
      $('#v-prompt').textContent = `Aku membangun dunia rekaan untuk cerita pendek.

Satu aturan yang berbeda: ${isi('atur') || '(isi aturanmu)'}
Akibatnya:
${BIDANG_DUNIA.map(([k, n]) => `- ${n}: ${isi(k) || '(belum kuisi)'}`).join('\n')}

Uji duniaku. Jangan menulis ceritanya dan jangan menambah aturan baru.
1. Cari dua akibat yang saling bertentangan
2. Sebutkan celah yang akan langsung dipakai orang cerdik, lalu tanyakan bagaimana duniaku menanganinya
3. Untuk bagian yang belum kuisi, ajukan satu pertanyaan, bukan jawaban
4. Siapa yang hidupnya paling sulit di dunia ini? Beri tiga pilihan orang biasa, bukan raja atau pahlawan`;
    };
    akar.oninput = e => { const k = e.target.dataset.v; if (k) { v[k] = e.target.value; simpan('dunia', v); rakit(); } };
    akar.onclick = e => { if (e.target.dataset.d) { d = +e.target.dataset.d; gambar(); } };
    akar.querySelectorAll('[data-v]').forEach(x => { x.value = v[x.dataset.v] || ''; }); gambar(); rakit();
    return () => { akar.oninput = akar.onclick = null; };
  },
});
