{
  const rp = x => 'Rp' + angka(x), KOSONG = '(…)';
  const TEKS = [['saya', 'Namamu atau nama usahamu', 'Rapi Jasa'], ['klien', 'Nama klien', 'Bengkel Maju'], ['kerja', 'Pekerjaan', 'merapikan profil Google Maps'], ['masalah', 'Masalah yang kamu lihat', 'Jam buka di Maps salah pada hari Sabtu']];
  const PANJANG = [['hasil', 'Yang didapat klien, satu per baris', '10 foto baru\nBalasan untuk 6 ulasan'], ['luar', 'Yang tidak termasuk', 'Iklan berbayar\nPembuatan website'], ['bahan', 'Bahan yang harus dikirim klien', 'Akses pengelola profil\nDaftar layanan dan harga']];
  const NAMA = {...Object.fromEntries([...TEKS, ...PANJANG].map(([k, j]) => [k, j.split(',')[0].toLowerCase()])), harga: 'harga', selesai: 'tanggal selesai', rekening: 'tujuan pembayaran'};
  const pilihan = (k, j, a) => `<div><label for="d-${k}">${j}</label><select id="d-${k}" data-d="${k}">${a.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
  const masuk = (k, j, c, x = '') => `<div><label for="d-${k}">${j}</label><input type="text" id="d-${k}" data-d="${k}" maxlength="120" autocomplete="off" placeholder="${c}" ${x}></div>`;
  bab({
    id: 'dokumen', nama: 'Paket dokumen',
    html: () => pintu('Isi sekali, dapat tujuh dokumen untuk klien', 'Penawaran, kesepakatan, tagihan, serah terima, dan pengingat kalau klien telat membayar.',
      `<div class="kertas"><div style="display:grid;gap:12px">${TEKS.map(x => masuk(...x)).join('')}
        <div class="dua" style="gap:12px">${masuk('harga', 'Harga (Rp)', '500.000', 'inputmode="numeric"')}${pilihan('muka', 'Uang muka', [[0, 'Tanpa uang muka'], [30, '30%'], [50, '50%'], [100, 'Bayar penuh di muka']])}</div></div></div>`) + `
    <section class="pita"><h2>Batas pekerjaannya</h2><p>Isi sejelas mungkin. Batas yang samar mudah berubah menjadi pekerjaan tambahan tanpa bayaran.</p>
      <div class="petak tiga" style="margin-top:20px">${PANJANG.map(([k, j, c]) => `<div><label for="d-${k}">${j}</label><textarea id="d-${k}" data-d="${k}" rows="4" maxlength="600" placeholder="${c}"></textarea></div>`).join('')}</div>
      <div class="petak" style="margin-top:20px"><div><label for="d-selesai">Tanggal selesai</label><input type="date" id="d-selesai" data-d="selesai"></div>${pilihan('revisi', 'Putaran perbaikan', [[1, '1 kali'], [2, '2 kali'], [3, '3 kali']])}${pilihan('tempo', 'Batas pelunasan', [[3, '3 hari'], [7, '7 hari'], [14, '14 hari']])}${masuk('rekening', 'Tujuan pembayaran', 'Bank, nomor, atas nama')}</div>
      <p class="kecil" style="margin-top:14px">Isian tersimpan di peramban ini, kecuali tujuan pembayaran, yang hilang saat halaman ditutup. Kalau perangkatnya dipakai bersama, kosongkan setelah selesai. Nomor tagihan mengikuti tanggal, jadi ubah angka terakhirnya kalau membuat beberapa tagihan dalam sehari.</p></section>
    <section class="pita lembut"><h2>Dokumenmu</h2><div class="baris" id="d-tab">${DOKUMEN.map(([n], i) => `<button type="button" class="t" data-i="${i}" aria-pressed="false">${n}</button>`).join('')}</div>
      <p id="d-kurang" aria-live="polite" style="margin-top:16px"></p><div class="kotak baik" style="margin-top:12px"><strong id="d-judul"></strong><pre id="d-isi"></pre><button type="button" class="salin">Salin</button></div>
      <div class="baris" style="margin-top:16px"><button type="button" class="t" id="d-cetak">Cetak atau simpan PDF</button><button type="button" class="t" id="d-kosong">Kosongkan formulir</button></div></section>
    <section class="pita"><h2>Kalau klien mengatakan ini</h2><div class="dua">
      ${kotakSalin('Bisa, Kak. Ini di luar yang kita sepakati, jadi saya hitung terpisah: Rp(…), selesai (…). Mau saya tambahkan sekarang, atau kita selesaikan yang awal dulu?', '“Sekalian tambahkan ini, ya”')}
      ${kotakSalin('Harganya mengikuti isi pekerjaannya, Kak. Kalau anggarannya Rp(…), saya bisa mengerjakan (bagian terpenting) dulu, dan sisanya menyusul. Cocok yang itu?', '“Bisa kurang?”')}
      ${kotakSalin('Saya ingin memperbaikinya, Kak. Bagian mana yang tidak sesuai dengan daftar hasil di kesepakatan kita? Kirim dalam satu daftar, dan saya jawab satu per satu besok.', '“Hasilnya tidak sesuai”')}
      ${kotakSalin('Halo Kak, saya menunggu (bahan) sejak (tanggal). Pekerjaan saya jeda dulu, dan tanggal selesainya ikut mundur. Kabari saya kalau sudah siap, supaya bisa saya jadwalkan lagi.', 'Klien menghilang')}</div></section>
    <section class="pita lembut"><h2>Kekuatan dokumen ini</h2><div class="petak">
      <div><h3>Chat bisa mengikat</h3><p>Kesepakatan lewat chat pada dasarnya bisa sah kalau syaratnya terpenuhi. Simpan percakapannya dan bukti transfer.</p>${rujuk('sahchat')}</div>
      <div><h3>Meterai adalah pajak</h3><p>Tarifnya Rp10.000, antara lain untuk surat perjanjian dan bukti terima uang di atas Rp5 juta. Meterai bukan salah satu dari empat syarat sah perjanjian.</p>${rujuk('meterai', 'syaratsah')}</div>
      <div><h3>Jalur kalau tidak dibayar</h3><p>Pengadilan punya gugatan sederhana untuk nilai sampai Rp500 juta. Pertimbangkan dulu waktu dan biayanya.</p>${rujuk('gugat')}</div>
      <div><h3>Jangan mempermalukan</h3><p>Menyebarkan utang klien di media sosial bisa berbalik menjadi perkaramu sendiri.</p>${rujuk('viral')}</div></div>
      <p style="margin-top:24px">Templat ini untuk pekerjaan kecil dan tidak ditinjau ahli hukum. Untuk nilai besar, kerja jangka panjang, atau data sensitif, minta ahli hukum memeriksanya.</p></section>
    <section class="pita gelap"><h2>Minta AI mencari celahnya</h2>${kotakSalin(`<kesepakatan>(tempel, nama diganti Pelaksana dan Klien)</kesepakatan>

Baca sebagai dua orang secara bergantian: klien yang ingin mendapat lebih banyak tanpa membayar, lalu pelaksana yang ingin menghindari tanggung jawab.
1. Kutip kalimat yang bisa ditafsirkan dua arah
2. Tunjukkan yang belum diatur: bahan terlambat, perubahan, pembatalan, dan pembayaran
3. Tunjukkan yang tidak adil bagi salah satu pihak
4. Tulis kalimat pengganti yang pendek dan mudah dipahami

Jangan menambahkan pasal hukum yang tidak bisa kamu pastikan. Tandai yang perlu ditanyakan ke ahli hukum.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), nol = () => ({muka: '50', revisi: '1', tempo: '7'}), tgl = d => d.toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'});
      let v = {...nol(), ...ambil('dokumen', {})}, i = 0, yakin = 0;
      const isian = () => akar.querySelectorAll('[data-d]').forEach(e => { e.value = v[e.dataset.d] ?? ''; });
      const gambar = () => {
        simpan('dokumen', {...v, rekening: undefined});
        const kini = new Date(), harga = +String(v.harga || '').replace(/\D/g, ''), muka = +v.muka, dp = Math.round(harga * muka / 100), uang = x => harga ? rp(x) : 'Rp' + KOSONG;
        const daftar = k => (v[k] || '').split('\n').map(s => s.trim()).filter(Boolean).map(s => '- ' + s).join('\n') || '- ' + KOSONG;
        const [th, bl, hr] = (v.selesai || '').split('-'), jt = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate() + +v.tempo);
        const bersih = Object.fromEntries(['saya', 'klien', 'kerja', 'masalah', 'rekening'].map(k => [k, (v[k] || '').trim() || KOSONG]));
        const r = {kini: tgl(kini), nomor: [kini.getFullYear(), kini.getMonth() + 1, kini.getDate()].map(x => String(x).padStart(2, '0')).join(''), harga: uang(harga), muka, uangMuka: uang(dp), sisa: uang(harga - dp), telat: uang(muka === 100 ? harga : harga - dp),
          hasil: daftar('hasil'), luar: daftar('luar'), bahan: daftar('bahan'), selesai: hr ? tgl(new Date(th, bl - 1, hr)) : KOSONG, tempo: tgl(jt)};
        const [n, buat] = DOKUMEN[i]; $('#d-judul').textContent = n; $('#d-isi').textContent = buat({...v, ...bersih}, r);
        akar.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
        /* Tandai isian yang dipakai dokumen ini dengan mencobanya satu per satu. */
        const dipakai = k => buat({...v, ...bersih, [k]: '\u0001'}, {...r, ...({hasil: {hasil: '\u0001'}, luar: {luar: '\u0001'}, bahan: {bahan: '\u0001'}, selesai: {selesai: '\u0001'}, harga: {harga: '\u0001', uangMuka: '\u0001', sisa: '\u0001', telat: '\u0001'}})[k]}).includes('\u0001');
        const kurang = Object.keys(NAMA).filter(k => !(k === 'harga' ? harga : (v[k] || '').trim()) && dipakai(k)).map(k => NAMA[k]);
        $('#d-kurang').innerHTML = kurang.length ? `<strong>Belum diisi:</strong> ${kurang.join(', ')}.` : '<strong>Lengkap.</strong> Baca sekali lagi sebelum mengirim.';
      };
      akar.oninput = e => { const k = e.target.dataset.d; if (!k) return; if (k === 'harga') { const h = Math.min(1e11, +e.target.value.replace(/\D/g, '')); e.target.value = h ? angka(h) : ''; } v[k] = e.target.value; gambar(); };
      akar.onclick = e => {
        const t = e.target;
        if (t.dataset.i) { i = +t.dataset.i; gambar(); }
        else if (t.id === 'd-cetak') {
          const k = document.createElement('pre'); k.id = 'cetak'; k.textContent = $('#d-isi').textContent; document.body.append(k); document.body.classList.add('mencetak');
          const usai = () => { k.remove(); document.body.classList.remove('mencetak'); removeEventListener('afterprint', usai); };
          addEventListener('afterprint', usai); try { print(); } catch { usai(); }
        } else if (t.id === 'd-kosong') {
          if (!yakin) { t.textContent = 'Klik lagi untuk menghapus isian'; yakin = setTimeout(() => { yakin = 0; t.textContent = 'Kosongkan formulir'; }, 4000); return; }
          clearTimeout(yakin); yakin = 0; t.textContent = 'Kosongkan formulir'; v = nol(); isian(); gambar();
        }
      };
      isian(); gambar();
      return () => { clearTimeout(yakin); akar.oninput = akar.onclick = null; };
    },
  });
}
