{
  const WAKTU = ['30 menit', '1 jam', '2 jam'], SEMUA = MINGGU.flatMap(m => m.h);
  bab({
    id: 'jalur', nama: 'Jalur 30 hari',
    html: () => pintu('Satu tugas sehari, dari belum punya ide sampai menagih klien', 'Kerjakan yang tampil di sini, lalu centang. Terlewat sehari tidak apa-apa, karena jalurnya menunggu kamu.',
      `<div class="kertas"><h3>Waktuku sehari</h3><div class="baris">${WAKTU.map((w, i) => `<button type="button" class="t" data-w="${i}" aria-pressed="false">${w}</button>`).join('')}</div>
        <button type="button" class="t" id="a-klien" aria-pressed="false" style="margin-top:10px">Sudah ada yang membayar</button>
        <div aria-live="polite" style="margin-top:22px"><div class="b"><span id="a-maju"></span><i id="a-batang"></i><b id="a-persen"></b></div><h2 id="a-judul" style="margin-top:16px;font-size:28px"></h2><p id="a-teks"></p></div>
        <div class="baris" id="a-aksi" style="margin-top:16px"><button type="button" class="t u" id="a-selesai">Sudah selesai</button><a class="m k s" id="a-bab"></a></div></div>`) + `
    ${MINGGU.map((m, i) => `<section class="pita${i % 2 ? ' lembut' : ''}"><h2>${m.n}</h2><p>${m.k}</p><div data-m="${i}" style="margin-top:20px"></div>${i ? `<p class="kecil" data-cek="${i}" style="margin-top:18px"></p>` : ''}</section>`).join('')}
    <section class="pita"><div class="dua"><div><h2>Yang tidak dijanjikan jalur ini</h2><p>Jalur ini tidak menjamin uang masuk dalam 30 hari. Yang bisa kamu pastikan hanya jumlah orang yang dihubungi dan mutu pekerjaanmu.</p><p>Pembagian harinya susunan penyusun, bukan hasil penelitian. Kalau sudah punya klien, langsung centang minggu yang sudah lewat.</p></div>
      <div><h2>Bawa ke catatanmu</h2><p>Salin semua tugas sesuai waktu luangmu, lalu tempel ke kalender atau grup belajar.</p><div class="baris"><button type="button" class="t" id="a-salin">Salin 30 tugas</button><button type="button" class="t" id="a-ulang">Mulai dari awal</button></div></div></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), baris = ambil('jurnal', {baris: []})?.baris || [], bayar = baris.filter(b => b.s === 3).length;
      const awal = () => ({w: 1, k: bayar > 0, c: []}); let d = {...awal(), ...ambil('jalur', {})}, yakin = 0;
      if (!Array.isArray(d.c)) d.c = [];
      const isi = i => { const t = SEMUA[i], lain = !d.k && t[3], pas = s => s.replace(/\{([^}]*)\}/g, (_, x) => x.split('|')[d.w] ?? x.split('|')[1]); return {j: pas(t[lain ? 3 : 0]), t: pas(t[lain ? 4 : 1]), b: t[lain ? 5 : 2]}; };
      const gambar = () => {
        simpan('jalur', d);
        akar.querySelectorAll('[data-w]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === d.w)); $('#a-klien').setAttribute('aria-pressed', d.k);
        const n = d.c.length, lanjut = SEMUA.findIndex((_, i) => !d.c.includes(i)), habis = lanjut < 0, x = habis ? null : isi(lanjut);
        $('#a-maju').textContent = `${n} dari 30 tugas`; $('#a-batang').style.width = Math.max(1, n / 30 * 100) + '%'; $('#a-persen').textContent = persen(n / 30);
        $('#a-judul').textContent = habis ? 'Tiga puluh tugas selesai' : `Hari ${lanjut + 1}: ${x.j}`;
        $('#a-teks').textContent = habis ? 'Baca lagi jurnalmu. Kalau ada yang membayar dua kali, ulangi minggu 2 sampai 4 dengan jenis klien yang sama.' : x.t;
        $('#a-selesai').hidden = habis; const b = habis ? 'jurnal' : x.b; $('#a-bab').href = '#' + b; $('#a-bab').textContent = 'Buka ' + cariBab(b).nama;
        let i = 0;
        MINGGU.forEach((m, g) => { $(`[data-m="${g}"]`).innerHTML = m.h.map(() => { const y = isi(i), c = d.c.includes(i); return `<div class="temuan" style="padding:16px 0"><label style="display:flex;gap:12px;align-items:flex-start;min-height:44px;cursor:pointer"><input type="checkbox" data-c="${i}" ${c ? 'checked' : ''} style="width:24px;height:24px;flex:none;margin:0;accent-color:#d94838"><strong>${++i}. ${y.j}</strong></label><p>${y.t}</p><p><a href="#${y.b}">${cariBab(y.b).nama}</a></p></div>`; }).join(''); });
        const balas = baris.filter(b => b.s > 0).length, catatan = baris.length ? `Di jurnalmu tercatat ${baris.length} orang, ${balas} membalas, dan ${bayar} membayar. ` : 'Jurnalmu masih kosong. ';
        $('[data-cek="1"]').textContent = catatan + (baris.length < 10 ? 'Jangan pindah ke minggu 3 sebelum menghubungi 10 orang.' : bayar ? 'Lanjutkan ke minggu 3.' : 'Sudah cukup untuk belajar dari balasannya. Lanjutkan ke minggu 3 tanpa klien.');
        $('[data-cek="2"]').textContent = d.k ? 'Tugas di atas untuk yang sudah punya klien. Matikan tombol “Sudah ada yang membayar” kalau belum.' : 'Tugas di atas untuk yang belum punya klien. Tekan “Sudah ada yang membayar” di atas kalau sudah.';
        $('[data-cek="3"]').textContent = catatan + (bayar > 1 ? 'Lebih dari satu orang membayar. Itu tanda untuk melanjutkan.' : bayar ? 'Satu pembayaran belum membuktikan pola. Cari yang kedua.' : 'Kalau tetap belum ada yang membayar, ganti idenya. Jangan menambah biaya.');
      };
      akar.onchange = e => { const i = e.target.dataset.c; if (i === undefined) return; d.c = e.target.checked ? [...d.c, +i] : d.c.filter(x => x !== +i); gambar(); $(`[data-c="${i}"]`).focus(); };
      akar.onclick = e => {
        const t = e.target;
        if (t.dataset.w) { d.w = +t.dataset.w; gambar(); }
        else if (t.id === 'a-klien') { d.k = !d.k; gambar(); }
        else if (t.id === 'a-selesai') { const i = SEMUA.findIndex((_, j) => !d.c.includes(j)); if (i >= 0) d.c.push(i); gambar(); }
        else if (t.id === 'a-salin') salinTeks(SEMUA.map((_, i) => { const x = isi(i); return `Hari ${i + 1}: ${x.j}. ${x.t}`; }).join('\n'), t);
        else if (t.id === 'a-ulang') {
          if (!yakin) { t.textContent = 'Klik lagi untuk menghapus centang'; yakin = setTimeout(() => { yakin = 0; t.textContent = 'Mulai dari awal'; }, 4000); return; }
          clearTimeout(yakin); yakin = 0; t.textContent = 'Mulai dari awal'; d = awal(); gambar();
        }
      };
      gambar();
      return () => { clearTimeout(yakin); akar.onclick = akar.onchange = null; };
    },
  });
}
