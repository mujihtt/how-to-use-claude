{
  const J = ['Benar', 'Tergantung', 'Salah'];
  bab({
    id: 'bukti-marketing', nama: 'Mitos marketing diuji',
    html: () => pintu('Dua belas keyakinan marketing, diadu dengan penelitian', 'Tebak dulu sebelum melihat jawabannya. Beberapa hasilnya bertentangan dengan nasihat yang biasa kamu dengar, termasuk nasihat di kitab ini.',
      `<div class="kertas"><h3>Tebakanmu</h3><span class="angka" id="y-nilai" aria-live="polite"></span><p id="y-ket" style="margin:10px 0 16px"></p><div class="baris"><button type="button" class="t" id="y-buka">Tampilkan semua jawaban</button><button type="button" class="t" id="y-ulang">Ulangi</button></div></div>`) + `
    <section class="pita">${KEYAKINAN.map(([n, j, b, k, l, s], i) => `<article class="temuan" data-y="${i}"><div><h2 style="font-size:24px">${n}</h2><div class="baris" style="margin-top:12px">${J.map((x, a) => `<button type="button" class="t" data-jawab="${a}" aria-pressed="false">${x}</button>`).join('')}</div></div>
      <div data-isi tabindex="-1" hidden><span class="vonis ${j ? '' : 'ya'}">${J[j]}</span><small>${b}</small><p style="margin-top:10px">${k}</p>${rujuk(...s)}</div><p data-isi hidden><strong>Lakukan:</strong> ${l}</p></article>`).join('')}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Cara membaca bukti ini</h2><ul><li><strong>Gabungan banyak studi</strong> paling layak dipercaya, tetapi angkanya rata-rata. Usahamu bisa berbeda.</li><li><strong>Percobaan lapangan</strong> kuat untuk tempat itu. Tiket konser bukan nasi kotak.</li><li><strong>Pengamatan</strong> menunjukkan dua hal terjadi bersama, belum tentu yang satu menyebabkan yang lain.</li></ul></div>
      <div><h2>Yang belum ada</h2><p>Hampir semua penelitian di halaman ini dilakukan di luar Indonesia, dan sebagian sudah lama. Percobaan terbuka tentang penjual kecil di WhatsApp Indonesia tidak ditemukan.</p><p>Karena itu, jadikan jawabannya sebagai bahan uji. Bandingkan dengan pembelimu sendiri di <a href="#uji-promosi">Uji dua versi</a>.</p></div></div></section>
    <section class="pita gelap"><h2>Periksa nasihat marketing berikutnya</h2>${kotakSalin(`Nasihat yang saya dengar: “(…)”
Usaha saya: (barang, harga, pembeli, tempat jualan)

1. Ubah nasihat itu menjadi pernyataan yang bisa dibuktikan salah
2. Cari penelitian yang mendukung dan yang membantah. Beri tautan yang bisa saya buka. Tulis “tidak ditemukan” kalau memang tidak ada
3. Untuk tiap penelitian: percobaan atau pengamatan, berapa orang, di negara mana, dan siapa yang membiayai
4. Jelaskan apa yang berbeda antara penelitian itu dan usaha saya
5. Rancang uji termurah untuk 2 minggu: yang diubah, angka yang dicatat, dan kapan saya harus berhenti

Jangan menyebut angka tanpa sumber.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let d = {}, semua = false;
      const gambar = () => {
        const n = Object.keys(d).length, b = Object.entries(d).filter(([i, a]) => KEYAKINAN[i][1] === a).length;
        akar.querySelectorAll('[data-y]').forEach(e => { const i = e.dataset.y, buka = semua || i in d; e.firstElementChild.style.cssText = buka ? '' : 'grid-column:1/-1;display:flex;flex-wrap:wrap;gap:4px 32px;align-items:center;justify-content:space-between'; e.querySelectorAll('[data-isi]').forEach(x => { x.hidden = !buka; }); e.querySelectorAll('[data-jawab]').forEach(t => { t.setAttribute('aria-pressed', d[i] === +t.dataset.jawab); t.disabled = buka; }); });
        $('#y-nilai').textContent = `${b} dari ${KEYAKINAN.length}`;
        $('#y-ket').textContent = n < KEYAKINAN.length ? (n ? `${n} sudah dijawab. Jawaban terkunci setelah dipilih.` : 'Belum ada yang dijawab.') : b >= 9 ? 'Kamu sulit dibohongi pelatih marketing.' : 'Wajar. Banyak jawabannya memang tidak seperti yang sering diajarkan.';
      };
      akar.onclick = e => {
        const t = e.target; if (t.id === 'y-buka') semua = true; else if (t.id === 'y-ulang') { d = {}; semua = false; }
        else if (t.dataset.jawab) { const a = t.closest('[data-y]'); d[a.dataset.y] = +t.dataset.jawab; gambar(); a.querySelector('[data-isi]').focus({preventScroll: true}); return; } else return;
        gambar();
      };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
