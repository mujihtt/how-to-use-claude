{
  const KOLOM = [['bidang', 'Aku ingin lebih yakin saat', 'menawarkan jasa desain'], ['bukti', 'Yang pernah kulakukan, sekecil apa pun', 'membuat menu untuk warung sepupuku, dan masih dipakai'], ['belum', 'Yang memang belum kubisa', 'membuat logo dari nol'], ['lanjut', 'Langkah kecil berikutnya', 'membuat satu menu contoh untuk warung di depan gang']];
  const susun = v => { const x = k => (v[k] || '').trim() || KOLOM.find(r => r[0] === k)[2]; return `Saat ${x('bidang')}, ini yang benar:\n\nAku sudah pernah ${x('bukti')}.\nAku belum bisa ${x('belum')}, dan itu boleh kukatakan.\nBerikutnya aku akan ${x('lanjut')}.`; };
  /* [keadaan, lihat begini, lakukan] */
  const SAAT = [
    ['Masuk ruangan yang tidak kukenal', 'Kebanyakan orang sedang memikirkan dirinya sendiri.', 'Cari satu orang yang juga sendirian. Tanya, “Kenal tuan rumahnya dari mana?”'],
    ['Ditanya hal yang tidak kutahu', 'Mengaku belum tahu lebih bisa dipercaya daripada menebak dengan yakin.', 'Katakan, “Saya belum tahu. Saya cek dulu, sore ini saya kabari.” Lalu benar-benar kabari.'],
    ['Dipuji', 'Menepis pujian juga menepis penilaian orang yang memberinya.', 'Katakan, “Terima kasih. Bagian warnanya memang lama kukerjakan.” Berhenti di situ.'],
    ['Dikritik', 'Kritik bisa benar sebagian. Satu bagian yang salah tidak membuat semuanya salah, dan sebaliknya.', 'Tanya, “Bagian mana yang paling mengganggu?” Catat, dan jawab besok kalau sedang panas.'],
    ['Melihat orang seumurku lebih berhasil', 'Kamu membandingkan seluruh harimu dengan cuplikan terbaiknya.', 'Bandingkan dengan dirimu setahun lalu. Tulis satu hal yang dulu belum bisa.'],
    ['Baru saja gagal', 'Yang gagal adalah satu percobaan, dengan cara dan waktu tertentu.', 'Tulis apa yang terjadi seolah-olah itu dialami temanmu. Lalu beri ia satu saran.'],
  ];
  bab({
    id: 'percaya-diri', nama: 'Percaya diri dari bukti',
    html: () => pintu('Percaya diri tidak perlu dipuji sampai muncul. Kumpulkan buktinya', 'Isi empat kolom. Hasilnya kalimat yang bisa kamu percayai, karena semuanya benar.',
      `<div class="kertas"><div style="display:grid;gap:12px">${KOLOM.map(([k, l, c]) => `<div><label for="y-${k}">${l}</label><input type="text" id="y-${k}" data-y="${k}" maxlength="140" autocomplete="off" placeholder="${c}"></div>`).join('')}</div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Kalimatmu yang jujur</h2><p>Baca sebelum mulai. Kolom yang kosong masih memakai contoh.</p><div class="kotak baik" style="margin-top:18px"><strong>Yang benar tentangku</strong><pre id="y-hasil" aria-live="polite"></pre><button type="button" class="salin">Salin</button></div></div>
      <div><h2>Toples bukti</h2><p>Masukkan satu hal yang berhasil, walaupun kecil. Buka lagi saat kepalamu berkata “aku tidak bisa apa-apa”.</p><form id="y-form" style="margin-top:18px"><label for="y-baru">Hari ini aku berhasil</label><div class="baris" style="flex-wrap:nowrap;margin-top:4px"><input type="text" id="y-baru" maxlength="160" autocomplete="off" placeholder="menelepon pelanggan yang marah"><button class="t u" style="flex:none">Simpan</button></div></form><p id="y-jumlah" aria-live="polite" style="margin-top:14px;font-weight:600"></p><ul id="y-daftar" style="list-style:none;padding:0;margin-top:6px"></ul><div class="baris"><button type="button" class="t" id="y-ambil">Ambil satu secara acak</button></div><p id="y-acak" aria-live="polite" style="font:600 20px/1.5 var(--judul);margin-top:14px"></p></div></div><p class="kecil" style="margin-top:14px">Tersimpan di browser ini saja.</p></section>
    <section class="pita lembut"><h2>Kenapa bukti, bukan pujian di depan cermin</h2><div class="petak tiga">
      <div><h3>Pujian kosong bisa berbalik</h3><p>Dalam dua percobaan, orang dengan harga diri rendah yang mengulang “aku orang yang pantas disayangi” malah merasa lebih buruk. Kepalanya menjawab dengan bantahan.</p>${rujuk('diripuji')}</div>
      <div><h3>Pengalaman lebih meyakinkan</h3><p>Menurut teori Albert Bandura, keyakinan paling kuat datang dari pernah berhasil melakukannya. Melihat orang yang mirip dengan kita berhasil juga membantu. Kata-kata penyemangat lebih lemah.</p>${rujuk('diriyakin')}</div>
      <div><h3>Lembut bukan berarti malas</h3><p>Dalam empat percobaan, orang yang memperlakukan dirinya dengan baik setelah gagal lebih terdorong memperbaiki diri. Mereka juga belajar lebih lama untuk ujian berikutnya.</p>${rujuk('dirilembut')}</div></div></section>
    <section class="pita"><h2>Saat ini yang sedang kuhadapi</h2>${barisPilih('q', SAAT.map(r => r[0]), 'Keadaan')}<div class="kotak" aria-live="polite" style="margin-top:18px;min-height:170px"><p id="y-lihat" style="font:600 20px/1.5 var(--judul)"></p><p style="margin-top:14px"><strong>Coba ini:</strong> <span id="y-coba"></span></p></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Orang tidak memperhatikanmu sebanyak itu</h2><p>Mahasiswa diminta memakai kaus bergambar penyanyi yang membuat malu, lalu masuk ke ruangan. Mereka mengira hampir separuh orang akan mengenali gambarnya. Kenyataannya kurang dari seperempat.</p>${rujuk('dirisorot')}</div><div><h2>Berdiri tegak: boleh, tetapi jangan berharap banyak</h2><p>Gabungan 88 studi menemukan postur terbuka membuat orang <em>merasa</em> sedikit lebih kuat. Pengaruhnya pada hormon tidak terbukti. Pakai sebagai pembuka, bukan pengganti latihan.</p>${rujuk('diripose')}</div></div></section>
    <section class="pita"><h2>Yakin, sombong, atau minder?</h2>${tabelIsi(['Keadaan', 'Minder', 'Percaya diri', 'Sombong'], [['Tidak tahu jawabannya', '“Maaf, aku memang bodoh.”', '“Belum tahu. Aku cari dulu.”', '“Itu tidak penting.”'], ['Hasilnya bagus', '“Kebetulan saja.”', '“Aku senang ini berhasil.”', '“Tanpa aku, pasti gagal.”'], ['Hasilnya jelek', '“Aku selalu gagal.”', '“Bagian tengahnya lemah. Kuperbaiki.”', '“Pasti salah orang lain.”'], ['Orang lain lebih bisa', 'Menghindar', 'Bertanya caranya', 'Mencari kekurangannya']])}<p style="margin-top:20px">Percaya diri yang sehat punya batas. Ia tahu apa yang bisa dan apa yang belum. Kalau kamu dibayar untuk sesuatu yang belum kamu kuasai, katakan sebelum menerima uangnya.</p></section>
    <section class="pita lembut"><h2>Membangunnya dalam empat minggu</h2>${alirIsi([['Pilih satu bidang', '“Lebih percaya diri” terlalu luas. “Menelepon pelanggan” bisa dilatih.'], ['Mulai yang hampir pasti berhasil', 'Telepon pelanggan lama yang ramah dulu.'], ['Naik satu tingkat', 'Ulangi sampai membosankan, baru tambah sulitnya.'], ['Catat buktinya', 'Satu baris di toples, pada hari yang sama.']])}<p style="margin-top:20px">Untuk berbicara di depan orang, pakai <a href="#cerita-tangga">Tangga keberanian</a>.</p></section>
    <section class="pita"><h2>Prompt: bantu aku melihat bukti</h2>${kotakSalin(`Aku kurang yakin saat [keadaan]. Bantu aku menilai diriku dengan jujur. Jangan memujiku.

1. Ajukan lima pertanyaan, satu per satu, tentang hal serupa yang pernah kulakukan. Tunggu jawabanku
2. Dari jawabanku, buat tiga daftar: sudah terbukti, belum terbukti, dan memang belum bisa
3. Tunjukkan kalimatku yang merupakan vonis, bukan fakta. Contohnya kata “selalu” dan “tidak pernah”
4. Usulkan satu latihan yang selesai dalam sepuluh menit dan hampir pasti bisa kulakukan
5. Kalau aku memang belum siap, katakan apa yang perlu kupelajari lebih dulu`)}</section>
    <section class="pita gelap"><h2>Yakin atau tidak, mulai saja dari yang kecil</h2><p>Rasa yakin sering datang setelah mencoba. Kalau yang menahanmu adalah jawaban orang lain, lanjutkan ke <a href="#takut-ditolak">Takut ditolak</a>.</p><p style="margin-top:14px">Kalau kamu terus merasa tidak berharga selama berminggu-minggu, bicaralah dengan dokter puskesmas atau psikolog. Kalau terpikir untuk menyakiti diri, jangan sendirian. Hubungi orang terdekat dan telepon 119 ext 8, atau segera ke IGD.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {v: {}, q: 0, b: [], ...ambil('percaya-diri', {})}; let kini = -1;
      const catat = () => simpan('percaya-diri', d);
      const hasil = () => { $('#y-hasil').textContent = susun(d.v); };
      const saat = () => { const r = SAAT[d.q] || SAAT[0]; $('#y-lihat').textContent = r[1]; $('#y-coba').textContent = r[2]; tandaiPilih(akar, 'q', d.q); };
      const toples = () => {
        const n = d.b.length; $('#y-jumlah').textContent = n ? `${n} bukti di dalam toples` : 'Toplesnya masih kosong. Satu saja dulu.'; $('#y-ambil').hidden = n < 2;
        $('#y-daftar').innerHTML = d.b.map((x, i) => `<li class="baris" style="border-top:1px solid var(--garis);padding:8px 0;margin:0;flex-wrap:nowrap"><span style="flex:1;min-width:0;overflow-wrap:anywhere">${esc(x)}</span><button type="button" class="t" data-h="${i}" aria-label="Hapus: ${esc(x)}" style="padding:8px 12px">Hapus</button></li>`).join('');
      };
      $('#y-form').onsubmit = e => { e.preventDefault(); const t = $('#y-baru').value.trim(); if (!t) return; d.b.unshift(t); $('#y-baru').value = ''; $('#y-acak').textContent = ''; catat(); toples(); };
      akar.oninput = e => { const k = e.target.dataset.y; if (k) { d.v[k] = e.target.value; catat(); hasil(); } };
      akar.onclick = e => {
        const x = e.target;
        if (x.dataset.q) { d.q = +x.dataset.q; catat(); saat(); }
        if (x.dataset.h) { d.b.splice(x.dataset.h, 1); $('#y-acak').textContent = ''; catat(); toples(); }
        if (x.id === 'y-ambil') { let i; do i = Math.floor(Math.random() * d.b.length); while (i === kini); kini = i; $('#y-acak').textContent = `Kamu pernah: ${d.b[i]}`; }
      };
      KOLOM.forEach(([k]) => { $('#y-' + k).value = d.v[k] || ''; });
      hasil(); saat(); toples();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
