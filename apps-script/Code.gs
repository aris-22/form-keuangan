/**
 * Form Keuangan: sambungan ke Google Drive, Sheets, Gmail, Calendar, dan Forms.
 * Pasang di Google Sheet kosong (Ekstensi > Apps Script), jalankan `setup`, lalu Deploy sebagai web app.
 * Skrip ini berjalan di akun Anda sendiri. Email hanya dibuat sebagai draf, tidak pernah dikirim.
 */
var ZONA = 'Asia/Jakarta';
var FOLDER = 'Pengajuan';
var KEPALA = {
  Register: ['ID', 'Tanggal', 'Jenis', 'Judul', 'Proyek', 'Klien', 'Nilai', 'Penugasan', 'Status', 'Nama file', 'Tautan Drive', 'Diperbarui'],
  Proyek: ['Kode', 'Klien', 'Nama proyek', 'PIC klien', 'User Client', 'Sering dipakai'],
  Tim: ['Nama', 'Jabatan']
};
var ISIAN = { nama: 'Nama', proyek: 'Proyek', tanggal: 'Tanggal lembur', mulai: 'Jam mulai', selesai: 'Jam selesai', uraian: 'Uraian tugas', hasil: 'Hasil pekerjaan', bukti: 'Foto bukti', paraf: 'Foto paraf' };

/** Jalankan sekali dari editor. Kunci dan tautan muncul di log dan di lembar "Mulai". */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), p = PropertiesService.getScriptProperties();
  p.setProperty('SHEET', ss.getId());
  Object.keys(KEPALA).forEach(function (n) { lembar_(n); });
  if (!p.getProperty('KUNCI')) p.setProperty('KUNCI', Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''));
  if (!p.getProperty('FOLDER')) p.setProperty('FOLDER', DriveApp.createFolder(FOLDER).getId());
  if (!p.getProperty('FORM')) p.setProperty('FORM', buatForm_().getId());
  GmailApp.getDrafts().length; CalendarApp.getDefaultCalendar().getName(); // memunculkan izin di awal
  var m = ss.getSheetByName('Mulai') || ss.insertSheet('Mulai', 0);
  m.clear();
  m.getRange(1, 1, 4, 2).setValues([
    ['Kunci (tempel di aplikasi)', p.getProperty('KUNCI')],
    ['Folder Drive', DriveApp.getFolderById(p.getProperty('FOLDER')).getUrl()],
    ['Google Form untuk tim', FormApp.openById(p.getProperty('FORM')).getPublishedUrl()],
    ['Ubah Google Form', FormApp.openById(p.getProperty('FORM')).getEditUrl()]
  ]);
  m.setColumnWidth(1, 200).setColumnWidth(2, 620);
  Logger.log('Kunci: ' + p.getProperty('KUNCI'));
}

/** Buat kunci baru bila kunci lama bocor. Aplikasi perlu diisi kunci yang baru. */
function gantiKunci() {
  PropertiesService.getScriptProperties().deleteProperty('KUNCI');
  setup();
}

function doGet() { return jawab_({ ok: true, hasil: 'Form Keuangan aktif' }); }

function doPost(e) {
  try {
    var m = JSON.parse(e.postData.contents), kunci = PropertiesService.getScriptProperties().getProperty('KUNCI');
    if (!kunci || !m.kunci || !sama_(String(m.kunci), kunci)) return jawab_({ ok: false, pesan: 'Kunci tidak cocok' });
    if (!Object.prototype.hasOwnProperty.call(AKSI, m.aksi)) return jawab_({ ok: false, pesan: 'Aksi tidak dikenal' });
    var kunciTulis = LockService.getScriptLock();
    kunciTulis.waitLock(30000);
    try { return jawab_({ ok: true, hasil: AKSI[m.aksi](m.data || {}) }); } finally { kunciTulis.releaseLock(); }
  } catch (x) { return jawab_({ ok: false, pesan: String(x.message || x) }); }
}

var AKSI = {
  ping: function () { return info_(); },

  /** Simpan PDF ke folder sesuai jenis, klien, dan bulan, lalu catat di Register. */
  simpan: function (d) {
    var link = '', f;
    if (d.berkas && d.berkas.length) {
      f = folder_((d.folder || []).slice(1));
      d.berkas.forEach(function (b) { link = tulisFile_(f, b).getUrl(); });
    }
    if (d.catat) catat_(d, link);
    return { link: link, folder: f ? f.getUrl() : '' };
  },

  /** Draf email dengan lampiran. Pengguna yang mengirim. */
  email: function (d) {
    var lampiran = (d.berkas || []).map(blob_);
    var g = GmailApp.createDraft(d.kepada, d.subjek, d.isi, { attachments: lampiran });
    return { id: g.getId() };
  },

  sinkron: function (d) {
    var h = { info: info_() }, hapus = d.hapus || {}, ubah = d.ubah || {};
    if (d.proyek) h.proyek = gabung_('Proyek', d.proyek.map(function (p) { return [p.kode, p.klien, p.nama, p.pic, p.userClient, p.aktif ? 'Ya' : '']; }), hapus.proyek, ubah.proyek)
      .map(function (r) { return { kode: r[0], klien: r[1], nama: r[2], pic: r[3], userClient: r[4], aktif: r[5] === 'Ya' }; });
    if (d.tim) h.tim = gabung_('Tim', d.tim.map(function (s) { return [s.nama, s.jabatan]; }), hapus.tim, ubah.tim).map(function (r) { return { nama: r[0], jabatan: r[1] }; });
    if (d.pengingat) pengingat_(d.pengingat, String(d.alat || '-'));
    if (d.form) { pilihanForm_(h.proyek || baca_('Proyek').map(function (r) { return { kode: r[0], klien: r[1], aktif: r[5] === 'Ya' }; }), h.tim || baca_('Tim').map(function (r) { return { nama: r[0] }; })); h.kiriman = kiriman_(); }
    if (d.cadangan) cadangan_(d.cadangan, String(d.alat || '-').replace(/\W/g, ''));
    return h;
  },

  /** Isi satu foto dari Google Form. Hanya berkas yang memang dikirim lewat form itu. */
  berkas: function (d) {
    var ada = kiriman_().some(function (k) { return k.bukti.indexOf(d.id) >= 0 || k.paraf === d.id; });
    if (!ada) throw new Error('Berkas tidak ditemukan di kiriman form');
    var b = DriveApp.getFileById(d.id).getBlob();
    return { nama: b.getName(), tipe: b.getContentType(), isi: Utilities.base64Encode(b.getBytes()) };
  },

  selesai: function (d) {
    var p = PropertiesService.getScriptProperties(), L = JSON.parse(p.getProperty('SELESAI') || '[]');
    (d.id || []).map(sidik_).forEach(function (i) { if (L.indexOf(i) < 0) L.push(i); });
    p.setProperty('SELESAI', JSON.stringify(L.slice(-400)));
    return { jumlah: L.length };
  },

  /** Cadangan terbaru dari setiap perangkat. Aplikasi menggabungkannya. */
  pulihkan: function () {
    var it = folder_(['Cadangan aplikasi']).getFiles(), baru = {};
    while (it.hasNext()) { var f = it.next(), a = f.getName().split('_')[1]; if (!baru[a] || f.getName() > baru[a].getName()) baru[a] = f; }
    var L = Object.keys(baru).map(function (a) { return baru[a].getBlob().getDataAsString('UTF-8'); });
    if (!L.length) throw new Error('Belum ada cadangan di Drive');
    return L;
  }
};

/* ---------- Sheets ---------- */
function buku_() { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET')); }
function lembar_(n) {
  var ss = buku_(), s = ss.getSheetByName(n);
  if (!s) { s = ss.insertSheet(n); s.getRange(1, 1, 1, KEPALA[n].length).setValues([KEPALA[n]]).setFontWeight('bold'); s.setFrozenRows(1); }
  return s;
}
/** Teks yang diawali = + - @ diberi tanda petik supaya tidak dijalankan sebagai rumus. */
function sel_(v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v == null ? '' : v; }
function baca_(n) {
  var s = lembar_(n), b = s.getLastRow() - 1;
  return b < 1 ? [] : s.getRange(2, 1, b, KEPALA[n].length).getDisplayValues().filter(function (r) { return String(r[0]).trim(); });
}
/** Isi di Sheet menang, kecuali baris yang baru diubah di aplikasi. Yang baru ditambahkan, yang dihapus di aplikasi dihapus. */
function gabung_(n, baris, hapus, ubah) {
  var s = lembar_(n), k = function (v) { return String(v).trim().toLowerCase(); }, buang = (hapus || []).map(k), i;
  if (buang.length) for (i = s.getLastRow(); i > 1; i--) if (buang.indexOf(k(s.getRange(i, 1).getDisplayValue())) >= 0) s.deleteRow(i);
  (ubah || []).map(k).forEach(function (u) {
    var b = baris.filter(function (r) { return k(r[0]) === u; })[0], j;
    if (b) for (j = s.getLastRow(); j > 1; j--) if (k(s.getRange(j, 1).getDisplayValue()) === u) s.getRange(j, 1, 1, KEPALA[n].length).setValues([b.map(sel_)]);
  });
  var ada = {}; baca_(n).forEach(function (r) { ada[k(r[0])] = 1; });
  var baru = baris.filter(function (r) { var x = k(r[0]); if (!x || ada[x] || buang.indexOf(x) >= 0) return false; ada[x] = 1; return true; });
  if (baru.length) s.getRange(s.getLastRow() + 1, 1, baru.length, KEPALA[n].length).setValues(baru.map(function (r) { return r.map(sel_); }));
  return baca_(n);
}
function catat_(d, link) {
  var s = lembar_('Register'), b = s.getLastRow(), id = b > 1 ? s.getRange(2, 1, b - 1, 1).getDisplayValues().map(function (r) { return r[0]; }) : [], i = id.indexOf(String(d.id));
  var no = i >= 0 ? i + 2 : b + 1;
  if (!link && i >= 0) link = s.getRange(no, 11).getDisplayValue();
  s.getRange(no, 1, 1, KEPALA.Register.length).setValues([[d.id, d.tanggal, d.jenis, d.judul, d.proyek, d.klien, d.nilai || '', d.penugasan || '', d.status, d.nama, link, Utilities.formatDate(new Date(), ZONA, 'yyyy-MM-dd HH:mm')].map(sel_)]);
}

/* ---------- Drive ---------- */
function folder_(jalur) {
  var f = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('FOLDER'));
  jalur.forEach(function (n) { n = String(n).replace(/[\/\\]/g, '-').trim() || '-'; var it = f.getFoldersByName(n); f = it.hasNext() ? it.next() : f.createFolder(n); });
  return f;
}
function blob_(b) { return Utilities.newBlob(Utilities.base64Decode(b.isi), 'application/pdf', b.nama); }
/** Berkas lama dengan nama sama dipindah ke Sampah Drive (bisa dikembalikan 30 hari). */
function tulisFile_(f, b) {
  var baru = f.createFile(blob_(b)), it = f.getFilesByName(b.nama);
  while (it.hasNext()) { var x = it.next(); if (x.getId() !== baru.getId()) x.setTrashed(true); }
  return baru;
}
/** Satu berkas per perangkat per hari, 14 hari terakhir. */
function cadangan_(isi, alat) {
  var f = folder_(['Cadangan aplikasi']), n = Utilities.formatDate(new Date(), ZONA, 'yyyy-MM-dd') + '_' + alat + '_cadangan.json', it = f.getFilesByName(n), semua = [];
  if (it.hasNext()) it.next().setContent(isi); else f.createFile(n, isi, 'application/json');
  it = f.getFiles(); while (it.hasNext()) { var f1 = it.next(); if (f1.getName().split('_')[1] === alat) semua.push(f1); }
  semua.sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; }).slice(14).forEach(function (x) { x.setTrashed(true); });
}

/* ---------- Calendar ---------- */
function pengingat_(L, alat) {
  var p = PropertiesService.getScriptProperties(), peta = JSON.parse(p.getProperty('INGAT') || '{}'), c = CalendarApp.getDefaultCalendar(), ada = {};
  L.forEach(function (x) {
    ada[x.id] = 1;
    var judul = 'Ajukan ' + x.judul + ', batas ' + x.batas.split('-').reverse().join('/'), lama = peta[x.id];
    if (lama && lama.t === x.ingat && lama.j === judul) return;
    if (lama) hapusAcara_(c, lama.e);
    var a = x.ingat.split('-'), e = c.createAllDayEvent(judul, new Date(+a[0], a[1] - 1, +a[2]), { description: 'Dibuat oleh Form Keuangan' });
    e.addPopupReminder(0);
    peta[x.id] = { e: e.getId(), t: x.ingat, j: judul, p: alat };
  });
  Object.keys(peta).forEach(function (id) { if (!ada[id] && peta[id].p === alat) { hapusAcara_(c, peta[id].e); delete peta[id]; } });
  p.setProperty('INGAT', JSON.stringify(peta));
}
function hapusAcara_(c, id) { try { var e = c.getEventById(id); if (e) e.deleteEvent(); } catch (x) { } }

/* ---------- Forms ---------- */
function buatForm_() {
  var f = FormApp.create('Pengajuan lembur tim').setDescription('Diisi setelah lembur, paling lambat 7 hari setelah kegiatan.').setCollectEmail(false);
  f.addListItem().setTitle(ISIAN.nama).setChoiceValues(['-']).setRequired(true);
  f.addListItem().setTitle(ISIAN.proyek).setChoiceValues(['-']).setRequired(true);
  f.addDateItem().setTitle(ISIAN.tanggal).setRequired(true);
  f.addTimeItem().setTitle(ISIAN.mulai).setRequired(true);
  f.addTimeItem().setTitle(ISIAN.selesai).setRequired(true);
  f.addParagraphTextItem().setTitle(ISIAN.uraian).setRequired(true);
  f.addParagraphTextItem().setTitle(ISIAN.hasil).setRequired(true);
  return f;
}
function form_() { return FormApp.openById(PropertiesService.getScriptProperties().getProperty('FORM')); }
function pilihanForm_(proyek, tim) {
  var isi = {}, aktif = proyek.filter(function (p) { return p.aktif; });
  isi[ISIAN.nama] = tim.map(function (s) { return s.nama; });
  isi[ISIAN.proyek] = (aktif.length ? aktif : proyek).map(function (p) { return p.kode + ' | ' + p.klien; });
  form_().getItems(FormApp.ItemType.LIST).forEach(function (i) {
    var v = isi[i.getTitle()], l = i.asListItem();
    if (v && v.length && l.getChoices().map(function (c) { return c.getValue(); }).join('\n') !== v.join('\n')) l.setChoiceValues(v);
  });
}
function kiriman_() {
  var selesai = JSON.parse(PropertiesService.getScriptProperties().getProperty('SELESAI') || '[]'), jab = {}, sejak = new Date(Date.now() - 45 * 864e5);
  baca_('Tim').forEach(function (r) { jab[r[0]] = r[1]; });
  return form_().getResponses(sejak).filter(function (r) { return selesai.indexOf(sidik_(r.getId())) < 0; }).map(function (r) {
    var o = {};
    r.getItemResponses().forEach(function (i) { o[i.getItem().getTitle()] = i.getResponse(); });
    var id = function (v) { return v ? [].concat(v) : []; }, jam = function (v) { return String(v || '').replace(':', '.'); };
    return { id: r.getId(), who: { nama: o[ISIAN.nama] || '', jabatan: jab[o[ISIAN.nama]] || '' }, kode: String(o[ISIAN.proyek] || '').split(' | ')[0], date: o[ISIAN.tanggal] || '', mulai: jam(o[ISIAN.mulai]), selesai: jam(o[ISIAN.selesai]), uraian: o[ISIAN.uraian] || '', hasil: o[ISIAN.hasil] || '', bukti: id(o[ISIAN.bukti]), paraf: id(o[ISIAN.paraf])[0] || '' };
  });
}

/* ---------- umum ---------- */
function info_() {
  var p = PropertiesService.getScriptProperties();
  return { sheet: buku_().getUrl(), drive: DriveApp.getFolderById(p.getProperty('FOLDER')).getUrl(), form: form_().getPublishedUrl() };
}
/** ID kiriman form panjang, jadi yang disimpan hanya sidiknya (batas properti 9 KB). */
function sidik_(s) { var a = 5381, b = 52711; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = (a * 33 ^ c) >>> 0; b = (b * 31 ^ c) >>> 0; } return a.toString(36) + b.toString(36); }
function sama_(a, b) { if (a.length !== b.length) return false; var x = 0; for (var i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; }
function jawab_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
