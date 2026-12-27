/* Alat bersama untuk semua bab. Setiap berkas di bab/ memanggil bab({...}) sekali. */
const DAFTAR_BAB = [];
function bab(isi) { DAFTAR_BAB.push(isi); }          // {id, nama, ringkas, html, mulai(akar)}

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const angka = n => Math.round(n).toLocaleString('id-ID');
const persen = p => (p > 0 && p < .01 ? '<1' : Math.round(p * 100)) + '%';

/* Simpanan kecil di peramban pembaca. Aman bila diblokir. */
const simpan = (k, v) => { try { localStorage.setItem('prompting:' + k, JSON.stringify(v)); } catch {} };
const ambil = (k, bawaan) => { try { return JSON.parse(localStorage.getItem('prompting:' + k)) ?? bawaan; } catch { return bawaan; } };

/* Kepala bab bergaya pintu kulkas. */
const pintu = (judul, teks, gambar, kelas = '') =>
  `<header class="pintu ${kelas}"><div><div><h1>${judul}</h1><p>${teks}</p></div><div>${gambar}</div></div></header>`;

/* Kotak prompt yang bisa disalin. */
const kotakSalin = (teks, judul = 'Prompt') =>
  `<div class="kotak baik"><strong>${judul}</strong><pre>${esc(teks)}</pre><button type="button" class="salin">Salin</button></div>`;
const kotak = (teks, judul) => `<div class="kotak"><strong>${judul}</strong><pre>${esc(teks)}</pre></div>`;

async function salinTeks(teks, tombol) {
  const awal = tombol.dataset.awal ??= tombol.textContent;
  try { await navigator.clipboard.writeText(teks); tombol.textContent = 'Tersalin'; }
  catch { tombol.textContent = 'Blok lalu salin manual'; }
  setTimeout(() => { tombol.textContent = awal; }, 1800);
}
document.addEventListener('click', e => {
  const t = e.target.closest('.salin');
  if (t) salinTeks(t.parentElement.querySelector('pre').textContent, t);
});
