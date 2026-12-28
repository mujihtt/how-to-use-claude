{
  const TANYA = [['siapa', 'Siapa tokohnya?', 'Tukang ojek yang tidak suka bicara'], ['ingin', 'Hari ini ia ingin apa?', 'Menyelesaikan satu pesanan lagi, lalu pulang'], ['halang', 'Apa yang menghalangi?', 'Penumpangnya tidak mau turun'], ['takut', 'Apa yang ia hindari?', 'Rumah sakit itu, tempat ia dulu terlambat'], ['benda', 'Satu benda yang ada di sana', 'Helm penumpang yang talinya longgar'], ['ubah', 'Apa yang berbeda di akhir?', 'Ia mematikan mesin dan ikut turun']];
  const TANDA = [
    [/^(sedih|senang|bahagia|marah|kecewa|takut|panik|gugup|cemas|rindu|kesepian|terharu|malu|bangga)(nya)?$/, 'Perasaan yang disebut langsung', 'Coba ganti dengan yang dilakukan tubuh atau tangan tokohnya.'],
    [/^(sangat|sekali|banget|amat|benar-benar|begitu|sungguh|sungguh-sungguh)$/, 'Kata penguat', 'Hapus, atau cari kata yang lebih tepat. “Sangat lelah” bisa menjadi “tertidur dengan sepatu masih terpasang”.'],
    [/^(tiba-tiba|mendadak|seketika)$/, 'Kejutan yang diumumkan', 'Langsung tulis kejadiannya.'],
    [/^(merasa|merasakan|melihat|mendengar|menyadari|terlihat|terdengar|tampak)$/, 'Perantara', '“Ia mendengar pintu diketuk” bisa menjadi “Pintu diketuk”.'],
  ];
  const kata = t => t.toLowerCase().match(/[\p{L}\d]+(?:-[\p{L}\d]+)*/gu) || [];
  bab({
    id: 'cerpen-tulis', nama: 'Tulis ceritamu',
    html: () => pintu('Jangan menunggu ide besar. Jawab enam pertanyaan', 'Satu tokoh, satu tempat, satu hari. Itu cukup untuk cerita pertama. Contoh di dalam kotak hanya pemancing.',
      `<div class="kertas"><div class="dua" style="gap:10px 22px">${TANYA.map(([k, j, c]) => `<div><label for="r-${k}">${j}</label><input type="text" id="r-${k}" data-r="${k}" maxlength="160" autocomplete="off" placeholder="${c}"></div>`).join('')}</div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Rencanamu</h2><p id="r-rencana" aria-live="polite" style="font:600 19px/1.7 var(--judul);margin-top:14px;white-space:pre-line"></p></div>
      <div><h2>Urutan naskah pertama</h2><ol><li>Buka saat tokohnya sudah melakukan sesuatu.</li><li>Perlihatkan bendanya sebelum paragraf ketiga.</li><li>Masukkan halangan sebelum setengah cerita.</li><li>Beri ia dua pilihan yang sama-sama ada harganya.</li><li>Berhenti pada satu tindakan.</li></ol></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Naskahmu</h2><label for="r-naskah">Tulis 200 sampai 400 kata. Jangan diperbaiki dulu.</label><textarea id="r-naskah" rows="16" maxlength="20000"></textarea><div class="baris" style="margin-top:12px"><button type="button" class="t" id="r-salin">Salin naskah</button><span class="kecil" id="r-jumlah" aria-live="polite"></span></div><p class="kecil" style="margin-top:10px">Tersimpan di browser ini saja, tidak dikirim ke mana pun. Salin ke tempat lain supaya tidak hilang.</p></div>
      <div><h2>Kata yang perlu dilihat lagi</h2><div id="r-tanda" aria-live="polite" style="margin-top:14px"></div><p class="kecil">Ini hanya penanda kata, bukan penilaian. Kata-kata itu boleh dipakai kalau memang paling tepat. Terutama di dalam dialog.</p></div></div></section>
    <section class="pita"><h2>Lima kali membaca ulang</h2><p>Tunggu semalam. Setiap kali membaca, perbaiki satu hal saja.</p><ol class="alir" style="margin-top:20px">
      <li><h3>1. Potong</h3><p>Coba hapus paragraf pertama. Mungkin ceritanya baru mulai di paragraf kedua.</p></li><li><h3>2. Tunjukkan</h3><p>Ganti satu kata perasaan dengan satu tindakan.</p></li><li><h3>3. Suarakan</h3><p>Baca keras-keras. Perbaiki kalimat yang membuatmu tersandung.</p></li><li><h3>4. Dengarkan dialog</h3><p>Tutup nama tokohnya. Masih bisa dibedakan siapa yang bicara?</p></li><li><h3>5. Tutup lebih awal</h3><p>Hapus kalimat terakhir. Kalau akhirnya lebih kuat, jangan dikembalikan.</p></li></ol></section>
    <section class="pita gelap"><div class="dua"><div><h2>Pakai AI sebagai editor, bukan penulis</h2><p>Kalau AI yang menulis, AI yang berlatih. Minta ia menunjuk, lalu kamu yang memperbaiki. Naskah yang kamu tempel ke layanan AI akan dikirim ke layanan itu, jadi samarkan nama orang sungguhan.</p></div>${kotakSalin(`Kamu editor cerita pendek. Saya sedang belajar menulis, jadi JANGAN menulis ulang dan jangan memberi contoh kalimat pengganti.

<naskah>
(tempel naskah)
</naskah>

1. Dalam satu kalimat: menurutmu tokohnya ingin apa? (Saya akan membandingkannya dengan maksud saya)
2. Kutip satu kalimat yang paling hidup, dan jelaskan kenapa
3. Kutip satu tempat perhatianmu turun
4. Kutip satu kalimat yang menjelaskan hal yang sudah terlihat
5. Ajukan dua pertanyaan yang jawabannya bisa memperkuat cerita
6. Beri satu tugas perbaikan yang bisa selesai dalam 15 menit

Jujur saja. Jangan memuji supaya saya senang.`)}</div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = ambil('cerpenku', {});
      const rencana = () => { const v = Object.fromEntries(TANYA.map(([k, , c]) => [k, (d[k] || '').trim().replace(/[.]+$/, '') || '(' + c.toLowerCase() + ')']));
        $('#r-rencana').textContent = `Tokoh: ${v.siapa}\nKeinginan: ${v.ingin}\nHalangan: ${v.halang}\nYang dihindari: ${v.takut}\nBenda: ${v.benda}\nDi akhir: ${v.ubah}`; };
      const periksa = () => {
        const w = kata(d.naskah || ''); $('#r-jumlah').textContent = w.length ? `${angka(w.length)} kata` : 'Belum ada tulisan.';
        const kena = TANDA.map(([r, n, s]) => { const m = {}; w.filter(x => r.test(x)).forEach(x => { m[x] = (m[x] || 0) + 1; }); return [n, s, Object.entries(m)]; }).filter(x => x[2].length);
        $('#r-tanda').innerHTML = !w.length ? '<p>Mulai menulis. Tandanya muncul di sini.</p>' : !kena.length ? '<p>Tidak ada kata yang ditandai. Lanjutkan ke bacaan ulang di bawah.</p>' : kena.map(([n, s, m]) => `<h3>${n}</h3><p><strong>${m.map(([x, c]) => esc(x) + (c > 1 ? ` (${c})` : '')).join(', ')}</strong></p><p style="margin-bottom:16px">${s}</p>`).join('');
      };
      TANYA.forEach(([k]) => { $('#r-' + k).value = d[k] || ''; }); $('#r-naskah').value = d.naskah || '';
      akar.oninput = e => { const k = e.target.dataset.r || (e.target.id === 'r-naskah' ? 'naskah' : ''); if (!k) return; d[k] = e.target.value; simpan('cerpenku', d); k === 'naskah' ? periksa() : rencana(); };
      akar.onclick = e => { if (e.target.id === 'r-salin') salinTeks(d.naskah || '', e.target); };
      rencana(); periksa();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
