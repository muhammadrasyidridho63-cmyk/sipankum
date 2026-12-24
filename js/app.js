/* SIPANKUM Modern v1.0.0 — PWA publik + dashboard petugas/admin.
   Tampilan diadaptasi dari mockup resmi (kop lembaga hijau tua/emas, tabel
   jam pelayanan, layanan bernomor, dashboard administratif). Semua data dari
   API backend; tidak ada data contoh, simulator, atau mode demo di sini.
   Syarat/kontak/nomor WA hanya tampil bila diisi admin. Semua data server
   di-escape sebelum dirender; CMS teks biasa, bukan HTML bebas. */
'use strict';
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ikon = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const S = { boot: null, pengguna: null, badge: {}, promptPasang: null };
const set_ = (k, cadangan) => { const v = S.boot && S.boot.settings ? S.boot.settings[k] : ''; return (v == null || String(v).trim() === '') ? (cadangan || '') : String(v); };
const aktifNilai = v => /^(1|ya|true|aktif|on)$/i.test(String(v == null ? '' : v).trim());
const HARI = ['', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']; // Hari 1=Senin … 7=Minggu
const BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const CARA = { TATAP_MUKA: 'Tatap muka', ONLINE: 'Online' };
const STATUS = { MENUNGGU: ['Menunggu konfirmasi','st-menunggu'], TERKONFIRMASI: ['Terkonfirmasi','st-konfirmasi'],
  JADWAL_BARU_DIAJUKAN: ['Jadwal baru diajukan','st-jadwal'], SELESAI: ['Selesai','st-selesai'],
  TIDAK_HADIR: ['Tidak hadir','st-selesai'], DIBATALKAN_PEMOHON: ['Dibatalkan pemohon','st-selesai'],
  DIBATALKAN_PETUGAS: ['Dibatalkan petugas','st-selesai'], TIDAK_DAPAT_DILAYANI: ['Tidak dapat dilayani','st-selesai'] };
const pilStatus = s => { const x = STATUS[s] || [s || '—', 'st-selesai']; return `<span class="status-pil ${x[1]}">${esc(x[0])}</span>`; };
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
function toast(pesan, galat) {
  $('#lapis-toast').innerHTML = `<div class="toast${galat ? ' galat' : ''}" role="status">${esc(pesan)}</div>`;
  clearTimeout(toast._t); toast._t = setTimeout(() => { $('#lapis-toast').innerHTML = ''; }, galat ? 6000 : 3500);
}
const galatKotak = (e, cobaLagi) => `<div class="galat-kotak" role="alert"><b>Belum berhasil.</b> ${esc(e && e.message || e)}
  ${cobaLagi === false ? '' : '<div style="margin-top:12px"><button class="btn btn-garis btn-kecil" data-aksi="muat-ulang">' + ikon('segar') + 'Coba lagi</button></div>'}</div>`;
const kosongKotak = (judul, teks) => `<div class="kartu kosong"><b>${esc(judul)}</b><p style="margin-top:6px">${esc(teks)}</p></div>`;
function modal(judul, isiHtml) {
  $('#lapis-modal').innerHTML = `<div class="modal-latar" data-aksi="tutup-modal-latar"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(judul)}">
    <h2>${esc(judul)}</h2>${isiHtml}</div></div>`;
  const f = $('#lapis-modal input, #lapis-modal select, #lapis-modal textarea, #lapis-modal button'); if (f) f.focus();
}
const tutupModal = () => { $('#lapis-modal').innerHTML = ''; };
function konfirmasi(judul, teks, labelYa) {
  return new Promise(selesai => {
    modal(judul, `<p>${esc(teks)}</p><div class="aksi"><button class="btn btn-hijau" id="m-ya">${esc(labelYa || 'Ya, lanjutkan')}</button>
      <button class="btn btn-garis" id="m-tidak">Batal</button></div>`);
    $('#m-ya').onclick = () => { tutupModal(); selesai(true); };
    $('#m-tidak').onclick = () => { tutupModal(); selesai(false); };
  });
}
async function sibuk(tombol, kerja) {
  if (tombol) { tombol.disabled = true; tombol.dataset.asli = tombol.innerHTML; tombol.textContent = 'Memproses…'; }
  try { return await kerja(); }
  finally { if (tombol && tombol.isConnected) { tombol.disabled = false; tombol.innerHTML = tombol.dataset.asli; } }
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-aksi]'); if (!t) return;
  if (t.dataset.aksi === 'muat-ulang') rute();
  if (t.dataset.aksi === 'tutup-modal') tutupModal();
  if (t.dataset.aksi === 'tutup-modal-latar' && e.target === t) tutupModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') tutupModal(); });
document.addEventListener('sipankum:sesi-habis', () => { S.pengguna = null; if (/^#staf/.test(location.hash)) location.hash = '#login'; });

/* ---------- Kerangka publik ---------- */
const NAV = [['beranda','Beranda','rumah'],['layanan','Layanan','timbangan'],['janji','Janji Temu','kalender'],
  ['template','Template Dokumen','dokumen'],['status','Cek Status','status'],['informasi','Informasi','info']];
function penanda() {
  const logo = set_('LOGO_URL');
  return `<div class="penanda">${logo ? `<img src="${esc(logo)}" alt="Lambang ${esc(set_('NAMA_LEMBAGA','PTUN Palembang'))}">` : '<b aria-hidden="true">S</b>'}</div>`;
}
function kerangkaPublik(aktif, isi) {
  const bawah = [['beranda','Beranda','rumah'],['janji','Janji','kalender'],['template','Template','dokumen'],['status','Status','status'],['lainnya','Lainnya','menu']];
  return `
  <div class="kop"><div class="wrap kop-in">${penanda()}
    <div class="kop-teks"><div class="lembaga">${esc(set_('NAMA_LEMBAGA','Pengadilan Tata Usaha Negara Palembang'))}</div>
    <div class="nama">${esc(set_('NAMA_APLIKASI','SIPANKUM'))}</div>
    <div class="kepanjangan">${esc(set_('SLOGAN','Sistem Informasi Pelayanan Bantuan Hukum'))}</div></div>
    <div class="kop-kanan"><div class="unit">Pos Bantuan Hukum · POSBAKUM</div></div>
  </div></div>
  <header class="kepala"><nav class="wrap nav-atas" aria-label="Navigasi utama">
    ${NAV.map(([k,l]) => `<a href="#${k}" class="${aktif===k?'aktif':''}" ${aktif===k?'aria-current="page"':''}>${l}</a>`).join('')}
    <a href="#${S.pengguna ? 'staf-dashboard' : 'login'}" class="btn-petugas">${S.pengguna ? 'Dashboard Petugas' : 'Login Petugas'}</a>
  </nav></header>
  <main class="layar"><div class="wrap">${isi}</div></main>
  <footer class="kaki-publik"><div class="wrap">
    <div><b>${esc(set_('NAMA_APLIKASI','SIPANKUM'))} — ${esc(set_('NAMA_LEMBAGA','PTUN Palembang'))}</b>
    ${esc(set_('FOOTER_TEKS','Pelayanan bantuan hukum POSBAKUM. Data permohonan Anda tidak ditampilkan ke publik.'))}</div>
    <div class="ms">v${esc((window.SIPANKUM_CONFIG||{}).VERSI||'1.0.0')}${API.versiServer() ? ' · server v' + esc(API.versiServer()) : ''}${API.ms()!=null ? ' · ' + API.ms() + ' ms' : ''}</div>
  </div></footer>
  <nav class="nav-bawah" aria-label="Navigasi ponsel">
    ${bawah.map(([k,l,i]) => `<a href="#${k}" class="${aktif===k?'aktif':''}" ${aktif===k?'aria-current="page"':''}>${ikon(i)}${l}</a>`).join('')}
  </nav>`;
}
const judulLayar = (remah, judul, antar) => `<div class="judul-layar"><p class="remah">${esc(remah)}</p><h1>${esc(judul)}</h1>${antar ? `<p>${esc(antar)}</p>` : ''}</div>`;
function waSiap() { return aktifNilai(set_('SAKLAR_KONSULTASI','1')) && /\d{9,}/.test(set_('WA_LAYANAN_NOMOR').replace(/\D/g,'')); }
function tautanWA() {
  let n = set_('WA_LAYANAN_NOMOR').replace(/\D/g, '');
  if (n.startsWith('0')) n = '62' + n.slice(1);
  const pesan = set_('WA_PESAN_PEMBUKA','Selamat pagi, saya ingin bertanya tentang layanan POSBAKUM.');
  return 'https://wa.me/' + n + '?text=' + encodeURIComponent(pesan);
}
function tombolWA(kelas) {
  return waSiap()
    ? `<a class="btn ${kelas||'btn-garis'}" href="${esc(tautanWA())}" target="_blank" rel="noopener" data-konsultasi="1">${ikon('chat')}Konsultasi WhatsApp</a>`
    : `<button class="btn ${kelas||'btn-garis'}" disabled title="Nomor WhatsApp layanan belum diisi admin">${ikon('chat')}Konsultasi WhatsApp</button>`;
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-konsultasi]')) API.panggil('publik.konsultasiKlik', {}).catch(() => {});
});
function alurLangkah() {
  try {
    const a = JSON.parse(set_('ALUR_JSON') || '[]');
    if (Array.isArray(a) && a.length) return a.map(x => typeof x === 'string' ? { judul: x, teks: '' } : { judul: x.judul || x.Judul || '', teks: x.teks || x.Teks || x.keterangan || '' });
  } catch (e) {}
  return ['Kedatangan dan registrasi','Konsultasi awal','Verifikasi','Pendampingan','Penyelesaian'].map(j => ({ judul: j, teks: '' }));
}
function jamAturan(cara) {
  const rows = ((S.boot && S.boot.aturanJadwal) || []).filter(r => r.Cara === cara && (r.Status == null || r.Status === '' || r.Status === 'AKTIF')) // boot sudah hanya AKTIF, tanpa kolom Status;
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
function papanJam() {
  const st = (S.boot && S.boot.layananStatus) || {};
  const baris = ['TATAP_MUKA','ONLINE'].map(c => {
    const x = st[c] || {};
    if (x.aktif === false) return `<tr><td><b>Pelayanan ${CARA[c].toLowerCase()}</b><span class="jadwal">Sedang tidak dibuka</span></td>
      <td class="keadaan"><span class="pil pil-tutup"><span class="titik"></span>Tidak aktif</span></td></tr>`;
    return `<tr><td><b>Pelayanan ${CARA[c].toLowerCase()}</b>
      <span class="jadwal">${esc(jamAturan(c) || x.jamHariIni || 'Jadwal mengikuti pengaturan petugas')}</span>
      ${x.jamHariIni && jamAturan(c) ? `<span class="jadwal">Hari ini: ${esc(x.jamHariIni)}</span>` : ''}
      ${x.keterangan ? `<span class="jadwal">${esc(x.keterangan)}</span>` : ''}</td>
      <td class="keadaan"><span class="pil ${x.buka ? 'pil-buka' : 'pil-tutup'}"><span class="titik"></span>${esc(x.label || (x.buka ? 'Buka' : 'Tutup'))}</span></td></tr>`;
  }).join('');
  const libur = ((S.boot && S.boot.pengecualianTerdekat) || []).slice(0, 3);
  return `<aside class="papan" aria-label="Jam pelayanan"><div class="papan-kepala"><h2>Jam Pelayanan</h2>
    <p>Waktu server: ${waktuTampil(S.boot && S.boot.serverTime)}</p></div>
    <table><tbody>${baris}</tbody></table>
    <div class="kaki">${libur.length ? libur.map(p => `<div><b>${tglTampil(p.Tanggal)}</b> — ${esc(p.KeteranganPublik || p.Jenis || 'Perubahan jadwal')}</div>`).join('')
      : 'Hari libur dan perubahan jadwal diumumkan dari Pengaturan petugas.'}</div></aside>`;
}
function kartuLayanan() {
  const janjiAktif = aktifNilai(set_('SAKLAR_JANJI_TATAP_MUKA','1')) || aktifNilai(set_('SAKLAR_JANJI_ONLINE','1'));
  return `<div class="layanan-tiga">
    <a class="kartu kartu-layanan utama" href="#janji"><div class="ikon-lengkung">${ikon('kalender')}</div>
      <h3>Buat Janji Temu</h3><p>Pilih cara layanan, tanggal, dan jam yang masih tersedia. Anda menerima kode permohonan untuk mengecek statusnya sendiri.</p>
      <span class="ke">${janjiAktif ? 'Buat janji temu' : 'Lihat ketersediaan'} ${ikon('panah')}</span></a>
    <div class="kartu kartu-layanan"><div class="ikon-lengkung">${ikon('chat')}</div>
      <h3>Konsultasi WhatsApp</h3><p>Tanya dulu sebelum datang. Percakapan berpindah ke WhatsApp layanan POSBAKUM pada jam layanan.${waSiap() ? '' : ' Nomor layanan belum diisi admin, jadi tombol ini belum aktif.'}</p>
      <span class="ke">${tombolWA('btn-garis btn-kecil')}</span></div>
    <a class="kartu kartu-layanan" href="#template"><div class="ikon-lengkung">${ikon('dokumen')}</div>
      <h3>Template Dokumen</h3><p>Cari contoh format dokumen berdasarkan kebutuhan, baca keterangannya, lalu unduh berkasnya.</p>
      <span class="ke">Buka perpustakaan template ${ikon('panah')}</span></a>
  </div>`;
}
function blokSyarat() {
  const isi = [['SYARAT_LAYANAN','Syarat layanan'],['DOKUMEN_DIBAWA','Dokumen yang dibawa'],['BIAYA_LAYANAN','Biaya layanan']]
    .filter(([k]) => set_(k));
  if (!isi.length) return '';
  return `<section class="seksi"><h2>Syarat dan Persiapan</h2><div class="dua-kolom">
    ${isi.map(([k,l]) => `<div class="kartu panel-info"><h3>${l}</h3><p class="teks-isi">${esc(set_(k))}</p></div>`).join('')}
  </div></section>`;
}
function blokKontak() {
  const baris = [];
  if (set_('KONTAK_ALAMAT')) baris.push(['pin', set_('KONTAK_ALAMAT')]);
  if (set_('KONTAK_TELEPON')) baris.push(['telepon', set_('KONTAK_TELEPON')]);
  if (set_('KONTAK_EMAIL')) baris.push(['surel', set_('KONTAK_EMAIL')]);
  if (!baris.length && !set_('KONTAK_PETA_URL')) return '';
  return `<section class="seksi"><h2>Kontak Resmi</h2><div class="kartu panel-info" style="margin-top:18px">
    ${baris.map(([i,t]) => `<div class="kontak-baris">${ikon(i)}<span>${esc(t)}</span></div>`).join('')}
    ${set_('KONTAK_PETA_URL') ? `<a class="btn btn-garis" href="${esc(set_('KONTAK_PETA_URL'))}" target="_blank" rel="noopener">${ikon('pin')}Buka peta</a>` : ''}
  </div></section>`;
}

async function layarBeranda() {
  let konten = null;
  try { konten = await API.panggil('publik.konten', {}); } catch (e) { /* beranda tetap tampil dari boot */ }
  const st = (S.boot && S.boot.layananStatus) || {};
  const adaBuka = ['TATAP_MUKA','ONLINE'].some(c => st[c] && st[c].buka);
  const prodeo = konten && (konten.konten || []).find(k => /prodeo/i.test((k.Kunci||'') + ' ' + (k.Judul||'')));
  const faq = konten ? (konten.faq || []).slice(0, 4) : [];
  $('#app').innerHTML = kerangkaPublik('beranda', `
    ${S.boot && S.boot._dariCache ? '<div class="info-kotak">Menampilkan data terakhir yang tersimpan; data terbaru sedang diambil di latar.</div>' : ''}
    <section class="panggung">
      <div class="pengantar"><p class="salam">Pelayanan Publik POSBAKUM</p>
        <h1>${esc(set_('JUDUL_BERANDA','Pelayanan Bantuan Hukum bagi Masyarakat'))}</h1>
        <p class="tujuan">${esc(set_('DESKRIPSI_BERANDA','Layanan Pos Bantuan Hukum untuk memperoleh informasi, berkonsultasi, membuat janji temu, dan menyiapkan dokumen hukum.'))}</p>
        <div class="panggung-aksi"><a class="btn btn-hijau" href="#janji">${ikon('kalender')}Buat Janji Temu</a>
        <a class="btn btn-garis" href="#status">Cek Status Permohonan</a>
        <button class="btn btn-garis" id="btn-pasang" hidden>Pasang Aplikasi</button></div>
        <div class="status-jam"><span class="pil ${adaBuka ? 'pil-buka' : 'pil-tutup'}"><span class="titik"></span>${adaBuka ? 'Layanan sedang buka' : 'Di luar jam layanan'}</span>
        <span class="catatan">${adaBuka ? 'Anda dapat datang, berkonsultasi, atau membuat janji.' : 'Anda tetap dapat membuat janji untuk hari layanan berikutnya.'}</span></div>
      </div>${papanJam()}
    </section>
    <section class="seksi"><h2>Layanan yang Tersedia</h2>${kartuLayanan()}</section>
    <section class="seksi"><h2>Alur Pelayanan</h2>
      <div class="alur" style="margin-top:18px">${alurLangkah().map((l,i) => `<div class="langkah"><span class="no">${i+1}</span><div><b>${esc(l.judul)}</b>${l.teks ? `<span>${esc(l.teks)}</span>` : ''}</div></div>`).join('')}</div>
    </section>
    ${blokSyarat()}
    ${prodeo ? `<section class="seksi"><h2>${esc(prodeo.Judul || 'Prodeo dan Pro Bono')}</h2>
      <div class="kartu panel-info" style="margin-top:18px"><p class="teks-isi">${esc(prodeo.Ringkasan || prodeo.Isi || '')}</p>
      <a class="btn btn-garis" href="#informasi">Baca informasi lengkap</a></div></section>` : ''}
    ${faq.length ? `<section class="seksi"><h2>Pertanyaan yang Sering Diajukan</h2>
      <div class="faq" style="margin-top:18px">${faq.map(f => `<details><summary>${esc(f.Pertanyaan)}</summary><p class="teks-isi">${esc(f.Jawaban)}</p></details>`).join('')}</div></section>` : ''}
    ${blokKontak()}`);
  const bp = $('#btn-pasang');
  if (S.promptPasang) { bp.hidden = false; bp.onclick = async () => { S.promptPasang.prompt(); await S.promptPasang.userChoice; S.promptPasang = null; bp.hidden = true; }; }
}
function layarLayanan() {
  $('#app').innerHTML = kerangkaPublik('layanan', `
    ${judulLayar('Layanan POSBAKUM','Layanan Bantuan Hukum','Tiga layanan utama POSBAKUM. Konsultasi melalui WhatsApp, janji temu langsung di aplikasi ini, dan template dokumen yang dapat diunduh.')}
    <section class="seksi" style="margin-top:26px"><h2>Layanan yang Tersedia</h2>${kartuLayanan()}</section>
    <section class="seksi"><h2>Jam Pelayanan</h2><div style="margin-top:18px;max-width:560px">${papanJam()}</div></section>
    ${set_('PETUNJUK_TATAP_MUKA') || set_('PETUNJUK_ONLINE') ? `<section class="seksi"><h2>Petunjuk Kehadiran</h2><div class="dua-kolom">
      ${set_('PETUNJUK_TATAP_MUKA') ? `<div class="kartu panel-info"><h3>Tatap muka</h3><p class="teks-isi">${esc(set_('PETUNJUK_TATAP_MUKA'))}</p></div>` : ''}
      ${set_('PETUNJUK_ONLINE') ? `<div class="kartu panel-info"><h3>Online</h3><p class="teks-isi">${esc(set_('PETUNJUK_ONLINE'))}</p></div>` : ''}
    </div></section>` : ''}
    ${blokSyarat()}
    <section class="seksi"><h2>Alur Pelayanan</h2>
      <div class="alur" style="margin-top:18px">${alurLangkah().map((l,i) => `<div class="langkah"><span class="no">${i+1}</span><div><b>${esc(l.judul)}</b>${l.teks ? `<span>${esc(l.teks)}</span>` : ''}</div></div>`).join('')}</div>
    </section>${blokKontak()}`);
}

/* ---------- Janji temu publik ---------- */
function tanggalPilihan() {
  const batas = Math.min(60, Math.max(1, +set_('BATAS_HARI_PEMESANAN','14') || 14));
  const mulai = S.boot && S.boot.serverTime ? new Date(S.boot.serverTime) : new Date();
  const wib = new Date(mulai.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
  return Array.from({ length: batas + 1 }, (_, i) => {
    const d = new Date(wib.getFullYear(), wib.getMonth(), wib.getDate() + i);
    const iso = d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
    return { iso, hari: ['Min','Sen','Sel','Rab','Kam','Jum','Sab'][d.getDay()], tgl: d.getDate(), bln: BULAN[d.getMonth()].slice(0,3) };
  });
}
async function ambilSlot(cara, tanggal, wadah, pilih) {
  wadah.innerHTML = '<p class="catatan">Memeriksa slot tersedia…</p>';
  try {
    const d = await API.panggil('janji.slot', { cara, tanggal });
    const slots = d.slots || [];
    if (!slots.length) { wadah.innerHTML = `<div class="info-kotak" style="margin-top:0">${esc(d.keterangan || 'Tidak ada slot layanan pada tanggal ini. Pilih tanggal lain.')}</div>`; return; }
    wadah.innerHTML = `${d.keterangan ? `<p class="catatan" style="margin-bottom:10px">${esc(d.keterangan)}</p>` : ''}
      <div class="slot-kisi">${slots.map(s => `<button type="button" class="slot" data-jam="${esc(s.jamMulai)}" aria-pressed="false" ${s.tersedia ? '' : 'disabled'}>
        ${jamTampil(s.jamMulai)}<small>${s.tersedia ? 'sisa ' + esc(s.sisa) + ' tempat' : 'penuh / tertutup'}</small></button>`).join('')}</div>`;
    $$('.slot', wadah).forEach(b => b.onclick = () => {
      $$('.slot', wadah).forEach(x => x.setAttribute('aria-pressed','false'));
      b.setAttribute('aria-pressed','true'); pilih(b.dataset.jam);
    });
  } catch (e) { wadah.innerHTML = galatKotak(e, false) + '<div style="margin-top:10px"><button class="btn btn-garis btn-kecil" id="slot-ulang">Coba lagi</button></div>';
    const u = $('#slot-ulang', wadah); if (u) u.onclick = () => ambilSlot(cara, tanggal, wadah, pilih); }
}
function layarJanji() {
  const caraAktif = ['TATAP_MUKA','ONLINE'].filter(c => aktifNilai(set_('SAKLAR_JANJI_' + c, '1'))
    && !(S.boot.layananStatus && S.boot.layananStatus[c] && S.boot.layananStatus[c].aktif === false));
  if (!caraAktif.length) {
    $('#app').innerHTML = kerangkaPublik('janji', judulLayar('Janji Temu','Permohonan Janji Temu')
      + kosongKotak('Janji temu sedang tidak dibuka', 'Petugas belum mengaktifkan janji tatap muka maupun online. Silakan kembali pada jam layanan atau hubungi POSBAKUM.') + blokKontak());
    return;
  }
  const J = { cara: caraAktif[0], tanggal: '', jamMulai: '', mulaiIsi: Date.now() };
  const kategori = (S.boot.kategoriKebutuhan || []);
  $('#app').innerHTML = kerangkaPublik('janji', `
    ${judulLayar('Janji Temu','Permohonan Janji Temu','Pilih cara layanan, tanggal, dan jam yang tersedia, lalu isi data minimum. Janji baru berstatus menunggu konfirmasi petugas; simpan kode permohonan Anda.')}
    ${blokSyarat()}
    <div class="janji-kisi"><form class="kartu formulir" id="form-janji" novalidate>
      <div class="tahap"><span class="kini">1 · Cara &amp; waktu</span><span>2 · Data pemohon</span><span>3 · Kode permohonan</span></div>
      <fieldset><legend>Cara layanan</legend><p class="petunjuk">Hanya cara yang sedang dibuka petugas yang tampil.</p>
        <div class="pilih-dua">${caraAktif.map((c,i) => `<label class="pilih"><input type="radio" name="cara" value="${c}" ${i===0?'checked':''}>
          <span class="kotak">${ikon(c==='ONLINE'?'layar':'orang')}<span><b>${CARA[c]}</b><small>${esc(set_('PETUNJUK_' + c) || (c==='ONLINE' ? 'Dilayani dari jarak jauh sesuai petunjuk petugas.' : 'Datang langsung ke POSBAKUM.'))}</small></span></span></label>`).join('')}
        </div></fieldset>
      <fieldset><legend>Tanggal</legend><p class="petunjuk">Pemesanan dibuka ${esc(set_('BATAS_HARI_PEMESANAN','14'))} hari ke depan.</p>
        <div class="tanggal-deret" id="deret-tanggal">${tanggalPilihan().map(t => `<button type="button" class="tgl" data-tgl="${t.iso}" aria-pressed="false"><small>${t.hari}</small><b>${t.tgl}</b><span>${t.bln}</span></button>`).join('')}</div></fieldset>
      <fieldset><legend>Jam tersedia</legend><div id="wadah-slot"><p class="catatan">Pilih tanggal dulu untuk melihat slot nyata dari server.</p></div></fieldset>
      <fieldset><legend>Data pemohon</legend>
        <div class="field-dua">
          <div class="field"><label for="j-nama">Nama pemohon *</label><input id="j-nama" autocomplete="name" maxlength="100" required></div>
          <div class="field"><label for="j-wa">Nomor WhatsApp *</label><input id="j-wa" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" maxlength="20" required>
            <p class="bantu">Empat digit terakhirnya dipakai untuk mengecek status.</p></div>
        </div>
        <div class="field"><label for="j-kategori">Kategori kebutuhan *</label>
          <select id="j-kategori" required><option value="">— Pilih kategori —</option>
          ${kategori.map(k => `<option value="${esc(k.KategoriID)}">${esc(k.Nama)}</option>`).join('')}</select>
          ${kategori.length ? '' : '<p class="bantu">Kategori belum diisi admin; permohonan belum dapat dikirim.</p>'}</div>
        <div class="field"><label for="j-ringkasan">Ringkasan kebutuhan (boleh kosong)</label>
          <textarea id="j-ringkasan" maxlength="500"></textarea>
          <p class="bantu">Jangan menulis NIK, kata sandi, atau uraian perkara yang sensitif. Cukup garis besarnya.</p></div>
        <input class="honeypot" id="j-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label class="setuju"><input type="checkbox" id="j-setuju"><span>${esc(set_('TEKS_PERSETUJUAN','Saya menyetujui data di atas dipakai hanya untuk memproses permohonan janji temu ini.'))}</span></label>
      </fieldset>
      <div id="janji-galat"></div>
      <button class="btn btn-hijau" id="j-kirim" type="submit" style="width:100%">${ikon('kalender')}Kirim Permohonan Janji</button>
    </form>
    <aside class="ringkasan"><h3>Ringkasan Pilihan</h3><dl>
      <div class="baris"><dt>Cara</dt><dd id="r-cara">${CARA[J.cara]}</dd></div>
      <div class="baris"><dt>Tanggal</dt><dd id="r-tanggal">Belum dipilih</dd></div>
      <div class="baris"><dt>Jam</dt><dd id="r-jam">Belum dipilih</dd></div>
      <div class="baris"><dt>Status awal</dt><dd>Menunggu konfirmasi</dd></div></dl>
      <p class="catatan">Slot yang terlihat tersedia belum merupakan reservasi; ketersediaan diperiksa lagi server saat permohonan dikirim. Tidak ada unggahan KTP atau dokumen sensitif di aplikasi ini.</p>
    </aside></div>`);
  const segarkanSlot = () => { J.jamMulai = ''; $('#r-jam').textContent = 'Belum dipilih';
    if (J.tanggal) ambilSlot(J.cara, J.tanggal, $('#wadah-slot'), j => { J.jamMulai = j; $('#r-jam').textContent = String(j).replace(':','.') + ' WIB'; }); };
  $$('input[name=cara]').forEach(r => r.onchange = () => { J.cara = r.value; $('#r-cara').textContent = CARA[J.cara]; segarkanSlot(); });
  $$('#deret-tanggal .tgl').forEach(b => b.onclick = () => {
    $$('#deret-tanggal .tgl').forEach(x => x.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed','true');
    J.tanggal = b.dataset.tgl; $('#r-tanggal').textContent = tglTampil(J.tanggal); segarkanSlot();
  });
  $('#form-janji').onsubmit = async e => {
    e.preventDefault();
    const nama = $('#j-nama').value.trim(), noWA = $('#j-wa').value.trim(), kategoriId = $('#j-kategori').value;
    const masalah = !J.tanggal ? 'Pilih tanggal dulu.' : !J.jamMulai ? 'Pilih jam yang tersedia dulu.'
      : !nama ? 'Nama pemohon wajib diisi.' : noWA.replace(/\D/g,'').length < 9 ? 'Nomor WhatsApp belum benar.'
      : !kategoriId ? 'Pilih kategori kebutuhan.' : !$('#j-setuju').checked ? 'Persetujuan penggunaan data wajib dicentang.' : '';
    if (masalah) { $('#janji-galat').innerHTML = galatKotak(new Error(masalah), false); return; }
    try {
      const d = await sibuk($('#j-kirim'), () => API.panggil('janji.buat', { nama, noWA, cara: J.cara, kategoriId,
        tanggal: J.tanggal, jamMulai: J.jamMulai, ringkasan: $('#j-ringkasan').value.trim(),
        persetujuan: true, versiPersetujuan: set_('VERSI_PERSETUJUAN','1'),
        honeypot: $('#j-honeypot').value, mulaiIsi: J.mulaiIsi }));
      $('#app').innerHTML = kerangkaPublik('janji', `
        ${judulLayar('Janji Temu','Permohonan Diterima')}
        <div class="kartu sukses" style="max-width:640px;margin:26px auto 0">
          <div class="centang">${ikon('centang')}</div>
          <h2 style="font-size:22px;color:var(--hijau-tua)">Simpan kode permohonan Anda</h2>
          <p class="catatan" style="margin-top:8px">Kode ini beserta empat digit terakhir nomor WhatsApp diperlukan untuk mengecek, membatalkan, atau menjadwalkan ulang permohonan. Jangan dibagikan ke orang lain.</p>
          <div class="kode-besar" id="kode-janji">${esc(d.kode)}</div>
          <button class="btn btn-garis" id="btn-salin">${ikon('salin')}Salin kode</button>
          <dl class="rincian" style="text-align:left;margin-top:24px">
            <dt>Status</dt><dd>${pilStatus(d.status)}</dd>
            <dt>Cara layanan</dt><dd>${esc(CARA[d.cara] || d.cara)}</dd>
            <dt>Tanggal</dt><dd>${tglTampil(d.tanggal)}</dd>
            <dt>Jam</dt><dd>${jamTampil(d.jamMulai)}${d.jamSelesai ? '–' + jamTampil(d.jamSelesai) : ''} WIB</dd>
          </dl>
          ${d.pesan ? `<p class="teks-isi" style="text-align:left">${esc(d.pesan)}</p>` : ''}
          <div class="deret" style="justify-content:center;margin-top:22px">
            <a class="btn btn-hijau" href="#status">Cek Status</a><a class="btn btn-garis" href="#beranda">Kembali ke Beranda</a></div>
        </div>`);
      $('#btn-salin').onclick = async () => {
        try { await navigator.clipboard.writeText(d.kode); toast('Kode permohonan disalin.'); }
        catch (err) { toast('Salin otomatis gagal; catat kode di layar ini.', true); }
      };
      window.scrollTo(0, 0);
    } catch (err) {
      $('#janji-galat').innerHTML = galatKotak(err, false);
      if (err.code === 'SLOT_PENUH' || err.code === 'SLOT_TIDAK_TERSEDIA') segarkanSlot();
    }
  };
}

/* ---------- Cek status ---------- */
function layarStatus() {
  $('#app').innerHTML = kerangkaPublik('status', `
    ${judulLayar('Cek Status','Cek Status Permohonan','Masukkan kode permohonan dan empat digit terakhir nomor WhatsApp yang dipakai saat mendaftar. Hasilnya tidak disimpan di perangkat ini.')}
    <div class="status-kisi">
      <form class="kartu formulir" id="form-status">
        <div class="field"><label for="s-kode">Kode permohonan *</label><input id="s-kode" autocomplete="off" style="text-transform:uppercase" required></div>
        <div class="field"><label for="s-digit">Empat digit terakhir nomor WhatsApp *</label>
          <input id="s-digit" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required></div>
        <div id="status-galat"></div>
        <button class="btn btn-hijau" id="s-kirim" style="width:100%">${ikon('cari')}Periksa Status</button>
      </form>
      <div id="hasil-status"><div class="kartu kosong">Status permohonan akan tampil di sini sesudah diperiksa.</div></div>
    </div>`);
  let kredensial = null;
  const tampil = d => {
    const t = d.tindakan || {};
    $('#hasil-status').innerHTML = `<div class="kartu panel-info">
      <div class="deret"><h3>Permohonan <span class="kode">${esc(d.kodeTersamar || '')}</span></h3><span class="kanan-auto">${pilStatus(d.status)}</span></div>
      <dl class="rincian" style="margin-top:14px">
        <dt>Cara layanan</dt><dd>${esc(CARA[d.cara] || d.cara || '—')}</dd>
        <dt>Tanggal</dt><dd>${tglTampil(d.tanggal)}</dd>
        <dt>Jam</dt><dd>${jamTampil(d.jamMulai)}${d.jamSelesai ? '–' + jamTampil(d.jamSelesai) : ''} WIB</dd>
        ${d.kategori ? `<dt>Kategori</dt><dd>${esc(d.kategori)}</dd>` : ''}
      </dl>
      ${d.pesanPublik ? `<div class="info-kotak">${esc(d.pesanPublik)}</div>` : ''}
      ${d.usulan ? `<div class="info-kotak"><b>Usulan jadwal petugas:</b> ${tglTampil(d.usulan.tanggal)}, ${jamTampil(d.usulan.jamMulai)}${d.usulan.jamSelesai ? '–' + jamTampil(d.usulan.jamSelesai) : ''} WIB.
        ${t.tanggapiUsulan ? `<div class="deret" style="margin-top:12px"><button class="btn btn-hijau btn-kecil" id="a-terima">Terima usulan</button>
        <button class="btn btn-garis btn-kecil" id="a-tolak">Tolak usulan</button></div>` : ''}</div>` : ''}
      ${(d.riwayat || []).length ? `<h3 style="margin-top:24px">Riwayat</h3><ol class="garis-waktu">
        ${d.riwayat.map((r,i,a) => `<li class="${i===a.length-1?'kini':'beres'}"><span class="simpul">${ikon('centang')}</span>
          <div><b>${esc((STATUS[r.status]||[r.status])[0])}</b><span>${waktuTampil(r.waktu)}${r.pesanPublik ? ' — ' + esc(r.pesanPublik) : ''}</span></div></li>`).join('')}
      </ol>` : ''}
      <div id="wadah-aksi-status"></div>
      <div class="deret" style="margin-top:20px">
        ${t.jadwalUlang ? '<button class="btn btn-garis" id="a-jadwal-ulang">Minta jadwal baru</button>' : ''}
        ${t.batal ? '<button class="btn btn-merah" id="a-batal">Batalkan permohonan</button>' : ''}
      </div></div>`;
    const jalankan = async (tombol, action, payload, pesan) => {
      try { const hasil = await sibuk(tombol, () => API.panggil(action, Object.assign({}, kredensial, payload)));
        toast(pesan); tampil(hasil && hasil.status ? hasil : await API.panggil('janji.status', kredensial)); }
      catch (e) { toast(e.message, true); }
    };
    if ($('#a-terima')) $('#a-terima').onclick = e => jalankan(e.currentTarget, 'janji.tanggapiUsulan', { terima: true }, 'Usulan jadwal diterima.');
    if ($('#a-tolak')) $('#a-tolak').onclick = e => jalankan(e.currentTarget, 'janji.tanggapiUsulan', { terima: false }, 'Usulan ditolak; petugas akan meninjau kembali.');
    if ($('#a-batal')) $('#a-batal').onclick = async e => {
      if (await konfirmasi('Batalkan permohonan?', 'Slot Anda akan dilepaskan untuk pemohon lain. Tindakan ini tidak dapat dibatalkan dari aplikasi.', 'Ya, batalkan'))
        jalankan(e.currentTarget, 'janji.batalPublik', {}, 'Permohonan dibatalkan.');
    };
    if ($('#a-jadwal-ulang')) $('#a-jadwal-ulang').onclick = () => {
      let tanggal = '', jamMulai = '';
      $('#wadah-aksi-status').innerHTML = `<div class="kartu" style="padding:18px;margin-top:18px"><b>Pilih jadwal baru</b>
        <div class="tanggal-deret" id="u-tanggal" style="margin-top:12px">${tanggalPilihan().map(x => `<button type="button" class="tgl" data-tgl="${x.iso}" aria-pressed="false"><small>${x.hari}</small><b>${x.tgl}</b><span>${x.bln}</span></button>`).join('')}</div>
        <div id="u-slot"><p class="catatan">Pilih tanggal dulu.</p></div>
        <button class="btn btn-hijau" id="u-kirim" style="margin-top:16px">Kirim jadwal baru</button></div>`;
      $$('#u-tanggal .tgl').forEach(b => b.onclick = () => { $$('#u-tanggal .tgl').forEach(x => x.setAttribute('aria-pressed','false'));
        b.setAttribute('aria-pressed','true'); tanggal = b.dataset.tgl; jamMulai = '';
        ambilSlot(d.cara, tanggal, $('#u-slot'), j => { jamMulai = j; }); });
      $('#u-kirim').onclick = e => { if (!tanggal || !jamMulai) return toast('Pilih tanggal dan jam baru dulu.', true);
        jalankan(e.currentTarget, 'janji.jadwalUlangPublik', { tanggal, jamMulai }, 'Jadwal baru diajukan; menunggu konfirmasi petugas.'); };
    };
  };
  $('#form-status').onsubmit = async e => {
    e.preventDefault();
    kredensial = { kode: $('#s-kode').value.trim().toUpperCase(), empatDigit: $('#s-digit').value.trim() };
    $('#status-galat').innerHTML = '';
    try { tampil(await sibuk($('#s-kirim'), () => API.panggil('janji.status', kredensial))); }
    catch (err) { $('#status-galat').innerHTML = galatKotak(err, false); }
  };
}

/* ---------- Template publik ---------- */
async function layarTemplate() {
  if (!aktifNilai(set_('SAKLAR_TEMPLATE','1'))) {
    $('#app').innerHTML = kerangkaPublik('template', judulLayar('Template Dokumen','Perpustakaan Template')
      + kosongKotak('Template sedang tidak dibuka', 'Petugas belum mengaktifkan perpustakaan template.'));
    return;
  }
  const d = await API.panggil('publik.templateList', {});
  const kategori = d.kategori || [], semua = d.template || [];
  const namaKat = id => (kategori.find(k => k.KategoriID === id) || {}).Nama || '';
  $('#app').innerHTML = kerangkaPublik('template', `
    ${judulLayar('Template Dokumen','Perpustakaan Template','Cari berdasarkan kebutuhan, saring per kategori, lalu unduh berkas aktif. Unduhan tidak meminta nama atau nomor WhatsApp.')}
    <div class="alat-cari"><div class="kotak-cari">${ikon('cari')}<input id="t-cari" type="search" placeholder="Cari judul, kata kunci, atau keterangan…" aria-label="Cari template"></div>
      <div class="field" style="margin:0"><label for="t-urut" class="kecil">Urutan</label>
      <select id="t-urut" style="min-height:46px"><option value="unggulan">Unggulan</option><option value="terbaru">Terbaru</option><option value="nama">Nama</option></select></div></div>
    <div class="saringan" id="t-saringan"><button aria-pressed="true" data-kat="">Semua</button>
      ${kategori.map(k => `<button aria-pressed="false" data-kat="${esc(k.KategoriID)}">${esc(k.Nama)}</button>`).join('')}</div>
    <div id="t-hasil"></div>`);
  let kat = '';
  const render = () => {
    const q = $('#t-cari').value.trim().toLowerCase(), urut = $('#t-urut').value;
    let items = semua.filter(t => (!kat || t.KategoriID === kat)
      && (!q || [t.Judul,t.KataKunci,t.Keterangan,namaKat(t.KategoriID)].join(' ').toLowerCase().includes(q)));
    items.sort((a,b) => urut === 'nama' ? String(a.Judul).localeCompare(String(b.Judul))
      : urut === 'terbaru' ? String(b.DiperbaruiPada||'').localeCompare(String(a.DiperbaruiPada||''))
      : (aktifNilai(b.Unggulan) - aktifNilai(a.Unggulan)) || String(a.Judul).localeCompare(String(b.Judul)));
    $('#t-hasil').innerHTML = items.length ? `<div class="template-kisi">${items.map(t => `
      <article class="kartu kartu-template"><div class="atas"><span class="format">${esc(t.Format || 'BERKAS')}</span>
        ${aktifNilai(t.Unggulan) ? '<span class="status-pil st-menunggu">Unggulan</span>' : ''}</div>
        <h3>${esc(t.Judul)}</h3><p>${esc(t.Keterangan || '')}</p>
        <div class="meta">${esc([namaKat(t.KategoriID), ukuranTampil(t.UkuranByte), t.Versi ? 'versi ' + t.Versi : '', t.DiperbaruiPada ? 'diperbarui ' + waktuTampil(t.DiperbaruiPada) : ''].filter(Boolean).join(' · '))}</div>
        <button class="btn btn-hijau" data-unduh="${esc(t.TemplateID)}">${ikon('unduh')}Unduh</button></article>`).join('')}</div>`
      : kosongKotak(semua.length ? 'Tidak ada yang cocok' : 'Belum ada template',
          semua.length ? 'Coba kata kunci atau kategori lain.' : 'Petugas belum menerbitkan template dokumen. Silakan berkonsultasi untuk kebutuhan dokumen Anda.');
    $$('[data-unduh]').forEach(b => b.onclick = async () => {
      try { const h = await sibuk(b, () => API.panggil('publik.templateUnduh', { templateId: b.dataset.unduh }));
        if (!h.url) throw new Error('Tautan unduhan tidak diberikan server.');
        const a = document.createElement('a'); a.href = h.url; a.target = '_blank'; a.rel = 'noopener';
        if (h.namaBerkas) a.download = h.namaBerkas; document.body.appendChild(a); a.click(); a.remove();
      } catch (e) { toast(e.message, true); }
    });
  };
  $('#t-cari').oninput = render; $('#t-urut').onchange = render;
  $$('#t-saringan button').forEach(b => b.onclick = () => { $$('#t-saringan button').forEach(x => x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true'); kat = b.dataset.kat; render(); });
  render();
}

/* ---------- Informasi & Lainnya ---------- */
async function layarInformasi() {
  const d = await API.panggil('publik.konten', {});
  const konten = (d.konten || []).slice().sort((a,b) => (+a.Urutan||0) - (+b.Urutan||0));
  const struktur = (d.struktur || []).slice().sort((a,b) => (+a.Urutan||0) - (+b.Urutan||0));
  const profil = (d.profil || []).slice().sort((a,b) => (+a.Urutan||0) - (+b.Urutan||0));
  $('#app').innerHTML = kerangkaPublik('informasi', `
    ${judulLayar('Informasi','Informasi POSBAKUM','Sejarah, prodeo dan pro bono, pertanyaan umum, struktur, petugas, kontak, dan privasi — sebagai teks yang terbaca di ponsel.')}
    ${konten.length ? konten.map(k => `<section class="seksi"><h2>${esc(k.Judul)}</h2>
      ${k.Ringkasan ? `<p class="antar">${esc(k.Ringkasan)}</p>` : ''}
      <div class="kartu panel-info" style="margin-top:16px"><p class="teks-isi" style="margin-top:0">${esc(k.Isi || '')}</p></div></section>`).join('')
      : kosongKotak('Konten belum diterbitkan', 'Admin belum mengisi sejarah, prodeo/pro bono, dan privasi dari dashboard.')}
    <section class="seksi"><h2>Pertanyaan yang Sering Diajukan</h2>
      <div class="alat-cari"><div class="kotak-cari">${ikon('cari')}<input id="f-cari" type="search" placeholder="Cari pertanyaan…" aria-label="Cari FAQ"></div></div>
      <div id="f-hasil"></div></section>
    ${struktur.length ? `<section class="seksi"><h2>Struktur Organisasi</h2><div class="struktur" style="margin-top:18px">
      ${struktur.map(s => `<div class="jabatan"><div class="inisial">${esc(String(s.Jabatan||'?').trim().charAt(0))}</div>
        <b>${esc(s.Jabatan)}</b><span>${esc([s.NamaTampil, s.Kelompok].filter(Boolean).join(' · '))}</span></div>`).join('')}</div></section>` : ''}
    ${profil.length ? `<section class="seksi"><h2>Petugas POSBAKUM</h2><div class="template-kisi">
      ${profil.map(p => `<article class="kartu kartu-template">${p.FotoUrl ? `<img src="${esc(p.FotoUrl)}" alt="Foto ${esc(p.NamaTampil||'petugas')}" loading="lazy" style="width:72px;height:72px;object-fit:cover;border-radius:4px;border:1px solid var(--garis-hijau)">` : `<div class="inisial" style="width:44px;height:44px;background:var(--hijau-muda);border:1px solid var(--garis-hijau);color:var(--hijau);display:grid;place-items:center;font-weight:800">${esc(String(p.NamaTampil||'?').trim().charAt(0))}</div>`}
        <h3>${esc(p.NamaTampil)}</h3><p><b>${esc(p.Jabatan || '')}</b>${p.KeteranganTampil ? '<br>' + esc(p.KeteranganTampil) : ''}</p></article>`).join('')}</div></section>` : ''}
    ${blokKontak()}`);
  const faq = d.faq || [];
  const renderFaq = () => {
    const q = $('#f-cari').value.trim().toLowerCase();
    const items = faq.filter(f => !q || [f.Pertanyaan,f.Jawaban,f.Kategori].join(' ').toLowerCase().includes(q));
    $('#f-hasil').innerHTML = items.length
      ? `<div class="faq" style="margin-top:14px">${items.map(f => `<details><summary>${esc(f.Pertanyaan)}</summary><p class="teks-isi">${f.Kategori ? '<b>' + esc(f.Kategori) + '</b><br>' : ''}${esc(f.Jawaban)}</p></details>`).join('')}</div>`
      : kosongKotak(faq.length ? 'Tidak ada yang cocok' : 'FAQ belum diisi', faq.length ? 'Coba kata lain.' : 'Admin belum menerbitkan pertanyaan umum.');
  };
  $('#f-cari').oninput = renderFaq; renderFaq();
}
function layarLainnya() {
  const menu = [['layanan','Layanan','Tiga layanan, jam, syarat, dan alur','timbangan'],
    ['informasi','Informasi POSBAKUM','Sejarah, FAQ, struktur, petugas, privasi','info'],
    ['status','Cek Status','Status permohonan dengan kode Anda','status'],
    [S.pengguna ? 'staf-dashboard' : 'login', S.pengguna ? 'Dashboard Petugas' : 'Login Petugas', 'Khusus petugas dan admin POSBAKUM','kunci']];
  $('#app').innerHTML = kerangkaPublik('lainnya', `
    ${judulLayar('Lainnya','Menu Lainnya')}
    <div class="menu-daftar">${menu.map(([k,j,t,i]) => `<a href="#${k}">${ikon(i)}<span><b>${j}</b><span>${t}</span></span><span class="panah">${ikon('panah')}</span></a>`).join('')}</div>
    ${waSiap() ? `<div style="margin-top:18px">${tombolWA('btn-hijau')}</div>` : ''}
    <div style="margin-top:14px"><button class="btn btn-garis" id="btn-pasang2" hidden>Pasang Aplikasi di Ponsel</button>
    <p class="catatan" style="margin-top:10px">Bila tombol pasang tidak tampil, gunakan menu browser lalu pilih “Tambahkan ke layar utama”.</p></div>
    ${blokKontak()}`);
  const b = $('#btn-pasang2');
  if (S.promptPasang) { b.hidden = false; b.onclick = async () => { S.promptPasang.prompt(); await S.promptPasang.userChoice; S.promptPasang = null; b.hidden = true; }; }
}

/* ---------- Ruang staf ---------- */
const MENU_STAF = [
  ['dashboard','Ringkasan','kisi','SEMUA'], ['janji','Janji Temu','kalender','SEMUA'],
  ['jadwal','Jadwal & Libur','jam','SEMUA'], ['template','Template','dokumen','SEMUA'],
  ['kategori','Kategori','buku','ADMIN'], ['konten','Konten & FAQ','info','ADMIN'],
  ['profil','Profil & Struktur','orang','ADMIN'], ['crm','CRM Kontak','orang','SEMUA'],
  ['statistik','Statistik','grafik','SEMUA'], ['notifikasi','Notifikasi WA','lonceng','ADMIN'],
  ['pengguna','Pengguna','kunci','ADMIN'], ['pengaturan','Pengaturan','atur','ADMIN'],
  ['migrasi','Migrasi Data','segar','ADMIN'], ['audit','Audit','status','ADMIN'],
  ['akun','Akun Saya','orang','SEMUA']];
const admin_ = () => S.pengguna && String(S.pengguna.peran).toUpperCase() === 'ADMIN';
function kerangkaStaf(aktif, judul, antar, isi, aksiHtml) {
  const badge = (+(S.badge.menunggu||0)) + (+(S.badge.jadwalBaru||0));
  return `<div class="dash">
    <aside class="sisi">
      <div class="sisi-kop"><div class="lembaga">${esc(set_('NAMA_LEMBAGA','Pengadilan Tata Usaha Negara Palembang'))}</div>
        <div class="nama">${esc(set_('NAMA_APLIKASI','SIPANKUM'))}</div><div class="unit">Ruang Petugas POSBAKUM</div></div>
      <div class="pengguna-kotak"><b>${esc(S.pengguna.nama || S.pengguna.username)}</b>${esc(S.pengguna.peran)} · ${esc(S.pengguna.username)}</div>
      <nav aria-label="Menu petugas">${MENU_STAF.filter(m => m[3] === 'SEMUA' || admin_()).map(([k,l,i]) =>
        `<a href="#staf-${k}" class="${aktif===k?'aktif':''}">${ikon(i)}${l}${k==='janji' && badge ? `<span class="badge">${badge}</span>` : ''}</a>`).join('')}
      </nav>
      <div class="keluar"><a href="#beranda">${ikon('rumah')}Kembali ke situs publik</a>
      <a href="#" id="btn-keluar">${ikon('keluar')}Keluar</a></div>
    </aside>
    <div class="dash-isi">
      <div class="dash-kepala"><div><p class="remah">Administrasi Pelayanan</p><h1>${esc(judul)}</h1>
        ${antar ? `<p>${esc(antar)}</p>` : ''}</div>
        <div class="kanan"><span class="ms">${API.ms()!=null ? API.ms() + ' ms' : ''}${API.versiServer() ? ' · server v' + esc(API.versiServer()) : ''}</span>${aksiHtml || ''}</div></div>
      ${isi}
    </div></div>`;
}
function pasangKeluar() {
  const b = $('#btn-keluar'); if (!b) return;
  b.onclick = async e => { e.preventDefault();
    try { await API.panggil('auth.logout', {}); } catch (err) { /* sesi lokal tetap dibuang */ }
    API.setToken(''); API.hapusCacheSesi(); S.pengguna = null; S.badge = {}; location.hash = '#beranda'; };
}
function layarLogin() {
  $('#app').innerHTML = kerangkaPublik('login', `
    <form class="kartu login-kotak" id="form-login">
      <p class="remah">Ruang Petugas</p><h1 style="font-size:26px;color:var(--hijau-tua)">Login Petugas POSBAKUM</h1>
      <p class="catatan" style="margin:10px 0 22px">Khusus petugas dan admin. Masyarakat tidak memerlukan akun.</p>
      <div class="field"><label for="l-user">Nama pengguna</label><input id="l-user" autocomplete="username" required></div>
      <div class="field"><label for="l-sandi">Kata sandi</label><input id="l-sandi" type="password" autocomplete="current-password" required></div>
      <div id="login-galat"></div>
      <button class="btn btn-hijau" id="l-kirim" style="width:100%">${ikon('kunci')}Masuk</button>
    </form>`);
  $('#form-login').onsubmit = async e => {
    e.preventDefault(); $('#login-galat').innerHTML = '';
    try {
      // Turbo2: login + auth.boot + dash.data dalam 1 panggilan lewat _sesudah.
      const d = await sibuk($('#l-kirim'), () => API.panggil('auth.login',
        { username: $('#l-user').value.trim(), sandi: $('#l-sandi').value },
        { sesudah: [['auth.boot', {}], ['dash.data', {}]] }));
      API.setToken(d.token); S.pengguna = d.pengguna;
      const b = API.dariCache('auth.boot', {}) || await API.panggil('auth.boot', {}).catch(() => null);
      if (b) { S.pengguna = b.pengguna || S.pengguna; S.badge = b.badge || {}; }
      location.hash = '#staf-dashboard';
    } catch (err) { $('#login-galat').innerHTML = galatKotak(err, false); }
  };
}

/* Formulir terstruktur umum: fields [{k,label,jenis,opsi:[[v,l]],penuh,wajib,bantu}] */
function fieldHtml(f, nilai) {
  const v = nilai == null ? '' : nilai, id = 'f-' + f.k;
  if (f.jenis === 'saklar') return `<div class="field ${f.penuh?'lebar-penuh':''}"><label class="saklar"><input type="checkbox" id="${id}" ${aktifNilai(v)?'checked':''}>${esc(f.label)}</label></div>`;
  const kontrol = f.jenis === 'textarea' ? `<textarea id="${id}" ${f.wajib?'required':''}>${esc(v)}</textarea>`
    : f.jenis === 'select' ? `<select id="${id}">${(f.opsi||[]).map(([ov,ol]) => `<option value="${esc(ov)}" ${String(ov)===String(v)?'selected':''}>${esc(ol)}</option>`).join('')}</select>`
    : `<input id="${id}" type="${f.jenis||'text'}" value="${esc(v)}" ${f.wajib?'required':''} ${f.langkah?`step="${f.langkah}"`:''}>`;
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
function formModal(judul, fields, asli, simpan, ekstraHtml) {
  modal(judul, `<form id="form-modal">${fields.map(f => fieldHtml(f, (asli||{})[f.k])).join('')}${ekstraHtml || ''}
    <div id="modal-galat"></div>
    <div class="aksi"><button class="btn btn-hijau" id="m-simpan">Simpan</button>
    <button type="button" class="btn btn-garis" data-aksi="tutup-modal">Batal</button></div></form>`);
  $('#form-modal').onsubmit = async e => {
    e.preventDefault();
    try { await sibuk($('#m-simpan'), () => simpan(bacaForm(fields, asli))); tutupModal(); toast('Tersimpan di server.'); rute(); }
    catch (err) { $('#modal-galat').innerHTML = galatKotak(err, false); }
  };
}
/* Panel daftar + tambah/ubah yang benar-benar memanggil API lewat cfg.simpan */
function panelCrud(cfg) {
  const id = cfg.id;
  return `<section class="kartu panel" style="margin-top:16px">
    <div class="panel-kepala"><h2>${esc(cfg.judul)}</h2>
      ${cfg.tambah === false ? '' : `<button class="btn btn-hijau btn-kecil kanan-auto" data-tambah="${id}">${ikon('tambah')}Tambah</button>`}</div>
    ${cfg.catatan ? `<p class="catatan">${esc(cfg.catatan)}</p>` : ''}
    ${cfg.items.length ? `<div class="tabel-gulir"><table><thead><tr>${cfg.kolom.map(k => `<th>${esc(k[1])}</th>`).join('')}<th>Tindakan</th></tr></thead>
      <tbody>${cfg.items.map((r,i) => `<tr>${cfg.kolom.map(k => `<td>${k[2] ? k[2](r) : esc(r[k[0]] == null || r[k[0]] === '' ? '—' : r[k[0]])}</td>`).join('')}
        <td><div class="deret" style="flex-wrap:nowrap">
        ${cfg.ubah === false ? '' : `<button class="btn btn-garis btn-kecil" data-ubah="${id}:${i}">Ubah</button>`}
        ${(cfg.aksi || []).map((a,j) => `<button class="btn ${a.merah?'btn-merah':'btn-garis'} btn-kecil" data-aksi-baris="${id}:${j}:${i}">${esc(a.label)}</button>`).join('')}
        </div></td></tr>`).join('')}</tbody></table></div>`
      : `<p class="catatan">Belum ada data. ${cfg.tambah === false ? '' : 'Gunakan tombol Tambah.'}</p>`}
  </section>`;
}
function pasangCrud(daftarCfg) {
  daftarCfg.forEach(cfg => {
    const t = $(`[data-tambah="${cfg.id}"]`);
    if (t) t.onclick = () => formModal('Tambah ' + cfg.judul, cfg.fields, cfg.bawaan || {}, d => cfg.simpan(d, null));
    $$(`[data-ubah^="${cfg.id}:"]`).forEach(b => b.onclick = () => {
      const r = cfg.items[+b.dataset.ubah.split(':')[1]];
      formModal('Ubah ' + cfg.judul, cfg.fields, r, d => cfg.simpan(d, r));
    });
    $$(`[data-aksi-baris^="${cfg.id}:"]`).forEach(b => b.onclick = () => {
      const [, j, i] = b.dataset.aksiBaris.split(':'); cfg.aksi[+j].jalan(cfg.items[+i], b);
    });
  });
}
const OPSI_STATUS_AKTIF = [['AKTIF','Aktif'],['NONAKTIF','Nonaktif']];
const OPSI_STATUS_DRAF = [['AKTIF','Aktif (publik)'],['DRAF','Draf (belum publik)'],['NONAKTIF','Nonaktif']];

async function stafDashboard() {
  const d = await API.panggil('dash.data', {});
  const k = d.kpi || {};
  S.badge = { menunggu: k.menunggu || 0, jadwalBaru: k.jadwalBaru || 0 }; // badge menu ikut data terbaru
  $('#app').innerHTML = kerangkaStaf('dashboard','Dashboard Petugas POSBAKUM','Antrean janji temu dan kapasitas hari ini.', `
    <div class="kpi">
      <div class="kartu sorot"><div class="label">Menunggu konfirmasi</div><div class="nilai">${esc(k.menunggu ?? 0)}</div><div class="ket">Tinjau yang terdekat dulu</div></div>
      <div class="kartu"><div class="label">Janji hari ini</div><div class="nilai">${esc(k.hariIni ?? 0)}</div><div class="ket">Tatap muka dan online</div></div>
      <div class="kartu"><div class="label">Jadwal baru diajukan</div><div class="nilai">${esc(k.jadwalBaru ?? 0)}</div><div class="ket">Menunggu tanggapan</div></div>
      <div class="kartu"><div class="label">Tujuh hari ke depan</div><div class="nilai">${esc(k.tujuhHari ?? 0)}</div><div class="ket">Permohonan aktif</div></div>
    </div>
    <div class="dash-kisi">
      <section class="kartu panel"><div class="panel-kepala"><h2>Janji Terdekat</h2>
        <a class="btn btn-garis btn-kecil kanan-auto" href="#staf-janji">Semua janji</a></div>
        ${(d.janjiTerdekat||[]).length ? `<div class="tabel-gulir"><table><thead><tr><th>Kode</th><th>Pemohon</th><th>Waktu</th><th>Cara</th><th>Status</th><th></th></tr></thead>
          <tbody>${d.janjiTerdekat.map(j => `<tr><td class="kode">${esc(j.Kode)}</td><td><b>${esc(j.Nama)}</b></td>
            <td class="angka">${tglPendek(j.Tanggal)}<br>${jamTampil(j.JamMulai)} WIB</td><td>${esc(CARA[j.Cara]||j.Cara)}</td>
            <td>${pilStatus(j.Status)}</td><td><button class="btn btn-garis btn-kecil" data-detail="${esc(j.JanjiID)}">Tinjau</button></td></tr>`).join('')}</tbody></table></div>`
          : '<p class="catatan">Belum ada janji mendatang.</p>'}
        <p class="catatan">Nomor WhatsApp dan ringkasan kebutuhan hanya terlihat pada detail, tidak pernah ke publik.</p></section>
      <section class="kartu panel"><div class="panel-kepala"><h2>Kapasitas Hari Ini</h2></div>
        ${(d.kapasitasHariIni||[]).length ? `<div class="slot-hari">${d.kapasitasHariIni.map(s => `
          <div class="baris"><span><b>${jamTampil(s.jamMulai)}</b><br><span class="kecil">${esc(CARA[s.cara]||s.cara||'')}</span></span>
          <span class="rel"><i class="${s.sisa<=0?'penuh':''}" style="width:${s.kapasitas ? Math.min(100, Math.round(s.terisi/s.kapasitas*100)) : 0}%"></i></span>
          <span>${esc(s.terisi)} dari ${esc(s.kapasitas)}</span></div>`).join('')}</div>`
          : '<p class="catatan">Tidak ada slot layanan hari ini.</p>'}
        ${!waSiap() || !set_('SYARAT_LAYANAN') ? `<div class="belum-siap">${ikon('info')}<span>${[!waSiap()?'Nomor WhatsApp layanan':null, !set_('SYARAT_LAYANAN')?'syarat layanan':null, !set_('KONTAK_ALAMAT')?'kontak':null].filter(Boolean).join(', ')} belum diisi. Bagian publiknya tetap nonaktif/tersembunyi sampai dikonfirmasi dan diisi admin.</span></div>` : ''}
      </section>
    </div>`, '<button class="btn btn-hijau" id="btn-manual">Catat janji manual</button>');
  pasangKeluar(); pasangDetailJanji();
  $('#btn-manual').onclick = formJanjiManual;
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
  const transisi = Object.keys(STATUS).filter(s => s !== j.Status);
  modal('Janji ' + (j.Kode || ''), `
    <div class="deret">${pilStatus(j.Status)}<span class="kecil">Sumber: ${esc(j.Sumber || '—')}</span></div>
    <dl class="rincian" style="margin-top:12px">
      <dt>Nama</dt><dd>${esc(j.Nama)}</dd><dt>Nomor WhatsApp</dt><dd>${esc(j.NoWA)}</dd>
      <dt>Cara</dt><dd>${esc(CARA[j.Cara]||j.Cara)}</dd>
      <dt>Kategori</dt><dd>${esc(((S.boot.kategoriKebutuhan||[]).find(k => k.KategoriID===j.KategoriID)||{}).Nama || j.KategoriID || '—')}</dd>
      <dt>Waktu</dt><dd>${tglTampil(j.Tanggal)}, ${jamTampil(j.JamMulai)}–${jamTampil(j.JamSelesai)} WIB</dd>
      ${j.UsulanTanggal ? `<dt>Usulan</dt><dd>${tglTampil(j.UsulanTanggal)}, ${jamTampil(j.UsulanJamMulai)}–${jamTampil(j.UsulanJamSelesai)} WIB</dd>` : ''}
      <dt>Ringkasan</dt><dd>${esc(j.Ringkasan || '—')}</dd>
      <dt>Pesan publik</dt><dd>${esc(j.PesanPublik || '—')}</dd>
      <dt>Catatan internal</dt><dd>${esc(j.CatatanInternal || '—')}</dd>
      <dt>Dibuat</dt><dd>${waktuTampil(j.DibuatPada)}</dd>
    </dl>
    ${(d.riwayat||[]).length ? `<h3 style="margin:20px 0 8px">Riwayat</h3><ol class="garis-waktu">
      ${d.riwayat.map(r => `<li class="beres"><span class="simpul">${ikon('centang')}</span><div>
        <b>${esc((STATUS[r.StatusBaru]||[r.StatusBaru||'—'])[0])}</b>
        <span>${waktuTampil(r.DibuatPada)} · ${esc(r.PelakuJenis||'')}${r.PesanPublik ? ' — ' + esc(r.PesanPublik) : ''}</span></div></li>`).join('')}</ol>` : ''}
    <h3 style="margin:20px 0 12px">Tindakan</h3>
    <div class="field"><label for="d-status">Ubah status (server memeriksa transisi yang sah)</label>
      <select id="d-status">${transisi.map(s => `<option value="${s}">${STATUS[s][0]}</option>`).join('')}</select></div>
    <div class="field"><label for="d-pesan">Pesan publik untuk pemohon</label><textarea id="d-pesan"></textarea>
      <p class="bantu">Wajib sopan untuk pembatalan petugas / tidak dapat dilayani. Tanpa penilaian sensitif.</p></div>
    <div class="field"><label for="d-catatan">Catatan internal (tidak pernah ke publik)</label><textarea id="d-catatan">${esc(j.CatatanInternal||'')}</textarea></div>
    ${admin_() ? '<div class="field"><label for="d-koreksi">Alasan koreksi admin (bila membuka status akhir)</label><input id="d-koreksi"></div>' : ''}
    <div id="d-galat"></div>
    <div class="aksi"><button class="btn btn-hijau" id="d-simpan-status">Simpan status</button>
      <button class="btn btn-garis" id="d-usul">Usulkan jadwal baru…</button>
      <button class="btn btn-garis" data-aksi="tutup-modal">Tutup</button></div>
    <div id="d-wadah-usul"></div>`);
  $('#d-simpan-status').onclick = async e => {
    try { await sibuk(e.currentTarget, () => API.panggil('janji.ubahStatus', { janjiId, status: $('#d-status').value,
      pesanPublik: $('#d-pesan').value.trim(), catatanInternal: $('#d-catatan').value.trim(),
      alasanKoreksi: $('#d-koreksi') ? $('#d-koreksi').value.trim() : '' }));
      tutupModal(); toast('Status janji diperbarui.'); rute();
    } catch (err) { $('#d-galat').innerHTML = galatKotak(err, false); }
  };
  $('#d-usul').onclick = () => {
    $('#d-wadah-usul').innerHTML = `<div class="kartu" style="padding:18px;margin-top:16px"><b>Usulan jadwal baru</b>
      <p class="catatan" style="margin:6px 0 12px">Slot usulan ditahan server sampai pemohon menerima atau menolaknya.</p>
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
async function stafJanji() {
  const F = stafJanji._f || (stafJanji._f = { q:'', status:'', cara:'', tanggalDari:'', tanggalSampai:'', kategoriId:'', halaman:1, perHalaman:20 });
  const d = await API.panggil('janji.list', F);
  const totalHal = Math.max(1, Math.ceil((d.total||0) / (d.perHalaman || F.perHalaman)));
  $('#app').innerHTML = kerangkaStaf('janji','Janji Temu','Antrean kerja petugas. Detail memuat nomor WhatsApp dan catatan internal.', `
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
        <tbody>${d.items.map(j => `<tr><td class="kode">${esc(j.Kode)}</td><td><b>${esc(j.Nama)}</b></td>
          <td class="angka">${tglPendek(j.Tanggal)}<br>${jamTampil(j.JamMulai)} WIB</td><td>${esc(CARA[j.Cara]||j.Cara)}</td>
          <td>${pilStatus(j.Status)}</td><td><button class="btn btn-garis btn-kecil" data-detail="${esc(j.JanjiID)}">Detail</button></td></tr>`).join('')}</tbody></table></div>`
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

async function stafJadwal() {
  const d = await API.panggil('jadwal.list', {});
  const aturan = { id:'aturan', judul:'Aturan Jadwal Mingguan', items:d.aturan || [],
    catatan: admin_() ? 'Hari 1=Senin sampai 7=Minggu. Slot dibentuk server dari aturan ini.' : 'Aturan mingguan hanya diubah admin; petugas mengelola libur/pengecualian.',
    tambah: admin_(), ubah: admin_(),
    kolom: [['Cara','Cara',r=>esc(CARA[r.Cara]||r.Cara)],['Hari','Hari',r=>esc(HARI[+r.Hari]||r.Hari)],
      ['JamMulai','Jam',r=>jamTampil(r.JamMulai)+'–'+jamTampil(r.JamSelesai)],['DurasiMenit','Durasi (mnt)'],
      ['JedaMenit','Jeda'],['Kapasitas','Kapasitas'],['Status','Status']],
    fields: [ {k:'Cara',label:'Cara layanan',jenis:'select',opsi:Object.entries(CARA)},
      {k:'Hari',label:'Hari',jenis:'select',opsi:HARI.slice(1).map((h,i)=>[String(i+1),h])},
      {k:'JamMulai',label:'Jam mulai',jenis:'time',wajib:true},{k:'JamSelesai',label:'Jam selesai',jenis:'time',wajib:true},
      {k:'DurasiMenit',label:'Durasi slot (menit)',jenis:'number',wajib:true},{k:'JedaMenit',label:'Jeda (menit)',jenis:'number'},
      {k:'Kapasitas',label:'Kapasitas per slot',jenis:'number',wajib:true},
      {k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_AKTIF} ],
    simpan: data => API.panggil('jadwal.simpanAturan', { data }) };
  const pengecualian = { id:'pengecualian', judul:'Hari Libur & Pengecualian', items:d.pengecualian || [],
    kolom: [['Tanggal','Tanggal',r=>tglTampil(r.Tanggal)],['Cara','Cara',r=>esc(r.Cara==='SEMUA'?'Semua':CARA[r.Cara]||r.Cara)],
      ['Jenis','Jenis'],['KeteranganPublik','Keterangan publik'],['Status','Status']],
    fields: [ {k:'Tanggal',label:'Tanggal',jenis:'date',wajib:true},
      {k:'Cara',label:'Cara',jenis:'select',opsi:[['SEMUA','Semua cara']].concat(Object.entries(CARA))},
      {k:'Jenis',label:'Jenis',jenis:'select',opsi:[['TUTUP','Tutup / libur'],['JAM_KHUSUS','Jam khusus'],['KAPASITAS_KHUSUS','Kapasitas khusus']]},
      {k:'JamMulai',label:'Jam mulai (bila jam khusus)',jenis:'time'},{k:'JamSelesai',label:'Jam selesai',jenis:'time'},
      {k:'Kapasitas',label:'Kapasitas (bila khusus)',jenis:'number'},
      {k:'KeteranganPublik',label:'Keterangan publik',jenis:'textarea'},
      {k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_AKTIF} ],
    simpan: data => API.panggil('jadwal.simpanPengecualian', { data }),
    aksi: [{ label:'Hapus', merah:true, jalan: async (r,b) => {
      if (!await konfirmasi('Hapus pengecualian?', tglTampil(r.Tanggal) + ' — ' + (r.KeteranganPublik || r.Jenis), 'Ya, hapus')) return;
      try { await API.panggil('jadwal.hapusPengecualian', { id: r.PengecualianID }); toast('Pengecualian dihapus.'); rute(); }
      catch (e) { toast(e.message, true); } } }] };
  $('#app').innerHTML = kerangkaStaf('jadwal','Jadwal & Hari Libur','Aturan mingguan membentuk slot; pengecualian menutup atau mengubah hari tertentu.',
    `<div class="isi-pad">${panelCrud(aturan)}${panelCrud(pengecualian)}</div>`);
  pasangKeluar(); pasangCrud([aturan, pengecualian]);
}
async function stafTemplate() {
  const d = await API.panggil('template.listStaf', {});
  const kategori = d.kategori || [];
  const namaKat = id => (kategori.find(k => k.KategoriID === id) || {}).Nama || id || '—';
  const cfg = { id:'template', judul:'Template Dokumen', items:d.template || [], tambah:false,
    catatan:'Hanya template AKTIF yang tampil publik. Berkas baru lewat tombol Unggah (PDF/DOCX/XLSX, maks 5 MB); mengganti berkas menaikkan versi di server.',
    kolom: [['Judul','Judul',r=>'<b>'+esc(r.Judul)+'</b>'],['KategoriID','Kategori',r=>esc(namaKat(r.KategoriID))],
      ['Format','Format'],['Versi','Versi'],['Status','Status'],['JumlahUnduh','Unduh'],
      ['DiperbaruiPada','Diperbarui',r=>waktuTampil(r.DiperbaruiPada)]],
    fields: [ {k:'Judul',label:'Judul',wajib:true},
      {k:'KategoriID',label:'Kategori',jenis:'select',opsi:kategori.map(k=>[k.KategoriID,k.Nama])},
      {k:'Keterangan',label:'Keterangan',jenis:'textarea'},{k:'KataKunci',label:'Kata kunci'},
      {k:'Unggulan',label:'Unggulan',jenis:'saklar'},
      {k:'Status',label:'Status',jenis:'select',opsi:[['AKTIF','Aktif (publik)'],['DRAF','Draf'],['ARSIP','Arsip']]} ],
    simpan: data => API.panggil('template.simpan', { data }),
    aksi: [{ label:'Ganti berkas', jalan: r => formUnggahTemplate(kategori, r) }] };
  $('#app').innerHTML = kerangkaStaf('template','Template Dokumen','Perpustakaan dokumen non-sensitif di Google Drive.',
    `<div class="isi-pad">${panelCrud(cfg)}</div>`, '<button class="btn btn-hijau" id="btn-unggah">Unggah template</button>');
  pasangKeluar(); pasangCrud([cfg]);
  $('#btn-unggah').onclick = () => formUnggahTemplate(kategori, null);
}
function formUnggahTemplate(kategori, lama) {
  modal(lama ? 'Ganti Berkas Template' : 'Unggah Template', `<form id="form-unggah">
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
  $('#form-unggah').onsubmit = async e => {
    e.preventDefault();
    const f = $('#u-berkas').files[0];
    const galat = m => { $('#modal-galat').innerHTML = galatKotak(new Error(m), false); };
    if (!f) return galat('Pilih berkas dulu.');
    if (!/\.(pdf|docx|xlsx)$/i.test(f.name)) return galat('Hanya PDF, DOCX, atau XLSX yang diterima.');
    if (f.size > 5 * 1024 * 1024) return galat('Berkas melebihi 5 MB.');
    try {
      const base64 = await new Promise((ok, no) => { const r = new FileReader();
        r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = no; r.readAsDataURL(f); });
      await sibuk($('#u-simpan'), () => API.panggil('template.unggah', {
        templateId: lama ? lama.TemplateID : '', judul: $('#f-judul').value.trim(),
        kategoriId: $('#f-kategoriId').value, keterangan: $('#f-keterangan').value.trim(),
        kataKunci: $('#f-kataKunci').value.trim(), namaBerkas: f.name,
        mime: f.type || 'application/octet-stream', base64,
        unggulan: nilaiSaklar(lama && lama.Unggulan, $('#f-unggulan').checked) }));
      tutupModal(); toast('Template terunggah ke server.'); rute();
    } catch (err) { galat(err.message); }
  };
}
async function stafKategori() {
  const d = await API.panggil('template.listStaf', {});
  const buat = (id, judul, jenis, items) => ({ id, judul, items,
    kolom: [['Nama','Nama',r=>'<b>'+esc(r.Nama)+'</b>'],['Keterangan','Keterangan'],['Urutan','Urutan'],['Status','Status']],
    fields: [ {k:'Nama',label:'Nama',wajib:true},{k:'Keterangan',label:'Keterangan',jenis:'textarea'},
      {k:'Urutan',label:'Urutan',jenis:'number'},{k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_AKTIF} ],
    simpan: data => API.panggil('kategori.simpan', { jenis, data }) });
  const kebutuhan = buat('kat-kebutuhan','Kategori Kebutuhan Janji','KEBUTUHAN', d.kategoriKebutuhan || []);
  kebutuhan.catatan = 'Semua kategori termasuk nonaktif (daftar staf). Yang nonaktif tidak tampil pada formulir publik.';
  const template = buat('kat-template','Kategori Template','TEMPLATE', d.kategori || []);
  $('#app').innerHTML = kerangkaStaf('kategori','Kategori','Kategori kebutuhan janji dan kategori template, tanpa edit kode.',
    `<div class="isi-pad">${panelCrud(kebutuhan)}${panelCrud(template)}</div>`);
  pasangKeluar(); pasangCrud([kebutuhan, template]);
}
async function stafKonten() {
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
  $('#app').innerHTML = kerangkaStaf('konten','Konten & FAQ','Isi halaman Informasi yang dapat diubah admin.',
    `<div class="isi-pad">${panelCrud(konten)}${panelCrud(faq)}</div>`);
  pasangKeluar(); pasangCrud([konten, faq]);
}
async function stafProfil() {
  const d = await API.panggil('profil.listStaf', {});
  const profil = { id:'profil', judul:'Profil Petugas Tampil', items:d.profil || [],
    catatan:'Profil tampil terpisah dari akun login. Nomor pribadi petugas tidak ditampilkan.',
    kolom: [['NamaTampil','Nama',r=>'<b>'+esc(r.NamaTampil)+'</b>'],['Jabatan','Jabatan'],['Kelompok','Kelompok'],['Urutan','Urutan'],['Status','Status']],
    fields: [ {k:'NamaTampil',label:'Nama tampil',wajib:true},{k:'Jabatan',label:'Jabatan'},
      {k:'Kelompok',label:'Kelompok'},{k:'KeteranganTampil',label:'Keterangan tampil',jenis:'textarea'},
      {k:'FotoDriveID',label:'ID foto Drive (bila diizinkan)'},{k:'Urutan',label:'Urutan',jenis:'number'},
      {k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_DRAF} ],
    simpan: data => API.panggil('profil.simpan', { jenis:'PROFIL', data }) };
  const struktur = { id:'struktur', judul:'Struktur Organisasi', items:d.struktur || [],
    kolom: [['Jabatan','Jabatan',r=>'<b>'+esc(r.Jabatan)+'</b>'],['NamaTampil','Nama'],['Kelompok','Kelompok'],['Urutan','Urutan'],['Status','Status']],
    fields: [ {k:'Jabatan',label:'Jabatan',wajib:true},{k:'NamaTampil',label:'Nama tampil'},
      {k:'IndukID',label:'ID jabatan induk (boleh kosong)'},{k:'Kelompok',label:'Kelompok'},
      {k:'Urutan',label:'Urutan',jenis:'number'},{k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_DRAF} ],
    simpan: data => API.panggil('profil.simpan', { jenis:'STRUKTUR', data }) };
  $('#app').innerHTML = kerangkaStaf('profil','Profil & Struktur','Teks responsif, bukan satu gambar besar.',
    `<div class="isi-pad">${panelCrud(profil)}${panelCrud(struktur)}</div>`);
  pasangKeluar(); pasangCrud([profil, struktur]);
}

async function stafCrm() {
  const F = stafCrm._f || (stafCrm._f = { q:'' });
  const d = await API.panggil('crm.list', { q: F.q });
  const cfg = { id:'crm', judul:'Kontak Layanan', items:d.items || [],
    catatan:'Kontak hanya untuk keperluan permohonan mereka. Tidak ada blast/pesan massal; opt-out dihormati.',
    kolom: [['Nama','Nama',r=>'<b>'+esc(r.Nama||'—')+'</b>'],['NoWA','WhatsApp'],['Email','Email'],
      ['Segmen','Segmen'],['Sumber','Sumber'],['Tag','Tag'],
      ['OptOut','Opt-out',r=>r.OptOut==='YA'?'<span class="status-pil st-menunggu">Opt-out</span>':'—'],
      ['StatusPromosi','Promosi',r=>r.StatusPromosi==='YA'?'Ya (persetujuan terpisah)':'Tidak'],
      ['TerakhirDihubungi','Terakhir dihubungi',r=>waktuTampil(r.TerakhirDihubungi)]],
    fields: [ {k:'Nama',label:'Nama',wajib:true},{k:'NoWA',label:'Nomor WhatsApp'},
      {k:'Email',label:'Email'},{k:'Segmen',label:'Segmen (mis. Pemohon janji)'},{k:'Tag',label:'Tag'},
      {k:'OptOut',label:'Opt-out (tidak mau dihubungi di luar permohonannya)',jenis:'select',opsi:[['TIDAK','Tidak'],['YA','Ya — opt-out']]},
      {k:'StatusPromosi',label:'Persetujuan promosi terpisah (janji bukan promosi; tidak ada blast v1)',jenis:'select',opsi:[['TIDAK','Tidak'],['YA','Ya, tercatat terpisah']]},
      {k:'Catatan',label:'Catatan operasional singkat (tanpa uraian perkara)',jenis:'textarea'} ],
    simpan: data => API.panggil('crm.simpan', { data }),
    aksi: [{ label:'Interaksi', jalan: r => interaksiCrm(r) }] };
  $('#app').innerHTML = kerangkaStaf('crm','CRM Kontak','Kontak dan riwayat interaksi layanan, tanpa blast.', `
    <div class="isi-pad"><form class="kartu" id="form-crm-cari" style="padding:16px;display:flex;gap:12px;flex-wrap:wrap">
      <div class="kotak-cari">${ikon('cari')}<input id="crm-q" type="search" placeholder="Cari nama atau nomor…" value="${esc(F.q)}"></div>
      <button class="btn btn-hijau">Cari</button></form>${panelCrud(cfg)}</div>`);
  pasangKeluar(); pasangCrud([cfg]);
  $('#form-crm-cari').onsubmit = e => { e.preventDefault(); F.q = $('#crm-q').value.trim(); rute(); };
}
async function interaksiCrm(kontak) {
  modal('Interaksi — ' + (kontak.Nama || ''), '<div class="memuat"><div class="spin"></div>Memuat…</div>');
  let d;
  try { d = await API.panggil('crm.interaksiList', { kontakId: kontak.KontakID }); }
  catch (e) { modal('Interaksi', galatKotak(e, false)); return; }
  modal('Interaksi — ' + (kontak.Nama || ''), `
    ${(d.items||[]).length ? `<ol class="garis-waktu">${d.items.map(i => `<li class="beres"><span class="simpul">${ikon('chat')}</span>
      <div><b>${esc([i.Kanal,i.Arah].filter(Boolean).join(' · ') || 'Interaksi')}</b><span>${waktuTampil(i.Tanggal)}${i.Oleh ? ' · ' + esc(i.Oleh) : ''}<br>${esc(i.Ringkasan || '')}</span></div></li>`).join('')}</ol>`
      : '<p class="catatan">Belum ada interaksi tercatat.</p>'}
    <form id="form-interaksi" style="margin-top:18px">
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
    } catch (err) { $('#modal-galat').innerHTML = galatKotak(err, false); }
  };
}
function normalisasiAgregat(x) {
  if (Array.isArray(x)) return x.map(r => [r.label || r.nama || r.kunci || r.Status || r.Cara || r.Kategori || '—', +(r.jumlah ?? r.total ?? r.Jumlah ?? 0)]);
  return Object.entries(x || {}).map(([k,v]) => [k, +(typeof v === 'object' ? (v.jumlah ?? v.total ?? 0) : v)]);
}
async function stafStatistik() {
  const kini = new Date(), iso = d => d.toISOString().slice(0,10);
  const F = stafStatistik._f || (stafStatistik._f = { dari: iso(new Date(kini - 29*864e5)), sampai: iso(kini) });
  const d = await API.panggil('statistik.data', F);
  const panel = (judul, data, labeler) => {
    const rows = normalisasiAgregat(data), maks = Math.max(1, ...rows.map(r => r[1]));
    return `<section class="kartu panel"><div class="panel-kepala"><h2>${esc(judul)}</h2></div><div class="panel-isi">
      ${rows.length ? rows.map(([k,v]) => `<div class="bar-stat"><span>${esc(labeler ? labeler(k) : k)}</span><b>${v}</b>
        <span class="rel"><i style="width:${Math.round(v/maks*100)}%"></i></span></div>`).join('') : '<p class="catatan">Belum ada data pada periode ini.</p>'}
    </div></section>`;
  };
  $('#app').innerHTML = kerangkaStaf('statistik','Statistik & Laporan','Agregat operasional. Ekspor CSV berisi data pemohon hanya admin dan teraudit.', `
    <div class="isi-pad">
      <form class="kartu" id="form-stat" style="padding:16px;display:flex;gap:12px;flex-wrap:wrap;align-items:end">
        <div class="field" style="margin:0"><label for="st-dari">Dari</label><input id="st-dari" type="date" value="${esc(F.dari)}"></div>
        <div class="field" style="margin:0"><label for="st-sampai">Sampai</label><input id="st-sampai" type="date" value="${esc(F.sampai)}"></div>
        <button class="btn btn-hijau">Tampilkan</button>
        ${admin_() ? `<div class="field" style="margin:0"><label for="st-status">Status CSV</label><select id="st-status"><option value="">Semua</option>
          ${Object.entries(STATUS).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></div>
          <button type="button" class="btn btn-garis" id="btn-csv">${ikon('unduh')}Ekspor CSV janji</button>` : ''}
      </form>
      <div class="kpi" style="margin:16px 0 0">
        <div class="kartu sorot"><div class="label">Total permohonan</div><div class="nilai">${esc(d.total ?? 0)}</div><div class="ket">${tglTampil(d.dari)} – ${tglTampil(d.sampai)}</div></div>
        <div class="kartu"><div class="label">Template terunduh</div><div class="nilai">${esc(d.templateUnduh ?? 0)}</div><div class="ket">Agregat, tanpa identitas</div></div>
        <div class="kartu"><div class="label">Klik konsultasi</div><div class="nilai">${esc(d.konsultasiKlik ?? 0)}</div><div class="ket">Agregat, tanpa identitas</div></div>
        <div class="kartu"><div class="label">Rata-rata konfirmasi</div><div class="nilai">${d.rataJamKonfirmasi == null ? '—' : esc(String(d.rataJamKonfirmasi).replace('.',',')) + ' j'}</div><div class="ket">Dari permohonan sampai konfirmasi</div></div>
      </div>
      <div class="stat-kisi">
        ${panel('Per Status', d.perStatus, k => (STATUS[k]||[k])[0])}
        ${panel('Per Cara Layanan', d.perCara, k => CARA[k] || k)}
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
    } catch (err) { toast(err.message, true); }
  };
}
async function stafNotifikasi() {
  const d = await API.panggil('notif.list', {});
  const cfg = { id:'notif', judul:'Antrean Notifikasi WhatsApp', items:d.items || [], tambah:false, ubah:false,
    catatan:'Janji tetap tersimpan bila gateway mati. Tujuan ditampilkan tersamar oleh server; saklar dan matriks pesan ada di Pengaturan.',
    kolom: [['Event','Kejadian'],['Tujuan','Tujuan'],['NamaPenerima','Penerima'],['Status','Status'],
      ['Percobaan','Percobaan'],['DibuatPada','Dibuat',r=>waktuTampil(r.DibuatPada)],
      ['DikirimPada','Dikirim',r=>waktuTampil(r.DikirimPada)],['Respon','Respons']],
    fields: [],
    aksi: [{ label:'Coba lagi', jalan: async (r,b) => {
      try { await sibuk(b, () => API.panggil('notif.cobaLagi', { antrianId: r.AntrianID })); toast('Diantrekan ulang.'); rute(); }
      catch (e) { toast(e.message, true); } } }] };
  $('#app').innerHTML = kerangkaStaf('notifikasi','Notifikasi WhatsApp','Antrean pengiriman di luar transaksi janji.',
    `<div class="isi-pad">${panelCrud(cfg)}</div>`);
  pasangKeluar(); pasangCrud([cfg]);
}
async function stafPengguna() {
  const d = await API.panggil('pengguna.list', {});
  const cfg = { id:'pengguna', judul:'Pengguna Staf', items:d.items || [],
    catatan:'Hash dan salt sandi tidak pernah dikirim ke browser. Isi sandi hanya untuk akun baru; reset lewat tombol Reset sandi.',
    kolom: [['Username','Nama pengguna',r=>'<b>'+esc(r.Username)+'</b>'],['Nama','Nama'],['Peran','Peran'],
      ['Status','Status'],['LoginTerakhir','Login terakhir',r=>waktuTampil(r.LoginTerakhir)]],
    fields: [ {k:'Username',label:'Nama pengguna',wajib:true},{k:'Nama',label:'Nama',wajib:true},
      {k:'Peran',label:'Peran',jenis:'select',opsi:[['PETUGAS','Petugas'],['ADMIN','Admin']]},
      {k:'Status',label:'Status',jenis:'select',opsi:OPSI_STATUS_AKTIF},
      {k:'_sandi',label:'Kata sandi (akun baru saja)',jenis:'password'} ],
    simpan: data => { const sandi = data._sandi || ''; delete data._sandi;
      return API.panggil('pengguna.simpan', { data, sandi }); },
    aksi: [{ label:'Reset sandi', jalan: r => {
      formModal('Reset Sandi — ' + (r.Username || ''), [{k:'sandiBaru',label:'Kata sandi baru',jenis:'password',wajib:true}], {},
        data => API.panggil('pengguna.resetSandi', { penggunaId: r.PenggunaID, sandiBaru: data.sandiBaru })); } }] };
  $('#app').innerHTML = kerangkaStaf('pengguna','Pengguna','Akun petugas dan admin, tanpa PIN bersama.',
    `<div class="isi-pad">${panelCrud(cfg)}</div>`);
  pasangKeluar(); pasangCrud([cfg]);
}

const GRUP_PENGATURAN = [
  ['Identitas & Beranda', [
    ['NAMA_APLIKASI','Nama aplikasi'],['NAMA_LEMBAGA','Nama lembaga'],['SLOGAN','Kepanjangan / slogan'],
    ['JUDUL_BERANDA','Judul beranda','penuh'],['DESKRIPSI_BERANDA','Deskripsi beranda','textarea'],
    ['LOGO_URL','URL lambang resmi (kosong = penanda S sementara)','penuh'],
    ['FOOTER_TEKS','Teks footer','textarea'],['ALUR_JSON','Alur layanan (JSON [{"judul":"…","teks":"…"}])','textarea']]],
  ['Saklar Fitur', [
    ['SAKLAR_JANJI_TATAP_MUKA','Janji tatap muka','saklar'],['SAKLAR_JANJI_ONLINE','Janji online','saklar'],
    ['SAKLAR_KONSULTASI','Konsultasi WhatsApp','saklar'],['SAKLAR_TEMPLATE','Perpustakaan template','saklar'],
    ['BATAS_HARI_PEMESANAN','Batas hari pemesanan ke depan','number'],
    ['BATAS_JAM_SEBELUM_SLOT','Batas jam sebelum slot (buat/batal/jadwal ulang)','number']]],
  ['Syarat & Petunjuk (hanya tampil bila diisi)', [
    ['SYARAT_LAYANAN','Syarat layanan','textarea'],['DOKUMEN_DIBAWA','Dokumen yang dibawa','textarea'],
    ['BIAYA_LAYANAN','Biaya layanan','textarea'],['PETUNJUK_TATAP_MUKA','Petunjuk tatap muka','textarea'],
    ['PETUNJUK_ONLINE','Petunjuk online','textarea'],
    ['TEKS_PERSETUJUAN','Teks persetujuan privasi','textarea'],['VERSI_PERSETUJUAN','Versi persetujuan']]],
  ['Kontak & WhatsApp', [
    ['WA_LAYANAN_NOMOR','Nomor WhatsApp layanan'],['WA_PESAN_PEMBUKA','Pesan pembuka WhatsApp','textarea'],
    ['KONTAK_ALAMAT','Alamat','textarea'],['KONTAK_TELEPON','Telepon'],['KONTAK_EMAIL','Email'],
    ['KONTAK_PETA_URL','URL peta','penuh']]]];
async function stafPengaturan() {
  const [d, matriks] = await Promise.all([API.panggil('pengaturan.get', {}), API.panggil('notif.matriks', {})]);
  const settings = d.settings || {};
  const dikenal = new Set(GRUP_PENGATURAN.flatMap(g => g[1].map(f => f[0])));
  const ekstra = Object.keys(settings).filter(k => !dikenal.has(k));
  const grup = ekstra.length ? GRUP_PENGATURAN.concat([['Pengaturan Lain dari Server', ekstra.map(k => [k, k])]]) : GRUP_PENGATURAN;
  const rahasia = (d.rahasia || {}).FONNTE_TOKEN || {};
  const fieldSet = ([k, label, jenis]) => fieldHtml(
    { k, label, jenis: jenis === 'penuh' ? 'text' : jenis, penuh: jenis === 'penuh' || jenis === 'textarea' }, settings[k]);
  $('#app').innerHTML = kerangkaStaf('pengaturan','Pengaturan','Teks dan nilai operasional diubah di sini, bukan di kode. Kosongkan syarat/kontak yang belum dikonfirmasi agar tidak tampil ke publik.', `
    <div class="isi-pad">
      <form id="form-pengaturan">
        ${grup.map(([judul, fields]) => `<section class="kartu panel grup-atur"><div class="panel-kepala"><h2>${esc(judul)}</h2></div>
          <div class="panel-isi">${fields.map(fieldSet).join('')}</div></section>`).join('')}
        <div id="pengaturan-galat"></div>
        <div class="deret" style="margin-top:18px"><button class="btn btn-hijau" id="p-simpan">Simpan pengaturan</button>
        <button type="button" class="btn btn-garis" id="btn-segar-cache">${ikon('segar')}Segarkan cache server</button>
        <span class="kecil">Segarkan sesudah edit langsung di Google Sheets.</span></div>
      </form>
      <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Rahasia Gateway WhatsApp</h2></div>
        <div class="panel-isi" style="display:block">
          <p class="catatan" style="margin:0 0 14px">Token Fonnte hanya disimpan di Script Properties backend dan tampil tersamar.
            Keadaan: <b>${rahasia.terisi ? 'terisi (' + esc(rahasia.tersamar || 'tersamar') + ')' : 'belum terisi'}</b>. Kosong = tidak berubah.</p>
          <form id="form-rahasia" class="deret">
            <div class="field" style="margin:0;flex:1;min-width:240px"><label for="r-fonnte">Token Fonnte baru</label>
              <input id="r-fonnte" type="password" autocomplete="off" placeholder="${rahasia.terisi ? esc(rahasia.tersamar || '••••••') : 'Belum terisi'}"></div>
            <button class="btn btn-hijau" id="r-simpan" style="align-self:end">Simpan token</button>
          </form><div id="rahasia-galat"></div>
        </div></section>
      <section class="kartu panel grup-atur"><div class="panel-kepala"><h2>Matriks Notifikasi WhatsApp</h2></div>
        <div class="panel-isi" style="display:block">
          <form id="form-matriks">
            <label class="saklar" style="margin-bottom:16px"><input type="checkbox" id="m-global" ${matriks.globalAktif ? 'checked' : ''}>Notifikasi WhatsApp aktif (saklar global)</label>
            ${(matriks.events || []).map((e,i) => `<div class="kartu" style="padding:16px;margin-bottom:12px">
              <label class="saklar"><input type="checkbox" data-ev-aktif="${i}" ${e.aktif ? 'checked' : ''}>${esc(e.label || e.key)} <span class="kode kecil">${esc(e.key)}</span></label>
              <div class="field" style="margin:12px 0 0"><label for="ev-pesan-${i}">Template pesan</label>
              <textarea id="ev-pesan-${i}">${esc(e.pesan || '')}</textarea>
              <p class="bantu">Tanpa ringkasan kebutuhan, catatan internal, atau data sensitif.</p></div></div>`).join('')}
            <div id="matriks-galat"></div>
            <button class="btn btn-hijau" id="m-simpan-matriks">Simpan matriks notifikasi</button>
          </form>
        </div></section>
    </div>`);
  pasangKeluar();
  $('#form-pengaturan').onsubmit = async e => {
    e.preventDefault();
    const baru = {};
    grup.forEach(([, fields]) => fields.forEach(([k, , jenis]) => {
      const el = $('#f-' + k); if (!el) return;
      baru[k] = jenis === 'saklar' ? nilaiSaklar(settings[k], el.checked) : el.value.trim();
    }));
    try { await sibuk($('#p-simpan'), () => API.panggil('pengaturan.simpan', { settings: baru }));
      toast('Pengaturan tersimpan di server.'); rute();
    } catch (err) { $('#pengaturan-galat').innerHTML = galatKotak(err, false); }
  };
  $('#btn-segar-cache').onclick = async e => {
    try { await sibuk(e.currentTarget, () => API.panggil('sistem.segarkanCache', {}));
      API.kosongkanCachePublik(); S.boot = await API.panggil('publik.boot', {}, { segar:true });
      toast('Cache server disegarkan.'); rute();
    } catch (err) { toast(err.message, true); }
  };
  $('#form-rahasia').onsubmit = async e => {
    e.preventDefault();
    const v = $('#r-fonnte').value.trim();
    if (!v) return toast('Token kosong berarti tidak berubah.', true);
    try { await sibuk($('#r-simpan'), () => API.panggil('rahasia.simpan', { rahasia: { FONNTE_TOKEN: v } }));
      toast('Token tersimpan tersamar di backend.'); rute();
    } catch (err) { $('#rahasia-galat').innerHTML = galatKotak(err, false); }
  };
  $('#form-matriks').onsubmit = async e => {
    e.preventDefault();
    const events = (matriks.events || []).map((ev,i) => ({ key: ev.key,
      aktif: $(`[data-ev-aktif="${i}"]`).checked, pesan: $('#ev-pesan-' + i).value }));
    try { await sibuk($('#m-simpan-matriks'), () => API.panggil('notif.simpanMatriks',
      { globalAktif: $('#m-global').checked, events }));
      toast('Matriks notifikasi tersimpan.'); rute();
    } catch (err) { $('#matriks-galat').innerHTML = galatKotak(err, false); }
  };
}
function stafMigrasi() {
  $('#app').innerHTML = kerangkaStaf('migrasi','Migrasi Data','Spreadsheet sumber hanya dibaca, tidak pernah diubah. Pindai dan dry-run dulu; jalankan hanya sesudah hasilnya masuk akal.', `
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
        <div id="mg-hasil" style="margin-top:18px"></div>
      </div></section></div>`);
  pasangKeluar();
  const isi = () => ({ spreadsheetId: $('#f-spreadsheetId').value.trim(), sheet: $('#f-sheet').value.trim(), jenis: $('#f-jenis').value.trim() });
  const tampil = (judul, d) => { $('#mg-hasil').innerHTML = `<b>${esc(judul)}</b>
    <pre class="kartu" style="padding:16px;overflow:auto;font-size:13px;white-space:pre-wrap">${esc(JSON.stringify(d, null, 2))}</pre>`; };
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
async function stafAudit() {
  const F = stafAudit._f || (stafAudit._f = { halaman:1, perHalaman:30 });
  const d = await API.panggil('audit.list', F);
  const totalHal = Math.max(1, Math.ceil((d.total||0) / F.perHalaman));
  const cfg = { id:'audit', judul:'Jejak Audit', items:d.items || [], tambah:false, ubah:false,
    catatan:'Audit tidak memuat sandi, token, kode lengkap, atau nomor WhatsApp lengkap.',
    kolom: [['Waktu','Waktu',r=>waktuTampil(r.Waktu)],['PelakuID','Pelaku'],['PelakuPeran','Peran'],
      ['Action','Aksi'],['Entitas','Entitas'],['Ringkasan','Ringkasan'],['Hasil','Hasil']], fields:[] };
  $('#app').innerHTML = kerangkaStaf('audit','Audit','Login, perubahan, ekspor, dan tindakan admin tercatat.', `
    <div class="isi-pad">${panelCrud(cfg)}
      <div class="halaman-nav"><span class="kecil">${esc(d.total ?? 0)} catatan · halaman ${F.halaman} dari ${totalHal}</span>
      <button class="btn btn-garis btn-kecil kanan-auto" id="au-sebelum" ${F.halaman<=1?'disabled':''}>Sebelumnya</button>
      <button class="btn btn-garis btn-kecil" id="au-berikut" ${F.halaman>=totalHal?'disabled':''}>Berikutnya</button></div>
    </div>`);
  pasangKeluar();
  $('#au-sebelum').onclick = () => { F.halaman--; rute(); };
  $('#au-berikut').onclick = () => { F.halaman++; rute(); };
}
function stafAkun() {
  $('#app').innerHTML = kerangkaStaf('akun','Akun Saya','', `
    <div class="isi-pad" style="max-width:560px">
      <section class="kartu panel"><div class="panel-kepala"><h2>${esc(S.pengguna.nama || S.pengguna.username)}</h2></div>
        <div class="panel-isi"><dl class="rincian">
          <dt>Nama pengguna</dt><dd>${esc(S.pengguna.username)}</dd>
          <dt>Peran</dt><dd>${esc(S.pengguna.peran)}</dd></dl></div></section>
      <section class="kartu panel" style="margin-top:16px"><div class="panel-kepala"><h2>Ganti Kata Sandi</h2></div>
        <div class="panel-isi"><form id="form-sandi">
          ${fieldHtml({k:'sandiLama',label:'Kata sandi lama',jenis:'password',wajib:true}, '')}
          ${fieldHtml({k:'sandiBaru',label:'Kata sandi baru',jenis:'password',wajib:true}, '')}
          <div id="sandi-galat"></div>
          <button class="btn btn-hijau" id="sd-simpan">Ganti sandi</button>
        </form></div></section>
    </div>`);
  pasangKeluar();
  $('#form-sandi').onsubmit = async e => {
    e.preventDefault();
    try { await sibuk($('#sd-simpan'), () => API.panggil('auth.gantiSandi',
      { sandiLama: $('#f-sandiLama').value, sandiBaru: $('#f-sandiBaru').value }, { sesudah: [] }));
      API.setToken(''); API.hapusCacheSesi(); S.pengguna = null; S.badge = {};
      toast('Kata sandi diganti. Semua sesi dicabut server — silakan login lagi.'); location.hash = '#login';
    } catch (err) { $('#sandi-galat').innerHTML = galatKotak(err, false); }
  };
}

/* ---------- Router instan Turbo2 + prefetch ---------- */
/* Data tiap halaman dideklarasikan sekali, kunci sama persis dengan render:
   dipakai prefetch niat/idle DAN _sesudah sesudah tulis (1 panggilan). */
function dataHalaman(nama) {
  const peta = {
    'beranda': [['publik.konten', {}]], 'informasi': [['publik.konten', {}]],
    'template': [['publik.templateList', {}]],
    'staf-dashboard': [['dash.data', {}]],
    'staf-janji': [['janji.list', stafJanji._f || { q:'', status:'', cara:'', tanggalDari:'', tanggalSampai:'', kategoriId:'', halaman:1, perHalaman:20 }]],
    'staf-jadwal': [['jadwal.list', {}]], 'staf-template': [['template.listStaf', {}]],
    'staf-kategori': [['template.listStaf', {}]], 'staf-konten': [['konten.listStaf', {}]],
    'staf-profil': [['profil.listStaf', {}]],
    'staf-crm': [['crm.list', { q: (stafCrm._f || {}).q || '' }]],
    'staf-statistik': stafStatistik._f ? [['statistik.data', stafStatistik._f]] : [],
    'staf-notifikasi': [['notif.list', {}]], 'staf-pengguna': [['pengguna.list', {}]],
    'staf-pengaturan': [['pengaturan.get', {}], ['notif.matriks', {}]],
    'staf-audit': [['audit.list', stafAudit._f || { halaman:1, perHalaman:30 }]] };
  return peta[nama] || [];
}
API.sesudahHalaman = action => {
  if (/^(auth\.|janji\.(buat|batalPublik|jadwalUlangPublik|tanggapiUsulan)|migrasi\.|sistem\.)/.test(action)) return undefined;
  const daftar = dataHalaman(namaRute()).slice();
  // Tulisan admin dapat mengubah tampilan publik: segarkan boot dalam panggilan yang sama.
  if (/^(pengaturan|konten|profil|kategori|template|jadwal|rahasia|notif)\./.test(action)
      && !daftar.some(x => x[0] === 'publik.boot')) daftar.push(['publik.boot', {}]);
  return daftar.length ? daftar : undefined;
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
  'template':layarTemplate, 'informasi':layarInformasi, 'lainnya':layarLainnya, 'login':layarLogin,
  'staf-dashboard':stafDashboard, 'staf-janji':stafJanji, 'staf-jadwal':stafJadwal,
  'staf-template':stafTemplate, 'staf-kategori':stafKategori, 'staf-konten':stafKonten,
  'staf-profil':stafProfil, 'staf-crm':stafCrm, 'staf-statistik':stafStatistik,
  'staf-notifikasi':stafNotifikasi, 'staf-pengguna':stafPengguna, 'staf-pengaturan':stafPengaturan,
  'staf-migrasi':stafMigrasi, 'staf-audit':stafAudit, 'staf-akun':stafAkun };
const HANYA_ADMIN = ['staf-kategori','staf-konten','staf-profil','staf-notifikasi','staf-pengguna','staf-pengaturan','staf-migrasi','staf-audit'];
const namaRute = () => (location.hash || '#beranda').slice(1).split(/[?/]/)[0] || 'beranda';
let seqRute = 0, ruteJalan = false, ruteLagi = false;
/* Rute diserialkan: klik/hash cepat saat render berjalan tidak membuat dua
   render tumpang tindih (yang lama menimpa yang baru, atau berputar) —
   cukup tandai, lalu render hash terakhir sekali lagi. Ketahuan di uji
   integrasi + frontend (logout lalu login cepat). */
async function rute() {
  if (ruteJalan) { ruteLagi = true; return; }
  ruteJalan = true;
  try { do { ruteLagi = false; await ruteSekali(); } while (ruteLagi); }
  finally { ruteJalan = false; }
}
async function ruteSekali() {
  const seq = ++seqRute;
  const nama = RUTE[namaRute()] ? namaRute() : 'beranda';
  const bootSegar = API.dariCache('publik.boot', {}); if (bootSegar) S.boot = bootSegar;
  if (/^staf-/.test(nama) && !S.pengguna) { location.hash = '#login'; return; }
  if (nama === 'login' && S.pengguna) { location.hash = '#staf-dashboard'; return; }
  if (HANYA_ADMIN.includes(nama) && !admin_()) {
    $('#app').innerHTML = kerangkaStaf(nama.replace('staf-',''), 'Tidak Ada Akses', '',
      '<div class="isi-pad">' + kosongKotak('Khusus admin', 'Menu ini hanya untuk admin. Server juga menolak aksi di luar peran Anda.') + '</div>');
    pasangKeluar(); return;
  }
  // Skeleton hanya bila render > 90 ms: data cache tampil tanpa kedip.
  const tunda = setTimeout(() => {
    if (seq === seqRute) $('#app').innerHTML = /^staf-/.test(nama)
      ? kerangkaStaf(nama.replace('staf-',''), 'Memuat…', '', '<div class="memuat"><div class="spin"></div>Memuat data server…</div>')
      : kerangkaPublik(nama, '<div class="memuat"><div class="spin"></div>Memuat data server…</div>');
    if (/^staf-/.test(nama)) pasangKeluar();
  }, 90);
  try {
    await RUTE[nama]();
    if (seq !== seqRute) return; // rute yang lebih baru sudah menangani layar kini; memanggil rute() lagi di sini bisa berputar tanpa akhir bila dua rute tumpang tindih (ketahuan di uji integrasi)
  } catch (e) {
    if (seq !== seqRute) return;
    const isi = `<div class="isi-pad" style="max-width:680px">${galatKotak(e)}
      <p class="catatan" style="margin-top:14px">Janji tidak pernah dinyatakan berhasil tanpa jawaban server. Isian formulir yang belum terkirim tidak disimpan sebagai permohonan.</p></div>`;
    $('#app').innerHTML = /^staf-/.test(nama) && S.pengguna
      ? kerangkaStaf(nama.replace('staf-',''), 'Belum Berhasil Dimuat', '', isi)
      : kerangkaPublik(nama, judulLayar('SIPANKUM','Belum Berhasil Dimuat') + isi);
    pasangKeluar();
  } finally { clearTimeout(tunda); }
}
window.addEventListener('hashchange', () => { rute(); window.scrollTo(0, 0); });
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.promptPasang = e; });
window.addEventListener('offline', () => toast('Sambungan terputus. Informasi tersimpan tetap dapat dibaca; janji memerlukan jaringan.', true));
window.addEventListener('online', () => toast('Sambungan kembali.'));

function layarSetup() {
  $('#app').innerHTML = `<main class="wrap"><div class="kartu setup">
    <p class="remah">Penyiapan SIPANKUM</p>
    <h1 style="font-size:28px;color:var(--hijau-tua)">Backend belum dikonfigurasi</h1>
    <p class="teks-isi">Aplikasi ini sengaja tidak punya mode demo. Untuk menjalankannya:</p>
    <ol style="color:var(--redup);line-height:1.9">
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
  try {
    // Boot tunggal; sesi staf yang masih ada diverifikasi dalam batch yang sama.
    if (API.token()) {
      const [boot, sesi] = await Promise.all([API.panggil('publik.boot', {}),
        API.panggil('auth.boot', {}).catch(() => null)]);
      S.boot = boot;
      if (sesi) { S.pengguna = sesi.pengguna; S.badge = sesi.badge || {}; }
    } else {
      S.boot = await API.panggil('publik.boot', {});
    }
  } catch (e) {
    $('#app').innerHTML = `<main class="wrap"><div class="kartu setup">
      <p class="remah">SIPANKUM</p><h1 style="font-size:26px;color:var(--hijau-tua)">Server belum dapat dihubungi</h1>
      ${galatKotak(e, false)}
      <div style="margin-top:16px"><button class="btn btn-hijau" onclick="location.reload()">Coba lagi</button></div>
      <p class="catatan" style="margin-top:14px">Kerangka aplikasi tersimpan untuk dibuka offline, tetapi data terbaru, janji, dan status memerlukan sambungan ke server.</p>
    </div></main>`;
    return;
  }
  await rute();
  // Prefetch idle: publik yang hampir pasti dibuka; staf menu teratas perannya.
  API.prefetch([['publik.konten', {}], ['publik.templateList', {}]]);
  if (S.pengguna) API.prefetch(dataHalaman('staf-dashboard').concat(dataHalaman('staf-janji')));
})();
