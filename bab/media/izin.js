{
  /* Jawaban dirakit dari tiga pilihan: apa yang dibuat, dipakai untuk apa, dan diunggah ke mana. */
  const TANYA = {
    apa: ['Apa yang dibuat?', [['gambar', 'Gambar'], ['video', 'Video'], ['musik', 'Musik']]],
    guna: ['Dipakai untuk apa?', [['pribadi', 'Pribadi'], ['jual', 'Jualan sendiri'], ['klien', 'Pesanan klien']]],
    unggah: ['Diunggah ke mana?', [['tiktok', 'TikTok'], ['youtube', 'YouTube'], ['lain', 'Tempat lain']]],
  };
  const jawab = ({apa, guna, unggah}) => {
    const h = [];
    if (apa === 'musik') h.push(guna === 'pribadi' ? 'Paket gratis cukup, selama lagunya tidak menghasilkan uang. Di Suno, unduhan dari paket gratis pun terbatas.' : 'Jangan pakai lagu dari paket gratis Suno. Hak komersial berlaku untuk lagu yang diunduh saat kamu berlangganan paket berbayar.');
    else h.push(guna === 'pribadi' ? 'Pastikan kamu berhak memakai foto yang kamu lampirkan.' : 'Buka syarat pakai alatnya dan cari kata “commercial”. Simpan tangkapan layarnya bersama tanggal.');
    if (guna !== 'pribadi' && apa !== 'musik') h.push('Barang di hasil akhir harus sama dengan yang dikirim: bentuk, warna, isi, dan ukurannya.');
    if (guna === 'klien') h.push('Beri tahu klien bahwa AI dipakai, lalu tulis di kesepakatan: siapa memegang berkas kerja dan siapa menanggung kalau ada klaim.');
    if (unggah === 'tiktok') h.push('Nyalakan label AI. TikTok mewajibkannya untuk gambar, suara, dan video yang terlihat nyata.');
    if (unggah === 'youtube') h.push(apa === 'musik' ? 'Pilih “Ya” di Penggunaan AI. YouTube menyebut musik buatan AI sebagai contoh yang harus diungkapkan.' : 'Pilih “Ya” di Penggunaan AI kalau hasilnya terlihat nyata. Animasi yang jelas tidak nyata tidak wajib.');
    if (unggah === 'lain') h.push('Cari aturan konten AI di tempat itu. Kalau tidak ada, tulis “dibuat dengan bantuan AI”.');
    return h;
  };
  bab({
    id: 'media-izin', nama: 'Boleh dipakai jualan?',
    html: () => pintu('Bisa diunduh belum tentu boleh dijual', 'Pilih keadaanmu. Jawabannya mengikuti aturan yang kami baca pada 28 Desember 2026.',
      `<div class="kertas" style="display:grid;gap:14px">${Object.entries(TANYA).map(([k, [n, o]]) => `<div role="group" aria-label="${n}"><strong style="display:block;margin-bottom:6px">${n}</strong><div class="baris">${o.map(([i, x]) => `<button type="button" class="t" data-z="${k}" data-n="${i}" style="padding:10px 12px">${x}</button>`).join('')}</div></div>`).join('')}<div class="kotak" aria-live="polite" id="z-j"></div></div>`) + `
    <section class="pita"><h2>Suno: yang menentukan adalah paket saat mengunduh</h2><table class="stack"><thead><tr><th>Paket</th><th>Unduhan</th><th>Dipakai mencari uang</th></tr></thead><tbody>
      <tr><td><strong>Gratis</strong></td><td data-l="Unduhan">Paling banyak 7 kali, seumur akun</td><td data-l="Mencari uang">Tidak boleh</td></tr><tr><td><strong>Pro</strong></td><td data-l="Unduhan">20 lagu per bulan</td><td data-l="Mencari uang">Boleh</td></tr><tr><td><strong>Premier</strong></td><td data-l="Unduhan">60 lagu per bulan</td><td data-l="Mencari uang">Boleh</td></tr></tbody></table>
      <p style="margin-top:16px">Batas ini berlaku sejak 3 September 2026, termasuk untuk lagu lama. Yang bergabung setelah tanggal itu belum tentu mendapat unduhan percobaan. Kalau kamu berhenti berlangganan, lagu yang sudah diunduh saat masih berbayar tetap boleh dipakai.</p>${rujuk('msunounduh', 'msunopribadi')}</section>
    <section class="pita lembut"><h2>Boleh dipakai bukan berarti hanya milikmu</h2><p>Undang-Undang Hak Cipta mengaitkan ciptaan dengan manusia yang membuatnya. Kalau kamu mengetik satu prompt lalu langsung memakai hasilnya, klaim hak ciptamu lemah. Orang lain bisa saja memakai hasil serupa.</p>
      <div class="petak tiga"><div><h3>Lebih kuat</h3><p>Sketsa, foto, lirik, atau susunan buatanmu sendiri yang terlihat di hasil akhir.</p></div><div><h3>Belum tentu cukup</h3><p>Prompt yang panjang, puluhan kali mencoba, atau memilih satu dari banyak hasil.</p></div><div><h3>Simpan ini</h3><p>Rancangan awal, prompt, hasil pertama dari AI, dan berkas suntinganmu.</p></div></div>
      <p style="margin-top:18px">Untuk logo atau jingle utama usaha, jangan hanya mengandalkan hasil AI. RUU Hak Cipta masih dibahas DPR pada akhir 2026, jadi aturannya bisa berubah. Ini rangkuman, bukan nasihat hukum.</p>${rujuk('mhak')}</section>
    <section class="pita"><h2>Yang harus kamu ungkapkan di YouTube</h2><div class="dua"><div><h3>Wajib</h3><ul><li>Orang sungguhan terlihat mengatakan atau melakukan hal yang tidak ia lakukan</li><li>Adegan nyata yang tidak pernah terjadi</li><li>Rekaman tempat sungguhan yang diubah</li><li>Musik buatan AI yang menjadi isi utama video</li></ul></div><div><h3>Tidak wajib</h3><ul><li>Animasi yang jelas khayalan</li><li>Thumbnail, judul, dan kerangka naskah</li><li>Memperbaiki warna atau suara</li></ul></div></div><p>Menurut YouTube, pengungkapan itu saja tidak membatasi penonton dan tidak menghalangi penghasilan.</p>${rujuk('mytlabel')}</section>
    <section class="pita gelap"><h2>Jangan dibuat, walaupun alatnya mau</h2><ul><li>Wajah atau suara orang sungguhan tanpa izin, termasuk artis dan pesaingmu</li><li>Dokter atau ahli buatan AI yang menyarankan produk</li><li>Foto hasil pemakaian yang tidak pernah terjadi</li><li>Pelanggan rekaan yang memberi testimoni</li><li>Logo, tokoh kartun, atau lagu milik orang lain</li></ul><p>Akibatnya di toko online dijelaskan di <a href="#aturan-penghasilan">aturan penghasilan</a>.</p>${rujuk('tiktok', 'kontenai')}</section>`,
    mulai(akar) {
      const v = {apa: 'musik', guna: 'jual', unggah: 'youtube'};
      const gambar = () => {
        akar.querySelector('#z-j').innerHTML = `<strong>Yang perlu dilakukan</strong><ul>${jawab(v).map(x => `<li>${x}</li>`).join('')}</ul>`;
        akar.querySelectorAll('[data-z]').forEach(b => b.setAttribute('aria-pressed', v[b.dataset.z] === b.dataset.n));
      };
      akar.onclick = e => { const {z, n} = e.target.dataset; if (z) { v[z] = n; gambar(); } };
      gambar(); return () => { akar.onclick = null; };
    },
  });
}
