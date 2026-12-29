{
  /* Potongan prompt yang bisa dinyalakan: [id, nama, kalimat di prompt] */
  const SEBUT = [
    ['aturan', 'Aturan', 'Ongkir Rp12.000. Gratis untuk belanja di atas Rp100.000.'],
    ['contoh', 'Contoh hasil', 'Contoh: 100000 hasilnya 0, 99999 hasilnya 12000.'],
    ['tepi', 'Keadaan aneh', 'Keranjang kosong hasilnya 0.'],
    ['data', 'Bentuk data', 'Angkanya bisa datang sebagai teks, misalnya "150.000".'],
    ['bukti', 'Bukti', 'Tulis tes untuk semua contoh, jalankan, dan tunjukkan hasilnya.'],
  ];
  const UJI_ONGKIR = [[150000, 0], [50000, 12000], [100000, 0], [0, 0], ['150.000', 0]];
  const ongkirTiruan = (x, a) => { let t = x; if (a.data) t = Number(String(t).replaceAll('.', '')); if (a.tepi && Number(t) === 0) return 0; if (!a.aturan && !a.contoh) return 10000; return (a.contoh ? t >= 100000 : t > 100000) ? 0 : 12000; };
  const tulisKode = a => ['function ongkir(total) {', a.data && "  total = Number(String(total).replaceAll('.', ''));", a.tepi && '  if (total === 0) return 0;', a.aturan || a.contoh ? `  return total ${a.contoh ? '>=' : '>'} 100000 ? 0 : 12000;` : '  return 10000; // tebakan AI', '}'].filter(Boolean).join('\n');
  const ISIAN = [['apa', 'Yang ingin dibuat, dan untuk siapa', 'Halaman untuk mencatat utang pelanggan warung, dipakai Ibu di HP'], ['bahan', 'Bahan yang sudah ada', 'Satu berkas catatan.html yang kutempel di bawah'], ['contoh', 'Contoh masukan dan hasilnya', 'Bu Sri utang 20000, bayar 5000, sisanya 15000'], ['aneh', 'Keadaan yang jarang, tetapi bisa terjadi', 'Bayar lebih besar daripada utang, nama yang sama'], ['batas', 'Yang tidak boleh dilakukan', 'Jangan memakai server. Jangan mengubah tampilan lama'], ['bukti', 'Bukti bahwa sudah selesai', 'Tes untuk tiga contoh di atas, dan langkah mencobanya di HP']];
  bab({
    id: 'kode-prompt', nama: 'Prompt untuk membuat kode',
    html: () => pintu('Yang tidak kamu sebutkan akan ditebak AI', 'Permintaannya hanya “buatkan fungsi ongkir”. Tambahkan keterangan satu per satu, dan lihat berapa yang lulus.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Keterangan di prompt">${SEBUT.map(([k, n]) => `<button type="button" class="t" data-s="${k}" style="padding:10px 12px">${n}</button>`).join('')}</div><pre id="n-prompt" style="margin-top:14px;min-height:9em;white-space:pre-wrap"></pre><div id="n-uji" aria-live="polite"></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Kode yang keluar</h2><pre id="n-kode" class="kotak" style="font-family:ui-monospace,monospace;min-height:10em;white-space:pre-wrap;overflow-wrap:anywhere"></pre><p class="kecil" style="margin-top:10px">Tiruan untuk belajar, bukan jawaban model sungguhan. Hasil tesnya dihitung dari kode ini.</p></div><div><h2>Yang terjadi di sana</h2><ul><li>Tanpa aturan, AI mengarang angka. Kodenya jalan, isinya salah.</li><li>“Di atas Rp100.000” membuat belanja yang tepat Rp100.000 tetap kena ongkir. Satu contoh lebih jelas daripada kata “di atas”.</li><li>Keranjang kosong dan angka berbentuk teks jarang terpikir sampai ada pembeli yang mengalaminya.</li><li>Tanpa bukti, orang yang menemukan salahnya adalah pembelimu.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Dari kabur menjadi jelas</h2>${tabelIsi(['Bagian', 'Kabur', 'Jelas'], [['Tujuan', 'Perbaiki halaman login', 'Pengguna harus masuk lagi setiap 30 menit. Buat mereka tetap masuk selama 7 hari'], ['Bahan', 'Lihat kodeku', 'Aturannya ada di src/masuk.js. Tiru pola di src/daftar.js'], ['Contoh', 'Format tanggalnya yang bagus', '2026-12-29 menjadi 29 Des 2026'], ['Batas', 'Jangan aneh-aneh', 'Jangan menambah paket. Jangan mengubah berkas selain masuk.js'], ['Bukti', 'Pastikan benar', 'Jalankan npm test dan tempel keluarannya']])}<p style="margin-top:14px">${rujuk('cc', 'kodecopilot')}</p></section>
    <section class="pita"><h2>Susun promptmu</h2><div class="dua" style="margin-top:14px"><div style="display:grid;gap:12px">${ISIAN.map(([k, n, c]) => `<div><label for="n-${k}">${n}</label><textarea id="n-${k}" data-f="${k}" rows="2" maxlength="600" placeholder="${c}"></textarea></div>`).join('')}</div><div class="kotak baik" style="align-self:start"><strong>Prompt</strong><pre id="n-hasil"></pre><button type="button" class="salin">Salin</button></div></div><p class="kecil" style="margin-top:12px">Tersimpan di browser ini saja. Jangan menulis kata sandi atau kunci API di sini, juga di obrolan AI.</p></section>
    <section class="pita lembut"><h2>Sesuaikan dengan besarnya tugas</h2>${tabelIsi(['Tugas', 'Cara menyuruh', 'Contoh'], [['Kecil, satu tempat', 'Langsung minta', '“Ubah warna tombol Bayar menjadi hijau.”'], ['Sedang, beberapa berkas', 'Minta rencana, koreksi, baru kerjakan', '“Baca dulu dan tulis rencananya. Jangan mengubah apa pun.”'], ['Besar atau belum jelas', 'Minta ia mewawancaraimu', '“Tanyai aku sampai kamu bisa menulis spesifikasinya. Satu pertanyaan setiap kali.”']])}<p style="margin-top:14px">Kalau hasilnya jauh dari rencana, kembalikan kodenya dan perbaiki rencananya. Itu lebih bersih daripada menambal berkali-kali.</p>${rujuk('kodecursor')}</section>
    <section class="pita"><h2>Kalau kamu bukan programmer</h2>${alirIsi([['Pilih bentuk paling kecil', 'Tanyakan dulu: cukup rumus spreadsheet, atau satu berkas HTML?'], ['Satu fitur', 'Buat satu, coba, simpan salinannya. Baru minta yang kedua.'], ['Minta cara menjalankan', '“Tulis langkahnya untuk orang yang belum pernah membuka terminal.”'], ['Coba sendiri', 'Isi dengan data ngawur. Tekan tombolnya dua kali.']])}<p style="margin-top:18px">Programmer Simon Willison menulis, kalau kamu belum melihatnya berjalan, itu belum menjadi sistem yang bekerja.</p>${rujuk('kodewillison')}</section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Ambil satu permintaan kode terakhirmu. Tambahkan satu contoh masukan dan hasilnya, lalu satu hal yang tidak boleh diubah. Bandingkan jawabannya.</p><p style="margin-top:14px">Setelah kodenya jadi: <a href="#kode-bug">Memperbaiki bug dengan AI</a> dan <a href="#kode-periksa">Memeriksa kode buatan AI</a>. Prompt siap salin ada di <a href="#resep-kode">Prompt kode dan data</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), a = {}, d = ambil('kode-prompt', {});
      const lihat = () => {
        $('#n-prompt').textContent = ['Buatkan fungsi ongkir.', ...SEBUT.filter(([k]) => a[k]).map(x => x[2])].join('\n'); $('#n-kode').textContent = tulisKode(a);
        const h = UJI_ONGKIR.map(([x, y]) => [x, y, ongkirTiruan(x, a)]), n = h.filter(([, y, z]) => y === z).length, rp = x => typeof x === 'string' ? `teks “${x}”` : angka(x);
        $('#n-uji').innerHTML = `<p style="font-weight:600">${n} dari 5 lulus. ${n === 5 ? a.bukti ? 'Dan kamu punya buktinya.' : 'Tetapi kamu belum punya buktinya.' : a.bukti ? 'AI bisa melihat yang gagal, lalu memperbaikinya.' : 'Belum ada yang memberi tahu kamu.'}</p><ul style="list-style:none;padding:0;margin-top:8px">${h.map(([x, y, z]) => `<li style="margin:4px 0"><strong>${y === z ? 'Lulus' : 'Gagal'}</strong> ${rp(x)}: ${y === z ? angka(z) : `keluar ${angka(z)}, harusnya ${angka(y)}`}</li>`).join('')}</ul>`;
        akar.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', !!a[b.dataset.s]));
      };
      const susun = () => { const v = k => (d[k] || '').trim(); $('#n-hasil').textContent = `Aku ingin membuat: ${v('apa') || '(apa, dan untuk siapa)'}

Bahan: ${v('bahan') || '(berkas, contoh kode, atau “mulai dari nol”)'}

Contoh masukan dan hasil:
${v('contoh') || '(paling sedikit dua)'}

Keadaan yang harus ditangani: ${v('aneh') || '(kosong, ganda, terlalu besar)'}

Batas: ${v('batas') || '(yang tidak boleh diubah atau ditambah)'}

Selesai kalau: ${v('bukti') || '(sesuatu yang bisa dijalankan dan lulus atau gagal)'}

Sebelum menulis kode, sebutkan hal yang masih kamu tebak dan tanyakan yang paling berpengaruh.
Pilih cara paling sederhana. Setelah selesai, tunjukkan hasil pemeriksaannya, lalu sebutkan apa yang belum diuji.`; };
      akar.onclick = e => { const k = e.target.dataset.s; if (k) { a[k] = !a[k]; lihat(); } };
      akar.oninput = e => { const k = e.target.dataset.f; if (k) { d[k] = e.target.value; simpan('kode-prompt', d); susun(); } };
      akar.querySelectorAll('[data-f]').forEach(x => { x.value = d[x.dataset.f] || ''; }); lihat(); susun();
      return () => { akar.onclick = akar.oninput = null; };
    },
  });
}
