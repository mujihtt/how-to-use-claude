/* Bahan bab takut ditolak. Contohnya buatan penyusun. */
/* [keadaan, kata kepala, kemungkinan lain, balasan] */
const TOLAK_KEADAAN = [
  ['Tawaran jasa', 'Jasaku tidak bagus.', 'Belum butuh, belum ada anggaran, sudah punya orang, atau pesannya belum terbaca.', 'Baik, terima kasih sudah dijawab. Kalau nanti butuh, saya masih di nomor ini. Boleh tahu apa yang kurang cocok?'],
  ['Lamaran kerja', 'Aku tidak layak bekerja di mana pun.', 'Pelamarnya ratusan, posisinya diisi orang dalam, atau satu syarat tidak terpenuhi.', 'Terima kasih atas kesempatannya. Kalau berkenan, satu hal apa yang bisa saya perbaiki untuk lamaran berikutnya?'],
  ['Mengajak berteman atau berkencan', 'Aku tidak menarik bagi siapa pun.', 'Ia sedang tidak ingin, sudah punya orang lain, atau memang tidak cocok. Ia tidak wajib menjelaskan.', 'Oke, terima kasih sudah jujur.'],
  ['Meminta bantuan', 'Aku merepotkan.', 'Waktunya tidak pas, atau ia tidak mampu tetapi sungkan mengatakannya.', 'Tidak apa-apa, aku cari cara lain. Terima kasih ya.'],
  ['Menaikkan harga', 'Aku serakah.', 'Pembelinya punya batas uang. Itu tidak mengubah biayamu.', 'Saya mengerti. Untuk anggaran itu, saya bisa kerjakan versi yang lebih kecil.'],
  ['Karya atau ide', 'Ideku bodoh.', 'Penjelasannya belum jelas, waktunya salah, atau penilainya mencari hal lain.', 'Terima kasih. Bagian mana yang membuat ragu?'],
];
/* Dari ringan ke berat. Tidak ada yang merugikan orang lain. */
const TOLAK_TANGGA = ['Tanya jam atau arah kepada orang yang tidak kamu kenal', 'Minta tambahan sambal atau kantong kertas', 'Tanya apakah barang ini bisa kurang sedikit harganya', 'Minta pendapat jujur tentang satu hasil kerjamu', 'Ajak satu kenalan minum kopi', 'Minta tolong dengan tugas yang selesai dalam sepuluh menit', 'Tawarkan jasamu ke satu orang', 'Sebut harga penuhmu tanpa langsung menurunkannya', 'Minta testimoni kepada pelanggan lama', 'Ajukan hal yang sudah lama ingin kamu minta'];
