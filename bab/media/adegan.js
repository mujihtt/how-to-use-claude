/* Adegan botol di meja untuk bab Prompt gambar. */
const PILIH_FOTO = {
  jarak: ['Jarak', [['Dekat', 'foto dekat, produk memenuhi bidang'], ['Sedang', 'jarak sedang, meja ikut terlihat'], ['Jauh', 'foto lebar, produk kecil di dalam ruangan']]],
  sudut: ['Sudut', [['Sejajar', 'kamera sejajar dengan produk'], ['Dari atas', 'kamera tepat di atas meja'], ['Dari bawah', 'kamera rendah, menengadah ke produk']]],
  cahaya: ['Cahaya', [['Samping', 'cahaya jendela lembut dari kiri, bayangan jatuh ke kanan'], ['Belakang', 'cahaya dari belakang, tepi botol menyala'], ['Rata', 'cahaya terang merata, hampir tanpa bayangan']]],
};
/* Adegan kecil: botol di atas meja. Bentuknya disederhanakan. */
const adeganFoto = ({jarak, sudut, cahaya}) => {
  const w = [170, 300, 520][jarak], h = w * .62, cy = sudut === 1 ? 170 : [150, 160, 160][jarak];
  const dinding = ['#f7ddcf', '#6b3a4e', '#fdf3ea'][cahaya], meja = ['#c98d62', '#4a2434', '#e8c9a8'][cahaya];
  const terang = cahaya === 0 ? '<linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#ff9d86"/><stop offset=".45" stop-color="#d94838"/><stop offset="1" stop-color="#7a1f17"/></linearGradient>'
    : `<linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="${cahaya === 1 ? '#5b1712' : '#e35a49'}"/><stop offset="1" stop-color="${cahaya === 1 ? '#5b1712' : '#e35a49'}"/></linearGradient>`;
  const tepi = cahaya === 1 ? ' stroke="#ffd23f" stroke-width="3"' : '', bay = cahaya === 2 ? .08 : .32;
  const isi = sudut === 1
    ? `<rect width="600" height="340" fill="${meja}"/><ellipse cx="${cahaya === 0 ? 335 : 300}" cy="${cahaya === 1 ? 205 : 176}" rx="50" ry="46" fill="#2a0d24" opacity="${bay}"/><circle cx="300" cy="170" r="42" fill="url(#sg)"${tepi}/><circle cx="300" cy="170" r="22" fill="#ffd23f"/>`
    : `<rect y="-20" width="600" height="380" fill="${dinding}"/><rect x="70" y="30" width="90" height="110" fill="${cahaya === 0 ? '#fffbe8' : '#ffffff55'}"/>${cahaya === 1 ? '<circle cx="300" cy="120" r="95" fill="#ffd23f" opacity=".35"/>' : ''}
      <rect y="${sudut === 2 ? 250 : 205}" width="600" height="160" fill="${meja}"/>
      <polygon points="${cahaya === 0 ? '275,232 330,232 440,258 380,258' : cahaya === 1 ? '270,232 330,232 350,300 250,300' : '270,228 330,228 336,238 264,238'}" fill="#2a0d24" opacity="${bay}"${sudut === 2 ? ' transform="translate(0,20)"' : ''}/>
      <path d="${sudut === 2 ? 'M262 252 L276 118 L287 104 L287 78 L313 78 L313 104 L324 118 L338 252 Z' : 'M268 232 L268 140 Q268 122 286 116 L286 98 L314 98 L314 116 Q332 122 332 140 L332 232 Z'}" fill="url(#sg)"${tepi}/>
      <rect x="284" y="${sudut === 2 ? 66 : 86}" width="32" height="14" rx="2" fill="#ffd23f"/><rect x="274" y="${sudut === 2 ? 170 : 160}" width="52" height="40" fill="#fff" opacity=".92"/>`;
  return `<svg viewBox="${300 - w / 2} ${cy - h / 2} ${w} ${h}" role="img" aria-label="Botol di meja: ${Object.entries({jarak, sudut, cahaya}).map(([k, i]) => PILIH_FOTO[k][1][i][1]).join('; ')}" style="width:100%;display:block;border-radius:5px;background:${meja}"><defs>${terang}</defs>${isi}</svg>`;
};
