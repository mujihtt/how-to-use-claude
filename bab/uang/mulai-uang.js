{
  const PUNYA = [['ngobrol', 'Mudah mengobrol'], ['rapi', 'Telaten dan rapi'], ['visual', 'Bisa foto atau video'], ['bahasa', 'Kuat di bahasa'], ['teknis', 'Suka spreadsheet atau kode']];
  bab({
    id: 'uang', nama: 'Mulai dari sini',
    html: () => pintu('Orang tidak membayar AI. Mereka membayar masalah yang beres.', 'Kitab ini untuk kamu yang ingin menambah penghasilan dengan bantuan AI. Pilih yang paling mirip denganmu, lalu ambil satu ide dan uji minggu ini.',
      `<div class="kertas"><h3>Aku orangnya</h3><div class="baris" id="g-punya">${PUNYA.map(([k, n]) => `<button type="button" class="t" data-p="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
        <h3 style="margin-top:20px">Aku butuh uangnya</h3><div class="baris" id="g-cepat"><button type="button" class="t" data-c="1" aria-pressed="false">Secepatnya</button><button type="button" class="t" data-c="0" aria-pressed="false">Boleh dibangun pelan</button></div>
        <h3 style="margin-top:24px">Ide untukmu</h3><div class="papan" id="g-ide" aria-live="polite"></div></div>`) + `
    <section class="pita"><h2>Empat kenyataan sebelum mulai</h2><div class="petak">
      <div><h3>Uang tercepat ada di usaha yang sudah laku</h3><p>Mereka punya pembeli, punya anggaran, dan punya kebocoran. Membangun penonton dari nol jauh lebih lama.</p></div>
      <div><h3>Yang mudah dibuat akan murah</h3><p>Kalau AI membuatnya dalam semenit, klienmu juga bisa. Jual pemeriksaan, izin, wawancara, dan tanggung jawab.</p></div>
      <div><h3>Bagian membosankan jarang direbut</h3><p>Nota, stok, jam buka, dan chat tidak menarik untuk dijadikan konten. Karena itu pesaingnya sedikit.</p></div>
      <div><h3>Tidak ada hasil yang dijamin</h3><p>Sebagian ide akan gagal. Batasi kerugiannya: tujuh hari, tanpa utang, tanpa membeli kelas dulu.</p></div></div></section>
    <section class="pita lembut"><h2>Lima tempat uang bersembunyi</h2><p>Dua puluh ide di kitab ini ditemukan dengan pola berikut. Pakai untuk menemukan milikmu sendiri, karena ide terbaik ada di lingkungan yang hanya kamu kenal.</p>
      <div class="petak" style="margin-top:26px">
      <div><h3>Pekerjaan yang selalu ditunda</h3><p>Dengarkan kalimat “nanti saja kalau sempat”. Itu daftar belanja yang belum ada penjualnya.</p></div>
      <div><h3>Aturan dan tenggat baru</h3><p>Setiap kewajiban baru membuat ribuan orang butuh bantuan yang sama. Cek aturannya langsung, karena tenggat sering berubah.</p></div>
      <div><h3>Ulasan bintang tiga</h3><p>Orang sudah membayar, tetapi kecewa. Keluhan yang sama dari banyak orang adalah produk yang belum dibuat.</p></div>
      <div><h3>Data yang menganggur</h3><p>Rekaman, foto, daftar pelanggan, dan nota lama bisa menjadi klip, katalog, atau penjualan ulang.</p></div>
      <div><h3>Spreadsheet yang ditakuti</h3><p>Kalau satu kantor bergantung pada satu berkas dan satu orang, ada alat kecil yang bisa kamu jual.</p></div></div></section>
    <section class="pita gelap"><h2>Prompt pencari celah di sekitarmu</h2>${kotakSalin(`Bantu saya menemukan masalah yang mau dibayar orang, bukan ide yang terdengar keren.

Tempat saya bekerja atau pernah bekerja: (…)
Orang yang bisa saya temui minggu ini: (…)
Keluhan yang sering saya dengar dari mereka, sepersis mungkin: (…)
Waktu saya: (…) jam seminggu. Modal yang boleh hilang: Rp(…)

Wawancarai saya dulu, paling banyak 6 pertanyaan, satu per satu.
Lalu tulis 5 celah. Untuk tiap celah:
- Siapa yang membayar dan apa ruginya sekarang
- Kenapa belum ada yang mengurusnya
- Kenapa ia tidak cukup memakai AI sendiri
- Uji termurah dalam 3 hari, dengan angka lulus
- Alasan paling kuat ide ini gagal

Urutkan menurut seberapa cepat saya bisa tahu orang mau membayar. Tandai semua yang masih dugaan. Jangan menulis perkiraan penghasilan.`)}</section>
    <section class="pita"><h2>Isi kitab</h2><p>Sudah punya pekerjaan utama? Mulai dari <a href="#sampingan">Side hustle worth it?</a> Bingung mulai dari mana? Ikuti <a href="#jalur">Jalur 30 hari</a>. Kalau hanya punya satu jam, baca satu ide, lalu langsung ke bab Klien pertama dan Jurnal uji. Bab cara menyuruh AI bisa menyusul saat hasilnya belum memuaskan.</p><div class="petak" id="peta" style="margin-top:26px"></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), pilih = ambil('celah', {p: [], c: null});
      const gambar = () => {
        akar.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', pilih.p.includes(b.dataset.p)));
        akar.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === pilih.c));
        /* Nilai: kecocokan dengan kemampuan, lalu kecepatan, lalu ada tidaknya data. */
        const nilai = x => x.c.filter(k => pilih.p.includes(k)).length / x.c.length * 4 + x.c.filter(k => pilih.p.includes(k)).length + (pilih.c === null ? 0 : (x.q || 0) === pilih.c ? 3 : 0) + (x.d ? .5 : 0);
        const cocok = pilih.p.length ? IDE.filter(x => x.c.some(k => pilih.p.includes(k))) : IDE;
        $('#g-ide').innerHTML = cocok.map(x => [nilai(x), x]).sort((a, b) => b[0] - a[0]).slice(0, 4).map(([, x]) => `<a class="m k" href="#${x.bab}" data-judul="${esc(x.n)}">${x.n}</a>`).join('');
      };
      akar.onclick = e => {
        const a = e.target.closest('[data-judul]'); if (a) { tujuanJudul = a.dataset.judul; return; }
        const b = e.target.closest('button[data-p],button[data-c]'); if (!b) return;
        if (b.dataset.p) pilih.p = pilih.p.includes(b.dataset.p) ? pilih.p.filter(x => x !== b.dataset.p) : [...pilih.p, b.dataset.p];
        else pilih.c = pilih.c === +b.dataset.c ? null : +b.dataset.c;
        simpan('celah', pilih); gambar();
      };
      $('#peta').innerHTML = JILID.map(j => `<div><h3>${j.nama}</h3><p>${j.ringkas}</p><div class="papan">${
        j.bab.map(id => `<a class="m k s" href="#${id}">${cariBab(id).nama}</a>`).join('')}</div></div>`).join('');
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
