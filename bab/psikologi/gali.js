{
  const CONTOH = 'warungku sepi setelah jam dua';
  bab({
    id: 'gali-ide', nama: 'Menggali ide',
    html: () => pintu('Ide jarang muncul dari “ayo berpikir”. Beri ia pertanyaan yang tajam', 'Tulis satu masalah nyata, pilih cara menggalinya, lalu jawab. Jangan menilai dulu.',
      `<div class="kertas"><label for="m-masalah">Masalahnya</label><input type="text" id="m-masalah" maxlength="140" autocomplete="off" placeholder="${CONTOH}"><div style="margin-top:14px">${barisPilih('t', GALI_KREATIF.map(r => r[0]), 'Cara menggali')}</div>
        <p class="kecil" id="m-guna" style="margin-top:16px"></p><p id="m-tanya" aria-live="polite" style="font:600 21px/1.45 var(--judul);min-height:4.4em;margin-top:4px"></p>
        <form id="m-form"><label for="m-ide">Jawaban pertama yang muncul</label><input type="text" id="m-ide" maxlength="200" autocomplete="off"><div class="baris" style="margin-top:12px"><button class="t u">Simpan ide</button><button type="button" class="t" id="m-lain">Pertanyaan lain</button></div></form></div>`) + `
    <section class="pita"><h2 id="m-jumlah" aria-live="polite"></h2><p id="m-pesan"></p><div id="m-daftar" style="margin-top:14px"></div><div class="baris" style="margin-top:18px"><button type="button" class="t" id="m-salin">Salin semua ide</button><button type="button" class="t" id="m-kosong">Mulai masalah baru</button></div><p class="kecil" style="margin-top:12px">Tersimpan di browser ini saja. Tandai paling banyak tiga ide yang ingin kamu coba.</p></section>
    <section class="pita lembut"><h2>Jangan mencari dan menilai bersamaan</h2>${alirIsi([['Rumuskan', '“Penjualan turun” terlalu luas. “Warung sepi setelah jam dua” bisa digali.'], ['Kumpulkan', 'Targetkan dua puluh. Lewati rasa “sudah habis”.'], ['Tinggalkan', 'Jalan kaki, mencuci piring, atau tidur.'], ['Pilih', 'Baru sekarang kamu boleh kritis.'], ['Coba kecil', 'Uji dalam seminggu, dengan biaya yang sanggup kamu relakan.']])}</section>
    <section class="pita"><h2>Contoh yang dikerjakan: warung sepi setelah jam dua</h2><p>Bu Tini rekaan, berjualan nasi pecel di dekat sekolah. Ini isi catatannya.</p>${tabelIsi(['Cara', 'Jawaban yang muncul', 'Jadinya'], [
      ['Kenapa', 'Bukan karena tidak lapar. Anak sekolah pulang, dan uang jajannya sudah habis.', 'Yang datang sore adalah orang tua penjemput.'],
      ['Balik', 'Supaya makin sepi: tutup separuh, matikan lampu, tampak tidak siap.', 'Itu persis yang ia lakukan setiap jam dua.'],
      ['Pinjam', 'Tukang sayur menitipkan barang di pos satpam.', 'Paket sayur matang untuk dibawa pulang penjemput.'],
      ['Batasi', 'Dengan Rp0: tulis di kardus, “Lauk malam sudah siap. Tinggal nasi di rumah.”', 'Bisa diuji besok.']])}<p style="margin-top:20px"><strong>Yang dipilih:</strong> tulisan di kardus dan sepuluh bungkus lauk, tiga hari. Kalau laku lima bungkus sehari, dilanjutkan. Batas itu ia tentukan sebelum mulai.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Kalau mencarinya bersama</h2><p>Gabungan penelitian menemukan kelompok yang berdiskusi menghasilkan ide lebih sedikit dan kurang bermutu daripada orang-orang dengan jumlah sama yang bekerja sendiri-sendiri. Makin besar kelompoknya, makin besar kerugiannya.</p><p style="margin-top:12px">Salah satu penyebabnya sederhana: orang harus menunggu giliran bicara.</p>${rujuk('kreatiframai')}</div><div>${alirIsi([['Tulis sendiri', 'Sepuluh menit, tanpa bicara.'], ['Kumpulkan tanpa nama', 'Supaya ide atasan tidak otomatis menang.'], ['Baru bicara', 'Gabungkan dan perbaiki, jangan memilih dulu.'], ['Pilih diam-diam', 'Setiap orang memberi tiga tanda.']])}</div></div></section>
    <section class="pita"><h2>Memilih dari dua puluh</h2><div class="petak tiga"><div><h3>Berguna untuk siapa?</h3><p>Sebut satu orang nyata yang akan senang. Kalau tidak ada, simpan dulu.</p></div><div><h3>Bisa dicoba minggu ini?</h3><p>Cari versi yang selesai dalam satu sore dan tidak membutuhkan izin siapa pun.</p></div><div><h3>Sedikit membuatmu malu?</h3><p>Itu kadang tanda idenya belum biasa. Simpan satu yang begini di antara tiga pilihanmu.</p></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Terinspirasi atau menjiplak?</h2><p>Meniru untuk berlatih itu wajar. Masalahnya muncul saat hasil tiruan diakui atau dijual sebagai milik sendiri.</p></div><div>${tabelIsi(['Boleh dipinjam', 'Jangan diambil'], [['Cara dan pola, misalnya “menu ditulis tangan setiap hari”', 'Foto, gambar, tulisan, dan logo orang'], ['Ide dari beberapa sumber yang dicampur', 'Satu karya yang hanya diganti sedikit'], ['Gaya umum sebuah zaman atau tempat', 'Ciri khas satu orang yang masih berkarya, sampai pembeli tertukar']])}</div></div></section>
    <section class="pita"><div class="dua"><div><h2>AI datang belakangan</h2><p>Dalam satu percobaan, cerita yang dibantu ide AI dinilai lebih bagus, tetapi menjadi lebih mirip satu sama lain. Kalau semua orang bertanya hal yang sama, jawabannya ikut sama.</p>${rujuk('ceritaai')}<p style="margin-top:14px">Karena itu, tulis sepuluh idemu dulu. Prompt di bab ini terisi otomatis dari catatanmu di atas.</p></div><div class="kotak baik"><strong>Prompt</strong><pre id="m-prompt"></pre><button type="button" class="salin">Salin</button></div></div></section>
    <section class="pita gelap"><h2>Pilih satu, coba kecil</h2><p>Ide yang dicoba sore ini mengajarkan lebih banyak daripada dua puluh ide yang disimpan. Buat rencananya di <a href="#menunda">Kenapa aku menunda?</a> Kalau idenya untuk jualan, uji dengan <a href="#uji-promosi">Uji dua versi</a>. Kalau untuk cerita, buka <a href="#cerita-ide">Mendapatkan ide cerita</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let d = {m: '', t: 0, ide: [], ...ambil('gali-ide', {})}, yakin = 0; const ke = GALI_KREATIF.map(() => 0);
      const masalah = () => d.m.trim() || CONTOH;
      const prompt = () => { $('#m-prompt').textContent = `Aku sedang menggali ide untuk masalah ini: ${masalah()}.\n\nIde yang sudah kutulis sendiri:\n${d.ide.map((x, i) => `${i + 1}. ${x.i}${x.p ? ' (pilihanku)' : ''}`).join('\n') || '(tulis sepuluh idemu dulu)'}\n\n1. Kelompokkan ideku. Arah apa yang belum kusentuh?\n2. Ajukan tiga pertanyaan untuk arah yang kosong itu. Tunggu jawabanku\n3. Setelah aku menjawab, tambahkan tiga ide yang tidak mirip dengan daftarku\n4. Untuk ide pilihanku, sebutkan alasan terkuat kenapa bisa gagal\n5. Bantu aku membuat percobaan kecil yang selesai dalam seminggu, dengan batas berhenti yang jelas`; };
      const tanya = () => { const [, g, q] = GALI_KREATIF[d.t]; $('#m-guna').textContent = `${g}. Pertanyaan ${ke[d.t] + 1} dari ${q.length}`; $('#m-tanya').textContent = q[ke[d.t]].replace('{m}', () => masalah()); tandaiPilih(akar, 't', d.t); };
      const lanjut = () => { ke[d.t] = (ke[d.t] + 1) % GALI_KREATIF[d.t][2].length; tanya(); };
      const daftar = () => {
        const n = d.ide.length; simpan('gali-ide', d);
        $('#m-jumlah').textContent = n ? `${n} ide terkumpul` : 'Belum ada ide'; $('#m-pesan').textContent = !n ? 'Simpan satu di atas. Yang jelek juga dihitung.' : n < 10 ? `Terus. ${10 - n} lagi sebelum boleh menilai.` : n < 20 ? 'Yang mudah sudah keluar. Coba cara yang belum kamu pakai.' : 'Cukup. Tinggalkan dulu, lalu pilih tiga.';
        $('#m-daftar').innerHTML = d.ide.map((x, i) => `<div class="baris" style="border-top:1px solid var(--garis);padding:10px 0;flex-wrap:nowrap"><span style="flex:1;min-width:0;overflow-wrap:anywhere">${esc(x.i)} <small>${esc(x.c)}</small></span><button type="button" class="t" data-pilih="${i}" aria-pressed="${!!x.p}" aria-label="Pilih ide: ${esc(x.i)}" style="padding:8px 12px">Pilih</button><button type="button" class="t" data-buang="${i}" aria-label="Hapus ide: ${esc(x.i)}" style="padding:8px 12px">Hapus</button></div>`).join(''); prompt();
      };
      const batal = () => { clearTimeout(yakin); yakin = 0; $('#m-kosong').textContent = 'Mulai masalah baru'; };
      $('#m-form').onsubmit = e => { e.preventDefault(); const t = $('#m-ide').value.trim(); if (!t) return; d.ide.push({i: t, c: GALI_KREATIF[d.t][0]}); $('#m-ide').value = ''; daftar(); lanjut(); $('#m-ide').focus(); };
      akar.oninput = e => { if (e.target.id === 'm-masalah') { d.m = e.target.value; simpan('gali-ide', d); tanya(); prompt(); } };
      akar.onclick = e => {
        const x = e.target, {t, pilih, buang} = x.dataset;
        if (t) { d.t = +t; simpan('gali-ide', d); tanya(); }
        if (x.id === 'm-lain') lanjut();
        if (pilih) { const y = d.ide[pilih]; if (!y.p && d.ide.filter(z => z.p).length >= 3) { $('#m-pesan').textContent = 'Sudah ada tiga pilihan. Lepas satu dulu.'; return; } y.p = !y.p; daftar(); akar.querySelector(`[data-pilih="${pilih}"]`).focus(); }
        if (buang) { d.ide.splice(buang, 1); daftar(); }
        if (x.id === 'm-salin') salinTeks(d.ide.length ? `Masalah: ${masalah()}\n\n${d.ide.map(y => `${y.p ? '[dipilih] ' : ''}${y.i}`).join('\n')}` : 'Belum ada ide.', x);
        if (x.id === 'm-kosong') { if (!yakin) { x.textContent = 'Klik lagi untuk menghapus semua ide'; yakin = setTimeout(batal, 4000); return; } batal(); d = {m: '', t: 0, ide: []}; $('#m-masalah').value = ''; daftar(); tanya(); }
      };
      $('#m-masalah').value = d.m; tanya(); daftar();
      return () => { clearTimeout(yakin); akar.oninput = akar.onclick = null; };
    },
  });
}
