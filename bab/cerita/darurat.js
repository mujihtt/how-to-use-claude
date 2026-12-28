{
  /* [keadaan, [pilihan, tanggapan, baik?]] */
  const ADEGAN = [
    ['Kamu baru sampai kalimat kedua. Tiba-tiba kepalamu kosong.', [
      ['“Aduh, maaf, aku lupa. Memang aku tidak bisa bercerita.”', 'Sekarang semua orang memikirkan kegugupanmu, bukan ceritanya.', 0],
      ['Diam, lihat satu orang, lalu ulangi kalimat terakhir pelan-pelan.', 'Mengulang memberimu waktu. Bagi pendengar, itu terdengar seperti penekanan.', 1],
      ['Langsung melompat ke akhir.', 'Boleh kalau benar-benar buntu. Coba ulangi kalimat terakhir dulu.', 0]]],
    ['Satu orang mengeluarkan ponsel saat kamu bercerita.', [
      ['Menatapnya sampai ia menyimpan ponselnya.', 'Suasananya menjadi tegang, dan ceritamu berhenti.', 0],
      ['Berbicara lebih cepat supaya segera selesai.', 'Yang masih mendengarkan jadi ikut kehilangan ceritamu.', 0],
      ['Lompat ke bagian masalah, dan lihat orang yang masih mengikuti.', 'Ia mungkin menunggu pesan penting. Bercerita kepada yang mendengarkan sudah cukup.', 1]]],
    ['Bagian yang menurutmu lucu tidak membuat siapa pun tertawa.', [
      ['Lanjutkan ke kalimat berikutnya, seolah bagian itu memang biasa.', 'Mereka tidak tahu ada lelucon yang gagal. Hanya kamu yang tahu.', 1],
      ['“Itu tadi lucu, lho.”', 'Orang jadi tertawa karena sopan, atau diam lebih lama.', 0],
      ['Jelaskan kenapa itu lucu.', 'Lelucon yang dijelaskan berubah menjadi pelajaran.', 0]]],
    ['Temanmu memotong, “Eh, aku juga pernah!” lalu bercerita panjang.', [
      ['Diam dan memutuskan tidak akan bercerita lagi.', 'Satu potongan bukan penilaian untuk semua ceritamu.', 0],
      ['Dengarkan. Setelah selesai, “Terus punyaku tadi belum sampai anehnya.”', 'Ia merasa didengar, dan kamu kembali tanpa menyindir.', 1],
      ['Berbicara lebih keras sampai ia berhenti.', 'Dua orang bersuara bersamaan, dan tidak ada yang mendengar.', 0]]],
    ['Kamu sadar ceritamu sudah terlalu panjang.', [
      ['“Pokoknya begitulah.”', 'Akhirnya hilang, padahal mereka sudah menunggu.', 0],
      ['“Singkatnya, pintunya terkunci dari dalam. Dan itu bukan rumahku.”', '“Singkatnya” memberi tahu bahwa akhirnya dekat. Lalu kamu benar-benar memberikannya.', 1],
      ['Meneruskan semuanya karena sayang kalau dipotong.', 'Bagian yang dipotong bisa menjadi cerita lain.', 0]]],
  ];
  const KARTU = [['Lupa', '“Sebentar, aku mundur sedikit.”'], ['Salah menyebut', '“Eh, bukan Selasa. Rabu.” Lalu lanjut.'], ['Suara gemetar', '“Aku agak gugup.” Tarik napas, lalu lanjut.'], ['Dipotong', '“Nah, yang tadi belum selesai.”'], ['Terlalu panjang', '“Singkatnya...” lalu kalimat terakhir.'], ['Ditanya hal yang kamu lupa', '“Itu aku lupa. Yang kuingat...”']];
  bab({
    id: 'cerita-darurat', nama: 'Kalau macet di tengah cerita',
    html: () => pintu('Lebih mudah berani kalau tahu cara menyelamatkan diri', 'Lima kejadian yang sering ditakuti. Pilih yang akan kamu lakukan.',
      `<div class="kertas"><p class="kecil" id="e-ke"></p><h2 id="e-judul" tabindex="-1" style="margin:4px 0 14px;font-size:26px"></h2><div id="e-pilih" style="display:grid;gap:10px"></div><div id="e-jawab" aria-live="polite" style="min-height:96px;margin-top:14px"></div><div class="baris"><button type="button" class="t u" id="e-lanjut">Kejadian berikutnya</button></div></div>`) + `
    <section class="pita"><h2>Kartu saku</h2><p>Hafalkan dua yang paling mungkin kamu butuhkan.</p><div class="petak tiga">${KARTU.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div><div class="baris" style="margin-top:20px"><button type="button" class="t" id="e-salin">Salin keenamnya</button></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Masuk ke obrolan</h2><p>Bagian tersulit sering kali kalimat pertamanya. Tunggu jeda, lalu pakai salah satu:</p><ul style="margin-top:12px"><li>“Itu mengingatkanku waktu...”</li><li>“Tadi pagi ada kejadian aneh.”</li><li>“Aku pernah salah soal itu.”</li><li>“Boleh cerita sebentar? Satu menit.”</li></ul><p style="margin-top:12px">Kalau topiknya sudah berganti, biarkan lewat. Ceritamu tidak basi.</p></div>
      <div><h2>Keluar dari cerita</h2><p>Berhenti di kejadian terakhir, lalu serahkan giliran:</p><ul style="margin-top:12px"><li>“Kamu pernah begitu?”</li><li>“Menurutmu aku harus bagaimana?”</li><li>“Nah, gitu. Kamu tadi mau bilang apa?”</li></ul><p style="margin-top:12px">Atau diam saja dua detik. Kalau ada yang bertanya “terus?”, mereka masih ingin mendengar.</p></div></div></section>
    <section class="pita"><h2>Kalau ceritanya memang gagal</h2><div class="petak tiga"><div><h3>Malam itu</h3><p>Tulis satu kalimat tentang apa yang terjadi, tanpa kata “selalu” dan “pasti”.</p></div><div><h3>Besoknya</h3><p>Cari satu sebab yang bisa diubah: waktunya, pendengarnya, atau bagian awal yang terlalu panjang.</p></div><div><h3>Minggu itu</h3><p>Ceritakan lagi ke orang lain. Cerita yang sama bisa berhasil di tempat yang berbeda.</p></div></div></section>
    <section class="pita gelap"><h2>Sengaja salah, sekali</h2><p>Minggu ini, saat bercerita ke orang dekat, berhentilah tiga detik di tengah. Jangan menjelaskan kenapa. Perhatikan apa yang terjadi. Kalau ternyata tidak apa-apa, kamu sudah melewati hal yang kamu takuti. Catat di <a href="#cerita-tangga">tangga keberanian</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let i = 0;
      const gambar = () => {
        const [n, p] = ADEGAN[i]; $('#e-ke').textContent = `Kejadian ${i + 1} dari ${ADEGAN.length}`; $('#e-judul').textContent = n; $('#e-jawab').innerHTML = '';
        $('#e-pilih').innerHTML = p.map(([t], k) => `<button type="button" class="t" data-p="${k}" aria-pressed="false" style="text-align:left;width:100%"><span>${t}</span></button>`).join('');
        $('#e-lanjut').textContent = i < ADEGAN.length - 1 ? 'Kejadian berikutnya' : 'Ulang dari awal';
      };
      akar.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.p) { const [, t, ok] = ADEGAN[i][1][b.dataset.p]; $('#e-jawab').innerHTML = `<div class="kotak ${ok ? 'baik' : ''}"><strong>${ok ? 'Ini menolongmu' : 'Ada yang lebih ringan'}</strong><p>${t}</p></div>`; akar.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
        if (b.id === 'e-lanjut') { i = (i + 1) % ADEGAN.length; gambar(); $('#e-judul').focus({preventScroll: true}); }
        if (b.id === 'e-salin') salinTeks(KARTU.map(x => x.join(': ')).join('\n'), b);
      };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
