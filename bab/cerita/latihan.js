{
  const HARI = LATIHAN.flatMap(([g, x]) => x.map(y => [g, ...y]));
  bab({
    id: 'latihan-cerita', nama: 'Latihan cerita 30 hari',
    html: () => pintu('Sepuluh menit sehari, satu kemampuan setiap kali', 'Baca tugasnya, tulis, lalu lihat contohnya. Hari yang terlewat tidak perlu dibayar. Lanjutkan saja.',
      `<div class="kertas"><p class="kecil" id="h-grup"></p><h2 id="h-judul" tabindex="-1" style="margin:4px 0 8px"></h2><p id="h-tugas"></p><label for="h-tulis" style="margin-top:14px">Tulisanmu</label><textarea id="h-tulis" rows="7" maxlength="6000"></textarea>
        <div class="baris" style="margin-top:12px"><button type="button" class="t u" id="h-ok"></button><button type="button" class="t" id="h-lihat">Lihat contoh</button></div><p id="h-contoh" hidden style="margin-top:14px;padding:12px 14px;border-radius:4px;background:var(--kuning);color:#2a0d24"></p></div>`) + `
    <section class="pita"><h2 id="h-maju" aria-live="polite"></h2><div class="petak" style="margin-top:20px">${LATIHAN.map(([g, x], i) => `<div><h3>${g}</h3><div class="baris" style="gap:8px;margin-top:10px">${x.map((y, j) => `<button type="button" class="t" data-h="${i * 6 + j}" style="padding:8px 0;width:48px">${i * 6 + j + 1}</button>`).join('')}</div></div>`).join('')}</div>
      <p class="kecil" style="margin-top:20px">Kuning berarti sudah selesai. Kotak bergaris tebal berarti sedang dibuka.</p>
      <div class="baris" style="margin-top:14px"><button type="button" class="t" id="h-salin">Salin semua tulisanku</button></div><p class="kecil" style="margin-top:10px">Tulisanmu tersimpan di browser ini saja dan hilang kalau data situsnya dihapus. Salin ke catatanmu seminggu sekali.</p></section>
    <section class="pita lembut"><h2>Supaya benar-benar menjadi kemampuan</h2><div class="petak tiga">
      <div><h3>Tulis jelek dengan sengaja</h3><p>Tugas hari ini hanya menulis. Menilai adalah tugas besok.</p></div>
      <div><h3>Ulangi yang sulit</h3><p>Setelah hari ke-30, ulangi enam latihan yang paling kamu hindari.</p></div>
      <div><h3>Ceritakan ke orang</h3><p>Seminggu sekali, pakai satu hasilnya dalam <a href="#cerita-lisan">cerita 60 detik</a>. Wajah pendengar lebih jujur daripada AI.</p></div></div></section>
    <section class="pita gelap"><h2>Prompt pelatih harian</h2>${kotakSalin(`Kamu pelatih menulis saya. Saya ingin kemampuan ini menjadi milik saya, jadi jangan pernah menuliskan ceritanya untuk saya.

Latihan hari ini: (tempel tugas)
Tulisan saya:
<tulisan>
(tempel)
</tulisan>

1. Apakah tugasnya terpenuhi? Jawab ya atau belum, dengan kutipan dari tulisan saya
2. Kutip satu bagian yang berhasil. Kalau tidak ada, katakan
3. Tunjukkan satu hal terpenting untuk diperbaiki. Satu saja
4. Beri latihan 5 menit untuk hal itu
5. Tunggu saya mengirim versi baru, lalu bandingkan keduanya

Bahasa sederhana. Tanpa pujian kosong.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {t: {}, ok: [], ...ambil('latihan-cerita', {})};
      let i = HARI.findIndex((_, k) => !d.ok.includes(k)); if (i < 0) i = 0;
      const gambar = () => {
        const [g, n, t, c] = HARI[i], ok = d.ok.includes(i);
        $('#h-grup').textContent = `Hari ${i + 1} dari ${HARI.length}, ${g}`; $('#h-judul').textContent = n; $('#h-tugas').textContent = t; $('#h-tulis').value = d.t[i] || '';
        $('#h-contoh').textContent = c; $('#h-contoh').hidden = true; $('#h-lihat').textContent = i < 24 ? 'Lihat contoh' : 'Lihat petunjuk'; $('#h-ok').textContent = ok ? 'Batalkan tanda selesai' : 'Selesai, lanjut';
        $('#h-maju').textContent = d.ok.length === HARI.length ? 'Tiga puluh latihan selesai' : `${d.ok.length} dari ${HARI.length} latihan selesai`;
        akar.querySelectorAll('[data-h]').forEach(b => { const k = +b.dataset.h, s = d.ok.includes(k); b.setAttribute('aria-pressed', s); b.setAttribute('aria-label', `Hari ${k + 1}, ${HARI[k][1]}${s ? ', selesai' : ''}`); k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.style.outline = k === i ? '3px solid var(--ink)' : ''; b.style.outlineOffset = '2px'; });
      };
      const buka = k => { i = k; gambar(); $('#h-judul').focus({preventScroll: true}); $('#h-judul').scrollIntoView({block: 'center'}); };
      akar.oninput = e => { if (e.target.id === 'h-tulis') { d.t[i] = e.target.value; simpan('latihan-cerita', d); } };
      akar.onclick = e => {
        const x = e.target;
        if (x.dataset.h) buka(+x.dataset.h);
        if (x.id === 'h-lihat') $('#h-contoh').hidden = !$('#h-contoh').hidden;
        if (x.id === 'h-ok') { const ada = d.ok.includes(i); d.ok = ada ? d.ok.filter(k => k !== i) : [...d.ok, i]; simpan('latihan-cerita', d); !ada && i < HARI.length - 1 ? buka(i + 1) : gambar(); }
        if (x.id === 'h-salin') salinTeks(HARI.map((h, k) => (d.t[k] || '').trim() && `Hari ${k + 1}: ${h[1]}\n${d.t[k].trim()}`).filter(Boolean).join('\n\n') || 'Belum ada tulisan.', x);
      };
      gambar();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
