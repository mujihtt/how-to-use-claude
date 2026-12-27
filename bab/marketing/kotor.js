{
  const IKLAN = [
    ['Serum nomor satu! Dijamin glowing 3 hari!', 'Serum dengan niacinamide 5%. Kami menampilkan foto pemakai pada minggu ke-8, tanpa filter dan dengan izin mereka.'],
    ['Diskon 70%! Harga normal Rp500.000, hari ini Rp150.000!', 'Rp150.000. Ini harga setiap hari, termasuk jahitan ulang gratis sekali.'],
    ['Sisa 2 slot! Tutup 10 menit lagi!', 'Kelas dibatasi 12 orang karena tugas diperiksa satu per satu. Pendaftaran ditutup Jumat.'],
    ['Ribuan pelanggan puas di seluruh Indonesia!', 'Kami baru buka 3 bulan dan sudah mengirim 46 pesanan. Dua orang meminta tukar ukuran, dan kami tanggung ongkirnya.'],
  ];
  const KOTOR = [
    ['Ulasan dan pesanan palsu', 'Angkanya naik cepat.', 'Google dapat membatasi profil dan menampilkan peringatan bahwa ulasan palsu telah dihapus. Kamu juga kehilangan data tentang apa yang benar-benar disukai pembeli.', 'Lima ulasan jujur per produk, diminta setelah barang dipakai.', ['ulasan']],
    ['Harga coret karangan', 'Diskon besar terlihat menarik.', 'Potongan harga yang tidak benar-benar ada bisa berujung sanksi menurut UU Perlindungan Konsumen.', 'Tunjukkan rincian yang didapat pembeli, atau diskon yang memang pernah kamu jual dengan harga awalnya.', ['coret']],
    ['“Terbaik” dan “nomor satu”', 'Mudah ditulis.', 'Etika Pariwara Indonesia membatasi kata superlatif, dan klaim berlebihan bisa terkena sanksi.', 'Satu fakta yang bisa diperiksa: ukuran, bahan, waktu, atau hasil uji.', ['epi', 'lebay']],
    ['Pesan massal ke nomor belian', 'Ribuan orang dalam satu klik.', 'Meta mewajibkan persetujuan penerima. Orang bisa memblokir dan melaporkan nomormu, padahal nomor itu juga dipakai melayani pelanggan.', 'Kumpulkan izin saat orang membeli atau bertanya, sekecil apa pun daftarnya.', ['izinwa', 'promosi']],
    ['Membeli pengikut', 'Akun terlihat besar.', 'Pengikut palsu tidak membeli, dan tingkat interaksimu turun. Pengiklan yang teliti akan melihatnya.', 'Seratus pengikut dari kotamu yang pernah bertanya.', []],
    ['Testimoni dan foto “hasil” dari AI', 'Gratis dan bisa dibuat banyak.', 'Itu bukti yang tidak pernah terjadi. Sekali ketahuan, bukti aslimu ikut diragukan.', 'Tulis “belum ada testimoni”, lalu tawarkan syarat yang jelas untuk pembeli pertama.', []],
  ];
  bab({
    id: 'marketing-kotor', nama: 'Cara kotor dan gantinya',
    html: () => pintu('Trik kotor memang bisa menjual, sampai tagihannya datang', 'Empat iklan contoh. Klik untuk melihat versi yang tetap menarik tanpa berbohong.',
      `<div style="display:grid;gap:12px">${IKLAN.map((x, i) => `<div class="kertas" style="padding:16px 18px"><p id="ik-${i}" aria-live="polite" style="font-weight:600">${x[0]}</p><button type="button" class="t" data-ik="${i}" aria-pressed="false" style="margin-top:10px">Lihat versi jujur</button></div>`).join('')}</div>`) + `
    <section class="pita">${KOTOR.map(([n, a, b, c, s]) => `<div class="temuan"><div><h2 style="font-size:26px">${n}</h2><p><strong>Menggoda karena:</strong> ${a}</p></div><div><p>${b}</p>${s.length ? rujuk(...s) : '<small>Penilaian penyusun, tanpa data khusus.</small>'}</div><p><strong>Ganti dengan:</strong> ${c}</p></div>`).join('')}</section>
    <section class="pita gelap"><h2>Prompt pemeriksa iklan</h2>${kotakSalin(`<iklan>(teks, harga, dan keterangan gambar)</iklan>
<bukti>(data uji, harga jual sebelumnya, ulasan asli, stok)</bukti>

Periksa sebelum tayang. Buat tabel: klaim | bukti yang ada | risiko | kalimat pengganti.
Perhatikan khususnya: superlatif, harga coret, stok dan batas waktu, janji hasil, klaim kesehatan, testimoni, dan gambar buatan AI.
Kalau buktinya tidak ada, hapus klaimnya. Jangan memperhalusnya.
Lalu tulis ulang iklannya supaya tetap menarik memakai fakta yang tersisa.
Sebutkan aturan yang harus saya cek sendiri di sumber resminya.`)}</section>`,
    mulai(akar) {
      akar.onclick = e => {
        const b = e.target.closest('[data-ik]'); if (!b) return;
        const jujur = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', jujur); b.textContent = jujur ? 'Lihat versi kotor' : 'Lihat versi jujur';
        akar.querySelector('#ik-' + b.dataset.ik).textContent = IKLAN[b.dataset.ik][jujur ? 1 : 0];
      };
      return () => { akar.onclick = null; };
    },
  });
}
