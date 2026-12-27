/* Penampil bersama untuk semua bab resep.
   Bentuk resep: {n: judul, w: kapan dipakai, s: [bahan], p: prompt, l: [langkah lanjutan], c: yang dicek} */
function babResep({id, nama, judul, teks, resep, tutup = ''}) {
  bab({
    id, nama,
    html: () => pintu(judul, teks, `<div class="papan">${resep.map((r, i) => `<button type="button" class="m" data-r="${i}">${r.n}</button>`).join('')}</div>`) + `
    <section class="pita">
      <p class="kecil">Nama, angka, dan situasi di dalam prompt adalah contoh. Ganti bagian dalam kurung dengan milikmu.</p>
      ${resep.map((r, i) => `<article class="teknik" id="r-${i}" tabindex="-1">
        <div><h2>${r.n}</h2><p>${r.w}</p><h3>Siapkan</h3><ul>${r.s.map(x => `<li>${x}</li>`).join('')}</ul></div>
        <div style="display:grid;gap:16px">${kotakSalin(r.p)}
          <div class="dua" style="gap:16px 28px"><div><h3>Lanjutkan dengan</h3><ul>${r.l.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h3>Wajib dicek</h3><p>${r.c}</p></div></div></div>
      </article>`).join('')}
    </section>${tutup}`,
    mulai(akar) {
      akar.onclick = e => {
        const i = e.target.closest('[data-r]')?.dataset.r; if (!i) return;
        const t = akar.querySelector('#r-' + i); t.scrollIntoView(); t.focus({preventScroll: true});
      };
      return () => { akar.onclick = null; };
    },
  });
}
