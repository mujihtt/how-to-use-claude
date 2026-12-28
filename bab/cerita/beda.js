/* Membandingkan dua naskah kata demi kata. Hasil: [[jenis, kata]...], jenis: 0 sama, -1 dibuang, 1 ditambah. */
function bedaKata(lama, baru) {
  const a = lama.match(/\S+/g) || [], b = baru.match(/\S+/g) || [], n = a.length, m = b.length, h = [];
  const t = Array.from({length: n + 1}, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { h.push([0, a[i++]]); j++; }
    else if (i < n && (j >= m || t[i + 1][j] >= t[i][j + 1])) h.push([-1, a[i++]]);
    else h.push([1, b[j++]]);
  }
  return h;
}
/* Kata yang berurutan dan sejenis digabung supaya garisnya menyambung. */
function tampilBeda(h) {
  const g = [];
  h.forEach(([k, w]) => { const x = g[g.length - 1]; x && x[0] === k ? x[1].push(w) : g.push([k, [w]]); });
  return g.map(([k, w]) => { const t = esc(w.join(' ')); return k < 0 ? `<del style="opacity:.6">${t}</del>` : k ? `<ins style="background:var(--kuning);color:#2a0d24;text-decoration:none;padding:1px 3px;border-radius:3px">${t}</ins>` : t; }).join(' ');
}
