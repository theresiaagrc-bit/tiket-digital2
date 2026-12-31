const express = require('express');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

const DATA_DIR = process.env.DATA_DIR || __dirname;

const FILE_DATA = path.join(DATA_DIR, 'data.json');
const FOLDER_IMG = path.join(DATA_DIR, 'img');
const FOLDER_CADANGAN = path.join(DATA_DIR, 'cadangan-data');

const SIMPAN_CADANGAN = 14;

// Warung contoh. Dipakai bila data.json belum ada (supaya mudah dicoba & didemokan).
const MENU_AWAL = [
  { id: 'mi-goreng', nama: 'Mi goreng', harga: 12000, kategori: 'Makanan' },
  { id: 'mi-kuah', nama: 'Mi kuah', harga: 12000, kategori: 'Makanan' },
  { id: 'mi-goreng-telur', nama: 'Mi goreng telur', harga: 15000, kategori: 'Makanan' },
  { id: 'teh-manis', nama: 'Teh manis', harga: 5000, kategori: 'Minuman' },
  { id: 'es-teh', nama: 'Es teh', harga: 5000, kategori: 'Minuman' }
];
// Lima warung yang sudah terdaftar sejak awal. Menu warung selain Anugerah diisi pemilik sendiri
// lewat halaman Menu & harga; warung baru tampil di pelanggan setelah punya minimal 1 menu.
const WARUNG_CONTOH = [
  { namaWarung: 'Warung Anugerah', namaPemilik: 'Bu Rina', username: 'rina', hp: '081234567890', sandi: 'warung123', menu: MENU_AWAL },
  { namaWarung: 'RM Robby Minang', namaPemilik: 'Pak Robby', username: 'robby', hp: '081211110001', sandi: 'robby123', menu: [] },
  { namaWarung: 'Zilliwu Kitchen', namaPemilik: 'Bu Zilliwu', username: 'zilliwu', hp: '081211110002', sandi: 'zilliwu123', menu: [] },
  { namaWarung: 'Bakso Pakde', namaPemilik: 'Pakde Joko', username: 'pakde', hp: '081211110003', sandi: 'pakde123', menu: [] },
  { namaWarung: 'Warung Mie Balap', namaPemilik: 'Bang Ucok', username: 'miebalap', hp: '081211110004', sandi: 'miebalap1', menu: [] }
];
// Warung contoh versi lama (Tahap 6) yang dihapus saat data diperbarui
const HP_CONTOH_LAMA = ['081211112222', '081233334444'];
const VERSI_CONTOH = 2;

const URUTAN_STATUS = ['diterima', 'dimasak', 'disajikan', 'selesai'];
const METODE_BAYAR = ['tunai', 'qris'];
const KATEGORI = ['Makanan', 'Minuman'];
const LAMA_SESI = 365 * 24 * 60 * 60 * 1000; // 1 tahun, diperpanjang tiap kali dibuka
const BATAS_SALAH = 5;
const LAMA_KUNCI = 60 * 1000; // 1 menit
const LAMA_KODE = 5 * 60 * 1000; // 5 menit
const JEDA_KIRIM_ULANG = 30 * 1000; // 30 detik

/* ================= Data ================= */
function rapikanMenu(m) {
  if (!m.kategori) m.kategori = /\b(teh|kopi|jus|susu|air|es)\b/i.test(m.nama) ? 'Minuman' : 'Makanan';
  if (m.tersedia === undefined) m.tersedia = true;
  if (m.tersembunyi === undefined) m.tersembunyi = false;
  return m;
}

// Foto bawaan (public/img/<id menu>.jpg) hanya dipakai warung contoh pertama
function fotoBawaan(id) {
  for (const a of ['jpg', 'png', 'jpeg', 'webp']) {
    if (fs.existsSync(path.join(FOLDER_IMG, id + '.' + a))) return 'img/' + id + '.' + a;
  }
  return null;
}

function buatSlug(nama, semua) {
  const dasar = String(nama).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'warung';
  let slug = dasar;
  let n = 2;
  while (semua.warung.some((w) => w.slug === slug)) slug = dasar + '-' + n++;
  return slug;
}

function buatWarung(semua, akun, menu) {
  const w = {
    id: 'w' + buatId(),
    slug: buatSlug(akun.namaWarung, semua),
    akun,
    menu: (menu || []).map((m) => ({ ...m })),
    tiket: [],
    tutupHari: [],
    pengeluaran: [],
    dibuat: waktuSekarang().tanggal
  };
  semua.warung.push(w);
  return w;
}

function isiContoh(semua, lewatiHp) {
  WARUNG_CONTOH.forEach((c, i) => {
    if (semua.warung.some((w) => w.akun.hp === c.hp || w.akun.namaWarung.toLowerCase() === c.namaWarung.toLowerCase()) || (lewatiHp && lewatiHp.indexOf(c.hp) >= 0)) return;
    const garam = crypto.randomBytes(16).toString('hex');
    const username = usernamePemilikDipakai(semua, c.username) ? usernameBebas(semua, c.username, 'pemilik') : c.username;
    const w = buatWarung(semua, { namaWarung: c.namaWarung, namaPemilik: c.namaPemilik, username, hp: c.hp, garam, hash: hashSandi(c.sandi, garam) }, c.menu);
    if (i === 0) w.menu.forEach((m) => { const f = fotoBawaan(m.id); if (f) m.foto = f; });
  });
}

function bacaData() {
  let data;
  let baru = false;
  if (!fs.existsSync(FILE_DATA)) {
    data = { warung: [], pelanggan: {}, sesiPelanggan: {} };
    baru = true;
  } else {
    try {
      data = JSON.parse(fs.readFileSync(FILE_DATA, 'utf8'));
    } catch (e) {
      data = pulihkanDariCadangan();
      if (!data) throw e;
    }
  }
  // Data lama (Tahap 1–5, satu warung) dipindah menjadi warung pertama
  if (!Array.isArray(data.warung)) {
    const lama = data;
    data = { warung: [], pelanggan: lama.pelanggan || {}, sesiPelanggan: lama.sesiPelanggan || {} };
    if (lama.akun) {
      const w = buatWarung(data, lama.akun, Array.isArray(lama.menu) && lama.menu.length ? lama.menu : MENU_AWAL);
      w.tiket = Array.isArray(lama.tiket) ? lama.tiket : [];
      w.tutupHari = Array.isArray(lama.tutupHari) ? lama.tutupHari : [];
      w.menu.forEach((m) => { if (!m.foto) { const f = fotoBawaan(m.id); if (f) m.foto = f; } });
    }
    baru = true;
  }
  if (!data.pelanggan || typeof data.pelanggan !== 'object') data.pelanggan = {};
  if (!data.sesiPelanggan || typeof data.sesiPelanggan !== 'object') data.sesiPelanggan = {};
  if (baru) { isiContoh(data); data.versiContoh = VERSI_CONTOH; simpanData(data); }
  if ((data.versiContoh || 1) < VERSI_CONTOH) {
    // Perbarui data lama: hapus warung contoh Tahap 6, tambah 5 warung terdaftar
    data.warung = data.warung.filter((w) => HP_CONTOH_LAMA.indexOf(w.akun.hp) < 0);
    isiContoh(data);
    data.versiContoh = VERSI_CONTOH;
    simpanData(data);
  }
  if (lengkapiUsername(data)) simpanData(data);
  data.warung.forEach((w) => {
    if (!Array.isArray(w.menu)) w.menu = [];
    if (!Array.isArray(w.tiket)) w.tiket = [];
    if (!Array.isArray(w.tutupHari)) w.tutupHari = [];
    w.menu.forEach(rapikanMenu);
  });
  if (sapuPesanan(data)) simpanData(data);
  return data;
}

function simpanData(data) {
  buatCadanganHarian();
  // Tulis ke file sementara dulu lalu ganti nama, supaya data.json tidak rusak bila listrik/laptop mati di tengah penyimpanan
  const sementara = FILE_DATA + '.tmp';
  fs.writeFileSync(sementara, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(sementara, FILE_DATA);
}

/* ---------- Cadangan data otomatis (satu salinan per hari) ---------- */
function daftarCadangan() {
  if (!fs.existsSync(FOLDER_CADANGAN)) return [];
  return fs.readdirSync(FOLDER_CADANGAN).filter((f) => /^data-\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().reverse();
}
function buatCadanganHarian() {
  try {
    if (!fs.existsSync(FILE_DATA)) return;
    const nama = 'data-' + waktuSekarang().tanggal + '.json';
    if (!fs.existsSync(FOLDER_CADANGAN)) fs.mkdirSync(FOLDER_CADANGAN, { recursive: true });
    const tujuan = path.join(FOLDER_CADANGAN, nama);
    if (fs.existsSync(tujuan)) return;
    JSON.parse(fs.readFileSync(FILE_DATA, 'utf8')); // hanya cadangkan data yang masih utuh
    fs.copyFileSync(FILE_DATA, tujuan);
    console.log('  [Cadangan] data.json disalin ke cadangan-data/' + nama);
    daftarCadangan().slice(SIMPAN_CADANGAN).forEach((f) => fs.unlinkSync(path.join(FOLDER_CADANGAN, f)));
  } catch (e) { /* cadangan gagal tidak boleh menghentikan penyimpanan */ }
}
function pulihkanDariCadangan() {
  for (const f of daftarCadangan()) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(FOLDER_CADANGAN, f), 'utf8'));
      const rusak = path.join(FOLDER_CADANGAN, 'data-rusak-' + Date.now() + '.json');
      fs.copyFileSync(FILE_DATA, rusak);
      fs.writeFileSync(FILE_DATA, JSON.stringify(data, null, 2), 'utf8');
      console.log('');
      console.log('  [Cadangan] data.json rusak. Dipulihkan dari cadangan-data/' + f + ' (file rusak disimpan sebagai ' + path.basename(rusak) + ')');
      console.log('');
      return data;
    } catch (e) { /* coba cadangan berikutnya */ }
  }
  return null;
}

/* ---------- Stok porsi harian ----------
   menu.stok = jumlah porsi per hari (null = tidak dibatasi). Sisa dihitung dari tiket hari ini,
   kecuali tiket yang ditolak/dibatalkan/kedaluwarsa, sehingga stok kembali otomatis bila pesanan batal. */
const STATUS_LEPAS_STOK = ['ditolak', 'dibatalkan', 'kedaluwarsa', 'dibatalkan-warung'];
function terpakaiHariIni(w, menuId, kecuali) {
  const hariIni = waktuSekarang().tanggal;
  let jml = 0;
  w.tiket.forEach((t) => {
    if (t === kecuali || t.tanggal !== hariIni || STATUS_LEPAS_STOK.indexOf(t.status) >= 0) return;
    (t.items || []).forEach((i) => { if (i.menuId === menuId) jml += i.jumlah; });
  });
  return jml;
}
function sisaStok(w, m, kecuali) {
  if (m.stok == null) return null;
  return Math.max(0, m.stok - terpakaiHariIni(w, m.id, kecuali));
}
function menuDenganSisa(w, m) {
  const sisa = sisaStok(w, m);
  return Object.assign({}, m, { sisa });
}
// Mengembalikan pesan bila ada item yang melebihi sisa stok
function cekStok(w, items, kecuali) {
  for (const i of items) {
    const m = w.menu.find((x) => x.id === i.menuId);
    if (!m || m.stok == null) continue;
    const sisa = sisaStok(w, m, kecuali);
    if (i.jumlah > sisa) return sisa === 0 ? m.nama + ' sudah habis hari ini.' : 'Stok ' + m.nama + ' tinggal ' + sisa + ' porsi.';
  }
  return null;
}

/* ---------- Perkiraan waktu tunggu ----------
   Rata-rata lama dari diterima sampai disajikan (10 pesanan terakhir hari ini); bila belum ada data: 7 menit */
function menitDariJam(j) { const p = String(j || '').split(':'); return p.length < 2 ? null : parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
function rataMasak(w) {
  const hariIni = waktuSekarang().tanggal;
  const lama = w.tiket.filter((t) => t.tanggal === hariIni && (t.status === 'disajikan' || t.status === 'selesai') && t.waktuStatus && t.waktuStatus.diterima && t.waktuStatus.disajikan)
    .map((t) => menitDariJam(t.waktuStatus.disajikan) - menitDariJam(t.waktuStatus.diterima))
    .filter((x) => x != null && x >= 0 && x <= 180).slice(-10);
  if (!lama.length) return 7;
  return Math.min(60, Math.max(2, Math.round(lama.reduce((a, b) => a + b, 0) / lama.length)));
}
function antreanAktif(w) {
  const hariIni = waktuSekarang().tanggal;
  return w.tiket.filter((t) => t.tanggal === hariIni && (t.status === 'diterima' || t.status === 'dimasak')).length;
}

function cariWarungId(semua, id) { return semua.warung.find((w) => w.id === id) || null; }
function cariWarungSlug(semua, slug) { return semua.warung.find((w) => w.slug === slug) || null; }
function cariWarungHp(semua, hp) { return semua.warung.find((w) => w.akun && w.akun.hp === hp) || null; }

/* ---------- Username (pemilik dan pelanggan) ---------- */
function rapikanUsername(u) { return String(u || '').trim().toLowerCase().replace(/^@/, ''); }
function periksaUsername(u) {
  if (!/^[a-z0-9._]{4,20}$/.test(u)) return 'Username 4–20 karakter: huruf kecil, angka, titik, atau garis bawah.';
  if (/^[0-9]+$/.test(u)) return 'Username tidak boleh angka semua (supaya tidak tertukar dengan nomor HP).';
  return null;
}
function usernamePemilikDipakai(semua, u) { return semua.warung.some((w) => w.akun.username === u); }
function usernamePelangganDipakai(semua, u) { return Object.keys(semua.pelanggan).some((hp) => semua.pelanggan[hp].username === u); }
// Buat username yang belum dipakai dari sebuah nama (untuk akun lama yang belum punya)
function usernameBebas(semua, dasar, peran) {
  let d = rapikanUsername(dasar).replace(/[^a-z0-9]/g, '').slice(0, 14);
  if (d.length < 4 || /^[0-9]+$/.test(d)) d = (peran === 'pemilik' ? 'warung' : 'pelanggan') + d;
  d = d.slice(0, 16);
  const dipakai = peran === 'pemilik' ? usernamePemilikDipakai : usernamePelangganDipakai;
  let u = d, n = 2;
  while (dipakai(semua, u)) u = d + n++;
  return u;
}
function lengkapiUsername(semua) {
  let berubah = false;
  semua.warung.forEach((w) => {
    if (w.akun.username) return;
    const c = WARUNG_CONTOH.find((x) => x.hp === w.akun.hp);
    w.akun.username = c && !usernamePemilikDipakai(semua, c.username) ? c.username : usernameBebas(semua, w.akun.namaPemilik || w.akun.namaWarung, 'pemilik');
    berubah = true;
  });
  Object.keys(semua.pelanggan).forEach((hp) => {
    const p = semua.pelanggan[hp];
    if (!p.hash || p.username) return;
    p.username = usernameBebas(semua, p.nama, 'pelanggan');
    berubah = true;
  });
  return berubah;
}
// Mengenali isian "Username atau No HP": angka semua = nomor HP
function cariPemilik(semua, isian) {
  const s = String(isian || '').trim();
  if (/^[0-9+\s-]+$/.test(s)) return cariWarungHp(semua, rapikanHp(s));
  const u = rapikanUsername(s);
  return semua.warung.find((w) => w.akun.username === u) || null;
}
function cariHpPelanggan(semua, isian) {
  const s = String(isian || '').trim();
  if (/^[0-9+\s-]+$/.test(s)) { const hp = rapikanHp(s); return semua.pelanggan[hp] && semua.pelanggan[hp].hash ? hp : null; }
  const u = rapikanUsername(s);
  return Object.keys(semua.pelanggan).find((hp) => semua.pelanggan[hp].hash && semua.pelanggan[hp].username === u) || null;
}
function samarkanHp(hp) { return hp ? hp.slice(0, 4) + '••••' + hp.slice(-3) : ''; }

function dua(n) { return String(n).padStart(2, '0'); }

function waktuSekarang() {
  const d = new Date();
  return {
    tanggal: d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate()),
    jam: dua(d.getHours()) + ':' + dua(d.getMinutes())
  };
}

function buatId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function tokenAcak() {
  return crypto.randomBytes(32).toString('hex');
}

function rapikanTiket(t) {
  if (!t.waktuStatus) t.waktuStatus = { diterima: t.jamMasuk };
  if (!t.status) t.status = 'diterima';
  if (!t.bayar) t.bayar = 'belum';
  if (!t.sumber) t.sumber = 'kasir';
  return t;
}

// Status pesanan online yang belum/tidak masuk antrean
const DI_LUAR_ANTREAN = ['menunggu', 'menunggu-bayar', 'ditolak', 'dibatalkan', 'kedaluwarsa', 'dibatalkan-warung'];
const BATAS_TERIMA = 30 * 60 * 1000;  // pesanan bayar di warung: ditolak otomatis bila 30 menit tidak dijawab
const BATAS_BAYAR = 15 * 60 * 1000;   // pesanan QRIS: kedaluwarsa bila 15 menit tidak dibayar

// Tiket yang sudah masuk antrean
function diAntrean(t) {
  return DI_LUAR_ANTREAN.indexOf(t.status) < 0;
}

// Tolak otomatis & kedaluwarsa. Mengembalikan true bila ada yang berubah.
function sapuPesanan(semua) {
  const kini = Date.now();
  let berubah = false;
  semua.warung.forEach((w) => w.tiket.forEach((t) => {
    if (t.status === 'menunggu' && t.dibuatMs && kini - t.dibuatMs > BATAS_TERIMA) {
      t.status = 'ditolak';
      t.alasanTolak = 'Warung tidak merespons dalam 30 menit';
      t.ditolakOtomatis = true;
      t.waktuStatus = t.waktuStatus || {};
      t.waktuStatus.ditolak = waktuSekarang().jam;
      berubah = true;
    } else if (t.status === 'menunggu-bayar' && t.pembayaran && kini > t.pembayaran.sampaiMs) {
      t.status = 'kedaluwarsa';
      t.waktuStatus = t.waktuStatus || {};
      t.waktuStatus.kedaluwarsa = waktuSekarang().jam;
      berubah = true;
    }
  }));
  return berubah;
}

function nomorBerikut(data, tanggal) {
  const maks = data.tiket
    .filter((t) => t.tanggal === tanggal && t.nomor)
    .reduce((m, t) => Math.max(m, parseInt(t.nomor, 10) || 0), 0);
  return dua(maks + 1);
}

function tutupHariIni(w) { return !!w.tutupHari.find((x) => x.tanggal === waktuSekarang().tanggal); }

function sudahTutup(data, tanggal) {
  return !!data.tutupHari.find((x) => x.tanggal === tanggal);
}

/* ---------- Jam buka & tutup sementara ----------
   akun.jam = { buka: '07:00', tutup: '21:00' } atau null (tidak diatur = buka kapan saja)
   akun.tutupSementara = { sampaiMs: angka atau null (sampai dibuka lagi) } atau null */
function menitDari(j) { const p = String(j || '').split(':'); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
function jamValid(j) { return /^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(String(j || '')); }
function dalamJamBuka(jam, kini) {
  if (!jam || !jam.buka || !jam.tutup) return true;
  const d = kini || new Date();
  const m = d.getHours() * 60 + d.getMinutes();
  const b = menitDari(jam.buka), t = menitDari(jam.tutup);
  if (b === t) return true;
  return b < t ? (m >= b && m < t) : (m >= b || m < t); // jam lewat tengah malam, mis. 17:00–02:00
}
function aktifTutupSementara(w) {
  const ts = w.akun.tutupSementara;
  if (!ts) return null;
  if (ts.sampaiMs && Date.now() >= ts.sampaiMs) { w.akun.tutupSementara = null; return null; }
  return ts;
}
// Status untuk pesanan online: { buka, alasan, keterangan }
function statusBuka(w) {
  if (tutupHariIni(w)) return { buka: false, alasan: 'tutup-hari', keterangan: 'Sudah tutup hari ini' };
  const ts = aktifTutupSementara(w);
  if (ts) return { buka: false, alasan: 'sementara', keterangan: ts.sampaiMs ? 'Tutup sementara sampai ' + jamDariMs(ts.sampaiMs) : 'Tutup sementara', sampaiMs: ts.sampaiMs || null };
  const jam = w.akun.jam;
  if (!dalamJamBuka(jam)) return { buka: false, alasan: 'luar-jam', keterangan: 'Buka lagi pukul ' + jam.buka };
  return { buka: true, alasan: null, keterangan: jam ? 'Buka sampai ' + jam.tutup : 'Buka' };
}
function jamDariMs(ms) { const d = new Date(ms); return dua(d.getHours()) + ':' + dua(d.getMinutes()); }

/* ================= Kata sandi & sesi ================= */
function hashSandi(sandi, garam) {
  return crypto.scryptSync(String(sandi), garam, 64).toString('hex');
}

function sandiCocok(sandi, akun) {
  const a = Buffer.from(hashSandi(sandi, akun.garam), 'hex');
  const b = Buffer.from(akun.hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function periksaSandiBaru(sandi) {
  if (typeof sandi !== 'string' || sandi.length < 8) return 'Kata sandi minimal 8 karakter.';
  if (sandi.length > 64) return 'Kata sandi maksimal 64 karakter.';
  if (!/[A-Za-z]/.test(sandi) || !/[0-9]/.test(sandi)) return 'Kata sandi harus berisi huruf dan angka.';
  return null;
}

function rapikanHp(hp) {
  return String(hp || '').replace(/[^0-9]/g, '');
}

function periksaHp(hp) {
  if (!/^08[0-9]{8,12}$/.test(hp)) return 'Nomor HP harus diawali 08 dan berisi 10–14 angka.';
  return null;
}

// Sesi pemilik: hash token -> { sampai, warungId }. Disimpan juga di sesi.json supaya tidak hilang saat server dimatikan
const sesi = new Map();
const FILE_SESI = path.join(path.dirname(FILE_DATA), 'sesi.json');
try { Object.entries(JSON.parse(fs.readFileSync(FILE_SESI, 'utf8'))).forEach(([k, v]) => sesi.set(k, v)); } catch (e) { /* belum ada */ }
function simpanSesi() {
  try { fs.writeFileSync(FILE_SESI, JSON.stringify(Object.fromEntries(sesi)), 'utf8'); } catch (e) { console.error('Sesi gagal disimpan:', e.message); }
}
function pasangCookie(res, nama, token, lama) {
  res.setHeader('Set-Cookie', nama + '=' + token + '; HttpOnly; SameSite=Lax; Path=/; Max-Age=' + lama / 1000);
}
// Percobaan masuk yang salah: nomor HP -> { salah, kunciSampai }
const percobaan = new Map();
// Kode lupa kata sandi: nomor HP -> { kode, sampai, salah, terakhirKirim }
const kodeLupa = new Map();
// Token ganti kata sandi setelah kode benar: token -> { hp, sampai }
const tokenGanti = new Map();

function bacaCookie(req, nama) {
  const isi = req.headers.cookie || '';
  const bagian = isi.split(';');
  for (const b of bagian) {
    const [k, ...v] = b.trim().split('=');
    if (k === nama) return decodeURIComponent(v.join('='));
  }
  return null;
}

function buatSesi(res, warungId) {
  const token = tokenAcak();
  sesi.set(hashToken(token), { sampai: Date.now() + LAMA_SESI, warungId });
  simpanSesi();
  pasangCookie(res, 'sesi', token, LAMA_SESI);
}

function hapusSesi(req, res) {
  const token = bacaCookie(req, 'sesi');
  if (token && sesi.delete(hashToken(token))) simpanSesi();
  res.setHeader('Set-Cookie', 'sesi=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
}

// Mengembalikan id warung milik pemilik yang sedang masuk, atau null
function sudahMasuk(req) {
  const token = bacaCookie(req, 'sesi');
  if (!token) return null;
  const s = sesi.get(hashToken(token));
  if (!s) return null;
  if (s.sampai < Date.now()) { sesi.delete(hashToken(token)); simpanSesi(); return null; }
  return s.warungId;
}

// Penjaga: hanya pemilik yang sudah masuk; req.warungId = warung miliknya
function wajibMasuk(req, res, next) {
  const id = sudahMasuk(req);
  if (!id) return res.status(401).json({ pesan: 'Silakan masuk sebagai pemilik terlebih dahulu.' });
  req.warungId = id;
  next();
}

// Ambil warung milik pemilik yang sedang masuk (semua = isi data.json)
function warungSaya(req, semua) {
  return cariWarungId(semua, req.warungId);
}

function keluarkanSesiWarung(warungId) {
  for (const [k, v] of sesi) if (v.warungId === warungId) sesi.delete(k);
  simpanSesi();
}

const LINK_MAPS = /^https:\/\/((www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)[^\s<>"']*$/i;
function dataAkunPublik(w) {
  return w ? { namaWarung: w.akun.namaWarung, namaPemilik: w.akun.namaPemilik, username: w.akun.username, hp: w.akun.hp, slug: w.slug,
    alamat: w.akun.alamat || '', wa: w.akun.wa || '', jam: w.akun.jam || null, tutupSementara: aktifTutupSementara(w), foto: w.akun.foto || null,
    lokasi: w.akun.lokasi || null, linkMaps: w.akun.linkMaps || '' } : null;
}

/* ================= Pemeriksaan pesanan ================= */
function periksaPesanan(body, data) {
  if (!Array.isArray(body.items) || body.items.length === 0) {
    return { pesan: 'Pilih minimal 1 menu sebelum menyimpan pesanan.' };
  }
  const gabungan = new Map();
  for (const item of body.items) {
    const menu = data.menu.find((m) => m && item && m.id === item.menuId);
    if (!menu || menu.tersembunyi) return { pesan: 'Ada menu yang tidak dikenal. Muat ulang halaman lalu coba lagi.' };
    const jumlah = item.jumlah;
    if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 99) {
      return { pesan: 'Jumlah setiap menu harus bilangan bulat 1 sampai 99.' };
    }
    gabungan.set(menu.id, (gabungan.get(menu.id) || 0) + jumlah);
  }

  const items = [];
  for (const [menuId, jumlah] of gabungan) {
    if (jumlah > 99) return { pesan: 'Jumlah setiap menu harus bilangan bulat 1 sampai 99.' };
    const menu = data.menu.find((m) => m.id === menuId);
    items.push({ menuId: menu.id, nama: menu.nama, harga: menu.harga, jumlah });
  }

  let catatan = body.catatan;
  if (catatan === undefined || catatan === null) catatan = '';
  if (typeof catatan !== 'string') return { pesan: 'Catatan khusus harus berupa teks.' };
  catatan = catatan.trim();
  if (catatan.length > 100) {
    return { pesan: 'Catatan khusus maksimal 100 karakter (sekarang ' + catatan.length + ').' };
  }

  const total = items.reduce((jml, i) => jml + i.harga * i.jumlah, 0);
  return { items, catatan, total };
}

function cariTiket(data, id) {
  const t = data.tiket.find((x) => x.id === id);
  return t ? rapikanTiket(t) : null;
}

function periksaMenu(body, wajibSemua) {
  const hasil = {};
  if (body.nama !== undefined || wajibSemua) {
    const nama = typeof body.nama === 'string' ? body.nama.trim() : '';
    if (nama.length < 2 || nama.length > 40) return { pesan: 'Nama menu harus 2–40 karakter.' };
    hasil.nama = nama;
  }
  if (body.harga !== undefined || wajibSemua) {
    const harga = body.harga;
    if (!Number.isInteger(harga) || harga < 500 || harga > 1000000) {
      return { pesan: 'Harga harus bilangan bulat antara Rp500 dan Rp1.000.000.' };
    }
    hasil.harga = harga;
  }
  if (body.kategori !== undefined || wajibSemua) {
    if (KATEGORI.indexOf(body.kategori) < 0) return { pesan: 'Pilih kategori: Makanan atau Minuman.' };
    hasil.kategori = body.kategori;
  }
  if (body.tersedia !== undefined) {
    if (typeof body.tersedia !== 'boolean') return { pesan: 'Status ketersediaan tidak valid.' };
    hasil.tersedia = body.tersedia;
  }
  if (body.tersembunyi !== undefined) {
    if (typeof body.tersembunyi !== 'boolean') return { pesan: 'Status tampil tidak valid.' };
    hasil.tersembunyi = body.tersembunyi;
  }
  if (body.stok !== undefined) {
    if (body.stok !== null && (!Number.isInteger(body.stok) || body.stok < 1 || body.stok > 999)) return { pesan: 'Stok harian harus 1–999 porsi, atau kosongkan bila tidak dibatasi.' };
    hasil.stok = body.stok;
  }
  return { data: hasil };
}

function buatIdMenu(nama, data) {
  let dasar = nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30) || 'menu';
  let id = dasar;
  let n = 2;
  while (data.menu.some((m) => m.id === id)) id = dasar + '-' + n++;
  return id;
}

/* ================= Aplikasi ================= */
const app = express();
const bacaJsonKecil = express.json({ limit: '50kb' });
const bacaJsonFoto = express.json({ limit: '4mb' });
app.use((req, res, next) => (/\/foto$/.test(req.path) ? bacaJsonFoto : bacaJsonKecil)(req, res, next));
// Service worker & manifest selalu diperiksa ulang supaya versi baru langsung terpakai
app.get(['/sw.js', '/manifest.webmanifest'], (req, res, next) => { res.set('Cache-Control', 'no-cache'); next(); });

// Setiap kali aplikasi dibuka, masa login diperpanjang (disimpan paling sering sekali sehari)
const SEHARI = 24 * 60 * 60 * 1000;
app.get('/api/akun/status', (req, res, next) => {
  if (sudahMasuk(req)) {
    const token = bacaCookie(req, 'sesi');
    const s = sesi.get(hashToken(token));
    if (s.sampai < Date.now() + LAMA_SESI - SEHARI) { s.sampai = Date.now() + LAMA_SESI; simpanSesi(); }
    pasangCookie(res, 'sesi', token, LAMA_SESI);
  }
  next();
});
app.get('/api/pelanggan/saya', (req, res, next) => {
  const token = bacaCookie(req, 'pelanggan');
  if (token) {
    const data = bacaData();
    const s = data.sesiPelanggan[hashToken(token)];
    if (s && s.sampai > Date.now()) {
      if (s.sampai < Date.now() + LAMA_SESI_PELANGGAN - SEHARI) { s.sampai = Date.now() + LAMA_SESI_PELANGGAN; simpanData(data); }
      pasangCookie(res, 'pelanggan', token, LAMA_SESI_PELANGGAN);
    }
  }
  next();
});
app.use('/img', express.static(FOLDER_IMG));
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders: (res, file) => { if (file.endsWith('.webmanifest')) res.type('application/manifest+json'); }
}));

/* ---------- Akun ---------- */
app.get('/api/akun/status', (req, res) => {
  const semua = bacaData();
  const id = sudahMasuk(req);
  const w = id ? cariWarungId(semua, id) : null;
  res.json({
    adaAkun: semua.warung.length > 0,
    masuk: !!w,
    namaWarung: w ? w.akun.namaWarung : 'Tiket Digital',
    akun: w ? dataAkunPublik(w) : null,
    tutupHariIni: w ? tutupHariIni(w) : false,
    statusBuka: w ? statusBuka(w) : null,
    alamat: w ? alamatJaringan().map((ip) => 'http://' + ip + ':' + PORT) : []
  });
});

// Daftar warung baru langkah 1: periksa isian lalu kirim kode 6 angka ke nomor HP
const kodeDaftarPemilik = new Map(); // hp -> { kode, sampai, salah, terakhirKirim, isian }
app.post('/api/akun/atur/kode', (req, res) => {
  const semua = bacaData();
  const b = req.body || {};
  const namaWarung = typeof b.namaWarung === 'string' ? b.namaWarung.trim() : '';
  const namaPemilik = typeof b.namaPemilik === 'string' ? b.namaPemilik.trim() : '';
  const hp = rapikanHp(b.hp);
  if (namaWarung.length < 3 || namaWarung.length > 40) return res.status(400).json({ pesan: 'Nama warung harus 3–40 karakter.' });
  if (semua.warung.some((w) => w.akun.namaWarung.toLowerCase() === namaWarung.toLowerCase())) return res.status(409).json({ pesan: 'Nama warung itu sudah dipakai. Tambahkan nama tempat, misalnya "' + namaWarung + ' Balige".' });
  if (namaPemilik.length < 2 || namaPemilik.length > 40) return res.status(400).json({ pesan: 'Nama pemilik harus 2–40 karakter.' });
  const username = rapikanUsername(b.username);
  const salahUsn = periksaUsername(username);
  if (salahUsn) return res.status(400).json({ pesan: salahUsn });
  if (usernamePemilikDipakai(semua, username)) return res.status(409).json({ pesan: 'Username "' + username + '" sudah dipakai. Coba yang lain, misalnya "' + usernameBebas(semua, username, 'pemilik') + '".' });
  const salahHp = periksaHp(hp);
  if (salahHp) return res.status(400).json({ pesan: salahHp });
  if (cariWarungHp(semua, hp)) return res.status(409).json({ pesan: 'Nomor HP ini sudah dipakai warung lain. Silakan masuk.' });
  const salahSandi = periksaSandiBaru(b.sandi);
  if (salahSandi) return res.status(400).json({ pesan: salahSandi });
  const lama = kodeDaftarPemilik.get(hp);
  if (lama && Date.now() - lama.terakhirKirim < JEDA_KIRIM_ULANG) {
    const detik = Math.ceil((JEDA_KIRIM_ULANG - (Date.now() - lama.terakhirKirim)) / 1000);
    return res.status(429).json({ pesan: 'Tunggu ' + detik + ' detik sebelum meminta kode lagi.' });
  }
  const garam = crypto.randomBytes(16).toString('hex');
  const kode = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  kodeDaftarPemilik.set(hp, { kode, sampai: Date.now() + LAMA_KODE, salah: 0, terakhirKirim: Date.now(),
    isian: { namaWarung, namaPemilik, username, hp, garam, hash: hashSandi(b.sandi, garam) } });
  console.log('');
  console.log('  [Simulasi WhatsApp] Kode pendaftaran pemilik Tiket Digital untuk ' + hp + ': ' + kode + ' (berlaku 5 menit)');
  console.log('');
  res.json({ pesan: 'Kode 6 angka sudah dikirim ke ' + hp + '.' });
});

// Daftar warung baru langkah 2: kode benar -> warung dibuat (menu kosong) dan langsung masuk
app.post('/api/akun/atur', (req, res) => {
  const semua = bacaData();
  const b = req.body || {};
  const hp = rapikanHp(b.hp);
  const catatan = kodeDaftarPemilik.get(hp);
  if (!catatan || catatan.sampai < Date.now()) return res.status(400).json({ pesan: 'Kode sudah tidak berlaku. Minta kode baru.' });
  if (catatan.kode !== String(b.kode || '')) {
    catatan.salah += 1;
    if (catatan.salah >= 5) { kodeDaftarPemilik.delete(hp); return res.status(400).json({ pesan: 'Salah 5 kali. Minta kode baru.' }); }
    return res.status(400).json({ pesan: 'Kode salah. Periksa lagi 6 angkanya.' });
  }
  kodeDaftarPemilik.delete(hp);
  if (cariWarungHp(semua, hp)) return res.status(409).json({ pesan: 'Nomor HP ini sudah dipakai warung lain. Silakan masuk.' });
  if (usernamePemilikDipakai(semua, catatan.isian.username)) return res.status(409).json({ pesan: 'Username itu baru saja dipakai orang lain. Ulangi pendaftaran dengan username lain.' });
  const w = buatWarung(semua, catatan.isian, []);
  simpanData(semua);
  buatSesi(res, w.id);
  res.status(201).json({ akun: dataAkunPublik(w) });
});

app.post('/api/masuk', (req, res) => {
  const semua = bacaData();
  const isian = String((req.body || {}).id || (req.body || {}).hp || '').trim();
  const sandi = (req.body || {}).sandi;
  if (!isian || !sandi) return res.status(400).json({ pesan: 'Isi username atau nomor HP, dan kata sandi.' });
  const ditemukan = cariPemilik(semua, isian);
  const hp = ditemukan ? ditemukan.akun.hp : 'x:' + isian.toLowerCase();

  const catatan = percobaan.get(hp) || { salah: 0, kunciSampai: 0 };
  if (catatan.kunciSampai > Date.now()) {
    const detik = Math.ceil((catatan.kunciSampai - Date.now()) / 1000);
    return res.status(429).json({ pesan: 'Terlalu banyak percobaan. Coba lagi dalam ' + detik + ' detik.' });
  }

  const w = ditemukan;
  if (!w || !sandiCocok(sandi, w.akun)) {
    catatan.salah++;
    if (catatan.salah >= BATAS_SALAH) {
      catatan.salah = 0;
      catatan.kunciSampai = Date.now() + LAMA_KUNCI;
      percobaan.set(hp, catatan);
      return res.status(429).json({ pesan: 'Salah 5 kali. Masuk dikunci 1 menit.' });
    }
    percobaan.set(hp, catatan);
    return res.status(401).json({ pesan: 'Username/nomor HP atau kata sandi salah. Sisa percobaan: ' + (BATAS_SALAH - catatan.salah) + '.' });
  }

  percobaan.delete(hp);
  buatSesi(res, w.id);
  res.json({ akun: dataAkunPublik(w) });
});

app.post('/api/keluar', (req, res) => {
  hapusSesi(req, res);
  res.json({ pesan: 'Sudah keluar.' });
});

app.post('/api/akun/sandi', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const b = req.body || {};
  if (!b.lama || !sandiCocok(b.lama, data.akun)) return res.status(400).json({ pesan: 'Kata sandi lama salah.' });
  const salah = periksaSandiBaru(b.baru);
  if (salah) return res.status(400).json({ pesan: salah });
  if (b.lama === b.baru) return res.status(400).json({ pesan: 'Kata sandi baru harus berbeda dari yang lama.' });
  data.akun.garam = crypto.randomBytes(16).toString('hex');
  data.akun.hash = hashSandi(b.baru, data.akun.garam);
  simpanData(semua);
  res.json({ pesan: 'Kata sandi berhasil diubah.' });
});

/* ---------- Lupa kata sandi (kode disimulasikan di CMD) ---------- */
app.post('/api/lupa/kirim', (req, res) => {
  const semua = bacaData();
  const isian = String((req.body || {}).id || (req.body || {}).hp || '').trim();
  if (!isian) return res.status(400).json({ pesan: 'Isi username atau nomor HP akun Anda.' });
  const w = cariPemilik(semua, isian);
  if (!w) return res.status(404).json({ pesan: 'Username atau nomor HP itu belum terdaftar sebagai pemilik warung.' });
  const hp = w.akun.hp;

  const lama = kodeLupa.get(hp);
  if (lama && Date.now() - lama.terakhirKirim < JEDA_KIRIM_ULANG) {
    const detik = Math.ceil((JEDA_KIRIM_ULANG - (Date.now() - lama.terakhirKirim)) / 1000);
    return res.status(429).json({ pesan: 'Tunggu ' + detik + ' detik sebelum meminta kode lagi.' });
  }

  const kode = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  kodeLupa.set(hp, { kode, sampai: Date.now() + LAMA_KODE, salah: 0, terakhirKirim: Date.now() });
  console.log('');
  console.log('  [Simulasi WhatsApp] Kode verifikasi Tiket Digital untuk ' + hp + ': ' + kode + ' (berlaku 5 menit)');
  console.log('');
  // Kode selalu dikirim ke nomor HP yang terdaftar; layar hanya menampilkan nomor yang disamarkan
  res.json({ pesan: 'Kode 6 angka sudah dikirim ke ' + samarkanHp(hp) + '.', hpSamar: samarkanHp(hp) });
});

app.post('/api/lupa/cek', (req, res) => {
  const w = cariPemilik(bacaData(), (req.body || {}).id || (req.body || {}).hp);
  const hp = w ? w.akun.hp : '';
  const kode = String((req.body || {}).kode || '');
  const catatan = kodeLupa.get(hp);
  if (!catatan || catatan.sampai < Date.now()) {
    return res.status(400).json({ pesan: 'Kode sudah tidak berlaku. Minta kode baru.' });
  }
  if (catatan.kode !== kode) {
    catatan.salah++;
    if (catatan.salah >= BATAS_SALAH) {
      kodeLupa.delete(hp);
      return res.status(429).json({ pesan: 'Kode salah 5 kali. Minta kode baru.' });
    }
    return res.status(400).json({ pesan: 'Kode salah. Periksa lagi 6 angkanya.' });
  }
  kodeLupa.delete(hp);
  const token = tokenAcak();
  tokenGanti.set(token, { hp, sampai: Date.now() + 10 * 60 * 1000 });
  res.json({ tokenGanti: token });
});

app.post('/api/lupa/ganti', (req, res) => {
  const semua = bacaData();
  const b = req.body || {};
  const catatan = tokenGanti.get(b.tokenGanti);
  const data = catatan ? cariWarungHp(semua, catatan.hp) : null;
  if (!catatan || catatan.sampai < Date.now() || !data) {
    return res.status(400).json({ pesan: 'Waktu ganti kata sandi habis. Ulangi dari Lupa kata sandi.' });
  }
  const salah = periksaSandiBaru(b.baru);
  if (salah) return res.status(400).json({ pesan: salah });
  data.akun.garam = crypto.randomBytes(16).toString('hex');
  data.akun.hash = hashSandi(b.baru, data.akun.garam);
  simpanData(semua);
  tokenGanti.delete(b.tokenGanti);
  percobaan.delete(catatan.hp);
  keluarkanSesiWarung(data.id); // semua perangkat warung ini harus masuk ulang
  res.json({ pesan: 'Kata sandi berhasil diubah.' });
});

/* ---------- Menu ---------- */
// Menu untuk umum: yang tidak disembunyikan. Pemilik (?semua=1) mendapat semua.
app.get('/api/menu', wajibMasuk, (req, res) => {
  const data = warungSaya(req, bacaData());
  if (req.query.semua === '1') return res.json(data.menu.map((m) => menuDenganSisa(data, m)));
  res.json(data.menu.filter((m) => !m.tersembunyi).map((m) => menuDenganSisa(data, m)));
});

app.post('/api/menu', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const hasil = periksaMenu(req.body || {}, true);
  if (hasil.pesan) return res.status(400).json({ pesan: hasil.pesan });
  if (data.menu.some((m) => m.nama.toLowerCase() === hasil.data.nama.toLowerCase())) {
    return res.status(409).json({ pesan: 'Menu dengan nama itu sudah ada.' });
  }
  const menu = { id: buatIdMenu(hasil.data.nama, data), nama: hasil.data.nama, harga: hasil.data.harga, kategori: hasil.data.kategori, tersedia: true, tersembunyi: false, stok: hasil.data.stok == null ? null : hasil.data.stok };
  data.menu.push(menu);
  simpanData(semua);
  res.status(201).json(menuDenganSisa(data, menu));
});

app.put('/api/menu/:id', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const menu = data.menu.find((m) => m.id === req.params.id);
  if (!menu) return res.status(404).json({ pesan: 'Menu tidak ditemukan.' });
  const hasil = periksaMenu(req.body || {}, false);
  if (hasil.pesan) return res.status(400).json({ pesan: hasil.pesan });
  if (hasil.data.nama && data.menu.some((m) => m.id !== menu.id && m.nama.toLowerCase() === hasil.data.nama.toLowerCase())) {
    return res.status(409).json({ pesan: 'Menu dengan nama itu sudah ada.' });
  }
  Object.assign(menu, hasil.data);
  simpanData(semua);
  res.json(menuDenganSisa(data, menu));
});

// Ganti foto: dikirim sebagai data URL (base64), maks 2 MB
app.post('/api/menu/:id/foto', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const menu = data.menu.find((m) => m.id === req.params.id);
  if (!menu) return res.status(404).json({ pesan: 'Menu tidak ditemukan.' });
  const isi = String((req.body || {}).foto || '');
  const cocok = isi.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!cocok) return res.status(400).json({ pesan: 'Foto harus berformat JPG, PNG, atau WEBP.' });
  const buffer = Buffer.from(cocok[2], 'base64');
  if (buffer.length > 2 * 1024 * 1024) return res.status(400).json({ pesan: 'Ukuran foto maksimal 2 MB.' });

  const akhiran = cocok[1] === 'jpeg' ? 'jpg' : cocok[1];
  if (!fs.existsSync(FOLDER_IMG)) fs.mkdirSync(FOLDER_IMG, { recursive: true });
  const namaFile = data.id + '-' + menu.id; // nama file unik per warung
  ['jpg', 'jpeg', 'png', 'webp'].forEach((a) => {
    const lama = path.join(FOLDER_IMG, namaFile + '.' + a);
    if (a !== akhiran && fs.existsSync(lama)) fs.unlinkSync(lama);
  });
  fs.writeFileSync(path.join(FOLDER_IMG, namaFile + '.' + akhiran), buffer);
  menu.foto = 'img/' + namaFile + '.' + akhiran + '?v=' + Date.now();
  simpanData(semua);
  res.json(menu);
});

/* ---------- Foto profil warung (persegi, dipotong di HP/laptop) ---------- */
app.post('/api/akun/foto', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  const cocok = String((req.body || {}).foto || '').match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!cocok) return res.status(400).json({ pesan: 'Foto harus berformat JPG, PNG, atau WEBP.' });
  const buffer = Buffer.from(cocok[2], 'base64');
  if (buffer.length > 2 * 1024 * 1024) return res.status(400).json({ pesan: 'Ukuran foto maksimal 2 MB.' });
  const akhiran = cocok[1] === 'jpeg' ? 'jpg' : cocok[1];
  if (!fs.existsSync(FOLDER_IMG)) fs.mkdirSync(FOLDER_IMG, { recursive: true });
  const namaFile = w.id + '-profil';
  ['jpg', 'png', 'webp'].forEach((a) => { const lama = path.join(FOLDER_IMG, namaFile + '.' + a); if (fs.existsSync(lama)) fs.unlinkSync(lama); });
  fs.writeFileSync(path.join(FOLDER_IMG, namaFile + '.' + akhiran), buffer);
  w.akun.foto = 'img/' + namaFile + '.' + akhiran + '?v=' + Date.now();
  simpanData(semua);
  res.json(dataAkunPublik(w));
});
app.delete('/api/akun/foto', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  if (w.akun.foto) {
    const file = path.join(FOLDER_IMG, path.basename(w.akun.foto.split('?')[0]));
    if (fs.existsSync(file)) fs.unlinkSync(file);
  }
  w.akun.foto = null;
  simpanData(semua);
  res.json(dataAkunPublik(w));
});

/* ---------- Tiket (khusus pemilik) ---------- */
app.get('/api/tiket', wajibMasuk, (req, res) => {
  res.json(warungSaya(req, bacaData()).tiket.map(rapikanTiket));
});

app.get('/api/tiket/:id', wajibMasuk, (req, res) => {
  const t = cariTiket(warungSaya(req, bacaData()), req.params.id);
  if (!t) return res.status(404).json({ pesan: 'Tiket tidak ditemukan.' });
  res.json(t);
});

app.post('/api/tiket', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const hasil = periksaPesanan(req.body || {}, data);
  if (hasil.pesan) return res.status(400).json({ pesan: hasil.pesan });
  if (data.tutupHari.find((x) => x.tanggal === waktuSekarang().tanggal)) {
    return res.status(409).json({ pesan: 'Warung sudah ditutup hari ini. Buka lagi dari menu Tutup hari bila masih melayani.' });
  }
  const habis = hasil.items.find((i) => data.menu.find((m) => m.id === i.menuId).tersedia === false);
  if (habis) return res.status(409).json({ pesan: habis.nama + ' sedang habis.' });
  const kurangStok = cekStok(data, hasil.items, null);
  if (kurangStok) return res.status(409).json({ pesan: kurangStok });

  const waktu = waktuSekarang();
  const tiket = {
    id: buatId(),
    nomor: nomorBerikut(data, waktu.tanggal),
    sumber: 'kasir',
    tanggal: waktu.tanggal,
    jamMasuk: waktu.jam,
    items: hasil.items,
    catatan: hasil.catatan,
    total: hasil.total,
    status: 'diterima',
    waktuStatus: { diterima: waktu.jam },
    bayar: 'belum'
  };
  data.tiket.push(tiket);
  simpanData(semua);
  res.status(201).json(tiket);
});

app.put('/api/tiket/:id', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const t = cariTiket(data, req.params.id);
  if (!t) return res.status(404).json({ pesan: 'Tiket tidak ditemukan.' });
  if (t.bayar === 'lunas') return res.status(409).json({ pesan: 'Tiket ini sudah lunas, jadi isinya tidak bisa diubah lagi.' });
  if (!diAntrean(t)) return res.status(409).json({ pesan: 'Terima pesanan online ini dulu sebelum mengubah isinya.' });
  const hasil = periksaPesanan(req.body || {}, data);
  if (hasil.pesan) return res.status(400).json({ pesan: hasil.pesan });

  // Menu yang habis tidak boleh ditambah, tapi jumlah yang sudah ada boleh tetap
  for (const i of hasil.items) {
    const menu = data.menu.find((m) => m.id === i.menuId);
    const sebelum = t.items.find((x) => x.menuId === i.menuId);
    if (menu.tersedia === false && (!sebelum || i.jumlah > sebelum.jumlah)) {
      return res.status(409).json({ pesan: menu.nama + ' sedang habis.' });
    }
    // Menu lama tetap memakai harga saat dipesan
    if (sebelum) i.harga = sebelum.harga;
  }
  const kurangStok = cekStok(data, hasil.items, t);
  if (kurangStok) return res.status(409).json({ pesan: kurangStok });
  t.items = hasil.items;
  t.catatan = hasil.catatan;
  t.total = hasil.items.reduce((jml, i) => jml + i.harga * i.jumlah, 0);
  t.diubah = waktuSekarang().jam;
  simpanData(semua);
  res.json(t);
});

app.patch('/api/tiket/:id/status', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const t = cariTiket(data, req.params.id);
  if (!t) return res.status(404).json({ pesan: 'Tiket tidak ditemukan.' });
  if (!diAntrean(t)) return res.status(409).json({ pesan: 'Terima pesanan online ini dulu.' });
  const baru = (req.body || {}).status;
  const sekarang = URUTAN_STATUS.indexOf(t.status);
  const tujuan = URUTAN_STATUS.indexOf(baru);
  if (tujuan < 0) return res.status(400).json({ pesan: 'Status tidak dikenal.' });
  if (tujuan !== sekarang + 1) {
    return res.status(409).json({ pesan: 'Status hanya bisa maju satu langkah: Diterima, Dimasak, Disajikan, lalu Selesai.' });
  }
  if (baru === 'selesai' && t.bayar !== 'lunas') return res.status(409).json({ pesan: 'Tandai lunas dulu sebelum menyelesaikan pesanan.' });
  t.status = baru;
  t.waktuStatus[baru] = waktuSekarang().jam;
  simpanData(semua);
  res.json(t);
});

app.post('/api/tiket/:id/bayar', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const t = cariTiket(data, req.params.id);
  if (!t) return res.status(404).json({ pesan: 'Tiket tidak ditemukan.' });
  if (t.bayar === 'lunas') return res.status(409).json({ pesan: 'Tiket ini sudah lunas dan tidak bisa dibayar dua kali.' });
  if (!diAntrean(t)) return res.status(409).json({ pesan: 'Terima pesanan online ini dulu.' });
  const metode = (req.body || {}).metode;
  if (METODE_BAYAR.indexOf(metode) < 0) return res.status(400).json({ pesan: 'Pilih metode pembayaran: Tunai atau QRIS.' });
  // Uang diterima (opsional, khusus tunai) untuk hitung kembalian
  const uang = (req.body || {}).uangDiterima;
  if (metode === 'tunai' && uang !== undefined && uang !== null) {
    if (!Number.isInteger(uang) || uang < t.total || uang > 1000000000) return res.status(400).json({ pesan: 'Uang diterima tidak boleh kurang dari total.' });
    t.uangDiterima = uang;
    t.kembalian = uang - t.total;
  }
  t.bayar = 'lunas';
  t.metode = metode;
  t.jamBayar = waktuSekarang().jam;
  t.tanggalBayar = waktuSekarang().tanggal;
  simpanData(semua);
  res.json(t);
});

/* ---------- Tutup hari & cocokkan kas (khusus pemilik) ---------- */
function rekapTanggal(data, tanggal) {
  const dibayar = data.tiket.map(rapikanTiket)
    .filter((t) => t.bayar === 'lunas' && (t.tanggalBayar || t.tanggal) === tanggal)
    .sort((a, b) => String(a.jamBayar).localeCompare(String(b.jamBayar)));
  const tunai = dibayar.filter((t) => t.metode === 'tunai').reduce((j, t) => j + t.total, 0);
  const qris = dibayar.filter((t) => t.metode === 'qris').reduce((j, t) => j + t.total, 0);
  const belumLunas = data.tiket.map(rapikanTiket)
    .filter((t) => t.tanggal === tanggal && t.bayar !== 'lunas' && diAntrean(t))
    .map((t) => ({ id: t.id, nomor: t.nomor, status: t.status, total: t.total, isi: t.items.map((i) => i.jumlah + 'x ' + i.nama).join(', ') }));
  const keluar = (data.pengeluaran || []).filter((p) => p.tanggal === tanggal);
  const keluarLaci = keluar.filter((p) => p.sumber === 'laci').reduce((j, p) => j + p.jumlah, 0);
  const keluarRekening = keluar.filter((p) => p.sumber !== 'laci').reduce((j, p) => j + p.jumlah, 0);
  return {
    tanggal,
    tunai,
    qris,
    total: tunai + qris,
    keluarLaci,
    keluarRekening,
    pengeluaran: keluarLaci + keluarRekening,
    untung: tunai + qris - keluarLaci - keluarRekening,
    jumlahTiket: data.tiket.map(rapikanTiket).filter((t) => t.tanggal === tanggal && diAntrean(t)).length,
    pembayaran: dibayar.map((t) => ({ id: t.id, nomor: t.nomor, metode: t.metode, nominal: t.total, jamBayar: t.jamBayar })),
    belumLunas,
    tutup: data.tutupHari.find((x) => x.tanggal === tanggal) || null
  };
}

app.get('/api/rekap', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const hariIni = waktuSekarang().tanggal;
  const tanggal = /^\d{4}-\d{2}-\d{2}$/.test(String(req.query.tanggal || '')) ? req.query.tanggal : hariIni;
  const semuaTanggal = new Set([hariIni]);
  data.tiket.forEach((t) => { semuaTanggal.add(t.tanggal); if (t.tanggalBayar) semuaTanggal.add(t.tanggalBayar); });
  const rekap = rekapTanggal(data, tanggal);
  rekap.hariIni = hariIni;
  rekap.daftarTanggal = Array.from(semuaTanggal).sort().reverse();
  res.json(rekap);
});

function periksaUang(nilai, nama) {
  if (!Number.isInteger(nilai) || nilai < 0 || nilai > 100000000) return nama + ' harus bilangan bulat Rp0 sampai Rp100.000.000.';
  return null;
}

app.post('/api/tutup', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const hariIni = waktuSekarang().tanggal;
  if (data.tutupHari.find((x) => x.tanggal === hariIni)) return res.status(409).json({ pesan: 'Hari ini sudah ditutup.' });
  const b = req.body || {};
  const salah = periksaUang(b.uangAwal, 'Uang awal') || periksaUang(b.uangFisik, 'Uang fisik di laci');
  if (salah) return res.status(400).json({ pesan: salah });
  const rekap = rekapTanggal(data, hariIni);
  // Uang yang seharusnya ada di laci = uang awal + penerimaan tunai - pengeluaran yang diambil dari laci
  const seharusnya = b.uangAwal + rekap.tunai - rekap.keluarLaci;
  const catatan = {
    tanggal: hariIni,
    jamTutup: waktuSekarang().jam,
    uangAwal: b.uangAwal,
    uangFisik: b.uangFisik,
    tunai: rekap.tunai,
    qris: rekap.qris,
    total: rekap.total,
    keluarLaci: rekap.keluarLaci,
    pengeluaran: rekap.pengeluaran,
    untung: rekap.untung,
    seharusnya,
    selisih: b.uangFisik - seharusnya,
    jumlahTiket: rekap.jumlahTiket,
    belumLunas: rekap.belumLunas.length
  };
  data.tutupHari.push(catatan);
  simpanData(semua);
  res.status(201).json(catatan);
});

// Buka lagi hari ini (misalnya masih ada pelanggan setelah tutup)
app.delete('/api/tutup', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const hariIni = waktuSekarang().tanggal;
  const sebelum = data.tutupHari.length;
  data.tutupHari = data.tutupHari.filter((x) => x.tanggal !== hariIni);
  if (data.tutupHari.length === sebelum) return res.status(404).json({ pesan: 'Hari ini belum ditutup.' });
  simpanData(semua);
  res.json({ pesan: 'Warung dibuka lagi.' });
});

/* =========================================================
   Tahap 8 · Pencatatan keuangan
   w.pengeluaran = [{ id, tanggal, jam, jumlah, kategori, sumber: 'laci'|'rekening', catatan, foto, dibuat }]
   ========================================================= */
const KATEGORI_KELUAR = ['Bahan baku', 'Gas & listrik', 'Kemasan', 'Gaji', 'Sewa', 'Lainnya'];
function tglStr(d) { return d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate()); }
function tglDari(s) { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }

function simpanGambarData(w, nama, dataUrl) {
  const cocok = String(dataUrl || '').match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!cocok) return { salah: 'Foto harus berformat JPG, PNG, atau WEBP.' };
  const buffer = Buffer.from(cocok[2], 'base64');
  if (buffer.length > 2 * 1024 * 1024) return { salah: 'Ukuran foto maksimal 2 MB.' };
  const akhiran = cocok[1] === 'jpeg' ? 'jpg' : cocok[1];
  if (!fs.existsSync(FOLDER_IMG)) fs.mkdirSync(FOLDER_IMG, { recursive: true });
  const namaFile = w.id + '-' + nama;
  ['jpg', 'png', 'webp'].forEach((a) => { const lama = path.join(FOLDER_IMG, namaFile + '.' + a); if (fs.existsSync(lama)) fs.unlinkSync(lama); });
  fs.writeFileSync(path.join(FOLDER_IMG, namaFile + '.' + akhiran), buffer);
  return { foto: 'img/' + namaFile + '.' + akhiran + '?v=' + Date.now() };
}
function hapusGambar(foto) {
  if (!foto) return;
  const file = path.join(FOLDER_IMG, path.basename(String(foto).split('?')[0]));
  if (fs.existsSync(file)) fs.unlinkSync(file);
}

function periksaPengeluaran(w, b, lama) {
  const jumlah = b.jumlah;
  if (!Number.isInteger(jumlah) || jumlah < 100 || jumlah > 100000000) return 'Jumlah pengeluaran harus Rp100 sampai Rp100.000.000.';
  if (KATEGORI_KELUAR.indexOf(b.kategori) < 0) return 'Pilih kategori pengeluaran.';
  if (b.sumber !== 'laci' && b.sumber !== 'rekening') return 'Pilih sumber uang: laci kas atau QRIS/rekening.';
  if (String(b.catatan || '').trim().length > 80) return 'Catatan maksimal 80 karakter.';
  const hariIni = waktuSekarang().tanggal;
  const tanggal = b.tanggal || (lama ? lama.tanggal : hariIni);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) return 'Tanggal tidak valid.';
  if (tanggal > hariIni) return 'Tanggal pengeluaran tidak boleh di masa depan.';
  // Hari yang sudah ditutup: uang laci sudah dicocokkan, jadi pengeluaran dari laci dikunci
  const tutup = (t) => w.tutupHari.find((x) => x.tanggal === t);
  if ((b.sumber === 'laci' && tutup(tanggal)) || (lama && lama.sumber === 'laci' && tutup(lama.tanggal))) {
    return 'Tanggal ' + tanggal.split('-').reverse().join('-') + ' sudah tutup hari. Pengeluaran dari laci tidak bisa diubah; buka warung lagi dulu bila perlu.';
  }
  return null;
}

app.get('/api/pengeluaran', wajibMasuk, (req, res) => {
  const w = warungSaya(req, bacaData());
  const tanggal = /^\d{4}-\d{2}-\d{2}$/.test(String(req.query.tanggal || '')) ? req.query.tanggal : waktuSekarang().tanggal;
  res.json({ tanggal, kategori: KATEGORI_KELUAR, daftar: (w.pengeluaran || []).filter((p) => p.tanggal === tanggal).sort((a, b) => String(b.jam).localeCompare(String(a.jam))) });
});

app.post('/api/pengeluaran', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  const b = req.body || {};
  const salah = periksaPengeluaran(w, b, null);
  if (salah) return res.status(400).json({ pesan: salah });
  const p = {
    id: buatId(),
    tanggal: b.tanggal || waktuSekarang().tanggal,
    jam: waktuSekarang().jam,
    jumlah: b.jumlah,
    kategori: b.kategori,
    sumber: b.sumber,
    catatan: String(b.catatan || '').trim(),
    foto: null,
    dibuat: Date.now()
  };
  if (b.foto) {
    const g = simpanGambarData(w, 'nota-' + p.id, b.foto);
    if (g.salah) return res.status(400).json({ pesan: g.salah });
    p.foto = g.foto;
  }
  w.pengeluaran = w.pengeluaran || [];
  w.pengeluaran.push(p);
  simpanData(semua);
  res.status(201).json(p);
});

app.put('/api/pengeluaran/:id', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  const p = (w.pengeluaran || []).find((x) => x.id === req.params.id);
  if (!p) return res.status(404).json({ pesan: 'Pengeluaran tidak ditemukan.' });
  const b = req.body || {};
  const salah = periksaPengeluaran(w, b, p);
  if (salah) return res.status(400).json({ pesan: salah });
  Object.assign(p, { tanggal: b.tanggal || p.tanggal, jumlah: b.jumlah, kategori: b.kategori, sumber: b.sumber, catatan: String(b.catatan || '').trim() });
  if (b.hapusFoto) { hapusGambar(p.foto); p.foto = null; }
  if (b.foto) {
    const g = simpanGambarData(w, 'nota-' + p.id, b.foto);
    if (g.salah) return res.status(400).json({ pesan: g.salah });
    p.foto = g.foto;
  }
  simpanData(semua);
  res.json(p);
});

app.delete('/api/pengeluaran/:id', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  const p = (w.pengeluaran || []).find((x) => x.id === req.params.id);
  if (!p) return res.status(404).json({ pesan: 'Pengeluaran tidak ditemukan.' });
  if (p.sumber === 'laci' && w.tutupHari.find((x) => x.tanggal === p.tanggal)) return res.status(409).json({ pesan: 'Hari itu sudah tutup hari. Pengeluaran dari laci tidak bisa dihapus; buka warung lagi dulu bila perlu.' });
  hapusGambar(p.foto);
  w.pengeluaran = w.pengeluaran.filter((x) => x !== p);
  simpanData(semua);
  res.json({ pesan: 'Pengeluaran dihapus.' });
});

// Ringkasan keuangan per periode: hari, minggu (Senin–Minggu), bulan, tahun
const NAMA_HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const NAMA_BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
function rentangPeriode(periode, tanggal) {
  const d = tglDari(tanggal);
  if (periode === 'minggu') {
    const geser = (d.getDay() + 6) % 7; // Senin = 0
    const mulai = new Date(d.getFullYear(), d.getMonth(), d.getDate() - geser);
    const hari = [];
    for (let i = 0; i < 7; i++) { const x = new Date(mulai.getFullYear(), mulai.getMonth(), mulai.getDate() + i); hari.push({ kunci: tglStr(x), label: NAMA_HARI[x.getDay()] + ' ' + x.getDate() }); }
    return { mulai: hari[0].kunci, akhir: hari[6].kunci, seri: hari, satuan: 'hari' };
  }
  if (periode === 'bulan') {
    const n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const hari = [];
    for (let i = 1; i <= n; i++) hari.push({ kunci: tglStr(new Date(d.getFullYear(), d.getMonth(), i)), label: String(i) });
    return { mulai: hari[0].kunci, akhir: hari[n - 1].kunci, seri: hari, satuan: 'hari' };
  }
  if (periode === 'tahun') {
    const bulan = [];
    for (let i = 0; i < 12; i++) bulan.push({ kunci: d.getFullYear() + '-' + dua(i + 1), label: NAMA_BULAN[i] });
    return { mulai: d.getFullYear() + '-01-01', akhir: d.getFullYear() + '-12-31', seri: bulan, satuan: 'bulan' };
  }
  return { mulai: tanggal, akhir: tanggal, seri: [], satuan: 'hari' };
}
function periodeSebelumnya(periode, tanggal) {
  const d = tglDari(tanggal);
  if (periode === 'minggu') return tglStr(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 7));
  if (periode === 'bulan') return tglStr(new Date(d.getFullYear(), d.getMonth() - 1, 1));
  if (periode === 'tahun') return (d.getFullYear() - 1) + '-01-01';
  return tglStr(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1));
}
function hitungKeuangan(w, periode, tanggal) {
  const r = rentangPeriode(periode, tanggal);
  const dalam = (t) => t && t >= r.mulai && t <= r.akhir;
  const kunci = (t) => r.satuan === 'bulan' ? t.slice(0, 7) : t;
  const per = {};
  r.seri.forEach((x) => { per[x.kunci] = { pemasukan: 0, pengeluaran: 0 }; });
  let tunai = 0, qris = 0, jumlahPesanan = 0;
  w.tiket.forEach((t) => {
    if (t.bayar !== 'lunas') return;
    const tg = t.tanggalBayar || t.tanggal;
    if (!dalam(tg)) return;
    if (t.metode === 'qris') qris += t.total; else tunai += t.total;
    jumlahPesanan++;
    if (per[kunci(tg)]) per[kunci(tg)].pemasukan += t.total;
  });
  const kategori = {};
  let laci = 0, rekening = 0;
  const daftarKeluar = [];
  (w.pengeluaran || []).forEach((p) => {
    if (!dalam(p.tanggal)) return;
    if (p.sumber === 'laci') laci += p.jumlah; else rekening += p.jumlah;
    kategori[p.kategori] = (kategori[p.kategori] || 0) + p.jumlah;
    if (per[kunci(p.tanggal)]) per[kunci(p.tanggal)].pengeluaran += p.jumlah;
    daftarKeluar.push(p);
  });
  const laku = {};
  w.tiket.forEach((t) => {
    if (t.bayar !== 'lunas' || !dalam(t.tanggalBayar || t.tanggal)) return;
    (t.items || []).forEach((i) => {
      const x = laku[i.menuId] || (laku[i.menuId] = { menuId: i.menuId, nama: i.nama, porsi: 0, pemasukan: 0 });
      x.porsi += i.jumlah; x.pemasukan += i.harga * i.jumlah;
    });
  });
  const pemasukan = tunai + qris, pengeluaran = laci + rekening;
  return {
    terlaris: Object.keys(laku).map((k) => laku[k]).sort((a, b) => (b.porsi - a.porsi) || (b.pemasukan - a.pemasukan)).slice(0, 5)
      .map((x) => { const m = w.menu.find((y) => y.id === x.menuId); return Object.assign(x, { foto: m ? m.foto || null : null, nama: m ? m.nama : x.nama }); }),
    periode, tanggal, mulai: r.mulai, akhir: r.akhir,
    pemasukan, tunai, qris, jumlahPesanan, porsiTerjual: Object.keys(laku).reduce((j, k) => j + laku[k].porsi, 0),
    pengeluaran, keluarLaci: laci, keluarRekening: rekening,
    untung: pemasukan - pengeluaran,
    perKategori: KATEGORI_KELUAR.map((k) => ({ kategori: k, jumlah: kategori[k] || 0 })).filter((x) => x.jumlah > 0).sort((a, b) => b.jumlah - a.jumlah),
    seri: r.seri.map((x) => ({ kunci: x.kunci, label: x.label, pemasukan: per[x.kunci].pemasukan, pengeluaran: per[x.kunci].pengeluaran })),
    pengeluaranTerbaru: daftarKeluar.sort((a, b) => (b.tanggal + b.jam).localeCompare(a.tanggal + a.jam)).slice(0, 8)
  };
}
app.get('/api/keuangan', wajibMasuk, (req, res) => {
  const w = warungSaya(req, bacaData());
  const periode = ['hari', 'minggu', 'bulan', 'tahun'].indexOf(req.query.periode) >= 0 ? req.query.periode : 'hari';
  const hariIni = waktuSekarang().tanggal;
  const tanggal = /^\d{4}-\d{2}-\d{2}$/.test(String(req.query.tanggal || '')) ? req.query.tanggal : hariIni;
  const hasil = hitungKeuangan(w, periode, tanggal);
  const lalu = hitungKeuangan(w, periode, periodeSebelumnya(periode, tanggal));
  hasil.sebelumnya = { pemasukan: lalu.pemasukan, pengeluaran: lalu.pengeluaran, untung: lalu.untung, mulai: lalu.mulai, akhir: lalu.akhir };
  hasil.hariIni = hariIni;
  hasil.kategori = KATEGORI_KELUAR;
  res.json(hasil);
});

/* ---------- Ekspor laporan keuangan (rincian per transaksi) ---------- */
app.get('/api/keuangan/ekspor', wajibMasuk, (req, res) => {
  const w = warungSaya(req, bacaData());
  const periode = ['hari', 'minggu', 'bulan', 'tahun'].indexOf(req.query.periode) >= 0 ? req.query.periode : 'hari';
  const tanggal = /^\d{4}-\d{2}-\d{2}$/.test(String(req.query.tanggal || '')) ? req.query.tanggal : waktuSekarang().tanggal;
  const ringkas = hitungKeuangan(w, periode, tanggal);
  const dalam = (t) => t && t >= ringkas.mulai && t <= ringkas.akhir;
  const pemasukan = w.tiket.filter((t) => t.bayar === 'lunas' && dalam(t.tanggalBayar || t.tanggal))
    .map((t) => ({ tanggal: t.tanggalBayar || t.tanggal, jam: t.jamBayar || t.jamMasuk || '', nomor: t.nomor || '', sumber: t.sumber || 'kasir',
      isi: (t.items || []).map((i) => i.jumlah + 'x ' + i.nama).join(', '), porsi: (t.items || []).reduce((j, i) => j + i.jumlah, 0),
      metode: t.metode === 'qris' ? 'QRIS' : 'Tunai', total: t.total }))
    .sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam));
  const pengeluaran = (w.pengeluaran || []).filter((p) => dalam(p.tanggal))
    .map((p) => ({ tanggal: p.tanggal, jam: p.jam || '', kategori: p.kategori, catatan: p.catatan || '', sumber: p.sumber === 'laci' ? 'Laci' : 'Rekening', jumlah: p.jumlah }))
    .sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam));
  res.json({ namaWarung: w.akun.namaWarung, alamat: w.akun.alamat || '', dibuat: waktuSekarang(), ringkas, pemasukan, pengeluaran });
});

/* ---------- Riwayat pesanan pemilik (semua tanggal, terbaru dulu) ---------- */
app.get('/api/riwayat', wajibMasuk, (req, res) => {
  const w = warungSaya(req, bacaData());
  const hari = Math.min(Math.max(parseInt(req.query.hari, 10) || 90, 1), 366);
  const d = new Date(); d.setDate(d.getDate() - hari);
  const batas = tglStr(d);
  const daftar = w.tiket.map(rapikanTiket).filter((t) => t.tanggal >= batas)
    .map((t) => ({ id: t.id, nomor: t.nomor || '', tanggal: t.tanggal, jam: t.jamMasuk || t.jamPesan || '', sumber: t.sumber,
      nama: t.pelanggan ? t.pelanggan.nama : '', items: (t.items || []).map((i) => ({ nama: i.nama, jumlah: i.jumlah, harga: i.harga })),
      total: t.total, status: t.status, bayar: t.bayar, metode: t.metode || null, catatan: t.catatan || '',
      alasan: t.alasanTolak || t.alasanBatal || '' }))
    .sort((a, b) => (b.tanggal + b.jam).localeCompare(a.tanggal + a.jam));
  res.json({ hari, tiket: daftar.slice(0, 1000) });
});

/* ---------- Layar antrean untuk pelanggan (terbuka, hanya nomor) ---------- */
function dataLayar(w) {
  const hariIni = waktuSekarang().tanggal;
  const tiket = w.tiket.map(rapikanTiket)
    .filter((t) => t.tanggal === hariIni && diAntrean(t) && t.nomor && t.status !== 'selesai')
    .map((t) => ({ nomor: t.nomor, status: t.status, jam: t.waktuStatus[t.status] || t.jamMasuk }));
  return { namaWarung: w.akun.namaWarung, slug: w.slug, tiket };
}
// Layar antrean milik pemilik yang masuk
app.get('/api/layar', wajibMasuk, (req, res) => {
  res.json(dataLayar(warungSaya(req, bacaData())));
});
// Layar antrean terbuka per warung (hanya nomor & status)
app.get('/api/w/:slug/layar', (req, res) => {
  const w = cariWarungSlug(bacaData(), req.params.slug);
  if (!w) return res.status(404).json({ pesan: 'Warung tidak ditemukan.' });
  res.json(dataLayar(w));
});

/* ---------- Daftar warung & menu per warung (terbuka untuk pelanggan) ---------- */
// Menu paling banyak dipesan 7 hari terakhir (minimal 3 porsi) untuk label "Terlaris"
function menuTerlarisPekan(w) {
  const batas = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const hitung = {};
  w.tiket.forEach((t) => {
    if (STATUS_LEPAS_STOK.includes(t.status)) return;
    const ms = Date.parse(t.tanggal + 'T00:00:00');
    if (!(ms >= batas - 24 * 60 * 60 * 1000)) return;
    (t.items || []).forEach((i) => { hitung[i.menuId] = (hitung[i.menuId] || 0) + i.jumlah; });
  });
  const ada = w.menu.filter((m) => !m.tersembunyi && (hitung[m.id] || 0) >= 3)
    .sort((a, b) => hitung[b.id] - hitung[a.id]);
  return ada.length ? ada[0].id : null;
}
function ringkasWarung(w) {
  const tampil = w.menu.filter((m) => !m.tersembunyi);
  return {
    slug: w.slug,
    nama: w.akun.namaWarung,
    tutupHariIni: tutupHariIni(w),
    statusBuka: statusBuka(w),
    profil: { alamat: w.akun.alamat || '', wa: w.akun.wa || '', jam: w.akun.jam || null, lokasi: w.akun.lokasi || null, linkMaps: w.akun.linkMaps || '' },
    jumlahMenu: tampil.length,
    contohMenu: tampil.slice(0, 3).map((m) => m.nama),
    foto: w.akun.foto || (tampil.find((m) => m.foto) || {}).foto || null,
    fotoProfil: w.akun.foto || null
  };
}
app.get('/api/warung', (req, res) => {
  const daftar = bacaData().warung.map(ringkasWarung).filter((w) => w.jumlahMenu > 0)
    .sort((a, b) => (b.statusBuka.buka - a.statusBuka.buka) || a.nama.localeCompare(b.nama, 'id'));
  res.json(daftar);
});
app.get('/api/w/:slug', (req, res) => {
  const w = cariWarungSlug(bacaData(), req.params.slug);
  if (!w) return res.status(404).json({ pesan: 'Warung tidak ditemukan. Mungkin link-nya salah.' });
  const r = ringkasWarung(w);
  r.menu = w.menu.filter((m) => !m.tersembunyi).map((m) => menuDenganSisa(w, m));
  r.antrean = antreanAktif(w);
  r.rataMasak = rataMasak(w);
  r.estimasiMenit = r.rataMasak * (r.antrean + 1);
  r.terlaris = menuTerlarisPekan(w);
  res.json(r);
});

/* ---------- Pesan online dari pelanggan (tanpa akun) ---------- */
const kirimanIp = new Map(); // alamat IP -> daftar waktu kirim (batas 5 pesanan / 10 menit)

function kodeLacak() {
  const huruf = 'abcdefghjkmnpqrstuvwxyz23456789';
  let k = '';
  const acak = crypto.randomBytes(10);
  for (let i = 0; i < 10; i++) k += huruf[acak[i] % huruf.length];
  return k;
}

app.post('/api/w/:slug/pesan-online', (req, res) => {
  const semua = bacaData();
  const data = cariWarungSlug(semua, req.params.slug);
  if (!data) return res.status(404).json({ pesan: 'Warung tidak ditemukan.' });
  const plg = pelangganMasuk(req, semua);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk atau daftar dulu untuk memesan.' });
  const waktu = waktuSekarang();
  if (sudahTutup(data, waktu.tanggal)) return res.status(409).json({ pesan: 'Maaf, warung sudah tutup hari ini. Silakan pesan lagi besok.' });
  const sb = statusBuka(data);
  if (!sb.buka) return res.status(409).json({ pesan: 'Maaf, warung sedang tutup (' + sb.keterangan + '). Pesanan belum bisa dikirim.' });

  // Batas pengiriman supaya tidak dibanjiri pesanan palsu
  const ip = req.ip || 'tak-dikenal';
  const daftar = (kirimanIp.get(ip) || []).filter((w) => Date.now() - w < 10 * 60 * 1000);
  if (daftar.length >= 5) return res.status(429).json({ pesan: 'Terlalu banyak pesanan dari perangkat ini. Coba lagi beberapa menit lagi.' });

  const b = req.body || {};
  const nama = typeof b.nama === 'string' ? b.nama.trim() : '';
  if (nama.length < 2 || nama.length > 30) return res.status(400).json({ pesan: 'Nama harus 2–30 karakter.' });
  const hp = plg.hp;
  const menitDatang = Number(b.datang);
  if (!Number.isInteger(menitDatang) || menitDatang < 0 || menitDatang > 60) return res.status(400).json({ pesan: 'Pilih kapan Anda datang (sudah di tempat sampai 60 menit lagi).' });
  const caraBayar = b.caraBayar === 'qris' ? 'qris' : 'warung';
  const menungguHp = data.tiket.filter((t) => t.pelanggan && t.pelanggan.hp === hp && (t.status === 'menunggu' || t.status === 'menunggu-bayar')).length;
  if (menungguHp >= 3) return res.status(429).json({ pesan: 'Masih ada 3 pesanan Anda yang menunggu konfirmasi. Tunggu dikonfirmasi dulu.' });

  const hasil = periksaPesanan(b, data);
  if (hasil.pesan) return res.status(400).json({ pesan: hasil.pesan });
  const habis = hasil.items.find((i) => data.menu.find((m) => m.id === i.menuId).tersedia === false);
  if (habis) return res.status(409).json({ pesan: habis.nama + ' sedang habis. Hapus dari keranjang lalu kirim lagi.' });
  const kurangStok = cekStok(data, hasil.items, null);
  if (kurangStok) return res.status(409).json({ pesan: kurangStok + ' Kurangi jumlahnya lalu kirim lagi.' });

  let kode = kodeLacak();
  while (semua.warung.some((w) => w.tiket.some((t) => t.kodeLacak === kode))) kode = kodeLacak();
  const tiket = {
    id: buatId(),
    nomor: null,
    sumber: 'online',
    kodeLacak: kode,
    pelanggan: { nama, hp },
    datang: String(menitDatang),
    tanggal: waktu.tanggal,
    jamMasuk: waktu.jam,
    jamPesan: waktu.jam,
    items: hasil.items,
    catatan: hasil.catatan,
    total: hasil.total,
    status: caraBayar === 'qris' ? 'menunggu-bayar' : 'menunggu',
    waktuStatus: { menunggu: waktu.jam },
    bayar: 'belum',
    caraBayar,
    dibuatMs: Date.now()
  };
  if (caraBayar === 'qris') {
    let idBayar = kodeAcak(14);
    while (cariPembayaran(semua, idBayar)) idBayar = kodeAcak(14);
    tiket.pembayaran = { id: idBayar, nominal: tiket.total, sampaiMs: Date.now() + BATAS_BAYAR };
  }
  data.tiket.push(tiket);
  simpanData(semua);
  daftar.push(Date.now());
  kirimanIp.set(ip, daftar);
  res.status(201).json({ kode, total: tiket.total, caraBayar });
});

/* ---------- Simulasi bank / e-wallet untuk QRIS ----------
   Di versi online bagian ini diganti payment gateway (mis. Midtrans).
   Pelanggan dan pemilik tidak punya API untuk mengubah status bayar;
   hanya "bank" yang menandai pembayaran berhasil. */
function kodeAcak(n) {
  const huruf = 'abcdefghjkmnpqrstuvwxyz23456789';
  let s = '';
  const acak = crypto.randomBytes(n);
  for (let i = 0; i < n; i++) s += huruf[acak[i] % huruf.length];
  return s;
}

function cariPembayaran(semua, id) {
  for (const w of semua.warung) {
    const t = w.tiket.find((x) => x.pembayaran && x.pembayaran.id === id);
    if (t) return { w, t };
  }
  return null;
}

function statusPembayaran(t) {
  if (t.bayar === 'lunas' && t.metode === 'qris' && t.pembayaran && t.pembayaran.dibayarMs) return 'lunas';
  if (t.status === 'dibatalkan') return 'batal';
  if (t.status === 'kedaluwarsa') return 'kedaluwarsa';
  return 'belum';
}

app.get('/api/bank/:id', (req, res) => {
  const hasil = cariPembayaran(bacaData(), String(req.params.id));
  if (!hasil) return res.status(404).json({ pesan: 'Tagihan QRIS tidak ditemukan.' });
  const { w, t } = hasil;
  res.json({ penerima: w.akun.namaWarung, nominal: t.pembayaran.nominal, status: statusPembayaran(t), sampaiMs: t.pembayaran.sampaiMs, sekarangMs: Date.now(), referensi: t.pembayaran.id.slice(0, 8).toUpperCase() });
});

app.post('/api/bank/:id/bayar', (req, res) => {
  const semua = bacaData();
  const hasil = cariPembayaran(semua, String(req.params.id));
  if (!hasil) return res.status(404).json({ pesan: 'Tagihan QRIS tidak ditemukan.' });
  const { w, t } = hasil;
  const st = statusPembayaran(t);
  if (st === 'lunas') return res.status(409).json({ pesan: 'Tagihan ini sudah dibayar.' });
  if (st === 'batal') return res.status(409).json({ pesan: 'Pesanan ini sudah dibatalkan.' });
  if (st === 'kedaluwarsa') return res.status(409).json({ pesan: 'Tagihan sudah kedaluwarsa.' });
  const waktu = waktuSekarang();
  if (!statusBuka(w).buka) return res.status(409).json({ pesan: 'Warung sedang tutup. Pembayaran tidak diproses.' });
  // Uang masuk -> lunas otomatis + langsung masuk antrean
  t.pembayaran.dibayarMs = Date.now();
  t.bayar = 'lunas';
  t.metode = 'qris';
  t.jamBayar = waktu.jam;
  t.tanggalBayar = waktu.tanggal;
  t.tanggal = waktu.tanggal;
  t.nomor = nomorBerikut(w, waktu.tanggal);
  t.status = 'diterima';
  t.waktuStatus = t.waktuStatus || {};
  t.waktuStatus.diterima = waktu.jam;
  simpanData(semua);
  console.log('  [Simulasi bank] QRIS Rp' + t.total + ' diterima ' + w.akun.namaWarung + ' untuk pesanan ' + t.pelanggan.nama + ' -> nomor ' + t.nomor);
  res.json({ status: 'lunas', nomor: t.nomor, penerima: w.akun.namaWarung, nominal: t.total, jam: waktu.jam });
});

// Pelanggan membatalkan pesanannya sendiri (hanya sebelum diterima / sebelum dibayar)
app.post('/api/lacak/:kode/batal', (req, res) => {
  const semua = bacaData();
  let t = null;
  semua.warung.forEach((w) => { const x = w.tiket.find((y) => y.kodeLacak && y.kodeLacak === req.params.kode); if (x) t = x; });
  if (!t) return res.status(404).json({ pesan: 'Pesanan tidak ditemukan.' });
  const plg = pelangganMasuk(req, semua);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk dulu.' });
  if (!t.pelanggan || t.pelanggan.hp !== plg.hp) return res.status(403).json({ pesan: 'Pesanan ini bukan milik nomor HP Anda.' });
  if (t.status !== 'menunggu' && t.status !== 'menunggu-bayar') return res.status(409).json({ pesan: 'Pesanan sudah diproses warung, jadi tidak bisa dibatalkan.' });
  t.status = 'dibatalkan';
  t.waktuStatus = t.waktuStatus || {};
  t.waktuStatus.dibatalkan = waktuSekarang().jam;
  simpanData(semua);
  res.json({ status: 'dibatalkan' });
});

/* ---------- Akun pelanggan: daftar dengan nomor HP (kode 6 angka sekali), masuk dengan nomor HP + kata sandi ---------- */
const LAMA_SESI_PELANGGAN = LAMA_SESI;
const kodePelanggan = new Map();   // hp -> { kode, tujuan, sampai, salah, terakhirKirim }
const tokenVerifikasi = new Map(); // token -> { hp, tujuan, sampai }
const mintaKodeIp = new Map();     // ip -> daftar waktu minta kode
const salahPin = new Map();        // hp -> { salah, kunciSampai }

function hashToken(token) { return crypto.createHash('sha256').update(token).digest('hex'); }
function terdaftar(data, hp) { return !!(data.pelanggan[hp] && data.pelanggan[hp].hash); }
function periksaPin(sandi) {
  if (typeof sandi !== 'string' || sandi.length < 6) return 'Kata sandi minimal 6 karakter.';
  if (sandi.length > 64) return 'Kata sandi maksimal 64 karakter.';
  return null;
}
function periksaNama(nama) { return typeof nama === 'string' && nama.trim().length >= 2 && nama.trim().length <= 30 ? null : 'Nama harus 2–30 karakter.'; }

function pelangganMasuk(req, data) {
  const token = bacaCookie(req, 'pelanggan');
  if (!token) return null;
  const kunci = hashToken(token);
  const s = data.sesiPelanggan[kunci];
  if (!s) return null;
  if (s.sampai < Date.now() || !terdaftar(data, s.hp)) { delete data.sesiPelanggan[kunci]; simpanData(data); return null; }
  return { hp: s.hp, nama: data.pelanggan[s.hp].nama || '', username: data.pelanggan[s.hp].username || '', foto: data.pelanggan[s.hp].foto || null };
}

function buatSesiPelanggan(res, data, hp) {
  Object.keys(data.sesiPelanggan).forEach((k) => { if (data.sesiPelanggan[k].sampai < Date.now()) delete data.sesiPelanggan[k]; });
  const token = tokenAcak();
  data.sesiPelanggan[hashToken(token)] = { hp, sampai: Date.now() + LAMA_SESI_PELANGGAN };
  res.setHeader('Set-Cookie', 'pelanggan=' + token + '; HttpOnly; SameSite=Lax; Path=/; Max-Age=' + LAMA_SESI_PELANGGAN / 1000);
}

function ambilTokenVerifikasi(token, tujuan) {
  const t = tokenVerifikasi.get(String(token || ''));
  if (!t || t.sampai < Date.now() || t.tujuan !== tujuan) return null;
  return t;
}

// Semua tiket online milik satu nomor HP, dari semua warung
function tiketPelanggan(semua, hp) {
  const hasil = [];
  semua.warung.forEach((w) => w.tiket.forEach((t) => {
    if (t.pelanggan && t.pelanggan.hp === hp && t.kodeLacak) hasil.push({ t: rapikanTiket(t), w });
  }));
  hasil.sort((a, b) => (b.t.tanggal + (b.t.jamPesan || '') + b.t.id).localeCompare(a.t.tanggal + (a.t.jamPesan || '') + a.t.id));
  return hasil;
}

function ringkasPesanan(t, w) {
  return {
    namaWarung: w.akun.namaWarung, slug: w.slug,
    kode: t.kodeLacak, nomor: t.nomor, status: t.status, tanggal: t.tanggal,
    jam: t.jamPesan || t.jamMasuk, total: t.total, bayar: t.bayar,
    isi: t.items.map((i) => i.jumlah + 'x ' + i.nama).join(', ')
  };
}

app.get('/api/pelanggan/saya', (req, res) => {
  const data = bacaData();
  const plg = pelangganMasuk(req, data);
  if (!plg) return res.json({ masuk: false });
  const aktif = tiketPelanggan(data, plg.hp).filter((x) => ['menunggu', 'menunggu-bayar', 'diterima', 'dimasak'].indexOf(x.t.status) >= 0).length;
  res.json({ masuk: true, hp: plg.hp, nama: plg.nama, username: plg.username, foto: plg.foto, aktif });
});

// Kirim kode 6 angka: tujuan 'daftar' (nomor baru) atau 'lupa' (lupa kata sandi)
app.post('/api/pelanggan/kode', (req, res) => {
  const b = req.body || {};
  const tujuan = b.tujuan === 'lupa' ? 'lupa' : 'daftar';
  const data = bacaData();
  let hp, username = null;
  if (tujuan === 'lupa') {
    hp = cariHpPelanggan(data, b.id || b.hp);
    if (!hp) return res.status(404).json({ pesan: 'Username atau nomor HP itu belum terdaftar. Silakan daftar dulu.' });
  } else {
    hp = rapikanHp(b.hp);
    const salahHp = periksaHp(hp);
    if (salahHp) return res.status(400).json({ pesan: salahHp });
    if (terdaftar(data, hp)) return res.status(409).json({ pesan: 'Nomor ini sudah terdaftar. Silakan masuk dengan kata sandi Anda.' });
    username = rapikanUsername(b.username);
    const salahUsn = periksaUsername(username);
    if (salahUsn) return res.status(400).json({ pesan: salahUsn });
    if (usernamePelangganDipakai(data, username)) return res.status(409).json({ pesan: 'Username "' + username + '" sudah dipakai. Coba yang lain, misalnya "' + usernameBebas(data, username, 'pelanggan') + '".' });
  }
  const ip = req.ip || 'tak-dikenal';
  const daftar = (mintaKodeIp.get(ip) || []).filter((w) => Date.now() - w < 10 * 60 * 1000);
  if (daftar.length >= 6) return res.status(429).json({ pesan: 'Terlalu sering meminta kode. Coba lagi beberapa menit lagi.' });
  const lama = kodePelanggan.get(hp);
  if (lama && Date.now() - lama.terakhirKirim < JEDA_KIRIM_ULANG) {
    const detik = Math.ceil((JEDA_KIRIM_ULANG - (Date.now() - lama.terakhirKirim)) / 1000);
    return res.status(429).json({ pesan: 'Tunggu ' + detik + ' detik sebelum meminta kode lagi.' });
  }
  const kode = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  kodePelanggan.set(hp, { kode, tujuan, username, sampai: Date.now() + LAMA_KODE, salah: 0, terakhirKirim: Date.now() });
  daftar.push(Date.now());
  mintaKodeIp.set(ip, daftar);
  console.log('');
  console.log('  [Simulasi WhatsApp] Kode ' + (tujuan === 'lupa' ? 'atur ulang kata sandi' : 'pendaftaran') + ' pelanggan Tiket Digital untuk ' + hp + ': ' + kode + ' (berlaku 5 menit)');
  console.log('');
  res.json({ pesan: 'Kode 6 angka sudah dikirim ke ' + samarkanHp(hp) + '.', hpSamar: samarkanHp(hp) });
});

/* ---------- Pengaturan akun pelanggan ---------- */
app.patch('/api/pelanggan/profil', (req, res) => {
  const data = bacaData();
  const plg = pelangganMasuk(req, data);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk dulu.' });
  const b = req.body || {};
  const nama = String(b.nama || '').trim();
  if (nama.length < 2 || nama.length > 30) return res.status(400).json({ pesan: 'Nama harus 2–30 karakter.' });
  const username = rapikanUsername(b.username);
  const salahUsn = periksaUsername(username);
  if (salahUsn) return res.status(400).json({ pesan: salahUsn });
  if (Object.keys(data.pelanggan).some((hp) => hp !== plg.hp && data.pelanggan[hp].username === username)) return res.status(409).json({ pesan: 'Username "' + username + '" sudah dipakai. Coba yang lain.' });
  data.pelanggan[plg.hp].nama = nama;
  data.pelanggan[plg.hp].username = username;
  simpanData(data);
  res.json({ masuk: true, hp: plg.hp, nama, username });
});
// Foto profil pelanggan (persegi, dipotong di HP/laptop). foto kosong = hapus
app.post('/api/pelanggan/foto', (req, res) => {
  const data = bacaData();
  const plg = pelangganMasuk(req, data);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk dulu.' });
  const akun = data.pelanggan[plg.hp];
  const isi = (req.body || {}).foto;
  const cocok = String(isi || '').match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (isi && !cocok) return res.status(400).json({ pesan: 'Foto harus berformat JPG, PNG, atau WEBP.' });
  const buffer = cocok ? Buffer.from(cocok[2], 'base64') : null;
  if (buffer && buffer.length > 2 * 1024 * 1024) return res.status(400).json({ pesan: 'Ukuran foto maksimal 2 MB.' });
  if (akun.foto) {
    const lama = path.join(FOLDER_IMG, path.basename(akun.foto.split('?')[0]));
    if (fs.existsSync(lama)) fs.unlinkSync(lama);
  }
  akun.foto = null;
  if (buffer) {
    if (!fs.existsSync(FOLDER_IMG)) fs.mkdirSync(FOLDER_IMG, { recursive: true });
    const nama = 'plg-' + crypto.randomBytes(12).toString('hex') + '.' + (cocok[1] === 'jpeg' ? 'jpg' : cocok[1]);
    fs.writeFileSync(path.join(FOLDER_IMG, nama), buffer);
    akun.foto = 'img/' + nama;
  }
  simpanData(data);
  res.json({ foto: akun.foto });
});
app.post('/api/pelanggan/sandi', (req, res) => {
  const data = bacaData();
  const plg = pelangganMasuk(req, data);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk dulu.' });
  const b = req.body || {};
  const akun = data.pelanggan[plg.hp];
  if (!sandiCocok(String(b.lama || ''), akun)) return res.status(400).json({ pesan: 'Kata sandi lama salah.' });
  const baru = String(b.baru || '');
  if (baru.length < 6 || baru.length > 64) return res.status(400).json({ pesan: 'Kata sandi baru 6–64 karakter.' });
  akun.garam = crypto.randomBytes(16).toString('hex');
  akun.hash = hashSandi(baru, akun.garam);
  simpanData(data);
  res.json({ pesan: 'Kata sandi diubah.' });
});
app.post('/api/pelanggan/hp/kode', (req, res) => {
  const data = bacaData();
  const plg = pelangganMasuk(req, data);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk dulu.' });
  const hpBaru = rapikanHp((req.body || {}).hp);
  const salah = periksaHp(hpBaru);
  if (salah) return res.status(400).json({ pesan: salah });
  if (hpBaru === plg.hp) return res.status(400).json({ pesan: 'Itu nomor HP Anda yang sekarang.' });
  if (terdaftar(data, hpBaru)) return res.status(409).json({ pesan: 'Nomor HP ini sudah dipakai akun lain.' });
  kirimKodeGantiHp('c:' + plg.hp, hpBaru, 'pelanggan', res);
});
app.post('/api/pelanggan/hp', (req, res) => {
  const data = bacaData();
  const plg = pelangganMasuk(req, data);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk dulu.' });
  const h = cekKodeGantiHp('c:' + plg.hp, (req.body || {}).kode);
  if (h.salah) return res.status(400).json({ pesan: h.salah });
  if (terdaftar(data, h.hpBaru)) return res.status(409).json({ pesan: 'Nomor HP ini sudah dipakai akun lain.' });
  // Pindahkan akun, sesi, dan riwayat pesanan ke nomor baru
  data.pelanggan[h.hpBaru] = data.pelanggan[plg.hp];
  delete data.pelanggan[plg.hp];
  Object.keys(data.sesiPelanggan).forEach((k) => { if (data.sesiPelanggan[k].hp === plg.hp) data.sesiPelanggan[k].hp = h.hpBaru; });
  data.warung.forEach((w) => w.tiket.forEach((t) => { if (t.pelanggan && t.pelanggan.hp === plg.hp) t.pelanggan.hp = h.hpBaru; }));
  simpanData(data);
  res.json({ masuk: true, hp: h.hpBaru, nama: data.pelanggan[h.hpBaru].nama, username: data.pelanggan[h.hpBaru].username });
});

// Cek kode: bila benar, beri token sementara untuk membuat kata sandi
app.post('/api/pelanggan/cek-kode', (req, res) => {
  const b = req.body || {};
  const hp = b.tujuan === 'lupa' ? (cariHpPelanggan(bacaData(), b.id || b.hp) || '') : rapikanHp(b.hp);
  const kode = String(b.kode || '');
  const catatan = kodePelanggan.get(hp);
  if (!catatan || catatan.sampai < Date.now()) return res.status(400).json({ pesan: 'Kode sudah tidak berlaku. Minta kode baru.' });
  if (catatan.kode !== kode) {
    catatan.salah += 1;
    if (catatan.salah >= 5) { kodePelanggan.delete(hp); return res.status(400).json({ pesan: 'Salah 5 kali. Minta kode baru.' }); }
    return res.status(400).json({ pesan: 'Kode salah. Periksa lagi 6 angkanya.' });
  }
  kodePelanggan.delete(hp);
  const token = tokenAcak();
  tokenVerifikasi.set(token, { hp, tujuan: catatan.tujuan, username: catatan.username, sampai: Date.now() + 10 * 60 * 1000 });
  res.json({ token });
});

// Daftar: setelah kode benar, simpan nama + kata sandi lalu langsung masuk
app.post('/api/pelanggan/daftar', (req, res) => {
  const b = req.body || {};
  const t = ambilTokenVerifikasi(b.token, 'daftar');
  if (!t) return res.status(400).json({ pesan: 'Verifikasi sudah kedaluwarsa. Ulangi pendaftaran.' });
  const salahNama = periksaNama(b.nama);
  if (salahNama) return res.status(400).json({ pesan: salahNama });
  const salah = periksaPin(b.pin);
  if (salah) return res.status(400).json({ pesan: salah });
  const data = bacaData();
  if (terdaftar(data, t.hp)) return res.status(409).json({ pesan: 'Nomor ini sudah terdaftar. Silakan masuk dengan kata sandi Anda.' });
  if (!t.username || usernamePelangganDipakai(data, t.username)) return res.status(409).json({ pesan: 'Username itu baru saja dipakai orang lain. Ulangi pendaftaran dengan username lain.' });
  const garam = crypto.randomBytes(16).toString('hex');
  data.pelanggan[t.hp] = { nama: b.nama.trim(), username: t.username, garam, hash: hashSandi(b.pin, garam), dibuat: waktuSekarang().tanggal };
  tokenVerifikasi.delete(String(b.token));
  buatSesiPelanggan(res, data, t.hp);
  simpanData(data);
  res.status(201).json({ masuk: true, hp: t.hp, nama: data.pelanggan[t.hp].nama, username: t.username });
});

// Lupa kata sandi: setelah kode benar, buat kata sandi baru lalu masuk
app.post('/api/pelanggan/pin-baru', (req, res) => {
  const b = req.body || {};
  const t = ambilTokenVerifikasi(b.token, 'lupa');
  if (!t) return res.status(400).json({ pesan: 'Verifikasi sudah kedaluwarsa. Minta kode baru.' });
  const salah = periksaPin(b.pin);
  if (salah) return res.status(400).json({ pesan: salah });
  const data = bacaData();
  if (!terdaftar(data, t.hp)) return res.status(404).json({ pesan: 'Nomor ini belum terdaftar.' });
  const akun = data.pelanggan[t.hp];
  akun.garam = crypto.randomBytes(16).toString('hex');
  akun.hash = hashSandi(b.pin, akun.garam);
  // keluarkan semua sesi lama nomor ini
  Object.keys(data.sesiPelanggan).forEach((k) => { if (data.sesiPelanggan[k].hp === t.hp) delete data.sesiPelanggan[k]; });
  tokenVerifikasi.delete(String(b.token));
  salahPin.delete(t.hp);
  buatSesiPelanggan(res, data, t.hp);
  simpanData(data);
  res.json({ masuk: true, hp: t.hp, nama: akun.nama, username: akun.username });
});

// Masuk: nomor HP + kata sandi (5 kali salah -> dikunci 1 menit)
app.post('/api/pelanggan/masuk', (req, res) => {
  const b = req.body || {};
  const isian = String(b.id || b.hp || '').trim();
  if (!isian) return res.status(400).json({ pesan: 'Isi username atau nomor HP.' });
  const hpDitemukan = cariHpPelanggan(bacaData(), isian);
  const hp = hpDitemukan || 'x:' + isian.toLowerCase();
  const catatan = salahPin.get(hp) || { salah: 0, kunciSampai: 0 };
  if (catatan.kunciSampai > Date.now()) {
    const detik = Math.ceil((catatan.kunciSampai - Date.now()) / 1000);
    return res.status(429).json({ pesan: 'Terlalu banyak percobaan salah. Coba lagi dalam ' + detik + ' detik.' });
  }
  const data = bacaData();
  const akun = data.pelanggan[hp];
  const cocok = akun && akun.hash && typeof b.pin === 'string' && b.pin.length > 0 && b.pin.length <= 64 && sandiCocok(b.pin, akun);
  if (!cocok) {
    catatan.salah += 1;
    if (catatan.salah >= 5) { catatan.salah = 0; catatan.kunciSampai = Date.now() + 60 * 1000; salahPin.set(hp, catatan); return res.status(429).json({ pesan: 'Salah 5 kali. Masuk dikunci 1 menit.' }); }
    salahPin.set(hp, catatan);
    return res.status(400).json({ pesan: 'Username/nomor HP atau kata sandi salah.' });
  }
  salahPin.delete(hp);
  buatSesiPelanggan(res, data, hp);
  simpanData(data);
  res.json({ masuk: true, hp, nama: akun.nama, username: akun.username });
});

app.put('/api/pelanggan/nama', (req, res) => {
  const data = bacaData();
  const plg = pelangganMasuk(req, data);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk dulu.' });
  const salah = periksaNama((req.body || {}).nama);
  if (salah) return res.status(400).json({ pesan: salah });
  data.pelanggan[plg.hp].nama = req.body.nama.trim();
  simpanData(data);
  res.json({ nama: data.pelanggan[plg.hp].nama });
});

app.post('/api/pelanggan/keluar', (req, res) => {
  const token = bacaCookie(req, 'pelanggan');
  if (token) {
    const data = bacaData();
    delete data.sesiPelanggan[hashToken(token)];
    simpanData(data);
  }
  res.setHeader('Set-Cookie', 'pelanggan=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
  res.json({ masuk: false });
});

app.get('/api/pelanggan/pesanan', (req, res) => {
  const data = bacaData();
  const plg = pelangganMasuk(req, data);
  if (!plg) return res.status(401).json({ pesan: 'Silakan masuk dulu.' });
  res.json(tiketPelanggan(data, plg.hp).slice(0, 50).map((x) => ringkasPesanan(x.t, x.w)));
});

// Lacak pesanan: hanya pemilik nomor HP pemesan yang boleh melihat
app.get('/api/lacak/:kode', (req, res) => {
  const semua = bacaData();
  let t = null, data = null;
  semua.warung.forEach((w) => { const x = w.tiket.find((y) => y.kodeLacak && y.kodeLacak === req.params.kode); if (x) { t = rapikanTiket(x); data = w; } });
  if (!t) return res.status(404).json({ pesan: 'Pesanan tidak ditemukan. Periksa lagi link-nya.' });
  const plg = pelangganMasuk(req, semua);
  if (!plg) return res.status(401).json({ pesan: 'Masuk dengan nomor HP pemesan untuk melihat pesanan ini.' });
  if (!t.pelanggan || t.pelanggan.hp !== plg.hp) return res.status(403).json({ pesan: 'Pesanan ini bukan milik nomor HP Anda.' });
  let didepan = 0;
  if (t.nomor && (t.status === 'diterima' || t.status === 'dimasak')) {
    didepan = data.tiket.map(rapikanTiket).filter((x) => x.tanggal === t.tanggal && x.nomor && diAntrean(x) &&
      (x.status === 'diterima' || x.status === 'dimasak') && parseInt(x.nomor, 10) < parseInt(t.nomor, 10)).length;
  }
  res.json({
    namaWarung: data.akun.namaWarung,
    slug: data.slug,
    nomor: t.nomor,
    status: t.status,
    waktuStatus: t.waktuStatus,
    tanggal: t.tanggal,
    jamPesan: t.jamPesan || t.jamMasuk,
    datang: t.datang,
    nama: t.pelanggan ? t.pelanggan.nama : '',
    items: t.items.map((i) => ({ nama: i.nama, jumlah: i.jumlah, harga: i.harga })),
    catatan: t.catatan,
    total: t.total,
    bayar: t.bayar,
    metode: t.bayar === 'lunas' ? t.metode : null,
    uangDiterima: t.uangDiterima || null,
    kembalian: t.kembalian || 0,
    alasanTolak: t.alasanTolak || null,
    ditolakOtomatis: !!t.ditolakOtomatis,
    alasanBatal: t.alasanBatal || null,
    danaKembali: t.danaKembali || null,
    buktiBayar: t.bayar === 'lunas' && t.metode === 'qris' && t.pembayaran ? { ref: t.pembayaran.id.slice(0, 8).toUpperCase(), jam: t.jamBayar, tanggal: t.tanggalBayar, nominal: t.total } : null,
    profilWarung: { alamat: data.akun.alamat || '', wa: data.akun.wa || '', lokasi: data.akun.lokasi || null, linkMaps: data.akun.linkMaps || '' },
    caraBayar: t.caraBayar || 'warung',
    batasTerimaMs: t.status === 'menunggu' && t.dibuatMs ? t.dibuatMs + BATAS_TERIMA : null,
    pembayaran: t.status === 'menunggu-bayar' && t.pembayaran ? { id: t.pembayaran.id, nominal: t.pembayaran.nominal, sampaiMs: t.pembayaran.sampaiMs } : null,
    sekarangMs: Date.now(),
    estimasiMenit: (t.status === 'diterima' || t.status === 'dimasak') ? Math.max(1, Math.round(rataMasak(data) * (didepan + (t.status === 'dimasak' ? 0.5 : 1)))) : null,
    didepan
  });
});

/* ---------- Pengaturan akun pemilik ---------- */
app.patch('/api/akun/profil', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  const b = req.body || {};
  const namaWarung = String(b.namaWarung || '').trim();
  const namaPemilik = String(b.namaPemilik || '').trim();
  if (namaWarung.length < 3 || namaWarung.length > 40) return res.status(400).json({ pesan: 'Nama warung harus 3–40 karakter.' });
  if (namaPemilik.length < 2 || namaPemilik.length > 40) return res.status(400).json({ pesan: 'Nama pemilik harus 2–40 karakter.' });
  if (semua.warung.some((x) => x !== w && x.akun.namaWarung.toLowerCase() === namaWarung.toLowerCase())) return res.status(409).json({ pesan: 'Nama warung itu sudah dipakai warung lain.' });
  const username = rapikanUsername(b.username);
  const salahUsn = periksaUsername(username);
  if (salahUsn) return res.status(400).json({ pesan: salahUsn });
  if (semua.warung.some((x) => x !== w && x.akun.username === username)) return res.status(409).json({ pesan: 'Username "' + username + '" sudah dipakai. Coba yang lain.' });
  const alamat = String(b.alamat || '').trim();
  if (alamat.length > 120) return res.status(400).json({ pesan: 'Alamat maksimal 120 karakter.' });
  const wa = String(b.wa || '').replace(/[^0-9]/g, '');
  if (wa && periksaHp(wa)) return res.status(400).json({ pesan: 'Nomor WhatsApp: ' + periksaHp(wa) });
  let jam = null;
  if (b.jam) {
    if (!jamValid(b.jam.buka) || !jamValid(b.jam.tutup)) return res.status(400).json({ pesan: 'Isi jam buka dan jam tutup dengan benar.' });
    if (b.jam.buka === b.jam.tutup) return res.status(400).json({ pesan: 'Jam buka dan jam tutup tidak boleh sama.' });
    jam = { buka: b.jam.buka, tutup: b.jam.tutup };
  }
  // Lokasi peta: titik koordinat (dari GPS / link) dan/atau link Google Maps
  let lokasi = null;
  if (b.lokasi) {
    const lat = Number(b.lokasi.lat), lng = Number(b.lokasi.lng);
    if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return res.status(400).json({ pesan: 'Titik lokasi tidak valid.' });
    lokasi = { lat: Math.round(lat * 1e6) / 1e6, lng: Math.round(lng * 1e6) / 1e6 };
  }
  const linkMaps = String(b.linkMaps || '').trim();
  if (linkMaps && (linkMaps.length > 300 || !LINK_MAPS.test(linkMaps))) return res.status(400).json({ pesan: 'Link harus dari Google Maps (https://maps.app.goo.gl/… atau https://www.google.com/maps/…).' });
  // Link & QR warung (slug) sengaja tidak ikut berubah supaya QR yang sudah dicetak tetap berlaku
  Object.assign(w.akun, { namaWarung, namaPemilik, username, alamat, wa, jam, lokasi, linkMaps });
  simpanData(semua);
  res.json(dataAkunPublik(w));
});

app.post('/api/akun/tutup-sementara', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  const b = req.body || {};
  if (b.aktif === false) w.akun.tutupSementara = null;
  else {
    const menit = parseInt(b.menit, 10);
    if (b.menit != null && (!Number.isInteger(menit) || menit < 5 || menit > 720)) return res.status(400).json({ pesan: 'Pilih lama tutup sementara.' });
    w.akun.tutupSementara = { sampaiMs: b.menit != null ? Date.now() + menit * 60000 : null, mulaiMs: Date.now() };
  }
  simpanData(semua);
  res.json({ statusBuka: statusBuka(w), akun: dataAkunPublik(w) });
});

// Ganti nomor HP: kode dikirim ke nomor BARU
const kodeGantiHp = new Map(); // 'p:' / 'c:' + hp lama -> { hpBaru, kode, sampai, salah, terakhirKirim }
function kirimKodeGantiHp(kunci, hpBaru, label, res) {
  const lama = kodeGantiHp.get(kunci);
  if (lama && Date.now() - lama.terakhirKirim < JEDA_KIRIM_ULANG) {
    return res.status(429).json({ pesan: 'Tunggu ' + Math.ceil((JEDA_KIRIM_ULANG - (Date.now() - lama.terakhirKirim)) / 1000) + ' detik sebelum kirim ulang.' });
  }
  const kode = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  kodeGantiHp.set(kunci, { hpBaru, kode, sampai: Date.now() + LAMA_KODE, salah: 0, terakhirKirim: Date.now() });
  console.log('');
  console.log('  [Simulasi WhatsApp] Kode ganti nomor ' + label + ' Tiket Digital untuk ' + hpBaru + ': ' + kode + ' (berlaku 5 menit)');
  console.log('');
  res.json({ pesan: 'Kode dikirim ke ' + samarkanHp(hpBaru) + '.', hpSamar: samarkanHp(hpBaru) });
}
function cekKodeGantiHp(kunci, kode) {
  const c = kodeGantiHp.get(kunci);
  if (!c || Date.now() > c.sampai) { kodeGantiHp.delete(kunci); return { salah: 'Kode sudah tidak berlaku. Kirim ulang kode.' }; }
  if (c.kode !== String(kode || '')) {
    c.salah++;
    if (c.salah >= 5) { kodeGantiHp.delete(kunci); return { salah: 'Terlalu banyak salah. Kirim ulang kode.' }; }
    return { salah: 'Kode salah. Sisa percobaan: ' + (5 - c.salah) + '.' };
  }
  kodeGantiHp.delete(kunci);
  return { hpBaru: c.hpBaru };
}
app.post('/api/akun/hp/kode', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  const hpBaru = rapikanHp((req.body || {}).hp);
  const salah = periksaHp(hpBaru);
  if (salah) return res.status(400).json({ pesan: salah });
  if (hpBaru === w.akun.hp) return res.status(400).json({ pesan: 'Itu nomor HP Anda yang sekarang.' });
  if (cariWarungHp(semua, hpBaru)) return res.status(409).json({ pesan: 'Nomor HP ini sudah dipakai warung lain.' });
  kirimKodeGantiHp('p:' + w.akun.hp, hpBaru, 'pemilik', res);
});
app.post('/api/akun/hp', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const w = warungSaya(req, semua);
  const h = cekKodeGantiHp('p:' + w.akun.hp, (req.body || {}).kode);
  if (h.salah) return res.status(400).json({ pesan: h.salah });
  if (cariWarungHp(semua, h.hpBaru)) return res.status(409).json({ pesan: 'Nomor HP ini sudah dipakai warung lain.' });
  w.akun.hp = h.hpBaru;
  simpanData(semua);
  res.json(dataAkunPublik(w));
});

// Warung membatalkan pesanan yang sudah diterima (mis. menu habis). QRIS lunas -> dana dikembalikan (simulasi).
const ALASAN_BATAL_WARUNG = ['Menu habis', 'Warung harus tutup', 'Kendala di dapur', 'Permintaan pelanggan'];
app.post('/api/tiket/:id/batal-warung', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const t = cariTiket(data, req.params.id);
  if (!t) return res.status(404).json({ pesan: 'Tiket tidak ditemukan.' });
  if (t.sumber !== 'online') return res.status(400).json({ pesan: 'Hanya pesanan online yang bisa dibatalkan di sini.' });
  if (t.status !== 'diterima' && t.status !== 'dimasak') return res.status(409).json({ pesan: 'Pesanan ini tidak bisa dibatalkan lagi.' });
  const alasan = (req.body || {}).alasan;
  if (ALASAN_BATAL_WARUNG.indexOf(alasan) < 0) return res.status(400).json({ pesan: 'Pilih alasan pembatalan.' });
  const waktu = waktuSekarang();
  t.status = 'dibatalkan-warung';
  t.alasanBatal = alasan;
  t.waktuStatus['dibatalkan-warung'] = waktu.jam;
  if (t.bayar === 'lunas') {
    t.danaKembali = { nominal: t.total, metode: t.metode, jam: waktu.jam, tanggal: waktu.tanggal };
    t.bayar = 'dikembalikan';
    console.log('  [Simulasi bank] Dana Rp' + t.total + ' dikembalikan ke pelanggan ' + (t.pelanggan ? t.pelanggan.nama : '') + ' (' + data.akun.namaWarung + ')');
  }
  simpanData(semua);
  res.json(t);
});

// Pemilik menerima pesanan online: baru dapat nomor antrean
app.post('/api/tiket/:id/terima', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const t = cariTiket(data, req.params.id);
  if (!t) return res.status(404).json({ pesan: 'Tiket tidak ditemukan.' });
  if (t.status !== 'menunggu') return res.status(409).json({ pesan: 'Pesanan ini sudah diproses.' });
  const waktu = waktuSekarang();
  if (sudahTutup(data, waktu.tanggal)) return res.status(409).json({ pesan: 'Warung sudah ditutup hari ini. Buka lagi dulu untuk menerima pesanan.' });
  t.tanggal = waktu.tanggal;
  t.nomor = nomorBerikut(data, waktu.tanggal);
  t.status = 'diterima';
  t.jamMasuk = waktu.jam;
  t.waktuStatus.diterima = waktu.jam;
  simpanData(semua);
  res.json(t);
});

const ALASAN_TOLAK = ['Menu habis', 'Warung sedang penuh', 'Warung akan tutup', 'Data pemesan tidak jelas'];
app.post('/api/tiket/:id/tolak', wajibMasuk, (req, res) => {
  const semua = bacaData();
  const data = warungSaya(req, semua);
  const t = cariTiket(data, req.params.id);
  if (!t) return res.status(404).json({ pesan: 'Tiket tidak ditemukan.' });
  if (t.status !== 'menunggu') return res.status(409).json({ pesan: 'Pesanan ini sudah diproses.' });
  const alasan = (req.body || {}).alasan;
  if (ALASAN_TOLAK.indexOf(alasan) < 0) return res.status(400).json({ pesan: 'Pilih alasan penolakan.' });
  t.status = 'ditolak';
  t.alasanTolak = alasan;
  t.waktuStatus.ditolak = waktuSekarang().jam;
  simpanData(semua);
  res.json(t);
});

/* ---------- Penutup ---------- */
app.use('/api', (req, res) => {
  res.status(404).json({ pesan: 'Alamat API tidak ditemukan.' });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === 'entity.too.large') return res.status(413).json({ pesan: 'Data terlalu besar. Foto maksimal 2 MB.' });
  if (err instanceof SyntaxError && err.type === 'entity.parse.failed') return res.status(400).json({ pesan: 'Data yang dikirim tidak terbaca.' });
  if (err instanceof SyntaxError) return res.status(500).json({ pesan: 'File data.json rusak. Hapus file itu lalu jalankan ulang server.' });
  res.status(500).json({ pesan: 'Terjadi kesalahan di server.' });
});

function alamatJaringan() {
  const hasil = [];
  const semua = os.networkInterfaces();
  for (const nama of Object.keys(semua)) {
    for (const a of semua[nama] || []) {
      if ((a.family === 'IPv4' || a.family === 4) && !a.internal) hasil.push(a.address);
    }
  }
  return hasil;
}

app.listen(PORT, HOST, () => {
  console.log('Tiket Digital berjalan.');
  console.log('  Laptop ini : http://localhost:' + PORT);
  const ip = alamatJaringan();
  if (ip.length === 0) console.log('  Dari HP    : (belum tersambung ke jaringan)');
  else ip.forEach((a) => console.log('  Dari HP    : http://' + a + ':' + PORT));
  console.log('Tekan Ctrl + C untuk berhenti.');
});
