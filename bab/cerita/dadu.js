{
  const DADU = [
    ['Siapa', ['penjaga palang kereta', 'anak bungsu yang sudah tua', 'guru les yang tidak lulus ujian itu', 'sopir ambulans di hari libur', 'tukang foto keliling', 'pembaca meteran listrik', 'pengantin yang datang terlalu pagi', 'satpam sekolah', 'penjual jas hujan', 'juri lomba masak yang sedang pilek']],
    ['Ingin', ['mengembalikan sesuatu diam-diam', 'dipanggil dengan nama yang benar', 'pulang tanpa ditanya', 'menjual barang terakhirnya', 'membatalkan sebuah undangan', 'menemukan pemilik sebuah kunci', 'menang satu kali saja', 'menunda kabar buruk', 'didengar sampai selesai', 'meminjam uang tanpa mengucapkannya']],
    ['Di mana', ['di terminal menjelang tengah malam', 'di hajatan orang yang salah', 'di ruang tunggu dokter gigi', 'di lantai atas pasar', 'di kapal penyeberangan', 'di rumah yang sedang dikosongkan', 'di lapangan parkir yang banjir', 'di dapur kantor', 'di kelas yang sudah kosong', 'di antrean bank']],
    ['Dengan', ['sepatu yang hanya sebelah', 'koper milik orang lain', 'radio yang tidak bisa dimatikan', 'surat tanpa nama', 'kue ulang tahun', 'payung patah', 'album foto', 'helm anak kecil', 'segepok karcis lama', 'ayam jago']],
    ['Tetapi', ['listriknya padam', 'orang yang ia hindari datang lebih dulu', 'ia sudah berjanji untuk diam', 'jamnya ternyata salah', 'ada yang mengenalinya', 'pintunya terkunci dari luar', 'uangnya kurang seribu', 'semua orang mengira ia orang lain', 'hujan tidak berhenti', 'yang ia cari ada di tangan anak kecil']],
    ['Aturan main', ['tanpa menyebut perasaan', 'hanya dialog', 'dimulai dari akhirnya', 'dari mata sebuah benda', 'paling banyak 100 kata', 'tanpa kata “aku”', 'harus ada satu bunyi', 'kalimat terakhir berupa pertanyaan', 'ceritakan seperti laporan polisi', 'harus membuat orang tersenyum']],
  ];
  const DURASI_DADU = [3, 5, 10];
  bab({
    id: 'cerita-dadu', nama: 'Dadu cerita',
    html: () => pintu('Lempar, lalu mulai sebelum sempat ragu', 'Enam dadu memberimu bahan. Kunci yang kamu suka, lempar lagi sisanya.',
      `<div class="kertas"><div id="r-dadu" class="dua" style="gap:10px 18px"></div><div class="baris" style="margin-top:18px"><button type="button" class="t u" id="r-lempar">Lempar</button><button type="button" class="t" id="r-salin">Salin</button></div><p class="kecil" id="r-info" aria-live="polite" style="margin-top:10px"></p></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Tulis selama waktunya berjalan</h2><div class="baris" role="group" aria-label="Lama menulis">${DURASI_DADU.map(m => `<button type="button" class="t" data-m="${m}">${m} menit</button>`).join('')}<button type="button" class="t" id="r-henti" hidden>Hentikan</button></div><p id="r-jam" style="font:700 44px/1.2 var(--judul);margin-top:16px"></p><p class="kecil" id="r-kabar" aria-live="polite"></p><label for="r-tulis" style="margin-top:14px">Ceritamu</label><textarea id="r-tulis" rows="12" maxlength="12000"></textarea><div class="baris" style="margin-top:12px"><button type="button" class="t" id="r-ambil">Salin tulisanku</button><span class="kecil" id="r-kata"></span></div><p class="kecil" style="margin-top:8px">Tersimpan di browser ini saja.</p></div>
      <div><h2>Aturannya</h2><ol><li>Jangan melempar lebih dari tiga kali.</li><li>Begitu waktu berjalan, jangan menghapus.</li><li>Kalau macet, tulis “tetapi” dan teruskan.</li><li>Tidak semua dadu harus terpakai. Yang wajib hanya “ingin” dan “tetapi”.</li><li>Selesai lebih penting daripada bagus.</li></ol><h2 style="margin-top:28px">Tidak mau menulis?</h2><p>Ceritakan langsung sambil merekam. Satu menit cukup. Dadu ini juga bisa dipakai saat menunggu, dengan satu teman.</p></div></div></section>
    <section class="pita lembut"><h2>Bermain dengan orang lain</h2>${petakIsi([['Tetapi, karena itu', 'Bergiliran satu kalimat. Setiap kalimat harus dimulai dengan salah satunya.'], ['Dua benar, satu karangan', 'Ceritakan tiga kejadian pendek. Yang lain menebak mana yang tidak pernah terjadi.'], ['Dadu yang sama', 'Semua memakai lemparan yang sama. Bandingkan hasilnya. Tidak pernah sama.'], ['Satu kata penutup', 'Orang lain memberi satu kata. Ceritamu harus berakhir dengan kata itu.'], ['Ganti pencerita', 'Berhenti di tengah. Orang di sebelahmu melanjutkan.'], ['Untuk anak', 'Pakai tiga dadu saja: siapa, ingin, dan tetapi. Biarkan ia yang mengakhiri.']])}</section>
    <section class="pita"><h2>Sesudahnya</h2><p>Dari sepuluh lemparan, mungkin satu yang layak diteruskan. Itu wajar. Tandai satu kalimat yang paling kamu suka, lalu bawa ke <a href="#cerpen-tulis">Tulis ceritamu</a>. Kalau ceritanya terasa datar, periksa di <a href="#cerita-klinik">Klinik cerita</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {n: null, k: [], l: 0, t: '', ...ambil('dadu', {})}; let jam = null;
      const acakDadu = () => { d.n = DADU.map(([, x], i) => { if (d.n && d.k.includes(i)) return d.n[i]; let b; do b = Math.floor(Math.random() * x.length); while (d.n && b === d.n[i]); return b; }); };
      const gambar = () => { $('#r-dadu').innerHTML = DADU.map(([n, x], i) => `<div style="border-top:2px solid var(--ink);padding-top:8px"><p class="kecil">${n}</p><p style="font:600 18px/1.35 var(--judul);min-height:2.7em">${x[d.n[i]]}</p><button type="button" class="t" data-k="${i}" aria-pressed="${d.k.includes(i)}" aria-label="Kunci dadu ${n}" style="padding:6px 12px">${d.k.includes(i) ? 'Terkunci' : 'Kunci'}</button></div>`).join(''); $('#r-info').textContent = d.l > 3 ? `Sudah ${d.l} kali melempar. Yang ini saja, ayo mulai.` : d.k.length ? `${d.k.length} dadu terkunci.` : 'Lemparan pertama biasanya sudah cukup.'; $('#r-lempar').disabled = d.k.length === DADU.length; };
      const hitung = () => { $('#r-kata').textContent = `${(d.t.match(/[\p{L}\d]+(?:-[\p{L}\d]+)*/gu) || []).length} kata`; };
      const henti = kabar => { clearInterval(jam); jam = null; $('#r-henti').hidden = true; $('#r-jam').textContent = ''; $('#r-kabar').textContent = kabar; };
      const jalan = m => { clearInterval(jam); const akhir = Date.now() + m * 60000; const detak = () => { const s = Math.max(0, Math.round((akhir - Date.now()) / 1000)); $('#r-jam').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) henti('Waktunya habis. Selesaikan kalimat terakhirmu, lalu berhenti.'); }; $('#r-henti').hidden = false; $('#r-kabar').textContent = 'Mulai. Jangan menghapus.'; jam = setInterval(detak, 500); detak(); $('#r-tulis').focus(); };
      akar.oninput = e => { if (e.target.id === 'r-tulis') { d.t = e.target.value; simpan('dadu', d); hitung(); } };
      akar.onclick = e => {
        const b = e.target;
        if (b.id === 'r-lempar') { acakDadu(); d.l++; simpan('dadu', d); gambar(); }
        if (b.dataset.k) { const k = +b.dataset.k; d.k = d.k.includes(k) ? d.k.filter(x => x !== k) : [...d.k, k]; simpan('dadu', d); gambar(); $(`[data-k="${k}"]`).focus({preventScroll: true}); }
        if (b.dataset.m) { d.l = 0; simpan('dadu', d); gambar(); jalan(+b.dataset.m); }
        if (b.id === 'r-henti') henti('Dihentikan.');
        if (b.id === 'r-salin') salinTeks(DADU.map(([n, x], i) => `${n}: ${x[d.n[i]]}`).join('\n'), b);
        if (b.id === 'r-ambil') salinTeks(d.t, b);
      };
      if (!Array.isArray(d.n) || d.n.length !== DADU.length || d.n.some((x, i) => !DADU[i][1][x])) d.n = null;
      if (!d.n) acakDadu(); $('#r-tulis').value = d.t; gambar(); hitung();
      return () => { clearInterval(jam); akar.oninput = akar.onclick = null; };
    },
  });
}
