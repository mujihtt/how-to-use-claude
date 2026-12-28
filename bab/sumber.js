bab({
  id: 'sumber', nama: 'Sumber',
  html: () => {
    const s = Object.values(SUMBER).sort((a, b) => a.n.localeCompare(b.n) || a.u.localeCompare(b.u)), langsung = s.filter(x => x.baca === 'langsung').length;
    return pintu(`${s.length} sumber di balik kitab ini`, 'Setiap angka di bab uang, marketing, bukti, kasus, dan penghasilan bisa ditelusuri ke sini. Sumber dikumpulkan pada Desember 2026.',
      `<div class="dua" style="gap:14px"><div class="kertas" style="background:var(--kuning);color:#2a0d24"><span class="angka">${langsung}</span><p>halaman dibuka langsung saat menyusun.</p></div><div class="kertas"><span class="angka">${s.length - langsung}</span><p>dibaca lewat kutipan hasil pencarian karena situsnya tidak bisa dibuka dari lingkungan kerja penyusun. Buka aslinya sebelum mengutipnya di tulisan resmi.</p></div></div>`) + `
    <section class="pita">${[...new Set(s.map(x => x.k))].sort().map(k => `<div class="teknik"><h2>${k}</h2><div class="petak">${s.filter(x => x.k === k).map(x => `<div><h3><a href="${x.u}">${x.n}</a></h3><p>${x.p}</p><small>${x.baca === 'langsung' ? 'Dibaca langsung' : 'Dari kutipan pencarian'}</small></div>`).join('')}</div></div>`).join('')}</section>
    <section class="pita gelap"><h2>Batas kitab ini</h2><p>Kisah pelanggan di situs Claude ditulis untuk promosi. Data Indonesia sebagian besar berasal dari pemberitaan, bukan laporan aslinya. Resep dan contoh hasil ditulis untuk tutorial ini, bukan dari pengguna nyata. Harga, nama model, dan fitur berubah cepat, jadi periksa halaman resminya.</p></section>`;
  },
});
