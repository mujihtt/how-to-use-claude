/* Pesan latihan. Semuanya buatan penyusun. [dari, isi, 1 kalau harus berhenti, yang ditekan, alasannya] */
const PESAN_TIPU = [
  ['Telepon, suaranya seperti adikmu', '“Kak, aku kecelakaan. Ini pakai HP orang. Tolong transfer Rp3 juta ke rumah sakit sekarang. Jangan bilang Ibu dulu.”', 1, 'Takut dan rahasia', 'Suara bisa ditiru. Tutup, lalu telepon nomor adikmu yang lama. Larangan memberi tahu orang lain adalah tanda paling jelas.'],
  ['Notifikasi aplikasi bankmu', '“Transaksi Rp85.000 di minimarket berhasil. Bukan Anda? Hubungi nomor di belakang kartu.”', 0, '', 'Tidak meminta kode, tautan, atau uang. Nomornya juga kamu cari sendiri di kartumu. Kalau ragu, buka aplikasinya langsung.'],
  ['Pembeli di chat', '“Sudah saya transfer Rp750.000 ya, kelebihan Rp500.000. Ini buktinya. Tolong kembalikan sekarang, saya buru-buru.”', 1, 'Buru-buru dan rasa tidak enak', 'Gambar bukti transfer bisa dipalsukan. Cek saldo di aplikasi bankmu. Kalau uangnya belum masuk, tidak ada yang perlu dikembalikan.'],
  ['Video di media sosial', 'Seorang tokoh terkenal berkata, “Program ini sudah dijamin. Modal Rp500 ribu menjadi Rp5 juta dalam seminggu.”', 1, 'Percaya pada tokoh dan tergiur', 'Wajah dan suara tokoh bisa dibuat dengan AI. Untung pasti dalam seminggu sudah cukup menjadi alasan berhenti.'],
  ['Pelanggan lama', '“Mas, bisa kirim daftar harga untuk 50 kotak? Kalau cocok, DP minggu depan.”', 0, '', 'Tidak ada tekanan, dan yang diminta memang informasi untuk umum. Kerjakan seperti biasa.'],
  ['Orang yang mengaku petugas bank', '“Rekening Bapak akan diblokir malam ini. Sebutkan kode yang baru masuk supaya bisa kami amankan.”', 1, 'Takut dan tunduk pada petugas', 'Kode itu kunci rekeningmu. Jangan berikan kepada siapa pun. Tutup, lalu hubungi bank lewat nomor resminya.'],
  ['Teman baru dari aplikasi kencan', '“Aku sayang kamu. Aku ajari cara investasi yang biasa kupakai, mulai kecil dulu saja. Kemarin kamu sudah bisa menarik Rp100 ribu, kan?”', 1, 'Rasa sayang dan bukti kecil', 'Penarikan kecil yang berhasil dipakai untuk membangun percaya sebelum setoran besar. Kedekatan dan ajakan menyetor uang jangan dicampur.'],
  ['Jasa pengembalian dana', '“Kami dari tim pemulihan. Uang Ibu yang tertipu sudah ditemukan. Bayar administrasi Rp350 ribu supaya cair.”', 1, 'Harapan', 'Korban sering didekati lagi. Jangan membayar siapa pun untuk mencairkan uangmu. Tanyakan ke Kontak OJK 157.'],
];
/* [yang ditekan, kalimat yang sering dipakai, jawabanmu] */
const TOMBOL_TIPU = [
  ['Waktu', '“Tinggal sepuluh menit.”', '“Kalau harus sekarang, jawabanku tidak.”'],
  ['Takut', '“Akun Anda akan diblokir.”', '“Saya hubungi kantornya sendiri.”'],
  ['Petugas', '“Saya dari bank, kepolisian, atau pajak.”', '“Saya tutup dulu, lalu menelepon nomor resminya.”'],
  ['Tergiur', '“Untungnya pasti.”', '“Kalau pasti, kenapa butuh uangku?”'],
  ['Sayang', '“Kalau kamu percaya aku…”', '“Aku percaya kamu. Aku tetap tidak mengirim uang.”'],
  ['Ikut orang', '“Teman-temanmu sudah untung.”', 'Tanya langsung ke temannya, lewat telepon.'],
  ['Telanjur', '“Setor sekali lagi supaya yang kemarin bisa cair.”', '“Aku berhenti di sini.”'],
  ['Rahasia', '“Jangan bilang siapa-siapa.”', 'Ceritakan kepada satu orang, saat itu juga.'],
];
