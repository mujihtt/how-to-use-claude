{
  /* [keadaan pembaca, id bab] */
  const KEADAAN = [
    ['Butuh uang tambahan di luar jam kerja', 'sampingan'], ['Belum punya klien sama sekali', 'klien'], ['Jualan sepi', 'bocor'], ['Banyak chat, sedikit yang membayar', 'chat-bayar'],
    ['Usahaku tidak muncul di Google', 'seo-maps'], ['Ingin mulai afiliasi', 'jalur-komisi'], ['Ingin mulai YouTube', 'youtube'], ['Ditawari pekerjaan yang mencurigakan', 'aturan-penghasilan'],
    ['Hasil AI mengecewakan', 'perbaiki'], ['Ingin membuat gambar dengan AI', 'prompt-gambar'], ['Ingin membuat video dengan AI', 'prompt-video'], ['Ingin membuat lagu atau jingle', 'prompt-musik'], ['Ingin membuat kode dengan AI', 'kode-prompt'], ['Kuota AI cepat habis', 'konteks'], ['Pekerjaan kantor menumpuk', 'resep-kantor'], ['Sering menunda pekerjaan', 'menunda'], ['Baru tertipu, atau takut tertipu', 'psikologi-tipu'], ['Uang selalu cepat habis', 'psikologi-uang'], ['Kehabisan ide', 'gali-ide'], ['Poster jualanku berantakan', 'seni-poster'], ['Merasa tidak bisa menggambar', 'seni-gambar'], ['Ingin membuat animasi pertama', 'animasi-lembar'], ['Kepala penuh dan tertekan', 'stres'], ['Mudah marah atau terbawa perasaan', 'emosi'], ['Takut ditolak', 'takut-ditolak'], ['Kurang percaya diri', 'percaya-diri'], ['Ingin bisa membuat cerita', 'cerita-jalur'],
  ];
  /* Judul yang berulang di banyak bab, jadi tidak berguna di hasil pencarian. */
  const LEWATI = ['Siapkan', 'Lanjutkan dengan', 'Wajib dicek', 'Lakukan hari ini', 'Harga uji', 'Jangan', '1. Pesan pertama', '2. Bahan mentah', 'Kalau ditolak', '3. Prompt yang sudah diisi', '4. Hasilnya', '5. Catatan jam', '6. Yang tersisa'];
  let kataCari = '';   // diingat supaya hasil pencarian muncul lagi setelah tombol Kembali
  bab({
    id: 'isi', nama: 'Beranda',
    html: () => {
      const akhir = ambil('terakhir', ''), b = jilidBab(akhir) && cariBab(akhir);
      return pintu('Mau membereskan apa hari ini?', 'Panduan mencari uang dan bekerja dengan bantuan AI, dalam bahasa yang mudah. Ketik masalahmu, atau pilih keadaan yang paling mirip.',
        `<div class="kertas"><label for="q">Cari di semua bab</label><input type="text" id="q" autocomplete="off" placeholder="Contoh: kontrak, kuota, harga" style="margin-top:6px"><p id="q-n" class="kecil" aria-live="polite" style="margin-top:10px"></p>${
          b ? `<a class="pintas" href="#${b.id}"><span>Terakhir dibuka</span><strong>${b.nama}</strong></a>` : '<a class="pintas" href="#uang"><span>Baru pertama kali di sini</span><strong>Cari ide yang cocok</strong></a>'}</div>`) + `
      <section class="pita" id="q-h" hidden></section>
      <div id="depan"><section class="pita"><h2>Pilih keadaanmu</h2><div class="keadaan">${KEADAAN.map(([k, id]) => `<a class="pintas" href="#${id}"><span>${k}</span><strong>${cariBab(id).nama}</strong></a>`).join('')}</div></section>
      <section class="pita lembut"><h2>Sepuluh bagian</h2><div class="petak">${JILID.map(j => `<div><h3><a href="#${j.id}">${j.nama}</a></h3><p>${j.ringkas}</p><p class="kecil">${j.bab.length} bab: ${j.kelompok.map(k => k[0].toLowerCase().replace('youtube', 'YouTube').replace(/\bai\b/, 'AI')).join(', ')}</p></div>`).join('')}</div></section></div>`;
    },
    mulai(akar) {
      const $ = s => akar.querySelector(s), q = $('#q'), wadah = $('#q-h'), jumlah = JILID.flatMap(j => j.bab).length;
      let indeks = null, hidup = true, menunggu = false;
      /* Mengambil judul dan teks dari setiap bab sekali saja, saat pertama kali mencari. */
      const susun = () => JILID.flatMap(j => j.bab.map(cariBab).flatMap(b => {
        const w = document.createElement('template'); w.innerHTML = b.html();
        return [...w.content.querySelectorAll('h1,h2,h3')].filter(h => !LEWATI.includes(h.textContent)).map(h => {
          const induk = h.closest('.teknik,.temuan') || h.parentElement;
          return {id: b.id, asal: `${j.nama} / ${b.nama}`, nama: b.nama.toLowerCase(), h1: h.tagName === 'H1', judul: h.textContent, teks: induk.textContent.replace(/\s+/g, ' ').toLowerCase()};
        });
      }));
      const lengkap = () => JILID.every(j => j.bab.every(babSiap));
      const gagal = () => { $('#q-n').textContent = 'Pencarian belum siap. Periksa koneksimu, lalu ketik lagi.'; };
      const gambar = () => {
        kataCari = q.value;
        const kata = q.value.toLowerCase().split(/\s+/).filter(Boolean);
        $('#depan').hidden = kata.length > 0; wadah.hidden = !kata.length;
        if (!kata.length) { $('#q-n').textContent = `${jumlah} bab dalam ${JILID.length} bagian.`; wadah.innerHTML = ''; return; }
        if (!indeks && !lengkap()) {
          if (!menunggu) { menunggu = true; muatSemua().catch(() => {}).finally(() => { menunggu = false; if (hidup) lengkap() ? gambar() : gagal(); }); }
          $('#q-n').textContent = 'Menyiapkan pencarian...'; return;
        }
        indeks ??= susun();
        const semua = t => kata.every(k => t.includes(k)), lihat = new Set();
        const hasil = indeks.map(x => ({x, s: x.h1 && semua(x.nama) ? (x.nama.startsWith(kata[0]) ? 4 : 3) : semua(x.judul.toLowerCase()) ? 2 : semua(x.teks) ? 1 : 0}))
          .filter(({x, s}) => { const k = x.id + x.judul; return s && !lihat.has(k) && lihat.add(k); }).sort((a, b) => b.s - a.s).slice(0, 40);
        $('#q-n').textContent = hasil.length ? `${hasil.length}${hasil.length === 40 ? ' teratas' : ''} bagian ditemukan.` : 'Tidak ditemukan. Coba kata yang lebih umum.';
        wadah.innerHTML = `<div class="petak">${hasil.map(({x}) => `<div><small>${x.asal}</small><h3><a href="#${x.id}" data-judul="${esc(x.judul)}">${esc(x.judul)}</a></h3></div>`).join('')}</div>`;
      };
      q.oninput = gambar; q.onfocus = () => { muatSemua().catch(() => {}); };
      q.value = pulih ? kataCari : '';
      akar.onclick = e => { const a = e.target.closest('[data-judul]'); if (a) tujuanJudul = a.dataset.judul; };
      gambar();
      return () => { hidup = false; akar.onclick = null; };
    },
  });
}
