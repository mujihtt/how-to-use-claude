{
  const JENIS = [
    ['Siap membayar', /\b(harga|biaya|tarif|ongkos|jasa|jual|beli|pesan|terdekat|dekat|panggilan|murah|servis|service|tukang|sewa|booking)\b/, 'Halaman layanan atau profil Maps', 'Harga mulai, daerah, jadwal, dan tombol WhatsApp di bagian atas.'],
    ['Membandingkan', /\b(vs|atau|terbaik|review|ulasan|perbedaan|beda|rekomendasi|bagus|awet|worth)\b/, 'Halaman perbandingan', 'Pengalaman memakai keduanya, tabel, dan untuk siapa masing-masing cocok.'],
    ['Ingin tahu', /\b(cara|kenapa|mengapa|apa|apakah|berapa|penyebab|tips|arti|kapan|bagaimana|tanda|bocor|rusak|mati|bau)\b/, 'Artikel jawaban', 'Jawaban di paragraf pertama, foto sendiri, lalu kapan sebaiknya memanggil orang.'],
  ];
  const golong = (q, daerah) => { const t = q.toLowerCase(); if (/^(cara|kenapa|mengapa|apa|apakah|kapan|penyebab|tanda|tips|berapa (lama|bulan|kali))\b/.test(t)) return 2; if (/\b(vs|atau|perbedaan|beda|review|rekomendasi|terbaik)\b/.test(t)) return 1; const i = JENIS.findIndex(j => j[1].test(t)); return i < 0 && daerah.some(d => t.includes(d)) ? 0 : i; };
  const AWAL = {l: 'cuci AC', d: 'Depok, Beji', m: 'AC tidak dingin, AC bocor'};
  const buat = v => { const p = s => s.split(',').map(x => x.trim()).filter(Boolean).slice(0, 5), l = v.l.trim() || AWAL.l; return [...p(v.d).flatMap(d => [`${l} ${d}`, `harga ${l} ${d}`]), `${l} terdekat`, `${l} panggilan`, `berapa bulan sekali ${l}`, `cara ${l} sendiri`, `${l} sendiri atau panggil tukang`, ...p(v.m).flatMap(m => [`kenapa ${m}`, `biaya servis ${m}`])].join('\n'); };
  bab({
    id: 'seo-kata', nama: 'Cari kata kunci',
    html: () => pintu('Kata kunci terbaik adalah kalimat orang yang hampir membayar', 'Isi tiga kotak. Kamu mendapat daftar awal, lalu setiap kata dikelompokkan menurut maksudnya.',
      `<div class="kertas">${[['l', 'Layanan atau produk'], ['d', 'Daerah, pisahkan dengan koma'], ['m', 'Masalah pelanggan, pisahkan dengan koma']].map(([k, j]) => `<label for="k-${k}" style="margin-top:8px">${j}</label><input type="text" id="k-${k}" maxlength="120" autocomplete="off">`).join('')}<button type="button" class="t u" id="k-buat" style="margin-top:14px">Buat daftar</button></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Daftarmu</h2><label for="k-daftar">Satu pencarian per baris. Tambah atau hapus sesukamu.</label><textarea id="k-daftar" rows="14" maxlength="6000"></textarea></div>
      <div><h2>Maksud dan halamannya</h2><div id="k-hasil" aria-live="polite" style="margin-top:12px"></div><p class="kecil">Dikelompokkan dari katanya saja, jadi bisa keliru. Alat ini tidak tahu berapa orang yang mencarinya.</p></div></div></section>
    <section class="pita lembut"><h2>Enam tempat menemukan kata, semuanya gratis</h2><div class="petak tiga">
      <div><h3>Chat pelanggan</h3><p>Salin kalimat mereka apa adanya. “AC-nya netes” lebih berharga daripada istilahmu.</p></div>
      <div><h3>Saran di kotak Google</h3><p>Ketik “cuci AC”, lalu tambahkan a, b, c. Pakai jendela penyamaran.</p></div>
      <div><h3>Pertanyaan terkait</h3><p>Buka pertanyaan yang muncul di tengah hasil pencarian. Setiap klik bisa memunculkan pertanyaan lain.</p></div>
      <div><h3>Search Console</h3><p>Kalau situsmu sudah ada, lihat pencarian yang sudah memunculkanmu. Ini bahan yang paling nyata.</p></div>
      <div><h3>Google Trends</h3><p>Bandingkan dua istilah dan musimnya. Contoh: “cuci AC” dan “service AC”.</p></div>
      <div><h3>Keyword Planner</h3><p>Perkiraan jumlah pencarian dari Google Ads. Anggap sebagai kisaran, bukan angka pasti.</p></div></div></section>
    <section class="pita"><h2>Pilih dengan empat pertanyaan</h2><p>Contoh rekaan untuk servis AC di Depok. Beri 0 sampai 2 untuk setiap pertanyaan.</p>
      <table class="stack" style="margin-top:16px"><thead><tr><th>Pencarian</th><th>Mau membayar?</th><th>Kamu punya bukti?</th><th>Saingannya terkalahkan?</th><th>Labanya cukup?</th><th>Nilai</th></tr></thead><tbody>${[
        ['cuci AC Depok', 2, 2, 1, 1], ['AC bocor setelah dicuci', 1, 2, 2, 2], ['cara kerja AC', 0, 1, 0, 0], ['AC terbaik 2027', 1, 0, 0, 1],
      ].map(r => `<tr><td><strong>${r[0]}</strong></td>${['Mau membayar?', 'Kamu punya bukti?', 'Saingannya terkalahkan?', 'Labanya cukup?'].map((h, i) => `<td data-l="${h}">${r[i + 1]}</td>`).join('')}<td data-l="Nilai"><strong>${r[1] + r[2] + r[3] + r[4]}</strong></td></tr>`).join('')}</tbody></table>
      <p style="margin-top:16px"><strong>Kerjakan yang nilainya 6 ke atas.</strong> Untuk menilai saingan, buka hasil Google-nya. Kalau 10 besar berisi merek besar dan toko raksasa, cari kata yang lebih sempit.</p></section>
    <section class="pita gelap"><h2>Satu maksud, satu halaman</h2><p>“Cuci AC Depok”, “jasa cuci AC di Depok”, dan “cuci AC panggilan Depok” dijawab oleh satu halaman. Google memahami persamaan kata. Membuat banyak halaman hampir sama untuk setiap variasi termasuk pelanggaran.</p>${rujuk('seoai', 'seospam')}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {...AWAL, ...ambil('seo-kata', {})}; v.t ??= buat(v);
      const gambar = () => {
        simpan('seo-kata', v); const b = [...new Set(v.t.split('\n').map(x => x.trim()).filter(Boolean))], k = [[], [], [], []], daerah = v.d.toLowerCase().split(',').map(x => x.trim()).filter(x => x.length > 2);
        b.forEach(q => { const i = golong(q, daerah); k[i < 0 ? 3 : i].push(q); });
        $('#k-hasil').innerHTML = [...JENIS, ['Belum jelas', 0, 'Cek dulu di Google', 'Lihat jenis halaman yang muncul, lalu tiru jenisnya, bukan isinya.']].map(([n, , h, i], x) => k[x].length ? `<h3>${n} (${k[x].length})</h3><p>${k[x].map(esc).join('; ')}</p><p class="kecil" style="margin-bottom:18px"><strong>${h}.</strong> ${i}</p>` : '').join('') || '<p>Daftarnya masih kosong.</p>';
      };
      ['l', 'd', 'm'].forEach(k => { $('#k-' + k).value = v[k]; }); $('#k-daftar').value = v.t;
      akar.oninput = e => { const k = e.target.id.slice(2); if ('ldm'.includes(k)) { v[k] = e.target.value; simpan('seo-kata', v); } if (k === 'daftar') { v.t = e.target.value; gambar(); } };
      akar.onclick = e => { if (e.target.id === 'k-buat') { v.t = buat(v); $('#k-daftar').value = v.t; gambar(); } };
      gambar(); return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
