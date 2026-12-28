/* Contoh rekaan yang dikerjakan sampai selesai. Ditampilkan contoh.js.
   jam: [kegiatan, jam, 1 bila mengerjakan / 0 bila jam tak terlihat]. {mentah} di prompt diganti bahan mentahnya. Isi lanjutannya ada di contoh-isi2.js. */
const CONTOH = [
  {n: 'Balasan chat laundry', l: 'celah', harga: 500000, biaya: 20000, untuk: 'Laundry kiloan dekat rumah. Paket 20 balasan siap pakai dan pemasangannya di WhatsApp Business.',
    pesan: `Selamat sore, Kak. Saya (nama), pelanggan yang tinggal di Jalan Melati.

Selasa pukul 19.10 saya tanya harga cuci bed cover, lalu baru dibalas Rabu pukul 08.30. Saya paham, malam memang sudah tutup. Tetapi orang yang butuh cepat bisa pindah ke laundry lain.

Saya bisa buatkan 20 balasan siap pakai supaya pertanyaan yang sama terjawab saat itu juga. Contoh satu balasan sudah saya buat, gratis. Boleh saya kirim?`,
    catat: 'Tulis kejadian yang benar-benar kamu alami. Jam dan alamat di atas hanya contoh.',
    mentah: `bed cover brp kak?
bisa sehari jadi ga
bukanya sampe jam brp
kak baju saya kok kurang 1
antar jemput ada? saya di perum griya
bisa bayar pake qris?`,
    prompt: `Usaha: laundry kiloan. Buka 07.00 sampai 20.00, Minggu tutup.
Harga resmi: cuci setrika Rp7.000/kg, minimal 3 kg. Bed cover Rp25.000. Selesai 2 hari. Kilat 1 hari: tambah Rp5.000/kg.
Bayar: tunai atau QRIS. Antar jemput: belum ada datanya.
<chat_nyata>
{mentah}
</chat_nyata>

Tulis balasan paling banyak 3 kalimat untuk tiap pertanyaan, diakhiri satu langkah berikutnya.
Tandai yang harus dijawab orang. Tulis (TANYA PEMILIK) kalau datanya tidak ada.`,
    hasil: `BED COVER
Cuci bed cover Rp25.000, selesai 2 hari ya, Kak. Kalau diantar sebelum pukul 20.00, bisa langsung kami proses. Mau diantar hari ini atau besok?

ANTAR JEMPUT
(TANYA PEMILIK: melayani Perum Griya? Berapa ongkosnya?)

BAJU KURANG
(DIJAWAB ORANG) Maaf, Kak. Boleh kirim nomor nota dan ciri bajunya? Saya cek sekarang dan kabari sebelum pukul (jam).`,
    salah: 'Untuk bed cover, draf pertama menulis “bisa selesai sehari”.', benar: 'Layanan kilat dihitung per kilo, sedangkan bed cover dihitung per lembar. Belum tentu berlaku. Tanyakan pemilik sebelum menjanjikannya.',
    tolak: 'Tidak apa-apa, Kak. Contoh balasannya tetap boleh dipakai. Kalau bulan depan chat malamnya masih menumpuk, kabari saya, ya.',
    jam: [['Mendatangi dan menawarkan', 2.5, 0], ['Mengumpulkan chat', 1, 1], ['Menyusun dan memeriksa', 2.5, 1], ['Memeriksa bersama pemilik', 1, 0], ['Memasang di ponsel', .5, 1], ['Perbaikan setelah seminggu', 1, 0]]},
  {n: 'Profil Google Maps bengkel', l: 'celah', harga: 350000, biaya: 30000, untuk: 'Bengkel motor yang jam bukanya kosong dan fotonya hanya satu. Dikerjakan pada Sabtu pagi.',
    pesan: `Pagi, Pak. Saya (nama), tinggal di belakang pasar.

Saya cari “bengkel motor dekat sini” di Maps. Bengkel Bapak muncul, tetapi jam bukanya kosong dan fotonya hanya papan nama. Orang yang bannya bocor akan mencari yang jelas buka.

Saya bisa rapikan profilnya hari Sabtu: jam buka, 10 foto, daftar layanan, dan jawaban ulasan. Biayanya Rp350 ribu, dibayar setelah Bapak melihat hasilnya di ponsel sendiri.`,
    catat: 'Buka profilnya dulu. Jangan menulis kekurangan yang tidak ada.',
    mentah: `buka jam 8 sampe magrib, jumat istirahat agak lama
ganti oli, servis ringan, tambal ban, kampas rem
matic sama bebek. moge ga terima
udah dari 2011 di sini
ulasan bintang 2: "Nunggu 3 jam padahal cuma ganti oli"`,
    prompt: `Tulis isi profil Google Maps untuk bengkel motor dari catatan ini:
<catatan>
{mentah}
</catatan>

1. Deskripsi paling banyak 500 huruf, bahasa sehari-hari, tanpa kata “terbaik” atau “termurah”
2. Daftar layanan, satu baris satu layanan
3. Balasan untuk ulasan bintang 2: akui, jelaskan tanpa membantah, beri jalan keluar
4. Daftar hal yang harus dipastikan ke pemilik

Jangan menambah layanan, jam, atau janji yang tidak ada di catatan.`,
    hasil: `DESKRIPSI
Bengkel motor di belakang pasar sejak 2011. Melayani ganti oli, servis ringan, tambal ban, dan kampas rem untuk motor matic dan bebek. Belum melayani moge. Chat dulu kalau ingin tahu antreannya.

BALASAN ULASAN
Maaf sudah menunggu selama itu, Kak. Seharusnya kami beri tahu perkiraan waktunya sejak awal. Lain kali boleh chat dulu, supaya Kakak tahu antreannya sebelum datang.

PASTIKAN
Jam tutup yang tepat, jam istirahat Jumat, dan apakah chat selalu dibalas.`,
    salah: 'Draf pertama menulis “melayani panggilan darurat 24 jam”.', benar: 'Tidak ada di catatan. Kalimat seperti ini membuat orang datang tengah malam ke bengkel yang tutup, lalu memberi bintang satu.',
    tolak: 'Baik, Pak. Jam bukanya bisa Bapak isi sendiri lewat aplikasi Google Maps, gratis. Kalau butuh bantuan foto dan ulasannya, saya siap.',
    jam: [['Mencari dan menawarkan', 2, 0], ['Foto di bengkel', 1.5, 1], ['Menulis dan mengisi profil', 1.5, 1], ['Menunggu dan membantu verifikasi', 1, 0], ['Perjalanan', 1, 0]]},
];
