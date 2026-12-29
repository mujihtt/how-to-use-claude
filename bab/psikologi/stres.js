{
  /* [kunci, nama, saran] */
  const RAK = [['bisa', 'Bisa kukerjakan', 'Pilih satu. Tulis gerakan pertamanya, lalu kerjakan hari ini.'], ['bagi', 'Perlu orang lain', 'Tentukan siapa yang ditanya dan kapan. Satu pesan pendek sudah cukup.'], ['lepas', 'Di luar kendaliku', 'Batasi waktu memikirkannya. Rawat tubuhmu sambil menunggu.']];
  const MASUK = 4, KELUAR = 6, LAMA = 120;
  bab({
    id: 'stres', nama: 'Menghadapi stres',
    html: () => pintu('Kepala penuh? Keluarkan dulu isinya', 'Tulis semua yang membebanimu. Setelah itu, pilah satu per satu.',
      `<div class="kertas"><form id="z-form"><label for="z-baru">Yang sedang kupikirkan</label><div class="baris" style="flex-wrap:nowrap;margin-top:4px"><input type="text" id="z-baru" maxlength="140" autocomplete="off" placeholder="cicilan jatuh tempo Jumat"><button class="t u" style="flex:none">Tambah</button></div></form><div id="z-daftar" style="margin-top:12px"></div><p id="z-ringkas" aria-live="polite" style="font-weight:600;margin-top:14px"></p></div>`) + `
    <section class="pita"><h2>Rencana kecil dari daftarmu</h2><div class="petak tiga">${RAK.map(([k, n, s]) => `<div><h3>${n}</h3><p>${s}</p><ul id="z-${k}" style="margin-top:12px"></ul></div>`).join('')}</div><div class="baris" style="margin-top:18px"><button type="button" class="t" id="z-kosong">Kosongkan daftar</button></div><p class="kecil" style="margin-top:12px">Tersimpan di browser ini saja. Kalau ponselmu dipakai bersama, kosongkan setelah selesai.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Dua menit memelankan napas</h2><p>Duduk. Tarik napas empat hitungan lewat hidung, lalu buang enam hitungan. Tidak perlu ditahan dan tidak perlu dalam-dalam.</p><p style="margin-top:12px">Kalau pusing atau malah makin gelisah, berhenti dan bernapaslah seperti biasa. Kamu bisa mengganti latihan ini dengan menyebutkan lima benda yang kamu lihat.</p></div><div style="text-align:center"><div style="height:210px;display:grid;place-items:center"><div id="z-bola" aria-hidden="true" style="width:110px;height:110px;border-radius:50%;background:var(--kuning)"></div></div><p id="z-napas" style="font:600 24px var(--judul);margin:0 auto;min-height:1.5em"></p><button type="button" class="t u" id="z-mulai" style="margin-top:10px">Mulai</button></div></div>
      <p style="margin-top:22px"><strong>Seberapa ampuh?</strong> Gabungan 12 uji coba menemukan latihan napas menurunkan rasa stres sedikit sampai sedang, tetapi mutu buktinya terbatas. ${rujuk('stresnapas')} Dalam uji lain dengan 400 orang, napas lambat tidak lebih baik daripada latihan napas biasa. Kedua kelompok sama-sama membaik. ${rujuk('stresnapasuji')} Jadi tidak perlu mengejar hitungan yang sempurna. Berhenti sejenaknya mungkin sudah membantu.</p></section>
    <section class="pita"><h2>Stres tidak selalu buruk</h2><p>Menurut WHO, sedikit stres wajar dan bisa membantu kita menjalani hari. Yang berlebihan bisa mengganggu tubuh dan pikiran.</p>${rujuk('streswho')}${tabelIsi(['Tanda', 'Masih wajar', 'Perlu diperhatikan'], [
      ['Lamanya', 'Reda setelah urusannya selesai', 'Terus ada, walaupun urusannya sudah selesai'], ['Tidur', 'Sulit tidur semalam dua malam', 'Hampir setiap malam selama berminggu-minggu'], ['Kegiatan', 'Masih bisa bekerja dan tertawa', 'Mulai menghindari pekerjaan, sekolah, atau orang'], ['Pelarian', 'Menonton sebentar', 'Butuh rokok, alkohol, obat, belanja, atau judi untuk bisa tenang']])}<p class="kecil" style="margin-top:14px">Tabel ini pegangan penyusun, bukan alat diagnosis. Nyeri dada, sesak, atau pingsan harus diperiksa sebagai masalah tubuh dulu. Jangan menganggapnya “cuma stres”.</p></section>
    <section class="pita lembut"><h2>Tiga penyangga sehari-hari</h2><div class="petak tiga">
      <div><h3>Tidur</h3><p>Gabungan 154 studi menemukan kurang tidur mengurangi perasaan senang dan menambah gejala cemas. Mulai dari jam bangun yang sama setiap hari.</p>${rujuk('strestidur')}</div>
      <div><h3>Bergerak</h3><p>Rangkuman 97 tinjauan menemukan aktivitas fisik membantu mengurangi gejala cemas, depresi, dan tekanan batin. Jalan kaki juga termasuk.</p>${rujuk('stresgerak')}</div>
      <div><h3>Orang dan berita</h3><p>WHO menyarankan membatasi berita kalau membuatmu makin tertekan, dan meminta bantuan orang yang dipercaya saat kesulitan.</p>${rujuk('streswho')}</div></div></section>
    <section class="pita"><h2>Kurangi sumbernya, bukan hanya rasanya</h2><p>Latihan napas tidak membayar cicilan dan tidak memperpendek jam kerja. Kalau sumbernya bisa diubah, mulailah dari sana.</p>${tabelIsi(['Sumber', 'Langkah yang mengubah keadaan', 'Kalimat yang bisa dipakai'], SUMBER_STRES)}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Menemani teman yang tertekan</h2><p>Tanyakan dulu, “Mau didengarkan, atau mau dibantu cari jalan?” Banyak orang hanya butuh yang pertama.</p><p style="margin-top:12px">Kalau kamu khawatir ia ingin mengakhiri hidup, tanyakan langsung dengan tenang. Temani, jauhkan benda berbahaya kalau aman, dan bantu menghubungi pertolongan.</p></div><div style="display:grid;gap:14px">${kotak('Kamu kurang bersyukur. Orang lain lebih susah.', 'Menutup')}<div class="kotak" style="background:var(--kuning);color:#2a0d24"><strong>Membuka</strong><pre>Kedengarannya berat. Bagian mana yang paling melelahkan minggu ini?</pre></div></div></div></section>
    <section class="pita"><h2>Prompt: pilah isi kepalaku</h2>${kotakSalin(`Kepalaku penuh. Ini semua yang kupikirkan, acak saja: [tulis semuanya, tanpa nama asli].

1. Kelompokkan menjadi: bisa kukerjakan, perlu orang lain, dan di luar kendaliku. Kalau ragu, tanyakan
2. Dari kelompok pertama, tanyakan mana yang punya tenggat terdekat dan akibat terbesar
3. Pilih satu saja untuk hari ini. Pecah menjadi langkah yang selesai dalam sepuluh menit
4. Dari kelompok kedua, bantu aku menulis satu pesan pendek
5. Jangan membuat jadwal penuh, dan jangan menambahkan tugas baru

Jangan mendiagnosis. Kalau tulisanku menunjukkan aku dalam bahaya atau ingin menyakiti diri, hentikan langkah di atas dan arahkan aku ke bantuan darurat.`)}</section>
    <section class="pita gelap"><h2>Kalau terlalu berat, jangan ditanggung sendiri</h2><p>Temui dokter puskesmas atau psikolog kalau stres mengganggu hidupmu selama berminggu-minggu. Kementerian Kesehatan menyediakan layanan gratis di telepon 119 ext 8 dan situs healing119.id. Layanan chat-nya pernah diperbaiki, jadi telepon kalau chat tidak bisa dibuka. Dalam bahaya langsung, segera ke IGD dan minta seseorang menemanimu.</p>${rujuk('streshealing')}<p style="margin-top:14px">Kalau yang sulit adalah memulai tugasnya, buka <a href="#menunda">Kenapa aku menunda?</a></p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {b: [], ...ambil('stres', {})}, diam = matchMedia('(prefers-reduced-motion: reduce)').matches; let detak = 0, yakin = 0;
      const rencana = () => {
        simpan('stres', d); const n = d.b.length, belum = d.b.filter(x => !x.r).length, bisa = d.b.filter(x => x.r === 'bisa').length;
        $('#z-ringkas').textContent = !n ? 'Belum ada. Tulis satu dulu, sekecil apa pun.' : belum ? `${n} beban ditulis, ${belum} belum dipilah.` : bisa ? `Semua sudah dipilah. Dari ${n} beban, ${bisa} bisa kamu kerjakan sendiri. Mulai dari satu.` : 'Semua sudah dipilah. Tidak ada yang harus kamu kerjakan sendirian sekarang.';
        RAK.forEach(([k]) => { $('#z-' + k).innerHTML = d.b.filter(x => x.r === k).map(x => `<li style="overflow-wrap:anywhere">${esc(x.n)}</li>`).join(''); }); $('#z-kosong').hidden = !n;
      };
      const daftar = () => { $('#z-daftar').innerHTML = d.b.map((x, i) => `<div class="baris" style="border-top:1px solid var(--garis);padding:8px 0;gap:8px"><span style="flex:1 1 170px;min-width:0;overflow-wrap:anywhere">${esc(x.n)}</span><select data-r="${i}" aria-label="Kelompok: ${esc(x.n)}" style="width:auto"><option value="">Pilah…</option>${RAK.map(([k, n]) => `<option value="${k}"${x.r === k ? ' selected' : ''}>${n}</option>`).join('')}</select><button type="button" class="t" data-h="${i}" aria-label="Hapus: ${esc(x.n)}" style="padding:8px 12px">Hapus</button></div>`).join(''); rencana(); };
      const batal = () => { clearTimeout(yakin); yakin = 0; $('#z-kosong').textContent = 'Kosongkan daftar'; };
      const henti = t => { clearInterval(detak); detak = 0; $('#z-mulai').textContent = 'Mulai'; $('#z-napas').textContent = t; $('#z-bola').style.transform = ''; };
      const napas = () => {
        if (detak) return henti('');
        const awal = Date.now(), bola = $('#z-bola'); $('#z-mulai').textContent = 'Berhenti';
        const maju = () => { const s = (Date.now() - awal) / 1000; if (s >= LAMA) return henti('Selesai. Bagaimana rasanya?'); const f = s % (MASUK + KELUAR), m = f < MASUK; $('#z-napas').textContent = m ? `Tarik ${Math.floor(f) + 1}` : `Buang ${Math.floor(f - MASUK) + 1}`; if (!diam) bola.style.transform = `scale(${1 + .8 * (m ? f / MASUK : 1 - (f - MASUK) / KELUAR)})`; };
        detak = setInterval(maju, 50); maju();
      };
      $('#z-form').onsubmit = e => { e.preventDefault(); const n = $('#z-baru').value.trim(); if (!n) return; d.b.push({n, r: ''}); $('#z-baru').value = ''; daftar(); $('#z-baru').focus(); };
      akar.onchange = e => { const i = e.target.dataset.r; if (i) { d.b[i].r = e.target.value; rencana(); } };
      akar.onclick = e => { const x = e.target; if (x.dataset.h) { d.b.splice(x.dataset.h, 1); daftar(); } if (x.id === 'z-mulai') napas(); if (x.id === 'z-kosong') { if (yakin) { batal(); d.b = []; daftar(); } else { x.textContent = 'Klik lagi untuk menghapus semua'; yakin = setTimeout(batal, 4000); } } };
      daftar();
      return () => { clearInterval(detak); clearTimeout(yakin); akar.onclick = akar.onchange = null; };
    },
  });
}
