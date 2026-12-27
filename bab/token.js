bab({
  id: 'token', nama: 'Token',
  html: () => pintu('AI tidak membaca huruf atau kata. Ia membaca token.',
    'Ketik apa saja dan lihat teksmu dipotong. Token juga satuan yang dipakai untuk menghitung panjang, biaya, dan kuota.',
    `<div class="kertas">
       <label for="teks">Teksmu</label>
       <textarea id="teks" rows="3" maxlength="600"></textarea>
       <div class="baris" style="margin:12px 0"><button type="button" class="t" data-c="0">Indonesia</button><button type="button" class="t" data-c="1">Inggris</button><button type="button" class="t" data-c="2">Kode</button><button type="button" class="t" data-c="3">Angka</button></div>
       <div class="dua" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:12px"><div><span class="angka" id="n-h"></span>huruf</div><div><span class="angka" id="n-k"></span>kata</div><div><span class="angka" id="n-t"></span>potongan</div></div>
     </div>
     <div class="papan" id="potong" style="margin-top:22px;max-height:260px;overflow:auto;padding:4px 4px 10px"></div>
     <p style="font-size:14px;margin-top:10px">Pemotong ini tiruan sederhana. Setiap model punya pemotong sendiri, jadi jumlah aslinya akan berbeda.</p>`) + `
  <section class="pita">
    <h2>Kira-kira seberapa panjang satu token?</h2>
    <div class="dua">
      <div>
        <p>Pada model Claude generasi lama, satu token setara sekitar 3,5 huruf bahasa Inggris. Model Claude 4.7 ke atas memakai pemotong baru yang menghasilkan sekitar 30% lebih banyak token untuk teks yang sama.</p>
        <p>Bahasa selain Inggris umumnya memerlukan lebih banyak token untuk isi yang sama. Angka di samping adalah perkiraan kasar dengan 2,7 huruf per token.</p>
        <p class="kecil">Sumber: <a href="https://platform.claude.com/docs/en/about-claude/glossary">glosarium Anthropic</a>. Untuk jumlah pasti, pengembang memakai layanan penghitung token.</p>
      </div>
      <div id="ukuran"></div>
    </div>
  </section>
  <section class="pita lembut">
    <h2>Kenapa ini penting saat menulis prompt</h2>
    <div class="petak">
      <div><h3>Soal huruf bisa meleset</h3><p>Model melihat “stroberi” sebagai potongan, bukan delapan huruf. Untuk menghitung huruf atau membalik kata, minta ia mengeja satu per satu atau memakai kode.</p></div>
      <div><h3>Hitungan panjang itu perkiraan</h3><p>“Tepat 100 kata” sering meleset sedikit. Permintaan seperti “3 paragraf pendek” atau “5 poin, masing-masing satu kalimat” lebih mudah dipenuhi.</p></div>
      <div><h3>Sopan boleh, bertele-tele jangan</h3><p>“Tolong” hanya beberapa token. Yang boros adalah menempel dokumen 40 halaman ketika hanya dua halaman yang relevan.</p></div>
    </div>
  </section>`,

  mulai(akar) {
    const $ = s => akar.querySelector(s);
    const CONTOH = ['Pemerintah memperbaharui peraturan perdagangan supaya usaha kecil berkembang.',
      'The government updated its trade rules so small businesses can grow.',
      'if (total > 100) { return total * 0.9; }', 'Rp12.750.000 pada 17-08-2026'];
    const AWAL = /^(memper|mem|men|meng|meny|me|peng|pem|pen|per|pe|ber|ter|di|ke|se)(?=.{4,})/i, UJUNG = /(kannya|kan|nya|an)$/i;
    const pecah = w => {
      if (/^\d+$/.test(w)) return w.match(/\d{1,3}/g);
      if (!/^\p{L}+$/u.test(w) || w.length <= 5) return [w];
      const h = []; let t = w;
      const a = t.match(AWAL); if (a) { h.push(a[0]); t = t.slice(a[0].length); }
      const u = t.length > 6 && t.match(UJUNG); if (u) t = t.slice(0, -u[0].length);
      h.push(...(t.length > 7 ? [t.slice(0, 5), t.slice(5)] : [t])); if (u) h.push(u[0]);
      return h;
    };
    const kolom = $('#teks');
    kolom.value = ambil('token', CONTOH[0]);
    const gambar = () => {
      const s = kolom.value, p = (s.match(/\p{L}+|\d+|[^\s\p{L}\d]/gu) || []).flatMap(pecah);
      $('#n-h').textContent = [...s].length; $('#n-k').textContent = (s.match(/\S+/g) || []).length; $('#n-t').textContent = p.length;
      $('#potong').innerHTML = p.map((x, i) => `<span class="m s ${i % 3 === 0 ? 'k' : i % 3 === 1 ? '' : 'p'}">${esc(x)}</span>`).join('') || 'Ketik sesuatu di atas.';
      simpan('token', s);
    };
    kolom.oninput = gambar;
    akar.onclick = e => { const c = e.target.closest('[data-c]')?.dataset.c; if (c) { kolom.value = CONTOH[c]; gambar(); } };
    const UK = [['Pertanyaan singkat', 30], ['Email satu paragraf', 250], ['Satu halaman A4 penuh', 1200], ['Laporan 20 halaman', 24000]];
    $('#ukuran').innerHTML = UK.map(([n, t]) => `<div class="b lebar"><span>${n}</span><i style="width:${Math.max(.6, t / 240)}%"></i><b>± ${angka(t)}</b></div>`).join('');
    gambar();
    return () => { akar.onclick = null; };
  },
});
