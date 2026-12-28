/* Bahan dan pemeriksa untuk Susun explainermu. */
const BAHAN_JELAS = [
  ['tanya', 'Apa yang dijelaskan? Tulis sebagai pertanyaan', 'kenapa kulkas berdengung di malam hari?'], ['jawab', 'Jawabannya dalam satu kalimat', 'kompresornya menyala dan mati sepanjang hari, tetapi siang hari suaranya tertutup'],
  ['keliru', 'Orang biasanya salah mengira apa?', 'kulkasnya hampir rusak'], ['kejadian', 'Siapa yang mengalaminya, dan kapan?', 'jam dua pagi, penghuni kos baru terbangun oleh dengung dari dapur'],
  ['satu', 'Petunjuk pertama', 'dengungnya berhenti sendiri setelah beberapa menit'], ['dua', 'Petunjuk kedua', 'siang harinya bunyi yang sama terdengar setelah televisi dimatikan'],
  ['umpama', 'Mirip dengan apa?', 'seperti kipas angin yang baru terdengar saat kelas sepi'], ['guna', 'Setelah tahu, orang bisa apa?', 'catat kapan bunyinya muncul sebelum memanggil tukang servis'],
];
const DURASI_JELAS = [['1 menit', 60, 'Satu pertanyaan, dua petunjuk. Tidak ada ruang untuk cabang.'], ['3 menit', 180, 'Beri setiap petunjuk satu contoh yang bisa dilihat. Sambung dengan “tetapi”.'], ['8 menit', 480, 'Pecah menjadi tiga pertanyaan kecil. Jawab satu, buka yang berikutnya.']];
const BUKA_JELAS = [
  ['Misteri', v => [[v.kejadian], [v.tanya], [`Wajar kalau mengira ${v.keliru}`]], ['Kejadian', 'Pertanyaan', 'Tebakan yang keliru']],
  ['Pengakuan', v => [[`Dulu aku mengira ${v.keliru}`], [`Lalu suatu hari, ${v.kejadian}`, v.tanya], ['Ceritakan kenapa dugaanmu waktu itu masuk akal']], ['Pengakuan', 'Kejadian dan pertanyaan', 'Kenapa masuk akal']],
  ['Tebak dulu', v => [[v.tanya, 'Tebak sebelum kulanjutkan'], [`Kebanyakan orang menjawab: ${v.keliru}`], [`Sekarang bayangkan: ${v.kejadian}`]], ['Pertanyaan', 'Tebakan yang keliru', 'Kejadian']],
];
const jamJelas = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const kataJelas = t => (t.match(/[\p{L}\d]+(?:-[\p{L}\d]+)*/gu) || []).length;
/* Penanda sederhana per paragraf. Bukan ramalan jumlah penonton. */
const periksaJelas = teks => {
  let detik = 0, kering = 0;
  return teks.split(/\n+/).map(t => t.trim()).filter(Boolean).map((t, i) => {
    const c = [], n = kataJelas(t), awal = detik; detik += n / 130 * 60;
    if (!i && /^(halo|hai|hi|assalam|selamat (pagi|siang|sore|malam)|oke|jadi)\b/i.test(t)) c.push('Dibuka dengan sapaan. Coba langsung ke kejadiannya.');
    if (/(di|dalam|pada) video (ini|kali ini)|kali ini (kita|aku|saya) akan|kita akan (membahas|belajar)/i.test(t)) c.push('Mengumumkan isi video. Ganti dengan pertanyaannya.');
    if (i < 2 && /\b(adalah|merupakan|didefinisikan|yaitu)\b/i.test(t)) c.push('Definisi datang terlalu awal. Pindahkan ke setelah jawabannya.');
    if (/seperti (yang )?kita (ketahui|tahu)|pada dasarnya|secara umum|perlu diketahui/i.test(t)) c.push('Ada kalimat pengantar yang bisa dihapus.');
    if ((t.match(/[^.!?…]+/g) || []).some(k => kataJelas(k) > 22)) c.push('Ada kalimat lebih dari 22 kata. Pecah supaya enak diucapkan.');
    if (new Set(t.match(/\b[A-Z]{2,}\b/g) || []).size > 1) c.push('Lebih dari satu singkatan sekaligus. Kenalkan satu per satu.');
    if (/[?“"]|\b(tetapi|tapi|ternyata|padahal|anehnya|masalahnya)\b/i.test(t)) kering = 0; else kering += n / 130 * 60;
    if (kering > 25) { c.push(`Sudah sekitar ${Math.round(kering)} detik tanpa pertanyaan, belokan, atau ucapan orang.`); kering = 0; }
    return {awal, akhir: detik, t, c};
  });
};
const NASKAH_JELEK = `Halo semuanya, di video ini kita akan membahas kompresor kulkas.\n\nKompresor adalah komponen yang berfungsi memompa refrigeran di dalam sistem pendingin sehingga panas dari dalam kulkas dapat dipindahkan ke luar dan suhu di dalamnya tetap rendah.\n\nKompresor bekerja secara berkala. Saat suhu naik, kompresor menyala. Saat suhu sudah cukup rendah, kompresor mati. Siklus ini berulang sepanjang hari. Karena itu kulkas mengeluarkan suara pada waktu tertentu.\n\nTetapi kenapa suaranya baru terdengar jam dua pagi?`;
