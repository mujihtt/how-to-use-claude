{
  const ISI = {k: 'cuci AC Depok', t: 'Cuci AC Depok, Mulai Rp75 Ribu, Datang Hari Ini | Dingin Jaya', d: 'Cuci AC rumah di Depok dan Beji. Rp75 ribu untuk AC sampai 1 PK. Teknisi datang pukul 08.00 sampai 17.00, garansi 7 hari. Lihat foto hasil dan jadwal.', u: 'dinginjaya.example/cuci-ac-depok'};
  const NAMA = {k: 'Kata kunci utama', t: 'Judul', d: 'Ringkasan', u: 'Alamat halaman'};
  const periksa = v => {
    const kt = x => x.toLowerCase().match(/[\p{L}\d]+/gu) || [], j = kt(v.t), u = v.u.split('/').slice(1).join('/'), n = {};
    j.filter(x => x.length > 2).forEach(x => { n[x] = (n[x] || 0) + 1; }); const ulang = Object.keys(n).filter(x => n[x] > 2);
    return [
      [kt(v.k).length > 0 && kt(v.k).every(x => j.includes(x)), 'Judul menyebut hal yang dicari', 'Masukkan kata kuncinya secara wajar ke dalam judul.'],
      [v.t.length >= 20 && v.t.length <= 65, `Panjang judul ${v.t.length} huruf`, 'Usahakan 20 sampai 65 huruf supaya tidak terpotong. Ini pegangan penyusun, bukan batas dari Google.'],
      [!ulang.length, 'Tidak ada kata yang diulang-ulang', `Kata “${ulang.join(', ')}” muncul lebih dari dua kali.`],
      [!/^(home|beranda|untitled|halaman utama)\b/i.test(v.t.trim()) && v.t.trim() !== '', 'Judulnya khusus untuk halaman ini', '“Beranda” tidak memberi tahu apa pun.'],
      [v.d.length >= 70 && v.d.length <= 165, `Panjang ringkasan ${v.d.length} huruf`, 'Usahakan 70 sampai 165 huruf. Google juga bisa memilih kalimat lain dari halamanmu.'],
      [/\d/.test(v.d), 'Ringkasan memuat angka nyata', 'Tambahkan harga, jam, jarak, atau lama pengerjaan.'],
      [u !== '' && !/[A-Z_?=\s]/.test(u), 'Alamat mudah dibaca', 'Pakai huruf kecil dan tanda hubung. Contoh: /cuci-ac-depok.'],
    ];
  };
  const html = v => `<title>${esc(v.t)}</title>\n<meta name="description" content="${esc(v.d).replace(/"/g, '&quot;')}">`;
  bab({
    id: 'seo-halaman', nama: 'Satu halaman yang benar',
    html: () => pintu('Judul dan ringkasan adalah iklan gratismu di Google', 'Ubah isinya dan lihat perkiraan tampilannya. Pemeriksaannya langsung berjalan.',
      `<div class="kertas">${Object.keys(ISI).map(k => `<label for="o-${k}" style="margin-top:8px">${NAMA[k]}</label>${k === 'd' ? `<textarea id="o-d" data-o="d" rows="3" maxlength="400"></textarea>` : `<input type="text" id="o-${k}" data-o="${k}" maxlength="160" autocomplete="off">`}`).join('')}</div>`) + `
    <section class="pita"><div class="dua"><div><h2>Perkiraan tampilan</h2><div style="border:2px solid var(--garis);border-radius:8px;padding:18px;margin-top:14px;overflow-wrap:anywhere"><p class="kecil" id="o-pu"></p><p id="o-pt" style="font-size:21px;line-height:1.3;color:light-dark(#1a0dab,#a9c1ff);margin:4px 0"></p><p id="o-pd" style="font-size:15px"></p></div><div id="o-kode" style="margin-top:18px"></div></div>
      <div><h2 id="o-skor" aria-live="polite"></h2><ul id="o-cek" style="margin-top:14px"></ul>${rujuk('seojudul', 'seocuplik')}</div></div></section>
    <section class="pita lembut"><h2>Judul sebelum dan sesudah</h2><table class="stack"><thead><tr><th>Sebelum</th><th>Sesudah</th><th>Kenapa</th></tr></thead><tbody>${[
      ['Beranda', 'Les Matematika SD di Beji, Rp100 Ribu per Jam | Bu Rina', 'Menyebut siapa, di mana, dan harganya.'],
      ['Jasa Cuci AC Murah, Cuci AC Depok, Service AC Depok Murah', 'Cuci AC Depok, Mulai Rp75 Ribu | Dingin Jaya', 'Pengulangan kata terlihat seperti spam.'],
      ['Tips Memilih Katering', 'Katering 50 Orang di Bekasi: Rincian Biaya dari 3 Acara', 'Ada pengalaman yang tidak dimiliki orang lain.'],
      ['Produk Terbaik Kami', 'Rak Bumbu Kayu Jati 30 cm, Muat 12 Botol', 'Orang mencari barang dan ukurannya.'],
    ].map(r => `<tr><td>${r[0]}</td><td data-l="Sesudah"><strong>${r[1]}</strong></td><td data-l="Kenapa">${r[2]}</td></tr>`).join('')}</tbody></table></section>
    <section class="pita"><h2>Susunan halaman layanan</h2><p>Dipakai di contoh servis AC. Ganti isinya dengan usahamu.</p><div class="dua" style="margin-top:18px"><ol>
      <li><strong>Judul besar:</strong> Cuci AC di Depok, mulai Rp75 ribu</li><li><strong>Jawaban cepat:</strong> harga, daerah, jam, lama pengerjaan</li><li><strong>Tombol:</strong> Cek jadwal lewat WhatsApp</li><li><strong>Tabel harga:</strong> termasuk yang tidak termasuk</li><li><strong>Bukti:</strong> tiga foto kerja sendiri, dengan tanggal dan daerah</li><li><strong>Cara kerja:</strong> empat langkah</li><li><strong>Pertanyaan nyata:</strong> dari chat pelanggan</li><li><strong>Batasnya:</strong> “Kami tidak menerima AC sentral”</li><li><strong>Tautan:</strong> ke halaman AC bocor dan halaman harga</li></ol>
      ${kotakSalin(`<h1>Cuci AC di Depok, mulai Rp75 ribu</h1>
<p>AC sampai 1 PK Rp75 ribu, 1,5 sampai 2 PK Rp95 ribu.
Kami datang ke Depok dan Beji, pukul 08.00 sampai 17.00.
Satu unit selesai sekitar 45 menit.</p>
<a href="https://wa.me/62…">Cek jadwal lewat WhatsApp</a>

<h2>Yang termasuk dan tidak</h2>
<h2>Foto pekerjaan kami</h2>
<img src="cuci-ac-beji-sebelum.jpg"
     alt="Filter AC berdebu sebelum dicuci di rumah pelanggan Beji"
     width="800" height="600">
<h2>Pertanyaan dari pelanggan</h2>
<p>AC-nya masih menetes?
<a href="/ac-bocor-setelah-dicuci">Baca penyebabnya</a>.</p>`, 'Kerangka HTML')}</div></section>
    <section class="pita gelap"><h2>Yang tidak perlu kamu kejar</h2><div class="petak">
      <div><h3>Jumlah kata tertentu</h3><p>Google tidak punya jumlah kata ajaib.</p></div><div><h3>Meta keywords</h3><p>Tidak dipakai Google Search.</p></div><div><h3>Kata kunci di nama domain</h3><p>Pengaruhnya hampir tidak ada untuk peringkat.</p></div><div><h3>Urutan H1, H2, H3 sempurna</h3><p>Baik untuk pembaca layar, bukan penentu peringkat.</p></div></div>${rujuk('seomulai')}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {...ISI, ...ambil('seo-halaman', {})};
      const gambar = () => {
        simpan('seo-halaman', v); const c = periksa(v), ok = c.filter(x => x[0]).length;
        $('#o-pt').textContent = v.t || '(judul kosong)'; $('#o-pd').textContent = v.d; $('#o-pu').textContent = v.u.replace(/\//g, ' › ');
        $('#o-skor').textContent = `${ok} dari ${c.length} sudah baik`; $('#o-cek').innerHTML = c.map(([b, y, t]) => `<li>${b ? esc(y) : `<strong>Perbaiki:</strong> ${esc(t)}`}</li>`).join('');
        $('#o-kode').innerHTML = kotakSalin(html(v), 'Kode untuk bagian head');
      };
      akar.querySelectorAll('[data-o]').forEach(e => { e.value = v[e.dataset.o]; });
      akar.oninput = e => { const k = e.target.dataset.o; if (k) { v[k] = e.target.value; gambar(); } };
      gambar(); return () => { akar.oninput = null; };
    },
  });
}
