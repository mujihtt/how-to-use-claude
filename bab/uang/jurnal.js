{
  const STATUS = ['Dihubungi', 'Membalas', 'Menolak', 'Membayar'], TARGET = 30;
  const rp = x => 'Rp' + angka(x), hariIni = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
  const hitung = d => {
    const n = d.baris.length, balas = d.baris.filter(b => b.s > 0).length, bayar = d.baris.filter(b => b.s === 3), uang = bayar.reduce((a, b) => a + (b.u || 0), 0);
    return {n, balas, bayar: bayar.length, uang, hari: d.mulai ? Math.round((hariIni() - d.mulai) / 864e5) + 1 : 0};
  };
  /* Ambang 10 orang dan 20% adalah pegangan penyusun, bukan hasil penelitian. */
  const vonis = h => h.bayar ? ['Lanjutkan. Sudah ada yang membayar.', 'Tanyakan kenapa mereka memilihmu, lalu cari orang yang mirip. Tawarkan pekerjaan bulanan ke klien pertama.']
    : h.n < 10 ? ['Belum bisa disimpulkan.', `Baru ${h.n} orang. Hubungi sedikitnya 10 sebelum menilai idenya.`]
    : h.hari < 3 && h.balas / h.n < .2 ? ['Beri waktu dulu.', 'Orang belum tentu sempat membalas di hari yang sama. Kirim satu pesan susulan, lalu nilai mulai hari ketiga.']
    : h.balas / h.n >= .2 ? ['Masalahnya terasa, tawarannya belum.', 'Mereka mau bicara tetapi tidak membayar. Kecilkan paketnya, perjelas hasilnya, dan baca lagi alasan mereka.']
    : ['Pesanmu lewat begitu saja.', 'Ubah satu hal: kalimat pertamanya, atau jenis usahanya. Kalau setelah 30 orang masih sepi, ganti ide.'];
  const promptnya = (d, h) => `Bantu saya menilai uji jasa selama 7 hari. Jujur saja, jangan menghibur.

Ide: ${d.ide || '(belum dipilih)'}
Hari ke-${h.hari || '…'}. Dihubungi: ${h.n}. Membalas: ${h.balas}. Membayar: ${h.bayar}. Uang masuk: ${rp(h.uang)}.

Catatan tanpa nama:
${d.baris.map((b, i) => `${i + 1}. ${STATUS[b.s]}${b.c ? ': ' + b.c : ''}`).join('\n') || '(belum ada catatan)'}

1. Apa yang benar-benar ditunjukkan data ini, dan apa yang belum bisa disimpulkan?
2. Alasan apa yang berulang? Kutip catatannya
3. Pilih satu: lanjutkan, ubah tawaran, ubah sasaran, atau berhenti. Jelaskan
4. Tulis satu perubahan untuk 7 hari berikutnya, beserta angka lulusnya`;
  bab({
    id: 'jurnal', nama: 'Jurnal uji 7 hari',
    html: () => pintu('Catat setiap orang yang kamu hubungi, lalu biarkan angkanya memutuskan', 'Tulis nama samaran atau nama usahanya saja. Catatan hanya tersimpan di peramban ini dan hilang kalau data peramban dihapus.',
      `<div class="kertas"><label for="j-ide">Ide yang diuji</label><select id="j-ide"><option value="">Pilih ide</option>${IDE.map(x => `<option>${esc(x.n)}</option>`).join('')}<option>Ideku sendiri</option></select>
        <form id="j-form" style="margin-top:16px"><label for="j-nama">Siapa yang baru dihubungi?</label><div class="baris" style="flex-wrap:nowrap;margin-top:4px"><input type="text" id="j-nama" maxlength="60" autocomplete="off" placeholder="Bengkel depan pasar"><button class="t u" style="flex:none">Catat</button></div></form>
        <div id="j-angka" aria-live="polite" style="margin-top:20px"></div><p class="kecil" id="j-gagal" hidden style="margin-top:12px"><strong>Peramban ini tidak mengizinkan penyimpanan.</strong> Salin catatanmu sebelum menutup halaman.</p></div>`) + `
    <section class="pita"><h2>Catatanmu</h2><div id="j-daftar"></div>
      <div class="baris" style="margin-top:20px"><button type="button" class="t" id="j-salin">Salin untuk spreadsheet</button><button type="button" class="t" id="j-ulang">Mulai uji baru</button></div></section>
    <section class="pita lembut"><div class="dua"><div aria-live="polite"><h2 id="j-vonis"></h2><p id="j-ket"></p><p class="kecil">Batas 10 orang dan 20% balasan adalah pegangan penyusun, bukan hasil penelitian.</p></div>
      <div><h3>Pakai angkamu sendiri</h3><p id="j-kalk"></p><a class="m k" id="j-kirim" href="#klien">Hitung dengan angka ini</a></div></div></section>
    <section class="pita gelap"><h2>Minta AI menilai catatanmu</h2><p>Prompt ini terisi otomatis. Nama yang kamu catat tidak ikut disalin, tetapi isi kolom alasan ikut. Periksa dulu sebelum menempelkannya.</p><div class="kotak baik" style="margin-top:18px"><strong>Prompt</strong><pre id="j-prompt"></pre><button type="button" class="salin">Salin</button></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), kosong = () => ({ide: '', mulai: 0, baris: []});
      let d = ambil('jurnal', kosong()), yakin = 0;
      const angkanya = () => {
        simpan('jurnal', d); $('#j-gagal').hidden = !d.baris.length || !!ambil('jurnal', null);
        const h = hitung(d), v = vonis(h), kirim = h.balas > 0;
        $('#j-angka').innerHTML = `<h3>${h.hari ? `Hari ke-${h.hari}${h.hari > 7 ? ', saatnya memutuskan' : ' dari 7'}` : 'Belum dimulai'}</h3>` + [['Dihubungi', h.n], ['Membalas', h.balas], ['Membayar', h.bayar]].map(([n, x], i) => `<div class="b"><span>${n}</span><i style="width:${Math.min(100, x / Math.max(TARGET, h.n) * 100)}%;${i === 2 ? 'background:var(--kuning)' : ''}"></i><b>${angka(x)}</b></div>`).join('') + `<p style="margin-top:12px">${h.n < TARGET ? `Tinggal ${TARGET - h.n} orang lagi menuju ${TARGET}.` : `Target ${TARGET} orang tercapai.`} Uang masuk: <strong>${rp(h.uang)}</strong></p>`;
        $('#j-vonis').textContent = v[0]; $('#j-ket').textContent = v[1];
        $('#j-kirim').hidden = !kirim;
        $('#j-kalk').textContent = kirim ? `${persen(h.balas / h.n)} membalas${h.bayar ? `, dan ${persen(h.bayar / h.balas)} dari pembalas membayar` : '. Belum ada yang membayar, jadi bagian itu tetap memakai angka contoh'}. ${h.n < 10 ? 'Jumlahnya masih sedikit, jadi hasilnya bisa berubah banyak.' : ''}` : 'Tersedia setelah ada yang membalas.';
        $('#j-prompt').textContent = promptnya(d, h);
      };
      const daftar = () => {
        $('#j-ide').value = d.ide;
        $('#j-daftar').innerHTML = d.baris.length ? d.baris.map((b, i) => `<div class="jurnal" data-i="${i}"><strong>${esc(b.n)}</strong>
          <label>Status<select data-k="s">${STATUS.map((s, j) => `<option value="${j}" ${j === b.s ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
          <label>Alasan atau ucapan mereka<input type="text" data-k="c" maxlength="160" value="${esc(b.c)}"></label>
          <label ${b.s === 3 ? '' : 'hidden'}>Dibayar (Rp)<input type="text" inputmode="numeric" data-k="u" value="${b.u ? angka(b.u) : ''}"></label>
          <button type="button" class="t" data-hapus aria-label="Hapus ${esc(b.n)}">Hapus</button></div>`).join('') : '<p>Belum ada catatan. Mulai dari satu orang hari ini.</p>';
        angkanya();
      };
      $('#j-form').onsubmit = e => {
        e.preventDefault(); const n = $('#j-nama').value.trim(); if (!n) return;
        d.mulai ||= hariIni(); d.baris.unshift({n, s: 0, c: '', u: 0}); $('#j-nama').value = ''; daftar(); $('#j-nama').focus();
      };
      akar.oninput = e => {
        if (e.target.id === 'j-ide') { d.ide = e.target.value; angkanya(); return; }
        const k = e.target.dataset.k, b = d.baris[e.target.closest('.jurnal')?.dataset.i]; if (!k || !b) return;
        if (k === 'c') b.c = e.target.value;
        else if (k === 'u') { b.u = Math.min(1e10, +e.target.value.replace(/\D/g, '')); e.target.value = b.u ? angka(b.u) : ''; }
        else { b.s = +e.target.value; e.target.closest('.jurnal').querySelector('[data-k=u]').parentElement.hidden = b.s !== 3; }
        angkanya();
      };
      akar.onclick = e => {
        if (e.target.closest('[data-hapus]')) { d.baris.splice(+e.target.closest('.jurnal').dataset.i, 1); daftar(); }
        else if (e.target.id === 'j-salin') salinTeks(['Nama\tStatus\tAlasan\tDibayar', ...d.baris.map(b => [b.n, STATUS[b.s], b.c, b.s === 3 ? b.u : ''].join('\t'))].join('\n'), e.target);
        else if (e.target.id === 'j-ulang') {
          if (!d.baris.length) return;
          if (!yakin) { e.target.textContent = 'Klik lagi untuk menghapus semua'; yakin = setTimeout(() => { yakin = 0; e.target.textContent = 'Mulai uji baru'; }, 4000); return; }
          clearTimeout(yakin); yakin = 0; e.target.textContent = 'Mulai uji baru'; d = kosong(); daftar();
        } else if (e.target.id === 'j-kirim') {
          const h = hitung(d), k = ambil('klien', {}), batas = (x, a, b) => Math.min(b, Math.max(a, Math.round(x)));
          k.balas = batas(h.balas / h.n * 100, 1, 100);
          if (h.bayar) { k.jadi = batas(h.bayar / h.balas * 100, 1, 100); if (h.uang) k.harga = batas(h.uang / h.bayar / 5e4, 1, 60) * 50; }
          simpan('klien', k);
        }
      };
      daftar();
      return () => { clearTimeout(yakin); akar.onclick = akar.oninput = null; };
    },
  });
}
