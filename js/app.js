/* Menampilkan satu bab sesuai hash di alamat, misalnya #token. */
{
  const isi = document.getElementById('isi'), nav = document.getElementById('nav');
  let bersih = null, pertama = true;
  nav.innerHTML = DAFTAR_BAB.map(b => `<a href="#${b.id}">${b.nama}</a>`).join('');

  const tampil = () => {
    const id = location.hash.slice(1);
    const i = Math.max(0, DAFTAR_BAB.findIndex(b => b.id === id));
    const b = DAFTAR_BAB[i], lalu = DAFTAR_BAB[i - 1], nanti = DAFTAR_BAB[i + 1];
    bersih?.();
    isi.innerHTML = b.html() + `<div class="lanjut">${lalu ? `<a href="#${lalu.id}">← ${lalu.nama}</a>` : ''}${
      nanti ? `<a href="#${nanti.id}">Lanjut: ${nanti.nama} →</a>` : `<a href="#${DAFTAR_BAB[0].id}">Kembali ke awal →</a>`}</div>`;
    bersih = b.mulai?.(isi) || null;
    nav.querySelectorAll('a').forEach((a, n) => {
      if (n !== i) return a.removeAttribute('aria-current');
      a.setAttribute('aria-current', 'page');
      nav.scrollLeft = a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2;
    });
    if (!pertama) { scrollTo(0, 0); isi.focus({preventScroll: true}); }
    pertama = false;
  };
  addEventListener('hashchange', tampil);
  tampil();
}
