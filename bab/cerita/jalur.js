{
  /* [nama minggu, tujuan, [[tugas, id bab]], karya di akhir minggu atau null] */
  const PEKAN = [
    ['Temukan bahan', 'Berhenti merasa tidak punya cerita.', [['Kumpulkan sepuluh ide, satu baris saja', 'cerita-ide'], ['Susun tiga di antaranya menjadi empat kalimat', 'cerita-mulai'], ['Rekam satu cerita, lalu dengarkan sekali', 'cerita-tangga']], ''],
    ['Ceritakan yang nyata', 'Menceritakan kejadianmu sampai selesai.', [['Pahami lima langkah dari laporan ke cerita', 'bercerita'], ['Ceritakan 60 detik, ulangi tiga kali', 'cerita-lisan'], ['Pasang dua jeda', 'cerita-suara']], 'Satu cerita nyata yang kamu sampaikan langsung ke seseorang'],
    ['Belajar mengarang', 'Mengubah kejadian nyata menjadi yang tidak pernah ada.', [['Geser satu kejadianmu dari nyata ke khayal', 'cerita-khayal'], ['Buat rantai enam kejadian dengan “tetapi” dan “karena itu”', 'cerita-khayal'], ['Baca satu cerita pendek, lalu buka bedahannya', 'cerpen']], ''],
    ['Selesaikan satu rekaan', 'Menulis sampai titik terakhir, lalu memperbaiki.', [['Tulis naskah pertama tanpa menghapus', 'cerpen-tulis'], ['Perbaiki satu hal setiap kali membaca', 'cerita-revisi'], ['Pertajam satu percakapan', 'cerita-dialog']], 'Satu cerita rekaan 200 sampai 400 kata'],
    ['Jadikan konten', 'Satu cerita, beberapa bentuk.', [['Tulis empat pembuka untuk satu cerita', 'cerita-konten'], ['Susun ceritamu untuk video atau carousel', 'cerita-bengkel'], ['Rekam atau rapikan sampai siap tayang', 'cerita-konten']], 'Satu konten yang selesai, walaupun belum kamu unggah'],
    ['Ceritakan apa saja', 'Memakai cerita untuk hal yang tidak menarik.', [['Pilih benda atau topik paling membosankan', 'cerita-apa-saja'], ['Susun ceritanya di bengkel', 'cerita-bengkel'], ['Ceritakan kepada orang yang tidak paham topiknya', 'cerita-tangga']], 'Satu cerita tentang hal yang membosankan'],
  ];
  const KARYA = PEKAN.map((p, i) => [i, p[3]]).filter(k => k[1]), JUMLAH = PEKAN.reduce((n, p) => n + p[2].length, 0) + KARYA.length;
  bab({
    id: 'cerita-jalur', nama: 'Jalan sampai bisa',
    html: () => pintu('Enam minggu, empat karya selesai', 'Tujuannya bukan tamat membaca. Tujuannya kamu bisa membuat cerita nyata, cerita rekaan, dan konten dari hal apa pun.',
      `<div class="kertas"><p class="kecil" id="j-ke"></p><h2 id="j-judul" style="margin:4px 0 8px"></h2><p id="j-teks"></p><div class="baris" id="j-aksi" style="margin-top:16px"></div><h3 style="margin-top:24px">Empat karyamu</h3><div id="j-karya" style="display:grid;gap:12px;margin-top:8px">${KARYA.map(([i, t], n) => `<div><label for="j-k${i}">${n + 1}. ${t}</label><input type="text" id="j-k${i}" data-k="${i}" maxlength="160" autocomplete="off" placeholder="Tulis judulnya kalau sudah selesai"></div>`).join('')}</div></div>`) + `
    <section class="pita"><h2 id="j-maju" aria-live="polite"></h2><p>Sekitar 15 menit sehari. Kalau satu minggu tidak cukup, pakai dua. Yang penting karyanya selesai sebelum pindah.</p>${PEKAN.map(([n, t, x, k], i) => `<div class="teknik"><div><p class="kecil">Minggu ${i + 1}</p><h3>${n}</h3><p>${t}</p></div><div style="display:grid;gap:12px">${x.map(([a, id], m) => `<div style="display:flex;gap:12px;align-items:flex-start"><input type="checkbox" id="j-${i}-${m}" data-t="${i}-${m}" style="margin-top:5px;flex:none"><div><label for="j-${i}-${m}" style="font-weight:400">${a}</label><a href="#${id}" style="font-size:15px">Buka ${cariBab(id).nama}</a></div></div>`).join('')}${k ? `<div class="kotak baik"><strong>Karya minggu ini</strong><p>${k}</p></div>` : ''}</div></div>`).join('')}<p class="kecil" style="margin-top:16px">Pembagian minggunya pegangan penyusun. Centang dan judulmu tersimpan di browser ini saja.</p></section>
    <section class="pita lembut"><h2>Bagaimana kamu tahu sudah bisa?</h2><div class="petak tiga">${[['Diberi satu benda', 'Kamu bisa menyebut siapa yang membutuhkannya dan apa yang menghalanginya.'], ['Diberi satu menit', 'Kamu sampai ke kalimat terakhir sebelum waktunya habis.'], ['Diminta mengarang', 'Kamu mulai dari kejadian biasa, lalu mengubah satu hal.'], ['Diminta mengulang', 'Kamu bisa menceritakan hal yang sama untuk teman, atasan, dan anak kecil.'], ['Ceritanya datar', 'Kamu bisa menunjuk sebabnya: keinginannya, halangannya, atau akhirnya.'], ['Tidak ada AI', 'Kamu tetap bisa membuatnya. Lebih lambat tidak apa-apa.']].map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
    <section class="pita gelap"><h2>Setelah empat karya</h2><p>Untuk putaran kedua, pakai bahan baru dan naikkan kesulitannya: <a href="#cerita-kerangka">ganti kerangkanya</a>, beri <a href="#cerita-konflik">pilihan yang mahal</a>, buat orang <a href="#cerita-lucu">tertawa</a>, lalu coba <a href="#cerita-seri">cerita bersambung</a>. Kemampuan ini tumbuh dari jumlah cerita yang selesai. Kalau ada cerita yang datar, bawa ke <a href="#cerita-klinik">Klinik cerita</a>. Untuk latihan harian, pakai <a href="#latihan-cerita">Latihan cerita 30 hari</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {t: [], k: {}, ...ambil('jalur-cerita', {})};
      const ada = i => !!(d.k[i] || '').trim();
      const gambar = () => {
        let kini = null;
        PEKAN.some(([n, , x, k], i) => { const m = x.findIndex((_, m) => !d.t.includes(`${i}-${m}`)); if (m >= 0) kini = {i, n, t: x[m][0], id: x[m][1]}; else if (k && !ada(i)) kini = {i, n, t: 'Selesaikan karyanya: ' + k.toLowerCase() + '. Lalu tulis judulnya di bawah.'}; return kini; });
        const n = d.t.length + KARYA.filter(([i]) => ada(i)).length;
        $('#j-ke').textContent = kini ? `Minggu ${kini.i + 1} dari ${PEKAN.length}, langkah berikutnya` : 'Selesai';
        $('#j-judul').textContent = kini ? kini.n : 'Kamu sudah bisa membuat cerita'; $('#j-teks').textContent = kini ? kini.t : 'Empat karya selesai. Pilih satu, lalu buat versi yang lebih berani.';
        $('#j-aksi').innerHTML = kini?.id ? `<a class="t u" href="#${kini.id}" style="text-decoration:none">Buka babnya</a>` : ''; $('#j-aksi').hidden = !kini?.id;
        $('#j-maju').textContent = `${n} dari ${JUMLAH} langkah selesai`;
      };
      akar.querySelectorAll('[data-t]').forEach(c => { c.checked = d.t.includes(c.dataset.t); });
      akar.querySelectorAll('[data-k]').forEach(c => { c.value = d.k[c.dataset.k] || ''; });
      akar.onchange = e => { const t = e.target.dataset.t; if (t) { d.t = e.target.checked ? [...new Set([...d.t, t])] : d.t.filter(x => x !== t); simpan('jalur-cerita', d); gambar(); } };
      akar.oninput = e => { const k = e.target.dataset.k; if (k) { d.k[k] = e.target.value; simpan('jalur-cerita', d); gambar(); } };
      gambar();
      return () => { akar.onchange = akar.oninput = null; };
    },
  });
}
