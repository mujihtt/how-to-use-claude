/* Dua belas prinsip. [nama, istilah asli, inti, contoh sehari-hari, kesalahan pemula] */
const PRINSIP_ANIMASI = [
  ['Gepeng dan mulur', 'Squash and stretch', 'Benda berubah bentuk saat ditekan dan saat melaju, tetapi isinya tetap sama banyak.', 'Pipi saat mengunyah kerupuk', 'Bola menjadi lebih besar saat mulur. Kalau tingginya bertambah, lebarnya harus berkurang.'],
  ['Ancang-ancang', 'Anticipation', 'Gerak kecil ke arah berlawanan sebelum gerak utama. Penonton jadi siap melihat.', 'Lutut menekuk sebelum melompat', 'Tokoh tiba-tiba terbang tanpa mengumpulkan tenaga.'],
  ['Penataan adegan', 'Staging', 'Satu maksud untuk satu waktu, dan terbaca sekilas.', 'Penjual sate mengangkat kipasnya tinggi-tinggi', 'Dua hal penting terjadi bersamaan di dua sudut layar.'],
  ['Langsung atau pose ke pose', 'Straight ahead and pose to pose', 'Menggambar berurutan memberi kejutan. Menentukan pose penting dulu memberi kendali.', 'Bercerita tanpa rencana, atau memakai kerangka', 'Memakai cara langsung untuk adegan yang harus selesai di titik tertentu.'],
  ['Susulan dan tumpang tindih', 'Follow through and overlapping action', 'Badan berhenti lebih dulu. Rambut, baju, dan tangan menyusul.', 'Kerudung yang masih berayun setelah orangnya berhenti', 'Semua bagian berhenti pada gambar yang sama, seperti patung.'],
  ['Melambat di ujung', 'Slow in and slow out', 'Gambar dirapatkan di awal dan akhir gerak, dan direnggangkan di tengah.', 'Angkot yang berhenti pelan di depan gang', 'Jarak antargambar selalu sama, sehingga terasa seperti mesin.'],
  ['Lengkung', 'Arcs', 'Makhluk hidup jarang bergerak lurus. Sendi membuat jalurnya melengkung.', 'Tangan yang melambai', 'Gambar antara diletakkan tepat di tengah garis lurus, sehingga tangan terlihat memendek.'],
  ['Gerak pendukung', 'Secondary action', 'Gerak kecil yang menambah arti gerak utama, tanpa merebut perhatian.', 'Mengetuk jari sambil menunggu', 'Gerak kecilnya lebih menarik daripada yang utama.'],
  ['Waktu', 'Timing', 'Jumlah gambar menentukan berat, tenaga, dan suasana.', 'Menoleh cepat karena kaget, menoleh pelan karena curiga', 'Semua gerak dibuat sama lama.'],
  ['Melebihkan', 'Exaggeration', 'Ambil inti geraknya, lalu dorong lebih jauh daripada kenyataan.', 'Orang yang menirukan tetangganya', 'Semuanya dilebihkan, sehingga tidak ada yang terasa istimewa.'],
  ['Gambar yang kokoh', 'Solid drawing', 'Tokoh punya isi, berat, dan arah. Hindari kiri dan kanan yang persis sama.', 'Orang berdiri dengan berat di satu kaki', 'Kedua tangan dan kaki kembar, sehingga tokohnya kaku.'],
  ['Daya tarik', 'Appeal', 'Enak dilihat dan mudah dikenali, termasuk tokoh jahat.', 'Semar yang langsung dikenali dari bayangannya', 'Terlalu banyak rincian. Bayangan hitamnya tidak terbaca.'],
];

/* Bab siklus jalan. [nama, bingkai per langkah, panjang langkah, naik turun, condong, ayunan tangan, kepala, angkat kaki, keterangan] */
const GAYA_JALAN = [
  ['Biasa', 12, 42, 6, .05, .55, 0, 20, 'Setengah detik untuk satu langkah. Pakai ini sebagai patokan.'],
  ['Lelah', 20, 26, 4, .22, .22, .5, 7, 'Langkah pendek, kaki terseret, kepala mendahului badan.'],
  ['Percaya diri', 13, 50, 9, -.1, .85, -.15, 26, 'Dada di depan, ayunan lebar, naik turunnya terasa.'],
  ['Mengendap', 24, 46, 12, .28, .3, -.2, 52, 'Kaki diangkat tinggi dan pelan. Badan rendah.'],
  ['Terburu-buru', 7, 52, 5, .2, .95, .05, 28, 'Hampir berlari. Dengan gambar sesedikit ini, setiap bingkai penting.'],
];

/* Bab flipbook. [latihan, lembar, cara, yang dipelajari] */
const LATIH_FLIPBOOK = [
  ['1. Garis hidup', '3', 'Jiplak satu garis tiga kali dengan tangan bebas, lalu putar', 'Gambar yang ditahan pun bisa bernapas'],
  ['2. Titik berjalan', '8', 'Rapat di awal, renggang di tengah, rapat di akhir', 'Jarak dan perlambatan'],
  ['3. Bola karet', '10', 'Gepeng hanya di satu lembar, saat menyentuh lantai', 'Berat dan bentuk'],
  ['4. Bola besi', '8', 'Pantulan pertama sudah rendah, lalu menggelinding', 'Bahan yang berbeda'],
  ['5. Daun jatuh', '16', 'Berayun kiri dan kanan, berhenti sebentar di setiap ujung', 'Lengkung'],
  ['6. Kedipan', '6', 'Mata terbuka, setengah, tutup, tutup, setengah, terbuka', 'Gerak kecil pada tokoh diam'],
  ['7. Karung melompat', '20', 'Menekuk, melompat, mendarat, mengempis, tegak lagi', 'Hampir semua prinsip sekaligus'],
];
