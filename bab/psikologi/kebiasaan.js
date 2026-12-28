{
  const LAMA = 28, dua = n => String(n).padStart(2, '0');
  /* Tanggal setempat, n hari yang lalu. Tengah hari dipakai supaya pergantian jam tidak menggeser tanggal. */
  const hari = n => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate() - n, 12); };
  const kunci = t => `${t.getFullYear()}-${dua(t.getMonth() + 1)}-${dua(t.getDate())}`;
  const nama = t => t.toLocaleDateString('id-ID', {weekday: 'long', day: 'numeric', month: 'long'});
  const pesan = (ok, kecil) => {
    if (!ok.length) return ['Belum ada hari yang ditandai', 'Kerjakan versi kecilnya sekali, lalu tandai hari ini.'];
    const jeda = Math.round((hari(0) - new Date([...ok].sort().at(-1) + 'T12:00')) / 864e5);
    return jeda <= 0 ? ['Hari ini sudah', 'Selesai. Tidak perlu ditambah supaya terasa hebat.']
      : jeda === 1 ? ['Hari ini belum', 'Lakukan setelah pemicunya muncul.']
      : [`Terlewat ${jeda - 1} hari. Hitunganmu tetap`, `Kembali dengan versi terkecil: ${kecil}. Tidak perlu membayar hari yang bolong.`];
  };
  bab({
    id: 'kebiasaan', nama: 'Kebiasaan yang bertahan',
    html: () => pintu('Bolong sehari tidak mengembalikanmu ke nol', 'Tentukan satu kebiasaan kecil, lalu ketuk hari yang berhasil. Hari yang terlewat tidak menghapus hitunganmu.',
      `<div class="kertas"><div style="display:grid;gap:12px"><div><label for="k-picu">Setelah aku</label><input type="text" id="k-picu" data-k="picu" maxlength="100" autocomplete="off" placeholder="menutup warung"></div><div><label for="k-laku">aku akan (versi terkecil)</label><input type="text" id="k-laku" data-k="laku" maxlength="100" autocomplete="off" placeholder="mencatat satu pengeluaran"></div></div>
        <button type="button" class="t u" id="k-kini" style="margin-top:16px"></button><div aria-live="polite" style="margin-top:18px;min-height:130px"><h2 id="k-jumlah" style="margin:0"></h2><p style="margin-top:8px"><strong id="k-judul"></strong>. <span id="k-ket"></span></p></div></div>`) + `
    <section class="pita"><h2>Empat minggu terakhir</h2><p>Ketuk untuk menandai hari yang lupa dicatat. Kotak terakhir adalah hari ini.</p><div id="k-hari" style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;max-width:560px;margin:20px 0 0"></div>
      <p class="kecil" style="margin-top:14px">Tersimpan di browser ini saja dan hilang kalau data situsnya dihapus.</p><button type="button" class="t" id="k-ulang" style="margin-top:14px">Ganti kebiasaan</button></section>
    <section class="pita lembut"><div class="dua"><div><h2>“21 hari” itu janji yang terlalu rapi</h2><p>Sebuah tinjauan mengumpulkan 20 studi tentang kebiasaan sehat, seperti bergerak, makan sehat, dan membersihkan gigi. Empat studi menghitung lamanya.</p><p style="margin-top:12px">Jadi kalau di minggu keempat masih terasa dipaksa, kamu tidak gagal. Kamu mungkin baru setengah jalan.</p>${rujuk('psibiasa')}</div>
      <div>${tabelIsi(['Ukuran', 'Hasilnya'], [['Nilai tengah', '59 sampai 66 hari'], ['Rata-rata', '106 sampai 154 hari'], ['Rentang antarorang', '4 sampai 335 hari']])}<p class="kecil" style="margin-top:14px">Sebelas dari 20 studi dinilai berisiko bias tinggi, dan semuanya tentang kesehatan. Dalam studi dengan rentang terlebar, hanya 23% peserta mencapai batas “sudah menjadi kebiasaan”. Peneliti di balik angka 66 hari juga mengingatkan bahwa yang paling jelas dari temuannya adalah besarnya perbedaan antarorang.</p>${rujuk('psi66')}</div></div></section>
    <section class="pita"><h2>Yang membuatnya lebih mudah menempel</h2><div class="petak">
      <div><h3>Kamu yang memilih</h3><p>Dalam tinjauan yang sama, kebiasaan pilihan sendiri umumnya lebih kuat.</p></div>
      <div><h3>Pagi hari</h3><p>Dalam satu studi peregangan, kebiasaan pagi terbentuk rata-rata 106 hari dan kebiasaan malam 154 hari. Buktinya masih sedikit, jadi kalau pagimu kacau, pakai waktu lain yang paling tetap.</p></div>
      <div><h3>Pemicu yang pasti terjadi</h3><p>“Setelah menggosok gigi” lebih mudah diingat daripada “sekitar jam sembilan”.</p></div>
      <div><h3>Alatnya sudah siap</h3><p>Taruh buku kas di atas laci uang, bukan di dalam lemari.</p></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Kalau bolong</h2><p>Dalam penelitian terhadap 96 orang, melewatkan satu kesempatan tidak banyak mengganggu terbentuknya kebiasaan. Yang sangat tidak teratur memang tidak berhasil membentuknya.</p>${rujuk('psibolong')}</div><div>${alirIsi([['Jangan membayar utang', 'Dua kali lipat hari ini membuat besok lebih berat.'], ['Kecilkan', 'Lima menit, satu pesan, atau satu baris.'], ['Cari penyebabnya', 'Dua kali bolong karena hal yang sama berarti pemicunya perlu diganti.']])}</div></div></section>
    <section class="pita"><h2>Kecilkan sampai sulit ditolak</h2>${tabelIsi(['Keinginan', 'Terlalu besar', 'Versi terkecil'], [['Rapi soal uang', 'Membuat laporan keuangan setiap malam', 'Setelah menutup warung, catat satu pengeluaran'], ['Punya klien', 'Menghubungi 20 orang setiap hari', 'Setelah sarapan, kirim satu pesan'], ['Rutin membuat konten', 'Satu video jadi setiap hari', 'Setelah makan siang, tulis satu kalimat pembuka'], ['Banyak membaca', 'Satu buku seminggu', 'Setelah naik ke tempat tidur, baca satu halaman']])}</section>
    <section class="pita gelap"><h2>Prompt: periksa kebiasaanku</h2>${kotakSalin(`Aku ingin membangun kebiasaan: [kebiasaan].
Alasanku: [untuk apa].
Hari biasaku: [urutan kegiatan dari bangun sampai tidur].
Yang membuatku gagal sebelumnya: [ceritakan].

1. Pilih tiga kejadian di hariku yang pasti terjadi dan bisa menjadi pemicu
2. Kecilkan kebiasaannya sampai selesai dalam dua menit
3. Tulis dalam bentuk “Setelah [pemicu], aku [gerakan]”
4. Sebutkan satu alasan kenapa rencana ini tetap bisa gagal, dan cara mengatasinya
5. Jangan menambah kebiasaan kedua`)}<p style="margin-top:18px">Masih sulit memulai? Buka <a href="#menunda">Kenapa aku menunda?</a></p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let d = {picu: '', laku: '', ok: [], ...ambil('kebiasaan', {})}, yakin = 0;
      const gambar = () => {
        const kini = kunci(hari(0)), sudah = d.ok.includes(kini), [a, b] = pesan(d.ok, d.laku.trim() || 'satu gerakan saja');
        $('#k-kini').textContent = sudah ? 'Batalkan tanda hari ini' : 'Tandai hari ini';
        $('#k-jumlah').textContent = `${d.ok.length} hari berhasil`; $('#k-judul').textContent = a; $('#k-ket').textContent = b;
        $('#k-hari').innerHTML = Array.from({length: LAMA}, (_, i) => { const t = hari(LAMA - 1 - i), k = kunci(t); return `<button type="button" class="t" data-hari="${k}" aria-pressed="${d.ok.includes(k)}" aria-label="${nama(t)}" style="padding:8px 0;min-width:0;${k === kini ? 'outline:3px solid var(--ink);outline-offset:2px' : ''}">${t.getDate()}</button>`; }).join('');
      };
      const ubah = k => { d.ok = d.ok.includes(k) ? d.ok.filter(x => x !== k) : [...d.ok, k]; simpan('kebiasaan', d); gambar(); };
      const batal = () => { clearTimeout(yakin); yakin = 0; $('#k-ulang').textContent = 'Ganti kebiasaan'; };
      const isi = () => { $('#k-picu').value = d.picu; $('#k-laku').value = d.laku; gambar(); };
      akar.oninput = e => { const k = e.target.dataset.k; if (k) { d[k] = e.target.value; simpan('kebiasaan', d); gambar(); } };
      akar.onclick = e => {
        const x = e.target;
        if (x.id === 'k-kini') ubah(kunci(hari(0)));
        if (x.dataset.hari) { const k = x.dataset.hari; ubah(k); akar.querySelector(`[data-hari="${k}"]`)?.focus(); }
        if (x.id === 'k-ulang') {
          if (!yakin) { x.textContent = 'Klik lagi untuk menghapus semua tanda'; yakin = setTimeout(batal, 4000); return; }
          batal(); d = {picu: '', laku: '', ok: []}; simpan('kebiasaan', d); isi();
        }
      };
      isi();
      return () => { clearTimeout(yakin); akar.oninput = akar.onclick = null; };
    },
  });
}
