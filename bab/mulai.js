bab({
  id: 'mulai', nama: 'Mulai',
  html: () => pintu('AI menebak kata berikutnya. Prompt yang baik mempersempit tebakannya.',
    'Coba di sini. Model mini ini hanya belajar dari 32 kalimat, tetapi cara menebaknya nyata. Geser konteks dari 1 ke 3 kata dan lihat pilihannya menyusut.',
    `<div class="papan" id="kalimat" aria-live="polite" style="min-height:106px;margin-bottom:18px"></div>
     <div class="kertas">
       <div class="dua" style="gap:4px 28px;margin-bottom:8px">
         <label for="lihat">Konteks yang dilihat <output id="lihat-o"></output><input type="range" id="lihat" min="1" max="3" value="1"></label>
         <label for="suhu">Keacakan <output id="suhu-o"></output><input type="range" id="suhu" min="0.2" max="2.4" step="0.1" value="1"></label>
       </div>
       <div id="tebakan"></div>
       <p id="catatan" style="margin:12px 0"></p>
       <div class="baris"><button type="button" class="t u" id="lagi">Biarkan model menebak</button><span id="awalan" class="baris"></span></div>
     </div>`) + `
  <section class="pita">
    <h2>Yang baru saja kamu lihat</h2>
    <div class="petak">
      <div><h3>Konteks menentukan jawaban</h3><p>Setelah kata “di” saja ada 14 lanjutan yang mungkin. Setelah “kopi hitam di” tinggal dua. Prompt “buatkan caption” bernasib sama: terlalu banyak lanjutan yang sama-sama masuk akal.</p></div>
      <div><h3>Lancar belum tentu benar</h3><p>Biarkan model menebak beberapa kali. Ia bisa merangkai kalimat rapi yang tidak pernah ada di bahan latihannya. Pada AI besar, gejala ini disebut halusinasi.</p></div>
      <div><h3>Hasil bisa berbeda tiap kali</h3><p>Kata dipilih dengan undian berbobot. Itu sebabnya pertanyaan yang sama dapat menghasilkan jawaban yang berlainan. Naikkan keacakan untuk melihat undiannya makin merata.</p></div>
    </div>
  </section>
  <section class="pita gelap">
    <h2>Bedanya dengan AI sungguhan</h2>
    <p>Model di atas hanya menghitung urutan kata. Model besar seperti Claude dilatih pada teks dalam jumlah sangat besar, menimbang seluruh percakapan sekaligus, lalu dilatih lagi agar mengikuti instruksi. Kemampuannya jauh melampaui hitungan kata, tetapi prinsip untukmu tetap sama: yang tidak kamu tulis akan ditebak.</p>
  </section>
  <section class="pita">
    <h2>Peta belajar</h2>
    <div class="petak" id="peta"></div>
  </section>`,

  mulai(akar) {
    const $ = s => akar.querySelector(s);
    const AWALAN = ['ayah minum kopi hitam di', 'adik minum susu', 'kucing itu', 'ibu memasak'];
    let kata = AWALAN[0].split(' '), prompt = kata.length;

    $('#awalan').innerHTML = AWALAN.map(a => `<button type="button" class="t" data-a="${a}">${a} …</button>`).join('');
    const gambar = baru => {
      const lihat = +$('#lihat').value, suhu = +$('#suhu').value;
      const selesai = kata.at(-1) === ModelMini.AKHIR, tampil = selesai ? kata.slice(0, -1) : kata;
      $('#lihat-o').textContent = lihat + ' kata';
      $('#suhu-o').textContent = suhu < .7 ? 'rendah' : suhu > 1.4 ? 'tinggi' : 'sedang';
      $('#kalimat').innerHTML = tampil.map((k, i) =>
        `<span class="m ${i >= prompt ? 'p' : ''} ${!selesai && i >= kata.length - lihat ? 'k' : ''} ${baru && i === tampil.length - 1 ? 'muncul' : ''}">${k}</span>`).join('');
      $('#lagi').textContent = selesai ? 'Ulangi dari awal' : 'Biarkan model menebak';
      if (selesai) {
        $('#tebakan').innerHTML = '';
        $('#catatan').textContent = ModelMini.pernah(tampil)
          ? 'Selesai. Kalimat ini memang ada di bahan latihannya.'
          : 'Selesai. Kalimat ini tidak ada di bahan latihannya. Model merangkainya karena terdengar lazim, tanpa tahu apakah itu benar.';
        return;
      }
      const {pakai, daftar} = ModelMini.tebak(kata, lihat, suhu);
      $('#tebakan').innerHTML = daftar.slice(0, 5).map(d =>
        `<button type="button" class="b" data-k="${d.kata}"><span>${d.kata === '.' ? '(selesai)' : d.kata}</span><i style="width:${Math.max(2, d.p * 100)}%"></i><b>${persen(d.p)}</b></button>`).join('');
      $('#catatan').innerHTML = `<strong>${daftar.length} kemungkinan kata.</strong> ` + (pakai < Math.min(lihat, kata.length)
        ? `Rangkaian ${Math.min(lihat, kata.length)} kata ini belum pernah dilihat, jadi model mundur ke ${pakai} kata terakhir.`
        : 'Magnet kuning adalah kata yang dipakai untuk menebak.');
    };
    const tambah = k => { kata.push(k); gambar(true); };
    akar.oninput = e => { if (e.target.type === 'range') gambar(); };
    akar.onclick = e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.a) { kata = t.dataset.a.split(' '); prompt = kata.length; gambar(); }
      else if (t.dataset.k) tambah(t.dataset.k);
      else if (t.id === 'lagi') {
        if (kata.at(-1) === ModelMini.AKHIR) { kata = kata.slice(0, prompt); gambar(); }
        else tambah(ModelMini.undi(ModelMini.tebak(kata, +$('#lihat').value, +$('#suhu').value).daftar));
      }
    };
    const KEL = [
      ['Cara kerja', ['alur', 'token', 'latih', 'konteks'], 'Apa yang terjadi di balik layar, termasuk kenapa kuota cepat habis.'],
      ['Cara menyuruh', ['anatomi', 'teknik', 'perbaiki', 'rakit'], 'Menyusun prompt, memperbaiki hasil, dan merakit prompt milikmu.'],
      ['Pakai dengan matang', ['agen', 'aman', 'kuis', 'kamus'], 'AI yang bekerja sendiri, batas aman, latihan, dan daftar istilah.'],
    ];
    $('#peta').innerHTML = KEL.map(([n, ids, t]) => `<div><h3>${n}</h3><p>${t}</p><div class="papan">${
      ids.map(id => `<a class="m k s" href="#${id}">${DAFTAR_BAB.find(b => b.id === id).nama}</a>`).join('')}</div></div>`).join('');
    gambar();
    return () => { akar.onclick = akar.oninput = null; };
  },
});
