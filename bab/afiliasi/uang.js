{
  const ISI = [['harga', 'Harga barang (Rp)', 250000], ['komisi', 'Komisi (%)', 8], ['batas', 'Batas komisi per pesanan (Rp, 0 = tanpa batas)', 10000], ['pesanan', 'Pesanan di dasbor', 60], ['batal', 'Batal dan retur (%)', 15], ['lain', 'Pembeli yang mengambil barang lain (%)', 0], ['biaya', 'Sampel, iklan, kuota (Rp)', 150000], ['jam', 'Jam kerja', 30]];
  const DESIMAL = ['komisi', 'batal', 'lain'], MODE = [['Shopee, tautan biasa', 10000, 0], ['TikTok Shop, tautan dibagikan', 0, 30], ['TikTok Shop, keranjang di video', 0, 0]];
  const rp = x => (Math.round(x) < 0 ? '−Rp' : 'Rp') + angka(Math.abs(Math.round(x)));
  const hitung = v => {
    const penuh = v.harga * v.komisi / 100, atas = x => v.batas ? Math.min(x, v.batas) : x, c = atas(penuh), sah = v.pesanan * (1 - v.batal / 100);
    const layar = v.pesanan * penuh, batas = v.pesanan * (penuh - c), batal = (v.pesanan - sah) * c, lain = sah * v.lain / 100 * (c - atas(penuh / 2));
    return {layar, batas, batal, lain, masuk: layar - batas - batal - lain - v.biaya, satu: v.pesanan ? (layar - batas - batal - lain) / v.pesanan : 0};
  };
  bab({
    id: 'jalur-komisi', nama: 'Komisi yang benar-benar masuk',
    html: () => pintu('Komisi di layar bukan uang di rekening', 'Dua barang dengan persentase komisi yang sama bisa memberi hasil yang jauh berbeda, karena sebagian hilang di jalan. Isi angka 30 harimu.',
      `<div class="kertas"><div class="baris">${MODE.map((x, i) => `<button type="button" class="t" data-mode="${i}" aria-pressed="false">${x[0]}</button>`).join('')}</div><div class="dua" style="gap:10px 22px;margin-top:14px;align-items:end">${ISI.map(([k, j]) => `<div><label for="j-${k}">${j}</label><input type="text" inputmode="${DESIMAL.includes(k) ? 'decimal' : 'numeric'}" id="j-${k}" data-isi="${k}" maxlength="10" autocomplete="off"></div>`).join('')}</div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Dari layar ke rekening</h2><div id="j-batang" style="margin-top:14px"></div></div><div aria-live="polite"><h3>Yang benar-benar masuk</h3><span class="angka" id="j-masuk" style="font-size:clamp(38px,5vw,60px)"></span><p id="j-ket" style="margin-top:10px"></p><p id="j-saran"></p><p class="kecil">Angka awalnya contoh, dan hasilnya sebelum pajak. Lihat persentase komisi dan batasnya di aplikasimu.</p></div></div></section>
    <section class="pita lembut"><h2>Tujuh tempat komisi bocor</h2>
      ${[
        ['Kamu bukan yang terakhir', 'Di TikTok Shop, komisi jatuh ke tautan produk yang terakhir dilihat pembeli. Shopee juga dijelaskan memakai klik terakhir. Kamu bisa meyakinkan orang selama seminggu, lalu orang lain yang dibayar.', 'Buat konten untuk orang yang hampir membeli: ukuran, perbandingan, kekurangan.', ['tautan', 'tidakvalid']],
        ['Waktunya habis', 'Untuk tautan yang dibagikan dari TikTok Shop, hak komisi berlaku 7 hari. Tautannya sendiri mati setelah paling lama 100 hari.', 'Ganti semua tautan lama setiap tiga bulan, termasuk di blog dan keterangan video.', ['tautan']],
        ['Pembeli mengambil barang lain', 'Kalau pembeli membeli rekomendasi lain setelah mengeklik tautanmu, kamu mendapat setengah dari komisi barang itu. Hanya tautan produk yang mendukungnya. Tautan toko, kampanye, dan etalase tidak.', 'Pakai tautan produk kalau ingin ikut mendapat dari belanjaan lain.', ['tautan']],
        ['Terkena batas', 'Komisi tautan biasa Shopee disebut dibatasi Rp10.000 per pesanan. Dengan komisi 8%, barang di atas Rp125.000 tidak menambah uangmu. Komisi XTRA dari penjual disebut tanpa batas.', 'Untuk barang mahal, pilih yang punya Komisi XTRA.', ['batasshopee']],
        ['Batal dan retur', 'Pesanan batal atau dikembalikan tidak dibayar. Barang yang mengecewakan merugikanmu dua kali: komisinya hilang dan penontonmu kapok.', 'Baca 30 ulasan bintang 1 sampai 3 sebelum memilih barang.', ['tidakvalid']],
        ['Dua tarif berbeda', 'Penjual TikTok Shop bisa memasang komisi lain untuk pesanan dari iklan yang memakai videomu. Contoh TikTok: 10% untuk penjualan biasa, 5% dari iklan.', 'Tanyakan kedua tarifnya sebelum mengizinkan videomu dijadikan iklan.', ['duakomisi']],
        ['Pajak', 'Menurut DJP, komisi afiliator perorangan bukan objek PPh 22 0,5%. Komisi tetap kena pajak penghasilan, dan PPh 21 berlaku kalau yang membayar ditunjuk sebagai pemotong. Pengumuman TikTok berbeda, dan penyelesaiannya belum jelas.', 'Simpan bukti potong dan catat komisi yang cair setiap bulan.', ['pajakafi']],
      ].map(([n, k, l, s]) => `<article class="temuan"><h3>${n}</h3><div><p>${k}</p>${rujuk(...s)}</div><p><strong>Lakukan:</strong> ${l}</p></article>`).join('')}
      <p class="kecil" style="margin-top:18px">Keadaan per 28 Desember 2026. Aturan TikTok Shop dibaca di halaman resminya. Halaman resmi Shopee Affiliate tidak terbaca, jadi angkanya dari pihak ketiga.</p></section>
    <section class="pita gelap"><h2>Pilih barang dengan hitungan, bukan perasaan</h2>${kotakSalin(`<barang>
(nama | harga | komisi % | batas komisi | Komisi XTRA % | nilai ulasan | keluhan yang berulang)
</barang>

Program: (Shopee / TikTok Shop). Penonton saya: (…). Jam kerja per konten: (…)

1. Hitung komisi rupiah per pesanan setelah batas komisi. Tampilkan rumusnya
2. Kurangi dengan perkiraan batal dan retur. Tulis bahwa itu perkiraan, dan sebutkan keluhan mana yang mendasarinya
3. Hitung berapa pesanan yang saya butuhkan untuk menutup harga sampel dan jam kerja saya di Rp(…)/jam
4. Beri peringkat. Barang dengan persentase tinggi tetapi rupiah kecil harus ditandai
5. Sebutkan 2 barang yang sebaiknya tidak saya promosikan walau komisinya besar

Jangan memakai tarif atau batas dari ingatanmu. Kalau kosong, tanyakan.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {mode: 0, ...Object.fromEntries(ISI.map(x => [x[0], x[2]])), ...ambil('komisi', {})};
      const isian = () => akar.querySelectorAll('[data-isi]').forEach(e => { e.value = String(v[e.dataset.isi]).replace('.', ','); });
      const gambar = () => {
        simpan('komisi', v); const h = hitung(v), dasar = h.layar || 1, rasio = h.masuk / dasar;
        akar.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.mode === v.mode));
        $('#j-batang').innerHTML = [['Kalau semua dibayar penuh', h.layar], ['Hilang karena batas komisi', -h.batas], ['Hilang karena batal dan retur', -h.batal], ['Hilang karena barang lain', -h.lain], ['Biayamu', -v.biaya], ['Masuk', h.masuk]].map(([n, x]) => `<div class="b lebar"><span>${n}</span><i style="width:${Math.max(1, Math.min(100, Math.abs(x) / dasar * 100))}%;${n === 'Masuk' ? 'background:var(--kuning)' : ''}"></i><b>${rp(x)}</b></div>`).join('');
        $('#j-masuk').textContent = rp(h.masuk);
        $('#j-ket').textContent = !h.layar ? 'Isi harga, komisi, dan jumlah pesanan.' : h.masuk < 0 ? `Kamu rugi. Biayamu belum tertutup oleh komisi.` : `${persen(rasio)} dari angka komisi penuh.${v.jam ? ` Setara ${rp(h.masuk / v.jam)} per jam kerja.` : ''}`;
        const titik = v.batas && v.komisi ? v.batas / v.komisi * 100 : 0;
        $('#j-saran').textContent = !h.layar ? '' : (h.batas > 0 ? `Dengan komisi ${String(v.komisi).replace('.', ',')}%, harga di atas ${rp(titik)} tidak menambah komisimu. ` : '') + (v.biaya && h.satu ? `Butuh ${angka(Math.ceil(v.biaya / h.satu))} pesanan hanya untuk menutup biaya.` : '');
      };
      akar.onclick = e => { const m = e.target.dataset.mode; if (m === undefined) return; v.mode = +m; [, v.batas, v.lain] = MODE[m]; isian(); gambar(); };
      akar.oninput = e => {
        const k = e.target.dataset.isi; if (!k) return;
        v[k] = DESIMAL.includes(k) ? Math.min(k === 'komisi' ? 80 : 100, parseFloat(e.target.value.replace(',', '.').replace(/[^\d.]/g, '')) || 0) : Math.min(1e9, +e.target.value.replace(/\D/g, '')); gambar();
      };
      isian(); gambar();
      return () => { akar.onclick = akar.oninput = null; };
    },
  });
}
