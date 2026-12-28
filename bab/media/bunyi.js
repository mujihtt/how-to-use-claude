/* Pemutar contoh bunyi untuk bab Prompt musik. Semua nada dibuat di browser, tanpa berkas audio. */
const BUNYI = {
  tempo: ['Tempo', [['Pelan', 'tempo pelan 70 BPM', 70], ['Sedang', 'tempo sedang 100 BPM', 100], ['Cepat', 'tempo cepat 140 BPM', 140]]],
  nada: ['Suasana', [['Cerah', 'ceria dan ringan, tangga nada C mayor', [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]]], ['Sendu', 'sendu dan tenang, tangga nada A minor', [[45, 60, 64, 69], [38, 57, 62, 65], [41, 57, 60, 65], [40, 56, 59, 64]]]]],
  alat: ['Alat', [['Petikan', 'petikan gitar akustik yang kering dan dekat', 'petik'], ['Synth', 'synthesizer hangat yang mengalun panjang', 'synth']]],
  gebuk: ['Ketukan', [['Tanpa', 'tanpa drum', 0], ['Drum', 'drum sederhana dengan bas drum di setiap ketukan', 1]]],
};
function pemutarBunyi(selesai) {
  let ctx = null, jeda = 0;
  const henti = () => { clearTimeout(jeda); ctx?.close(); ctx = null; };
  const main = v => {
    henti(); ctx = new (window.AudioContext || window.webkitAudioContext)();
    const ketuk = 60 / BUNYI.tempo[1][v.tempo][2], akor = BUNYI.nada[1][v.nada][2], alat = BUNYI.alat[1][v.alat][2], mulai = ctx.currentTime + .08;
    const utama = ctx.createGain(); utama.gain.value = .5; utama.connect(ctx.destination);
    const nada = (m, t, lama, jenis, keras, naik, saring) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      o.type = jenis; o.frequency.value = 440 * 2 ** ((m - 69) / 12); f.type = 'lowpass'; f.frequency.value = saring;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(keras, t + naik); g.gain.exponentialRampToValueAtTime(.0001, t + lama);
      o.connect(f).connect(g).connect(utama); o.start(t); o.stop(t + lama + .05);
    };
    akor.forEach((a, i) => {
      const t = mulai + i * 4 * ketuk;
      nada(a[0], t, 3.6 * ketuk, 'triangle', .3, .02, 700);
      if (alat === 'synth') a.slice(1).forEach(m => nada(m, t, 4.1 * ketuk, 'sawtooth', .09, ketuk * .8, 900));
      else [1, 2, 3, 2, 1, 2, 3, 2].forEach((k, j) => nada(a[k] + (j === 6 ? 12 : 0), t + j * ketuk / 2, .7, 'triangle', .24, .006, 2600));
      if (BUNYI.gebuk[1][v.gebuk][2]) for (let j = 0; j < 4; j++) {
        const o = ctx.createOscillator(), g = ctx.createGain(), s = t + j * ketuk;
        o.frequency.setValueAtTime(130, s); o.frequency.exponentialRampToValueAtTime(45, s + .12); g.gain.setValueAtTime(.7, s); g.gain.exponentialRampToValueAtTime(.0001, s + .2);
        o.connect(g).connect(utama); o.start(s); o.stop(s + .22); nada(108, s + ketuk / 2, .05, 'square', .05, .002, 9000);
      }
    });
    jeda = setTimeout(() => { henti(); selesai(); }, (16 * ketuk + .6) * 1000);
  };
  return {main, henti};
}
