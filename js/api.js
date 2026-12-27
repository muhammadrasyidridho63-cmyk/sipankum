/* API SIPANKUM Modern v2.5.1 — Masuk dengan Google (Google
   Identity Services): action auth.googleLogin {credential}
   diperlakukan persis auth.login (cache sesi dibersihkan dulu,
   token + pengguna dari balasan {token, pengguna} disimpan,
   _sesudah auth.boot + dash.data dalam 1 panggilan, galat
   AUTH_REQUIRED tidak memicu sesi-habis). Credential Google
   hanya diteruskan ke backend untuk diverifikasi server;
   tidak ada Client Secret di frontend. Sebelumnya pasangan
   backend v1.8.6
   (publik.konten memuat bantuanHukum, konten.listStaf memuat
   bantuanHukum + bantuanHukumTersimpan, action ADMIN
   bantuanHukum.simpan/bantuanHukum.reset; semua lewat jalur
   generik yang sama, kontrak API tidak berubah). Sebelumnya
   pasangan backend v1.8.5 (status
   konsultasiWa jam WhatsApp sendiri + caraJadwal/jadwalRingkas
   dibaca app.js); kontrak API tidak berubah. Sebelumnya
   kunjungan.catat membawa
   perangkatId UUID acak persisten yang sama dengan klik WA dari
   app.js untuk statistik perangkat unik backend v1.8.4 (tetap tulis
   ringan, tidak membatalkan cache); kontrak lain tidak berubah.
   Sebelumnya publik.konsultasiKlik membawa payload {perangkatId}.
   Sebelumnya perbaikan janji prefetch/cache:
   galat prefetch latar tidak lagi berubah menjadi null pada promise
   bersama yang kemudian dipakai klik menu (penyebab menu Statistik
   Pengunjung ADMIN jatuh ke layar generik), jawaban null tidak
   di-cache/dipulihkan dari cache sesi, dan item batch yang hilang
   menjadi galat per action. Coba Lagi di app.js memakai opsi segar
   untuk melewati cache. Sebelumnya panel Statistik Pengunjung publik
   (statistikSitus.data baca ter-cache SWR memori 30 detik, dimuat app.js
   saat idle sesudah render utama; tidak persisten di localStorage agar
   angka total tidak basi antar-kunjungan) + statistik pengunjung
   (kunjungan.catat tulis ringan tanpa membatalkan cache;
   statistikPengunjung.data baca ter-cache SWR khusus ADMIN, kini juga
   memuat bulanIni/tahunIni/total/mulaiDicatat dari backend v1.8.1). Sebelumnya GAS Scale Turbo 2 sisi klien (§4.1–4.4 skill).
   - POST text/plain {action, token, payload}: simple request, tanpa preflight CORS GAS.
   - Cache SWR memori 30 detik untuk aksi baca: menu yang pernah dibuka dirender
     seketika dengan 0 panggilan yang ditunggu; data basi disegarkan di latar dan
     disiarkan lewat event 'sipankum:data-segar' bila berubah (segarkan diam).
   - localStorage HANYA data publik aman (publik.boot/konten/templateList)
     + perangkatId konsultasi WA acak anonim dari app.js (bukan data staf).
     Data staf hanya memori + sessionStorage PER PENGGUNA (F5 tampil seketika,
     lalu revalidasi diam); dibersihkan saat logout/ganti pengguna/sesi habis.
     Status janji, detail pemohon, dan CSV tidak di-cache sama sekali.
     Slot janji tidak pernah ditampilkan basi: lewat 5 detik wajib ambil baru.
   - Dedupe in-flight (kunci payload stabil); semua baca pada tik yang sama
     digabung 1 `batch` (maks 10), satu baca tetap satu panggilan langsung.
     Backend lama tanpa batch/_sesudah: diingat per sesi, lalu jalan satu-satu
     sejajar / muat ulang sesudah tulis — layar tidak gagal.
   - Tulis menaikkan epoch: semua cache wajib-ambil-baru, kecuali hasil
     `_sesudah` yang langsung mengisi cache (simpan + layar terbaru = 1 panggilan;
     login + auth.boot + dash.data = 1 panggilan). Hasil latar dari sebelum
     tulis dibuang. Tulis TIDAK PERNAH diulang otomatis; baca/SERVER_BUSY
     diulang terbatas.
   - Prefetch idle + niat (hover/sentuh/fokus) didaftarkan app.js.
   - ms/v/cached/tokenBaru dari server ditangani; ms/v/cached ditampilkan kecil di UI.
   Tidak ada simulator/demo di berkas ini. */
'use strict';
const API = (() => {
  const CFG = window.SIPANKUM_CONFIG || {};
  const SEGAR = 30000; // SWR 30 detik (Turbo2)
  const PUBLIK_PERSISTEN = { 'publik.boot': 1, 'publik.konten': 1, 'publik.templateList': 1 };
  const BACA = {};
  ('publik.boot publik.konten publik.templateList janji.slot auth.boot dash.data janji.list ' +
   'jadwal.list template.listStaf konten.listStaf profil.listStaf pengaturan.get pengguna.list ' +
   'statistik.data statistikPengunjung.data statistikSitus.data notif.list notif.matriks notif.status crm.list crm.interaksiList audit.list footer.get')
    .split(' ').forEach(a => { BACA[a] = 1; });
  // Baca sensitif: langsung ke server, tidak di-cache, tidak digabung batch.
  const BACA_SENSITIF = { 'janji.status': 1, 'janji.detail': 1, 'laporan.janjiCsv': 1 };
  // Aksi yang tidak boleh tampil basi: lewat TTL ini wajib menunggu data baru.
  const TTL_SEGAR = { 'janji.slot': 5000 };
  // Tulis ringan statistik: tidak mengubah data layar, jangan membatalkan cache.
  const TULIS_RINGAN = { 'publik.konsultasiKlik': 1, 'publik.templateUnduh': 1, 'kunjungan.catat': 1, 'auth.logout': 1 };
  const cache = new Map();     // kunci -> {d, t, h, basi, tulis}
  const inflight = new Map();  // kunci -> Promise
  let antre = null, epoch = 0, msTerakhir = null, versiServer = '', cachedTerakhir = false;
  let kurasTerakhir = null; // hasil notif.kuras terakhir sesi ini (panel admin)
  let batchTidakDidukung = false, sesudahTidakDidukung = false;

  const url = () => String(CFG.GAS_URL || '').trim();
  const siap = () => (/^https:\/\//.test(url()) || /^http:\/\/(localhost|127\.0\.0\.1)(:|\/)/.test(url())) && !/PLACEHOLDER|XXXX/i.test(url());
  const token = () => sessionStorage.getItem('sipankum_token') || '';
  const setToken = t => t ? sessionStorage.setItem('sipankum_token', t) : sessionStorage.removeItem('sipankum_token');
  // Kunci stabil: urutan field payload tidak membuat entri cache ganda.
  const stabil = v => Array.isArray(v) ? '[' + v.map(stabil).join(',') + ']'
    : v && typeof v === 'object'
      ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + stabil(v[k])).join(',') + '}'
      : JSON.stringify(v === undefined ? null : v);
  const kunci = (a, p) => a + '|' + stabil(p || {});
  const jeda = ms => new Promise(r => setTimeout(r, ms));
  const hashData = d => { const s = JSON.stringify(d) || ''; let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return h; };

  /* --- Sesi staf per pengguna di sessionStorage (bukan localStorage) --- */
  const uid = () => sessionStorage.getItem('sipankum_uid') || '';
  function kunciStorageSesi() {
    const hasil = [];
    try { for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      if (k && /^sipankum_(swr_|boot_staf_|warm_|uid$)/.test(k)) hasil.push(k);
    } } catch (e) {}
    return hasil;
  }
  function setPengguna(pengguna) {
    const id = pengguna && (pengguna.username || pengguna.id || pengguna.PenggunaID);
    if (!id) return;
    const lama = uid();
    if (lama && lama !== String(id)) hapusCacheSesi(); // ganti pengguna: data lama dibuang
    try { sessionStorage.setItem('sipankum_uid', String(id)); } catch (e) {}
  }
  let tundaSimpanSesi = null;
  function simpanSesi() {
    if (!uid() || !token() || tundaSimpanSesi) return; // throttle, bukan debounce
    tundaSimpanSesi = setTimeout(() => { tundaSimpanSesi = null;
      if (!uid() || !token()) return;
      try {
        const entri = [...cache.entries()]
          .filter(([k, e]) => e.d != null && !PUBLIK_PERSISTEN[k.split('|')[0]] && k.split('|')[0] !== 'janji.slot' && !e.tulis)
          .sort((a, b) => b[1].t - a[1].t).slice(0, 30);
        const o = {}; let total = 0;
        for (const [k, e] of entri) {
          const s = JSON.stringify({ d: e.d, t: e.t });
          if (s.length > 131072 || total + s.length > 524288) continue; // batas aman sessionStorage
          o[k] = { d: e.d, t: e.t }; total += s.length;
        }
        sessionStorage.setItem('sipankum_swr_' + uid(), JSON.stringify(o));
      } catch (e) {}
    }, 400);
  }
  function pulihkanSesiStaf() {
    if (!uid() || !token()) return false;
    try {
      const o = JSON.parse(sessionStorage.getItem('sipankum_swr_' + uid()) || '{}');
      Object.keys(o).forEach(k => { if (o[k] && o[k].d !== undefined && o[k].d !== null)
        cache.set(k, { d: o[k].d, t: o[k].t || 0, h: hashData(o[k].d), basi: true }); });
      return Object.keys(o).length > 0;
    } catch (e) { return false; }
  }
  function bootStafTersimpan() {
    if (!uid() || !token()) return null;
    try {
      const b = JSON.parse(sessionStorage.getItem('sipankum_boot_staf_' + uid()) || 'null');
      return b && b.pengguna ? b : null;
    } catch (e) { return null; }
  }
  function simpanBootStaf(d) {
    if (!d || !d.pengguna) return;
    setPengguna(d.pengguna);
    try { sessionStorage.setItem('sipankum_boot_staf_' + uid(),
      JSON.stringify({ pengguna: d.pengguna, badge: d.badge || {} })); } catch (e) {}
  }

  // Pulihkan cache publik persisten (ditandai basi: tampil seketika, segarkan di latar).
  Object.keys(PUBLIK_PERSISTEN).forEach(a => {
    try {
      const isi = JSON.parse(localStorage.getItem('sipankum_cache_' + a) || 'null');
      if (isi && isi.data) cache.set(kunci(a, {}), { d: isi.data, t: isi.waktu || 0,
        h: hashData(isi.data), basi: Date.now() - (isi.waktu || 0) >= SEGAR });
    } catch (e) {}
  });
  function simpan(a, p, d) {
    if (d == null) return; // jawaban kosong bukan data: jangan di-cache
    cache.set(kunci(a, p), { d, t: Date.now(), h: hashData(d) });
    if (PUBLIK_PERSISTEN[a] && !Object.keys(p || {}).length) {
      try { localStorage.setItem('sipankum_cache_' + a, JSON.stringify({ waktu: Date.now(), data: d })); } catch (e) {}
    } else if (a === 'auth.boot') simpanBootStaf(d);
    if (!PUBLIK_PERSISTEN[a]) simpanSesi();
  }

  async function kirimMentah(action, payload, bolehUlang) {
    let coba = 0;
    for (;;) {
      let res = null, galatJaringan = null;
      const ctrl = window.AbortController ? new AbortController() : null;
      const batas = setTimeout(() => { if (ctrl) ctrl.abort(); }, 45000);
      try {
        const r = await fetch(url(), { method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow',
          signal: ctrl ? ctrl.signal : undefined,
          body: JSON.stringify({ action, token: token(), payload: payload || {} }) });
        const teks = await r.text();
        try { res = JSON.parse(teks); }
        catch (e) { const err = new Error('Jawaban server bukan JSON (HTTP ' + r.status + '). Periksa URL /exec dan akses Web App.'); err.code = 'SERVER'; throw err; }
      } catch (e) {
        if (e.code) galatJaringan = e;
        else { galatJaringan = new Error(e && e.name === 'AbortError' ? 'Server tidak merespons (batas waktu). Coba lagi.'
          : navigator.onLine === false ? 'Tidak ada sambungan internet. Periksa jaringan Anda, lalu coba lagi.'
          : 'Server tidak terjangkau. Periksa jaringan Anda, lalu coba lagi.'); galatJaringan.code = 'JARINGAN'; }
      } finally { clearTimeout(batas); }
      if (galatJaringan) {
        if (bolehUlang && coba < 2) { coba++; await jeda(600 * coba); continue; }
        throw galatJaringan;
      }
      if (typeof res.ms === 'number') msTerakhir = res.ms;
      if (res.v) versiServer = String(res.v);
      cachedTerakhir = !!res.cached;
      if (res.tokenBaru) setToken(res.tokenBaru); // sesi geser dari backend
      if (res.ok === false && res.error && res.error.code === 'SERVER_BUSY' && coba < 2) { coba++; await jeda(700 * coba); continue; }
      return res;
    }
  }
  function lemparBilaGalat(res, action) {
    if (res && res.ok === false) {
      const g = res.error || {};
      const err = new Error(g.message || 'Permintaan ditolak server.');
      err.code = g.code || 'SERVER'; err.fields = g.fields || null;
      if (err.code === 'AUTH_REQUIRED' && action !== 'auth.login' && action !== 'auth.googleLogin') {
        setToken(''); hapusCacheSesi();
        document.dispatchEvent(new CustomEvent('sipankum:sesi-habis'));
      }
      throw err;
    }
    if (res && res.tokenBaru) setToken(res.tokenBaru);
    if (res && typeof res.cached === 'boolean') cachedTerakhir = res.cached;
    return res && res.data !== undefined ? res.data : res;
  }

  /* --- Batcher per tik: baca-baca pada tik yang sama = 1 batch (maks 10) --- */
  function antreBaca(a, p) {
    return new Promise((ok, gagal) => {
      if (!antre) { antre = []; setTimeout(kirimAntre, 0); }
      antre.push({ a, p, ok, gagal });
    });
  }
  async function kirimAntre() {
    const q = antre; antre = null;
    while (q && q.length) {
      const paket = q.splice(0, 10);
      if (paket.length === 1 || batchTidakDidukung) {
        paket.forEach(j => kirimMentah(j.a, j.p, true).then(r => { try { j.ok(lemparBilaGalat(r, j.a)); } catch (e) { j.gagal(e); } }, j.gagal));
        continue;
      }
      try {
        const res = await kirimMentah('batch', { calls: paket.map(j => ({ action: j.a, payload: j.p })) }, true);
        const hasil = lemparBilaGalat(res, 'batch');
        if (!Array.isArray(hasil)) throw Object.assign(new Error('Batch tidak didukung server.'), { code: 'BATCH_TIDAK_DIDUKUNG' });
        paket.forEach((j, i) => { try {
          if (!hasil[i]) throw Object.assign(
            new Error('Jawaban batch server tidak lengkap untuk action ' + j.a + '.'),
            { code: 'SERVER' });
          j.ok(lemparBilaGalat(hasil[i], j.a));
        } catch (e) { j.gagal(e); } });
      } catch (e) {
        // Cadangan server tanpa batch: ingat, lalu jalankan satu-satu sejajar.
        // Galat sesi/jaringan tidak diulang membabi buta.
        if (e.code === 'JARINGAN' || e.code === 'AUTH_REQUIRED' || e.code === 'FORBIDDEN')
          paket.forEach(j => j.gagal(e));
        else { batchTidakDidukung = true;
          paket.forEach(j => kirimMentah(j.a, j.p, true).then(r => { try { j.ok(lemparBilaGalat(r, j.a)); } catch (e) { j.gagal(e); } }, j.gagal)); }
      }
    }
  }
  function jaringanBaca(a, p, latar) {
    const k = kunci(a, p), ep = epoch;
    /* Promise in-flight dipakai bersama prefetch latar dan klik menu:
       ia harus menolak dengan galat aslinya, bukan berubah null,
       agar klik sesudah prefetch gagal tidak menerima data kosong.
       Pemanggil latar saja yang menelan galatnya sendiri. */
    if (inflight.has(k)) {
      const bersama = inflight.get(k);
      return latar ? bersama.catch(() => null) : bersama;
    }
    const pr = antreBaca(a, p).then(d => {
      inflight.delete(k);
      if (ep !== epoch) return d; // hasil dari sebelum tulis: jangan simpan (basi berbahaya)
      const lama = cache.get(k);
      simpan(a, p, d);
      if (latar && lama && lama.h !== hashData(d)) {
        try { document.dispatchEvent(new CustomEvent('sipankum:data-segar',
          { detail: { action: a, payload: p || {} } })); } catch (e) {}
      }
      return d;
    }, e => { inflight.delete(k); throw e; });
    pr.catch(() => {}); // latar tanpa pemanggil depan: bukan unhandled
    inflight.set(k, pr);
    return latar ? pr.catch(() => null) : pr;
  }
  function ambilBaca(a, p, o) {
    const e = cache.get(kunci(a, p));
    if (e && e.d == null) { // sisa cache gagal versi lama: buang, ambil baru
      cache.delete(kunci(a, p));
      return jaringanBaca(a, p, false);
    }
    const ttl = TTL_SEGAR[a] != null ? TTL_SEGAR[a] : (o.ttl == null ? SEGAR : o.ttl);
    if (e && !o.segar && !e.tulis) {
      if (e.basi || Date.now() - e.t >= ttl) {
        if (TTL_SEGAR[a] != null) return jaringanBaca(a, p, false); // slot: tidak tampil basi
        jaringanBaca(a, p, true); // SWR: segarkan di latar, tampilkan yang ada
        return Promise.resolve(e.d && typeof e.d === 'object' && !Array.isArray(e.d)
          ? Object.assign({}, e.d, { _dariCache: true }) : e.d);
      }
      return Promise.resolve(e.d); // 0 panggilan
    }
    return jaringanBaca(a, p, false);
  }
  function setelahTulis(minta, hasil) {
    epoch++;
    cache.forEach(e => { e.basi = true; e.tulis = true; });
    (hasil || []).forEach((r, i) => {
      const q = minta && minta[i];
      if (r && r.ok && q && BACA[q[0]]) simpan(q[0], q[1] || {}, r.data);
    });
    simpanSesi();
  }
  function hapusCacheSesi() {
    epoch++;
    [...cache.keys()].forEach(k => { if (!PUBLIK_PERSISTEN[k.split('|')[0]]) cache.delete(k); });
    kunciStorageSesi().forEach(k => { try { sessionStorage.removeItem(k); } catch (e) {} });
  }

  /* panggil(action, payload, opsi)
     opsi.sesudah = [[actionBaca, payload], …] -> payload._sesudah (Turbo2 §3.10)
     opsi.segar   = true -> lewati cache baca
     Bila opsi.sesudah tidak diberi pada aksi tulis, app.js boleh mendaftarkan
     API.sesudahHalaman(action) berisi data halaman yang sedang tampil. */
  async function panggil(action, payload, opsi) {
    opsi = opsi || {}; payload = payload || {};
    if (!siap()) { const e = new Error('Backend belum dikonfigurasi.'); e.code = 'BELUM_SETUP'; throw e; }
    if (BACA[action]) return ambilBaca(action, payload, opsi);
    if (BACA_SENSITIF[action]) return lemparBilaGalat(await kirimMentah(action, payload, false), action);
    if (TULIS_RINGAN[action]) return lemparBilaGalat(await kirimMentah(action, payload, false), action);
    const aksiMasuk = action === 'auth.login' || action === 'auth.googleLogin';
    if (aksiMasuk) { hapusCacheSesi(); setToken(''); } // ganti pengguna: bersih dulu
    let sesudah = opsi.sesudah;
    if (!sesudah && typeof API.sesudahHalaman === 'function') {
      try { sesudah = API.sesudahHalaman(action) || undefined; } catch (e) {}
    }
    if (sesudahTidakDidukung) sesudah = undefined;
    const isi = Object.assign({}, payload);
    if (sesudah && sesudah.length) isi._sesudah = sesudah;
    const res = await kirimMentah(action, isi, false); // tulis tidak diulang
    const data = lemparBilaGalat(res, action);
    if (sesudah && sesudah.length && !(res && Array.isArray(res.sesudah)))
      sesudahTidakDidukung = true; // backend lama: berikutnya tanpa _sesudah
    if (aksiMasuk && data) { if (data.token) setToken(data.token); setPengguna(data.pengguna); }
    setelahTulis(sesudah, res && res.sesudah);
    // nq: antrean WA baru — kuras di latar (tidak ditunggu layar; trigger 5
    // menit tetap jalur utama bila klien ini pergi). Dibatasi laju server.
    // Kegagalan TIDAK senyap: dicatat + disiarkan agar panel admin
    // (Notifikasi WA/Pengaturan) menampilkannya.
    if (res && res.nq > 0) setTimeout(() => { kurasSekarang().catch(() => {}); }, 300);
    return data;
  }
  function prefetch(daftar, segera) {
    if (!siap()) return;
    // Backend lama tanpa batch: prefetch idle dibatasi agar tidak membanjiri GAS.
    if (batchTidakDidukung && !segera) daftar = (daftar || []).slice(0, 4);
    const f = () => (daftar || []).forEach(([a, p]) => {
      if (!BACA[a]) return;
      const k = kunci(a, p || {}), e = cache.get(k);
      const perlu = !e || e.d == null || e.tulis || e.basi || Date.now() - e.t >= SEGAR;
      if (perlu && !inflight.has(k)) jaringanBaca(a, p || {}, true);
    });
    if (segera) f();
    else if (window.requestIdleCallback) requestIdleCallback(f, { timeout: 2500 });
    else setTimeout(f, 900);
  }
  /* Hangatkan mesin GAS selagi pengguna membaca/mengetik: ping GET no-cors,
     maks 1x/4 menit per lingkup; backend lama yang tidak mengenalnya tetap aman. */
  function hangatkan(lingkup) {
    if (!siap()) return;
    try {
      const k = 'sipankum_warm_' + (lingkup || 'publik');
      const t = +sessionStorage.getItem(k) || 0;
      if (Date.now() - t < 240000) return;
      sessionStorage.setItem(k, String(Date.now()));
      fetch(url() + '?w=' + encodeURIComponent(lingkup || 'publik'), { mode: 'no-cors' }).catch(() => {});
    } catch (e) {}
  }
  const dariCache = (a, p) => { const e = cache.get(kunci(a, p || {})); return e && !e.tulis ? e.d : null; };

  /* Kuras antrean WA: hasil/gagal selalu dicatat di kurasTerakhir dan
     disiarkan lewat event 'sipankum:notif-kuras' supaya panel admin dapat
     menampilkannya; tidak pernah ditelan diam-diam. */
  async function kurasSekarang() {
    try {
      const data = lemparBilaGalat(await kirimMentah('notif.kuras', {}, false), 'notif.kuras');
      kurasTerakhir = { waktu: new Date().toISOString(), ok: true,
        dikirim: +(data && data.dikirim) || 0, gagal: +(data && data.gagal) || 0,
        kode: String((data && data.kode) || ''),
        keterangan: String((data && data.keterangan) || '') };
    } catch (e) {
      kurasTerakhir = { waktu: new Date().toISOString(), ok: false,
        code: (e && e.code) || 'SERVER', message: String((e && e.message) || e || '') };
      try { document.dispatchEvent(new CustomEvent('sipankum:notif-kuras', { detail: kurasTerakhir })); } catch (x) {}
      throw e;
    }
    try { document.dispatchEvent(new CustomEvent('sipankum:notif-kuras', { detail: kurasTerakhir })); } catch (x) {}
    return kurasTerakhir;
  }

  return { panggil, prefetch, hangatkan, dariCache, siap, token, setToken, hapusCacheSesi,
    setPengguna, bootStafTersimpan, pulihkanSesiStaf,
    kurasSekarang, kurasTerakhir: () => kurasTerakhir,
    kosongkanCachePublik: () => { cache.clear(); Object.keys(PUBLIK_PERSISTEN).forEach(a => { try { localStorage.removeItem('sipankum_cache_' + a); } catch (e) {} }); },
    ms: () => msTerakhir, versiServer: () => versiServer, cached: () => cachedTerakhir,
    sesudahHalaman: null };
})();
