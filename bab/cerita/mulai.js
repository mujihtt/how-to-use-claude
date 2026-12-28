{
  /* [kunci, label, tiga contoh]. Kata sambungnya sudah disediakan perakit. */
  const ISIAN = [
    ['kapan', 'Kapan atau di mana?', ['Kemarin sore, di halte', 'Tadi pagi, di dapur', 'Hari pertama kerja']],
    ['ingin', 'Aku ingin...', ['pulang sebelum hujan', 'membuat telur dadar untuk Ibu', 'terlihat sudah paham semuanya']],
    ['halang', 'Tapi...', ['angkot terakhir sudah lewat', 'gulanya kukira garam', 'aku masuk ke ruang rapat yang salah']],
    ['laku', 'Jadi aku...', ['menumpang mobil bak pengangkut sayur', 'menyajikannya dan menyebutnya kue', 'ikut duduk dan mencatat selama dua puluh menit']],
    ['akhir', 'Akhirnya bagaimana?', ['Sampai di rumah, ada satu cabai di kantongku', 'Ibu minta resepnya', 'Mereka memberiku tugas']],
    ['detail', 'Satu hal yang terlihat atau terdengar (boleh kosong)', ['Sopirnya bernyanyi sepanjang jalan', 'Dapurnya berbau karamel', 'Semua orang di sana memakai batik, kecuali aku']],
  ];
  const BUANG = [/^$/, /^(aku|saya)\s+(ingin|mau)\s+/i, /^(tapi|tetapi)\s+/i, /^(jadi\s+)?(aku|saya)\s+|^jadi\s+/i, /^akhirnya,?\s+/i, /^$/];
  const besar = s => s && s[0].toUpperCase() + s.slice(1), titik = s => /[.!?…]["”’]?$/.test(s) ? s : s + '.';
  const VERSI = [
    ['Satu kalimat', v => titik(`Aku ingin ${v.ingin}, tapi ${v.halang}`), 'Cukup untuk menjawab “gimana harimu?”. Kalau temanmu bertanya “terus?”, lanjutkan.'],
    ['Cerita utuh', v => [titik(`${besar(v.kapan)}, aku ingin ${v.ingin}`), titik(`Tapi ${v.halang}`), titik(`Jadi aku ${v.laku}`), titik(besar(v.akhir))].join(' '), 'Empat kalimat. Sudah ada awal, masalah, pilihan, dan akhir.'],
    ['Dengan satu detail', v => [titik(`${besar(v.kapan)}, aku ingin ${v.ingin}`), titik(`Tapi ${v.halang}`), titik(`Jadi aku ${v.laku}`), v.detail && titik(besar(v.detail)), titik(besar(v.akhir))].filter(Boolean).join(' '), 'Satu detail membuat orang bisa membayangkannya. Satu saja dulu.'],
  ];
  const TEMPAT = [['Di jalan', 'Kapan terakhir kali kamu salah naik, salah belok, atau salah orang?'], ['Di dapur', 'Masakan apa yang pernah gagal, dan siapa yang tetap memakannya?'], ['Di ponsel', 'Pesan apa yang pernah kamu kirim ke orang yang salah?'], ['Di tempat kerja', 'Apa yang kamu pura-pura paham di minggu pertama?'], ['Di rumah', 'Barang rusak apa yang masih dipakai, dan kenapa?'], ['Di warung', 'Ucapan siapa yang membuatmu tersenyum minggu ini?']];
  bab({
    id: 'cerita-mulai', nama: 'Cerita pertamamu',
    html: () => pintu('Cerita pertamamu cukup empat kalimat', 'Isi kotaknya dengan kejadian kecil. Salah jalan, salah kirim pesan, atau masakan gagal sudah cukup.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Panjang cerita">${VERSI.map(([n], i) => `<button type="button" class="t" data-v="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div><p class="kecil" id="m-label" style="margin-top:16px"></p><p id="m-hasil" aria-live="polite" style="font:600 22px/1.5 var(--judul);margin-top:6px;min-height:165px;overflow-wrap:anywhere"></p><p class="kecil" id="m-ket" style="min-height:44px"></p><div class="baris" style="margin-top:12px"><button type="button" class="t u" id="m-salin">Salin</button><button type="button" class="t" id="m-lain">Contoh lain</button></div></div>`) + `
    <section class="pita"><h2>Isi dengan kejadianmu</h2><p>Tulis pendek saja, seperti mengirim pesan ke teman. Hasilnya langsung tersusun di bawah kotak.</p><div class="petak" style="margin-top:20px">${ISIAN.map(([k, n]) => `<div><label for="m-${k}">${n}</label><input type="text" id="m-${k}" data-i="${k}" maxlength="200" autocomplete="off"></div>`).join('')}</div>
      <div class="kotak baik" id="m-kotak" hidden style="margin-top:20px"><strong>Ceritamu</strong><p id="m-cermin" style="overflow-wrap:anywhere"></p></div>
      <div class="baris" style="margin-top:20px"><button type="button" class="t u" id="m-bank">Simpan ke bank cerita</button><a href="#cerita-lisan">Lihat bank ceritaku</a></div><p class="kecil" id="m-info" aria-live="polite" style="margin-top:8px">Isianmu tersimpan di browser ini saja.</p></section>
    <section class="pita lembut"><h2>Belum menemukan kejadian?</h2><p>Jawab salah satu, atau buka <a href="#cerita-ide">Mendapatkan ide cerita</a>.</p><div class="petak tiga" style="margin-top:20px">${TEMPAT.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div></section>
    <section class="pita"><div class="dua"><div><h2>Yang tidak kamu butuhkan</h2><ul><li>Hidup yang seru</li><li>Suara yang bagus</li><li>Kata-kata indah</li><li>Bakat melucu</li><li>Pelajaran di akhir cerita</li></ul></div>
      <div><h2>Ukuran berhasil untuk pemula</h2><ol><li>Kamu memulai.</li><li>Kamu sampai ke kalimat terakhir.</li><li>Pendengar bisa menyebut satu hal yang ia ingat.</li></ol><p style="margin-top:14px">Tertawa, menangis, dan tepuk tangan tidak masuk ukuran. Itu bergantung pada orang lain, sedangkan tiga hal di atas bisa kamu latih.</p></div></div></section>
    <section class="pita gelap"><h2>Lima menit, sekarang</h2><ol class="alir"><li><h3>Isi lima kotak</h3><p>Pilih kejadian minggu ini. Jangan mencari yang terbaik.</p></li><li><h3>Baca keras-keras</h3><p>Dua kali. Ganti kata yang tidak biasa kamu ucapkan.</p></li><li><h3>Tutup layarnya</h3><p>Ceritakan lagi tanpa membaca. Kalimatnya boleh berubah.</p></li><li><h3>Selesai</h3><p>Kamu sudah bercerita. Berikutnya, <a href="#cerita-tangga">naik satu anak tangga</a>.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = ambil('cerita-pertama', {}); let v = 1, c = 0;
      const wajib = ISIAN.slice(0, 5).map(x => x[0]);
      const rapikan = () => Object.fromEntries(ISIAN.map(([k], i) => [k, (d[k] || '').trim().replace(/\s+/g, ' ').replace(BUANG[i], '').replace(i < 4 ? /[.,]+$/ : /,+$/, '')]));
      const isi = () => { const r = rapikan(), ada = Object.values(r).some(Boolean);
        return ada ? {ada, kurang: wajib.filter(k => !r[k]).length, v: Object.fromEntries(ISIAN.map(([k]) => [k, r[k] || (k === 'detail' ? '' : '...')]))} : {ada, kurang: 0, v: Object.fromEntries(ISIAN.map(([k, , x]) => [k, x[c]]))}; };
      const gambar = () => {
        const x = isi(), t = VERSI[v][1](x.v); $('#m-hasil').textContent = t; $('#m-ket').textContent = VERSI[v][2];
        $('#m-label').textContent = (x.ada ? (x.kurang ? `Ceritamu, ${x.kurang} kotak lagi` : 'Ceritamu') : 'Contoh rekaan') + `, sekitar ${Math.max(3, Math.round(t.split(' ').length / 130 * 60))} detik`;
        akar.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === v)); $('#m-lain').hidden = x.ada; $('#m-kotak').hidden = !x.ada; $('#m-cermin').textContent = t;
        ISIAN.forEach(([k, , y]) => { $('#m-' + k).placeholder = y[c]; });
      };
      ISIAN.forEach(([k]) => { $('#m-' + k).value = d[k] || ''; });
      akar.oninput = e => { const k = e.target.dataset.i; if (k) { d[k] = e.target.value; simpan('cerita-pertama', d); gambar(); } };
      akar.onclick = e => {
        const b = e.target;
        if (b.dataset.v) { v = +b.dataset.v; gambar(); }
        if (b.id === 'm-lain') { c = (c + 1) % 3; gambar(); }
        if (b.id === 'm-salin') salinTeks($('#m-hasil').textContent, b);
        if (b.id === 'm-bank') {
          const x = isi(), info = $('#m-info'), t = VERSI[2][1](x.v), lama = ambil('bank-cerita', '');
          if (!x.ada || x.kurang) info.textContent = 'Isi lima kotak pertama dulu.';
          else if (lama.split('\n').includes(t)) info.textContent = 'Cerita ini sudah ada di bank ceritamu.';
          else if (lama.length + t.length > 7900) info.textContent = 'Bank ceritamu penuh. Salin isinya ke catatanmu, lalu hapus sebagian.';
          else { simpan('bank-cerita', (lama.trimEnd() + '\n' + t).trim()); info.textContent = 'Tersimpan. Satu cerita sudah menjadi milikmu.'; }
        }
      };
      gambar();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
