bab({
  id: 'prompt-gambar', nama: 'Prompt gambar',
  html: () => pintu('Kamu sutradara foto. Sebutkan yang terlihat, bukan yang terasa', 'Ganti jarak, sudut, dan cahaya. Kata di bawah gambar adalah kata yang perlu kamu tulis.',
    `<div class="kertas"><div id="g-adegan"></div><p id="g-kata" aria-live="polite" style="margin:12px 0;min-height:3.2em"></p>${Object.entries(PILIH_FOTO).map(([k, [n, o]]) => `<div class="baris" style="margin-top:10px" role="group" aria-label="${n}"><strong style="width:4.2em">${n}</strong>${o.map(([x], i) => `<button type="button" class="t" data-g="${k}" data-n="${i}" style="padding:10px 12px">${x}</button>`).join('')}</div>`).join('')}</div>`) + `
  <section class="pita"><h2>Rakit prompt gambarmu</h2><p>Pilih contoh terdekat, lalu ganti isinya.</p>${rakitMedia(RAKIT_GAMBAR)}${rujuk('mgambar', 'mgpt')}</section>
  <section class="pita lembut"><h2>Memperbaiki gambar yang sudah ada</h2><div class="dua"><div><p><strong>Rumusnya:</strong> yang diubah + letaknya + menjadi apa + yang harus tetap sama.</p><p>Kalimat terakhir paling sering dilupakan. Tanpa itu, AI boleh ikut mengubah wajah, label, atau warna barangmu.</p><p>Ubah satu hal setiap kali. Kalau hasilnya memburuk, kembali ke gambar terakhir yang bagus, jangan menumpuk perbaikan.</p>${rujuk('mgambar', 'mgpt')}</div>${kotakSalin(`Ganti latar di belakang botol menjadi dinding semen abu-abu polos.
Pertahankan botol, tutup, label, tulisan di label, bayangan, dan sudut kamera persis seperti aslinya.
Jangan mengubah yang lain.`, 'Contoh perintah edit')}</div></section>
  <section class="pita"><h2>Kalau hasilnya meleset</h2><table class="stack"><thead><tr><th>Yang terlihat</th><th>Tambahkan ini</th></tr></thead><tbody>${[
    ['Tulisannya salah eja', 'Tulis katanya di dalam tanda kutip. Eja huruf demi huruf untuk nama yang jarang, misalnya R-E-N-G-G-I-N-A-N-G.'], ['Kulit seperti plastik', '“Pori kulit, garis halus, dan kain kusut terlihat. Tanpa polesan.”'], ['Barangmu berubah bentuk', 'Lampirkan foto aslinya, lalu tulis “bentuk, warna, dan label harus sama dengan foto 1”.'], ['Terlalu ramai', 'Sebutkan yang kosong: “dua pertiga atas polos”. Jangan hanya “sederhana”.'], ['Tangan atau posisi aneh', 'Jelaskan pegangannya: “tangan kanan memegang gagang, ibu jari di atas”.'], ['Karakternya berganti wajah', 'Buat satu gambar acuan dulu. Lampirkan setiap kali, dan ulangi ciri yang sama.'],
  ].map(([a, b]) => `<tr><td><strong>${a}</strong></td><td data-l="Tambahkan ini">${b}</td></tr>`).join('')}</tbody></table><p class="kecil" style="margin-top:14px">Beberapa saran diambil dari panduan resmi, sisanya pegangan penyusun.</p>${rujuk('mgpt', 'mgambar')}</section>
  <section class="pita gelap"><h2>Alatnya, per 28 Desember 2026</h2><p>Gemini memakai Nano Banana 3, dan pemakainya harus berusia 18 tahun ke atas. OpenAI memakai GPT-Image-2.6. Nama model cepat berganti, tetapi isi prompt di bab ini tetap berguna.</p><p>Sebelum dipakai berjualan, baca <a href="#media-izin">Boleh dipakai jualan?</a></p>${rujuk('mgambarapp', 'mgpt')}</section>`,
  mulai(akar) {
    const $ = s => akar.querySelector(s), v = {jarak: 1, sudut: 0, cahaya: 0};
    const gambar = () => {
      $('#g-adegan').innerHTML = adeganFoto(v);
      const k = Object.keys(PILIH_FOTO).map(x => PILIH_FOTO[x][1][v[x]][1]).join('. '); $('#g-kata').textContent = `“${k[0].toUpperCase() + k.slice(1).replace(/\. (.)/g, (_, c) => '. ' + c.toUpperCase())}.”`;
      akar.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', v[b.dataset.g] === +b.dataset.n));
    };
    akar.onclick = e => { const {g, n} = e.target.dataset; if (g) { v[g] = +n; gambar(); } };
    gambar(); const lepas = pasangRakit(akar, RAKIT_GAMBAR);
    return () => { akar.onclick = null; lepas(); };
  },
});
