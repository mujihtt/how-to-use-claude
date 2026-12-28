{
  const PERIKSA_IDE = ['Ada seseorang yang menginginkan sesuatu', 'Ada yang menghalangi atau tidak sesuai dugaan', 'Aku bisa menyebut satu benda, bunyi, atau ucapan persis', 'Ada yang berbeda di akhir, sekecil apa pun', 'Aku masih memikirkannya sampai sekarang'];
  const PUTUSAN = n => n >= 4 ? ['Ceritakan', 'Bahannya cukup. Susun menjadi <a href="#cerita-mulai">empat kalimat</a> hari ini juga.'] : n >= 2 ? ['Gali dulu', 'Ada sesuatu di sini, tetapi belum lengkap. Pilih satu kotak yang kosong, lalu cari jawabannya.'] : ['Simpan sebagai bahan', 'Mungkin ini satu detail untuk cerita lain. Catat, lalu lanjut ke ide berikutnya.'];
  bab({
    id: 'cerita-ide', nama: 'Mendapatkan ide cerita',
    html: () => pintu('Ide tidak perlu ditunggu. Pancing dengan pertanyaan', 'Pilih satu sumber, baca pertanyaannya, lalu tulis jawaban pertama yang muncul.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Sumber ide">${JALUR_IDE.map(([n], i) => `<button type="button" class="t" data-j="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div><p class="kecil" id="i-ket" style="margin-top:14px"></p><p id="i-tanya" aria-live="polite" style="font:600 23px/1.4 var(--judul);margin-top:4px;min-height:98px"></p>
        <label for="i-tulis">Jawabanmu, satu kalimat</label><input type="text" id="i-tulis" maxlength="300" autocomplete="off"><div class="baris" style="margin-top:14px"><button type="button" class="t u" id="i-simpan">Simpan ke bank cerita</button><button type="button" class="t" id="i-lain">Pertanyaan lain</button></div><p class="kecil" id="i-info" aria-live="polite" style="margin-top:10px;min-height:24px"></p></div>`) + `
    <section class="pita"><h2>Enam tempat ide bersembunyi</h2><p class="kecil">Catatan mentahnya dulu, lalu ceritanya. Semuanya rekaan.</p>${SARANG_IDE.map(([n, c, a, b]) => `<div class="temuan"><div><h3>${n}</h3><p>${c}</p></div><p><strong>Catatan:</strong> ${a}</p><p><strong>Cerita:</strong> ${b}</p></div>`).join('')}</section>
    <section class="pita lembut"><h2>Ubah satu hal dari kejadian biasa</h2><p>Untuk cerita khayalan, kamu tidak perlu dunia baru. Ambil kejadian biasa, lalu ganti satu hal.</p><div class="dua" style="margin-top:20px"><div><h3>Kejadian biasa</h3><div style="display:grid;gap:10px;margin-top:8px">${UBAH_IDE.map(([n], i) => `<button type="button" class="t" data-u="${i}" style="text-align:left;width:100%"><span>${n}</span></button>`).join('')}</div></div>
      <div class="kertas" style="box-shadow:none"><p class="kecil">Bagaimana kalau...</p><p id="i-ubah" aria-live="polite" style="font:600 23px/1.4 var(--judul);min-height:98px"></p><button type="button" class="t u" id="i-ganti">Ubah hal lain</button></div></div></section>
    <section class="pita"><div class="dua"><div><h2>Layak diceritakan?</h2><p>Pikirkan satu idemu, lalu centang yang cocok.</p><div style="display:grid;gap:10px;margin-top:16px">${PERIKSA_IDE.map((t, i) => `<label style="display:flex;gap:10px;align-items:flex-start;font-weight:400"><input type="checkbox" data-c="${i}" style="margin-top:5px;flex:none"><span>${t}</span></label>`).join('')}</div></div>
      <div class="kotak baik" aria-live="polite"><strong id="i-nilai"></strong><h3 id="i-putus" style="margin-top:6px"></h3><p id="i-saran"></p></div></div>
      <p class="kecil" style="margin-top:20px">Ini pegangan penyusun. Satu hal yang tidak boleh ditawar: kalau idenya membuka rahasia orang lain, minta izin atau ubah sampai ia tidak bisa dikenali.</p></section>
    <section class="pita lembut"><h2>Satu baris setiap malam</h2><div class="dua"><div><p>Pencerita Matthew Dicks menutup hari dengan satu pertanyaan: kalau harus bercerita tentang hari ini, apa ceritanya? Ia mencatatnya dalam satu atau dua kalimat, termasuk saat harinya terasa membosankan.</p>${rujuk('idecatat')}<p style="margin-top:14px">Kalau bingung mengisinya, lengkapi kalimat ini:</p><p style="font:600 23px/1.4 var(--judul)">Hari ini kukira ..., ternyata ...</p></div>
      <div class="kertas" style="box-shadow:none"><h3>Contoh satu minggu</h3><ul style="margin-top:8px"><li>Kukira listriknya mati. Ternyata cuma aku yang belum bayar.</li><li>Bapak bertanya dua kali kapan aku pulang.</li><li>Kucing warung pindah ke warung sebelah.</li><li>Tidak ada apa-apa. Hujan seharian.</li><li>Kukira ia marah. Ternyata sakit gigi.</li><li>Menemukan tulisan tanganku umur sembilan tahun.</li><li>Ojeknya tahu lagu yang kusenandungkan.</li></ul></div></div></section>
    <section class="pita"><h2>Apa kata penelitian</h2>${[['Yang biasa jadi menarik', 'Orang menaksir terlalu rendah seberapa menarik kejadian lama saat ditemukan lagi. Mereka juga terlalu yakin akan mengingat kejadian sehari-hari.', 'Catat walaupun terasa sepele. Nilainya baru terlihat nanti.', 'idebiasa'], ['Jangan berhenti di awal', 'Orang mengira idenya makin buruk kalau terus dicari. Saat ide mereka dinilai orang lain, mutunya tetap atau justru naik.', 'Tulis sepuluh ide, bukan tiga. Yang terasa sulit keluar belum tentu jelek. Penelitiannya bukan khusus tentang cerita.', 'idenanti']].map(([a, t, p, s]) => `<div class="temuan"><div><span class="angka" style="font-size:clamp(24px,2.6vw,34px)">${a}</span></div><div><p>${t}</p>${rujuk(s)}</div><p><strong>Untukmu:</strong> ${p}</p></div>`).join('')}</section>
    <section class="pita lembut"><h2>Minta AI memancing, bukan mengarang</h2>${kotakSalin(`Bantu aku menemukan ide cerita dari hidupku sendiri. Jangan memberi ide cerita dan jangan menuliskan ceritanya.

Caranya:
1. Ajukan satu pertanyaan pendek yang bisa kujawab dengan satu kejadian. Tunggu jawabanku
2. Ulangi sampai sepuluh pertanyaan. Ganti topik setiap kali: rumah, sekolah, kerja, jalan, makanan, benda, kesalahan, tetangga, hujan, uang
3. Kalau aku menjawab "tidak ada", tanyakan hal yang lebih kecil, jangan yang lebih besar

Setelah sepuluh:
- Tulis ulang jawabanku menjadi daftar, dengan kata-kataku
- Tandai tiga yang punya keinginan, halangan, dan perubahan
- Untuk ketiganya, tulis satu pertanyaan yang masih harus kujawab

Mulai dari pertanyaan pertama.`)}</section>
    <section class="pita gelap"><h2>Kalau tetap kosong</h2><ol class="alir"><li><h3>Perkecil</h3><p>Jangan cari cerita. Cari satu benda di dekatmu dan tanyakan asalnya.</p></li><li><h3>Pindah tempat</h3><p>Duduk sepuluh menit di tempat ramai tanpa membuka ponsel.</p></li><li><h3>Tanya orang tua</h3><p>“Dulu pernah kehilangan apa?” lebih mudah dijawab daripada “ceritakan masa lalu”.</p></li><li><h3>Pakai ide lama</h3><p>Buka <a href="#cerita-lisan">bank ceritamu</a>. Cerita yang sama boleh diceritakan lagi dengan awal yang berbeda.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let j = 0, u = 0; const ke = JALUR_IDE.map(() => 0), ku = UBAH_IDE.map(() => 0);
      const pancing = () => { const [, k, t] = JALUR_IDE[j]; $('#i-ket').textContent = k; $('#i-tanya').textContent = t[ke[j]]; akar.querySelectorAll('[data-j]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.j === j)); };
      const ubah = () => { $('#i-ubah').textContent = UBAH_IDE[u][1][ku[u]]; akar.querySelectorAll('[data-u]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.u === u)); };
      const nilai = () => { const n = akar.querySelectorAll('[data-c]:checked').length, [a, b] = PUTUSAN(n); $('#i-nilai').textContent = `${n} dari ${PERIKSA_IDE.length}`; $('#i-putus').textContent = a; $('#i-saran').innerHTML = b; };
      akar.onchange = e => { if (e.target.dataset.c) nilai(); };
      akar.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.j) { j = +b.dataset.j; pancing(); }
        if (b.id === 'i-lain') { ke[j] = (ke[j] + 1) % JALUR_IDE[j][2].length; pancing(); }
        if (b.dataset.u) { u = +b.dataset.u; ubah(); }
        if (b.id === 'i-ganti') { ku[u] = (ku[u] + 1) % UBAH_IDE[u][1].length; ubah(); }
        if (b.id === 'i-simpan') {
          const t = $('#i-tulis').value.trim(), lama = ambil('bank-cerita', '').trimEnd(), info = $('#i-info');
          if (!t) { info.textContent = 'Tulis jawabanmu dulu. Beberapa kata sudah cukup.'; return $('#i-tulis').focus(); }
          if (lama.length + t.length > 7900) return info.textContent = 'Bank ceritamu penuh. Salin isinya, lalu hapus sebagian.';
          const isi = (lama + '\n' + t).trim(); simpan('bank-cerita', isi); $('#i-tulis').value = '';
          info.innerHTML = `Tersimpan. Ada ${isi.split('\n').filter(x => x.trim()).length} catatan di <a href="#cerita-lisan">bank ceritamu</a>.`;
          ke[j] = (ke[j] + 1) % JALUR_IDE[j][2].length; pancing();
        }
      };
      pancing(); ubah(); nilai();
      return () => { akar.onclick = akar.onchange = null; };
    },
  });
}
