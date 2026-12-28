/* Menu, jejak, dan perpindahan halaman sesuai hash di alamat, misalnya #token. */
let tujuanJudul = '';   // judul yang dituju setelah bab terbuka, diisi oleh pencarian
let mintaCari = false;  // tombol Cari: arahkan kursor ke kotak pencarian di beranda
let pulih = false;     // benar saat pembaca kembali ke halaman yang pernah dibuka
{
  const isi = document.getElementById('isi'), nav = document.getElementById('nav'), jejak = document.getElementById('jejak');
  const urut = JILID.flatMap(j => j.bab).map(id => INDEKS_BAB.get(id)).filter(Boolean);
  let bersih = null, pertama = true, giliran = 0;

  /* Setiap langkah di riwayat punya kunci, supaya tombol Kembali bisa mengembalikan posisi baca. */
  let kunci = null, baruDisimpan = false;
  const letak = (() => { try { return JSON.parse(sessionStorage.getItem('prompting:letak')) || {}; } catch { return {}; } })();
  const catatLetak = () => { if (kunci) letak[kunci] = Math.round(scrollY); };
  try { history.scrollRestoration = 'manual'; } catch {}
  addEventListener('pagehide', () => { catatLetak(); try { sessionStorage.setItem('prompting:letak', JSON.stringify(letak)); } catch {} });
  /* Dicatat saat tautan diklik, sebelum peramban sempat menggulir halaman. */
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href^="#"]');
    if (a && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey && a.getAttribute('href') !== location.hash) { catatLetak(); baruDisimpan = true; }
  });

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

  const siapkan = () => { bersih?.(); bersih = null; };
  const lukis = (b, id, j) => {
    const i = urut.indexOf(INDEKS_BAB.get(id)), lalu = urut[i - 1], nanti = i < 0 ? null : urut[i + 1];
    siapkan(); isi.removeAttribute('aria-busy'); isi.dataset.bab = id;
    const ujung = nanti && jilidBab(nanti.id) !== j;   // bab terakhir di bagiannya
    isi.innerHTML = b.html() + (i < 0 ? '' : `<div class="lanjut">${lalu ? `<a href="#${lalu.id}">← ${lalu.nama}</a>` : ''}<a href="#${j.id}">Semua bab ${j.nama}</a>${
      nanti ? `<a href="#${ujung ? jilidBab(nanti.id).id : nanti.id}">${ujung ? `Bagian berikutnya: ${jilidBab(nanti.id).nama}` : `Lanjut: ${nanti.nama}`} →</a>` : '<a href="#isi">Kembali ke beranda →</a>'}</div>`);
    if (i >= 0) { simpan('dibuka', [...new Set([...ambil('dibuka', []), id])]); simpan('terakhir', id); }
    bersih = b.mulai?.(isi) || null;
    if (pulih) scrollTo(0, letak[kunci] || 0); else if (!pertama) scrollTo(0, 0);
    if (!pertama) isi.focus({preventScroll: true});
    if (tujuanJudul) { [...isi.querySelectorAll('h2,h3')].find(h => h.textContent === tujuanJudul)?.scrollIntoView(); tujuanJudul = ''; }
    if (mintaCari) { document.getElementById('q')?.focus(); mintaCari = false; }
    pertama = pulih = false;
    if (nanti && !navigator.connection?.saveData) (window.requestIdleCallback || setTimeout)(() => muatBab(nanti.id).catch(() => {}));
  };
  const pesan = (judul, teks, tombol = '') => { siapkan(); isi.innerHTML = `<section class="pita"><h1>${judul}</h1><p style="margin-top:14px">${teks}</p>${tombol}</section>`; scrollTo(0, 0); };

  const tampil = () => {
    const id = cariBab(location.hash.slice(1))?.id || 'isi', j = JILID.find(x => x.id === id) || jilidBab(id), ini = ++giliran;
    if (!baruDisimpan) catatLetak();
    baruDisimpan = false; pulih = !!history.state?.kunci;
    kunci = history.state?.kunci || Date.now().toString(36) + ini;
    if (!pulih) try { history.replaceState({kunci}, ''); } catch {}
    nav.classList.remove('buka'); gambarNav(id, j); gambarJejak(id, j);
    if (babSiap(id)) return lukis(cariBab(id), id, j);
    isi.setAttribute('aria-busy', 'true');
    const lama = setTimeout(() => ini === giliran && pesan(cariBab(id).nama, 'Sedang dimuat...'), 250);
    muatBab(id).then(() => ini === giliran && lukis(cariBab(id), id, j), () => {
      if (ini !== giliran) return;
      isi.removeAttribute('aria-busy');
      pesan('Bab ini belum bisa dibuka', 'Koneksimu mungkin terputus. Catatan yang sudah tersimpan tetap aman.', '<button type="button" class="t u" id="muat-ulang" style="margin-top:18px">Coba lagi</button>');
      document.getElementById('muat-ulang').onclick = () => location.reload();
    }).finally(() => clearTimeout(lama));
  };
  /* Memuat lebih awal saat tautan disentuh atau disorot. */
  for (const n of ['pointerover', 'focusin']) document.addEventListener(n, e => {
    const id = e.target.closest?.('a[href^="#"]')?.getAttribute('href').slice(1);
    if (INDEKS_BAB.has(id) && !babSiap(id)) muatBab(id).catch(() => {});
  });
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
