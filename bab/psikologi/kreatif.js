{
  const LAMA = 120, jam = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
  const baris = t => [...new Set(t.split('\n').map(x => x.trim().toLowerCase()).filter(Boolean))];
  bab({
    id: 'kreatif', nama: 'Menumbuhkan kreativitas',
    html: () => pintu('Kreatif itu otot. Mulai dari sandal jepit', 'Dua menit. Tulis sebanyak mungkin kegunaan lain benda ini. Yang aneh boleh, yang jelek juga boleh.',
      `<div class="kertas"><p class="kecil">Selain gunanya yang biasa, benda ini bisa menjadi apa?</p><h2 id="c-benda" style="margin:2px 0 12px"></h2><label for="c-tulis">Satu baris untuk satu ide</label><textarea id="c-tulis" rows="6" maxlength="3000"></textarea>
        <div class="baris" style="margin-top:12px"><button type="button" class="t u" id="c-mulai">Mulai 2 menit</button><button type="button" class="t" id="c-ganti">Benda lain</button><strong id="c-waktu" role="timer" style="font:600 22px var(--judul)"></strong></div><div id="c-hasil" aria-live="polite" style="margin-top:14px;min-height:96px"></div></div>`) + `
    <section class="pita"><h2>Apa yang menghalangimu?</h2>${barisPilih('g', HALANG_KREATIF.map(r => r[0]), 'Penghalang')}<div class="kotak" aria-live="polite" style="margin-top:18px;min-height:170px"><p id="c-lihat" style="font:600 20px/1.5 var(--judul)"></p><p style="margin-top:14px"><strong>Coba hari ini:</strong> <span id="c-coba"></span></p></div></section>
    <section class="pita lembut"><h2>Tiga anggapan yang perlu diluruskan</h2>${tabelIsi(['Anggapan', 'Yang ditemukan', 'Artinya untukmu'], [
      ['Orang kreatif memakai otak kanan', `Pemindaian lebih dari 1.000 orang tidak menemukan orang yang dominan kanan atau kiri. ${rujuk('kreatifotak')}`, 'Tidak ada otak yang salah untuk mulai.'],
      ['Kreativitas tidak bisa dilatih', `Gabungan 169 studi menemukan pelatihan membantu. Setelah memperhitungkan studi gagal yang jarang terbit, pengaruhnya turun dari sedang menjadi kecil. ${rujuk('kreatiflatih')}`, 'Berlatih berguna, tetapi curigai kursus yang menjanjikan perubahan besar.'],
      ['Ide terbaik muncul lebih dulu', `Orang mengira idenya makin buruk kalau diteruskan. Menurut penilaian orang lain, mutunya tetap atau justru naik. ${rujuk('idenanti')}`, 'Saat terasa habis, tambah lima lagi.']])}</section>
    <section class="pita"><h2>Keadaan yang membantu ide datang</h2><div class="petak">
      <div><h3>Berjalan kaki</h3><p>Dalam percobaan mencari kegunaan lain sebuah benda, 81% peserta mendapat nilai lebih baik saat berjalan. Manfaatnya untuk mengumpulkan ide, bukan untuk mencari satu jawaban yang tepat.</p>${rujuk('kreatifjalan')}</div>
      <div><h3>Bekerja dulu, baru istirahat</h3><p>Gabungan 117 studi menemukan jeda membantu sedikit sampai sedang. Pengaruhnya lebih besar kalau sebelumnya kamu sudah cukup lama mencoba, dan lebih kecil kalau jedanya diisi pekerjaan berat.</p>${rujuk('kreatifjeda')}</div>
      <div><h3>Batas yang secukupnya</h3><p>Sebuah tinjauan menyimpulkan batas yang sedang lebih membantu daripada bebas sama sekali atau terlalu terkekang.</p>${rujuk('kreatifbatas')}</div>
      <div><h3>Membuat sesuatu hari ini</h3><p>Catatan harian 658 orang muda menunjukkan mereka merasa lebih bersemangat sehari setelah lebih kreatif dari biasanya. Ini laporan mereka sendiri.</p>${rujuk('kreatifsehari')}</div></div></section>
    <section class="pita lembut"><h2>Dua minggu latihan, lima menit sehari</h2><p id="c-maju" aria-live="polite"></p><div class="petak" style="margin-top:18px">${LATIH_KREATIF.map(([n, t], i) => `<label style="display:flex;gap:12px;align-items:flex-start;font-weight:400;cursor:pointer"><input type="checkbox" data-l="${i}" style="width:22px;height:22px;flex:none;margin-top:2px;accent-color:#d94838"><span><strong>${i + 1}. ${n}.</strong> ${t}</span></label>`).join('')}</div><p class="kecil" style="margin-top:18px">Urutannya bebas. Tersimpan di browser ini saja.</p></section>
    <section class="pita"><div class="dua"><div><h2>Isi bahannya</h2><p>Ide adalah campuran. Kalau setiap hari kamu melihat hal yang sama, campurannya juga sama.</p><p style="margin-top:12px">Simpan catatan kecil dengan tiga kolom. Sebulan sekali, ambil satu dari setiap kolom dan paksa mereka bertemu.</p></div><div>${tabelIsi(['Kolom', 'Contoh catatan'], [['Yang mengganggu', 'Es batu selalu habis saat jam dua siang'], ['Yang menarik', 'Tukang sayur menulis menu hari ini di gerobaknya'], ['Yang kubisa', 'Menggambar huruf, memasak, memperbaiki kipas']])}<p style="margin-top:16px"><strong>Dipertemukan:</strong> gerobak es dengan papan tulis tangan yang mengumumkan kapan es batunya datang.</p></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Menumbuhkannya pada anak</h2><ul><li>Tanya “ini cerita tentang apa?” sebelum berkata “bagus”.</li><li>Beri bahan, bukan contoh yang harus ditiru.</li><li>Biarkan ia bosan sebentar sebelum memberinya layar.</li><li>Pajang juga yang gagal, lalu tanya apa yang ia pelajari.</li></ul></div><div style="display:grid;gap:14px">${kotak('Kok kucingnya biru? Kucing itu tidak ada yang biru.', 'Menutup')}<div class="kotak" style="background:var(--kuning);color:#2a0d24"><strong>Membuka</strong><pre>Kucingnya biru. Apa yang terjadi sebelum ia menjadi biru?</pre></div></div></div></section>
    <section class="pita"><h2>Prompt: pelatih kreativitas</h2>${kotakSalin(`Latih kreativitasku selama sepuluh menit. Aku yang membuat idenya, bukan kamu.

Bidangku: [pekerjaan atau hobi].
Yang membuatku macet: [takut jelek, kehabisan bahan, atau lainnya].

1. Beri satu tantangan kecil dengan satu batasan yang aneh. Tunggu jawabanku
2. Jangan memuji. Pilih satu jawabanku yang paling tidak biasa, dan katakan apa yang membuatnya berbeda
3. Minta aku membuat tiga versi lagi dari jawaban itu
4. Ulangi dua kali dengan tantangan yang berbeda
5. Terakhir, tanyakan ide mana yang ingin kucoba besok, dan apa langkah lima menitnya

Kalau aku memintamu memberi ide, tanyakan dulu apa yang sudah kupikirkan.`)}</section>
    <section class="pita gelap"><h2>Sudah punya masalah untuk dipecahkan?</h2><p>Lanjutkan ke <a href="#gali-ide">Menggali ide</a>. Kalau ingin menjadikan latihannya rutin, pasang di <a href="#kebiasaan">Kebiasaan yang bertahan</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {g: 0, l: [], b: 0, ...ambil('kreatif', {})}; let detak = 0, sisa = 0;
      const catat = () => simpan('kreatif', d);
      const henti = () => { clearInterval(detak); detak = 0; $('#c-waktu').textContent = ''; $('#c-mulai').textContent = 'Mulai 2 menit'; };
      const benda = () => { henti(); $('#c-benda').textContent = BENDA_KREATIF[d.b][0]; $('#c-tulis').value = ''; $('#c-hasil').textContent = ''; };
      const selesai = () => {
        henti(); const n = baris($('#c-tulis').value).length;
        $('#c-hasil').innerHTML = `<h3>${n ? `${n} ide` : 'Belum ada ide yang ditulis'}</h3><p style="margin-top:6px">${n > 4 ? 'Lihat tiga baris terakhirmu. Biasanya di situ yang biasa sudah habis dan yang tidak biasa mulai muncul.' : n ? 'Awal yang baik. Coba lagi dengan benda yang sama, dan kejar lima ide.' : 'Tulis satu yang paling konyol dulu.'} Contoh lain: ${BENDA_KREATIF[d.b][1].join(', ')}.</p>`;
      };
      const mulai = () => {
        if (detak) return selesai();
        const akhir = Date.now() + LAMA * 1000; $('#c-hasil').textContent = ''; $('#c-mulai').textContent = 'Selesai'; $('#c-waktu').textContent = jam(LAMA); $('#c-tulis').focus();
        detak = setInterval(() => { sisa = Math.max(0, Math.ceil((akhir - Date.now()) / 1000)); $('#c-waktu').textContent = jam(sisa); if (!sisa) selesai(); }, 250);
      };
      const halang = () => { const r = HALANG_KREATIF[d.g] || HALANG_KREATIF[0]; $('#c-lihat').textContent = r[1]; $('#c-coba').textContent = r[2]; tandaiPilih(akar, 'g', d.g); };
      const maju = () => { const n = d.l.length; $('#c-maju').textContent = n === LATIH_KREATIF.length ? 'Selesai semua. Ulangi tiga yang paling kamu hindari.' : `${n} dari ${LATIH_KREATIF.length} latihan selesai.`; };
      akar.onclick = e => { const x = e.target; if (x.id === 'c-mulai') mulai(); if (x.id === 'c-ganti') { d.b = (d.b + 1) % BENDA_KREATIF.length; catat(); benda(); } if (x.dataset.g) { d.g = +x.dataset.g; catat(); halang(); } };
      akar.onchange = e => { const i = e.target.dataset.l; if (i) { d.l = e.target.checked ? [...d.l, +i] : d.l.filter(k => k !== +i); catat(); maju(); } };
      akar.querySelectorAll('[data-l]').forEach(x => { x.checked = d.l.includes(+x.dataset.l); });
      benda(); halang(); maju();
      return () => { clearInterval(detak); akar.onclick = akar.onchange = null; };
    },
  });
}
