/* Menampilkan satu bab sesuai hash di alamat, misalnya #token. */
let tujuanJudul = '';   // diisi pencarian di Daftar isi: judul yang dituju setelah bab terbuka
const cariBab = id => DAFTAR_BAB.find(b => b.id === id);
{
  const isi = document.getElementById('isi'), nav = document.getElementById('nav');
  const urut = JILID.flatMap(j => j.bab).map(cariBab).filter(Boolean);
  let bersih = null, pertama = true;

  const gambarNav = b => {
    const kini = JILID.findIndex(j => j.bab.includes(b.id));
    nav.innerHTML = `<div class="scroll">${JILID.map((j, i) => `<a href="#${j.bab[0]}" ${i === kini ? 'aria-current="true"' : ''}>${j.nama}</a>`).join('')}<a href="#isi">Cari</a></div>
      <div class="scroll">${JILID[kini].bab.map(cariBab).map(x => `<a href="#${x.id}" ${x === b ? 'aria-current="page"' : ''}>${x.nama}</a>`).join('')}</div>`;
    nav.querySelectorAll('[aria-current]').forEach(a => { const d = a.parentElement; d.scrollLeft = a.offsetLeft - d.clientWidth / 2 + a.clientWidth / 2; });
  };
  const tampil = () => {
    const id = location.hash.slice(1), i = Math.max(0, urut.findIndex(b => b.id === id));
    const b = urut[i], lalu = urut[i - 1], nanti = urut[i + 1];
    bersih?.();
    gambarNav(b);
    isi.innerHTML = b.html() + `<div class="lanjut">${lalu ? `<a href="#${lalu.id}">← ${lalu.nama}</a>` : ''}${
      nanti ? `<a href="#${nanti.id}">Lanjut: ${nanti.nama} →</a>` : `<a href="#${urut[0].id}">Kembali ke awal →</a>`}</div>`;
    bersih = b.mulai?.(isi) || null;
    if (!pertama) { scrollTo(0, 0); isi.focus({preventScroll: true}); }
    if (tujuanJudul) { [...isi.querySelectorAll('h2,h3')].find(h => h.textContent === tujuanJudul)?.scrollIntoView(); tujuanJudul = ''; }
    pertama = false;
  };
  addEventListener('hashchange', tampil);
  tampil();
}
