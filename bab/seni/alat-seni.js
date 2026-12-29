/* Dipakai bab yang bisa mengunduh karya. Berkasnya dibuat di perangkat pembaca. */
const unduhBerkas = (isi, nama) => {
  const u = URL.createObjectURL(isi), a = document.createElement('a');
  a.href = u; a.download = nama; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
};
const gayaKanvas = 'width:100%;height:auto;display:block;border-radius:5px;border:1px solid #2a0d2433';
