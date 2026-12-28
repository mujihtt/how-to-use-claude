bab({
  id: 'isi', nama: 'Daftar isi',
  html: () => pintu('Cari di seluruh kitab', 'Ketik masalah atau topik, misalnya “kontrak”, “kuota”, atau “email”.',
    `<label for="q">Kata yang dicari</label><input type="text" id="q" autocomplete="off" style="margin-top:6px"><p id="q-n" aria-live="polite" style="margin-top:10px"></p>`) + `<section class="pita"><div id="q-h"></div></section>`,
  mulai(akar) {
    /* Mengambil judul dan teks dari setiap bab sekali saja. */
    const indeks = [];
    for (const b of JILID.flatMap(j => j.bab).filter(x => x !== 'isi').map(cariBab)) {
      const w = document.createElement('template'); w.innerHTML = b.html();
      for (const h of w.content.querySelectorAll('h1,h2,h3')) {
        if (['Siapkan', 'Lanjutkan dengan', 'Wajib dicek', 'Lakukan hari ini', 'Harga uji', 'Jangan', '1. Pesan pertama', '2. Bahan mentah', 'Kalau ditolak', '3. Prompt yang sudah diisi', '4. Hasilnya', '5. Catatan jam', '6. Yang tersisa'].includes(h.textContent)) continue;
        const induk = h.closest('.teknik,.temuan') || h.parentElement;
        indeks.push({id: b.id, bab: b.nama, judul: h.textContent, h1: h.tagName === 'H1', teks: induk.textContent.replace(/\s+/g, ' ').toLowerCase()});
      }
    }
    const q = akar.querySelector('#q'), wadah = akar.querySelector('#q-h');
    const gambar = () => {
      const kata = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      if (!kata.length) {
        akar.querySelector('#q-n').textContent = `${JILID.flatMap(j => j.bab).length} bab dalam ${JILID.length} jilid.`;
        wadah.innerHTML = JILID.map(j => `<div class="teknik"><div><h2>${j.nama}</h2><p>${j.ringkas}</p></div><div class="petak">${j.bab.map(cariBab).map(b => `<div><h3><a href="#${b.id}">${b.nama}</a></h3><p class="kecil">${esc(indeks.find(x => x.id === b.id && x.h1)?.judul || 'Halaman ini')}</p></div>`).join('')}</div></div>`).join('');
        return;
      }
      const lihat = new Set(), hasil = indeks.map(x => ({x, s: kata.every(k => x.judul.toLowerCase().includes(k)) ? 2 : kata.every(k => x.teks.includes(k)) ? 1 : 0}))
        .filter(({x, s}) => { const k = x.id + x.judul; return s && !lihat.has(k) && lihat.add(k); }).sort((a, b) => b.s - a.s).slice(0, 40);
      akar.querySelector('#q-n').textContent = hasil.length ? `${hasil.length}${hasil.length === 40 ? ' teratas' : ''} bagian ditemukan.` : 'Tidak ditemukan. Coba kata yang lebih umum.';
      wadah.innerHTML = `<div class="petak">${hasil.map(({x}) => `<div><small>${x.bab}</small><h3><a href="#${x.id}" data-judul="${esc(x.judul)}">${esc(x.judul)}</a></h3></div>`).join('')}</div>`;
    };
    q.oninput = gambar;
    akar.onclick = e => { const a = e.target.closest('[data-judul]'); if (a) tujuanJudul = a.dataset.judul; };
    gambar();
    return () => { akar.onclick = null; };
  },
});
