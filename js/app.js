/* SIPANKUM Modern v2.5.7 — beranda publik langsung tampil (pasangan backend v1.8.9): rute publik dirender
   segera dari cache publik atau kerangka awal tanpa menunggu jawaban GAS; boot, sesi, dan data halaman
   diambil paralel lalu disegarkan diam-diam sesudahnya; Beranda/Layanan memakai publik.templateList dari
   cache dan tidak memblokir render bila belum ada. Sebelumnya v2.5.6 — keamanan lanjutan (pasangan backend
   v1.8.9, deploy frontend sesudah backend; kontrak action persis
   backend, tanpa action cadangan/tebakan): nonce kriptografis
   sekali pakai per render tombol Google dikirim bersama
   credential + label perangkat ke auth.googleLogin (tidak
   disimpan); sesi idle 60 menit/absolut 12 jam dengan pesan
   awam + cache bersih; Akun Saya memuat auth.sesiList +
   auth.sesiCabut {idSesi}/auth.sesiCabutLain/auth.sesiCabutSemua;
   RBAC petugas dipersempit di UI (CatatanInternal khusus admin,
   CRM paginasi + field petugas backend + ekspor/hapus khusus
   admin, pengecualian jadwal khusus admin, transisi status
   terbatas); menu admin Keamanan & Backup (backup.status/buat/
   pasangTrigger/hapusTrigger/validasiRestore {nama} yang TIDAK
   menimpa data, retensi.laporan + retensi.purge berpayload hari
   eksplisit dan mati bawaan di backend, audit.verifikasi,
   sistem.statusKeamanan, token Fonnte hanya terisi/tidak); CSP tanpa unsafe-inline
   pada style-src dan tanpa img http (style inline diganti
   kelas utilitas, batang dinamis data-persen via CSSOM);
   unggahan dicek ukurannya sebelum dibaca/base64; galat
   generik tersanitasi; lookup peta hasOwnProperty. Menu satu
   baris, login, janji, WA, template, mobile tanpa melayang
   dipertahankan. Sebelumnya v2.5.5 — menu desktop satu baris
   + Aksesibilitas ikon saja (pasangan backend v1.8.8): cache sesi
   ber-allowlist (data staf sensitif hanya memori, lihat api.js),
   CSP meta + header Vercel tanpa mematahkan GIS/font/aset/API
   GAS/Lenis/Baca Audio (skrip tema awal jadi berkas luar,
   handler inline dihapus), URL unduhan template divalidasi
   https host Drive/Google sebelum diklik, unggah/ganti berkas/
   publish Contoh Dokumen khusus ADMIN (PETUGAS hanya melihat
   daftar + keterangan), notif.kuras hanya sesudah aksi staf
   login, Turnstile opsional di form janji publik bila setting
   TURNSTILE_SITE_KEY terisi (token dikirim sebagai
   turnstileToken, kosong = form seperti sebelumnya), dan pesan
   batas laju/anti-spam janji+status berbahasa awam. UI, header,
   login Google personalized, bottom nav, tanpa FAB, dan fitur
   lama dipertahankan. Sebelumnya v2.5.3 — Masuk dengan Google di halaman Masuk
   Petugas (Google Identity Services dimuat malas hanya di
   halaman login; tombol resmi GIS di atas form nama pengguna/
   kata sandi lama dengan pemisah "atau", login lama tetap utuh;
   Client ID dari publik.boot settings.GOOGLE_OAUTH_CLIENT_ID,
   kosong/backend lama = tombol nonaktif "Masuk Google belum
   diaktifkan admin"; callback credential dikirim ke action
   auth.googleLogin lalu masuk Ruang Petugas persis login lama
   termasuk _sesudah auth.boot + dash.data; tidak ada Client
   Secret dan kata sandi Google tidak pernah diminta frontend).
   Admin: menu Pengguna punya kolom/isian Email Google (field
   Email, disimpan lewat pengguna.simpan) dan menu Pengaturan
   punya isian Google OAuth Client ID (GOOGLE_OAUTH_CLIENT_ID).
   Sebelumnya badge kecil Jam Layanan dihapus
   (pasangan backend v1.8.6): baris Datang langsung dan
   Konsultasi Via WhatsApp di card Jam Layanan cukup label +
   hari/jam, status hanya di badge utama atas card (tidak ada
   lagi "Tutup hari ini" berulang tiga kali); status dua layanan
   berbeda dijelaskan satu kalimat ringkas di bawah baris.
   Sebelumnya Bantuan Hukum Cuma-Cuma: bagian baru di menu
   Informasi sesudah Tentang
   POSBAKUM berisi 13 lembaga bantuan hukum gratis periode
   2025–2027 dengan pencarian nama/kota/alamat, filter akreditasi
   Semua/A/B/C, hitungan aria-live, kartu nama + lencana
   Akreditasi + alamat + kota + kontak (tombol Telepon tel: untuk
   semua nomor; tombol WhatsApp wa.me/62 hanya Handphone 11–13
   digit diawali 08, dua nomor pendek bawaan 08127318907 dan
   0811750850 hanya Telepon); card lebar Bantuan Hukum Cuma-Cuma
   di Beranda tepat di bawah empat card utama dan di halaman
   Layanan sesudah kartu layanan, tombol Lihat daftar lembaga
   menuju bagian itu lewat data-gulir bantuan-hukum (pindah
   #informasi lalu gulir + fokus judul). Data dari
   publik.konten.bantuanHukum {periode, daftar} backend v1.8.6;
   backend lama yang belum mengirimnya memakai cadangan 13
   lembaga yang sama di frontend, jadi halaman tetap tampil
   sebelum backend diperbarui. Admin Konten & FAQ dapat
   mengubah daftar (panel Bantuan Hukum Cuma-Cuma: tambah/ubah/
   hapus + Reset ke daftar bawaan lewat action ADMIN
   bantuanHukum.simpan/bantuanHukum.reset; ubah daftar butuh
   backend v1.8.6, simpan pada backend lama gagal dengan pesan
   server apa adanya). Aksesibilitas/Baca Audio tetap: label
   pencarian/filter jelas, tombol berlabel, fokus judul saat
   gulir. Sebelumnya empat card Beranda rapi satu set
   (pasangan backend v1.8.5): ikon Buat Janji Temu, Konsultasi via
   WhatsApp, Contoh Dokumen, Jam Layanan satu gaya hijau zamrud-
   emas, teks status ringkas (badge + buka berikutnya + aksi),
   jadwal tampil sekali sebagai baris jadwal/info tiap card,
   isi tengah seimbang, tombol bawah sejajar selebar card.
   Sebelumnya jam konsultasi WhatsApp sendiri: card Konsultasi
   WhatsApp Beranda +
   Layanan dan tautan WA Lainnya menampilkan jadwal WA
   Senin–Kamis 08.00–16.00 WIB (dari aturan WHATSAPP, bawaan itu
   bila backend lama belum mengirim barisnya) dengan status jam WA
   sendiri, terpisah dari datang langsung Senin–Kamis
   08.00–11.00 WIB; card Jam Layanan dua baris (Datang langsung +
   Konsultasi Via WhatsApp), badge utama tidak bertentangan,
   keterangan tutup/libur tampil sekali
   (kalimat "Tidak ada jam layanan…" yang mirip didedupe di
   frontend agar backend lama pun tidak dobel); admin Jadwal &
   Libur dapat mengatur aturan/pengecualian Konsultasi WhatsApp
   tanpa mengubah opsi janji tatap muka/online; footer otomatis
   menyebut jam datang langsung dan jam WhatsApp terpisah.
   Sebelumnya Panel Statistik Pengunjung ringkas
   (pasangan backend v1.8.4): keterangan publik satu kalimat pendek
   buatan frontend (keteranganDefinisi backend tidak ditampilkan,
   jadi nama field teknis tidak pernah tampil ke publik), label
   publik tanpa kata unik persis Total Pengunjung, Pengunjung
   Hari Ini, 7 Hari Terakhir, Bulan Ini, Tahun Ini, dan definisi
   menu admin ringkas (admin boleh tetap teknis); angka/definisi
   hitungan tetap.
   Sebelumnya status layanan satu sumber + Statistik Pengunjung
   perangkat unik:
   kartu janji/WA/Jam Layanan Beranda, kartu Layanan, formulir janji,
   dan tautan WA memakai status yang sama dari statusLayanan server
   bila ada, atau hitung lokal dari saklar/jam/libur boot bila backend
   lama — badge tidak lagi hanya dari saklar sehingga "Dibuka" tidak
   bertentangan dengan "Tutup hari ini"; janji hari layanan berikut
   tetap dapat dibuat dan pesan WA tetap dapat dikirim saat tutup.
   kunjungan.catat kini membawa perangkatId UUID acak persisten
   localStorage yang SAMA dengan ID klik konsultasi WA (bukan sidik
   jari, tanpa nama/nomor/IP) agar server menghitung perangkat unik
   tiap periode; panel footer dan menu admin Statistik Pengunjung berlabel
   unik + keterangan mulaiDicatatUnik bila backend mengirimnya,
   backend lama memakai label/keterangan lama apa adanya.
   Sebelumnya Statistik & Laporan enam kartu KPI: Total
   permohonan janji, Orang unik janji (satu nomor WhatsApp dihitung
   satu, nomor tidak ditampilkan), Klik konsultasi WhatsApp, Perangkat
   unik konsultasi WA (satu perangkat dihitung satu, bukan orang unik
   mutlak; mulai dicatat sejak fitur aktif, tanggal backend
   v1.8.3 konsultasiUnikMulaiDicatat ditampilkan bila ada), Contoh
   dokumen terunduh, Rata-rata konfirmasi + panel per status/cara/
   kategori tetap. Backend lama tanpa janjiOrangUnik/
   konsultasiPerangkatUnik tampil tanda — + catatan perlu backend
   v1.8.3/terbaru, bukan angka karangan/error generik. Klik konsultasi
   WA mengirim perangkatId UUID acak persisten localStorage (bukan
   sidik jari; tanpa localStorage klik tetap tercatat tanpa ID, tautan
   WA tidak dihalangi). Statistik Pengunjung publik dan RBAC tidak
   berubah. Sebelumnya footer publik tiga kolom sejajar presisi, panel
   Statistik Pengunjung penuh tanpa ruang kosong (judul persis
   "Statistik Pengunjung"; keterangan sejajar Total Pengunjung di
   bawah judul, kisi angka 2x2 meregang mengisi tinggi kolom):
   merek/kontak, Tautan Resmi, Statistik Pengunjung satu baris desktop
   (menumpuk rapi di tablet/HP; panel tetap tampil bila kolom Tautan
   Resmi disembunyikan/kosong maupun footer disembunyikan, tidak dobel;
   pratinjau Pengaturan Footer hanya penanda posisi, tanpa data
   statistik hidup) + menu Statistik Pengunjung ADMIN diperbaiki:
   backend lama v1.8.0 tetap menampilkan hari ini/7/30 hari/grafik/
   halaman/perangkat dengan tanda Bulan Ini/Tahun Ini/Total perlu
   backend v1.8.1/terbaru, action tidak dikenal/gagal berpesan
   spesifik (bukan layar generik), dan Coba Lagi mengambil data
   segar melewati cache/promise prefetch yang gagal. Backend tetap
   v1.8.1. Sebelumnya gulir halus Lenis 1.3.32 (MIT,
   darkroom.engineering, self-host di js/vendor/ + LICENSE-lenis.txt)
   HANYA halaman publik: berkas vendor dimuat malas saat browser idle
   sesudah render publik pertama, instans dihancurkan (destroy) saat
   masuk Ruang Petugas/login, modal/drawer terbuka, Kurangi gerakan
   atau prefers-reduced-motion aktif, atau Baca Audio aktif, lalu
   dibuat lagi tepat saat kembali ke halaman publik bila syarat
   terpenuhi. Sentuh HP dan keyboard tetap native (syncTouch dan
   smoothKeyboard mati), hash tetap milik router (anchors mati),
   area gulir dalam/modal/tabel tidak dihaluskan. Backend tetap
   v1.8.1. Sebelumnya panel Statistik Pengunjung di atas footer publik
   (digit kotak Total Pengunjung + Hari Ini/7 Hari Terakhir/
   Bulan Ini/Tahun Ini dari action publik statistikSitus.data backend
   v1.8.1, dimuat idle sesudah render, gagal tampil tanda — tanpa angka
   karangan; menu Statistik Pengunjung ADMIN menampilkan kelima angka
   yang sama — hari ini, 7 hari, Bulan Ini, Tahun Ini, Total Pengunjung —
   + keterangan mulai dicatat yang sama) dan
   Baca Audio di menu Aksesibilitas (saklar tersimpan di perangkat, teks
   yang ditunjuk/difokuskan/diketuk dibacakan suara id-ID perangkat bila
   ada, tombol Berhenti Membaca melayang + di panel, sorotan teks yang
   dibaca, berhenti saat dimatikan/pindah halaman; tidak membaca teks
   tersembunyi atau isi input/kata sandi). Sebelumnya formulir janji:
   langkah 1/2/3 sama-sama di
   dalam card (judul di dalam card, bukan legend di tepi); menu
   Aksesibilitas di header publik + Ruang Petugas (ukuran teks, kontras
   tinggi, kurangi gerakan, garis bawah tautan, atur ulang; tersimpan di
   perangkat, diterapkan sejak awal); statistik pengunjung anonim
   (kunjungan.catat sekali per halaman publik per sesi; menu Statistik
   Pengunjung khusus ADMIN). Sebelumnya halaman Layanan tanpa card pertemuan tambahan
   (judul + card Datang langsung dihapus atas permintaan Raihan; tiga
   card layanan, route janji/status, dan fitur lain tetap). Sebelumnya
   footer publik rapat ala referensi PTUN:
   judul kolom berikon tautan + garis bawah tipis, tautan berikon
   chevron di kiri, kontak berikon lokasi/telepon/surat sejajar,
   garis pemisah bawah + hak cipta tengah; isi tetap Pengaturan Footer.
   Sebelumnya Ruang Petugas ala dashboard: sidebar kiri
   menu ikon aktif hijau-emas + profil/Keluar di bawah, bilah atas
   pencarian/lonceng/tema/identitas, KPI tautan saringan + grafik
   kapasitas hari ini faktual dari dash.data (backend tetap v1.7.0),
   daftar janji terdekat, panel perhatian, kalender klik-tanggal,
   kapasitas hari ini. RBAC, route, action, dan cache turbo sama.
   Sebelumnya: tipografi footer dirapikan (skala/ritme Laras,
   font sistem dipertahankan, kontak per span);
   logo SI-PANKUM Lengkung Pendamping terpasang
   (header, footer, pratinjau pengaturan, favicon, ikon PWA/maskable);
   URL lambang admin tetap menang bila terisi.
   Sebelumnya Turbo: router konkuren anti-balapan (klik menu langsung merespons,
   render lama tidak menimpa), segarkan diam sesudah revalidasi SWR (gulir tetap,
   tanpa kedip), F5 sesi staf tampil seketika dari sessionStorage per pengguna
   lalu revalidasi diam, prefetch idle per peran + niat, muat awal 1 batch,
   notifikasi/pengaturan sejajar 1 perjalanan, hero diperkecil, aset defer.
   Tetap jalan dengan backend lama tanpa batch/_sesudah (cadangan otomatis).
   Sebelumnya: Pengaturan Footer khusus ADMIN (FOOTER_JSON + pratinjau langsung)
   dan notifikasi WA jujur — Coba lagi hanya Gagal/Antri, template petugas
   terpisah, catatan opt-out promosi vs transaksional, error lima jenis,
   uji kirim admin (notif.ujiKirim), panel kesiapan (notif.status).
   Gaya card Buat Janji Temu disamakan dengan card Konsultasi
   WhatsApp, Contoh Dokumen, dan Jam Layanan di beranda maupun Layanan.
   Bilah identitas hijau tua+emas+logo selalu tampil, bahasa resmi-sopan
   (copy final Dita), wizard Janji Temu 3 langkah. Route hash, nama action,
   payload (termasuk honeypot+mulaiIsi) dan hak akses TIDAK berubah. Semua data server di-escape; CMS teks biasa, bukan HTML bebas.
   Jam selalu per cara dari boot; nama libur hanya dari KeteranganPublik;
   tidak ada jam berikutnya/gabungan karangan, lambang, atau foto karangan. */
'use strict';
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ikon = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const S = { boot: null, pengguna: null, badge: {}, promptPasang: null };
/* Lookup peta aman: kunci 'constructor'/'__proto__' dari server atau
   pengguna tidak pernah lolos sebagai nilai peta (hasOwnProperty). */
const ambilPeta = (peta, kunci) =>
  (peta && Object.prototype.hasOwnProperty.call(peta, kunci)) ? peta[kunci] : undefined;
/* Batang dinamis (kapasitas/statistik) tanpa style inline agar CSP
   dapat melarang style inline: data-*-persen diterapkan lewat CSSOM
   oleh observer ini, termasuk isi modal/render susulan. */
function terapkanPersen(akar) {
  const daftar = [];
  if (akar && akar.nodeType === 1) {
    if (akar.matches('[data-lebar-persen],[data-kiri-persen],[data-tinggi-persen]')) daftar.push(akar);
    daftar.push(...akar.querySelectorAll('[data-lebar-persen],[data-kiri-persen],[data-tinggi-persen]'));
  }
  daftar.forEach(el => {
    const jepit = v => Math.max(0, Math.min(100, Number(v) || 0)) + '%';
    if (el.dataset.lebarPersen != null) el.style.width = jepit(el.dataset.lebarPersen);
    if (el.dataset.kiriPersen != null) el.style.left = jepit(el.dataset.kiriPersen);
    if (el.dataset.tinggiPersen != null) el.style.height = jepit(el.dataset.tinggiPersen);
  });
}
if (window.MutationObserver) {
  new MutationObserver(mutasi => mutasi.forEach(m =>
    m.addedNodes.forEach(n => terapkanPersen(n))))
    .observe(document.documentElement, { childList: true, subtree: true });
}
const set_ = (k, cadangan) => { const v = S.boot && S.boot.settings ? S.boot.settings[k] : ''; return (v == null || String(v).trim() === '') ? (cadangan || '') : String(v); };
const aktifNilai = v => /^(1|ya|true|aktif|on)$/i.test(String(v == null ? '' : v).trim());
/* Tema terang/gelap v2.5.3: pilihan pengguna disimpan di perangkat
   (localStorage 'sipankum-tema'); bila belum pernah memilih, mengikuti
   preferensi sistem dan ikut berubah bila sistem berubah. Tema awal
   sudah diterapkan skrip kecil di index.html sebelum CSS dimuat,
   sehingga tidak ada kedip putih. Logo bawaan mengikuti tema lewat
   img[data-logo-tema]; URL lambang admin tidak disentuh. */
const KUNCI_TEMA = 'sipankum-tema';
const temaAktif = () => document.documentElement.dataset.tema === 'gelap' ? 'gelap' : 'terang';
function temaTersimpan() {
  try { const t = localStorage.getItem(KUNCI_TEMA);
    return t === 'gelap' || t === 'terang' ? t : ''; } catch (e) { return ''; }
}
function segarkanTombolTema() {
  const gelap = temaAktif() === 'gelap';
  $$('[data-aksi="ganti-tema"],[data-pratinjau-tema]').forEach(b => {
    if (b.tagName === 'BUTTON') {
      b.setAttribute('aria-pressed', String(gelap));
      b.setAttribute('aria-label', 'Ganti tema terang/gelap');
      b.title = gelap ? 'Ganti tema terang/gelap (sekarang gelap)'
        : 'Ganti tema terang/gelap (sekarang terang)';
    }
    const pakai = b.querySelector('use');
    if (pakai) pakai.setAttribute('href', gelap ? '#i-matahari' : '#i-bulan');
  });
  /* Tombol resmi Google mengikuti tema: render ulang bila halaman
     login sedang tampil dan Client ID terisi. */
  if (document.getElementById('google-tombol') && clientIdGoogle()) pasangTombolGoogle();
  $$('img[data-logo-tema]').forEach(img => {
    img.src = './assets/' + (gelap
      ? 'logo-si-pankum-simbol-gelap.svg' : 'logo-si-pankum-simbol.svg') + '?v=2.5.7';
  });
}
function terapkanTema(tema, simpan) {
  const t = tema === 'gelap' ? 'gelap' : 'terang';
  document.documentElement.dataset.tema = t;
  document.documentElement.style.colorScheme = t === 'gelap' ? 'dark' : 'light';
  const meta = document.getElementById('meta-tema');
  if (meta) meta.setAttribute('content', t === 'gelap' ? '#071a12' : '#0b3d2a');
  if (simpan) { try { localStorage.setItem(KUNCI_TEMA, t); } catch (e) {} }
  segarkanTombolTema();
}
function tombolTema() {
  const gelap = temaAktif() === 'gelap';
  return `<button type="button" class="tombol-tema" data-aksi="ganti-tema" aria-pressed="${gelap}" aria-label="Ganti tema terang/gelap" title="Ganti tema terang/gelap (sekarang ${gelap ? 'gelap' : 'terang'})">${ikon(gelap ? 'matahari' : 'bulan')}</button>`;
}
if (window.matchMedia) {
  const mqTema = matchMedia('(prefers-color-scheme: dark)');
  const dengarTema = e => { if (!temaTersimpan()) terapkanTema(e.matches ? 'gelap' : 'terang', false); };
  if (mqTema.addEventListener) mqTema.addEventListener('change', dengarTema);
  else if (mqTema.addListener) mqTema.addListener(dengarTema);
}

/* Aksesibilitas v2.5.3: ukuran teks (normal/besar/sangat besar), kontras
   tinggi, kurangi gerakan, garis bawah tautan, Baca Audio, atur ulang. Pilihan
   tersimpan di perangkat (localStorage 'sipankum-aksesibilitas') dan
   diterapkan sejak awal oleh skrip kecil di index.html sebelum CSS
   dimuat, jadi tidak ada kedip. Fokus keyboard selalu jelas lewat
   :focus-visible di CSS. Panel ini membantu pengguna mengatur tampilan
   sesuai kebutuhannya; tidak mengklaim kepatuhan standar resmi. */
const KUNCI_AKSES = 'sipankum-aksesibilitas';
const AKSES_BAWAAN = { teks: 'normal', kontras: false, gerak: false, tautan: false, audio: false };
/* Keadaan gulir halus Lenis v2.5.3 (kontroler lengkap sesudah
   perilakuGulir di bawah). Dideklarasikan di sini agar panggilan awal
   terapkanAksesibilitas aman: sebelum render publik pertama selesai
   (gulirHalusSiapRender false) Lenis tidak pernah dimuat. */
const VERSI_LENIS = '1.3.32';
const RUTE_PUBLIK_GULIR = ['beranda', 'layanan', 'janji', 'status', 'template',
  'informasi', 'struktur-organisasi', 'profil-petugas', 'lainnya'];
let lenisInstans = null, lenisMemuat = false, lenisGagal = false;
let gulirHalusSiapRender = false;
function aksesTersimpan() {
  try {
    const a = JSON.parse(localStorage.getItem(KUNCI_AKSES) || '{}') || {};
    return { teks: ['besar', 'sangat-besar'].includes(a.teks) ? a.teks : 'normal',
      kontras: !!a.kontras, gerak: !!a.gerak, tautan: !!a.tautan, audio: !!a.audio };
  } catch (e) { return { ...AKSES_BAWAAN }; }
}
function terapkanAksesibilitas(a, simpan) {
  const d = document.documentElement;
  d.dataset.ukuranTeks = a.teks;
  if (a.kontras) d.dataset.kontrasTinggi = '1'; else delete d.dataset.kontrasTinggi;
  if (a.gerak) d.dataset.kurangiGerak = '1'; else delete d.dataset.kurangiGerak;
  if (a.tautan) d.dataset.garisTautan = '1'; else delete d.dataset.garisTautan;
  if (a.audio) d.dataset.bacaAudio = '1';
  else { delete d.dataset.bacaAudio; berhentiBacaAudio(true); }
  if (simpan) { try { localStorage.setItem(KUNCI_AKSES, JSON.stringify(a)); } catch (e) {} }
  /* Kurangi gerakan / Baca Audio yang baru aktif mematikan Lenis;
     yang baru mati menghidupkannya lagi bila di halaman publik dan
     tidak ada modal terbuka (panel Aksesibilitas sendiri modal, jadi
     perubahan berlaku tepat saat panel ditutup). */
  segarkanGulirHalus();
}
/* Baca Audio v2.5.3 (menu Aksesibilitas): hanya bekerja sesudah pengguna
   mengaktifkan saklarnya (tersimpan di perangkat seperti pilihan
   aksesibilitas lain); tidak pernah membaca otomatis sebelum aktif.
   Teks yang ditunjuk kursor dibaca sesudah jeda 550 ms (batal bila
   kursor pindah sebelum jeda selesai), yang difokuskan keyboard sesudah
   300 ms, dan yang diketuk di HP langsung — ketukan pada tautan/tombol/
   input tidak pernah dihalangi (teksnya dibaca lewat tunjuk/fokus).
   Suara Bahasa Indonesia (id-ID) perangkat dipilih bila tersedia; bila
   tidak, suara bawaan dipakai dan keterangannya jujur di panel.
   Teks tersembunyi, isi input/select/textarea (termasuk kata sandi),
   dan wilayah live tidak dibaca; panjang dibatasi 300 karakter.
   Tombol Berhenti Membaca melayang tampil selama membaca (juga ada di
   panel Aksesibilitas), teks yang dibaca diberi sorotan, dan pembacaan
   berhenti saat fitur dimatikan, pindah halaman, atau tombol Esc. */
let bacaAudioTimer = null, bacaAudioElemenJadwal = null, bacaAudioElemenSorot = null;
let bacaAudioToken = 0, bacaAudioSedang = false, abaikanBacaFokusSampai = 0;
const bacaAudioAktif = () => document.documentElement.dataset.bacaAudio === '1';
const bacaAudioDidukung = () => 'speechSynthesis' in window
  && typeof SpeechSynthesisUtterance !== 'undefined';
function suaraBacaAudio() {
  if (!bacaAudioDidukung()) return { didukung: false, indonesia: null, bawaan: null, kosong: false };
  let daftar = [];
  try { daftar = speechSynthesis.getVoices() || []; } catch (e) {}
  const indonesia = daftar.filter(v => /^(id|in)([-_]|$)/i.test(String(v.lang || '')));
  return { didukung: true,
    indonesia: indonesia.find(v => v.default) || indonesia[0] || null,
    bawaan: daftar.find(v => v.default) || daftar[0] || null,
    kosong: !daftar.length };
}
function keteranganSuaraBacaAudio() {
  const s = suaraBacaAudio();
  if (!s.didukung)
    return 'Perangkat atau browser ini tidak mendukung pembacaan suara, jadi Baca Audio tidak dapat dipakai di sini.';
  if (s.indonesia)
    return 'Suara Bahasa Indonesia tersedia di perangkat ini (' + s.indonesia.name
      + '). Teks dibacakan dengan suara tersebut.';
  if (s.kosong)
    return 'Daftar suara perangkat sedang dimuat. Pembacaan memakai Bahasa Indonesia (id-ID) bila suara itu tersedia.';
  return 'Suara Bahasa Indonesia tidak tersedia di perangkat ini. Pembacaan memakai suara bawaan perangkat, jadi pengucapannya mungkin kurang tepat.';
}
function umumkanBacaAudio(pesan) {
  const el = document.getElementById('status-baca-audio');
  if (el) el.textContent = pesan;
}
function segarkanTombolBerhentiBaca() {
  const melayang = document.getElementById('tombol-berhenti-baca');
  if (melayang) melayang.hidden = !bacaAudioSedang;
  const diPanel = document.getElementById('akses-berhenti');
  if (diPanel) diPanel.disabled = !bacaAudioSedang;
}
function bersihkanSorotanBaca() {
  if (bacaAudioElemenSorot) bacaAudioElemenSorot.classList.remove('sedang-dibaca');
  bacaAudioElemenSorot = null;
}
function batalkanJadwalBaca() {
  if (bacaAudioTimer) clearTimeout(bacaAudioTimer);
  bacaAudioTimer = null; bacaAudioElemenJadwal = null;
}
/* Berhenti membaca: diam=true tanpa pengumuman (mis. fitur dimatikan,
   pindah halaman, atau diganti teks lain). */
function berhentiBacaAudio(diam) {
  bacaAudioToken++;
  batalkanJadwalBaca();
  if (bacaAudioDidukung()) { try { speechSynthesis.cancel(); } catch (e) {} }
  const tadiMembaca = bacaAudioSedang;
  bacaAudioSedang = false;
  bersihkanSorotanBaca();
  segarkanTombolBerhentiBaca();
  if (!diam && tadiMembaca) umumkanBacaAudio('Pembacaan dihentikan.');
}
function selesaiBacaAudio(token) {
  if (token !== bacaAudioToken) return;
  bacaAudioSedang = false;
  bersihkanSorotanBaca();
  segarkanTombolBerhentiBaca();
}
const SELEKTOR_BACA = '[data-baca-teks],a,button,h1,h2,h3,h4,h5,h6,p,li,td,th,dt,dd,label,summary,[role="button"]';
function elemenBacaDari(target) {
  if (!target || target.nodeType !== 1) return null;
  if (target.closest('[data-baca-audio-abaikan],script,style,noscript,.sr-only,'
    + '[aria-hidden="true"],#lapis-toast,#pengumuman-rute,#status-baca-audio,'
    + '.tombol-berhenti-baca')) return null;
  const el = target.closest(SELEKTOR_BACA);
  if (el) return el;
  /* Elemen generik (span/div) dengan teks langsung, bukan wadah besar. */
  if ([...target.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
    return target;
  return null;
}
function elemenBacaTerlihat(el) {
  if (!el || !el.isConnected) return false;
  if (el.checkVisibility) return el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
  const gaya = getComputedStyle(el);
  return gaya.display !== 'none' && gaya.visibility !== 'hidden' && el.getClientRects().length > 0;
}
/* Teks yang dibacakan: label untuk input/select/textarea (isinya tidak
   pernah dibaca, termasuk kata sandi), aria-label untuk tautan/tombol
   bila ada, selain itu teks tampil; dibatasi 300 karakter. */
function teksUntukDibaca(el) {
  let teks = '';
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
    const label = (el.id && document.querySelector('label[for="' + el.id + '"]'))
      || el.closest('label');
    teks = el.getAttribute('aria-label')
      || (label ? label.innerText : '')
      || el.getAttribute('placeholder') || '';
  } else if (el.getAttribute && el.getAttribute('aria-label')
      && el.matches('a,button,[role="button"]')) {
    teks = el.getAttribute('aria-label');
  } else {
    teks = el.innerText || el.textContent || '';
  }
  teks = String(teks).replace(/\s+/g, ' ').trim();
  if (teks.length > 300) {
    const potong = teks.slice(0, 297);
    teks = potong.slice(0, Math.max(0, potong.lastIndexOf(' '))) + '…';
  }
  return teks;
}
function bacaTeksElemen(el) {
  if (!bacaAudioAktif() || !elemenBacaTerlihat(el)) return;
  const teks = teksUntukDibaca(el);
  if (!teks) return;
  if (!bacaAudioDidukung()) {
    umumkanBacaAudio('Perangkat atau browser ini tidak mendukung pembacaan suara.');
    return;
  }
  berhentiBacaAudio(true);
  const token = ++bacaAudioToken;
  bacaAudioSedang = true;
  bacaAudioElemenSorot = el;
  el.classList.add('sedang-dibaca');
  segarkanTombolBerhentiBaca();
  const ucapan = new SpeechSynthesisUtterance(teks);
  ucapan.lang = 'id-ID';
  const suara = suaraBacaAudio();
  const pilihan = suara.indonesia || suara.bawaan;
  if (pilihan) ucapan.voice = pilihan;
  ucapan.rate = 1;
  ucapan.onend = () => selesaiBacaAudio(token);
  ucapan.onerror = () => selesaiBacaAudio(token);
  /* Jeda singkat sesudah cancel agar ucapan baru tidak tertelan browser. */
  setTimeout(() => {
    if (token !== bacaAudioToken || !bacaAudioAktif()) return;
    try { speechSynthesis.speak(ucapan); } catch (e) { selesaiBacaAudio(token); }
  }, 40);
}
function jadwalkanBaca(el, jeda) {
  batalkanJadwalBaca();
  bacaAudioElemenJadwal = el;
  bacaAudioTimer = setTimeout(() => {
    bacaAudioTimer = null; bacaAudioElemenJadwal = null;
    bacaTeksElemen(el);
  }, jeda);
}
/* Tombol Berhenti Membaca melayang + wilayah status pembaca layar. */
(function pasangBacaAudio() {
  const status = document.createElement('div');
  status.id = 'status-baca-audio';
  status.className = 'sr-only';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  document.body.appendChild(status);
  const tombol = document.createElement('button');
  tombol.type = 'button';
  tombol.id = 'tombol-berhenti-baca';
  tombol.className = 'tombol-berhenti-baca';
  tombol.hidden = true;
  tombol.setAttribute('data-baca-audio-abaikan', '1');
  tombol.innerHTML = ikon('berhenti') + '<span>Berhenti Membaca</span>';
  tombol.addEventListener('click', () => berhentiBacaAudio(false));
  document.body.appendChild(tombol);
  if (bacaAudioDidukung()) {
    const segarkanKetSuara = () => {
      const ket = document.getElementById('akses-suara-ket');
      if (ket) ket.textContent = keteranganSuaraBacaAudio();
    };
    if (typeof speechSynthesis.addEventListener === 'function')
      speechSynthesis.addEventListener('voiceschanged', segarkanKetSuara);
    else if ('onvoiceschanged' in speechSynthesis)
      speechSynthesis.onvoiceschanged = segarkanKetSuara;
  }
  /* Tunjuk kursor: jeda 550 ms, batal bila kursor pindah/keluar.
     Di dalam modal hanya fokus yang membaca, agar saklar panel tidak
     terbaca sendiri saat pengguna menggeser kursor di panel. */
  document.addEventListener('mouseover', e => {
    if (!bacaAudioAktif() || e.target.closest('#lapis-modal')) return;
    const el = elemenBacaDari(e.target);
    if (!el) { batalkanJadwalBaca(); return; }
    if (el === bacaAudioElemenJadwal || el === bacaAudioElemenSorot) return;
    jadwalkanBaca(el, 550);
  });
  document.addEventListener('mouseout', e => {
    if (!bacaAudioElemenJadwal) return;
    const tujuan = e.relatedTarget;
    if (!tujuan || !bacaAudioElemenJadwal.contains(tujuan)) batalkanJadwalBaca();
  });
  /* Fokus keyboard: jeda 300 ms agar tab cepat tidak membaca beruntun;
     fokus programatik (modal dibuka/ditutup, judul halaman) dilewati. */
  let tabTerakhirBaca = 0;
  document.addEventListener('keydown', e => {
    if (e.key === 'Tab') tabTerakhirBaca = Date.now();
  });
  document.addEventListener('focusin', e => {
    if (!bacaAudioAktif() || Date.now() < abaikanBacaFokusSampai) return;
    const t = e.target;
    /* Hanya fokus keyboard: klik mouse pada tombol/input tidak membacakan
       labelnya sesudah klik. */
    let fokusTerlihat = false;
    try { fokusTerlihat = !!(t.matches && t.matches(':focus-visible')); } catch (e) {}
    const viaKeyboard = Date.now() - tabTerakhirBaca < 1500 || fokusTerlihat;
    if (!viaKeyboard) return;
    const el = /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName || '') ? t : elemenBacaDari(t);
    if (el) jadwalkanBaca(el, 300);
  });
  /* Ketuk/klik teks non-interaktif dibaca langsung; klik tautan, tombol,
     input, dan label tidak pernah dihalangi atau dicegah. */
  document.addEventListener('click', e => {
    if (!bacaAudioAktif() || e.target.closest('#lapis-modal')) return;
    if (e.target.closest('a,button,input,select,textarea,label,summary,'
      + '[role="button"],[data-aksi]')) return;
    const el = elemenBacaDari(e.target);
    if (el) bacaTeksElemen(el);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && bacaAudioSedang) berhentiBacaAudio(false);
  });
  window.addEventListener('hashchange', () => berhentiBacaAudio(true));
  window.addEventListener('pagehide', () => berhentiBacaAudio(true));
})();
terapkanAksesibilitas(aksesTersimpan(), false);
/* Gerakan dikurangi bila pengguna memilihnya di panel ATAU sistemnya
   meminta prefers-reduced-motion; gulir halus mengikuti ini. */
const gerakDikurangi = () => document.documentElement.dataset.kurangiGerak === '1'
  || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const perilakuGulir = () => gerakDikurangi() ? 'auto' : 'smooth';
/* ---------- Gulir halus Lenis v2.5.3, hanya halaman publik ----------
   Lenis 1.3.32 (MIT © darkroom.engineering) di-self-host di
   js/vendor/lenis-1.3.32.min.js + LICENSE-lenis.txt, dimuat malas
   saat browser idle sesudah render publik pertama (tidak masuk
   index.html, tidak di-precache service worker; kunjungan berikut
   dilayani cache runtime SW). Instans hanya hidup bila SEMUA syarat
   terpenuhi: rute publik (login dan Ruang Petugas bukan), tidak ada
   modal/drawer terbuka, Kurangi gerakan mati, sistem tidak meminta
   prefers-reduced-motion, dan Baca Audio mati (teks yang dibaca
   tidak boleh bergerak di bawah kursor/fokus). Di luar syarat itu
   instans di-destroy, bukan sekadar di-stop, sehingga Ruang
   Petugas, dashboard, tabel, modal, drawer, menu Aksesibilitas, dan
   area gulir dalam berjalan native persis seperti sebelumnya.
   Roda mouse/trackpad dihaluskan (lerp bawaan 0,1); sentuh HP dan
   keyboard tetap native (syncTouch/smoothKeyboard mati, momentum
   bawaan perangkat tidak dilawan); anchors mati karena hash milik
   router SIPANKUM — tautan seksi dan Lewati ke isi utama memakai
   gulirKeElemen yang menghormati scroll-margin header lengket.
   Gagal muat vendor = gulir native, halaman tetap normal. */
function ruteGulirSaatIni() {
  return (location.hash || '#beranda').slice(1).split(/[?/]/)[0] || 'beranda';
}
function modalAtauLaciTerbuka() {
  const m = document.getElementById('lapis-modal');
  return !!((m && m.innerHTML)
    || document.body.classList.contains('modal-terbuka')
    || document.body.classList.contains('laci-terbuka')
    || document.querySelector('.sisi.terbuka'));
}
function syaratGulirHalus() {
  const d = document.documentElement;
  return gulirHalusSiapRender
    && RUTE_PUBLIK_GULIR.includes(ruteGulirSaatIni())
    && !modalAtauLaciTerbuka()
    && d.dataset.kurangiGerak !== '1'
    && d.dataset.bacaAudio !== '1'
    && !(window.matchMedia
      && matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function matikanGulirHalus() {
  if (!lenisInstans) return;
  try { lenisInstans.destroy(); } catch (e) {}
  lenisInstans = null;
}
function buatGulirHalus() {
  if (lenisInstans || !syaratGulirHalus()
    || typeof window.Lenis !== 'function') return;
  try {
    lenisInstans = new window.Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      smoothKeyboard: false,
      anchors: false,
      allowNestedScroll: true,
      respectReducedMotion: true,
      overscroll: true,
      prevent: node => !!(node.closest && node.closest(
        '#lapis-modal,.modal-latar,.sisi,.tabel-gulir,textarea,[data-lenis-prevent]'))
    });
  } catch (e) { lenisInstans = null; lenisGagal = true; }
}
function muatLenisLaluHidupkan() {
  if (window.Lenis) { buatGulirHalus(); return; }
  if (lenisMemuat || lenisGagal) return;
  lenisMemuat = true;
  const muat = () => {
    /* Pengguna keburu masuk Ruang Petugas/modal sebelum idle:
       jangan unduh vendor; segarkan berikutnya mencoba lagi. */
    if (!syaratGulirHalus()) { lenisMemuat = false; return; }
    const s = document.createElement('script');
    s.src = './js/vendor/lenis-' + VERSI_LENIS + '.min.js?v=2.5.7';
    s.async = true;
    s.onload = () => { lenisMemuat = false; buatGulirHalus(); };
    s.onerror = () => { lenisMemuat = false; lenisGagal = true; };
    document.head.appendChild(s);
  };
  if (window.requestIdleCallback) requestIdleCallback(muat, { timeout: 1200 });
  else setTimeout(muat, 350);
}
function segarkanGulirHalus() {
  if (!syaratGulirHalus()) { matikanGulirHalus(); return; }
  if (!lenisInstans) muatLenisLaluHidupkan();
}
/* Kembali ke atas / ke elemen: lewat Lenis bila hidup (halus,
   scroll-margin dihormati), selain itu perilaku native sebelumnya. */
function gulirKeAtas() {
  if (lenisInstans) { lenisInstans.scrollTo(0); return; }
  window.scrollTo(0, 0);
}
function gulirKeElemen(el) {
  if (!el) return false;
  if (lenisInstans) { lenisInstans.scrollTo(el); return true; }
  el.scrollIntoView({ behavior: perilakuGulir(), block: 'start' });
  return true;
}
/* Segarkan diam: posisi dipertahankan persis; instans yang hidup
   tidak diganggu bila posisi sudah sama (inersia tidak dipotong). */
function pulihkanPosisiGulir(y) {
  if (y == null) return;
  if (lenisInstans) {
    if (Math.abs(window.scrollY - y) > 2)
      lenisInstans.scrollTo(y, { immediate: true, force: true });
    return;
  }
  window.scrollTo(0, y);
}
if (window.matchMedia) {
  const mqGerak = matchMedia('(prefers-reduced-motion: reduce)');
  const dengarGerak = () => segarkanGulirHalus();
  if (mqGerak.addEventListener) mqGerak.addEventListener('change', dengarGerak);
  else if (mqGerak.addListener) mqGerak.addListener(dengarGerak);
}
window.addEventListener('pagehide', matikanGulirHalus);
window.addEventListener('pageshow', () => segarkanGulirHalus());
/* Penanda kecil untuk verifikasi/reviewer: keadaan + versi vendor,
   tanpa mengekspos instans Lenis itu sendiri. */
window.SIPANKUM_GULIR = { aktif: () => !!lenisInstans,
  versiLenis: VERSI_LENIS, segarkan: segarkanGulirHalus };
function tombolAksesibilitas(kelasTambahan) {
  return `<button type="button" class="tombol-akses${kelasTambahan ? ' ' + kelasTambahan : ''}" data-aksi="buka-aksesibilitas" aria-haspopup="dialog" aria-label="Aksesibilitas" title="Aksesibilitas: atur ukuran teks, kontras, gerakan, dan baca audio">${ikon('aksesibilitas')}<span class="label-penuh">Aksesibilitas</span><span class="label-ringkas" aria-hidden="true">Akses</span></button>`;
}
function bukaPanelAksesibilitas() {
  const a = aksesTersimpan();
  const radioTeks = (nilai, label, contohKelas) => `<label class="akses-pilihan">
    <input type="radio" name="akses-teks" value="${nilai}" ${a.teks === nilai ? 'checked' : ''}>
    <span><b>${label}</b><small class="${contohKelas}">Contoh teks layanan POSBAKUM</small></span></label>`;
  const saklar = (id, kunci, label, keterangan, nonaktif) => `<label class="akses-pilihan">
    <input type="checkbox" id="${id}" ${a[kunci] ? 'checked' : ''} ${nonaktif ? 'disabled' : ''}>
    <span><b>${label}</b><small>${keterangan}</small></span></label>`;
  modal('Aksesibilitas', `
    <p class="catatan u-mb-16px" >Atur tampilan sesuai kebutuhan Anda. Pilihan langsung berlaku dan tersimpan di perangkat ini, jadi tetap dipakai saat halaman dibuka lagi.</p>
    <fieldset class="akses-grup"><legend>Ukuran teks</legend>
      ${radioTeks('normal', 'Normal', 'akses-contoh-normal')}
      ${radioTeks('besar', 'Besar', 'akses-contoh-besar')}
      ${radioTeks('sangat-besar', 'Sangat besar', 'akses-contoh-sangat')}
    </fieldset>
    <fieldset class="akses-grup"><legend>Tampilan dan gerakan</legend>
      ${saklar('akses-kontras', 'kontras', 'Kontras tinggi', 'Warna teks dan garis dibuat lebih tegas.')}
      ${saklar('akses-gerak', 'gerak', 'Kurangi gerakan', 'Animasi dan gulir halus dimatikan.')}
      ${saklar('akses-tautan', 'tautan', 'Garis bawah tautan', 'Semua tautan teks diberi garis bawah.')}
    </fieldset>
    <fieldset class="akses-grup"><legend>Baca audio</legend>
      ${saklar('akses-audio', 'audio', 'Baca Audio',
        'Teks yang ditunjuk kursor, difokuskan dengan keyboard, atau diketuk akan dibacakan dengan suara perangkat. Pembacaan tidak berjalan sebelum Anda mengaktifkan saklar ini. Selama Baca Audio aktif, gulir halus halaman publik dimatikan agar teks tidak bergerak saat dibaca.',
        !bacaAudioDidukung())}
      <p class="catatan" id="akses-suara-ket">${esc(keteranganSuaraBacaAudio())}</p>
      <button type="button" class="btn btn-garis btn-kecil" id="akses-berhenti" ${bacaAudioSedang ? '' : 'disabled'}>${ikon('berhenti')}Berhenti Membaca</button>
    </fieldset>
    <p class="catatan u-min-height-24px" id="akses-status" role="status" aria-live="polite" ></p>
    <div class="aksi">
      <button type="button" class="btn btn-garis" id="akses-atur-ulang">Atur ulang</button>
      <button type="button" class="btn btn-hijau" data-aksi="tutup-modal">Selesai</button>
    </div>`, { fokusTanpaGulir: true, lembarBawah: true }); /* panel lebih tinggi dari layar:
    fokus awal ke radio pertama tidak boleh menggulir melewati judul */
  const umumkan = pesan => { const el = document.getElementById('akses-status'); if (el) el.textContent = pesan; };
  const simpanDariPanel = pesan => {
    const dipilih = document.querySelector('input[name="akses-teks"]:checked');
    terapkanAksesibilitas({
      teks: dipilih ? dipilih.value : 'normal',
      kontras: document.getElementById('akses-kontras').checked,
      gerak: document.getElementById('akses-gerak').checked,
      tautan: document.getElementById('akses-tautan').checked,
      audio: document.getElementById('akses-audio').checked }, true);
    umumkan(pesan);
  };
  $$('input[name="akses-teks"]').forEach(r => r.onchange = () =>
    simpanDariPanel('Ukuran teks ' + r.closest('label').querySelector('b').textContent.toLowerCase() + ' diterapkan dan tersimpan.'));
  [['akses-kontras', 'Kontras tinggi'], ['akses-gerak', 'Kurangi gerakan'], ['akses-tautan', 'Garis bawah tautan']]
    .forEach(([id, label]) => { const el = document.getElementById(id);
      el.onchange = () => simpanDariPanel(label + (el.checked ? ' diaktifkan' : ' dimatikan') + ' dan tersimpan.'); });
  const saklarAudio = document.getElementById('akses-audio');
  saklarAudio.onchange = () => simpanDariPanel(saklarAudio.checked
    ? 'Baca Audio diaktifkan dan tersimpan. Arahkan kursor, fokuskan dengan keyboard, atau ketuk teks untuk mendengarkannya.'
    : 'Baca Audio dimatikan dan tersimpan.');
  document.getElementById('akses-berhenti').onclick = () => {
    berhentiBacaAudio(false);
    umumkan('Pembacaan dihentikan.');
  };
  segarkanTombolBerhentiBaca();
  document.getElementById('akses-atur-ulang').onclick = () => {
    try { localStorage.removeItem(KUNCI_AKSES); } catch (e) {}
    terapkanAksesibilitas({ ...AKSES_BAWAAN }, false);
    bukaPanelAksesibilitas(); // panel digambar ulang dengan pilihan bawaan
    const el = document.getElementById('akses-status');
    if (el) el.textContent = 'Pengaturan aksesibilitas diatur ulang ke bawaan.';
    toast('Pengaturan aksesibilitas diatur ulang.');
  };
}

/* Empat kartu beranda dapat diubah admin (menu Pengaturan Kartu Beranda)
   lewat kunci publik KARTU_BERANDA_JSON. Nilai bawaan di bawah persis teks
   beranda sebelumnya; kosong/rusak/field hilang selalu jatuh ke bawaan ini.
   Status aktif/belum/tutup tetap ditentukan sistem/saklar/jadwal backend,
   admin hanya mengubah label teksnya. */
const KARTU_BERANDA_BAWAAN = {
  janji: { tampil:true, judul:'Buat Janji Temu',
    keteranganAktif:'Pilih hari dan jam, lalu tunggu konfirmasi petugas.',
    keteranganTutup:'Pembuatan janji datang langsung sedang ditutup.',
    badgeAktif:'Dapat dibuat sekarang', badgeTutup:'Sedang ditutup',
    tombol:'Buat janji', tombolKedua:'Status Janji' },
  whatsapp: { tampil:true, judul:'Konsultasi WhatsApp',
    keteranganAktif:'Tanya petugas sebelum datang melalui WhatsApp.',
    keteranganBelum:'Nomor layanan belum dibuka untuk publik.',
    badgeAktif:'Dibuka', badgeBelum:'Belum tersedia', tombol:'Tanya WhatsApp' },
  dokumen: { tampil:true, judul:'Contoh Dokumen',
    keteranganAktif:'Unduh contoh format dokumen tanpa mengisi data pribadi.',
    keteranganBelum:'Contoh format belum dapat diunduh di sini.',
    badgeAktif:'Dibuka', badgeBelum:'Belum tersedia',
    tombol:'Lihat dokumen', tombolBelum:'Lihat keterangan \u2192' },
  jam: { tampil:true, judul:'Jam Layanan', keteranganTambahan:'', tombol:'Lihat tanggal tutup' }
};
/* Batas panjang selaras backend: judul 60, keterangan 180, badge/tombol 40. */
const batasKartu = k => k === 'judul' ? 60 : k.startsWith('keterangan') ? 180 : 40;
function kartuBerandaDari(mentah) {
  let data = mentah;
  if (typeof mentah === 'string') { try { data = JSON.parse(mentah); } catch (e) { data = null; } }
  if (!data || typeof data !== 'object' || Array.isArray(data)) data = {};
  const hasil = {};
  for (const [nama, bawaan] of Object.entries(KARTU_BERANDA_BAWAAN)) {
    const masuk = data[nama] && typeof data[nama] === 'object' && !Array.isArray(data[nama]) ? data[nama] : {};
    const kartu = { tampil: typeof masuk.tampil === 'boolean' ? masuk.tampil : bawaan.tampil };
    for (const k of Object.keys(bawaan)) {
      if (k === 'tampil') continue;
      const v = masuk[k];
      /* keteranganTambahan memang boleh kosong; field lain kosong = bawaan. */
      kartu[k] = typeof v === 'string' && (v.trim() !== '' || k === 'keteranganTambahan')
        ? v.trim().slice(0, batasKartu(k)) : bawaan[k];
    }
    hasil[nama] = kartu;
  }
  return hasil;
}
const kartuBeranda = () => kartuBerandaDari(S.boot && S.boot.settings ? S.boot.settings.KARTU_BERANDA_JSON : '');
/* Header publik dapat diubah admin (menu Pengaturan Header) lewat kunci
   publik HEADER_JSON. Nilai bawaan di bawah persis header sebelumnya;
   kosong/rusak/field hilang selalu jatuh ke bawaan per field. Id menu
   dipetakan ke route aman bawaan di RUTE_MENU_HEADER — admin tidak pernah
   memasukkan URL bebas. Urutan array menu = urutan tampil. Logo bawaan
   SI-PANKUM tampil bila LOGO_URL kosong; bila LOGO_URL terisi, gambar
   lambang admin tetap menang menggantikan logo bawaan. */
const HEADER_BAWAAN = {
  logo: 'S', judul: 'SIPANKUM', subjudul: 'POSBAKUM PTUN Palembang',
  menu: [
    { id: 'beranda', label: 'Beranda', tampil: true },
    { id: 'layanan', label: 'Layanan', tampil: true },
    { id: 'informasi', label: 'Informasi', tampil: true },
    { id: 'struktur', label: 'Struktur Organisasi', tampil: true },
    { id: 'profil', label: 'Profil Petugas', tampil: true }
  ]
};
const RUTE_MENU_HEADER = { beranda: 'beranda', layanan: 'layanan', informasi: 'informasi',
  struktur: 'struktur-organisasi', profil: 'profil-petugas' };
const BATAS_HEADER = { logo: 3, judul: 40, subjudul: 60, label: 40 };
function headerDari(mentah, judulCadangan) {
  let data = mentah;
  if (typeof mentah === 'string') { try { data = JSON.parse(mentah); } catch (e) { data = null; } }
  if (!data || typeof data !== 'object' || Array.isArray(data)) data = {};
  const teks = (v, cadangan, batas) =>
    typeof v === 'string' && v.trim() !== '' ? v.trim().slice(0, batas) : cadangan;
  /* Judul lama dari NAMA_APLIKASI tetap dipakai selama HEADER_JSON belum
     punya judul sendiri, agar header situs lama tidak berubah tiba-tiba. */
  const judulLama = typeof judulCadangan === 'string' && judulCadangan.trim() !== ''
    ? judulCadangan.trim().slice(0, BATAS_HEADER.judul) : HEADER_BAWAAN.judul;
  const masuk = Array.isArray(data.menu) ? data.menu : [];
  const terlihat = new Set(), menu = [];
  for (const entri of masuk) {
    if (!entri || typeof entri !== 'object' || Array.isArray(entri)) continue;
    const ref = HEADER_BAWAAN.menu.find(m => m.id === entri.id);
    if (!ref || terlihat.has(ref.id)) continue;
    terlihat.add(ref.id);
    menu.push({ id: ref.id, label: teks(entri.label, ref.label, BATAS_HEADER.label),
      tampil: typeof entri.tampil === 'boolean' ? entri.tampil : ref.tampil });
  }
  for (const ref of HEADER_BAWAAN.menu)
    if (!terlihat.has(ref.id)) menu.push({ id: ref.id, label: ref.label, tampil: ref.tampil });
  return {
    logo: teks(data.logo, HEADER_BAWAAN.logo, BATAS_HEADER.logo),
    judul: teks(data.judul, judulLama, BATAS_HEADER.judul),
    subjudul: teks(data.subjudul, HEADER_BAWAAN.subjudul, BATAS_HEADER.subjudul),
    menu
  };
}
const headerAktif = () => headerDari(
  S.boot && S.boot.settings ? S.boot.settings.HEADER_JSON : '', set_('NAMA_APLIKASI'));
/* Footer publik diatur admin (menu Pengaturan Footer) mengikuti kontrak
   backend v1.6.0: publik.boot mengirim settings.FOOTER_JSON berupa
   string JSON efektif yang selalu valid; admin membaca footer.get,
   menyimpan objek lengkap lewat footer.simpan {footer}, dan
   mengembalikan bawaan lewat footer.reset {} (semuanya khusus ADMIN).
   Nilai bawaan di bawah persis footer sebelumnya; alamat/telepon/email
   bawaan berasal dari kontak lama (backend), bukan karangan frontend.
   merek.judul kosong = mengikuti judul Pengaturan Header;
   akses.jamLayanan kosong = jam datang langsung + jam konsultasi
   WhatsApp otomatis dari jadwal (dua baris terpisah), terisi tampil
   apa adanya; {TAHUN} pada hakCipta diganti tahun WIB;
   baris baru pada keterangan menjadi paragraf. Tautan cepat/bantuan
   hanya menuju rute dikenal, gulir hanya '' , 'jam' pada rute beranda,
   atau 'tentang-informasi' pada rute informasi. Tautan luar hanya
   http/https tanpa kredensial. Semua teks admin di-escape. */
const RUTE_TAUTAN_FOOTER = {
  beranda: 'Beranda', layanan: 'Layanan', janji: 'Buat Janji Temu',
  status: 'Lihat Status Janji', template: 'Contoh Dokumen',
  informasi: 'Informasi POSBAKUM', 'struktur-organisasi': 'Struktur Organisasi',
  'profil-petugas': 'Profil Petugas', lainnya: 'Menu Lainnya', login: 'Masuk Petugas'
};
const GULIR_TAUTAN_FOOTER = { '': 'Tanpa gulir seksi', jam: 'Jam Layanan (rute Beranda)',
  'tentang-informasi': 'Tentang POSBAKUM (rute Informasi)' };
const gulirFooterSah = (rute, gulir) => gulir === ''
  || (gulir === 'jam' && rute === 'beranda')
  || (gulir === 'tentang-informasi' && rute === 'informasi');
const FOOTER_BAWAAN = {
  tampil: true,
  merek: { tampil: true, judul: '', subjudul: 'Sistem Informasi Pelayanan Bantuan Hukum',
    keterangan: 'Pos Bantuan Hukum (POSBAKUM) Pengadilan Tata Usaha Negara Palembang\n' +
      'Buat janji temu datang langsung dan lihat status permohonan Anda di satu tempat.\n' +
      'Data permohonan Anda tidak ditampilkan ke publik.',
    alamat: '', telepon: '', email: '', tampilKontak: true },
  layanan: { tampil: true, judul: 'Layanan', tautan: [
    { label: 'Buat Janji Temu', rute: 'janji', gulir: '', tampil: true },
    { label: 'Jam Layanan', rute: 'beranda', gulir: 'jam', tampil: true },
    { label: 'Contoh Dokumen', rute: 'template', gulir: '', tampil: true },
    { label: 'Informasi POSBAKUM', rute: 'informasi', gulir: '', tampil: true }] },
  bantuan: { tampil: true, judul: 'Bantuan', tautan: [
    { label: 'Lihat Status Janji', rute: 'status', gulir: '', tampil: true },
    { label: 'Layanan Bantuan Hukum', rute: 'layanan', gulir: '', tampil: true },
    { label: 'Tentang POSBAKUM', rute: 'informasi', gulir: 'tentang-informasi', tampil: true },
    { label: 'Struktur Organisasi', rute: 'struktur-organisasi', gulir: '', tampil: true },
    { label: 'Profil Petugas', rute: 'profil-petugas', gulir: '', tampil: true }] },
  akses: { tampil: true, judul: 'Akses',
    keterangan: 'Masyarakat tidak perlu akun untuk membuat janji temu.',
    jamLayanan: '', tampilJam: true, tampilPasang: true,
    labelPasang: 'Simpan di Layar Utama Ponsel',
    keteranganPasang: 'Simpan SIPANKUM di layar utama ponsel Anda agar mudah dibuka kembali.',
    tampilPetugas: true, keteranganPetugas: 'Khusus petugas POSBAKUM.' },
  luar: { tampil: true, judul: 'Tautan Resmi', tautan: [] },
  bawah: { tampil: true,
    hakCipta: '© {TAHUN} Pengadilan Tata Usaha Negara Palembang · POSBAKUM',
    teksKanan: 'SIPANKUM — Sistem Informasi Pelayanan Bantuan Hukum' }
};
const BATAS_FOOTER = { judul: 60, subjudul: 100, keterangan: 600, alamat: 240,
  telepon: 30, email: 80, judulBagian: 40, label: 40, url: 300,
  keteranganAkses: 180, jamLayanan: 140, labelPasang: 60, keteranganPasang: 180,
  keteranganPetugas: 100, hakCipta: 140, teksKanan: 140 };
const MAKS_TAUTAN_CEPAT_FOOTER = 8, MAKS_TAUTAN_LUAR_FOOTER = 6;
function urlLuarAman(nilai) {
  const teks = String(nilai == null ? '' : nilai).trim();
  if (!teks || /\s/.test(teks)) return '';
  try {
    const u = new URL(teks);
    return (u.protocol === 'http:' || u.protocol === 'https:') && !u.username && !u.password ? u.href : '';
  } catch (e) { return ''; }
}
/* URL unduhan Contoh Dokumen dari server divalidasi sebelum
   diklik (v2.5.4): hanya https ke host Google Drive/Docs yang
   memang dipakai backend (drive.google.com uc?export=download,
   docs.google.com, drive.usercontent.google.com/download).
   Skema javascript:/data:, http, host lain, dan URL ber-
   username/password ditolak; pemanggil menampilkan pesan aman
   tanpa membuka apa pun. */
const HOST_UNDUHAN_TEMPLATE = { 'drive.google.com': 1, 'docs.google.com': 1,
  'drive.usercontent.google.com': 1 };
function urlUnduhanTemplateAman(nilai) {
  const teks = String(nilai == null ? '' : nilai).trim();
  if (!teks || /\s/.test(teks)) return '';
  try {
    const u = new URL(teks);
    return u.protocol === 'https:' && !u.username && !u.password
      && ambilPeta(HOST_UNDUHAN_TEMPLATE, u.hostname.toLowerCase()) ? u.href : '';
  } catch (e) { return ''; }
}
const emailFooterSah = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
const teleponFooterSah = v => { const t = String(v || '').trim();
  return /^[+()\-.\s\d]+$/.test(t) && t.replace(/\D/g, '').length >= 6; };
/* Toleran per field terhadap data lama/rusak, tanpa mengubah semantik
   kontrak: FOOTER_JSON valid dari backend selalu lengkap dan dipakai
   apa adanya (kontak yang dikosongkan admin tetap kosong). Cadangan
   kontak lama hanya dipakai bila FOOTER_JSON belum ada/rusak atau
   field kontaknya hilang, agar footer lama tidak berubah tiba-tiba. */
function footerDari(mentah, cadangan) {
  let data = mentah;
  if (typeof mentah === 'string') { try { data = JSON.parse(mentah); } catch (e) { data = null; } }
  const sah = !!(data && typeof data === 'object' && !Array.isArray(data));
  if (!sah) data = {};
  const cad = cadangan || {};
  const objek = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const bool = (v, bawaan) => typeof v === 'boolean' ? v : bawaan;
  const teks = (v, batas, bawaan) => typeof v === 'string' ? v.trim().slice(0, batas) : (bawaan || '');
  const wajib = (v, bawaan, batas) =>
    typeof v === 'string' && v.trim() !== '' ? v.trim().slice(0, batas) : bawaan;
  const kontak = (v, lama, batas) => typeof v === 'string' ? v.trim().slice(0, batas)
    : String(lama == null ? '' : lama).trim().slice(0, batas);
  const tautan = (masuk, bawaan) => {
    if (!Array.isArray(masuk)) return bawaan.map(t => ({ ...t }));
    const hasil = [];
    masuk.slice(0, MAKS_TAUTAN_CEPAT_FOOTER).forEach((item, i) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return;
      const ref = bawaan[i] || {};
      const label = teks(item.label, BATAS_FOOTER.label) || ref.label || '';
      const ruteSah = Object.prototype.hasOwnProperty.call(RUTE_TAUTAN_FOOTER, item.rute);
      const rute = ruteSah ? item.rute : (ref.rute || '');
      const gulir = ruteSah
        ? (gulirFooterSah(rute, item.gulir) ? item.gulir : '')
        : (ref.gulir || '');
      if (!label || !rute) return;
      hasil.push({ label, rute, gulir, tampil: bool(item.tampil, true) });
    });
    return hasil;
  };
  const merek = objek(data.merek), layanan = objek(data.layanan),
    bantuan = objek(data.bantuan), akses = objek(data.akses),
    luar = objek(data.luar), bawah = objek(data.bawah);
  const B = FOOTER_BAWAAN;
  return {
    tampil: bool(data.tampil, true),
    merek: { tampil: bool(merek.tampil, true),
      judul: teks(merek.judul, BATAS_FOOTER.judul),
      subjudul: teks(merek.subjudul, BATAS_FOOTER.subjudul, B.merek.subjudul),
      keterangan: teks(merek.keterangan, BATAS_FOOTER.keterangan, B.merek.keterangan),
      alamat: kontak(merek.alamat, cad.alamat, BATAS_FOOTER.alamat),
      telepon: kontak(merek.telepon, cad.telepon, BATAS_FOOTER.telepon),
      email: kontak(merek.email, cad.email, BATAS_FOOTER.email),
      tampilKontak: bool(merek.tampilKontak, true) },
    layanan: { tampil: bool(layanan.tampil, true),
      judul: wajib(layanan.judul, B.layanan.judul, BATAS_FOOTER.judulBagian),
      tautan: tautan(layanan.tautan, B.layanan.tautan) },
    bantuan: { tampil: bool(bantuan.tampil, true),
      judul: wajib(bantuan.judul, B.bantuan.judul, BATAS_FOOTER.judulBagian),
      tautan: tautan(bantuan.tautan, B.bantuan.tautan) },
    akses: { tampil: bool(akses.tampil, true),
      judul: wajib(akses.judul, B.akses.judul, BATAS_FOOTER.judulBagian),
      keterangan: teks(akses.keterangan, BATAS_FOOTER.keteranganAkses, B.akses.keterangan),
      jamLayanan: teks(akses.jamLayanan, BATAS_FOOTER.jamLayanan),
      tampilJam: bool(akses.tampilJam, true), tampilPasang: bool(akses.tampilPasang, true),
      labelPasang: wajib(akses.labelPasang, B.akses.labelPasang, BATAS_FOOTER.labelPasang),
      keteranganPasang: teks(akses.keteranganPasang, BATAS_FOOTER.keteranganPasang, B.akses.keteranganPasang),
      tampilPetugas: bool(akses.tampilPetugas, true),
      keteranganPetugas: teks(akses.keteranganPetugas, BATAS_FOOTER.keteranganPetugas, B.akses.keteranganPetugas) },
    luar: { tampil: bool(luar.tampil, true),
      judul: wajib(luar.judul, B.luar.judul, BATAS_FOOTER.judulBagian),
      tautan: Array.isArray(luar.tautan)
        ? luar.tautan.slice(0, MAKS_TAUTAN_LUAR_FOOTER)
          .filter(t => t && typeof t === 'object' && !Array.isArray(t))
          .map(t => ({ label: teks(t.label, BATAS_FOOTER.label),
            url: teks(t.url, BATAS_FOOTER.url), tampil: bool(t.tampil, true) }))
          .filter(t => t.label || t.url)
        : [] },
    bawah: { tampil: bool(bawah.tampil, true),
      hakCipta: wajib(bawah.hakCipta, B.bawah.hakCipta, BATAS_FOOTER.hakCipta),
      teksKanan: teks(bawah.teksKanan, BATAS_FOOTER.teksKanan, B.bawah.teksKanan) }
  };
}
const footerAktif = () => footerDari(
  S.boot && S.boot.settings ? S.boot.settings.FOOTER_JSON : '',
  { alamat: set_('KONTAK_ALAMAT'), telepon: set_('KONTAK_TELEPON'), email: set_('KONTAK_EMAIL') });
const footerBawaanSalin = cadangan => footerDari(null, cadangan);
const HARI = ['', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']; // Hari 1=Senin … 7=Minggu
const BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
/* CARA hanya cara JANJI (slot, filter, formulir, statistik per cara):
   tetap tatap muka + online saja. WHATSAPP adalah cara JADWAL
   konsultasi (v2.5.3/backend v1.8.5), hanya untuk aturan jadwal +
   pengecualian admin dan label tanggal tutup; sengaja tidak masuk
   CARA agar tidak muncul sebagai opsi janji di mana pun. */
const CARA = { TATAP_MUKA: 'Tatap muka', ONLINE: 'Online' };
const CARA_JADWAL = { TATAP_MUKA: 'Tatap muka', ONLINE: 'Online',
  WHATSAPP: 'Konsultasi WhatsApp' };
const CARA_LABEL = { TATAP_MUKA: 'Datang langsung', ONLINE: 'Lewat internet',
  WHATSAPP: 'Konsultasi WhatsApp' };
const STATUS = { MENUNGGU: ['Menunggu diperiksa petugas — belum terkonfirmasi','st-menunggu'],
  TERKONFIRMASI: ['Sudah dikonfirmasi petugas','st-konfirmasi'],
  JADWAL_BARU_DIAJUKAN: ['Petugas mengusulkan jadwal baru','st-jadwal'], SELESAI: ['Selesai','st-selesai'],
  TIDAK_HADIR: ['Tidak hadir','st-selesai'], DIBATALKAN_PEMOHON: ['Dibatalkan oleh Anda','st-selesai'],
  DIBATALKAN_PETUGAS: ['Dibatalkan oleh petugas','st-batal'], TIDAK_DAPAT_DILAYANI: ['Belum dapat dilayani','st-batal'] };
const STATUS_JELAS = { MENUNGGU: 'Petugas akan memeriksa permohonan Anda. Periksa kembali status ini beberapa saat lagi.',
  TERKONFIRMASI: 'Silakan datang sesuai hari dan jam janji Anda, dan sampaikan kode permohonan.',
  JADWAL_BARU_DIAJUKAN: 'Periksa usulan jadwal di bawah ini, lalu terima atau minta jadwal lain.',
  SELESAI: 'Terima kasih sudah menggunakan layanan POSBAKUM.',
  TIDAK_HADIR: 'Anda tercatat tidak hadir pada janji ini. Silakan buat janji baru bila masih memerlukan.',
  DIBATALKAN_PEMOHON: 'Janji ini sudah dibatalkan. Silakan buat janji baru bila masih memerlukan.',
  DIBATALKAN_PETUGAS: 'Silakan buat janji baru bila masih memerlukan.', TIDAK_DAPAT_DILAYANI: '' };
const pilStatus = s => { const x = ambilPeta(STATUS, s) || [s || '—', 'st-selesai']; return `<span class="status-pil ${x[1]}">${esc(x[0])}</span>`; };
function tglPendek(t){ const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(t||''));
  return m ? (+m[3])+' '+BULAN[+m[2]-1].slice(0,3)+' '+m[1] : esc(t||'—'); }
const jamTampil = j => j ? esc(String(j).replace(':', '.')) : '—';
function tglTampil(t) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(t || '')); if (!m) return esc(t || '—');
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()] + ', ' + (+m[3]) + ' ' + BULAN[+m[2] - 1] + ' ' + m[1];
}
function waktuTampil(t) {
  if (!t) return '—'; const d = new Date(t); if (isNaN(d)) return esc(t);
  return d.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(':', '.') + ' WIB';
}
const ukuranTampil = b => { b = +b || 0; return !b ? '' : b < 1024 ? b + ' B' : b < 1048576 ? Math.round(b / 1024) + ' KB' : (b / 1048576).toFixed(1).replace('.', ',') + ' MB'; };
/* Gambar Struktur Organisasi (sebelumnya): admin cukup mengunggah satu gambar
   lewat struktur.gambarUpload/gambarSimpan/gambarHapus. Data struktur lama
   tidak dihapus dan tetap jadi cadangan publik bila gambar belum ada atau
   sesudah gambar dihapus. URL gambar server hanya diterima http/https.
   Kontrak backend v1.4.1: url = lh3.googleusercontent.com/d/<fileId>=w1600
   untuk src img, urlPenuh = lh3 ...=s0 untuk klik, urlThumbnail = endpoint
   thumbnail Drive sz=w1600 sebagai cadangan bila src gagal, dan urlDrive =
   halaman Drive file/d/<fileId>/view. Endpoint thumbnail Drive BUKAN src
   utama: ia mengalihkan permintaan dan dapat gagal di <img> lintas situs,
   itulah akar masalah ikon rusak sebelumnya.
   Metadata lama tanpa url lh3 (hanya file ID atau URL Drive lama seperti
   /file/d/.../view, open?id=, uc?id=, thumbnail) diturunkan frontend menjadi
   src lh3 w1600 dari file ID itu, tanpa perlu upload ulang. */
const ALT_STRUKTUR_BAWAAN = 'Struktur Organisasi POSBAKUM PTUN Palembang';
const BATAS_GAMBAR_STRUKTUR = { judul: 120, alt: 200, ukuran: 5 * 1024 * 1024 };
function urlGambarAman(nilai) {
  const teks = String(nilai == null ? '' : nilai).trim();
  if (!teks) return '';
  try {
    const u = new URL(teks);
    /* https saja (v2.5.6, selaras img-src CSP tanpa http:): gambar
       http lama tidak dimuat; URL Drive/lh3 backend memang https. */
    return u.protocol === 'https:' && !u.username && !u.password ? u.href : '';
  } catch (e) { return ''; }
}
const ID_DRIVE_SAH = /^[A-Za-z0-9_-]{10,200}$/;
/* Ambil file ID Drive dari ID mentah atau URL Drive lama/baru. Hanya host
   Drive/Googleusercontent yang dikenal; URL lain tidak ditebak ID-nya. */
function idDriveDariNilai(nilai) {
  const teks = String(nilai == null ? '' : nilai).trim();
  if (!teks) return '';
  if (ID_DRIVE_SAH.test(teks)) return teks;
  let u;
  try { u = new URL(teks); } catch (e) { return ''; }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
  const host = u.hostname.toLowerCase();
  const hostDrive = host === 'drive.google.com' || host === 'docs.google.com' ||
    host === 'drive.usercontent.google.com';
  const hostGoogleusercontent = host === 'lh3.googleusercontent.com';
  if (!hostDrive && !hostGoogleusercontent) return '';
  const dariJalur = /\/(?:file\/)?d\/([A-Za-z0-9_-]{10,200})(?:[/?#=]|$)/.exec(u.pathname);
  if (dariJalur) return dariJalur[1];
  if (hostDrive) {
    const dariQuery = u.searchParams.get('id') || '';
    if (ID_DRIVE_SAH.test(dariQuery)) return dariQuery;
  }
  return '';
}
const urlLh3Drive = (fileId, ukuran) =>
  'https://lh3.googleusercontent.com/d/' + encodeURIComponent(fileId) + '=' + ukuran;
const urlThumbnailDrive = fileId =>
  'https://drive.google.com/thumbnail?id=' + encodeURIComponent(fileId) + '&sz=w1600';
const urlHalamanDrive = fileId =>
  'https://drive.google.com/file/d/' + encodeURIComponent(fileId) + '/view';
/* Apakah URL ini URL lh3 Googleusercontent (src langsung dari backend)? */
function apakahUrlLh3(nilai) {
  try { return new URL(String(nilai || '')).hostname.toLowerCase() === 'lh3.googleusercontent.com'; }
  catch (e) { return false; }
}
function strukturGambarDari(mentah) {
  let g = mentah;
  if (typeof g === 'string') {
    const teksMentah = g.trim();
    try { g = JSON.parse(teksMentah); }
    catch (e) { g = ID_DRIVE_SAH.test(teksMentah) ? { fileId: teksMentah } : { url: teksMentah }; }
  }
  if (!g || typeof g !== 'object' || Array.isArray(g)) g = {};
  const teks = (v, batas) => String(v == null ? '' : v).trim().slice(0, batas);
  const urlMentah = urlGambarAman(g.url || g.Url || g.URL || g.tautan);
  const urlPenuhMentah = urlGambarAman(g.urlPenuh || g.UrlPenuh || g.url_penuh);
  const urlThumbnailMentah = urlGambarAman(g.urlThumbnail || g.UrlThumbnail || g.url_thumbnail);
  const urlDriveMentah = urlGambarAman(g.urlDrive || g.UrlDrive || g.url_drive);
  const fileId = idDriveDariNilai(g.fileId || g.fileID || g.id || g.driveId || g.DriveFileID) ||
    idDriveDariNilai(urlMentah) || idDriveDariNilai(urlPenuhMentah) ||
    idDriveDariNilai(urlThumbnailMentah) || idDriveDariNilai(urlDriveMentah);
  /* Src img: utamakan url lh3 dari backend apa adanya. Metadata lama tanpa
     url lh3 tetapi ada file ID Drive: turunkan lh3 w1600 dari file ID itu
     (tanpa upload ulang). Tanpa ID Drive, URL http/https lain dipakai apa
     adanya. */
  const url = apakahUrlLh3(urlMentah) ? urlMentah
    : fileId ? urlLh3Drive(fileId, 'w1600') : urlMentah;
  /* Klik: urlPenuh backend bila ada; selain itu lh3 ukuran asli (=s0) dari
     file ID, atau halaman Drive/URL mentah bila tidak ada file ID. */
  const urlDrive = urlDriveMentah || (fileId ? urlHalamanDrive(fileId) : '');
  const urlPenuh = urlPenuhMentah ||
    (fileId ? urlLh3Drive(fileId, 's0') : (urlDrive || urlMentah));
  /* Cadangan pertama bila src gagal: urlThumbnail backend, atau thumbnail
     w1600 turunan file ID. Sama dengan src berarti tidak ada cadangan. */
  let urlThumbnail = urlThumbnailMentah || (fileId ? urlThumbnailDrive(fileId) : '');
  if (urlThumbnail === url) urlThumbnail = '';
  return { fileId, url, urlPenuh, urlThumbnail, urlDrive,
    alt: teks(g.alt || g.Alt, BATAS_GAMBAR_STRUKTUR.alt),
    judul: teks(g.judul || g.Judul, BATAS_GAMBAR_STRUKTUR.judul) };
}
/* HTML gambar struktur (publik + pratinjau admin, perlakuan sama): img di
   dalam tautan tab baru, plus kotak cadangan tersembunyi. URL thumbnail
   cadangan disimpan di data-url-thumbnail. onerror inline terpasang sejak
   img dibuat agar kegagalan paling awal pun tertangkap; kotak cadangan
   menampilkan pesan rapi + tautan Buka gambar, bukan ikon rusak/alt
   memanjang. */
function htmlGambarStruktur(sumber, tautanPenuh, alt, kelasImg, urlThumbnail) {
  const cadangan = urlThumbnail && urlThumbnail !== sumber ? urlThumbnail : '';
  return `<div class="struktur-gambar-wadah">
      <a class="struktur-gambar-tautan" href="${esc(tautanPenuh)}" target="_blank" rel="noopener noreferrer" aria-label="Buka gambar struktur organisasi ukuran penuh di tab baru"><img class="${esc(kelasImg)}" data-gambar-struktur${cadangan ? ` data-url-thumbnail="${esc(cadangan)}"` : ''} src="${esc(sumber)}" alt="${esc(alt || ALT_STRUKTUR_BAWAAN)}" decoding="async"></a>
      <div class="struktur-gambar-gagal" hidden role="status">
        <p>Gambar struktur organisasi belum dapat dimuat.</p>
        <a class="btn btn-garis btn-kecil" href="${esc(tautanPenuh)}" target="_blank" rel="noopener noreferrer">Buka gambar</a>
      </div>
    </div>`;
}
/* Kegagalan muat dua tahap: error pertama mencoba urlThumbnail sebagai src
   pengganti; bila itu pun gagal (atau tidak ada cadangan), img/tautan rusak
   disembunyikan dan pesan rapi + Buka gambar ditampilkan, keterangan "klik
   gambar" yang sudah tidak berlaku ikut disembunyikan. Peristiwa error yang
   sama dapat sampai lewat beberapa jalur (capture dokumen, onerror inline,
   listener) — peristiwa yang sama hanya diproses sekali agar pengalihan ke
   thumbnail tidak langsung dianggap gagal juga. */
function gambarStrukturGagal(img, peristiwa) {
  if (!img) return;
  if (peristiwa) {
    if (img._sgPeristiwaTerakhir === peristiwa) return;
    img._sgPeristiwaTerakhir = peristiwa;
  }
  const wadah = img.closest ? img.closest('.struktur-gambar-wadah') : null;
  if (wadah && wadah.classList.contains('gagal')) return;
  const data = img.dataset || {};
  const thumbnail = data.urlThumbnail ||
    (img.getAttribute ? img.getAttribute('data-url-thumbnail') : '') || '';
  const srcKini = (img.getAttribute ? img.getAttribute('src') : '') || img.src || '';
  if (thumbnail && thumbnail !== srcKini && !data.sgThumbnailDicoba) {
    data.sgThumbnailDicoba = '1';
    if (img.setAttribute) img.setAttribute('src', thumbnail);
    img.src = thumbnail;
    return;
  }
  if (!wadah) { img.hidden = true; return; }
  wadah.classList.add('gagal');
  const tautan = wadah.querySelector('.struktur-gambar-tautan');
  if (tautan) tautan.hidden = true;
  img.hidden = true;
  const cadangan = wadah.querySelector('.struktur-gambar-gagal');
  if (cadangan) cadangan.hidden = false;
  const figur = wadah.closest ? wadah.closest('figure') : null;
  const keterangan = figur ? figur.querySelector('.struktur-gambar-keterangan, figcaption') : null;
  if (keterangan) keterangan.hidden = true;
}
/* Pasang penanganan sesudah render dan periksa img yang sudah selesai gagal
   sebelum handler terpasang (complete + naturalWidth 0): kegagalan awal itu
   tetap melewati tahap thumbnail dulu. Listener capture di document menjadi
   jaring pengaman tambahan untuk img berikutnya. */
function pasangGambarStruktur(akar) {
  $$('img[data-gambar-struktur]', akar || document).forEach(img => {
    if (!img.dataset.sgTerpasang) {
      img.dataset.sgTerpasang = '1';
      img.addEventListener('error', e => gambarStrukturGagal(img, e));
    }
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src'))
      gambarStrukturGagal(img);
  });
}
document.addEventListener('error', e => {
  const t = e && e.target;
  if (!t || !t.matches) return;
  if (t.matches('img[data-gambar-struktur]')) gambarStrukturGagal(t, e);
  if (t.matches('img[data-foto-profil]')) fotoProfilGagal(t, e);
}, true);
/* Validasi klien sebelum upload: ekstensi + mime harus sejalan, maks 5 MB.
   Server tetap memeriksa ulang; ini hanya agar admin cepat tahu salahnya. */
function validasiBerkasStruktur(berkas) {
  if (!berkas) return { galat: 'Pilih berkas gambar dulu.' };
  const cocok = /\.(jpe?g|png|webp)$/i.exec(String(berkas.name || ''));
  if (!cocok) return { galat: 'Hanya berkas JPG, PNG, atau WebP yang diterima.' };
  const ekstensi = cocok[1].toLowerCase();
  const mime = ekstensi === 'png' ? 'image/png' : ekstensi === 'webp' ? 'image/webp' : 'image/jpeg';
  const mimeBerkas = String(berkas.type || '').toLowerCase();
  const mimeSama = !mimeBerkas || mimeBerkas === mime ||
    (mime === 'image/jpeg' && mimeBerkas === 'image/jpg');
  if (!mimeSama) return { galat: 'Jenis berkas tidak sesuai ekstensinya. Gunakan berkas JPG, PNG, atau WebP asli.' };
  if (!berkas.size) return { galat: 'Berkas gambar kosong. Pilih berkas lain.' };
  if (berkas.size > BATAS_GAMBAR_STRUKTUR.ukuran)
    return { galat: 'Berkas melebihi 5 MB. Kecilkan gambarnya, lalu coba lagi.' };
  return { mime };
}
/* ---------- Foto profil petugas (sebelumnya) ----------
   Kontrak backend: publik.konten.profil hanya AKTIF urut Urutan dengan
   ProfilID, NamaTampil, Jabatan, Kelompok, KeteranganTampil, Urutan,
   FotoUrl (lh3 langsung), FotoCadanganUrl (thumbnail), FotoPenuhUrl.
   profil.listStaf (ADMIN) mengirim profil yang sama + Status.
   Foto gagal dimuat: coba FotoCadanganUrl sekali, lalu inisial nama —
   nama dan jabatan tetap tampil. URL foto hanya diterima http/https. */
const BATAS_FOTO_PROFIL = 5 * 1024 * 1024;
const validasiBerkasFotoProfil = validasiBerkasStruktur; // JPG/PNG/WebP maks 5 MB
/* Frame foto profil: potret 4:5 sama untuk pratinjau admin dan
   kartu publik. Foto diproses di browser sebelum upload agar wajah tidak
   terpotong sisi kiri-kanan seperti frame landscape lama. Hasil maksimal
   1200x1500 JPEG, jauh di bawah batas backend 5 MB. */
const RASIO_FRAME_FOTO_PROFIL = 4 / 5;
const LEBAR_MAKS_FOTO_PROFIL = 1200;
const TINGGI_MAKS_FOTO_PROFIL = 1500;
const batasiAngkaFotoProfil = (nilai, min, maks, bawaan) => {
  const n = Number(nilai);
  return Number.isFinite(n) ? Math.min(maks, Math.max(min, n)) : bawaan;
};
/* Geometri crop murni (dapat diuji harness): crop terbesar berasio 4:5
   dibagi zoom, pusat awal tengah-atas (18% dari ruang vertikal bebas)
   agar wajah di bagian atas foto portrait tidak terpotong. geserX/Y
   -50..50 menggeser pusat crop di dalam batas gambar. */
function hitungCropFotoProfil(lebar, tinggi, zoom, geserX, geserY) {
  const w = Math.max(1, Number(lebar) || 1);
  const h = Math.max(1, Number(tinggi) || 1);
  const z = batasiAngkaFotoProfil(zoom, 1, 3, 1);
  const gx = batasiAngkaFotoProfil(geserX, -50, 50, 0);
  const gy = batasiAngkaFotoProfil(geserY, -50, 50, 0);
  let lebarCrop = Math.min(w, h * RASIO_FRAME_FOTO_PROFIL) / z;
  let tinggiCrop = lebarCrop / RASIO_FRAME_FOTO_PROFIL;
  if (tinggiCrop > h) { tinggiCrop = h / z; lebarCrop = tinggiCrop * RASIO_FRAME_FOTO_PROFIL; }
  const bebasX = Math.max(0, w - lebarCrop);
  const bebasY = Math.max(0, h - tinggiCrop);
  const x = Math.min(bebasX, Math.max(0, bebasX / 2 + (gx / 100) * w));
  const y = Math.min(bebasY, Math.max(0, bebasY * 0.18 + (gy / 100) * h));
  return { x, y, lebar: lebarCrop, tinggi: tinggiCrop, zoom: z, geserX: gx, geserY: gy };
}
function ukuranHasilCropFotoProfil(lebarCrop, tinggiCrop) {
  const skala = Math.min(1, LEBAR_MAKS_FOTO_PROFIL / Math.max(1, lebarCrop),
    TINGGI_MAKS_FOTO_PROFIL / Math.max(1, tinggiCrop));
  return {
    lebar: Math.max(1, Math.round(lebarCrop * skala)),
    tinggi: Math.max(1, Math.round(tinggiCrop * skala))
  };
}
function muatGambarFotoProfil(berkas) {
  if (!berkas || berkas.size > BATAS_FOTO_PROFIL)
    return Promise.reject(new Error('Berkas melebihi 5 MB. Kecilkan gambarnya, lalu coba lagi.'));
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(berkas);
    const gambar = new Image();
    gambar.onload = () => { URL.revokeObjectURL(url); ok(gambar); };
    gambar.onerror = () => {
      URL.revokeObjectURL(url);
      no(new Error('Foto tidak dapat dibaca. Pilih berkas JPG, PNG, atau WebP lain.'));
    };
    gambar.src = url;
  });
}
function gambarCropFotoProfil(canvas, gambar, zoom, geserX, geserY, lebarCanvas, tinggiCanvas) {
  const crop = hitungCropFotoProfil(gambar.naturalWidth || gambar.width,
    gambar.naturalHeight || gambar.height, zoom, geserX, geserY);
  canvas.width = lebarCanvas; canvas.height = tinggiCanvas;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fffdf6'; ctx.fillRect(0, 0, lebarCanvas, tinggiCanvas);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(gambar, crop.x, crop.y, crop.lebar, crop.tinggi,
    0, 0, lebarCanvas, tinggiCanvas);
  return crop;
}
async function buatBerkasCropFotoProfil(berkas, gambar, zoom, geserX, geserY) {
  const crop = hitungCropFotoProfil(gambar.naturalWidth || gambar.width,
    gambar.naturalHeight || gambar.height, zoom, geserX, geserY);
  const ukuran = ukuranHasilCropFotoProfil(crop.lebar, crop.tinggi);
  const canvas = document.createElement('canvas');
  gambarCropFotoProfil(canvas, gambar, zoom, geserX, geserY, ukuran.lebar, ukuran.tinggi);
  const blob = await new Promise(ok => canvas.toBlob(ok, 'image/jpeg', 0.9));
  if (!blob) throw new Error('Foto belum dapat disesuaikan ke frame. Coba berkas lain.');
  if (blob.size > BATAS_FOTO_PROFIL)
    throw new Error('Hasil penyesuaian foto melebihi 5 MB. Kecilkan foto aslinya, lalu coba lagi.');
  const namaDasar = String(berkas.name || 'foto-profil').replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9-_]+/g, '-').replace(/^-+|-+$/g, '') || 'foto-profil';
  const nama = namaDasar + '-frame-4x5.jpg';
  let hasil = blob;
  try { hasil = new File([blob], nama, { type: 'image/jpeg' }); }
  catch (e) { hasil.name = nama; }
  return { berkas: hasil, mime: 'image/jpeg', crop, ukuran };
}
function inisialProfil(nama) {
  const kata = String(nama == null ? '' : nama).trim().split(/\s+/).filter(Boolean);
  if (!kata.length) return '?';
  return kata.slice(0, 2).map(k => k.charAt(0).toUpperCase()).join('');
}
const statusProfilAktif = p => {
  const s = String((p && p.Status) == null ? '' : p.Status).trim();
  return s === '' || /^(AKTIF|1|YA|TRUE|ON)$/i.test(s);
};
function labelStatusProfil(p) {
  const s = String((p && p.Status) == null ? '' : p.Status).trim().toUpperCase();
  if (s === 'AKTIF' || s === '1' || s === 'YA' || s === 'TRUE' || s === 'ON') return 'Aktif';
  if (s === 'DRAF') return 'Draf';
  return 'Nonaktif';
}
/* Sortir aman: Urutan angka menaik (kosong/rusak di belakang), seri
   diurutkan nama. hanyaAktif untuk publik (backend sudah menyaring,
   ini jaring pengaman bila Status ikut terkirim). */
function urutProfil(daftar, hanyaAktif) {
  const nilaiUrutan = p => {
    if (!p || p.Urutan == null || String(p.Urutan).trim() === '') return 999999;
    const n = Number(p.Urutan);
    return Number.isFinite(n) ? n : 999999;
  };
  return (Array.isArray(daftar) ? daftar : [])
    .filter(p => p && typeof p === 'object' && (!hanyaAktif || statusProfilAktif(p)))
    .slice()
    .sort((a, b) => (nilaiUrutan(a) - nilaiUrutan(b)) ||
      String(a.NamaTampil || '').localeCompare(String(b.NamaTampil || ''), 'id'));
}
/* Wadah foto profil: img (bila ada URL aman) + inisial cadangan.
   opsi.tautanPenuh: img dibungkus tautan FotoPenuhUrl tab baru (publik).
   opsi.alt: teks alternatif; kosong berarti dekoratif di samping nama. */
function htmlFotoProfil(p, kelasWadah, opsi) {
  opsi = opsi || {};
  const nama = String((p && p.NamaTampil) || '').trim();
  const utama = urlGambarAman(p && p.FotoUrl);
  const cadangan = urlGambarAman(p && p.FotoCadanganUrl);
  const sumber = utama || cadangan;
  const cadanganLain = sumber && cadangan && cadangan !== sumber ? cadangan : '';
  const inisial = `<div class="profil-foto-inisial" ${sumber ? 'hidden ' : ''}aria-hidden="true"><span>${esc(inisialProfil(nama))}</span></div>`;
  if (!sumber) return `<div class="profil-foto-wadah ${esc(kelasWadah || '')}">${inisial}</div>`;
  const img = `<img class="profil-foto" data-foto-profil${cadanganLain ? ` data-url-cadangan="${esc(cadanganLain)}"` : ''} src="${esc(sumber)}" alt="${esc(opsi.alt != null ? opsi.alt : 'Foto ' + (nama || 'petugas POSBAKUM'))}" loading="lazy" decoding="async">`;
  const penuh = opsi.tautanPenuh ? urlGambarAman(p && p.FotoPenuhUrl) : '';
  const isi = penuh
    ? `<a class="profil-foto-tautan" href="${esc(penuh)}" target="_blank" rel="noopener noreferrer" aria-label="Buka foto ${esc(nama || 'petugas')} ukuran penuh di tab baru">${img}</a>`
    : img;
  return `<div class="profil-foto-wadah ${esc(kelasWadah || '')}">${isi}${inisial}</div>`;
}
/* Kegagalan muat dua tahap seperti gambar struktur: error pertama
   mencoba FotoCadanganUrl, berikutnya inisial ditampilkan. Peristiwa
   yang sama hanya diproses sekali (onerror inline + capture dokumen). */
function fotoProfilGagal(img, peristiwa) {
  if (!img) return;
  if (peristiwa) {
    if (img._fpPeristiwaTerakhir === peristiwa) return;
    img._fpPeristiwaTerakhir = peristiwa;
  }
  const wadah = img.closest ? img.closest('.profil-foto-wadah') : null;
  if (wadah && wadah.classList.contains('gagal')) return;
  const data = img.dataset || {};
  const cadangan = data.urlCadangan ||
    (img.getAttribute ? img.getAttribute('data-url-cadangan') : '') || '';
  const srcKini = (img.getAttribute ? img.getAttribute('src') : '') || img.src || '';
  if (cadangan && cadangan !== srcKini && !data.fpCadanganDicoba) {
    data.fpCadanganDicoba = '1';
    if (img.setAttribute) img.setAttribute('src', cadangan);
    img.src = cadangan;
    return;
  }
  img.hidden = true;
  const tautan = img.closest ? img.closest('.profil-foto-tautan') : null;
  if (tautan) tautan.hidden = true;
  if (wadah) {
    wadah.classList.add('gagal');
    const inisial = wadah.querySelector('.profil-foto-inisial');
    if (inisial) inisial.hidden = false;
  }
}
function pasangFotoProfil(akar) {
  $$('img[data-foto-profil]', akar || document).forEach(img => {
    if (!img.dataset.fpTerpasang) {
      img.dataset.fpTerpasang = '1';
      img.addEventListener('error', e => fotoProfilGagal(img, e));
    }
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src'))
      fotoProfilGagal(img);
  });
}
/* Respons simpan/upload/hapus foto: profil terbaru dapat berbentuk
   {profil:{...}}, {item:{...}}, atau objek profil datar. ID dapat di
   profil.ProfilID / ProfilID / profilId / id. Semua dibaca defensif. */
function profilDariRespons(hasil) {
  if (!hasil || typeof hasil !== 'object') return null;
  const kandidat = [hasil.profil, hasil.item, hasil.data && hasil.data.profil, hasil];
  for (const k of kandidat) {
    if (k && typeof k === 'object' && !Array.isArray(k) &&
        (k.ProfilID != null || k.NamaTampil != null || k.FotoUrl != null)) return k;
  }
  return null;
}
function profilIdDariRespons(hasil, cadanganId) {
  const p = profilDariRespons(hasil);
  const id = (p && (p.ProfilID != null ? p.ProfilID : p.profilId != null ? p.profilId : p.id)) != null
    ? (p.ProfilID != null ? p.ProfilID : p.profilId != null ? p.profilId : p.id)
    : hasil && (hasil.ProfilID != null ? hasil.ProfilID
        : hasil.profilId != null ? hasil.profilId : hasil.id);
  return id == null || String(id).trim() === '' ? (cadanganId || '') : String(id);
}
function toast(pesan, galat) {
  $('#lapis-toast').innerHTML = `<div class="toast${galat ? ' galat' : ''}">${esc(pesan)}</div>`;
  clearTimeout(toast._t); toast._t = setTimeout(() => { $('#lapis-toast').innerHTML = ''; }, galat ? 8000 : 4500);
}
/* Galat backend dipetakan ke bahasa warga (copy Dita §7.4/§8.1/§11);
   pesan mentah server tidak diteruskan ke permukaan publik. */
/* Klasifikasi galat batas laju/anti-spam backend (kode dapat
   RATE_LIMITED atau sejenisnya) ke bahasa awam; pesan mentah
   server tidak diteruskan. */
function jenisGalatBatas(e) {
  const kode = String((e && e.code) || '').toUpperCase();
  if (/TURNSTILE|CAPTCHA|VERIFIKASI_KEAMANAN|ANTI_?BOT/.test(kode)) return 'pemeriksaan';
  if (/RATE|LIMIT|TERLALU|SPAM|BATAS/.test(kode)) return 'batas';
  return '';
}
function pesanRamah(e, konteks) {
  const kode = e && e.code;
  const batas = jenisGalatBatas(e);
  if (batas === 'pemeriksaan')
    return konteks === 'janji'
      ? 'Permohonan belum terkirim karena pemeriksaan keamanan belum lolos. Selesaikan pemeriksaan keamanan pada formulir, lalu kirim lagi. Isian Anda tetap tersimpan di halaman ini.'
      : 'Pemeriksaan keamanan belum lolos. Selesaikan pemeriksaan keamanan, lalu coba lagi.';
  if (batas === 'batas') {
    if (konteks === 'janji')
      return 'Permohonan belum terkirim karena terlalu banyak percobaan dalam waktu singkat. Tunggu beberapa menit, lalu kirim lagi. Isian Anda tetap tersimpan di halaman ini.';
    if (konteks === 'status')
      return 'Status belum dapat diperiksa karena terlalu banyak percobaan dalam waktu singkat. Tunggu beberapa menit, lalu coba lagi dengan kode yang sama.';
    if (konteks === 'masuk' || konteks === 'masuk-google')
      return 'Belum dapat masuk karena terlalu banyak percobaan. Tunggu beberapa menit, lalu coba lagi.';
    return 'Permintaan terlalu sering. Tunggu beberapa menit, lalu coba lagi.';
  }
  if (konteks === 'status' && (kode === 'NOT_FOUND' || kode === 'VALIDATION'))
    return 'Status tidak ditemukan. Periksa kembali kode permohonan dan empat digit terakhir nomor WhatsApp Anda.';
  if (konteks === 'status' && kode === 'JARINGAN')
    return 'Status belum dapat diperiksa. Periksa sambungan internet Anda, lalu coba lagi.';
  if ((konteks === 'masuk' || konteks === 'masuk-google') && kode === 'JARINGAN')
    return 'Belum dapat masuk. Periksa sambungan internet Anda, lalu coba lagi.';
  if (konteks === 'masuk-google') {
    /* Pesan server tidak diteruskan apa adanya (v2.5.6): hanya
       keadaan yang dikenal dipetakan ke kalimat awam. Credential
       dan nonce tidak pernah ikut ditampilkan. */
    const pesan = String((e && e.message) || '').trim();
    if (galatActionTidakDikenal(e))
      return 'Masuk Google belum didukung backend yang terpasang. Masuk dengan nama pengguna, atau hubungi admin.';
    if (/belum terdaftar|tidak terdaftar|tidak dikenal|nonaktif|belum diaktifkan/i.test(pesan))
      return 'Akun Google ini belum terdaftar sebagai petugas. Hubungi admin, atau masuk dengan nama pengguna.';
    if (kode === 'FORBIDDEN')
      return 'Akun Google ini belum berhak masuk Ruang Petugas. Hubungi admin POSBAKUM.';
    return 'Masuk dengan Google belum berhasil. Coba lagi, atau masuk dengan nama pengguna.';
  }
  if (konteks === 'masuk') return 'Nama pengguna atau kata sandi belum benar. Periksa kembali.';
  if (kode === 'JARINGAN') return 'Informasi belum dapat dimuat. Periksa sambungan internet Anda, lalu coba lagi.';
  if (kode === 'BELUM_SETUP') return 'Layanan belum dapat dibuka. Silakan periksa kembali beberapa saat lagi.';
  if (galatActionTidakDikenal(e))
    return 'Fitur ini belum didukung backend yang terpasang. Perbarui backend ke versi terbaru, lalu coba lagi.';
  return 'Informasi belum dapat dimuat. Periksa sambungan internet Anda, lalu coba lagi.';
}
/* Galat generik aman tampil (v2.5.6): pesan validasi/izin awam dari
   server (sudah disanitasi api.js) boleh tampil; galat server/jaringan
   dan pesan berisi nama internal diganti kalimat umum. */
function pesanGalatAman(e, cadangan) {
  const kode = String((e && e.code) || '');
  const pesan = String((e && e.message) || '').replace(/\s+/g, ' ').trim();
  if (galatActionTidakDikenal(e))
    return 'Fitur ini belum tersedia pada backend yang terpasang. Perbarui backend, lalu coba lagi.';
  if (kode === 'FORBIDDEN')
    return 'Tindakan ini tidak diizinkan untuk peran Anda. Hubungi admin bila ini keliru.';
  if (kode === 'JARINGAN')
    return 'Server tidak terjangkau. Periksa sambungan internet Anda, lalu coba lagi.';
  if (pesan && pesan.length <= 240
      && !/script properties|spreadsheet|apps script|stack|exception|https?:\/\//i.test(pesan)
      && !/[A-Za-z0-9_-]{32,}/.test(pesan)
      && ['VALIDATION', 'NOT_FOUND', 'CONFLICT', 'RATE_LIMITED'].includes(kode))
    return pesan;
  if (pesan && !kode && pesan.length <= 240) return pesan; // galat validasi klien sendiri
  return cadangan || 'Permintaan belum berhasil. Coba lagi, atau hubungi admin bila berulang.';
}
function galatActionTidakDikenal(e) {
  const kode = String((e && e.code) || '').toUpperCase();
  return kode === 'UNKNOWN_ACTION' || kode === 'ACTION_TIDAK_DIKENAL'
    || /action tidak dikenal|unknown action|aksi tidak dikenal/i.test(String((e && e.message) || ''));
}
/* Baca berkas menjadi base64 DENGAN batas ukuran diperiksa sebelum
   FileReader membaca apa pun (v2.5.6); dipakai semua unggahan. */
function bacaBase64Aman(berkas, maksByte, pesanBesar) {
  return new Promise((ok, no) => {
    if (!berkas) { no(new Error('Pilih berkas dulu.')); return; }
    if (!berkas.size) { no(new Error('Berkas kosong. Pilih berkas lain.')); return; }
    if (maksByte && berkas.size > maksByte) {
      no(new Error(pesanBesar || 'Berkas melebihi batas ukuran. Kecilkan berkasnya, lalu coba lagi.'));
      return;
    }
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(',')[1] || '');
    r.onerror = () => no(new Error('Berkas tidak dapat dibaca. Pilih berkas lain.'));
    r.readAsDataURL(berkas);
  });
}
const galatKotak = (e, cobaLagi, konteks) => `<div class="galat-kotak" role="alert"><b>Belum berhasil.</b> ${esc(konteks ? pesanRamah(e, konteks) : pesanGalatAman(e))}
  ${cobaLagi === false ? '' : '<div class="u-mt-12px"><button class="btn btn-garis btn-kecil" data-aksi="muat-ulang">' + ikon('segar') + 'Coba Lagi</button></div>'}</div>`;
const kosongKotak = (judul, teks, aksiHtml) => `<div class="kartu kosong"><div class="ikon-lengkung" aria-hidden="true">${ikon('info')}</div><b>${esc(judul)}</b><p>${esc(teks)}</p>${aksiHtml || ''}</div>`;
/* ---------- Notifikasi WA: error jujur, kesiapan, uji kirim ----------
   Kontrak backend v1.5.1: action ADMIN notif.ujiKirim {nomor} dan status
   kesiapan lewat notif.status (atau perluasan matriks/pengaturan) berisi
   saklarAktif, tokenTerisi, nomorPetugasTerisi, triggerTerpasang,
   langkahBelumSelesai. Bila backend masih versi lama (action tidak
   dikenal), panel kesiapan diturunkan dari notif.matriks +
   pengaturan.get dan kekurangannya dinyatakan apa adanya. Token tidak
   pernah ditampilkan; yang tampil hanya keadaan terisi/tersamar. */
function samarkanNomorWa(nilai) {
  const d = String(nilai == null ? '' : nilai).replace(/\D/g, '');
  if (!d) return '';
  return '••••' + d.slice(-4);
}
function boolAtauNull(v) {
  if (v === true || v === 1) return true;
  if (v === false || v === 0) return false;
  if (typeof v === 'string') {
    const t = v.trim();
    if (/^(1|ya|true|aktif|terisi|terpasang|siap)$/i.test(t)) return true;
    if (/^(0|tidak|false|nonaktif|kosong|belum|mati)$/i.test(t)) return false;
  }
  return null;
}
/* Bedakan lima sebab gagal yang sering tertukar di menu Notifikasi
   WA/CRM/Pengaturan, dari kode + pesan server (bukan tebakan tampilan). */
function klasifikasiGalatNotif(e, action) {
  const kode = String((e && e.code) || '');
  const pesan = String((e && e.message) || e || '');
  const p = pesan.toLowerCase();
  const server = pesan ? 'Pesan server: ' + pesan.slice(0, 300).replace(/[A-Za-z0-9_-]{24,}/g, '[tersamar]') : '';
  if (kode === 'JARINGAN' || /tidak ada sambungan|server tidak terjangkau|tidak merespons|failed to fetch|network ?error/.test(p))
    return { jenis: 'jaringan', judul: 'Gagal jaringan',
      pesan: 'Permintaan belum sampai ke server atau jawabannya belum diterima. Ini bukan soal saklar/token.',
      langkah: 'Periksa sambungan internet, lalu coba lagi. Data yang sudah tersimpan tidak berubah karena kegagalan ini.', server };
  if (kode === 'BELUM_SETUP' || /backend belum dikonfigurasi/.test(p))
    return { jenis: 'belum-dikonfigurasi', judul: 'Belum dikonfigurasi',
      pesan: 'Alamat backend frontend belum dikonfigurasi, jadi permintaan belum dapat dikirim ke server.',
      langkah: 'Isi GAS_URL di js/config.js dengan URL /exec backend yang sudah di-deploy, lalu muat ulang.', server };
  if (kode === 'NOTIF_BELUM_DIKONFIGURASI' || /belum dikonfigurasi|belum terkonfigurasi/.test(p))
    return { jenis: 'belum-dikonfigurasi', judul: 'Belum dikonfigurasi',
      pesan: pesan || 'Notifikasi WhatsApp belum dikonfigurasi: saklar masih mati dan token belum diisi.',
      langkah: 'Lengkapi token gateway dan saklar global di Pengaturan (panel Rahasia Gateway WhatsApp dan Matriks Notifikasi), lalu coba lagi.', server: '' };
  if (kode === 'NOTIF_TOKEN_KOSONG')
    return { jenis: 'token-kosong', judul: 'Token gateway kosong',
      pesan: pesan || 'Token gateway WhatsApp belum terisi di backend.',
      langkah: 'Admin mengisi token pada panel Rahasia Gateway WhatsApp di Pengaturan. Token tidak ditampilkan di sini.', server: '' };
  if (kode === 'NOTIF_SAKLAR_MATI')
    return { jenis: 'saklar-mati', judul: 'Saklar notifikasi mati',
      pesan: pesan || 'Saklar global notifikasi WhatsApp sedang mati.',
      langkah: 'Admin mengaktifkan saklar global pada Matriks Notifikasi WhatsApp di Pengaturan, lalu menyimpan matriks.', server: '' };
  if (/action tidak dikenal|unknown action/.test(p) ||
      (action && action.indexOf('notif.') === 0 && /batch hanya untuk action baca/.test(p)))
    return { jenis: 'backend-lama', judul: 'Action tidak dikenal — backend versi lama',
      pesan: 'Backend yang terpasang belum mengenal action ini' + (action ? ' (' + action + ')' : '') + ', jadi fitur ini belum dapat dipakai.',
      langkah: 'Perbarui backend ke versi yang mendukungnya (v1.5.1 untuk uji kirim & status kesiapan), deploy ulang Web App, lalu coba lagi.', server };
  if (/token[^.]{0,40}(kosong|belum|tidak ada|tidak terisi)|fonnte_token|token gateway/.test(p))
    return { jenis: 'token-kosong', judul: 'Token gateway kosong',
      pesan: 'Token gateway WhatsApp belum terisi di backend, jadi pesan belum dapat dikirim.',
      langkah: 'Admin mengisi token pada panel Rahasia Gateway WhatsApp di Pengaturan. Token tidak ditampilkan di sini.', server };
  if (/saklar|notifikasi[^.]{0,40}(mati|nonaktif|tidak aktif|dimatikan)|global[^.]{0,20}(mati|nonaktif)/.test(p))
    return { jenis: 'saklar-mati', judul: 'Saklar notifikasi mati',
      pesan: 'Saklar global notifikasi WhatsApp sedang mati, jadi pesan tidak diantrekan/dikirim.',
      langkah: 'Admin mengaktifkan saklar global pada Matriks Notifikasi WhatsApp di Pengaturan, lalu menyimpan matriks.', server };
  if (/gateway[^.]{0,30}belum|belum diatur|belum siap/.test(p))
    return { jenis: 'belum-dikonfigurasi', judul: 'Belum dikonfigurasi',
      pesan: 'Gateway/notifikasi WhatsApp belum dikonfigurasi lengkap di backend.',
      langkah: 'Periksa panel Status Kesiapan Notifikasi: saklar, token, nomor petugas, dan trigger.', server };
  if (kode === 'RATE_LIMITED')
    return { jenis: 'rate-limited', judul: 'Terlalu sering — dibatasi laju',
      pesan: pesan || 'Permintaan dibatasi laju oleh server agar gateway tidak disalahgunakan.',
      langkah: 'Tunggu beberapa saat, lalu coba lagi. Jangan menekan tombol berulang-ulang.', server: '' };
  if (kode === 'FORBIDDEN' || kode === 'AUTH_REQUIRED')
    return { jenis: 'akses', judul: 'Tidak ada akses',
      pesan: 'Menu/tindakan ini khusus admin atau sesi Anda sudah berakhir.',
      langkah: 'Masuk sebagai admin, lalu coba lagi.', server };
  return { jenis: 'umum', judul: 'Belum berhasil',
    pesan: pesan || 'Permintaan ditolak server tanpa keterangan.',
    langkah: 'Periksa panel Status Kesiapan Notifikasi dan antrean/log, lalu coba lagi.', server: '' };
}
function galatNotifKotak(e, cobaLagi, action) {
  const g = klasifikasiGalatNotif(e, action);
  const fields = e && e.fields && typeof e.fields === 'object' ? e.fields : {};
  const fieldTeks = Object.entries(fields)
    .map(([k, v]) => k === 'KontakID' ? 'ID kontak lama: ' + v : String(v)).filter(Boolean).join(' ');
  return `<div class="galat-kotak" role="alert" data-jenis-galat="${esc(g.jenis)}"><b>${esc(g.judul)}.</b> ${esc(g.pesan)}
    ${fieldTeks ? `<br><span class="kecil" data-galat-fields>${esc(fieldTeks)}</span>` : ''}
    <br><span class="kecil">${esc(g.langkah)}${g.server ? ' ' + esc(g.server) : ''}</span>
    ${cobaLagi === false ? '' : '<div class="u-mt-12px"><button class="btn btn-garis btn-kecil" data-aksi="muat-ulang">' + ikon('segar') + 'Coba Lagi</button></div>'}</div>`;
}
/* Normalisasi status kesiapan dari notif.status, perluasan
   matriks/pengaturan, atau turunan data lama. null = tidak diketahui,
   tidak pernah dikarang menjadi siap/belum. */
function normalisasiKesiapanNotif(status, matriks, pengaturan) {
  if (!status && matriks && matriks.status) status = matriks.status;
  if (!status && pengaturan && pengaturan.notifStatus) status = pengaturan.notifStatus;
  const s0 = status && typeof status === 'object' ? (status.kesiapan || status.status || status) : {};
  const s = s0 && typeof s0 === 'object' ? s0 : {};
  const settings = (pengaturan && pengaturan.settings) || {};
  const rahasia = ((pengaturan && pengaturan.rahasia) || {}).FONNTE_TOKEN || {};
  const pertama = (...xs) => xs.find(x => x !== undefined && x !== null);
  const saklarAktif = boolAtauNull(pertama(s.saklarAktif, s.globalAktif, s.aktif,
    matriks && matriks.globalAktif, matriks && matriks.saklarAktif, settings.NOTIF_WA_AKTIF));
  /* Token Fonnte hanya boolean terisi/tidak (v2.5.6): nilai dan
     bentuk tersamarnya tidak pernah ditampilkan, walau backend
     lama masih mengirimkannya. */
  const tokenTerisi = boolAtauNull(pertama(s.tokenTerisi, s.token && s.token.terisi, rahasia.terisi));
  const tokenTersamar = '';
  const nomorMentah = typeof s.nomorPetugas === 'string' ? s.nomorPetugas
    : typeof settings.WA_PETUGAS_NOMOR === 'string' ? settings.WA_PETUGAS_NOMOR : '';
  const nomorPetugasTerisi = boolAtauNull(pertama(s.nomorPetugasTerisi,
    typeof s.nomorPetugas === 'boolean' ? s.nomorPetugas : undefined,
    nomorMentah ? true : (pengaturan || s.nomorPetugas !== undefined ? false : undefined)));
  const nomorPetugasTersamar = String(s.nomorPetugasTersamar || samarkanNomorWa(nomorMentah) || '');
  const triggerTerpasang = boolAtauNull(pertama(s.triggerTerpasang, s.trigger));
  let langkah = Array.isArray(s.langkahBelumSelesai)
    ? s.langkahBelumSelesai.map(x => String((x && (x.label || x.teks || x.langkah)) || x || '').trim()).filter(Boolean)
    : null;
  if (!langkah) {
    langkah = [];
    if (saklarAktif === false) langkah.push('Aktifkan saklar global notifikasi WhatsApp di Matriks Notifikasi (Pengaturan).');
    if (tokenTerisi === false) langkah.push('Isi token gateway pada panel Rahasia Gateway WhatsApp (Pengaturan).');
    if (nomorPetugasTerisi === false) langkah.push('Isi Nomor WhatsApp admin/petugas penerima notifikasi janji baru pada grup WhatsApp di Pengaturan, lalu simpan.');
    if (triggerTerpasang === false) langkah.push('Pasang trigger kurasAntrianNotif lewat pasangTriggerNotifikasi di editor Apps Script.');
    if (triggerTerpasang === null) langkah.push('Periksa trigger kurasAntrianNotif di editor Apps Script — backend belum melaporkannya ke frontend.');
  }
  return { saklarAktif, tokenTerisi, tokenTersamar, nomorPetugasTerisi, nomorPetugasTersamar,
    triggerTerpasang, siapKirim: boolAtauNull(s.siapKirim), langkah,
    sumber: status ? 'backend' : (matriks || pengaturan ? 'turunan' : 'tidak-diketahui') };
}
/* Ambil kesiapan: notif.status dipanggil terpisah (bukan batch) agar
   backend lama menjawab jujur "Action tidak dikenal". Gagal status tidak
   menggagalkan layar: turunkan dari matriks/pengaturan bila tersedia. */
async function ambilKesiapanNotif(matriksDiketahui, pengaturanDiketahui) {
  try {
    const status = await API.panggil('notif.status', {});
    return Object.assign(normalisasiKesiapanNotif(status, matriksDiketahui, pengaturanDiketahui), { galatStatus: null });
  } catch (e) {
    let matriks = matriksDiketahui || null, pengaturan = pengaturanDiketahui || null;
    if (!matriks && !pengaturan) {
      const hasil = await Promise.allSettled([API.panggil('notif.matriks', {}), API.panggil('pengaturan.get', {})]);
      if (hasil[0].status === 'fulfilled') matriks = hasil[0].value;
      if (hasil[1].status === 'fulfilled') pengaturan = hasil[1].value;
    }
    return Object.assign(normalisasiKesiapanNotif(null, matriks, pengaturan), { galatStatus: e });
  }
}
function isiStatusKurasHtml() {
  const k = typeof API.kurasTerakhir === 'function' ? API.kurasTerakhir() : null;
  if (!k) return '<span class="kecil">Pengurasan antrean (notif.kuras) belum berjalan pada sesi ini. Trigger backend tetap jalur utama; tombol di bawah memproses antrean yang sudah ada sekarang.</span>';
  const waktu = waktuTampil(k.waktu);
  if (!k.ok) {
    const g = klasifikasiGalatNotif({ code: k.code, message: k.message }, 'notif.kuras');
    return `<span data-kuras="gagal" data-jenis-galat="${esc(g.jenis)}"><b>Pengurasan antrean terakhir gagal</b> (${esc(waktu)}): ${esc(g.judul)} — ${esc(g.pesan)} ${esc(g.langkah)}</span>`;
  }
  if (k.keterangan) {
    const g = klasifikasiGalatNotif({ code: k.kode || '', message: k.keterangan }, 'notif.kuras');
    const gabungan = /mati|nonaktif/i.test(k.keterangan) && /token/i.test(k.keterangan);
    return `<span data-kuras="belum-siap" data-jenis-galat="${esc(g.jenis)}"><b>Pengurasan terakhir</b> (${esc(waktu)}): terkirim ${esc(k.dikirim)}, gagal ${esc(k.gagal)}. <b>${esc(g.judul)}.</b> ` +
      (gabungan && g.jenis !== 'belum-dikonfigurasi' ? 'Gateway belum siap: saklar mati dan/atau token kosong. ' : '') +
      `Keterangan server: ${esc(k.keterangan)}</span>`;
  }
  return `<span data-kuras="berhasil"><b>Pengurasan terakhir</b> (${esc(waktu)}): terkirim ${esc(k.dikirim)}, gagal ${esc(k.gagal)}.</span>`;
}
function panelKesiapanNotifHtml(k) {
  const item = (kunci, label, nilai, siapTeks, belumTeks, detail) => `<div class="kesiapan-item" data-kesiapan="${kunci}" data-nilai="${nilai === null ? 'tidak-diketahui' : nilai ? 'siap' : 'belum'}">
      <span class="kesiapan-label">${esc(label)}</span>
      <span class="status-pil ${nilai === null ? 'st-menunggu' : nilai ? 'st-konfirmasi' : 'st-batal'}">${nilai === null ? 'Tidak diketahui' : nilai ? esc(siapTeks) : esc(belumTeks)}</span>
      ${detail ? `<span class="kecil">${esc(detail)}</span>` : ''}</div>`;
  const semuaSiap = [k.saklarAktif, k.tokenTerisi, k.nomorPetugasTerisi, k.triggerTerpasang].every(v => v === true);
  return `<section class="kartu panel grup-atur" id="panel-kesiapan-notif"><div class="panel-kepala"><h2>Status Kesiapan Notifikasi WhatsApp</h2></div>
    <div class="panel-isi u-display-block" >
      ${k.galatStatus ? galatNotifKotak(k.galatStatus, false, 'notif.status') +
        '<p class="catatan u-mt-12px" >Keadaan di bawah diturunkan dari matriks/pengaturan yang dapat dibaca; yang tidak dilaporkan backend ditandai Tidak diketahui.</p>' : ''}
      <div class="kesiapan-kisi">
        ${item('saklar', 'Saklar global', k.saklarAktif, 'Aktif', 'Mati', k.saklarAktif === false ? 'Pesan tidak diantrekan selama saklar mati.' : '')}
        ${item('token', 'Token gateway', k.tokenTerisi, 'Terisi', 'Kosong', k.tokenTerisi ? 'Terisi di backend; nilainya tidak ditampilkan.' : 'Isi di panel Rahasia Gateway WhatsApp.')}
        ${item('nomor-petugas', 'Nomor WhatsApp admin/petugas penerima notifikasi janji baru', k.nomorPetugasTerisi, 'Terisi', 'Kosong', k.nomorPetugasTerisi ? 'Tujuan janji baru: ' + (k.nomorPetugasTersamar || 'tersamar') : 'Tanpa nomor ini, notifikasi janji baru ke admin/petugas tidak terkirim. Isi pada grup WhatsApp di Pengaturan.')}
        ${item('trigger', 'Trigger pengurasan antrean', k.triggerTerpasang, 'Terpasang', 'Belum terpasang', k.triggerTerpasang === null ? 'Backend belum melaporkannya; periksa editor Apps Script.' : '')}
        ${k.siapKirim === null ? '' : item('siap-kirim', 'Siap kirim (saklar + token)', k.siapKirim, 'Siap', 'Belum siap', 'Menurut backend; nomor petugas dan trigger tetap diperiksa terpisah di atas.')}
      </div>
      <h3 class="u-margin-18px-0-8px">Langkah belum selesai</h3>
      ${k.langkah.length ? `<ol class="langkah-kesiapan">${k.langkah.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`
        : semuaSiap ? '<p class="catatan">Semua langkah kesiapan terpenuhi menurut data terakhir. Gunakan Uji Kirim untuk membuktikan pengiriman sungguhan.</p>'
        : '<p class="catatan">Belum ada langkah yang dilaporkan backend, tetapi kesiapan belum dapat dipastikan dari data yang tersedia.</p>'}
      <div id="status-kuras-notif" class="u-mt-14px" aria-live="polite">${isiStatusKurasHtml()}</div>
      <div class="deret u-mt-12px" ><button type="button" class="btn btn-garis btn-kecil" id="btn-kuras-notif">${ikon('segar')}Proses antrean sekarang</button>
      <span class="kecil">Memproses antrean yang sudah ada (notif.kuras); bukan mengirim pesan uji baru.</span></div>
      <div id="kuras-galat"></div>
    </div></section>`;
}
let pendengarKurasTerpasang = false;
function pasangPanelKesiapanNotif() {
  if (!pendengarKurasTerpasang) {
    pendengarKurasTerpasang = true;
    document.addEventListener('sipankum:notif-kuras', () => {
      const el = document.getElementById('status-kuras-notif');
      if (el) el.innerHTML = isiStatusKurasHtml();
    });
  }
  const b = $('#btn-kuras-notif');
  if (b) b.onclick = async () => {
    const wadah = $('#kuras-galat'); if (wadah) wadah.innerHTML = '';
    try {
      await sibuk(b, () => API.kurasSekarang());
      const el = $('#status-kuras-notif'); if (el) el.innerHTML = isiStatusKurasHtml();
    } catch (e) {
      const el = $('#status-kuras-notif'); if (el) el.innerHTML = isiStatusKurasHtml();
      if (wadah) wadah.innerHTML = galatNotifKotak(e, false, 'notif.kuras');
    }
  };
}
/* Uji kirim khusus ADMIN: hanya sesudah admin mengisi nomornya sendiri
   dan mengonfirmasi. Tidak pernah terkirim otomatis. */
let hasilUjiTerakhirHtml = '', nomorUjiTerakhir = '', keteranganAntreanHtml = '';
function hasilUjiKirimHtml(data, nomor) {
  const d = data && typeof data === 'object' ? data : {};
  const antrean = d.antrean && typeof d.antrean === 'object' ? d.antrean : {};
  const antrianId = d.antrianId || d.AntrianID || d.id || antrean.AntrianID || antrean.antrianId || '';
  const status = d.status || d.Status || antrean.Status || '';
  const tujuan = d.nomorTersamar || samarkanNomorWa(d.tujuan || d.Tujuan || antrean.Tujuan || nomor);
  const keterangan = String(d.keterangan || d.pesan || d.message || '');
  const log = String(d.log || d.respon || d.Respon || antrean.Respon || '');
  const dikirim = d.dikirim !== undefined ? +d.dikirim : null;
  const gagal = d.gagal !== undefined ? +d.gagal : null;
  const bermasalah = d.ok === false || d.terkirim === false || (gagal !== null && gagal > 0) ||
    /gagal|mati|kosong|belum|nonaktif/i.test(keterangan + ' ' + status);
  const baris = [
    tujuan ? 'Tujuan uji: ' + tujuan : '',
    antrianId ? 'ID antrean: ' + antrianId : '',
    status ? 'Status antrean: ' + status : '',
    dikirim !== null ? 'Terkirim: ' + dikirim : '',
    gagal !== null ? 'Gagal: ' + gagal : '',
    keterangan ? 'Keterangan server: ' + keterangan : '',
    log ? 'Log/respons gateway: ' + log.slice(0, 300).replace(/[A-Za-z0-9_-]{24,}/g, '[tersamar]') : ''
  ].filter(Boolean);
  return `<div class="${bermasalah ? 'peringatan-kotak' : 'sukses-kotak'}" role="status" data-hasil-uji="${bermasalah ? 'peringatan' : 'berhasil'}">
    <b>${bermasalah ? 'Uji kirim belum terbukti terkirim.' : 'Uji kirim diterima server.'}</b>
    ${baris.length ? `<ul class="hasil-uji-rinci">${baris.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <span class="kecil">Periksa tabel antrean/log di menu Notifikasi WA. Status Terkirim hanya sah bila gateway mengonfirmasi; antrean saja belum berarti pesan sampai.</span></div>`;
}
function panelUjiKirimNotifHtml() {
  return `<section class="kartu panel grup-atur" id="panel-uji-kirim"><div class="panel-kepala"><h2>Uji Kirim WhatsApp (khusus admin)</h2></div>
    <div class="panel-isi u-display-block" >
      <p class="catatan u-margin-0-0-14px" >Kirim satu pesan uji sungguhan hanya ke nomor yang Anda isi sendiri di bawah ini, sesudah konfirmasi. Tidak ada pengiriman otomatis dan nomor pemohon tidak dipakai untuk uji.</p>
      <form id="form-uji-kirim" class="deret" novalidate>
        <div class="field u-margin-0-flex-1-min-width-240px" ><label for="uji-nomor">Nomor WhatsApp uji Anda sendiri</label>
          <input id="uji-nomor" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" value="${esc(nomorUjiTerakhir)}">
          <p class="bantu">Contoh format 08… atau +62…. Nomor tampil tersamar pada konfirmasi dan hasil.</p></div>
        <button class="btn btn-hijau u-align-self-end" id="btn-uji-kirim" >Uji Kirim WhatsApp</button>
      </form>
      <div id="hasil-uji-kirim" aria-live="polite">${hasilUjiTerakhirHtml}</div>
    </div></section>`;
}
function pasangUjiKirimNotif() {
  const form = $('#form-uji-kirim');
  if (!form) return;
  form.onsubmit = async e => {
    e.preventDefault();
    const nomor = $('#uji-nomor').value.trim();
    const digit = nomor.replace(/\D/g, '');
    const wadah = $('#hasil-uji-kirim');
    if (!/^(\+?62|0)8\d{7,12}$/.test(nomor.replace(/[\s-]/g, '')) || digit.length < 9 || digit.length > 15) {
      hasilUjiTerakhirHtml = `<div class="galat-kotak" role="alert" data-hasil-uji="nomor-tidak-valid"><b>Nomor uji belum valid.</b> Isi nomor WhatsApp Anda sendiri dengan format 08… atau +62…, lalu coba lagi. Belum ada pesan yang dikirim.</div>`;
      wadah.innerHTML = hasilUjiTerakhirHtml;
      $('#uji-nomor').focus();
      return;
    }
    const setuju = await konfirmasi('Kirim pesan uji WhatsApp?',
      'Satu pesan uji sungguhan akan dikirim lewat gateway ke nomor Anda ' + samarkanNomorWa(nomor) +
      '. Lanjutkan hanya bila itu nomor Anda sendiri.', 'Ya, Kirim Uji', 'Tidak Jadi');
    if (!setuju) {
      hasilUjiTerakhirHtml = '<div class="peringatan-kotak" role="status" data-hasil-uji="dibatalkan"><b>Uji kirim dibatalkan.</b> Tidak ada pesan yang dikirim.</div>';
      const w = $('#hasil-uji-kirim'); if (w) w.innerHTML = hasilUjiTerakhirHtml;
      return;
    }
    nomorUjiTerakhir = nomor;
    try {
      const data = await sibuk($('#btn-uji-kirim'), () => API.panggil('notif.ujiKirim', { nomor }));
      hasilUjiTerakhirHtml = hasilUjiKirimHtml(data, nomor);
      const w = $('#hasil-uji-kirim'); if (w) w.innerHTML = hasilUjiTerakhirHtml;
      toast('Uji kirim diproses server. Periksa hasil dan antrean/log.');
      if (namaRute() === 'staf-notifikasi') rute(); // tabel antrean ikut segar; hasil uji dipertahankan
    } catch (err) {
      hasilUjiTerakhirHtml = galatNotifKotak(err, false, 'notif.ujiKirim')
        .replace('class="galat-kotak"', 'class="galat-kotak" data-hasil-uji="gagal"');
      const w = $('#hasil-uji-kirim'); if (w) w.innerHTML = hasilUjiTerakhirHtml;
    }
  };
}
/* Template khusus petugas: event JANJI_BARU_PETUGAS terpisah dari teks
   pemohon; bentuk pesanPetugas pada event/top-level juga diterima. */
const fieldPesanPetugas = e => ['pesanPetugas', 'templatePetugas', 'pesanUntukPetugas']
  .find(k => e && typeof e[k] === 'string' && e[k].trim() !== '') || '';
const eventKePetugas = e => !!e && (e.key === 'JANJI_BARU_PETUGAS' || /petugas/i.test(String(e.key || '') + ' ' + String(e.label || '')));
let pemicuModal = null, selesaiKonfirmasi = null;
function modal(judul, isiHtml, opsi) {
  opsi = opsi || {};
  matikanGulirHalus(); // modal/bottom sheet + Aksesibilitas selalu native
  if (!(document.activeElement && document.activeElement.closest && document.activeElement.closest('.modal')))
    pemicuModal = document.activeElement;
  const lembar = !!opsi.lembarBawah;
  $('#lapis-modal').innerHTML = `<div class="modal-latar${lembar ? ' modal-latar-lembar' : ''}" data-aksi="tutup-modal-latar"><div class="modal${lembar ? ' modal-lembar' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-judul">
    ${lembar ? '<div class="lembar-pegangan" data-lembar-pegangan aria-hidden="true"><span></span></div><button type="button" class="lembar-tutup" data-aksi="tutup-modal" aria-label="Tutup panel">×</button>' : ''}
    <h2 id="modal-judul" tabindex="-1">${esc(judul)}</h2>${isiHtml}</div></div>`;
  if (lembar) pasangGeserLembarBawah();
  document.body.classList.add('modal-terbuka');
  const f = opsi.fokusAman ? $('#lapis-modal #m-tidak') : null;
  const target = f || $('#lapis-modal input:not([type=hidden]), #lapis-modal select, #lapis-modal textarea, #lapis-modal button:not([data-aksi="tutup-modal"])') || $('#modal-judul');
  abaikanBacaFokusSampai = Date.now() + 600;
  if (target) target.focus(opsi.fokusTanpaGulir ? { preventScroll: true } : undefined);
  if (opsi.fokusTanpaGulir) { const latar = $('#lapis-modal .modal-latar'); if (latar) latar.scrollTop = 0; }
}
/* Bottom sheet HP: geser pegangan/kepala panel ke bawah untuk
   menutup (swipe to dismiss). Tombol tutup dan Escape tetap ada;
   fokus kembali ke pemicu lewat tutupModal. Gerakan mengikuti
   jari hanya pada pegangan/judul agar isi panel tetap bisa
   digulir dan teks Baca Audio tidak ikut bergerak. */
function pasangGeserLembarBawah() {
  const panel = $('#lapis-modal .modal-lembar');
  const pegangan = $('#lapis-modal [data-lembar-pegangan]');
  const judul = $('#lapis-modal #modal-judul');
  if (!panel || !pegangan) return;
  let mulaiY = null, geserY = 0, mulaiWaktu = 0;
  const mulai = e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    mulaiY = e.clientY; geserY = 0; mulaiWaktu = Date.now();
    panel.classList.add('lembar-digeser');
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
  };
  const gerak = e => {
    if (mulaiY == null) return;
    geserY = Math.max(0, e.clientY - mulaiY);
    panel.style.transform = 'translateY(' + geserY + 'px)';
  };
  const selesai = () => {
    if (mulaiY == null) return;
    const cepat = geserY > 36 && Date.now() - mulaiWaktu < 280;
    mulaiY = null;
    panel.classList.remove('lembar-digeser');
    if (geserY > 90 || cepat) { tutupModal(false); return; }
    panel.style.transform = '';
    geserY = 0;
  };
  [pegangan, judul].filter(Boolean).forEach(el => {
    el.addEventListener('pointerdown', mulai);
    el.addEventListener('pointermove', gerak);
    el.addEventListener('pointerup', selesai);
    el.addEventListener('pointercancel', selesai);
  });
}
function tutupModal(hasilKonfirmasi) {
  if (!$('#lapis-modal').innerHTML) return;
  $('#lapis-modal').innerHTML = '';
  document.body.classList.remove('modal-terbuka');
  if (selesaiKonfirmasi) { const fn = selesaiKonfirmasi; selesaiKonfirmasi = null; fn(!!hasilKonfirmasi); }
  abaikanBacaFokusSampai = Date.now() + 600;
  if (pemicuModal && pemicuModal.isConnected) pemicuModal.focus();
  pemicuModal = null;
  segarkanGulirHalus(); // kembali publik: hidup lagi bila syarat terpenuhi
}
function konfirmasi(judul, teks, labelYa, labelTidak) {
  return new Promise(selesai => {
    selesaiKonfirmasi = selesai;
    modal(judul, `<p>${esc(teks)}</p><div class="aksi"><button class="btn btn-hijau" id="m-ya">${esc(labelYa || 'Ya, Lanjutkan')}</button>
      <button class="btn btn-garis" id="m-tidak">${esc(labelTidak || 'Tidak Jadi')}</button></div>`, { fokusAman: true });
    $('#m-ya').onclick = () => tutupModal(true);
    $('#m-tidak').onclick = () => tutupModal(false);
  });
}
document.addEventListener('keydown', e => {
  if (!$('#lapis-modal').innerHTML) return;
  if (e.key === 'Escape') { e.preventDefault(); tutupModal(false); return; }
  if (e.key !== 'Tab') return;
  const fokus = $$('#lapis-modal a[href], #lapis-modal button:not([disabled]), #lapis-modal input:not([disabled]), #lapis-modal select:not([disabled]), #lapis-modal textarea:not([disabled])')
    .filter(el => el.offsetParent !== null);
  if (!fokus.length) { e.preventDefault(); return; }
  const pertama = fokus[0], terakhir = fokus[fokus.length - 1];
  const diJudul = document.activeElement && document.activeElement.id === 'modal-judul';
  if (e.shiftKey && (document.activeElement === pertama || diJudul)) { e.preventDefault(); terakhir.focus(); }
  else if (!e.shiftKey && document.activeElement === terakhir) { e.preventDefault(); pertama.focus(); }
});
async function sibuk(tombol, kerja) {
  if (tombol) { tombol.disabled = true; tombol.dataset.asli = tombol.innerHTML; tombol.textContent = tombol.dataset.labelProses || 'Memproses…'; }
  try { return await kerja(); }
  finally { if (tombol && tombol.isConnected) { tombol.disabled = false; tombol.innerHTML = tombol.dataset.asli; } }
}
document.addEventListener('click', e => {
  const lewati = e.target.closest('a.lewati');
  if (lewati) { e.preventDefault(); const isi = document.getElementById('isi');
    if (isi) { isi.focus({ preventScroll: true }); gulirKeElemen(isi); } return; }
  const t = e.target.closest('[data-aksi]'); if (!t) return;
  if (t.dataset.aksi === 'ganti-tema') terapkanTema(temaAktif() === 'gelap' ? 'terang' : 'gelap', true);
  if (t.dataset.aksi === 'buka-aksesibilitas') bukaPanelAksesibilitas();
  if (t.dataset.aksi === 'muat-ulang') rute();
  if (t.dataset.aksi === 'tutup-modal') tutupModal();
  if (t.dataset.aksi === 'tutup-modal-latar' && e.target === t) tutupModal();
});
/* Sesi berakhir (idle 60 menit / absolut 12 jam, ditegakkan
   server; penghitung idle klien di bawah hanya mendahului agar
   layar tidak menampilkan data basi): token + cache sesi sudah
   dibersihkan api.js, di sini keadaan layar dibersihkan dan
   petugas diarahkan ke login dengan pesan awam. */
let pesanSesiHabis = '';
let aktivitasTerakhir = Date.now();
function akhiriSesiLokal(alasan) {
  const sedangLogin = !!S.pengguna || /^#staf/.test(location.hash);
  S.pengguna = null; S.badge = {};
  KEADAAN_STAF.cari = ''; KEADAAN_STAF.laciTerbuka = false;
  document.body.classList.remove('laci-terbuka');
  if ($('#lapis-modal').innerHTML) tutupModal();
  if (!sedangLogin) return;
  pesanSesiHabis = alasan === 'idle'
    ? 'Sesi Anda berakhir karena tidak ada aktivitas selama 60 menit. Silakan masuk lagi untuk melanjutkan.'
    : 'Sesi Anda telah berakhir. Silakan masuk lagi untuk melanjutkan.';
  if (location.hash === '#login') rute();
  else location.hash = '#login';
  toast(pesanSesiHabis, true);
}
document.addEventListener('sipankum:sesi-habis', e =>
  akhiriSesiLokal(e.detail && e.detail.alasan));
['pointerdown', 'keydown', 'touchstart'].forEach(ev =>
  document.addEventListener(ev, () => { aktivitasTerakhir = Date.now(); },
    { passive: true, capture: true }));
setInterval(() => {
  if (!S.pengguna) { aktivitasTerakhir = Date.now(); return; }
  if (Date.now() - aktivitasTerakhir >= 60 * 60 * 1000) {
    API.bersihkanSesiTotal();
    akhiriSesiLokal('idle');
  }
}, 30000);

/* ---------- Kerangka publik (B berpagar A) ---------- */
/* Header desktop: logo SI-PANKUM, judul, dan subjudul di kiri; lima menu
   (Beranda, Layanan, Informasi, Struktur Organisasi, Profil Petugas)
   presisi di tengah — label, tampil/sembunyi, dan urutannya mengikuti
   Pengaturan Header. Tombol Masuk Petugas tetap di kanan atas (sebelumnya);
   bila sudah login tombol berubah menjadi Ruang Petugas. */
/* Penanda merek: URL lambang admin (LOGO_URL) menang bila terisi; bila
   kosong memakai logo bawaan SI-PANKUM Lengkung Pendamping — varian
   terang untuk latar terang (header/pratinjau), varian gelap untuk
   latar hijau tua (bilah identitas, footer, login). Huruf logo lama
   tetap tersimpan di HEADER_JSON sebagai cadangan, tidak ditampilkan. */
function penandaDari(huruf, logoUrl, varian) {
  const mentah = String(logoUrl == null ? '' : logoUrl).trim();
  const url = /^\.\.?\//.test(mentah) ? mentah : urlGambarAman(mentah);
  if (url) return `<div class="penanda" aria-hidden="true"><img src="${esc(url)}" alt=""></div>`;
  const ikutTema = varian !== 'gelap' && varian !== 'terang';
  const gelap = varian === 'gelap' || (ikutTema && temaAktif() === 'gelap');
  const berkas = gelap ? 'logo-si-pankum-simbol-gelap.svg' : 'logo-si-pankum-simbol.svg';
  return `<div class="penanda penanda-logo" aria-hidden="true"><img src="./assets/${berkas}?v=2.5.7" alt=""${ikutTema ? ' data-logo-tema="1"' : ''}></div>`;
}
function penanda(varian) {
  return penandaDari(headerAktif().logo, set_('LOGO_URL'), varian);
}
function bilahIdentitas(pilHtml) {
  return `<div class="bilah-identitas"><div class="wrap bilah-in">${penanda('gelap')}
    <span class="bilah-teks"><strong>${esc(set_('NAMA_LEMBAGA','Pengadilan Tata Usaha Negara Palembang'))}</strong> · Pos Bantuan Hukum (POSBAKUM)</span>
    ${pilHtml || ''}</div></div>`;
}
function tombolPetugasHeader() {
  const masuk = !!S.pengguna;
  const label = masuk ? 'Ruang Petugas' : 'Masuk Petugas';
  const ringkas = masuk ? 'Ruang' : 'Masuk';
  const ruteTujuan = masuk ? 'staf-dashboard' : 'login';
  const peran = masuk ? String(S.pengguna.peran || '').trim() : '';
  const keterangan = masuk
    ? 'Buka Ruang Petugas' + (peran ? ' sebagai ' + peran : '')
    : 'Masuk sebagai petugas POSBAKUM';
  return `<a class="tombol-petugas-header${masuk ? ' sudah-masuk' : ''}" href="#${ruteTujuan}" aria-label="${esc(keterangan)}" title="${esc(keterangan)}">${ikon(masuk ? 'kisi' : 'kunci')}<span class="label-penuh">${label}</span><span class="label-ringkas" aria-hidden="true">${ringkas}</span></a>`;
}
/* Ikon footer rapat v2.5.3: judul kolom memakai ikon tautan, tiap
   tautan memakai chevron di kiri label (pengganti ikon tautan luar
   lama), kontak memakai ikon lokasi/telepon/surat sejajar teks. */
const ikonKaki = (nama, kelas) =>
  `<svg class="ic ${kelas}" aria-hidden="true"><use href="#i-${nama}"/></svg>`;
const chevronKaki = () => ikonKaki('chevron', 'kaki-ikon-chevron');
const judulKaki = teks =>
  `<h2 class="kaki-judul">${ikonKaki('tautan', 'kaki-ikon-judul')}<span>${esc(teks)}</span></h2>`;
function tautanCepatFooterHtml(daftar) {
  return (daftar || []).filter(t => t && t.tampil !== false).map(t => {
    if (!Object.prototype.hasOwnProperty.call(RUTE_TAUTAN_FOOTER, t.rute)) return '';
    const gulir = gulirFooterSah(t.rute, t.gulir) && t.gulir ? t.gulir : '';
    return `<a href="#${t.rute}"${gulir ? ` data-gulir="${gulir}"` : ''}>${chevronKaki()}<span>${esc(String(t.label || '').trim() || RUTE_TAUTAN_FOOTER[t.rute])}</span></a>`;
  }).join('');
}
/* Render footer dari objek pengaturan (publik maupun pratinjau admin,
   persis sama). v2.5.3: baris utama footer tiga kolom satu baris di
   desktop — kiri merek/kontak, tengah Tautan Resmi, kanan panel
   Statistik Pengunjung (publik) / penanda posisinya (pratinjau) — dengan
   tepi atas judul/teks segaris dan tepi bawah sama tinggi. Bagian
   Layanan, Bantuan, dan Akses yang masih ditampilkan admin tetap
   tampil utuh sebagai baris tambahan ringkas di bawah baris utama,
   lalu baris bawah dengan {TAHUN} menjadi tahun WIB. Bagian yang
   disembunyikan/kosong tidak meninggalkan kolom kosong; tautan luar
   hanya tampil bila ada tautan yang ditampilkan; tombol pasang hanya
   muncul bila browser mendukung (wadah dibuka pasangTombolSimpan);
   Masuk/Ruang Petugas mengikuti keadaan login. Tiap baris kontak
   berikon lokasi/telepon/surat sejajar teksnya (label teks hanya
   untuk pembaca layar); judul semua kolom berikon tautan + garis
   bawah tipis; tautan (termasuk tautan luar dan petugas) berikon
   chevron di kiri label, tanpa glyph teks. Isi tetap persis dari
   Pengaturan Footer, tidak ada alamat/telepon/email/tautan karangan. */
function kakiPublikDari(f, opsi) {
  f = f || FOOTER_BAWAAN; opsi = opsi || {};
  /* Footer disembunyikan admin: kolom/hak cipta hilang, tetapi panel
     Statistik Pengunjung publik tetap tampil sebagai penutup halaman
     (satu-satunya panel, tidak dobel). Pratinjau tetap kosong agar
     admin melihat keadaan footer tersembunyi apa adanya. */
  if (f.tampil === false) return opsi.statistik ? panelStatistikSitusHtml(true) : '';
  const merek = f.merek || {}, layanan = f.layanan || {}, bantuan = f.bantuan || {},
    akses = f.akses || {}, luar = f.luar || {}, bawah = f.bawah || {};
  const masuk = !opsi.pratinjau && S.pengguna ? 'Ruang Petugas' : 'Masuk Petugas';
  const ruteMasuk = !opsi.pratinjau && S.pengguna ? 'staf-dashboard' : 'login';
  const stJamKaki = statusLayananSatu('JAM');
  const stWaKaki = statusLayananSatu('WHATSAPP');
  /* Jam footer otomatis dua baris terpisah (v2.5.3): datang langsung
     dan Konsultasi Via WhatsApp masing-masing jam + statusnya
     sendiri, agar jam tatap muka tidak terbaca berlaku juga untuk
     WA. Teks jam kustom admin tampil apa adanya satu baris seperti
     sebelumnya (tanpa baris WA otomatis tambahan). */
  const jamKustom = String(akses.jamLayanan || '').trim();
  const jamOtomatis = stJamKaki.keadaan === 'belum' ? '' : jadwalTatapMukaTampil();
  const jamDasar = jamKustom
    || (jamOtomatis ? 'Datang langsung — ' + jamOtomatis : '');
  /* Label tutup footer sama dengan kartu Beranda/Layanan/formulir. */
  const jamFooter = jamDasar && !stJamKaki.buka
    ? jamDasar + ' · ' + labelStatusLayanan(stJamKaki, '', 'Belum tersedia')
    : jamDasar;
  const jadwalWaKaki = jamKustom || stWaKaki.keadaan === 'belum'
    ? '' : jadwalWaTampil();
  const jamFooterWa = jadwalWaKaki
    ? 'Konsultasi Via WhatsApp — ' + jadwalWaKaki
      + (stWaKaki.buka ? ''
        : ' · ' + labelStatusLayanan(stWaKaki, '', 'Belum tersedia'))
    : '';
  const belumTersedia = [];
  if (stWaKaki.keadaan === 'belum')
    belumTersedia.push('Konsultasi WhatsApp');
  const kontak = [];
  const barisKontak = (namaIkon, labelSr, isi) =>
    `<span class="kaki-kontak-baris" data-baca-teks="1">${ikonKaki(namaIkon, 'kaki-ikon-kontak')}<span><span class="sr-only">${labelSr}: </span>${isi}</span></span>`;
  if (String(merek.alamat || '').trim())
    kontak.push(barisKontak('pin', 'Alamat',
      esc(String(merek.alamat).trim()).replace(/\n/g, '<br>')));
  if (String(merek.telepon || '').trim())
    kontak.push(barisKontak('telepon', 'Telepon', teleponFooterSah(merek.telepon)
      ? `<a href="tel:${esc(String(merek.telepon).replace(/[^\d+]/g, ''))}">${esc(String(merek.telepon).trim())}</a>`
      : esc(String(merek.telepon).trim())));
  if (String(merek.email || '').trim())
    kontak.push(barisKontak('surel', 'Email', emailFooterSah(merek.email)
      ? `<a href="mailto:${esc(String(merek.email).trim())}">${esc(String(merek.email).trim())}</a>`
      : esc(String(merek.email).trim())));
  const tambahan = [];
  let merekHtml = '';
  if (merek.tampil !== false) {
    const paragraf = String(merek.keterangan || '').split(/\n+/)
      .map(s => s.trim()).filter(Boolean).map(s => `<p>${esc(s)}</p>`).join('');
    merekHtml = `<div class="kaki-merek"><div class="kaki-nama">${penanda('gelap')}<span>${esc(String(merek.judul || '').trim() || headerAktif().judul)}</span></div>
      ${merek.subjudul ? `<p class="kaki-sub">${esc(merek.subjudul)}</p>` : ''}
      ${paragraf}
      ${merek.tampilKontak !== false && kontak.length ? `<div class="kaki-kontak">${kontak.join('')}</div>` : ''}</div>`;
  }
  const layananHtml = tautanCepatFooterHtml(layanan.tautan);
  if (layanan.tampil !== false && layananHtml)
    tambahan.push(`<nav aria-label="Layanan di kaki halaman">${judulKaki(layanan.judul || FOOTER_BAWAAN.layanan.judul)}
      ${layananHtml}</nav>`);
  const bantuanHtml = tautanCepatFooterHtml(bantuan.tautan);
  if (bantuan.tampil !== false && (bantuanHtml || belumTersedia.length))
    tambahan.push(`<nav aria-label="Bantuan di kaki halaman">${judulKaki(bantuan.judul || FOOTER_BAWAAN.bantuan.judul)}
      ${bantuanHtml}
      ${belumTersedia.length ? `<p class="kaki-kecil">${belumTersedia.join(' dan ')} belum tersedia.</p>` : ''}</nav>`);
  /* Tautan luar tidak valid (mis. javascript:) tidak pernah menjadi href;
     labelnya tampil sebagai teks agar admin melihatnya di pratinjau. */
  const luarHtml = (luar.tautan || [])
    .filter(t => t && t.tampil !== false && String(t.label || '').trim()).map(t => {
      const url = urlLuarAman(t.url);
      return url
        ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${chevronKaki()}<span>${esc(String(t.label).trim())}</span></a>`
        : `<span class="kaki-tautan-tidak-valid" title="Tautan luar belum valid">${chevronKaki()}<span>${esc(String(t.label).trim())}</span></span>`;
    }).join('');
  /* Kolom Tautan Resmi adalah kolom tengah baris utama tiga kolom,
     di antara merek/kontak dan panel Statistik Pengunjung. */
  const kolomTautanResmi = luar.tampil !== false && luarHtml
    ? `<nav class="kaki-tautan-resmi" aria-label="Tautan resmi di kaki halaman">${judulKaki(luar.judul || FOOTER_BAWAAN.luar.judul)}
      ${luarHtml}</nav>` : '';
  if (akses.tampil !== false)
    tambahan.push(`<div class="kaki-akses">${judulKaki(akses.judul || FOOTER_BAWAAN.akses.judul)}
      ${akses.keterangan ? `<p>${esc(akses.keterangan)}</p>` : ''}
      ${akses.tampilJam !== false && jamFooter ? `<p class="kaki-jam">${esc(jamFooter)}</p>` : ''}
      ${akses.tampilJam !== false && jamFooterWa ? `<p class="kaki-jam kaki-jam-wa">${esc(jamFooterWa)}</p>` : ''}
      ${akses.tampilPasang !== false ? `<div id="wadah-pasang" hidden><button class="btn btn-emas-garis btn-kecil" id="btn-pasang">${esc(akses.labelPasang || FOOTER_BAWAAN.akses.labelPasang)}</button>
      ${akses.keteranganPasang ? `<p class="kaki-kecil">${esc(akses.keteranganPasang)}</p>` : ''}</div>` : ''}
      ${akses.tampilPetugas !== false ? `<a class="kaki-petugas" href="#${ruteMasuk}">${chevronKaki()}<span>${masuk}</span></a>
      ${akses.keteranganPetugas ? `<p class="kaki-kecil">${esc(akses.keteranganPetugas)}</p>` : ''}` : ''}</div>`);
  const hakCipta = String(bawah.hakCipta || '')
    .replace(/\{TAHUN\}/gi, String(tanggalServerWIB().getFullYear()));
  const barisBawah = bawah.tampil !== false && (hakCipta.trim() || String(bawah.teksKanan || '').trim())
    ? `<div class="wrap kaki-bawah">
    ${hakCipta.trim() ? `<span>${esc(hakCipta)}</span>` : ''}
    ${bawah.teksKanan ? `<span>${esc(bawah.teksKanan)}</span>` : ''}</div>` : '';
  /* Baris utama tiga kolom: merek/kontak, Tautan Resmi, Statistik
     Situs. Publik memuat panel statistik hidup; pratinjau Pengaturan
     Footer hanya penanda posisi (tanpa data hidup, tanpa memanggil
     statistikSitus.data). Bila merek atau kolom Tautan Resmi
     disembunyikan/kosong, kolom sisanya tetap rapi mengisi baris;
     panel tidak pernah dobel karena hanya dirender di sini (atau
     sebagai penutup bila footer disembunyikan, lihat awal fungsi). */
  const panelAtauPenanda = opsi.statistik
    ? panelStatistikSitusHtml(false, true)
    : opsi.pratinjau
      ? `<div class="statistik-pratinjau" role="note">
          <p class="kaki-judul statistik-pratinjau-judul">${ikonKaki('grafik', 'kaki-ikon-judul')}<span>Statistik Pengunjung</span></p>
          <p>Panel Statistik Pengunjung tampil pada posisi ini di halaman publik, sejajar satu baris dengan merek/kontak dan kolom Tautan Resmi. Angka pengunjung tidak dimuat dalam pratinjau.</p>
        </div>`
      : '';
  const utama = [merekHtml, kolomTautanResmi, panelAtauPenanda].filter(Boolean);
  const kelasUtama = (merekHtml ? '' : ' tanpa-merek')
    + (kolomTautanResmi ? '' : ' tanpa-tautan')
    + (panelAtauPenanda ? '' : ' tanpa-statistik');
  const barisUtama = utama.length
    ? `<div class="wrap kaki-tiga${kelasUtama}">${utama.join('')}</div>` : '';
  const barisTambahan = tambahan.length
    ? `<div class="wrap kaki-tambahan kaki-tambahan-${tambahan.length}">${tambahan.join('')}</div>` : '';
  if (!barisUtama && !barisTambahan && !barisBawah) return '';
  return `<footer class="kaki-publik">${barisUtama}${barisTambahan}${barisBawah}</footer>`;
}
function kakiPublik() { return kakiPublikDari(footerAktif(), { statistik: true }); }
/* Panel Statistik Pengunjung v2.5.3: kolom kanan baris utama footer
   tiga kolom (merek/kontak, Tautan Resmi, Statistik Pengunjung), pada
   semua halaman publik (kerangkaPublik). Bila kolom Tautan Resmi
   disembunyikan/kosong panel tetap rapi di baris utama; bila footer
   disembunyikan panel menjadi penutup halaman; keduanya satu panel,
   tidak dobel. Pratinjau footer di Ruang Petugas hanya penanda
   posisi tanpa data hidup. Data dari action publik statistikSitus.data
   {hariIni,tujuhHari,bulanIni,tahunIni,total,mulaiDicatat} ditambah
   mulaiDicatatUnik + definisi PERANGKAT_UNIK backend v1.8.4 (alias
   unikMulaiDicatat/perangkatUnikMulaiDicatat/mulaiDicatatPerangkatUnik
   juga dibaca), dimuat saat idle sesudah render utama lewat cache SWR
   api.js. Keterangan panel SELALU satu kalimat pendek buatan
   frontend dari tanggal itu ("Dihitung per perangkat sejak
   <tanggal Indonesia>." atau tanpa tanggal bila tidak ada/tidak
   sah); keteranganDefinisi backend tidak pernah ditampilkan agar
   nama field teknis tidak tampil ke publik. Backend lama tanpa
   definisi perangkat memakai kalimat jujur yang sama ringkasnya.
   Label publik tanpa kata unik, persis: Total Pengunjung,
   Pengunjung Hari Ini, 7 Hari Terakhir, Bulan Ini, Tahun Ini.
   Keadaan muat/gagal/backend lama
   menampilkan tanda — dan keterangan jujur, tidak pernah angka karangan.
   Total tampil sebagai digit kotak dekoratif (aria-hidden) dengan teks
   utuh untuk pembaca layar; angka lain berformat ribuan id-ID. */
const formatAngkaID = v => Number(v).toLocaleString('id-ID');
/* Angka opsional: null bila backend tidak mengirim/tidak sah, agar UI
   menampilkan — jujur alih-alih 0 karangan. */
function angkaStatistikOpsional(d, kunciDaftar) {
  for (const k of kunciDaftar) {
    const v = d && d[k];
    if (v != null && v !== '' && isFinite(+v) && +v >= 0) return Math.floor(+v);
  }
  return null;
}
function tanggalMulaiDicatat(mulai) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(mulai || ''));
  if (!m) return '';
  const t = new Date(+m[1], +m[2] - 1, +m[3]);
  if (t.getFullYear() !== +m[1] || t.getMonth() !== +m[2] - 1 || t.getDate() !== +m[3])
    return '';
  return (+m[3]) + ' ' + BULAN[+m[2] - 1] + ' ' + m[1];
}
/* Keterangan ringkas non-unik (backend lama): satu kalimat pendek,
   tanggal hanya bila benar-benar dikirim backend dan sah. */
const keteranganMulaiDicatat = mulai => {
  const t = tanggalMulaiDicatat(mulai);
  return t ? 'Dihitung sejak ' + t + '.'
    : 'Pengunjung situs ini tercatat secara anonim.';
};
/* Definisi unik pengunjung (kontrak final backend v1.8.4):
   statistikSitus.data/statistikPengunjung.data mengirim definisi
   'PERANGKAT_UNIK' + tanggal mulai hitungan unik. Artinya perangkat
   berbeda pada tiap periode (hari ini/7 hari/bulan/tahun/total).
   Alias tanggal wajar tetap dibaca; null = backend lama. Teks
   keteranganDefinisi dari backend SENGAJA tidak dibaca/ditampilkan:
   isinya dapat memuat nama field teknis dan definisi panjang yang
   berulang, jadi frontend menyusun kalimat ringkasnya sendiri. */
function mulaiDicatatUnikDari(d) {
  if (!d || typeof d !== 'object') return null;
  for (const k of ['mulaiDicatatUnik', 'unikMulaiDicatat',
    'perangkatUnikMulaiDicatat', 'mulaiDicatatPerangkatUnik',
    'pengunjungUnikMulaiDicatat'])
    if (d[k] != null && d[k] !== '') return d[k];
  const penanda = d.definisi ?? d.unikPerHari ?? d.perangkatUnik ?? d.unik
    ?? d.definisiHitung ?? d.modeHitung;
  if (penanda === true || /unik/i.test(String(penanda || ''))) return '';
  return null;
}
/* Satu kalimat pendek saja; tanggal Indonesia hanya bila tanggal
   mulai hitungan tersedia dan sah, tanpa tanggal karangan. Publik
   tanpa kata unik ("Dihitung per perangkat sejak ..."); menu admin
   boleh teknis (teknis=true menambah kata unik). */
const keteranganPengunjungUnik = (mulaiUnik, teknis) => {
  const t = tanggalMulaiDicatat(mulaiUnik);
  const dasar = 'Dihitung per perangkat' + (teknis ? ' unik' : '');
  return t ? dasar + ' sejak ' + t + '.' : dasar + '.';
};
let statistikSitusTerakhir = null, statistikSitusGagal = false;
function isiPanelStatistikSitus(d, keadaan, diFooter) {
  const siap = keadaan === 'siap' && d && typeof d === 'object';
  const nilai = kunci => siap ? angkaStatistikOpsional(d, kunci) : null;
  const tampil = v => v == null ? '—' : formatAngkaID(v);
  const total = nilai(['total', 'totalPengunjung']);
  const mulaiUnik = siap ? mulaiDicatatUnikDari(d) : null;
  const unik = mulaiUnik != null;
  const labelTotal = 'Total Pengunjung'; /* publik tanpa kata unik */
  const digit = (total == null ? '––––––' : String(total).padStart(6, '0'))
    .split('').map(c => `<span class="digit-kotak">${c}</span>`).join('');
  const srTotal = total == null
    ? labelTotal + ': ' + (keadaan === 'gagal' ? 'belum dapat dimuat' : 'sedang dimuat')
    : labelTotal + ': ' + formatAngkaID(total);
  const ket = siap
    ? (unik ? keteranganPengunjungUnik(mulaiUnik)
      : keteranganMulaiDicatat(d.mulaiDicatat))
    : keadaan === 'gagal'
      ? 'Statistik pengunjung belum dapat dimuat.'
      : 'Memuat statistik pengunjung.';
  const angka = [
    ['Pengunjung Hari Ini', nilai(['hariIni', 'totalHariIni'])],
    ['7 Hari Terakhir', nilai(['tujuhHari', 'total7Hari'])],
    ['Bulan Ini', nilai(['bulanIni', 'totalBulanIni'])],
    ['Tahun Ini', nilai(['tahunIni', 'totalTahunIni'])]];
  return `<div class="${diFooter ? '' : 'wrap '}statistik-situs-in"${unik ? ' data-pengunjung-unik="1"' : ''}>
    <div class="statistik-situs-kepala">
      <h2 id="judul-statistik-situs" class="kaki-judul statistik-situs-judul">${ikonKaki('grafik', 'kaki-ikon-judul')}<span>Statistik Pengunjung</span></h2>
      <p class="statistik-situs-ket" data-statistik-ket>${esc(ket)}</p>
      <div class="statistik-situs-total">
        <span class="statistik-situs-label">${labelTotal}</span>
        <p class="digit-total-wrap"><span class="sr-only">${esc(srTotal)}</span><span class="digit-total" aria-hidden="true">${digit}</span></p>
      </div>
    </div>
    <dl class="statistik-situs-kisi">
      ${angka.map(([label, v]) => `<div><dt>${label}</dt><dd>${tampil(v)}</dd></div>`).join('')}
    </dl>
  </div>`;
}
function keadaanPanelStatistikSitus() {
  return statistikSitusTerakhir ? 'siap' : statistikSitusGagal ? 'gagal' : 'muat';
}
function panelStatistikSitusHtml(terakhir, diFooter) {
  const keadaan = keadaanPanelStatistikSitus();
  return `<section class="statistik-situs${terakhir ? ' statistik-situs-terakhir' : ''}${diFooter ? ' statistik-situs-di-footer' : ''}" aria-labelledby="judul-statistik-situs" data-statistik-situs data-keadaan="${keadaan}"${keadaan === 'muat' ? ' aria-busy="true"' : ''}>${isiPanelStatistikSitus(statistikSitusTerakhir, keadaan, diFooter)}</section>`;
}
function gambarPanelStatistikSitus() {
  const el = document.querySelector('[data-statistik-situs]');
  if (!el) return;
  const keadaan = keadaanPanelStatistikSitus();
  el.dataset.keadaan = keadaan;
  if (keadaan === 'muat') el.setAttribute('aria-busy', 'true');
  else el.removeAttribute('aria-busy');
  el.innerHTML = isiPanelStatistikSitus(statistikSitusTerakhir, keadaan,
    el.classList.contains('statistik-situs-di-footer'));
}
/* Ambil data sesudah render utama saat idle; gagal diam (panel menampilkan
   —/data terakhir yang sah), halaman tidak pernah rusak karenanya. */
function muatStatistikSitus() {
  if (!document.querySelector('[data-statistik-situs]') || !API.siap()) return;
  const jalan = () => {
    if (!document.querySelector('[data-statistik-situs]')) return;
    API.panggil('statistikSitus.data', {}).then(d => {
      if (d && typeof d === 'object') { statistikSitusTerakhir = d; statistikSitusGagal = false; }
      else if (!statistikSitusTerakhir) statistikSitusGagal = true;
      gambarPanelStatistikSitus();
    }).catch(() => {
      if (!statistikSitusTerakhir) statistikSitusGagal = true;
      gambarPanelStatistikSitus();
    });
  };
  if (window.requestIdleCallback) requestIdleCallback(jalan, { timeout: 1500 });
  else setTimeout(jalan, 700);
}
/* Revalidasi SWR latar yang berubah memperbarui panel di tempat,
   tanpa render ulang halaman. */
document.addEventListener('sipankum:data-segar', e => {
  if (!e.detail || e.detail.action !== 'statistikSitus.data') return;
  const d = API.dariCache('statistikSitus.data', {});
  if (d && typeof d === 'object') {
    statistikSitusTerakhir = d; statistikSitusGagal = false;
    gambarPanelStatistikSitus();
  }
});
/* Skeleton loading publik: bayangan card saat boot/data dimuat,
   bukan spinner saja. Animasi kilau mati saat Kurangi gerakan
   atau prefers-reduced-motion (CSS). Teks status untuk pembaca
   layar tetap ada. */
function skeletonPublikHtml() {
  const kartu = `<div class="skeleton-kartu" aria-hidden="true">
    <span class="skeleton-ikon"></span><span class="skeleton-baris skeleton-judul"></span>
    <span class="skeleton-baris"></span><span class="skeleton-baris skeleton-pendek"></span>
    <span class="skeleton-tombol"></span></div>`;
  return `<div class="skeleton-publik" role="status" aria-busy="true" aria-label="Memuat halaman">
    <span class="sr-only">Memuat halaman, mohon tunggu.</span>
    <div class="skeleton-hero" aria-hidden="true"><span class="skeleton-baris skeleton-hero-label"></span>
    <span class="skeleton-baris skeleton-hero-judul"></span><span class="skeleton-baris skeleton-hero-teks"></span></div>
    <div class="skeleton-kisi">${kartu.repeat(4)}</div></div>`;
}
function kerangkaPublik(aktif, isi, opsi) {
  const masuk = !!S.pengguna;
  const bawah = [['beranda','Beranda','rumah'],['layanan','Layanan','kisi'],
    ['janji','Janji','kalender'],['informasi','Informasi','info'],
    [masuk ? 'staf-dashboard' : 'login', masuk ? 'Ruang' : 'Masuk', masuk ? 'kisi' : 'kunci']];
  const aktifBawah = aktif === 'login' ? 'login'
    : ['informasi','struktur-organisasi','profil-petugas'].includes(aktif) ? 'informasi'
    : ['template','status','lainnya'].includes(aktif) ? 'layanan' : aktif;
  const bleed = opsi && opsi.bleed;
  const hd = headerAktif();
  const kaki = kakiPublik();
  return `
  <a class="lewati" href="#isi">Lewati ke isi utama</a>
  <header class="kepala kop"><div class="wrap header-in">
    <a class="merek" href="#beranda" aria-label="${esc(hd.judul)} — kembali ke Beranda">${penanda()}<span class="merek-teks"><span class="merek-nama">${esc(hd.judul)}</span><span class="merek-sub2">${esc(hd.subjudul)}</span></span></a>
    <nav class="nav-atas" aria-label="Menu utama">
      ${hd.menu.filter(m => m.tampil).map(m => { const k = ambilPeta(RUTE_MENU_HEADER, m.id);
        return `<a href="#${k}" class="${aktif===k?'aktif':''}" ${aktif===k?'aria-current="page"':''}>${esc(m.label)}</a>`; }).join('')}
    </nav>
    <div class="header-aksi">${tombolAksesibilitas()}${tombolTema()}${tombolPetugasHeader()}</div>
  </div></header>
  <main class="layar${bleed ? ' layar-bleed' : ''}" id="isi" tabindex="-1">${bleed ? isi : `<div class="wrap">${isi}</div>`}</main>
  ${kaki}
  <nav class="nav-bawah" aria-label="Menu ponsel">
    ${bawah.map(([k,l,i]) => `<a href="#${k}" class="${aktifBawah===k?'aktif':''}" ${aktifBawah===k?'aria-current="page"':''}>${ikon(i)}<span>${l}</span></a>`).join('')}
  </nav>`;
}
/* Band kop ringkas halaman publik lain (full-bleed, isi tetap .wrap). */
const judulLayar = (remah, judul, antar, kelasBand) => `<div class="band-kop ${kelasBand || ''}"><div class="hero-pola" aria-hidden="true"><span class="hero-s">S</span></div><div class="wrap band-in"><p class="label-seksi label-gelap">${esc(remah)}</p><h1 tabindex="-1">${esc(judul)}</h1>${antar ? `<p class="band-antar">${esc(antar)}</p>` : ''}</div></div>`;
function waSiap() { return aktifNilai(set_('SAKLAR_KONSULTASI','1')) && /\d{9,}/.test(set_('WA_LAYANAN_NOMOR').replace(/\D/g,'')); }
function tautanWA() {
  let n = set_('WA_LAYANAN_NOMOR').replace(/\D/g, '');
  if (n.startsWith('0')) n = '62' + n.slice(1);
  const pesan = set_('WA_PESAN_PEMBUKA','Selamat pagi, saya ingin bertanya tentang layanan POSBAKUM.');
  return 'https://wa.me/' + n + '?text=' + encodeURIComponent(pesan);
}
/* Perangkat unik konsultasi WA v2.5.3 (kontrak backend v1.8.3):
   klik konsultasi mengirim perangkatId acak persisten per perangkat
   (UUID acak di localStorage 'sipankum-perangkat-konsultasi'), BUKAN
   sidik jari perangkat dan tanpa nama/nomor WhatsApp, agar backend
   dapat menghitung perangkat unik tanpa mengklaim orang unik mutlak.
   Bila localStorage tidak tersedia/ditolak, klik tetap tercatat tanpa
   ID. Pencatatan di latar dan tidak pernah menghalangi tautan WA. */
const KUNCI_PERANGKAT_KONSULTASI = 'sipankum-perangkat-konsultasi';
/* Kontrak v1.8.4: perangkatId kunjungan.catat adalah ID acak
   persisten yang SAMA dengan klik WA, kunci localStorage yang sama
   bila sudah ada. */
/* Kontrak backend v1.8.3: perangkatId string 8-128 karakter
   [A-Za-z0-9._~-]; ID invalid ditolak VALIDATION dan klik tidak
   terhitung sama sekali. Karena itu frontend HANYA mengirim UUID
   valid: ID tersimpan yang rusak/bukan UUID dibuat ulang, dan bila
   penyimpanan ditolak klik dikirim tanpa ID agar tetap tercatat.
   Aturan yang sama dipakai perangkatId kunjungan.catat v1.8.4. */
const UUID_PERANGKAT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function perangkatIdPersisten(kunci) {
  try {
    const lama = localStorage.getItem(kunci);
    if (lama && UUID_PERANGKAT.test(lama)) return lama;
    let id = '';
    if (window.crypto && crypto.randomUUID) id = crypto.randomUUID();
    else {
      const b = new Uint8Array(16);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b);
      else for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
      b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
      const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
      id = h.slice(0,8) + '-' + h.slice(8,12) + '-' + h.slice(12,16)
        + '-' + h.slice(16,20) + '-' + h.slice(20);
    }
    if (!UUID_PERANGKAT.test(id)) return '';
    localStorage.setItem(kunci, id);
    return id;
  } catch (e) { return ''; }
}
const perangkatIdKonsultasi = () => perangkatIdPersisten(KUNCI_PERANGKAT_KONSULTASI);
const perangkatIdPengunjung = perangkatIdKonsultasi;
document.addEventListener('click', e => {
  if (!e.target.closest('[data-konsultasi]')) return;
  const perangkatId = perangkatIdKonsultasi();
  API.panggil('publik.konsultasiKlik',
    perangkatId ? { perangkatId } : {}).catch(() => {});
});
const ALUR_BAWAAN = [
  ['Buat janji temu','Pilih hari dan jam yang tersedia, lalu simpan kode permohonan Anda.'],
  ['Datang dan melapor','Datang sesuai janji dan sampaikan kode permohonan Anda.'],
  ['Ceritakan keperluan Anda','Sampaikan keperluan Anda kepada petugas, lalu petugas memeriksa keperluan dan kelengkapan Anda.'],
  ['Penjelasan bantuan','Petugas menjelaskan bantuan dan langkah yang dapat Anda lakukan.'],
  ['Tindak lanjut','Anda menerima penjelasan mengenai hasil dan tindak lanjutnya.']
];
function alurLangkah() {
  try {
    const a = JSON.parse(set_('ALUR_JSON') || '[]');
    if (Array.isArray(a) && a.length) return a.slice(0, 5).map((x, i) => {
      const judul = typeof x === 'string' ? x : (x.judul || x.Judul || '');
      const teks = typeof x === 'string' ? '' : saringKlaimLayanan(x.teks || x.Teks || x.keterangan || '');
      // Satu kalimat penjelasan tiap langkah; cadangan hanya dari teks bawaan
      // di atas (konten yang sudah ada), bukan prosedur baru.
      return { judul: saringJudul(judul, ALUR_BAWAAN[i] ? ALUR_BAWAAN[i][0] : 'Langkah di POSBAKUM'),
        teks: teks || (ALUR_BAWAAN[i] ? ALUR_BAWAAN[i][1] : '') };
    });
  } catch (e) {}
  return ALUR_BAWAAN.map(([judul, teks]) => ({ judul, teks }));
}
const blokAlur = () => `<section class="seksi" aria-labelledby="judul-alur">
  <div class="kepala-seksi"><p class="label-seksi">ALUR LAYANAN</p><h2 id="judul-alur">Lima langkah di POSBAKUM</h2>
  <p class="antar">Begini urutannya, dari membuat janji sampai menerima penjelasan tindak lanjut.</p></div>
  <ol class="alur">${alurLangkah().map((l,i) => `<li class="langkah"><span class="no" aria-hidden="true">${i+1}</span><div><b>${esc(l.judul)}</b>${l.teks ? `<span class="teks-langkah">${esc(l.teks)}</span>` : ''}</div></li>`).join('')}</ol>
</section>`;
function jamAturan(cara) {
  const rows = ((S.boot && S.boot.aturanJadwal) || []).filter(r => r.Cara === cara && (r.Status == null || r.Status === '' || r.Status === 'AKTIF'));
  if (!rows.length) return '';
  const grup = {};
  rows.forEach(r => { const k = r.JamMulai + '–' + r.JamSelesai; (grup[k] = grup[k] || []).push(+r.Hari); });
  return Object.entries(grup).map(([jam, hari]) => {
    hari.sort((a,b)=>a-b);
    const urut = hari.every((h,i) => i === 0 || h === hari[i-1] + 1);
    const labelHari = urut && hari.length > 2 ? HARI[hari[0]] + '–' + HARI[hari[hari.length-1]] : hari.map(h => HARI[h] || h).join(', ');
    const [a,b] = jam.split('–');
    return labelHari + ' · ' + String(a).replace(':','.') + '–' + String(b).replace(':','.') + ' WIB';
  }).join(' · ');
}
/* Jadwal konsultasi WhatsApp tampil (v2.5.3): utamakan aturan
   WHATSAPP aktif dari boot; backend v1.8.5 tanpa baris WHATSAPP
   mengirim jadwalRingkas bawaan pada status konsultasiWa (dipakai
   apa adanya, jam dinormalkan titik); backend lama yang belum
   mengirim baris WHATSAPP maupun jadwalRingkas memakai teks bawaan
   Senin–Kamis 08.00–16.00 WIB. Backend baru yang jadwalRingkas-nya
   kosong berarti admin menonaktifkan semua baris WA: jadwal tidak
   dikarang, baris jadwal disembunyikan. */
const JADWAL_WA_BAWAAN_TEKS = 'Senin–Kamis · 08.00–16.00 WIB';
const normalJadwalRingkas = teks => String(teks || '')
  .replace(/(\d{2}):(\d{2})/g, '$1.$2')
  .replace(/([A-Za-z]+(?:–[A-Za-z]+)?) (\d{2}\.\d{2})/g, '$1 · $2')
  .replace(/\s+/g, ' ').trim();
function jadwalWaTampil() {
  const dariAturan = jamAturan('WHATSAPP');
  if (dariAturan) return dariAturan;
  const entri = entriStatusServer('WHATSAPP');
  if (entri && typeof entri.jadwalRingkas === 'string')
    return normalJadwalRingkas(entri.jadwalRingkas);
  if (entri && entri.caraJadwal === 'WHATSAPP') return '';
  return JADWAL_WA_BAWAAN_TEKS;
}
/* Jadwal datang langsung tampil: aturan TATAP_MUKA, cadangan
   jadwalRingkas jamLayanan backend baru. */
function jadwalTatapMukaTampil() {
  const dariAturan = jamAturan('TATAP_MUKA');
  if (dariAturan) return dariAturan;
  const entri = entriStatusServer('JAM');
  return entri && typeof entri.jadwalRingkas === 'string'
    ? normalJadwalRingkas(entri.jadwalRingkas) : '';
}
const jamHariIniTampil = j => esc(String(j || '').replace(/(\d{2}):(\d{2})/g, '$1.$2'));
function tanggalServerWIB() {
  const mulai = S.boot && S.boot.serverTime ? new Date(S.boot.serverTime) : new Date();
  return new Date(mulai.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
}
function caraAktif(cara) {
  return aktifNilai(set_('SAKLAR_JANJI_' + cara, '1'))
    && !(S.boot && S.boot.layananStatus && S.boot.layananStatus[cara]
      && S.boot.layananStatus[cara].aktif === false);
}
/* ===== Status layanan SATU SUMBER v2.5.3 =====
   Penyebab temuan live 25 Des 2026: badge kartu janji/WA Beranda dan
   Layanan hanya membaca saklar (caraAktif/waSiap) sehingga menulis
   "Dibuka/Dapat dibuat sekarang", sedangkan kartu Jam Layanan membaca
   layananStatus.buka/jamHariIni sehingga menulis "Tutup hari ini".
   Sekarang semua tempat (kartu janji, WA, Jam Layanan Beranda; kartu
   Layanan; pil formulir janji; tautan WA Lainnya) membaca objek yang
   sama dari statusLayananSatu():
   - utamakan boot.statusLayanan server (kontrak backend v1.8.5)
     {tanggal,zonaWaktu,diperbaruiPada,janjiTatapMuka,janjiOnline,
     konsultasiWa,jamLayanan}; tiap layanan {aktif,buka,status
     BUKA|TUTUP|BELUM_TERSEDIA, alasan BUKA|TUTUP_HARI_INI|
     DI_LUAR_JAM_LAYANAN|SAKLAR_MATI|NOMOR_BELUM_DIISI, label siap
     tampil, keterangan, jamHariIni, jamMulai, jamSelesai,
     keteranganJam, tanggal, bukaBerikutnya, caraJadwal,
     jadwalRingkas}; label/buka server dipakai apa adanya di semua
     permukaan (alias wajar hanya cadangan bila nama field berbeda).
     konsultasiWa kini jam WhatsApp sendiri (Senin–Kamis
     08.00–16.00 WIB), jamLayanan tetap tatap muka
     (08.00–11.00 WIB), pengecualian SEMUA/WHATSAPP berlaku WA;
   - backend lama: status konsultasiWa-nya masih menumpang jam
     tatap muka, jadi TIDAK dipercaya untuk WA (penanda backend
     baru: caraJadwal='WHATSAPP' atau jadwalRingkas pada entri WA);
     WA dihitung lokal dari aturan WHATSAPP, atau bawaan
     Senin–Kamis 08.00–16.00 WIB bila tidak ada baris WHATSAPP,
     ditambah pengecualian SEMUA/WHATSAPP. layananStatus per cara
     janji tetap dipakai untuk tatap muka/online;
   - bila itu pun tidak ada: hitung lokal dari saklar + aturanJadwal +
     pengecualianTerdekat + serverTime WIB di boot;
   - kalimat keterangan yang mirip ("Tidak ada jam layanan pada
     hari ini." / "Tidak ada jam layanan hari ini.") didedupe per
     kalimat di rapikanStatus, agar backend lama pun tidak dobel;
   - saklar mati/nomor WA kosong selalu "belum" (tidak pernah Dibuka),
     dan label server yang bertentangan dengan keadaan buka/tutupnya
     diabaikan. Keadaan: 'buka' | 'tutup-hari-ini' | 'di-luar-jam' |
     'belum'. Fitur aktif (saklar) terpisah dari buka hari ini: janji
     hari layanan berikut tetap dapat dibuat saat tutup hari ini. */
const KUNCI_STATUS_SERVER = {
  TATAP_MUKA: ['janjiTatapMuka', 'tatapMuka', 'TATAP_MUKA', 'janji', 'janjiTemu'],
  ONLINE: ['janjiOnline', 'online', 'ONLINE'],
  WHATSAPP: ['konsultasiWa', 'whatsapp', 'konsultasiWhatsapp', 'konsultasiWA',
    'konsultasi', 'WA', 'KONSULTASI', 'WHATSAPP'],
  JAM: ['jamLayanan', 'jam', 'JAM_LAYANAN']
};
const ambilFieldStatus = (entri, daftar) => {
  for (const k of daftar) if (entri && entri[k] != null && entri[k] !== '')
    return entri[k];
  return null;
};
function entriStatusServer(kunci) {
  const boot = S.boot || {};
  const wadah = [boot.statusLayanan, boot.statusLayananPublik,
    boot.layananStatusBaru, boot.statusLayananHariIni]
    .find(v => v && typeof v === 'object' && !Array.isArray(v));
  if (!wadah) return null;
  for (const k of ambilPeta(KUNCI_STATUS_SERVER, kunci) || [])
    if (wadah[k] && typeof wadah[k] === 'object') return wadah[k];
  /* Bentuk datar satu status untuk semua layanan juga diterima. */
  if (ambilFieldStatus(wadah, ['buka', 'terbuka', 'status', 'keadaan']) != null)
    return wadah;
  return null;
}
const boolStatus = v => {
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  const t = String(v == null ? '' : v).trim().toLowerCase().replace(/_/g, ' ');
  if (/^(buka|terbuka|dibuka|aktif|tersedia|ya|true|1|on)$/.test(t)) return true;
  if (/^(tutup|tertutup|ditutup|belum( tersedia)?|nonaktif|tidak|false|0|off)$/.test(t))
    return false;
  return null;
};
const jamTampilStatus = jam => jam
  ? jamHariIniTampil(jam).replace(/\s*WIB$/, '') + ' WIB' : '';
/* Dedupe kalimat keterangan status yang mirip (temuan screenshot
   Raihan: "Tidak ada jam layanan pada hari ini. Tidak ada jam
   layanan hari ini." tampil dua kali). Per kalimat: varian generik
   tutup disatukan menjadi satu kalimat baku saat tutup hari ini
   dan dibuang saat keadaan lain (ada jam hari ini / sedang buka);
   kalimat lain didedupe dari kunci ternormalisasi (huruf kecil,
   tanda baca dibuang, "pada hari ini" = "hari ini", jam 08:00 =
   08.00). Nama libur/keterangan khusus tetap dipertahankan. */
const kalimatStatus = teks => String(teks || '').replace(/\s+/g, ' ').trim()
  .split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
const kunciKalimatStatus = kalimat => kalimat.toLowerCase()
  .replace(/(\d{2}):(\d{2})/g, '$1.$2')
  .replace(/\bpada hari ini\b/g, 'hari ini')
  .replace(/[^a-z0-9.]+/g, ' ').replace(/\s+/g, ' ').trim();
function dedupeKeteranganStatus(teks, keadaan) {
  const terlihat = new Set(), hasil = [];
  for (const mentah of kalimatStatus(teks)) {
    /* Jam tampil Indonesia memakai titik (08.00), bukan titik dua
       dari keteranganJam backend. */
    let kalimat = mentah.replace(/(\d{2}):(\d{2})/g, '$1.$2');
    if (/^(layanan tutup pada tanggal ini|tidak ada jam layanan( pada)? hari ini)\.?$/i
        .test(kalimat)) {
      if (keadaan !== 'tutup-hari-ini') continue;
      kalimat = 'Hari ini bukan hari layanan.';
    }
    const kunci = /^(hari ini bukan hari layanan|tidak ada jam layanan)/i.test(kalimat)
      ? 'bukan-hari-layanan' : kunciKalimatStatus(kalimat);
    if (!kunci || terlihat.has(kunci)) continue;
    terlihat.add(kunci);
    hasil.push(/[.!?]$/.test(kalimat) ? kalimat : kalimat + '.');
  }
  /* Nama libur sudah menjelaskan tutupnya; kalimat generik "Hari
     ini bukan hari layanan." tidak perlu ditambah di belakangnya. */
  const adaNamaLibur = hasil.some(s => /libur|cuti bersama/i.test(s));
  return hasil.filter(s => !(adaNamaLibur
    && /^hari ini bukan hari layanan\.?$/i.test(s))).join(' ');
}
function rapikanStatus(keadaan, aktifFitur, jamHariIni, keterangan, labelServer, sumber) {
  const jam = jamTampilStatus(jamHariIni);
  let ket = dedupeKeteranganStatus(keterangan, keadaan);
  if (!ket && keadaan === 'di-luar-jam' && jam)
    ket = 'Jam layanan hari ini ' + jam + '.';
  if (!ket && keadaan === 'buka' && jam)
    ket = 'Buka hari ini pukul ' + jam + '.';
  return { keadaan, buka: keadaan === 'buka',
    aktifFitur: !!aktifFitur && keadaan !== 'belum',
    jamHariIni: jam, keterangan: ket,
    labelServer: String(labelServer || '').replace(/\s+/g, ' ').trim().slice(0, 60),
    sumber };
}
function statusDariEntri(entri, aktifFitur, sumber, abaikanLabel) {
  if (!entri || typeof entri !== 'object') return null;
  const aktifServer = boolStatus(ambilFieldStatus(entri,
    ['aktif', 'tersedia', 'dapatDigunakan', 'fiturAktif']));
  const bukaServer = boolStatus(ambilFieldStatus(entri,
    ['buka', 'terbuka', 'sedangBuka', 'isOpen', 'open', 'status', 'keadaan',
      'statusHariIni']));
  if (aktifServer == null && bukaServer == null) return null;
  /* Label generik layananStatus backend lama ("Buka sekarang"/"Tutup")
     tidak menimpa badge kartu admin saat buka; keadaan/jam/keterangan
     saja yang dipakai. Label statusLayanan server baru tetap menang. */
  const label = abaikanLabel ? ''
    : ambilFieldStatus(entri, ['label', 'labelStatus', 'badge', 'labelHariIni']);
  /* alasan kontrak v1.8.4 adalah kode enum, bukan teks tampil:
     BUKA|TUTUP_HARI_INI|DI_LUAR_JAM_LAYANAN|SAKLAR_MATI|
     NOMOR_BELUM_DIISI. Kode itu menentukan keadaan; teks alasan
     hanya dari labelAlasan bila backend lain mengirimnya. */
  const alasanKode = String(entri.alasan || '').trim().toUpperCase();
  const alasanTeks = ambilFieldStatus(entri, ['labelAlasan', 'alasanTutup', 'sebab'])
    || (/^[A-Z_]+$/.test(alasanKode) ? '' : entri.alasan);
  const ketMentah = ambilFieldStatus(entri,
    ['keterangan', 'keteranganStatus', 'pesan', 'catatan']);
  const keteranganJam = ambilFieldStatus(entri, ['keteranganJam']);
  const berikut = entri.bukaBerikutnya && typeof entri.bukaBerikutnya === 'object'
    ? entri.bukaBerikutnya : null;
  const teksBerikut = berikut && berikut.tanggal
    ? 'Buka berikutnya ' + tglTampil(berikut.tanggal)
      + (berikut.jamHariIni || (berikut.jamMulai && berikut.jamSelesai)
        ? ' pukul ' + jamTampilStatus(berikut.jamHariIni
          || berikut.jamMulai + '–' + berikut.jamSelesai) : '') + '.'
    : '';
  /* Kontrak backend v1.8.5: kalimat jam SELALU di keteranganJam;
     keterangan hanya catatan tambahan/nama libur (kosong saat tutup
     hari ini tanpa nama libur, keteranganJam-nya "Tidak ada jam
     layanan hari ini."). Gabungkan keterangan + keteranganJam +
     bukaBerikutnya tanpa ganda (dedupe per kalimat di
     rapikanStatus) dan tanpa menghilangkan nama libur. Backend
     lama yang menaruh kalimat jam di keterangan juga aman:
     keteranganJam yang sama/mirip tidak ditambah lagi. Saat belum
     tersedia, kalimat jam/buka berikutnya tidak ditampilkan. */
  const belumServer = !aktifFitur || aktifServer === false
    || alasanKode === 'SAKLAR_MATI' || alasanKode === 'NOMOR_BELUM_DIISI'
    || String(entri.status || '').toUpperCase() === 'BELUM_TERSEDIA';
  const keterangan = [alasanTeks, ketMentah,
    belumServer
      || /jam layanan hari ini|buka hari ini pukul|tidak ada jam layanan/i
        .test(String(ketMentah || ''))
      ? '' : keteranganJam,
    bukaServer || belumServer ? '' : teksBerikut]
    .filter(Boolean).join(' ');
  const jam = ambilFieldStatus(entri,
    ['jamHariIni', 'jamLayananHariIni', 'jamBukaHariIni', 'jam'])
    || (entri.jamMulai && entri.jamSelesai
      ? entri.jamMulai + '–' + entri.jamSelesai : '');
  if (belumServer)
    return rapikanStatus('belum', aktifFitur, jam, keterangan, label, sumber);
  if (bukaServer) return rapikanStatus('buka', aktifFitur, jam, keterangan, label, sumber);
  const petunjuk = [label, alasanTeks, ketMentah].filter(Boolean).join(' ');
  const keadaan = alasanKode === 'TUTUP_HARI_INI' ? 'tutup-hari-ini'
    : alasanKode === 'DI_LUAR_JAM_LAYANAN' ? 'di-luar-jam'
    : /tutup hari ini|libur|akhir pekan|bukan hari layanan|tidak ada jam/i.test(petunjuk)
      ? 'tutup-hari-ini'
      : jam || /di luar jam|belum buka|sudah tutup|di luar waktu/i.test(petunjuk)
        ? 'di-luar-jam' : 'tutup-hari-ini';
  return rapikanStatus(keadaan, aktifFitur, jam, keterangan, label, sumber);
}
function statusHitungLokal(kunci, aktifFitur) {
  const boot = S.boot || {};
  /* WHATSAPP punya jadwal sendiri; tidak lagi menumpang TATAP_MUKA.
     Tanpa baris WHATSAPP aktif di boot (backend lama belum
     mengirimnya) dipakai bawaan Senin–Kamis 08.00–16.00 WIB, sama
     dengan bawaan backend v1.8.5. */
  const caraJadwal = kunci === 'WHATSAPP' ? 'WHATSAPP'
    : kunci === 'ONLINE' ? 'ONLINE' : 'TATAP_MUKA';
  let aturan = (boot.aturanJadwal || []).filter(r => r.Cara === caraJadwal
    && (r.Status == null || r.Status === '' || r.Status === 'AKTIF'));
  if (kunci === 'WHATSAPP' && !aturan.length)
    aturan = [1, 2, 3, 4].map(hari => ({ Cara: 'WHATSAPP', Hari: hari,
      JamMulai: '08:00', JamSelesai: '16:00', Status: 'AKTIF' }));
  const wib = tanggalServerWIB();
  const iso = wib.getFullYear() + '-' + String(wib.getMonth() + 1).padStart(2, '0')
    + '-' + String(wib.getDate()).padStart(2, '0');
  const caraPengecualian = kunci === 'WHATSAPP'
    ? ['SEMUA', 'WHATSAPP', 'KONSULTASI'] : ['SEMUA', caraJadwal];
  const pengHariIni = (boot.pengecualianTerdekat || []).filter(p =>
    String(p.Tanggal || '').slice(0, 10) === iso
    && caraPengecualian.includes(p.Cara)
    && (p.Status == null || p.Status === '' || p.Status === 'AKTIF'));
  const tutup = pengHariIni.find(p => p.Jenis === 'TUTUP');
  if (tutup) return rapikanStatus('tutup-hari-ini', aktifFitur, '',
    tutup.KeteranganPublik || 'Hari ini bukan hari layanan.', '', 'lokal');
  if (!aturan.length && !pengHariIni.length)
    return rapikanStatus('buka', aktifFitur, '', '', '', 'saklar');
  const hariKe = wib.getDay() === 0 ? 7 : wib.getDay();
  const aturanHari = aturan.find(r => +r.Hari === hariKe);
  /* Jam khusus cara ini sendiri menang atas jam khusus SEMUA. */
  const khusus = pengHariIni.find(p => p.Jenis === 'JAM_KHUSUS'
      && (p.Cara === caraJadwal || p.Cara === 'KONSULTASI'))
    || pengHariIni.find(p => p.Jenis === 'JAM_KHUSUS');
  if (!aturanHari && !khusus)
    return rapikanStatus('tutup-hari-ini', aktifFitur, '',
      'Hari ini bukan hari layanan.', '', 'lokal');
  const mulai = (khusus && khusus.JamMulai) || (aturanHari && aturanHari.JamMulai) || '';
  const selesai = (khusus && khusus.JamSelesai) || (aturanHari && aturanHari.JamSelesai) || '';
  if (!mulai || !selesai)
    return rapikanStatus('buka', aktifFitur, '',
      (khusus && khusus.KeteranganPublik) || '', '', 'lokal');
  const kini = String(wib.getHours()).padStart(2, '0') + ':'
    + String(wib.getMinutes()).padStart(2, '0');
  const jam = mulai + '–' + selesai;
  return rapikanStatus(kini >= mulai && kini < selesai ? 'buka' : 'di-luar-jam',
    aktifFitur, jam, (khusus && khusus.KeteranganPublik) || '', '', 'lokal');
}
function statusLayananSatu(kunci) {
  if (kunci === 'JAM') {
    /* Kontrak v1.8.4: jamLayanan entri tersendiri, label/buka-nya
       dipakai apa adanya. Backend lama: status tatap muka yang sama. */
    const dariJam = statusDariEntri(entriStatusServer('JAM'),
      caraAktif('TATAP_MUKA'), 'server');
    return dariJam || statusLayananSatu('TATAP_MUKA');
  }
  const aktifFitur = kunci === 'WHATSAPP' ? waSiap() : caraAktif(kunci);
  if (!aktifFitur)
    return rapikanStatus('belum', false, '', '', '', 'saklar');
  const entri = entriStatusServer(kunci);
  /* WA: hanya status server backend v1.8.5 yang dipercaya, ditandai
     caraJadwal='WHATSAPP' atau jadwalRingkas pada entri konsultasiWa.
     Backend lama mengirim konsultasiWa berbasis jam tatap muka
     (Senin 13.00 terbaca tutup padahal WA buka sampai 16.00), jadi
     untuk WA backend lama status dihitung lokal jam WA sendiri. */
  const serverWaBaru = kunci !== 'WHATSAPP' || (entri
    && (entri.caraJadwal === 'WHATSAPP'
      || typeof entri.jadwalRingkas === 'string'));
  const dariServer = serverWaBaru
    ? statusDariEntri(entri, aktifFitur, 'server') : null;
  if (dariServer) return dariServer;
  if (kunci === 'WHATSAPP') return statusHitungLokal(kunci, aktifFitur);
  /* Backend lama: layananStatus per cara janji yang sudah ada. */
  const ls = S.boot && S.boot.layananStatus
    ? S.boot.layananStatus[kunci] : null;
  if (ls && typeof ls.buka === 'boolean') {
    const dariLama = statusDariEntri(ls, aktifFitur, 'layananStatus', true);
    if (dariLama) return dariLama;
  }
  return statusHitungLokal(kunci, aktifFitur);
}
/* Label badge dari status yang sama di semua tempat. Saat buka, label
   kartu admin (badgeAktif) tetap dipakai kecuali server mengirim label
   sendiri; saat tutup, label status menang atas badgeAktif agar tidak
   ada lagi "Dibuka" pada hari tutup. */
function labelStatusLayanan(status, labelBuka, labelBelum) {
  const labelServer = status.labelServer || '';
  const serverSelaras = labelServer
    && !(status.buka && /tutup|belum/i.test(labelServer))
    && !(!status.buka && /dibuka|buka sekarang|dapat dibuat/i.test(labelServer));
  if (status.keadaan === 'tutup-hari-ini')
    return serverSelaras && !/^tutup$/i.test(labelServer)
      ? labelServer : 'Tutup hari ini';
  if (status.keadaan === 'di-luar-jam')
    return serverSelaras && !/^tutup$/i.test(labelServer)
      ? labelServer : 'Di luar jam layanan';
  if (status.keadaan === 'belum')
    return serverSelaras ? labelServer : labelBelum;
  return serverSelaras ? labelServer : labelBuka;
}
const kelasLencanaStatus = status => status.buka ? 'lencana-aktif'
  : status.keadaan === 'belum' ? '' : 'lencana-tutup';
const kelasPilStatus = status => status.buka ? 'pil-buka'
  : status.keadaan === 'belum' ? 'pil-belum' : 'pil-tutup';
/* Keterangan kartu saat tutup: alasan status + langkah berikut yang
   jujur (janji hari berikut tetap dapat dibuat; pesan WA tetap
   dapat dikirim), didedupe per kalimat agar tidak ada kalimat
   mirip berulang. Saat buka/belum, keterangan kartu admin tetap
   dipakai. */
function keteranganStatusKartu(status, keteranganBuka, keteranganBelum, keteranganTutup) {
  if (status.buka) return keteranganBuka;
  if (status.keadaan === 'belum') return keteranganBelum;
  const ketStatus = String(status.keterangan || '').trim();
  return dedupeKeteranganStatus(
    [ketStatus && !/[.!?]$/.test(ketStatus) ? ketStatus + '.' : ketStatus,
      keteranganTutup].filter(Boolean).join(' '),
    status.keadaan);
}
/* Keterangan RINGKAS kartu layanan (v2.5.3, temuan screenshot
   Raihan empat card Beranda): badge sudah menyatakan Tutup hari
   ini / Di luar jam layanan, jadwal tampil sekali sebagai baris
   jadwal, jadi paragraf cukup nama libur (bila ada) + buka
   berikutnya tanpa jamnya + langkah berikut yang jujur. Tidak ada
   lagi "Hari ini bukan hari layanan. Buka berikutnya ... pukul
   08.00–16.00 WIB." berulang dengan baris jadwal. Saat buka/belum
   keterangan kartu admin tetap dipakai. Status tetap satu sumber
   statusLayananSatu yang sama. */
function keteranganRingkasKartu(status, keteranganBuka, keteranganBelum, aksiTutup) {
  if (status.buka) return keteranganBuka;
  if (status.keadaan === 'belum') return keteranganBelum;
  const kalimat = kalimatStatus(status.keterangan);
  const libur = kalimat.find(s => /libur|cuti bersama/i.test(s)) || '';
  const berikutMentah = kalimat.find(s => /^buka berikutnya/i.test(s)) || '';
  const berikut = berikutMentah
    .replace(/\s+pukul\s+[\d.]+\s*[–-]\s*[\d.]+\s*WIB\.?$/i, '.');
  const jamHariIni = !berikut && status.keadaan === 'di-luar-jam'
    && status.jamHariIni ? 'Jam hari ini ' + status.jamHariIni + '.' : '';
  const hasil = dedupeKeteranganStatus(
    [libur, berikut || jamHariIni, aksiTutup].filter(Boolean).join(' '),
    status.keadaan);
  return hasil || aksiTutup || keteranganBelum;
}
/* Baris jadwal/info kartu: bagian hari dan jam tidak terpotong di
   tengah (mis. "08.00–" / "11.00 WIB"); pecah hanya di pemisah. */
function jadwalKartuHtml(teks, namaIkon) {
  const bagian = String(teks || '').split(' · ')
    .map(b => `<span class="jadwal-bagian">${esc(b)}</span>`)
    .join('<span class="jadwal-pemisah" aria-hidden="true"> · </span>');
  return `<p class="jadwal-kartu-wa">${ikon(namaIkon || 'jam')}<span>${bagian}</span></p>`;
}
function daftarPerubahanJadwal() {
  const terlihat = new Set();
  const liburMentah = ((S.boot && S.boot.pengecualianTerdekat) || []).filter(p => p.Cara !== 'ONLINE').filter(p => {
    const k = p.Tanggal + '|' + p.Cara + '|' + p.Jenis + '|' + (p.KeteranganPublik || '');
    if (terlihat.has(k)) return false; terlihat.add(k); return true;
  }).sort((a,b) => String(a.Tanggal).localeCompare(String(b.Tanggal)));
  const libur = [];
  for (const p of liburMentah) {
    const akhir = libur[libur.length - 1];
    const sehari = akhir && (new Date(p.Tanggal + 'T00:00:00Z') - new Date(akhir.sampai + 'T00:00:00Z')) === 864e5;
    if (akhir && sehari && akhir.Cara === p.Cara && akhir.Jenis === p.Jenis
        && (akhir.KeteranganPublik || '') === (p.KeteranganPublik || '')) akhir.sampai = p.Tanggal;
    else libur.push(Object.assign({}, p, { sampai: p.Tanggal }));
  }
  const liburTampil = libur.slice(0, 8);
  return { liburTampil, semuaTutup: liburTampil.every(p => p.Jenis === 'TUTUP') };
}
const JENIS_JADWAL_LABEL = { TUTUP: 'layanan tutup', JAM_KHUSUS: 'jam khusus', KAPASITAS_KHUSUS: 'kapasitas khusus' };
const rincianPerubahanJadwal = (liburTampil, kelas, labelTombol) => `<details class="rincian-libur ${kelas || ''}"><summary>${esc(labelTombol || 'Lihat tanggal tutup')}</summary>
      <ul>${liburTampil.map(p => `<li>${tglTampil(p.Tanggal)}${p.sampai && p.sampai !== p.Tanggal ? ' \u2013 ' + tglTampil(p.sampai) : ''} \u2014 ${esc(saringKlaimLayanan(p.KeteranganPublik || '') || ambilPeta(JENIS_JADWAL_LABEL, p.Jenis) || 'layanan tutup')}${p.Cara && p.Cara !== 'SEMUA' ? ' (' + esc(ambilPeta(CARA_LABEL, p.Cara) || p.Cara) + ')' : ''}</li>`).join('')}</ul></details>`;
/* ===== Bantuan Hukum Cuma-Cuma v2.5.3 (pasangan backend v1.8.6) =====
   Kontrak: publik.konten.bantuanHukum {periode:'2025-2027',
   daftar:[{nama,alamat,kota,akreditasi,kontak:[{jenis,nomor}]}]};
   konten.listStaf memuat bantuanHukum + bantuanHukumTersimpan;
   action ADMIN bantuanHukum.simpan {bantuanHukum} dan
   bantuanHukum.reset. Cadangan 13 lembaga di bawah persis daftar
   bawaan periode 2025–2027, dipakai bila backend lama belum
   mengirim bantuanHukum agar halaman tetap tampil sebelum
   backend diperbarui. Daftar kosong dari server (array kosong)
   dihormati apa adanya, tidak diganti cadangan. */
const BANTUAN_HUKUM_PERIODE_BAWAAN = '2025-2027';
const BANTUAN_HUKUM_BAWAAN = [
  { nama: 'Yayasan Lembaga Bantuan Hukum Sejahtera Palembang Sriwijaya',
    alamat: 'Jl. Suhada No. 007 RT. 26/08 Kel. Lorok Pakjo Kec. Ilir Barat I Palembang',
    kota: 'Palembang', akreditasi: 'A',
    kontak: [{ jenis: 'Handphone', nomor: '081373028636' }] },
  { nama: 'Pos Bantuan Hukum Advokat Indonesia Palembang',
    alamat: 'Jl. Tanjung Barangan Komp. Barangan Kirana\'s Home Blok I No. 2',
    kota: 'Palembang', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '081367601844' }] },
  { nama: 'Yayasan Lembaga Bantuan Hukum Indonesia Lembaga Bantuan Hukum (YLBHI LBH) Palembang',
    alamat: 'Jl. Hbr Motik Komp Griya Kelapa Indah Blok C No. 12 Kel. Alang-Alang Lebar Palembang',
    kota: 'Palembang', akreditasi: 'B',
    kontak: [{ jenis: 'Telepon/Fax', nomor: '(0711) 5610122' },
      { jenis: 'Handphone', nomor: '082178012303' }] },
  { nama: 'Kantor Hukum Polis Abdi Hukum Sekolah Tinggi Ilmu Hukum Sumpah Pemuda',
    alamat: 'Jl. Kol. H. Animan Achyad (d/h Sukabangun II), KM 6,5 Lr. Sukapandai No. 1475 A RT. 25 RW.04 (Wisma STIHPADA) Kel. Sukabangun Kec. Sukarami Kota Palembang',
    kota: 'Palembang', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '08127318907' }] },
  { nama: 'LBH Sumsel Cabang Pagar Alam',
    alamat: 'Jl. Ratu Alamsyah Perwira Negara RT.001 RW.001 Kel. Tumbak Ulas Kec. Pagar Alam Selatan Kota Pagar Alam Kodepos 31521 (Tutin Mobil)',
    kota: 'Pagar Alam', akreditasi: 'C',
    kontak: [{ jenis: 'Telepon', nomor: '(0730) 621967' },
      { jenis: 'Handphone', nomor: '081379717277' }] },
  { nama: 'Lembaga Bantuan Hukum Lahat',
    alamat: 'Jalan Penghijauan RT.017 RW.006, Kelurahan Bandar Jaya, Kecamatan Lahat',
    kota: 'Lahat', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '0811750850' }] },
  { nama: 'Lembaga Bantuan Hukum Sumatera Selatan (LBH Sumsel)',
    alamat: 'Jl. Pendawa Lrg. Nakula No. 567 Palembang',
    kota: 'Palembang', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '081377670333' }] },
  { nama: 'Lembaga Biro Bantuan Hukum Serasan Muara Enim',
    alamat: 'Jalan Pramuka IV No. 5505',
    kota: 'Muara Enim', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '082182924337' }] },
  { nama: 'Lembaga Konsultasi Dan Bantuan Hukum Musi Banyuasin',
    alamat: 'Jalan Lingkar Randik Sekayu',
    kota: 'Sekayu', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '081363310202' }] },
  { nama: 'Pusat Bantuan Hukum Peradi Palembang',
    alamat: 'Jalan Sukabangun II',
    kota: 'Palembang', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '08117841965' }] },
  { nama: 'Yayasan Bantuan Hukum Geradin Baturaja',
    alamat: 'Jalan A Yani No. 116 RT.01 RW.01 Kelurahan Sukaraya Kecamatan Baturaja Timur Kabupaten OKU',
    kota: 'Baturaja', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '085267318600' },
      { jenis: 'Handphone', nomor: '087832111301' }] },
  { nama: 'Yayasan Lembaga Bantuan Hukum APIK Sumatera Selatan',
    alamat: 'Jalan Sekip Bendung Dalam No. 009',
    kota: '', akreditasi: 'C',
    kontak: [{ jenis: 'Handphone', nomor: '082177700069' }] },
  { nama: 'Yayasan Lembaga Bantuan Hukum IKADIN Sumsel',
    alamat: 'Jalan Kapten A Rivai No. 50-51',
    kota: '', akreditasi: 'C',
    kontak: [{ jenis: 'Telepon', nomor: '081273194701' },
      { jenis: 'Handphone', nomor: '081273194701' }] }
];
/* Dua nomor pendek pada daftar bawaan tidak dibuatkan tombol
   WhatsApp, hanya Telepon (nomor tetap tampil apa adanya). */
const NOMOR_PENDEK_TANPA_WA = ['08127318907', '0811750850'];
function jenisKontakBantuan(jenis) {
  const j = String(jenis == null ? '' : jenis).trim();
  if (/telepon/i.test(j) && /fax/i.test(j)) return 'Telepon/Fax';
  if (/handphone|^hp$/i.test(j)) return 'Handphone';
  if (/telepon/i.test(j)) return 'Telepon';
  return j || 'Telepon';
}
/* Kontak admin ditulis satu baris per kontak, format
   "Handphone: 08..." / "Telepon: (0711) ..." / "Telepon/Fax: ...".
   Baris tanpa jenis ditebak dari awal nomor (08 = Handphone). */
function kontakBantuanDariTeks(teks) {
  return String(teks == null ? '' : teks).split(/\r?\n/)
    .map(s => s.trim()).filter(Boolean).map(baris => {
      const m = baris.match(/^(telepon\s*\/\s*fax|telepon|handphone|hp|fax)\s*:\s*(.+)$/i);
      if (m) return { jenis: jenisKontakBantuan(m[1]), nomor: m[2].trim() };
      const nomor = baris.replace(/^[^0-9+(]+/, '').trim() || baris;
      return { jenis: /^08/.test(nomor.replace(/\D/g, '')) ? 'Handphone' : 'Telepon',
        nomor };
    }).filter(k => k.nomor);
}
const kontakBantuanKeTeks = kontak => (kontak || [])
  .map(k => jenisKontakBantuan(k.jenis) + ': ' + String(k.nomor || '').trim())
  .filter(s => !/: $/.test(s)).join('\n');
function normalBantuanHukum(mentah) {
  if (!mentah || typeof mentah !== 'object' || !Array.isArray(mentah.daftar))
    return null;
  const daftar = mentah.daftar.map(x => {
    if (!x || typeof x !== 'object') return null;
    const nama = String(x.nama == null ? '' : x.nama).trim();
    if (!nama) return null;
    const kontakMentah = Array.isArray(x.kontak) ? x.kontak
      : kontakBantuanDariTeks(x.kontak);
    return { nama,
      alamat: String(x.alamat == null ? '' : x.alamat).trim(),
      kota: String(x.kota == null ? '' : x.kota).trim(),
      akreditasi: String(x.akreditasi == null ? '' : x.akreditasi).trim().toUpperCase(),
      kontak: kontakMentah.map(k => (k && typeof k === 'object')
        ? { jenis: jenisKontakBantuan(k.jenis),
            nomor: String(k.nomor == null ? '' : k.nomor).trim() }
        : { jenis: 'Telepon', nomor: String(k == null ? '' : k).trim() })
        .filter(k => k.nomor) };
  }).filter(Boolean);
  return { periode: String(mentah.periode || BANTUAN_HUKUM_PERIODE_BAWAAN).trim()
      || BANTUAN_HUKUM_PERIODE_BAWAAN,
    daftar };
}
const bantuanHukumCadangan = () => normalBantuanHukum(
  { periode: BANTUAN_HUKUM_PERIODE_BAWAAN, daftar: BANTUAN_HUKUM_BAWAAN });
/* Publik: data server menang; backend lama tanpa field memakai
   cadangan bawaan. */
const bantuanHukumPublik = d => normalBantuanHukum(d && d.bantuanHukum)
  || bantuanHukumCadangan();
const periodeBantuanTampil = periode => String(periode || BANTUAN_HUKUM_PERIODE_BAWAAN)
  .replace(/\s*-\s*/, '–');
const kalimatBantuanHukum = periode => 'Lembaga bantuan hukum gratis bagi '
  + 'masyarakat tidak mampu di Sumatera Selatan, periode '
  + periodeBantuanTampil(periode) + '.';
/* Tombol WhatsApp hanya Handphone 11–13 digit diawali 08 (dan bukan
   dua nomor pendek bawaan); tombol Telepon untuk semua nomor. */
function waBantuanLayak(kontak) {
  const digit = String((kontak && kontak.nomor) || '').replace(/\D/g, '');
  return jenisKontakBantuan(kontak && kontak.jenis) === 'Handphone'
    && /^08\d{9,11}$/.test(digit) && !NOMOR_PENDEK_TANPA_WA.includes(digit);
}
function kontakBantuanHtml(lembaga) {
  if (!lembaga.kontak.length) return '';
  return `<ul class="bh-kontak">${lembaga.kontak.map(k => {
    const digit = k.nomor.replace(/\D/g, '');
    const tel = digit ? 'tel:' + (k.nomor.trim().startsWith('+') ? '+' : '') + digit : '';
    const wa = waBantuanLayak(k) ? 'https://wa.me/62' + digit.slice(1) : '';
    return `<li><span class="bh-kontak-teks">${ikon('telepon')}<span><b>${esc(k.jenis)}</b> ${esc(k.nomor)}</span></span>
      <span class="bh-kontak-aksi">${tel ? `<a class="btn btn-garis btn-kecil" href="${esc(tel)}" aria-label="Telepon ${esc(lembaga.nama)} di ${esc(k.nomor)}">${ikon('telepon')}Telepon</a>` : ''}${wa ? `<a class="btn btn-hijau btn-kecil" href="${esc(wa)}" target="_blank" rel="noopener" aria-label="WhatsApp ${esc(lembaga.nama)} di ${esc(k.nomor)}">${ikon('chat')}WhatsApp</a>` : ''}</span></li>`;
  }).join('')}</ul>`;
}
function kartuLembagaBantuanHtml(x, indeks) {
  return `<article class="kartu bh-kartu">
    <div class="bh-kartu-atas"><h3>${esc(x.nama)}</h3>${x.akreditasi
      ? `<span class="lencana bh-lencana">Akreditasi ${esc(x.akreditasi)}</span>` : ''}</div>
    ${x.alamat ? `<p class="bh-alamat">${ikon('pin')}<span>${esc(x.alamat)}</span></p>` : ''}
    ${x.kota ? `<p class="bh-kota">${esc(x.kota)}</p>` : ''}
    ${kontakBantuanHtml(x)}
    <div class="bh-kartu-aksi"><button type="button" class="btn btn-garis btn-kecil" data-detail-lembaga="${indeks}" aria-haspopup="dialog">Lihat detail</button></div>
  </article>`;
}
function bukaDetailLembaga(x) {
  if (!x) return;
  modal(x.nama, `
    ${x.akreditasi ? `<p><span class="lencana bh-lencana">Akreditasi ${esc(x.akreditasi)}</span></p>` : ''}
    ${x.alamat ? `<p class="bh-alamat lembar-alamat">${ikon('pin')}<span>${esc(x.alamat)}</span></p>` : ''}
    ${x.kota ? `<p class="bh-kota">${esc(x.kota)}</p>` : ''}
    ${kontakBantuanHtml(x) || '<p class="catatan">Kontak lembaga ini belum tercantum.</p>'}
    <div class="aksi"><button type="button" class="btn btn-hijau" data-aksi="tutup-modal">Tutup</button></div>`,
    { lembarBawah: true });
}
/* Card lebar menuju bagian Bantuan Hukum Cuma-Cuma di Informasi,
   lewat mekanisme data-gulir yang ada (tujuan bantuan-hukum). */
function kartuBantuanHukumLebar(tingkat) {
  const judul = tingkat === 'h3' ? 'h3' : 'h2';
  return `<article class="kartu bh-lebar">
    <span class="ikon-lengkung" aria-hidden="true">${ikon('timbangan')}</span>
    <div class="bh-lebar-teks"><${judul}>Bantuan Hukum Cuma-Cuma</${judul}>
      <p>${esc(kalimatBantuanHukum(BANTUAN_HUKUM_PERIODE_BAWAAN))}</p></div>
    <a class="btn btn-hijau bh-lebar-tombol" href="#informasi" data-gulir="bantuan-hukum">Lihat daftar lembaga</a>
  </article>`;
}
function blokBantuanHukum(bh) {
  return `<section class="seksi seksi-bantuan-hukum" aria-labelledby="judul-bantuan-hukum-cuma-cuma">
    <div class="kepala-seksi"><p class="label-seksi">BANTUAN HUKUM GRATIS</p>
    <h2 id="judul-bantuan-hukum-cuma-cuma" tabindex="-1">Bantuan Hukum Cuma-Cuma</h2>
    <p class="antar">Berikut ${esc(kalimatBantuanHukum(bh.periode).charAt(0).toLowerCase()
      + kalimatBantuanHukum(bh.periode).slice(1))}</p></div>
    <div class="alat-cari alat-bantuan-hukum">
      <div class="kotak-cari"><label for="bh-cari">Cari nama lembaga, kota, atau alamat</label>
        <div class="dalam">${ikon('cari')}<input id="bh-cari" type="search" placeholder="Mis. Palembang atau Pagar Alam" autocomplete="off"></div></div>
      <div class="field bh-filter"><label for="bh-akreditasi">Filter akreditasi</label>
        <select id="bh-akreditasi"><option value="">Semua akreditasi</option><option value="A">Akreditasi A</option><option value="B">Akreditasi B</option><option value="C">Akreditasi C</option></select></div>
    </div>
    <p class="catatan bh-jumlah" id="bh-jumlah" aria-live="polite"></p>
    <div id="bh-hasil"></div>
  </section>`;
}
function pasangBantuanHukum(bh) {
  const cari = $('#bh-cari'), filter = $('#bh-akreditasi');
  const hasil = $('#bh-hasil'), jumlah = $('#bh-jumlah');
  if (!cari || !filter || !hasil || !jumlah) return;
  const render = () => {
    const q = cari.value.trim().toLowerCase(), ak = filter.value;
    const items = bh.daftar.filter(x => (!ak || x.akreditasi === ak)
      && (!q || [x.nama, x.kota, x.alamat].join(' ').toLowerCase().includes(q)));
    jumlah.textContent = items.length
      ? items.length + ' lembaga ditemukan.' : 'Tidak ada lembaga yang cocok.';
    hasil.innerHTML = items.length
      ? `<div class="bh-kisi">${items.map(x => kartuLembagaBantuanHtml(x, bh.daftar.indexOf(x))).join('')}</div>`
      : kosongKotak('Lembaga tidak ditemukan',
          'Coba kata lain, misalnya nama kota, atau pilih Semua akreditasi.',
          '<div><button type="button" class="btn btn-garis" id="bh-semua">Lihat Semua Lembaga</button></div>');
    const semua = $('#bh-semua');
    if (semua) semua.onclick = () => { cari.value = ''; filter.value = '';
      render(); cari.focus(); };
  };
  hasil.onclick = e => {
    const tombol = e.target.closest('[data-detail-lembaga]');
    if (tombol) bukaDetailLembaga(bh.daftar[Number(tombol.dataset.detailLembaga)]);
  };
  cari.oninput = render; filter.onchange = render; render();
}
function kartuLayanan(templateDiketahuiKosong) {
  const kb = kartuBeranda();
  const wa = kb.whatsapp;
  const stJanji = statusLayananSatu('TATAP_MUKA');
  const stWa = statusLayananSatu('WHATSAPP');
  const templateAktif = aktifNilai(set_('SAKLAR_TEMPLATE','1')) && !templateDiketahuiKosong;
  const kartu = [
    { ikon:'kalender', aktif:stJanji.buka, utama:stJanji.buka, layanan:'janji',
      keadaan:stJanji.keadaan, kelasLencana:kelasLencanaStatus(stJanji),
      status:labelStatusLayanan(stJanji, kb.janji.badgeAktif, kb.janji.badgeTutup),
      judul:'Janji Temu Datang Langsung', jadwal:jadwalTatapMukaTampil(),
      teks:keteranganRingkasKartu(stJanji,
        'Pilih hari dan jam, lalu tunggu konfirmasi petugas.',
        'Pembuatan janji datang langsung sedang ditutup.',
        'Janji hari berikutnya tetap dapat dibuat.'),
      aksi:stJanji.aktifFitur ? '<a class="btn btn-hijau btn-kecil" href="#janji">Buat janji</a>' : '' },
    /* Card Konsultasi WhatsApp halaman Layanan: teks mengikuti
       pengaturan kartu; status jam WA sendiri, satu sumber yang sama
       dengan Beranda; jadwal WA tampil sebagai baris tersendiri;
       tombol tetap dapat dipakai selama saklar+nomor aktif. */
    { ikon:'chat', aktif:stWa.buka, layanan:'whatsapp',
      keadaan:stWa.keadaan, kelasLencana:kelasLencanaStatus(stWa),
      status:labelStatusLayanan(stWa, wa.badgeAktif, wa.badgeBelum),
      judul:wa.judul, jadwal:jadwalWaTampil(),
      teks:keteranganRingkasKartu(stWa, wa.keteranganAktif, wa.keteranganBelum,
        'Pesan tetap dapat dikirim.'),
      aksi:stWa.aktifFitur
        ? `<a class="btn btn-garis btn-kecil" href="${esc(tautanWA())}" target="_blank" rel="noopener" data-konsultasi="1">${ikon('chat')}${esc(wa.tombol)}</a>`
        : `<button class="btn btn-garis btn-kecil" type="button" disabled aria-disabled="true">${ikon('chat')}${esc(wa.tombol)}</button>` },
    { ikon:'dokumen', aktif:templateAktif, status:templateAktif ? 'Dibuka' : 'Belum tersedia',
      kelasLencana:templateAktif ? 'lencana-aktif' : '',
      judul:'Contoh Dokumen',
      jadwal:templateAktif ? 'Dapat diunduh kapan saja' : 'Tanyakan kepada petugas POSBAKUM',
      jadwalIkon:'unduh',
      teks:templateAktif ? 'Unduh contoh format dokumen tanpa mengisi data pribadi.'
        : 'Contoh format belum dapat diunduh di sini.',
      aksi:templateAktif ? '<a class="btn btn-garis btn-kecil" href="#template">Lihat dokumen</a>'
        : '<a class="tautan-aksi" href="#template" aria-label="Lihat keterangan Contoh Dokumen">Lihat keterangan →</a>' }
  ];
  return `<div class="layanan-tiga">${kartu.map(k => `
    <article class="kartu kartu-layanan ${k.utama ? 'utama' : k.aktif ? 'kartu-aktif' : 'kartu-belum'}"${k.layanan ? ` data-layanan="${k.layanan}" data-status-layanan="${k.keadaan}"` : ''}>
      <div class="kartu-atas"><span class="ikon-lengkung" aria-hidden="true">${ikon(k.ikon)}</span>
      <span class="lencana ${k.kelasLencana || ''}">${esc(k.status)}</span></div>
      <h3>${esc(k.judul)}</h3><p>${esc(k.teks)}</p>
      ${k.jadwal ? jadwalKartuHtml(k.jadwal, k.jadwalIkon) : ''}
      ${k.aksi ? `<div class="kartu-aksi">${k.aksi}</div>` : ''}
    </article>`).join('')}
  </div>`;
}
function blokSyarat() {
  /* Syarat & Petunjuk dari Pengaturan admin: petunjuk hanya tampil
     bila diisi DAN cara janjinya aktif, supaya tidak mengklaim
     layanan yang saklarnya mati. Satu fungsi untuk Beranda,
     Layanan, Informasi, dan Janji agar isinya konsisten. */
  const daftar = [['SYARAT_LAYANAN','Syarat layanan','status'],
    ['DOKUMEN_DIBAWA','Dokumen yang dibawa','dokumen'],
    ['BIAYA_LAYANAN','Biaya layanan','timbangan']];
  if (caraAktif('TATAP_MUKA'))
    daftar.push(['PETUNJUK_TATAP_MUKA','Petunjuk tatap muka','orang']);
  if (caraAktif('ONLINE'))
    daftar.push(['PETUNJUK_ONLINE','Petunjuk online','layar']);
  const isi = daftar.filter(([k]) => saringKlaimLayanan(set_(k)));
  if (!isi.length) return '';
  return `<section class="seksi seksi-syarat" aria-labelledby="judul-syarat"><div class="kepala-seksi"><p class="label-seksi">SYARAT DAN PERSIAPAN</p><h2 id="judul-syarat">Syarat dan Persiapan</h2></div><div class="kisi-syarat" data-jumlah="${isi.length}">
    ${isi.map(([k,l,i]) => `<div class="kartu panel-info kartu-syarat"><div class="syarat-kepala"><span class="syarat-ikon" aria-hidden="true">${ikon(i)}</span><h3>${l}</h3></div>${teksCMSHtml(saringKlaimLayanan(set_(k)))}</div>`).join('')}
  </div></section>`;
}
function blokKontak() {
  /* Kontak resmi memakai alamat/telepon/email yang sama dengan footer
     (menu Pengaturan Footer). URL peta lama yang tersimpan tetap
     dipakai selama http/https aman; kontrak footer tidak memuatnya. */
  const merek = footerAktif().merek;
  const baris = [];
  if (merek.alamat) baris.push(['pin', esc(merek.alamat).replace(/\n/g, '<br>')]);
  if (merek.telepon) baris.push(['telepon', teleponFooterSah(merek.telepon)
    ? `<a href="tel:${esc(merek.telepon.replace(/[^\d+]/g, ''))}">${esc(merek.telepon)}</a>` : esc(merek.telepon)]);
  if (merek.email) baris.push(['surel', emailFooterSah(merek.email)
    ? `<a href="mailto:${esc(merek.email)}">${esc(merek.email)}</a>` : esc(merek.email)]);
  const peta = urlLuarAman(set_('KONTAK_PETA_URL'));
  if (!baris.length && !peta) return '';
  return `<section class="seksi" aria-labelledby="judul-kontak"><div class="kepala-seksi"><p class="label-seksi">KONTAK RESMI</p><h2 id="judul-kontak">Kontak resmi</h2></div><div class="kartu panel-info">
    ${baris.map(([i,t]) => `<div class="kontak-baris">${ikon(i)}<span>${t}</span></div>`).join('')}
    ${peta ? `<a class="btn btn-garis" href="${esc(peta)}" target="_blank" rel="noopener noreferrer">${ikon('pin')}Lihat Lokasi di Peta</a>` : ''}
  </div></section>`;
}
function pasangTombolSimpan(id) {
  const bp = document.getElementById(id); if (!bp) return;
  const wadah = document.getElementById('wadah-pasang');
  if (S.promptPasang) { bp.hidden = false; if (wadah) wadah.hidden = false; bp.onclick = async () => {
    S.promptPasang.prompt(); const hasil = await S.promptPasang.userChoice; S.promptPasang = null; bp.hidden = true; if (wadah) wadah.hidden = true;
    if (hasil && hasil.outcome === 'accepted') toast('SIPANKUM sudah tersimpan di layar utama ponsel Anda.');
  }; }
}

/* Kejujuran isi CMS: kalimat yang mengklaim chat/WhatsApp/lewat internet
   tersedia disaring bila layanan itu sebenarnya belum dibuka (waSiap/online),
   agar halaman Informasi tidak bertentangan dengan beranda. Bila layanan
   aktif, isi petugas tampil apa adanya. */
function saringKlaimLayanan(teks) {
  const onlineAktif = statusLayananSatu('ONLINE').aktifFitur;
  const waAktif = statusLayananSatu('WHATSAPP').aktifFitur;
  return String(teks || '').split(/(?<=[.!?])\s+/).filter(kalimat => {
    const k = kalimat.toLowerCase();
    const klaim = /(tersedia|siap|dapat|bisa|hubungi|melayani|dibuka)/.test(k)
      && !/(belum|tidak|jangan)/.test(k);
    if (!klaim) return true;
    if (!waAktif && /(chat|whatsapp|\bwa\b|konsultasi)/.test(k)) return false;
    if (!onlineAktif && /(online|lewat internet|daring)/.test(k)) return false;
    return true;
  }).join(' ').trim();
}
/* Judul/label CMS: klaim ketersediaan yang tersaring habis diganti label
   netral, bukan ditampilkan apa adanya (temuan QA Tania v1.4.1 #1). */
const saringJudul = (teks, cadangan) => saringKlaimLayanan(teks || '') || cadangan;

/* Renderer teks CMS aman: daftar yang ditulis admin dengan awalan
   "- " atau "• " (termasuk menyambung sesudah titik dalam satu paragraf,
   seperti contoh layanan dan syarat POSBAKUM) ditampilkan sebagai baris
   kartu ringan berikon centang, bukan paragraf tanda hubung menyambung.
   Item hanya informasi, jadi bukan tombol/tautan aksi. Paragraf biasa
   tetap paragraf. Semua teks di-escape, CMS bukan HTML bebas. */
function teksCMSHtml(teks, kelas) {
  const bersih = String(teks || '').replace(/\r\n?/g, '\n').trim();
  if (!bersih) return '';
  const kelasWadah = 'teks-cms' + (kelas ? ' ' + kelas : '');
  const renderParagraf = isi => {
    const pola = /(^|\s)([-•])\s+/g;
    const penanda = [];
    let cocok;
    while ((cocok = pola.exec(isi)) !== null) {
      const awal = cocok.index + cocok[1].length;
      const sebelum = isi.slice(0, awal).trim();
      /* Penanda sah hanya di awal, sesudah baris baru, atau sesudah
         tanda akhir kalimat/titik dua; tanda hubung di tengah kalimat
         biasa tidak diubah menjadi daftar. */
      if (!sebelum || /[.!?:]$/.test(sebelum) || /\n\s*$/.test(isi.slice(0, awal)))
        penanda.push({ awal, isiMulai: pola.lastIndex });
    }
    if (!penanda.length)
      return `<p class="teks-isi">${esc(isi.trim())}</p>`;
    const pengantar = isi.slice(0, penanda[0].awal).trim();
    const item = penanda.map((tanda, i) => isi
      .slice(tanda.isiMulai, i + 1 < penanda.length ? penanda[i + 1].awal : isi.length)
      .replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
    if (!item.length) return `<p class="teks-isi">${esc(isi.trim())}</p>`;
    return `${pengantar ? `<p class="teks-isi">${esc(pengantar)}</p>` : ''}
      <ul class="daftar-cms">${item.map(isiItem => `<li class="daftar-cms-item"><span class="daftar-cms-ikon" aria-hidden="true">${ikon('centang')}</span><span class="daftar-cms-teks">${esc(isiItem)}</span></li>`).join('')}</ul>`;
  };
  return `<div class="${kelasWadah}">${bersih.split(/\n\s*\n/).map(renderParagraf).join('')}</div>`;
}

/* Kartu Jam Layanan: kartu keempat sejajar tiga kartu layanan, dua
   baris jelas — Datang langsung Senin–Kamis 08.00–11.00 WIB dan
   Konsultasi Via WhatsApp Senin–Kamis 08.00–16.00 WIB — tiap baris
   cukup label + hari/jam. Badge status kecil di dalam baris
   dihapus atas permintaan Raihan (v2.5.3): status cukup dibaca
   dari badge utama di atas card, tidak diulang "Tutup hari ini"
   tiga kali. Badge utama mengikuti gabungan kedua layanan agar
   tidak bertentangan: ada yang buka = Buka sekarang; keduanya
   belum tersedia = Belum tersedia; ada yang di luar jam = Di luar
   jam layanan; selain itu Tutup hari ini. Bila status dua layanan
   berbeda (mis. Senin 13.00 datang langsung di luar jam, WA buka
   sekarang) satu kalimat ringkas di bawah baris menyebut status
   masing-masing, dan buka berikutnya disebut layanannya agar
   tidak ambigu. Keterangan tutup/libur tampil sekali (kalimat
   generik yang sudah diwakili badge utama dan kalimat mirip
   berulang dibuang; nama libur + buka berikutnya dipertahankan
   satu kali). Tombol Lihat tanggal tutup tetap. */
function kartuJamLayanan(konfigJam) {
  const k = konfigJam || kartuBeranda().jam;
  if (k.tampil === false) return '';
  const stTm = statusLayananSatu('JAM');
  const stWa = statusLayananSatu('WHATSAPP');
  const baris = [
    { cara: 'TATAP_MUKA', label: 'Datang langsung', status: stTm,
      jadwal: jadwalTatapMukaTampil()
        || (stTm.jamHariIni ? 'Hari ini · ' + stTm.jamHariIni : '') },
    { cara: 'WHATSAPP', label: 'Konsultasi Via WhatsApp', status: stWa,
      jadwal: jadwalWaTampil()
        || (stWa.jamHariIni ? 'Hari ini · ' + stWa.jamHariIni : '') }
  ];
  const adaBuka = baris.some(b => b.status.buka);
  const semuaBelum = baris.every(b => b.status.keadaan === 'belum');
  const adaDiLuarJam = baris.some(b => b.status.keadaan === 'di-luar-jam');
  const badgeUtama = adaBuka ? 'Buka sekarang'
    : semuaBelum ? 'Belum tersedia'
    : adaDiLuarJam ? 'Di luar jam layanan' : 'Tutup hari ini';
  const kelasBadgeUtama = adaBuka ? 'lencana-aktif'
    : semuaBelum ? '' : 'lencana-tutup';
  const keadaanUtama = adaBuka ? 'buka' : semuaBelum ? 'belum'
    : adaDiLuarJam ? 'di-luar-jam' : 'tutup-hari-ini';
  /* Keterangan sekali: buang kalimat generik yang sudah dikatakan
     badge utama/jadwal tiap baris, satukan buka berikutnya tanpa
     jamnya (jam tiap layanan sudah ada di barisnya), dedupe
     sisanya. Status dua layanan berbeda dijelaskan satu kalimat
     ringkas (tanpa badge kecil berulang), dan buka berikutnya
     disebut layanannya agar jelas milik siapa. */
  const statusBeda = baris[0].status.keadaan !== baris[1].status.keadaan;
  const frasaKeadaan = keadaan => keadaan === 'buka' ? 'buka sekarang'
    : keadaan === 'di-luar-jam' ? 'di luar jam layanan'
    : keadaan === 'belum' ? 'belum tersedia' : 'tutup hari ini';
  const kalimatKet = statusBeda
    ? [baris.map(b => b.label + ' ' + frasaKeadaan(b.status.keadaan))
        .join('; ') + '.'] : [];
  for (const b of baris) {
    if (b.status.buka || b.status.keadaan === 'belum') continue;
    for (const kalimat of kalimatStatus(b.status.keterangan)) {
      if (/^(tidak ada jam layanan|hari ini bukan hari layanan|layanan tutup pada tanggal ini|jam layanan hari ini)/i
          .test(kalimat)) continue;
      const ringkas = kalimat
        .replace(/\s+pukul\s+[\d.]+\s*[–-]\s*[\d.]+\s*WIB\.?$/i, '.');
      kalimatKet.push(statusBeda && /^buka berikutnya/i.test(ringkas)
        ? b.label + ' ' + ringkas.charAt(0).toLowerCase() + ringkas.slice(1)
        : ringkas);
    }
  }
  if (k.keteranganTambahan) kalimatKet.push(k.keteranganTambahan);
  const keterangan = dedupeKeteranganStatus(kalimatKet.join(' '), keadaanUtama);
  const { liburTampil } = daftarPerubahanJadwal();
  return `<article class="sel-strip sel-jam-layanan" data-layanan="jam" data-status-layanan="${keadaanUtama}">
    <div class="kartu-atas"><span class="ikon-lengkung" aria-hidden="true">${ikon('jam')}</span>
    <span class="lencana ${kelasBadgeUtama}">${esc(badgeUtama)}</span></div>
    <h3 id="judul-jam-layanan">${esc(k.judul)}</h3>
    <div class="jam-dua-baris">${baris.map(b => `
      <div class="jam-baris-layanan" data-jam-cara="${b.cara}" data-status-layanan="${b.status.keadaan}">
        <span class="jam-baris-label">${esc(b.label)}</span>
        ${b.jadwal ? `<span class="jam-baris-jadwal">${esc(b.jadwal)}</span>` : ''}
      </div>`).join('')}
    </div>
    ${keterangan ? `<p class="jam-keterangan">${esc(keterangan)}</p>` : ''}
    ${liburTampil.length ? `<div class="sel-aksi">${rincianPerubahanJadwal(liburTampil, 'rincian-libur-kartu', k.tombol)}</div>` : ''}
  </article>`;
}
/* Strip empat kartu di bawah hero: tiga layanan utama dan Jam Layanan
   sejajar dalam satu baris desktop, tinggi rata. */
function stripLayanan(templateDiketahuiKosong) {
  const kb = kartuBeranda();
  const stJanji = statusLayananSatu('TATAP_MUKA');
  const stWa = statusLayananSatu('WHATSAPP');
  const templateAktif = aktifNilai(set_('SAKLAR_TEMPLATE', '1')) && !templateDiketahuiKosong;
  const sel = (ikonNama, aktif, lencana, judul, isi, aksi, kelasSel, layanan, status, jadwal, jadwalIkon) =>
    `<article class="sel-strip ${kelasSel || ''} ${aktif ? '' : 'sel-belum'}"${layanan ? ` data-layanan="${layanan}" data-status-layanan="${status.keadaan}"` : ''}>
    <div class="kartu-atas"><span class="ikon-lengkung" aria-hidden="true">${ikon(ikonNama)}</span>
    <span class="lencana ${status ? kelasLencanaStatus(status) : aktif ? 'lencana-aktif' : ''}">${esc(lencana)}</span></div>
    <h3>${esc(judul)}</h3><p>${esc(isi)}</p>
    ${jadwal ? jadwalKartuHtml(jadwal, jadwalIkon) : ''}
    ${aksi ? `<div class="sel-aksi">${aksi}</div>` : ''}</article>`;
  const kartu = [];
  if (kb.janji.tampil) kartu.push(sel('kalender', stJanji.buka,
    labelStatusLayanan(stJanji, kb.janji.badgeAktif, kb.janji.badgeTutup), kb.janji.judul,
    keteranganRingkasKartu(stJanji, kb.janji.keteranganAktif, kb.janji.keteranganTutup,
      'Janji hari berikutnya tetap dapat dibuat.'),
    `<div class="aksi-janji-status">${stJanji.aktifFitur ? `<a class="btn btn-hijau btn-kecil" href="#janji">${esc(kb.janji.tombol)}</a>` : ''}<a class="btn btn-garis btn-kecil btn-status-janji" href="#status">${esc(kb.janji.tombolKedua)}</a></div>`,
    stJanji.buka ? 'sel-utama' : '', 'janji', stJanji, jadwalTatapMukaTampil()));
  if (kb.whatsapp.tampil) kartu.push(sel('chat', stWa.buka,
    labelStatusLayanan(stWa, kb.whatsapp.badgeAktif, kb.whatsapp.badgeBelum), kb.whatsapp.judul,
    keteranganRingkasKartu(stWa, kb.whatsapp.keteranganAktif, kb.whatsapp.keteranganBelum,
      'Pesan tetap dapat dikirim.'),
    stWa.aktifFitur ? `<a class="btn btn-garis btn-kecil" href="${esc(tautanWA())}" target="_blank" rel="noopener" data-konsultasi="1">${ikon('chat')}${esc(kb.whatsapp.tombol)}</a>` : '',
    '', 'whatsapp', stWa, jadwalWaTampil()));
  if (kb.dokumen.tampil) kartu.push(sel('dokumen', templateAktif,
    templateAktif ? kb.dokumen.badgeAktif : kb.dokumen.badgeBelum, kb.dokumen.judul,
    templateAktif ? kb.dokumen.keteranganAktif : kb.dokumen.keteranganBelum,
    templateAktif ? `<a class="btn btn-garis btn-kecil" href="#template">${esc(kb.dokumen.tombol)}</a>`
      : `<a class="tautan-aksi" href="#template" aria-label="${esc(kb.dokumen.tombolBelum.replace(/\u2192/g, '').trim() + ' ' + kb.dokumen.judul)}">${esc(kb.dokumen.tombolBelum)}</a>`,
    '', '', null,
    templateAktif ? 'Dapat diunduh kapan saja' : 'Tanyakan kepada petugas POSBAKUM',
    'unduh'));
  if (kb.jam.tampil) kartu.push(kartuJamLayanan(kb.jam));
  if (!kartu.length) return '';
  return `<section class="strip-layanan strip-jumlah-${kartu.length}" aria-labelledby="judul-layanan-utama">
    <h2 class="sr-only" id="judul-layanan-utama">Layanan utama POSBAKUM</h2>
    ${kartu.join('')}
  </section>`;
}
async function layarBeranda(seq) {
  /* v2.5.7: beranda tidak menunggu jawaban GAS. Daftar dokumen dipakai
     dari cache bila ada; bila belum ada, kartu Contoh Dokumen tampil
     dengan keadaan bawaan lalu disegarkan diam-diam begitu data tiba. */
  const templateAktif = aktifNilai(set_('SAKLAR_TEMPLATE','1'));
  const daftarDokumen = templateAktif ? API.dariCache('publik.templateList', {}) : null;
  const templateKosong = daftarDokumen ? !(daftarDokumen.template || []).length : false;
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('beranda', `
    ${S.boot && S.boot._dariCache ? '<div class="wrap"><div class="info-kotak info-cache">Menampilkan informasi terakhir. Periksa lagi beberapa saat untuk informasi terbaru.</div></div>' : ''}
    <section class="hero hero-posbakum" aria-labelledby="judul-hero">
      <picture class="hero-gambar">
        <source media="(max-width: 900px)" srcset="./assets/hero-posbakum-mobile.webp?v=2.5.7">
        <img src="./assets/hero-posbakum.webp?v=2.5.7" alt="Petugas POSBAKUM sedang melayani konsultasi para pencari keadilan" fetchpriority="high" decoding="async">
      </picture>
      <div class="hero-gradasi" aria-hidden="true"></div>
      <div class="wrap hero-in">
        <div class="hero-teks">
          <p class="hero-lencana">${ikon('timbangan')}<span>POSBAKUM PTUN Palembang</span></p>
          <h1 id="judul-hero" tabindex="-1"><span class="hero-baris">Bantuan hukum,</span><span class="hero-baris">lebih mudah</span><em class="kata-emas hero-baris">dimulai dari sini.</em></h1>
          <p class="pengantar">SIPANKUM membantu Anda membuat janji temu dengan Pos Bantuan Hukum Pengadilan Tata Usaha Negara Palembang, berkonsultasi melalui WhatsApp, memeriksa status permohonan, dan menyiapkan contoh dokumen.</p>
        </div>
      </div>
    </section>
    <div class="wrap">${stripLayanan(templateKosong)}${kartuBantuanHukumLebar()}
    </div>
    <div class="pita-gading"><div class="wrap">${blokAlur()}</div></div>
    <div class="wrap">
    ${blokSyarat()}
    ${blokKontak()}
    </div>
`, { bleed: true });
  if (templateAktif && !daftarDokumen && API.siap()) {
    API.panggil('publik.templateList', {}).then(d => {
      if (d && ruteAktif(seq)) segarkanKarenaData('publik.templateList', {});
    }).catch(() => {});
  }
}
async function layarLayanan(seq) {
  /* v2.5.7: sama seperti beranda — pakai cache bila ada, jangan blokir
     render menunggu publik.templateList dari GAS. */
  const templateAktif = aktifNilai(set_('SAKLAR_TEMPLATE','1'));
  const daftarDokumen = templateAktif ? API.dariCache('publik.templateList', {}) : null;
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('layanan', `
    ${judulLayar('POSBAKUM PTUN PALEMBANG','Layanan Bantuan Hukum','Pos Bantuan Hukum (POSBAKUM) Pengadilan Tata Usaha Negara Palembang membantu masyarakat yang membutuhkan bantuan hukum. Layanan yang dapat dipakai sekarang adalah membuat janji temu datang langsung.')}
    <div class="wrap isi-halaman">
    <section class="seksi" aria-labelledby="judul-layanan2">
      <div class="kepala-seksi"><p class="label-seksi">LAYANAN POSBAKUM</p><h2 id="judul-layanan2">Pilih yang Anda butuhkan</h2>
      <p class="antar">Layanan yang dapat dipakai sekarang adalah membuat janji temu datang langsung. Layanan lain ditandai apa adanya bila belum tersedia.</p></div>
      ${kartuLayanan(daftarDokumen ? !(daftarDokumen.template || []).length : false)}
      ${kartuBantuanHukumLebar('h3')}</section>
    ${blokSyarat() || `<section class="seksi" aria-labelledby="judul-syarat2"><div class="kepala-seksi"><p class="label-seksi">SYARAT DAN BIAYA</p><h2 id="judul-syarat2">Syarat dan biaya</h2></div>
      <div class="kartu panel-info"><p>Syarat dan biaya belum diumumkan di aplikasi ini. Anda dapat menanyakannya kepada petugas saat janji temu.</p></div></section>`}
    ${blokAlur()}${blokKontak()}
    </div>
`, { bleed: true });
  if (templateAktif && !daftarDokumen && API.siap()) {
    API.panggil('publik.templateList', {}).then(d => {
      if (d && ruteAktif(seq)) segarkanKarenaData('publik.templateList', {});
    }).catch(() => {});
  }
}

/* ---------- Janji temu publik: wizard 3 langkah ---------- */
function tanggalPilihan() {
  const batas = Math.min(60, Math.max(1, +set_('BATAS_HARI_PEMESANAN','14') || 14));
  const wib = tanggalServerWIB();
  return Array.from({ length: batas + 1 }, (_, i) => {
    const d = new Date(wib.getFullYear(), wib.getMonth(), wib.getDate() + i);
    const iso = d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
    return { iso, hari: ['Min','Sen','Sel','Rab','Kam','Jum','Sab'][d.getDay()], hariPanjang: ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()],
      tgl: d.getDate(), bln: BULAN[d.getMonth()].slice(0,3), blnPanjang: BULAN[d.getMonth()], tahun: d.getFullYear(), hariKe: d.getDay() };
  });
}
/* Hari tutup hanya dari data boot: pengecualian TUTUP (SEMUA/cara ini) atau
   hari tanpa aturan untuk cara itu (bila aturan cara itu memang ada).
   Nama libur hanya dari KeteranganPublik; tidak mengarang di luar data. */
function infoTutupTanggal(iso, hariKe, cara) {
  const peng = ((S.boot && S.boot.pengecualianTerdekat) || [])
    .find(p => p.Tanggal === iso && p.Jenis === 'TUTUP' && (p.Cara === 'SEMUA' || p.Cara === cara));
  if (peng) return { tutup: true, label: peng.KeteranganPublik ? 'Tutup · ' + peng.KeteranganPublik : 'Tutup' };
  const aturan = ((S.boot && S.boot.aturanJadwal) || []).filter(r => r.Cara === cara);
  if (aturan.length) {
    const hariAturan = (hariKe + 6) % 7 + 1; // JS 0=Minggu -> Hari 1=Senin..7=Minggu
    if (!aturan.some(r => +r.Hari === hariAturan))
      return { tutup: true, label: (hariKe === 0 || hariKe === 6) ? 'Tutup · akhir pekan' : 'Tutup' };
  }
  return { tutup: false, label: 'Tersedia' };
}
function chipTanggalHtml(cara, terpilihIso) {
  return tanggalPilihan().map(t => {
    const info = infoTutupTanggal(t.iso, t.hariKe, cara);
    const terpilih = !info.tutup && t.iso === terpilihIso;
    const labelPanjang = t.hariPanjang + ', ' + t.tgl + ' ' + t.blnPanjang + ' ' + t.tahun + ' — ' + info.label;
    return `<button type="button" class="tgl${info.tutup ? ' tutup' : ''}" data-tgl="${t.iso}" aria-pressed="${terpilih}" aria-label="${esc(labelPanjang)}" ${info.tutup ? 'disabled' : ''}>
      <span class="tanda" aria-hidden="true">${info.tutup ? '✕' : terpilih ? '✓' : '○'}</span><small>${t.hari}</small><b>${t.tgl}</b><span>${t.bln}</span><small>${esc(info.label)}</small></button>`;
  }).join('');
}
async function ambilSlot(cara, tanggal, wadah, pilih, terpilihJam) {
  wadah.setAttribute('aria-busy', 'true');
  wadah.innerHTML = '<p class="catatan" role="status">Memeriksa jam yang tersedia…</p>';
  try {
    const d = await API.panggil('janji.slot', { cara, tanggal });
    const slots = d.slots || [];
    wadah.removeAttribute('aria-busy');
    if (!slots.length) {
      wadah.innerHTML = `<div class="info-kotak u-mt-0" >${esc(d.keterangan || 'Tidak ada jam yang dibuka pada hari ini. Silakan pilih hari layanan lain.')}</div>`;
      return { kosong: true };
    }
    const adaTersedia = slots.some(x => x.tersedia);
    wadah.innerHTML = `${d.keterangan ? `<p class="catatan u-mb-10px" >${esc(d.keterangan)}</p>` : ''}
      ${!adaTersedia ? '<p class="catatan u-mb-10px" >Semua jam pada hari ini sudah penuh. Silakan pilih hari layanan lain.</p>' : ''}
      <div class="slot-kisi" role="group" aria-label="Pilih jam">${slots.map(x => {
        const penuh = !x.tersedia && (+x.sisa || 0) <= 0;
        const label = x.tersedia ? 'Masih ada ' + esc(x.sisa) + ' tempat' : penuh ? 'Sudah penuh' : 'Tidak dibuka';
        const terpilih = x.tersedia && x.jamMulai === terpilihJam;
        return `<button type="button" class="slot${penuh ? ' penuh' : ''}" data-jam="${esc(x.jamMulai)}" aria-pressed="${terpilih}"
          aria-label="Pukul ${jamTampil(x.jamMulai)} WIB — ${label}" ${x.tersedia ? '' : 'disabled'}>
          <span class="tanda" aria-hidden="true">${x.tersedia ? (terpilih ? '✓' : '○') : penuh ? '✕' : '—'}</span>
          <span class="jam-slot">${jamTampil(x.jamMulai)} WIB</span><small>${label}</small></button>`;
      }).join('')}</div>`;
    $$('.slot', wadah).forEach(b => b.onclick = () => {
      $$('.slot', wadah).forEach(x => { x.setAttribute('aria-pressed','false');
        const t = x.querySelector('.tanda'); if (t && !x.disabled) t.textContent = '○'; });
      b.setAttribute('aria-pressed','true');
      const t = b.querySelector('.tanda'); if (t) t.textContent = '✓';
      pilih(b.dataset.jam);
    });
    return { kosong: false, adaTersedia };
  } catch (e) {
    wadah.removeAttribute('aria-busy');
    wadah.innerHTML = `<div class="galat" role="alert">Jam yang tersedia belum dapat dimuat. Periksa sambungan internet Anda, lalu coba lagi.</div>
      <div class="u-mt-10px"><button type="button" class="btn btn-garis btn-kecil" id="slot-ulang">Coba Lagi</button></div>`;
    const u = $('#slot-ulang', wadah);
    if (u) u.onclick = () => ambilSlot(cara, tanggal, wadah, pilih, terpilihJam);
    return { galat: true };
  }
}
/* Turnstile opsional form janji (v2.5.4): hanya bila setting
   publik TURNSTILE_SITE_KEY terisi (Site Key memang publik;
   Secret Key hanya di backend). Kosong = tidak ada skrip,
   tidak ada widget, payload janji.buat persis seperti
   sebelumnya. Skrip Cloudflare dimuat malas hanya di halaman
   janji; token dikirim sebagai turnstileToken dan direset
   sesudah kirim gagal maupun berhasil. */
const URL_TURNSTILE = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let turnstileJanji = null;
const siteKeyTurnstile = () => set_('TURNSTILE_SITE_KEY').trim();
function muatTurnstile() {
  if (window.turnstile && typeof window.turnstile.render === 'function')
    return Promise.resolve();
  if (turnstileJanji) return turnstileJanji;
  turnstileJanji = new Promise((selesai, gagal) => {
    const skrip = document.createElement('script');
    skrip.src = URL_TURNSTILE; skrip.async = true; skrip.defer = true;
    skrip.onload = () => (window.turnstile && typeof window.turnstile.render === 'function')
      ? selesai() : (turnstileJanji = null, skrip.remove(), gagal(new Error('Turnstile tidak tersedia')));
    skrip.onerror = () => { turnstileJanji = null; skrip.remove(); gagal(new Error('Turnstile gagal dimuat')); };
    document.head.appendChild(skrip);
  });
  return turnstileJanji;
}
function layarJanji(seq) {
  /* Cara tersedia = fitur aktif menurut status satu sumber (saklar +
     statusLayanan server). Tutup hari ini/di luar jam TIDAK menutup
     formulir: janji hari layanan berikutnya tetap dapat dibuat. */
  const caraTersedia = ['TATAP_MUKA','ONLINE']
    .filter(c => statusLayananSatu(c).aktifFitur);
  if (!caraTersedia.length) {
    const stJanji = statusLayananSatu('TATAP_MUKA');
    const kb = kartuBeranda();
    const label = labelStatusLayanan(stJanji, kb.janji.badgeAktif, kb.janji.badgeTutup);
    if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('janji', judulLayar('POSBAKUM PTUN PALEMBANG','Buat Janji Temu', '', 'band-ringkas')
      + '<div class="wrap isi-halaman"><div class="overlap-atas">'
      + kosongKotak('Pembuatan janji temu sedang ditutup',
        (stJanji.keterangan ? stJanji.keterangan + ' ' : '')
          + 'Silakan periksa kembali pada jam layanan.',
        `<div data-layanan="janji" data-status-layanan="${stJanji.keadaan}"><span class="pil ${kelasPilStatus(stJanji)}">${esc(label)}</span></div>`
          + '<div class="u-mt-12px"><a class="btn btn-garis" href="#beranda">Kembali ke Beranda</a></div>')
      + '</div>' + blokKontak() + '</div>', { bleed: true });
    return;
  }
  const J = { cara: caraTersedia[0], tanggal: '', jamMulai: '', mulaiIsi: Date.now(), langkah: 1, slotMemuat: false, turnstileToken: '', turnstileWidget: null };
  const kategori = (S.boot.kategoriKebutuhan || []);
  const namaLangkah = ['Pilih waktu','Isi data','Periksa & kirim'];
  /* Hanya cara yang aktif ditampilkan ke publik: cara yang belum dibuka
     (mis. lewat internet) tidak ditampilkan sebagai baris nonaktif.
     Kemampuan janji online tetap utuh — bila saklarnya dibuka petugas,
     barisnya tampil lagi dan dapat dipilih seperti biasa. */
  const kartuCara = c => {
    const nama = c === 'TATAP_MUKA' ? 'Datang langsung ke POSBAKUM' : 'Lewat internet';
    const st = statusLayananSatu(c);
    const kb = kartuBeranda();
    const label = labelStatusLayanan(st,
      c === 'TATAP_MUKA' ? kb.janji.badgeAktif : 'Dibuka', kb.janji.badgeTutup);
    /* Keterangan pilihan cara fokus jadwal/status; petunjuk admin
       tampil sekali di blok Syarat dan Persiapan halaman ini. */
    const ketJadwal = jamAturan(c)
      || (c === 'ONLINE' ? 'Dilayani dari jarak jauh sesuai petunjuk petugas.' : 'Datang langsung ke POSBAKUM.');
    const ket = st.buka ? ketJadwal
      : [st.keterangan, 'Janji untuk hari layanan berikutnya tetap dapat dibuat.']
        .filter(Boolean).join(' ');
    return `<label class="pilih" data-layanan="janji-${c === 'TATAP_MUKA' ? 'tatap-muka' : 'online'}" data-status-layanan="${st.keadaan}"><input type="radio" name="cara" value="${c}" ${J.cara===c?'checked':''}>
      <span class="kotak"><span class="radio-tanda" aria-hidden="true"></span>
      <span><b>${nama}</b><small>${esc(ket)}</small></span>
      <span class="pil ${kelasPilStatus(st)}">${esc(label)}</span></span></label>`;
  };
  const syaratJanji = blokSyarat();
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('janji', `
    ${judulLayar('POSBAKUM PTUN PALEMBANG','Buat Janji Temu','Pilih cara bertemu, hari, dan jam yang tersedia, lalu isi nama dan nomor WhatsApp. Janji berstatus menunggu konfirmasi petugas. Simpan kode permohonan Anda.', 'band-ringkas')}
    <div class="wrap isi-halaman">
    ${syaratJanji}
    <div class="kemajuan${syaratJanji ? '' : ' overlap-atas'}" aria-label="Kemajuan pengisian">
      <p><strong id="teks-langkah">Langkah 1 dari 3 — Pilih waktu</strong></p>
      <ol class="segmen">${namaLangkah.map((n,i) => `<li class="${i===0?'aktif':''}" ${i===0?'aria-current="step"':''}><span aria-hidden="true">${i+1}</span>${n}</li>`).join('')}</ol>
    </div>
    <div class="janji-kisi">
    <form class="form-janji" id="form-janji" novalidate>
      <div class="panel-langkah" data-panel="1">
        <fieldset class="blok-form kartu-langkah-janji" id="blok-cara" aria-describedby="galat-cara">
          <legend class="sr-saja">Pilih cara bertemu</legend>
          <h2 class="judul-blok" id="judul-langkah-1" tabindex="-1"><span class="langkah-nomor" aria-hidden="true">1</span> Pilih cara bertemu</h2>
          <div class="pilihan-cara">${caraTersedia.map(kartuCara).join('')}</div>
          <div id="galat-cara"></div>
        </fieldset>
        <fieldset class="blok-form kartu-langkah-janji u-mt-20px" id="blok-tanggal"  aria-describedby="bantuan-tanggal galat-tanggal">
          <legend class="sr-saja">Pilih hari</legend>
          <h2 class="judul-blok"><span class="langkah-nomor" aria-hidden="true">2</span> Pilih hari</h2>
          <p class="bantuan" id="bantuan-tanggal">Hari tutup ditandai kata “Tutup” dan tidak dapat dipilih. Pemesanan dibuka ${esc(set_('BATAS_HARI_PEMESANAN','14'))} hari ke depan.</p>
          <div class="tanggal-deret" id="deret-tanggal" role="group" aria-label="Pilih hari">${chipTanggalHtml(J.cara, '')}</div>
          <div id="galat-tanggal"></div>
        </fieldset>
        <fieldset class="blok-form kartu-langkah-janji u-mt-20px" id="blok-jam"  aria-describedby="bantuan-jam galat-jam">
          <legend class="sr-saja">Pilih jam</legend>
          <h2 class="judul-blok"><span class="langkah-nomor" aria-hidden="true">3</span> Pilih jam</h2>
          <p class="bantuan" id="bantuan-jam">Jam yang tersedia, sudah penuh, dan tidak dibuka dibedakan dengan kata dan tanda, bukan warna saja. Jam belum terkunci sampai permohonan terkirim.</p>
          <div id="wadah-slot" aria-live="polite"><p class="catatan">Pilih hari terlebih dahulu untuk melihat jam yang tersedia.</p></div>
          <div id="galat-jam"></div>
        </fieldset>
      </div>
      <div class="panel-langkah" data-panel="2" hidden>
        <div class="blok-form">
          <h2 class="judul-blok" id="judul-langkah-2" tabindex="-1">Isi data Anda</h2>
          <p class="bantuan u-mb-16px" >Isian bertanda * wajib diisi.</p>
          <div class="field"><label for="j-nama">Nama Anda *</label>
            <input id="j-nama" autocomplete="name" maxlength="100" aria-describedby="bantuan-nama galat-nama">
            <p class="bantuan" id="bantuan-nama">Tulis nama Anda. Jangan menulis NIK.</p><div id="galat-nama"></div></div>
          <div class="field"><label for="j-wa">Nomor WhatsApp *</label>
            <input id="j-wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" maxlength="20" aria-describedby="bantuan-wa galat-wa">
            <p class="bantuan" id="bantuan-wa">Empat digit terakhir nomor ini dipakai untuk melihat status janji.</p><div id="galat-wa"></div></div>
          <div class="field"><label for="j-kategori">Keperluan Anda *</label>
            <select id="j-kategori" aria-describedby="bantuan-kategori galat-kategori"><option value="">— Pilih keperluan —</option>
            ${kategori.map(k => `<option value="${esc(k.KategoriID)}">${esc(saringJudul(k.Nama, 'Keperluan lain'))}</option>`).join('')}</select>
            <p class="bantuan" id="bantuan-kategori">Pilih yang paling dekat dengan keperluan Anda.</p>
            ${kategori.length ? '' : '<p class="galat" role="alert">Pilihan keperluan belum tersedia. Permohonan belum dapat dikirim. Silakan periksa kembali pada jam layanan.</p>'}
            <div id="galat-kategori"></div></div>
          <div class="field"><label for="j-ringkasan">Ceritakan singkat keperluan Anda <span class="opsional">(boleh kosong)</span></label>
            <textarea id="j-ringkasan" maxlength="500" placeholder="Contoh: saya ingin bertanya tentang langkah awal." aria-describedby="bantuan-ringkasan"></textarea>
            <p class="bantuan" id="bantuan-ringkasan">Jangan menulis NIK, kata sandi, atau rincian perkara yang sensitif.</p></div>
          <input class="honeypot" id="j-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
          <label class="setuju" id="label-setuju"><input type="checkbox" id="j-setuju" aria-describedby="galat-setuju">
            <span>${esc(set_('TEKS_PERSETUJUAN','Saya menyetujui data pada formulir ini dipakai hanya untuk memproses permohonan janji temu ini.'))}</span></label>
          <div id="galat-setuju"></div>
        </div>
      </div>
      <div class="panel-langkah" data-panel="3" hidden>
        <div class="blok-form">
          <h2 class="judul-blok" id="judul-langkah-3" tabindex="-1">Periksa sebelum mengirim</h2>
          <p>Periksa dulu sebelum mengirim. Pastikan nomor WhatsApp benar, karena empat digit terakhirnya dipakai untuk melihat status janji.</p>
          <div id="periksa-isi" class="u-mt-16px"></div>
          <div class="deret u-mt-14px" >
            <button type="button" class="btn btn-garis btn-kecil" id="ubah-waktu">Ubah cara, hari, dan jam</button>
            <button type="button" class="btn btn-garis btn-kecil" id="ubah-data">Ubah data Anda</button>
          </div>
          ${siteKeyTurnstile() ? `<div class="turnstile-blok" id="blok-turnstile">
            <p class="turnstile-judul" id="judul-turnstile">Pemeriksaan keamanan</p>
            <p class="bantuan" id="bantuan-turnstile">Selesaikan pemeriksaan singkat ini sebelum mengirim, agar permohonan tidak disalahgunakan robot. Pemeriksaan ini tidak meminta kata sandi.</p>
            <div class="turnstile-wadah" id="turnstile-wadah" role="group" aria-labelledby="judul-turnstile" aria-describedby="bantuan-turnstile status-turnstile" tabindex="-1"></div>
            <p class="bantuan" id="status-turnstile" role="status" aria-live="polite">Menyiapkan pemeriksaan keamanan…</p>
            <div id="galat-turnstile"></div>
          </div>` : ''}
          <div id="janji-galat"></div>
          <p class="bantuan u-mt-14px" >Sesudah terkirim, Anda menerima kode permohonan. Simpan kode itu dan jangan dibagikan kepada orang lain.</p>
        </div>
      </div>
    </form>
    <aside class="ringkasan" aria-labelledby="judul-ringkasan">
      <h2 id="judul-ringkasan">Ringkasan pilihan</h2>
      <p class="kalimat-ringkasan" id="kalimat-ringkasan"></p>
      <dl class="daftar-ringkasan">
        <div><dt>Cara bertemu</dt><dd id="r-cara"></dd></div>
        <div><dt>Hari</dt><dd id="r-tanggal">Belum dipilih</dd></div>
        <div><dt>Jam</dt><dd id="r-jam">Belum dipilih</dd></div>
        <div><dt>Nama</dt><dd id="r-nama">—</dd></div>
        <div><dt>Keperluan</dt><dd id="r-kategori">—</dd></div>
        <div><dt>Status awal</dt><dd>Menunggu diperiksa petugas — belum terkonfirmasi</dd></div>
      </dl>
      <p class="catatan">Jam belum terkunci sampai permohonan terkirim.</p>
    </aside>
    </div>
    <p class="alasan-lanjut" id="alasan-lanjut" aria-live="polite"></p>
    <div class="bilah-tindakan">
      <button type="button" class="btn btn-garis" id="btn-kembali" hidden>Kembali ke pilih waktu</button>
      <button type="button" class="btn btn-hijau" id="btn-lanjut">Lanjut isi data</button>
      <button type="button" class="btn btn-hijau" id="j-kirim" data-label-proses="Mengirim permohonan…" hidden>${ikon('kalender')}Kirim Permohonan Janji</button>
    </div>
    </div>`, { bleed: true });
  const $id = id => document.getElementById(id);
  const caraKalimat = () => J.cara === 'TATAP_MUKA' ? 'datang langsung' : 'lewat internet';
  function segarkanRingkasan() {
    const nama = $id('j-nama').value.trim();
    const katEl = $id('j-kategori');
    const katNama = katEl.value ? katEl.options[katEl.selectedIndex].textContent : '—';
    $id('r-cara').textContent = ambilPeta(CARA_LABEL, J.cara);
    $id('r-tanggal').textContent = J.tanggal ? tglTampil(J.tanggal) : 'Belum dipilih';
    $id('r-jam').textContent = J.jamMulai ? String(J.jamMulai).replace(':','.') + ' WIB' : 'Belum dipilih';
    $id('r-nama').textContent = nama || '—';
    $id('r-kategori').textContent = katNama;
    $id('kalimat-ringkasan').innerHTML = (J.tanggal && J.jamMulai)
      ? `Anda memilih <strong>${caraKalimat()}</strong> pada <strong>${tglTampil(J.tanggal)}</strong> pukul <strong>${String(J.jamMulai).replace(':','.') } WIB</strong>. Permohonan akan diperiksa petugas terlebih dahulu.`
      : 'Pilih cara bertemu, hari, dan jam yang tersedia. Permohonan akan diperiksa petugas terlebih dahulu.';
    $id('periksa-isi').innerHTML = `<p class="kalimat-ringkasan">${$id('kalimat-ringkasan').innerHTML}</p>
      <dl class="daftar-ringkasan">
        <div><dt>Cara bertemu</dt><dd>${esc(ambilPeta(CARA_LABEL, J.cara))}</dd></div>
        <div><dt>Hari</dt><dd>${J.tanggal ? tglTampil(J.tanggal) : 'Belum dipilih'}</dd></div>
        <div><dt>Jam</dt><dd>${J.jamMulai ? String(J.jamMulai).replace(':','.') + ' WIB' : 'Belum dipilih'}</dd></div>
        <div><dt>Nama</dt><dd>${esc(nama || '—')}</dd></div>
        <div><dt>Nomor WhatsApp</dt><dd>${esc($id('j-wa').value.trim() || '—')}</dd></div>
        <div><dt>Keperluan</dt><dd>${esc(katNama)}</dd></div>
        <div><dt>Status awal</dt><dd>Menunggu diperiksa petugas — belum terkonfirmasi</dd></div>
      </dl>`;
  }
  function alasan() {
    const a = $id('alasan-lanjut');
    if (J.langkah === 1) a.textContent = J.slotMemuat ? 'Memeriksa jam yang tersedia…'
      : (J.tanggal && J.jamMulai) ? 'Hari dan jam sudah dipilih. Tekan “Lanjut isi data”.'
      : 'Pilih hari dan jam yang tersedia untuk melanjutkan.';
    else if (J.langkah === 2) a.textContent = 'Isian Anda tidak hilang bila Anda kembali.';
    else a.textContent = 'Periksa ringkasan di atas. Bila sudah benar, tekan “Kirim Permohonan Janji”.';
  }
  function gambarLangkah(fokus) {
    $$('.panel-langkah').forEach(p => { p.hidden = +p.dataset.panel !== J.langkah; });
    $$('.segmen li').forEach((li, i) => {
      li.classList.toggle('aktif', i < J.langkah);
      if (i === J.langkah - 1) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    $id('teks-langkah').textContent = 'Langkah ' + J.langkah + ' dari 3 — ' + namaLangkah[J.langkah - 1];
    const kembali = $id('btn-kembali'), lanjut = $id('btn-lanjut'), kirim = $id('j-kirim');
    kembali.hidden = J.langkah === 1;
    kembali.textContent = J.langkah === 3 ? 'Kembali ke isi data' : 'Kembali ke pilih waktu';
    lanjut.hidden = J.langkah === 3;
    lanjut.textContent = J.langkah === 1 ? 'Lanjut isi data' : 'Lanjut periksa';
    kirim.hidden = J.langkah !== 3;
    const kisi = document.querySelector('.janji-kisi');
    if (kisi) kisi.classList.toggle('langkah-3', J.langkah === 3);
    segarkanRingkasan(); alasan();
    if (fokus) {
      const judul = $id('judul-langkah-' + J.langkah);
      if (judul) { if (!judul.hasAttribute('tabindex')) judul.setAttribute('tabindex', '-1'); judul.focus({ preventScroll: true }); }
      gulirKeAtas();
    }
  }
  function tandaiGalat(idField, idGalat, pesan) {
    const f = $id(idField), g = $id(idGalat);
    if (pesan) { if (f) f.setAttribute('aria-invalid', 'true'); g.innerHTML = `<p class="galat" role="alert">${esc(pesan)}</p>`; }
    else { if (f) f.removeAttribute('aria-invalid'); g.innerHTML = ''; }
    return !pesan;
  }
  async function segarkanSlot() {
    J.jamMulai = ''; segarkanRingkasan(); alasan();
    if (!J.tanggal) { $id('wadah-slot').innerHTML = '<p class="catatan">Pilih hari terlebih dahulu untuk melihat jam yang tersedia.</p>'; return; }
    J.slotMemuat = true; alasan();
    await ambilSlot(J.cara, J.tanggal, $id('wadah-slot'), j => {
      J.jamMulai = j; tandaiGalat(null, 'galat-jam', ''); segarkanRingkasan(); alasan();
    });
    J.slotMemuat = false; alasan();
  }
  function pasangTanggal() {
    $$('#deret-tanggal .tgl').forEach(b => b.onclick = () => {
      if (b.disabled) return;
      $$('#deret-tanggal .tgl').forEach(x => { x.setAttribute('aria-pressed','false');
        const t = x.querySelector('.tanda'); if (t && !x.disabled) t.textContent = '○'; });
      b.setAttribute('aria-pressed','true');
      const t = b.querySelector('.tanda'); if (t) t.textContent = '✓';
      J.tanggal = b.dataset.tgl; tandaiGalat(null, 'galat-tanggal', '');
      segarkanRingkasan(); segarkanSlot();
    });
  }
  $$('input[name=cara]').forEach(r => r.onchange = () => {
    if (!r.checked) return;
    J.cara = r.value; tandaiGalat(null, 'galat-cara', '');
    $id('deret-tanggal').innerHTML = chipTanggalHtml(J.cara, J.tanggal);
    pasangTanggal();
    const terpilih = $('#deret-tanggal .tgl[aria-pressed="true"]');
    if (J.tanggal && !terpilih) {
      J.tanggal = ''; J.jamMulai = '';
      $id('wadah-slot').innerHTML = '<p class="catatan">Pilih hari terlebih dahulu untuk melihat jam yang tersedia.</p>';
      segarkanRingkasan(); alasan();
    } else if (J.tanggal) segarkanSlot();
    else { segarkanRingkasan(); alasan(); }
  });
  pasangTanggal();
  ['j-nama','j-wa','j-kategori','j-ringkasan'].forEach(id => {
    $id(id).addEventListener('input', () => { segarkanRingkasan(); });
    $id(id).addEventListener('change', () => { segarkanRingkasan(); });
  });
  $id('j-nama').addEventListener('input', e => { if (e.target.value.trim()) tandaiGalat('j-nama','galat-nama',''); });
  $id('j-wa').addEventListener('input', e => { if (e.target.value.replace(/\D/g,'').length >= 9) tandaiGalat('j-wa','galat-wa',''); });
  $id('j-kategori').addEventListener('change', e => { if (e.target.value) tandaiGalat('j-kategori','galat-kategori',''); });
  $id('j-setuju').addEventListener('change', e => {
    if (e.target.checked) { tandaiGalat('j-setuju','galat-setuju',''); $id('label-setuju').removeAttribute('aria-invalid'); }
  });
  function validasiLangkah1() {
    const masalah = [];
    if (!J.cara) masalah.push(['galat-cara', 'Pilih cara bertemu terlebih dahulu.', $('#blok-cara')]);
    else tandaiGalat(null, 'galat-cara', '');
    if (!J.tanggal) masalah.push(['galat-tanggal', 'Pilih hari terlebih dahulu.', $('#deret-tanggal .tgl:not([disabled])') || $('#blok-tanggal')]);
    else tandaiGalat(null, 'galat-tanggal', '');
    if (J.tanggal && !J.jamMulai) masalah.push(['galat-jam', J.slotMemuat ? 'Memeriksa jam yang tersedia…' : 'Pilih jam yang tersedia terlebih dahulu.', $('#wadah-slot .slot:not([disabled])') || $('#blok-jam')]);
    else if (J.jamMulai) tandaiGalat(null, 'galat-jam', '');
    masalah.forEach(([g, pesan]) => tandaiGalat(null, g, pesan));
    if (masalah.length) {
      $id('alasan-lanjut').textContent = 'Masih ada isian yang perlu diperbaiki: ' + masalah.map(m => m[1].replace(/\.$/,'').toLowerCase()).join(', ') + '.';
      const f = masalah[0][2]; if (f) f.focus();
      return false;
    }
    return true;
  }
  function validasiLangkah2() {
    const nama = $id('j-nama').value.trim(), wa = $id('j-wa').value.trim();
    const hasil = [
      tandaiGalat('j-nama', 'galat-nama', nama ? '' : 'Nama Anda belum diisi. Tulis nama Anda.'),
      tandaiGalat('j-wa', 'galat-wa', !wa ? 'Nomor WhatsApp belum diisi. Tulis nomor WhatsApp Anda.'
        : wa.replace(/\D/g,'').length < 9 ? 'Nomor WhatsApp belum lengkap. Periksa kembali nomor Anda.' : ''),
      tandaiGalat('j-kategori', 'galat-kategori', $id('j-kategori').value ? '' : 'Keperluan Anda belum dipilih. Pilih salah satu keperluan.'),
      tandaiGalat('j-setuju', 'galat-setuju', $id('j-setuju').checked ? '' : 'Persetujuan belum dicentang. Centang persetujuan untuk melanjutkan.')
    ];
    $id('label-setuju').toggleAttribute('aria-invalid', !$id('j-setuju').checked);
    if (!$id('j-setuju').checked) $id('label-setuju').setAttribute('aria-invalid', 'true');
    const idx = hasil.indexOf(false);
    if (idx >= 0) {
      $id('alasan-lanjut').textContent = 'Perbaiki isian yang ditandai, lalu tekan “Lanjut periksa”. Isian Anda tidak hilang bila Anda kembali.';
      $id(['j-nama','j-wa','j-kategori','j-setuju'][idx]).focus();
      return false;
    }
    return true;
  }
  /* Widget Turnstile: tampil normal di dalam kartu langkah 3
     (tidak melayang), tema mengikuti tema aplikasi, bahasa
     Indonesia. Token hanya di memori formulir ini. */
  function statusTurnstile(teks) {
    const el = $id('status-turnstile');
    if (el) el.textContent = teks;
  }
  function resetTurnstile() {
    J.turnstileToken = '';
    if (J.turnstileWidget != null && window.turnstile
        && typeof window.turnstile.reset === 'function') {
      try { window.turnstile.reset(J.turnstileWidget); } catch (e) {}
    }
    if (siteKeyTurnstile())
      statusTurnstile('Selesaikan pemeriksaan keamanan untuk mengirim permohonan.');
  }
  async function pasangTurnstile() {
    const siteKey = siteKeyTurnstile();
    const wadah = $id('turnstile-wadah');
    if (!siteKey || !wadah) return;
    try {
      await muatTurnstile();
      if (!wadah.isConnected || J.turnstileWidget != null) return;
      J.turnstileWidget = window.turnstile.render(wadah, {
        sitekey: siteKey,
        theme: temaAktif() === 'gelap' ? 'dark' : 'light',
        language: 'id',
        callback: token => {
          J.turnstileToken = String(token || '');
          tandaiGalat(null, 'galat-turnstile', '');
          statusTurnstile('Pemeriksaan keamanan selesai. Anda dapat mengirim permohonan.');
        },
        'expired-callback': () => {
          J.turnstileToken = '';
          statusTurnstile('Pemeriksaan keamanan kedaluwarsa. Selesaikan pemeriksaan sekali lagi.');
        },
        'error-callback': () => {
          J.turnstileToken = '';
          statusTurnstile('Pemeriksaan keamanan belum dapat diselesaikan. Periksa sambungan internet Anda, lalu coba lagi.');
        }
      });
      statusTurnstile('Selesaikan pemeriksaan keamanan untuk mengirim permohonan.');
    } catch (e) {
      if (!wadah.isConnected) return;
      statusTurnstile('Pemeriksaan keamanan belum dapat dimuat. Periksa sambungan internet Anda.');
      wadah.innerHTML = '<button type="button" class="btn btn-garis btn-kecil" id="turnstile-coba-lagi">Muat ulang pemeriksaan keamanan</button>';
      const coba = $id('turnstile-coba-lagi');
      if (coba) coba.onclick = () => { wadah.innerHTML = ''; pasangTurnstile(); };
    }
  }
  $id('btn-lanjut').onclick = () => {
    if (J.langkah === 1 && !validasiLangkah1()) return;
    if (J.langkah === 2 && !validasiLangkah2()) return;
    if (J.langkah < 3) { J.langkah++; gambarLangkah(true); }
  };
  $id('btn-kembali').onclick = () => { if (J.langkah > 1) { J.langkah--; gambarLangkah(true); } };
  $id('ubah-waktu').onclick = () => { J.langkah = 1; gambarLangkah(true); };
  $id('ubah-data').onclick = () => { J.langkah = 2; gambarLangkah(true); };
  $id('form-janji').onsubmit = e => { e.preventDefault(); $id(J.langkah === 3 ? 'j-kirim' : 'btn-lanjut').click(); };
  $id('j-kirim').onclick = async () => {
    if (!validasiLangkah1()) { J.langkah = 1; gambarLangkah(false); validasiLangkah1(); return; }
    if (!validasiLangkah2()) { J.langkah = 2; gambarLangkah(false); validasiLangkah2(); return; }
    if (siteKeyTurnstile() && !J.turnstileToken) {
      tandaiGalat(null, 'galat-turnstile',
        'Pemeriksaan keamanan belum selesai. Selesaikan pemeriksaan keamanan di atas, lalu tekan Kirim Permohonan Janji lagi.');
      const wadahTs = $id('turnstile-wadah');
      if (wadahTs) wadahTs.focus({ preventScroll: false });
      return;
    }
    $id('janji-galat').innerHTML = '';
    try {
      const muatanJanji = {
        nama: $id('j-nama').value.trim(), noWA: $id('j-wa').value.trim(), cara: J.cara,
        kategoriId: $id('j-kategori').value, tanggal: J.tanggal, jamMulai: J.jamMulai,
        ringkasan: $id('j-ringkasan').value.trim(), persetujuan: true,
        versiPersetujuan: set_('VERSI_PERSETUJUAN','1'),
        honeypot: $id('j-honeypot').value, mulaiIsi: J.mulaiIsi };
      if (siteKeyTurnstile()) muatanJanji.turnstileToken = J.turnstileToken;
      const d = await sibuk($id('j-kirim'), () => API.panggil('janji.buat', muatanJanji));
      resetTurnstile(); // token sekali pakai: reset juga sesudah berhasil
      document.body.dataset.rute = 'janji-sukses';
      if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('janji', `
        <div class="kartu sukses u-max-width-640px-margin-26px-auto-0" >
          <div class="centang" aria-hidden="true">${ikon('centang')}</div>
          <h1 tabindex="-1" class="u-font-size-28px">Permohonan Diterima</h1>
          <p class="catatan u-mt-10px" >Permohonan janji temu Anda sudah diterima dan menunggu diperiksa petugas. Janji belum terkonfirmasi.</p>
          <p class="u-mt-18px"><strong>Kode permohonan Anda</strong></p>
          <div class="kode-besar" id="kode-janji">${esc(d.kode)}</div>
          <button class="btn btn-garis" id="btn-salin">${ikon('salin')}Salin Kode Permohonan</button>
          <p class="catatan u-mt-10px" id="hasil-salin" aria-live="polite" ></p>
          <p class="catatan">Simpan kode ini. Kode dan empat digit terakhir nomor WhatsApp Anda dipakai untuk melihat status janji. Jangan bagikan kode ini kepada orang lain.</p>
          <dl class="rincian u-text-align-left-mt-22px" >
            <dt>Status</dt><dd>${pilStatus(d.status)}</dd>
            <dt>Cara bertemu</dt><dd>${esc(ambilPeta(CARA_LABEL, d.cara) || d.cara)}</dd>
            <dt>Hari</dt><dd>${tglTampil(d.tanggal)}</dd>
            <dt>Jam</dt><dd>${jamTampil(d.jamMulai)}${d.jamSelesai ? '–' + jamTampil(d.jamSelesai) : ''} WIB</dd>
          </dl>
          <div class="deret u-justify-content-center-mt-22px" >
            <a class="btn btn-hijau" href="#status">Lihat Status Janji</a><a class="btn btn-garis" href="#beranda">Kembali ke Beranda</a></div>
        </div>`);
      document.title = 'Permohonan Diterima — SIPANKUM';
      const h = $('#app h1'); if (h) h.focus({ preventScroll: true });
      gulirKeAtas();
      $('#btn-salin').onclick = async () => {
        try { await navigator.clipboard.writeText(d.kode);
          $('#hasil-salin').textContent = 'Kode permohonan tersalin.'; toast('Kode permohonan tersalin.'); }
        catch (err) { $('#hasil-salin').textContent = 'Kode belum dapat disalin otomatis. Catat kode yang tampil di layar ini.';
          toast('Kode belum dapat disalin otomatis. Catat kode yang tampil di layar ini.', true); }
      };
    } catch (err) {
      resetTurnstile(); // token sekali pakai: wajib pemeriksaan baru
      if (err.code === 'SLOT_PENUH' || err.code === 'SLOT_TIDAK_TERSEDIA') {
        const jamLama = String(J.jamMulai).replace(':','.');
        J.langkah = 1; gambarLangkah(true);
        tandaiGalat(null, 'galat-jam', 'Jam ' + jamLama + ' WIB sudah penuh. Silakan pilih jam atau hari lain.');
        $id('alasan-lanjut').textContent = 'Jam ' + jamLama + ' WIB sudah penuh. Silakan pilih jam atau hari lain. Isian data Anda tetap tersimpan.';
        await segarkanSlot();
        tandaiGalat(null, 'galat-jam', 'Jam ' + jamLama + ' WIB sudah penuh. Silakan pilih jam atau hari lain.');
      } else if (err.code === 'VALIDATION' && err.fields && typeof err.fields === 'object') {
        const peta = { nama: ['j-nama','galat-nama',2], noWA: ['j-wa','galat-wa',2],
          kategoriId: ['j-kategori','galat-kategori',2], persetujuan: ['j-setuju','galat-setuju',2],
          turnstileToken: [null,'galat-turnstile',3] };
        const kunci = Object.keys(err.fields).find(k => peta[k]);
        if (kunci) {
          J.langkah = peta[kunci][2]; gambarLangkah(false);
          tandaiGalat(peta[kunci][0], peta[kunci][1], kunci === 'turnstileToken'
            ? 'Pemeriksaan keamanan belum lolos. Selesaikan pemeriksaan keamanan sekali lagi, lalu kirim lagi.'
            : 'Isian ini belum benar. Periksa kembali.');
          const fokusGalat = peta[kunci][0] ? $id(peta[kunci][0]) : $id('turnstile-wadah');
          if (fokusGalat) fokusGalat.focus();
        } else {
          $id('janji-galat').innerHTML = `<div class="galat" role="alert">Permohonan belum terkirim. Periksa kembali isian Anda, lalu coba lagi. Isian Anda tetap tersimpan di halaman ini.</div>`;
        }
      } else {
        $id('janji-galat').innerHTML = `<div class="galat" role="alert">${esc(jenisGalatBatas(err)
          ? pesanRamah(err, 'janji')
          : err.code === 'JARINGAN'
            ? 'Permohonan belum terkirim. Periksa sambungan internet Anda, lalu coba lagi. Isian Anda tetap tersimpan di halaman ini.'
            : 'Permohonan belum terkirim. Silakan coba lagi beberapa saat. Isian Anda tetap tersimpan di halaman ini.')}</div>`;
        const g = $('#janji-galat .galat'); if (g) { g.setAttribute('tabindex','-1'); g.focus({ preventScroll: false }); }
      }
    }
  };
  gambarLangkah(false);
  pasangTurnstile(); // hanya bila TURNSTILE_SITE_KEY terisi
}

/* ---------- Status Janji ---------- */
function layarStatus(seq) {
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('status', `
    ${judulLayar('POSBAKUM PTUN PALEMBANG','Lihat Status Janji','Masukkan kode permohonan dan empat digit terakhir nomor WhatsApp yang dipakai saat membuat janji. Hasilnya tidak disimpan di perangkat ini.')}
    <div class="wrap isi-halaman"><div class="status-kisi overlap-atas">
      <form class="kartu formulir" id="form-status" novalidate>
        <div class="field"><label for="s-kode">Kode permohonan *</label>
          <input id="s-kode" autocomplete="off" class="u-text-transform-uppercase" aria-describedby="bantuan-kode galat-kode">
          <p class="bantuan" id="bantuan-kode">Kode yang Anda terima sesudah mengirim permohonan janji.</p><div id="galat-kode"></div></div>
        <div class="field"><label for="s-digit">Empat digit terakhir nomor WhatsApp *</label>
          <input id="s-digit" inputmode="numeric" maxlength="4" aria-describedby="bantuan-digit galat-digit">
          <p class="bantuan" id="bantuan-digit">Empat digit terakhir nomor WhatsApp yang dipakai saat membuat janji.</p><div id="galat-digit"></div></div>
        <div id="status-galat"></div>
        <button class="btn btn-hijau u-width-100" id="s-kirim" data-label-proses="Memeriksa status…" >${ikon('cari')}Periksa Status Janji</button>
      </form>
      <div id="hasil-status" aria-live="polite"><div class="kartu kosong">Status janji Anda akan tampil di sini sesudah diperiksa.</div></div>
    </div></div>`, { bleed: true });
  let kredensial = null;
  const tandai = (id, galatId, pesan) => {
    const f = document.getElementById(id);
    if (pesan) { f.setAttribute('aria-invalid','true');
      document.getElementById(galatId).innerHTML = `<p class="galat" role="alert">${esc(pesan)}</p>`; }
    else { f.removeAttribute('aria-invalid'); document.getElementById(galatId).innerHTML = ''; }
    return !pesan;
  };
  const tampil = d => {
    const t = d.tindakan || {};
    const jelas = STATUS_JELAS[d.status] || '';
    $('#hasil-status').innerHTML = `<div class="kartu panel-info">
      <h2 id="judul-hasil-status" tabindex="-1" class="u-font-size-21px">Permohonan ${esc(d.kodeTersamar || '')}</h2>
      <div class="u-mt-12px">${pilStatus(d.status)}</div>
      ${jelas ? `<p class="u-mt-10px">${esc(jelas)}</p>` : ''}
      <dl class="rincian u-mt-14px" >
        <dt>Cara bertemu</dt><dd>${esc(ambilPeta(CARA_LABEL, d.cara) || d.cara || '—')}</dd>
        <dt>Hari dan jam</dt><dd>${tglTampil(d.tanggal)}, ${jamTampil(d.jamMulai)}${d.jamSelesai ? '–' + jamTampil(d.jamSelesai) : ''} WIB</dd>
        ${d.kategori ? `<dt>Keperluan</dt><dd>${esc(d.kategori)}</dd>` : ''}
      </dl>
      ${d.pesanPublik ? `<div class="pesan-petugas"><strong>Pesan dari petugas</strong><p class="teks-isi u-mt-6px" >${esc(d.pesanPublik)}</p></div>` : ''}
      ${d.usulan ? `<div class="info-kotak"><strong>Usulan jadwal dari petugas</strong>
        <p class="u-mt-6px">${tglTampil(d.usulan.tanggal)} pukul ${jamTampil(d.usulan.jamMulai)}${d.usulan.jamSelesai ? '–' + jamTampil(d.usulan.jamSelesai) : ''} WIB</p>
        ${t.tanggapiUsulan ? `<div class="deret u-mt-12px" ><button class="btn btn-hijau" id="a-terima">Terima Jadwal Baru</button>
        <button class="btn btn-garis" id="a-tolak">Tidak Bisa pada Jadwal Itu</button></div>` : ''}</div>` : ''}
      ${(d.riwayat || []).length ? `<h3 class="u-mt-24px">Riwayat</h3><ol class="garis-waktu">
        ${d.riwayat.map((r,i,a) => `<li class="${i===a.length-1?'kini':'beres'}"><span class="simpul" aria-hidden="true">${ikon('centang')}</span>
          <div><b>${esc((ambilPeta(STATUS, r.status)||[r.status])[0])}</b><span>${waktuTampil(r.waktu)}${r.pesanPublik ? ' — ' + esc(r.pesanPublik) : ''}</span></div></li>`).join('')}
      </ol>` : ''}
      <div id="wadah-aksi-status"></div>
      <div class="deret u-mt-20px" >
        ${t.jadwalUlang ? '<button class="btn btn-garis" id="a-jadwal-ulang">Minta Jadwal Lain</button>' : ''}
        ${t.batal ? '<button class="btn btn-merah" id="a-batal">Batalkan Janji</button>' : ''}
      </div></div>`;
    const judul = $('#judul-hasil-status');
    if (judul) { judul.focus({ preventScroll: false }); }
    const jalankan = async (tombol, action, payload, pesan) => {
      try { const hasil = await sibuk(tombol, () => API.panggil(action, Object.assign({}, kredensial, payload)));
        toast(pesan); tampil(hasil && hasil.status ? hasil : await API.panggil('janji.status', kredensial)); }
      catch (e) { toast(jenisGalatBatas(e) ? pesanRamah(e, 'status')
        : 'Tindakan belum berhasil. Periksa sambungan internet Anda, lalu coba lagi.', true); }
    };
    if ($('#a-terima')) $('#a-terima').onclick = e => jalankan(e.currentTarget, 'janji.tanggapiUsulan', { terima: true }, 'Jadwal baru diterima. Menunggu konfirmasi petugas.');
    if ($('#a-tolak')) $('#a-tolak').onclick = e => jalankan(e.currentTarget, 'janji.tanggapiUsulan', { terima: false }, 'Usulan jadwal ditolak. Petugas akan meninjau kembali permohonan Anda.');
    if ($('#a-batal')) $('#a-batal').onclick = async e => {
      if (await konfirmasi('Batalkan janji ini?', 'Jam yang Anda pilih akan dibuka kembali untuk warga lain. Pembatalan ini tidak dapat dibatalkan dari aplikasi.', 'Ya, Batalkan Janji', 'Tidak Jadi'))
        jalankan(e.currentTarget, 'janji.batalPublik', {}, 'Janji Anda sudah dibatalkan.');
    };
    if ($('#a-jadwal-ulang')) $('#a-jadwal-ulang').onclick = () => {
      let tanggal = '', jamMulai = '';
      $('#wadah-aksi-status').innerHTML = `<div class="kartu u-padding-18px-mt-18px" ><h3>Pilih hari dan jam lain</h3>
        <p class="bantuan u-margin-8px-0-12px" >Pilih hari dan jam yang tersedia. Jadwal baru tetap menunggu konfirmasi petugas. Hari tutup ditandai kata “Tutup” dan tidak dapat dipilih.</p>
        <div class="tanggal-deret" id="u-tanggal" role="group" aria-label="Pilih hari lain">${chipTanggalHtml(d.cara, '')}</div>
        <div id="u-slot" aria-live="polite" class="u-mt-14px"><p class="catatan">Pilih hari terlebih dahulu untuk melihat jam yang tersedia.</p></div>
        <div id="u-galat"></div>
        <button class="btn btn-hijau u-mt-16px" id="u-kirim" >Kirim Permintaan Jadwal Lain</button></div>`;
      $$('#u-tanggal .tgl').forEach(b => b.onclick = () => {
        if (b.disabled) return;
        $$('#u-tanggal .tgl').forEach(x => { x.setAttribute('aria-pressed','false');
          const t = x.querySelector('.tanda'); if (t && !x.disabled) t.textContent = '○'; });
        b.setAttribute('aria-pressed','true');
        const t = b.querySelector('.tanda'); if (t) t.textContent = '✓';
        tanggal = b.dataset.tgl; jamMulai = ''; $('#u-galat').innerHTML = '';
        ambilSlot(d.cara, tanggal, $('#u-slot'), j => { jamMulai = j; $('#u-galat').innerHTML = ''; });
      });
      $('#u-kirim').onclick = e => {
        if (!tanggal || !jamMulai) {
          $('#u-galat').innerHTML = '<p class="galat" role="alert">Pilih hari dan jam baru terlebih dahulu.</p>';
          const f = $('#u-tanggal .tgl:not([disabled])'); if (f) f.focus();
          return;
        }
        jalankan(e.currentTarget, 'janji.jadwalUlangPublik', { tanggal, jamMulai }, 'Permintaan jadwal lain terkirim. Menunggu konfirmasi petugas.');
      };
    };
  };
  $('#form-status').onsubmit = async e => {
    e.preventDefault();
    const kode = $('#s-kode').value.trim().toUpperCase(), digit = $('#s-digit').value.trim();
    const okKode = tandai('s-kode', 'galat-kode', kode ? '' : 'Kode permohonan belum diisi. Tulis kode permohonan Anda.');
    const okDigit = tandai('s-digit', 'galat-digit', /^\d{4}$/.test(digit) ? '' : 'Empat digit terakhir nomor WhatsApp belum lengkap. Periksa kembali.');
    if (!okKode || !okDigit) { $(okKode ? '#s-digit' : '#s-kode').focus(); return; }
    kredensial = { kode, empatDigit: digit };
    $('#status-galat').innerHTML = '';
    try { tampil(await sibuk($('#s-kirim'), () => API.panggil('janji.status', kredensial))); }
    catch (err) { $('#status-galat').innerHTML = galatKotak(err, false, 'status'); }
  };
}

/* ---------- Contoh Dokumen publik ---------- */
async function layarTemplate(seq) {
  const kosongHtml = () => kerangkaPublik('template', judulLayar('POSBAKUM PTUN PALEMBANG','Contoh Dokumen',
      'Belum ada contoh format dokumen yang dapat diunduh di sini. Kebutuhan dokumen dapat Anda tanyakan saat janji temu.')
    + '<div class="wrap isi-halaman"><div class="overlap-atas">'
    + kosongKotak('Contoh dokumen belum tersedia', 'Belum ada dokumen yang dapat diunduh. Anda dapat membuat janji temu untuk menanyakan kebutuhan dokumen.',
      '<div><a class="btn btn-hijau" href="#janji">Buat Janji Temu</a></div>') + '</div></div>', { bleed: true });
  if (!ruteAktif(seq)) return; if (!aktifNilai(set_('SAKLAR_TEMPLATE','1'))) { $('#app').innerHTML = kosongHtml(); return; }
  const d = await API.panggil('publik.templateList', {});
  const kategori = d.kategori || [], semua = d.template || [];
  if (!ruteAktif(seq)) return; if (!semua.length) { $('#app').innerHTML = kosongHtml(); return; }
  const namaKat = id => (kategori.find(k => k.KategoriID === id) || {}).Nama || '';
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('template', `
    ${judulLayar('POSBAKUM PTUN PALEMBANG','Contoh Dokumen','Contoh format dokumen yang dapat diunduh. Unduhan tidak meminta nama atau nomor WhatsApp.')}
    <div class="wrap isi-halaman"><div class="alat-cari overlap-atas">
      <div class="kotak-cari"><label for="t-cari">Cari contoh dokumen</label>
        <div class="dalam">${ikon('cari')}<input id="t-cari" type="search" placeholder="Cari judul atau keterangan dokumen…"></div></div>
      <div class="field"><label for="t-urut">Urutan</label>
      <select id="t-urut"><option value="unggulan">Unggulan</option><option value="terbaru">Terbaru</option><option value="nama">Nama</option></select></div>
    </div>
    <div class="saringan" id="t-saringan" role="group" aria-label="Saring kategori"><button aria-pressed="true" data-kat="">Semua</button>
      ${kategori.map(k => `<button aria-pressed="false" data-kat="${esc(k.KategoriID)}">${esc(saringJudul(k.Nama, 'Kategori lain'))}</button>`).join('')}</div>
    <p class="catatan u-mt-14px" id="t-jumlah" aria-live="polite" ></p>
    <div id="t-hasil"></div></div>`, { bleed: true });
  let kat = '';
  const render = () => {
    const q = $('#t-cari').value.trim().toLowerCase(), urut = $('#t-urut').value;
    let items = semua.filter(t => (!kat || t.KategoriID === kat)
      && (!q || [t.Judul,t.KataKunci,t.Keterangan,namaKat(t.KategoriID)].join(' ').toLowerCase().includes(q)));
    items.sort((a,b) => urut === 'nama' ? String(a.Judul).localeCompare(String(b.Judul))
      : urut === 'terbaru' ? String(b.DiperbaruiPada||'').localeCompare(String(a.DiperbaruiPada||''))
      : (aktifNilai(b.Unggulan) - aktifNilai(a.Unggulan)) || String(a.Judul).localeCompare(String(b.Judul)));
    $('#t-jumlah').textContent = items.length ? items.length + ' contoh dokumen ditemukan.' : '';
    $('#t-hasil').innerHTML = items.length ? `<div class="template-kisi">${items.map(t => `
      <article class="kartu kartu-template"><div class="atas"><span class="format">${esc(t.Format || 'BERKAS')}</span>
        ${aktifNilai(t.Unggulan) ? '<span class="status-pil st-menunggu">Unggulan</span>' : ''}</div>
        <h3>${esc(saringJudul(t.Judul, 'Contoh Dokumen'))}</h3><p>${esc(saringKlaimLayanan(t.Keterangan || ''))}</p>
        <div class="meta">${esc([namaKat(t.KategoriID), ukuranTampil(t.UkuranByte), t.Versi ? 'versi ' + t.Versi : '', t.DiperbaruiPada ? 'diperbarui ' + waktuTampil(t.DiperbaruiPada) : ''].filter(Boolean).join(' · '))}</div>
        <button class="btn btn-hijau" data-unduh="${esc(t.TemplateID)}">${ikon('unduh')}Unduh Dokumen</button></article>`).join('')}</div>`
      : kosongKotak('Dokumen tidak ditemukan', ($('#t-cari').value.trim()
          ? 'Tidak ada contoh dokumen untuk kata “' + $('#t-cari').value.trim() + '”. Coba kata yang lebih sederhana, atau lihat semua contoh dokumen.'
          : 'Coba kata yang lebih sederhana, atau lihat semua contoh dokumen.'),
          '<div><button class="btn btn-garis" id="t-semua">Lihat Semua Contoh Dokumen</button></div>');
    const semuaBtn = $('#t-semua');
    if (semuaBtn) semuaBtn.onclick = () => { $('#t-cari').value = ''; kat = '';
      $$('#t-saringan button').forEach(x => x.setAttribute('aria-pressed', x.dataset.kat === '' ? 'true' : 'false')); render(); };
    $$('[data-unduh]').forEach(b => b.onclick = async () => {
      try { const h = await sibuk(b, () => API.panggil('publik.templateUnduh', { templateId: b.dataset.unduh }));
        /* Validasi sebelum klik: hanya https host Drive/Docs
           Google; tautan lain tidak pernah dibuka. */
        const urlAman = urlUnduhanTemplateAman(h && h.url);
        if (!urlAman) {
          toast('Dokumen belum dapat diunduh karena tautannya tidak aman. Silakan tanyakan kepada petugas POSBAKUM.', true);
          return;
        }
        const a = document.createElement('a'); a.href = urlAman; a.target = '_blank'; a.rel = 'noopener noreferrer';
        if (h.namaBerkas) a.download = h.namaBerkas; document.body.appendChild(a); a.click(); a.remove();
      } catch (e) { toast(jenisGalatBatas(e)
        ? pesanRamah(e, 'publik')
        : 'Dokumen belum dapat diunduh. Periksa sambungan internet Anda, lalu coba lagi.', true); }
    });
  };
  $('#t-cari').oninput = render; $('#t-urut').onchange = render;
  $$('#t-saringan button').forEach(b => b.onclick = () => { $$('#t-saringan button').forEach(x => x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true'); kat = b.dataset.kat; render(); });
  render();
}

/* ---------- Informasi & Lainnya ---------- */
async function layarInformasi(seq) {
  const d = await API.panggil('publik.konten', {});
  const konten = (d.konten || []).slice().sort((a,b) => (+a.Urutan||0) - (+b.Urutan||0));
  const faq = d.faq || [];
  const prodeo = konten.filter(k => /prodeo/i.test((k.Kunci||'') + ' ' + (k.Judul||'')));
  const tentang = konten.find(k => /tentang|sejarah/i.test((k.Kunci||'') + ' ' + (k.Judul||'')));
  const kontenUmum = konten.filter(k => !prodeo.includes(k) && k !== tentang);
  const bantuanHukum = bantuanHukumPublik(d);
  const tentangRingkasan = tentang ? saringKlaimLayanan(tentang.Ringkasan || '') : '';
  const tentangIsi = tentang ? saringKlaimLayanan(tentang.Isi || '') : '';
  const blokTentangInformasi = `<section class="seksi" aria-labelledby="judul-tentang-informasi">
    <div class="kepala-seksi"><p class="label-seksi">TENTANG POSBAKUM</p>
    <h2 id="judul-tentang-informasi" tabindex="-1">${esc(tentang ? saringJudul(tentang.Judul, 'Tentang POSBAKUM') : 'Tentang POSBAKUM')}</h2></div>
    ${tentangRingkasan ? teksCMSHtml(tentangRingkasan, 'teks-cms-antar') : ''}
    <div class="kartu panel-info u-mt-16px" >${teksCMSHtml(tentangIsi || 'Pos Bantuan Hukum (POSBAKUM) adalah layanan bantuan hukum di Pengadilan Tata Usaha Negara Palembang. Melalui SIPANKUM, Anda dapat membuat janji temu dan melihat status permohonan.')}</div>
  </section>`;
  const blokKonten = daftar => daftar.map(k => {
    const ringkasan = saringKlaimLayanan(k.Ringkasan || ''), isi = saringKlaimLayanan(k.Isi || '');
    if (!ringkasan && !isi) return '';
    return `<section class="seksi"><div class="kepala-seksi"><p class="label-seksi">INFORMASI POSBAKUM</p><h2>${esc(saringJudul(k.Judul, 'Informasi POSBAKUM'))}</h2></div>
      ${ringkasan ? teksCMSHtml(ringkasan, 'teks-cms-antar') : ''}
      ${isi ? `<div class="kartu panel-info u-mt-16px" >${teksCMSHtml(isi)}</div>` : ''}</section>`;
  }).join('');
  /* Bagian Bantuan Hukum Cuma-Cuma selalu tampil (data server atau
     cadangan bawaan), jadi halaman Informasi tidak pernah kosong. */
  const adaIsi = true;
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('informasi', `
    ${judulLayar('POSBAKUM PTUN PALEMBANG','Informasi POSBAKUM', adaIsi ? '' : 'Keterangan POSBAKUM belum ditampilkan di aplikasi ini. Untuk saat ini, silakan buat janji temu datang langsung.', 'band-pendek')}
    <div class="wrap isi-halaman">
    ${!adaIsi ? kosongKotak('Informasi belum tersedia', 'Keterangan POSBAKUM belum ditampilkan di aplikasi ini. Untuk saat ini, silakan buat janji temu datang langsung.',
        '<div><a class="btn btn-hijau" href="#janji">Buat Janji Temu</a></div>') : ''}
    ${blokTentangInformasi}
    ${blokBantuanHukum(bantuanHukum)}
    ${blokKonten(kontenUmum)}
    ${blokSyarat()}
    ${blokKonten(prodeo)}
    ${faq.length ? `<section class="seksi" aria-labelledby="judul-faq2"><div class="kepala-seksi"><p class="label-seksi">PERTANYAAN UMUM</p><h2 id="judul-faq2">Pertanyaan yang Sering Ditanyakan</h2></div>
      <div class="alat-cari"><div class="kotak-cari"><label for="f-cari">Cari pertanyaan</label>
        <div class="dalam">${ikon('cari')}<input id="f-cari" type="search" placeholder="Cari pertanyaan…"></div></div></div>
      <p class="catatan u-mt-14px" id="f-jumlah" aria-live="polite" ></p>
      <div id="f-hasil"></div></section>` : ''}
    ${blokKontak()}
    </div>
`, { bleed: true });
  pasangBantuanHukum(bantuanHukum);
  if (!faq.length) return;
  const renderFaq = () => {
    const q = $('#f-cari').value.trim().toLowerCase();
    const items = faq.filter(f => !q || [f.Pertanyaan,f.Jawaban,f.Kategori].join(' ').toLowerCase().includes(q));
    $('#f-jumlah').textContent = items.length ? items.length + ' pertanyaan ditemukan.' : '';
    $('#f-hasil').innerHTML = items.length
      ? `<div class="faq u-mt-14px" >${items.map(f => `<details><summary>${esc(saringJudul(f.Pertanyaan, 'Pertanyaan umum'))}</summary><div class="teks-cms teks-cms-faq">${saringKlaimLayanan(f.Kategori || '') ? '<p class="faq-kategori"><b>' + esc(saringKlaimLayanan(f.Kategori)) + '</b></p>' : ''}${teksCMSHtml(saringKlaimLayanan(f.Jawaban))}</div></details>`).join('')}</div>`
      : kosongKotak('Pertanyaan tidak ditemukan', 'Coba kata lain yang lebih sederhana.');
  };
  $('#f-cari').oninput = renderFaq; renderFaq();
}
/* ---------- Halaman khusus Profil Petugas & Struktur Organisasi ---------- */
async function layarProfilPetugas(seq) {
  const d = await API.panggil('publik.konten', {});
  /* Backend hanya mengirim profil AKTIF urut Urutan; frontend menyortir
     ulang secara aman dan menyaring Status bila ikut terkirim. */
  const profil = urutProfil(d.profil, true);
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('profil-petugas', `
    ${judulLayar('POSBAKUM PTUN PALEMBANG','Profil Petugas','Petugas yang melayani masyarakat di Pos Bantuan Hukum (POSBAKUM) Pengadilan Tata Usaha Negara Palembang.', 'band-pendek')}
    <div class="wrap isi-halaman">
    ${profil.length ? `<div class="profil-kisi">
      ${profil.map(p => {
        const nama = String(p.NamaTampil || '').trim() || 'Petugas POSBAKUM';
        const jabatan = saringKlaimLayanan(p.Jabatan || '') || 'Petugas POSBAKUM';
        const kelompok = saringKlaimLayanan(p.Kelompok || '');
        const keterangan = saringKlaimLayanan(p.KeteranganTampil || '');
        return `<article class="kartu profil-kartu">
          ${htmlFotoProfil(p, 'profil-foto-besar', { tautanPenuh: true })}
          <div class="profil-kartu-isi">
            ${kelompok ? `<p class="profil-kelompok">${esc(kelompok)}</p>` : ''}
            <h3>${esc(nama)}</h3>
            <p class="profil-jabatan">${esc(jabatan)}</p>
            ${keterangan ? `<p class="profil-keterangan">${esc(keterangan)}</p>` : ''}
          </div>
        </article>`;
      }).join('')}</div>`
      : kosongKotak('Profil petugas belum ditampilkan', 'Profil petugas POSBAKUM belum ditampilkan di aplikasi ini.')}
    ${blokKontak()}
    </div>
  `, { bleed: true });
  pasangFotoProfil($('#app'));
}
function blokStrukturOrganisasi(d) {
  const gambar = strukturGambarDari(d && d.strukturGambar);
  if (gambar.url) return `<figure class="kartu struktur-gambar-kartu">
      ${gambar.judul ? `<h2 class="struktur-gambar-judul">${esc(gambar.judul)}</h2>` : ''}
      ${htmlGambarStruktur(gambar.url, gambar.urlPenuh || gambar.url, gambar.alt, 'struktur-gambar', gambar.urlThumbnail)}
      <figcaption class="catatan struktur-gambar-keterangan">Klik gambar untuk membuka ukuran penuh di tab baru.</figcaption>
    </figure>`;
  /* Belum ada gambar: data struktur lama tetap ditampilkan apa adanya. */
  const struktur = ((d && d.struktur) || []).slice().sort((a,b) => (+a.Urutan||0) - (+b.Urutan||0));
  if (struktur.length) return `<div class="struktur u-mt-0" >
      ${struktur.map(x => `<div class="kartu jabatan"><div class="inisial" aria-hidden="true">${esc(String(x.Jabatan||'?').trim().charAt(0))}</div>
        <b>${esc(saringJudul(x.Jabatan, 'Petugas POSBAKUM'))}</b><span>${esc([x.NamaTampil, saringKlaimLayanan(x.Kelompok || '')].filter(Boolean).join(' · '))}</span></div>`).join('')}</div>`;
  return kosongKotak('Struktur organisasi belum ditampilkan', 'Struktur organisasi POSBAKUM belum ditampilkan di aplikasi ini.');
}
async function layarStrukturOrganisasi(seq) {
  const d = await API.panggil('publik.konten', {});
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('struktur-organisasi', `
    ${judulLayar('POSBAKUM PTUN PALEMBANG','Struktur Organisasi','Susunan petugas Pos Bantuan Hukum (POSBAKUM) Pengadilan Tata Usaha Negara Palembang.', 'band-pendek')}
    <div class="wrap isi-halaman">
    ${blokStrukturOrganisasi(d)}
    ${blokKontak()}
    </div>
  `, { bleed: true });
  pasangGambarStruktur($('#app'));
}
async function layarLainnya(seq) {
  const konten = await API.panggil('publik.konten', {}).catch(() => null);
  const adaFaq = !!(konten && (konten.faq || []).length);
  /* Lima menu header mengikuti label/tampil/urutan Pengaturan Header;
     akses penting lain (janji, status, dokumen, masuk petugas) tetap ada
     apa pun pengaturan headernya. */
  const keteranganMenu = { beranda: 'Halaman utama SIPANKUM',
    layanan: 'Layanan, jam, dan langkah di POSBAKUM',
    informasi: adaFaq ? 'Pertanyaan umum dan keterangan POSBAKUM' : 'Keterangan tentang POSBAKUM',
    struktur: 'Susunan petugas POSBAKUM', profil: 'Petugas yang melayani di POSBAKUM' };
  const ikonMenu = { beranda: 'rumah', layanan: 'timbangan', informasi: 'info', struktur: 'buku', profil: 'orang' };
  const menuHeader = headerAktif().menu.filter(m => m.tampil)
    .map(m => [ambilPeta(RUTE_MENU_HEADER, m.id), m.label, keteranganMenu[m.id], ikonMenu[m.id]]);
  const menu = [['janji','Janji Temu','Buat janji temu dengan petugas POSBAKUM','kalender'],
    ['status','Status Janji','Lihat status janji dengan kode Anda','status'],
    ['template','Contoh Dokumen','Lihat contoh format dokumen','dokumen'],
    ...menuHeader,
    [S.pengguna ? 'staf-dashboard' : 'login', S.pengguna ? 'Ruang Petugas' : 'Masuk Petugas', 'Khusus petugas POSBAKUM','kunci']];
  const stWa = statusLayananSatu('WHATSAPP');
  const kbWa = kartuBeranda().whatsapp;
  const labelWa = labelStatusLayanan(stWa, kbWa.badgeAktif, kbWa.badgeBelum);
  /* Tautan WA Lainnya: jadwal WA sendiri + keterangan status jam WA
     (ter-dedupe), badge sama dengan card Beranda/Layanan. */
  const jadwalWa = jadwalWaTampil();
  const keteranganWaLainnya = dedupeKeteranganStatus([
    jadwalWa,
    stWa.buka ? '' : stWa.keterangan
  ].filter(Boolean).join('. ').replace(/\.\./g, '.'), stWa.keadaan)
    || 'Tanya lewat WhatsApp';
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('lainnya', `
    <div class="judul-lainnya"><p class="label-seksi">SIPANKUM</p><h1 tabindex="-1">Menu Lainnya</h1>
    <p class="antar">Pilih halaman yang Anda butuhkan.</p></div>
    <div class="menu-daftar">${menu.map(([k,j,t,i]) => `<a href="#${k}">${ikon(i)}<span><b>${esc(j)}</b><span class="keterangan">${esc(t)}</span></span><span class="panah" aria-hidden="true">${ikon('panah')}</span></a>`).join('')}
    ${stWa.aktifFitur
      ? `<a href="${esc(tautanWA())}" target="_blank" rel="noopener" data-konsultasi="1" data-layanan="whatsapp" data-status-layanan="${stWa.keadaan}">${ikon('chat')}<span><b>Konsultasi WhatsApp</b><span class="keterangan">${esc(keteranganWaLainnya)}</span></span><span class="lencana ${kelasLencanaStatus(stWa)}">${esc(labelWa)}</span></a>`
      : `<a href="#janji" data-layanan="whatsapp" data-status-layanan="${stWa.keadaan}">${ikon('chat')}<span><b>Konsultasi WhatsApp</b><span class="keterangan">Nomor WhatsApp layanan belum dibuka untuk publik</span></span><span class="lencana">${esc(labelWa)}</span></a>`}
    </div>
    ${blokKontak()}`);
}

/* ---------- Ruang staf ---------- */
/* v2.5.3 shell Ruang Petugas: kepala sidebar seperti header depan
   (logo + SI-PANKUM satu baris nowrap + subjudul ringkas + versi kecil
   di bawahnya, tanpa badge samping dan tanpa baris lembaga), sidebar
   272px desktop, 240px tablet, drawer HP; menu flex:1 overflow-y auto,
   footer sidebar aliran normal flex-shrink 0 (tidak menimpa menu); menu dikelompokkan Layanan/Kelola/Sistem
   TANPA mengubah urutan/RBAC lama (grup = potongan berurutan daftar
   lama, grup kosong disembunyikan); profil inisial + Akun Saya +
   Kembali publik + Keluar di bawah sidebar; topbar pencarian kode/nama,
   lonceng badge, tema simbol saja. State drawer/pencarian/bulan
   kalender di variabel modul agar revalidasi latar tidak menghapus. */
const MENU_STAF = [
  ['dashboard','Ringkasan','kisi','SEMUA','layanan'], ['janji','Janji Temu','kalender','SEMUA','layanan'],
  ['jadwal','Jadwal & Libur','jam','SEMUA','layanan'], ['template','Contoh Dokumen','dokumen','SEMUA','layanan'],
  ['kategori','Kategori','buku','ADMIN','kelola'], ['konten','Konten & FAQ','info','ADMIN','kelola'],
  ['profil','Profil & Struktur','orang','ADMIN','kelola'], ['crm','CRM Kontak','chat','SEMUA','kelola'],
  ['statistik','Statistik','grafik','SEMUA','kelola'], ['statistik-pengunjung','Statistik Pengunjung','grafik','ADMIN','kelola'], ['notifikasi','Notifikasi WA','lonceng','ADMIN','kelola'],
  ['pengguna','Pengguna','kunci','ADMIN','kelola'],
  ['pengaturan','Pengaturan','atur','ADMIN','sistem'],
  ['kartu','Pengaturan Kartu Beranda','kisi','ADMIN','sistem'],
  ['header','Pengaturan Header','menu','ADMIN','sistem'],
  ['footer','Pengaturan Footer','dokumen','ADMIN','sistem'],
  ['migrasi','Migrasi Data','segar','ADMIN','sistem'], ['audit','Audit','status','ADMIN','sistem'],
  ['keamanan','Keamanan & Backup','kunci','ADMIN','sistem'],
  ['akun','Akun Saya','orang','SEMUA','sistem']];
const admin_ = () => S.pengguna && String(S.pengguna.peran).toUpperCase() === 'ADMIN';
const inisialNama = nama => String(nama || '?').trim().split(/\s+/).filter(Boolean)
  .slice(0, 2).map(k => k[0].toUpperCase()).join('') || '?';
const KEADAAN_STAF = { laciTerbuka: false, cari: '', kalenderBulan: null,
  gulirPerhatian: false, fokusKalender: 0 };
const saringanJanjiBawaan = q => ({ q: q || '', status: '', cara: '', tanggalDari: '',
  tanggalSampai: '', kategoriId: '', halaman: 1, perHalaman: 20 });
function kerangkaStaf(aktif, judul, antar, isi, aksiHtml) {
  const badge = (+(S.badge.menunggu||0)) + (+(S.badge.jadwalBaru||0));
  const nama = S.pengguna.nama || S.pengguna.username || 'Petugas';
  const grup = [['layanan','Layanan'],['kelola','Kelola'],['sistem','Sistem']];
  const menuHtml = grup.map(([g, labelGrup]) => {
    const items = MENU_STAF.filter(m => m[4] === g && (m[3] === 'SEMUA' || admin_()));
    if (!items.length) return ''; // grup kosong disembunyikan
    return `<p class="sisi-grup" aria-hidden="true">${labelGrup}</p>` + items.map(([k,l,i]) =>
      `<a href="#staf-${k}" class="${aktif===k?'aktif':''}" ${aktif===k?'aria-current="page"':''} aria-label="${esc(l)}" title="${esc(l)}">${ikon(i)}<span class="sisi-label">${l}</span>${k==='janji' && badge ? `<span class="badge" aria-label="${badge} janji perlu ditinjau">${badge}</span>` : ''}</a>`).join('');
  }).join('');
  const lonceng = admin_()
    ? `<a class="tombol-lonceng" href="#staf-notifikasi" aria-label="Notifikasi WhatsApp${badge ? ', ' + badge + ' janji perlu ditinjau' : ''}" title="Notifikasi WhatsApp">${ikon('lonceng')}${badge ? `<span class="badge badge-lonceng">${badge}</span>` : ''}</a>`
    : `<a class="tombol-lonceng" href="#staf-dashboard" id="btn-lonceng-perhatian" aria-label="Perlu perhatian${badge ? ': ' + badge + ' janji perlu ditinjau' : ''}" title="Perlu perhatian">${ikon('lonceng')}${badge ? `<span class="badge badge-lonceng">${badge}</span>` : ''}</a>`;
  return `<a class="lewati" href="#isi">Lewati ke isi utama</a>
  <div class="dash">
    <div class="sisi-latar" id="sisi-latar" ${KEADAAN_STAF.laciTerbuka ? '' : 'hidden'}></div>
    <aside class="sisi${KEADAAN_STAF.laciTerbuka ? ' terbuka' : ''}" id="sisi-petugas" aria-label="Sidebar Ruang Petugas">
      <div class="sisi-kop">${penanda('gelap')}<div class="sisi-kop-teks">
        <div class="nama">${esc(set_('NAMA_APLIKASI','SI-PANKUM'))}</div>
        <div class="unit">Ruang Petugas POSBAKUM</div>
        <div class="sisi-versi">v${esc((window.SIPANKUM_CONFIG||{}).VERSI||'2.5.7')}</div></div></div>
      <nav class="sisi-nav" aria-label="Menu petugas">${menuHtml}</nav>
      <div class="sisi-bawah">
        <a class="profil-petugas${aktif==='akun'?' aktif':''}" href="#staf-akun" aria-label="Akun Saya: ${esc(nama)}" title="Akun Saya">
          <span class="avatar-petugas" aria-hidden="true">${esc(inisialNama(nama))}</span>
          <span class="profil-teks"><b>${esc(nama)}</b><small>${esc(S.pengguna.peran || '')} · ${esc(S.pengguna.username || '')}</small></span>
          <span class="profil-panah" aria-hidden="true">${ikon('panah')}</span></a>
        <a class="sisi-tautan" href="#beranda" aria-label="Kembali ke situs publik" title="Kembali ke situs publik">${ikon('rumah')}<span class="sisi-label">Kembali ke situs publik</span></a>
        <a class="sisi-tautan keluar" href="#" id="btn-keluar" aria-label="Keluar" title="Keluar">${ikon('keluar')}<span class="sisi-label">Keluar</span></a>
      </div>
    </aside>
    <div class="dash-isi">
      <div class="bilah-atas">
        <button type="button" class="tombol-menu-petugas" id="btn-menu-petugas" aria-label="${KEADAAN_STAF.laciTerbuka ? 'Tutup' : 'Buka'} menu petugas" aria-expanded="${KEADAAN_STAF.laciTerbuka}" aria-controls="sisi-petugas">${ikon('menu')}</button>
        <form class="cari-petugas" id="form-cari-petugas" role="search">
          <label class="sr-only" for="cari-petugas">Cari janji temu berdasarkan kode atau nama pemohon</label>
          ${ikon('cari')}<input id="cari-petugas" type="search" autocomplete="off"
            placeholder="Cari kode atau nama pemohon…" value="${esc(KEADAAN_STAF.cari)}">
          <button type="submit" class="btn btn-hijau btn-kecil">Cari</button>
        </form>
        <div class="bilah-atas-kanan">${aksiHtml || ''}${tombolAksesibilitas('tombol-akses-staf')}${lonceng}${tombolTema()}
          <span class="identitas-petugas" title="${esc(nama)} · ${esc(S.pengguna.peran || '')}">
            <span class="avatar-petugas kecil" aria-hidden="true">${esc(inisialNama(nama))}</span>
            <span class="identitas-teks"><b>${esc(nama)}</b><small>${esc(S.pengguna.peran || '')}</small></span></span>
        </div>
      </div>
      <div class="dash-kepala"><div><p class="remah">Administrasi Pelayanan POSBAKUM</p><h1 tabindex="-1">${esc(judul)}</h1>
        ${antar ? `<p>${esc(antar)}</p>` : ''}</div>
        <span class="ms">${API.ms()!=null ? API.ms() + ' ms' : ''}${API.versiServer() ? ' · server v' + esc(API.versiServer()) : ''}${API.cached() ? ' · cache' : ''}</span></div>
      <main id="isi" tabindex="-1">${isi}</main>
    </div></div>`;
}
function pasangKeluar() {
  const b = $('#btn-keluar');
  if (b) b.onclick = async e => { e.preventDefault();
    KEADAAN_STAF.laciTerbuka = false; document.body.classList.remove('laci-terbuka');
    try { await API.panggil('auth.logout', {}); } catch (err) { /* sesi lokal tetap dibuang */ }
    API.bersihkanSesiTotal(); S.pengguna = null; S.badge = {}; location.hash = '#beranda'; };
  // Pencarian bilah atas: saringan Janji Temu direset, hanya q yang diisi
  // (janji.list q = kode/nama, fungsi yang sudah ada).
  const formCari = $('#form-cari-petugas'), inputCari = $('#cari-petugas');
  if (inputCari) inputCari.addEventListener('input', () => { KEADAAN_STAF.cari = inputCari.value; });
  if (formCari) formCari.onsubmit = e => { e.preventDefault();
    KEADAAN_STAF.cari = inputCari.value.trim();
    stafJanji._f = saringanJanjiBawaan(KEADAAN_STAF.cari);
    if (location.hash === '#staf-janji') rute(); else location.hash = '#staf-janji'; };
  // Lonceng PETUGAS: ke panel Perlu Perhatian di Ringkasan.
  const lonceng = $('#btn-lonceng-perhatian');
  if (lonceng) lonceng.onclick = e => {
    const panel = $('#perlu-perhatian');
    if (panel) { e.preventDefault(); panel.scrollIntoView({ behavior: perilakuGulir(), block: 'start' });
      panel.focus({ preventScroll: true }); }
    else KEADAAN_STAF.gulirPerhatian = true; // digulir sesudah dashboard ter-render
  };
  // Drawer HP: state modul (tahan revalidasi latar), latar/Esc/klik menu
  // menutup, Esc mengembalikan fokus ke tombol menu.
  const tombolMenu = $('#btn-menu-petugas'), sisi = $('#sisi-petugas'), latar = $('#sisi-latar');
  if (tombolMenu && sisi && latar) {
    document.body.classList.toggle('laci-terbuka', KEADAAN_STAF.laciTerbuka);
    const aturLaci = buka => {
      KEADAAN_STAF.laciTerbuka = buka;
      sisi.classList.toggle('terbuka', buka); latar.hidden = !buka;
      tombolMenu.setAttribute('aria-expanded', String(buka));
      tombolMenu.setAttribute('aria-label', buka ? 'Tutup menu petugas' : 'Buka menu petugas');
      document.body.classList.toggle('laci-terbuka', buka);
      if (buka) matikanGulirHalus(); else segarkanGulirHalus();
    };
    tombolMenu.onclick = () => aturLaci(!KEADAAN_STAF.laciTerbuka);
    latar.onclick = () => aturLaci(false);
    sisi.addEventListener('click', e => { if (e.target.closest('a')) aturLaci(false); });
    sisi.onkeydown = e => { if (e.key === 'Escape' && KEADAAN_STAF.laciTerbuka) {
      aturLaci(false); tombolMenu.focus(); } };
  }
}
/* ---------- Masuk dengan Google (Google Identity Services) ----------
   Client ID publik dari publik.boot settings.GOOGLE_OAUTH_CLIENT_ID
   (diisi admin di Pengaturan). Skrip GIS
   https://accounts.google.com/gsi/client dimuat MALAS hanya saat
   halaman Masuk Petugas tampil dan Client ID terisi; halaman lain
   tidak pernah memuatnya. Tombol yang dirender adalah tombol resmi
   GIS (renderButton); callback menerima credential (ID token)
   yang diteruskan ke backend lewat auth.googleLogin untuk
   diverifikasi server — frontend tidak meminta kata sandi Google
   dan tidak memegang Client Secret. Client ID kosong/backend lama:
   tombol nonaktif dengan keterangan singkat, tanpa memuat GIS. */
const URL_GIS = 'https://accounts.google.com/gsi/client';
let gisJanji = null;              // janji muat skrip GIS (sekali per sesi halaman)
let gisClientIdTerpasang = '';    // initialize hanya bila Client ID berubah
let tanganiCredentialGoogle = null; // penangan callback layar login terkini
/* Keadaan render tombol Google v2.5.3: lebar + tema terakhir yang
   benar-benar dirender, pengamat lebar wadah, dan nomor urut render
   agar panggilan yang tumpang tindih (muat awal, ganti tema,
   resize/rotasi) tidak menghasilkan iframe dobel atau loop. */
let gisLebarTerpasang = 0;
let gisTemaTerpasang = '';
let gisNonceAktif = ''; // nonce render terkini; hanya memori, tidak pernah disimpan
let gisPengamat = null;
let gisJadwalRender = 0;
let gisUrutanRender = 0;
function clientIdGoogle() { return set_('GOOGLE_OAUTH_CLIENT_ID').trim(); }
/* Nonce kriptografis sekali pakai per render tombol Google
   (v2.5.6): 32 byte acak crypto.getRandomValues, dikirim ke GIS
   lewat initialize({nonce}) dan bersama credential + label
   perangkat ke backend auth.googleLogin untuk dicocokkan server
   (anti replay ID token).
   Nonce tidak disimpan di storage mana pun dan dibuang sesudah
   satu percobaan masuk; render berikutnya membuat nonce baru.
   Tanpa crypto aman, tombol Google tidak dirender (login nama
   pengguna tetap jalan) — Math.random tidak dipakai untuk nonce. */
function buatNonceGoogle() {
  const c = window.crypto;
  if (!c || !c.getRandomValues) return '';
  const byte = new Uint8Array(32);
  c.getRandomValues(byte);
  let biner = '';
  byte.forEach(b => { biner += String.fromCharCode(b); });
  return btoa(biner).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function logoGoogle() {
  return `<svg class="logo-google" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.15.56 4.32 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>`;
}
function muatGis() {
  if (window.google && google.accounts && google.accounts.id) return Promise.resolve();
  if (gisJanji) return gisJanji;
  gisJanji = new Promise((selesai, gagal) => {
    const skrip = document.createElement('script');
    skrip.src = URL_GIS; skrip.async = true; skrip.defer = true;
    skrip.onload = () => (window.google && google.accounts && google.accounts.id)
      ? selesai() : (gisJanji = null, skrip.remove(), gagal(new Error('GIS tidak tersedia')));
    skrip.onerror = () => { gisJanji = null; skrip.remove(); gagal(new Error('GIS gagal dimuat')); };
    document.head.appendChild(skrip);
  });
  return gisJanji;
}
/* Lebar tombol Google = lebar wadah yang sebenarnya (selebar kotak
   isian), dibulatkan ke bawah agar tidak pernah melebihi wadah.
   GIS menerima lebar 200–400px; kartu login membatasi wadah
   maksimal 382px sehingga batas atas tidak pernah tercapai, dan
   batas bawah tidak dipaksakan agar tombol tidak meluber di layar
   sangat sempit (varian personalized tetap tampil mulai 200px). */
function lebarTombolGoogle(wadah) {
  const lebar = Math.floor(wadah.getBoundingClientRect().width
    || wadah.clientWidth || 320);
  return Math.max(1, Math.min(400, lebar));
}
/* Tunggu layout stabil (dua frame) sebelum mengukur wadah: mengukur
   terlalu dini membuat GIS merender tombol lebih lebar dari wadah
   akhir, lalu CSS lama memotong tepi kanan pill personalized. */
function tungguLayoutStabil() {
  /* Cadangan timeout: tab latar/headless dapat menahan frame,
     render tombol tidak boleh ikut tertahan selamanya. */
  return Promise.race([
    new Promise(selesai => {
      requestAnimationFrame(() => requestAnimationFrame(selesai));
    }),
    new Promise(selesai => setTimeout(selesai, 120))
  ]);
}
/* Awasi lebar wadah: resize jendela, rotasi HP, dan perubahan
   ukuran teks aksesibilitas memicu render ulang ter-debounce hanya
   bila lebar benar-benar berubah, sehingga tidak ada loop. */
let gisPendengarResize = false;
function awasiLebarTombolGoogle(wadah) {
  /* Jalur cadangan resize/rotasi jendela (sekali per sesi halaman):
     penjaga lebar+tema di pasangTombolGoogle mencegah render dobel
     bila ResizeObserver juga memicu pada perubahan yang sama. */
  if (!gisPendengarResize) {
    gisPendengarResize = true;
    const jadwalkan = () => {
      if (!document.getElementById('google-tombol')) return;
      clearTimeout(gisJadwalRender);
      gisJadwalRender = setTimeout(() => pasangTombolGoogle(), 120);
    };
    window.addEventListener('resize', jadwalkan);
    window.addEventListener('orientationchange', jadwalkan);
  }
  if (gisPengamat) gisPengamat.disconnect();
  gisPengamat = null;
  if (!window.ResizeObserver) return;
  gisPengamat = new ResizeObserver(() => {
    if (!wadah.isConnected) {
      if (gisPengamat) gisPengamat.disconnect();
      gisPengamat = null;
      return;
    }
    if (Math.abs(lebarTombolGoogle(wadah) - gisLebarTerpasang) < 2) return;
    clearTimeout(gisJadwalRender);
    gisJadwalRender = setTimeout(() => pasangTombolGoogle(), 120);
  });
  gisPengamat.observe(wadah);
}
async function pasangTombolGoogle() {
  const wadah = document.getElementById('google-tombol');
  if (!wadah) return;
  const clientId = clientIdGoogle();
  if (!clientId) return; // nonaktif: keterangan sudah dirender layarLogin
  const status = document.getElementById('google-status');
  const urutan = ++gisUrutanRender;
  try {
    await muatGis();
    await tungguLayoutStabil();
    /* Panggilan yang lebih baru (ganti tema/resize) mengambil alih;
       panggilan lama berhenti agar iframe tidak dobel. */
    if (!wadah.isConnected || urutan !== gisUrutanRender) return;
    const lebar = lebarTombolGoogle(wadah);
    const tema = temaAktif();
    /* Sudah dirender pada lebar + tema yang sama: jangan render
       ulang (pengamat lebar dan ganti tema memanggil fungsi ini);
       nonce render itu belum terpakai dan tetap berlaku. */
    if (wadah.dataset.googleSiap === '1' && gisNonceAktif
      && Math.abs(lebar - gisLebarTerpasang) < 2
      && tema === gisTemaTerpasang) return;
    const nonce = buatNonceGoogle();
    if (!nonce) throw new Error('nonce tidak tersedia');
    gisNonceAktif = nonce;
    /* initialize ulang tiap render agar nonce yang tertanam pada
       credential persis nonce render ini; callback menangkap
       nonce-nya sendiri, bukan variabel yang bisa berganti. */
    google.accounts.id.initialize({ client_id: clientId, nonce,
      callback: res => { if (tanganiCredentialGoogle) tanganiCredentialGoogle(res, nonce); },
      auto_select: false, cancel_on_tap_outside: true, ux_mode: 'popup' });
    gisClientIdTerpasang = clientId;
    wadah.innerHTML = '';
    google.accounts.id.renderButton(wadah, { type: 'standard',
      theme: tema === 'gelap' ? 'filled_black' : 'outline',
      size: 'large', text: 'signin_with', shape: 'pill',
      logo_alignment: 'left', locale: 'id', width: lebar });
    gisLebarTerpasang = lebar;
    gisTemaTerpasang = tema;
    wadah.dataset.googleSiap = '1';
    if (status) status.textContent = '';
    awasiLebarTombolGoogle(wadah);
  } catch (e) {
    /* GIS terblokir/offline: login lama tetap jalan; tombol cadangan
       mencoba memuat GIS lagi saat diklik. */
    if (!wadah.isConnected || urutan !== gisUrutanRender) return;
    delete wadah.dataset.googleSiap;
    gisLebarTerpasang = 0;
    gisTemaTerpasang = '';
    wadah.innerHTML = `<button type="button" class="btn btn-garis tombol-google-cadangan" id="google-coba-lagi">${logoGoogle()}Masuk dengan Google</button>`;
    if (status) status.textContent = 'Tombol Google belum dapat dimuat. Periksa sambungan internet, atau masuk dengan nama pengguna di bawah.';
    const coba = document.getElementById('google-coba-lagi');
    if (coba) coba.onclick = () => {
      wadah.innerHTML = '<p class="google-memuat" role="status">Menyiapkan tombol Google…</p>';
      if (status) status.textContent = '';
      pasangTombolGoogle();
    };
  }
}
function layarLogin(seq) {
  API.hangatkan('publik'); // sebelum login cukup lingkup publik; staf sesudah masuk
  const clientId = clientIdGoogle();
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaPublik('login', `
    <form class="kartu login-kotak" id="form-login" novalidate>
      <div class="login-kepala"><div class="hero-pola" aria-hidden="true"><span class="hero-s">S</span></div>
      <div class="login-kepala-in">${penanda('gelap')}<div><p class="label-seksi label-gelap">RUANG PETUGAS</p>
      <h1 tabindex="-1">Masuk Petugas POSBAKUM</h1></div></div></div>
      <div class="login-isi">
      <p class="catatan login-catatan">Khusus petugas POSBAKUM. Masyarakat tidak perlu akun untuk membuat janji temu.</p>
      <div id="login-galat"></div>
      <div class="login-google">
        ${clientId
          ? `<div id="google-tombol" class="google-tombol" aria-label="Masuk dengan Google"><p class="google-memuat" role="status">Menyiapkan tombol Google…</p></div>`
          : `<button type="button" class="btn btn-garis tombol-google-nonaktif" disabled aria-describedby="google-status">${logoGoogle()}Masuk dengan Google</button>`}
        <p class="catatan google-status" id="google-status" role="status">${clientId ? '' : 'Masuk Google belum diaktifkan admin.'}</p>
      </div>
      <div class="pemisah-atau" aria-hidden="true"><span>atau</span></div>
      <div class="field"><label for="l-user">Nama pengguna</label>
        <input id="l-user" autocomplete="username" aria-describedby="bantu-user galat-user">
        <p class="login-bantu" id="bantu-user">Email Google dipakai lewat tombol Masuk dengan Google di atas.</p>
        <div id="galat-user"></div></div>
      <div class="field"><label for="l-sandi">Kata sandi</label>
        <div class="sandi-wadah"><input id="l-sandi" type="password" autocomplete="current-password" aria-describedby="galat-sandi"><button type="button" class="tombol-mata" id="l-mata" aria-label="Tampilkan kata sandi" aria-pressed="false" aria-controls="l-sandi">${ikon('mata')}</button></div>
        <div id="galat-sandi"></div></div>
      <button class="btn btn-hijau login-kirim" id="l-kirim" data-label-proses="Memproses…">${ikon('kunci')}Masuk</button>
      <p class="login-lupa">Lupa kata sandi? Hubungi admin POSBAKUM untuk diatur ulang.</p>
      <p class="login-kembali"><a class="tautan-aksi" href="#beranda">Kembali ke Beranda</a></p>
      </div></form>`);
  /* Pesan tidak dibuang di render pertama: router dapat merender
     login dua kali (hashchange + rute) dan pesan harus tetap ada.
     Dibuang sesudah berhasil masuk (selesaiMasuk). */
  if (pesanSesiHabis) {
    const wadahGalatAwal = $('#login-galat');
    if (wadahGalatAwal) wadahGalatAwal.innerHTML =
      `<div class="peringatan-kotak" role="alert" data-sesi-habis="1"><b>Sesi berakhir.</b> ${esc(pesanSesiHabis)}</div>`;
  }
  const tandai = (id, galatId, pesan) => {
    const f = document.getElementById(id);
    if (pesan) { f.setAttribute('aria-invalid','true');
      document.getElementById(galatId).innerHTML = `<p class="galat" role="alert">${esc(pesan)}</p>`; }
    else { f.removeAttribute('aria-invalid'); document.getElementById(galatId).innerHTML = ''; }
    return !pesan;
  };
  let sedangMasuk = false;
  const tampilGalatMasuk = (err, konteks) => {
    const wadahGalat = $('#login-galat'); if (!wadahGalat) return;
    wadahGalat.innerHTML = galatKotak(err, false, konteks);
    const g = $('#login-galat .galat-kotak');
    if (g) { g.setAttribute('tabindex','-1'); g.focus(); }
  };
  /* Sukses masuk (nama pengguna maupun Google): persis alur lama —
     token + pengguna disimpan, auth.boot dari _sesudah dipakai bila
     ada (backend lama: boot + dash sejajar), lalu Ruang Petugas. */
  const selesaiMasuk = async d => {
    API.setToken(d.token); S.pengguna = d.pengguna; API.setPengguna(d.pengguna);
    aktivitasTerakhir = Date.now(); pesanSesiHabis = '';
    let b = API.dariCache('auth.boot', {});
    if (!b) { // backend lama tanpa _sesudah: boot + dash sejajar, bukan berurutan
      API.prefetch([['dash.data', {}]], true);
      b = await API.panggil('auth.boot', {}).catch(() => null);
    }
    if (b) { S.pengguna = b.pengguna || S.pengguna; S.badge = b.badge || {}; }
    location.hash = '#staf-dashboard';
    prefetchPeran();
  };
  tanganiCredentialGoogle = async (res, nonce) => {
    if (sedangMasuk) return;
    let credential = res && res.credential;
    if (!credential || !nonce) {
      tampilGalatMasuk(new Error('Masuk dengan Google belum berhasil. Coba lagi, atau masuk dengan nama pengguna.'), 'masuk-google');
      return;
    }
    sedangMasuk = true;
    const wadahGalat = $('#login-galat'); if (wadahGalat) wadahGalat.innerHTML = '';
    const wadah = document.getElementById('google-tombol');
    const status = document.getElementById('google-status');
    if (wadah) { wadah.classList.add('google-sibuk'); wadah.setAttribute('aria-busy','true'); }
    if (status) status.textContent = 'Memproses masuk Google…';
    try {
      /* auth.googleLogin {credential, nonce, perangkat} +
         auth.boot + dash.data dalam 1 panggilan lewat _sesudah
         (kontrak persis backend v1.8.9, tanpa action cadangan).
         Credential/nonce hanya hidup di variabel ini, tidak disimpan. */
      const d = await API.panggil('auth.googleLogin',
        { credential, nonce, perangkat: perangkatKunjungan() },
        { sesudah: [['auth.boot', {}], ['dash.data', {}]] });
      credential = '';
      await selesaiMasuk(d);
    } catch (err) { tampilGalatMasuk(err, 'masuk-google'); }
    finally {
      credential = '';
      sedangMasuk = false;
      /* Nonce sekali pakai dibuang; render ulang tombol dengan
         nonce baru bila masih di halaman login dan belum masuk. */
      gisNonceAktif = '';
      const wadahNonce = document.getElementById('google-tombol');
      if (wadahNonce && location.hash === '#login' && !S.pengguna) {
        delete wadahNonce.dataset.googleSiap;
        gisLebarTerpasang = 0; gisTemaTerpasang = '';
        pasangTombolGoogle();
      }
      if (wadah && wadah.isConnected) { wadah.classList.remove('google-sibuk'); wadah.removeAttribute('aria-busy'); }
      if (status && status.isConnected && location.hash === '#login') status.textContent = '';
    }
  };
  pasangTombolGoogle(); // malas: hanya halaman ini, hanya bila Client ID terisi
  /* Tombol mata: tampil/sembunyi kata sandi. Fokus kembali ke
     input agar alur keyboard tidak putus; label dan aria-pressed
     mengikuti keadaan. */
  const mata = $('#l-mata');
  if (mata) mata.onclick = () => {
    const sandi = $('#l-sandi'); if (!sandi) return;
    const tampil = sandi.type === 'password';
    sandi.type = tampil ? 'text' : 'password';
    mata.setAttribute('aria-pressed', String(tampil));
    mata.setAttribute('aria-label',
      tampil ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
    mata.innerHTML = ikon(tampil ? 'mata-coret' : 'mata');
    sandi.focus({ preventScroll: true });
    const akhir = sandi.value.length;
    try { sandi.setSelectionRange(akhir, akhir); } catch (e) {}
  };
  $('#form-login').onsubmit = async e => {
    e.preventDefault(); if (sedangMasuk) return;
    $('#login-galat').innerHTML = '';
    const okUser = tandai('l-user', 'galat-user', $('#l-user').value.trim() ? '' : 'Nama pengguna belum diisi.');
    const okSandi = tandai('l-sandi', 'galat-sandi', $('#l-sandi').value ? '' : 'Kata sandi belum diisi.');
    if (!okUser || !okSandi) { $(okUser ? '#l-sandi' : '#l-user').focus(); return; }
    sedangMasuk = true;
    try {
      // Turbo2: login + auth.boot + dash.data dalam 1 panggilan lewat _sesudah.
      const d = await sibuk($('#l-kirim'), () => API.panggil('auth.login',
        { username: $('#l-user').value.trim(), sandi: $('#l-sandi').value,
          perangkat: perangkatKunjungan() },
        { sesudah: [['auth.boot', {}], ['dash.data', {}]] }));
      await selesaiMasuk(d);
    } catch (err) { tampilGalatMasuk(err, 'masuk'); }
    finally { sedangMasuk = false; }
  };
}

/* Formulir terstruktur umum: fields [{k,label,jenis,opsi:[[v,l]],penuh,wajib,bantu}] */
function fieldHtml(f, nilai) {
  const v = nilai == null ? '' : nilai, id = 'f-' + f.k;
  if (f.jenis === 'saklar') return `<div class="field ${f.penuh?'lebar-penuh':''}"><label class="saklar"><input type="checkbox" id="${id}" ${aktifNilai(v)?'checked':''}>${esc(f.label)}</label></div>`;
  const kontrol = f.jenis === 'textarea' ? `<textarea id="${id}" ${f.wajib?'required':''} ${f.maks?`maxlength="${f.maks}"`:''}>${esc(v)}</textarea>`
    : f.jenis === 'select' ? `<select id="${id}">${(f.opsi||[]).map(([ov,ol]) => `<option value="${esc(ov)}" ${String(ov)===String(v)?'selected':''}>${esc(ol)}</option>`).join('')}</select>`
    : `<input id="${id}" type="${f.jenis||'text'}" value="${esc(v)}" ${f.wajib?'required':''} ${f.maks?`maxlength="${f.maks}"`:''} ${f.langkah?`step="${f.langkah}"`:''}>`;
  return `<div class="field ${f.penuh?'lebar-penuh':''}"><label for="${id}">${esc(f.label)}${f.wajib?' *':''}</label>${kontrol}
    ${f.bantu ? `<p class="bantu">${esc(f.bantu)}</p>` : ''}</div>`;
}
function nilaiSaklar(asli, aktif) {
  const a = String(asli == null ? '' : asli).trim();
  if (/^(ya|tidak)$/i.test(a)) return aktif ? 'YA' : 'TIDAK';
  if (/^(true|false)$/i.test(a)) return aktif ? 'true' : 'false';
  if (/^(aktif|nonaktif)$/i.test(a)) return aktif ? 'AKTIF' : 'NONAKTIF';
  return aktif ? '1' : '0';
}
function bacaForm(fields, asli) {
  const data = Object.assign({}, asli || {});
  fields.forEach(f => { const el = $('#f-' + f.k); if (!el) return;
    data[f.k] = f.jenis === 'saklar' ? nilaiSaklar((asli||{})[f.k], el.checked)
      : f.jenis === 'number' ? (el.value === '' ? '' : +el.value) : el.value.trim ? el.value.trim() : el.value; });
  return data;
}
function formModal(judul, fields, asli, simpan, ekstraHtml, galatKhusus) {
  modal(judul, `<form id="form-modal">${fields.map(f => fieldHtml(f, (asli||{})[f.k])).join('')}${ekstraHtml || ''}
    <div id="modal-galat"></div>
    <div class="aksi"><button class="btn btn-hijau" id="m-simpan">Simpan</button>
    <button type="button" class="btn btn-garis" data-aksi="tutup-modal">Batal</button></div></form>`);
  $('#form-modal').onsubmit = async e => {
    e.preventDefault();
    try { await sibuk($('#m-simpan'), () => simpan(bacaForm(fields, asli))); tutupModal(); toast('Tersimpan di server.'); rute(); }
    catch (err) { $('#modal-galat').innerHTML = galatKhusus ? galatKhusus(err) : galatKotak(err, false); }
  };
}
/* Panel daftar + tambah/ubah yang benar-benar memanggil API lewat cfg.simpan */
function panelCrud(cfg) {
  const id = cfg.id;
  const tombolTambah = cfg.tambah === false ? '' : `<button class="btn btn-hijau btn-kecil${cfg.tombolEkstra ? '' : ' kanan-auto'}" data-tambah="${id}">${ikon('tambah')}Tambah</button>`;
  return `<section class="kartu panel u-mt-16px" >
    <div class="panel-kepala"><h2>${esc(cfg.judul)}</h2>
      ${cfg.tombolEkstra ? `<div class="panel-aksi">${cfg.tombolEkstra}${tombolTambah}</div>` : tombolTambah}</div>
    ${cfg.catatan ? `<p class="catatan">${esc(cfg.catatan)}</p>` : ''}
    ${cfg.items.length ? `<div class="tabel-gulir"><table><thead><tr>${cfg.kolom.map(k => `<th>${esc(k[1])}</th>`).join('')}${cfg.tanpaTindakan ? '' : '<th>Tindakan</th>'}</tr></thead>
      <tbody>${cfg.items.map((r,i) => `<tr>${cfg.kolom.map(k => `<td data-label="${esc(k[1])}">${k[2] ? k[2](r) : esc(r[k[0]] == null || r[k[0]] === '' ? '—' : r[k[0]])}</td>`).join('')}
        ${cfg.tanpaTindakan ? '' : `<td class="tanpa-label"><div class="deret">
        ${cfg.ubah === false ? '' : `<button class="btn btn-garis btn-kecil" data-ubah="${id}:${i}">Ubah</button>`}
        ${(cfg.aksi || []).map((a,j) => (!a.tampil || a.tampil(r)) ? `<button class="btn ${a.merah?'btn-merah':'btn-garis'} btn-kecil" data-aksi-baris="${id}:${j}:${i}">${esc(a.label)}</button>` : '').join('')}
        </div></td>`}</tr>`).join('')}</tbody></table></div>`
      : `<p class="catatan">Belum ada data pada daftar ini. ${cfg.tambah === false ? '' : 'Gunakan tombol Tambah.'}</p>`}
  </section>`;
}
function pasangCrud(daftarCfg) {
  daftarCfg.forEach(cfg => {
    const t = $(`[data-tambah="${cfg.id}"]`);
    if (t) t.onclick = () => formModal('Tambah ' + cfg.judul, cfg.fields, cfg.bawaan || {}, d => cfg.simpan(d, null), '', cfg.galatKhusus);
    $$(`[data-ubah^="${cfg.id}:"]`).forEach(b => b.onclick = () => {
      const r = cfg.items[+b.dataset.ubah.split(':')[1]];
      formModal('Ubah ' + cfg.judul, cfg.fields, r, d => cfg.simpan(d, r), '', cfg.galatKhusus);
    });
    $$(`[data-aksi-baris^="${cfg.id}:"]`).forEach(b => b.onclick = () => {
      const [, j, i] = b.dataset.aksiBaris.split(':'); cfg.aksi[+j].jalan(cfg.items[+i], b);
    });
  });
}
const OPSI_STATUS_AKTIF = [['AKTIF','Aktif'],['NONAKTIF','Nonaktif']];
const OPSI_STATUS_DRAF = [['AKTIF','Aktif (publik)'],['DRAF','Draf (belum publik)'],['NONAKTIF','Nonaktif']];

/* Hari ini WIB (Asia/Jakarta) untuk KPI hari ini & kalender, apa pun
   zona waktu perangkat petugas. */
function isoJakarta(tambahHari) {
  const kini = new Date(Date.now() + (tambahHari || 0) * 864e5);
  const bagian = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta',
    year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(kini);
  const ambil = t => (bagian.find(x => x.type === t) || {}).value || '';
  return ambil('year') + '-' + ambil('month') + '-' + ambil('day');
}
/* Label status sudut pandang petugas (pilStatus publik memakai
   "Dibatalkan oleh Anda" dsb, tidak dipakai di Ruang Petugas). */
const STATUS_PENDEK = { MENUNGGU: 'Menunggu konfirmasi', TERKONFIRMASI: 'Terkonfirmasi',
  JADWAL_BARU_DIAJUKAN: 'Jadwal baru diajukan', SELESAI: 'Selesai', TIDAK_HADIR: 'Tidak hadir',
  DIBATALKAN_PEMOHON: 'Dibatalkan pemohon', DIBATALKAN_PETUGAS: 'Dibatalkan petugas',
  TIDAK_DAPAT_DILAYANI: 'Belum dapat dilayani' };
const pilStatusPetugas = st => `<span class="status-pil ${(ambilPeta(STATUS, st) || [st, 'st-selesai'])[1]}">${esc(ambilPeta(STATUS_PENDEK, st) || st || '—')}</span>`;
async function stafDashboard(seq) {
  const d = await API.panggil('dash.data', {});
  const k = d.kpi || {};
  S.badge = { menunggu: k.menunggu || 0, jadwalBaru: k.jadwalBaru || 0 }; // badge menu+lonceng ikut data terbaru
  const terdekat = d.janjiTerdekat || [];
  const kapasitas = d.kapasitasHariIni || [];
  const totalKapasitas = kapasitas.reduce((a, s) => a + (+s.kapasitas || 0), 0);
  const totalTerisi = kapasitas.reduce((a, s) => a + (+s.terisi || 0), 0);
  const slotPenuh = kapasitas.filter(s => (+s.sisa || 0) <= 0).length;
  const hariIniIso = isoJakarta(0);
  // Panel Perlu Perhatian: hanya dari angka/keadaan yang diterima server.
  const perhatian = [];
  if ((+k.menunggu || 0) > 0) perhatian.push(['jam', `${k.menunggu} janji menunggu konfirmasi`,
    'Tinjau yang tanggalnya terdekat dulu.', 'MENUNGGU']);
  if ((+k.jadwalBaru || 0) > 0) perhatian.push(['kalender', `${k.jadwalBaru} jadwal baru diajukan`,
    'Menunggu tanggapan pemohon/petugas.', 'JADWAL_BARU_DIAJUKAN']);
  if (slotPenuh > 0) perhatian.push(['info', `${slotPenuh} jam layanan hari ini sudah penuh`,
    'Kapasitas jam tersebut habis; tawarkan jam lain.', '']);
  const belumIsi = [!waSiap() ? 'nomor WhatsApp layanan' : null,
    !set_('SYARAT_LAYANAN') ? 'syarat layanan' : null,
    !footerAktif().merek.alamat ? 'kontak/alamat' : null].filter(Boolean);
  if (belumIsi.length) perhatian.push(['atur', 'Pengaturan publik belum lengkap',
    belumIsi.join(', ') + ' belum diisi; bagian publiknya nonaktif/tersembunyi sampai diisi admin.', 'pengaturan']);
  // Kalender bulan (state modul, WIB, Senin pertama): klik tanggal
  // menyaring Janji Temu pada tanggal itu. Tanpa titik/hitungan/libur
  // karangan — hanya tanggal dan cincin emas hari ini.
  if (!KEADAAN_STAF.kalenderBulan) {
    const [t0, b0] = hariIniIso.split('-').map(Number);
    KEADAAN_STAF.kalenderBulan = { tahun: t0, bulan: b0 };
  }
  const { tahun: thn, bulan: bln } = KEADAAN_STAF.kalenderBulan;
  const geserAwal = (new Date(thn, bln - 1, 1).getDay() + 6) % 7;
  const jumlahHari = new Date(thn, bln, 0).getDate();
  const selKalender = [];
  for (let i = 0; i < geserAwal; i++) selKalender.push('<span class="kal-sel kosong" aria-hidden="true"></span>');
  for (let tgl = 1; tgl <= jumlahHari; tgl++) {
    const iso = thn + '-' + String(bln).padStart(2, '0') + '-' + String(tgl).padStart(2, '0');
    selKalender.push(`<a class="kal-sel${iso === hariIniIso ? ' hari-ini' : ''}" href="#staf-janji"
      data-tanggal-filter="${iso}" aria-label="Lihat janji ${esc(tglTampil(iso))}${iso === hariIniIso ? ' (hari ini)' : ''}"
      title="${esc(tglTampil(iso))}${iso === hariIniIso ? ' (hari ini)' : ''}">${tgl}</a>`);
  }
  const maksKapasitas = Math.max(1, ...kapasitas.map(s => +s.kapasitas || 0));
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('dashboard','Ruang Petugas POSBAKUM','Antrean janji temu dan kapasitas hari ini.', `
    <div class="kpi">
      <a class="kartu sorot kpi-kartu" href="#staf-janji" data-kpi-filter="menunggu">
        <span class="kpi-ikon" aria-hidden="true">${ikon('jam')}</span>
        <span class="label">Menunggu konfirmasi</span><span class="nilai">${esc(k.menunggu ?? 0)}</span>
        <span class="ket">Tinjau yang terdekat dulu</span></a>
      <a class="kartu kpi-kartu" href="#staf-janji" data-kpi-filter="hari-ini">
        <span class="kpi-ikon" aria-hidden="true">${ikon('kalender')}</span>
        <span class="label">Janji hari ini</span><span class="nilai">${esc(k.hariIni ?? 0)}</span>
        <span class="ket">${esc(tglTampil(hariIniIso))} (WIB)</span></a>
      <a class="kartu kpi-kartu" href="#staf-janji" data-kpi-filter="jadwal-baru">
        <span class="kpi-ikon" aria-hidden="true">${ikon('segar')}</span>
        <span class="label">Jadwal baru diajukan</span><span class="nilai">${esc(k.jadwalBaru ?? 0)}</span>
        <span class="ket">Menunggu tanggapan</span></a>
      <a class="kartu kpi-kartu" href="#staf-janji" data-kpi-filter="tujuh-hari">
        <span class="kpi-ikon" aria-hidden="true">${ikon('grafik')}</span>
        <span class="label">Tujuh hari ke depan</span><span class="nilai">${esc(k.tujuhHari ?? 0)}</span>
        <span class="ket">Permohonan aktif menurut server</span></a>
    </div>
    <div class="dash-kisi dash-kisi-utama">
      <div class="dash-kolom">
        <section class="kartu panel panel-grafik"><div class="panel-kepala"><h2>Kapasitas Hari Ini</h2>
          <a class="btn btn-garis btn-kecil kanan-auto" href="#staf-jadwal">Jadwal &amp; libur</a></div>
          <div class="panel-isi">
          ${kapasitas.length ? `<p class="catatan u-mb-14px" >Terisi ${totalTerisi} dari ${totalKapasitas} tempat pada ${kapasitas.length} jam layanan ${esc(tglTampil(hariIniIso))}, dari data server.</p>
            <div class="grafik-kapasitas" aria-hidden="true">${kapasitas.map(s => `
              <div class="kap-baris"><span class="kap-jam"><b>${jamTampil(s.jamMulai)}</b><small>${esc(ambilPeta(CARA, s.cara)||s.cara||'')}</small></span>
              <span class="kap-rel"><i class="${(+s.sisa||0)<=0?'penuh':''}" data-lebar-persen="${Math.round((+s.terisi||0)/maksKapasitas*100)}"></i>
              <em data-kiri-persen="${Math.round((+s.kapasitas||0)/maksKapasitas*100)}"></em></span>
              <span class="kap-nilai angka">${esc(s.terisi)} dari ${esc(s.kapasitas)}${(+s.sisa||0)<=0?' · penuh':''}</span></div>`).join('')}</div>
            <p class="catatan">Batang hijau = terisi; garis emas = batas kapasitas jam tersebut.</p>
            <details class="tabel-alternatif"><summary>Lihat kapasitas sebagai tabel</summary>
              <div class="tabel-gulir"><table><thead><tr><th>Jam</th><th>Cara</th><th>Terisi</th><th>Kapasitas</th><th>Sisa</th></tr></thead>
              <tbody>${kapasitas.map(s => `<tr><td data-label="Jam">${jamTampil(s.jamMulai)}–${jamTampil(s.jamSelesai)} WIB</td>
                <td data-label="Cara">${esc(ambilPeta(CARA, s.cara)||s.cara||'')}</td><td class="angka" data-label="Terisi">${esc(s.terisi)}</td>
                <td class="angka" data-label="Kapasitas">${esc(s.kapasitas)}</td><td class="angka" data-label="Sisa">${esc(s.sisa)}</td></tr>`).join('')}</tbody></table></div>
            </details>`
            : '<p class="catatan">Tidak ada jam layanan hari ini.</p>'}
          </div></section>
        <section class="kartu panel"><div class="panel-kepala"><h2>Janji Terdekat</h2>
          <a class="btn btn-garis btn-kecil kanan-auto" href="#staf-janji">Semua janji</a></div>
          ${terdekat.length ? `<ul class="daftar-janji">${terdekat.map(j => `<li>
            <span class="avatar-petugas" aria-hidden="true">${esc(inisialNama(j.Nama))}</span>
            <span class="janji-teks"><b>${esc(j.Nama)}</b>
              <small><span class="kode">${esc(j.Kode)}</span> · ${tglPendek(j.Tanggal)}, ${jamTampil(j.JamMulai)} WIB · ${esc(ambilPeta(CARA_LABEL, j.Cara)||j.Cara)}</small></span>
            ${pilStatusPetugas(j.Status)}
            <button class="btn btn-garis btn-kecil" data-detail="${esc(j.JanjiID)}">Tinjau</button></li>`).join('')}</ul>`
            : '<p class="catatan">Belum ada janji mendatang.</p>'}
          <p class="catatan">Nomor WhatsApp dan ringkasan kebutuhan hanya terlihat pada detail, tidak pernah ke publik.</p></section>
      </div>
      <div class="dash-kolom">
        <section class="kartu panel panel-perhatian" id="perlu-perhatian" tabindex="-1"><div class="panel-kepala"><h2>Perlu Perhatian</h2></div>
          <div class="panel-isi">
          ${perhatian.length ? `<ul class="daftar-perhatian">${perhatian.map(([ic, judulP, ket, aksi]) => `<li>
            <span class="perhatian-ikon" aria-hidden="true">${ikon(ic)}</span>
            <span class="perhatian-teks"><b>${esc(judulP)}</b><small>${esc(ket)}</small></span>
            ${aksi === 'pengaturan'
              ? (admin_() ? '<a class="btn btn-garis btn-kecil" href="#staf-pengaturan">Buka</a>' : '')
              : aksi ? `<a class="btn btn-garis btn-kecil" href="#staf-janji" data-saring-status="${aksi}">Buka</a>`
              : '<a class="btn btn-garis btn-kecil" href="#staf-jadwal">Buka</a>'}</li>`).join('')}</ul>`
            : '<p class="catatan">Tidak ada antrean menunggu, jadwal baru, jam penuh, atau peringatan kesiapan pada data saat ini.</p>'}
          ${admin_() ? `<p class="perhatian-kaki"><a class="tautan-aksi" href="#staf-notifikasi">${ikon('lonceng')}Buka Notifikasi WhatsApp</a></p>` : ''}
          </div></section>
        <section class="kartu panel panel-kalender"><div class="panel-kepala">
          <button type="button" class="tombol-kalender" data-kalender-geser="-1" aria-label="Bulan sebelumnya">${ikon('panah')}</button>
          <h2>${esc(BULAN[bln - 1] + ' ' + thn)}</h2>
          <button type="button" class="tombol-kalender kanan" data-kalender-geser="1" aria-label="Bulan berikutnya">${ikon('panah')}</button></div>
          <div class="panel-isi">
            <div class="kal-kepala" aria-hidden="true">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(h => `<span>${h}</span>`).join('')}</div>
            <div class="kal-kisi">${selKalender.join('')}</div>
            <p class="catatan u-mt-12px" >Cincin emas = hari ini (WIB). Klik tanggal untuk melihat janji pada tanggal itu.</p>
          </div></section>
      </div>
    </div>`, '<button class="btn btn-hijau" id="btn-manual">Catat janji manual</button>');
  pasangKeluar(); pasangDetailJanji();
  $('#btn-manual').onclick = formJanjiManual;
  // KPI/perhatian/kalender membuka Janji Temu dengan saringan terisi.
  // Tujuh hari tanpa preset rentang: definisi KPI server hanya janji
  // aktif, sedangkan saringan daftar memuat semua status, jadi rentang
  // preset akan menampilkan hitungan yang tidak sama dengan KPI.
  const keJanji = ubah => { const F = saringanJanjiBawaan(''); ubah(F); stafJanji._f = F; };
  $$('[data-kpi-filter]').forEach(a => a.addEventListener('click', () => {
    const jenis = a.dataset.kpiFilter;
    keJanji(F => {
      if (jenis === 'menunggu') F.status = 'MENUNGGU';
      else if (jenis === 'jadwal-baru') F.status = 'JADWAL_BARU_DIAJUKAN';
      else if (jenis === 'hari-ini') { F.tanggalDari = hariIniIso; F.tanggalSampai = hariIniIso; }
    });
  }));
  $$('[data-saring-status]').forEach(a => a.addEventListener('click', () =>
    keJanji(F => { F.status = a.dataset.saringStatus; })));
  $$('[data-tanggal-filter]').forEach(a => a.addEventListener('click', () =>
    keJanji(F => { F.tanggalDari = a.dataset.tanggalFilter; F.tanggalSampai = a.dataset.tanggalFilter; })));
  $$('[data-kalender-geser]').forEach(b => b.onclick = () => {
    const geser = +b.dataset.kalenderGeser;
    const d = new Date(thn, bln - 1 + geser, 1);
    KEADAAN_STAF.kalenderBulan = { tahun: d.getFullYear(), bulan: d.getMonth() + 1 };
    KEADAAN_STAF.fokusKalender = geser;
    rute({ diam: true, gulir: window.scrollY });
  });
  if (KEADAAN_STAF.fokusKalender) {
    const b = $(`[data-kalender-geser="${KEADAAN_STAF.fokusKalender}"]`);
    KEADAAN_STAF.fokusKalender = 0;
    if (b) b.focus({ preventScroll: true });
  }
  if (KEADAAN_STAF.gulirPerhatian) {
    KEADAAN_STAF.gulirPerhatian = false;
    const panel = $('#perlu-perhatian');
    if (panel) { panel.scrollIntoView({ block: 'start' }); panel.focus({ preventScroll: true }); }
  }
}
function pasangDetailJanji() { $$('[data-detail]').forEach(b => b.onclick = () => detailJanji(b.dataset.detail)); }
function formJanjiManual() {
  const fields = [
    { k:'nama', label:'Nama pemohon', wajib:true }, { k:'noWA', label:'Nomor WhatsApp', wajib:true },
    { k:'cara', label:'Cara layanan', jenis:'select', opsi:Object.entries(CARA) },
    { k:'kategoriId', label:'Kategori kebutuhan', jenis:'select', opsi:(S.boot.kategoriKebutuhan||[]).map(k => [k.KategoriID, k.Nama]) },
    { k:'tanggal', label:'Tanggal', jenis:'date', wajib:true }, { k:'jamMulai', label:'Jam mulai', jenis:'time', wajib:true },
    { k:'ringkasan', label:'Ringkasan kebutuhan', jenis:'textarea', bantu:'Tanpa NIK atau uraian sensitif.' }];
  formModal('Catat Janji Manual', fields, {}, async d => {
    const h = await API.panggil('janji.manual', d);
    if (h && h.kode) setTimeout(() => toast('Janji manual tercatat. Kode: ' + h.kode), 50);
  });
}
async function detailJanji(janjiId) {
  modal('Detail Janji', '<div class="memuat"><div class="spin"></div>Memuat…</div>');
  let d;
  try { d = await API.panggil('janji.detail', { janjiId }); }
  catch (e) { modal('Detail Janji', galatKotak(e, false)); return; }
  const j = d.janji || {};
  /* Transisi status terbatas (v2.5.6): daftar dari server
     (transisiDiizinkan) menang bila dikirim; selain itu peta
     peran ini. Status akhir tidak dibuka lagi oleh PETUGAS;
     ADMIN membuka status akhir hanya dengan alasan koreksi.
     Server tetap penjaga akhir transisi. */
  const TRANSISI_PETUGAS = {
    MENUNGGU: ['TERKONFIRMASI', 'TIDAK_DAPAT_DILAYANI', 'DIBATALKAN_PETUGAS'],
    TERKONFIRMASI: ['SELESAI', 'TIDAK_HADIR', 'DIBATALKAN_PETUGAS'],
    JADWAL_BARU_DIAJUKAN: ['DIBATALKAN_PETUGAS'] };
  const dariServer = Array.isArray(d.transisiDiizinkan) ? d.transisiDiizinkan
    : Array.isArray(j.transisiDiizinkan) ? j.transisiDiizinkan : null;
  const transisi = (dariServer || (admin_()
      ? Object.keys(STATUS).filter(x => x !== j.Status)
      : (ambilPeta(TRANSISI_PETUGAS, j.Status) || [])))
    .filter(x => ambilPeta(STATUS, x) && x !== j.Status);
  const bolehUsulJadwal = ['MENUNGGU', 'TERKONFIRMASI'].includes(j.Status);
  modal('Janji ' + (j.Kode || ''), `
    <div class="deret">${pilStatus(j.Status)}<span class="kecil">Sumber: ${esc(j.Sumber || '—')}</span></div>
    <dl class="rincian u-mt-12px" >
      <dt>Nama</dt><dd>${esc(j.Nama)}</dd><dt>Nomor WhatsApp</dt><dd>${esc(j.NoWA)}</dd>
      <dt>Cara</dt><dd>${esc(ambilPeta(CARA, j.Cara)||j.Cara)}</dd>
      <dt>Kategori</dt><dd>${esc(((S.boot.kategoriKebutuhan||[]).find(k => k.KategoriID===j.KategoriID)||{}).Nama || j.KategoriID || '—')}</dd>
      <dt>Waktu</dt><dd>${tglTampil(j.Tanggal)}, ${jamTampil(j.JamMulai)}–${jamTampil(j.JamSelesai)} WIB</dd>
      ${j.UsulanTanggal ? `<dt>Usulan</dt><dd>${tglTampil(j.UsulanTanggal)}, ${jamTampil(j.UsulanJamMulai)}–${jamTampil(j.UsulanJamSelesai)} WIB</dd>` : ''}
      <dt>Ringkasan</dt><dd>${esc(j.Ringkasan || '—')}</dd>
      <dt>Pesan publik</dt><dd>${esc(j.PesanPublik || '—')}</dd>
      ${admin_() ? `<dt>Catatan internal</dt><dd>${esc(j.CatatanInternal || '—')}</dd>` : ''}
      <dt>Dibuat</dt><dd>${waktuTampil(j.DibuatPada)}</dd>
    </dl>
    ${(d.riwayat||[]).length ? `<h3 class="u-margin-20px-0-8px">Riwayat</h3><ol class="garis-waktu">
      ${d.riwayat.map(r => `<li class="beres"><span class="simpul">${ikon('centang')}</span><div>
        <b>${esc((ambilPeta(STATUS, r.StatusBaru)||[r.StatusBaru||'—'])[0])}</b>
        <span>${waktuTampil(r.DibuatPada)} · ${esc(r.PelakuJenis||'')}${r.PesanPublik ? ' — ' + esc(r.PesanPublik) : ''}</span></div></li>`).join('')}</ol>` : ''}
    <h3 class="u-margin-20px-0-12px">Tindakan</h3>
    ${transisi.length ? `<div class="field"><label for="d-status">Ubah status</label>
      <select id="d-status">${transisi.map(x => `<option value="${x}">${ambilPeta(STATUS, x)[0]}</option>`).join('')}</select>
      <p class="bantu">Hanya perubahan status yang diizinkan untuk peran Anda yang ditampilkan.</p></div>
    <div class="field"><label for="d-pesan">Pesan publik untuk pemohon</label><textarea id="d-pesan"></textarea>
      <p class="bantu">Wajib sopan untuk pembatalan petugas / tidak dapat dilayani. Tanpa penilaian sensitif.</p></div>
    ${admin_() ? `<div class="field"><label for="d-catatan">Catatan internal (khusus admin, tidak pernah ke publik)</label><textarea id="d-catatan">${esc(j.CatatanInternal||'')}</textarea></div>
    <div class="field"><label for="d-koreksi">Alasan koreksi admin (bila membuka status akhir)</label><input id="d-koreksi"></div>` : ''}
    <div id="d-galat"></div>
    <div class="aksi"><button class="btn btn-hijau" id="d-simpan-status">Simpan status</button>
      ${bolehUsulJadwal ? '<button class="btn btn-garis" id="d-usul">Usulkan jadwal baru…</button>' : ''}
      <button class="btn btn-garis" data-aksi="tutup-modal">Tutup</button></div>`
    : `<p class="catatan">Status janji ini sudah akhir dan tidak dapat diubah dari peran Anda.${admin_() ? '' : ' Bila perlu koreksi, sampaikan kepada admin.'}</p>
    <div class="aksi"><button class="btn btn-garis" data-aksi="tutup-modal">Tutup</button></div>`}
    <div id="d-wadah-usul"></div>`);
  const btnSimpanStatus = $('#d-simpan-status');
  if (btnSimpanStatus) btnSimpanStatus.onclick = async e => {
    const muatan = { janjiId, status: $('#d-status').value,
      pesanPublik: $('#d-pesan').value.trim() };
    if (admin_()) { // CatatanInternal hanya dikirim admin
      muatan.catatanInternal = $('#d-catatan') ? $('#d-catatan').value.trim() : '';
      muatan.alasanKoreksi = $('#d-koreksi') ? $('#d-koreksi').value.trim() : '';
    }
    try { await sibuk(e.currentTarget, () => API.panggil('janji.ubahStatus', muatan));
      tutupModal(); toast('Status janji diperbarui.'); rute();
    } catch (err) { $('#d-galat').innerHTML = galatKotak(err, false); }
  };
  const btnUsul = $('#d-usul');
  if (btnUsul) btnUsul.onclick = () => {
    $('#d-wadah-usul').innerHTML = `<div class="kartu u-padding-18px-mt-16px" ><b>Usulan jadwal baru</b>
      <p class="catatan u-margin-6px-0-12px" >Jam usulan ditahan server sampai pemohon menerima atau menolaknya.</p>
      <div class="field-dua"><div class="field"><label for="d-tanggal">Tanggal</label><input id="d-tanggal" type="date"></div>
      <div class="field"><label for="d-jam">Jam mulai</label><input id="d-jam" type="time"></div></div>
      <div class="field"><label for="d-pesan-usul">Pesan publik</label><textarea id="d-pesan-usul"></textarea></div>
      <button class="btn btn-hijau" id="d-kirim-usul">Kirim usulan</button></div>`;
    $('#d-kirim-usul').onclick = async e => {
      if (!$('#d-tanggal').value || !$('#d-jam').value) return toast('Isi tanggal dan jam usulan.', true);
      try { await sibuk(e.currentTarget, () => API.panggil('janji.jadwalUlangStaf', { janjiId,
        tanggal: $('#d-tanggal').value, jamMulai: $('#d-jam').value, pesanPublik: $('#d-pesan-usul').value.trim() }));
        tutupModal(); toast('Usulan jadwal dikirim.'); rute();
      } catch (err) { $('#d-galat').innerHTML = galatKotak(err, false); }
    };
  };
}
async function stafJanji(seq) {
  const F = stafJanji._f || (stafJanji._f = { q:'', status:'', cara:'', tanggalDari:'', tanggalSampai:'', kategoriId:'', halaman:1, perHalaman:20 });
  const d = await API.panggil('janji.list', F);
  const totalHal = Math.max(1, Math.ceil((d.total||0) / (d.perHalaman || F.perHalaman)));
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('janji','Janji Temu','Antrean kerja petugas. Detail memuat nomor WhatsApp pemohon.', `
    <div class="isi-pad"><section class="kartu panel">
      <form class="saringan-form" id="form-saring-janji">
        <div class="field"><label for="fj-q">Cari kode/nama</label><input id="fj-q" value="${esc(F.q)}"></div>
        <div class="field"><label for="fj-status">Status</label><select id="fj-status"><option value="">Semua</option>
          ${Object.entries(STATUS).map(([k,v]) => `<option value="${k}" ${F.status===k?'selected':''}>${v[0]}</option>`).join('')}</select></div>
        <div class="field"><label for="fj-cara">Cara</label><select id="fj-cara"><option value="">Semua</option>
          ${Object.entries(CARA).map(([k,v]) => `<option value="${k}" ${F.cara===k?'selected':''}>${v}</option>`).join('')}</select></div>
        <div class="field"><label for="fj-kat">Kategori</label><select id="fj-kat"><option value="">Semua</option>
          ${(S.boot.kategoriKebutuhan||[]).map(k => `<option value="${esc(k.KategoriID)}" ${F.kategoriId===k.KategoriID?'selected':''}>${esc(k.Nama)}</option>`).join('')}</select></div>
        <div class="field"><label for="fj-dari">Dari tanggal</label><input id="fj-dari" type="date" value="${esc(F.tanggalDari)}"></div>
        <div class="field"><label for="fj-sampai">Sampai</label><input id="fj-sampai" type="date" value="${esc(F.tanggalSampai)}"></div>
        <button class="btn btn-hijau">Saring</button>
      </form>
      ${(d.items||[]).length ? `<div class="tabel-gulir"><table><thead><tr><th>Kode</th><th>Pemohon</th><th>Waktu</th><th>Cara</th><th>Status</th><th></th></tr></thead>
        <tbody>${d.items.map(j => `<tr><td class="kode" data-label="Kode">${esc(j.Kode)}</td><td data-label="Pemohon"><b>${esc(j.Nama)}</b></td>
          <td class="angka" data-label="Waktu">${tglPendek(j.Tanggal)}<br>${jamTampil(j.JamMulai)} WIB</td><td data-label="Cara">${esc(ambilPeta(CARA_LABEL, j.Cara)||j.Cara)}</td>
          <td data-label="Status">${pilStatus(j.Status)}</td><td class="tanpa-label"><button class="btn btn-garis btn-kecil" data-detail="${esc(j.JanjiID)}">Detail</button></td></tr>`).join('')}</tbody></table></div>`
        : '<p class="catatan">Tidak ada janji yang cocok dengan saringan.</p>'}
      <div class="halaman-nav"><span class="kecil">${esc(d.total ?? 0)} janji · halaman ${esc(d.halaman || F.halaman)} dari ${totalHal}</span>
        <button class="btn btn-garis btn-kecil kanan-auto" id="hal-sebelum" ${F.halaman<=1?'disabled':''}>Sebelumnya</button>
        <button class="btn btn-garis btn-kecil" id="hal-berikut" ${F.halaman>=totalHal?'disabled':''}>Berikutnya</button></div>
    </section></div>`, '<button class="btn btn-hijau" id="btn-manual">Catat janji manual</button>');
  pasangKeluar(); pasangDetailJanji();
  $('#btn-manual').onclick = formJanjiManual;
  $('#form-saring-janji').onsubmit = e => { e.preventDefault();
    Object.assign(F, { q:$('#fj-q').value.trim(), status:$('#fj-status').value, cara:$('#fj-cara').value,
      kategoriId:$('#fj-kat').value, tanggalDari:$('#fj-dari').value, tanggalSampai:$('#fj-sampai').value, halaman:1 }); rute(); };
  $('#hal-sebelum').onclick = () => { F.halaman--; rute(); };
  $('#hal-berikut').onclick = () => { F.halaman++; rute(); };
}

async function stafJadwal(seq) {
  const d = await API.panggil('jadwal.list', {});
  const aturan = { id:'aturan', judul:'Aturan Jadwal Mingguan', items:d.aturan || [],
    catatan: admin_() ? 'Hari 1=Senin sampai 7=Minggu. Jam janji yang tersedia dibentuk server dari aturan tatap muka/online; aturan Konsultasi WhatsApp adalah jam konsultasi WA sendiri (bawaan Senin–Kamis 08.00–16.00 WIB bila belum ada barisnya) dan tidak membuat slot janji.' : 'Aturan mingguan dan hari libur/pengecualian hanya diubah admin; petugas dapat melihat jadwal di sini.',
    tambah: admin_(), ubah: admin_(),
    kolom: [['Cara','Cara',r=>esc(ambilPeta(CARA_JADWAL, r.Cara)||r.Cara)],['Hari','Hari',r=>esc(HARI[+r.Hari]||r.Hari)],
      ['JamMulai','Jam',r=>jamTampil(r.JamMulai)+'–'+jamTampil(r.JamSelesai)],['DurasiMenit','Durasi (mnt)'],
      ['JedaMenit','Jeda'],['Kapasitas','Kapasitas'],['Status','Status']],
    fields: [ {k:'Cara',label:'Cara layanan',jenis:'select',opsi:Object.entries(CARA_JADWAL)},
      {k:'Hari',label:'Hari',jenis:'select',opsi:HARI.slice(1).map((h,i)=>[String(i+1),h])},
      {k:'JamMulai',label:'Jam mulai',jenis:'time',wajib:true},{k:'JamSelesai',label:'Jam selesai',jenis:'time',wajib:true},
      {k:'DurasiMenit',label:'Durasi jam (menit)',jenis:'number',wajib:true},{k:'JedaMenit',label:'Jeda (menit)',jenis:'number'},
      {k:'Kapasitas',label:'Kapasitas per jam',jenis:'number',wajib:true},
      {k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_AKTIF} ],
    simpan: data => API.panggil('jadwal.simpanAturan', { data }) };
  const pengecualian = { id:'pengecualian', judul:'Hari Libur & Pengecualian', items:d.pengecualian || [],
    tambah: admin_(), ubah: admin_(), tanpaTindakan: !admin_(),
    catatan: (admin_() ? '' : 'Menambah, mengubah, menghapus, dan mengimpor hari libur/pengecualian hanya dapat dilakukan admin. ')
      + 'Pengecualian Semua cara dan Konsultasi WhatsApp berlaku untuk konsultasi WA; pengecualian tatap muka tidak menutup WA. Tanggal Idul Fitri dan Idul Adha mengikuti SKB 3 Menteri dan dapat bergeser mengikuti sidang isbat; admin dapat mengubahnya bila ada perubahan.',
    tombolEkstra: admin_() ? `<button type="button" class="btn btn-impor-libur btn-kecil" id="btn-impor-libur-2027" data-label-proses="Mengimpor\u2026">${ikon('kalender')}Impor Libur 2027</button>` : '',
    kolom: [['Tanggal','Tanggal',r=>tglTampil(r.Tanggal)],['Cara','Cara',r=>esc(r.Cara==='SEMUA'?'Semua':ambilPeta(CARA_JADWAL, r.Cara)||r.Cara)],
      ['Jenis','Jenis'],['KeteranganPublik','Keterangan publik'],['Status','Status']],
    fields: [ {k:'Tanggal',label:'Tanggal',jenis:'date',wajib:true},
      {k:'Cara',label:'Cara',jenis:'select',opsi:[['SEMUA','Semua cara']].concat(Object.entries(CARA_JADWAL))},
      {k:'Jenis',label:'Jenis',jenis:'select',opsi:[['TUTUP','Tutup / libur'],['JAM_KHUSUS','Jam khusus'],['KAPASITAS_KHUSUS','Kapasitas khusus']]},
      {k:'JamMulai',label:'Jam mulai (bila jam khusus)',jenis:'time'},{k:'JamSelesai',label:'Jam selesai',jenis:'time'},
      {k:'Kapasitas',label:'Kapasitas (bila khusus)',jenis:'number'},
      {k:'KeteranganPublik',label:'Keterangan publik',jenis:'textarea'},
      {k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_AKTIF} ],
    simpan: data => admin_()
      ? API.panggil('jadwal.simpanPengecualian', { data })
      : Promise.reject(new Error('Mengubah hari libur/pengecualian hanya dapat dilakukan admin.')),
    aksi: admin_() ? [{ label:'Hapus', merah:true, jalan: async (r,b) => {
      if (!await konfirmasi('Hapus pengecualian?', tglTampil(r.Tanggal) + ' — ' + (r.KeteranganPublik || r.Jenis), 'Ya, hapus')) return;
      try { await API.panggil('jadwal.hapusPengecualian', { id: r.PengecualianID }); toast('Pengecualian dihapus.'); rute(); }
      catch (e) { toast(pesanGalatAman(e), true); } } }] : [] };
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('jadwal','Jadwal & Hari Libur','Aturan mingguan membentuk jam yang tersedia; pengecualian menutup atau mengubah hari tertentu.',
    `<div class="isi-pad">${panelCrud(aturan)}${panelCrud(pengecualian)}</div>`);
  pasangKeluar(); pasangCrud([aturan, pengecualian]);
  const btnImporLibur = $('#btn-impor-libur-2027');
  if (btnImporLibur) btnImporLibur.onclick = async e => {
    const tombol = e.currentTarget;
    const setuju = await konfirmasi('Impor Libur 2027?',
      '26 tanggal libur nasional dan cuti bersama tahun 2027 menurut SKB 3 Menteri akan dimasukkan ke daftar Hari Libur & Pengecualian. Tanggal yang sudah ada tidak akan diduplikat; keterangan yang masih kosong akan dilengkapi. Catatan: tanggal Idul Fitri dan Idul Adha mengikuti SKB dan dapat bergeser mengikuti sidang isbat, dan dapat diubah admin bila ada perubahan.',
      'Ya, Impor Libur 2027', 'Batal');
    if (!setuju) return; // Batal: API tidak dipanggil.
    try {
      const hasil = await sibuk(tombol, () => API.panggil('jadwal.imporLibur2027', {}));
      const h = hasil || {};
      const ringkasan = `Impor libur ${+h.tahun || 2027} selesai dari ${+h.total || 26} tanggal: ${+h.ditambah || 0} ditambah, ${+h.dilengkapi || 0} dilengkapi, ${+h.dilewati || 0} dilewati.`;
      await rute(); // tabel Hari Libur & Pengecualian termuat ulang
      if (namaRute() === 'staf-jadwal') {
        modal('Impor Libur 2027 Selesai', `<p>${esc(ringkasan)}</p>
          <p class="catatan u-mt-10px" >Tanggal yang dilewati berarti sudah ada di daftar dan tidak diduplikat.</p>
          <div class="aksi"><button class="btn btn-hijau" data-aksi="tutup-modal">Tutup</button></div>`);
      } else toast(ringkasan);
    } catch (err) {
      toast('Impor Libur 2027 gagal: ' + pesanGalatAman(err), true);
    }
  };
}
async function stafTemplate(seq) {
  const d = await API.panggil('template.listStaf', {});
  const kategori = d.kategori || [];
  const namaKat = id => (kategori.find(k => k.KategoriID === id) || {}).Nama || id || '—';
  /* Unggah/ganti berkas/publish (status AKTIF) khusus ADMIN
     (v2.5.4, ditegakkan juga server backend v1.8.8): PETUGAS
     hanya melihat daftar, tanpa tombol ubah/unggah/ganti. */
  const adminTemplate = admin_();
  const cfg = { id:'template', judul:'Contoh Dokumen', items:d.template || [], tambah:false,
    ubah: adminTemplate, tanpaTindakan: !adminTemplate,
    catatan: adminTemplate
      ? 'Hanya contoh dokumen AKTIF yang tampil publik. Berkas baru lewat tombol Unggah (PDF/DOCX/XLSX, maks 5 MB); mengganti berkas menaikkan versi di server. Unggah, ganti berkas, dan menerbitkan contoh dokumen khusus admin.'
      : 'Anda dapat melihat daftar contoh dokumen di sini. Mengunggah, mengganti berkas, mengubah, dan menerbitkan contoh dokumen hanya dapat dilakukan admin. Bila ada dokumen yang perlu diubah, sampaikan kepada admin.',
    kolom: [['Judul','Judul',r=>'<b>'+esc(r.Judul)+'</b>'],['KategoriID','Kategori',r=>esc(namaKat(r.KategoriID))],
      ['Format','Format'],['Versi','Versi'],['Status','Status'],['JumlahUnduh','Unduh'],
      ['DiperbaruiPada','Diperbarui',r=>waktuTampil(r.DiperbaruiPada)]],
    fields: [ {k:'Judul',label:'Judul',wajib:true},
      {k:'KategoriID',label:'Kategori',jenis:'select',opsi:kategori.map(k=>[k.KategoriID,k.Nama])},
      {k:'Keterangan',label:'Keterangan',jenis:'textarea'},{k:'KataKunci',label:'Kata kunci'},
      {k:'Unggulan',label:'Unggulan',jenis:'saklar'},
      {k:'Status',label:'Status',jenis:'select',opsi:[['AKTIF','Aktif (publik)'],['DRAF','Draf'],['ARSIP','Arsip']]} ],
    simpan: data => adminTemplate
      ? API.panggil('template.simpan', { data })
      : Promise.reject(new Error('Mengubah contoh dokumen hanya dapat dilakukan admin.')),
    aksi: adminTemplate
      ? [{ label:'Ganti berkas', jalan: r => formUnggahTemplate(kategori, r) }] : [] };
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('template','Contoh Dokumen','Contoh format dokumen non-sensitif di Google Drive.',
    `<div class="isi-pad">${panelCrud(cfg)}</div>`,
    adminTemplate ? '<button class="btn btn-hijau" id="btn-unggah">Unggah contoh dokumen</button>' : '');
  pasangKeluar(); pasangCrud([cfg]);
  const btnUnggah = $('#btn-unggah');
  if (btnUnggah) btnUnggah.onclick = () => formUnggahTemplate(kategori, null);
}
function formUnggahTemplate(kategori, lama) {
  if (!admin_()) { // jaring pengaman UI; server tetap penjaga akhir
    toast('Mengunggah contoh dokumen hanya dapat dilakukan admin.', true);
    return;
  }
  modal(lama ? 'Ganti Berkas Contoh Dokumen' : 'Unggah Contoh Dokumen', `<form id="form-unggah">
    ${fieldHtml({k:'judul',label:'Judul',wajib:true}, lama && lama.Judul)}
    ${fieldHtml({k:'kategoriId',label:'Kategori',jenis:'select',opsi:kategori.map(k=>[k.KategoriID,k.Nama])}, lama && lama.KategoriID)}
    ${fieldHtml({k:'keterangan',label:'Keterangan',jenis:'textarea'}, lama && lama.Keterangan)}
    ${fieldHtml({k:'kataKunci',label:'Kata kunci'}, lama && lama.KataKunci)}
    ${fieldHtml({k:'unggulan',label:'Unggulan',jenis:'saklar'}, lama && lama.Unggulan)}
    <div class="field"><label for="u-berkas">Berkas PDF, DOCX, atau XLSX (maks 5 MB) *</label>
      <input id="u-berkas" type="file" accept=".pdf,.docx,.xlsx" required></div>
    <div id="modal-galat"></div>
    <div class="aksi"><button class="btn btn-hijau" id="u-simpan">Unggah ke server</button>
    <button type="button" class="btn btn-garis" data-aksi="tutup-modal">Batal</button></div></form>`);
  /* Ukuran/jenis diperiksa saat berkas dipilih, sebelum dibaca. */
  $('#u-berkas').onchange = () => {
    const f = $('#u-berkas').files[0];
    const galatEl = $('#modal-galat');
    if (!f) { galatEl.innerHTML = ''; return; }
    if (!/\.(pdf|docx|xlsx)$/i.test(f.name)) {
      $('#u-berkas').value = '';
      galatEl.innerHTML = galatKotak(new Error('Hanya PDF, DOCX, atau XLSX yang diterima.'), false);
    } else if (!f.size || f.size > 5 * 1024 * 1024) {
      $('#u-berkas').value = '';
      galatEl.innerHTML = galatKotak(new Error(f.size
        ? 'Berkas melebihi 5 MB. Kecilkan berkasnya, lalu coba lagi.'
        : 'Berkas kosong. Pilih berkas lain.'), false);
    } else galatEl.innerHTML = '';
  };
  $('#form-unggah').onsubmit = async e => {
    e.preventDefault();
    const f = $('#u-berkas').files[0];
    const galat = m => { $('#modal-galat').innerHTML = galatKotak(new Error(m), false); };
    if (!f) return galat('Pilih berkas dulu.');
    if (!/\.(pdf|docx|xlsx)$/i.test(f.name)) return galat('Hanya PDF, DOCX, atau XLSX yang diterima.');
    if (f.size > 5 * 1024 * 1024) return galat('Berkas melebihi 5 MB.');
    try {
      const base64 = await bacaBase64Aman(f, 5 * 1024 * 1024,
        'Berkas melebihi 5 MB. Kecilkan berkasnya, lalu coba lagi.');
      await sibuk($('#u-simpan'), () => API.panggil('template.unggah', {
        templateId: lama ? lama.TemplateID : '', judul: $('#f-judul').value.trim(),
        kategoriId: $('#f-kategoriId').value, keterangan: $('#f-keterangan').value.trim(),
        kataKunci: $('#f-kataKunci').value.trim(), namaBerkas: f.name,
        mime: f.type || 'application/octet-stream', base64,
        unggulan: nilaiSaklar(lama && lama.Unggulan, $('#f-unggulan').checked) }));
      tutupModal(); toast('Contoh dokumen terunggah ke server.'); rute();
    } catch (err) { galat(pesanGalatAman(err)); }
  };
}
async function stafKategori(seq) {
  const d = await API.panggil('template.listStaf', {});
  const buat = (id, judul, jenis, items) => ({ id, judul, items,
    kolom: [['Nama','Nama',r=>'<b>'+esc(r.Nama)+'</b>'],['Keterangan','Keterangan'],['Urutan','Urutan'],['Status','Status']],
    fields: [ {k:'Nama',label:'Nama',wajib:true},{k:'Keterangan',label:'Keterangan',jenis:'textarea'},
      {k:'Urutan',label:'Urutan',jenis:'number'},{k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_AKTIF} ],
    simpan: data => API.panggil('kategori.simpan', { jenis, data }) });
  const kebutuhan = buat('kat-kebutuhan','Kategori Kebutuhan Janji','KEBUTUHAN', d.kategoriKebutuhan || []);
  kebutuhan.catatan = 'Semua kategori termasuk nonaktif (daftar staf). Yang nonaktif tidak tampil pada formulir publik.';
  const template = buat('kat-template','Kategori Contoh Dokumen','TEMPLATE', d.kategori || []);
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('kategori','Kategori','Kategori keperluan janji dan kategori contoh dokumen, tanpa edit kode.',
    `<div class="isi-pad">${panelCrud(kebutuhan)}${panelCrud(template)}</div>`);
  pasangKeluar(); pasangCrud([kebutuhan, template]);
}
async function stafKonten(seq) {
  const d = await API.panggil('konten.listStaf', {});
  const konten = { id:'konten', judul:'Konten Informasi', items:d.konten || [],
    catatan:'Teks biasa terstruktur (bukan HTML bebas): sejarah, prodeo/pro bono, privasi, dan blok informasi lain.',
    kolom: [['Kunci','Kunci'],['Judul','Judul',r=>'<b>'+esc(r.Judul)+'</b>'],['Urutan','Urutan'],['Status','Status']],
    fields: [ {k:'Kunci',label:'Kunci (mis. SEJARAH, PRODEO, PRIVASI)',wajib:true},{k:'Judul',label:'Judul',wajib:true},
      {k:'Ringkasan',label:'Ringkasan',jenis:'textarea'},{k:'Isi',label:'Isi',jenis:'textarea'},
      {k:'Urutan',label:'Urutan',jenis:'number'},{k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_DRAF} ],
    simpan: data => API.panggil('konten.simpan', { jenis:'KONTEN', data }) };
  const faq = { id:'faq', judul:'Pertanyaan yang Sering Diajukan', items:d.faq || [],
    kolom: [['Kategori','Kategori'],['Pertanyaan','Pertanyaan',r=>'<b>'+esc(r.Pertanyaan)+'</b>'],['Urutan','Urutan'],['Status','Status']],
    fields: [ {k:'Kategori',label:'Kategori'},{k:'Pertanyaan',label:'Pertanyaan',wajib:true},
      {k:'Jawaban',label:'Jawaban',jenis:'textarea',wajib:true},{k:'Urutan',label:'Urutan',jenis:'number'},
      {k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_DRAF} ],
    simpan: data => API.panggil('konten.simpan', { jenis:'FAQ', data }) };
  /* Panel Bantuan Hukum Cuma-Cuma (backend v1.8.6): daftar tampil
     di menu Informasi. Backend lama yang belum mengirim field
     bantuanHukum memakai data cadangan bawaan di panel, dan
     simpan/reset akan gagal dengan pesan server apa adanya
     (galatKotak tanpa konteks menampilkan pesan server) sampai
     backend v1.8.6 terpasang lebih dulu. */
  const bhServer = normalBantuanHukum(d.bantuanHukum);
  const bh = bhServer || bantuanHukumCadangan();
  const daftarBh = bh.daftar.map(x => Object.assign({}, x,
    { kontakTeks: kontakBantuanKeTeks(x.kontak) }));
  const simpanDaftarBh = daftar => API.panggil('bantuanHukum.simpan',
    { bantuanHukum: { periode: bh.periode || BANTUAN_HUKUM_PERIODE_BAWAAN, daftar } });
  const bantuanHukumPanel = { id:'bantuan-hukum', judul:'Bantuan Hukum Cuma-Cuma',
    items: daftarBh,
    catatan:'Daftar lembaga bantuan hukum gratis ini tampil di menu Informasi pada bagian Bantuan Hukum Cuma-Cuma, periode 2025–2027. Kontak ditulis satu baris per kontak, misalnya "Handphone: 0812..." atau "Telepon: (0711) ...".'
      + (bhServer ? '' : ' Backend yang terpasang belum mengirim daftar ini, jadi yang tampil adalah daftar bawaan; menyimpan perubahan memerlukan backend v1.8.6 terpasang lebih dulu.'),
    tombolEkstra:'<button type="button" class="btn btn-garis btn-kecil" id="btn-reset-bantuan-hukum">Reset ke daftar bawaan</button>',
    kolom: [['nama','Nama',r=>'<b>'+esc(r.nama)+'</b>'],['kota','Kota'],
      ['akreditasi','Akreditasi',r=>esc(r.akreditasi ? 'Akreditasi ' + r.akreditasi : '—')],
      ['kontakTeks','Kontak',r=>esc(r.kontakTeks || '—').replace(/\n/g,'<br>')]],
    fields: [ {k:'nama',label:'Nama lembaga',wajib:true,penuh:true},
      {k:'alamat',label:'Alamat',jenis:'textarea',penuh:true},
      {k:'kota',label:'Kota (boleh kosong)'},
      {k:'akreditasi',label:'Akreditasi',jenis:'select',
        opsi:[['A','Akreditasi A'],['B','Akreditasi B'],['C','Akreditasi C']]},
      {k:'kontakTeks',label:'Kontak (satu baris per kontak)',jenis:'textarea',penuh:true,
        bantu:'Format "Handphone: 08...", "Telepon: (0711) ...", atau "Telepon/Fax: (0711) ...". Tombol WhatsApp hanya dibuat untuk Handphone 11–13 digit diawali 08.'} ],
    bawaan: { akreditasi:'C' },
    simpan: (data, r) => {
      const item = { nama:String(data.nama || '').trim(),
        alamat:String(data.alamat || '').trim(),
        kota:String(data.kota || '').trim(),
        akreditasi:String(data.akreditasi || 'C').trim().toUpperCase(),
        kontak:kontakBantuanDariTeks(data.kontakTeks) };
      const daftar = bh.daftar.slice();
      const i = r ? daftarBh.indexOf(r) : -1;
      if (i >= 0) daftar[i] = item; else daftar.push(item);
      return simpanDaftarBh(daftar);
    },
    aksi: [{ label:'Hapus', merah:true, jalan: async r => {
      if (!await konfirmasi('Hapus lembaga ini?',
        r.nama + ' akan dihapus dari daftar Bantuan Hukum Cuma-Cuma di menu Informasi.',
        'Ya, hapus')) return;
      try { const i = daftarBh.indexOf(r);
        await simpanDaftarBh(bh.daftar.filter((x, j) => j !== i));
        toast('Lembaga dihapus.'); rute(); }
      catch (e) { toast(pesanGalatAman(e), true); } } }] };
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('konten','Konten & FAQ','Isi halaman Informasi yang dapat diubah admin.',
    `<div class="isi-pad">${panelCrud(konten)}${panelCrud(faq)}${panelCrud(bantuanHukumPanel)}</div>`);
  pasangKeluar(); pasangCrud([konten, faq, bantuanHukumPanel]);
  const btnResetBh = $('#btn-reset-bantuan-hukum');
  if (btnResetBh) btnResetBh.onclick = async e => {
    const tombol = e.currentTarget;
    if (!await konfirmasi('Reset ke daftar bawaan?',
      'Daftar Bantuan Hukum Cuma-Cuma akan dikembalikan ke 13 lembaga bawaan periode 2025–2027. Perubahan yang sudah disimpan akan hilang.',
      'Ya, reset')) return;
    try { await sibuk(tombol, () => API.panggil('bantuanHukum.reset', {}));
      toast('Daftar dikembalikan ke bawaan.'); rute(); }
    catch (err) { toast(pesanGalatAman(err), true); }
  };
}
/* Panel Struktur Organisasi khusus ADMIN: cukup upload satu gambar.
   PETUGAS tidak diberi kontrol apa pun di sini (menu Profil & Struktur
   sendiri juga khusus admin lewat MENU_STAF + HANYA_ADMIN). */
function panelStrukturGambar(mentah) {
  if (!admin_()) return `<section class="kartu panel panel-struktur-gambar u-mt-16px" >
    <div class="panel-kepala"><h2>Struktur Organisasi</h2></div>
    <div class="panel-isi"><p class="catatan">Pengaturan gambar struktur organisasi khusus admin.</p></div>
  </section>`;
  const g = strukturGambarDari(mentah);
  return `<section class="kartu panel panel-struktur-gambar u-mt-16px" id="panel-struktur-gambar" >
    <div class="panel-kepala"><h2>Struktur Organisasi</h2></div>
    <div class="panel-isi">
      <p class="catatan">Cukup unggah satu gambar struktur organisasi (JPG, PNG, atau WebP, maks 5 MB) untuk ditampilkan di halaman publik. Data struktur lama tidak dihapus; bila gambar dihapus, halaman publik kembali menampilkan data lama bila masih ada.</p>
      <div id="sg-pratinjau" class="sg-pratinjau" aria-live="polite"></div>
      <div class="field"><label for="sg-berkas">Berkas gambar (JPG, PNG, atau WebP, maks 5 MB)</label>
        <input id="sg-berkas" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp">
        <p class="bantuan" id="sg-berkas-info">Pratinjau berkas terpilih tampil sebelum diunggah.</p></div>
      <div class="field"><label for="sg-judul">Judul gambar <span class="opsional">(opsional, maks 120 karakter)</span></label>
        <input id="sg-judul" maxlength="120" value="${esc(g.judul)}"></div>
      <div class="field"><label for="sg-alt">Teks alternatif <span class="opsional">(opsional, maks 200 karakter)</span></label>
        <input id="sg-alt" maxlength="200" value="${esc(g.alt)}" placeholder="${esc(ALT_STRUKTUR_BAWAAN)}">
        <p class="bantuan">Keterangan gambar untuk pembaca layar. Kosong berarti memakai teks bawaan.</p></div>
      <div id="sg-galat"></div>
      <div class="deret sg-aksi">
        <button type="button" class="btn btn-hijau" id="sg-upload" data-label-proses="Mengunggah…">${g.url ? 'Ganti Gambar' : 'Upload Gambar'}</button>
        <button type="button" class="btn btn-garis" id="sg-simpan-teks" data-label-proses="Menyimpan…">Simpan Teks</button>
        <button type="button" class="btn btn-merah" id="sg-hapus" data-label-proses="Menghapus…" ${g.url ? '' : 'disabled'}>Hapus Gambar</button>
      </div>
    </div>
  </section>`;
}
function pasangPanelStrukturGambar(mentah) {
  if (!admin_() || !$('#panel-struktur-gambar')) return;
  let gambar = strukturGambarDari(mentah);
  let urlLokal = '';
  const wadah = $('#sg-pratinjau'), berkasEl = $('#sg-berkas'), judulEl = $('#sg-judul'),
    altEl = $('#sg-alt'), galatEl = $('#sg-galat'), infoEl = $('#sg-berkas-info'),
    tombolUpload = $('#sg-upload'), tombolSimpan = $('#sg-simpan-teks'), tombolHapus = $('#sg-hapus');
  const infoBawaan = 'Pratinjau berkas terpilih tampil sebelum diunggah.';
  const tampilGalat = pesan => { galatEl.innerHTML = pesan ? galatKotak(new Error(pesan), false) : ''; };
  const bersihkanLokal = () => { if (urlLokal) { URL.revokeObjectURL(urlLokal); urlLokal = ''; } };
  const renderPratinjau = () => {
    if (urlLokal) {
      wadah.innerHTML = `<figure class="sg-figure">${htmlGambarStruktur(urlLokal, urlLokal, altEl.value.trim(), 'sg-gambar')}
        <figcaption class="catatan">Pratinjau berkas terpilih — belum diunggah.</figcaption></figure>`;
      pasangGambarStruktur(wadah);
      return;
    }
    wadah.innerHTML = gambar.url
      ? `<figure class="sg-figure">${htmlGambarStruktur(gambar.url, gambar.urlPenuh || gambar.url, gambar.alt, 'sg-gambar', gambar.urlThumbnail)}
        <figcaption class="catatan">${gambar.judul ? esc(gambar.judul) + ' · ' : ''}Klik gambar untuk membuka ukuran penuh di tab baru.</figcaption></figure>`
      : '<p class="catatan sg-kosong">Belum ada gambar struktur organisasi. Halaman publik menampilkan data struktur lama bila masih ada.</p>';
    pasangGambarStruktur(wadah);
  };
  const segarkanKontrol = () => {
    tombolUpload.textContent = gambar.url ? 'Ganti Gambar' : 'Upload Gambar';
    tombolHapus.disabled = !gambar.url;
  };
  /* Sesudah berhasil panel diperbarui di tempat (tanpa reload penuh);
     cache publik ikut disegarkan lewat _sesudah di API.sesudahHalaman,
     dan objek cache publik lokal diselaraskan bila masih terbaca. */
  const terapkanHasil = (hasil, pesan) => {
    gambar = strukturGambarDari(hasil && hasil.gambar ? hasil.gambar : gambar);
    const publik = API.dariCache('publik.konten', {});
    if (publik) publik.strukturGambar = Object.assign({}, gambar);
    bersihkanLokal();
    berkasEl.value = ''; infoEl.textContent = infoBawaan;
    judulEl.value = gambar.judul; altEl.value = gambar.alt;
    tampilGalat(''); segarkanKontrol(); renderPratinjau(); toast(pesan);
  };
  const teksSah = () => {
    const teks = { judul: judulEl.value.trim(), alt: altEl.value.trim() };
    if (teks.judul.length > BATAS_GAMBAR_STRUKTUR.judul) {
      tampilGalat('Judul gambar melebihi 120 karakter.'); judulEl.focus(); return null;
    }
    if (teks.alt.length > BATAS_GAMBAR_STRUKTUR.alt) {
      tampilGalat('Teks alternatif melebihi 200 karakter.'); altEl.focus(); return null;
    }
    return teks;
  };
  berkasEl.onchange = () => {
    tampilGalat(''); bersihkanLokal();
    const f = berkasEl.files && berkasEl.files[0];
    if (!f) { infoEl.textContent = infoBawaan; renderPratinjau(); return; }
    const v = validasiBerkasStruktur(f);
    if (v.galat) {
      berkasEl.value = ''; infoEl.textContent = infoBawaan;
      renderPratinjau(); tampilGalat(v.galat); return;
    }
    urlLokal = URL.createObjectURL(f);
    infoEl.textContent = f.name + ' · ' + ukuranTampil(f.size) + ' — belum diunggah.';
    renderPratinjau();
  };
  tombolUpload.onclick = async () => {
    const f = berkasEl.files && berkasEl.files[0];
    const v = validasiBerkasStruktur(f);
    if (v.galat) { tampilGalat(v.galat); berkasEl.focus(); return; }
    const teks = teksSah(); if (!teks) return;
    tampilGalat('');
    try {
      const base64 = await bacaBase64Aman(f, BATAS_GAMBAR_STRUKTUR.ukuran,
        'Berkas melebihi 5 MB. Kecilkan gambarnya, lalu coba lagi.');
      const hasil = await sibuk(tombolUpload, () => API.panggil('struktur.gambarUpload',
        { namaFile: f.name, mime: v.mime, base64, alt: teks.alt, judul: teks.judul }));
      terapkanHasil(hasil, 'Gambar struktur organisasi terunggah.');
    } catch (e) { tampilGalat(pesanGalatAman(e, 'Gambar belum dapat diunggah. Coba lagi.')); }
  };
  tombolSimpan.onclick = async () => {
    const teks = teksSah(); if (!teks) return;
    tampilGalat('');
    try {
      const hasil = await sibuk(tombolSimpan, () => API.panggil('struktur.gambarSimpan', teks));
      terapkanHasil(hasil, 'Judul dan teks alternatif tersimpan.');
    } catch (e) { tampilGalat(pesanGalatAman(e, 'Teks belum dapat disimpan. Coba lagi.')); }
  };
  tombolHapus.onclick = async () => {
    if (!gambar.url) return;
    const setuju = await konfirmasi('Hapus gambar struktur organisasi?',
      'Gambar akan dihapus dari halaman publik. Data struktur lama tidak dihapus dan akan tampil lagi di halaman publik bila masih ada.',
      'Ya, Hapus Gambar', 'Tidak Jadi');
    if (!setuju) return;
    tampilGalat('');
    try {
      const hasil = await sibuk(tombolHapus, () => API.panggil('struktur.gambarHapus', {}));
      terapkanHasil(hasil, 'Gambar struktur organisasi dihapus.');
    } catch (e) { tampilGalat(pesanGalatAman(e, 'Gambar belum dapat dihapus. Coba lagi.')); }
  };
  segarkanKontrol(); renderPratinjau();
}
/* Panel Profil Petugas khusus ADMIN (sebelumnya): daftar petugas dengan foto,
   tambah/ubah nama-jabatan-kelompok-keterangan-urutan-status, unggah/ganti/
   hapus foto profil, dan hapus petugas. Bukan CRUD generik; admin tidak
   lagi mengisi ID foto Drive manual. */
function panelProfilPetugas() {
  if (!admin_()) return `<section class="kartu panel panel-profil-petugas u-mt-16px" >
    <div class="panel-kepala"><h2>Profil Petugas</h2></div>
    <div class="panel-isi"><p class="catatan">Pengaturan profil dan foto petugas khusus admin.</p></div>
  </section>`;
  return `<section class="kartu panel panel-profil-petugas u-mt-16px" id="panel-profil-petugas" >
    <div class="panel-kepala"><h2>Profil Petugas</h2>
      <button type="button" class="btn btn-hijau btn-kecil kanan-auto" id="pp-tambah">${ikon('tambah')}Tambah Petugas</button></div>
    <div class="panel-isi">
      <p class="catatan">Foto, nama, dan jabatan petugas berstatus Aktif tampil di halaman publik Profil Petugas, urut menurut Urutan. Profil tampil terpisah dari akun login; nomor pribadi petugas tidak ditampilkan.</p>
      <div id="pp-galat"></div>
      <div id="pp-daftar" class="pp-daftar"></div>
    </div>
  </section>`;
}
function pasangPanelProfilPetugas(awal) {
  if (!admin_() || !$('#panel-profil-petugas')) return;
  let daftar = urutProfil(awal, false);
  let urlLokalForm = '';
  let cropFotoForm = null;
  let tokenPilihFoto = 0;
  const daftarEl = $('#pp-daftar'), galatEl = $('#pp-galat');
  const bersihkanLokalForm = () => {
    tokenPilihFoto++;
    cropFotoForm = null;
    if (urlLokalForm) { URL.revokeObjectURL(urlLokalForm); urlLokalForm = ''; }
  };
  const tampilGalatDaftar = pesan => {
    galatEl.innerHTML = pesan ? galatKotak(new Error(pesan), false) : '';
  };
  /* Sisipkan/ganti satu profil di daftar menurut ProfilID, lalu sortir. */
  const terapkanProfil = profil => {
    if (!profil) return;
    const id = profil.ProfilID == null ? '' : String(profil.ProfilID);
    const i = id ? daftar.findIndex(p => String(p.ProfilID == null ? '' : p.ProfilID) === id) : -1;
    if (i >= 0) daftar[i] = Object.assign({}, daftar[i], profil);
    else if (id) daftar.push(profil);
    daftar = urutProfil(daftar, false);
  };
  function renderDaftar() {
    if (!daftar.length) {
      daftarEl.innerHTML = '<p class="catatan pp-kosong">Belum ada profil petugas. Gunakan tombol Tambah Petugas, lalu unggah foto profilnya.</p>';
      return;
    }
    daftarEl.innerHTML = daftar.map((p, i) => {
      const nama = String(p.NamaTampil || '').trim() || 'Petugas POSBAKUM';
      const jabatan = String(p.Jabatan || '').trim() || 'Petugas POSBAKUM';
      const meta = ['Urutan ' + (p.Urutan == null || String(p.Urutan).trim() === '' ? '—' : p.Urutan),
        String(p.Kelompok || '').trim()].filter(Boolean).join(' · ');
      const keterangan = String(p.KeteranganTampil || '').trim();
      return `<article class="pp-baris">
        ${htmlFotoProfil(p, 'pp-foto-kecil', { alt: '' })}
        <div class="pp-baris-isi">
          <b>${esc(nama)}</b>
          <span class="pp-baris-jabatan">${esc(jabatan)}</span>
          <span class="pp-baris-meta">${esc(meta)}</span>
          ${keterangan ? `<span class="pp-baris-keterangan">${esc(keterangan)}</span>` : ''}
        </div>
        <span class="status-pil ${statusProfilAktif(p) ? 'st-konfirmasi' : 'st-selesai'}">${esc(labelStatusProfil(p))}</span>
        <div class="deret pp-baris-aksi">
          <button type="button" class="btn btn-garis btn-kecil" data-pp-ubah="${i}">Ubah &amp; Foto</button>
          <button type="button" class="btn btn-merah btn-kecil" data-pp-hapus="${i}">Hapus</button>
        </div>
      </article>`;
    }).join('');
    pasangFotoProfil(daftarEl);
    $$('[data-pp-ubah]', daftarEl).forEach(b =>
      b.onclick = () => bukaFormProfil(daftar[+b.dataset.ppUbah]));
    $$('[data-pp-hapus]', daftarEl).forEach(b =>
      b.onclick = () => hapusPetugas(daftar[+b.dataset.ppHapus], b));
  }
  async function hapusPetugas(p, tombol) {
    if (!p) return;
    const nama = String(p.NamaTampil || '').trim() || 'petugas ini';
    if (p.ProfilID == null || String(p.ProfilID).trim() === '') {
      tampilGalatDaftar('ID profil ' + nama + ' tidak ada, jadi belum dapat dihapus. Muat ulang halaman, lalu coba lagi.');
      return;
    }
    const setuju = await konfirmasi('Hapus petugas?',
      'Profil ' + nama + ' akan dihapus dari daftar dan halaman publik, termasuk foto profilnya. Tindakan ini tidak dapat dibatalkan.',
      'Ya, Hapus Petugas', 'Tidak Jadi');
    if (!setuju) return;
    tampilGalatDaftar('');
    try {
      await sibuk(tombol, () => API.panggil('profil.hapus', { ProfilID: p.ProfilID }));
      daftar = daftar.filter(x => String(x.ProfilID) !== String(p.ProfilID));
      renderDaftar();
      toast('Profil ' + nama + ' dihapus.');
    } catch (e) {
      tampilGalatDaftar(pesanGalatAman(e, 'Profil petugas belum dapat dihapus. Coba lagi.'));
    }
  }
  const bacaBase64 = berkas => bacaBase64Aman(berkas, BATAS_FOTO_PROFIL,
    'Berkas foto melebihi 5 MB. Kecilkan fotonya, lalu coba lagi.');
  async function unggahFotoProfil(profilId, berkas, mime) {
    const base64 = await bacaBase64(berkas);
    return API.panggil('profil.fotoUpload',
      { ProfilID: profilId, namaBerkas: berkas.name, mime, base64 });
  }
  function bukaFormProfil(asli) {
    bersihkanLokalForm();
    const ubah = !!(asli && asli.ProfilID != null && String(asli.ProfilID).trim() !== '');
    let profilKini = asli ? Object.assign({}, asli) : null;
    /* Sesudah profil tersimpan tetapi foto gagal: ID disimpan di sini agar
       klik berikutnya hanya mengunggah foto, bukan menyimpan profil lagi. */
    let idTersimpan = ubah ? String(asli.ProfilID) : '';
    let modeUlangFoto = false, tersimpanTanpaId = false, yakinHapusFoto = false;
    const urutanBawaan = ubah ? (asli.Urutan == null ? '' : asli.Urutan)
      : Math.min(9999, daftar.reduce((m, p) => Math.max(m, Number(p.Urutan) || 0), 0) + 1);
    const statusBawaan = !asli || statusProfilAktif(asli) ? 'AKTIF' : 'NONAKTIF';
    modal(ubah ? 'Ubah Petugas & Foto' : 'Tambah Petugas', `
      <form id="form-profil-petugas" novalidate>
        <div class="field"><label for="pp-nama">Nama tampil *</label>
          <input id="pp-nama" maxlength="100" value="${esc(asli ? asli.NamaTampil || '' : '')}" aria-describedby="pp-galat-nama">
          <div id="pp-galat-nama"></div></div>
        <div class="field"><label for="pp-jabatan">Jabatan *</label>
          <input id="pp-jabatan" maxlength="100" value="${esc(asli ? asli.Jabatan || '' : '')}" aria-describedby="pp-galat-jabatan">
          <div id="pp-galat-jabatan"></div></div>
        <div class="field-dua">
          <div class="field"><label for="pp-kelompok">Kelompok <span class="opsional">(opsional)</span></label>
            <input id="pp-kelompok" maxlength="60" value="${esc(asli ? asli.Kelompok || '' : '')}"></div>
          <div class="field"><label for="pp-urutan">Urutan tampil</label>
            <input id="pp-urutan" type="number" min="-9999" max="9999" step="1" value="${esc(urutanBawaan)}">
            <p class="bantuan">Angka kecil tampil lebih dulu.</p></div>
        </div>
        <div class="field"><label for="pp-keterangan">Keterangan tampil <span class="opsional">(opsional)</span></label>
          <textarea id="pp-keterangan" maxlength="300">${esc(asli ? asli.KeteranganTampil || '' : '')}</textarea></div>
        <div class="field"><label for="pp-status">Status</label>
          <select id="pp-status">
            <option value="AKTIF" ${statusBawaan === 'AKTIF' ? 'selected' : ''}>Aktif — tampil di halaman publik</option>
            <option value="NONAKTIF" ${statusBawaan === 'NONAKTIF' ? 'selected' : ''}>Nonaktif — tidak tampil di halaman publik</option>
          </select></div>
        <div class="pp-foto-form">
          <div id="pp-pratinjau" class="pp-pratinjau" aria-live="polite"></div>
          <div class="pp-foto-kontrol">
            <div class="field"><label for="pp-berkas">${ubah ? 'Ganti foto profil' : 'Foto profil'} <span class="opsional">(JPG, PNG, atau WebP, maks 5 MB)</span></label>
              <input id="pp-berkas" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp">
              <p class="bantuan" id="pp-berkas-info">${ubah
                ? 'Pilih berkas baru untuk mengganti foto. Foto otomatis disesuaikan ke frame potret 4:5; atur zoom dan posisi pada pratinjau. Kosongkan bila foto tidak berubah.'
                : 'Foto otomatis disesuaikan ke frame potret 4:5 sebelum diunggah. Atur zoom dan posisi pada pratinjau. Boleh dikosongkan dan diunggah nanti.'}</p></div>
            <div id="pp-crop-kontrol"></div>
            <div class="deret">
              <button type="button" class="btn btn-merah btn-kecil" id="pp-hapus-foto" hidden>Hapus Foto</button>
              <button type="button" class="btn btn-garis btn-kecil" id="pp-batal-hapus-foto" hidden>Tidak Jadi</button>
            </div>
          </div>
        </div>
        <div id="pp-form-galat"></div>
        <div class="aksi">
          <button type="submit" class="btn btn-hijau" id="pp-simpan">${ubah ? 'Simpan Perubahan' : 'Simpan Petugas'}</button>
          <button type="button" class="btn btn-garis" id="pp-batal">Batal</button>
        </div>
      </form>`);
    const namaEl = $('#pp-nama'), jabatanEl = $('#pp-jabatan'), kelompokEl = $('#pp-kelompok'),
      urutanEl = $('#pp-urutan'), keteranganEl = $('#pp-keterangan'), statusEl = $('#pp-status'),
      berkasEl = $('#pp-berkas'), infoEl = $('#pp-berkas-info'), pratinjauEl = $('#pp-pratinjau'),
      cropKontrolEl = $('#pp-crop-kontrol'),
      galatFormEl = $('#pp-form-galat'), simpanEl = $('#pp-simpan'),
      hapusFotoEl = $('#pp-hapus-foto'), batalHapusFotoEl = $('#pp-batal-hapus-foto');
    const infoBawaan = infoEl.textContent;
    const tampilGalatForm = pesan => {
      galatFormEl.innerHTML = pesan ? galatKotak(new Error(pesan), false) : '';
    };
    const adaFotoLama = () => !!(profilKini &&
      (urlGambarAman(profilKini.FotoUrl) || urlGambarAman(profilKini.FotoCadanganUrl)));
    const segarkanTombolHapusFoto = () => {
      const tampil = !!(idTersimpan && adaFotoLama());
      hapusFotoEl.hidden = !tampil;
      if (!tampil) { yakinHapusFoto = false; batalHapusFotoEl.hidden = true; }
      hapusFotoEl.textContent = yakinHapusFoto ? 'Yakin Hapus Foto?' : 'Hapus Foto';
      batalHapusFotoEl.hidden = !(tampil && yakinHapusFoto);
    };
    const gambarPratinjauCrop = () => {
      const canvas = $('#pp-crop-canvas');
      if (!canvas || !cropFotoForm) return;
      gambarCropFotoProfil(canvas, cropFotoForm.gambar, cropFotoForm.zoom,
        cropFotoForm.geserX, cropFotoForm.geserY, 480, 600);
    };
    const renderKontrolCrop = () => {
      if (!cropFotoForm) { cropKontrolEl.innerHTML = ''; return; }
      cropKontrolEl.innerHTML = `<div class="pp-crop-kontrol" aria-label="Pengaturan posisi foto">
        <p class="pp-crop-judul">Atur foto di frame 4:5</p>
        <label>Zoom <span id="pp-crop-zoom-nilai">${Math.round(cropFotoForm.zoom * 100)}%</span>
          <input id="pp-crop-zoom" type="range" min="100" max="300" step="1" value="${Math.round(cropFotoForm.zoom * 100)}"></label>
        <label>Geser kiri–kanan
          <input id="pp-crop-x" type="range" min="-50" max="50" step="1" value="${cropFotoForm.geserX}"></label>
        <label>Geser atas–bawah
          <input id="pp-crop-y" type="range" min="-50" max="50" step="1" value="${cropFotoForm.geserY}"></label>
        <div class="deret"><button type="button" class="btn btn-garis btn-kecil" id="pp-crop-reset">Atur Ulang Posisi</button></div>
        <p class="bantuan">Geser langsung pada foto atau pakai pengatur di atas sampai wajah pas di frame. Hasil yang diunggah persis seperti pratinjau ini, maksimal 1200×1500.</p>
      </div>`;
      const zoomEl = $('#pp-crop-zoom'), xEl = $('#pp-crop-x'), yEl = $('#pp-crop-y');
      zoomEl.oninput = () => {
        cropFotoForm.zoom = Number(zoomEl.value) / 100;
        $('#pp-crop-zoom-nilai').textContent = zoomEl.value + '%';
        gambarPratinjauCrop();
      };
      xEl.oninput = () => { cropFotoForm.geserX = Number(xEl.value); gambarPratinjauCrop(); };
      yEl.oninput = () => { cropFotoForm.geserY = Number(yEl.value); gambarPratinjauCrop(); };
      $('#pp-crop-reset').onclick = () => {
        cropFotoForm.zoom = 1; cropFotoForm.geserX = 0; cropFotoForm.geserY = 0;
        renderKontrolCrop(); gambarPratinjauCrop();
      };
    };
    const pasangGeserPratinjauCrop = () => {
      const canvas = $('#pp-crop-canvas');
      if (!canvas || !cropFotoForm) return;
      let seret = null;
      canvas.addEventListener('pointerdown', e => {
        seret = { x: e.clientX, y: e.clientY, geserX: cropFotoForm.geserX, geserY: cropFotoForm.geserY };
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener('pointermove', e => {
        if (!seret) return;
        const kotak = canvas.getBoundingClientRect();
        cropFotoForm.geserX = batasiAngkaFotoProfil(
          seret.geserX - ((e.clientX - seret.x) / Math.max(1, kotak.width)) * 100, -50, 50, 0);
        cropFotoForm.geserY = batasiAngkaFotoProfil(
          seret.geserY - ((e.clientY - seret.y) / Math.max(1, kotak.height)) * 100, -50, 50, 0);
        const xEl = $('#pp-crop-x'), yEl = $('#pp-crop-y');
        if (xEl) xEl.value = Math.round(cropFotoForm.geserX);
        if (yEl) yEl.value = Math.round(cropFotoForm.geserY);
        gambarPratinjauCrop();
      });
      const selesaiSeret = () => { seret = null; };
      canvas.addEventListener('pointerup', selesaiSeret);
      canvas.addEventListener('pointercancel', selesaiSeret);
    };
    const renderPratinjauForm = () => {
      if (cropFotoForm) {
        pratinjauEl.innerHTML = `<div class="profil-foto-wadah pp-foto-form-wadah pp-crop-wadah">
          <canvas id="pp-crop-canvas" class="pp-crop-canvas" width="480" height="600" role="img" aria-label="Pratinjau foto profil sesuai frame 4 banding 5. Geser foto untuk mengatur posisi."></canvas></div>
          <p class="catatan">Pratinjau hasil penyesuaian frame 4:5 — belum diunggah.</p>`;
        renderKontrolCrop(); gambarPratinjauCrop(); pasangGeserPratinjauCrop();
      } else if (adaFotoLama()) {
        pratinjauEl.innerHTML = htmlFotoProfil(profilKini, 'pp-foto-form-wadah') +
          '<p class="catatan">Foto profil saat ini.</p>';
        pasangFotoProfil(pratinjauEl);
      } else {
        pratinjauEl.innerHTML = htmlFotoProfil(
          { NamaTampil: namaEl.value }, 'pp-foto-form-wadah', { alt: '' }) +
          '<p class="catatan">Belum ada foto. Halaman publik menampilkan inisial nama.</p>';
      }
      if (!cropFotoForm) cropKontrolEl.innerHTML = '';
      segarkanTombolHapusFoto();
    };
    namaEl.addEventListener('input', () => {
      if (!cropFotoForm && !adaFotoLama()) renderPratinjauForm();
    });
    berkasEl.onchange = async () => {
      tampilGalatForm(''); bersihkanLokalForm();
      const token = tokenPilihFoto;
      const f = berkasEl.files && berkasEl.files[0];
      if (!f) { infoEl.textContent = infoBawaan; renderPratinjauForm(); return; }
      const v = validasiBerkasFotoProfil(f);
      if (v.galat) {
        berkasEl.value = ''; infoEl.textContent = infoBawaan;
        renderPratinjauForm(); tampilGalatForm(v.galat); return;
      }
      infoEl.textContent = 'Menyesuaikan foto ke frame 4:5…';
      try {
        const gambar = await muatGambarFotoProfil(f);
        if (token !== tokenPilihFoto) return;
        cropFotoForm = { berkas: f, gambar, zoom: 1, geserX: 0, geserY: 0 };
        const crop = hitungCropFotoProfil(gambar.naturalWidth, gambar.naturalHeight, 1, 0, 0);
        const ukuran = ukuranHasilCropFotoProfil(crop.lebar, crop.tinggi);
        infoEl.textContent = f.name + ' · ' + ukuranTampil(f.size) +
          ' — hasil frame 4:5 maksimal ' + ukuran.lebar + '×' + ukuran.tinggi +
          ', belum diunggah.';
        renderPratinjauForm();
      } catch (e) {
        if (token !== tokenPilihFoto) return;
        berkasEl.value = ''; cropFotoForm = null; infoEl.textContent = infoBawaan;
        renderPratinjauForm();
        tampilGalatForm(pesanGalatAman(e, 'Foto tidak dapat dibaca. Pilih berkas lain.'));
      }
    };
    hapusFotoEl.onclick = async () => {
      if (!idTersimpan || !adaFotoLama()) return;
      if (!yakinHapusFoto) {
        yakinHapusFoto = true; segarkanTombolHapusFoto();
        tampilGalatForm('Foto profil akan dihapus dan halaman publik menampilkan inisial nama. Klik “Yakin Hapus Foto?” untuk melanjutkan, atau “Tidak Jadi” untuk membatalkan.');
        return;
      }
      tampilGalatForm('');
      try {
        const hasil = await sibuk(hapusFotoEl,
          () => API.panggil('profil.fotoHapus', { ProfilID: idTersimpan }));
        const terbaru = profilDariRespons(hasil) || {};
        profilKini = Object.assign({}, profilKini, terbaru,
          { ProfilID: idTersimpan, FotoUrl: terbaru.FotoUrl || '',
            FotoCadanganUrl: terbaru.FotoCadanganUrl || '',
            FotoPenuhUrl: terbaru.FotoPenuhUrl || '' });
        terapkanProfil(profilKini); renderDaftar();
        yakinHapusFoto = false; renderPratinjauForm();
        toast('Foto profil dihapus.');
      } catch (e) {
        yakinHapusFoto = false; segarkanTombolHapusFoto();
        tampilGalatForm(pesanGalatAman(e, 'Foto profil belum dapat dihapus. Coba lagi.'));
      }
    };
    batalHapusFotoEl.onclick = () => {
      yakinHapusFoto = false; tampilGalatForm(''); segarkanTombolHapusFoto();
    };
    $('#pp-batal').onclick = () => { bersihkanLokalForm(); tutupModal(); };
    const tandaiWajib = (el, galatId, pesan) => {
      if (pesan) {
        el.setAttribute('aria-invalid', 'true');
        document.getElementById(galatId).innerHTML =
          `<p class="galat" role="alert">${esc(pesan)}</p>`;
      } else {
        el.removeAttribute('aria-invalid');
        document.getElementById(galatId).innerHTML = '';
      }
      return !pesan;
    };
    const selesaiTutup = pesan => {
      bersihkanLokalForm(); tutupModal(); renderDaftar(); toast(pesan);
    };
    $('#form-profil-petugas').onsubmit = async e => {
      e.preventDefault();
      if (tersimpanTanpaId) { bersihkanLokalForm(); tutupModal(); rute(); return; }
      const berkas = berkasEl.files && berkasEl.files[0];
      const validFoto = berkas ? validasiBerkasFotoProfil(berkas) : null;
      if (validFoto && validFoto.galat) { tampilGalatForm(validFoto.galat); berkasEl.focus(); return; }
      if (berkas && (!cropFotoForm || cropFotoForm.berkas !== berkas)) {
        tampilGalatForm('Foto sedang disesuaikan ke frame atau belum terbaca. Tunggu pratinjau tampil, lalu coba lagi.');
        berkasEl.focus(); return;
      }
      const siapkanFotoUpload = async () => {
        simpanEl.textContent = 'Menyesuaikan foto…';
        return buatBerkasCropFotoProfil(berkas, cropFotoForm.gambar,
          cropFotoForm.zoom, cropFotoForm.geserX, cropFotoForm.geserY);
      };
      tampilGalatForm('');
      simpanEl.disabled = true;
      const labelAsli = simpanEl.textContent;
      try {
        /* Mode ulang: profil sudah tersimpan, hanya foto yang diunggah. */
        if (modeUlangFoto) {
          if (!berkas) {
            tampilGalatForm('Profil sudah tersimpan. Pilih berkas foto dulu untuk mencoba mengunggah lagi, atau klik Batal untuk menutup.');
            return;
          }
          const fotoSiap = await siapkanFotoUpload();
          simpanEl.textContent = 'Mengunggah foto…';
          const hasilFoto = await unggahFotoProfil(idTersimpan, fotoSiap.berkas, fotoSiap.mime);
          const terbaru = profilDariRespons(hasilFoto) || {};
          profilKini = Object.assign({}, profilKini, terbaru, { ProfilID: idTersimpan });
          terapkanProfil(profilKini);
          selesaiTutup('Foto profil terunggah.');
          return;
        }
        const okNama = tandaiWajib(namaEl, 'pp-galat-nama',
          namaEl.value.trim() ? '' : 'Nama tampil wajib diisi.');
        const okJabatan = tandaiWajib(jabatanEl, 'pp-galat-jabatan',
          jabatanEl.value.trim() ? '' : 'Jabatan wajib diisi.');
        if (!okNama || !okJabatan) { (okNama ? jabatanEl : namaEl).focus(); return; }
        /* Batas selaras backend (maxlength juga terpasang di formulir). */
        const batasTeks = [[namaEl, 100, 'Nama tampil'], [jabatanEl, 100, 'Jabatan'],
          [kelompokEl, 60, 'Kelompok'], [keteranganEl, 300, 'Keterangan tampil']];
        for (const [el, batas, label] of batasTeks) {
          if (el.value.trim().length > batas) {
            tampilGalatForm(label + ' melebihi ' + batas + ' karakter.');
            el.focus(); return;
          }
        }
        const urutanTeks = urutanEl.value.trim();
        if (urutanTeks !== '' && (!Number.isInteger(Number(urutanTeks)) ||
            Number(urutanTeks) < -9999 || Number(urutanTeks) > 9999)) {
          tampilGalatForm('Urutan tampil harus bilangan bulat antara -9999 dan 9999.');
          urutanEl.focus(); return;
        }
        const data = {
          NamaTampil: namaEl.value.trim(), Jabatan: jabatanEl.value.trim(),
          Kelompok: kelompokEl.value.trim(), KeteranganTampil: keteranganEl.value.trim(),
          Urutan: urutanTeks === '' ? '' : Number(urutanTeks), Status: statusEl.value
        };
        if (idTersimpan) data.ProfilID = idTersimpan;
        simpanEl.textContent = 'Menyimpan…';
        const hasilSimpan = await API.panggil('profil.simpan', { jenis: 'PROFIL', data });
        const profilHasil = profilDariRespons(hasilSimpan) || {};
        idTersimpan = profilIdDariRespons(hasilSimpan, idTersimpan);
        profilKini = Object.assign({}, profilKini || {}, data, profilHasil,
          idTersimpan ? { ProfilID: idTersimpan } : {});
        if (idTersimpan) { terapkanProfil(profilKini); renderDaftar(); }
        if (!berkas) {
          if (!idTersimpan) { bersihkanLokalForm(); tutupModal(); rute(); toast('Profil petugas tersimpan.'); return; }
          selesaiTutup('Profil petugas tersimpan.');
          return;
        }
        if (!idTersimpan) {
          tersimpanTanpaId = true;
          simpanEl.textContent = 'Tutup & Muat Ulang';
          tampilGalatForm('Profil sudah tersimpan, tetapi foto belum terunggah karena ID profil tidak diterima dari server. Klik “Tutup & Muat Ulang”, lalu buka “Ubah & Foto” pada petugas tersebut untuk mengunggah foto.');
          return;
        }
        try {
          const fotoSiap = await siapkanFotoUpload();
          simpanEl.textContent = 'Mengunggah foto…';
          const hasilFoto = await unggahFotoProfil(idTersimpan, fotoSiap.berkas, fotoSiap.mime);
          const terbaru = profilDariRespons(hasilFoto) || {};
          profilKini = Object.assign({}, profilKini, terbaru, { ProfilID: idTersimpan });
          terapkanProfil(profilKini);
          selesaiTutup('Profil dan foto petugas tersimpan.');
        } catch (errFoto) {
          modeUlangFoto = true;
          simpanEl.textContent = 'Coba Unggah Foto Lagi';
          renderPratinjauForm();
          tampilGalatForm('Profil sudah tersimpan, tetapi foto belum terunggah: ' +
            ((errFoto && errFoto.message) || 'unggahan gagal') +
            ' Berkas terpilih tetap sama; klik “Coba Unggah Foto Lagi” untuk mencoba lagi, atau Batal untuk menutup dan mengunggah nanti lewat “Ubah & Foto”.');
        }
      } catch (err) {
        if (modeUlangFoto) {
          tampilGalatForm('Foto belum terunggah: ' + pesanGalatAman(err, 'unggahan gagal') +
            ' Profil tetap tersimpan; klik “Coba Unggah Foto Lagi” untuk mencoba lagi.');
        } else {
          tampilGalatForm(pesanGalatAman(err, 'Profil petugas belum dapat disimpan. Coba lagi.'));
        }
      } finally {
        if (simpanEl.isConnected) {
          simpanEl.disabled = false;
          if (!modeUlangFoto && !tersimpanTanpaId) simpanEl.textContent = labelAsli;
        }
      }
    };
    renderPratinjauForm();
  }
  $('#pp-tambah').onclick = () => bukaFormProfil(null);
  renderDaftar();
}
async function stafProfil(seq) {
  const d = await API.panggil('profil.listStaf', {});
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('profil','Profil & Struktur','Profil petugas dan gambar struktur organisasi yang tampil ke publik.',
    `<div class="isi-pad">${panelProfilPetugas()}${panelStrukturGambar(d.strukturGambar)}</div>`);
  pasangKeluar(); pasangPanelProfilPetugas(d.profil); pasangPanelStrukturGambar(d.strukturGambar);
}

async function stafCrm(seq) {
  const F = stafCrm._f || (stafCrm._f = { q:'', halaman:1, perHalaman:20 });
  if (!F.perHalaman) { F.halaman = 1; F.perHalaman = 20; }
  let d;
  try { d = await API.panggil('crm.list',
    { q: F.q, halaman: F.halaman, perHalaman: F.perHalaman }); }
  catch (e) {
    if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('crm','CRM Kontak','Kontak dan riwayat interaksi layanan, tanpa blast.',
      `<div class="isi-pad">${galatNotifKotak(e, true, 'crm.list')}</div>`);
    pasangKeluar(); return;
  }
  const adminCrm = admin_();
  const items = d.items || [];
  const total = d.total != null ? +d.total : null;
  const perHalaman = +d.perHalaman || F.perHalaman;
  const halaman = +d.halaman || F.halaman;
  const totalHal = total != null ? Math.max(1, Math.ceil(total / perHalaman)) : null;
  const adaBerikut = totalHal != null ? halaman < totalHal : items.length >= perHalaman;
  /* Kontrak persis backend v1.8.9: petugas menerima field kerja
     harian (KontakID, Nama, NoWA, Segmen, Tag, OptOut,
     StatusPromosi, Verifikasi, TerakhirDihubungi) tanpa
     Email/Catatan/RefID; admin menerima semuanya. Aksi nyata:
     crm.list, crm.simpan, crm.interaksiList, crm.interaksiSimpan,
     dan khusus admin crm.eksporCsv + crm.hapus {kontakId,
     konfirmasi:"HAPUS-KONTAK"}. Tidak ada aksi massal/blast di
     backend, jadi UI tidak menawarkannya. Persetujuan promosi
     (StatusPromosi=YA) hanya dicatat admin. */
  const pilOptOut = r => r.OptOut==='YA'
    ? '<span class="status-pil st-menunggu">Opt-out promosi/manual</span>' : '—';
  const kolomPetugas = [['Nama','Nama',r=>'<b>'+esc(r.Nama||'—')+'</b>'],['NoWA','WhatsApp'],
    ['Segmen','Segmen'],['Tag','Tag'],
    ['OptOut','Opt-out promosi',pilOptOut],
    ['StatusPromosi','Promosi',r=>r.StatusPromosi==='YA'?'Ya (persetujuan terpisah)':'Tidak'],
    ['Verifikasi','Verifikasi',r=>r.Verifikasi==='TERVERIFIKASI'?'Terverifikasi':'Belum terverifikasi'],
    ['TerakhirDihubungi','Terakhir dihubungi',r=>waktuTampil(r.TerakhirDihubungi)]];
  const kolomAdmin = [['Nama','Nama',r=>'<b>'+esc(r.Nama||'—')+'</b>'],['NoWA','WhatsApp'],['Email','Email'],
    ['Segmen','Segmen'],['Sumber','Sumber'],['Tag','Tag'],
    ['OptOut','Opt-out promosi',pilOptOut],
    ['StatusPromosi','Promosi',r=>r.StatusPromosi==='YA'?'Ya (persetujuan terpisah)':'Tidak'],
    ['Verifikasi','Verifikasi',r=>r.Verifikasi==='TERVERIFIKASI'?'Terverifikasi':'Belum terverifikasi'],
    ['Catatan','Catatan'],
    ['TerakhirDihubungi','Terakhir dihubungi',r=>waktuTampil(r.TerakhirDihubungi)]];
  const fieldOptOut = {k:'OptOut',label:'Opt-out promosi/manual (tidak mau dihubungi di luar permohonannya)',jenis:'select',
    opsi:[['TIDAK','Tidak'],['YA','Ya — berhenti promosi/manual']],
    bantu:'Opt-out menghentikan pesan promosi/manual. Notifikasi transaksional janji penting tetap berjalan selama saklar notifikasi aktif.'};
  const fieldVerifikasi = {k:'Verifikasi',label:'Verifikasi kontak',jenis:'select',
    opsi:[['TERVERIFIKASI','Terverifikasi (staf mengonfirmasi)'],['BELUM_TERVERIFIKASI','Belum terverifikasi']],
    bantu:'Kontak belum terverifikasi tidak dapat disetujui promosinya.'};
  const aksiCrm = [{ label:'Interaksi', jalan: r => interaksiCrm(r) }];
  if (adminCrm) aksiCrm.push({ label:'Hapus', jalan: async r => {
    const setuju = await konfirmasiKetik('Hapus kontak CRM?',
      'Kontak "' + (r.Nama || '') + '" akan dihapus permanen dari CRM. '
      + 'Tindakan ini khusus admin dan tercatat di audit.',
      'HAPUS-KONTAK', 'Ya, Hapus Kontak');
    if (!setuju) return;
    try {
      await API.panggil('crm.hapus',
        { kontakId: r.KontakID, konfirmasi: 'HAPUS-KONTAK' });
      toast('Kontak CRM dihapus.');
      rute();
    } catch (err) { toast(pesanGalatAman(err, 'Kontak belum dapat dihapus.'), true); }
  } });
  const cfg = { id:'crm', judul:'Kontak Layanan', items,
    catatan:'Kontak hanya untuk keperluan permohonan mereka. Tidak ada blast/pesan massal. Opt-out di sini adalah opt-out promosi/manual: menghentikan pesan promosi dan hubungi-manual di luar permohonan, tetapi TIDAK menghentikan notifikasi transaksional janji penting (janji diterima, terkonfirmasi, perubahan jadwal, pembatalan) — notifikasi janji penting itu tetap berjalan selama saklar notifikasi aktif.'
      + (adminCrm ? ' Ekspor CSV dan hapus kontak khusus admin dan tercatat di audit.'
        : ' Email, catatan, dan persetujuan promosi khusus admin.'),
    kolom: adminCrm ? kolomAdmin : kolomPetugas,
    fields: adminCrm
      ? [ {k:'Nama',label:'Nama',wajib:true},{k:'NoWA',label:'Nomor WhatsApp'},
        {k:'Email',label:'Email'},{k:'Segmen',label:'Segmen (mis. Pemohon janji)'},{k:'Tag',label:'Tag'},
        fieldOptOut,
        {k:'StatusPromosi',label:'Persetujuan promosi terpisah (janji bukan promosi; tidak ada blast)',jenis:'select',opsi:[['TIDAK','Tidak'],['YA','Ya, tercatat terpisah']],
          bantu:'Persetujuan janji temu bukan persetujuan promosi. Opt-out promosi/manual mengalahkan persetujuan promosi.'},
        fieldVerifikasi,
        {k:'Catatan',label:'Catatan operasional singkat (tanpa uraian perkara)',jenis:'textarea'} ]
      : [ {k:'Nama',label:'Nama',wajib:true},{k:'NoWA',label:'Nomor WhatsApp'},
        {k:'Segmen',label:'Segmen (mis. Pemohon janji)'},{k:'Tag',label:'Tag'},
        fieldOptOut, fieldVerifikasi ],
    simpan: data => {
      if (!adminCrm) { // jangan kirim field khusus admin dari UI petugas
        const bersih = { Nama: data.Nama, NoWA: data.NoWA, Segmen: data.Segmen,
          Tag: data.Tag, OptOut: data.OptOut, Verifikasi: data.Verifikasi };
        if (data.KontakID) bersih.KontakID = data.KontakID;
        data = bersih;
      }
      return API.panggil('crm.simpan', { data });
    },
    galatKhusus: e => galatNotifKotak(e, false, 'crm.simpan'),
    aksi: aksiCrm };
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('crm','CRM Kontak','Kontak dan riwayat interaksi layanan, tanpa blast.', `
    <div class="isi-pad"><form class="kartu u-padding-16px-display-flex-gap-12px-flex-wrap-wrap" id="form-crm-cari">
      <div class="kotak-cari">${ikon('cari')}<input id="crm-q" type="search" placeholder="Cari nama atau nomor…" value="${esc(F.q)}"></div>
      <button class="btn btn-hijau">Cari</button>
      ${adminCrm ? '<button type="button" class="btn btn-garis" id="crm-ekspor" data-label-proses="Menyiapkan CSV…">Ekspor CSV (Admin)</button>' : ''}</form>
      <div id="crm-galat"></div>
      ${panelCrud(cfg)}
      <div class="halaman-nav"><span class="kecil">${total != null ? esc(total) + ' kontak · ' : ''}halaman ${esc(halaman)}${totalHal != null ? ' dari ' + totalHal : ''} · ${esc(perHalaman)} per halaman</span>
        <button class="btn btn-garis btn-kecil kanan-auto" id="crm-sebelum" ${halaman<=1?'disabled':''}>Sebelumnya</button>
        <button class="btn btn-garis btn-kecil" id="crm-berikut" ${adaBerikut?'':'disabled'}>Berikutnya</button></div>
    </div>`);
  pasangKeluar(); pasangCrud([cfg]);
  $('#form-crm-cari').onsubmit = e => { e.preventDefault();
    F.q = $('#crm-q').value.trim(); F.halaman = 1; rute(); };
  $('#crm-sebelum').onclick = () => { if (F.halaman > 1) { F.halaman--; rute(); } };
  $('#crm-berikut').onclick = () => { if (adaBerikut) { F.halaman++; rute(); } };
  if (adminCrm) $('#crm-ekspor').onclick = async e => {
    const galatEl = $('#crm-galat');
    try {
      const hasil = await sibuk(e.currentTarget,
        () => API.panggil('crm.eksporCsv', {})) || {};
      const blob = new Blob([String(hasil.csv || '')],
        { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = hasil.namaBerkas || 'crm-posbakum.csv';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('CSV CRM diunduh. Ekspor ini tercatat di audit.');
    } catch (err) { if (galatEl) galatEl.innerHTML = galatKotak(err, false); }
  };
}
async function interaksiCrm(kontak) {
  modal('Interaksi — ' + (kontak.Nama || ''), '<div class="memuat"><div class="spin"></div>Memuat…</div>');
  let d;
  try { d = await API.panggil('crm.interaksiList', { kontakId: kontak.KontakID }); }
  catch (e) { modal('Interaksi', galatNotifKotak(e, false, 'crm.interaksiList')); return; }
  modal('Interaksi — ' + (kontak.Nama || ''), `
    ${(d.items||[]).length ? `<ol class="garis-waktu">${d.items.map(i => `<li class="beres"><span class="simpul">${ikon('chat')}</span>
      <div><b>${esc([i.Kanal,i.Arah].filter(Boolean).join(' · ') || 'Interaksi')}</b><span>${waktuTampil(i.Tanggal)}${i.Oleh ? ' · ' + esc(i.Oleh) : ''}<br>${esc(i.Ringkasan || '')}</span></div></li>`).join('')}</ol>`
      : '<p class="catatan">Belum ada interaksi tercatat.</p>'}
    <form id="form-interaksi" class="u-mt-18px">
      ${fieldHtml({k:'Kanal',label:'Kanal',jenis:'select',opsi:[['WHATSAPP','WhatsApp'],['TELEPON','Telepon'],['KUNJUNGAN','Kunjungan'],['EMAIL','Email'],['LAINNYA','Lainnya']]}, 'WHATSAPP')}
      ${fieldHtml({k:'Arah',label:'Arah',jenis:'select',opsi:[['KELUAR','Keluar (petugas menghubungi)'],['MASUK','Masuk (pemohon menghubungi)'],['INTERNAL','Catatan internal']]}, 'KELUAR')}
      ${fieldHtml({k:'Ringkasan',label:'Ringkasan operasional singkat (maks 300, tanpa uraian perkara)',jenis:'textarea',wajib:true}, '')}
      <div id="modal-galat"></div>
      <div class="aksi"><button class="btn btn-hijau" id="i-simpan">Catat interaksi</button>
      <button type="button" class="btn btn-garis" data-aksi="tutup-modal">Tutup</button></div></form>`);
  $('#form-interaksi').onsubmit = async e => {
    e.preventDefault();
    try { await sibuk($('#i-simpan'), () => API.panggil('crm.interaksiSimpan',
      { data: { KontakID: kontak.KontakID, Kanal: $('#f-Kanal').value, Arah: $('#f-Arah').value, Ringkasan: $('#f-Ringkasan').value.trim() } }));
      toast('Interaksi tercatat.'); interaksiCrm(kontak);
    } catch (err) { $('#modal-galat').innerHTML = galatNotifKotak(err, false, 'crm.interaksiSimpan'); }
  };
}
function normalisasiAgregat(x) {
  /* Bentuk asli backend v1.8.0: halamanTerpopuler [{halaman,jumlah}]
     dan perangkat [{perangkat,jumlah}]; field lama tetap ditoleransi. */
  if (Array.isArray(x)) return x.map(r => { r = r || {};
    return [r.halaman || r.perangkat || r.label || r.nama || r.kunci || r.Status || r.Cara || r.Kategori || '—',
      +(r.jumlah ?? r.total ?? r.Jumlah ?? 0)]; });
  return Object.entries(x || {}).map(([k, v]) => [k,
    +(v && typeof v === 'object' ? (v.jumlah ?? v.total ?? 0) : v) || 0]);
}
let statistikOperasionalSegarBerikut = false;
async function stafStatistik(seq) {
  const kini = new Date(), iso = d => d.toISOString().slice(0,10);
  const F = stafStatistik._f || (stafStatistik._f = { dari: iso(new Date(kini - 29*864e5)), sampai: iso(kini) });
  const segar = statistikOperasionalSegarBerikut;
  statistikOperasionalSegarBerikut = false;
  let d;
  try {
    d = await API.panggil('statistik.data', F, segar ? { segar: true } : undefined);
    /* Jawaban kosong/null (mis. sisa promise prefetch latar atau cache
       sesi lama) bukan data sah: ambil segar sekali sebelum menyerah,
       agar halaman tidak jatuh ke layar generik router. */
    if ((!d || typeof d !== 'object' || Array.isArray(d)) && !segar)
      d = await API.panggil('statistik.data', F, { segar: true });
    if (!d || typeof d !== 'object' || Array.isArray(d))
      throw Object.assign(new Error('Jawaban statistik operasional kosong.'),
        { code: 'JAWABAN_KOSONG' });
  } catch (e) {
    if (!ruteAktif(seq)) return;
    const server = API.versiServer();
    $('#app').innerHTML = kerangkaStaf('statistik', 'Statistik & Laporan',
      'Agregat operasional. Ekspor CSV berisi data pemohon hanya admin dan teraudit.', `
      <div class="isi-pad"><div class="galat-kotak" role="alert" data-galat-statistik>
        <b>Statistik operasional belum dapat dimuat.</b>
        ${esc(pesanRamah(e, 'statistik operasional'))}
        Bila backend belum diperbarui ke versi terbaru (v1.8.3 atau lebih baru),
        perbarui backend, deploy ulang Web App, lalu coba lagi.${server
          ? ' Server yang terdeteksi: v' + esc(server) + '.' : ''}
        <div class="u-mt-12px"><button class="btn btn-garis btn-kecil" data-aksi="coba-lagi-statistik">${ikon('segar')}Coba Lagi</button></div>
      </div></div>`);
    pasangKeluar();
    const tombol = document.querySelector('[data-aksi="coba-lagi-statistik"]');
    if (tombol) tombol.onclick = () => {
      statistikOperasionalSegarBerikut = true; rute();
    };
    return;
  }
  const panel = (judul, data, labeler) => {
    const rows = normalisasiAgregat(data), maks = Math.max(1, ...rows.map(r => r[1]));
    return `<section class="kartu panel"><div class="panel-kepala"><h2>${esc(judul)}</h2></div><div class="panel-isi">
      ${rows.length ? rows.map(([k,v]) => `<div class="bar-stat"><span>${esc(labeler ? labeler(k) : k)}</span><b>${v}</b>
        <span class="rel"><i data-lebar-persen="${Math.round(v/maks*100)}"></i></span></div>`).join('') : '<p class="catatan">Belum ada data pada periode ini.</p>'}
    </div></section>`;
  };
  /* Orang unik janji + perangkat unik konsultasi WA v2.5.3 (kontrak
     backend v1.8.3): statistik.data menambah janjiOrangUnik,
     konsultasiPerangkatUnik, konsultasiUnikMulaiDicatat (ISO/null).
     Backend lama yang belum mengirim field baru tampil tanda — dengan
     keterangan perlu backend v1.8.3/terbaru, bukan angka karangan dan
     bukan layar error; angka lama periode ini tetap tampil. Label
     jujur: orang unik janji = satu nomor WhatsApp dihitung satu
     (nomor tidak ditampilkan); perangkat unik konsultasi WA = satu
     perangkat dihitung satu, bukan orang unik mutlak, dan hitungannya
     mulai sejak fitur aktif (tanggal ditampilkan bila dikirim). */
  const orangUnikJanji = angkaStatistikOpsional(d, ['janjiOrangUnik']);
  const perangkatUnikWa = angkaStatistikOpsional(d, ['konsultasiPerangkatUnik']);
  const mulaiUnikWa = tanggalMulaiDicatat(d.konsultasiUnikMulaiDicatat);
  const ketPerangkatUnikWa = 'Satu perangkat dihitung satu, bukan orang unik mutlak. '
    + (mulaiUnikWa
      ? 'Hitungan perangkat unik mulai dicatat sejak ' + mulaiUnikWa + '.'
      : perangkatUnikWa != null
        ? 'Hitungan perangkat unik mulai dicatat sejak fitur ini aktif.'
        : 'Hitungan perangkat unik mulai dicatat sejak fitur ini aktif di backend terbaru.');
  const adaAngkaUnikBelumDikirim = orangUnikJanji == null || perangkatUnikWa == null;
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('statistik','Statistik & Laporan','Agregat operasional. Ekspor CSV berisi data pemohon hanya admin dan teraudit.', `
    <div class="isi-pad">
      <form class="kartu u-padding-16px-display-flex-gap-12px-flex-wrap-wrap-align-items-end" id="form-stat" >
        <div class="field u-margin-0" ><label for="st-dari">Dari</label><input id="st-dari" type="date" value="${esc(F.dari)}"></div>
        <div class="field u-margin-0" ><label for="st-sampai">Sampai</label><input id="st-sampai" type="date" value="${esc(F.sampai)}"></div>
        <button class="btn btn-hijau">Tampilkan</button>
        ${admin_() ? `<div class="field u-margin-0" ><label for="st-status">Status CSV</label><select id="st-status"><option value="">Semua</option>
          ${Object.entries(STATUS).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></div>
          <button type="button" class="btn btn-garis" id="btn-csv">${ikon('unduh')}Ekspor CSV janji</button>` : ''}
      </form>
      <div class="kpi kpi-statistik u-margin-16px-0-0" >
        <div class="kartu sorot" data-kpi="total-janji"><div class="label">Total permohonan janji</div><div class="nilai">${formatAngkaID(+d.total || 0)}</div><div class="ket">${tglTampil(d.dari)} – ${tglTampil(d.sampai)}</div></div>
        <div class="kartu" data-kpi="orang-unik-janji"><div class="label">Orang unik janji</div><div class="nilai">${orangUnikJanji == null ? '—' : formatAngkaID(orangUnikJanji)}</div><div class="ket">Satu nomor WhatsApp dihitung satu orang; nomor tidak ditampilkan.</div></div>
        <div class="kartu" data-kpi="klik-konsultasi-wa"><div class="label">Klik konsultasi WhatsApp</div><div class="nilai">${formatAngkaID(+d.konsultasiKlik || 0)}</div><div class="ket">Total klik tombol konsultasi WhatsApp pada periode ini.</div></div>
        <div class="kartu" data-kpi="perangkat-unik-wa"><div class="label">Perangkat unik konsultasi WA</div><div class="nilai">${perangkatUnikWa == null ? '—' : formatAngkaID(perangkatUnikWa)}</div><div class="ket">${esc(ketPerangkatUnikWa)}</div></div>
        <div class="kartu" data-kpi="contoh-dokumen"><div class="label">Contoh dokumen terunduh</div><div class="nilai">${formatAngkaID(+d.templateUnduh || 0)}</div><div class="ket">Agregat, tanpa identitas</div></div>
        <div class="kartu" data-kpi="rata-konfirmasi"><div class="label">Rata-rata konfirmasi</div><div class="nilai">${d.rataJamKonfirmasi == null ? '—' : esc(String(d.rataJamKonfirmasi).replace('.',',')) + ' j'}</div><div class="ket">Dari permohonan sampai konfirmasi</div></div>
      </div>
      ${adaAngkaUnikBelumDikirim ? `<p class="catatan-backend-statistik" role="note" data-catatan-backend-lama>Angka bertanda — belum dikirim backend. Perbarui backend ke <b>v1.8.3 atau lebih baru</b>, deploy ulang Web App, lalu muat ulang halaman ini. Angka lain pada periode ini tetap ditampilkan apa adanya.</p>` : ''}
      <div class="stat-kisi">
        ${panel('Per Status', d.perStatus, k => (ambilPeta(STATUS, k)||[k])[0])}
        ${panel('Per Cara Layanan', d.perCara, k => ambilPeta(CARA, k) || k)}
        ${panel('Per Kategori', d.perKategori, k => ((S.boot.kategoriKebutuhan||[]).find(x => x.KategoriID===k)||{}).Nama || k)}
      </div>
    </div>`);
  pasangKeluar();
  $('#form-stat').onsubmit = e => { e.preventDefault(); F.dari = $('#st-dari').value; F.sampai = $('#st-sampai').value; rute(); };
  if ($('#btn-csv')) $('#btn-csv').onclick = async e => {
    try {
      const h = await sibuk(e.currentTarget, () => API.panggil('laporan.janjiCsv',
        { dari: F.dari, sampai: F.sampai, status: $('#st-status').value }));
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([h.csv || ''], { type:'text/csv;charset=utf-8' }));
      a.download = h.namaBerkas || 'janji.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('CSV dibuat dan tercatat di audit server.');
    } catch (err) { toast(pesanGalatAman(err), true); }
  };
}

/* Statistik Pengunjung v2.5.3 khusus ADMIN: action
   statistikPengunjung.data. Field kanonis backend dibaca lebih dulu
   (hariIni/tujuhHari/tigaPuluhHari/bulanIni/tahunIni/total, sama
   persis dengan panel Statistik Pengunjung publik agar angkanya konsisten;
   nama alternatif lama hanya cadangan). Backend lama v1.8.0 belum
   mengirim bulanIni/tahunIni/total/mulaiDicatat: data yang ada
   (hari ini/7/30 hari/grafik/halaman/perangkat) tetap tampil dan
   ketiganya ditandai perlu backend v1.8.1/terbaru, bukan gagal total
   dan bukan angka karangan. Action tidak dikenal/gagal lain berpesan
   spesifik menyebut versi backend yang dibutuhkan + server
   terdeteksi, tidak jatuh ke layar generik router. Coba Lagi selalu
   mengambil data segar (melewati cache sesi dan promise prefetch
   latar yang gagal/null). */
const LABEL_HALAMAN_KUNJUNGAN = { beranda: 'Beranda', layanan: 'Layanan', janji: 'Buat Janji Temu',
  status: 'Status Janji', template: 'Contoh Dokumen', dokumen: 'Contoh Dokumen', informasi: 'Informasi',
  'struktur-organisasi': 'Struktur Organisasi', 'profil-petugas': 'Profil Petugas',
  lainnya: 'Lainnya', login: 'Masuk Petugas' };
function angkaStatistikPengunjung(d, kunciDaftar) {
  for (const k of kunciDaftar) {
    const v = d && d[k];
    if (v != null && v !== '' && isFinite(+v)) return +v;
  }
  return 0;
}
function harianStatistikPengunjung(d) {
  const mentah = (d && (d.harian || d.perHari || d.hari || d.grafikHarian)) || [];
  const peta = new Map();
  (Array.isArray(mentah) ? mentah : []).forEach(r => {
    if (r == null) return;
    if (typeof r === 'number') return;
    const tgl = String(r.tanggal || r.Tanggal || r.hari || r.label || '').slice(0, 10);
    const jumlah = +(r.total ?? r.jumlah ?? r.kunjungan ?? r.nilai ?? 0) || 0;
    if (/^\d{4}-\d{2}-\d{2}$/.test(tgl)) peta.set(tgl, jumlah);
  });
  /* Selalu 30 hari berurutan berakhir hari ini (WIB server): hari tanpa
     data dari backend ditampilkan 0, bukan dihilangkan. */
  const akhir = tanggalServerWIB();
  return Array.from({ length: 30 }, (_, i) => {
    const t = new Date(akhir.getFullYear(), akhir.getMonth(), akhir.getDate() - (29 - i));
    const iso = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    return { tanggal: iso, jumlah: peta.get(iso) || 0 };
  });
}
let statistikPengunjungSegarBerikut = false;
const dataStatistikPengunjungSah = d =>
  !!d && typeof d === 'object' && !Array.isArray(d);
async function ambilStatistikPengunjung(segar) {
  let d = await API.panggil('statistikPengunjung.data', {},
    segar ? { segar: true } : undefined);
  /* Jawaban kosong/null (sisa promise prefetch latar yang gagal atau
     cache sesi lama) bukan data sah: ambil segar sekali langsung dari
     server sebelum menyerah, jangan tampilkan gagal generik. */
  if (!dataStatistikPengunjungSah(d) && !segar)
    d = await API.panggil('statistikPengunjung.data', {}, { segar: true });
  if (!dataStatistikPengunjungSah(d))
    throw Object.assign(new Error('Jawaban statistik pengunjung kosong.'),
      { code: 'JAWABAN_KOSONG' });
  return d;
}
function pesanGalatStatistikPengunjung(e) {
  const kode = String((e && e.code) || '');
  const pesan = String((e && e.message) || e || '');
  const server = API.versiServer();
  const serverTeks = server ? ' Server yang terdeteksi: v' + server + '.' : '';
  const perlu = 'Menu ini membutuhkan backend v1.8.1 atau lebih baru'
    + ' untuk angka Bulan Ini, Tahun Ini, dan Total Pengunjung.';
  if (/action tidak dikenal|unknown action/i.test(pesan)
      || (kode === 'NOT_FOUND' && /statistikPengunjung/.test(pesan)))
    return { judul: 'Statistik pengunjung belum didukung backend',
      isi: 'Server belum mengenal action statistikPengunjung.data. '
        + 'Perbarui backend ke v1.8.1 atau versi terbaru, deploy ulang '
        + 'Web App, lalu tekan Coba Lagi.' + serverTeks };
  if (kode === 'JARINGAN')
    return { judul: 'Statistik pengunjung belum dapat dimuat',
      isi: 'Permintaan belum sampai ke server atau jawabannya belum '
        + 'diterima. Periksa sambungan internet Anda, lalu tekan Coba '
        + 'Lagi untuk mengambil data segar. Bila sesudah sambungan pulih '
        + 'menu ini tetap gagal, periksa versi backend: ' + perlu
        + serverTeks };
  if (kode === 'FORBIDDEN' || kode === 'AUTH_REQUIRED')
    return { judul: 'Statistik pengunjung khusus admin',
      isi: 'Menu ini hanya untuk admin atau sesi Anda sudah berakhir. '
        + 'Masuk sebagai admin, lalu coba lagi. ' + perlu + serverTeks };
  if (kode === 'JAWABAN_KOSONG')
    return { judul: 'Statistik pengunjung belum dapat dimuat',
      isi: 'Server menjawab kosong untuk action statistikPengunjung.data. '
        + 'Tekan Coba Lagi untuk mengambil data segar; bila tetap kosong, '
        + 'perbarui backend ke v1.8.1 atau versi terbaru lalu deploy '
        + 'ulang Web App.' + serverTeks };
  const pesanServer = pesan
    ? ' Pesan server: ' + pesan.slice(0, 300).replace(/[A-Za-z0-9_-]{24,}/g, '[tersamar]') + '.'
    : '';
  return { judul: 'Statistik pengunjung belum dapat dimuat',
    isi: 'Action statistikPengunjung.data gagal dijalankan. ' + perlu
      + ' Perbarui backend bila versinya lebih lama, deploy ulang Web '
      + 'App, lalu tekan Coba Lagi.' + serverTeks + pesanServer };
}
function gambarGalatStatistikPengunjung(e) {
  const g = pesanGalatStatistikPengunjung(e);
  $('#app').innerHTML = kerangkaStaf('statistik-pengunjung', 'Statistik Pengunjung',
    'Kunjungan halaman publik, dicatat anonim per sesi.', `
    <div class="isi-pad"><div class="galat-kotak" role="alert" data-galat-statistik-pengunjung>
      <b>${esc(g.judul)}.</b> ${esc(g.isi)}
      Halaman publik dan layanan janji tidak terpengaruh.
      <div class="u-mt-12px"><button class="btn btn-garis btn-kecil" data-aksi="coba-lagi-statistik-pengunjung">${ikon('segar')}Coba Lagi</button></div>
    </div></div>`);
  pasangKeluar();
  const tombol = document.querySelector('[data-aksi="coba-lagi-statistik-pengunjung"]');
  if (tombol) tombol.onclick = () => {
    /* Coba Lagi = data segar dari server, bukan cache sesi/promise
       prefetch lama yang gagal. */
    statistikPengunjungSegarBerikut = true; rute();
  };
}
async function stafStatistikPengunjung(seq) {
  try {
  const segar = statistikPengunjungSegarBerikut;
  statistikPengunjungSegarBerikut = false;
  const d = await ambilStatistikPengunjung(segar);
  /* Field kanonis yang sama dengan panel publik dibaca lebih dulu
     agar angka admin dan publik tidak pernah berbeda sumber. */
  const totalHariIni = angkaStatistikPengunjung(d, ['hariIni', 'totalHariIni', 'kunjunganHariIni']);
  const total7 = angkaStatistikPengunjung(d, ['tujuhHari', 'total7Hari', 'totalTujuhHari', 'kunjungan7Hari']);
  const total30 = angkaStatistikPengunjung(d, ['tigaPuluhHari', 'total30Hari', 'totalTigaPuluhHari', 'kunjungan30Hari']);
  /* Bulan/Tahun/Total v1.8.1 melengkapi hari ini + 7 hari yang sudah ada;
     kelimanya dari agregat backend yang sama dengan panel Statistik Pengunjung
     publik. Backend lama yang belum mengirim field baru tampil — jujur,
     bukan 0 karangan. */
  const bulanIni = angkaStatistikOpsional(d, ['bulanIni', 'totalBulanIni', 'kunjunganBulanIni']);
  const tahunIni = angkaStatistikOpsional(d, ['tahunIni', 'totalTahunIni', 'kunjunganTahunIni']);
  const totalPengunjung = angkaStatistikOpsional(d, ['total', 'totalPengunjung', 'totalSemuaPengunjung']);
  const tampilOpsional = v => v == null ? '—' : formatAngkaID(v);
  /* Definisi perangkat unik v1.8.4 sama persis dengan panel publik:
     field hariIni/tujuhHari/bulanIni/tahunIni/total yang sama dan
     keterangan ringkas buatan frontend (teks definisi backend tidak
     ditampilkan, tanpa nama field mentah); backend lama tanpa
     definisi itu memakai keterangan non-unik yang jujur. */
  const mulaiUnik = mulaiDicatatUnikDari(d);
  const unik = mulaiUnik != null;
  const satuan = unik ? 'pengunjung unik' : 'kunjungan';
  /* Backend lama (mis. v1.8.0): sebagian field baru belum dikirim.
     Data lama tetap tampil; yang belum ada ditandai jelas perlu
     backend v1.8.1/terbaru, tidak dikarang dari 30 hari. */
  const backendLama = bulanIni == null || tahunIni == null || totalPengunjung == null;
  const serverTerdeteksi = API.versiServer();
  const bannerBackendLama = backendLama ? `<div class="peringatan-kotak u-margin-0-0-16px" role="status" data-backend-lama="1" >
        <b>Backend lama${serverTerdeteksi ? ' v' + esc(serverTerdeteksi) : ''} terdeteksi.</b>
        Angka Kunjungan hari ini, 7 hari terakhir, 30 hari terakhir, grafik harian,
        halaman terpopuler, dan perangkat di bawah ini tampil dari data yang tersedia.
        Bulan Ini, Tahun Ini, dan Total Pengunjung memerlukan backend
        <b>v1.8.1 atau lebih baru</b>; sesudah backend diperbarui dan Web App
        di-deploy ulang, angka itu tampil di sini dan sama dengan panel
        Statistik Pengunjung di halaman publik.
      </div>` : '';
  const harian = harianStatistikPengunjung(d);
  const maksHarian = Math.max(1, ...harian.map(h => h.jumlah));
  const tertinggi = harian.reduce((a, h) => h.jumlah > a.jumlah ? h : a, harian[0]);
  const halaman = normalisasiAgregat(d.halamanTerpopuler || d.perHalaman || d.halaman || [])
    .filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const perangkat = normalisasiAgregat(d.perangkat || d.perPerangkat || [])
    .filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const kosong = !totalHariIni && !total7 && !total30 && !(bulanIni > 0)
    && !(tahunIni > 0) && !(totalPengunjung > 0)
    && !harian.some(h => h.jumlah > 0)
    && !halaman.length && !perangkat.length;
  const panelDaftar = (judul, rows, labeler) => {
    const maks = Math.max(1, ...rows.map(r => r[1]));
    return `<section class="kartu panel"><div class="panel-kepala"><h2>${esc(judul)}</h2></div><div class="panel-isi">
      ${rows.length ? rows.map(([k, v]) => `<div class="bar-stat" data-baca-teks="1"><span>${esc(labeler ? labeler(k) : k)}</span><b>${formatAngkaID(v)}</b>
        <span class="rel"><i data-lebar-persen="${Math.round(v / maks * 100)}"></i></span></div>`).join('')
        : '<p class="catatan">Belum ada data kunjungan pada bagian ini.</p>'}
    </div></section>`;
  };
  if (!ruteAktif(seq)) return;
  $('#app').innerHTML = kerangkaStaf('statistik-pengunjung', 'Statistik Pengunjung',
    unik
      ? 'Pengunjung halaman publik per perangkat unik, dicatat anonim.'
      : 'Kunjungan halaman publik, dicatat anonim per sesi.', `
    <div class="isi-pad"${unik ? ' data-pengunjung-unik="1"' : ''}>
      ${bannerBackendLama}
      <div class="kpi kpi-pengunjung u-mt-0" >
        <div class="kartu sorot" data-baca-teks="1"><div class="label">Hari Ini</div><div class="nilai">${formatAngkaID(totalHariIni)}</div><div class="ket">${unik ? 'Pengunjung unik, perangkat berbeda' : 'Kunjungan per sesi'}</div></div>
        <div class="kartu" data-baca-teks="1"><div class="label">7 hari terakhir</div><div class="nilai">${formatAngkaID(total7)}</div><div class="ket">${unik ? 'Perangkat berbeda, termasuk hari ini' : 'Termasuk hari ini'}</div></div>
        <div class="kartu" data-baca-teks="1"><div class="label">30 hari terakhir</div><div class="nilai">${formatAngkaID(total30)}</div><div class="ket">${unik ? 'Perangkat berbeda, termasuk hari ini' : 'Termasuk hari ini'}</div></div>
        <div class="kartu" data-baca-teks="1"><div class="label">Bulan Ini</div><div class="nilai">${tampilOpsional(bulanIni)}</div><div class="ket">${bulanIni == null ? 'Perlu backend v1.8.1' : unik ? 'Perangkat berbeda bulan berjalan' : 'Bulan kalender berjalan'}</div></div>
        <div class="kartu" data-baca-teks="1"><div class="label">Tahun Ini</div><div class="nilai">${tampilOpsional(tahunIni)}</div><div class="ket">${tahunIni == null ? 'Perlu backend v1.8.1' : unik ? 'Perangkat berbeda tahun berjalan' : 'Tahun kalender berjalan'}</div></div>
        <div class="kartu sorot" data-baca-teks="1"><div class="label">${unik ? 'Total Pengunjung Unik' : 'Total Pengunjung'}</div><div class="nilai">${tampilOpsional(totalPengunjung)}</div><div class="ket">${totalPengunjung == null ? 'Perlu backend v1.8.1' : unik ? 'Seluruh perangkat berbeda tercatat' : 'Seluruh kunjungan tercatat'}</div></div>
      </div>
      <p class="catatan u-mt-12px"  data-mulai-dicatat>${esc(unik
        ? keteranganPengunjungUnik(mulaiUnik, true)
        : keteranganMulaiDicatat(d.mulaiDicatat))} ${backendLama
        ? 'Angka hari ini dan 7 hari terakhir sama dengan panel publik.'
        : 'Angka sama dengan panel Statistik Pengunjung di halaman publik.'}</p>
      ${kosong ? `<div class="u-mt-16px">${kosongKotak('Belum ada kunjungan tercatat',
        'Pencatatan mulai berjalan sesudah frontend dan backend pendukung statistik pengunjung sama-sama aktif. Kunjungan halaman publik berikutnya akan tampil di sini.')}</div>` : ''}
      <section class="kartu panel u-mt-16px" >
        <div class="panel-kepala"><h2>${unik ? 'Pengunjung unik harian' : 'Kunjungan harian'} — 30 hari terakhir</h2></div>
        <div class="panel-isi">
          <div class="grafik-kunjungan" role="img" aria-label="Grafik batang ${satuan} harian 30 hari terakhir. Total ${formatAngkaID(total30)} ${satuan}. Hari tertinggi ${tglTampil(tertinggi.tanggal)} dengan ${formatAngkaID(tertinggi.jumlah)} ${satuan}. Data lengkap tersedia pada tabel di bawah grafik.">
            ${harian.map(h => `<span class="batang-kunjungan${h.jumlah ? '' : ' nol'}" data-tinggi-persen="${h.jumlah ? Math.max(4, Math.round(h.jumlah / maksHarian * 100)) : 2}" title="${esc(tglTampil(h.tanggal))}: ${h.jumlah} ${satuan}" aria-hidden="true"></span>`).join('')}
          </div>
          <div class="grafik-kunjungan-label" aria-hidden="true">
            <span>${esc(tglPendek(harian[0].tanggal))}</span><span>${esc(tglPendek(harian[14].tanggal))}</span><span>${esc(tglPendek(harian[29].tanggal))}</span>
          </div>
          <details class="rincian-libur rincian-tabel-kunjungan">
            <summary>Lihat data harian dalam tabel</summary>
            <div class="tabel-gulir"><table>
              <caption class="sr-only">${unik ? 'Pengunjung unik harian' : 'Kunjungan harian'} 30 hari terakhir</caption>
              <thead><tr><th scope="col">Tanggal</th><th scope="col">${unik ? 'Pengunjung unik' : 'Kunjungan'}</th></tr></thead>
              <tbody>${harian.map(h => `<tr><td data-label="Tanggal">${esc(tglTampil(h.tanggal))}</td><td data-label="${unik ? 'Pengunjung unik' : 'Kunjungan'}">${formatAngkaID(h.jumlah)}</td></tr>`).join('')}</tbody>
            </table></div>
          </details>
        </div>
      </section>
      <div class="stat-kisi">
        ${panelDaftar('Halaman terpopuler', halaman, k => ambilPeta(LABEL_HALAMAN_KUNJUNGAN, k) || k)}
        ${panelDaftar('Perangkat pengunjung', perangkat)}
      </div>
      <p class="catatan u-mt-14px" >Halaman Ruang Petugas tidak dicatat.</p>
    </div>`);
  pasangKeluar();
  } catch (e) {
    /* Semua kegagalan menu ini (ambil data maupun render) berakhir di
       pesan spesifik Statistik Pengunjung, bukan layar generik
       "Belum Berhasil Dimuat" dari router. */
    if (ruteAktif(seq)) gambarGalatStatistikPengunjung(e);
  }
}

async function stafNotifikasi(seq) {
  // Sejajar pada tik yang sama: 1 batch (backend baru) / sejajar (backend lama).
  const [hasilList, kesiapan] = await Promise.all([
    API.panggil('notif.list', {}).then(d => ({ d }), e => ({ e })),
    ambilKesiapanNotif(null, null)]);
  if (hasilList.e) {
    if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('notifikasi','Notifikasi WhatsApp','Antrean pengiriman di luar transaksi janji.',
      `<div class="isi-pad">${galatNotifKotak(hasilList.e, true, 'notif.list')}</div>`);
    pasangKeluar(); return;
  }
  const d = hasilList.d;
  const pilAntrean = r => {
    const st = String(r.Status || '—');
    const kelas = st === 'Terkirim' ? 'st-konfirmasi' : st === 'Gagal' ? 'st-batal' : 'st-menunggu';
    return `<span class="status-pil ${kelas}">${esc(st)}</span>`;
  };
  const cfg = { id:'notif', judul:'Antrean Notifikasi WhatsApp', items:d.items || [], tambah:false, ubah:false,
    catatan:'Janji tetap tersimpan bila gateway mati. Tujuan ditampilkan tersamar oleh server; saklar, token, dan matriks pesan ada di Pengaturan. Tombol Coba lagi hanya untuk baris Gagal/Antri — baris Terkirim tidak dikirim ulang.',
    kolom: [['Event','Kejadian'],['Tujuan','Tujuan'],['NamaPenerima','Penerima'],['Status','Status',pilAntrean],
      ['Percobaan','Percobaan'],['DibuatPada','Dibuat',r=>waktuTampil(r.DibuatPada)],
      ['DikirimPada','Dikirim',r=>waktuTampil(r.DikirimPada)],['Respon','Respons']],
    fields: [],
    aksi: [{ label:'Coba lagi',
      tampil: r => ['Gagal','Antri'].includes(String(r.Status || '')),
      jalan: async (r,b) => {
        try {
          const hasil = await sibuk(b, () => API.panggil('notif.cobaLagi', { antrianId: r.AntrianID }));
          const ket = String((hasil && hasil.keterangan) || 'Notifikasi diantrekan untuk dikirim ulang.');
          keteranganAntreanHtml = `<div class="${/belum dapat dikirim|belum dikonfigurasi|masih mati|belum diisi/i.test(ket) ? 'peringatan-kotak' : 'sukses-kotak'}" role="status" data-coba-lagi="hasil"><b>Coba lagi:</b> ${esc(ket)}</div>`;
          toast('Diantrekan ulang.'); rute();
        }
        catch (e) {
          const wadah = $('#notif-galat');
          if (wadah) wadah.innerHTML = galatNotifKotak(e, false, 'notif.cobaLagi');
          toast(klasifikasiGalatNotif(e, 'notif.cobaLagi').judul + '. Lihat keterangan di panel.', true);
        } } }] };
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('notifikasi','Notifikasi WhatsApp','Antrean pengiriman di luar transaksi janji.',
    `<div class="isi-pad"><div id="notif-galat">${keteranganAntreanHtml}</div>${panelKesiapanNotifHtml(kesiapan)}${panelUjiKirimNotifHtml()}${panelCrud(cfg)}</div>`);
  pasangKeluar(); pasangCrud([cfg]); pasangPanelKesiapanNotif(); pasangUjiKirimNotif();
}
async function stafPengguna(seq) {
  const d = await API.panggil('pengguna.list', {});
  const cfg = { id:'pengguna', judul:'Pengguna Staf', items:d.items || [],
    catatan:'Hash dan salt sandi tidak pernah dikirim ke browser. Isi sandi hanya untuk akun baru; reset lewat tombol Reset sandi. Email Google adalah alamat Gmail/Google petugas untuk Masuk dengan Google; kosongkan bila belum dipakai.',
    kolom: [['Username','Nama pengguna',r=>'<b>'+esc(r.Username)+'</b>'],['Nama','Nama'],['Email','Email Google'],['Peran','Peran'],
      ['Status','Status'],['LoginTerakhir','Login terakhir',r=>waktuTampil(r.LoginTerakhir)]],
    fields: [ {k:'Username',label:'Nama pengguna',wajib:true},{k:'Nama',label:'Nama',wajib:true},
      {k:'Email',label:'Email Google',jenis:'email',bantu:'Alamat Gmail/Google petugas ini untuk Masuk dengan Google. Harus sama persis dengan akun Google yang dipakai masuk; kosongkan bila belum dipakai.'},
      {k:'Peran',label:'Peran',jenis:'select',opsi:[['PETUGAS','Petugas'],['ADMIN','Admin']]},
      {k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_AKTIF},
      {k:'_sandi',label:'Kata sandi (akun baru saja)',jenis:'password'} ],
    simpan: data => { const sandi = data._sandi || ''; delete data._sandi;
      return API.panggil('pengguna.simpan', { data, sandi }); },
    aksi: [{ label:'Reset sandi', jalan: r => {
      formModal('Reset Sandi — ' + (r.Username || ''), [{k:'sandiBaru',label:'Kata sandi baru',jenis:'password',wajib:true}], {},
        data => API.panggil('pengguna.resetSandi', { penggunaId: r.PenggunaID, sandiBaru: data.sandiBaru })); } }] };
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('pengguna','Pengguna','Akun petugas dan admin, tanpa PIN bersama.',
    `<div class="isi-pad">${panelCrud(cfg)}</div>`);
  pasangKeluar(); pasangCrud([cfg]);
}

const GRUP_PENGATURAN = [
  ['Identitas & Beranda', [
    ['NAMA_APLIKASI','Nama aplikasi (Ruang Petugas; judul header di Pengaturan Header)'],['NAMA_LEMBAGA','Nama lembaga'],['SLOGAN','Kepanjangan / slogan'],
    ['JUDUL_BERANDA','Judul beranda (tidak lagi menimpa H1 terkunci v1.4.1)','penuh'],['DESKRIPSI_BERANDA','Deskripsi beranda (tidak lagi menimpa penjelasan terkunci v1.4.1)','textarea'],
    ['ALUR_JSON','Alur layanan (JSON [{"judul":"…","teks":"…"}])','textarea']]],
  ['Saklar Fitur', [
    ['SAKLAR_JANJI_TATAP_MUKA','Janji tatap muka','saklar'],['SAKLAR_JANJI_ONLINE','Janji online','saklar'],
    ['SAKLAR_KONSULTASI','Konsultasi WhatsApp','saklar'],['SAKLAR_TEMPLATE','Contoh Dokumen','saklar'],
    ['BATAS_HARI_PEMESANAN','Batas hari pemesanan ke depan','number'],
    ['BATAS_JAM_SEBELUM_SLOT','Batas jam sebelum jam janji (buat/batal/jadwal ulang)','number']]],
  ['Syarat & Petunjuk (hanya tampil bila diisi)', [
    ['SYARAT_LAYANAN','Syarat layanan','textarea'],['DOKUMEN_DIBAWA','Dokumen yang dibawa','textarea'],
    ['BIAYA_LAYANAN','Biaya layanan','textarea'],['PETUNJUK_TATAP_MUKA','Petunjuk tatap muka','textarea'],
    ['PETUNJUK_ONLINE','Petunjuk online','textarea'],
    ['TEKS_PERSETUJUAN','Teks persetujuan privasi','textarea'],['VERSI_PERSETUJUAN','Versi persetujuan']]],
  ['Keamanan Formulir Janji', [
    ['TURNSTILE_SITE_KEY','Turnstile Site Key (pemeriksaan keamanan form janji)','penuh',
     'Site Key Cloudflare Turnstile untuk pemeriksaan keamanan pada formulir janji publik. Kosongkan untuk menonaktifkan pemeriksaan itu. Site Key memang publik; Secret Key Turnstile jangan diisi di sini — secret hanya disimpan admin di Script Properties backend.']]],
  ['Masuk dengan Google', [
    ['GOOGLE_OAUTH_CLIENT_ID','Google OAuth Client ID','penuh',
     'Client ID dari Google Cloud Console untuk tombol Masuk dengan Google di halaman Masuk Petugas. Kosongkan untuk menonaktifkan tombol itu. Client ID bukan rahasia; jangan isi Client Secret di sini. Alamat Google tiap petugas diisi pada menu Pengguna (kolom Email Google).'],
    ['GOOGLE_NONCE_WAJIB','Nonce Google wajib','saklar',
     'Nyalakan hanya sesudah frontend pengirim nonce (v2.5.6) live dan login Google terperiksa. Bawaan mati selama masa transisi.']]],
  ['Keamanan, Backup & Retensi', [
    ['BACKUP_RETENSI_JUMLAH','Jumlah salinan backup yang disimpan (3–60)','number',
     'Backup lebih tua dari jumlah ini ditrash beserta manifestnya setiap backup baru dibuat. Bawaan 14.'],
    ['RETENSI_PURGE_AKTIF','Purge retensi aktif','saklar',
     'Bawaan MATI. Nyalakan hanya sesudah kebijakan hari retensi diputuskan lembaga; purge tetap butuh hari eksplisit, konfirmasi PURGE-RETENSI, dan backup terbaru di bawah 7 hari.'],
    ['RETENSI_JANJI_HARI','Retensi janji berstatus akhir (hari, 90–3650; kosong = belum diputuskan)','number'],
    ['RETENSI_ANTRIAN_HARI','Retensi antrean notifikasi selesai/gagal (hari, 90–3650; kosong = belum diputuskan)','number'],
    ['RETENSI_STATISTIK_HARI','Retensi statistik perangkat/harian (hari, 90–3650; kosong = belum diputuskan)','number']]],
  ['WhatsApp', [
    ['WA_LAYANAN_NOMOR','Nomor WhatsApp layanan'],['WA_PESAN_PEMBUKA','Pesan pembuka WhatsApp','textarea'],
    ['WA_PETUGAS_NOMOR','Nomor WhatsApp admin/petugas penerima notifikasi janji baru','tel',
     'Nomor inilah yang menerima notifikasi WhatsApp setiap ada janji baru (contoh format 08… atau +62…). Notifikasi hanya terkirim bila saklar notifikasi WhatsApp aktif, token Fonnte terisi, dan trigger pengurasan antrean terpasang. Lihat status siapnya pada panel Status Kesiapan Notifikasi WhatsApp di bawah, lalu simpan pengaturan ini.']]]];
async function stafPengaturan(seq) {
  const janjiKesiapan = ambilKesiapanNotif(null, null); // tik yang sama: ikut batch
  const [hasilPengaturan, hasilMatriks] = await Promise.allSettled(
    [API.panggil('pengaturan.get', {}), API.panggil('notif.matriks', {})]);
  if (hasilPengaturan.status === 'rejected') {
    if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('pengaturan','Pengaturan','Teks dan nilai operasional diubah di sini, bukan di kode.',
      `<div class="isi-pad">${galatNotifKotak(hasilPengaturan.reason, true, 'pengaturan.get')}</div>`);
    pasangKeluar(); return;
  }
  const d = hasilPengaturan.value;
  const matriks = hasilMatriks.status === 'fulfilled' ? hasilMatriks.value : { globalAktif: false, events: [] };
  const galatMatriks = hasilMatriks.status === 'rejected' ? hasilMatriks.reason : null;
  const settings = d.settings || {};
  /* HEADER_JSON dan LOGO_URL diatur di Pengaturan Header, KARTU_BERANDA_JSON
     di Pengaturan Kartu Beranda, footer (footer.get/footer.simpan/
     footer.reset) beserta kontak lama KONTAK_ALAMAT, KONTAK_TELEPON,
     KONTAK_EMAIL, dan KONTAK_PETA_URL di Pengaturan Footer, dan
     STRUKTUR_GAMBAR_JSON lewat panel gambar Struktur Organisasi — bukan
     di sini; semuanya dikenal agar tidak muncul lagi sebagai pengaturan
     ekstra bila server masih mengirimnya. FOOTER_TEKS lama tidak lagi
     dipakai dan tidak ditampilkan, tetapi nilai tersimpannya tidak
     dihapus. Karena field-field itu tidak ada di formulir ini,
     menyimpan Pengaturan umum tidak menimpanya. */
  /* NOTIF_WA_AKTIF diatur saklar global matriks dan NOTIF_MATRIKS_JSON
     lewat form matriks — keduanya dikenal agar tidak tampil ganda
     sebagai field mentah 0/1 di pengaturan ekstra. */
  const dikenal = new Set(GRUP_PENGATURAN.flatMap(g => g[1].map(f => f[0]))
    .concat(['KARTU_BERANDA_JSON', 'HEADER_JSON', 'LOGO_URL', 'STRUKTUR_GAMBAR_JSON',
      'FOOTER_JSON', 'FOOTER_TEKS', 'KONTAK_ALAMAT', 'KONTAK_TELEPON', 'KONTAK_EMAIL', 'KONTAK_PETA_URL',
      'NOTIF_WA_AKTIF', 'NOTIF_MATRIKS_JSON']));
  const ekstra = Object.keys(settings).filter(k => !dikenal.has(k)
    && !/(TOKEN|SECRET|SANDI|PASSWORD|PRIVATE|KUNCI_RAHASIA)/i.test(k));
  const grup = ekstra.length ? GRUP_PENGATURAN.concat([['Pengaturan Lain dari Server', ekstra.map(k => [k, k])]]) : GRUP_PENGATURAN;
  const rahasia = (d.rahasia || {}).FONNTE_TOKEN || {};
  let kesiapan = await janjiKesiapan;
  if (kesiapan.galatStatus && !galatMatriks)
    kesiapan = Object.assign(normalisasiKesiapanNotif(null, matriks, d), { galatStatus: kesiapan.galatStatus });
  const eventsMatriks = matriks.events || [];
  const fieldPetugasAtas = fieldPesanPetugas(matriks);
  const adaTemplatePetugas = eventsMatriks.some(e => eventKePetugas(e) || fieldPesanPetugas(e)) || !!fieldPetugasAtas;
  const fieldSet = ([k, label, jenis, bantu]) => fieldHtml(
    { k, label, jenis: jenis === 'penuh' ? 'text' : jenis, penuh: jenis === 'penuh' || jenis === 'textarea', bantu }, settings[k]);
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('pengaturan','Pengaturan','Teks dan nilai operasional diubah di sini, bukan di kode. Kosongkan syarat/kontak yang belum dikonfirmasi agar tidak tampil ke publik.', `
    <div class="isi-pad">
      <form id="form-pengaturan">
        ${grup.map(([judul, fields]) => `<section class="kartu panel grup-atur"><div class="panel-kepala"><h2>${esc(judul)}</h2></div>
          <div class="panel-isi">${fields.map(fieldSet).join('')}</div></section>`).join('')}
        <div id="pengaturan-galat"></div>
        <div class="deret u-mt-18px" ><button class="btn btn-hijau" id="p-simpan">Simpan pengaturan</button>
        <button type="button" class="btn btn-garis" id="btn-segar-cache">${ikon('segar')}Segarkan cache server</button>
        <span class="kecil">Segarkan sesudah edit langsung di Google Sheets.</span></div>
      </form>
      <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Rahasia Gateway WhatsApp</h2></div>
        <div class="panel-isi u-display-block" >
          <p class="catatan u-margin-0-0-14px" >Token Fonnte hanya disimpan di Script Properties backend; nilainya tidak pernah ditampilkan di sini.
            Keadaan: <b>${rahasia.terisi ? 'terisi' : 'belum terisi'}</b>. Kosong = tidak berubah.</p>
          <form id="form-rahasia" class="deret">
            <div class="field u-margin-0-flex-1-min-width-240px" ><label for="r-fonnte">Token Fonnte baru</label>
              <input id="r-fonnte" type="password" autocomplete="off" placeholder="${rahasia.terisi ? 'Sudah terisi — isi hanya bila mengganti' : 'Belum terisi'}"></div>
            <button class="btn btn-hijau u-align-self-end" id="r-simpan" >Simpan token</button>
          </form><div id="rahasia-galat"></div>
        </div></section>
      ${panelKesiapanNotifHtml(kesiapan)}
      ${panelUjiKirimNotifHtml()}
      <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Matriks Notifikasi WhatsApp</h2></div>
        <div class="panel-isi u-display-block" >
          ${galatMatriks ? galatNotifKotak(galatMatriks, true, 'notif.matriks') : `
          <p class="catatan u-margin-0-0-14px" >Template ke <b>pemohon</b> dan template khusus ke <b>petugas</b> terpisah. Kejadian <b>Janji baru (ke petugas)</b> memakai teks petugasnya sendiri dan dikirim ke nomor WhatsApp petugas — mengubah teks pemohon tidak mengubah teks petugas, begitu pula sebaliknya.</p>
          <p class="catatan u-margin-0-0-14px"  data-nomor-penerima-notif="1">Nomor penerima diatur satu kali pada field <b>Nomor WhatsApp admin/petugas penerima notifikasi janji baru</b> di grup WhatsApp (Pengaturan di atas), bukan di matriks ini. Notifikasi janji baru hanya terkirim bila saklar notifikasi WhatsApp aktif, token Fonnte terisi, dan trigger pengurasan antrean terpasang — status siapnya terlihat pada panel Status Kesiapan Notifikasi WhatsApp di atas.</p>
          ${adaTemplatePetugas ? '' : `<div class="peringatan-kotak" role="alert" data-template-petugas="belum-tersedia"><b>Template khusus petugas belum tersedia dari backend.</b> Matriks yang diterima tidak memuat kejadian janji baru ke petugas maupun field template petugas, jadi belum ada teks petugas yang dapat diubah/disimpan di sini. Perbarui backend, lalu muat ulang halaman ini.</div>`}
          <form id="form-matriks">
            <label class="saklar u-mb-16px" ><input type="checkbox" id="m-global" ${matriks.globalAktif ? 'checked' : ''}>Notifikasi WhatsApp aktif (saklar global)</label>
            ${eventsMatriks.map((e,i) => { const kePetugas = eventKePetugas(e); const fp = fieldPesanPetugas(e); return `<div class="kartu u-padding-16px-mb-12px"  data-event="${esc(e.key)}" data-tujuan="${kePetugas ? 'petugas' : 'pemohon'}">
              <label class="saklar"><input type="checkbox" data-ev-aktif="${i}" ${e.aktif ? 'checked' : ''}>${esc(e.label || e.key)} <span class="kode kecil">${esc(e.key)}</span>
              <span class="status-pil ${kePetugas ? 'st-jadwal' : 'st-konfirmasi'}">${kePetugas ? 'Ke petugas' : 'Ke pemohon'}</span></label>
              ${kePetugas && fp ? '' : `<div class="field u-margin-12px-0-0" ><label for="ev-pesan-${i}">${kePetugas ? 'Template pesan khusus petugas (janji baru)' : 'Template pesan ke pemohon'}</label>
              <textarea id="ev-pesan-${i}">${esc(e.pesan || '')}</textarea>
              <p class="bantu">${kePetugas ? 'Teks ini hanya untuk petugas, terpisah dari teks pemohon. ' : ''}Tanpa ringkasan kebutuhan, catatan internal, atau data sensitif.</p></div>`}
              ${fp ? `<div class="field u-margin-12px-0-0" ><label for="ev-pesan-petugas-${i}">Template pesan khusus petugas (janji baru)</label>
              <textarea id="ev-pesan-petugas-${i}">${esc(e[fp] || '')}</textarea>
              <p class="bantu">Teks petugas terpisah dari teks pemohon di atas. Tanpa ringkasan kebutuhan, catatan internal, atau data sensitif.</p></div>` : ''}
            </div>`; }).join('')}
            ${fieldPetugasAtas ? `<div class="kartu u-padding-16px-mb-12px"  data-tujuan="petugas">
              <div class="field u-margin-0" ><label for="m-template-petugas">Template pesan khusus petugas (janji baru)</label>
              <textarea id="m-template-petugas">${esc(matriks[fieldPetugasAtas] || '')}</textarea>
              <p class="bantu">Teks petugas terpisah dari semua teks pemohon. Tanpa ringkasan kebutuhan, catatan internal, atau data sensitif.</p></div></div>` : ''}
            <div id="matriks-galat"></div>
            <button class="btn btn-hijau" id="m-simpan-matriks">Simpan matriks notifikasi</button>
          </form>`}
        </div></section>
    </div>`);
  pasangKeluar(); pasangPanelKesiapanNotif(); pasangUjiKirimNotif();
  $('#form-pengaturan').onsubmit = async e => {
    e.preventDefault();
    const baru = {};
    grup.forEach(([, fields]) => fields.forEach(([k, , jenis]) => {
      const el = $('#f-' + k); if (!el) return;
      baru[k] = jenis === 'saklar' ? nilaiSaklar(settings[k], el.checked) : el.value.trim();
    }));
    try { await sibuk($('#p-simpan'), () => API.panggil('pengaturan.simpan', { settings: baru }));
      toast('Pengaturan tersimpan di server.'); rute();
    } catch (err) { $('#pengaturan-galat').innerHTML = galatNotifKotak(err, false, 'pengaturan.simpan'); }
  };
  $('#btn-segar-cache').onclick = async e => {
    try { await sibuk(e.currentTarget, () => API.panggil('sistem.segarkanCache', {}));
      API.kosongkanCachePublik(); S.boot = await API.panggil('publik.boot', {}, { segar:true });
      toast('Cache server disegarkan.'); rute();
    } catch (err) { toast(klasifikasiGalatNotif(err, 'sistem.segarkanCache').judul + ': ' + pesanGalatAman(err), true); }
  };
  $('#form-rahasia').onsubmit = async e => {
    e.preventDefault();
    const v = $('#r-fonnte').value.trim();
    if (!v) {
      $('#rahasia-galat').innerHTML = galatNotifKotak(
        new Error('Token kosong: tidak ada token baru yang disimpan, token lama (bila ada) tidak berubah.'), false, 'rahasia.simpan');
      return toast('Token kosong berarti tidak berubah.', true);
    }
    try { await sibuk($('#r-simpan'), () => API.panggil('rahasia.simpan', { rahasia: { FONNTE_TOKEN: v } }));
      toast('Token tersimpan di backend.'); rute();
    } catch (err) { $('#rahasia-galat').innerHTML = galatNotifKotak(err, false, 'rahasia.simpan'); }
  };
  if ($('#form-matriks')) $('#form-matriks').onsubmit = async e => {
    e.preventDefault();
    const events = eventsMatriks.map((ev,i) => {
      const fp = fieldPesanPetugas(ev);
      const teksPetugas = fp && $('#ev-pesan-petugas-' + i) ? $('#ev-pesan-petugas-' + i).value : null;
      const keluar = { key: ev.key, aktif: $(`[data-ev-aktif="${i}"]`).checked,
        pesan: eventKePetugas(ev) && teksPetugas !== null ? teksPetugas
          : $('#ev-pesan-' + i) ? $('#ev-pesan-' + i).value : (teksPetugas || '') };
      if (fp && teksPetugas !== null) keluar[fp] = teksPetugas;
      return keluar;
    });
    const muatan = { globalAktif: $('#m-global').checked, events };
    if (fieldPetugasAtas && $('#m-template-petugas')) muatan[fieldPetugasAtas] = $('#m-template-petugas').value;
    try { const hasil = await sibuk($('#m-simpan-matriks'), () => API.panggil('notif.simpanMatriks', muatan));
      if (hasil && hasil.peringatan) toast('Matriks tersimpan, tetapi: ' + hasil.peringatan, true);
      else toast('Matriks notifikasi tersimpan.');
      rute();
    } catch (err) { $('#matriks-galat').innerHTML = galatNotifKotak(err, false, 'notif.simpanMatriks'); }
  };
}
/* Pengaturan Kartu Beranda (khusus ADMIN): teks empat kartu beranda
   disimpan sebagai satu JSON di kunci KARTU_BERANDA_JSON. Jadwal dan
   badge status hari ini Jam Layanan tetap dari backend jadwal. */
const GRUP_KARTU_BERANDA = [
  ['janji', 'Kartu Buat Janji Temu', [
    ['judul', 'Judul kartu'], ['keteranganAktif', 'Keterangan saat janji dapat dibuat', 'textarea'],
    ['keteranganTutup', 'Keterangan saat pembuatan janji ditutup', 'textarea'],
    ['badgeAktif', 'Badge saat janji dapat dibuat'], ['badgeTutup', 'Badge saat ditutup'],
    ['tombol', 'Label tombol utama'], ['tombolKedua', 'Label tombol kedua (status janji)']]],
  ['whatsapp', 'Kartu Konsultasi WhatsApp', [
    ['judul', 'Judul kartu'], ['keteranganAktif', 'Keterangan saat WhatsApp dibuka', 'textarea'],
    ['keteranganBelum', 'Keterangan saat WhatsApp belum dibuka', 'textarea'],
    ['badgeAktif', 'Badge saat dibuka'], ['badgeBelum', 'Badge saat belum tersedia'],
    ['tombol', 'Label tombol WhatsApp']]],
  ['dokumen', 'Kartu Contoh Dokumen', [
    ['judul', 'Judul kartu'], ['keteranganAktif', 'Keterangan saat dokumen dibuka', 'textarea'],
    ['keteranganBelum', 'Keterangan saat dokumen belum tersedia', 'textarea'],
    ['badgeAktif', 'Badge saat dibuka'], ['badgeBelum', 'Badge saat belum tersedia'],
    ['tombol', 'Label tombol dokumen'], ['tombolBelum', 'Label tombol saat belum tersedia']]],
  ['jam', 'Kartu Jam Layanan', [
    ['judul', 'Judul kartu'],
    ['keteranganTambahan', 'Keterangan tambahan di bawah jadwal (boleh kosong)', 'textarea'],
    ['tombol', 'Label tombol tanggal tutup']]]
];
async function stafKartuBeranda(seq) {
  const d = await API.panggil('pengaturan.get', {});
  const nilai = kartuBerandaDari((d.settings || {}).KARTU_BERANDA_JSON);
  const idField = (kartu, k) => 'kb-' + kartu + '-' + k;
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('kartu', 'Pengaturan Kartu Beranda',
    'Ubah teks empat kartu di beranda tanpa mengubah kode. Status buka, tutup hari ini, di luar jam layanan, atau belum tersedia ditentukan satu sumber status layanan sistem (saklar, jadwal, dan libur) dan sama di Beranda, Layanan, formulir janji, dan WhatsApp; badge di sini dipakai saat layanan buka, sedangkan label tutup mengikuti status sistem agar tidak bertentangan.', `
    <div class="isi-pad">
      <form id="form-kartu-beranda" novalidate>
        ${GRUP_KARTU_BERANDA.map(([kartu, judulGrup, fields]) => `<section class="kartu panel grup-atur"><div class="panel-kepala"><h2>${esc(judulGrup)}</h2></div>
          <div class="panel-isi">
            ${fieldHtml({ k:idField(kartu, 'tampil'), label:'Tampilkan kartu ini di beranda', jenis:'saklar', penuh:true }, nilai[kartu].tampil)}
            ${fields.map(([k, label, jenis]) => fieldHtml(
              { k:idField(kartu, k), label, jenis: jenis || 'text', penuh: jenis === 'textarea',
                wajib: k !== 'keteranganTambahan', maks: batasKartu(k),
                bantu: 'Maksimal ' + batasKartu(k) + ' karakter.' }, nilai[kartu][k])).join('')}
            ${kartu === 'jam' ? '<p class="catatan lebar-penuh">Jadwal layanan dan badge status hari ini tidak dapat diubah di sini; keduanya mengikuti data jadwal backend.</p>' : ''}
          </div></section>`).join('')}
        <div id="kartu-beranda-galat"></div>
        <div class="deret u-mt-18px" ><button class="btn btn-hijau" id="kb-simpan">Simpan kartu beranda</button>
        <button type="button" class="btn btn-garis" id="kb-bawaan">Kembalikan teks bawaan</button>
        <span class="kecil">Tombol bawaan hanya mengisi ulang formulir; perubahan berlaku sesudah disimpan.</span></div>
      </form>
    </div>`);
  pasangKeluar();
  $('#kb-bawaan').onclick = () => {
    GRUP_KARTU_BERANDA.forEach(([kartu, , fields]) => {
      const saklar = $('#f-' + idField(kartu, 'tampil'));
      if (saklar) saklar.checked = KARTU_BERANDA_BAWAAN[kartu].tampil;
      fields.forEach(([k]) => { const el = $('#f-' + idField(kartu, k));
        if (el) { el.value = KARTU_BERANDA_BAWAAN[kartu][k]; el.removeAttribute('aria-invalid'); } });
    });
    $('#kartu-beranda-galat').innerHTML = '';
    toast('Teks bawaan dimuat ke formulir. Tekan Simpan kartu beranda untuk menerapkannya.');
  };
  $('#form-kartu-beranda').onsubmit = async e => {
    e.preventDefault();
    const objek = {}, masalah = [];
    let pertamaSalah = null;
    GRUP_KARTU_BERANDA.forEach(([kartu, judulGrup, fields]) => {
      objek[kartu] = { tampil: !!($('#f-' + idField(kartu, 'tampil')) || {}).checked };
      fields.forEach(([k, label]) => {
        const el = $('#f-' + idField(kartu, k));
        const v = el ? el.value.trim() : '';
        objek[kartu][k] = v;
        const salah = (k !== 'keteranganTambahan' && !v)
          ? judulGrup + ' — ' + label + ' belum diisi.'
          : v.length > batasKartu(k)
            ? judulGrup + ' — ' + label + ' melebihi ' + batasKartu(k) + ' karakter.' : '';
        if (el) { if (salah) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); }
        if (salah) { masalah.push(salah); if (!pertamaSalah) pertamaSalah = el; }
      });
    });
    if (masalah.length) {
      $('#kartu-beranda-galat').innerHTML = `<div class="galat-kotak" role="alert"><b>Belum dapat disimpan.</b> ${esc(masalah.join(' '))}</div>`;
      if (pertamaSalah) pertamaSalah.focus();
      return;
    }
    $('#kartu-beranda-galat').innerHTML = '';
    try {
      await sibuk($('#kb-simpan'), () => API.panggil('pengaturan.simpan',
        { settings: { KARTU_BERANDA_JSON: JSON.stringify(objek) } }));
      /* Segarkan cache publik/boot seperti Pengaturan agar beranda
         langsung memakai teks baru. */
      try { API.kosongkanCachePublik();
        S.boot = await API.panggil('publik.boot', {}, { segar:true }); } catch (err) { /* sudah tersimpan */ }
      toast('Pengaturan kartu beranda tersimpan di server.'); rute();
    } catch (err) { $('#kartu-beranda-galat').innerHTML = galatKotak(err, false); }
  };
}
/* Pengaturan Header (khusus ADMIN): huruf logo, judul, subjudul, dan
   label/tampil/urutan lima menu header disimpan sebagai satu JSON di kunci
   HEADER_JSON; URL lambang resmi tetap kunci LOGO_URL tersendiri. Keduanya
   disimpan dalam satu panggilan pengaturan.simpan yang sama. Route tiap
   menu tetap route aman bawaan — admin hanya mengubah labelnya. */
async function stafPengaturanHeader(seq) {
  const d = await API.panggil('pengaturan.get', {});
  const settings = d.settings || {};
  const nilai = headerDari(settings.HEADER_JSON, settings.NAMA_APLIKASI);
  let urutan = nilai.menu.map(m => ({ id: m.id, label: m.label, tampil: m.tampil }));
  const labelBawaan = id => (HEADER_BAWAAN.menu.find(m => m.id === id) || {}).label || id;
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('header', 'Pengaturan Header',
    'Ubah judul, subjudul, serta label, tampil/sembunyi, dan urutan lima menu di header publik tanpa mengubah kode. Logo bawaan SI-PANKUM tampil selama URL lambang resmi kosong. Halaman tujuan tiap menu tetap sama; menyembunyikan menu hanya menyembunyikannya dari header dan Menu Lainnya, halamannya tetap dapat dibuka dari tautan lain.', `
    <div class="isi-pad">
      <form id="form-header" novalidate>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Identitas Header</h2></div>
          <div class="panel-isi">
            ${fieldHtml({ k:'hd-logo', label:'Huruf logo cadangan', wajib:true, maks:BATAS_HEADER.logo,
              bantu:'Disimpan sebagai cadangan. Header memakai logo bawaan SI-PANKUM selama URL lambang resmi kosong.' }, nilai.logo)}
            ${fieldHtml({ k:'hd-judul', label:'Judul header', wajib:true, maks:BATAS_HEADER.judul,
              bantu:'Maksimal ' + BATAS_HEADER.judul + ' karakter.' }, nilai.judul)}
            ${fieldHtml({ k:'hd-subjudul', label:'Subjudul header', wajib:true, penuh:true, maks:BATAS_HEADER.subjudul,
              bantu:'Maksimal ' + BATAS_HEADER.subjudul + ' karakter.' }, nilai.subjudul)}
            ${fieldHtml({ k:'hd-logo-url', label:'URL lambang resmi (kosong = logo bawaan SI-PANKUM)', penuh:true,
              bantu:'Bila diisi, gambar lambang ini menggantikan logo bawaan di header dan footer. Kosongkan untuk kembali memakai logo bawaan SI-PANKUM.' },
              settings.LOGO_URL || '')}
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Menu Header</h2></div>
          <div class="panel-isi panel-isi-blok">
            <p class="catatan u-margin-0-0-14px" >Urutan baris di bawah adalah urutan tampil di header dan Menu Lainnya. Gunakan tombol Naik/Turun untuk mengubah urutan.</p>
            <div class="daftar-menu-header" id="daftar-menu-header"></div>
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Pratinjau Header</h2></div>
          <div class="panel-isi panel-isi-blok"><div class="pratinjau-header" id="pratinjau-header"></div></div></section>
        <div id="header-galat"></div>
        <div class="deret u-mt-18px" ><button class="btn btn-hijau" id="hd-simpan">Simpan header</button>
        <button type="button" class="btn btn-garis" id="hd-bawaan">Kembalikan bawaan</button>
        <span class="kecil">Tombol bawaan hanya mengisi ulang formulir dengan nilai bawaan, termasuk mengosongkan URL lambang resmi di formulir. URL lambang yang tersimpan baru ikut terhapus bila Anda menekan Simpan header sesudahnya; sebelum disimpan, header publik tidak berubah.</span></div>
      </form>
    </div>`);
  pasangKeluar();
  const bacaFormHeader = () => ({
    logo: $('#f-hd-logo').value.trim(),
    judul: $('#f-hd-judul').value.trim(),
    subjudul: $('#f-hd-subjudul').value.trim(),
    menu: urutan.map(m => ({ id: m.id, label: m.label, tampil: m.tampil }))
  });
  const gambarPratinjau = () => {
    const f = bacaFormHeader();
    const menuTampil = f.menu.filter(m => m.tampil);
    $('#pratinjau-header').innerHTML = `
      <span class="pratinjau-merek">${penandaDari(f.logo, $('#f-hd-logo-url').value.trim())}
        <span class="merek-teks"><span class="merek-nama">${esc(f.judul || HEADER_BAWAAN.judul)}</span>
        <span class="merek-sub2">${esc(f.subjudul || HEADER_BAWAAN.subjudul)}</span></span></span>
      <span class="pratinjau-menu">${menuTampil.length
        ? menuTampil.map(m => `<span>${esc(m.label || labelBawaan(m.id))}</span>`).join('')
        : '<span class="kecil">Semua menu disembunyikan</span>'}</span>
      <span class="tombol-tema pratinjau-tema" data-pratinjau-tema="1" aria-hidden="true">${ikon(temaAktif() === 'gelap' ? 'matahari' : 'bulan')}</span>
      <span class="tombol-petugas-header pratinjau-login" aria-hidden="true">${ikon('kunci')}<span class="label-penuh">Masuk Petugas</span></span>`;
  };
  const gambarBarisMenu = () => {
    $('#daftar-menu-header').innerHTML = urutan.map((m, i) => `
      <div class="baris-menu-header">
        ${fieldHtml({ k:'hd-menu-' + m.id, label:'Label menu ' + labelBawaan(m.id), wajib:true,
          maks:BATAS_HEADER.label, bantu:'Membuka halaman ' + labelBawaan(m.id) + '. Maksimal ' + BATAS_HEADER.label + ' karakter.' }, m.label)}
        <label class="saklar"><input type="checkbox" id="f-hd-tampil-${m.id}" ${m.tampil ? 'checked' : ''}>Tampilkan</label>
        <span class="tombol-urutan">
          <button type="button" class="btn btn-garis btn-kecil" data-naik="${m.id}" ${i === 0 ? 'disabled' : ''}
            aria-label="Naikkan urutan menu ${esc(m.label || labelBawaan(m.id))}">Naik</button>
          <button type="button" class="btn btn-garis btn-kecil" data-turun="${m.id}" ${i === urutan.length - 1 ? 'disabled' : ''}
            aria-label="Turunkan urutan menu ${esc(m.label || labelBawaan(m.id))}">Turun</button>
        </span>
      </div>`).join('');
  };
  const sinkronMenu = () => {
    urutan.forEach(m => {
      const label = $('#f-hd-menu-' + m.id), saklar = $('#f-hd-tampil-' + m.id);
      if (label) m.label = label.value;
      if (saklar) m.tampil = saklar.checked;
    });
  };
  gambarBarisMenu(); gambarPratinjau();
  $('#form-header').addEventListener('input', () => { sinkronMenu(); gambarPratinjau(); });
  $('#form-header').addEventListener('change', () => { sinkronMenu(); gambarPratinjau(); });
  $('#daftar-menu-header').addEventListener('click', e => {
    const tombol = e.target.closest('[data-naik],[data-turun]');
    if (!tombol || tombol.disabled) return;
    sinkronMenu();
    const id = tombol.dataset.naik || tombol.dataset.turun;
    const i = urutan.findIndex(m => m.id === id);
    const j = tombol.dataset.naik ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= urutan.length) return;
    [urutan[i], urutan[j]] = [urutan[j], urutan[i]];
    gambarBarisMenu(); gambarPratinjau();
    const arah = tombol.dataset.naik ? 'naik' : 'turun';
    const fokus = $(`[data-${arah}="${id}"]`);
    const cadangan = $(`[data-${arah === 'naik' ? 'turun' : 'naik'}="${id}"]`);
    if (fokus && !fokus.disabled) fokus.focus();
    else if (cadangan) cadangan.focus();
  });
  $('#hd-bawaan').onclick = () => {
    $('#f-hd-logo').value = HEADER_BAWAAN.logo;
    $('#f-hd-judul').value = HEADER_BAWAAN.judul;
    $('#f-hd-subjudul').value = HEADER_BAWAAN.subjudul;
    $('#f-hd-logo-url').value = '';
    urutan = HEADER_BAWAAN.menu.map(m => ({ id: m.id, label: m.label, tampil: m.tampil }));
    $$('#form-header [aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    $('#header-galat').innerHTML = '';
    gambarBarisMenu(); gambarPratinjau();
    toast('Nilai bawaan dimuat ke formulir, termasuk URL lambang dikosongkan di formulir. Tekan Simpan header untuk menerapkannya.');
  };
  $('#form-header').onsubmit = async e => {
    e.preventDefault();
    sinkronMenu();
    const objek = bacaFormHeader();
    objek.menu.forEach(m => { m.label = m.label.trim(); });
    const logoUrl = $('#f-hd-logo-url').value.trim();
    const masalah = [];
    let pertamaSalah = null;
    const periksa = (id, salah) => {
      const el = document.getElementById(id);
      if (el) { if (salah) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); }
      if (salah) { masalah.push(salah); if (!pertamaSalah) pertamaSalah = el; }
    };
    periksa('f-hd-logo', !objek.logo ? 'Huruf logo belum diisi.'
      : objek.logo.length > BATAS_HEADER.logo ? 'Huruf logo melebihi ' + BATAS_HEADER.logo + ' karakter.' : '');
    periksa('f-hd-judul', !objek.judul ? 'Judul header belum diisi.'
      : objek.judul.length > BATAS_HEADER.judul ? 'Judul header melebihi ' + BATAS_HEADER.judul + ' karakter.' : '');
    periksa('f-hd-subjudul', !objek.subjudul ? 'Subjudul header belum diisi.'
      : objek.subjudul.length > BATAS_HEADER.subjudul ? 'Subjudul header melebihi ' + BATAS_HEADER.subjudul + ' karakter.' : '');
    periksa('f-hd-logo-url', logoUrl && !/^(https?:\/\/|\.\/|\.\.\/|\/)\S+$/.test(logoUrl)
      ? 'URL lambang resmi harus diawali http://, https://, atau path relatif, tanpa spasi.' : '');
    objek.menu.forEach(m => periksa('f-hd-menu-' + m.id, !m.label
      ? 'Label menu ' + labelBawaan(m.id) + ' belum diisi.'
      : m.label.length > BATAS_HEADER.label
        ? 'Label menu ' + labelBawaan(m.id) + ' melebihi ' + BATAS_HEADER.label + ' karakter.' : ''));
    if (masalah.length) {
      $('#header-galat').innerHTML = `<div class="galat-kotak" role="alert"><b>Belum dapat disimpan.</b> ${esc(masalah.join(' '))}</div>`;
      if (pertamaSalah) pertamaSalah.focus();
      return;
    }
    $('#header-galat').innerHTML = '';
    try {
      await sibuk($('#hd-simpan'), () => API.panggil('pengaturan.simpan',
        { settings: { HEADER_JSON: JSON.stringify(objek), LOGO_URL: logoUrl } }));
      /* Header langsung memakai nilai baru tanpa muat ulang penuh:
         perbarui boot lokal, lalu segarkan boot dari server seperti
         Pengaturan Kartu Beranda. */
      if (S.boot && S.boot.settings) {
        S.boot.settings.HEADER_JSON = JSON.stringify(objek);
        S.boot.settings.LOGO_URL = logoUrl;
      }
      try { API.kosongkanCachePublik();
        S.boot = await API.panggil('publik.boot', {}, { segar:true }); } catch (err) { /* sudah tersimpan */ }
      toast('Pengaturan header tersimpan di server.'); rute();
    } catch (err) { $('#header-galat').innerHTML = galatKotak(err, false); }
  };
}
/* Pengaturan Footer (khusus ADMIN) mengikuti kontrak backend v1.6.0:
   nilai awal dari footer.get {footer, bawaan, tersimpan}, simpan objek
   lengkap semua field lewat footer.simpan {footer}, dan tombol
   Kembalikan bawaan memakai footer.reset {} sesudah konfirmasi.
   Sesudah simpan/reset boot disegarkan seperti Pengaturan Header.
   Pratinjau memakai render footer publik yang sama dan berubah
   langsung saat formulir diubah; tautan di pratinjau tidak dapat
   diklik agar isian tidak hilang. */
async function stafPengaturanFooter(seq) {
  const d = await API.panggil('footer.get', {});
  const nilai = footerDari(d && (d.footer || d.bawaan));
  let daftarLayanan = nilai.layanan.tautan.map(t => ({ ...t }));
  let daftarBantuan = nilai.bantuan.tautan.map(t => ({ ...t }));
  let tautanLuar = nilai.luar.tautan.map(t => ({ ...t }));
  const opsiRute = Object.entries(RUTE_TAUTAN_FOOTER);
  const opsiGulir = Object.entries(GULIR_TAUTAN_FOOTER);
  const saklar = (k, label, v) => fieldHtml(
    { k: 'ft-' + k, label, jenis: 'saklar', penuh: true }, v);
  const fieldTeks = (k, label, v, batas, opsi) => fieldHtml(Object.assign(
    { k: 'ft-' + k, label, maks: batas, bantu: 'Maksimal ' + batas + ' karakter.' }, opsi || {}), v);
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('footer', 'Pengaturan Footer',
    'Ubah footer publik tanpa mengubah kode. Pengaturan kontak dan footer lama kini ada di menu ini; nilai kontak lama menjadi nilai awal alamat, telepon, dan email. Bagian yang disembunyikan tidak tampil di footer, halamannya tetap dapat dibuka dari tautan lain.', `
    <div class="isi-pad">
      ${d && d.tersimpan ? '' : '<div class="peringatan-kotak u-margin-0-0-16px" role="status" >Footer masih memakai nilai bawaan. Perubahan baru tersimpan sesudah Anda menekan Simpan footer.</div>'}
      <form id="form-footer" novalidate>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Footer</h2></div>
          <div class="panel-isi">
            ${saklar('tampil', 'Tampilkan footer di halaman publik', nilai.tampil)}
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Merek &amp; Kontak</h2></div>
          <div class="panel-isi">
            ${saklar('merek-tampil', 'Tampilkan merek dan keterangan', nilai.merek.tampil)}
            ${fieldTeks('merek-judul', 'Judul / merek footer (kosong = mengikuti judul header)', nilai.merek.judul, BATAS_FOOTER.judul,
              { bantu: 'Kosong berarti memakai judul Pengaturan Header saat ini (' + headerAktif().judul + '). Maksimal ' + BATAS_FOOTER.judul + ' karakter.' })}
            ${fieldTeks('merek-subjudul', 'Subjudul di bawah merek', nilai.merek.subjudul, BATAS_FOOTER.subjudul)}
            ${fieldTeks('merek-keterangan', 'Keterangan merek (satu paragraf per baris)', nilai.merek.keterangan, BATAS_FOOTER.keterangan,
              { jenis: 'textarea', penuh: true, bantu: 'Tekan Enter untuk paragraf baru. Maksimal ' + BATAS_FOOTER.keterangan + ' karakter.' })}
            ${saklar('merek-tampilKontak', 'Tampilkan kontak di footer', nilai.merek.tampilKontak)}
            ${fieldTeks('merek-alamat', 'Alamat (kosong = tidak tampil)', nilai.merek.alamat, BATAS_FOOTER.alamat, { jenis: 'textarea' })}
            ${fieldTeks('merek-telepon', 'Telepon (kosong = tidak tampil)', nilai.merek.telepon, BATAS_FOOTER.telepon,
              { bantu: 'Contoh: (0711) 000000. Maksimal ' + BATAS_FOOTER.telepon + ' karakter.' })}
            ${fieldTeks('merek-email', 'Email (kosong = tidak tampil)', nilai.merek.email, BATAS_FOOTER.email)}
            <p class="catatan lebar-penuh">Alamat, telepon, dan email yang sama juga tampil pada blok Kontak resmi. Isi hanya kontak resmi yang sudah dikonfirmasi. Huruf logo mengikuti Pengaturan Header.</p>
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Layanan</h2></div>
          <div class="panel-isi panel-isi-blok">
            ${saklar('layanan-tampil', 'Tampilkan bagian Layanan', nilai.layanan.tampil)}
            ${fieldTeks('layanan-judul', 'Judul bagian Layanan', nilai.layanan.judul, BATAS_FOOTER.judulBagian, { wajib: true })}
            <p class="catatan u-margin-0-0-14px" >Tujuan hanya dapat dipilih dari halaman SIPANKUM yang dikenal. Gulir seksi hanya untuk Jam Layanan di Beranda dan Tentang POSBAKUM di Informasi.</p>
            <div class="daftar-tautan-footer" id="daftar-tautan-layanan"></div>
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Bantuan</h2></div>
          <div class="panel-isi panel-isi-blok">
            ${saklar('bantuan-tampil', 'Tampilkan bagian Bantuan', nilai.bantuan.tampil)}
            ${fieldTeks('bantuan-judul', 'Judul bagian Bantuan', nilai.bantuan.judul, BATAS_FOOTER.judulBagian, { wajib: true })}
            <div class="daftar-tautan-footer" id="daftar-tautan-bantuan"></div>
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Tautan Luar Resmi</h2></div>
          <div class="panel-isi panel-isi-blok">
            ${saklar('luar-tampil', 'Tampilkan bagian tautan luar resmi', nilai.luar.tampil)}
            ${fieldTeks('luar-judul', 'Judul bagian tautan luar', nilai.luar.judul, BATAS_FOOTER.judulBagian, { wajib: true })}
            <p class="catatan u-margin-0-0-14px" >Paling banyak ${MAKS_TAUTAN_LUAR_FOOTER} tautan, hanya http:// atau https://, dan dibuka di tab baru. Bagian ini hanya tampil bila ada tautan yang ditampilkan.</p>
            <div class="daftar-tautan-footer" id="daftar-tautan-luar"></div>
            <div class="deret u-mt-14px" ><button type="button" class="btn btn-garis btn-kecil" id="ft-tambah-luar">Tambah tautan luar</button></div>
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Akses &amp; Jam Layanan</h2></div>
          <div class="panel-isi">
            ${saklar('akses-tampil', 'Tampilkan bagian Akses', nilai.akses.tampil)}
            ${fieldTeks('akses-judul', 'Judul bagian Akses', nilai.akses.judul, BATAS_FOOTER.judulBagian, { wajib: true })}
            ${fieldTeks('akses-keterangan', 'Keterangan akses', nilai.akses.keterangan, BATAS_FOOTER.keteranganAkses, { jenis: 'textarea' })}
            ${saklar('akses-tampilJam', 'Tampilkan jam layanan', nilai.akses.tampilJam)}
            ${fieldTeks('akses-jamLayanan', 'Jam layanan singkat (kosong = otomatis dari jadwal)', nilai.akses.jamLayanan, BATAS_FOOTER.jamLayanan,
              { bantu: 'Kosong berarti memakai jam datang langsung dan jam konsultasi WhatsApp dari jadwal backend sebagai dua baris terpisah. Isi hanya bila ingin teks singkat sendiri, tampil apa adanya. Maksimal ' + BATAS_FOOTER.jamLayanan + ' karakter.' })}
            ${saklar('akses-tampilPasang', 'Tampilkan tombol simpan di layar utama ponsel', nilai.akses.tampilPasang)}
            ${fieldTeks('akses-labelPasang', 'Label tombol simpan di layar utama', nilai.akses.labelPasang, BATAS_FOOTER.labelPasang, { wajib: true })}
            ${fieldTeks('akses-keteranganPasang', 'Keterangan tombol simpan', nilai.akses.keteranganPasang, BATAS_FOOTER.keteranganPasang, { jenis: 'textarea' })}
            ${saklar('akses-tampilPetugas', 'Tampilkan tautan Masuk/Ruang Petugas', nilai.akses.tampilPetugas)}
            ${fieldTeks('akses-keteranganPetugas', 'Keterangan di bawah tautan petugas', nilai.akses.keteranganPetugas, BATAS_FOOTER.keteranganPetugas, { jenis: 'textarea' })}
            <p class="catatan lebar-penuh">Label Masuk Petugas/Ruang Petugas mengikuti keadaan login, dan tombol simpan hanya muncul bila browser mendukung.</p>
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Baris Bawah</h2></div>
          <div class="panel-isi">
            ${saklar('bawah-tampil', 'Tampilkan baris bawah', nilai.bawah.tampil)}
            ${fieldTeks('bawah-hakCipta', 'Teks hak cipta', nilai.bawah.hakCipta, BATAS_FOOTER.hakCipta,
              { wajib: true, bantu: 'Tulis {TAHUN} untuk tahun berjalan (WIB), contoh: © {TAHUN} Pengadilan Tata Usaha Negara Palembang · POSBAKUM.' })}
            ${fieldTeks('bawah-teksKanan', 'Teks kanan baris bawah (kosong = tidak tampil)', nilai.bawah.teksKanan, BATAS_FOOTER.teksKanan)}
          </div></section>
        <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Pratinjau Footer</h2></div>
          <div class="panel-isi panel-isi-blok">
            <p class="catatan u-margin-0-0-14px" >Pratinjau sama dengan footer publik, berubah langsung mengikuti isian formulir, dan menyesuaikan lebar panel. Tautan di pratinjau tidak dapat diklik.</p>
            <div id="pratinjau-footer"></div>
          </div></section>
        <div id="footer-galat"></div>
        <div class="deret u-mt-18px" ><button class="btn btn-hijau" id="ft-simpan">Simpan footer</button>
        <button type="button" class="btn btn-garis" id="ft-bawaan">Kembalikan bawaan</button>
        <span class="kecil">Kembalikan bawaan langsung mengganti pengaturan footer tersimpan dengan nilai bawaan sesudah konfirmasi.</span></div>
      </form>
    </div>`);
  pasangKeluar();
  const ambil = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
  const tercentang = id => { const el = document.getElementById(id); return !!(el && el.checked); };
  const gambarBarisCepat = (jenis, daftar) => {
    $('#daftar-tautan-' + jenis).innerHTML = daftar.map((t, i) => `
      <div class="baris-tautan-footer baris-tautan-cepat">
        ${fieldHtml({ k: 'ft-' + jenis + '-' + i + '-label', label: 'Label tautan ' + (i + 1), wajib: true,
          maks: BATAS_FOOTER.label, bantu: 'Maksimal ' + BATAS_FOOTER.label + ' karakter.' }, t.label)}
        ${fieldHtml({ k: 'ft-' + jenis + '-' + i + '-rute', label: 'Tujuan tautan ' + (i + 1),
          jenis: 'select', opsi: opsiRute }, t.rute)}
        ${fieldHtml({ k: 'ft-' + jenis + '-' + i + '-gulir', label: 'Gulir seksi tautan ' + (i + 1),
          jenis: 'select', opsi: opsiGulir }, t.gulir)}
        <label class="saklar"><input type="checkbox" id="f-ft-${jenis}-${i}-tampil" ${t.tampil ? 'checked' : ''}>Tampilkan</label>
      </div>`).join('');
  };
  const gambarBarisLuar = () => {
    $('#daftar-tautan-luar').innerHTML = tautanLuar.length ? tautanLuar.map((t, i) => `
      <div class="baris-tautan-footer baris-tautan-luar">
        ${fieldHtml({ k: 'ft-luar-' + i + '-label', label: 'Label tautan luar ' + (i + 1), wajib: true,
          maks: BATAS_FOOTER.label, bantu: 'Maksimal ' + BATAS_FOOTER.label + ' karakter.' }, t.label)}
        ${fieldHtml({ k: 'ft-luar-' + i + '-url', label: 'Alamat tautan luar ' + (i + 1), wajib: true,
          maks: BATAS_FOOTER.url, bantu: 'Diawali http:// atau https://.' }, t.url)}
        <label class="saklar"><input type="checkbox" id="f-ft-luar-${i}-tampil" ${t.tampil ? 'checked' : ''}>Tampilkan</label>
        <button type="button" class="btn btn-garis btn-kecil" data-hapus-luar="${i}"
          aria-label="Hapus tautan luar ${esc(t.label || (i + 1))}">Hapus</button>
      </div>`).join('')
      : '<p class="catatan">Belum ada tautan luar resmi.</p>';
    $('#ft-tambah-luar').disabled = tautanLuar.length >= MAKS_TAUTAN_LUAR_FOOTER;
  };
  const sinkronCepat = (jenis, daftar) => daftar.forEach((t, i) => {
    t.label = ambil('f-ft-' + jenis + '-' + i + '-label');
    t.rute = ambil('f-ft-' + jenis + '-' + i + '-rute');
    t.gulir = ambil('f-ft-' + jenis + '-' + i + '-gulir');
    t.tampil = tercentang('f-ft-' + jenis + '-' + i + '-tampil');
  });
  const sinkronLuar = () => tautanLuar.forEach((t, i) => {
    t.label = ambil('f-ft-luar-' + i + '-label');
    t.url = ambil('f-ft-luar-' + i + '-url');
    t.tampil = tercentang('f-ft-luar-' + i + '-tampil');
  });
  const sinkronSemua = () => {
    sinkronCepat('layanan', daftarLayanan); sinkronCepat('bantuan', daftarBantuan); sinkronLuar();
  };
  /* Objek lengkap semua field sesuai kontrak footer.simpan. */
  const bacaFormFooter = () => ({
    tampil: tercentang('f-ft-tampil'),
    merek: { tampil: tercentang('f-ft-merek-tampil'), judul: ambil('f-ft-merek-judul'),
      subjudul: ambil('f-ft-merek-subjudul'), keterangan: ambil('f-ft-merek-keterangan'),
      alamat: ambil('f-ft-merek-alamat'), telepon: ambil('f-ft-merek-telepon'),
      email: ambil('f-ft-merek-email'), tampilKontak: tercentang('f-ft-merek-tampilKontak') },
    layanan: { tampil: tercentang('f-ft-layanan-tampil'), judul: ambil('f-ft-layanan-judul'),
      tautan: daftarLayanan.map(t => ({ label: t.label, rute: t.rute, gulir: t.gulir, tampil: t.tampil })) },
    bantuan: { tampil: tercentang('f-ft-bantuan-tampil'), judul: ambil('f-ft-bantuan-judul'),
      tautan: daftarBantuan.map(t => ({ label: t.label, rute: t.rute, gulir: t.gulir, tampil: t.tampil })) },
    akses: { tampil: tercentang('f-ft-akses-tampil'), judul: ambil('f-ft-akses-judul'),
      keterangan: ambil('f-ft-akses-keterangan'), jamLayanan: ambil('f-ft-akses-jamLayanan'),
      tampilJam: tercentang('f-ft-akses-tampilJam'), tampilPasang: tercentang('f-ft-akses-tampilPasang'),
      labelPasang: ambil('f-ft-akses-labelPasang'),
      keteranganPasang: ambil('f-ft-akses-keteranganPasang'),
      tampilPetugas: tercentang('f-ft-akses-tampilPetugas'),
      keteranganPetugas: ambil('f-ft-akses-keteranganPetugas') },
    luar: { tampil: tercentang('f-ft-luar-tampil'), judul: ambil('f-ft-luar-judul'),
      tautan: tautanLuar.map(t => ({ label: t.label, url: t.url, tampil: t.tampil })) },
    bawah: { tampil: tercentang('f-ft-bawah-tampil'), hakCipta: ambil('f-ft-bawah-hakCipta'),
      teksKanan: ambil('f-ft-bawah-teksKanan') }
  });
  const gambarPratinjau = () => {
    sinkronSemua();
    const html = kakiPublikDari(bacaFormFooter(), { pratinjau: true });
    $('#pratinjau-footer').innerHTML = html
      ? `<div class="pratinjau-footer">${html}</div>`
      : '<p class="catatan">Footer disembunyikan, jadi kolom dan hak cipta footer publik tidak tampil. Panel Statistik Pengunjung tetap tampil sebagai penutup halaman publik.</p>';
  };
  gambarBarisCepat('layanan', daftarLayanan);
  gambarBarisCepat('bantuan', daftarBantuan);
  gambarBarisLuar();
  gambarPratinjau();
  $('#form-footer').addEventListener('input', gambarPratinjau);
  $('#form-footer').addEventListener('change', gambarPratinjau);
  $('#pratinjau-footer').addEventListener('click', e => {
    if (e.target.closest('a')) e.preventDefault();
  });
  $('#ft-tambah-luar').onclick = () => {
    sinkronSemua();
    if (tautanLuar.length >= MAKS_TAUTAN_LUAR_FOOTER) return;
    tautanLuar.push({ label: '', url: '', tampil: true });
    gambarBarisLuar(); gambarPratinjau();
    const fokus = document.getElementById('f-ft-luar-' + (tautanLuar.length - 1) + '-label');
    if (fokus) fokus.focus();
  };
  $('#daftar-tautan-luar').addEventListener('click', e => {
    const tombol = e.target.closest('[data-hapus-luar]');
    if (!tombol) return;
    sinkronSemua();
    tautanLuar.splice(+tombol.dataset.hapusLuar, 1);
    gambarBarisLuar(); gambarPratinjau();
    $('#ft-tambah-luar').focus();
  });
  const segarkanBootFooter = async footerBaru => {
    if (S.boot && S.boot.settings && footerBaru)
      S.boot.settings.FOOTER_JSON = JSON.stringify(footerBaru);
    try { API.kosongkanCachePublik();
      S.boot = await API.panggil('publik.boot', {}, { segar: true }); } catch (err) { /* sudah tersimpan */ }
  };
  $('#ft-bawaan').onclick = async () => {
    const ya = await konfirmasi('Kembalikan footer bawaan?',
      'Pengaturan footer yang tersimpan akan diganti dengan nilai bawaan. Alamat, telepon, dan email kembali mengikuti kontak lama yang tersimpan.',
      'Ya, Kembalikan Bawaan', 'Tidak Jadi');
    if (!ya) return;
    $('#footer-galat').innerHTML = '';
    try {
      const hasil = await sibuk($('#ft-bawaan'), () => API.panggil('footer.reset', {}));
      await segarkanBootFooter(hasil && (hasil.footer || hasil.bawaan));
      toast('Footer dikembalikan ke nilai bawaan.'); rute();
    } catch (err) { $('#footer-galat').innerHTML = galatKotak(err, false); }
  };
  $('#form-footer').onsubmit = async e => {
    e.preventDefault();
    sinkronSemua();
    const objek = bacaFormFooter();
    const masalah = [];
    let pertamaSalah = null;
    const periksa = (id, salah) => {
      const el = document.getElementById(id);
      if (el) { if (salah) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); }
      if (salah) { masalah.push(salah); if (!pertamaSalah) pertamaSalah = el; }
    };
    const periksaTeks = (id, label, v, batas, wajib) => periksa(id,
      wajib && !v ? label + ' belum diisi.'
        : v.length > batas ? label + ' melebihi ' + batas + ' karakter.' : '');
    periksaTeks('f-ft-merek-judul', 'Judul / merek footer', objek.merek.judul, BATAS_FOOTER.judul, false);
    periksaTeks('f-ft-merek-subjudul', 'Subjudul footer', objek.merek.subjudul, BATAS_FOOTER.subjudul, false);
    periksaTeks('f-ft-merek-keterangan', 'Keterangan merek', objek.merek.keterangan, BATAS_FOOTER.keterangan, false);
    periksaTeks('f-ft-merek-alamat', 'Alamat', objek.merek.alamat, BATAS_FOOTER.alamat, false);
    periksa('f-ft-merek-telepon', objek.merek.telepon && !teleponFooterSah(objek.merek.telepon)
      ? 'Telepon hanya boleh berisi angka, spasi, tanda +, kurung, titik, atau strip, minimal 6 angka.' : '');
    periksa('f-ft-merek-email', objek.merek.email && !emailFooterSah(objek.merek.email)
      ? 'Email belum berbentuk alamat email yang benar.' : '');
    periksaTeks('f-ft-layanan-judul', 'Judul bagian Layanan', objek.layanan.judul, BATAS_FOOTER.judulBagian, true);
    periksaTeks('f-ft-bantuan-judul', 'Judul bagian Bantuan', objek.bantuan.judul, BATAS_FOOTER.judulBagian, true);
    periksaTeks('f-ft-luar-judul', 'Judul bagian tautan luar', objek.luar.judul, BATAS_FOOTER.judulBagian, true);
    periksaTeks('f-ft-akses-judul', 'Judul bagian Akses', objek.akses.judul, BATAS_FOOTER.judulBagian, true);
    periksaTeks('f-ft-akses-keterangan', 'Keterangan akses', objek.akses.keterangan, BATAS_FOOTER.keteranganAkses, false);
    periksaTeks('f-ft-akses-jamLayanan', 'Jam layanan singkat', objek.akses.jamLayanan, BATAS_FOOTER.jamLayanan, false);
    periksaTeks('f-ft-akses-labelPasang', 'Label tombol simpan', objek.akses.labelPasang, BATAS_FOOTER.labelPasang, true);
    periksaTeks('f-ft-akses-keteranganPasang', 'Keterangan tombol simpan', objek.akses.keteranganPasang, BATAS_FOOTER.keteranganPasang, false);
    periksaTeks('f-ft-akses-keteranganPetugas', 'Keterangan petugas', objek.akses.keteranganPetugas, BATAS_FOOTER.keteranganPetugas, false);
    periksaTeks('f-ft-bawah-hakCipta', 'Teks hak cipta', objek.bawah.hakCipta, BATAS_FOOTER.hakCipta, true);
    periksaTeks('f-ft-bawah-teksKanan', 'Teks kanan baris bawah', objek.bawah.teksKanan, BATAS_FOOTER.teksKanan, false);
    [['layanan', daftarLayanan, 'Tautan Layanan'], ['bantuan', daftarBantuan, 'Tautan Bantuan']]
      .forEach(([jenis, daftar, nama]) => daftar.forEach((t, i) => {
        periksaTeks('f-ft-' + jenis + '-' + i + '-label', nama + ' ' + (i + 1), t.label, BATAS_FOOTER.label, true);
        periksa('f-ft-' + jenis + '-' + i + '-rute',
          Object.prototype.hasOwnProperty.call(RUTE_TAUTAN_FOOTER, t.rute)
            ? '' : 'Tujuan ' + nama.toLowerCase() + ' ' + (i + 1) + ' tidak dikenal.');
        periksa('f-ft-' + jenis + '-' + i + '-gulir', gulirFooterSah(t.rute, t.gulir) ? ''
          : 'Gulir seksi ' + nama.toLowerCase() + ' ' + (i + 1) +
            ' hanya boleh Jam Layanan pada rute Beranda atau Tentang POSBAKUM pada rute Informasi.');
      }));
    const urlTerlihat = new Set();
    tautanLuar.forEach((t, i) => {
      periksaTeks('f-ft-luar-' + i + '-label', 'Label tautan luar ' + (i + 1), t.label, BATAS_FOOTER.label, true);
      const urlAman = urlLuarAman(t.url);
      periksa('f-ft-luar-' + i + '-url', !t.url ? 'Alamat tautan luar ' + (i + 1) + ' belum diisi.'
        : !urlAman ? 'Alamat tautan luar ' + (i + 1) + ' harus diawali http:// atau https://, tanpa spasi dan tanpa nama pengguna/kata sandi.'
        : urlTerlihat.has(urlAman.toLowerCase()) ? 'Alamat tautan luar ' + (i + 1) + ' sama dengan tautan luar sebelumnya.' : '');
      if (urlAman) urlTerlihat.add(urlAman.toLowerCase());
    });
    if (masalah.length) {
      $('#footer-galat').innerHTML = `<div class="galat-kotak" role="alert"><b>Belum dapat disimpan.</b> ${esc(masalah.join(' '))}</div>`;
      if (pertamaSalah) pertamaSalah.focus();
      return;
    }
    $('#footer-galat').innerHTML = '';
    try {
      const hasil = await sibuk($('#ft-simpan'),
        () => API.panggil('footer.simpan', { footer: objek }));
      await segarkanBootFooter((hasil && hasil.footer) || objek);
      toast('Pengaturan footer tersimpan di server.'); rute();
    } catch (err) { $('#footer-galat').innerHTML = galatKotak(err, false); }
  };
}
function stafMigrasi(seq) {
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('migrasi','Migrasi Data','Spreadsheet sumber hanya dibaca, tidak pernah diubah. Pindai dan dry-run dulu; jalankan hanya sesudah hasilnya masuk akal.', `
    <div class="isi-pad"><section class="kartu panel"><div class="panel-kepala"><h2>Sumber Migrasi</h2></div>
      <div class="panel-isi">
        ${fieldHtml({k:'spreadsheetId',label:'ID atau URL spreadsheet sumber (lama)',wajib:true}, '')}
        ${fieldHtml({k:'sheet',label:'Nama sheet sumber (kosong = sheet pertama)'}, '')}
        <div class="field"><label for="f-jenis">Jenis data</label>
          <select id="f-jenis" required>
            <option value="JANJI_FORM">JANJI_FORM — respons Google Forms janji temu lama</option>
            <option value="SIPANKUM_LAMA">SIPANKUM_LAMA — spreadsheet sejenis SIPANKUM (kode/status dipertahankan)</option>
          </select>
          <p class="bantu">Hanya janji temu yang dimigrasi v1 (konten/template/profil diisi dari dashboard). Pencocokan nama header + alias, sumber read-only, baris yang sudah ada dilewati (idempoten). Database PHP/MySQL situs lama belum diberikan, jadi belum ada jalur impornya.</p></div>
        <div class="deret">
          <button class="btn btn-garis" id="mg-pindai">1 · Pindai</button>
          <button class="btn btn-garis" id="mg-dry">2 · Dry-run</button>
          <button class="btn btn-merah" id="mg-jalan">3 · Jalankan migrasi…</button>
        </div>
        <div id="mg-hasil" class="u-mt-18px"></div>
      </div></section></div>`);
  pasangKeluar();
  const isi = () => ({ spreadsheetId: $('#f-spreadsheetId').value.trim(), sheet: $('#f-sheet').value.trim(), jenis: $('#f-jenis').value.trim() });
  const tampil = (judul, d) => { $('#mg-hasil').innerHTML = `<b>${esc(judul)}</b>
    <pre class="kartu u-padding-16px-overflow-auto-font-size-13px-white-space-pre-wrap" >${esc(JSON.stringify(d, null, 2))}</pre>`; };
  const jalan = async (b, action, payload, judul) => {
    const p = isi();
    if (!p.spreadsheetId || !p.jenis) return toast('Isi ID spreadsheet dan jenis dulu.', true);
    try { tampil(judul, await sibuk(b, () => API.panggil(action, Object.assign(p, payload)))); }
    catch (e) { $('#mg-hasil').innerHTML = galatKotak(e, false); }
  };
  $('#mg-pindai').onclick = e => jalan(e.currentTarget, 'migrasi.pindai', {}, 'Hasil pindai (tidak menulis apa pun)');
  $('#mg-dry').onclick = e => jalan(e.currentTarget, 'migrasi.jalankan', { dryRun:true }, 'Hasil dry-run (tidak menulis apa pun)');
  $('#mg-jalan').onclick = async e => {
    if (!await konfirmasi('Jalankan migrasi sungguhan?',
      'Data akan di-upsert ke spreadsheet aplikasi ini. Sumber tidak diubah dan operasi idempoten, tetapi pastikan pindai dan dry-run sudah diperiksa.',
      'Ya, jalankan migrasi')) return;
    jalan(e.currentTarget, 'migrasi.jalankan', { dryRun:false }, 'Hasil migrasi');
  };
}
async function stafAudit(seq) {
  const F = stafAudit._f || (stafAudit._f = { halaman:1, perHalaman:30 });
  const d = await API.panggil('audit.list', F);
  const totalHal = Math.max(1, Math.ceil((d.total||0) / F.perHalaman));
  const cfg = { id:'audit', judul:'Jejak Audit', items:d.items || [], tambah:false, ubah:false,
    catatan:'Audit tidak memuat sandi, token, kode lengkap, atau nomor WhatsApp lengkap. Hash rantai ditampilkan sebagian untuk pemeriksaan.',
    kolom: [['Waktu','Waktu',r=>waktuTampil(r.Waktu)],['PelakuID','Pelaku'],['PelakuPeran','Peran'],
      ['Action','Aksi'],['Entitas','Entitas'],['Ringkasan','Ringkasan'],['Hasil','Hasil'],
      ['Hash','Hash rantai',r=>esc(String(r.Hash || r.hash || '—').slice(0, 12))]], fields:[] };
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('audit','Audit','Login, perubahan, ekspor, dan tindakan admin tercatat.', `
    <div class="isi-pad">${panelVerifikasiAuditHtml()}${panelCrud(cfg)}
      <div class="halaman-nav"><span class="kecil">${esc(d.total ?? 0)} catatan · halaman ${F.halaman} dari ${totalHal}</span>
      <button class="btn btn-garis btn-kecil kanan-auto" id="au-sebelum" ${F.halaman<=1?'disabled':''}>Sebelumnya</button>
      <button class="btn btn-garis btn-kecil" id="au-berikut" ${F.halaman>=totalHal?'disabled':''}>Berikutnya</button></div>
    </div>`);
  pasangKeluar(); pasangPanelVerifikasiAudit();
  $('#au-sebelum').onclick = () => { F.halaman--; rute(); };
  $('#au-berikut').onclick = () => { F.halaman++; rute(); };
}
/* ---------- Keamanan, sesi perangkat, backup, retensi (v2.5.6) ----------
   Kontrak PERSIS backend v1.8.9 (Kode.gs), tanpa action cadangan
   atau tebakan:
   - Sesi: auth.sesiList {} -> {items:[{idSesi, saatIni, dibuatPada,
     terakhirAktifPada, kedaluwarsaPada, perangkat, metode}],
     idleMenit, absolutJam}; auth.sesiCabut {idSesi} -> {dicabut,
     ada}; auth.sesiCabutLain {} -> {dicabut:jumlah};
     auth.sesiCabutSemua {} -> {dicabutSemua:true}.
   - Backup (ADMIN): backup.status {} -> {folderTerisi,
     jumlahBackup, backupTerbaru, terakhirPada, retensiJumlah,
     triggerTerpasang, purgeAktif, kebijakanHari:{janji, antrian,
     statistik}}; backup.buat {} -> {nama, manifestNama, dibuatPada,
     jumlahBarisPerTab, retensi:{disimpan, dihapus, batas}};
     backup.pasangTrigger {} dan backup.hapusTrigger {} ->
     statusBackup yang sama; backup.validasiRestore {nama} ->
     {nama, valid, tab:{<tab>:{ada, baris, headerKurang}},
     langkahManual:[...]}. Validasi TIDAK menimpa data apa pun;
     restore sungguhan adalah langkah manual pemilik di Drive.
   - Retensi (ADMIN): retensi.laporan {hari:{janji, antrian,
     statistik, crm, audit}} (hari opsional per kategori) ->
     {purgeAktif, kategori:{<kunci>:{label, hari, perluKebijakan,
     dapatPurge, kandidat, keterangan?}}, catatan};
     retensi.purge {hari:{janji|antrian|statistik}, konfirmasi:
     "PURGE-RETENSI", setuju:true} -> {terhapus, sisaKandidat,
     catatan}. Purge mati bawaan di backend
     (RETENSI_PURGE_AKTIF=0, diatur lewat pengaturan.simpan di menu
     Pengaturan); CRM dan Audit hanya dilaporkan, tidak di-purge.
   - audit.verifikasi {} -> {valid, totalBaris, barisBerantai,
     barisLegacy, rusakPada:{indeks, auditId, waktu, action}|null,
     hashTerakhir, cocokPenandaServer}.
   - sistem.statusKeamanan {} -> {versi, sesiIdleMenit,
     sesiAbsolutJam, googleNonceWajib, googleTeratur,
     fonnteTokenTerisi, turnstileWajib, backup:{statusBackup}}.
     Token Fonnte hanya boolean terisi/tidak. */
/* Konfirmasi kuat: pengguna mengetik kata persis sebelum tindakan
   berbahaya (hapus kontak CRM, cabut semua sesi) berjalan. */
function konfirmasiKetik(judul, teks, kata, labelYa) {
  return new Promise(selesai => {
    modal(judul, `<p>${esc(teks)}</p>
      <form id="form-konfirmasi-ketik">
        <div class="field u-mt-14px"><label for="kk-input">Ketik <b>${esc(kata)}</b> untuk melanjutkan</label>
        <input id="kk-input" autocomplete="off" autocapitalize="characters"></div>
        <div id="kk-galat"></div>
        <div class="aksi"><button class="btn btn-merah" id="kk-ya" disabled>${esc(labelYa || 'Ya, Lanjutkan')}</button>
        <button type="button" class="btn btn-garis" id="kk-tidak">Batal</button></div>
      </form>`, { fokusAman: true });
    const input = $('#kk-input'), ya = $('#kk-ya');
    input.addEventListener('input', () => { ya.disabled = input.value.trim() !== kata; });
    $('#kk-tidak').onclick = () => { tutupModal(); selesai(false); };
    $('#form-konfirmasi-ketik').onsubmit = e => {
      e.preventDefault();
      if (input.value.trim() !== kata) {
        $('#kk-galat').innerHTML = galatKotak(
          new Error('Kata konfirmasi belum sama persis.'), false);
        return;
      }
      tutupModal(); selesai(true);
    };
  });
}
function panelVerifikasiAuditHtml() {
  return `<section class="kartu panel u-mt-16px" aria-labelledby="audit-rantai-judul">
    <div class="panel-kepala"><h2 id="audit-rantai-judul">Verifikasi Rantai Audit</h2></div>
    <div class="panel-isi u-display-block">
      <p class="catatan u-margin-0-0-14px">Memeriksa hash-chain catatan audit di server: bila ada catatan lama yang diubah atau dihapus, verifikasi akan gagal dan menunjuk titik rusaknya. Baris audit lama sebelum backend v1.8.9 dihitung legacy tak berantai.</p>
      <div class="deret"><button type="button" class="btn btn-hijau" id="btn-verifikasi-audit" data-label-proses="Memverifikasi…">Verifikasi rantai audit</button></div>
      <div id="hasil-verifikasi-audit" class="u-mt-14px" aria-live="polite"></div>
    </div></section>`;
}
function pasangPanelVerifikasiAudit() {
  const tombol = $('#btn-verifikasi-audit');
  if (!tombol) return;
  tombol.onclick = async e => {
    const wadah = $('#hasil-verifikasi-audit');
    try {
      const d = await sibuk(e.currentTarget,
        () => API.panggil('audit.verifikasi', {})) || {};
      const rusak = d.rusakPada && typeof d.rusakPada === 'object' ? d.rusakPada : null;
      wadah.innerHTML = `<div class="${d.valid ? 'sukses-kotak' : 'galat-kotak'}" role="status" data-verifikasi-audit="${d.valid ? 'utuh' : 'rusak'}">
        <b>${d.valid ? 'Rantai audit utuh.' : 'Rantai audit TIDAK utuh.'}</b>
        Total ${esc(d.totalBaris ?? 0)} baris: ${esc(d.barisBerantai ?? 0)} berantai,
        ${esc(d.barisLegacy ?? 0)} legacy pra-1.8.9.
        ${d.hashTerakhir ? 'Hash terakhir: ' + esc(d.hashTerakhir) + '….' : ''}
        ${d.cocokPenandaServer === false ? ' Penanda hash server tidak cocok.' : ''}
        ${rusak ? ' Titik rusak: baris ke-' + esc((+rusak.indeks || 0) + 1)
          + (rusak.waktu ? ' pada ' + esc(waktuTampil(rusak.waktu)) : '')
          + (rusak.action ? ' (' + esc(rusak.action) + ')' : '')
          + '. Berhenti, jangan mengedit tab Audit manual; simpan salinan spreadsheet saat ini dan periksa editornya.' : ''}
      </div>`;
    } catch (err) {
      wadah.innerHTML = galatActionTidakDikenal(err)
        ? '<div class="peringatan-kotak" role="status">Verifikasi rantai audit belum tersedia pada backend yang terpasang. Perbarui backend ke v1.8.9, lalu coba lagi.</div>'
        : galatKotak(err, false);
    }
  };
}
/* Daftar sesi perangkat Akun Saya: idSesi hanya dipakai tombol
   cabut, tidak ditampilkan. */
async function muatPanelSesi() {
  const wadah = $('#panel-sesi-isi');
  if (!wadah) return;
  let d;
  try {
    d = await API.panggil('auth.sesiList', {}) || {};
  } catch (e) {
    if (!wadah.isConnected) return;
    wadah.innerHTML = galatActionTidakDikenal(e)
      ? '<p class="catatan">Daftar sesi perangkat belum tersedia pada backend yang terpasang. Sesi tetap berakhir otomatis sesudah 60 menit tanpa aktivitas atau 12 jam sejak masuk, dan Keluar mencabut sesi perangkat ini.</p>'
      : galatKotak(e, false);
    return;
  }
  if (!wadah.isConnected) return;
  const daftar = Array.isArray(d.items) ? d.items : [];
  if (!daftar.length) {
    wadah.innerHTML = '<p class="catatan">Tidak ada sesi tercatat selain yang sedang Anda pakai.</p>';
    return;
  }
  wadah.innerHTML = `<ul class="daftar-sesi">${daftar.map((x, i) => `<li>
      <span class="janji-teks"><b>${esc(x.perangkat || 'Perangkat tidak dikenal')}${x.saatIni ? ' <span class="status-pil st-konfirmasi">Perangkat ini</span>' : ''}</b>
      <small>${x.metode ? esc(x.metode) + ' · ' : ''}${x.dibuatPada ? 'Masuk ' + esc(waktuTampil(x.dibuatPada)) : 'Waktu masuk tidak dilaporkan'}${x.terakhirAktifPada ? ' · terakhir aktif ' + esc(waktuTampil(x.terakhirAktifPada)) : ''}${x.kedaluwarsaPada ? ' · berakhir ' + esc(waktuTampil(x.kedaluwarsaPada)) : ''}</small></span>
      ${x.saatIni || !x.idSesi ? '' : `<button type="button" class="btn btn-garis btn-kecil" data-cabut-sesi="${i}">Cabut sesi</button>`}
    </li>`).join('')}</ul>
    <div class="deret u-mt-14px">
      <button type="button" class="btn btn-garis" id="btn-cabut-lain">Cabut sesi lain</button>
      <button type="button" class="btn btn-merah" id="btn-cabut-semua">Cabut semua sesi</button>
    </div>
    <div id="sesi-galat" class="u-mt-12px"></div>`;
  const galatEl = $('#sesi-galat');
  const jalan = async (action, muatan, pesan, keluarSesudah) => {
    try {
      const hasil = await API.panggil(action, muatan) || {};
      if (keluarSesudah) {
        API.bersihkanSesiTotal();
        pesanSesiHabis = 'Semua sesi telah dicabut. Silakan masuk lagi.';
        S.pengguna = null; S.badge = {};
        location.hash = '#login';
        return;
      }
      toast(typeof pesan === 'function' ? pesan(hasil) : pesan);
      muatPanelSesi();
    } catch (err) {
      if (galatEl) galatEl.innerHTML = galatKotak(err, false);
    }
  };
  $$('[data-cabut-sesi]').forEach(b => b.onclick = async () => {
    const x = daftar[+b.dataset.cabutSesi];
    if (!x || !x.idSesi) return;
    if (!await konfirmasi('Cabut sesi perangkat ini?',
      'Perangkat "' + (x.perangkat || 'tidak dikenal') + '" akan dikeluarkan dan harus masuk lagi.',
      'Ya, Cabut Sesi', 'Batal')) return;
    jalan('auth.sesiCabut', { idSesi: x.idSesi }, 'Sesi perangkat dicabut.', false);
  });
  $('#btn-cabut-lain').onclick = async () => {
    if (!await konfirmasi('Cabut semua sesi lain?',
      'Semua perangkat lain akan dikeluarkan. Perangkat yang sedang Anda pakai ini tetap masuk.',
      'Ya, Cabut Sesi Lain', 'Batal')) return;
    jalan('auth.sesiCabutLain', {},
      h => (h.dicabut != null ? h.dicabut + ' sesi lain dicabut.' : 'Sesi perangkat lain dicabut.'), false);
  };
  $('#btn-cabut-semua').onclick = async () => {
    if (!await konfirmasi('Cabut semua sesi?',
      'Semua perangkat termasuk yang sedang Anda pakai ini akan dikeluarkan dan harus masuk lagi.',
      'Ya, Cabut Semua', 'Batal')) return;
    jalan('auth.sesiCabutSemua', {}, '', true);
  };
}
function panelSesiHtml() {
  return `<section class="kartu panel u-mt-16px" aria-labelledby="sesi-judul">
    <div class="panel-kepala"><h2 id="sesi-judul">Sesi Perangkat</h2></div>
    <div class="panel-isi u-display-block">
      <p class="catatan u-margin-0-0-14px">Sesi berakhir otomatis sesudah 60 menit tanpa aktivitas atau 12 jam sejak masuk. Cabut sesi perangkat yang tidak Anda kenali.</p>
      <div id="panel-sesi-isi" aria-live="polite"><p class="catatan">Memuat daftar sesi…</p></div>
    </div></section>`;
}
/* Menu admin Keamanan & Backup: status/buat/trigger/validasi
   restore backup, laporan + purge retensi, verifikasi audit,
   status keamanan. Semua action persis backend v1.8.9. */
function stafKeamanan(seq) {
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('keamanan',
    'Keamanan & Backup',
    'Backup, validasi restore, retensi data, dan verifikasi audit. Khusus admin; semua tindakan tercatat di audit.',
    `<div class="isi-pad">
      <section class="kartu panel u-mt-16px" aria-labelledby="backup-judul">
        <div class="panel-kepala"><h2 id="backup-judul">Backup Data</h2></div>
        <div class="panel-isi u-display-block">
          <div id="backup-status" aria-live="polite"><p class="catatan">Memuat status backup…</p></div>
          <div class="deret u-mt-14px">
            <button type="button" class="btn btn-hijau" id="btn-backup-buat" data-label-proses="Membuat backup…" disabled>Buat backup sekarang</button>
            <button type="button" class="btn btn-garis" id="btn-backup-trigger-pasang" data-label-proses="Memasang trigger…" disabled>Pasang trigger harian</button>
            <button type="button" class="btn btn-garis" id="btn-backup-trigger-hapus" data-label-proses="Menghapus trigger…" disabled>Hapus trigger</button>
          </div>
          <div id="backup-galat" class="u-mt-12px"></div>
          <h3 class="u-margin-20px-0-12px">Validasi Restore dari Backup</h3>
          <p class="catatan u-margin-0-0-14px">Validasi hanya membuka salinan backup dan memeriksa tab, header, serta jumlah barisnya — <b>tidak menimpa data apa pun</b>. Restore sungguhan adalah langkah manual pemilik di Drive sesudah validasi, mengikuti langkah yang ditampilkan hasil validasi.</p>
          <div class="field"><label for="backup-nama">Nama backup (persis dari status backup di atas)</label>
            <input id="backup-nama" autocomplete="off" placeholder="SIPANKUM-BACKUP-…" disabled></div>
          <div class="deret"><button type="button" class="btn btn-garis" id="btn-backup-validasi" data-label-proses="Memvalidasi…" disabled>Validasi salinan restore</button></div>
          <div id="backup-validasi-hasil" class="u-mt-14px" aria-live="polite"></div>
        </div></section>
      <section class="kartu panel u-mt-16px" aria-labelledby="retensi-judul">
        <div class="panel-kepala"><h2 id="retensi-judul">Retensi & Purge Data</h2></div>
        <div class="panel-isi u-display-block">
          <div id="retensi-isi" aria-live="polite"><p class="catatan">Memuat laporan retensi…</p></div>
        </div></section>
      ${panelVerifikasiAuditHtml()}
      <section class="kartu panel u-mt-16px" aria-labelledby="keamanan-status-judul">
        <div class="panel-kepala"><h2 id="keamanan-status-judul">Status Keamanan</h2></div>
        <div class="panel-isi u-display-block">
          <div id="status-keamanan-isi" aria-live="polite"><p class="catatan">Memuat status keamanan…</p></div>
        </div></section>
    </div>`);
  pasangKeluar(); pasangPanelVerifikasiAudit();
  muatPanelBackup(); muatPanelRetensi(); muatStatusKeamanan();
}
async function muatStatusKeamanan() {
  const wadah = $('#status-keamanan-isi');
  if (!wadah) return;
  try {
    const d = await API.panggil('sistem.statusKeamanan', {}) || {};
    if (!wadah.isConnected) return;
    const yaTidak = v => v === true ? 'Ya' : v === false ? 'Tidak' : 'Tidak dilaporkan';
    wadah.innerHTML = `<dl class="rincian">
      <dt>Versi backend</dt><dd>${esc(d.versi || 'Tidak dilaporkan')}</dd>
      <dt>Sesi petugas</dt><dd>Berakhir sesudah ${esc(d.sesiIdleMenit ?? 60)} menit tanpa aktivitas atau ${esc(d.sesiAbsolutJam ?? 12)} jam sejak masuk. Daftar dan pencabutan sesi ada di <a class="tautan-aksi" href="#staf-akun">Akun Saya</a>.</dd>
      <dt>Masuk dengan Google</dt><dd>${d.googleTeratur ? 'Teratur' : 'Belum teratur'}; nonce ${d.googleNonceWajib ? 'wajib' : 'belum wajib (masa transisi)'}.</dd>
      <dt>Token Fonnte</dt><dd id="status-token-fonnte">${d.fonnteTokenTerisi ? 'Terisi' : 'Belum terisi'} di backend (nilai tidak ditampilkan). Ubah di <a class="tautan-aksi" href="#staf-pengaturan">Pengaturan</a>.</dd>
      <dt>Turnstile form janji</dt><dd>${yaTidak(d.turnstileWajib)}</dd>
    </dl>`;
  } catch (e) {
    if (!wadah.isConnected) return;
    wadah.innerHTML = galatActionTidakDikenal(e)
      ? '<div class="peringatan-kotak" role="status">Status keamanan belum tersedia pada backend yang terpasang. Perbarui backend ke v1.8.9, lalu coba lagi.</div>'
      : galatKotak(e, false);
  }
}
function htmlStatusBackup(st) {
  const kh = st.kebijakanHari || {};
  const hari = v => v === '' || v == null ? 'belum diputuskan' : esc(v) + ' hari';
  return `<dl class="rincian">
      <dt>Folder backup privat</dt><dd>${st.folderTerisi ? 'Ada' : 'Belum ada (dibuat saat backup pertama)'}</dd>
      <dt>Backup terakhir</dt><dd>${st.backupTerbaru ? esc(st.backupTerbaru) : 'Belum pernah'}${st.terakhirPada ? ' · ' + esc(waktuTampil(st.terakhirPada)) : ''}</dd>
      <dt>Jumlah backup</dt><dd>${esc(st.jumlahBackup ?? 0)} salinan (disimpan ${esc(st.retensiJumlah ?? 14)} terbaru)</dd>
      <dt>Trigger berkala harian</dt><dd>${st.triggerTerpasang === true ? 'Terpasang (±02.00 WIB)'
        : st.triggerTerpasang === false ? 'Belum terpasang' : 'Tidak dapat diperiksa'}</dd>
      <dt>Purge retensi</dt><dd>${st.purgeAktif ? 'AKTIF' : 'Mati (bawaan aman)'}</dd>
      <dt>Kebijakan hari retensi</dt><dd>Janji ${hari(kh.janji)} · antrean notifikasi ${hari(kh.antrian)} · statistik ${hari(kh.statistik)}</dd>
    </dl>`;
}
async function muatPanelBackup() {
  const wadah = $('#backup-status');
  const tombolBuat = $('#btn-backup-buat');
  const tombolPasang = $('#btn-backup-trigger-pasang');
  const tombolHapus = $('#btn-backup-trigger-hapus');
  const namaEl = $('#backup-nama'), tombolValidasi = $('#btn-backup-validasi');
  const galatEl = $('#backup-galat'), hasilEl = $('#backup-validasi-hasil');
  if (!wadah) return;
  let status;
  try {
    status = await API.panggil('backup.status', {}) || {};
  } catch (e) {
    if (!wadah.isConnected) return;
    wadah.innerHTML = galatActionTidakDikenal(e)
      ? '<div class="peringatan-kotak" role="status">Backup bawaan belum tersedia pada backend yang terpasang. Perbarui backend ke v1.8.9; sementara itu buat salinan cadangan spreadsheet secara manual berkala.</div>'
      : galatKotak(e, false);
    return;
  }
  if (!wadah.isConnected) return;
  wadah.innerHTML = htmlStatusBackup(status);
  const segarkanDariStatus = st => {
    if (st && typeof st === 'object' && wadah.isConnected)
      wadah.innerHTML = htmlStatusBackup(st);
  };
  if (tombolBuat) {
    tombolBuat.disabled = false;
    tombolBuat.onclick = async e => {
      try {
        const hasil = await sibuk(e.currentTarget,
          () => API.panggil('backup.buat', {})) || {};
        const ret = hasil.retensi || {};
        toast('Backup dibuat: ' + (hasil.nama || '')
          + (ret.disimpan != null ? ' (menyimpan ' + ret.disimpan + ' salinan, '
            + (ret.dihapus || 0) + ' lama ditrash)' : '') + '.');
        muatPanelBackup();
      } catch (err) { if (galatEl) galatEl.innerHTML = galatKotak(err, false); }
    };
  }
  if (tombolPasang) {
    tombolPasang.disabled = status.triggerTerpasang === true;
    tombolPasang.onclick = async e => {
      if (!await konfirmasi('Pasang trigger backup harian?',
        'Backend akan membuat backup otomatis setiap hari sekitar pukul 02.00 WIB, menyimpan '
        + (status.retensiJumlah ?? 14) + ' salinan terbaru.',
        'Ya, Pasang Trigger', 'Batal')) return;
      try {
        const st = await sibuk(e.currentTarget,
          () => API.panggil('backup.pasangTrigger', {}));
        toast('Trigger backup harian terpasang.');
        segarkanDariStatus(st); muatPanelBackup();
      } catch (err) { if (galatEl) galatEl.innerHTML = galatKotak(err, false); }
    };
  }
  if (tombolHapus) {
    tombolHapus.disabled = status.triggerTerpasang !== true;
    tombolHapus.onclick = async e => {
      if (!await konfirmasi('Hapus trigger backup harian?',
        'Backup otomatis harian berhenti. Backup manual tetap dapat dibuat dari halaman ini.',
        'Ya, Hapus Trigger', 'Batal')) return;
      try {
        const st = await sibuk(e.currentTarget,
          () => API.panggil('backup.hapusTrigger', {}));
        toast('Trigger backup harian dihapus.');
        segarkanDariStatus(st); muatPanelBackup();
      } catch (err) { if (galatEl) galatEl.innerHTML = galatKotak(err, false); }
    };
  }
  if (namaEl && tombolValidasi) {
    if (status.backupTerbaru && !namaEl.value) namaEl.value = status.backupTerbaru;
    namaEl.disabled = false;
    tombolValidasi.disabled = !namaEl.value.trim();
    namaEl.addEventListener('input', () => {
      tombolValidasi.disabled = !namaEl.value.trim();
    });
    tombolValidasi.onclick = async e => {
      const nama = namaEl.value.trim();
      if (!nama) return;
      try {
        const d = await sibuk(e.currentTarget,
          () => API.panggil('backup.validasiRestore', { nama })) || {};
        const tab = d.tab && typeof d.tab === 'object' ? d.tab : {};
        const barisTab = Object.keys(tab).map(t => {
          const x = tab[t] || {};
          const kurang = Array.isArray(x.headerKurang) ? x.headerKurang : [];
          return `<li><b>${esc(t)}</b>: ${x.ada ? esc(x.baris ?? 0) + ' baris' : 'tab tidak ada'}`
            + `${kurang.length ? ' · header kurang: ' + esc(kurang.join(', ')) : ''}</li>`;
        }).join('');
        const langkah = Array.isArray(d.langkahManual) ? d.langkahManual : [];
        if (hasilEl) hasilEl.innerHTML = `<div class="${d.valid ? 'sukses-kotak' : 'peringatan-kotak'}" role="status" data-validasi-restore="${d.valid ? 'valid' : 'kurang'}">
          <b>${d.valid ? 'Salinan backup lengkap.' : 'Salinan backup belum lengkap.'}</b>
          Validasi ini tidak menimpa data apa pun.
          ${barisTab ? '<ul>' + barisTab + '</ul>' : ''}
          ${langkah.length ? '<b>Langkah manual restore:</b><ol>'
            + langkah.map(l => '<li>' + esc(l) + '</li>').join('') + '</ol>' : ''}
        </div>`;
      } catch (err) {
        if (hasilEl) hasilEl.innerHTML = galatKotak(err, false);
      }
    };
  }
}
/* Retensi: laporan kandidat + purge berpayload eksplisit.
   Hari kebijakan diisi admin di sini untuk laporan/purge sesaat,
   dan/atau disimpan sebagai pengaturan RETENSI_*_HARI di menu
   Pengaturan (pengaturan.simpan). Kosong = kebijakan lembaga
   belum diputuskan, tidak dikarang frontend. */
const KATEGORI_RETENSI_PURGE = [
  ['janji', 'Janji berstatus akhir'],
  ['antrian', 'Antrean notifikasi selesai/gagal'],
  ['statistik', 'Statistik perangkat/harian']];
function bacaHariRetensi(wadah) {
  const hari = {};
  for (const [kunci, label] of KATEGORI_RETENSI_PURGE) {
    const el = wadah.querySelector('#ret-hari-' + kunci);
    const teks = el ? el.value.trim() : '';
    if (!teks) continue;
    const n = Number(teks);
    if (!Number.isInteger(n) || n < 90 || n > 3650)
      throw new Error('Hari retensi ' + label + ' harus bilangan 90–3650, atau kosongkan bila belum diputuskan.');
    hari[kunci] = n;
  }
  return hari;
}
async function muatPanelRetensi(hariAwal) {
  const wadah = $('#retensi-isi');
  if (!wadah) return;
  let d;
  try {
    d = await API.panggil('retensi.laporan',
      hariAwal && Object.keys(hariAwal).length ? { hari: hariAwal } : {}) || {};
  } catch (e) {
    if (!wadah.isConnected) return;
    wadah.innerHTML = galatActionTidakDikenal(e)
      ? '<div class="peringatan-kotak" role="status">Laporan retensi belum tersedia pada backend yang terpasang. Perbarui backend ke v1.8.9. Penghapusan berkala (purge) tetap mati.</div>'
      : galatKotak(e, false);
    return;
  }
  if (!wadah.isConnected) return;
  const kategori = d.kategori && typeof d.kategori === 'object' ? d.kategori : {};
  const purgeAktif = d.purgeAktif === true;
  const nilaiHari = kunci => {
    const dariForm = hariAwal && hariAwal[kunci];
    if (dariForm) return dariForm;
    const dariServer = kategori[kunci] && kategori[kunci].hari;
    return dariServer ? dariServer : '';
  };
  const barisKategori = Object.keys(kategori).map(kunci => {
    const x = kategori[kunci] || {};
    return `<li><b>${esc(x.label || kunci)}</b>: `
      + (x.perluKebijakan
        ? 'kebijakan hari belum diputuskan'
        : esc(x.hari) + ' hari · ' + esc(x.kandidat ?? 0) + ' kandidat')
      + (x.dapatPurge ? '' : ' · hanya dilaporkan, tidak di-purge')
      + (x.keterangan ? ' · ' + esc(x.keterangan) : '') + '</li>';
  }).join('');
  wadah.innerHTML = `
    <p class="catatan u-margin-0-0-14px">Laporan menghitung kandidat per kategori; hari kosong berarti kebijakan lembaga belum diputuskan. <b>Purge ${purgeAktif ? 'AKTIF di backend' : 'mati di backend (bawaan aman)'}</b>${purgeAktif ? '' : ' — menyalakannya lewat saklar Purge retensi di <a class="tautan-aksi" href="#staf-pengaturan">Pengaturan</a> sesudah kebijakan diputuskan'}. CRM dan Audit hanya dilaporkan, tidak di-purge kode. Purge juga ditolak backend bila backup terbaru berumur 7 hari atau lebih, dan menghapus maks 500 baris utama per kategori per jalan.</p>
    ${barisKategori ? '<ul>' + barisKategori + '</ul>' : ''}
    ${d.catatan ? '<p class="catatan">' + esc(d.catatan) + '</p>' : ''}
    <form id="form-retensi">
      <div class="field-dua">
        ${KATEGORI_RETENSI_PURGE.map(([kunci, label]) => `
        <div class="field"><label for="ret-hari-${kunci}">${esc(label)} (hari, 90–3650)</label>
          <input id="ret-hari-${kunci}" type="number" min="90" max="3650" step="1"
            value="${esc(nilaiHari(kunci))}" placeholder="Kosong = belum diputuskan"></div>`).join('')}
      </div>
      <div class="field"><label class="saklar"><input type="checkbox" id="ret-setuju" ${purgeAktif ? '' : 'disabled'}>
        Saya menyetujui purge kategori berhari di atas (tidak dapat dibatalkan selain dari backup)</label></div>
      <div class="field"><label for="ret-konfirmasi">Ketik <b>PURGE-RETENSI</b> untuk mengaktifkan tombol purge</label>
        <input id="ret-konfirmasi" autocomplete="off" autocapitalize="characters" ${purgeAktif ? '' : 'disabled'}></div>
      <div id="retensi-galat"></div>
      <div id="retensi-hasil" class="u-mt-12px" aria-live="polite"></div>
      <div class="deret">
        <button type="button" class="btn btn-garis" id="ret-laporan" data-label-proses="Memuat laporan…">Muat laporan kandidat</button>
        <button type="button" class="btn btn-merah" id="ret-purge-sekarang" data-label-proses="Menjalankan purge…" disabled>Jalankan purge sekarang…</button>
      </div>
      ${purgeAktif ? '' : '<p class="catatan u-mt-12px">Tombol purge nonaktif selama purge mati di backend.</p>'}
    </form>`;
  const galatEl = $('#retensi-galat'), hasilEl = $('#retensi-hasil');
  const tombolPurge = $('#ret-purge-sekarang');
  const segarkanTombolPurge = () => {
    let adaHari = false;
    try { adaHari = Object.keys(bacaHariRetensi(wadah)).length > 0; } catch (e) { adaHari = false; }
    tombolPurge.disabled = !(purgeAktif && adaHari
      && $('#ret-setuju').checked
      && $('#ret-konfirmasi').value.trim() === 'PURGE-RETENSI');
  };
  if (purgeAktif) {
    wadah.querySelectorAll('#form-retensi input').forEach(el =>
      el.addEventListener('input', segarkanTombolPurge));
    wadah.querySelector('#ret-setuju').addEventListener('change', segarkanTombolPurge);
  }
  $('#ret-laporan').onclick = () => {
    let hari;
    try { hari = bacaHariRetensi(wadah); }
    catch (err) { galatEl.innerHTML = galatKotak(err, false); return; }
    muatPanelRetensi(hari);
  };
  tombolPurge.onclick = async e => {
    let hari;
    try { hari = bacaHariRetensi(wadah); }
    catch (err) { galatEl.innerHTML = galatKotak(err, false); return; }
    if (!Object.keys(hari).length) {
      galatEl.innerHTML = galatKotak(new Error(
        'Isi hari kebijakan minimal satu kategori sebelum purge.'), false);
      return;
    }
    try {
      const hasil = await sibuk(e.currentTarget, () => API.panggil('retensi.purge',
        { hari, konfirmasi: 'PURGE-RETENSI', setuju: true })) || {};
      const terhapus = hasil.terhapus || {}, sisa = hasil.sisaKandidat || {};
      const rincian = Object.keys(terhapus).map(k =>
        esc(k) + ': ' + esc(terhapus[k]) + ' baris terhapus'
        + (sisa[k] ? ', sisa kandidat ' + esc(sisa[k]) : '')).join('; ');
      toast('Purge retensi selesai.');
      if (hasilEl) hasilEl.innerHTML = `<div class="sukses-kotak" role="status" data-purge-selesai="1">
        <b>Purge selesai.</b> ${rincian ? esc(rincian) + '.' : ''}
        ${hasil.catatan ? esc(hasil.catatan) : ''}</div>`;
      muatPanelRetensi(hari);
    } catch (err) { galatEl.innerHTML = galatKotak(err, false); }
  };
}
function stafAkun(seq) {
  if (!ruteAktif(seq)) return; $('#app').innerHTML = kerangkaStaf('akun','Akun Saya','', `
    <div class="isi-pad u-max-width-560px" >
      <section class="kartu panel"><div class="panel-kepala"><h2>${esc(S.pengguna.nama || S.pengguna.username)}</h2></div>
        <div class="panel-isi"><dl class="rincian">
          <dt>Nama pengguna</dt><dd>${esc(S.pengguna.username)}</dd>
          <dt>Peran</dt><dd>${esc(S.pengguna.peran)}</dd></dl></div></section>
      ${panelSesiHtml()}
      <section class="kartu panel u-mt-16px" ><div class="panel-kepala"><h2>Ganti Kata Sandi</h2></div>
        <div class="panel-isi"><form id="form-sandi">
          ${fieldHtml({k:'sandiLama',label:'Kata sandi lama',jenis:'password',wajib:true}, '')}
          ${fieldHtml({k:'sandiBaru',label:'Kata sandi baru',jenis:'password',wajib:true}, '')}
          <div id="sandi-galat"></div>
          <button class="btn btn-hijau" id="sd-simpan">Ganti sandi</button>
        </form></div></section>
    </div>`);
  pasangKeluar(); muatPanelSesi();
  $('#form-sandi').onsubmit = async e => {
    e.preventDefault();
    try { await sibuk($('#sd-simpan'), () => API.panggil('auth.gantiSandi',
      { sandiLama: $('#f-sandiLama').value, sandiBaru: $('#f-sandiBaru').value }, { sesudah: [] }));
      API.bersihkanSesiTotal(); S.pengguna = null; S.badge = {};
      toast('Kata sandi diganti. Semua sesi dicabut server — silakan masuk lagi.'); location.hash = '#login';
    } catch (err) { $('#sandi-galat').innerHTML = galatKotak(err, false); }
  };
}


/* Pencatatan kunjungan v2.5.3 (kontrak final backend v1.8.4):
   action publik kunjungan.catat payload {halaman, perangkat, sesi,
   perangkatId}; perangkatId ID acak persisten yang sama dengan klik
   WA (kunci localStorage sama), balasan {tercatat, duplikat,
   pengunjungBaruHariIni} tidak perlu ditampilkan. Sesi acak anonim
   di sessionStorage; sekali per halaman publik per sesi dari klien,
   server yang mendupe perangkat unik lintas menu/refresh/periode;
   perangkat dari lebar layar (HP <=767px, Tablet 768-1024px,
   Desktop >1024px). Bila localStorage ditolak, kunjungan tetap
   dikirim tanpa perangkatId. Tidak mengirim nama/WA/IP/user-agent.
   Dikirim di latar saat idle, tidak memblokir render, gagal diam.
   Halaman Ruang Petugas (staf-*) tidak pernah dicatat. */
const HALAMAN_PUBLIK_KUNJUNGAN = ['beranda', 'layanan', 'janji', 'status', 'template',
  'informasi', 'struktur-organisasi', 'profil-petugas', 'lainnya', 'login'];
function sesiKunjungan() {
  try {
    let s = sessionStorage.getItem('sipankum_sesi_kunjungan');
    if (!s) {
      s = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
        : 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
      sessionStorage.setItem('sipankum_sesi_kunjungan', s);
    }
    return s;
  } catch (e) { return ''; }
}
function perangkatKunjungan() {
  const lebar = window.innerWidth || document.documentElement.clientWidth || 0;
  return lebar <= 767 ? 'HP' : lebar <= 1024 ? 'Tablet' : 'Desktop';
}
function catatKunjunganPublik(nama) {
  if (!HALAMAN_PUBLIK_KUNJUNGAN.includes(nama) || !API.siap()) return;
  let tercatat = [];
  try { tercatat = JSON.parse(sessionStorage.getItem('sipankum_kunjungan_tercatat') || '[]') || []; } catch (e) {}
  if (!Array.isArray(tercatat) || tercatat.includes(nama)) return;
  const sesi = sesiKunjungan();
  if (!sesi) return;
  /* Tandai sebelum kirim: gagal pun tidak diulang dalam sesi ini. */
  try { sessionStorage.setItem('sipankum_kunjungan_tercatat', JSON.stringify([...tercatat, nama])); } catch (e) {}
  const perangkatId = perangkatIdPengunjung();
  const kirim = () => { API.panggil('kunjungan.catat',
    { halaman: nama, perangkat: perangkatKunjungan(), sesi,
      ...(perangkatId ? { perangkatId } : {}) }).catch(() => {}); };
  if (window.requestIdleCallback) requestIdleCallback(kirim, { timeout: 3000 });
  else setTimeout(kirim, 1200);
}

/* ---------- Router instan Turbo2 + prefetch ---------- */
/* Data tiap halaman dideklarasikan sekali, kunci sama persis dengan render:
   dipakai prefetch niat/idle DAN _sesudah sesudah tulis (1 panggilan). */
function dataHalaman(nama) {
  const peta = {
    'beranda': [['publik.templateList', {}]], 'informasi': [['publik.konten', {}]], 'lainnya': [['publik.konten', {}]], 'layanan': [['publik.templateList', {}]],
    'struktur-organisasi': [['publik.konten', {}]], 'profil-petugas': [['publik.konten', {}]],
    'template': [['publik.templateList', {}]],
    'staf-dashboard': [['dash.data', {}]],
    'staf-janji': [['janji.list', stafJanji._f || { q:'', status:'', cara:'', tanggalDari:'', tanggalSampai:'', kategoriId:'', halaman:1, perHalaman:20 }]],
    'staf-jadwal': [['jadwal.list', {}]], 'staf-template': [['template.listStaf', {}]],
    'staf-kategori': [['template.listStaf', {}]], 'staf-konten': [['konten.listStaf', {}]],
    'staf-profil': [['profil.listStaf', {}]],
    'staf-crm': [['crm.list', { q: (stafCrm._f || {}).q || '', halaman: (stafCrm._f || {}).halaman || 1, perHalaman: (stafCrm._f || {}).perHalaman || 20 }]],
    'staf-statistik-pengunjung': [['statistikPengunjung.data', {}]],
    'staf-statistik': [['statistik.data', stafStatistik._f || { dari: new Date(Date.now() - 29*864e5).toISOString().slice(0,10), sampai: new Date().toISOString().slice(0,10) }]],
    'staf-notifikasi': [['notif.list', {}], ['notif.status', {}]], 'staf-pengguna': [['pengguna.list', {}]],
    'staf-pengaturan': [['pengaturan.get', {}], ['notif.matriks', {}], ['notif.status', {}]],
    'staf-kartu': [['pengaturan.get', {}]],
    'staf-header': [['pengaturan.get', {}]],
    'staf-footer': [['footer.get', {}]],
    'staf-audit': [['audit.list', stafAudit._f || { halaman:1, perHalaman:30 }]] };
  return ambilPeta(peta, nama) || [];
}
API.sesudahHalaman = action => {
  if (/^(auth\.|janji\.(buat|batalPublik|jadwalUlangPublik|tanggapiUsulan)|migrasi\.|sistem\.)/.test(action)) return undefined;
  const daftar = dataHalaman(namaRute()).slice();
  // Tulisan admin dapat mengubah tampilan publik: segarkan boot dalam panggilan yang sama.
  if (/^(pengaturan|footer|konten|profil|struktur|kategori|template|jadwal|rahasia|notif)\./.test(action)
      && !daftar.some(x => x[0] === 'publik.boot')) daftar.push(['publik.boot', {}]);
  // Gambar struktur dan profil/foto petugas tampil di halaman publik:
  // segarkan konten publik lokal dalam panggilan yang sama agar tidak
  // menunggu cache basi.
  if (/^(struktur|profil)\./.test(action) && !daftar.some(x => x[0] === 'publik.konten'))
    daftar.push(['publik.konten', {}]);
  // Badge + KPI dashboard ikut disegarkan dalam panggilan yang sama:
  // sesudah tulis tidak ada layar basi, dan F5 tetap tampil seketika.
  if (/^staf-/.test(namaRute())) {
    if (!daftar.some(x => x[0] === 'auth.boot')) daftar.push(['auth.boot', {}]);
    if (!daftar.some(x => x[0] === 'dash.data')) daftar.push(['dash.data', {}]);
  }
  return daftar.length ? daftar.slice(0, 6) : undefined;
};
const niatTerakhir = {};
['mouseover','touchstart','focusin'].forEach(ev => document.addEventListener(ev, e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
  const nama = a.getAttribute('href').slice(1);
  if (Date.now() - (niatTerakhir[nama] || 0) < 30000) return;
  const data = dataHalaman(nama); if (!data.length) return;
  if (/^staf-/.test(nama) && !S.pengguna) return;
  niatTerakhir[nama] = Date.now();
  API.prefetch(data, true); // niat: 100–300 ms sebelum klik
}, { passive:true }));

const RUTE = { 'beranda':layarBeranda, 'layanan':layarLayanan, 'janji':layarJanji, 'status':layarStatus,
  'template':layarTemplate, 'informasi':layarInformasi, 'struktur-organisasi':layarStrukturOrganisasi,
  'profil-petugas':layarProfilPetugas, 'lainnya':layarLainnya, 'login':layarLogin,
  'staf-dashboard':stafDashboard, 'staf-janji':stafJanji, 'staf-jadwal':stafJadwal,
  'staf-template':stafTemplate, 'staf-kategori':stafKategori, 'staf-konten':stafKonten,
  'staf-profil':stafProfil, 'staf-crm':stafCrm, 'staf-statistik':stafStatistik, 'staf-statistik-pengunjung':stafStatistikPengunjung,
  'staf-notifikasi':stafNotifikasi, 'staf-pengguna':stafPengguna, 'staf-pengaturan':stafPengaturan,
  'staf-kartu':stafKartuBeranda, 'staf-header':stafPengaturanHeader, 'staf-footer':stafPengaturanFooter,
  'staf-migrasi':stafMigrasi, 'staf-audit':stafAudit, 'staf-keamanan':stafKeamanan, 'staf-akun':stafAkun };
const JUDUL_TAB = { beranda:'SIPANKUM — Pos Bantuan Hukum PTUN Palembang', layanan:'Layanan Bantuan Hukum — SIPANKUM',
  janji:'Buat Janji Temu — SIPANKUM', template:'Contoh Dokumen — SIPANKUM', status:'Lihat Status Janji — SIPANKUM',
  informasi:'Informasi POSBAKUM — SIPANKUM', 'struktur-organisasi':'Struktur Organisasi — SIPANKUM',
  'profil-petugas':'Profil Petugas — SIPANKUM', lainnya:'Menu Lainnya — SIPANKUM', login:'Masuk Petugas — SIPANKUM',
  'staf-kartu':'Pengaturan Kartu Beranda — Ruang Petugas SIPANKUM',
  'staf-header':'Pengaturan Header — Ruang Petugas SIPANKUM',
  'staf-statistik-pengunjung':'Statistik Pengunjung — Ruang Petugas SIPANKUM',
  'staf-footer':'Pengaturan Footer — Ruang Petugas SIPANKUM',
  'staf-keamanan':'Keamanan & Backup — Ruang Petugas SIPANKUM',
  'staf-audit':'Audit — Ruang Petugas SIPANKUM', 'staf-akun':'Akun Saya — Ruang Petugas SIPANKUM' };
const HANYA_ADMIN = ['staf-kategori','staf-konten','staf-profil','staf-notifikasi','staf-pengguna','staf-pengaturan','staf-kartu','staf-header','staf-footer','staf-migrasi','staf-audit','staf-keamanan','staf-statistik-pengunjung'];
const namaRute = () => (location.hash || '#beranda').slice(1).split(/[?/]/)[0] || 'beranda';
let seqRute = 0, fokusJudulBerikut = false;
/* Router konkuren anti-balapan (Turbo2 §4.5): klik menu langsung merespons —
   render baru dimulai seketika tanpa menunggu render lama selesai; penjaga
   seq memastikan halaman lama yang terlambat tidak pernah menimpa halaman
   baru (setiap halaman memeriksa ruteAktif(seq) sebelum menulis #app). */
const ruteAktif = seq => seq == null || seq === seqRute;
function tandaiMenuAktif(nama) {
  // Umpan balik seketika: menu aktif + bilah progres sebelum data tiba.
  $$('#app .sisi nav a[href^="#"], #app .profil-petugas').forEach(a => { // hanya sidebar/profil: KPI/kalender tidak ikut aktif
    const tujuan = (a.getAttribute('href') || '').slice(1);
    if (tujuan === nama) { a.classList.add('aktif'); a.setAttribute('aria-current', 'page'); }
    else if (a.classList.contains('aktif')) { a.classList.remove('aktif'); a.removeAttribute('aria-current'); }
  });
  document.body.dataset.memuat = '1';
}
async function rute(opsi) { return ruteSekali(opsi || {}); }
async function ruteSekali(opsi) {
  const seq = ++seqRute;
  const nama = ambilPeta(RUTE, namaRute()) ? namaRute() : 'beranda';
  document.body.dataset.rute = nama;
  segarkanGulirHalus();
  document.title = ambilPeta(JUDUL_TAB, nama) || (nama.replace('staf-','').replace(/-/g,' ') + ' — Ruang Petugas SIPANKUM');
  const bootSegar = API.dariCache('publik.boot', {}); if (bootSegar) S.boot = bootSegar;
  if (/^staf-/.test(nama) && !S.pengguna) { location.hash = '#login'; return; }
  if (nama === 'login' && S.pengguna) { location.hash = '#staf-dashboard'; return; }
  if (!opsi.diam) tandaiMenuAktif(nama);
  if (HANYA_ADMIN.includes(nama) && !admin_()) {
    $('#app').innerHTML = kerangkaStaf(nama.replace('staf-',''), 'Tidak Ada Akses', '',
      '<div class="isi-pad">' + kosongKotak('Khusus admin', 'Menu ini hanya untuk admin. Server juga menolak aksi di luar peran Anda.') + '</div>');
    pasangKeluar(); selesaiRender(nama, seq, opsi); return;
  }
  // Skeleton hanya bila render > 90 ms dan bukan segarkan diam:
  // data cache tampil tanpa kedip, isi lama tidak dikosongkan.
  const tunda = opsi.diam ? null : setTimeout(() => {
    if (seq === seqRute) $('#app').innerHTML = /^staf-/.test(nama)
      ? kerangkaStaf(nama.replace('staf-',''), 'Memuat…', '', '<div class="memuat"><div class="spin"></div>Memuat…</div>')
      : kerangkaPublik(nama, skeletonPublikHtml());
    if (seq === seqRute && /^staf-/.test(nama)) pasangKeluar();
  }, 90);
  try {
    await ambilPeta(RUTE, nama)(seq);
    if (seq !== seqRute) return;
    catatKunjunganPublik(nama); // latar/idle, sekali per halaman per sesi
    selesaiRender(nama, seq, opsi);
  } catch (e) {
    if (seq !== seqRute || opsi.diam) return; // segarkan diam gagal: isi lama tetap tampil
    const isi = `<div class="isi-pad u-max-width-680px" >${galatKotak(e, true, 'publik')}
      <p class="catatan u-mt-14px" >Janji tidak pernah dinyatakan berhasil tanpa jawaban petugas. Isian formulir yang belum terkirim tidak disimpan sebagai permohonan.</p></div>`;
    $('#app').innerHTML = /^staf-/.test(nama) && S.pengguna
      ? kerangkaStaf(nama.replace('staf-',''), 'Belum Berhasil Dimuat', '', isi)
      : kerangkaPublik(nama, judulLayar('POSBAKUM PTUN PALEMBANG','Belum Berhasil Dimuat', '', 'band-pendek')
        + '<div class="wrap isi-halaman">' + isi + '</div>', { bleed: true });
    pasangKeluar(); selesaiRender(nama, seq, opsi);
  } finally { if (tunda) clearTimeout(tunda); if (seq === seqRute) delete document.body.dataset.memuat; }
}
function selesaiRender(nama, seq, opsi) {
  gulirHalusSiapRender = true;
  segarkanGulirHalus();
  pasangTombolSimpan('btn-pasang');
  muatStatistikSitus(); // idle sesudah render utama; hanya ada di publik
  if (!opsi || !opsi.diam) { // umumkan halaman baru ke pembaca layar
    const pengumuman = document.getElementById('pengumuman-rute');
    if (pengumuman) pengumuman.textContent = document.title.replace(/ — SIPANKUM.*$/, '');
  }
  if (opsi && opsi.diam) { // gulir tetap, fokus tidak dicuri
    if (opsi.gulir != null) pulihkanPosisiGulir(opsi.gulir);
    return;
  }
  if (!fokusJudulBerikut) return;
  fokusJudulBerikut = false;
  const h = $('#app h1');
  if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex','-1');
    abaikanBacaFokusSampai = Date.now() + 600; h.focus({ preventScroll: true }); }
  gulirKeAtas();
}
/* Segarkan diam (Turbo2 §4.2/§4.5): revalidasi latar yang berubah masuk ke
   halaman yang sedang tampil tanpa kedip dan tanpa menggeser gulir.
   Ditunda bila modal terbuka atau pengguna sedang mengisi formulir —
   isian tidak boleh hilang; data baru tampil pada navigasi berikutnya. */
/* v2.5.7: picu segarkan diam dari kode (mis. boot/data pertama tiba
   sesudah kerangka awal dirender). Dipakai listener di bawah. */
function segarkanKarenaData(aksi, payload) {
  try {
    document.dispatchEvent(new CustomEvent('sipankum:data-segar',
      { detail: { action: aksi, payload: payload || {} } }));
  } catch (e) {}
}
let tundaSegarkanDiam = null;
document.addEventListener('sipankum:data-segar', e => {
  const aksi = e.detail && e.detail.action;
  if (aksi === 'publik.boot') { const b = API.dariCache('publik.boot', {}); if (b) S.boot = b; }
  if (aksi === 'auth.boot' && API.token()) { const b = API.dariCache('auth.boot', {});
    if (b) { S.pengguna = b.pengguna || S.pengguna; S.badge = b.badge || S.badge; } }
  const nama = namaRute();
  const relevan = aksi === 'publik.boot' || aksi === 'auth.boot'
    || dataHalaman(nama).some(x => x[0] === aksi);
  if (!relevan) return;
  clearTimeout(tundaSegarkanDiam);
  tundaSegarkanDiam = setTimeout(() => {
    const modal = $('#lapis-modal');
    if (modal && modal.innerHTML) return;
    const fokus = document.activeElement;
    if (fokus && /^(INPUT|TEXTAREA|SELECT)$/.test(fokus.tagName || '')) return;
    if (document.body.dataset.memuat) return; // navigasi berjalan: jangan ganggu
    if (nama !== namaRute()) return;
    rute({ diam: true, gulir: window.scrollY });
  }, 150);
});
/* Prefetch idle per peran (Turbo2 §4.4): menu teratas yang hampir pasti
   dibuka, kunci data sama persis dengan render, digabung 1 batch. */
function prefetchPeran() {
  const daftar = [['publik.konten', {}], ['publik.templateList', {}]];
  if (S.pengguna) {
    const menu = admin_()
      ? ['staf-dashboard', 'staf-janji', 'staf-jadwal', 'staf-notifikasi', 'staf-pengaturan']
      : ['staf-dashboard', 'staf-janji', 'staf-jadwal', 'staf-template', 'staf-crm'];
    menu.forEach(m => daftar.push(...dataHalaman(m)));
  }
  API.prefetch(daftar); // satu antre idle -> satu batch (maks 10)
}
window.addEventListener('hashchange', () => {
  if (location.hash === '#isi') { const isi = document.getElementById('isi');
    if (isi) isi.focus({ preventScroll: true }); return; }
  if (lenisInstans) lenisInstans.reset(); // inersia lama tidak terbawa
  fokusJudulBerikut = true; rute();
});
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.promptPasang = e; pasangTombolSimpan('btn-pasang'); });
/* Tautan seksi (Jam Layanan/Tentang/Bantuan Hukum) tanpa anchor
   hash baru: hash seksi akan ditafsir router sebagai route tak
   dikenal (Arka §1.2). Dari halaman lain pindah rute dulu, lalu
   gulir ke judul bagian dan fokuskan judul itu (aksesibilitas/
   Baca Audio). */
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('[data-gulir]');
  if (!a) return;
  e.preventDefault();
  const TUJUAN_GULIR = { jam:'judul-jam-layanan', 'tentang-informasi':'judul-tentang-informasi',
    'bantuan-hukum':'judul-bantuan-hukum-cuma-cuma' };
  const idTujuan = ambilPeta(TUJUAN_GULIR, a.dataset.gulir) || 'judul-tentang-informasi';
  const gulir = () => { const el = document.getElementById(idTujuan);
    if (el) { /* Fokus dulu, baru gulir: focus() sesudah gulir halus
         dimulai dapat membatalkan animasi gulirnya. */
      if (el.hasAttribute('tabindex')) {
        abaikanBacaFokusSampai = Date.now() + 600;
        el.focus({ preventScroll: true }); }
      gulirKeElemen(el);
      return true; } return false; };
  if (gulir()) return;
  location.hash = a.dataset.gulir === 'jam' ? '#beranda' : '#informasi';
  let coba = 0;
  const jam = setInterval(() => { if (++coba > 40) { clearInterval(jam); return; }
    if (document.getElementById(idTujuan)) { clearInterval(jam);
      /* Tunggu render rute + gulir-ke-atas selesai dulu agar tidak
         kalah balapan, lalu periksa sekali lagi: bila judul belum
         dekat atas layar, gulir ulang. */
      setTimeout(gulir, 450);
      setTimeout(() => { const el = document.getElementById(idTujuan);
        if (el && (el.getBoundingClientRect().top > 320
          || el.getBoundingClientRect().top < 0)) gulir(); }, 1600);
    } }, 100);
});
window.addEventListener('offline', () => toast('Sambungan internet terputus. Informasi yang sudah tampil tetap dapat dibaca. Membuat janji memerlukan sambungan internet.', true));
window.addEventListener('online', () => toast('Sambungan internet kembali.'));

function layarSetup() {
  document.body.dataset.rute = 'setup';
  $('#app').innerHTML = `${bilahIdentitas('')}<main class="wrap" id="isi" tabindex="-1"><div class="kartu setup">
    <p class="remah">Penyiapan SIPANKUM</p>
    <h1 tabindex="-1" class="u-font-size-28px">Backend belum dikonfigurasi</h1>
    <p class="teks-isi">Aplikasi ini sengaja tidak punya mode demo. Untuk menjalankannya:</p>
    <ol class="u-color-var-redup-line-height-1-9">
      <li>Deploy backend Google Apps Script sebagai Web App (Execute as: Me, Access: Anyone), jalankan <code>setupAppEnvironment</code> dari editor.</li>
      <li>Salin URL <code>/exec</code> ke <code>GAS_URL</code> di <code>js/config.js</code>.</li>
      <li>Push frontend ini ke GitHub Pages (struktur folder dipertahankan, path relatif aman di subfolder repo), lalu muat ulang.</li>
    </ol>
    <p class="catatan">Jangan deploy produksi dengan GAS_URL kosong atau placeholder.</p>
  </div></main>`;
}
(async function mulai() {
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  if (!API.siap()) { layarSetup(); return; }
  API.hangatkan('publik');
  /* F5 dengan sesi staf (v2.5.4): kerangka sidebar tampil dari
     boot staf tereduksi sessionStorage (nama/peran/badge saja);
     data staf sensitif TIDAK dipulihkan dari penyimpanan —
     halaman mengambilnya segar dari server, lalu sesi
     direvalidasi di latar. Sesi tidak sah ditangani event
     sesi-habis dari lapisan API. */
  const bootStaf = API.token() ? API.bootStafTersimpan() : null;
  if (bootStaf) {
    API.pulihkanSesiStaf();
    S.pengguna = bootStaf.pengguna; S.badge = bootStaf.badge || {};
    S.boot = API.dariCache('publik.boot', {}) || { settings: {}, kategoriKebutuhan: [] };
    await rute();
    Promise.allSettled([API.panggil('publik.boot', {}), API.panggil('auth.boot', {})])
      .then(([b, sesi]) => {
        if (b.status === 'fulfilled' && b.value) S.boot = b.value;
        /* Sesi yang keburu berakhir/dicabut selama revalidasi tidak
           dihidupkan lagi oleh jawaban boot yang terlambat. */
        if (!API.token()) return;
        if (sesi.status === 'fulfilled' && sesi.value) {
          S.pengguna = sesi.value.pengguna || S.pengguna;
          S.badge = sesi.value.badge || S.badge;
        }
        prefetchPeran();
      });
    return;
  }
  /* v2.5.7 — tampilkan rute publik lebih dulu (cache publik atau
     kerangka awal) tanpa menunggu jawaban GAS yang bisa 2–3 detik.
     Boot + sesi + data halaman tetap diambil paralel; begitu tiba,
     tampilan disegarkan diam-diam tanpa menggeser gulir dan tanpa
     mengganggu formulir/modal yang sedang dipakai. */
  const ruteAwal = namaRute();
  const bootCacheAwal = API.dariCache('publik.boot', {});
  const perluBootAwal = !bootCacheAwal;
  S.boot = bootCacheAwal || { settings: {}, kategoriKebutuhan: [] };
  /* Muat awal 1 perjalanan: boot + sesi + data halaman awal pada tik yang
     sama digabung batcher menjadi 1 batch (backend lama: sejajar). */
  const janjiBoot = API.panggil('publik.boot', {});
  const janjiSesi = API.token()
    ? API.panggil('auth.boot', {}).catch(() => null) : Promise.resolve(null);
  if (!/^staf-/.test(ruteAwal))
    API.prefetch(dataHalaman(ruteAwal).concat([['publik.konten', {}], ['publik.templateList', {}]]), true);
  else if (API.token())
    API.prefetch(dataHalaman(ruteAwal), true);
  await rute();
  Promise.allSettled([janjiBoot, janjiSesi]).then(([hasilBoot, hasilSesi]) => {
    if (hasilBoot.status === 'fulfilled' && hasilBoot.value) {
      S.boot = hasilBoot.value;
      if (perluBootAwal) segarkanKarenaData('publik.boot', {});
    } else if (perluBootAwal) {
      /* Tanpa cache dan GAS gagal: jangan biarkan kerangka awal seolah
         data asli — tampilkan layar galat dengan tombol Coba Lagi. */
      tampilkanGagalBoot(hasilBoot.reason);
      return;
    }
    if (hasilSesi.status === 'fulfilled' && hasilSesi.value && API.token()) {
      S.pengguna = hasilSesi.value.pengguna; S.badge = hasilSesi.value.badge || {};
    }
    prefetchPeran();
  });
})();
function tampilkanGagalBoot(e) {
  $('#app').innerHTML = `${bilahIdentitas('')}<main class="wrap" id="isi" tabindex="-1"><div class="kartu setup">
    <p class="remah">SIPANKUM</p><h1 tabindex="-1" class="u-font-size-26px">Informasi belum dapat dimuat</h1>
    ${galatKotak(e, false, 'publik')}
    <div class="u-mt-16px"><button class="btn btn-hijau" id="btn-coba-lagi-boot">Coba Lagi</button></div>
    <p class="catatan u-mt-14px" >Kerangka aplikasi tersimpan untuk dibuka tanpa sambungan, tetapi informasi terbaru, janji, dan status memerlukan sambungan internet.</p>
  </div></main>`;
  const btnBoot = $('#btn-coba-lagi-boot');
  if (btnBoot) btnBoot.onclick = () => location.reload();
}
