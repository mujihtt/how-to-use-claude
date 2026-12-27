/* Tombol "Coba ke Claude" yang dipakai bersama. Hanya muncul saat halaman dibuka sebagai artifact di claude.ai. */
const kotakClaude = (id, label, judul = 'Jawaban Claude') => `<div id="${id}" hidden><button type="button" class="t u" data-kirim>${label}</button> <button type="button" class="t" data-stop hidden>Hentikan</button>
  <p class="kecil" style="margin-top:8px">Memakai kuota akun Claude milikmu. Jangan sertakan data rahasia.</p><div class="kotak" data-jwb hidden><strong>${judul}</strong><pre></pre><button type="button" class="salin">Salin</button></div></div>`;

/* siapkan() mengembalikan {teks} atau {galat}. selesai(jawaban) dipanggil bila berhasil. Hasilnya fungsi pembersih. */
function pasangClaude(el, siapkan, selesai) {
  const $ = s => el.querySelector(s), pre = $('[data-jwb] pre'), tb = $('[data-kirim]'), stop = $('[data-stop]'), salin = $('.salin');
  let sample = null, batal = null, hidup = true;
  window.claude?.use?.('sample').then(s => { sample = s; if (s && hidup) el.hidden = false; }).catch(() => {});
  tb.onclick = async () => {
    const {teks, galat} = siapkan();
    $('[data-jwb]').hidden = false; salin.hidden = true;
    if (galat) { pre.textContent = galat; return; }
    const kendali = batal = new AbortController();
    tb.disabled = true; stop.hidden = false; pre.textContent = 'Menunggu jawaban…';
    try {
      const r = await sample(teks, {signal: kendali.signal, modelTier: 'default', onText: ({text}) => { pre.textContent = text; }});
      pre.textContent = r.text + (r.truncated ? '\n\n(Jawaban terpotong karena terlalu panjang.)' : '');
      salin.hidden = false;
      if (hidup) selesai?.(r.text);
    } catch (e) {
      pre.textContent = kendali.signal.aborted ? (e?.text || 'Dihentikan.')
        : e?.code === 'rate_limited' ? 'Batas pemakaian tercapai. Coba lagi nanti.'
        : e?.code === 'not_granted' ? 'Izin tidak diberikan. Kamu tetap bisa menyalin promptnya.'
        : 'Claude belum bisa menjawab. Salin promptnya dan coba langsung di aplikasi.';
      if (e?.code === 'not_granted') tb.hidden = true;
    } finally { tb.disabled = false; stop.hidden = true; }
  };
  stop.onclick = () => batal?.abort();
  return () => { hidup = false; batal?.abort(); };
}
