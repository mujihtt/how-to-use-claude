/* Perakit prompt bersama untuk gambar, video, dan musik.
   kolom: [kunci, label, petunjuk, baris]. contoh: [nama, {kunci: isi}]. susun(v): teks prompt. periksa(v): daftar saran. */
const KABUR = /\b(bagus|keren|menarik|estetik|aesthetic|epik|indah|mantap|profesional|kekinian|viral|sinematik|berkualitas)\b/i;
const kataKabur = v => { const m = Object.values(v).join(' ').match(KABUR); return m ? [`“${m[0]}” tidak bisa dilihat atau didengar. Tulis cirinya: warna, cahaya, jarak, alat musik, atau kecepatannya.`] : []; };
/* Menghindari “Kamera: Kamera maju” dan huruf besar setelah titik dua. */
const berlabel = (n, x) => x.toLowerCase().startsWith(n.toLowerCase()) ? `${x}.` : `${n}: ${x[0].toLowerCase() + x.slice(1)}.`;
const rakitMedia = ({id, kolom, contoh, hasil = 'Prompt'}) => `<div class="baris" style="margin-bottom:22px">${contoh.map(([n], i) => `<button type="button" class="t" data-ambil="${i}">${n}</button>`).join('')}<button type="button" class="t" data-ambil="-1">Kosongkan</button></div>
  <div class="dua"><div style="display:grid;gap:14px">${kolom.map(([k, l, p, b]) => `<div><label for="${id}-${k}">${l}</label><textarea id="${id}-${k}" data-isi="${k}" rows="${b}" placeholder="${p}"></textarea></div>`).join('')}</div>
  <div style="display:grid;gap:16px"><div class="kotak baik"><strong>${hasil}</strong><pre data-hasil></pre><button type="button" class="salin">Salin</button></div>
  <div aria-live="polite"><h3>Periksa dulu</h3><ul data-saran></ul></div>
  <div class="kotak"><strong>Mau versi Inggrisnya? Kirim ini ke AI chat</strong><pre data-inggris tabindex="0" aria-label="Permintaan terjemahan" style="padding:0;margin-bottom:46px;max-height:180px;overflow:auto"></pre><button type="button" class="salin">Salin</button></div></div></div>`;

function pasangRakit(akar, {id, kolom, contoh, susun, periksa}, ubah) {
  const kosong = Object.fromEntries(kolom.map(([k]) => [k, ''])), v = {...kosong, ...contoh[0][1], ...ambil('media-' + id, {})};
  const isi = () => akar.querySelectorAll('[data-isi]').forEach(e => { e.value = v[e.dataset.isi]; });
  const gambar = () => {
    simpan('media-' + id, v); akar.querySelectorAll('[data-isi]').forEach(e => { e.style.height = 'auto'; e.style.height = e.scrollHeight + 4 + 'px'; });
    const t = susun(v), s = [...periksa(v), ...kataKabur(v)];
    akar.querySelector('[data-hasil]').textContent = t || 'Isi kolom di sebelahnya.';
    akar.querySelector('[data-inggris]').textContent = `Terjemahkan prompt ini ke bahasa Inggris untuk alat pembuat ${id}.\nJangan menambah detail yang tidak saya tulis. Tulisan, ucapan, dan lirik di dalam tanda kutip tetap persis seperti aslinya.\nSetelah itu, sebutkan dua hal yang masih bisa ditafsirkan salah.\n\n${t}`;
    akar.querySelector('[data-saran]').innerHTML = (s.length ? s : ['Bagian pentingnya sudah ada. Buat dua atau tiga hasil, lalu ubah satu hal saja.']).map(x => `<li>${esc(x)}</li>`).join('');
    ubah?.(v);
  };
  akar.addEventListener('input', masuk); akar.addEventListener('click', klik);
  function masuk(e) { const k = e.target.dataset.isi; if (k) { v[k] = e.target.value; gambar(); } }
  function klik(e) { const i = e.target.dataset.ambil; if (i === undefined) return; Object.assign(v, kosong, contoh[i]?.[1]); isi(); gambar(); }
  isi(); gambar();
  return () => { akar.removeEventListener('input', masuk); akar.removeEventListener('click', klik); };
}
