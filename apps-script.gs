/**
 * PELACAK LATIHAN REMEDIAL IMUNOLOGI
 * Tempel seluruh kode ini di Google Sheet: Ekstensi > Apps Script.
 * Dipakai bersama aplikasi Latihan Remedial Imunologi (folder ini).
 * Lalu Deploy > Deployment baru > Web app:
 *   Execute as     : Me
 *   Who has access : Anyone
 * Salin URL yang diakhiri /exec ke CONFIG.submitUrl di file index.html.
 *
 * Jika sebelumnya sudah memasang versi lain:
 * ganti seluruh kode dengan versi ini, simpan, lalu Deploy > Manage deployments >
 * ikon pensil > Version: New version > Deploy. URL /exec tetap sama.
 * Judul kolom "Kelas" pada sheet Log dan Rekap otomatis diubah menjadi "Email",
 * dan kolom ringkasan ujian di Rekap ditambahkan otomatis.
 *
 * PENTING: pasang skrip ini lewat menu Ekstensi > Apps Script DARI DALAM Google Sheet,
 * bukan dari script.google.com (proyek mandiri tidak terhubung ke spreadsheet mana pun).
 * Jika terpaksa memakai proyek mandiri, isi SPREADSHEET_ID dengan ID spreadsheet:
 * https://docs.google.com/spreadsheets/d/<ID>/edit
 *
 * Sheet "Log"   : satu baris setiap kejadian (buka halaman, ubah identitas, selesai latihan).
 * Sheet "Rekap" : satu baris per mahasiswa (nama + email), diperbarui otomatis.
 * Sheet "Ujian" : satu baris setiap kali siswa menyelesaikan Simulasi ujian (dibuat otomatis).
 */

/* Opsional. Kosongkan jika skrip dipasang dari dalam Google Sheet (Ekstensi > Apps Script). */
var SPREADSHEET_ID = "";
var SHEET_LOG = "Log";
var SHEET_REKAP = "Rekap";
var SHEET_UJIAN = "Ujian";
var EXAM_MODE = "Simulasi ujian";
var EVENT_LABEL = { akses: "Buka halaman", identitas: "Ubah identitas", selesai: "Selesai latihan" };

function doGet(e) {
  var p = (e && e.parameter) || {};
  var cb = p.callback;
  var res;
  try {
    if (p.d) res = handle_(JSON.parse(p.d));
    else res = { ok: true, msg: "Pelacak Imunologi aktif" };
  } catch (err) {
    res = { ok: false, error: String(err) };
  }
  if (cb) {
    return ContentService.createTextOutput(cb + "(" + JSON.stringify(res) + ")")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(JSON.stringify(res))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    return ContentService.createTextOutput(JSON.stringify(handle_(d)))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function handle_(d) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var name = clean_(d.name);
    var email = clean_(d.email || "");
    /* Kompatibilitas dengan antrean lama yang masih memakai field cls berisi email */
    if (!email && d.cls && String(d.cls).indexOf("@") >= 0) email = clean_(d.cls);
    email = email.toLowerCase();
    if (!name) return { ok: false, error: "Nama kosong" };

    var ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      throw new Error("Spreadsheet tidak ditemukan. Pasang skrip lewat menu Ekstensi > Apps Script di Google Sheet, atau isi SPREADSHEET_ID.");
    }
    var now = new Date();
    var event = String(d.event || "");
    var mode = String(d.mode || "");
    var isExamDone = event === "selesai" && mode === EXAM_MODE;

    /* ---------- Log ---------- */
    var log = ss.getSheetByName(SHEET_LOG) || ss.insertSheet(SHEET_LOG);
    if (log.getLastRow() === 0) {
      var head = [["Waktu", "Nama", "Email", "Peristiwa", "Mode", "Topik", "Benar", "Total", "Nilai (%)", "Durasi (detik)", "Detail"]];
      log.getRange(1, 1, 1, head[0].length).setValues(head).setFontWeight("bold").setBackground("#e0f0ea");
      log.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm:ss");
      log.setFrozenRows(1);
      log.setColumnWidth(1, 150);
      log.setColumnWidth(2, 170);
      log.setColumnWidth(3, 220);
      log.setColumnWidth(4, 120);
      log.setColumnWidth(11, 420);
    } else if (String(log.getRange("C1").getValue() || "").trim().toLowerCase() === "kelas") {
      /* Migrasi judul kolom dari versi lama (Kelas -> Email) */
      log.getRange("C1").setValue("Email");
      log.setColumnWidth(3, 220);
    }
    log.appendRow([
      now, name, email,
      EVENT_LABEL[event] || event,
      mode, String(d.topic || ""),
      numOrBlank_(d.benar), numOrBlank_(d.total), numOrBlank_(d.nilai), numOrBlank_(d.durasi),
      detail_(d)
    ]);

    /* ---------- Rekap (satu baris per nama + email) ---------- */
    var rk = ss.getSheetByName(SHEET_REKAP) || ss.insertSheet(SHEET_REKAP);
    if (rk.getLastRow() === 0) {
      var rhead = [[
        "Nama", "Email", "Akses pertama", "Akses terakhir", "Jumlah akses", "Sesi selesai",
        "Nilai terakhir (%)", "Nilai terbaik (%)", "Progres benar", "Progres dikerjakan",
        "Total soal", "Status", "Ujian terakhir (%)", "Ujian terbaik (%)", "Jumlah ujian", "Waktu ujian terakhir"
      ]];
      rk.getRange(1, 1, 1, rhead[0].length).setValues(rhead).setFontWeight("bold").setBackground("#e0f0ea");
      rk.getRange("C:D").setNumberFormat("dd/MM/yyyy HH:mm");
      rk.getRange("P:P").setNumberFormat("dd/MM/yyyy HH:mm");
      rk.setFrozenRows(1);
      rk.setColumnWidth(1, 170);
      rk.setColumnWidth(2, 220);
      rk.setColumnWidth(3, 140);
      rk.setColumnWidth(4, 140);
      rk.setColumnWidth(12, 150);
      rk.setColumnWidth(13, 120);
      rk.setColumnWidth(14, 120);
      rk.setColumnWidth(15, 90);
      rk.setColumnWidth(16, 150);
    } else {
      if (String(rk.getRange("B1").getValue() || "").trim().toLowerCase() === "kelas") {
        rk.getRange("B1").setValue("Email");
        rk.setColumnWidth(2, 220);
      }
      if (String(rk.getRange("M1").getValue() || "").trim() === "") {
        /* Migrasi sheet lama: tambahkan kolom ringkasan ujian di kanan */
        rk.getRange(1, 13, 1, 4)
          .setValues([["Ujian terakhir (%)", "Ujian terbaik (%)", "Jumlah ujian", "Waktu ujian terakhir"]])
          .setFontWeight("bold").setBackground("#e0f0ea");
        rk.getRange("P:P").setNumberFormat("dd/MM/yyyy HH:mm");
        rk.setColumnWidth(13, 120);
        rk.setColumnWidth(14, 120);
        rk.setColumnWidth(15, 90);
        rk.setColumnWidth(16, 150);
      }
    }

    var W = 16;
    var key = (name + "|" + email).toLowerCase();
    var last = rk.getLastRow();
    var found = -1;
    if (last > 1) {
      var keys = rk.getRange(2, 1, last - 1, 2).getValues().map(function (r) {
        return (clean_(r[0]) + "|" + clean_(r[1])).toLowerCase();
      });
      found = keys.indexOf(key);
    }
    var row = found >= 0 ? found + 2 : last + 1;
    var cur;
    if (found < 0) {
      cur = [name, email, now, now, 0, 0, "", "", "", "", "", "Baru buka", "", "", 0, ""];
    } else {
      cur = rk.getRange(row, 1, 1, W).getValues()[0];
      while (cur.length < W) cur.push("");
    }
    var vals = cur.slice();
    vals[0] = name;
    vals[1] = email;
    vals[2] = cur[2] || now;
    vals[3] = now;
    if (event === "akses") vals[4] = Number(cur[4] || 0) + 1;
    if (event === "selesai") {
      var nilai = Number(d.nilai || 0);
      vals[5] = Number(cur[5] || 0) + 1;
      vals[6] = nilai;
      vals[7] = (cur[7] === "" || cur[7] === null || cur[7] === undefined) ? nilai : Math.max(Number(cur[7]), nilai);
    }
    if (isExamDone) {
      var nilaiUjian = Number(d.nilai || 0);
      vals[12] = nilaiUjian;
      vals[13] = (cur[13] === "" || cur[13] === null || cur[13] === undefined) ? nilaiUjian : Math.max(Number(cur[13]), nilaiUjian);
      vals[14] = Number(cur[14] || 0) + 1;
      vals[15] = now;
    }
    if (d.progBenar !== undefined) vals[8] = Number(d.progBenar);
    if (d.progDikerjakan !== undefined) vals[9] = Number(d.progDikerjakan);
    if (d.totalSoal !== undefined) vals[10] = Number(d.totalSoal);
    var doneAll = Number(vals[10]) > 0 && Number(vals[9]) >= Number(vals[10]);
    if (doneAll) vals[11] = "Semua soal dikerjakan";
    else if (event === "selesai") vals[11] = "Sedang mengerjakan";
    else vals[11] = cur[11] || "Baru buka";
    rk.getRange(row, 1, 1, W).setValues([vals]);

    /* ---------- Ujian (setiap penyelesaian Simulasi ujian) ---------- */
    if (isExamDone) {
      var uj = ss.getSheetByName(SHEET_UJIAN) || ss.insertSheet(SHEET_UJIAN);
      if (uj.getLastRow() === 0) {
        var uhead = [["Waktu", "Nama", "Email", "Benar", "Total", "Nilai (%)", "Durasi (detik)", "Tidak dijawab", "Jawaban (nomor:opsi)"]];
        uj.getRange(1, 1, 1, uhead[0].length).setValues(uhead).setFontWeight("bold").setBackground("#e0f0ea");
        uj.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm:ss");
        uj.setFrozenRows(1);
        uj.setColumnWidth(1, 150);
        uj.setColumnWidth(2, 170);
        uj.setColumnWidth(3, 220);
        uj.setColumnWidth(9, 420);
      }
      uj.appendRow([
        now, name, email,
        numOrBlank_(d.benar), numOrBlank_(d.total), numOrBlank_(d.nilai), numOrBlank_(d.durasi),
        unanswered_(d), String(d.detail || "").slice(0, 4500)
      ]);
    }
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function clean_(v) {
  return String(v === null || v === undefined ? "" : v).replace(/\s+/g, " ").trim().slice(0, 120);
}
function numOrBlank_(v) {
  return (v === undefined || v === null || v === "") ? "" : Number(v);
}
function unanswered_(d) {
  var m = String(d.info || "").match(/(\d+)\s+tidak dijawab/);
  if (m) return Number(m[1]);
  return String(d.detail || "").split(/\s+/).filter(function (x) { return /:-$/.test(x); }).length;
}
function detail_(d) {
  var parts = [];
  if (d.info) parts.push(String(d.info).slice(0, 160));
  if (d.detail) parts.push("Jawaban: " + String(d.detail).slice(0, 4500));
  return parts.join(" | ");
}
