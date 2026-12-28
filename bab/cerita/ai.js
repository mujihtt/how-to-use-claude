{
  const OBROLAN = [
    ['Kamu', 'Aku mau cerita soal ayahku yang suka memperbaiki barang. Tapi ya begitu saja, biasa.'],
    ['AI', 'Barang apa yang terakhir ia perbaiki?'],
    ['Kamu', 'Kipas angin. Padahal sudah dibelikan yang baru.'],
    ['AI', 'Kipas yang baru sekarang ada di mana?'],
    ['Kamu', 'Masih di dusnya. Di atas lemari. Dia bilang nanti saja kalau yang lama rusak.'],
    ['AI', 'Kipas yang lama pernah rusak lagi sesudah itu?'],
    ['Kamu', 'Tiga kali. Selalu dibetulkan malam-malam, sebelum kami bangun.'],
  ];
  const TANDA = [['Pelajaran di akhir', '“Sejak hari itu aku belajar bahwa...” Hapus. Berhenti di kejadian terakhir.'], ['Detail yang bisa di mana saja', '“Aroma kopi memenuhi ruangan.” Ganti dengan yang hanya ada di rumahmu.'], ['Perasaan yang diumumkan', '“Hatiku campur aduk.” Tulis yang dilakukan tanganmu.'], ['Tiga serangkai', '“Hangat, tulus, dan penuh harapan.” Pilih satu, atau buang semuanya.'], ['Bukan ini, melainkan itu', '“Bukan sekadar kipas, melainkan cinta.” Pembaca sudah tahu dari kipasnya.'], ['Semua orang bicara rapi', 'Orang sungguhan memotong, mengulang, dan tidak menjawab.']];
  bab({
    id: 'cerita-ai', nama: 'Bercerita dengan bantuan AI',
    html: () => pintu('Biarkan AI yang bertanya. Kamu yang bercerita', 'AI tidak tahu apa yang terjadi di rumahmu. Itu sebabnya ia lebih berguna sebagai pewawancara daripada sebagai penulis.',
      `<div class="kertas"><p class="kecil">Contoh obrolan rekaan</p>${OBROLAN.map(([n, t]) => `<p style="margin-top:10px;${n === 'AI' ? 'padding-left:14px;border-left:4px solid var(--kuning)' : ''}"><strong>${n}</strong><br>${t}</p>`).join('')}<div class="kotak baik" style="margin-top:16px"><p>Ceritanya sudah ketemu: kipas baru yang tidak pernah dikeluarkan dari dusnya. AI tidak menulis satu kalimat pun.</p></div></div>`) + `
    <section class="pita"><h2>Rakit promptmu</h2><div class="dua"><div style="display:grid;gap:18px">${Object.entries(CERITA_AI).map(([k, [n, o]]) => `<div role="group" aria-label="${n}"><h3>${n}</h3><div class="baris" style="margin-top:8px">${o.map(([x], i) => `<button type="button" class="t" data-a="${k}" data-n="${i}" style="padding:10px 12px">${x}</button>`).join('')}</div></div>`).join('')}
      <p id="a-ket" aria-live="polite"></p><div><label for="a-bahan">Bahannya, berantakan pun boleh</label><textarea id="a-bahan" rows="7" maxlength="8000" placeholder="Ayah memperbaiki kipas angin yang sama tiga kali. Kipas barunya masih di dus."></textarea><p class="kecil" style="margin-top:8px">Tersimpan di browser ini. Kalau promptnya kamu kirim, isinya sampai ke layanan AI itu. Samarkan nama orang.</p></div></div>
      <div><div class="kotak baik"><strong>Prompt</strong><pre id="a-hasil"></pre><button type="button" class="salin">Salin</button></div><div style="margin-top:16px">${kotakClaude('a-claude', 'Coba ke Claude')}</div></div></div></section>
    <section class="pita lembut"><h2>Kenapa jangan langsung minta ditulis?</h2>${[
      ['17% lebih rendah', 'Hampir seribu siswa SMA berlatih matematika. Yang memakai AI bebas nilainya turun 17% dibanding yang tanpa AI, saat ujian tanpa bantuan. Kelompok yang hanya diberi petunjuk tidak turun.', 'Minta petunjuk, bukan jawaban. Penelitiannya tentang matematika, tetapi godaannya sama.', 'ceritatongkat'],
      ['Alurnya bergema', 'Dari 100 cerita pendek yang diuji, unsur alur buatan AI sering muncul lagi di hasil lain, bahkan di model yang berbeda. Alur cerita manusia jarang terulang.', 'Alur yang pertama ditawarkan AI kemungkinan juga ditawarkan kepada orang lain.', 'ceritagema'],
      ['Awam dan ahli berbeda', 'Dalam satu percobaan, penilai awam menganggap cerita AI lebih kreatif daripada cerita orang. Penilaian para ahli umumnya sejalan dengan ukuran otomatis, yang memberi AI nilai lebih rendah untuk kebaruan dan kejutan.', 'Rapi tidak sama dengan segar. Jangan membuang kalimatmu hanya karena kalimat AI lebih halus.', 'ceritaahli'],
    ].map(([a, t, p, s]) => `<div class="temuan"><div><span class="angka" style="font-size:clamp(24px,2.6vw,34px)">${a}</span></div><div><p>${t}</p>${rujuk(s)}</div><p><strong>Untukmu:</strong> ${p}</p></div>`).join('')}</section>
    <section class="pita"><h2>Yang dibagi, dan yang tidak</h2><div class="petak tiga"><div><h3>Boleh diserahkan</h3><p>Pertanyaan pemancing, mencari pengulangan, memeriksa ejaan, dan mengingatkan bagian yang membingungkan.</p></div><div><h3>Sebaiknya kamu</h3><p>Memilih kejadian, mengingat detail, menentukan kalimat pertama, dan memutuskan di mana cerita berhenti.</p></div><div><h3>Jangan sama sekali</h3><p>Menyuruh AI mengarang pengalaman lalu mengakuinya sebagai kisahmu, misalnya di wawancara kerja atau lamaran beasiswa.</p></div></div></section>
    <section class="pita lembut"><h2>Enam tanda ceritamu mulai terdengar seperti AI</h2><div class="petak tiga">${TANDA.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div><p class="kecil" style="margin-top:18px">Daftar ini penilaian penyusun. Manusia juga menulis seperti itu, jadi jangan dipakai untuk menuduh orang lain memakai AI.</p></section>
    <section class="pita gelap"><h2>Urutan yang aman</h2><ol class="alir"><li><h3>Ceritakan dulu sendiri</h3><p>Rekam suara atau tulis tanpa berhenti. Lima menit cukup.</p></li><li><h3>Minta ditanya</h3><p>Jawab pertanyaan AI dengan kejadian, bukan pendapat.</p></li><li><h3>Tulis ulang dari ingatan</h3><p>Tutup obrolannya. Detail yang masih kamu ingat adalah detail yang kuat.</p></li><li><h3>Minta satu masalah</h3><p>Perbaiki sendiri, lalu ceritakan ke satu orang sungguhan.</p></li></ol><p style="margin-top:20px">Prompt untuk setiap langkah ada di <a href="#resep-cerita">Prompt bercerita</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {butuh: 0, bentuk: 0, kadar: 0, bahan: '', ...ambil('cerita-ai', {})};
      const gambar = () => {
        $('#a-hasil').textContent = promptCerita(v, v.bahan); $('#a-ket').innerHTML = `<strong>${CERITA_AI.kadar[1][v.kadar][0]}:</strong> ${CERITA_AI.kadar[1][v.kadar][2]}`;
        akar.querySelectorAll('[data-a]').forEach(b => { b.setAttribute('aria-pressed', v[b.dataset.a] === +b.dataset.n); b.disabled = takCocok(v, b.dataset.a, +b.dataset.n); }); simpan('cerita-ai', v);
      };
      akar.onclick = e => { const {a, n} = e.target.dataset; if (a) { v[a] = +n; if (takCocok(v, 'bentuk', v.bentuk)) v.bentuk = 0; if (takCocok(v, 'kadar', v.kadar)) v.kadar = 1; gambar(); } };
      akar.oninput = e => { if (e.target.id === 'a-bahan') { v.bahan = e.target.value; gambar(); } };
      $('#a-bahan').value = v.bahan; gambar();
      const lepas = pasangClaude($('#a-claude'), () => v.bahan.trim() || v.butuh === 0 ? {teks: promptCerita(v, v.bahan)} : {galat: 'Tulis bahannya dulu di kotak sebelah.'});
      return () => { akar.onclick = akar.oninput = null; lepas(); };
    },
  });
}
