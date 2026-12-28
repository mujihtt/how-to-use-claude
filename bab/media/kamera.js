/* Peraga gerak kamera untuk bab Prompt video. Bergerak sekali setiap kali tombolnya ditekan. */
const KAMERA = [
  ['Diam', 'Kamera diam. Yang bergerak hanya asap dan tangan penjual.', 'Pilihan aman untuk memperlihatkan barang.', 'none', 'none'],
  ['Mendekat', 'Kamera maju perlahan ke arah gerobak.', 'Mengajak penonton memperhatikan satu hal.', 'scale(1.12)', 'scale(1.7)'],
  ['Menjauh', 'Kamera mundur perlahan sampai seluruh jalan terlihat.', 'Cocok untuk penutup atau memperlihatkan tempat.', 'scale(.94)', 'scale(.62)'],
  ['Menoleh', 'Kamera tetap di tempat dan menoleh pelan ke kanan.', 'Memperlihatkan apa yang ada di sebelahnya.', 'translateX(-70px)', 'translateX(-70px)'],
  ['Menyamping', 'Kamera bergeser ke kanan, sejajar dengan gerobak.', 'Benda dekat bergerak lebih cepat daripada latarnya, jadi terasa berjalan.', 'translateX(-22px)', 'translateX(-110px)'],
  ['Naik', 'Kamera naik perlahan dari gerobak ke arah langit.', 'Memberi rasa luas. Pakai sekali saja.', 'translateY(28px)', 'translateY(110px)'],
];
const adeganKamera = () => `<svg viewBox="0 0 480 270" role="img" aria-label="Gerobak makanan di pinggir jalan pada sore hari" style="width:100%;display:block;border-radius:5px;background:#ffcf9a">
  <g data-latar style="transform-origin:240px 170px"><rect x="-300" y="-200" width="1100" height="400" fill="#ffcf9a"/><circle cx="380" cy="62" r="30" fill="#fff2b8"/><path d="M-300 190 L-120 110 L20 170 L140 90 L300 175 L440 105 L620 170 L800 120 L800 220 L-300 220 Z" fill="#d98a63"/><rect x="-300" y="215" width="1100" height="160" fill="#d98a63"/>
    ${[-150, -60, 40, 330, 430, 540].map((x, i) => `<rect x="${x}" y="${130 + i % 3 * 12}" width="62" height="190" fill="${i % 2 ? '#a34f45' : '#7c3a4c'}"/><rect x="${x + 14}" y="${146 + i % 3 * 12}" width="14" height="16" fill="#ffd23f"/>`).join('')}</g>
  <g data-dekat style="transform-origin:240px 170px"><rect x="-500" y="212" width="1500" height="300" fill="#4a2434"/>
    <rect x="160" y="142" width="150" height="66" rx="4" fill="#d94838"/><rect x="150" y="78" width="170" height="16" rx="3" fill="#ffd23f"/><rect x="160" y="94" width="6" height="48" fill="#fff"/><rect x="304" y="94" width="6" height="48" fill="#fff"/><circle cx="190" cy="214" r="17" fill="#2a0d24"/><circle cx="282" cy="214" r="17" fill="#2a0d24"/><circle cx="190" cy="214" r="6" fill="#fff"/><circle cx="282" cy="214" r="6" fill="#fff"/>
    <rect x="196" y="130" width="44" height="12" rx="3" fill="#2a0d24"/><path data-asap d="M210 124 q-8 -10 0 -18 q8 -9 0 -17 M226 124 q-8 -10 0 -18 q8 -9 0 -17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="348" cy="128" r="14" fill="#c98d62"/><path d="M332 146 h32 v62 h-32 Z" fill="#fff"/><path data-tangan d="M334 152 L306 140" stroke="#c98d62" stroke-width="8" stroke-linecap="round"/></g></svg>`;

/* Memutar satu gerakan. Bila pengguna membatasi animasi, langsung ditampilkan posisi akhirnya. */
function putarKamera(el, i) {
  const diam = matchMedia('(prefers-reduced-motion:reduce)').matches, [, , , jauh, dekat] = KAMERA[i], ms = diam ? 1 : 3200;
  const jalan = (s, bingkai, o) => { const e = el.querySelector(s); e.getAnimations().forEach(a => a.cancel()); e.animate(bingkai, {duration: ms, easing: 'ease-in-out', fill: 'forwards', ...o}); };
  jalan('[data-latar]', [{transform: 'none'}, {transform: jauh}]);
  jalan('[data-dekat]', [{transform: 'none'}, {transform: dekat}]);
  jalan('[data-asap]', [{opacity: 1, transform: 'none'}, {opacity: .2, transform: 'translateY(-12px)'}, {opacity: 1, transform: 'none'}]);
}
