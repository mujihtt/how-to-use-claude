{
  /* Peluang B lebih baik dari A: dua sebaran Beta dengan awal seragam, dihitung persis (rumus Evan Miller). */
  const lg = x => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, .001208650973866179, -.000005395239384953]; let s = 1.000000000190015, y = x; for (const k of c) s += k / ++y; const t = x + 5.5; return Math.log(2.5066282746310005 * s / x) - (t - (x + .5) * Math.log(t)); };
  const lb = (a, b) => lg(a) + lg(b) - lg(a + b);
  /* Untuk angka besar dipakai pendekatan normal supaya halaman tidak berat. */
  const normal = (la, ta, l2, tb) => { const a = ta / la, b = tb / l2, z = (b - a) / Math.sqrt(a * (1 - a) / la + b * (1 - b) / l2 || 1e-12), t = 1 / (1 + .2316419 * Math.abs(z)), e = .3989423 * Math.exp(-z * z / 2) * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - e : e; };
  const peluang = (la, ta, lb_, tb) => { if (ta + tb > 3000) return normal(la, ta, lb_, tb); const a1 = ta + 1, b1 = la - ta + 1, a2 = tb + 1, b2 = lb_ - tb + 1; let s = 0; for (let i = 0; i < a2; i++) s += Math.exp(lb(a1 + i, b1 + b2) - Math.log(b2 + i) - lb(1 + i, b2) - lb(a1, b1)); return Math.min(1, Math.max(0, s)); };
  const des = x => x.toLocaleString('id-ID', {maximumFractionDigits: 1});
  bab({
    id: 'uji-promosi', nama: 'Uji dua versi',
    html: () => pintu('Versi mana yang benar-benar lebih baik?', 'Masukkan angka dari dua promosi. Kalkulator ini memberi tahu apakah selisihnya bisa dipercaya atau mungkin hanya kebetulan.',
      `<div class="kertas"><div class="dua" style="gap:16px 24px">${['A', 'B'].map((n, i) => `<div><h3>Versi ${n}</h3>${[['l', 'Yang melihat', [800, 820][i]], ['t', 'Yang bertanya', [12, 21][i]]].map(([k, j, v]) => `<label for="u-${k}${i}" style="display:block;margin-top:8px">${j}</label><input type="text" inputmode="numeric" id="u-${k}${i}" data-u maxlength="9" value="${v}">`).join('')}</div>`).join('')}</div>
        <div aria-live="polite" style="margin-top:20px"><div id="u-batang"></div><h2 id="u-vonis" style="font-size:28px;margin-top:14px"></h2><p id="u-ket"></p></div></div>`) + `
    <section class="pita"><h2>Uji yang besar pengaruhnya dulu</h2><p>Urutan ini penilaian penyusun. Mengganti warna tombol jarang menyelamatkan tawaran yang tidak dibutuhkan.</p><ol class="alir" style="margin-top:20px">
      <li><h3>1. Orangnya</h3><p>Pesan yang sama untuk dua kelompok pembeli.</p></li><li><h3>2. Tawarannya</h3><p>Paket kecil melawan paket lengkap.</p></li><li><h3>3. Pembukanya</h3><p>Masalah melawan bukti.</p></li><li><h3>4. Buktinya</h3><p>Foto pemakaian melawan angka.</p></li><li><h3>5. Langkahnya</h3><p>“Kirim ukuranmu” melawan “pesan sekarang”.</p></li><li><h3>6. Waktunya</h3><p>Jam istirahat melawan malam hari.</p></li></ol></section>
    <section class="pita lembut"><div class="dua"><div><h2>Supaya ujinya adil</h2><ul><li>Ubah satu hal saja.</li><li>Jalankan di hari dan jam yang mirip.</li><li>Tentukan tanggal berhenti sebelum mulai. Jangan berhenti begitu versi favoritmu unggul.</li><li>Hitung pertanyaan atau pembeli, bukan suka.</li><li>Kalau hasilnya imbang, pilih yang lebih murah dibuat.</li></ul></div>
      <div><h2>Kalau memakai iklan Rp300 ribu</h2><p>Tagihan iklan Meta ditambah PPN setara 11%, jadi yang benar-benar menjadi iklan sekitar Rp270 ribu. Misalnya satu klik Rp1.500, itu 180 klik. Kalau 5% bertanya, ada 9 chat. Kalau dua orang membeli, biaya per pembelinya Rp150 ribu.</p><p>Angka ini contoh, bukan perkiraan. Anggaran sekecil itu cukup untuk menemukan masalah besar, tetapi tidak cukup untuk membedakan dua versi yang mirip. Cek labamu di <a href="#bocor">Cari bocornya</a> sebelum menambah uang.</p>${rujuk('ppniklan')}</div></div></section>
    <section class="pita"><h2>Rutinitas satu jam seminggu</h2><table class="stack"><thead><tr><th>Menit</th><th>Kerjakan</th><th>Hasilnya</th></tr></thead><tbody>${[['0 sampai 10', 'Catat empat angka: dilihat, bertanya, membayar, membeli lagi', 'Satu baris baru di spreadsheet'], ['10 sampai 20', 'Baca lima chat yang tidak jadi', 'Satu keberatan yang paling sering'], ['20 sampai 45', 'Buat dua promosi yang menjawab keberatan itu', 'Versi A dan B'], ['45 sampai 55', 'Jadwalkan, dan siapkan balasan chat-nya', 'Promosi siap tayang'], ['55 sampai 60', 'Tulis satu kalimat: apa yang dipelajari minggu ini', 'Catatan yang tidak akan terulang salahnya']].map(r => `<tr>${r.map((x, i) => `<td data-l="${['Menit', 'Kerjakan', 'Hasilnya'][i]}">${i ? x : `<strong>${x}</strong>`}</td>`).join('')}</tr>`).join('')}</tbody></table></section>
    <section class="pita gelap"><h2>Minta AI membaca catatan sebulan</h2>${kotakSalin(`<catatan>
(minggu | dilihat | bertanya | membayar | membeli lagi | biaya | yang diubah)
</catatan>

1. Hitung persentase tiap tahap per minggu. Tampilkan rumusnya
2. Tunjuk tahap yang paling bocor dan sejak kapan
3. Sebutkan perubahan yang mungkin berpengaruh, dan kejadian lain yang bisa menjelaskan hasilnya: libur, gajian, cuaca, stok
4. Katakan dengan jelas kalau jumlahnya terlalu kecil untuk disimpulkan
5. Usulkan satu uji untuk minggu depan: apa yang diubah, apa yang tetap, tanggal berhenti, dan angka lulusnya

Jangan membuat grafik atau kesimpulan dari kurang dari 4 minggu data tanpa memperingatkan saya.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), baca = id => +$(id).value.replace(/\D/g, '');
      const gambar = () => {
        const [la, ta, l2, tb] = ['#u-l0', '#u-t0', '#u-l1', '#u-t1'].map(baca), tulis = (v, k) => { $('#u-vonis').textContent = v; $('#u-ket').textContent = k; };
        if (!la || !l2 || ta > la || tb > l2) { $('#u-batang').innerHTML = ''; tulis('Angkanya belum pas', 'Yang bertanya tidak boleh lebih banyak daripada yang melihat, dan yang melihat tidak boleh nol.'); return; }
        const ra = ta / la, rb = tb / l2, maks = Math.max(ra, rb, 1e-9);
        $('#u-batang').innerHTML = [['Versi A', ra], ['Versi B', rb]].map(([n, r]) => `<div class="b"><span>${n}</span><i style="width:${Math.max(1, r / maks * 100)}%;${r === maks && ra !== rb ? 'background:var(--kuning)' : ''}"></i><b>${(r * 100).toLocaleString('id-ID', {maximumFractionDigits: 2})}%</b></div>`).join('');
        const pb = peluang(la, ta, l2, tb), unggul = pb >= .5 ? 'B' : 'A', p = Math.max(pb, 1 - pb), peluangnya = ra === rb ? 'Persentasenya sama di data ini.' : `Peluang versi ${unggul} memang lebih baik ${p > .99 ? 'lebih dari 99' : 'sekitar ' + des(p * 100)}%.`;
        if (ta + tb < 10) { tulis('Terlalu sedikit untuk dinilai', `Baru ${ta + tb} orang yang bertanya. Kumpulkan sedikitnya 10, dan lebih banyak lebih baik.`); return; }
        if (p >= .95) { tulis(`Versi ${unggul} lebih baik`, peluangnya + ' Pakai versi ini, lalu uji hal berikutnya.'); return; }
        let m = 1; while (ra !== rb && m < 60) { m *= 1.15; const q = peluang(Math.round(la * m), Math.round(ta * m), Math.round(l2 * m), Math.round(tb * m)); if (Math.max(q, 1 - q) >= .95) break; }
        const perlu = ra === rb || m >= 60 || Math.max(la, l2) * m > 1e6 ? 'Selisihnya terlalu kecil untuk dikejar. Uji hal yang lebih besar.' : `Kalau selisihnya tetap, kamu butuh kira-kira ${angka(Math.ceil(Math.max(la, l2) * m / 100) * 100)} penonton per versi untuk cukup yakin.`;
        tulis(p >= .8 ? `Condong ke versi ${unggul}, belum pasti` : 'Belum bisa dibedakan', peluangnya + ' ' + perlu);
      };
      akar.oninput = e => { if (e.target.dataset.u === undefined) return; const a = +e.target.value.replace(/\D/g, ''); e.target.value = e.target.value ? String(Math.min(a, 1e6)) : ''; gambar(); };
      gambar();
      return () => { akar.oninput = null; };
    },
  });
}
