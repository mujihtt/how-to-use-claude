/* Kolom, contoh, dan pemeriksa untuk perakit prompt musik. */
/* Suku kata dihitung dari huruf hidup. “ai”, “au”, dan “oi” di akhir kata dihitung satu. */
const sukuKata = b => (b.toLowerCase().match(/[a-z]+/g) || []).reduce((n, k) => n + (k.replace(/(ai|au|oi)$/, 'a').match(/[aiueo]/g) || []).length, 0);
const barisLirik = t => t.split('\n').map(x => x.trim()).filter(x => x && !/^\[.*\]$/.test(x));
const RAKIT_MUSIK = {
  id: 'musik', hasil: 'Prompt musik',
  kolom: [['genre', 'Jenis musik', 'Pop akustik, dangdut koplo, lo-fi', 1], ['suasana', 'Suasana', 'Hangat, santai', 1], ['alat', 'Alat musik', 'Gitar akustik, cajon', 1], ['tempo', 'Tempo', '100 BPM', 1], ['vokal', 'Vokal (tulis “tanpa vokal” untuk musik latar)', 'Perempuan, suara rendah dan hangat', 1], ['panjang', 'Panjang dan susunan', '30 detik, langsung masuk chorus', 1], ['tanpa', 'Yang tidak boleh ada', 'Gitar listrik, tepuk tangan', 1], ['lirik', 'Lirik (boleh kosong)', '[Verse]\nTulis satu kalimat per baris', 7]],
  contoh: [
    ['Jingle jualan', {genre: 'Pop akustik ringan', suasana: 'Ceria, seperti mengajak teman makan', alat: 'Ukulele, cajon, tepuk tangan di chorus', tempo: '112 BPM', vokal: 'Perempuan, suara cerah, pengucapan jelas', panjang: 'Sekitar 30 detik, tanpa pembuka panjang', tanpa: 'Gitar listrik, suara dubbing iklan', lirik: '[Verse]\nNasi hangat baru matang\nPerut lapar tak sabaran\n[Chorus]\nTambah sambal, tambah nasi (tambah nasi)\nSatu suap, minta lagi (minta lagi)\nTambah sambal, tambah nasi\nPiring kosong isi lagi'}],
    ['Musik latar video', {genre: 'Lo-fi hip hop', suasana: 'Tenang dan fokus', alat: 'Piano elektrik lembut, bas akustik, derau piringan hitam yang tipis', tempo: '78 BPM', vokal: 'Tanpa vokal', panjang: 'Sekitar 60 detik, rata dari awal sampai akhir supaya tidak mengganggu narasi', tanpa: 'Melodi yang menonjol, perubahan mendadak', lirik: ''}],
    ['Lagu untuk seseorang', {genre: 'Balada pop dengan piano', suasana: 'Haru tetapi tidak sedih', alat: 'Piano di awal, dawai masuk di chorus', tempo: '72 BPM', vokal: 'Laki-laki, suara tengah, lembut dan dekat', panjang: '2 menit: [Intro] [Verse 1] [Chorus] [Verse 2] [Chorus] [Outro]', tanpa: 'Drum keras', lirik: '[Verse 1]\nLampu dapur masih menyala\nBau kopi sebelum pagi\nKau siapkan bekal bertiga\nLalu berangkat sendiri\n[Chorus]\nTerima kasih untuk pagi\nYang tak pernah kau ceritakan\nBaru sekarang aku mengerti\nLelah yang kau sembunyikan'}],
    ['Pembuka podcast', {genre: 'Funk instrumental', suasana: 'Percaya diri dan santai', alat: 'Bas yang menonjol, drum kering, terompet pendek', tempo: '104 BPM', vokal: 'Tanpa vokal', panjang: '12 detik, berhenti tegas di akhir', tanpa: 'Bagian akhir yang memudar', lirik: ''}],
  ],
  susun: v => {
    const t = k => v[k].trim().replace(/[.\s]+$/, ''), h = [], diam = /tanpa vokal|instrumental/i.test(v.vokal);
    const gaya = [t('genre'), t('suasana'), t('alat'), t('tempo'), t('vokal'), t('panjang')].filter(Boolean).map(x => x + '.');
    if (gaya.length) h.push(gaya.join(' '));
    if (!diam && v.lirik.trim()) h.push('Nyanyikan dalam bahasa Indonesia. Pakai lirik ini tanpa mengubah kata.');
    if (t('tanpa')) h.push(`Tanpa: ${t('tanpa').toLowerCase()}.`);
    if (!diam && v.lirik.trim()) h.push(`\nLyrics:\n${v.lirik.trim()}`);
    return h.join('\n');
  },
  periksa: v => {
    const s = [], b = barisLirik(v.lirik), n = b.map(x => sukuKata(x.replace(/\(.*?\)/g, ''))), diam = /tanpa vokal|instrumental/i.test(v.vokal);
    if (!v.genre.trim()) return ['Mulai dari jenis musiknya. Ini yang paling menentukan hasil.'];
    if (!/\d+\s*bpm/i.test(v.tempo)) s.push('Tulis tempo dalam BPM. 70 terasa pelan, 100 seperti langkah kaki, 140 cepat.');
    if (!v.alat.trim()) s.push('Sebutkan dua atau tiga alat musik. Kalau kosong, AI memilih menurut jenis musiknya.');
    if (!v.vokal.trim()) s.push('Tulis jenis suaranya, atau “tanpa vokal”.');
    if (diam && b.length) s.push('Vokalnya “tanpa vokal”, jadi lirikmu tidak ikut disalin.');
    if (!diam && b.length && !/^\s*\[/m.test(v.lirik)) s.push('Beri tanda bagian, misalnya [Verse] dan [Chorus], supaya chorus-nya terdengar berbeda.');
    if (!diam && b.length > 1 && Math.max(...n) - Math.min(...n) > 4) s.push(`Panjang barisnya jauh berbeda: ${Math.min(...n)} sampai ${Math.max(...n)} suku kata. Samakan supaya enak dinyanyikan.`);
    if (/\b(seperti|mirip|ala|gaya)\s+[A-Z]/.test(v.genre + '. ' + v.vokal)) s.push('Jangan memakai nama penyanyi. Tulis ciri suaranya: serak, tinggi, atau berbisik.');
    return s;
  },
};
