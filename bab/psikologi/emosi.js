{
  const PESAN = [['fakta', 'Yang terjadi, tanpa menilai', 'laporanku dikirim ke atasan tanpa namaku'], ['rasa', 'Yang kurasakan', 'kecewa'], ['arti', 'Karena bagiku penting', 'pekerjaanku diakui'], ['minta', 'Yang kuminta, jelas dan bisa dilakukan', 'mengirim ralat hari ini dengan namaku']];
  bab({
    id: 'emosi', nama: 'Mengelola emosi',
    html: () => pintu('Mengelola emosi bukan berarti tidak boleh marah', 'Sebut dulu namanya, ukur besarnya, baru pilih tindakannya.',
      `<div class="kertas"><p style="font-weight:600">Yang kurasakan sekarang</p>${barisPilih('e', RASA_EMOSI.map(r => r[0]), 'Emosi')}<p style="font-weight:600;margin-top:16px">Sebesar apa?</p>${barisPilih('u', UKUR_EMOSI.map(r => r[0]), 'Besarnya')}
        <div aria-live="polite" style="margin-top:18px;min-height:330px"><p id="s-saran" style="font:600 20px/1.45 var(--judul)"></p><p style="margin-top:14px"><strong>Mungkin lebih tepat:</strong> <span id="s-kata"></span></p><p style="margin-top:10px"><strong>Yang mungkin ia sampaikan:</strong> <span id="s-sampai"></span></p><p style="margin-top:10px"><strong>Yang sering disesali:</strong> <span id="s-sesal"></span></p><p style="margin-top:10px"><strong>Langkah kecil:</strong> <span id="s-langkah"></span></p></div></div>`) + `
    <section class="pita"><h2>Yang terbukti membantu, dan yang tidak</h2>${tabelIsi(['Yang sering dilakukan', 'Yang ditemukan', 'Sebagai gantinya'], [
      ['Meluapkan marah supaya lega', `Gabungan 154 studi dengan lebih dari 10.000 orang tidak mendukungnya. Kadang marahnya malah bertambah. ${rujuk('emosimarah')}`, 'Turunkan ketegangan tubuh dulu: menjauh, duduk, pelankan napas.'],
      ['Lari kencang saat marah', `Dalam gabungan studi yang sama, joging justru cenderung menambah marah. Olahraga tetap baik untuk hari-hari biasa. ${rujuk('emosimarah')}`, 'Saat sedang marah, pilih gerakan pelan atau permainan yang menyenangkan.'],
      ['Memaksa diri tidak memikirkannya', `Menekan perasaan dan pikiran tidak membantu dalam gabungan 306 perbandingan. ${rujuk('emosicara')}`, 'Alihkan perhatian ke kegiatan lain. Itu berbeda dengan melarang pikiranmu.'],
      ['Melihat dari sudut lain', `Dalam gabungan yang sama, melihat kejadian dari sudut pandang lain termasuk yang paling membantu. Pengaruhnya kecil sampai sedang. ${rujuk('emosicara')}`, 'Tanya: “Apa yang akan kukatakan kalau ini terjadi pada temanku?”'],
      ['Menyebut nama perasaannya', `Tinjauan penelitian menunjukkan hal ini bisa menurunkan rasa tertekan. Cara kerjanya belum sepenuhnya diketahui. ${rujuk('emosinama')}`, 'Pilih kata yang tepat. “Kecewa” lebih berguna daripada “pokoknya kesal”.']])}</section>
    <section class="pita lembut"><h2>Empat jeda sebelum bertindak</h2>${alirIsi([['Berhenti', 'Letakkan ponsel. Belum ada yang harus dijawab detik ini.'], ['Beri nama', '“Aku kecewa.” Bukan “dia keterlaluan”.'], ['Periksa tubuh', 'Lapar, kurang tidur, atau kepanasan membuat semuanya terasa lebih berat.'], ['Pilih', 'Apa yang masih kusetujui besok pagi?']])}</section>
    <section class="pita"><div class="dua"><div><h2>Ubah marah menjadi pesan yang bisa dijawab</h2><p>Isi setelah reda. Tulisan ini tidak disimpan di mana pun, dan hilang saat halaman ditutup.</p><div style="display:grid;gap:12px;margin-top:18px">${PESAN.map(([k, l, c]) => `<div><label for="s-${k}">${l}</label><input type="text" id="s-${k}" data-p="${k}" maxlength="160" autocomplete="off" placeholder="${c}"></div>`).join('')}</div></div><div><div class="kotak baik"><strong>Pesanmu</strong><pre id="s-pesan" aria-live="polite"></pre><button type="button" class="salin">Salin</button></div><p style="margin-top:16px">Baca sekali lagi sebelum mengirim. Hapus kata “selalu”, “tidak pernah”, dan “kamu itu”.</p></div></div></section>
    <section class="pita lembut"><h2>Pikiran, perasaan, dan kejadian</h2><p>Satu kejadian bisa dibaca dengan beberapa cara. Kamu tidak harus memilih yang paling indah. Pilih yang paling cocok dengan buktinya.</p>${tabelIsi(['Kejadian', 'Bacaan pertama', 'Bacaan lain yang juga mungkin', 'Cara memeriksanya'], [
      ['Pesan dibaca, tidak dibalas', 'Ia marah kepadaku.', 'Ia membacanya di jalan, lalu lupa.', 'Tunggu sampai besok, lalu tanya biasa saja.'],
      ['Atasan berkata “kita perlu bicara”', 'Aku akan dipecat.', 'Ada tugas baru, atau satu hal yang perlu dibetulkan.', '“Boleh tahu topiknya, supaya saya siapkan?”'],
      ['Teman tidak mengundangku', 'Mereka tidak suka aku.', 'Tempatnya terbatas, atau mereka mengira aku sibuk.', '“Kelihatannya seru. Lain kali ajak aku, ya.”']])}<p style="margin-top:20px">Kadang bacaan pertama memang benar. Kalau orang itu berulang kali merendahkan atau menyakitimu, masalahnya bukan cara berpikirmu.</p></section>
    <section class="pita"><div class="dua"><div><h2>Saat orang lain yang sedang meledak</h2><ul><li>Pelankan suaramu, dan jangan berdiri terlalu dekat.</li><li>Akui rasanya dulu: “Wajar kalau kecewa. Pesanannya memang terlambat.”</li><li>Jangan berkata “tenang dong” atau “gitu aja marah”.</li><li>Setelah ia reda, baru bahas jalan keluarnya.</li><li>Kalau ia mengancam atau menyakiti, pergi ke tempat aman. Kamu tidak wajib menenangkannya.</li></ul></div><div><h2>Mengajari anak</h2><ul><li>Bantu menyebutkannya: “Kamu kecewa karena mainannya rusak, ya?”</li><li>Perasaannya boleh, tindakannya ada batas: “Boleh marah. Tidak boleh memukul.”</li><li>Temani sampai reda. Nasihatnya nanti saja.</li><li>Kalau kamu yang telanjur membentak, minta maaf. Anak belajar dari situ juga.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Prompt: bantu aku membaca kejadian ini</h2>${kotakSalin(`Aku sedang merasa [emosi] karena [kejadian, tanpa nama asli]. Bantu aku berpikir lebih jernih. Jangan langsung membelaku, dan jangan menyalahkanku.

1. Pisahkan ceritaku menjadi dua: yang benar-benar terjadi, dan yang kusimpulkan sendiri
2. Tanyakan satu hal yang belum kujelaskan. Tunggu jawabanku
3. Beri tiga cara lain membaca kejadian itu, termasuk kemungkinan bahwa kekhawatiranku benar
4. Tanyakan apa yang ingin kudapatkan, lalu bantu aku memilih satu langkah kecil
5. Jangan menebak penyakit atau gangguan jiwa, baik padaku maupun pada orang lain

Kalau ceritaku menyangkut kekerasan atau keinginan menyakiti diri, berhenti dan arahkan aku ke orang terdekat dan bantuan darurat.`)}</section>
    <section class="pita gelap"><h2>Emosi sering datang dari beban yang menumpuk</h2><p>Kalau hampir semua hal terasa berat, lanjutkan ke <a href="#stres">Menghadapi stres</a>.</p><p style="margin-top:14px">Kalau emosimu sering membuatmu menyakiti diri atau orang lain, atau sulit reda selama berminggu-minggu, bicaralah dengan psikolog atau dokter puskesmas. Kalau terpikir untuk mengakhiri hidup, jangan sendirian. Hubungi orang terdekat dan telepon 119 ext 8. Dalam bahaya langsung, segera ke IGD.</p>${rujuk('streshealing')}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let e = 0, u = 1; const v = {};
      const rasa = () => { const [, k, a, s, l] = RASA_EMOSI[e]; $('#s-saran').textContent = UKUR_EMOSI[u][1]; $('#s-kata').textContent = k.join(', ') + '.'; $('#s-sampai').textContent = a; $('#s-sesal').textContent = s; $('#s-langkah').textContent = l; tandaiPilih(akar, 'e', e); tandaiPilih(akar, 'u', u); };
      const pesan = () => { const x = k => (v[k] || '').trim() || PESAN.find(r => r[0] === k)[2]; $('#s-pesan').textContent = `Aku mau membahas satu hal: ${x('fakta')}.\n\nAku merasa ${x('rasa')}, karena bagiku penting bahwa ${x('arti')}.\n\nBoleh aku minta ini: ${x('minta')}?\n\nKalau ada yang belum kuketahui, aku mau mendengarnya.`; };
      akar.onclick = ev => { const x = ev.target.dataset; if (x.e) { e = +x.e; rasa(); } if (x.u) { u = +x.u; rasa(); } };
      akar.oninput = ev => { const k = ev.target.dataset.p; if (k) { v[k] = ev.target.value; pesan(); } };
      rasa(); pesan();
      return () => { akar.onclick = akar.oninput = null; };
    },
  });
}
