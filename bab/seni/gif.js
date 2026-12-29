/* Membuat GIF bergerak di perangkat pembaca. lembar: deretan nomor warna (0 sampai 7), palet: 8 warna [r, g, b]. */
const buatGif = (lembar, lebar, tinggi, jeda, palet) => {
  const o = [], dua = n => o.push(n & 255, n >> 8), teks = s => o.push(...[...s].map(x => x.charCodeAt(0)));
  teks('GIF89a'); dua(lebar); dua(tinggi); o.push(0xF2, 0, 0, ...palet.flat(), 0x21, 0xFF, 11); teks('NETSCAPE2.0'); o.push(3, 1, 0, 0, 0);
  for (const px of lembar) {
    o.push(0x21, 0xF9, 4, 4); dua(jeda); o.push(0, 0, 0x2C, 0, 0, 0, 0); dua(lebar); dua(tinggi); o.push(0, 3);
    /* Pemampatan LZW: 8 = mulai ulang, 9 = selesai. */
    const byte = []; let simpanan = 0, isi = 0, panjang = 4, berikut = 10, kamus = new Map(), kini = px[0];
    const tulis = k => { simpanan |= k << isi; isi += panjang; while (isi >= 8) { byte.push(simpanan & 255); simpanan >>>= 8; isi -= 8; } };
    tulis(8);
    for (let i = 1; i < px.length; i++) {
      const kunci = kini << 3 | px[i], ada = kamus.get(kunci);
      if (ada !== undefined) { kini = ada; continue; }
      tulis(kini); kini = px[i];
      if (berikut < 4096) { if (berikut === 1 << panjang) panjang++; kamus.set(kunci, berikut++); } else { tulis(8); kamus = new Map(); panjang = 4; berikut = 10; }
    }
    tulis(kini); if (berikut === 1 << panjang && panjang < 12) panjang++; tulis(9); if (isi) byte.push(simpanan & 255);
    for (let i = 0; i < byte.length; i += 255) { const b = byte.slice(i, i + 255); o.push(b.length, ...b); }
    o.push(0);
  }
  o.push(0x3B);
  return new Blob([new Uint8Array(o)], {type: 'image/gif'});
};
