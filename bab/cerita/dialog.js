{
  const SIMPAN = [
    ['Tidak ada', [['Dewi', 'Bu, aku tidak bisa pulang Lebaran. Uangku habis.'], ['Ibu', 'Ibu kecewa dan sedih sekali mendengarnya.'], ['Dewi', 'Aku juga merasa bersalah.']], 'Semua terucap, jadi tidak ada yang bisa ditemukan pembaca. Orang jarang selancar ini saat membicarakan hal yang berat.'],
    ['Dewi: uangnya habis', [['Dewi', 'Tiketnya sudah penuh, Bu.'], ['Ibu', 'Kata Mas Tono masih ada yang malam.'], ['Dewi', 'Yang malam aku mabuk.'], ['Ibu', 'Sejak kapan kamu mabuk?']], 'Dewi menambal alasannya dengan alasan lain. Pertanyaan ibunya bisa berarti polos, bisa juga berarti ia sudah tahu.'],
    ['Ibu: ia kecewa', [['Dewi', 'Aku tidak bisa pulang, Bu.'], ['Ibu', 'Oh. Ya tidak apa-apa. Ketupatnya Ibu kurangi.'], ['Dewi', 'Ibu sudah beli janurnya?'], ['Ibu', 'Baru sedikit. Nanti Ibu kasih tetangga.']], 'Kecewanya ada pada janur yang sudah telanjur dibeli. Kata “kecewa” tidak diperlukan.'],
    ['Ibu: ia sakit', [['Dewi', 'Aku tidak bisa pulang, Bu.'], ['Ibu', 'Bagus. Jalanan ramai begini, lebih aman di sana.'], ['Dewi', 'Suara Ibu kenapa?'], ['Ibu', 'Habis teriak memanggil ayam.'], ['Dewi', 'Kata Bibi ayamnya sudah dijual.']], 'Jawaban pertama terlalu cepat setuju. Baris terakhir membongkarnya tanpa menuduh. Berhentilah di sini, jangan dijelaskan.'],
  ];
  const CARA = [['Menjawab hal lain', '“Kamu jadi pindah?” “Nasinya sudah matang.”'], ['Terlalu cepat setuju', '“Aku yang bayar.” “Iya, iya, bagus.”'], ['Membalas dengan pertanyaan', '“Semalam di mana?” “Memangnya kenapa?”'], ['Bercanda', '“Kata dokter apa?” “Katanya aku terlalu ganteng.”'], ['Melakukan sesuatu', '“Dia menanyakan kabarmu.” Lina membuka keran lebih besar.'], ['Memperbaiki kata orang', '“Suamimu...” “Mantan.”']];
  const BICARA = [['Pak RT yang suka hormat', '“Mohon maaf mengganggu waktunya. Ini soal gerobak yang di depan itu, Bu.”'], ['Remaja yang malas menjelaskan', '“Gerobaknya. Geser.”'], ['Tetangga yang tidak enak hati', '“Eh, itu, gerobaknya, bukan apa-apa sih, cuma mobil saya mau lewat, tapi nanti juga boleh.”'], ['Pemilik gerobak', '“Dari tadi juga mau saya geser.”']];
  const EJA = [['“Aku pulang”, kata Dewi.', '“Aku pulang,” kata Dewi.', 'Koma berada di dalam tanda petik.'], ['“Kamu yakin?” Tanya Ibu.', '“Kamu yakin?” tanya Ibu.', 'Keterangan setelah tanda tanya tetap memakai huruf kecil.'], ['“Aku pulang,” Dewi menutup koper.', '“Aku pulang.” Dewi menutup koper.', 'Menutup koper bukan cara berbicara, jadi pakai titik.'], ['Satu paragraf berisi ucapan dua orang.', 'Paragraf baru setiap ganti pembicara.', 'Pembaca tidak perlu menebak siapa yang bicara.']];
  bab({
    id: 'cerita-dialog', nama: 'Dialog yang hidup',
    html: () => pintu('Yang penting justru yang tidak mereka katakan', 'Dewi menelepon ibunya: ia tidak bisa pulang Lebaran. Pilih apa yang disembunyikan, lalu lihat percakapannya berubah.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Yang disembunyikan">${SIMPAN.map(([n], i) => `<button type="button" class="t" data-s="${i}">${n}</button>`).join('')}</div><div id="d-isi" aria-live="polite" style="margin-top:16px;min-height:340px"></div></div>`) + `
    <section class="pita"><h2>Enam cara orang menghindar</h2><p>Tentukan dulu apa yang tidak mau dikatakan tokohmu. Setelah itu, pilih cara menghindarnya.</p><div class="petak tiga" style="margin-top:20px">${CARA.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Permintaannya satu, cara bicaranya empat</h2><p>Mereka semua membicarakan gerobak yang menghalangi jalan. Tutup namanya. Kalau kamu masih tahu siapa yang bicara, tokohnya sudah hidup.</p><p>Bedakan lewat panjang kalimat, kesopanan, kebiasaan mengulang, dan hal yang dihindari. Logat daerah cukup satu atau dua kata. Kalau semuanya ditulis sesuai bunyi, pembaca lelah.</p></div><div style="display:grid;gap:14px">${BICARA.map(([n, t]) => `<div><h3>${n}</h3><p style="font-size:18px">${t}</p></div>`).join('')}</div></div></section>
    <section class="pita"><h2>Tulis “kata” saja, lalu biarkan tangan mereka yang berbicara</h2><div class="ps">${kotak('“Aku tidak marah,” serunya dengan nada kesal.\n“Baguslah,” gumamnya lirih penuh penyesalan.', 'Terlalu banyak petunjuk')}<div class="kotak" style="background:var(--kuning);color:#2a0d24"><strong>Cukup</strong><pre>“Aku tidak marah,” kata Rudi. Ia memasukkan baju yang masih basah ke dalam tas.
“Baguslah.”</pre></div></div><p style="margin-top:16px">Baju basah itu membantah ucapannya. Pembaca lebih percaya pada tangan daripada kata keterangan.</p></section>
    <section class="pita lembut"><h2>Ejaan yang mudah tertukar</h2><table class="stack"><thead><tr><th>Kurang tepat</th><th>Tepat</th><th>Sebabnya</th></tr></thead><tbody>${EJA.map(([a, b, c]) => `<tr><td>${a}</td><td data-l="Tepat"><strong>${b}</strong></td><td data-l="Sebabnya">${c}</td></tr>`).join('')}</tbody></table></section>
    <section class="pita gelap"><h2>Kalau diucapkan langsung</h2><p>Saat bercerita kepada teman, jangan berkata “lalu ibu saya bilang bahwa ia tidak apa-apa”. Ucapkan langsung: “Oh. Ya tidak apa-apa.” Berhenti sebentar sesudahnya. Kamu tidak perlu menirukan suaranya, cukup ubah sedikit kecepatannya. Caranya ada di <a href="#cerita-suara">Suara, jeda, dan tubuh</a>.</p></section>`,
    mulai(akar) {
      const gambar = i => {
        akar.querySelector('#d-isi').innerHTML = SIMPAN[i][1].map(([n, t]) => `<p style="font-size:18px;margin-top:10px"><strong>${n}</strong><br>“${t}”</p>`).join('') + `<div class="kotak" style="margin-top:18px"><p>${SIMPAN[i][2]}</p></div>`;
        akar.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === i));
      };
      akar.onclick = e => { const s = e.target.dataset.s; if (s) gambar(+s); };
      gambar(0); return () => { akar.onclick = null; };
    },
  });
}
