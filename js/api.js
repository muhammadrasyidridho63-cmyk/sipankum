/* API SIPANKUM Modern v1.8.4 — GAS Scale Turbo 2 sisi klien (§4.1–4.4 skill).
   - POST text/plain {action, token, payload}: simple request, tanpa preflight CORS GAS.
   - Cache SWR memori 30 detik untuk aksi baca: menu yang pernah dibuka dirender
     seketika dengan 0 panggilan yang ditunggu; data basi disegarkan di latar.
   - localStorage HANYA data publik aman (publik.boot/konten/templateList).
     Data staf hanya di memori tab; status janji, detail pemohon, dan CSV
     tidak di-cache sama sekali. Token sesi hanya di sessionStorage.
   - Dedupe in-flight; semua baca pada tik yang sama digabung 1 `batch` (maks 10),
     satu baca tetap satu panggilan langsung.
   - Tulis menaikkan epoch: semua cache wajib-ambil-baru, kecuali hasil
     `_sesudah` yang langsung mengisi cache (simpan + layar terbaru = 1 panggilan;
     login + auth.boot + dash.data = 1 panggilan). Hasil latar dari sebelum
     tulis dibuang. Tulis TIDAK PERNAH diulang otomatis; baca/SERVER_BUSY
     diulang terbatas.
   - Prefetch idle + niat (hover/sentuh/fokus) didaftarkan app.js.
   - ms/v/cached dari server disimpan untuk ditampilkan kecil di UI.
   Tidak ada simulator/demo di berkas ini. */
'use strict';
const API = (() => {
  const CFG = window.SIPANKUM_CONFIG || {};
  const SEGAR = 30000; // SWR 30 detik (Turbo2)
  const PUBLIK_PERSISTEN = { 'publik.boot': 1, 'publik.konten': 1, 'publik.templateList': 1 };
  const BACA = {};
  ('publik.boot publik.konten publik.templateList janji.slot auth.boot dash.data janji.list ' +
   'jadwal.list template.listStaf konten.listStaf profil.listStaf pengaturan.get pengguna.list ' +
   'statistik.data notif.list notif.matriks notif.status crm.list crm.interaksiList audit.list')
    .split(' ').forEach(a => { BACA[a] = 1; });
  // Baca sensitif: langsung ke server, tidak di-cache, tidak digabung batch.
  const BACA_SENSITIF = { 'janji.status': 1, 'janji.detail': 1, 'laporan.janjiCsv': 1 };
  // Tulis ringan statistik: tidak mengubah data layar, jangan membatalkan cache.
  const TULIS_RINGAN = { 'publik.konsultasiKlik': 1, 'publik.templateUnduh': 1, 'auth.logout': 1 };
  const cache = new Map();     // kunci -> {d, t, basi, tulis}
  const inflight = new Map();  // kunci -> Promise
  let antre = null, epoch = 0, msTerakhir = null, versiServer = '', cachedTerakhir = false;
  let kurasTerakhir = null; // hasil notif.kuras terakhir sesi ini (panel admin)

  const url = () => String(CFG.GAS_URL || '').trim();
  const siap = () => (/^https:\/\//.test(url()) || /^http:\/\/(localhost|127\.0\.0\.1)(:|\/)/.test(url())) && !/PLACEHOLDER|XXXX/i.test(url());
  const token = () => sessionStorage.getItem('sipankum_token') || '';
  const setToken = t => t ? sessionStorage.setItem('sipankum_token', t) : sessionStorage.removeItem('sipankum_token');
  const kunci = (a, p) => a + '|' + JSON.stringify(p || {});
  const jeda = ms => new Promise(r => setTimeout(r, ms));

  // Pulihkan cache publik persisten (ditandai basi: tampil seketika, segarkan di latar).
  Object.keys(PUBLIK_PERSISTEN).forEach(a => {
    try {
      const isi = JSON.parse(localStorage.getItem('sipankum_cache_' + a) || 'null');
      if (isi && isi.data) cache.set(kunci(a, {}), { d: isi.data, t: isi.waktu || 0, basi: Date.now() - (isi.waktu || 0) >= SEGAR });
    } catch (e) {}
  });
  function simpan(a, p, d) {
    cache.set(kunci(a, p), { d, t: Date.now() });
    if (PUBLIK_PERSISTEN[a] && !Object.keys(p || {}).length) {
      try { localStorage.setItem('sipankum_cache_' + a, JSON.stringify({ waktu: Date.now(), data: d })); } catch (e) {}
    }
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
      if (res.ok === false && res.error && res.error.code === 'SERVER_BUSY' && coba < 2) { coba++; await jeda(700 * coba); continue; }
      return res;
    }
  }
  function lemparBilaGalat(res, action) {
    if (res && res.ok === false) {
      const g = res.error || {};
      const err = new Error(g.message || 'Permintaan ditolak server.');
      err.code = g.code || 'SERVER'; err.fields = g.fields || null;
      if (err.code === 'AUTH_REQUIRED' && action !== 'auth.login') {
        setToken(''); hapusCacheSesi();
        document.dispatchEvent(new CustomEvent('sipankum:sesi-habis'));
      }
      throw err;
    }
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
      if (paket.length === 1) {
        const j = paket[0];
        kirimMentah(j.a, j.p, true).then(r => j.ok(lemparBilaGalat(r, j.a)), j.gagal);
        continue;
      }
      try {
        const res = await kirimMentah('batch', { calls: paket.map(j => ({ action: j.a, payload: j.p })) }, true);
        const hasil = lemparBilaGalat(res, 'batch');
        if (!Array.isArray(hasil)) throw Object.assign(new Error('Batch tidak didukung server.'), { code: 'BATCH_TIDAK_DIDUKUNG' });
        paket.forEach((j, i) => { try { j.ok(lemparBilaGalat(hasil[i] || {}, j.a)); } catch (e) { j.gagal(e); } });
      } catch (e) {
        // Cadangan server tanpa batch: jalankan satu-satu, jangan gagalkan layar.
        if (e.code === 'JARINGAN') paket.forEach(j => j.gagal(e));
        else paket.forEach(j => kirimMentah(j.a, j.p, true).then(r => j.ok(lemparBilaGalat(r, j.a)), j.gagal));
      }
    }
  }
  function jaringanBaca(a, p, latar) {
    const k = kunci(a, p), ep = epoch;
    if (inflight.has(k)) return inflight.get(k);
    const pr = antreBaca(a, p).then(d => {
      inflight.delete(k);
      if (!(ep !== epoch && latar)) simpan(a, p, d); // hasil latar pra-tulis dibuang
      return d;
    }, e => { inflight.delete(k); if (latar) return null; throw e; });
    inflight.set(k, pr);
    return pr;
  }
  function ambilBaca(a, p, o) {
    const e = cache.get(kunci(a, p));
    if (e && !o.segar && !e.tulis) {
      if (e.basi || Date.now() - e.t >= (o.ttl == null ? SEGAR : o.ttl)) {
        jaringanBaca(a, p, true); // SWR: segarkan di latar, tampilkan yang ada
        return Promise.resolve(Object.assign({}, e.d, { _dariCache: true }));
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
  }
  function hapusCacheSesi() {
    epoch++;
    [...cache.keys()].forEach(k => { if (!PUBLIK_PERSISTEN[k.split('|')[0]]) cache.delete(k); });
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
    let sesudah = opsi.sesudah;
    if (!sesudah && typeof API.sesudahHalaman === 'function') {
      try { sesudah = API.sesudahHalaman(action) || undefined; } catch (e) {}
    }
    const isi = Object.assign({}, payload);
    if (sesudah && sesudah.length) isi._sesudah = sesudah;
    const res = await kirimMentah(action, isi, false); // tulis tidak diulang
    const data = lemparBilaGalat(res, action);
    setelahTulis(sesudah, res && res.sesudah);
    // nq: antrean WA baru — kuras di latar (tidak ditunggu layar; trigger 5
    // menit tetap jalur utama bila klien ini pergi). Dibatasi laju server.
    // Kegagalan TIDAK senyap: dicatat + disiarkan agar panel admin
    // (Notifikasi WA/Pengaturan) menampilkannya (v1.8.4).
    if (res && res.nq > 0) setTimeout(() => { kurasSekarang().catch(() => {}); }, 300);
    return data;
  }
  function prefetch(daftar, segera) {
    if (!siap()) return;
    const f = () => (daftar || []).forEach(([a, p]) => {
      if (BACA[a] && !cache.has(kunci(a, p || {})) && !inflight.has(kunci(a, p || {}))) jaringanBaca(a, p || {}, true);
    });
    if (segera) f();
    else if (window.requestIdleCallback) requestIdleCallback(f, { timeout: 2500 });
    else setTimeout(f, 900);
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

  return { panggil, prefetch, dariCache, siap, token, setToken, hapusCacheSesi,
    kurasSekarang, kurasTerakhir: () => kurasTerakhir,
    kosongkanCachePublik: () => { cache.clear(); Object.keys(PUBLIK_PERSISTEN).forEach(a => { try { localStorage.removeItem('sipankum_cache_' + a); } catch (e) {} }); },
    ms: () => msTerakhir, versiServer: () => versiServer, cached: () => cachedTerakhir,
    sesudahHalaman: null };
})();
