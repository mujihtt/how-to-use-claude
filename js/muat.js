/* Memuat berkas bab saat dibutuhkan. Daftarnya di js/daftar-1.js sampai js/daftar-3.js. */
const INDEKS_BAB = new Map(DAFTAR_ISI.map(([id, nama, judul, berkas]) => [id, {id, nama, judul, berkas: berkas.split(' ')}]));
/* Bab yang sudah dimuat punya html(). Yang belum hanya punya nama dan judul. */
const cariBab = id => DAFTAR_BAB.find(b => b.id === id) || INDEKS_BAB.get(id);
const jilidBab = id => JILID.find(j => j.bab.includes(id));
const judulBab = b => INDEKS_BAB.get(b.id)?.judul ?? (b.html().match(/<h1>([^]*?)<\/h1>/)?.[1] || '').replace(/<[^>]+>/g, '');

const janjiBerkas = new Map(), berkasSiap = new Set();
const muatBerkas = f => {
  if (!janjiBerkas.has(f)) janjiBerkas.set(f, new Promise((ya, tidak) => {
    const s = document.createElement('script');
    s.src = f + '.js'; s.async = false;   // tetap dijalankan sesuai urutan
    s.onload = () => { berkasSiap.add(f); ya(); };
    s.onerror = () => { janjiBerkas.delete(f); s.remove(); tidak(new Error('Gagal memuat ' + f)); };
    document.head.append(s);
  }));
  return janjiBerkas.get(f);
};
const babSiap = id => { const b = cariBab(id); return !!b?.html && (b.berkas || INDEKS_BAB.get(id)?.berkas || []).every(f => berkasSiap.has(f)); };
const muatBab = async id => {
  await Promise.all((INDEKS_BAB.get(id)?.berkas || []).map(muatBerkas));
  if (!babSiap(id)) throw new Error('Bab tidak lengkap: ' + id);
};
/* Pencarian membaca isi semua bab, jadi semuanya dimuat saat kotak cari dipakai. */
const muatSemua = () => Promise.all([...new Set([...INDEKS_BAB.values()].flatMap(b => b.berkas))].map(muatBerkas));
