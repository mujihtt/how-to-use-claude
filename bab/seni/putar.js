/* Pemutar untuk peraga animasi. Tidak berputar sendiri bila pembaca membatasi gerak. */
const buatPutar = (tombol, gambar) => {
  let id = 0, t = 0, lalu = 0;
  const langkah = ms => { t += lalu ? Math.min(ms - lalu, 100) / 1000 : 0; lalu = ms; gambar(t); id = requestAnimationFrame(langkah); };
  const main = () => { if (!id) { lalu = 0; id = requestAnimationFrame(langkah); } tombol.textContent = 'Berhenti'; };
  const henti = () => { cancelAnimationFrame(id); id = 0; tombol.textContent = 'Putar'; };
  tombol.onclick = () => (id ? henti() : main());
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { henti(); gambar(t); } else main();
  return {main, henti, segar: () => id || gambar(t), ke: x => { t = x; gambar(t); }, jalan: () => !!id};
};
const lingkaran = (c, x, y, r, warna) => { c.fillStyle = warna; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const ruas = (c, titik, tebal, warna) => { c.strokeStyle = warna; c.lineWidth = tebal; c.lineCap = c.lineJoin = 'round'; c.beginPath(); titik.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
