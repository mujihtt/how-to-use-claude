{
  const L = 800, T = 560;
  /* [nama, tugas, yang dilatih, panduan samar di kanvas] */
  const LATIHAN = [
    ['Garis', 'Hubungkan titik kiri dan kanan dengan satu tarikan. Lihat titik tujuannya, bukan ujung jarimu.', 'Melatih lengan. Garis yang meleset tetapi mantap lebih enak dilihat daripada garis yang disambung-sambung.', c => { for (let y = 80; y < T; y += 80) [70, L - 70].forEach(x => { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }); }],
    ['Bola', 'Buat lingkaran di garis samar. Arsir sisi yang jauh dari lampu, lalu beri bayangan di lantai.', 'Gelap terang mengubah lingkaran datar menjadi bola.', c => { c.beginPath(); c.arc(400, 270, 130, 0, 7); c.stroke(); c.beginPath(); c.arc(130, 80, 24, 0, 7); c.fill(); c.beginPath(); c.moveTo(60, 430); c.lineTo(740, 430); c.stroke(); }],
    ['Kotak', 'Gambar satu kotak di bawah garis. Tarik semua sisi sampingnya menuju titik di tengah.', 'Ini perspektif satu titik. Jalan, kamar, dan meja memakai cara yang sama.', c => { c.beginPath(); c.moveTo(0, 170); c.lineTo(L, 170); c.stroke(); c.beginPath(); c.arc(400, 170, 7, 0, 7); c.fill(); [[60, T], [260, T], [540, T], [740, T]].forEach(([x, y]) => { c.beginPath(); c.moveTo(400, 170); c.lineTo(x, y); c.stroke(); }); }],
    ['Tanpa melihat', 'Pandang tanganmu, bukan layar. Ikuti tepinya pelan-pelan tanpa mengangkat jari. Goresannya disembunyikan sampai kamu menekan Lihat.', 'Hasilnya pasti aneh. Yang dilatih adalah mata, bukan gambarnya.', null],
    ['Celahnya', 'Cari kursi. Jangan menggambar kursinya. Gambar bentuk kosong di antara kakinya.', 'Otakmu punya simbol untuk “kursi”, tetapi tidak punya simbol untuk celah. Kamu terpaksa benar-benar melihat.', null],
    ['Bebas', 'Gambar satu benda dalam jarak satu meter. Lima menit, lalu berhenti.', 'Selesai lebih penting daripada bagus.', null],
  ];
  bab({
    id: 'seni-gambar', nama: 'Mulai menggambar',
    html: () => pintu('Kalau bisa menulis namamu, tanganmu sudah bisa membuat garis', 'Pilih latihan, lalu gambar di sini dengan jari atau tetikus. Di kertas juga boleh, bahkan lebih enak.',
      `<div class="kertas">${barisPilih('g', LATIHAN.map(r => r[0]), 'Latihan')}<p id="g-tugas" aria-live="polite" style="margin:14px 0 10px;min-height:3.2em;font-weight:600"></p><canvas id="g-kanvas" width="${L}" height="${T}" aria-label="Kanvas untuk menggambar" style="${gayaKanvas};background:#fff;touch-action:none;cursor:crosshair"></canvas>
        <div style="margin-top:8px"><label for="g-tebal">Tebal goresan</label><input type="range" id="g-tebal" min="2" max="24" value="5"></div><div class="baris"><button type="button" class="t" id="g-urung">Urungkan</button><button type="button" class="t" id="g-hapus">Hapus</button><button type="button" class="t" id="g-lihat">Lihat</button><button type="button" class="t u" id="g-unduh">Unduh</button></div><p id="g-alasan" class="kecil" style="margin-top:12px"></p></div>`) + `
    <section class="pita"><h2>Kenapa gambarmu tidak mirip</h2><div class="petak tiga"><div><h3>Kamu menggambar simbol</h3><p>Mata seperti ikan, matahari di pojok, rumah segitiga. Itu gambar dari ingatan. Yang di depanmu bentuknya lain.</p></div><div><h3>Terlalu jarang melihat</h3><p>Penelitian menemukan orang yang lebih sering melirik bendanya menggambar lebih tepat. Seniman melirik lebih sering daripada pemula. Ini hubungan, belum tentu sebab.</p>${rujuk('senitatap')}</div><div><h3>Mulai dari bulu mata</h3><p>Rincian di tempat yang salah tetap salah. Mulailah dari bentuk besar, lalu yang sedang, dan rinciannya terakhir.</p></div></div></section>
    <section class="pita lembut"><h2>Dari kosong sampai jadi: satu gelas</h2>${alirIsi([['Bingkai', 'Garis tipis untuk tinggi dan lebar. Bandingkan dengan pensil yang kamu luruskan di depan mata.'], ['Bentuk besar', 'Tabung: dua oval dan dua garis tegak.'], ['Periksa', 'Balik gambarmu. Yang miring langsung terlihat.'], ['Gelap terang', 'Sipitkan mata. Hanya ada tiga: terang, sedang, gelap.'], ['Rincian', 'Pantulan, retak, sisa teh. Dua saja cukup.'], ['Berhenti', 'Beri tanggal, lalu balik halamannya.']])}</section>
    <section class="pita"><div class="dua"><div><h2>Alat untuk Rp20.000</h2><p>Satu pensil 2B, satu bolpoin hitam, dan buku tulis polos. Harga di tempatmu bisa berbeda.</p><p style="margin-top:12px">Bolpoin bagus untuk berlatih karena tidak bisa dihapus. Kamu berhenti memperbaiki dan mulai melihat.</p></div><div><h2>Empat minggu, sepuluh menit sehari</h2>${tabelIsi(['Minggu', 'Isi', 'Tanda berhasil'], [['1', 'Garis, oval, dan kotak', 'Tarikanmu lebih mantap'], ['2', 'Satu benda di rumah setiap hari', 'Kamu mulai melihat celah'], ['3', 'Gelap terang di dekat jendela', 'Bendanya terasa bulat'], ['4', 'Orang yang sedang duduk, dua menit', 'Geraknya terbaca, walaupun wajahnya kosong']])}</div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Meniru untuk belajar</h2><p>Menyalin karya orang di buku latihan adalah cara belajar yang tua dan wajar. Tulis “menyalin karya…” di bawahnya.</p><p style="margin-top:12px">Kalau diunggah, sebut senimannya. Jangan menjualnya sebagai karyamu.</p></div><div><h2>Kalau tidak pernah menjadi seniman?</h2><p>Tidak apa-apa. Dalam satu penelitian kecil dengan 39 orang, hormon stres rata-rata turun setelah 45 menit berkarya, baik pada yang berpengalaman maupun tidak. Tidak ada kelompok pembanding, jadi ini petunjuk awal saja.</p>${rujuk('senikortisol')}</div></div></section>
    <section class="pita"><h2>Prompt: guru gambar yang tidak menggambarkan untukmu</h2>${kotakSalin(`Aku pemula yang belajar menggambar [benda]. Ini gambarku dan foto bendanya. [Lampirkan keduanya.]

1. Sebut satu hal yang sudah tepat, dan tunjukkan letaknya
2. Bandingkan bentuk besarnya dulu: tinggi, lebar, dan kemiringan. Abaikan rincian
3. Pilih satu kesalahan yang paling memengaruhi. Hanya satu
4. Beri latihan sepuluh menit untuk memperbaikinya
5. Jangan membuatkan gambar untukku, dan jangan memuji kalau tidak ada alasannya`)}</section>
    <section class="pita gelap"><h2>Simpan yang jelek</h2><p>Gambar pertamamu akan menjadi bukti kemajuan bulan depan. Setelah garisnya mulai mantap, lanjutkan ke <a href="#seni-warna">Memilih warna</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), k = $('#g-kanvas'), c = k.getContext('2d'); let i = 0, gores = [], kini = null, buta = false;
      const garis = g => { c.lineWidth = g.w; c.beginPath(); c.moveTo(...g.t[0]); g.t.slice(1).forEach(p => c.lineTo(...p)); if (g.t.length === 1) c.lineTo(g.t[0][0] + .1, g.t[0][1]); c.stroke(); };
      const lukis = () => {
        c.fillStyle = '#fff'; c.fillRect(0, 0, L, T); c.fillStyle = c.strokeStyle = '#e3a79f'; c.lineWidth = 2; LATIHAN[i][3]?.(c);
        c.strokeStyle = '#2a0d24'; c.lineCap = c.lineJoin = 'round'; if (!buta) gores.forEach(garis);
        else if (gores.length) { c.fillStyle = '#6a4d63'; c.font = '600 26px Gabarito, sans-serif'; c.textAlign = 'center'; c.fillText('Goresanmu tersimpan. Teruskan, jangan mengintip.', L / 2, T / 2); }
      };
      const pilih = n => { i = n; gores = []; kini = null; buta = n === 3; $('#g-tugas').textContent = LATIHAN[n][1]; $('#g-alasan').textContent = LATIHAN[n][2]; $('#g-lihat').hidden = !buta; tandaiPilih(akar, 'g', n); lukis(); };
      const titik = e => { const r = k.getBoundingClientRect(); return [(e.clientX - r.left) * L / r.width, (e.clientY - r.top) * T / r.height]; };
      k.onpointerdown = e => { if (e.button) return; e.preventDefault(); k.setPointerCapture(e.pointerId); kini = {w: +$('#g-tebal').value, t: [titik(e)]}; gores.push(kini); lukis(); };
      k.onpointermove = e => { if (!kini) return; (e.getCoalescedEvents?.() || []).concat(e).forEach(x => kini.t.push(titik(x))); if (!buta) lukis(); };
      k.onpointerup = k.onpointercancel = () => { kini = null; };
      akar.onclick = e => {
        const x = e.target;
        if (x.dataset.g) pilih(+x.dataset.g);
        if (x.id === 'g-urung') { gores.pop(); lukis(); }
        if (x.id === 'g-hapus') { gores = []; buta = i === 3; $('#g-lihat').hidden = !buta; lukis(); }
        if (x.id === 'g-lihat') { buta = false; x.hidden = true; lukis(); }
        if (x.id === 'g-unduh') { const b = buta; buta = false; lukis(); k.toBlob(f => unduhBerkas(f, 'gambarku.png')); buta = b; lukis(); }
      };
      pilih(0);
      return () => { akar.onclick = null; };
    },
  });
}
