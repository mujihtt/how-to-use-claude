bab({
  id: 'konteks', nama: 'Konteks dan kuota',
  html: () => pintu('Obrolan panjang dibaca ulang dari awal setiap kali kamu mengirim pesan',
    'Bayangkan jendela konteks sebagai isi kulkas: tempatnya terbatas dan semuanya ikut dibaca. Geser jumlah pesan untuk melihat total bacaannya melonjak.',
    `<div class="kertas dua" style="gap:24px 32px">
       <div>
         <label for="giliran">Jumlah pesanmu <output id="g-o"></output><input type="range" id="giliran" min="1" max="60" value="30"></label>
         <label for="jawab">Panjang tiap jawaban <output id="j-o"></output><input type="range" id="jawab" min="100" max="3000" step="100" value="800"></label>
         <label for="lampir">Lampiran di awal <output id="l-o"></output><input type="range" id="lampir" min="0" max="60000" step="2000" value="12000"></label>
         <p class="kecil">Satuan: token. Setiap pesanmu dihitung 100 token.</p>
       </div>
       <div>
         <h3>Isi kulkas saat ini</h3>
         <div id="rak" style="display:flex;flex-direction:column-reverse;height:230px;border:4px solid var(--ink);border-radius:8px;overflow:hidden"></div>
         <p class="kecil" id="rak-t" style="margin-top:8px"></p>
       </div>
     </div>`) + `
  <section class="pita">
    <h2>Total token yang diproses</h2>
    <div class="dua">
      <div id="banding"></div>
      <div><p id="simpulan" style="font-size:20px;line-height:1.45"></p>
      <p class="kecil">Ini hitungan token mentah. Aplikasi menyimpan sementara bagian yang berulang (cache) sehingga dihitung lebih ringan, jadi pemakaian kuota nyata tidak persis sama. Arahnya tetap sama: obrolan panjang lebih boros.</p></div>
    </div>
  </section>
  <section class="pita lembut">
    <h2>Yang memakan kuota Claude</h2>
    <div class="dua">
      <div>
        <ul><li>Panjang pesan dan ukuran lampiran</li><li>Panjang percakapan</li><li>Pemakaian alat, misalnya riset dan pencarian web</li><li>Model yang dipilih dan tingkat upayanya (effort)</li><li>Membuat dan memakai artifact</li><li>Pekerjaan berlangkah banyak: menjalankan kode, membuat berkas, menjelajah situs</li></ul>
      </div>
      <div>
        <p>Paket berbayar umumnya punya batas sesi lima jam dan batas mingguan. Sisa kuota dan waktu pulihnya ada di <strong>Settings → Usage</strong>.</p>
        <p class="kecil">Sumber: <a href="https://support.claude.com/en/articles/9797557-usage-limit-best-practices">Pusat Bantuan Claude</a>, dibaca Desember 2026. Aturan paket dapat berubah.</p>
      </div>
    </div>
  </section>
  <section class="pita">
    <h2>Delapan cara menghemat</h2>
    <div class="petak">
      ${[['Ganti topik, ganti obrolan', 'Riwayat lama tidak berguna untuk topik baru, tetapi tetap ikut dibaca.'],
         ['Ringkas lalu pindah', 'Minta ringkasan keputusan dan sisa tugas, lalu tempel di obrolan baru.'],
         ['Gabungkan permintaan', 'Lima perbaikan dalam satu pesan lebih hemat daripada lima pesan.'],
         ['Sunting pesan yang keliru', 'Bila hasil meleset karena promptmu, sunting pesan itu. Jangan menumpuk koreksi.'],
         ['Tempel yang relevan saja', 'Dua halaman yang tepat lebih baik daripada laporan utuh.'],
         ['Simpan bahan di Project', 'Dokumen yang dipakai berulang disimpan dalam cache dan dihitung lebih ringan.'],
         ['Sesuaikan model', 'Pakai model ringan untuk tugas ringan, model terkuat untuk yang sulit.'],
         ['Batasi panjang jawaban', '“Cukup perubahan yang perlu, tidak usah menulis ulang semuanya.”']]
        .map(([j, t]) => `<div><h3>${j}</h3><p>${t}</p></div>`).join('')}
    </div>
  </section>
  <section class="pita gelap">
    <h2>Prompt pindah obrolan</h2>
    ${kotakSalin(`Ringkas percakapan ini supaya bisa saya lanjutkan di obrolan baru.

Tulis:
1. Tujuan akhir saya
2. Keputusan yang sudah diambil dan alasannya
3. Hasil terbaru yang harus dipertahankan, salin utuh
4. Yang belum selesai, urut dari yang terpenting
5. Preferensi saya yang perlu diingat

Maksimal 300 kata di luar bagian nomor 3.`)}
  </section>`,

  mulai(akar) {
    const $ = s => akar.querySelector(s), SISTEM = 3000, TANYA = 100, RINGKAS = 500, POTONG = 10, JENDELA = 200000;
    /* Token masuk + keluar untuk n giliran dalam satu obrolan. */
    const total = (n, a, awal) => { let s = 0; for (let t = 0; t < n; t++) s += awal + t * (TANYA + a) + TANYA + a; return s; };
    const gambar = () => {
      const n = +$('#giliran').value, a = +$('#jawab').value, l = +$('#lampir').value;
      $('#g-o').textContent = n; $('#j-o').textContent = angka(a); $('#l-o').textContent = angka(l);
      const isi = [['Instruksi aplikasi', SISTEM, 'var(--plum)', '#fff'], ['Lampiran', l, '#d94838', '#fff'], ['Riwayat obrolan', (n - 1) * (TANYA + a), 'var(--kuning)', '#2a0d24'], ['Pesan dan jawaban baru', TANYA + a, '#fff', '#2a0d24']];
      const jml = isi.reduce((x, y) => x + y[1], 0), skala = Math.max(jml, 60000);
      $('#rak').innerHTML = isi.map(([nm, v, w, c]) => v / skala > .004 ? `<div style="flex:0 0 ${v / skala * 100}%;background:${w};color:${c};border-top:2px solid var(--ink);padding:0 10px;font:600 14px/1 var(--judul);display:flex;align-items:center;justify-content:space-between;overflow:hidden">${v / skala > .09 ? `<span>${nm}</span><span>${angka(v)}</span>` : ''}</div>` : '').join('');
      $('#rak-t').textContent = `${angka(jml)} token, ${persen(jml / JENDELA)} dari jendela 200.000 token. Sejumlah model kini menampung sampai 1 juta.`;
      const satu = total(n, a, SISTEM + l);
      let pecah = 0; for (let s = n, i = 0; s > 0; s -= POTONG, i++) pecah += total(Math.min(s, POTONG), a, SISTEM + l + (i ? RINGKAS : 0));
      $('#banding').innerHTML = [['Satu obrolan panjang', satu, ''], ['Obrolan baru tiap 10 pesan, dibekali ringkasan', pecah, 'background:var(--kuning)']]
        .map(([nm, v, g]) => `<div class="b lebar"><span>${nm}</span><i style="height:44px;width:${v / satu * 100}%;${g}"></i><b class="angka" style="font-size:26px">${angka(v)}</b></div>`).join('');
      $('#simpulan').textContent = n <= POTONG ? 'Sampai sepuluh pesan, belum ada bedanya. Geser jumlah pesan lebih jauh.'
        : `Memecah obrolan menghemat sekitar ${persen(1 - pecah / satu)} token untuk ${n} pesan yang sama.`;
    };
    akar.oninput = gambar; gambar();
    return () => { akar.oninput = null; };
  },
});
