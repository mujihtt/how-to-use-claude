{
  const rp = x => 'Rp' + angka(Math.round(x));
  const jamnya = x => ({m: x.harga, b: x.biaya, j: x.jam.filter(r => r[2]).reduce((a, r) => a + r[1], 0), t: x.jam.filter(r => !r[2]).reduce((a, r) => a + r[1], 0), a: 0});
  const desimal = x => x.toLocaleString('id-ID', {maximumFractionDigits: 1});
  const satu = (x, i) => { const d = jamnya(x), u = perJam(d), atas = Math.max(...x.jam.map(r => r[1])); return `<article class="contoh" data-c="${i}">
    <section class="pita"><h2>${x.n}</h2><p>${x.untuk}</p><div class="dua" style="margin-top:22px"><div><h3>1. Pesan pertama</h3>${kotakSalin(x.pesan, 'Kirim ke calon klien')}<p class="kecil" style="margin-top:10px">${x.catat}</p></div>
      <div><h3>2. Bahan mentah</h3>${kotak(x.mentah, 'Yang kamu terima')}<h3 style="margin-top:22px">Kalau ditolak</h3><p>“${x.tolak}”</p></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h3>3. Prompt yang sudah diisi</h3>${kotakSalin(x.prompt.replace('{mentah}', x.mentah))}</div><div><h3>4. Hasilnya</h3>${kotak(x.hasil, 'Setelah diperiksa')}</div></div>
      <div class="dua" style="margin-top:26px"><div><span class="vonis tidak">Yang harus kamu tangkap</span><p style="margin-top:8px">${x.salah}</p></div><div><span class="vonis ya">Perbaikannya</span><p style="margin-top:8px">${x.benar}</p></div></div></section>
    <section class="pita"><div class="dua"><div><h3>5. Catatan jam</h3>${x.jam.map(([n, j, k]) => `<div class="b lebar"><span>${n}</span><i style="width:${j / atas * 100}%;${k ? '' : 'background:var(--kuning)'}"></i><b>${desimal(j)} jam</b></div>`).join('')}<p class="kecil">Kuning adalah jam tak terlihat.</p></div>
      <div><h3>6. Yang tersisa</h3><p><span class="angka" style="font-size:clamp(38px,5vw,60px)">${rp(u)}</span></p><p>bersih per jam. Tagihan ${rp(x.harga)}, biaya ${rp(x.biaya)}, total ${desimal(d.j + d.t)} jam.</p><p>${u >= UPAH_JAM * 1.5 ? 'Di atas batas worth it' : 'Di bawah batas worth it'}, yaitu sekitar ${rp(Math.round(UPAH_JAM * 1.5 / 100) * 100)} per jam. Kalau jamnya menjadi dua kali lipat, hasilnya tinggal ${rp(u / 2)}.</p><div class="baris"><button type="button" class="t" data-pakai="${i}">Hitung dengan angkaku</button></div><p style="margin-top:12px"><a href="#${x.l}">Baca bab terkait</a></p></div></div></section></article>`; };
  bab({
    id: 'contoh-sampingan', nama: '5 contoh dikerjakan',
    html: () => pintu('Lima pekerjaan, dari pesan pertama sampai uang yang tersisa', 'Pilih satu. Kamu akan melihat pesan ke klien, bahan yang berantakan, prompt yang sudah diisi, hasilnya, kesalahan yang harus ditangkap, dan catatan jamnya.',
      `<div class="kertas"><h3>Lihat contoh</h3><div class="baris">${CONTOH.map((x, i) => `<button type="button" class="t" data-lihat="${i}" aria-pressed="false">${x.n}</button>`).join('')}</div><p style="margin-top:16px"><strong>Orang, usaha, dan angkanya rekaan.</strong> Hasil dan kesalahannya ditulis penyusun untuk latihan, bukan rekaman jawaban AI. Untuk orang sungguhan, buka <a href="#kisah">Kisah nyata sampingan</a>.</p></div>`) + CONTOH.map(satu).join('') + `
    <section class="pita gelap"><h2>Buat contoh untuk pekerjaanmu sendiri</h2>${kotakSalin(`Saya mau menawarkan (jasa) ke (nama jenis usaha) di dekat rumah.
Yang benar-benar saya lihat di usaha itu: (…)
Harga yang ingin saya uji: Rp(…)

Buat latihan satu pekerjaan dari awal sampai selesai:
1. Pesan pertama, paling banyak 80 kata, hanya memakai hal yang benar-benar saya lihat
2. Contoh bahan berantakan yang mungkin saya terima. Beri label REKAAN
3. Prompt untuk mengolahnya, dengan larangan mengarang
4. Tiga kesalahan yang mungkin dibuat AI, dan cara saya menangkapnya
5. Tabel jam, termasuk menawarkan, perjalanan, revisi, dan menagih
6. Uang bersih per jam

Tanya saya dulu kalau ada data yang kurang.`)}</section>`,
    mulai(akar) {
      let c = ambil('contoh-sampingan', 0); if (!CONTOH[c]) c = 0;
      const gambar = () => {
        simpan('contoh-sampingan', c);
        akar.querySelectorAll('[data-lihat]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.lihat === c));
        akar.querySelectorAll('[data-c]').forEach(e => { e.hidden = +e.dataset.c !== c; });
      };
      akar.onclick = e => {
        const t = e.target.dataset;
        if (t.lihat) { c = +t.lihat; gambar(); } else if (t.pakai) { simpan('sampingan', {...ambil('sampingan', {}), ...jamnya(CONTOH[t.pakai])}); location.hash = 'sampingan'; }
      };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
