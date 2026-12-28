/* Halaman depan untuk setiap bagian. Isinya disusun dari js/susunan.js. */
for (const j of JILID) bab({
  id: j.id, nama: j.nama,
  html: () => {
    const sudah = ambil('dibuka', []), n = j.bab.filter(x => sudah.includes(x)).length;
    return pintu(j.judul, `${j.ringkas} ${n ? `Kamu sudah membuka ${n} dari ${j.bab.length} bab.` : `Ada ${j.bab.length} bab.`}`,
      `<div class="kertas"><h2>Mulai dari mana?</h2>${j.pintas.map(([k, id]) => `<a class="pintas" href="#${id}"><span>${k}</span><strong>${cariBab(id).nama}</strong></a>`).join('')}</div>`) +
    j.kelompok.map(([nama, ket, isi], i) => `<section class="pita${i % 2 ? ' lembut' : ''}"><div class="teknik" style="border:0;padding:0"><div><h2>${nama}</h2><p>${ket}</p></div><div class="petak">${
      isi.map(cariBab).map(b => `<div><h3><a href="#${b.id}">${b.nama}</a></h3><p>${judulBab(b)}</p>${sudah.includes(b.id) ? '<p class="kecil">Sudah dibuka</p>' : ''}</div>`).join('')}</div></div></section>`).join('');
  },
});
