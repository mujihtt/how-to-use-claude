/* Menyusun js/daftar-1.js sampai js/daftar-3.js: nama, judul, dan berkas yang dibutuhkan setiap bab.
   Jalankan setelah menambah, menghapus, atau mengganti nama bab:  node skrip/daftar-bab.mjs
   Untuk memeriksa saja tanpa menulis:                             node skrip/daftar-bab.mjs --periksa */
import {readFileSync, writeFileSync, readdirSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const akar = fileURLToPath(new URL('..', import.meta.url));
const INTI = ['js/alat', 'js/susunan', 'js/sumber', 'js/claude', 'js/daftar-1', 'js/daftar-2', 'js/daftar-3', 'js/muat', 'js/app', 'bab/isi', 'bab/bagian'];
const berkas = ['js', 'bab'].flatMap(d => readdirSync(akar + d, {recursive: true}).filter(f => f.endsWith('.js')).map(f => `${d}/${f.replaceAll('\\', '/').slice(0, -3)}`)).filter(f => !INTI.includes(f)).sort();
const isi = Object.fromEntries(berkas.map(f => [f, readFileSync(`${akar}${f}.js`, 'utf8')]));

/* Nama global -> berkas yang membuat atau menambah isinya. */
const pembuat = {}, tambah = (n, f) => (pembuat[n] ??= []).includes(f) || pembuat[n].push(f);
for (const f of berkas) for (const [, n] of isi[f].matchAll(/^(?:const|let|function|async function) (\w+)/gm)) tambah(n, f);
/* const A = 1, B = 2: nama kedua dan seterusnya */
for (const f of berkas) for (const [l] of isi[f].matchAll(/^(?:const|let) .*$/gm)) for (const [, n] of l.matchAll(/, ([A-Z][A-Z_]+) = /g)) tambah(n, f);
for (const f of berkas) {
  for (const [, n] of isi[f].matchAll(/^([A-Z_]+)\.push\(/gm)) tambah(n, f);
  if (/^babIde\(/m.test(isi[f])) tambah('IDE', f);
  if (f.startsWith('js/sumber-')) tambah('SUMBER', f);
}
/* Menjalankan semua berkas sekali untuk membaca nama dan judul bab. */
const kotak = vm.createContext({console, setTimeout, clearTimeout, localStorage: {getItem: () => null, setItem() {}}, document: {addEventListener() {}}});
kotak.window = kotak;
const jalankan = f => vm.runInContext(readFileSync(`${akar}${f}.js`, 'utf8'), kotak, {filename: f});
['js/alat', 'js/susunan', 'js/sumber', 'js/claude'].forEach(jalankan);
/* Kunci sumber -> berkas js/sumber-*.js, dibaca dari isinya setelah dijalankan. */
const kunci = berkas.filter(f => f.startsWith('js/sumber-')).flatMap(f => {
  const lama = new Set(vm.runInContext('Object.keys(SUMBER)', kotak)); jalankan(f);
  return vm.runInContext('Object.keys(SUMBER)', kotak).filter(k => !lama.has(k)).map(k => [k, f]);
});

const butuh = f => {
  const t = isi[f], hasil = new Set();
  for (const [n, dari] of Object.entries(pembuat)) {
    if (dari[0] === f || !new RegExp(`\\b${n}\\b`).test(t)) continue;
    if (n === 'SUMBER' && dari.includes(f)) continue;
    if (dari.includes(f)) { hasil.add(dari[0]); continue; }                 // ikut menambah, jadi hanya butuh pembuatnya
    if (new RegExp(`^\\s+(const|let) [^;]*\\b${n} =`, 'm').test(t)) continue;   // nama yang sama, tetapi milik berkas itu sendiri
    dari.forEach(x => hasil.add(x));
  }
  for (const [k, s] of kunci) if (t.includes(`'${k}'`)) hasil.add(s);
  hasil.delete(f);
  return [...hasil];
};
const urutkan = (f, hasil = [], jalan = new Set()) => {
  if (jalan.has(f)) return hasil;
  jalan.add(f); butuh(f).forEach(x => urutkan(x, hasil, jalan));
  if (!hasil.includes(f)) hasil.push(f);
  return hasil;
};

const asal = {}, sudah = new Set(berkas.filter(f => f.startsWith('js/sumber-')));
for (const f of berkas) for (const x of urutkan(f)) if (!sudah.has(x)) {
  sudah.add(x); const n = vm.runInContext('DAFTAR_BAB.length', kotak); jalankan(x);
  for (const id of vm.runInContext(`DAFTAR_BAB.slice(${n}).map(b => b.id)`, kotak)) asal[id] = x;
}
vm.runInContext('var cariBab = id => DAFTAR_BAB.find(b => b.id === id)', kotak);
const urut = vm.runInContext('JILID.flatMap(j => j.bab)', kotak), semua = Object.keys(asal);
const salah = [...urut.filter(id => !asal[id]).map(id => `${id} ada di js/susunan.js, tetapi babnya tidak ditemukan`), ...semua.filter(id => !urut.includes(id)).map(id => `${id} belum ditulis di js/susunan.js`)];
if (salah.length) { console.error(salah.join('\n')); process.exit(1); }

const baris = urut.map(id => {
  const [nama, judul] = vm.runInContext(`(b => [b.nama, (b.html().match(/<h1>([^]*?)<\\/h1>/)?.[1] || '').replace(/<[^>]+>/g, '')])(cariBab(${JSON.stringify(id)}))`, kotak);
  return `  [${[id, nama, judul, urutkan(asal[id]).join(' ')].map(x => `'${x.replaceAll("'", "\\'")}'`).join(', ')}],`;
});
const sepertiga = Math.ceil(baris.length / 3), potong = i => baris.slice(i * sepertiga, (i + 1) * sepertiga).join('\n'), kepala = '/* Dibuat oleh skrip/daftar-bab.mjs. Jangan diubah dengan tangan. [id, nama, judul, berkas] */\n';
const keluar = {'js/daftar-1.js': `${kepala}const DAFTAR_ISI = [\n${potong(0)}\n];\n`, 'js/daftar-2.js': `${kepala}DAFTAR_ISI.push(\n${potong(1)}\n);\n`, 'js/daftar-3.js': `${kepala}DAFTAR_ISI.push(\n${potong(2)}\n);\n`};
const beda = Object.entries(keluar).filter(([f, t]) => !existsSync(akar + f) || readFileSync(akar + f, 'utf8') !== t).map(([f]) => f);
if (process.argv.includes('--periksa')) { console.log(beda.length ? `Belum diperbarui: ${beda.join(', ')}` : `${baris.length} bab, daftar sudah sesuai.`); process.exit(beda.length ? 1 : 0); }
beda.forEach(f => writeFileSync(akar + f, keluar[f]));
console.log(`${baris.length} bab, ${beda.length} berkas diperbarui.`);
