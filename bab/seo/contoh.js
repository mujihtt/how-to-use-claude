bab({
  id: 'seo-contoh', nama: 'Contoh SEO 8 minggu',
  html: () => pintu('Satu tukang AC, 19 jam kerja, dari judul “Home” sampai keputusan', 'Ikuti minggunya. Setiap langkah berisi hasil jadi yang bisa kamu tiru bentuknya.',
    `<div class="kertas"><div class="baris">${SEO_MINGGU.map((x, i) => `<button type="button" class="t" data-w="${i}" aria-pressed="false" aria-label="${x.m}" style="width:52px;padding:10px 0">${i + 1}</button>`).join('')}</div><div aria-live="polite" style="margin-top:18px"><p class="kecil" id="w-m"></p><h2 id="w-n" style="margin:4px 0 8px"></h2><p id="w-t"></p></div></div>`) + `
    <section class="pita"><div class="dua"><div id="w-h"></div><div><h2>Catatan</h2><p id="w-c"></p><div class="baris" style="margin-top:18px"><button type="button" class="t u" id="w-lanjut">Minggu berikutnya</button></div><p class="kecil" style="margin-top:20px">Dingin Jaya, Andi, dan semua angkanya rekaan. Contoh ini menunjukkan bentuk pekerjaan, bukan hasil yang dijanjikan.</p></div></div></section>
    <section class="pita lembut"><h2>Jam yang dipakai</h2><div style="max-width:640px;margin-inline:0">${SEO_MINGGU.map(x => `<div class="b"><span>${x.m}</span><i style="width:${x.j / 4 * 100}%"></i><b>${x.j} jam</b></div>`).join('')}</div></section>
    <section class="pita"><h2>Kalau usahamu berbeda</h2><table class="stack"><thead><tr><th>Usaha</th><th>Halaman pertama</th><th>Artikel nyata pertama</th><th>Lewati dulu</th></tr></thead><tbody>${[
      ['Les privat', 'Les matematika SD di (kecamatan)', 'Lima kesalahan pecahan dari lembar kerja murid', 'Tips belajar efektif'], ['Katering', 'Nasi kotak 30 sampai 100 orang di (kota)', 'Rincian biaya satu acara, termasuk yang meleset', 'Resep masakan umum'],
      ['Desainer lepas', 'Desain menu untuk warung kopi', 'Menu lama dan baru satu klien, dengan izinnya', 'Apa itu desain grafis'], ['Penjahit', 'Permak jas di (kota), selesai 3 hari', 'Batas jas yang masih bisa dikecilkan, dengan foto', 'Tren mode 2027'], ['Rental mobil', 'Sewa mobil plus sopir ke (tujuan)', 'Biaya sebenarnya ke (tujuan): tol, parkir, makan sopir', 'Tempat wisata terbaik'],
    ].map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Halaman pertama">${r[1]}</td><td data-l="Artikel pertama">${r[2]}</td><td data-l="Lewati dulu">${r[3]}</td></tr>`).join('')}</tbody></table></section>`,
  mulai(akar) {
    const $ = s => akar.querySelector(s); let i = 0;
    const gambar = () => { const x = SEO_MINGGU[i]; $('#w-m').textContent = `${x.m}, ${x.j} jam`; $('#w-n').textContent = x.n; $('#w-t').textContent = x.t; $('#w-c').textContent = x.c; $('#w-h').innerHTML = kotakSalin(x.h[1], x.h[0]);
      $('#w-lanjut').textContent = i === SEO_MINGGU.length - 1 ? 'Kembali ke minggu 1' : 'Minggu berikutnya'; akar.querySelectorAll('[data-w]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === i)); };
    akar.onclick = e => { const w = e.target.dataset.w; if (w) { i = +w; gambar(); } if (e.target.id === 'w-lanjut') { i = (i + 1) % SEO_MINGGU.length; gambar(); akar.querySelector('.kertas').scrollIntoView({block: 'center'}); } };
    gambar(); return () => { akar.onclick = null; };
  },
});
