(() => {
"use strict";

/* ===== Data & pengaturan ===== */
const D = window.IMUNO || { questions: [], topics: {}, images: {} };
const Q = D.questions, TOPICS = D.topics, IMG = D.images;
const CONFIG = Object.assign({ submitUrl: "", waNumber: "", app: "imunologi-remed" }, window.CONFIG || {});

const KEY = "imunologi-remed-v1", PROFILE_KEY = "imunologi-profile-v1",
      THEME_KEY = "imunologi-theme-v1", OUTBOX_KEY = "imunologi-outbox-v1", ACCESS_FLAG = "imunologi-access-sent";
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ===== Ikon SVG ===== */
const svg = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: svg('<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z"/>'),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  x: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  minus: svg('<path d="M6 12h12"/>'),
  arrowRight: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowLeft: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  chevL: svg('<path d="m14 6-6 6 6 6"/>'),
  chevR: svg('<path d="m10 6 6 6-6 6"/>'),
  bookmark: svg('<path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1Z"/>'),
  grid: svg('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  refresh: svg('<path d="M20 11a8 8 0 1 0-2.3 6.3M20 4v7h-7"/>'),
  shuffle: svg('<path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M21 7h-3.5c-1.7 0-3 .9-4.2 2.4M3 17h3.5c1.7 0 3-.9 4.2-2.4M18 4l3 3-3 3M18 14l3 3-3 3"/>'),
  flag: svg('<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
  alert: svg('<path d="M12 3 2.5 20h19L12 3ZM12 10v4M12 17h.01"/>'),
  bulb: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z"/>'),
  trash: svg('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  home: svg('<path d="M4 11 12 4l8 7M6 10v10h12V10"/>'),
  chat: svg('<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.2-5.3A8.5 8.5 0 1 1 21 11.5Z"/>'),
  pulse: svg('<path d="M2 12h5l2.5-6 4 12 2.5-6H22"/>'),
  droplet: svg('<path d="M12 3s6 6.3 6 10.5a6 6 0 0 1-12 0C6 9.3 12 3 12 3Z"/>'),
  shield: svg('<path d="M12 3 5 6v5c0 4.5 3 7.5 7 10 4-2.5 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>'),
  layers: svg('<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>'),
  target: svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>'),
  pen: svg('<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13 6 4 4"/>'),
  flask: svg('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M8 15h8"/>'),
  syringe: svg('<path d="m18 3 3 3M17 4l3 3M14 7l3 3M9 12l3 3M6 15l3 3M3 21l4-1 12-12-3-3L4 17l-1 4Z"/><path d="m10 10 4 4"/>'),
  book: svg('<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h14"/>')
};
const LOGO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 7.5 7 10 4-2.5 7-5.5 7-10V6l-7-3Z"/><path d="m8.5 11.5 2.3 2.3 4.7-4.7"/></svg>';
const PULSE_BG = '<svg class="hero-pulse" viewBox="0 0 420 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M0 70h70l18-38 26 76 24-58 16 20h56l18-30 22 52 18-22h132"/></svg>';

/* ===== Unit / butir ===== */
/* 1 layar bisa berisi 1 butir (PG/isian/esai) atau 3 pasang menjodohkan. */
const UNIT = [];
for (const q of Q) {
  if (q.type === "match") q.left.forEach((l, i) => UNIT.push({ no: q.nos[i], q, key: q.id + ":" + l.id, leftId: l.id }));
  else UNIT.push({ no: q.no, q, key: q.id });
}
const TOTAL = UNIT.length;
const units = q => q.type === "match" ? q.left.map(l => q.id + ":" + l.id) : [q.id];
const weight = q => q.type === "match" ? q.left.length : 1;
const norm = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
const hasKey = (nt, k) => { const nk = norm(k); return !!nk && (" " + nt + " ").includes(" " + nk + " "); };
function evalOpen(q, text) {
  const nt = norm(text);
  const groups = q.keys.map(g => g.some(k => hasKey(nt, k)));
  const hits = groups.filter(Boolean).length;
  const mustOk = (q.must || []).every(i => groups[i]);
  return { groups, hits, total: groups.length, mustOk, ok: groups.length > 0 && hits >= q.need && mustOk };
}
function screenScore(q, R) {
  if (q.type === "mc") { const ok = R.a[q.id] === q.k; return { ok, total: 1, arr: [ok] }; }
  if (q.type === "short" || q.type === "essay") { const r = evalOpen(q, R.a[q.id] || ""); return { ok: r.ok, total: 1, arr: [r.ok], detail: r }; }
  const ans = R.a[q.id] || {};
  const arr = q.left.map(l => ans[l.id] === q.key[l.id]);
  const okN = arr.filter(Boolean).length;
  return { ok: okN === q.left.length, total: q.left.length, arr, okN };
}
function isGraded(q, R) {
  if (q.type === "mc") return R.a[q.id] !== undefined;
  return !!R.g[q.id];
}
function answeredUnits(q, R) {
  if (q.type === "mc") return R.a[q.id] !== undefined ? 1 : 0;
  if (q.type === "short" || q.type === "essay") return String(R.a[q.id] || "").trim() ? 1 : 0;
  const ans = R.a[q.id] || {};
  return q.left.filter(l => ans[l.id]).length;
}

/* ===== Penyimpanan & tema ===== */
function readLS(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } }
function writeLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
let S = readLS(KEY, null);
if (!S || typeof S !== "object") S = { h: {}, m: {}, log: [] };
S.h = S.h || {}; S.m = S.m || {}; S.log = S.log || [];
const save = () => writeLS(KEY, S);

const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || "").trim());
let profile = readLS(PROFILE_KEY, null);
let prefill = { name: "", email: "" };
if (profile && typeof profile.name === "string" && profile.name.trim()) prefill.name = profile.name.trim();
if (profile && typeof profile.email === "string" && emailOk(profile.email) && prefill.name) {
  profile = { name: prefill.name, email: profile.email.trim().toLowerCase() };
  prefill = { name: profile.name, email: profile.email };
} else profile = null;

const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wrongScreens = () => Q.filter(q => units(q).some(k => S.h[k] === 0));
const wrongUnits = () => UNIT.filter(u => S.h[u.key] === 0).length;
const marked = () => Q.filter(q => S.m[q.id]);
const leftScreens = () => Q.filter(q => units(q).some(k => S.h[k] === undefined));
let R = null, timer = 0, yes = null;

function effectiveTheme() { const t = document.documentElement.dataset.theme; return t === "dark" ? "dark" : "light"; }
function applyTheme() {
  const dark = effectiveTheme() === "dark";
  const btn = $("#theme");
  btn.innerHTML = dark ? I.sun : I.moon;
  btn.setAttribute("aria-label", dark ? "Ganti ke tema terang" : "Ganti ke tema gelap");
  btn.title = dark ? "Tema terang" : "Tema gelap";
}
$("#theme").addEventListener("click", () => {
  const next = effectiveTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem(THEME_KEY, next); } catch {}
  applyTheme();
});
try {
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    let pref = "auto"; try { pref = localStorage.getItem(THEME_KEY) || "auto"; } catch {}
    if (pref !== "light" && pref !== "dark") {
      document.documentElement.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      applyTheme();
    }
  });
} catch {}

/* ===== Laporan (Google Sheet via Apps Script + WhatsApp) ===== */
function progressSnap() {
  const benar = UNIT.filter(u => S.h[u.key] === 1).length;
  const dikerjakan = UNIT.filter(u => S.h[u.key] !== undefined).length;
  return { progBenar: benar, progDikerjakan: dikerjakan, totalSoal: TOTAL };
}
const newId = () => Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
const getOutbox = () => readLS(OUTBOX_KEY, []);
const setOutbox = v => writeLS(OUTBOX_KEY, v);
function queueOutbox(p) { const q = getOutbox(); if (!q.some(x => x.id === p.id)) q.push(p); setOutbox(q.slice(-30)); }
function removeOutbox(id) { const q = getOutbox(), n = q.filter(x => x.id !== id); if (n.length !== q.length) setOutbox(n); }

function jsonpSend(payload) {
  return new Promise((resolve, reject) => {
    let base;
    try { base = new URL(CONFIG.submitUrl); } catch { reject(new Error("url")); return; }
    const cb = "imunoCb_" + Math.random().toString(36).slice(2, 10);
    const s = document.createElement("script");
    let done = false;
    const finish = (fn, val) => {
      if (done) return; done = true; clearTimeout(to);
      try { delete window[cb]; } catch { window[cb] = undefined; }
      s.remove(); fn(val);
    };
    const to = setTimeout(() => finish(reject, new Error("timeout")), 25000);
    window[cb] = d => finish(resolve, d || { ok: true });
    s.onerror = () => finish(reject, new Error("network"));
    base.searchParams.set("callback", cb);
    base.searchParams.set("d", JSON.stringify(payload));
    s.src = base.toString();
    document.head.appendChild(s);
  });
}
async function sendEvent(payload, opts = {}) {
  if (!CONFIG.submitUrl) return { ok: false, skipped: true };
  payload.app = CONFIG.app || "imunologi-remed";
  payload.id = payload.id || newId();
  payload.time = new Date().toISOString();
  Object.assign(payload, progressSnap());
  try {
    const r = await jsonpSend(payload);
    if (r && r.ok === false) throw new Error(r.error || "server");
    removeOutbox(payload.id);
    return { ok: true };
  } catch (e) {
    if (!opts.noqueue) queueOutbox(payload);
    return { ok: false, error: e };
  }
}
let flushing = false;
function flushOutbox() {
  if (flushing || !CONFIG.submitUrl) return;
  const q = getOutbox();
  if (!q.length) return;
  flushing = true;
  (async () => {
    for (const p of q) {
      try { const r = await jsonpSend(p); if (r && r.ok === false) throw new Error("x"); removeOutbox(p.id); } catch {}
    }
    flushing = false;
  })();
}
function logAccess() {
  if (!profile || !CONFIG.submitUrl) return;
  let sent = false;
  try { sent = sessionStorage.getItem(ACCESS_FLAG) === "1"; } catch {}
  if (sent) return;
  try { sessionStorage.setItem(ACCESS_FLAG, "1"); } catch {}
  sendEvent({ event: "akses", name: profile.name, email: profile.email, cls: profile.email, info: navigator.platform || "" });
}

/* ===== Identitas ===== */
function renderProfile() {
  const p = $("#prof");
  if (!profile) { p.hidden = true; p.innerHTML = ""; return; }
  const words = profile.name.trim().split(/\s+/);
  const initials = words.slice(0, 2).map(w => w[0]).join("").toUpperCase();
  p.innerHTML = `<span class="avatar" aria-hidden="true">${esc(initials)}</span><span class="pname">${esc(words[0])}</span>`;
  p.setAttribute("aria-label", `Identitas: ${profile.name}, ${profile.email}. Ketuk untuk mengubah.`);
  p.title = "Ubah identitas";
}
function openIdentity(force) {
  const dlg = $("#iddlg");
  $("#idtitle").textContent = force ? "Sebelum mulai" : "Ubah identitas";
  $("#idlead").textContent = force ? "Isi nama dan email untuk menyimpan progres belajarmu." : "Perbarui nama atau email yang tercatat.";
  $("#idsave").textContent = force ? "Mulai belajar" : "Simpan";
  $("#idcancel").hidden = !!force;
  $("#idfine").textContent = CONFIG.submitUrl
    ? "Kemajuan tersimpan di browser ini. Laporan latihan dikirim ke dosen saat kamu menyelesaikan sesi." + (CONFIG.waNumber ? " Kamu juga bisa mengirim laporan lewat WhatsApp dari layar hasil." : "")
    : CONFIG.waNumber
      ? "Kemajuan tersimpan di browser ini. Di layar hasil tersedia tombol untuk mengirim laporan lewat WhatsApp; data baru dibagikan bila tombol itu kamu tekan."
      : "Kemajuan tersimpan di browser ini. Tidak ada data yang dikirim ke server.";
  $("#idname").value = profile ? profile.name : prefill.name;
  $("#idemail").value = profile ? profile.email : prefill.email;
  $("#iderr").hidden = true;
  if (!dlg.open) dlg.showModal();
  if (force) setTimeout(() => { try { (prefill.name && !profile ? $("#idemail") : $("#idname")).focus(); } catch {} }, 30);
}
$("#idform").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#idname").value.trim().replace(/\s+/g, " ");
  const email = $("#idemail").value.trim().toLowerCase();
  const err = msg => { $("#iderr").textContent = msg; $("#iderr").hidden = false; };
  if (name.length < 2) { err("Nama wajib diisi (minimal 2 huruf)."); $("#idname").focus(); return; }
  if (!email) { err("Email wajib diisi."); $("#idemail").focus(); return; }
  if (!emailOk(email)) { err("Format email belum benar. Contoh: nama@email.com."); $("#idemail").focus(); return; }
  const isNew = !profile;
  const changed = isNew || profile.name !== name || profile.email !== email;
  profile = { name, email };
  writeLS(PROFILE_KEY, profile);
  $("#iddlg").close();
  renderProfile();
  if (isNew) {
    try { sessionStorage.setItem(ACCESS_FLAG, "1"); } catch {}
    sendEvent({ event: "akses", name, email, cls: email, info: "daftar baru" });
    menu();
  } else if (changed) {
    sendEvent({ event: "identitas", name, email, cls: email, info: "perubahan identitas" });
    menu();
  }
});
$("#idcancel").addEventListener("click", () => { if (profile) $("#iddlg").close(); });
$("#iddlg").addEventListener("cancel", e => { if (!profile) e.preventDefault(); });
$("#prof").addEventListener("click", () => openIdentity(false));

/* ===== Utilitas tampilan ===== */
const fmtDate = ts => new Date(ts).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const fmtFull = ts => new Date(ts).toLocaleString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
const fmtDur = s => s >= 3600 ? `${Math.floor(s / 3600)} jam ${Math.floor(s % 3600 / 60)} menit` : s >= 60 ? `${Math.floor(s / 60)} menit ${s % 60} detik` : `${s} detik`;
function ringSvg(pct) {
  const r = 42, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="8"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--ring)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><span class="rt"><b>${pct}%</b><span>benar</span></span>`;
}
function fig(key) {
  const f = IMG[key];
  if (!f) return "";
  const cap = f.cap + " Sumber: " + f.source;
  return `<figure><img src="${esc(f.src)}" alt="${esc(f.cap)}" data-z data-cap="${esc(cap)}" loading="lazy" decoding="async"><figcaption>${esc(f.cap)} <span>Sumber: ${esc(f.source)} Ketuk gambar untuk memperbesar.</span></figcaption></figure>`;
}
function ask(m, f) { $("#am").textContent = m; yes = f; $("#ask").showModal(); $("#ay").focus(); }
const noLabel = q => q.type === "match" ? `${q.nos[0]}-${q.nos[q.nos.length - 1]}` : String(q.no);
const typeLabel = q => q.type === "mc" ? "Pilihan ganda" : q.type === "short" ? "Isian singkat" : q.type === "match" ? "Menjodohkan" : "Esai";

/* ===== Menu utama ===== */
function menu() {
  clearInterval(timer);
  R = null;
  $("#home").hidden = true;
  $("#prof").hidden = !profile;
  const ok = UNIT.filter(u => S.h[u.key] === 1).length;
  const done = UNIT.filter(u => S.h[u.key] !== undefined).length;
  const left = TOTAL - done, wScreens = wrongScreens(), wUnits = wrongUnits(), m = marked().length, lScreens = leftScreens();
  const pct = Math.round(ok / TOTAL * 100);
  const wts = { mc: 0, short: 0, match: 0, essay: 0 };
  Q.forEach(q => { wts[q.type] += weight(q); });
  const nSets = Q.filter(q => q.type === "match").length;
  const first = profile ? profile.name.trim().split(/\s+/)[0] : "";
  const cta = left === 0 ? "Ulangi semua soal" : done === 0 ? "Mulai belajar" : `Lanjutkan belajar (sisa ${left} butir)`;
  const htitle = done === 0 ? "Mulai latihanmu" : left ? "Lanjutkan latihanmu" : "Latihan selesai, ulangi yuk";
  const hsub = done === 0
    ? `Kerjakan ${TOTAL} butir soal berbentuk kasus. Pilih topik atau langsung mulai dari awal; pembahasan muncul setelah menjawab.`
    : left ? "Progresmu sudah tersimpan. Lanjutkan butir yang belum dikerjakan."
    : "Semua butir sudah pernah dikerjakan. Ulangi kapan saja untuk menguatkan ingatan.";
  const hist = S.log.slice(-5).reverse();
  const historyHtml = hist.length ? `<div class="sec-head"><h2>Riwayat terakhir</h2><span>di perangkat ini</span></div><div class="hist">` +
    hist.map(h => `<div class="hrow"><div><b>${esc(h.mode)}${h.topic && h.topic !== "Semua" ? " · " + esc(h.topic) : ""}</b><small>${fmtDate(h.at)}</small></div><span class="score ${h.pct >= 75 ? "ok" : h.pct >= 50 ? "mid" : "no"}">${h.ok}/${h.total} · ${h.pct}%</span></div>`).join("") + `</div>` : "";

  app.innerHTML = `
  <section class="hero">
    ${PULSE_BG}
    <div class="hero-top">
      <div class="hero-copy">
        <p class="hello">Halo, ${esc(first)}</p>
        <h2>${htitle}</h2>
        <p class="hero-sub">${hsub}</p>
      </div>
      <div class="ring" role="img" aria-label="${pct}% butir sudah dijawab benar">${ringSvg(pct)}</div>
    </div>
    <div class="hero-stats">
      <div><b>${ok}</b><span>benar</span></div>
      <div><b>${wUnits}</b><span>perlu diulang</span></div>
      <div><b>${left}</b><span>belum dikerjakan</span></div>
    </div>
    <button type="button" class="btn hero-cta" data-g="lanjut">${cta} ${I.arrowRight}</button>
  </section>

  <div class="fmt" aria-label="Komposisi soal">
    <div><span class="fico">${I.grid}</span><span><b>${wts.mc}</b><span>Pilihan ganda</span></span></div>
    <div><span class="fico">${I.pen}</span><span><b>${wts.short}</b><span>Isian singkat</span></span></div>
    <div><span class="fico">${I.layers}</span><span><b>${wts.match}</b><span>Pasang menjodohkan</span></span></div>
    <div><span class="fico">${I.book}</span><span><b>${wts.essay}</b><span>Esai kasus</span></span></div>
  </div>

  <div class="tiles">
    <button type="button" class="tile" data-g="salah" ${wScreens.length ? "" : "disabled"}><span class="tico">${I.refresh}</span><span class="tbody"><b>Ulangi yang salah</b><small>${wScreens.length ? wScreens.length + " layar · " + wUnits + " butir perlu diulang" : "Belum ada yang salah"}</small></span></button>
    <button type="button" class="tile" data-g="tanda" ${m ? "" : "disabled"}><span class="tico">${I.bookmark}</span><span class="tbody"><b>Soal yang ditandai</b><small>${m ? m + " layar ditandai" : "Belum ada yang ditandai"}</small></span></button>
    <button type="button" class="tile exam" data-g="ujian"><span class="tico">${I.clock}</span><span class="tbody"><b>Simulasi ujian</b><small>${TOTAL} butir · 60 menit</small></span></button>
  </div>

  <div class="sec-head"><h2>Latihan per topik</h2><span>${Object.keys(TOPICS).length} topik</span></div>
  <div class="topics">${Object.keys(TOPICS).map(t => {
    const tu = UNIT.filter(u => u.q.topic === t);
    const k = tu.filter(u => S.h[u.key] === 1).length;
    return `<button type="button" class="topic" data-t="${t}"><span class="tico">${I[TOPICS[t].icon] || I.pulse}</span><span class="tbody"><b>${esc(TOPICS[t].name)}</b><span class="subrow"><small>${TOPICS[t].chapter}</small><small>${k}/${tu.length} benar</small></span><span class="bar"><i style="width:${tu.length ? k / tu.length * 100 : 0}%"></i></span></span><span class="chev" aria-hidden="true">${I.chevR}</span></button>`;
  }).join("")}</div>

  ${historyHtml}

  <footer>
    <p class="footer-note"><b>Tentang soal:</b> ${TOTAL} butir disusun dari materi kuliah Imunologi 2026 (Bab 01-06 dan 08-11), bukan soal resmi dosen. Komposisi: ${wts.mc} pilihan ganda, ${wts.short} isian singkat, ${nSets} set menjodohkan (${wts.match} pasang), dan ${wts.essay} esai — semuanya berbentuk kasus.</p>
    <p class="footer-note"><b>Penilaian:</b> isian, esai, dan sebagian kata kunci esai dinilai otomatis berdasarkan kata kunci; gunakan rubrik dan jawaban model untuk menilai sendiri secara jujur. Pembahasan lengkap muncul setelah menjawab (atau setelah ujian dikumpulkan).</p>
    <p class="footer-note">Kemajuan tersimpan di browser perangkat ini.</p>
    <button type="button" class="btn ghost sm" id="reset">${I.trash}Hapus kemajuan</button>
  </footer>`;
  scrollTo(0, 0);
}

/* ===== Memulai sesi ===== */
function start(list, exam, meta) {
  if (!list.length) return;
  R = {
    l: list, exam, i: 0, a: {}, g: {}, done: false,
    end: exam ? Date.now() + 60 * 6e4 : 0,
    meta: meta || { mode: exam ? "Simulasi ujian" : "Belajar", topic: "Semua" },
    started: Date.now(), logged: false
  };
  for (const q of list) {
    if (q.type === "match") R.a[q.id] = {};
    else if (q.type === "short" || q.type === "essay") R.a[q.id] = "";
  }
  clearInterval(timer);
  if (exam) timer = setInterval(tick, 1000);
  show();
  scrollTo(0, 0);
}
function tick() {
  if (!R || !R.exam || R.done) return;
  const s = Math.max(0, Math.round((R.end - Date.now()) / 1000));
  const e = $("#clock");
  if (e) {
    e.innerHTML = I.clock + `<span>${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}</span>`;
    e.classList.toggle("warn", s <= 300 && s > 60);
    e.classList.toggle("danger", s <= 60);
  }
  if (!s) finish();
}
const G = {
  lanjut: () => {
    const l = leftScreens();
    start(l.length ? l : Q, false, { mode: l.length && l.length < Q.length ? "Lanjutkan belajar" : l.length ? "Belajar" : "Ulangi semua", topic: "Semua" });
  },
  salah: () => start(wrongScreens(), false, { mode: "Ulangi yang salah", topic: "Semua" }),
  tanda: () => start(marked(), false, { mode: "Soal ditandai", topic: "Semua" }),
  ujian: () => start(shuf(Q), true, { mode: "Simulasi ujian", topic: "Semua" })
};
/* ===== Layar soal ===== */
function storeScreenResult(q) {
  const res = screenScore(q, R);
  units(q).forEach((k, i) => { S.h[k] = res.arr[i] ? 1 : 0; });
  save();
}
function showErr(msg) {
  const e = $("#anserr");
  if (e) { e.textContent = msg; e.hidden = false; try { e.scrollIntoView({ block: "nearest" }); } catch {} }
}
function keyLabel(g) { const s = String(g[0] || ""); return s.charAt(0).toUpperCase() + s.slice(1); }

function renderMC(q, open) {
  const a = R.a[q.id];
  const correctLetter = "ABCDE"[q.k];
  let h = `<div class="opts">`;
  h += q.o.map((text, x) => {
    const good = x === q.k, me = x === a;
    let cls = "o", tag = "", ico = "";
    if (open) {
      cls += " open";
      if (good) { cls += " ok"; tag = me ? "Jawabanmu, benar" : "Jawaban yang benar"; ico = I.check; }
      else if (me) { cls += " no"; tag = "Jawabanmu, salah"; ico = I.x; }
      else cls += " off";
    } else if (me) cls += " sel";
    return `<button type="button" class="${cls}" data-o="${x}" ${open ? "disabled" : ""}>
      <span class="obadge">${"ABCDE"[x]}</span>
      <span class="obody"><span class="otext">${esc(text)}</span>${tag ? `<span class="otag">${tag}</span>` : ""}${open ? `<span class="oexp">${esc(q.e[x])}</span>` : ""}</span>
      ${ico ? `<span class="oico">${ico}</span>` : ""}
    </button>`;
  }).join("");
  h += `</div>`;
  return h;
}

function renderOpen(q, open) {
  const val = R.a[q.id] || "";
  const isEssay = q.type === "essay";
  let h = `<div class="answerbox ${isEssay ? "essay" : ""}">
    <label for="ans">${isEssay ? "Jawaban esaimu" : "Jawaban singkatmu"}</label>
    <textarea id="ans" rows="${isEssay ? 8 : 3}" maxlength="${isEssay ? 4000 : 500}" spellcheck="true" ${open ? "disabled" : ""} placeholder="${esc(q.placeholder || "Tulis jawaban di sini...")}">${esc(val)}</textarea>
    <p class="fielderr" id="anserr" role="alert" hidden></p>`;
  if (!open && !R.exam) {
    h += `<p class="hint">Tulis dengan kata-katamu sendiri, lalu tekan <b>Periksa jawaban</b>. Isian dan esai dinilai otomatis dari kata kunci; bandingkan juga dengan jawaban model dan rubrik.</p>
      <div class="row"><button type="button" class="btn primary" id="check">${I.check}Periksa jawaban</button></div>`;
  } else if (!open && R.exam) {
    h += `<p class="hint">Jawaban tersimpan otomatis. Pembahasan dan rubrik muncul setelah ujian dikumpulkan.</p>`;
  }
  h += `</div>`;
  return h;
}

function renderMatch(q, open) {
  const ans = R.a[q.id] || {};
  let h = `<div class="matchbox"><div class="pool"><h4>Pilihan jawaban</h4><ol>` +
    q.right.map(r => `<li><b>${r.id}</b><span>${esc(r.text)}</span></li>`).join("") + `</ol></div>`;
  q.left.forEach((l, i) => {
    const val = ans[l.id] || "";
    let cls = "mrow", tag = "";
    if (open) {
      const good = val === q.key[l.id];
      cls += good ? " ok" : " no";
      tag = good ? "Benar" : `Belum tepat. Jawaban benar: ${q.key[l.id]}.`;
    }
    h += `<div class="${cls}">
      <div class="mtop"><span class="obadge">${i + 1}</span><span class="mleft">${esc(l.text)}</span></div>
      <select data-m="${l.id}" aria-label="Pasangan untuk ${esc(l.text)}" ${open ? "disabled" : ""}>
        <option value="">Pilih pasangan...</option>
        ${q.right.map(r => `<option value="${r.id}" ${val === r.id ? "selected" : ""}>${r.id}. ${esc(r.text)}</option>`).join("")}
      </select>
      ${tag ? `<span class="mtag">${esc(tag)}</span>` : ""}
      ${open ? `<p class="mexp"><b>${q.key[l.id]}</b> — ${esc(q.exp[l.id])}</p>` : ""}
    </div>`;
  });
  h += `</div>`;
  if (!open && !R.exam) {
    h += `<p class="fielderr" id="anserr" role="alert" hidden></p><div class="qactions"><button type="button" class="btn primary" id="check">${I.check}Periksa pasangan</button></div>`;
  } else if (!open && R.exam) {
    h += `<p class="hint">Pilihan tersimpan otomatis. Pembahasan muncul setelah ujian dikumpulkan.</p>`;
  }
  return h;
}

function explainBody(q) {
  let h = `<div class="explain">`;
  if (q.c) h += `<h3>Konsep inti</h3><p>${esc(q.c)}</p>`;
  if (q.a) h += `<h3>Alurnya</h3><ul class="flow">${q.a.split("→").map(s => `<li>${esc(s.trim())}</li>`).join(`<li class="arr" aria-hidden="true">${I.arrowRight}</li>`)}</ul>`;
  if (q.h) h += `<h3>Cara menghafal</h3><div class="tip">${I.bulb}<p>${esc(q.h)}</p></div>`;
  if (q.i) h += fig(q.i);
  h += `</div>`;
  return h;
}

function renderFeedback(q) {
  const res = screenScore(q, R);
  let h = `<div id="bahas">`;
  if (q.type === "mc") {
    const a = R.a[q.id];
    let vCls, vIcon, vTitle, vSub;
    if (a === undefined) { vCls = "skip"; vIcon = I.minus; vTitle = "Tidak dijawab"; vSub = `Jawaban benar: ${"ABCDE"[q.k]}.`; }
    else if (a === q.k) { vCls = "good"; vIcon = I.check; vTitle = "Benar"; vSub = "Jawabanmu tepat."; }
    else { vCls = "bad"; vIcon = I.x; vTitle = "Belum tepat"; vSub = `Jawaban benar: ${"ABCDE"[q.k]}.`; }
    h += `<div class="verdict ${vCls}" role="status"><span class="vico">${vIcon}</span><div><b>${vTitle}</b><p>${vSub}</p></div></div>`;
  } else if (q.type === "short" || q.type === "essay") {
    const d = res.detail;
    const good = res.ok;
    const musts = q.must || [];
    const mustFail = !d.mustOk;
    const title = good ? (q.type === "essay" ? "Jawaban cukup lengkap" : "Jawaban cukup") : (mustFail ? "Belum lengkap: ada bagian wajib yang terlewat" : "Jawaban belum lengkap");
    const sub = `Kata kunci terpenuhi: ${d.hits} dari ${d.total}${musts.length ? " (kelompok bertanda * wajib)" : ""}. Minimal ${q.need} kelompok kata kunci. ` + (q.type === "essay" ? "Nilai otomatis ini perkiraan; bandingkan dengan rubrik di bawah." : "Bandingkan dengan jawaban model di bawah.");
    h += `<div class="verdict ${good ? "good" : "bad"}" role="status"><span class="vico">${good ? I.check : I.x}</span><div><b>${title}</b><p>${esc(sub)}</p></div></div>`;
    h += `<div class="kwgrid">` + q.keys.map((g, i) => {
      const hit = d.groups[i], must = musts.includes(i);
      return `<span class="kw ${hit ? "hit" : "miss"}" title="${hit ? "Kata kunci terpenuhi" : "Kata kunci belum muncul"}">${hit ? I.check : I.minus}${esc(keyLabel(g))}${must ? " *" : ""}</span>`;
    }).join("") + `</div>`;
    h += `<div class="model"><h3>Jawaban model</h3><p>${esc(q.sample)}</p></div>`;
    if (q.rubrik && q.rubrik.length) {
      h += `<div class="model"><h3>Rubrik penilaian esai</h3><ol class="rubrik">${q.rubrik.map(r => `<li>${esc(r)}</li>`).join("")}</ol></div>`;
    }
  } else {
    const good = res.ok;
    h += `<div class="verdict ${good ? "good" : "bad"}" role="status"><span class="vico">${good ? I.check : I.x}</span><div><b>${good ? "Semua pasangan benar" : `Baru ${res.okN} dari ${res.total} pasangan benar`}</b><p>${good ? "Pemasanganmu tepat." : "Pelajari kembali pasangan yang masih keliru di bawah, lalu coba lagi saat mengulang."}</p></div></div>`;
  }
  h += explainBody(q) + `</div>`;
  return h;
}

function show() {
  $("#home").hidden = false;
  $("#prof").hidden = true;
  const q = R.l[R.i];
  const open = R.done || (!R.exam && isGraded(q, R));
  const noText = q.type === "match" ? noLabel(q).replace("-", "-") : String(q.no);
  const progressNo = q.type === "match" ? q.nos[q.nos.length - 1] : q.no;
  let h = `<section class="quiz">
    <div class="qmeta">
      <div class="qmeta-l">
        <span class="pill">${esc(TOPICS[q.topic].name)}</span>
        <span class="qcount">Butir <b>${esc(noText)}</b> dari ${TOTAL}</span>
        <span class="qname">${esc(typeLabel(q))}</span>
      </div>
      <div class="qmeta-r">
        ${R.exam && !R.done ? `<span class="clock" id="clock" aria-label="Sisa waktu"></span>` : ""}
        <button type="button" class="btn ghost sm ${S.m[q.id] ? "on" : ""}" id="mark" aria-pressed="${!!S.m[q.id]}">${I.bookmark}${S.m[q.id] ? "Ditandai" : "Tandai"}</button>
        <button type="button" class="btn ghost sm" id="list">${I.grid}Nomor</button>
      </div>
    </div>
    <div class="bar lg" role="progressbar" aria-valuemin="0" aria-valuemax="${TOTAL}" aria-valuenow="${progressNo}" aria-label="Kemajuan butir"><i style="width:${progressNo / TOTAL * 100}%"></i></div>
    <article class="qcard"><div class="q">${esc(q.q)}</div></article>`;

  if (q.type === "mc") h += renderMC(q, open);
  else if (q.type === "short" || q.type === "essay") h += renderOpen(q, open);
  else h += renderMatch(q, open);

  if (open) h += renderFeedback(q);

  const last = R.i === R.l.length - 1;
  const finLabel = R.done && R.sum ? "Lihat hasil" : R.exam ? "Kumpulkan" : "Selesai";
  h += `<div class="nav"><button type="button" class="btn ghost" id="prev" ${R.i ? "" : "disabled"}>${I.chevL}Sebelumnya</button>` +
    (last ? `<button type="button" class="btn primary" id="fin">${finLabel}${I.chevR}</button>`
          : `<button type="button" class="btn primary" id="next">Berikutnya${I.chevR}</button>`) + `</div></section>`;
  app.innerHTML = h;
  if (R.exam && !R.done) tick();
}

function answer(x) {
  if (!R || R.done) return;
  const q = R.l[R.i];
  if (q.type !== "mc") return;
  if (!R.exam && R.a[q.id] !== undefined) return;
  if (R.exam && R.a[q.id] === x) return;
  R.a[q.id] = x;
  if (!R.exam) storeScreenResult(q);
  const y = scrollY;
  show();
  scrollTo(0, y);
}

function checkOpen() {
  if (!R || R.done) return;
  const q = R.l[R.i];
  if (R.exam || q.type === "mc") return;
  if (q.type === "short" || q.type === "essay") {
    const t = String(R.a[q.id] || "").trim();
    if (t.length < 2) { showErr(q.type === "essay" ? "Tulis jawaban esaimu terlebih dahulu (minimal beberapa kata)." : "Tulis jawaban singkatmu terlebih dahulu."); return; }
  } else if (q.type === "match") {
    const ans = R.a[q.id] || {};
    if (!q.left.every(l => ans[l.id])) { showErr("Pilih pasangan untuk semua kolom sebelum memeriksa."); return; }
  }
  R.g[q.id] = true;
  storeScreenResult(q);
  const y = scrollY;
  show();
  scrollTo(0, y);
}

/* ===== Navigasi & daftar nomor ===== */
function go(i) {
  if (!R || i < 0 || i >= R.l.length) return;
  R.i = i;
  show();
  scrollTo(0, 0);
}
function screenState(q) {
  if (R.exam && !R.done) {
    if (q.type === "match") return q.left.some(l => (R.a[q.id] || {})[l.id]) ? "ans" : "";
    if (q.type === "mc") return R.a[q.id] !== undefined ? "ans" : "";
    return String(R.a[q.id] || "").trim() ? "ans" : "";
  }
  const st = units(q).map(k => S.h[k]);
  if (st.length && st.every(x => x === 1)) return "ok";
  if (st.some(x => x === 0)) return "no";
  if (st.some(x => x !== undefined)) return "ans";
  return "";
}
function openNav() {
  if (!R) return;
  $("#navsub").textContent = `Pilih nomor soal. ${R.l.length} layar · ${TOTAL} butir.`;
  $("#navlegend").innerHTML = `<span><i class="dot ok"></i>Benar</span><span><i class="dot no"></i>Perlu diulang</span><span><i class="dot ans"></i>Sudah dijawab</span><span><i class="dot cur"></i>Sedang dikerjakan</span>`;
  $("#navgrid").innerHTML = R.l.map((q, i) => {
    const st = screenState(q);
    return `<button type="button" data-j="${i}" class="${st}${i === R.i ? " cur" : ""}" aria-label="Soal ${noLabel(q)}${st === "ok" ? ", benar" : st === "no" ? ", perlu diulang" : ""}"${i === R.i ? ' aria-current="true"' : ""}>${noLabel(q)}</button>`;
  }).join("");
  const notYet = R.l.filter(q => screenState(q) === "").length;
  $("#navfoot").innerHTML = `<div class="result-note">${notYet ? `${notYet} layar belum dikerjakan pada sesi ini.` : "Semua layar pada sesi ini sudah dijawab."}</div>`;
  $("#navdlg").showModal();
}
function closeNav() { const d = $("#navdlg"); if (d.open) d.close(); }

/* ===== Menyelesaikan sesi ===== */
function countUnanswered() {
  return R.l.filter(q => {
    if (q.type === "match") { const a = R.a[q.id] || {}; return !q.left.every(l => a[l.id]); }
    if (q.type === "mc") return R.a[q.id] === undefined;
    return !String(R.a[q.id] || "").trim();
  }).length;
}
function gradeAll() {
  for (const q of R.l) {
    R.g[q.id] = true;
    const res = screenScore(q, R);
    units(q).forEach((k, i) => { S.h[k] = res.arr[i] ? 1 : 0; });
  }
  save();
}
function finish(check) {
  if (!R) return;
  if (R.exam && !R.done) {
    const k = countUnanswered();
    R.unansweredN = k;
    if (check && k) { ask(`${k} layar belum dijawab. Kumpulkan sekarang? Jawaban kosong dihitung salah.`, () => finish()); return; }
    clearInterval(timer);
    if ($("#ask").open) $("#ask").close();
    if ($("#navdlg").open) $("#navdlg").close();
    gradeAll();
    R.done = true;
  } else {
    if (R.done && R.sum) { renderResult(R.sum); return; }
    clearInterval(timer);
    if ($("#ask").open) $("#ask").close();
    if ($("#navdlg").open) $("#navdlg").close();
    R.done = true;
  }
  const d = R.exam ? R.l : R.l.filter(q => answeredUnits(q, R) > 0);
  if (!d.length) { menu(); return; }
  let ok = 0, total = 0;
  d.forEach(q => { const r = screenScore(q, R); ok += r.arr.filter(Boolean).length; total += r.total; });
  const pct = total ? Math.round(ok / total * 100) : 0;
  if (R.dur === undefined) R.dur = Math.max(1, Math.round((Date.now() - R.started) / 1000));
  const unanswered = R.exam ? (R.unansweredN || 0) : 0;
  const sum = R.sum || (R.sum = {
    at: Date.now(), mode: R.meta.mode, topic: R.meta.topic || "Semua",
    ok, total, pct, dur: R.dur, list: d, answers: R.a, unanswered
  });
  if (!R.logged && total) {
    R.logged = true;
    S.log.push({ at: sum.at, mode: sum.mode, topic: sum.topic, ok: sum.ok, total: sum.total, pct: sum.pct });
    S.log = S.log.slice(-30);
    save();
    sum.payload = {
      event: "selesai",
      name: profile ? profile.name : "",
      email: profile ? profile.email : "",
      cls: profile ? profile.email : "",
      mode: sum.mode, topic: sum.topic,
      benar: sum.ok, total: sum.total, nilai: sum.pct, durasi: sum.dur,
      detail: d.map(q => {
        const id = q.type === "match" ? noLabel(q) : String(q.no);
        if (q.type === "mc") return id + ":" + (R.a[q.id] === undefined ? "-" : "ABCDE"[R.a[q.id]]);
        if (q.type === "match") return id + ":" + q.left.map(l => (R.a[q.id] || {})[l.id] || "-").join("");
        return id + ":" + (String(R.a[q.id] || "").trim() ? "diisi" : "-");
      }).join(" "),
      info: unanswered ? unanswered + " layar tidak dijawab" : ""
    };
    sum.report = CONFIG.submitUrl ? sendEvent(sum.payload) : null;
  }
  renderResult(sum);
}

function renderResult(sum) {
  $("#home").hidden = true;
  $("#prof").hidden = !profile;
  const d = sum.list, ok = sum.ok, total = sum.total, pct = sum.pct;
  const wrongUnits = total - ok;
  const title = pct >= 80 ? "Luar biasa" : pct >= 65 ? "Kerja bagus" : pct >= 50 ? "Sudah di jalur yang benar" : "Ayo ulangi lagi";
  const first = profile ? profile.name.trim().split(/\s+/)[0] : "";
  let h = `<section class="res">
    <div class="res-hero">
      <div class="ring big" role="img" aria-label="Nilai ${pct} persen">${ringSvg(pct)}</div>
      <div class="res-txt">
        <span class="pill onhero">${esc(sum.mode)}${sum.topic && sum.topic !== "Semua" ? " · " + esc(sum.topic) : ""}</span>
        <h2>${title}${first ? ", " + esc(first) : ""}</h2>
        <p>${ok} benar dari ${total} butir${sum.unanswered ? `, ${sum.unanswered} layar tidak dijawab` : ""} · waktu ${fmtDur(sum.dur)}</p>
      </div>
    </div>
    <div class="res-actions">
      <button type="button" class="btn primary" id="rs" ${wrongUnits ? "" : "disabled"}>${I.refresh}Latih yang salah (${wrongUnits})</button>
      ${R.exam ? `<button type="button" class="btn ghost" id="rv">${I.grid}Lihat pembahasan</button>` : ""}
      <button type="button" class="btn ghost" id="bm">${I.arrowLeft}Kembali ke menu</button>
    </div>
    <div id="report"></div>
    <div class="sec-head"><h2>Hasil per topik</h2><span>${ok} dari ${total} butir benar</span></div>
    <div class="res-topics">` +
    Object.keys(TOPICS).map(t => {
      const l = d.filter(q => q.topic === t);
      if (!l.length) return "";
      let k = 0, n = 0;
      l.forEach(q => { const r = screenScore(q, R); k += r.arr.filter(Boolean).length; n += r.total; });
      const p = n ? Math.round(k / n * 100) : 0;
      return `<div class="rt-row"><div class="rt-top"><b>${esc(TOPICS[t].name)}</b><span>${k}/${n} butir</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`;
    }).join("") + `</div>
    <div class="result-note">Penilaian butir isian dan esai memakai pencocokan kata kunci; anggap hasilnya sebagai perkiraan. Untuk esai, bandingkan jawabanmu dengan rubrik dan jawaban model dengan jujur.</div>
  </section>`;
  app.innerHTML = h;
  scrollTo(0, 0);
  if (sum.report) {
    renderReport(sum, "sending");
    sum.report.then(r => renderReport(sum, r && r.ok ? "ok" : "err"));
  } else {
    renderReport(sum, "");
  }
}

function renderReport(sum, state) {
  const box = $("#report");
  if (!box) return;
  if (!CONFIG.submitUrl && !CONFIG.waNumber) { box.innerHTML = ""; return; }
  let html = `<div class="report">`;
  if (CONFIG.submitUrl) {
    html += `<div class="rep-row">`;
    if (state === "sending") html += `<span class="rep-ico spin">${I.refresh}</span><div><b>Mengirim laporan ke dosen</b><small>Nama dan nilaimu sedang dicatat.</small></div>`;
    else if (state === "ok") html += `<span class="rep-ico good">${I.check}</span><div><b>Laporan terkirim</b><small>Nama, email, dan nilaimu sudah tercatat untuk dosen.</small></div>`;
    else if (state === "err") html += `<span class="rep-ico bad">${I.alert}</span><div><b>Laporan belum terkirim</b><small>Periksa koneksi internet, lalu coba kirim ulang.</small></div><button type="button" class="btn ghost sm" id="retry">${I.refresh}Kirim ulang</button>`;
    else html += `<span class="rep-ico good">${I.check}</span><div><b>Hasil tersimpan</b><small>Hasil latihanmu tercatat di perangkat ini.</small></div>`;
    html += `</div>`;
  }
  if (CONFIG.waNumber) {
    const snap = progressSnap();
    const salah = [];
    sum.list.forEach(q => {
      const r = screenScore(q, R);
      if (q.type === "match") q.left.forEach((l, i) => { if (!r.arr[i]) salah.push(q.nos[i]); });
      else if (!r.ok) salah.push(q.no);
    });
    const lines = [
      "Laporan Latihan Remedial Imunologi",
      `Nama: ${profile ? profile.name : "-"}`,
      ...(profile && profile.email ? [`Email: ${profile.email}`] : []),
      `Mode: ${sum.mode}${sum.topic && sum.topic !== "Semua" ? " - " + sum.topic : ""}`,
      `Waktu: ${fmtFull(sum.at)}`,
      `Hasil: ${sum.ok}/${sum.total} butir benar (${sum.pct}%)`,
      `Progres total: ${snap.progBenar}/${snap.totalSoal} butir benar`
    ];
    if (salah.length) lines.push(`Perlu diulang (nomor): ${salah.join(", ")}`);
    html += `<a class="btn wa" href="https://wa.me/${encodeURIComponent(CONFIG.waNumber)}?text=${encodeURIComponent(lines.join("\n"))}" target="_blank" rel="noopener">${I.chat}Kirim laporan via WhatsApp</a>`;
  }
  html += `</div>`;
  box.innerHTML = html;
  const rt = $("#retry");
  if (rt) rt.addEventListener("click", async () => {
    renderReport(sum, "sending");
    const r = await sendEvent(sum.payload, { noqueue: true });
    renderReport(sum, r && r.ok ? "ok" : "err");
  });
}

/* ===== Klik, input, papan ketik ===== */
document.addEventListener("click", e => {
  if (e.target.closest("#zx")) { $("#zoom").close(); return; }
  const z = e.target.closest("[data-z]");
  if (z) {
    const zi = $("#zi");
    zi.src = z.src; zi.alt = z.alt || "Gambar diperbesar";
    $("#zc").textContent = z.dataset.cap || "";
    $("#zoom").showModal();
    return;
  }
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.g) { G[d.g](); return; }
  if (d.t && TOPICS[d.t]) { start(Q.filter(q => q.topic === d.t), false, { mode: "Belajar", topic: TOPICS[d.t].name }); return; }
  if (d.o !== undefined) { answer(+d.o); return; }
  if (d.j !== undefined) { closeNav(); go(+d.j); return; }
  switch (b.id) {
    case "home":
      if (R && R.exam && !R.done) ask("Simulasi belum dikumpulkan dan jawabanmu akan hilang. Keluar?", menu);
      else menu();
      break;
    case "bm": menu(); break;
    case "prev": go(R.i - 1); break;
    case "next": go(R.i + 1); break;
    case "fin":
      if (R.done && R.sum) renderResult(R.sum);
      else finish(true);
      break;
    case "rv": go(0); break;
    case "rs":
      start(R.l.filter(q => { const r = screenScore(q, R); return r.arr.some(x => !x); }), false, { mode: "Ulangi yang salah", topic: "Semua" });
      break;
    case "mark": {
      const id = R.l[R.i].id;
      if (S.m[id]) delete S.m[id]; else S.m[id] = 1;
      save();
      const y = scrollY; show(); scrollTo(0, y);
      break;
    }
    case "list": openNav(); break;
    case "navclose": closeNav(); break;
    case "check": checkOpen(); break;
    case "reset":
      ask("Hapus semua kemajuan, tanda, dan riwayat latihan di perangkat ini?", () => {
        S = { h: {}, m: {}, log: [] };
        save();
        menu();
      });
      break;
  }
});

document.addEventListener("input", e => {
  if (!R || e.target.id !== "ans") return;
  const q = R.l[R.i];
  if (q.type !== "short" && q.type !== "essay") return;
  R.a[q.id] = e.target.value;
  const er = $("#anserr");
  if (er) er.hidden = true;
});

document.addEventListener("change", e => {
  if (!R) return;
  const sel = e.target.closest && e.target.closest("select[data-m]");
  if (!sel) return;
  const q = R.l[R.i];
  if (q.type !== "match") return;
  R.a[q.id] = R.a[q.id] || {};
  R.a[q.id][sel.dataset.m] = sel.value;
  const er = $("#anserr");
  if (er) er.hidden = true;
});

document.addEventListener("keydown", e => {
  if (!R || $("#zoom").open || $("#ask").open || $("#iddlg").open || $("#navdlg").open || !$(".nav")) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tg = e.target && e.target.tagName;
  if (tg === "TEXTAREA" || tg === "INPUT" || tg === "SELECT") return;
  if (R.done) return;
  if (e.key.length === 1) {
    const k = "abcde".indexOf(e.key.toLowerCase());
    const q = R.l[R.i];
    if (k >= 0 && q.type === "mc") { e.preventDefault(); answer(k); }
  } else if (e.key === "ArrowRight") go(R.i + 1);
  else if (e.key === "ArrowLeft") go(R.i - 1);
});

/* Backdrop dialog */
["#zoom", "#navdlg", "#ask"].forEach(sel => {
  const dlg = $(sel);
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
});
$("#ay").addEventListener("click", () => { const f = yes; yes = null; $("#ask").close(); if (f) f(); });
$("#an").addEventListener("click", () => { yes = null; $("#ask").close(); });
$("#ask").addEventListener("cancel", () => { yes = null; });

/* ===== Mulai ===== */
document.querySelectorAll(".js-logo").forEach(el => { el.innerHTML = LOGO; });
applyTheme();
renderProfile();
menu();
if (!profile) {
  openIdentity(true);
} else {
  flushOutbox();
  logAccess();
}

})();
