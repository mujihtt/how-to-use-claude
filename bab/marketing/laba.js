{
  const TEMPAT = ['Shopee', 'TikTok Shop', 'Langsung lewat chat'], BATAS = 60000;
  /* [nama, admin Shopee %, komisi dinamis TikTok %]. Komisi dinamis dari halaman resmi, 16 September 2026. */
  const JENIS = [['Makanan dan minuman', 10, 6.5], ['Pakaian', 10, 8], ['Kecantikan', 10, 7], ['Ponsel dan elektronik', 9, 3], ['Perlengkapan rumah', 10, 8]];
  const BAWAAN = (t, j) => [[JENIS[j][1], 9.5, 1250], [10, JENIS[j][2], 3250], [0, 0, 0]][t];
  const ISI = [['harga', 'Harga jual', 100000], ['diskon', 'Diskon yang kamu tanggung', 0], ['modal', 'Modal dan kemasan', 55000], ['iklan', 'Iklan atau komisi afiliator per pesanan', 5000]];
  const TARIF = [['admin', 'Biaya admin atau komisi (%)'], ['program', 'Program tambahan (%)'], ['tetap', 'Biaya tetap per pesanan (Rp)']];
  const rp = x => (x < 0 ? '−Rp' : 'Rp') + angka(Math.abs(Math.round(x)));
  const hitung = v => {
    const n = Math.max(0, v.harga - v.diskon), admin = n * v.admin / 100, program = Math.min(n * v.program / 100, BATAS), pajak = v.pajak ? n * .005 : 0;
    return {n, admin, program, pajak, laba: n - v.modal - admin - program - v.tetap - v.iklan - pajak};
  };
  /* Harga bersih supaya laba mencapai bagian r. Program dibatasi Rp60.000, jadi dicoba dua cara. */
  const hargaAman = (v, r) => {
    const biaya = v.modal + v.tetap + v.iklan, sisa = 1 - v.admin / 100 - (v.pajak ? .005 : 0) - r, a = biaya / (sisa - v.program / 100);
    const n = sisa - v.program / 100 > 0 && a * v.program / 100 <= BATAS ? a : sisa > 0 ? (biaya + BATAS) / sisa : 0;
    return n ? Math.ceil((n + v.diskon) / 500) * 500 : 0;
  };
  bab({
    id: 'laba-bersih', nama: 'Laba setelah potongan',
    html: () => pintu('Laku seratus, tetapi berapa yang benar-benar masuk?', 'Hitung satu pesanan sampai rupiah terakhir. Tarif awalnya perkiraan untuk penjual biasa, bukan toko Mall. Ganti dengan angka di pusat penjualmu.',
      `<div class="kertas"><div class="baris">${TEMPAT.map((x, i) => `<button type="button" class="t" data-tempat="${i}" aria-pressed="false">${x}</button>`).join('')}</div>
        <label for="l-jenis" style="display:block;margin-top:14px">Jenis barang</label><select id="l-jenis" style="width:100%">${JENIS.map((x, i) => `<option value="${i}">${x[0]}</option>`).join('')}</select>
        <div class="dua" style="gap:10px 22px;margin-top:12px">${[...ISI, ...TARIF].map(([k, j]) => `<div><label for="l-${k}">${j}</label><input type="text" inputmode="${k === 'admin' || k === 'program' ? 'decimal' : 'numeric'}" id="l-${k}" data-l="${k}" maxlength="10" autocomplete="off"></div>`).join('')}</div>
        <label style="display:flex;gap:12px;align-items:center;min-height:44px;margin-top:10px;cursor:pointer"><input type="checkbox" id="l-pajak" style="width:24px;height:24px;flex:none;margin:0;accent-color:#d94838"><span>Pajak 0,5% dipungut marketplace</span></label></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Ke mana uangnya pergi</h2><div id="l-batang" style="margin-top:14px"></div></div><div aria-live="polite"><h3>Laba per pesanan</h3><span class="angka" id="l-laba" style="font-size:clamp(38px,5vw,60px)"></span><p id="l-vonis" style="margin-top:10px"></p><h3 style="margin-top:20px">Barang yang sama di tempat lain</h3><div id="l-banding"></div><p class="kecil">Memakai tarif awal tiap tempat. Penjualan lewat chat tidak punya potongan, tetapi kamu sendiri yang harus mendatangkan pembelinya.</p></div></div></section>
    <section class="pita lembut"><h2>Tarif yang berubah menjelang akhir 2026</h2>
      ${[
        ['Shopee', 'Biaya admin penjual biasa disebut 2,5% sampai 10%, ditambah Rp1.250 per pesanan. Dua sumber yang dibaca berbeda soal tarif pakaian. Program Gratis Ongkir XTRA naik per 1 Desember 2026 menjadi 1,5% sampai 11%, paling banyak Rp60.000 per barang ukuran biasa. Kalkulator di atas memulai dari 9,5%.', 'Program itu pilihan. Bandingkan 30 hari dengan dan tanpa program. Biayanya tetap dipotong walau pembeli tidak memakai voucernya.', ['adminshopee', 'adminshopee2', 'xtra', 'xtra2']],
        ['TikTok Shop', 'Ada dua komisi sekaligus: komisi platform 2,5% sampai 10,2%, dan komisi dinamis 3% sampai 8% untuk jenis barang di kalkulator ini. Batas komisi dinamis Rp60.000 per barang. Tambahkan Rp1.250 per pesanan dan biaya logistik Rp540 sampai Rp5.060. Kalkulator memakai perkiraan logistik Rp2.000.', 'Hitung retur sebagai rugi. Setelah barang diterima, komisi dinamis tidak dikembalikan walau pembeli mengembalikan barangnya.', ['dinamis', 'biayatiktok']],
        ['Pajak marketplace', 'Sejak Oktober 2026, Shopee, Tokopedia, Blibli, dan Lazada ditunjuk memungut 0,5% dari omzet. Penjual perorangan dengan omzet sampai Rp500 juta setahun tidak dipungut kalau sudah menyerahkan surat pernyataan.', 'Kirim surat itu lewat akun penjualmu. Omzet dihitung dari semua toko, termasuk yang offline. Begitu lewat Rp500 juta, sampaikan pernyataan baru paling lambat akhir bulan itu.', ['pphmulai', 'pphsyarat', 'pphtanya']],
        ['Iklan Meta', 'Tagihannya ditambah PPN yang setara 11% dari nilai iklan. Uang Rp1 juta menjadi iklan sekitar Rp900 ribu.', 'Masukkan pajaknya saat menghitung biaya per pembeli.', ['ppniklan']],
        ['Bayar di tempat', 'Dalam survei APJII 2026, 68,2% responden memakai COD untuk belanja online. Menurut survei penyedia pembayaran, 51% pernah batal karena cara bayar yang diinginkan tidak ada.', 'Sediakan COD, tetapi catat paket yang ditolak dan ongkirnya. Data nasional tentang penolakan COD tidak ditemukan, jadi angkamu sendiri yang menentukan.', ['cod', 'bataldibayar']],
      ].map(([n, k, l, s]) => `<article class="temuan"><h3>${n}</h3><div><p>${k}</p>${rujuk(...s)}</div><p><strong>Lakukan:</strong> ${l}</p></article>`).join('')}
      <p class="kecil" style="margin-top:18px">Keadaan per 28 Desember 2026. Halaman resmi tarif Shopee tidak terbaca saat menyusun, jadi angkanya berasal dari pihak ketiga. Ini hitungan umum, bukan nasihat pajak.</p></section>
    <section class="pita gelap"><h2>Cari barang yang diam-diam rugi</h2>${kotakSalin(`<penjualan>
(tempel laporan 30 hari: barang | jumlah | harga | diskon | potongan platform | ongkir ditanggung | retur)
</penjualan>
<modal>
(barang | modal | kemasan)
</modal>

1. Hitung laba bersih per barang setelah semua potongan dan retur. Tampilkan rumusnya
2. Urutkan dari yang paling rugi. Pisahkan “laku tetapi rugi” dan “jarang laku tetapi untung”
3. Untuk tiap barang yang rugi, bandingkan tiga pilihan: naikkan harga, jadikan paket, atau hentikan. Hitung dampaknya
4. Tandai data yang hilang. Jangan mengisi tarif dari ingatanmu, tanyakan kepada saya

Tutup dengan satu keputusan untuk minggu ini.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {tempat: 0, jenis: 0, pajak: false, ...Object.fromEntries(ISI.map(x => [x[0], x[2]])), ...ambil('laba', {})};
      const tarif = () => { [v.admin, v.program, v.tetap] = BAWAAN(v.tempat, v.jenis); if (v.tempat === 2) v.pajak = false; };
      const isian = () => { akar.querySelectorAll('[data-l]').forEach(e => { e.value = String(v[e.dataset.l]).replace('.', ','); }); $('#l-jenis').value = v.jenis; $('#l-pajak').checked = v.pajak; };
      const gambar = () => {
        simpan('laba', v); const h = hitung(v), r = h.n ? h.laba / h.n : 0, aman = hargaAman(v, .2);
        akar.querySelectorAll('[data-tempat]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.tempat === v.tempat)); $('#l-pajak').disabled = v.tempat === 2;
        $('#l-batang').innerHTML = [['Modal', v.modal], ['Admin atau komisi', h.admin], ['Program', h.program], ['Biaya tetap', v.tetap], ['Iklan atau afiliator', v.iklan], ['Pajak', h.pajak], ['Laba', h.laba]].map(([n, x]) => `<div class="b lebar"><span>${n}</span><i style="width:${h.n ? Math.max(1, Math.min(100, x / h.n * 100)) : 1}%;${n === 'Laba' ? 'background:var(--kuning)' : ''}"></i><b>${rp(x)}</b></div>`).join('');
        $('#l-laba').textContent = rp(h.laba);
        $('#l-vonis').textContent = !h.n ? 'Isi harga jual yang lebih besar daripada diskonnya.' : `${h.laba < 0 ? 'Setiap pesanan membuatmu rugi.' : `Itu ${persen(r)} dari uang yang dibayar pembeli.`} ${aman ? r >= .2 ? 'Sudah di atas 20%, pegangan penyusun untuk menutup retur dan waktumu.' : `Supaya laba mencapai 20%, harga jualnya sekitar ${rp(aman)}.` : 'Dengan potongan sebesar ini, laba 20% tidak bisa dicapai dengan menaikkan harga.'}`;
        $('#l-banding').innerHTML = TEMPAT.map((n, t) => { const [admin, program, tetap] = BAWAAN(t, v.jenis); return t === v.tempat ? '' : `<p><strong>${n}:</strong> laba ${rp(hitung({...v, admin, program, tetap, pajak: t < 2 && v.pajak}).laba)}</p>`; }).join('');
      };
      akar.onclick = e => { const t = e.target.dataset.tempat; if (t === undefined) return; v.tempat = +t; tarif(); isian(); gambar(); };
      akar.onchange = e => { if (e.target.id === 'l-jenis') { v.jenis = +e.target.value; tarif(); isian(); gambar(); } else if (e.target.id === 'l-pajak') { v.pajak = e.target.checked; gambar(); } };
      akar.oninput = e => {
        const k = e.target.dataset.l; if (!k) return; const p = k === 'admin' || k === 'program';
        v[k] = p ? Math.min(60, parseFloat(e.target.value.replace(',', '.').replace(/[^\d.]/g, '')) || 0) : Math.min(1e9, +e.target.value.replace(/\D/g, '')); gambar();
      };
      if (v.admin === undefined) tarif();
      isian(); gambar();
      return () => { akar.onclick = akar.onchange = akar.oninput = null; };
    },
  });
}
