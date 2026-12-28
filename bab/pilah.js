bab({
  id: 'pilah', nama: 'Pilih tugas untuk AI',
  html: () => pintu('Serahkan tugas yang untung setelah dihitung dengan waktu memeriksanya',
    'AI yang menulis dalam satu menit tetap rugi bila memeriksanya makan satu jam. Masukkan perkiraanmu.',
    `<div class="kertas dua" style="gap:22px 32px"><div style="display:grid;gap:12px">
      ${[['manual', 'Menit bila dikerjakan sendiri', 60], ['siap', 'Menit menyiapkan prompt', 8], ['cek', 'Menit memeriksa dan memperbaiki', 15], ['kali', 'Berapa kali sebulan', 8]]
        .map(([k, j, v]) => `<div><label for="h-${k}">${j} <output id="o-${k}"></output></label><input type="range" id="h-${k}" min="${k === 'kali' ? 1 : 0}" max="${k === 'kali' ? 60 : k === 'manual' ? 240 : 120}" value="${v}"></div>`).join('')}
      </div><div aria-live="polite"><h3>Per bulan</h3><span class="angka" id="h-hasil" style="font-size:clamp(38px,5vw,60px)"></span><p id="h-kata" style="margin:10px 0 18px"></p><div id="h-bar"></div></div></div>`) + `
  <section class="pita"><h2>Dua pertanyaan sebelum menyerahkan</h2>
    <p>Seberapa mudah hasilnya dicek? Seberapa besar akibatnya bila salah?</p>
    <div class="dua" style="gap:14px;align-items:stretch">
      ${[['Mudah dicek, dampak kecil', 'Serahkan sepenuhnya', 'Merapikan catatan, ide judul, mengubah format, draf caption.', 'background:var(--kuning);color:#2a0d24'],
         ['Mudah dicek, dampak besar', 'Serahkan, lalu periksa semuanya', 'Kode dengan tes, perhitungan yang bisa dicocokkan, ringkasan dengan kutipan.', ''],
         ['Sulit dicek, dampak kecil', 'Pakai sebagai titik awal', 'Rekomendasi buku, ide liburan, penjelasan topik baru untuk rasa ingin tahu.', ''],
         ['Sulit dicek, dampak besar', 'Jangan serahkan keputusannya', 'Diagnosis, nasihat hukum, investasi, menilai orang. Pakai AI untuk menyusun pertanyaan bagi ahlinya.', 'background:#2a0d24;color:#fff']]
        .map(([a, b, c, g]) => `<div class="kotak" style="padding:22px;${g}"><small style="color:inherit">${a}</small><h3 style="margin:4px 0 8px;font-size:24px">${b}</h3><p>${c}</p></div>`).join('')}
    </div></section>
  <section class="pita lembut"><h2>Tiga cara berbagi kerja</h2><div class="petak">
    <div><h3>AI menulis, kamu mengedit</h3><p>Untuk halaman kosong dan bentuk yang sudah baku. Risikonya: kamu berhenti berpikir. Tulis dulu tiga poin yang ingin kamu sampaikan.</p></div>
    <div><h3>Kamu menulis, AI mengkritik</h3><p>Untuk hal yang harus terdengar seperti dirimu, atau saat kamu ingin tetap terampil. Paling aman untuk belajar.</p></div>
    <div><h3>AI mengerjakan, kamu mengambil sampel</h3><p>Untuk ratusan pekerjaan sejenis. Periksa semuanya di awal. Setelah terbukti stabil, periksa sebagian secara acak.</p></div></div></section>
  <section class="pita"><h2>Mulai dari satu pekerjaan</h2><ol class="alir">
    <li><h3>Catat seminggu</h3><p>Tulis tugas yang berulang dan lamanya.</p></li><li><h3>Pilih satu</h3><p>Yang sering, membosankan, dan mudah dicek.</p></li><li><h3>Coba lima kali</h3><p>Pakai bahan nyata. Catat waktu termasuk memeriksa.</p></li><li><h3>Bakukan</h3><p>Simpan prompt yang berhasil sebagai templat, Project, atau Skill.</p></li><li><h3>Baru tambah</h3><p>Pindah ke tugas kedua setelah yang pertama benar-benar hemat.</p></li></ol>
    <p style="margin-top:24px">Kenapa harus dicatat? Pada percobaan METR tahun 2025, para pengembang merasa 20% lebih cepat, padahal kenyataannya 19% lebih lambat.</p><p>${rujuk('metr1')}</p></section>
  <section class="pita gelap"><h2>Prompt untuk menemukan tugasmu</h2>${kotakSalin(`Saya bekerja sebagai (…). Ini yang saya kerjakan minggu lalu beserta lamanya:
(tempel daftar)

Bantu saya memilih satu tugas untuk dicoba dengan AI.
Untuk tiap tugas, nilai: seberapa sering, seberapa mudah hasilnya dicek, akibat bila salah, dan apakah bahannya bisa saya berikan dengan aman.

Rekomendasikan satu saja, dan jelaskan kenapa yang lain belum.
Lalu susun percobaan lima kali: bahan yang disiapkan, prompt pertama, dan cara mencatat apakah benar-benar hemat waktu.`)}</section>`,
  mulai(akar) {
    const $ = s => akar.querySelector(s), K = ['manual', 'siap', 'cek', 'kali'], lama = ambil('pilah', {});
    for (const k of K) if (lama[k] != null) $('#h-' + k).value = lama[k];
    const gambar = () => {
      const v = Object.fromEntries(K.map(k => [k, +$('#h-' + k).value]));
      for (const k of K) $('#o-' + k).textContent = v[k];
      const ai = v.siap + v.cek, beda = (v.manual - ai) * v.kali, jam = Math.abs(beda) / 60;
      const teks = jam >= 1 ? jam.toLocaleString('id-ID', {maximumFractionDigits: 1}) + ' jam' : Math.abs(beda) + ' menit';
      $('#h-hasil').textContent = beda === 0 ? 'Impas' : (beda > 0 ? 'Hemat ' : 'Rugi ') + teks;
      $('#h-kata').textContent = beda <= 0 ? 'Belum layak diserahkan. Kurangi waktu memeriksa dengan meminta kutipan, atau pilih tugas lain.'
        : v.cek === 0 ? 'Yakin tidak perlu diperiksa? Sisihkan waktu untuk itu, lalu hitung lagi.'
        : v.cek > v.siap * 3 ? 'Hemat, tetapi pemeriksaannya berat. Tolok ukur yang lebih jelas di prompt bisa menguranginya.' : 'Layak dicoba. Buktikan dengan lima percobaan nyata.';
      const m = Math.max(v.manual, ai, 1);
      $('#h-bar').innerHTML = [['Sendiri', v.manual, ''], ['Dengan AI', ai, 'background:var(--kuning)']].map(([n, x, g]) => `<div class="b"><span>${n}</span><i style="width:${x / m * 100}%;${g}"></i><b>${x} mnt</b></div>`).join('');
      simpan('pilah', v);
    };
    akar.oninput = gambar; gambar();
    return () => { akar.oninput = null; };
  },
});
