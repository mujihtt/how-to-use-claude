/* Menu, jejak, dan perpindahan halaman sesuai hash di alamat, misalnya #token. */
let tujuanJudul = '';   // judul yang dituju setelah bab terbuka, diisi oleh pencarian
let mintaCari = false;  // tombol Cari: arahkan kursor ke kotak pencarian di beranda
const cariBab = id => DAFTAR_BAB.find(b => b.id === id);
const jilidBab = id => JILID.find(j => j.bab.includes(id));
const judulBab = b => (b.html().match(/<h1>([^]*?)<\/h1>/)?.[1] || '').replace(/<[^>]+>/g, '');
{
  const isi = document.getElementById('isi'), nav = document.getElementById('nav'), jejak = document.getElementById('jejak');
  const urut = JILID.flatMap(j => j.bab).map(cariBab).filter(Boolean);
  let bersih = null, pertama = true;

  const gambarNav = (id, j) => {
    const kini = x => x === j ? ` aria-current="${x.id === id ? 'page' : 'true'}"` : '';
    nav.innerHTML = `<div class="atas"><a class="merek" href="#isi"${id === 'isi' ? ' aria-current="page"' : ''}>KitabKu</a>
      <div class="daftar" id="daftar-bagian">${JILID.map(x => `<a href="#${x.id}"${kini(x)}>${x.nama}<small>${x.bab.length} bab</small></a>`).join('')}</div>
      <a class="cari" href="#isi" data-cari>Cari</a><button type="button" id="menu" aria-expanded="false" aria-controls="daftar-bagian">Menu</button></div>`;
  };
  const gambarJejak = (id, j) => {
    jejak.hidden = !j || id === j.id;
    if (jejak.hidden) { jejak.innerHTML = ''; return; }
    const k = j.kelompok.find(x => x[2].includes(id));
    jejak.innerHTML = `<div><p><a href="#${j.id}">${j.nama}</a> <span aria-hidden="true">/</span> ${k[0]}</p><div class="saudara">${
      k[2].map(cariBab).map(b => `<a href="#${b.id}"${b.id === id ? ' aria-current="page"' : ''}>${b.nama}</a>`).join('')}</div><p class="ke">Bab ${j.bab.indexOf(id) + 1} dari ${j.bab.length}</p></div>`;
  };
  const buka = ya => { nav.classList.toggle('buka', ya); document.getElementById('menu').setAttribute('aria-expanded', ya); };

  const tampil = () => {
    const minta = location.hash.slice(1), b = cariBab(minta) || cariBab('isi'), id = b.id;
    const i = urut.indexOf(b), j = JILID.find(x => x.id === id) || jilidBab(id), lalu = urut[i - 1], nanti = i < 0 ? null : urut[i + 1];
    bersih?.();
    nav.classList.remove('buka'); gambarNav(id, j); gambarJejak(id, j);
    const ujung = nanti && jilidBab(nanti.id) !== j;   // bab terakhir di bagiannya
    isi.innerHTML = b.html() + (i < 0 ? '' : `<div class="lanjut">${lalu ? `<a href="#${lalu.id}">← ${lalu.nama}</a>` : ''}<a href="#${j.id}">Semua bab ${j.nama}</a>${
      nanti ? `<a href="#${ujung ? jilidBab(nanti.id).id : nanti.id}">${ujung ? `Bagian berikutnya: ${jilidBab(nanti.id).nama}` : `Lanjut: ${nanti.nama}`} →</a>` : '<a href="#isi">Kembali ke beranda →</a>'}</div>`);
    if (i >= 0) { simpan('dibuka', [...new Set([...ambil('dibuka', []), id])]); simpan('terakhir', id); }
    bersih = b.mulai?.(isi) || null;
    if (!pertama) { scrollTo(0, 0); isi.focus({preventScroll: true}); }
    if (tujuanJudul) { [...isi.querySelectorAll('h2,h3')].find(h => h.textContent === tujuanJudul)?.scrollIntoView(); tujuanJudul = ''; }
    if (mintaCari) { document.getElementById('q')?.focus(); mintaCari = false; }
    pertama = false;
  };
  nav.addEventListener('click', e => {
    if (e.target.id === 'menu') return buka(!nav.classList.contains('buka'));
    if (e.target.closest('[data-cari]')) {
      const q = document.getElementById('q');
      if (q) { e.preventDefault(); buka(false); scrollTo(0, 0); q.focus(); } else mintaCari = true;
    } else if (e.target.closest('a[href="' + location.hash + '"]')) buka(false);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('buka')) { buka(false); document.getElementById('menu').focus(); } });
  addEventListener('hashchange', tampil);
  tampil();
}
