/* Penampil bersama untuk bab ide. IDE dipakai juga oleh pemilih di bab uang.
   Bentuk ide: {n: nama, i: inti, b: yang membayar, k: kenapa terlewat, d: bukti ('' bila belum ada), s: [sumber],
   h: harga uji, m: langkah pertama, x: jangan, p: prompt, c: [cocok untuk], q: cepat menghasilkan} */
const IDE = [];
function babIde({id, nama, judul, teks, ide}) {
  ide.forEach(x => IDE.push({...x, bab: id}));
  bab({
    id, nama,
    html: () => pintu(judul, teks, `<div class="papan">${ide.map((r, i) => `<button type="button" class="m" data-r="${i}">${r.n}</button>`).join('')}</div>`) + `
    <section class="pita">
      <p>Harga di bawah ini usulan untuk diuji ke lima calon pembeli, bukan tarif pasar dan bukan janji penghasilan. Label di tiap ide menunjukkan apakah permintaannya punya data atau masih dugaan. Bahwa idenya jarang ditawarkan adalah pengamatan penyusun, jadi cek dulu pesaing di daerahmu.</p>
      ${ide.map((r, i) => `<article class="teknik" id="r-${i}" tabindex="-1">
        <div><h2>${r.n}</h2><p><strong>${r.i}</strong></p><p><strong>Yang membayar:</strong> ${r.b}</p><p><strong>Kenapa sering terlewat:</strong> ${r.k}</p>
          <span class="vonis ${r.d ? 'ya' : ''}">${r.d ? 'Ada data' : 'Masih dugaan'}</span><p>${r.d || 'Belum ditemukan data yang bisa dirujuk. Uji ke lima orang sebelum menghabiskan waktu.'}</p>${r.s?.length ? rujuk(...r.s) : ''}</div>
        <div style="display:grid;gap:16px"><div class="petak tiga"><div><h3>Lakukan hari ini</h3><p>${r.m}</p></div><div><h3>Harga uji</h3><p>${r.h}</p></div><div><h3>Jangan</h3><p>${r.x}</p></div></div>${kotakSalin(r.p)}</div>
      </article>`).join('')}
    </section>`,
    mulai(akar) {
      akar.onclick = e => {
        const i = e.target.closest('[data-r]')?.dataset.r; if (!i) return;
        const t = akar.querySelector('#r-' + i); t.scrollIntoView(); t.focus({preventScroll: true});
      };
      return () => { akar.onclick = null; };
    },
  });
}
