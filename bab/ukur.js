{
  const KASUS = ['Kasus biasa', 'Bahan sangat pendek', 'Bahan berantakan', 'Data yang ditanya tidak ada', 'Kasus yang dulu gagal'];
  bab({
    id: 'ukur', nama: 'Uji promptmu',
    html: () => pintu('Satu hasil bagus belum membuktikan promptmu bagus', 'Uji dua versi pada lima kasus yang sama. Tekan tiap kotak: lulus, gagal, atau belum diuji.',
      `<div class="kertas"><table><thead><tr><th>Kasus</th><th style="width:27%">Versi A</th><th style="width:27%">Versi B</th></tr></thead><tbody id="u-t"></tbody></table><p id="u-h" aria-live="polite" style="margin:14px 0;font-weight:600"></p><button type="button" class="t" id="u-r">Kosongkan</button></div>`) + `
    <section class="pita"><h2>Cara menguji dalam 20 menit</h2><ol class="alir">
      <li><h3>Tulis syarat lulus</h3><p>Spesifik dan bisa dihitung. “Semua angka sama dengan sumber”, bukan “akurat”.</p></li>
      <li><h3>Kumpulkan lima kasus</h3><p>Pakai bahan nyata. Masukkan yang aneh, karena di situlah prompt rusak.</p></li>
      <li><h3>Jalankan terpisah</h3><p>Satu obrolan baru untuk tiap kasus, supaya hasil sebelumnya tidak memengaruhi.</p></li>
      <li><h3>Ubah satu hal</h3><p>Kalau mengubah tiga hal sekaligus, kamu tidak tahu mana yang menolong.</p></li>
      <li><h3>Simpan kasusnya</h3><p>Uji ulang ketika prompt atau modelnya berganti.</p></li></ol></section>
    <section class="pita lembut"><h2>Syarat kabur menjadi syarat yang bisa diuji</h2>
      ${[['Ringkasannya bagus', 'Memuat keputusan, tenggat, dan penanggung jawab. Paling banyak 120 kata. Tidak ada fakta di luar dokumen.'], ['Nadanya ramah', 'Menyapa dengan nama, tidak menyalahkan pelanggan, dan memberi satu langkah berikutnya.'], ['Klasifikasinya akurat', 'Sama dengan label manusia pada minimal 45 dari 50 pesan, dan tidak satu pun keluhan mendesak terlewat.'], ['Kodenya benar', 'Semua tes lulus, termasuk masukan kosong dan data ganda.']]
        .map(([a, b]) => `<div class="teknik" style="padding:16px 0"><p>${a}</p><p><strong>${b}</strong></p></div>`).join('')}</section>
    <section class="pita"><h2>Minta AI menjadi juri</h2><div class="dua">${kotakSalin(`<syarat>
1. Semua angka ada di dokumen sumber
2. Paling banyak 120 kata
3. Menyebut tenggat dan penanggung jawab
</syarat>

<sumber>(…)</sumber>
<hasil>(…)</hasil>

Nilai hasil terhadap tiap syarat. Untuk masing-masing: kutip buktinya dulu, lalu tulis LULUS atau GAGAL.
Jangan memberi nilai keseluruhan dan jangan memperbaiki hasilnya.`)}
      <div><ul><li>Pakai obrolan baru, atau model yang berbeda dari penulisnya.</li><li>Jawaban lulus atau gagal lebih mudah dipercaya daripada nilai 1 sampai 10.</li><li>Cocokkan dulu dengan penilaianmu pada sepuluh contoh. Kalau sering berbeda, perjelas syaratnya.</li><li>Untuk pemakaian besar, perbanyak kasus. Banyak contoh yang dinilai otomatis lebih berguna daripada segelintir yang dinilai sempurna.</li></ul><p>${rujuk('uji')}</p></div></div></section>
    <section class="pita gelap"><h2>Jaring pengaman untuk fakta</h2><div class="petak"><div><h3>Izinkan tidak tahu</h3><p>Tulis dengan jelas bahwa “tidak ada datanya” adalah jawaban yang baik.</p></div><div><h3>Kutip dulu</h3><p>Untuk dokumen panjang, minta kutipan persis sebelum analisis.</p></div><div><h3>Tarik klaimnya</h3><p>Klaim tanpa kutipan pendukung harus dihapus.</p></div><div><h3>Jalankan beberapa kali</h3><p>Jawaban yang berubah-ubah adalah tanda ia sedang menebak.</p></div></div><p style="margin-top:22px">Semua ini mengurangi kekeliruan, tidak menghapusnya.</p><p>${rujuk('halu')}</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), AWAL = {a: [1, 1, 2, 2, 2], b: [1, 1, 1, 1, 2]}, N = ['Belum', 'Lulus', 'Gagal'];
      let d = ambil('ukur', AWAL);
      const gambar = () => {
        $('#u-t').innerHTML = KASUS.map((k, i) => `<tr><td>${k}</td>${['a', 'b'].map(v => `<td><button type="button" class="t" data-v="${v}" data-k="${i}" aria-label="${k}, versi ${v.toUpperCase()}: ${N[d[v][i]]}" style="width:100%;padding:8px 4px;${d[v][i] === 1 ? 'background:var(--kuning);color:#2a0d24;border-color:#2a0d24' : d[v][i] === 2 ? 'background:#2a0d24;color:#fff;border-color:currentColor' : ''}">${N[d[v][i]]}</button></td>`).join('')}</tr>`).join('');
        const n = v => d[v].filter(x => x === 1).length, sisa = [...d.a, ...d.b].filter(x => !x).length;
        $('#u-h').textContent = sisa ? `Masih ${sisa} kotak yang belum diuji.` : n('a') === n('b') ? `Seri, ${n('a')} dari 5. Tambah kasus yang lebih sulit.` : `Versi ${n('a') > n('b') ? 'A' : 'B'} unggul, ${Math.max(n('a'), n('b'))} berbanding ${Math.min(n('a'), n('b'))}. ${Math.max(n('a'), n('b')) < 5 ? 'Perbaiki kasus yang masih gagal.' : 'Tambah kasus baru yang lebih sulit.'}`;
        simpan('ukur', d);
      };
      akar.onclick = e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.id === 'u-r') { d = {a: [0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0]}; gambar(); }
        else if (t.dataset.v) { const {v, k} = t.dataset; d[v][k] = (d[v][k] + 1) % 3; gambar(); $(`[data-v="${v}"][data-k="${k}"]`).focus(); }
      };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
