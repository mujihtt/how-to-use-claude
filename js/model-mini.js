/* Model bahasa mini sungguhan (n-gram). Ia menghitung kata apa yang mengikuti
   1 sampai 3 kata terakhir di bahan latihan, lalu menebak berdasarkan hitungan itu. */
const ModelMini = (() => {
  const BAHAN = [
    'ibu memasak nasi goreng di dapur', 'ibu memasak sayur asem untuk makan siang',
    'ibu memasak air untuk membuat teh', 'ibu membaca resep baru di dapur',
    'ibu membeli ikan segar di pasar', 'ibu membeli sayur segar di pasar',
    'ayah minum kopi hitam di teras', 'ayah minum kopi susu di kantor',
    'ayah minum teh hangat di teras', 'ayah membaca koran pagi di teras',
    'ayah membeli kopi hitam di warung', 'ayah memperbaiki sepeda adik di garasi',
    'adik minum susu hangat sebelum tidur', 'adik minum es teh di warung',
    'adik membaca buku cerita sebelum tidur', 'adik bermain bola di lapangan',
    'adik makan nasi goreng di sekolah', 'adik menggambar kucing di buku tulis',
    'kucing itu tidur di atas sofa', 'kucing itu tidur di bawah meja',
    'kucing itu makan ikan di dapur', 'kucing itu minum susu di dapur',
    'kucing itu bermain bola di halaman', 'kucing itu mengejar tikus di dapur',
    'kakak membaca buku pelajaran di kamar', 'kakak minum kopi susu sebelum ujian',
    'kakak makan mi goreng di kantin', 'kakak mengerjakan tugas di kamar',
    'nenek minum teh hangat di teras', 'nenek memasak sayur asem di dapur',
    'nenek bercerita tentang desa di teras', 'nenek membeli ikan asin di pasar',
  ];
  const AKHIR = '.', hitung = new Map();
  for (const k of BAHAN) {
    const w = [...k.split(' '), AKHIR];
    for (let i = 1; i < w.length; i++) for (let n = 1; n <= 3 && n <= i; n++) {
      const kunci = w.slice(i - n, i).join(' ');
      if (!hitung.has(kunci)) hitung.set(kunci, {});
      const h = hitung.get(kunci);
      h[w[i]] = (h[w[i]] || 0) + 1;
    }
  }
  /* Peluang kata berikutnya. suhu < 1 mempertajam, > 1 meratakan. */
  function tebak(kata, lihat, suhu) {
    for (let n = Math.min(lihat, kata.length); n > 0; n--) {
      const h = hitung.get(kata.slice(-n).join(' '));
      if (!h) continue;
      const mentah = Object.entries(h).map(([k, c]) => [k, c ** (1 / suhu)]);
      const total = mentah.reduce((a, x) => a + x[1], 0);
      return {pakai: n, daftar: mentah.map(([k, c]) => ({kata: k, p: c / total})).sort((a, b) => b.p - a.p)};
    }
    return {pakai: 0, daftar: []};
  }
  function undi(daftar, r = Math.random()) {
    for (const d of daftar) if ((r -= d.p) <= 0) return d.kata;
    return daftar[daftar.length - 1].kata;
  }
  return {BAHAN, AKHIR, tebak, undi, pernah: k => BAHAN.includes(k.join(' '))};
})();
