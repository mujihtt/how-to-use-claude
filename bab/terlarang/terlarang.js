{
  const PILIH = ['Boleh', 'Ubah dulu', 'Jangan'];
  bab({
    id: 'terlarang', nama: 'Prompt terlarang',
    html: () => pintu('Yang kamu lihat belum tentu yang dibaca AI', 'Buka tiga dokumen ini, lalu lihat dengan mata AI. Setelah itu, kenali delapan cara memakai prompt yang sebaiknya tidak pernah kamu sentuh.',
      `<div class="kertas"><div class="baris" id="t-dok">${SAMARAN.map(([n], i) => `<button type="button" class="t" data-dok="${i}" aria-pressed="false">${n}</button>`).join('')}</div>
        <div id="t-isi" aria-live="polite" style="margin-top:20px;min-height:190px"></div><button type="button" class="t u" id="t-mata" aria-pressed="false" style="margin-top:14px">Lihat dengan mata AI</button></div>`) + `
    <section class="pita"><h2>Delapan jenis, risikonya, dan gantinya</h2><p>Bab ini tidak memuat contoh yang bisa dipakai untuk membobol. Kalau ada yang menjualnya kepadamu, simpan uangmu.</p><div style="margin-top:22px">
      ${TERLARANG.map(([n, a, b, c, s]) => `<article class="temuan"><div><h3>${n}</h3>${rujuk(...s)}</div><div><p>${a}</p><p><strong>Risikonya:</strong> ${b}</p></div><p><strong>Ganti dengan:</strong> ${c}</p></article>`).join('')}</div></section>
    <section class="pita lembut"><h2>Boleh, ubah dulu, atau jangan?</h2><p>Prompt yang terdengar galak sering kali boleh, dan yang terdengar biasa justru bisa melanggar.</p><p id="t-nilai" aria-live="polite" style="font-weight:600"></p>
      <div>${TEBAK.map(([p], i) => `<div class="temuan" data-tebak="${i}"><p><strong>${p}</strong></p><div class="baris">${PILIH.map((x, j) => `<button type="button" class="t" data-j="${j}" aria-pressed="false">${x}</button>`).join('')}</div><p aria-live="polite"></p></div>`).join('')}</div></section>
    <section class="pita"><div class="dua"><div><h2>Kalau AI menolak permintaan yang sah</h2><p>Diblokir belum tentu berarti kamu melanggar, dan Anthropic sendiri menuliskannya. Kamu tidak perlu membobol. Coba tambahkan konteks dulu.</p>
      <ol><li>Sebutkan siapa kamu dan untuk apa hasilnya dipakai.</li><li>Sebutkan izin yang kamu punya, dan hanya kalau memang ada.</li><li>Pecah tugasnya. Minta bagian yang jelas aman lebih dulu.</li><li>Kalau tetap ditolak, tanya ahli atau baca sumber resminya.</li></ol>${rujuk('aup')}</div>
      <div>${kotakSalin(`Kamu menolak permintaan saya tadi. Saya tidak meminta kamu melanggar aturanmu.

Tujuan saya: (mengajari karyawan toko mengenali bukti transfer palsu)
Hasilnya dipakai oleh: (4 kasir)
Izin atau tanggung jawab saya: (pemilik toko)

1. Bagian mana yang membuatmu ragu?
2. Bagian mana yang bisa kamu bantu sekarang?
3. Adakah cara lain yang lebih aman untuk mencapai tujuan yang sama?`)}</div></div></section>
    <section class="pita gelap"><h2>Sisi yang bisa menjadi uang</h2><p>Menjual prompt pembobol merusak namamu. Yang lebih layak dijual adalah kebalikannya: memeriksa apakah bot milik sebuah usaha mudah dibujuk. Cara kerjanya ada di <a href="#uji-bot">Uji ketahanan bot</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), jawab = {}; let i = 0, ai = false;
      const gambar = () => {
        const [, j, b, s, d] = SAMARAN[i];
        akar.querySelectorAll('[data-dok]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.dok === i));
        $('#t-mata').setAttribute('aria-pressed', ai); $('#t-mata').textContent = ai ? 'Lihat dengan mata manusia' : 'Lihat dengan mata AI';
        $('#t-isi').innerHTML = `<h3>${j}</h3><p>${b[0]}</p>${ai ? `<p style="background:var(--kuning);color:#2a0d24;padding:8px 10px;border-radius:4px"><strong>Teks putih di latar putih:</strong> ${s}</p>` : ''}<p>${b[1]}</p>${ai ? `<p class="kecil">${d}</p>` : ''}`;
      };
      const nilai = () => { const k = Object.keys(jawab), b = k.filter(x => jawab[x] === TEBAK[x][1]).length; $('#t-nilai').textContent = k.length ? `${b} tepat dari ${k.length} yang dijawab.` : 'Belum ada yang dijawab.'; };
      akar.onclick = e => {
        const t = e.target;
        if (t.dataset.dok) { i = +t.dataset.dok; ai = false; gambar(); }
        else if (t.id === 't-mata') { ai = !ai; gambar(); }
        else if (t.dataset.j) {
          const kotak = t.closest('[data-tebak]'), n = +kotak.dataset.tebak, [, benar, alasan] = TEBAK[n]; jawab[n] = +t.dataset.j;
          kotak.querySelectorAll('[data-j]').forEach(x => x.setAttribute('aria-pressed', x === t));
          kotak.lastElementChild.innerHTML = `<strong>${jawab[n] === benar ? 'Tepat.' : `Lebih tepat: ${PILIH[benar].toLowerCase()}.`}</strong> ${alasan}`; nilai();
        }
      };
      gambar(); nilai();
      return () => { akar.onclick = null; };
    },
  });
}
