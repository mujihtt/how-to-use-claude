/* Potongan tampilan yang dipakai banyak bab Bercerita. */
const barisPilih = (k, nama, label) => `<div class="baris" role="group" aria-label="${label}">${nama.map((n, i) => `<button type="button" class="t" data-${k}="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div>`;
const tandaiPilih = (akar, k, i) => akar.querySelectorAll(`[data-${k}]`).forEach(b => b.setAttribute('aria-pressed', +b.dataset[k] === i));
const petakIsi = x => `<div class="petak tiga">${x.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div>`;
const alirIsi = x => `<ol class="alir">${x.map(([n, t]) => `<li><h3>${n}</h3><p>${t}</p></li>`).join('')}</ol>`;
const tabelIsi = (kepala, x) => `<table class="stack"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${x.map(r => `<tr>${r.map((s, i) => `<td data-l="${kepala[i]}">${i ? s : `<strong>${s}</strong>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
