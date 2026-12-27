/* Tema terang/gelap + aksesibilitas SIPANKUM v2.5.6 diterapkan
   sebelum CSS dimuat agar tidak ada kedip: pilihan tersimpan di
   perangkat menang, tema awal mengikuti preferensi sistem bila
   belum pernah memilih. Berkas luar (bukan skrip inline) agar
   Content-Security-Policy dapat melarang skrip inline. */
(function () {
  var t = '';
  try { t = localStorage.getItem('sipankum-tema') || ''; } catch (e) {}
  if (t !== 'gelap' && t !== 'terang') {
    t = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches
      ? 'gelap' : 'terang';
  }
  var d = document.documentElement;
  d.dataset.tema = t;
  d.style.colorScheme = t === 'gelap' ? 'dark' : 'light';
  var m = document.getElementById('meta-tema');
  if (m) m.setAttribute('content', t === 'gelap' ? '#071a12' : '#0b3d2a');
  try {
    var a = JSON.parse(localStorage.getItem('sipankum-aksesibilitas') || '{}') || {};
    d.dataset.ukuranTeks = (a.teks === 'besar' || a.teks === 'sangat-besar')
      ? a.teks : 'normal';
    if (a.kontras) d.dataset.kontrasTinggi = '1';
    if (a.gerak) d.dataset.kurangiGerak = '1';
    if (a.tautan) d.dataset.garisTautan = '1';
    if (a.audio) d.dataset.bacaAudio = '1';
  } catch (e) { d.dataset.ukuranTeks = 'normal'; }
})();
