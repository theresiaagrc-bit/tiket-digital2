(function () {
  'use strict';

  /* ================= Konstanta ================= */
  var HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  var HARI_PANJANG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var PILIHAN_CEPAT = ['Tanpa cabai', 'Pedas', 'Dibungkus', 'Kuah dipisah'];
  var KATEGORI = ['Semua', 'Makanan', 'Minuman'];
  var LAYAR_PENJUAL = ['beranda', 'pesanan-baru', 'tersimpan', 'antrean', 'tiket', 'ubah', 'akun', 'menu', 'ubah-sandi', 'tutup-hari', 'cocokkan', 'pengaturan', 'riwayat'];
  var LAYAR_PUBLIK = ['mulai', 'masuk', 'atur-akun', 'lupa', 'verifikasi', 'sandi-baru', 'berhasil', 'layar', 'pesan', 'keranjang', 'lacak', 'pesananku', 'masuk-plg', 'warung', 'w', 'bank', 'pengaturan-plg'];
  var LAYAR_PELANGGAN = ['pesan', 'keranjang', 'lacak', 'pesananku', 'masuk-plg', 'warung', 'w', 'pengaturan-plg'];
  var URUTAN_STATUS = ['diterima', 'dimasak', 'disajikan', 'selesai'];
  var LABEL_STATUS = { menunggu: 'Menunggu', 'menunggu-bayar': 'Menunggu bayar', diterima: 'Diterima', dimasak: 'Dimasak', disajikan: 'Disajikan', selesai: 'Selesai', ditolak: 'Ditolak', dibatalkan: 'Dibatalkan', kedaluwarsa: 'Kedaluwarsa', 'dibatalkan-warung': 'Dibatalkan warung' };
  var DI_LUAR_ANTREAN = ['menunggu', 'menunggu-bayar', 'ditolak', 'dibatalkan', 'kedaluwarsa', 'dibatalkan-warung'];
  var kurangGerak = window.matchMedia('(prefers-reduced-motion: reduce)');
  var layarLebar = window.matchMedia('(min-width: 1000px)');

  // Ikon garis sederhana (teks tetap, bukan dari pengguna)
  var IKON = {
    struk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
    kalender: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    jam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    seru: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>',
    uang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 9.5v5M17 9.5v5"/></svg>',
    sendok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v7a2 2 0 0 0 4 0V3M9 3v18M16 21V3c2 1 3 3.5 3 6.5S18 14 16 14"/></svg>',
    daftar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".8" fill="currentColor"/><circle cx="4.5" cy="12" r=".8" fill="currentColor"/><circle cx="4.5" cy="18" r=".8" fill="currentColor"/></svg>',
    catatan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
    rumah: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg>',
    kasir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',
    tutup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 7v10M14.5 9h-3.5a1.5 1.5 0 0 0 0 3h2a1.5 1.5 0 0 1 0 3H9.5"/></svg>',
    orang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    kiri: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    tambah: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    kurang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    cari: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'
  };

  /* ================= Keadaan aplikasi ================= */
  var keadaan = {
    menu: [],
    tiket: [],
    keranjang: {},      // menuId -> jumlah
    catatan: '',
    cari: '',
    kategori: 'Semua',
    idTerakhir: null,
    angkaLama: { diproses: 0, belum: 0, diterima: 0 },
    tabAntrean: 'semua',
    idRute: null,       // id tiket untuk #tiket/ID dan #ubah/ID
    metodeBayar: 'tunai',
    animasiLunas: null, // id tiket yang baru saja lunas
    animasiStatus: null,
    ubah: null,         // draf ubah pesanan
    sumberCatatan: null,
    sesi: { adaAkun: false, masuk: false, namaWarung: 'Tiket Digital', akun: null },
    pesanSukses: '',    // pesan hijau sekali tampil
    lupa: { hp: '', tokenGanti: null },
    hpMasuk: '',
    bukaUbahMenu: null, // id menu yang form ubahnya terbuka
    sorotMenu: null,
    layarSebelum: null,
    sedangMenyimpan: false
  };

  keadaan.sumberCatatan = keadaan;

  var elAplikasi = document.getElementById('aplikasi');
  var elKepala = document.getElementById('kepala');
  var elLayar = document.getElementById('layar');
  var elAksi = document.getElementById('aksi');
  var elNav = document.getElementById('tab');
  var elPopup = document.getElementById('popup');
  var elPopupFoto = document.getElementById('popup-foto');
  var elPopupHarga = document.getElementById('popup-harga');

  /* ================= Pembantu ================= */
  function el(tag, kelas, teks) {
    var e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks !== undefined && teks !== null) e.textContent = String(teks);
    return e;
  }

  function ikon(nama, kelas) {
    var s = el('span', 'ikon' + (kelas ? ' ' + kelas : ''));
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = IKON[nama]; // hanya ikon tetap di atas
    return s;
  }

  function tombol(kelas, teks, aksi) {
    var b = el('button', 'tombol ' + kelas);
    b.type = 'button';
    b.appendChild(el('span', 'teks-tombol', teks));
    if (aksi) b.addEventListener('click', aksi);
    return b;
  }

  function tombolSegera(kelas, teks) {
    var b = tombol(kelas + ' segera', teks);
    b.setAttribute('aria-disabled', 'true');
    b.title = 'Fitur ini segera hadir';
    b.appendChild(labelSegera());
    return b;
  }

  function rupiah(n) {
    var angka = Math.round(Number(n) || 0);
    return 'Rp' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function dua(n) { return String(n).padStart(2, '0'); }

  function hariIni() {
    var d = new Date();
    return d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate());
  }

  function tanggalPendek() {
    var d = new Date();
    return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()];
  }

  function tanggalPanjang() {
    var d = new Date();
    return HARI_PANJANG[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()] + ' ' + d.getFullYear();
  }

  function jamTitik(j) { return String(j || '').replace(':', '.'); }
  function gerakBoleh() { return !kurangGerak.matches; }
  function laptop() { return layarLebar.matches; }

  function cariMenu(id) {
    for (var i = 0; i < keadaan.menu.length; i++) if (keadaan.menu[i].id === id) return keadaan.menu[i];
    return null;
  }

  function menuTampil() {
    return keadaan.menu.filter(function (m) { return !m.tersembunyi; });
  }

  function namaWarung() {
    return (keadaan.sesi.akun && keadaan.sesi.akun.namaWarung) || keadaan.sesi.namaWarung || 'Tiket Digital';
  }

  function kategoriMenu(m) {
    if (m.kategori) return m.kategori;
    return /\b(teh|kopi|jus|susu|air|es)\b/i.test(m.nama) ? 'Minuman' : 'Makanan';
  }

  function tiketHariIni() {
    var t = hariIni();
    return keadaan.tiket
      .filter(function (x) { return x.tanggal === t && diAntreanLokal(x); })
      .sort(function (a, b) { return (parseInt(a.nomor, 10) || 0) - (parseInt(b.nomor, 10) || 0); });
  }

  function diAntreanLokal(t) { return DI_LUAR_ANTREAN.indexOf(t.status) < 0; }

  // Pesanan online yang belum diterima/ditolak (paling lama di atas)
  function tiketMenunggu() {
    return keadaan.tiket.filter(function (x) { return x.status === 'menunggu'; })
      .sort(function (a, b) { return String(a.tanggal + a.jamPesan).localeCompare(String(b.tanggal + b.jamPesan)); });
  }

  function nomorBerikutnya() {
    var maks = tiketHariIni().reduce(function (m, t) { return Math.max(m, parseInt(t.nomor, 10) || 0); }, 0);
    return dua(maks + 1);
  }

  function hitungAngka() {
    var hasil = { diproses: 0, belum: 0, diterima: 0, terjual: 0, perMenu: {} };
    tiketHariIni().forEach(function (t) {
      if (t.status === 'diterima' || t.status === 'dimasak') hasil.diproses++;
      if (t.bayar !== 'lunas') hasil.belum++;
      else {
        hasil.diterima += Number(t.total) || 0;
        // Porsi terjual = item dari pesanan yang sudah lunas hari ini
        (t.items || []).forEach(function (i) { hasil.terjual += i.jumlah; hasil.perMenu[i.menuId] = (hasil.perMenu[i.menuId] || 0) + i.jumlah; });
      }
    });
    return hasil;
  }

  function tiketAktif() {
    return tiketHariIni().filter(function (t) { return t.status !== 'selesai'; });
  }

  function ringkasItem(t) {
    if (!t.items || !t.items.length) return '-';
    var pertama = t.items[0].jumlah + 'x ' + t.items[0].nama;
    if (t.items.length > 1) pertama += ', +' + (t.items.length - 1) + ' menu';
    return pertama;
  }

  function semuaItem(t) {
    return (t.items || []).map(function (i) { return i.jumlah + 'x ' + i.nama; }).join(', ');
  }

  function chipStatus(status) {
    var c = el('span', 'chip ' + (LABEL_STATUS[status] ? status : 'diterima'));
    c.appendChild(el('span', 'titik'));
    c.appendChild(document.createTextNode(LABEL_STATUS[status] || 'Diterima'));
    return c;
  }

  function chipBayar(bayar) {
    var lunas = bayar === 'lunas';
    var c = el('span', 'chip bayar ' + (lunas ? 'lunas' : 'belum'));
    c.appendChild(ikon('uang'));
    c.appendChild(document.createTextNode(lunas ? 'Lunas' : 'Belum lunas'));
    return c;
  }

  function lencanaBuka() {
    var sb = keadaan.sesi.statusBuka;
    var tutup = sb ? !sb.buka : !!keadaan.sesi.tutupHariIni;
    var b = el('span', 'lencana-buka' + (tutup ? ' tutup' : ''));
    b.appendChild(el('span', 'titik'));
    b.appendChild(document.createTextNode(tutup ? (sb && sb.alasan === 'sementara' ? 'Tutup sementara' : sb && sb.alasan === 'luar-jam' ? 'Di luar jam buka' : 'Tutup') : 'Buka'));
    if (sb && sb.keterangan) b.title = sb.keterangan;
    return b;
  }

  function labelSegera() { return el('span', 'label-segera', 'segera'); }

  // Ubin kategori bergambar ikon + jumlah item (gaya kartu kategori)
  IKON.semua = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/></svg>';
  IKON.piring = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8Z"/><path d="M8 8c0-1.5 1-2 1-3.5M12 8c0-1.5 1-2 1-3.5M16 8c0-1.5 1-2 1-3.5"/></svg>';
  IKON.gelas = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12l-1.5 15.2a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8L6 4Z"/><path d="M6.6 10h10.8"/><path d="M14 4l2-2"/></svg>';
  IKON.kas = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01"/></svg>';
  IKON.bank = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v7M9.7 10v7M14.3 10v7M19 10v7"/><path d="M3 20h18"/></svg>';
  IKON.bintang = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L2.9 9.4l6.3-.9L12 2.8Z"/></svg>';
  var IKON_KATEGORI = { Semua: 'semua', Makanan: 'piring', Minuman: 'gelas' };
  function ubinKategori(aktif, hitung, pilih) {
    var kat = el('div', 'ubin-kategori');
    kat.setAttribute('role', 'radiogroup');
    kat.setAttribute('aria-label', 'Kategori');
    KATEGORI.forEach(function (k) {
      var b = el('button', 'ubin' + (aktif === k ? ' pilih' : ''));
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', aktif === k ? 'true' : 'false');
      var lg = el('span', 'ikon-ubin'); lg.appendChild(ikon(IKON_KATEGORI[k] || 'semua')); b.appendChild(lg);
      b.appendChild(el('b', '', k));
      b.appendChild(el('small', '', hitung(k) + ' item'));
      b.addEventListener('click', function () {
        kat.querySelectorAll('.ubin').forEach(function (x) { var on = x === b; x.classList.toggle('pilih', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
        pilih(k);
      });
      kat.appendChild(b);
    });
    return kat;
  }
  // Opsi berbentuk ubin ikon (metode bayar, cara bayar, sumber uang)
  function isiUbinOpsi(b, namaIkon, label) {
    b.classList.add('ubin-opsi');
    var lg = el('span', 'ikon-ubin'); lg.appendChild(ikon(namaIkon)); b.appendChild(lg);
    b.appendChild(el('b', '', label));
  }

  function muncul(elemen, urutan) {
    elemen.classList.add('muncul');
    elemen.style.setProperty('--i', urutan);
    return elemen;
  }

  // Foto menu: coba .jpg, lalu .png, .jpeg, .webp; bila gagal tampil huruf awal
  function pasangFoto(wadah, menu) {
    var img = el('img');
    img.alt = '';
    img.decoding = 'async';
    var sumber = menu.foto ? [menu.foto] : [];
    var ke = 0;
    if (!sumber.length) { wadah.appendChild(el('span', 'inisial', menu.nama.charAt(0))); wadah.dataset.gagal = '1'; return wadah; }
    img.src = sumber[0];
    img.onerror = function () {
      ke++;
      if (ke < sumber.length) {
        img.src = sumber[ke];
      } else {
        wadah.textContent = '';
        wadah.appendChild(el('span', 'inisial', menu.nama.charAt(0)));
        wadah.dataset.gagal = '1';
      }
    };
    wadah.appendChild(img);
    return wadah;
  }

  function digitGulir(target, teksBaru) {
    if (!target || target.textContent === teksBaru) return;
    target.textContent = '';
    target.appendChild(el('span', gerakBoleh() ? 'gulir' : '', teksBaru));
  }

  function hitungNaik(target, dari, ke, format) {
    if (!gerakBoleh() || dari === ke) { target.textContent = format(ke); return; }
    var mulai = null;
    var lama = 300;
    function langkah(w) {
      if (mulai === null) mulai = w;
      var p = Math.min(1, (w - mulai) / lama);
      var halus = 1 - Math.pow(1 - p, 2);
      target.textContent = format(Math.round(dari + (ke - dari) * halus));
      if (p < 1) requestAnimationFrame(langkah);
      else { target.classList.remove('pop'); void target.offsetWidth; target.classList.add('pop'); }
    }
    requestAnimationFrame(langkah);
  }

  /* ================= Komunikasi dengan server ================= */
  function ambil(url, opsi) {
    return fetch(url, opsi).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (isi) {
        if (r.status === 401 && url.indexOf('/api/masuk') !== 0 && keadaan.sesi.masuk) {
          // Sesi habis: kembali ke halaman masuk
          keadaan.sesi.masuk = false;
          keadaan.pesanSukses = '';
          keadaan.pesanMasuk = 'Sesi sudah berakhir. Silakan masuk lagi.';
          setTimeout(function () { pindah('masuk'); }, 0);
        }
        if (!r.ok) throw new Error((isi && isi.pesan) || ('Gagal memuat data (kode ' + r.status + ').'));
        return isi;
      });
    });
  }

  function muatStatus() {
    return Promise.all([
      ambil('/api/akun/status'),
      ambil('/api/pelanggan/saya').catch(function () { return { masuk: false }; })
    ]).then(function (h) { keadaan.sesi = h[0]; keadaan.plg = h[1] || { masuk: false }; });
  }

  function muatData() {
    if (!keadaan.sesi.masuk) return Promise.resolve();
    return Promise.all([ambil('/api/menu?semua=1'), ambil('/api/tiket')]).then(function (hasil) {
      keadaan.menu = Array.isArray(hasil[0]) ? hasil[0] : [];
      keadaan.tiket = Array.isArray(hasil[1]) ? hasil[1] : [];
    });
  }

  /* ================= Rute ================= */
  function ruteSekarang() {
    var bagian = location.hash.replace('#', '').split('/');
    keadaan.idRute = bagian[1] ? decodeURIComponent(bagian[1]) : null;
    if (LAYAR_PENJUAL.indexOf(bagian[0]) >= 0 || LAYAR_PUBLIK.indexOf(bagian[0]) >= 0) return bagian[0];
    return keadaan.sesi.masuk ? 'beranda' : 'mulai';
  }

  function layarPublik(rute) { return LAYAR_PUBLIK.indexOf(rute) >= 0; }

  // Penjaga di sisi tampilan: layar penjual hanya untuk pemilik yang sudah masuk
  function arahkan(rute) {
    if (!layarPublik(rute) && !keadaan.sesi.masuk) return 'mulai';
    if (keadaan.sesi.masuk && (rute === 'masuk' || rute === 'atur-akun')) return 'beranda';
    return rute;
  }

  function pindah(rute) {
    if (location.hash === '#' + rute) gantiLayar();
    else location.hash = '#' + rute;
  }

  function gantiLayar() {
    // Ambil data terbaru dulu (misalnya pesanan dari HP lain), lalu tampilkan
    muatStatus()
      .then(function () { return muatData(); })
      .catch(function () { /* tetap tampil dengan data terakhir */ })
      .then(gantiLayarLangsung);
  }

  function gantiLayarLangsung() {
    var asli = ruteSekarang();
    var rute = arahkan(asli);
    if (rute !== asli) { history.replaceState(null, '', '#' + rute); keadaan.idRute = null; }
    var jalankan = function () {
      try { tampilkan(rute); } catch (e) { console.error(e); }
      window.scrollTo(0, 0);
    };
    if (document.startViewTransition && gerakBoleh() && keadaan.layarSebelum !== null) document.startViewTransition(jalankan);
    else jalankan();
    keadaan.layarSebelum = rute;
  }

  function tampilkan(rute) {
    if (rute !== 'ubah') { keadaan.ubah = null; keadaan.sumberCatatan = keadaan; }
    if (elDialog) tutupDialog(true);
    elAplikasi.classList.remove('ada-tab', 'ada-aksi', 'aksi-tinggi');
    var pelanggan = LAYAR_PELANGGAN.indexOf(rute) >= 0;
    elAplikasi.classList.toggle('mode-auth', layarPublik(rute) && rute !== 'layar' && !pelanggan);
    elAplikasi.classList.toggle('mode-pelanggan', pelanggan);
    if (rute !== 'lacak' && keadaan.pewaktuLacak) { clearInterval(keadaan.pewaktuLacak); keadaan.pewaktuLacak = null; }
    if (LAYAR_PENJUAL.indexOf(rute) >= 0 && keadaan.sesi && keadaan.sesi.masuk) pantauPesananMasuk();
    ingatPeran(rute, pelanggan);
    if (keadaan.pewaktuHitung) { clearInterval(keadaan.pewaktuHitung); keadaan.pewaktuHitung = null; }
    if (rute !== 'beranda' && rute !== 'antrean' && keadaan.pewaktuPemilik) { clearInterval(keadaan.pewaktuPemilik); keadaan.pewaktuPemilik = null; }
    elAplikasi.classList.toggle('mode-layar', rute === 'layar');
    if (rute !== 'layar' && keadaan.pewaktuLayar) { clearInterval(keadaan.pewaktuLayar); keadaan.pewaktuLayar = null; }
    if (rute !== 'menu') keadaan.bukaUbahMenu = null;
    elAksi.className = 'aksi-bawah';
    elAksi.textContent = '';
    elLayar.textContent = '';

    if (rute === 'pesanan-baru') layarPesananBaru();
    else if (rute === 'tersimpan') layarTersimpan();
    else if (rute === 'antrean') layarAntrean();
    else if (rute === 'riwayat') layarRiwayatPemilik();
    else if (rute === 'tiket') layarTiket();
    else if (rute === 'ubah') layarUbah();
    else if (rute === 'akun') layarAkun();
    else if (rute === 'menu') layarMenu();
    else if (rute === 'ubah-sandi') layarUbahSandi();
    else if (rute === 'pengaturan') layarPengaturan();
    else if (rute === 'pengaturan-plg') layarPengaturanPelanggan();
    else if (rute === 'mulai') layarMulai();
    else if (rute === 'atur-akun') layarAturAkun();
    else if (rute === 'masuk') layarMasuk();
    else if (rute === 'lupa') layarLupa();
    else if (rute === 'verifikasi') layarVerifikasi();
    else if (rute === 'sandi-baru') layarSandiBaru();
    else if (rute === 'berhasil') layarBerhasil();
    else if (rute === 'tutup-hari') layarTutupHari();
    else if (rute === 'cocokkan') layarCocokkan();
    else if (rute === 'layar') layarAntreanPelanggan();
    else if (rute === 'pesan') layarPesanPelanggan();
    else if (rute === 'keranjang') layarKeranjangPelanggan();
    else if (rute === 'lacak') layarLacak();
    else if (rute === 'pesananku') layarPesananku();
    else if (rute === 'masuk-plg') layarMasukPelanggan();
    else if (rute === 'warung') layarDaftarWarung();
    else if (rute === 'w') bukaLinkWarung();
    else if (rute === 'bank') layarBankSimulasi();
    else layarBeranda();
    if ((rute === 'beranda' || rute === 'antrean') && keadaan.sesi.masuk) mulaiPantauOnline(rute);

    if (layarPublik(rute)) { elNav.textContent = ''; elKepala.textContent = ''; elKepala.className = 'kepala'; }
    else buatNavigasi(rute);
  }

  /* ================= Kepala ================= */
  // Bagian kepala untuk laptop: judul halaman + tanggal (disembunyikan di HP lewat CSS)
  function tambahKepalaLaptop(judul, sub) {
    var teks = el('div', 'kepala-teks');
    teks.appendChild(el('h1', '', judul));
    // Subjudul tidak ditampilkan supaya kepala tetap bersih
    elKepala.appendChild(teks);
    var kanan = el('div', 'kepala-kanan');
    var tgl = el('span', 'kepala-tanggal');
    tgl.appendChild(ikon('kalender'));
    tgl.appendChild(document.createTextNode(tanggalPanjang()));
    kanan.appendChild(tgl);
    kanan.appendChild(lencanaBuka());
    elKepala.appendChild(kanan);
  }

  function kepalaUtama(judul, sub) {
    elKepala.className = 'kepala';
    elKepala.textContent = '';
    // Selain Beranda: tombol kembali + judul halaman (di HP), seperti aplikasi iOS
    var anak = judul !== 'Beranda' && judul !== 'Tiket Digital';
    if (anak) {
      elKepala.classList.add('kepala-anak');
      var kb = el('button', 'tombol-kembali');
      kb.type = 'button';
      kb.setAttribute('aria-label', 'Kembali ke Beranda');
      kb.appendChild(ikon('kiri'));
      kb.addEventListener('click', function () { pindah('beranda'); });
      elKepala.appendChild(kb);
    } else {
      var logo = el('span', 'logo');
      logo.appendChild(ikon('struk'));
      elKepala.appendChild(logo);
    }
    elKepala.appendChild(el('span', 'kepala-judul', anak ? judul : 'Tiket Digital'));
    var tgl = el('span', 'kepala-tanggal');
    tgl.appendChild(ikon('kalender'));
    tgl.appendChild(document.createTextNode(tanggalPendek()));
    elKepala.appendChild(tgl);
    tambahKepalaLaptop(judul, sub);
  }

  function kepalaKembali(judul, tujuan, sub) {
    elKepala.className = 'kepala';
    elKepala.textContent = '';
    var b = el('button', 'tombol-kembali');
    b.type = 'button';
    b.appendChild(ikon('kiri'));
    b.setAttribute('aria-label', 'Kembali');
    b.appendChild(el('span', 'hanya-laptop-teks', 'Kembali'));
    b.addEventListener('click', function () { pindah(tujuan); });
    elKepala.appendChild(b);
    elKepala.appendChild(el('span', 'kepala-judul-kecil', judul));
    tambahKepalaLaptop(judul, sub);
  }

  function kepalaTengah(judul, sub) {
    elKepala.className = 'kepala tengah';
    elKepala.textContent = '';
    elKepala.appendChild(el('span', 'kepala-judul', judul));
    tambahKepalaLaptop(judul, sub);
  }

  /* ================= Navigasi (tab bawah di HP, sidebar di laptop) ================= */
  function buatNavigasi(rute) {
    if (rute === 'beranda' || rute === 'antrean') elAplikasi.classList.add('ada-tab');
    elNav.textContent = '';

    var merek = el('div', 'merek');
    var logo = el('span', 'logo');
    logo.appendChild(ikon('struk'));
    merek.appendChild(logo);
    var nm = el('div');
    nm.appendChild(el('b', '', 'Tiket Digital'));
    nm.appendChild(el('small', '', namaWarung()));
    merek.appendChild(nm);
    elNav.appendChild(merek);

    var daftar = [
      { id: 'beranda', label: 'Beranda', ikon: 'rumah' },
      { id: 'pesanan-baru', label: 'Pesanan langsung', ikon: 'kasir', hanyaLaptop: true },
      { id: 'antrean', label: 'Antrean', ikon: 'daftar' },
      { id: 'menu', label: 'Menu & harga', ikon: 'sendok', hanyaLaptop: true },
      { id: 'layar', label: 'Layar antrean', ikon: 'layar', hanyaLaptop: true },
      { id: 'tutup-hari', label: 'Keuangan', ikon: 'uang' },
      { id: 'akun', label: 'Akun', ikon: 'orang' }
    ];
    var aktifId = rute === 'tersimpan' ? 'pesanan-baru'
      : (rute === 'tiket' || rute === 'ubah' || rute === 'riwayat') ? 'antrean'
      : rute === 'ubah-sandi' ? 'akun'
      : rute === 'pengaturan' ? 'akun'
      : rute === 'cocokkan' ? 'tutup-hari'
      : (rute === 'menu' && !laptop()) ? 'akun'
      : rute;

    daftar.forEach(function (t) {
      var b = el('button', 'tab' + (t.hanyaLaptop ? ' tab-hanya-laptop' : ''));
      b.type = 'button';
      var wadah = el('span', 'wadah-ikon');
      wadah.appendChild(ikon(t.ikon));
      b.appendChild(wadah);
      b.appendChild(el('span', '', t.label));
      if (t.segera) {
        b.classList.add('segera');
        b.setAttribute('aria-disabled', 'true');
        b.title = 'Fitur ini segera hadir';
        b.appendChild(labelSegera());
      } else {
        if (t.id === aktifId) { b.classList.add('aktif'); b.setAttribute('aria-current', 'page'); }
        b.addEventListener('click', function () { if (t.id !== aktifId || rute !== t.id) pindah(t.id); });
      }
      elNav.appendChild(b);
    });

  }

  /* ================= Kartu menu berfoto ================= */
  function kartuMenuLihat(m, urutan) {
    var k = el('article', 'kartu-menu');
    var foto = el('button', 'foto foto-besar');
    foto.type = 'button';
    foto.setAttribute('aria-label', 'Lihat foto ' + m.nama);
    pasangFoto(foto, m);
    foto.addEventListener('click', function () { bukaFoto(foto, m); });
    k.appendChild(foto);
    var badan = el('div', 'badan');
    badan.appendChild(el('span', 'nama', m.nama));
    badan.appendChild(el('span', 'harga', rupiah(m.harga)));
    k.appendChild(badan);
    if (menuHabis(m)) { k.classList.add('habis'); k.appendChild(el('span', 'label-habis', 'Habis')); }
    else if (labelSisa(m)) k.appendChild(labelSisa(m));
    return muncul(k, urutan);
  }

  function kartuMenuPesan(m, urutan) {
    var k = el('article', 'kartu-menu');
    k.dataset.id = m.id;
    var lencana = el('span', 'lencana-jumlah', '0');
    lencana.setAttribute('aria-hidden', 'true');
    k.appendChild(lencana);

    var foto = el('button', 'foto foto-besar');
    foto.type = 'button';
    foto.setAttribute('aria-label', 'Tambah ' + m.nama);
    pasangFoto(foto, m);
    foto.addEventListener('click', function () { ubahJumlah(m.id, 1); });
    k.appendChild(foto);

    var badan = el('div', 'badan');
    badan.appendChild(el('span', 'nama', m.nama));
    badan.appendChild(el('span', 'harga', rupiah(m.harga)));

    var pengatur = el('div', 'pengatur');
    var kurang = el('button', 'bulat kurang');
    kurang.type = 'button';
    kurang.setAttribute('aria-label', 'Kurangi ' + m.nama);
    kurang.appendChild(ikon('kurang'));
    kurang.addEventListener('click', function () { ubahJumlah(m.id, -1); });
    var jumlah = el('span', 'jumlah nol', '0');
    jumlah.setAttribute('aria-live', 'polite');
    var tambah = el('button', 'bulat tambah');
    tambah.type = 'button';
    tambah.setAttribute('aria-label', 'Tambah ' + m.nama);
    tambah.appendChild(ikon('tambah'));
    tambah.addEventListener('click', function () { ubahJumlah(m.id, 1); });
    pengatur.appendChild(kurang);
    pengatur.appendChild(jumlah);
    pengatur.appendChild(tambah);
    badan.appendChild(pengatur);
    k.appendChild(badan);
    if (!menuHabis(m) && labelSisa(m)) k.appendChild(labelSisa(m));
    if (menuHabis(m)) {
      k.classList.add('habis');
      k.appendChild(el('span', 'label-habis', 'Habis'));
      tambah.disabled = true;
      foto.disabled = true;
      foto.setAttribute('aria-label', m.nama + ' sedang habis');
    }
    return muncul(k, urutan);
  }

  /* ================= Layar 01/02 · Beranda ================= */
  function layarBeranda() {
    kepalaUtama('Beranda', 'Ringkasan ' + namaWarung() + ' hari ini');
    var urut = 0;

    // Judul (HP saja)
    var baris = el('div', 'baris-judul hanya-hp');
    var kiri = el('div');
    kiri.appendChild(el('h1', 'judul', namaWarung()));
    baris.appendChild(kiri);
    baris.appendChild(lencanaBuka());
    elLayar.appendChild(muncul(baris, urut++));

    var info = pesanHijau();
    if (info) elLayar.appendChild(info);

    // Banner ringkasan
    var angka = hitungAngka();
    var lama = keadaan.angkaLama;
    var banner = el('section', 'banner');
    banner.setAttribute('aria-label', 'Ringkasan hari ini');

    var utama = el('div', 'banner-utama');
    var atas = el('div', 'banner-atas');
    var lbl = el('span', 'banner-label');
    lbl.appendChild(ikon('uang'));
    lbl.appendChild(document.createTextNode('Diterima hari ini'));
    atas.appendChild(lbl);
    utama.appendChild(atas);
    var angkaDiterima = el('div', 'banner-angka angka', rupiah(lama.diterima));
    utama.appendChild(angkaDiterima);
    banner.appendChild(utama);

    var kecil = el('div', 'banner-kecil');
    function kotak(label, ik, nilai, kelas) {
      var k = el('div', 'banner-kotak ' + (kelas || ''));
      k.appendChild(ikon(ik));
      var t = el('div');
      t.appendChild(el('span', 'label', label));
      var a = el('span', 'angka', String(nilai));
      t.appendChild(a);
      k.appendChild(t);
      kecil.appendChild(k);
      return a;
    }
    var angkaTerjual = kotak('Terjual', 'piring', lama.terjual || 0);
    var angkaDiproses = kotak('Diproses', 'jam', lama.diproses);
    var angkaBelum = kotak('Belum lunas', 'seru', lama.belum, 'merah');
    banner.appendChild(kecil);

    var aksiBanner = el('div', 'banner-aksi');
    if (keadaan.sesi.tutupHariIni) aksiBanner.appendChild(tombol('kuning', 'Buka warung lagi', bukaWarungLagi));
    else aksiBanner.appendChild(tombol('kuning', '+ Pesanan Langsung', function () { pindah('pesanan-baru'); }));
    aksiBanner.appendChild(tombol('garis-putih', 'Layar antrean', bukaLayarAntrean));
    banner.appendChild(aksiBanner);
    elLayar.appendChild(muncul(banner, urut++));

    setTimeout(function () {
      hitungNaik(angkaDiterima, lama.diterima, angka.diterima, rupiah);
      hitungNaik(angkaTerjual, lama.terjual || 0, angka.terjual, String);
      hitungNaik(angkaDiproses, lama.diproses, angka.diproses, String);
      hitungNaik(angkaBelum, lama.belum, angka.belum, String);
    }, gerakBoleh() ? 180 : 0);
    keadaan.angkaLama = angka;

    // Bagian bawah: Pesanan aktif + Menu & harga
    var online = bagianPesananOnline();
    if (online) elLayar.appendChild(muncul(online, urut++));

    var bawah = el('div', 'beranda-bawah');
    var aktif = tiketAktif();

    var kolAktif = el('section', aktif.length ? '' : 'hanya-laptop');
    var jbA = el('div', 'judul-bagian');
    jbA.appendChild(el('h2', '', 'Pesanan aktif'));
    var lihat = el('button', 'tautan', 'Lihat semua');
    lihat.type = 'button';
    lihat.addEventListener('click', function () { pindah('antrean'); });
    jbA.appendChild(lihat);
    kolAktif.appendChild(jbA);
    var kAktif = el('div', 'kartu');
    if (aktif.length === 0) {
      kAktif.appendChild(el('p', 'kosong-kecil', 'Belum ada pesanan aktif hari ini.'));
    } else {
      aktif.slice(0, 5).forEach(function (t, i) {
        var r = el('button', 'baris-aktif');
        r.type = 'button';
        r.setAttribute('aria-label', 'Buka tiket ' + t.nomor);
        r.addEventListener('click', function () { pindah('tiket/' + t.id); });
        r.appendChild(el('span', 'nomor-kotak', t.nomor));
        var teks = el('div', 'teks');
        teks.appendChild(el('b', '', ringkasItem(t)));
        teks.appendChild(el('small', '', 'Masuk ' + jamTitik(t.jamMasuk) + ' · ' + rupiah(t.total)));
        r.appendChild(teks);
        r.appendChild(chipStatus(t.status));
        kAktif.appendChild(muncul(r, urut + i));
      });
    }
    kolAktif.appendChild(kAktif);
    bawah.appendChild(muncul(kolAktif, urut++));

    var kolMenu = el('section');
    var jbM = el('div', 'judul-bagian');
    jbM.appendChild(el('h2', '', 'Menu hari ini'));
    kolMenu.appendChild(jbM);
    if (!menuTampil().length) kolMenu.appendChild(kosongMenu());
    else {
      var deret = el('div', 'deret-menu');
      menuTampil().forEach(function (m, i) {
        var km = kartuMenuLihat(m, urut + i);
        km.querySelector('.badan').appendChild(el('span', 'terjual-menu' + (angka.perMenu[m.id] ? '' : ' nol'), (angka.perMenu[m.id] || 0) + ' terjual'));
        deret.appendChild(km);
      });
      kolMenu.appendChild(deret);
    }
    bawah.appendChild(kolMenu);
    elLayar.appendChild(bawah);

    // Tombol bawah (HP)
    if (!laptop()) {
      elAplikasi.classList.add('ada-aksi');
      if (keadaan.sesi.tutupHariIni) elAksi.appendChild(tombol('utama', 'Buka warung lagi', bukaWarungLagi));
      else elAksi.appendChild(tombol('utama', '+ Pesanan Langsung', function () { pindah('pesanan-baru'); }));
    }
  }

  /* ================= Popup foto ================= */
  var popupAsal = null;

  function bukaFoto(asal, menu) {
    var img = asal.querySelector('img');
    if (!img || asal.dataset.gagal) return;
    elPopupFoto.src = img.currentSrc || img.src;
    elPopupFoto.alt = 'Foto ' + menu.nama;
    elPopupHarga.textContent = menu.nama + ' · ' + rupiah(menu.harga);
    elPopup.setAttribute('aria-label', 'Foto ' + menu.nama);
    popupAsal = asal;

    var tampilkanPopup = function () {
      asal.style.viewTransitionName = '';
      elPopup.hidden = false;
      elPopup.classList.remove('menutup');
      elPopupFoto.style.viewTransitionName = 'foto-menu';
    };
    if (document.startViewTransition && gerakBoleh()) {
      elPopup.classList.remove('tanpa-transisi');
      asal.style.viewTransitionName = 'foto-menu';
      document.startViewTransition(tampilkanPopup);
    } else {
      elPopup.classList.add('tanpa-transisi');
      tampilkanPopup();
    }
    elPopup.setAttribute('tabindex', '-1');
    elPopup.focus();
  }

  function tutupFoto() {
    if (elPopup.hidden) return;
    var asal = popupAsal;
    var sembunyikan = function () {
      elPopupFoto.style.viewTransitionName = '';
      elPopup.hidden = true;
      elPopup.classList.remove('menutup');
      if (asal && document.body.contains(asal)) asal.style.viewTransitionName = 'foto-menu';
    };
    if (document.startViewTransition && gerakBoleh() && asal && document.body.contains(asal)) {
      var vt = document.startViewTransition(sembunyikan);
      vt.finished.then(function () { asal.style.viewTransitionName = ''; asal.focus(); });
    } else {
      elPopup.classList.add('menutup');
      setTimeout(function () { sembunyikan(); if (asal) { asal.style.viewTransitionName = ''; asal.focus(); } }, gerakBoleh() ? 290 : 150);
    }
  }

  elPopup.addEventListener('click', tutupFoto);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') tutupFoto(); });

  /* ================= Layar 03 · Pesanan baru (kasir) ================= */
  function totalKeranjang() {
    var total = 0;
    Object.keys(keadaan.keranjang).forEach(function (id) {
      var m = cariMenu(id);
      if (m) total += m.harga * keadaan.keranjang[id];
    });
    return total;
  }

  function buatBagianCatatan(wadah) {
    var label = el('label', 'label-bagian');
    label.htmlFor = 'kolom-catatan';
    label.appendChild(ikon('catatan'));
    label.appendChild(document.createTextNode('Catatan khusus'));
    wadah.appendChild(label);

    var kolom = el('input', 'kolom');
    kolom.id = 'kolom-catatan';
    kolom.type = 'text';
    kolom.placeholder = 'Contoh: tanpa cabai';
    kolom.autocomplete = 'off';
    kolom.value = keadaan.sumberCatatan.catatan;
    kolom.addEventListener('input', function () { keadaan.sumberCatatan.catatan = kolom.value; perbaruiCatatan(); });
    wadah.appendChild(kolom);

    var hitung = el('div', 'hitung-karakter');
    hitung.id = 'hitung-catatan';
    wadah.appendChild(hitung);

    var pilihan = el('div', 'pilihan');
    PILIHAN_CEPAT.forEach(function (p) {
      var b = el('button', 'pil', p);
      b.type = 'button';
      b.dataset.pilihan = p;
      b.addEventListener('click', function () { alihPilihan(p); });
      pilihan.appendChild(b);
    });
    wadah.appendChild(pilihan);
  }

  function buatTombolSimpan(wadah) {
    var simpan = el('button', 'tombol utama');
    simpan.type = 'button';
    simpan.id = 'tombol-simpan';
    simpan.appendChild(el('span', 'teks-tombol', 'Simpan pesanan'));
    simpan.appendChild(el('span', 'putaran'));
    simpan.addEventListener('click', simpanPesanan);
    wadah.appendChild(simpan);
    var err = el('p', 'pesan-error');
    err.id = 'pesan-error';
    err.setAttribute('role', 'alert');
    wadah.appendChild(err);
  }

  function layarPesananBaru() {
    kepalaKembali('Pesanan langsung', 'beranda', 'Pilih menu pesanan');
    keadaan.sumberCatatan = keadaan;
    if (keadaan.sesi.tutupHariIni) { kasirTutup(); return; }
    if (!menuTampil().length) { elLayar.appendChild(kosongMenu()); return; }
    var urut = 0;
    var lebar = laptop();



    var tata = el('div', 'tata-kasir');
    var kiri = el('div', 'kolom-menu');

    // Cari + kategori
    var alat = el('div', 'alat-cari');
    var cari = el('div', 'kolom-cari');
    cari.appendChild(ikon('cari'));
    var input = el('input', 'kolom');
    input.type = 'search';
    input.placeholder = 'Cari menu…';
    input.setAttribute('aria-label', 'Cari menu');
    input.value = keadaan.cari;
    input.addEventListener('input', function () { keadaan.cari = input.value; isiGridMenu(); });
    cari.appendChild(input);
    alat.appendChild(cari);
    var kat = ubinKategori(keadaan.kategori, function (k) {
      return (keadaan.menu || []).filter(function (m) { return !m.tersembunyi && (k === 'Semua' || kategoriMenu(m) === k); }).length;
    }, function (k) { keadaan.kategori = k; isiGridMenu(); });
    alat.appendChild(kat);
    kiri.appendChild(muncul(alat, urut++));

    var grid = el('div', 'grid-menu');
    grid.id = 'grid-menu';
    kiri.appendChild(grid);

    // Catatan (HP: di bawah menu)
    if (!lebar) {
      var catHp = el('div', 'catatan-hp');
      buatBagianCatatan(catHp);
      kiri.appendChild(muncul(catHp, urut + 6));
    }
    tata.appendChild(kiri);

    // Panel kasir (laptop)
    if (lebar) {
      var panel = el('aside', 'panel-kasir');
      panel.setAttribute('aria-label', 'Ringkasan pesanan');
      var pk = el('div', 'panel-kepala');
      var pkKiri = el('div');
      pkKiri.appendChild(el('b', '', 'Detail pesanan'));
      pk.appendChild(pkKiri);
      var pkKanan = el('div');
      pkKanan.style.textAlign = 'right';
      pkKanan.appendChild(el('small', '', 'No. antrean'));
      pkKanan.appendChild(el('div', 'nomor-berikut', nomorBerikutnya()));
      pk.appendChild(pkKanan);
      panel.appendChild(pk);

      var daftarItem = el('div', 'daftar-item');
      daftarItem.id = 'daftar-item';
      panel.appendChild(daftarItem);

      buatBagianCatatan(panel);
      panel.appendChild(el('div', 'garis-putus'));
      var sub = el('div', 'baris-ringkas');
      sub.hidden = true; // subtotal = total, tidak perlu ditampilkan dua kali
      sub.appendChild(el('span', '', 'Subtotal'));
      var subNilai = el('span', '');
      subNilai.id = 'subtotal';
      sub.appendChild(subNilai);
      panel.appendChild(sub);
      var jml = el('div', 'baris-ringkas');
      jml.hidden = true;
      jml.appendChild(el('span', '', 'Jumlah porsi'));
      var jmlNilai = el('span', '');
      jmlNilai.id = 'jumlah-porsi';
      jml.appendChild(jmlNilai);
      panel.appendChild(jml);
      var tb = el('div', 'total-baris');
      tb.appendChild(el('span', 'label', 'Total'));
      var tbNilai = el('span', 'nilai');
      tbNilai.id = 'total-tagihan';
      tb.appendChild(tbNilai);
      panel.appendChild(tb);
      buatTombolSimpan(panel);
      tata.appendChild(muncul(panel, 1));
    }
    elLayar.appendChild(tata);

    // Bilah bawah (HP)
    if (!lebar) {
      elAplikasi.classList.add('ada-aksi', 'aksi-tinggi');
      var rb = el('div', 'ringkas-baris');
      var rbDaftar = el('span', 'daftar');
      rbDaftar.id = 'ringkas-daftar';
      var rbNilai = el('span', '');
      rbNilai.id = 'ringkas-nilai';
      rb.appendChild(rbDaftar);
      rb.appendChild(rbNilai);
      elAksi.appendChild(rb);
      var tb2 = el('div', 'total-baris');
      tb2.appendChild(el('span', 'label', 'Total tagihan'));
      var tbNilai2 = el('span', 'nilai');
      tbNilai2.id = 'total-tagihan';
      tb2.appendChild(tbNilai2);
      elAksi.appendChild(tb2);
      buatTombolSimpan(elAksi);
    }

    isiGridMenu(true);
    perbaruiCatatan();
    perbaruiRingkasan(false);
  }

  function isiGridMenu(pertama) {
    var grid = document.getElementById('grid-menu');
    if (!grid) return;
    grid.textContent = '';
    var kata = keadaan.cari.trim().toLowerCase();
    var daftar = menuTampil().filter(function (m) {
      var cocokKat = keadaan.kategori === 'Semua' || kategoriMenu(m) === keadaan.kategori;
      var cocokKata = !kata || m.nama.toLowerCase().indexOf(kata) >= 0;
      return cocokKat && cocokKata;
    });
    if (daftar.length === 0) {
      var k = el('p', 'kosong-kecil', 'Menu tidak ditemukan.');
      k.style.gridColumn = '1 / -1';
      grid.appendChild(k);
      return;
    }
    daftar.forEach(function (m, i) {
      grid.appendChild(kartuMenuPesan(m, (pertama ? 2 : 0) + i));
      perbaruiKartu(m.id, false);
    });
  }

  function ubahJumlah(id, beda) {
    var lama = keadaan.keranjang[id] || 0;
    var mm = cariMenu(id);
    if (beda > 0 && mm && menuHabis(mm)) return;
    if (beda > 0 && mm && lama >= batasStok(mm)) { kabarStokMentok(id, mm); return; }
    var baru = Math.max(0, Math.min(99, lama + beda));
    if (baru === lama) return;
    if (baru === 0) delete keadaan.keranjang[id];
    else keadaan.keranjang[id] = baru;
    if (navigator.vibrate && gerakBoleh()) { try { navigator.vibrate(8); } catch (e) { /* abaikan */ } }
    perbaruiKartu(id, true);
    perbaruiRingkasan(true);
    var err = document.getElementById('pesan-error');
    if (err) err.textContent = '';
  }

  function cariKartu(id) {
    var semua = elLayar.querySelectorAll('.kartu-menu');
    for (var i = 0; i < semua.length; i++) if (semua[i].dataset.id === id) return semua[i];
    return null;
  }

  function perbaruiKartu(id, beranimasi) {
    var k = cariKartu(id);
    if (!k) return;
    var j = keadaan.keranjang[id] || 0;
    k.classList.toggle('dipilih', j > 0);
    var angka = k.querySelector('.jumlah');
    angka.classList.toggle('nol', j === 0);
    if (beranimasi) digitGulir(angka, String(j)); else angka.textContent = String(j);
    k.querySelector('.lencana-jumlah').textContent = j > 0 ? String(j) : '0';
    var kurang = k.querySelector('.bulat.kurang');
    kurang.disabled = j === 0;
  }

  function perbaruiPanel() {
    var wadah = document.getElementById('daftar-item');
    if (!wadah) return;
    var ids = Object.keys(keadaan.keranjang);
    var ada = {};
    wadah.querySelectorAll('.item-pesan').forEach(function (r) { ada[r.dataset.id] = r; });

    var kosong = wadah.querySelector('.kosong-kecil');
    if (ids.length === 0) {
      if (!kosong) wadah.appendChild(el('p', 'kosong-kecil', 'Pilih pesananmu!'));
    } else if (kosong) {
      kosong.remove();
    }

    // Hapus item yang jumlahnya jadi 0 (exit animation)
    Object.keys(ada).forEach(function (id) {
      if (ids.indexOf(id) < 0 && !ada[id].classList.contains('keluar')) {
        var r = ada[id];
        if (gerakBoleh()) { r.classList.add('keluar'); setTimeout(function () { r.remove(); }, 290); }
        else r.remove();
      }
    });

    ids.forEach(function (id) {
      var m = cariMenu(id);
      if (!m) return;
      var j = keadaan.keranjang[id];
      var r = ada[id];
      if (!r || r.classList.contains('keluar')) {
        r = el('div', 'item-pesan' + (gerakBoleh() ? ' baru' : ''));
        r.dataset.id = id;
        r.appendChild(pasangFoto(el('span', 'foto kotak'), m));
        var info = el('div', 'info');
        info.appendChild(el('b', '', m.nama));
        info.appendChild(el('small', 'kali'));
        r.appendChild(info);
        r.appendChild(el('span', 'subtotal'));
        wadah.appendChild(r);
      }
      r.querySelector('.kali').textContent = 'x' + j + ' · ' + rupiah(m.harga);
      digitGulir(r.querySelector('.subtotal'), rupiah(m.harga * j));
    });
  }

  function perbaruiRingkasan(beranimasi) {
    var bagian = [];
    var porsi = 0;
    Object.keys(keadaan.keranjang).forEach(function (id) {
      var m = cariMenu(id);
      if (m) { bagian.push(keadaan.keranjang[id] + 'x ' + m.nama); porsi += keadaan.keranjang[id]; }
    });
    var total = totalKeranjang();
    var t = document.getElementById('total-tagihan');
    if (t) { if (beranimasi) digitGulir(t, rupiah(total)); else t.textContent = rupiah(total); }
    var s = document.getElementById('subtotal');
    if (s) { if (beranimasi) digitGulir(s, rupiah(total)); else s.textContent = rupiah(total); }
    var p = document.getElementById('jumlah-porsi');
    if (p) p.textContent = String(porsi);

    var d = document.getElementById('ringkas-daftar');
    if (d) {
      var teks = bagian.length ? bagian.join(', ') : 'Belum ada menu dipilih';
      var catatan = keadaan.catatan.trim();
      if (bagian.length && catatan) teks += ' (' + catatan.toLowerCase() + ')';
      d.textContent = teks;
      document.getElementById('ringkas-nilai').textContent = bagian.length ? rupiah(total) : '';
    }
    perbaruiPanel();
  }

  function perbaruiCatatan() {
    var kolom = document.getElementById('kolom-catatan');
    var hitung = document.getElementById('hitung-catatan');
    if (!kolom) return;
    var isi = keadaan.sumberCatatan.catatan;
    kolom.classList.toggle('terisi', isi.trim().length > 0);
    hitung.textContent = isi.length + '/100';
    hitung.classList.toggle('lebih', isi.trim().length > 100);
    var kecil = isi.toLowerCase();
    elLayar.querySelectorAll('.pil[data-pilihan]').forEach(function (b) {
      var ada = kecil.indexOf(b.dataset.pilihan.toLowerCase()) >= 0;
      b.classList.toggle('pilih', ada);
      b.setAttribute('aria-pressed', ada ? 'true' : 'false');
    });
    var d = document.getElementById('ringkas-daftar');
    if (d) perbaruiRingkasan(false);
    if (keadaan.sumberCatatan === keadaan.ubah) perbaruiTotalUbah(false);
  }

  function alihPilihan(p) {
    var sumber = keadaan.sumberCatatan;
    var bagian = sumber.catatan.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    var kecil = p.toLowerCase();
    var ada = bagian.some(function (x) { return x.toLowerCase() === kecil; });
    if (ada) bagian = bagian.filter(function (x) { return x.toLowerCase() !== kecil; });
    else bagian.push(kecil);
    sumber.catatan = bagian.join(', ');
    var kolom = document.getElementById('kolom-catatan');
    if (kolom) kolom.value = sumber.catatan;
    perbaruiCatatan();
  }

  function tampilError(pesan) {
    var err = document.getElementById('pesan-error');
    if (!err) return;
    err.textContent = pesan;
    err.classList.remove('muncul');
    void err.offsetWidth;
    err.classList.add('muncul');
  }

  function simpanPesanan() {
    if (keadaan.sedangMenyimpan) return;
    var tombolSimpan = document.getElementById('tombol-simpan');
    // Pemeriksaan awal di browser (server tetap memeriksa ulang)
    if (Object.keys(keadaan.keranjang).length === 0) {
      tampilError('Pilih minimal 1 menu sebelum menyimpan pesanan.');
      return;
    }
    if (keadaan.catatan.trim().length > 100) {
      tampilError('Catatan khusus maksimal 100 karakter (sekarang ' + keadaan.catatan.trim().length + ').');
      return;
    }
    var items = Object.keys(keadaan.keranjang).map(function (id) {
      return { menuId: id, jumlah: keadaan.keranjang[id] };
    });
    keadaan.sedangMenyimpan = true;
    tombolSimpan.classList.add('memuat');
    tombolSimpan.setAttribute('aria-busy', 'true');
    var err = document.getElementById('pesan-error');
    if (err) err.textContent = '';

    ambil('/api/tiket', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: items, catatan: keadaan.catatan })
    }).then(function (tiket) {
      keadaan.idTerakhir = tiket.id;
      keadaan.keranjang = {};
      keadaan.catatan = '';
      keadaan.cari = '';
      keadaan.kategori = 'Semua';
      keadaan.sedangMenyimpan = false;
      pindah('tersimpan');
    }).catch(function (e) {
      keadaan.sedangMenyimpan = false;
      tombolSimpan.classList.remove('memuat');
      tombolSimpan.removeAttribute('aria-busy');
      tampilError(e.message);
    });
  }

  /* ================= Layar 04 · Pesanan tersimpan ================= */
  function layarTersimpan() {
    kepalaTengah('Pesanan tersimpan', 'Sebutkan nomor antrean ke pelanggan');
    var daftar = tiketHariIni();
    var t = null;
    for (var i = 0; i < keadaan.tiket.length; i++) if (keadaan.tiket[i].id === keadaan.idTerakhir) t = keadaan.tiket[i];
    if (!t) t = daftar[daftar.length - 1] || null;

    var wadah = el('section', 'tersimpan');
    elLayar.appendChild(wadah);
    var keAntrean = function () { pindah('antrean'); };
    var keBaru = function () { pindah('pesanan-baru'); };

    if (!t) {
      wadah.appendChild(el('h2', '', 'Belum ada pesanan tersimpan'));
      wadah.appendChild(el('p', 'teks-nomor', 'Catat pesanan dulu lewat tombol + Pesanan Langsung.'));
    } else {
      var svgNS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 64 64');
      svg.setAttribute('class', 'centang-besar');
      svg.setAttribute('aria-hidden', 'true');
      var c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', '32'); c.setAttribute('cy', '32'); c.setAttribute('r', '30');
      var p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M19 33l9 9 17-18');
      svg.appendChild(c); svg.appendChild(p);
      wadah.appendChild(svg);

      wadah.appendChild(el('p', 'label-nomor', 'Nomor antrean'));
      var nomor = el('div', 'nomor-raksasa', t.nomor);
      nomor.setAttribute('aria-label', 'Nomor antrean ' + t.nomor);
      wadah.appendChild(nomor);
      putarNomor(nomor, t.nomor);

      var teks = el('p', 'teks-nomor');
      teks.appendChild(document.createTextNode('Sebutkan nomor ini ke pelanggan.'));
      teks.appendChild(el('br'));
      teks.appendChild(document.createTextNode('Masuk antrean pukul ' + jamTitik(t.jamMasuk)));
      wadah.appendChild(muncul(teks, 6));

      var kartu = el('div', 'kartu kartu-ringkas');
      kartu.style.background = 'var(--latar)';
      kartu.style.boxShadow = 'none';
      t.items.forEach(function (it) {
        var b = el('div', 'baris-item');
        b.appendChild(el('span', '', it.jumlah + 'x ' + it.nama));
        b.appendChild(el('span', 'harga', rupiah(it.harga * it.jumlah)));
        kartu.appendChild(b);
      });
      if (t.catatan) kartu.appendChild(el('span', 'chip catatan', t.catatan));
      kartu.appendChild(el('div', 'garis-pemisah'));
      var tot = el('div', 'baris-total');
      tot.appendChild(el('span', '', 'Total'));
      tot.appendChild(el('span', '', rupiah(t.total)));
      kartu.appendChild(tot);
      var st = el('div', 'baris-status');
      st.appendChild(el('span', '', 'Status'));
      st.appendChild(chipStatus(t.status));
      st.appendChild(chipBayar(t.bayar));
      kartu.appendChild(st);
      wadah.appendChild(muncul(kartu, 8));
    }

    if (laptop()) {
      var dalam = el('div', 'tombol-dalam');
      dalam.appendChild(tombol('utama', '+ Pesanan Langsung', keBaru));
      dalam.appendChild(tombol('garis', 'Lihat antrean', keAntrean));
      wadah.appendChild(muncul(dalam, 9));
    } else {
      elAplikasi.classList.add('ada-aksi', 'aksi-tinggi');
      elAksi.appendChild(muncul(tombol('utama', '+ Pesanan Langsung', keBaru), 9));
      elAksi.appendChild(muncul(tombol('garis', 'Lihat antrean', keAntrean), 10));
    }
  }

  function putarNomor(target, akhir) {
    var ke = parseInt(akhir, 10) || 0;
    if (!gerakBoleh() || ke <= 1) { target.textContent = akhir; return; }
    var mulai = null;
    var lama = 300;
    setTimeout(function () {
      function langkah(w) {
        if (mulai === null) mulai = w;
        var p = Math.min(1, (w - mulai) / lama);
        target.textContent = dua(Math.round(ke * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(langkah);
        else target.textContent = akhir;
      }
      target.textContent = '00';
      requestAnimationFrame(langkah);
    }, 150);
  }

  /* ================= Layar 05/15 · Antrean ================= */
  // Tab saling lepas: Aktif | Selesai. "Belum lunas" jadi saringan di dalam tab Aktif.
  var URUTAN_TAB = ['semua', 'selesai'];

  function saringAntrean(tab, belumSaja) {
    var semua = tiketHariIni();
    if (tab === 'selesai') return semua.filter(function (t) { return t.status === 'selesai'; });
    var aktif = semua.filter(function (t) { return t.status !== 'selesai'; });
    return belumSaja ? aktif.filter(function (t) { return t.bayar !== 'lunas'; }) : aktif;
  }

  function layarAntrean() {
    kepalaUtama('Antrean pesanan', 'Urut menurut waktu masuk, paling lama di atas');
    // HP: tombol Riwayat di kepala (judul sudah tampil di kepala)
    var rhp = tombolRiwayat(); rhp.classList.add('riwayat-hp');
    elKepala.insertBefore(rhp, elKepala.querySelector('.kepala-tanggal'));
    var kananK = elKepala.querySelector('.kepala-kanan');
    if (kananK) kananK.insertBefore(tombolRiwayat(), kananK.firstChild);
    var infoA = pesanHijau();
    if (infoA) elLayar.appendChild(infoA);

    if (URUTAN_TAB.indexOf(keadaan.tabAntrean) < 0) keadaan.tabAntrean = 'semua';
    var segmen = el('div', 'segmen dua');
    segmen.setAttribute('role', 'tablist');
    segmen.appendChild(el('span', 'penanda-segmen'));
    var label = { semua: 'Aktif', selesai: 'Selesai' };
    URUTAN_TAB.forEach(function (id) {
      var b = el('button', '', label[id]);
      b.appendChild(el('span', 'hitung-segmen', String(saringAntrean(id).length)));
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.dataset.tab = id;
      b.addEventListener('click', function () { gantiTabAntrean(id); });
      segmen.appendChild(b);
    });
    elLayar.appendChild(muncul(segmen, 1));
    var saring = el('div', 'saring-antrean');
    saring.id = 'saring-antrean';
    [['semua', 'Semua'], ['belum', 'Belum lunas']].forEach(function (x) {
      var p = el('button', 'pil', x[1]);
      p.type = 'button';
      p.dataset.saring = x[0];
      p.appendChild(el('span', 'hitung-segmen', String(saringAntrean('semua', x[0] === 'belum').length)));
      p.addEventListener('click', function () {
        var mau = x[0] === 'belum';
        if (mau === !!keadaan.saringBelum) return;
        keadaan.saringBelum = mau;
        aturSegmen(true);
        isiDaftarAntrean(null);
      });
      saring.appendChild(p);
    });
    elLayar.appendChild(muncul(saring, 1));
    var onlineA = bagianPesananOnline();
    if (onlineA) elLayar.appendChild(muncul(onlineA, 1));


    var daftar = el('div', 'daftar-antrean');
    daftar.id = 'daftar-antrean';
    elLayar.appendChild(daftar);

    aturSegmen(false);
    isiDaftarAntrean(null);
  }

  function aturSegmen(beranimasi) {
    var indeks = URUTAN_TAB.indexOf(keadaan.tabAntrean);
    var penanda = elLayar.querySelector('.penanda-segmen');
    if (penanda) {
      if (!beranimasi) penanda.style.transition = 'none';
      penanda.style.transform = 'translateX(' + (indeks * 100) + '%)';
      if (!beranimasi) { void penanda.offsetWidth; penanda.style.transition = ''; }
    }
    elLayar.querySelectorAll('.segmen button').forEach(function (b) {
      var aktif = b.dataset.tab === keadaan.tabAntrean;
      b.classList.toggle('aktif', aktif);
      b.setAttribute('aria-selected', aktif ? 'true' : 'false');
    });
    var sr = document.getElementById('saring-antrean');
    if (sr) {
      sr.hidden = keadaan.tabAntrean !== 'semua';
      sr.querySelectorAll('.pil').forEach(function (p) {
        var pilih = (p.dataset.saring === 'belum') === !!keadaan.saringBelum;
        p.classList.toggle('pilih', pilih);
        p.setAttribute('aria-pressed', pilih ? 'true' : 'false');
      });
    }
  }

  function gantiTabAntrean(id) {
    if (id === keadaan.tabAntrean) return;
    var arah = URUTAN_TAB.indexOf(id) > URUTAN_TAB.indexOf(keadaan.tabAntrean) ? 'geser-kanan' : 'geser-kiri';
    keadaan.tabAntrean = id;
    aturSegmen(true);
    isiDaftarAntrean(arah);
  }

  function isiDaftarAntrean(arah) {
    var daftar = document.getElementById('daftar-antrean');
    if (!daftar) return;
    daftar.textContent = '';
    daftar.className = 'daftar-antrean' + (arah && gerakBoleh() ? ' ' + arah : '');
    var isi = saringAntrean(keadaan.tabAntrean, keadaan.tabAntrean === 'semua' && keadaan.saringBelum);

    if (isi.length === 0) {
      var k = el('div', 'kosong');
      k.style.gridColumn = '1 / -1';
      var lingkar = el('div', 'lingkaran');
      lingkar.appendChild(ikon('daftar'));
      k.appendChild(lingkar);
      var semuaKosong = tiketHariIni().length === 0;
      k.appendChild(el('h2', '', semuaKosong ? 'Belum ada pesanan' : 'Tidak ada tiket di sini'));
      k.appendChild(el('p', '', semuaKosong
        ? 'Pesanan baru akan muncul di sini.'
        : (keadaan.tabAntrean === 'semua' && keadaan.saringBelum ? 'Semua pesanan aktif sudah lunas.' : 'Coba pilih tab lain untuk melihat tiket hari ini.')));
      if (semuaKosong) k.appendChild(tombol('utama', '+ Pesanan Langsung', function () { pindah('pesanan-baru'); }));
      daftar.appendChild(arah ? k : muncul(k, 2));
      return;
    }

    var utamaSudah = false;
    isi.forEach(function (t, i) {
      var kartu = el('article', 'kartu-tiket');
      var atas = el('div', 'atas');
      atas.appendChild(el('span', 'nomor-kotak besar', t.nomor));
      var teks = el('div');
      teks.style.minWidth = '0';
      teks.appendChild(el('div', 'judul-tiket', semuaItem(t)));
      teks.appendChild(el('div', 'sub', 'Masuk ' + jamTitik(t.jamMasuk) + ' · ' + rupiah(t.total)));
      atas.appendChild(teks);
      kartu.appendChild(atas);

      var chips = el('div', 'chips');
      if (t.catatan) chips.appendChild(el('span', 'chip catatan', t.catatan));
      if (t.sumber === 'online') chips.appendChild(el('span', 'chip online', 'Online · ' + (t.pelanggan ? t.pelanggan.nama : '')));
      chips.appendChild(chipStatus(t.status));
      chips.appendChild(chipBayar(t.bayar));
      kartu.appendChild(chips);

      if (t.status === 'disajikan' && t.bayar === 'lunas') {
        // Sudah disajikan & lunas: tinggal ditandai selesai (sudah diambil)
        var deret = el('div', 'deret-tombol');
        deret.appendChild(tombol('garis', 'Lihat', function () { pindah('tiket/' + t.id); }));
        var bs = tombol('utama', 'Selesai');
        bs.appendChild(el('span', 'putaran'));
        bs.addEventListener('click', function () { selesaikanTiket(t, bs); });
        deret.appendChild(bs);
        kartu.appendChild(deret);
      } else {
        var jadiUtama = !utamaSudah && t.bayar !== 'lunas';
        if (jadiUtama) utamaSudah = true;
        kartu.appendChild(tombol(jadiUtama ? 'utama' : 'garis', t.bayar === 'lunas' ? 'Lihat tiket' : (jadiUtama ? 'Buka & bayar' : 'Buka tiket'), function () { pindah('tiket/' + t.id); }));
      }

      if (arah) kartu.style.animationDelay = (i * 30) + 'ms';
      daftar.appendChild(arah ? kartu : muncul(kartu, 3 + i));
    });
  }

  /* ================= Layar 06/08 · Detail tiket ================= */
  function cariTiketLokal(id) {
    for (var i = 0; i < keadaan.tiket.length; i++) if (keadaan.tiket[i].id === id) return keadaan.tiket[i];
    return null;
  }

  function tanggalTiket(t) {
    var p = String(t.tanggal || '').split('-');
    if (p.length !== 3) return t.tanggal || '';
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()] + ' ' + d.getFullYear();
  }

  function svgCentang(kelas) {
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', kelas);
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(svgNS, 'path');
    p.setAttribute('d', 'M6 12.5l4 4 8-9');
    svg.appendChild(p);
    return svg;
  }

  function tiketTidakAda() {
    var k = el('div', 'kosong');
    var lingkar = el('div', 'lingkaran');
    lingkar.appendChild(ikon('daftar'));
    k.appendChild(lingkar);
    k.appendChild(el('h2', '', 'Tiket tidak ditemukan'));
    k.appendChild(el('p', '', 'Tiket ini mungkin sudah dihapus atau alamatnya salah.'));
    k.appendChild(tombol('utama', 'Kembali ke antrean', function () { pindah('antrean'); }));
    elLayar.appendChild(k);
  }

  function layarTiket() {
    var t = cariTiketLokal(keadaan.idRute);
    kepalaKembali('Detail tiket', 'antrean', t ? 'Tiket ' + t.nomor + ' · ' + tanggalTiket(t) : 'Tiket tidak ditemukan');
    if (!t) { tiketTidakAda(); return; }
    if (!diAntreanLokal(t)) { detailOnlineMenunggu(t); return; }
    var lunas = t.bayar === 'lunas';
    var baruLunas = lunas && keadaan.animasiLunas === t.id;
    keadaan.animasiLunas = null;
    var urut = 0;

    var tata = el('div', 'tata-tiket');
    var kiri = el('div', 'kolom-kiri');
    var kanan = el('div', 'kolom-kanan');

    // 08 · Banner Lunas
    if (lunas) {
      var ban = el('section', 'banner-lunas' + (baruLunas ? ' baru' : ''));
      ban.setAttribute('role', 'status');
      var lg = el('span', 'lingkar-lunas');
      lg.appendChild(svgCentang('centang-kecil'));
      ban.appendChild(lg);
      var bt = el('div');
      bt.appendChild(el('b', '', 'Lunas'));
      bt.appendChild(el('small', '', (t.metode === 'qris' ? 'QRIS' : 'Tunai') + ' · ' + rupiah(t.total) + ' · dibayar ' + jamTitik(t.jamBayar)));
      ban.appendChild(bt);
      kiri.appendChild(muncul(ban, urut++));
    }

    // Ringkasan tiket
    var kartu = el('section', 'kartu ringkas-tiket');
    var atas = el('div', 'atas-tiket');
    atas.appendChild(el('span', 'nomor-kotak besar', t.nomor));
    var judul = el('div');
    judul.appendChild(el('b', '', 'Masuk ' + jamTitik(t.jamMasuk)));
    if (t.diubah) judul.appendChild(el('small', '', 'Diubah ' + jamTitik(t.diubah)));
    atas.appendChild(judul);
    if (!lunas) {
      var ubahBtn = el('button', 'tautan', 'Ubah pesanan');
      ubahBtn.type = 'button';
      ubahBtn.style.marginLeft = 'auto';
      ubahBtn.addEventListener('click', function () { pindah('ubah/' + t.id); });
      atas.appendChild(ubahBtn);
    }
    kartu.appendChild(atas);
    kartu.appendChild(el('div', 'garis-pemisah'));
    t.items.forEach(function (it) {
      var b = el('div', 'baris-item');
      b.appendChild(el('span', '', it.jumlah + 'x ' + it.nama));
      b.appendChild(el('span', 'harga', rupiah(it.harga * it.jumlah)));
      kartu.appendChild(b);
    });
    if (t.catatan) kartu.appendChild(el('span', 'chip catatan', t.catatan));
    kartu.appendChild(el('div', 'garis-pemisah'));
    var tot = el('div', 'baris-total');
    tot.appendChild(el('span', '', 'Total'));
    tot.appendChild(el('span', '', rupiah(t.total)));
    kartu.appendChild(tot);
    // Status & bayar sudah tampil di kartu Status dan Pembayaran di bawah
    kiri.appendChild(muncul(kartu, urut++));
    if (t.sumber === 'online') kiri.appendChild(muncul(kartuPemesan(t), urut++));

    // Status pesanan
    kiri.appendChild(muncul(buatKartuStatus(t), urut++));

    // Pembayaran
    if (lunas) {
      var info = el('section', 'kotak-info');
      info.appendChild(el('b', '', 'Pembayaran tercatat'));
      info.appendChild(el('p', '', 'Sudah masuk rekap tutup hari.'));
      var aksiLunas = el('div', 'aksi-dalam');
      aksiLunas.appendChild(tombol('garis', 'Struk', function () { bukaStruk(strukDariTiketPemilik(t)); }));
      aksiLunas.appendChild(tombol('garis', 'Kembali ke antrean', function () { pindah('antrean'); }));
      aksiLunas.appendChild(tombol('garis', 'Lihat rekap hari ini', function () { keadaan.tanggalRekap = null; keadaan.tabUang = 'tutup'; pindah('tutup-hari'); }));
      info.appendChild(aksiLunas);
      kanan.appendChild(muncul(info, urut++));
    } else {
      kanan.appendChild(muncul(buatKartuBayar(t), urut++));
    }

    tata.appendChild(kiri);
    tata.appendChild(kanan);
    elLayar.appendChild(tata);

    if (!lunas && !laptop()) {
      elAplikasi.classList.add('ada-aksi');
      elAksi.appendChild(tombol('utama', 'Tandai Lunas ' + rupiah(t.total), function () { bukaDialogLunas(t); }));
    }
  }

  function buatKartuStatus(t) {
    var kartu = el('section', 'kartu');
    var kk = el('div', 'kartu-kepala');
    kk.appendChild(ikon('jam'));
    kk.appendChild(el('h2', '', 'Status pesanan'));
    kartu.appendChild(kk);

    var posisi = URUTAN_STATUS.indexOf(t.status);
    var animasi = keadaan.animasiStatus === t.id + ':' + t.status;
    keadaan.animasiStatus = null;
    var daftar = el('ol', 'langkah-status');
    URUTAN_STATUS.forEach(function (s, i) {
      var li = el('li', i <= posisi ? 'selesai' : (i === posisi + 1 ? 'berikut' : ''));
      if (animasi && i === posisi) li.classList.add('baru');
      li.style.setProperty('--i', i);
      var bulat = el('span', 'titik-langkah');
      if (i <= posisi) bulat.appendChild(svgCentang('centang-kecil'));
      li.appendChild(bulat);
      li.appendChild(el('span', 'nama-langkah', LABEL_STATUS[s]));
      li.appendChild(el('span', 'jam-langkah', t.waktuStatus && t.waktuStatus[s] ? jamTitik(t.waktuStatus[s]) : '–'));
      daftar.appendChild(li);
    });
    kartu.appendChild(daftar);

    var err = el('p', 'pesan-error');
    err.id = 'error-status';
    err.setAttribute('role', 'alert');
    if (posisi < URUTAN_STATUS.length - 1) {
      var berikut = URUTAN_STATUS[posisi + 1];
      var teks = berikut === 'dimasak' ? 'Mulai dimasak' : (berikut === 'disajikan' ? 'Tandai disajikan' : 'Selesai');
      if (berikut === 'selesai' && t.bayar !== 'lunas') {
        kartu.appendChild(el('p', 'catatan-kecil', 'Tandai lunas dulu, lalu selesaikan.'));
      } else {
        var b = tombol(berikut === 'dimasak' ? 'garis' : 'utama', teks);
        b.appendChild(el('span', 'putaran'));
        b.addEventListener('click', function () { majukanStatus(t, berikut, b); });
        kartu.appendChild(b);
      }
    } else {
      kartu.appendChild(el('p', 'catatan-kecil', 'Pesanan sudah diambil.'));
    }
    kartu.appendChild(err);
    if (t.sumber === 'online' && (t.status === 'diterima' || t.status === 'dimasak')) {
      var bb = el('button', 'tautan merah tombol-batal-warung', t.bayar === 'lunas' && t.metode === 'qris' ? 'Batalkan & kembalikan dana QRIS' : 'Batalkan pesanan');
      bb.type = 'button';
      bb.addEventListener('click', function () { bukaDialogBatalWarung(t); });
      kartu.appendChild(bb);
    }
    return kartu;
  }

  function majukanStatus(t, status, b) {
    b.classList.add('memuat');
    ambil('/api/tiket/' + encodeURIComponent(t.id) + '/status', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: status })
    }).then(function () {
      keadaan.animasiStatus = t.id + ':' + status;
      return muatData();
    }).then(function () {
      tampilkan('tiket');
    }).catch(function (e) {
      b.classList.remove('memuat');
      var err = document.getElementById('error-status');
      if (err) { err.textContent = e.message; err.classList.remove('muncul'); void err.offsetWidth; err.classList.add('muncul'); }
    });
  }

  // Tandai pesanan disajikan + lunas sebagai selesai (sudah diambil pelanggan)
  function selesaikanTiket(t, b) {
    b.classList.add('memuat');
    ambil('/api/tiket/' + encodeURIComponent(t.id) + '/status', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'selesai' })
    }).then(function () {
      keadaan.pesanSukses = 'Pesanan ' + t.nomor + ' selesai.';
      return muatData();
    }).then(function () {
      tampilkan(ruteSekarang());
    }).catch(function (e) {
      b.classList.remove('memuat');
      alert(e.message);
    });
  }

  function buatKartuBayar(t) {
    var kartu = el('section', 'kartu kartu-bayar');
    var kk = el('div', 'kartu-kepala');
    kk.appendChild(ikon('uang'));
    kk.appendChild(el('h2', '', 'Pembayaran'));
    var cb = chipBayar(t.bayar);
    cb.classList.add('chip-bayar');
    cb.style.marginLeft = 'auto';
    kk.appendChild(cb);
    kartu.appendChild(kk);

    kartu.appendChild(el('p', 'label-kecil', 'Metode pembayaran'));
    var grup = el('div', 'pilihan-bayar pilihan-ubin');
    grup.setAttribute('role', 'radiogroup');
    grup.setAttribute('aria-label', 'Metode pembayaran');
    var bantuan = el('div', 'bantuan-qris');
    bantuan.appendChild(el('p', '', 'Cek notifikasi uang masuk dulu sebelum menandai lunas.'));
    [['tunai', 'Tunai', 'kas'], ['qris', 'QRIS', 'qris']].forEach(function (m) {
      var opsi = el('button', 'opsi-bayar');
      opsi.type = 'button';
      opsi.setAttribute('role', 'radio');
      opsi.dataset.metode = m[0];
      isiUbinOpsi(opsi, m[2], m[1]);
      opsi.addEventListener('click', function () { pilihMetode(m[0]); });
      grup.appendChild(opsi);
    });
    kartu.appendChild(grup);
    kartu.appendChild(bantuan);

    // Total sudah ada di kartu atas & di tombol, tidak ditulis lagi
    var b = tombol('utama hanya-laptop-flex', 'Tandai Lunas ' + rupiah(t.total), function () { bukaDialogLunas(t); });
    kartu.appendChild(b);

    setTimeout(function () { pilihMetode(keadaan.metodeBayar, true); }, 0);
    return kartu;
  }

  function pilihMetode(metode, awal) {
    keadaan.metodeBayar = metode;
    elLayar.querySelectorAll('.opsi-bayar').forEach(function (o) {
      var aktif = o.dataset.metode === metode;
      o.classList.toggle('pilih', aktif);
      o.setAttribute('aria-checked', aktif ? 'true' : 'false');
    });
    var bantuan = elLayar.querySelector('.bantuan-qris');
    if (bantuan) {
      if (awal) bantuan.style.transition = 'none';
      bantuan.classList.toggle('buka', metode === 'qris');
      if (awal) { void bantuan.offsetWidth; bantuan.style.transition = ''; }
    }
  }

  /* ================= Layar 07 · Dialog konfirmasi lunas ================= */
  var elDialog = null;
  var fokusSebelum = null;

  function bukaDialogLunas(t) {
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog');
    d.setAttribute('role', 'alertdialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var h = el('h2', '', 'Tandai tiket ini lunas?');
    h.id = 'judul-dialog';
    d.appendChild(h);
    d.appendChild(el('p', 'sub-dialog', 'Periksa lagi sebelum menyimpan.'));

    var rinci = el('div', 'rincian-dialog');
    function baris(label, nilai, tebal) {
      var r = el('div', 'baris-rinci muncul');
      r.style.setProperty('--i', rinci.children.length + 2);
      r.appendChild(el('span', '', label));
      r.appendChild(el(tebal ? 'b' : 'span', '', nilai));
      rinci.appendChild(r);
    }
    baris('Nomor tiket', t.nomor);
    baris('Isi', semuaItem(t));
    baris('Metode', keadaan.metodeBayar === 'qris' ? 'QRIS' : 'Tunai');
    baris('Nominal', rupiah(t.total), true);
    d.appendChild(rinci);
    var terima = null;
    var angkaTerima = function () { var v = terima ? terima.input.value.replace(/[^0-9]/g, '') : ''; return v ? Number(v) : null; };
    if (keadaan.metodeBayar !== 'qris') {
      terima = kolomIsian({ label: 'Uang diterima (Rp, opsional)', id: 'uang-diterima', ikon: 'uang', inputmode: 'numeric', placeholder: 'Untuk hitung kembalian' });
      var hasil = el('p', 'info-kembalian');
      hasil.setAttribute('aria-live', 'polite');
      terima.input.addEventListener('input', function () {
        var n = angkaTerima();
        hasil.textContent = n === null ? '' : (n < t.total ? 'Uang kurang ' + rupiah(t.total - n) : 'Kembalian: ' + rupiah(n - t.total));
        hasil.classList.toggle('kurang-uang', n !== null && n < t.total);
      });
      d.appendChild(terima);
      d.appendChild(hasil);
    }
    d.appendChild(el('p', 'peringatan-dialog', 'Setelah lunas, tiket ini tidak bisa dibayar dua kali.'));

    var err = el('p', 'pesan-error');
    err.setAttribute('role', 'alert');
    var tombolBaris = el('div', 'tombol-dialog');
    var kembali = tombol('garis', 'Kembali', tutupDialog);
    var ya = tombol('utama', 'Ya, lunas');
    ya.appendChild(el('span', 'putaran'));
    ya.addEventListener('click', function () {
      var uang = angkaTerima();
      if (uang !== null && uang < t.total) { err.textContent = 'Uang diterima kurang dari total.'; return; }
      ya.classList.add('memuat');
      err.textContent = '';
      ambil('/api/tiket/' + encodeURIComponent(t.id) + '/bayar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metode: keadaan.metodeBayar, uangDiterima: uang })
      }).then(function () {
        if (navigator.vibrate && gerakBoleh()) { try { navigator.vibrate([10, 40, 20]); } catch (e) { /* abaikan */ } }
        keadaan.animasiLunas = t.id;
        keadaan.metodeBayar = 'tunai';
        return muatData();
      }).then(function () {
        tutupDialog(true);
        tampilkan('tiket');
      }).catch(function (e) {
        ya.classList.remove('memuat');
        err.textContent = e.message;
        err.classList.remove('muncul'); void err.offsetWidth; err.classList.add('muncul');
      });
    });
    tombolBaris.appendChild(kembali);
    tombolBaris.appendChild(ya);
    d.appendChild(tombolBaris);
    d.appendChild(err);
    latar.appendChild(d);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutupDialog(); });
    document.body.appendChild(latar);
    elDialog = latar;
    kembali.focus();
  }

  function tutupDialog(langsung) {
    if (!elDialog) return;
    var lat = elDialog;
    elDialog = null;
    if (langsung === true || !gerakBoleh()) {
      lat.remove();
    } else {
      lat.classList.add('menutup');
      setTimeout(function () { lat.remove(); }, 270);
    }
    if (fokusSebelum && document.body.contains(fokusSebelum)) fokusSebelum.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (!elDialog) return;
    if (e.key === 'Escape') { tutupDialog(); return; }
    if (e.key === 'Tab') {
      // Kunci fokus di dalam dialog
      var fokus = elDialog.querySelectorAll('button');
      if (!fokus.length) return;
      var awal = fokus[0], akhir = fokus[fokus.length - 1];
      if (e.shiftKey && document.activeElement === awal) { e.preventDefault(); akhir.focus(); }
      else if (!e.shiftKey && document.activeElement === akhir) { e.preventDefault(); awal.focus(); }
    }
  });

  /* ================= Layar 10 · Ubah pesanan ================= */
  function layarUbah() {
    var t = cariTiketLokal(keadaan.idRute);
    kepalaKembali('Ubah pesanan', t ? 'tiket/' + t.id : 'antrean', t ? 'Tiket ' + t.nomor + ' · hanya bisa diubah sebelum lunas' : 'Tiket tidak ditemukan');
    if (!t) { tiketTidakAda(); return; }
    if (t.bayar === 'lunas') {
      var k = el('div', 'kosong');
      k.appendChild(el('h2', '', 'Tiket sudah lunas'));
      k.appendChild(el('p', '', 'Isi tiket yang sudah dibayar tidak bisa diubah lagi.'));
      k.appendChild(tombol('utama', 'Kembali ke tiket', function () { pindah('tiket/' + t.id); }));
      elLayar.appendChild(k);
      return;
    }

    if (!keadaan.ubah || keadaan.ubah.id !== t.id) {
      var isi = {};
      t.items.forEach(function (i) { isi[i.menuId] = i.jumlah; });
      keadaan.ubah = { id: t.id, keranjang: isi, catatan: t.catatan || '', totalLama: t.total, bukaTambah: false };
    }
    keadaan.sumberCatatan = keadaan.ubah;

    elLayar.appendChild(muncul(el('p', 'petunjuk', 'Nomor antrean ' + t.nomor + ' tetap sama.'), 0));

    var tata = el('div', 'tata-tiket');
    var kiri = el('div', 'kolom-kiri');
    var kanan = el('div', 'kolom-kanan');

    var kartu = el('section', 'kartu');
    var kk = el('div', 'kartu-kepala');
    kk.appendChild(ikon('daftar'));
    kk.appendChild(el('h2', '', 'Isi tiket ' + t.nomor));
    kartu.appendChild(kk);
    var daftar = el('div', 'daftar-ubah');
    daftar.id = 'daftar-ubah';
    kartu.appendChild(daftar);

    var tambahBtn = el('button', 'tombol-tambah-menu');
    tambahBtn.type = 'button';
    tambahBtn.appendChild(ikon('tambah'));
    tambahBtn.appendChild(document.createTextNode('Tambah menu lain'));
    tambahBtn.setAttribute('aria-expanded', 'false');
    kartu.appendChild(tambahBtn);
    var pilihTambah = el('div', 'pilih-tambah');
    pilihTambah.id = 'pilih-tambah';
    kartu.appendChild(pilihTambah);
    tambahBtn.addEventListener('click', function () {
      keadaan.ubah.bukaTambah = !keadaan.ubah.bukaTambah;
      tambahBtn.setAttribute('aria-expanded', keadaan.ubah.bukaTambah ? 'true' : 'false');
      isiPilihTambah();
    });
    kiri.appendChild(muncul(kartu, 1));

    var kartuKanan = el('section', 'kartu');
    buatBagianCatatan(kartuKanan);
    kartuKanan.firstChild.style.marginTop = '0';
    kartuKanan.appendChild(el('div', 'garis-putus'));
    var lama = el('div', 'baris-ringkas');
    lama.appendChild(el('span', '', 'Total sebelumnya'));
    lama.appendChild(el('span', '', rupiah(keadaan.ubah.totalLama)));
    kartuKanan.appendChild(lama);
    var tb = el('div', 'total-baris');
    tb.style.marginTop = '6px';
    tb.appendChild(el('span', 'label', 'Total baru'));
    var nilai = el('span', 'nilai');
    nilai.id = 'total-ubah';
    tb.appendChild(nilai);
    kartuKanan.appendChild(tb);

    var simpanWadah = laptop() ? kartuKanan : elAksi;
    var simpan = el('button', 'tombol utama');
    simpan.type = 'button';
    simpan.id = 'tombol-simpan-ubah';
    simpan.appendChild(el('span', 'teks-tombol', 'Simpan perubahan'));
    simpan.appendChild(el('span', 'putaran'));
    simpan.addEventListener('click', function () { simpanUbah(t, simpan); });
    simpanWadah.appendChild(simpan);
    var err = el('p', 'pesan-error');
    err.id = 'error-ubah';
    err.setAttribute('role', 'alert');
    simpanWadah.appendChild(err);
    if (!laptop()) elAplikasi.classList.add('ada-aksi');
    kanan.appendChild(muncul(kartuKanan, 2));

    tata.appendChild(kiri);
    tata.appendChild(kanan);
    elLayar.appendChild(tata);

    isiDaftarUbah(null);
    isiPilihTambah();
    perbaruiCatatan();
    perbaruiTotalUbah(false);
  }

  function isiDaftarUbah(idBaru) {
    var daftar = document.getElementById('daftar-ubah');
    if (!daftar) return;
    daftar.textContent = '';
    var ids = Object.keys(keadaan.ubah.keranjang);
    if (ids.length === 0) {
      daftar.appendChild(el('p', 'kosong-kecil', 'Tiket kosong. Tambah minimal 1 menu sebelum menyimpan.'));
    }
    ids.forEach(function (id) {
      var m = cariMenu(id);
      if (!m) return;
      var j = keadaan.ubah.keranjang[id];
      var r = el('div', 'baris-ubah' + (id === idBaru && gerakBoleh() ? ' baru' : ''));
      r.dataset.id = id;
      r.appendChild(pasangFoto(el('span', 'foto kotak'), m));
      var info = el('div', 'info');
      info.appendChild(el('b', '', m.nama));
      info.appendChild(el('small', '', rupiah(m.harga)));
      r.appendChild(info);
      var p = el('div', 'pengatur kecil');
      var kurang = el('button', 'bulat kurang');
      kurang.type = 'button';
      kurang.setAttribute('aria-label', 'Kurangi ' + m.nama);
      kurang.appendChild(ikon('kurang'));
      kurang.addEventListener('click', function () { ubahJumlahUbah(id, -1); });
      var angka = el('span', 'jumlah', String(j));
      angka.setAttribute('aria-live', 'polite');
      var tambah = el('button', 'bulat tambah');
      tambah.type = 'button';
      tambah.setAttribute('aria-label', 'Tambah ' + m.nama);
      tambah.appendChild(ikon('tambah'));
      tambah.addEventListener('click', function () { ubahJumlahUbah(id, 1); });
      p.appendChild(kurang); p.appendChild(angka); p.appendChild(tambah);
      r.appendChild(p);
      daftar.appendChild(r);
    });
  }

  function isiPilihTambah() {
    var wadah = document.getElementById('pilih-tambah');
    if (!wadah) return;
    wadah.textContent = '';
    wadah.classList.toggle('buka', keadaan.ubah.bukaTambah);
    if (!keadaan.ubah.bukaTambah) return;
    var sisa = menuTampil().filter(function (m) { return !keadaan.ubah.keranjang[m.id] && m.tersedia !== false; });
    if (sisa.length === 0) {
      wadah.appendChild(el('p', 'kosong-kecil', 'Semua menu sudah ada di tiket ini.'));
      return;
    }
    sisa.forEach(function (m, i) {
      var b = el('button', 'opsi-tambah muncul');
      b.style.setProperty('--i', i);
      b.type = 'button';
      b.appendChild(pasangFoto(el('span', 'foto'), m));
      b.appendChild(el('span', 'nama', m.nama));
      b.appendChild(el('span', 'harga', rupiah(m.harga)));
      b.addEventListener('click', function () {
        keadaan.ubah.keranjang[m.id] = 1;
        keadaan.ubah.bukaTambah = false;
        isiDaftarUbah(m.id);
        isiPilihTambah();
        perbaruiTotalUbah(true);
      });
      wadah.appendChild(b);
    });
  }

  function ubahJumlahUbah(id, beda) {
    var k = keadaan.ubah.keranjang;
    var mu = cariMenu(id);
    if (beda > 0 && mu && mu.tersedia === false) {
      var e0 = document.getElementById('error-ubah');
      if (e0) { e0.textContent = mu.nama + ' sedang habis.'; }
      return;
    }
    var baru = Math.max(0, Math.min(99, (k[id] || 0) + beda));
    var err = document.getElementById('error-ubah');
    if (err) err.textContent = '';
    if (baru === 0) {
      delete k[id];
      var baris = document.querySelector('.baris-ubah[data-id="' + id + '"]');
      if (baris && gerakBoleh()) {
        baris.classList.add('keluar');
        setTimeout(function () { isiDaftarUbah(null); isiPilihTambah(); }, 290);
      } else {
        isiDaftarUbah(null); isiPilihTambah();
      }
    } else {
      k[id] = baru;
      var r = document.querySelector('.baris-ubah[data-id="' + id + '"] .jumlah');
      digitGulir(r, String(baru));
    }
    perbaruiTotalUbah(true);
  }

  function perbaruiTotalUbah(beranimasi) {
    var n = document.getElementById('total-ubah');
    if (!n || !keadaan.ubah) return;
    var total = 0;
    Object.keys(keadaan.ubah.keranjang).forEach(function (id) {
      var m = cariMenu(id);
      if (m) total += m.harga * keadaan.ubah.keranjang[id];
    });
    if (beranimasi) digitGulir(n, rupiah(total)); else n.textContent = rupiah(total);
  }

  function simpanUbah(t, b) {
    var err = document.getElementById('error-ubah');
    var u = keadaan.ubah;
    function salah(pesan) {
      err.textContent = pesan;
      err.classList.remove('muncul'); void err.offsetWidth; err.classList.add('muncul');
    }
    if (Object.keys(u.keranjang).length === 0) { salah('Tiket harus berisi minimal 1 menu.'); return; }
    if (u.catatan.trim().length > 100) { salah('Catatan khusus maksimal 100 karakter (sekarang ' + u.catatan.trim().length + ').'); return; }
    b.classList.add('memuat');
    ambil('/api/tiket/' + encodeURIComponent(t.id), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: Object.keys(u.keranjang).map(function (id) { return { menuId: id, jumlah: u.keranjang[id] }; }),
        catatan: u.catatan
      })
    }).then(function () {
      keadaan.ubah = null;
      keadaan.sumberCatatan = keadaan;
      pindah('tiket/' + t.id);
    }).catch(function (e) {
      b.classList.remove('memuat');
      salah(e.message);
    });
  }

  /* =========================================================
     Tahap 3 · Pilih peran, masuk pemilik, akun, kelola menu
     ========================================================= */
  var IKON_TAMBAHAN = {
    telepon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/></svg>',
    gembok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    mata: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    mataTutup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7c2 0 3.7.6 5.1 1.5M22 12s-3.5 7-10 7c-2 0-3.7-.6-5.1-1.5"/><path d="M4 4l16 16"/></svg>',
    toko: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8"/></svg>',
    mangkuk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-1.5 1-2 1-3.5M12 7c0-1.5 1-2 1-3.5M16 7c0-1.5 1-2 1-3.5"/></svg>',
    kanan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    keluar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5M5 12h11"/></svg>',
    kamera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    grafik: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
  };
  Object.keys(IKON_TAMBAHAN).forEach(function (k) { IKON[k] = IKON_TAMBAHAN[k]; });

  function kirimJson(url, metode, isi) {
    return ambil(url, { method: metode, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(isi || {}) });
  }

  function tampilSalah(elErr, pesan) {
    if (!elErr) return;
    elErr.textContent = pesan;
    elErr.classList.remove('muncul'); void elErr.offsetWidth; elErr.classList.add('muncul');
  }

  function buatError(id) {
    var e = el('p', 'pesan-error');
    if (id) e.id = id;
    e.setAttribute('role', 'alert');
    return e;
  }

  function tombolMemuat(kelas, teks, aksi) {
    var b = tombol(kelas, teks, aksi);
    b.appendChild(el('span', 'putaran'));
    return b;
  }

  function pesanHijau() {
    if (!keadaan.pesanSukses) return null;
    var p = el('div', 'pesan-hijau', keadaan.pesanSukses);
    p.setAttribute('role', 'status');
    keadaan.pesanSukses = '';
    return p;
  }

  /* ---------- Kolom isian ---------- */
  function kolomIsian(o) {
    var w = el('div', 'isian');
    var lab = el('label', 'label-isian', o.label);
    lab.htmlFor = o.id;
    w.appendChild(lab);
    var bungkus = el('div', 'bungkus-isian' + (o.ikon ? ' ada-ikon' : ''));
    if (o.ikon) bungkus.appendChild(ikon(o.ikon, 'ikon-isian'));
    var input = el('input', 'kolom');
    input.id = o.id;
    input.type = o.type || 'text';
    if (o.placeholder) input.placeholder = o.placeholder;
    if (o.autocomplete) input.autocomplete = o.autocomplete;
    if (o.autocapitalize) input.setAttribute('autocapitalize', o.autocapitalize);
    if (o.inputmode) input.inputMode = o.inputmode;
    if (o.maxlength) input.maxLength = o.maxlength;
    if (o.nilai) input.value = o.nilai;
    bungkus.appendChild(input);
    if (o.type === 'password') {
      bungkus.classList.add('ada-mata');
      var mata = el('button', 'tombol-mata');
      mata.type = 'button';
      mata.setAttribute('aria-label', 'Tampilkan kata sandi');
      mata.setAttribute('aria-pressed', 'false');
      var ikMata = ikon('mata');
      mata.appendChild(ikMata);
      mata.addEventListener('click', function () {
        var lihat = input.type === 'password';
        input.type = lihat ? 'text' : 'password';
        mata.setAttribute('aria-pressed', lihat ? 'true' : 'false');
        mata.setAttribute('aria-label', lihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
        ikMata.innerHTML = IKON[lihat ? 'mataTutup' : 'mata'];
        ikMata.classList.remove('ganti'); void ikMata.offsetWidth; ikMata.classList.add('ganti');
      });
      bungkus.appendChild(mata);
    }
    w.appendChild(bungkus);
    w.input = input;
    return w;
  }

  // Daftar syarat kata sandi yang berganti hijau saat terpenuhi
  function daftarSyarat(inputBaru, inputUlang) {
    var ul = el('ul', 'syarat-sandi');
    var syarat = [
      { teks: 'Minimal 8 karakter', cek: function (a) { return a.length >= 8; } },
      { teks: 'Ada huruf dan angka', cek: function (a) { return /[A-Za-z]/.test(a) && /[0-9]/.test(a); } },
      { teks: 'Kedua kata sandi sama', cek: function (a, b) { return a.length > 0 && a === b; } }
    ];
    var li = syarat.map(function (s) {
      var l = el('li');
      var t = el('span', 'tanda-syarat');
      t.appendChild(svgCentang('centang-kecil'));
      l.appendChild(t);
      l.appendChild(el('span', '', s.teks));
      ul.appendChild(l);
      return l;
    });
    function perbarui() {
      var a = inputBaru.value, b = inputUlang ? inputUlang.value : a;
      syarat.forEach(function (s, i) {
        var ok = s.cek(a, b);
        if (ok && !li[i].classList.contains('ok')) li[i].style.animationDelay = (i * 40) + 'ms';
        li[i].classList.toggle('ok', ok);
      });
    }
    inputBaru.addEventListener('input', perbarui);
    if (inputUlang) inputUlang.addEventListener('input', perbarui);
    ul.semuaOk = function () { perbarui(); return li.every(function (l) { return l.classList.contains('ok'); }); };
    return ul;
  }

  /* ---------- Kerangka layar masuk ---------- */
  function heroAuth(judul, teks, kembali) {
    var h = el('section', 'hero-auth');
    if (kembali) {
      var b = el('button', 'tombol-kembali');
      b.type = 'button';
      b.appendChild(ikon('kiri'));
      b.appendChild(document.createTextNode(kembali.label));
      b.addEventListener('click', function () { if (kembali.aksi) kembali.aksi(); else pindah(kembali.rute); });
      h.appendChild(b);
    } else {
      var logo = el('span', 'logo besar');
      logo.appendChild(ikon('struk'));
      h.appendChild(logo);
    }
    h.appendChild(el('h1', '', judul));
    h.appendChild(el('p', '', teks));
    // Keunggulan aplikasi: hanya tampil di layar lebar (laptop)
    var fitur = el('ul', 'hero-fitur');
    [['Catat pesanan dalam hitungan detik', 'Menu berfoto, nomor antrean otomatis.'],
     ['Pantau antrean dan status masak', 'Diterima, dimasak, sampai disajikan.'],
     ['Rekap Tunai & QRIS otomatis', 'Cocokkan kas laci saat tutup hari.']].forEach(function (f, i) {
      var li = el('li', 'muncul');
      li.style.setProperty('--i', i + 2);
      var t = el('span', 'tanda-fitur');
      t.appendChild(svgCentang('centang-kecil'));
      li.appendChild(t);
      var tx = el('div');
      tx.appendChild(el('b', '', f[0]));
      tx.appendChild(el('small', '', f[1]));
      li.appendChild(tx);
      fitur.appendChild(li);
    });
    h.appendChild(fitur);
    h.appendChild(el('p', 'hero-kaki', namaWarung() === 'Tiket Digital' ? 'Tiket Digital' : namaWarung() + ' · Tiket Digital'));
    return h;
  }

  function kartuAuth() {
    var w = el('div', 'wadah-auth');
    elLayar.appendChild(w);
    return w;
  }

  /* ---------- Opening: animasi logo, lalu foto menu mengorbit ---------- */
  var pembuka = { sudahAnimasi: false, lewat: false, foto: null };
  var FOTO_CADANGAN = [
    { nama: 'Mi goreng', harga: 12000, foto: 'img/mi-goreng.jpg' },
    { nama: 'Mi kuah', harga: 12000, foto: 'img/mi-kuah.jpg' },
    { nama: 'Mi goreng telur', harga: 15000, foto: 'img/mi-goreng-telur.jpg' },
    { nama: 'Teh manis', harga: 5000, foto: 'img/teh-manis.jpg' },
    { nama: 'Es teh', harga: 5000, foto: 'img/es-teh.jpg' }
  ];

  // Ambil foto menu terbaru dari warung yang terdaftar; bila gagal pakai foto bawaan
  function ambilFotoPembuka() {
    if (!pembuka.foto) {
      pembuka.foto = ambil('/api/warung').then(function (daftar) {
        return Promise.all(daftar.slice(0, 3).map(function (w) { return ambil('/api/w/' + encodeURIComponent(w.slug)); }));
      }).then(function (warung) {
        var menu = [];
        warung.forEach(function (w) { menu = menu.concat((w.menu || []).filter(function (m) { return m.foto; })); });
        // menu yang fotonya baru diunggah didahulukan
        menu.reverse();
        // dilengkapi foto bawaan (tanpa kembar) supaya selalu cukup 6 foto
        var ada = {};
        return menu.concat(FOTO_CADANGAN).filter(function (m) {
          var kunci = m.foto.split('?')[0];
          if (ada[kunci]) return false;
          ada[kunci] = true;
          return true;
        });
      }).catch(function () { pembuka.foto = null; return FOTO_CADANGAN; });
    }
    return pembuka.foto;
  }

  function animasiLogo(selesai) {
    var s = el('div', 'splash');
    s.setAttribute('aria-hidden', 'true');
    var inti = el('div', 'splash-inti');
    inti.appendChild(el('span', 'splash-cahaya'));
    var img = el('img');
    img.src = 'logo-tanda.png';
    img.alt = '';
    inti.appendChild(img);
    s.appendChild(inti);
    document.body.appendChild(s);
    setTimeout(function () { s.classList.add('pergi'); selesai(); }, 1000);
    setTimeout(function () { s.remove(); }, 1400);
  }

  function isiOrbit(panggung, daftar) {
    // 6 foto berjarak sama dalam satu lingkaran
    var lingkar = [
      { kelas: 'luar', jari: 42, sudut: -90, isi: daftar.slice(0, 6) }
    ];
    var urutan = 0;
    lingkar.forEach(function (l) {
      var putar = el('div', 'orbit-putar ' + l.kelas);
      l.isi.forEach(function (m, i) {
        var a = (l.sudut + i * 60) * Math.PI / 180;
        var satelit = el('div', 'satelit');
        satelit.style.left = (50 + l.jari * Math.cos(a)) + '%';
        satelit.style.top = (50 + l.jari * Math.sin(a)) + '%';
        var tegak = el('div', 'tegak');
        var b = el('button', 'foto-orbit');
        b.type = 'button';
        b.setAttribute('aria-label', 'Lihat foto ' + m.nama);
        b.style.setProperty('--i', urutan++);
        pasangFoto(b, m);
        b.addEventListener('click', function () { bukaFoto(b, m); });
        tegak.appendChild(b);
        satelit.appendChild(tegak);
        putar.appendChild(satelit);
      });
      panggung.appendChild(putar);
    });
  }

  // Halaman berikutnya membuka melingkar dari tombol Mulai
  function bukaDariTombol(asal) {
    if (!document.startViewTransition || !gerakBoleh()) { tampilkan('mulai'); return; }
    var r = asal.getBoundingClientRect(), akar = document.documentElement;
    akar.style.setProperty('--buka-x', (r.left + r.width / 2) + 'px');
    akar.style.setProperty('--buka-y', (r.top + r.height / 2) + 'px');
    akar.classList.add('transisi-buka');
    var vt = document.startViewTransition(function () { tampilkan('mulai'); window.scrollTo(0, 0); });
    var beres = function () { akar.classList.remove('transisi-buka'); };
    vt.finished.then(beres, beres);
  }

  function layarPembuka() {
    var w = el('div', 'buka');
    var panggung = el('div', 'orbit');
    panggung.appendChild(el('span', 'garis-orbit dalam'));
    panggung.appendChild(el('span', 'garis-orbit luar'));
    var pusat = el('span', 'orbit-pusat');
    var logo = el('img');
    logo.src = 'logo-tanda.png';
    logo.alt = '';
    pusat.appendChild(logo);
    panggung.appendChild(pusat);
    w.appendChild(panggung);

    var teks = el('div', 'buka-teks');
    var judul = el('h1', '', 'Pesan Praktis,');
    judul.appendChild(el('span', '', 'Antrean Lebih Tertata'));
    teks.appendChild(judul);
    var mulaiTombol = tombol('buka-tombol', 'Mulai', function () {
      pembuka.lewat = true;
      bukaDariTombol(mulaiTombol);
    });
    teks.appendChild(mulaiTombol);
    w.appendChild(teks);
    elLayar.appendChild(w);

    var tampil = function () {
      w.classList.add('tampil');
      ambilFotoPembuka().then(function (daftar) {
        if (document.body.contains(w) && !panggung.querySelector('.orbit-putar')) isiOrbit(panggung, daftar);
      });
    };
    if (!pembuka.sudahAnimasi && gerakBoleh()) {
      pembuka.sudahAnimasi = true;
      ambilFotoPembuka();
      animasiLogo(tampil);
    } else tampil();
  }

  /* ---------- Layar · Pilih peran ---------- */
  function layarMulai() {
    if (!pembuka.lewat) { layarPembuka(); return; }
    var w = kartuAuth();
    var h = heroAuth('Tiket Digital', 'Pesan dan antre di warung favorit tanpa menunggu lama');
    w.appendChild(muncul(h, 0));
    var isi = el('section', 'isi-auth');
    isi.appendChild(el('h2', 'tanya-peran', 'Anda masuk sebagai?'));

    function opsi(ik, judul, teks, aksi, segera) {
      var b = el('button', 'opsi-peran' + (segera ? ' segera' : ''));
      b.type = 'button';
      var lg = el('span', 'lingkar-peran');
      lg.appendChild(ikon(ik));
      b.appendChild(lg);
      var tx = el('span', 'teks');
      var j = el('b', '', judul);
      if (segera) j.appendChild(labelSegera());
      tx.appendChild(j);
      tx.appendChild(el('small', '', teks));
      b.appendChild(tx);
      b.appendChild(ikon('kanan', 'panah'));
      if (segera) { b.setAttribute('aria-disabled', 'true'); b.title = 'Fitur ini segera hadir'; }
      else b.addEventListener('click', aksi);
      return b;
    }
    isi.appendChild(muncul(opsi('mangkuk', 'Pelanggan', 'Pesan & lacak', function () {
      if (keadaan.plg.masuk) pindah('warung');
      else { keadaan.kembaliPlg = 'warung'; keadaan.plgAlur = null; pindah('masuk-plg'); }
    }), 1));
    isi.appendChild(muncul(opsi('toko', 'Pemilik warung', keadaan.sesi.masuk ? 'Lanjut ke Beranda' : 'Kelola warung', function () {
      pindah(keadaan.sesi.masuk ? 'beranda' : 'masuk');
    }), 2));
    w.appendChild(isi);
  }

  /* ---------- Layar · Atur akun pertama ---------- */
  function layarAturAkun() {
    var w = kartuAuth();
    var atur = keadaan.atur;
    if (atur && atur.langkah === 'kode') {
      w.appendChild(muncul(heroAuth('Verifikasi nomor HP', 'Kode hanya diminta sekali, saat membuat akun warung.', { label: 'Ubah data', aksi: function () { atur.langkah = 'isi'; gantiLangkah('atur-akun'); } }), 0));
      var isiK = el('section', 'isi-auth');
      isiK.appendChild(komponenVerifikasi({
        hp: atur.isian.hp,
        cek: function (k) { return kirimJson('/api/akun/atur', 'POST', { hp: atur.isian.hp, kode: k }); },
        kirimUlang: function () { return kirimJson('/api/akun/atur/kode', 'POST', atur.isian); },
        teksBenar: 'Warung ' + atur.isian.namaWarung + ' sudah terdaftar.',
        labelLanjut: 'Masuk ke beranda',
        lanjut: function () { keadaan.atur = null; keadaan.pesanSukses = 'Warung sudah terdaftar. Isi menu Anda dulu di Akun › Menu & harga.'; pindah('beranda'); }
      }));
      w.appendChild(isiK);
      return;
    }
    var lama = (atur && atur.isian) || {};
    w.appendChild(muncul(heroAuth('Daftarkan warung', 'Menu diisi setelah akun jadi.', { label: 'Masuk', rute: 'masuk' }), 0));
    var isi = el('form', 'isi-auth');
    isi.noValidate = true;
    var warung = kolomIsian({ label: 'Nama warung', id: 'atur-warung', ikon: 'toko', placeholder: 'Contoh: Warung Anugerah', nilai: lama.namaWarung, maxlength: 40 });
    var pemilik = kolomIsian({ label: 'Nama pemilik', id: 'atur-pemilik', ikon: 'orang', placeholder: 'Contoh: Bu Rina', nilai: lama.namaPemilik, maxlength: 40, autocomplete: 'name' });
    var usn = kolomUsername('atur-usn', lama.username);
    var hp = kolomIsian({ label: 'Nomor HP', id: 'atur-hp', ikon: 'telepon', placeholder: '08xxxxxxxxxx', nilai: lama.hp, inputmode: 'numeric', autocomplete: 'tel' });
    var s1 = kolomIsian({ label: 'Kata sandi', id: 'atur-sandi', ikon: 'gembok', type: 'password', autocomplete: 'new-password' });
    var s2 = kolomIsian({ label: 'Ulangi kata sandi', id: 'atur-ulang', ikon: 'gembok', type: 'password', autocomplete: 'new-password' });
    [warung, pemilik, usn, hp, s1, s2].forEach(function (k, i) { isi.appendChild(muncul(k, i + 1)); });
    var syarat = daftarSyarat(s1.input, s2.input);
    isi.appendChild(syarat);
    isi.appendChild(el('p', 'catatan-kecil', 'Kode 6 angka akan dikirim ke HP Anda.'));
    var err = buatError();
    var b = tombolMemuat('utama', 'Kirim kode verifikasi');
    b.type = 'submit';
    isi.appendChild(b);
    isi.appendChild(err);
    isi.addEventListener('submit', function (e) {
      e.preventDefault();
      var salahU = cekUsername(usn.input.value);
      if (salahU) { tampilSalah(err, salahU); usn.input.focus(); return; }
      if (!syarat.semuaOk()) { tampilSalah(err, 'Kata sandi belum memenuhi semua syarat.'); return; }
      var isian = { namaWarung: warung.input.value, namaPemilik: pemilik.input.value, username: usn.input.value.trim().toLowerCase(), hp: hp.input.value.replace(/[^0-9]/g, ''), sandi: s1.input.value };
      b.classList.add('memuat');
      kirimJson('/api/akun/atur/kode', 'POST', isian)
        .then(function () { keadaan.atur = { isian: isian, langkah: 'kode' }; gantiLangkah('atur-akun'); })
        .catch(function (x) { b.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    w.appendChild(isi);
  }

  /* =========================================================
     Komponen verifikasi kode 6 angka (dipakai pemilik & pelanggan)
     Alur animasi: amplop muncul → kotak masuk berurutan → angka bergulir
     → kotak berubah jadi gumpalan yang berputar (memeriksa)
     → salah: gumpalan kembali jadi kotak, angka terhapus satu per satu
     → benar: gumpalan menyatu jadi lencana, centang tergambar, tombol lanjut naik
     ========================================================= */
  function svgAmplop() {
    var ns = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 64 48');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<defs><linearGradient id="grad-amplop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#24578F"/><stop offset="1" stop-color="#163B65"/></linearGradient></defs>' +
      '<rect x="2" y="4" width="60" height="40" rx="8" fill="url(#grad-amplop)"/>' +
      '<path d="M4 9 L32 28 L60 9" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="32" cy="27" r="7" fill="#F4B740"/><path d="M29 27.2l2.2 2.2 4-4.4" fill="none" stroke="#163B65" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
    return s;
  }

  function svgLencana() {
    var ns = 'http://www.w3.org/2000/svg';
    var titik = [];
    for (var i = 0; i <= 96; i++) {
      var t = i / 96 * Math.PI * 2;
      var r = 40 * (1 + 0.075 * Math.cos(8 * t));
      titik.push((50 + r * Math.cos(t)).toFixed(2) + ' ' + (50 + r * Math.sin(t)).toFixed(2));
    }
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 100 100');
    s.setAttribute('class', 'lencana-verif');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<defs><linearGradient id="grad-lencana" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A7BD5"/><stop offset="1" stop-color="#163B65"/></linearGradient></defs>' +
      '<path class="bentuk" d="M' + titik.join(' L') + 'Z" fill="url(#grad-lencana)"/>' +
      '<path class="centang" d="M34 51 L45 62 L67 39" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
    return s;
  }

  // o: { hp, cek(kode) -> Promise(hasil), kirimUlang() -> Promise, labelLanjut, lanjut(hasil), teksBenar }
  function komponenVerifikasi(o) {
    var w = el('div', 'verif');
    var amplop = el('div', 'amplop-verif');
    amplop.appendChild(svgAmplop());
    w.appendChild(amplop);

    var teks = el('div', 'teks-verif');
    teks.setAttribute('aria-live', 'polite');
    var judul = el('h2', 'judul-verif', 'Cek WhatsApp Anda');
    var sub = el('p', 'sub-verif', 'Masukkan kode 6 angka yang dikirim ke ' + hpSamar(o.hp) + '.');
    teks.appendChild(judul);
    teks.appendChild(sub);
    w.appendChild(teks);

    var panggung = el('div', 'panggung-verif');
    var baris = el('div', 'kotak-kode verif-kotak');
    baris.setAttribute('role', 'group');
    baris.setAttribute('aria-label', 'Kode verifikasi 6 angka');
    var sel = [], kotak = [];
    for (var i = 0; i < 6; i++) {
      var s = el('div', 'sel-kode');
      s.style.setProperty('--i', i);
      var k = el('input', 'kode');
      k.type = 'text'; k.inputMode = 'numeric'; k.maxLength = 1;
      k.autocomplete = i === 0 ? 'one-time-code' : 'off';
      k.setAttribute('aria-label', 'Angka ke-' + (i + 1));
      s.appendChild(k);
      sel.push(s); kotak.push(k); baris.appendChild(s);
    }
    panggung.appendChild(baris);
    w.appendChild(panggung);

    var ulang = el('button', 'tautan tengah-blok ulang-verif');
    ulang.type = 'button';
    w.appendChild(ulang);
    var lanjut = tombol('utama', o.labelLanjut || 'Lanjut', function () { o.lanjut(hasilAkhir); });
    lanjut.classList.add('lanjut-verif');
    w.appendChild(lanjut);

    var sibuk = false, hasilAkhir = null, waktuKirim = Date.now(), pewaktu = null;

    // ---- teks berganti dengan pudar silang ----
    function gantiTeks(j, t, salah) {
      var jalan = function () {
        judul.textContent = j;
        sub.textContent = t;
        sub.classList.toggle('merah', !!salah);
      };
      if (!gerakBoleh()) { jalan(); return; }
      teks.classList.add('ganti');
      setTimeout(function () { jalan(); teks.classList.remove('ganti'); }, 260);
    }

    // ---- angka bergulir ----
    function tampilAngka(i, nilai) {
      var s = sel[i];
      var lama = s.querySelector('.digit:not(.keluar)');
      if (lama) {
        lama.classList.add('keluar');
        if (nilai === '') lama.classList.add('turun');
        setTimeout(function () { lama.remove(); }, 260);
      }
      if (nilai !== '') {
        var d = el('span', 'digit', nilai);
        s.appendChild(d);
      }
      kotak[i].classList.toggle('terisi', nilai !== '');
    }
    function kode() { return kotak.map(function (k) { return k.value; }).join(''); }
    function setNilai(i, v) { kotak[i].value = v; tampilAngka(i, v); }

    // ---- kirim ulang ----
    function aturUlang() {
      var sisa = Math.ceil((30000 - (Date.now() - waktuKirim)) / 1000);
      if (sisa > 0) { ulang.disabled = true; ulang.textContent = 'Kirim ulang kode dalam ' + sisa + ' detik'; }
      else { ulang.disabled = false; ulang.textContent = 'Kirim ulang kode'; clearInterval(pewaktu); }
    }
    aturUlang();
    pewaktu = setInterval(function () { if (!document.body.contains(ulang)) clearInterval(pewaktu); else aturUlang(); }, 1000);
    ulang.addEventListener('click', function () {
      o.kirimUlang().then(function () {
        waktuKirim = Date.now(); aturUlang(); clearInterval(pewaktu); pewaktu = setInterval(aturUlang, 1000);
        gantiTeks('Kode baru terkirim', 'Masukkan kode 6 angka terbaru yang dikirim ke ' + hpSamar(o.hp) + '.');
        hapusSemua(false);
      }).catch(function (x) { gantiTeks('Cek WhatsApp Anda', x.message, true); });
    });

    // ---- gumpalan (loader) ----
    var cincin = null, gumpal = [], animPindah = [], animPutar = null;
    function posisiLingkar(j, lebar, tinggi) {
      var sudut = (j / 6) * Math.PI * 2 - Math.PI / 2;
      return { x: lebar / 2 + 34 * Math.cos(sudut), y: tinggi / 2 + 34 * Math.sin(sudut), rot: sudut * 180 / Math.PI + 90 };
    }
    function jadiGumpal() {
      var rp = panggung.getBoundingClientRect();
      cincin = el('div', 'cincin-gumpal');
      panggung.appendChild(cincin);
      gumpal = []; animPindah = [];
      sel.forEach(function (s, j) {
        var r = s.getBoundingClientRect();
        var g = el('span', 'gumpal');
        g.style.left = (r.left - rp.left) + 'px';
        g.style.top = (r.top - rp.top) + 'px';
        g.style.width = r.width + 'px';
        g.style.height = r.height + 'px';
        cincin.appendChild(g);
        gumpal.push(g);
        var cx = r.left - rp.left + r.width / 2, cy = r.top - rp.top + r.height / 2;
        var p = posisiLingkar(j, rp.width, rp.height);
        var dx = p.x - cx, dy = p.y - cy;
        var sx = 20 / r.width, sy = 30 / r.height;
        animPindah.push(g.animate([
          { transform: 'translate(0,0) rotate(0deg) scale(1,1)', borderRadius: '12px' },
          { transform: 'translate(' + (dx * 0.5) + 'px,' + (dy * 0.5 - 26) + 'px) rotate(' + (p.rot / 2) + 'deg) scale(' + ((1 + sx) / 2) + ',' + ((1 + sy) / 2) + ')', borderRadius: '40%', offset: 0.5 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + p.rot + 'deg) scale(' + sx + ',' + sy + ')', borderRadius: '50%' }
        ], { duration: 300, delay: j * 40, easing: 'cubic-bezier(.2,0,0,1)', fill: 'both' }));
      });
      baris.classList.add('sembunyi');
      setTimeout(function () {
        if (!cincin) return;
        animPutar = cincin.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 900, iterations: Infinity, easing: 'linear' });
      }, 300 + 5 * 40);
    }
    function balikJadiKotak() {
      return new Promise(function (selesai) {
        if (animPutar) { animPutar.cancel(); animPutar = null; }
        animPindah.forEach(function (a, j) {
          a.updatePlaybackRate(1);
          var e = a.effect.getTiming();
          a.effect.updateTiming({ delay: (5 - j) * 40, duration: e.duration });
          a.reverse();
        });
        setTimeout(function () {
          baris.classList.remove('sembunyi');
          if (cincin) cincin.remove();
          cincin = null;
          selesai();
        }, 300 + 5 * 40);
      });
    }
    function menyatuJadiLencana() {
      return new Promise(function (selesai) {
        if (animPutar) animPutar.pause();
        if (cincin) cincin.animate([{ scale: '1', opacity: 1 }, { scale: '0.2', opacity: 0 }], { duration: 280, easing: 'cubic-bezier(.3,0,1,1)', fill: 'forwards' });
        setTimeout(function () {
          if (cincin) cincin.remove();
          cincin = null;
          var l = svgLencana();
          panggung.appendChild(l);
          requestAnimationFrame(function () { l.classList.add('tampil'); });
          selesai();
        }, 300);
      });
    }

    // ---- hapus angka satu per satu (kanan ke kiri) ----
    function hapusSemua(bertahap, setelah) {
      var jeda = bertahap && gerakBoleh() ? 60 : 0;
      for (var j = 5; j >= 0; j--) {
        (function (n, urut) {
          setTimeout(function () { if (kotak[n].value) setNilai(n, ''); }, urut * jeda);
        })(j, 5 - j);
      }
      setTimeout(function () {
        sel.forEach(function (s) { s.classList.remove('salah', 'periksa'); });
        kotak.forEach(function (k) { k.disabled = false; });
        kotak[0].focus();
        if (setelah) setelah();
      }, 6 * jeda + 20);
    }

    // ---- periksa kode ----
    function periksa() {
      if (sibuk || kode().length < 6) return;
      sibuk = true;
      kotak.forEach(function (k) { k.blur(); k.disabled = true; });
      gantiTeks('Memeriksa kode…', 'Tunggu sebentar.');
      sel.forEach(function (s, j) { setTimeout(function () { s.classList.add('periksa'); }, j * 30); });
      var gerak = gerakBoleh();
      var mulaiGerak = new Promise(function (ok) {
        if (!gerak) { ok(); return; }
        setTimeout(function () { jadiGumpal(); ok(); }, 220);
      });
      var minimal = new Promise(function (ok) { setTimeout(ok, gerak ? 1100 : 300); });
      var hasil = o.cek(kode()).then(function (h) { return { ok: true, h: h }; }, function (x) { return { ok: false, pesan: x.message }; });
      Promise.all([hasil, minimal, mulaiGerak]).then(function (r) {
        var res = r[0];
        if (res.ok) {
          hasilAkhir = res.h;
          clearInterval(pewaktu);
          ulang.classList.add('pergi');
          var akhir = function () {
            gantiTeks('Terverifikasi', o.teksBenar || ('Nomor ' + hpSamar(o.hp) + ' sudah dikonfirmasi.'));
            w.classList.add('berhasil');
            setTimeout(function () { lanjut.focus(); }, 650);
          };
          if (gerak) menyatuJadiLencana().then(akhir);
          else {
            baris.classList.add('sembunyi');
            var l = svgLencana(); l.classList.add('tampil'); panggung.appendChild(l);
            akhir();
          }
        } else {
          var lanjutkan = function () {
            gantiTeks('Coba lagi', res.pesan || 'Kode itu belum tepat.', true);
            sel.forEach(function (s) { s.classList.remove('periksa'); s.classList.add('salah'); });
            baris.classList.remove('getar'); void baris.offsetWidth; baris.classList.add('getar');
            setTimeout(function () { hapusSemua(true, function () { sibuk = false; }); }, 450);
          };
          if (gerak) balikJadiKotak().then(lanjutkan); else lanjutkan();
        }
      });
    }

    // ---- ketik, hapus, tempel ----
    kotak.forEach(function (k, i) {
      k.addEventListener('input', function () {
        var v = k.value.replace(/[^0-9]/g, '').slice(-1);
        k.value = v;
        tampilAngka(i, v);
        if (v) { if (i < 5) kotak[i + 1].focus(); else periksa(); }
      });
      k.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !k.value && i > 0) { e.preventDefault(); kotak[i - 1].focus(); setNilai(i - 1, ''); }
        else if (e.key === 'ArrowLeft' && i > 0) kotak[i - 1].focus();
        else if (e.key === 'ArrowRight' && i < 5) kotak[i + 1].focus();
        else if (e.key === 'Enter') periksa();
      });
      k.addEventListener('focus', function () {
        // selalu isi dari kotak kosong pertama
        var kosong = kotak.findIndex(function (x) { return !x.value; });
        if (kosong >= 0 && kosong < i) kotak[kosong].focus();
      });
      k.addEventListener('paste', function (e) {
        var t = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '').slice(0, 6);
        if (!t) return;
        e.preventDefault();
        t.split('').forEach(function (c, j) { setTimeout(function () { setNilai(j, c); }, gerakBoleh() ? j * 40 : 0); });
        setTimeout(function () { if (t.length === 6) periksa(); else kotak[t.length].focus(); }, gerakBoleh() ? t.length * 40 + 60 : 0);
      });
    });

    w.fokus = function () { kotak[0].focus(); };
    setTimeout(function () { if (document.body.contains(w)) kotak[0].focus(); }, gerakBoleh() ? 420 : 50);
    return w;
  }


  // Ganti langkah di layar yang sama dengan transisi halus
  function gantiLangkah(rute) {
    var jalan = function () { try { tampilkan(rute); } catch (e) { console.error(e); } };
    if (document.startViewTransition && gerakBoleh()) document.startViewTransition(jalan); else jalan();
  }

  /* ---------- Layar A1 · Masuk ---------- */
  function layarMasuk() {
    var w = kartuAuth();
    w.appendChild(muncul(heroAuth('Masuk sebagai pemilik', 'Pakai username atau nomor HP.', { label: 'Pilih peran', rute: 'mulai' }), 0));
    var isi = el('form', 'isi-auth');
    isi.noValidate = true;
    var info = pesanHijau();
    if (info) isi.appendChild(info);
    if (keadaan.pesanMasuk) { isi.appendChild(el('div', 'pesan-kuning', keadaan.pesanMasuk)); keadaan.pesanMasuk = ''; }
    var hp = kolomIsian({ label: 'Username atau No HP', id: 'masuk-hp', ikon: 'orang', placeholder: 'Contoh: rina atau 0812xxxxxxxx', autocomplete: 'username', autocapitalize: 'none', nilai: keadaan.hpMasuk });
    var sandi = kolomIsian({ label: 'Kata sandi', id: 'masuk-sandi', ikon: 'gembok', type: 'password', autocomplete: 'current-password' });
    isi.appendChild(muncul(hp, 1));
    isi.appendChild(muncul(sandi, 2));
    var lupa = el('button', 'tautan kanan-sendiri', 'Lupa kata sandi?');
    lupa.type = 'button';
    lupa.addEventListener('click', function () { keadaan.lupa.id = hp.input.value.trim(); pindah('lupa'); });
    isi.appendChild(lupa);
    var err = buatError('error-masuk');
    var b = tombolMemuat('utama', 'Masuk');
    b.type = 'submit';
    isi.appendChild(muncul(b, 3));
    isi.appendChild(err);
    var daftarW = el('p', 'tautan-daftar-warung');
    daftarW.appendChild(document.createTextNode('Belum punya akun warung? '));
    var td = el('button', 'tautan', 'Daftarkan warung');
    td.type = 'button';
    td.addEventListener('click', function () { keadaan.atur = null; pindah('atur-akun'); });
    daftarW.appendChild(td);
    isi.appendChild(muncul(daftarW, 4));
    isi.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!hp.input.value.trim() || !sandi.input.value) { tampilSalah(err, 'Isi username atau nomor HP, dan kata sandi.'); return; }
      b.classList.add('memuat');
      kirimJson('/api/masuk', 'POST', { id: hp.input.value.trim(), sandi: sandi.input.value })
        .then(function () { keadaan.hpMasuk = hp.input.value; pindah('beranda'); })
        .catch(function (x) {
          b.classList.remove('memuat');
          sandi.input.value = '';
          sandi.classList.remove('getar'); void sandi.offsetWidth; sandi.classList.add('getar');
          tampilSalah(err, x.message);
          sandi.input.focus();
        });
    });
    w.appendChild(isi);
    setTimeout(function () { (hp.input.value ? sandi.input : hp.input).focus(); }, 50);
  }

  /* ---------- Layar A4 · Lupa kata sandi ---------- */
  function layarLupa() {
    var w = kartuAuth();
    w.appendChild(muncul(heroAuth('Lupa Kata Sandi', 'Kode 6 angka dikirim ke HP terdaftar.', { label: 'Masuk', rute: 'masuk' }), 0));
    var isi = el('form', 'isi-auth');
    isi.noValidate = true;
    var hp = kolomIsian({ label: 'Username atau No HP', id: 'lupa-hp', ikon: 'orang', placeholder: 'Contoh: rina atau 0812xxxxxxxx', autocomplete: 'username', autocapitalize: 'none', nilai: keadaan.lupa.id || keadaan.hpMasuk });
    isi.appendChild(muncul(hp, 1));
    var err = buatError();
    var b = tombolMemuat('utama', 'Kirim kode');
    b.type = 'submit';
    isi.appendChild(muncul(b, 2));
    isi.appendChild(err);
    isi.appendChild(el('p', 'catatan-kecil', 'Prototipe: kode tampil di jendela CMD server.'));
    var ingat = el('button', 'tautan tengah-blok', 'Ingat kata sandi? Masuk');
    ingat.type = 'button';
    ingat.addEventListener('click', function () { pindah('masuk'); });
    isi.appendChild(ingat);
    isi.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!hp.input.value.trim()) { tampilSalah(err, 'Isi username atau nomor HP akun Anda.'); return; }
      b.classList.add('memuat');
      kirimJson('/api/lupa/kirim', 'POST', { id: hp.input.value.trim() })
        .then(function (h) { keadaan.lupa.id = hp.input.value.trim(); keadaan.lupa.hp = h.hpSamar; keadaan.lupa.kirim = Date.now(); pindah('verifikasi'); })
        .catch(function (x) { b.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    w.appendChild(isi);
    setTimeout(function () { hp.input.focus(); }, 50);
  }

  /* ---------- Layar A3 · Verifikasi kode ---------- */
  function layarVerifikasi() {
    if (!keadaan.lupa.hp) { history.replaceState(null, '', '#lupa'); layarLupa(); return; }
    var w = kartuAuth();
    w.appendChild(muncul(heroAuth('Verifikasi kode', 'Langkah keamanan sebelum membuat kata sandi baru.', { label: 'Kembali', rute: 'lupa' }), 0));
    var isi = el('section', 'isi-auth');
    isi.appendChild(komponenVerifikasi({
      hp: keadaan.lupa.hp,
      cek: function (k) { return kirimJson('/api/lupa/cek', 'POST', { id: keadaan.lupa.id, kode: k }); },
      kirimUlang: function () { return kirimJson('/api/lupa/kirim', 'POST', { id: keadaan.lupa.id }).then(function () { keadaan.lupa.kirim = Date.now(); }); },
      teksBenar: 'Sekarang buat kata sandi baru Anda.',
      labelLanjut: 'Buat kata sandi baru',
      lanjut: function (h) { keadaan.lupa.tokenGanti = h.tokenGanti; pindah('sandi-baru'); }
    }));
    w.appendChild(isi);
  }

  /* ---------- Layar A5 · Kata sandi baru ---------- */
  function layarSandiBaru() {
    if (!keadaan.lupa.tokenGanti) { history.replaceState(null, '', '#lupa'); layarLupa(); return; }
    var w = kartuAuth();
    w.appendChild(muncul(heroAuth('Buat Kata Sandi Baru', 'Mudah diingat, sulit ditebak.', null), 0));
    var isi = el('form', 'isi-auth');
    isi.noValidate = true;
    var s1 = kolomIsian({ label: 'Kata sandi baru', id: 'baru-sandi', ikon: 'gembok', type: 'password', autocomplete: 'new-password' });
    var s2 = kolomIsian({ label: 'Ulangi kata sandi baru', id: 'baru-ulang', ikon: 'gembok', type: 'password', autocomplete: 'new-password' });
    isi.appendChild(muncul(s1, 1));
    isi.appendChild(muncul(s2, 2));
    var syarat = daftarSyarat(s1.input, s2.input);
    isi.appendChild(muncul(syarat, 3));
    var err = buatError();
    var b = tombolMemuat('utama', 'Simpan kata sandi');
    b.type = 'submit';
    isi.appendChild(b);
    isi.appendChild(err);
    isi.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!syarat.semuaOk()) { tampilSalah(err, 'Kata sandi belum memenuhi semua syarat.'); return; }
      b.classList.add('memuat');
      kirimJson('/api/lupa/ganti', 'POST', { tokenGanti: keadaan.lupa.tokenGanti, baru: s1.input.value })
        .then(function () { keadaan.hpMasuk = keadaan.lupa.id; keadaan.lupa = { hp: '', id: '', tokenGanti: null }; pindah('berhasil'); })
        .catch(function (x) { b.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    w.appendChild(isi);
    setTimeout(function () { s1.input.focus(); }, 50);
  }

  /* ---------- Layar A6 · Berhasil ---------- */
  function layarBerhasil() {
    var w = kartuAuth();
    w.classList.add('tanpa-hero');
    var isi = el('section', 'isi-auth berhasil');
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.setAttribute('class', 'centang-besar dengan-cincin');
    svg.setAttribute('aria-hidden', 'true');
    var cincin = document.createElementNS(svgNS, 'circle');
    cincin.setAttribute('class', 'cincin'); cincin.setAttribute('cx', '32'); cincin.setAttribute('cy', '32'); cincin.setAttribute('r', '30');
    var c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', '32'); c.setAttribute('cy', '32'); c.setAttribute('r', '30');
    var p = document.createElementNS(svgNS, 'path');
    p.setAttribute('d', 'M19 33l9 9 17-18');
    svg.appendChild(cincin); svg.appendChild(c); svg.appendChild(p);
    isi.appendChild(svg);
    isi.appendChild(muncul(el('h1', '', 'Kata sandi berhasil diubah'), 3));
    isi.appendChild(muncul(el('p', '', 'Silakan masuk lagi memakai kata sandi baru Anda.'), 4));
    isi.appendChild(muncul(tombol('utama', 'Masuk sekarang', function () { pindah('masuk'); }), 5));
    w.appendChild(isi);
  }

  /* ---------- Dialog konfirmasi umum ---------- */
  function bukaDialogUmum(o) {
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog');
    d.setAttribute('role', 'alertdialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var h = el('h2', '', o.judul);
    h.id = 'judul-dialog';
    d.appendChild(h);
    if (o.sub) d.appendChild(el('p', 'sub-dialog', o.sub));
    var err = buatError();
    var baris = el('div', 'tombol-dialog');
    var batal = tombol('garis', 'Batal', tutupDialog);
    var ya = tombolMemuat(o.kelasYa || 'utama', o.teksYa);
    ya.addEventListener('click', function () {
      ya.classList.add('memuat');
      o.aksi().then(function () { tutupDialog(true); }).catch(function (x) { ya.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    baris.appendChild(batal);
    baris.appendChild(ya);
    d.appendChild(baris);
    d.appendChild(err);
    latar.appendChild(d);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutupDialog(); });
    document.body.appendChild(latar);
    elDialog = latar;
    batal.focus();
  }

  /* ---------- Layar 14 · Akun ---------- */
  function layarAkun() {
    kepalaUtama('Akun', 'Profil warung dan pengaturan');
    var akun = keadaan.sesi.akun || {};
    var tata = el('div', 'tata-akun');
    var info = pesanHijau();
    if (info) tata.appendChild(info);

    var kolKiri = el('div', 'kolom-akun');
    var kolKanan = el('div', 'kolom-akun');
    var profil = el('section', 'kartu profil');
    var atas = el('div', 'atas-profil');
    var inisial = String(akun.namaWarung || 'W').split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x.charAt(0).toUpperCase(); }).join('');
    atas.appendChild(avatarWarung(akun.foto, inisial));
    var tx = el('div');
    tx.appendChild(el('b', '', akun.namaWarung || '-'));
    tx.appendChild(el('small', '', (akun.namaPemilik || '-') + (akun.username ? ' · @' + akun.username : '')));
    atas.appendChild(tx);
    profil.appendChild(atas);
    var rinci = el('div', 'rinci-profil');
    function butir(ik, teks, kosong) {
      var r = el('span', 'butir-info' + (kosong ? ' belum-isi' : ''));
      r.appendChild(ikon(ik)); r.appendChild(document.createTextNode(teks));
      rinci.appendChild(r);
    }
    // Hanya data yang sudah diisi; yang kosong cukup satu tautan
    if (akun.alamat || akun.lokasi || akun.linkMaps) rinci.appendChild(tautanPeta(akun, 'butir-info tautan-peta', akun.alamat || 'Lihat lokasi'));
    if (akun.jam) butir('jam', akun.jam.buka + '–' + akun.jam.tutup);
    if (akun.wa) butir('wa', akun.wa);
    if (!akun.alamat || !akun.jam || !akun.wa || !(akun.lokasi || akun.linkMaps)) {
      var lengkapi = el('button', 'tautan tautan-lengkapi', 'Lengkapi profil');
      lengkapi.type = 'button';
      lengkapi.addEventListener('click', function () { pindah('pengaturan'); });
      rinci.appendChild(lengkapi);
    }
    profil.appendChild(rinci);
    // Status pesan online + tutup sementara
    var sb = keadaan.sesi.statusBuka || { buka: !keadaan.sesi.tutupHariIni, keterangan: '' };
    var stat = el('div', 'status-online' + (sb.buka ? '' : ' tutup'));
    var stx = el('div');
    stx.appendChild(el('b', '', sb.buka ? 'Pesan online buka' : 'Pesan online tutup'));
    if (sb.keterangan && sb.keterangan !== 'Buka') stx.appendChild(el('small', '', sb.keterangan));
    stat.appendChild(stx);
    if (sb.alasan === 'tutup-hari') stat.appendChild(tombol('kuning', 'Buka warung lagi', bukaWarungLagi));
    else if (sb.alasan === 'sementara') stat.appendChild(tombolMemuat('utama', 'Buka lagi sekarang'));
    else if (sb.buka) stat.appendChild(tombol('garis', 'Tutup sementara', bukaDialogTutupSementara));
    var tb = stat.querySelector('.tombol.utama');
    if (tb) tb.addEventListener('click', function () { bukaLagiSementara(tb); });
    profil.appendChild(stat);
    kolKiri.appendChild(muncul(profil, 0));

    var daftar = el('section', 'kartu daftar-akun');
    function baris(ik, judul, sub, aksi, segera) {
      var b = el('button', 'baris-akun' + (segera ? ' segera' : ''));
      b.type = 'button';
      var lg = el('span', 'lingkar-kecil');
      lg.appendChild(ikon(ik));
      b.appendChild(lg);
      var t = el('span', 'teks');
      var j = el('b', '', judul);
      if (segera) j.appendChild(labelSegera());
      t.appendChild(j);
      // Keterangan baris disembunyikan agar daftar lebih bersih
      b.appendChild(t);
      b.appendChild(ikon('kanan', 'panah'));
      if (segera) b.setAttribute('aria-disabled', 'true'); else b.addEventListener('click', aksi);
      daftar.appendChild(b);
    }
    baris('atur', 'Pengaturan akun', 'Nama, username, nomor HP, alamat, jam buka, bunyi', function () { pindah('pengaturan'); });
    baris('gembok', 'Ubah kata sandi', 'Ganti kata sandi pemilik', function () { pindah('ubah-sandi'); });
    if (!laptop()) baris('sendok', 'Menu & harga', 'Ubah harga, foto, dan ketersediaan menu', function () { pindah('menu'); });
    baris('layar', 'Layar antrean pelanggan', 'Tampilkan nomor antrean untuk pelanggan', bukaLayarAntrean);
    daftar.appendChild(barisPasang());
    kolKanan.appendChild(muncul(daftar, 1));

    var keluar = el('button', 'tombol-keluar');
    keluar.type = 'button';
    keluar.appendChild(ikon('keluar'));
    keluar.appendChild(document.createTextNode('Keluar'));
    keluar.addEventListener('click', function () {
      bukaDialogUmum({
        judul: 'Keluar dari Tiket Digital?',
        teksYa: 'Ya, keluar',
        kelasYa: 'merah',
        aksi: function () {
          return kirimJson('/api/keluar', 'POST').then(function () {
            keadaan.sesi.masuk = false;
            keadaan.sesi.akun = null;
            keadaan.tiket = [];
            keadaan.keranjang = {};
            keadaan.pesanSukses = 'Anda sudah keluar.';
            setTimeout(function () { pindah('masuk'); }, 0);
          });
        }
      });
    });
    kolKanan.appendChild(muncul(keluar, 2));
    tata.appendChild(kolKiri);
    tata.appendChild(kolKanan);
    elLayar.appendChild(tata);
  }

  /* ---------- Layar · Ubah kata sandi (dari Akun) ---------- */
  function layarUbahSandi() {
    kepalaKembali('Ubah kata sandi', 'akun', 'Ganti kata sandi pemilik');
    var form = el('form', 'kartu form-sandi');
    form.noValidate = true;
    var lama = kolomIsian({ label: 'Kata sandi lama', id: 'ubah-lama', ikon: 'gembok', type: 'password', autocomplete: 'current-password' });
    var s1 = kolomIsian({ label: 'Kata sandi baru', id: 'ubah-baru', ikon: 'gembok', type: 'password', autocomplete: 'new-password' });
    var s2 = kolomIsian({ label: 'Ulangi kata sandi baru', id: 'ubah-ulang', ikon: 'gembok', type: 'password', autocomplete: 'new-password' });
    [lama, s1, s2].forEach(function (k, i) { form.appendChild(muncul(k, i)); });
    var syarat = daftarSyarat(s1.input, s2.input);
    form.appendChild(syarat);
    var err = buatError();
    var b = tombolMemuat('utama', 'Simpan kata sandi');
    b.type = 'submit';
    form.appendChild(b);
    form.appendChild(err);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!lama.input.value) { tampilSalah(err, 'Isi kata sandi lama.'); return; }
      if (!syarat.semuaOk()) { tampilSalah(err, 'Kata sandi baru belum memenuhi semua syarat.'); return; }
      b.classList.add('memuat');
      kirimJson('/api/akun/sandi', 'POST', { lama: lama.input.value, baru: s1.input.value })
        .then(function () { keadaan.pesanSukses = 'Kata sandi berhasil diubah.'; pindah('akun'); })
        .catch(function (x) { b.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    elLayar.appendChild(form);
  }

  /* ---------- Layar 12 · Kelola menu ---------- */
  function bacaFoto(file) {
    return new Promise(function (berhasil, gagal) {
      if (!file) return berhasil(null);
      if (['image/jpeg', 'image/png', 'image/webp'].indexOf(file.type) < 0) return gagal(new Error('Foto harus berformat JPG, PNG, atau WEBP.'));
      if (file.size > 10 * 1024 * 1024) return gagal(new Error('Ukuran foto maksimal 10 MB.'));
      var r = new FileReader();
      r.onload = function () { berhasil(r.result); };
      r.onerror = function () { gagal(new Error('Foto tidak bisa dibaca.')); };
      r.readAsDataURL(file);
    });
  }

  function angkaHarga(teks) {
    var a = parseInt(String(teks).replace(/[^0-9]/g, ''), 10);
    return isNaN(a) ? NaN : a;
  }

  // Pilihan foto dengan pratinjau
  function pilihFoto(menu) {
    var w = el('div', 'pilih-foto');
    var pratinjau = el('span', 'foto kotak besar-pratinjau');
    if (menu) pasangFoto(pratinjau, menu); else pratinjau.appendChild(ikon('kamera'));
    w.appendChild(pratinjau);
    var input = el('input');
    input.type = 'file';
    input.accept = 'image/jpeg,image/png,image/webp';
    input.className = 'tersembunyi-file';
    var b = el('button', 'tombol-kecil');
    b.type = 'button';
    b.appendChild(ikon('kamera'));
    b.appendChild(document.createTextNode(menu ? 'Ganti foto' : 'Pilih foto'));
    b.addEventListener('click', function () { input.click(); });
    var ket = el('small', 'ket-foto', 'JPG, PNG, atau WEBP');
    var teks = el('div');
    teks.appendChild(b);
    teks.appendChild(ket);
    w.appendChild(teks);
    w.appendChild(input);
    w.dataUrl = null;
    w.galat = null;
    input.addEventListener('change', function () {
      var namaFile = input.files[0] ? input.files[0].name : '';
      bacaFoto(input.files[0]).then(function (asli) {
        if (!asli) return null;
        return potongFoto(asli);
      }).then(function (url) {
        input.value = '';
        if (!url) return;
        w.dataUrl = url; w.galat = null;
        ket.textContent = namaFile + ' · dipotong 1:1';
        ket.classList.remove('salah');
        pratinjau.textContent = '';
        var img = el('img'); img.src = url; img.alt = '';
        pratinjau.appendChild(img);
        pratinjau.classList.remove('pop'); void pratinjau.offsetWidth; pratinjau.classList.add('pop');
      }).catch(function (x) {
        w.dataUrl = null; w.galat = x.message;
        ket.textContent = x.message; ket.classList.add('salah');
        input.value = '';
      });
    });
    return w;
  }

  function pilihKategori(awal) {
    var w = el('div', 'pilihan');
    w.setAttribute('role', 'radiogroup');
    w.setAttribute('aria-label', 'Kategori');
    w.nilai = awal || 'Makanan';
    ['Makanan', 'Minuman'].forEach(function (k) {
      var b = el('button', 'pil' + (w.nilai === k ? ' pilih' : ''), k);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', w.nilai === k ? 'true' : 'false');
      b.addEventListener('click', function () {
        w.nilai = k;
        w.querySelectorAll('.pil').forEach(function (x) { var a = x === b; x.classList.toggle('pilih', a); x.setAttribute('aria-checked', a ? 'true' : 'false'); });
      });
      w.appendChild(b);
    });
    return w;
  }

  function kirimFoto(id, dataUrl) {
    if (!dataUrl) return Promise.resolve();
    return kirimJson('/api/menu/' + encodeURIComponent(id) + '/foto', 'POST', { foto: dataUrl });
  }

  function muatUlangMenu(sorot) {
    keadaan.sorotMenu = sorot || null;
    return muatData().then(function () { tampilkan('menu'); });
  }

  function layarMenu() {
    kepalaKembali('Menu & harga', 'akun', 'Ubah harga, foto, dan ketersediaan menu');
    var tata = el('div', 'tata-menu');
    var kiri = el('div', 'kolom-kiri');
    var kanan = el('div', 'kolom-kanan');

    kiri.appendChild(muncul(el('p', 'petunjuk', 'Harga baru berlaku untuk pesanan berikutnya.'), 0));
    var aktif = keadaan.menu.filter(function (m) { return !m.tersembunyi; });
    var sembunyi = keadaan.menu.filter(function (m) { return m.tersembunyi; });

    var daftar = el('section', 'kartu daftar-kelola');
    aktif.forEach(function (m, i) { daftar.appendChild(muncul(barisKelola(m), i + 1)); });
    if (!aktif.length) daftar.appendChild(el('p', 'kosong-kecil', 'Belum ada menu yang tampil.'));
    kiri.appendChild(daftar);

    if (sembunyi.length) {
      var jb = el('div', 'judul-bagian');
      jb.appendChild(el('h2', '', 'Disembunyikan (' + sembunyi.length + ')'));
      kiri.appendChild(jb);
      var ds = el('section', 'kartu daftar-kelola redup');
      sembunyi.forEach(function (m) {
        var r = el('div', 'baris-kelola');
        r.appendChild(pasangFoto(el('span', 'foto kotak'), m));
        var info = el('div', 'info');
        info.appendChild(el('b', '', m.nama));
        info.appendChild(el('small', '', rupiah(m.harga) + ' · ' + kategoriMenu(m)));
        r.appendChild(info);
        var b = el('button', 'tombol-kecil', 'Tampilkan lagi');
        b.type = 'button';
        b.addEventListener('click', function () {
          b.disabled = true;
          kirimJson('/api/menu/' + encodeURIComponent(m.id), 'PUT', { tersembunyi: false }).then(function () { return muatUlangMenu(m.id); }).catch(function () { b.disabled = false; });
        });
        r.appendChild(b);
        ds.appendChild(r);
      });
      kiri.appendChild(ds);
    }

    kanan.appendChild(muncul(formTambahMenu(), 1));
    tata.appendChild(kiri);
    tata.appendChild(kanan);
    elLayar.appendChild(tata);
    keadaan.sorotMenu = null;
  }

  function barisKelola(m) {
    var wadah = el('div', 'item-kelola');
    var r = el('div', 'baris-kelola');
    r.appendChild(pasangFoto(el('span', 'foto kotak'), m));
    var info = el('div', 'info');
    info.appendChild(el('b', '', m.nama));
    var harga = el('span', 'harga-kelola' + (keadaan.sorotMenu === m.id ? ' sorot' : ''), rupiah(m.harga));
    info.appendChild(harga);
    info.appendChild(el('small', 'kategori-kecil', kategoriMenu(m) + (m.stok != null ? ' · stok ' + m.stok + '/hari, sisa ' + m.sisa : '')));
    r.appendChild(info);

    // Sakelar Tersedia / Habis
    var sakelar = el('button', 'sakelar' + (m.tersedia !== false ? ' nyala' : ''));
    sakelar.type = 'button';
    sakelar.setAttribute('role', 'switch');
    sakelar.setAttribute('aria-checked', m.tersedia !== false ? 'true' : 'false');
    sakelar.setAttribute('aria-label', m.nama + ' tersedia');
    sakelar.appendChild(el('span', 'jalur'));
    var lbl = el('span', 'label-sakelar', m.tersedia !== false ? 'Tersedia' : 'Habis');
    sakelar.appendChild(lbl);
    sakelar.addEventListener('click', function () {
      var baru = !(m.tersedia !== false);
      sakelar.classList.toggle('nyala', baru);
      sakelar.setAttribute('aria-checked', baru ? 'true' : 'false');
      lbl.textContent = baru ? 'Tersedia' : 'Habis';
      kirimJson('/api/menu/' + encodeURIComponent(m.id), 'PUT', { tersedia: baru })
        .then(function () { m.tersedia = baru; })
        .catch(function () {
          sakelar.classList.toggle('nyala', !baru);
          sakelar.setAttribute('aria-checked', !baru ? 'true' : 'false');
          lbl.textContent = !baru ? 'Tersedia' : 'Habis';
        });
    });
    r.appendChild(sakelar);

    var ubah = el('button', 'tombol-kecil', 'Ubah');
    ubah.type = 'button';
    ubah.setAttribute('aria-expanded', keadaan.bukaUbahMenu === m.id ? 'true' : 'false');
    r.appendChild(ubah);
    wadah.appendChild(r);

    // Form ubah di baris itu (tinggi otomatis)
    var bungkus = el('div', 'buka-tutup' + (keadaan.bukaUbahMenu === m.id ? ' buka' : ''));
    var form = el('form', 'form-ubah-menu');
    form.noValidate = true;
    var nama = kolomIsian({ label: 'Nama menu', id: 'nama-' + m.id, nilai: m.nama, maxlength: 40 });
    var hargaIn = kolomIsian({ label: 'Harga (Rp)', id: 'harga-' + m.id, nilai: String(m.harga), inputmode: 'numeric' });
    var kat = pilihKategori(kategoriMenu(m));
    var foto = pilihFoto(m);
    var stokIn = kolomIsian({ label: 'Stok per hari (porsi, opsional)', id: 'stok-' + m.id, nilai: m.stok != null ? String(m.stok) : '', inputmode: 'numeric', placeholder: 'Kosongkan bila tidak dibatasi' });
    form.appendChild(nama);
    form.appendChild(hargaIn);
    form.appendChild(stokIn);
    form.appendChild(el('small', 'bantuan-isian bantuan-stok', 'Kembali penuh setiap hari. Habis saat sisa 0.'));
    form.appendChild(el('span', 'label-isian', 'Kategori'));
    form.appendChild(kat);
    form.appendChild(el('span', 'label-isian', 'Foto'));
    form.appendChild(foto);
    var err = buatError();
    var aksi = el('div', 'aksi-form');
    var batal = tombol('garis', 'Batal', function () { keadaan.bukaUbahMenu = null; bungkus.classList.remove('buka'); ubah.setAttribute('aria-expanded', 'false'); });
    batal.type = 'button';
    var simpan = tombolMemuat('utama', 'Simpan');
    simpan.type = 'submit';
    aksi.appendChild(batal);
    aksi.appendChild(simpan);
    form.appendChild(aksi);
    form.appendChild(err);
    var sembunyi = el('button', 'tautan merah', 'Sembunyikan menu ini');
    sembunyi.type = 'button';
    sembunyi.addEventListener('click', function () {
      bukaDialogUmum({
        judul: 'Sembunyikan ' + m.nama + '?',
        sub: 'Menu ini tidak muncul lagi di kasir. Tiket lama tetap aman, dan menu bisa ditampilkan lagi kapan saja.',
        teksYa: 'Sembunyikan',
        kelasYa: 'merah',
        aksi: function () { return kirimJson('/api/menu/' + encodeURIComponent(m.id), 'PUT', { tersembunyi: true }).then(function () { keadaan.bukaUbahMenu = null; return muatUlangMenu(); }); }
      });
    });
    form.appendChild(sembunyi);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var h = angkaHarga(hargaIn.input.value);
      if (foto.galat) { tampilSalah(err, foto.galat); return; }
      simpan.classList.add('memuat');
      var st = stokIn.input.value.trim() === '' ? null : angkaHarga(stokIn.input.value);
      kirimJson('/api/menu/' + encodeURIComponent(m.id), 'PUT', { nama: nama.input.value, harga: h, kategori: kat.nilai, stok: st })
        .then(function () { return kirimFoto(m.id, foto.dataUrl); })
        .then(function () { keadaan.bukaUbahMenu = null; return muatUlangMenu(m.id); })
        .catch(function (x) { simpan.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    var dalam = el('div', 'dalam');
    dalam.appendChild(form);
    bungkus.appendChild(dalam);
    wadah.appendChild(bungkus);

    ubah.addEventListener('click', function () {
      var buka = !bungkus.classList.contains('buka');
      document.querySelectorAll('.buka-tutup.buka').forEach(function (x) { x.classList.remove('buka'); });
      document.querySelectorAll('.baris-kelola .tombol-kecil[aria-expanded]').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
      bungkus.classList.toggle('buka', buka);
      ubah.setAttribute('aria-expanded', buka ? 'true' : 'false');
      keadaan.bukaUbahMenu = buka ? m.id : null;
      if (buka) setTimeout(function () { nama.input.focus(); }, 60);
    });
    return wadah;
  }

  function formTambahMenu() {
    var form = el('form', 'kartu form-tambah');
    form.noValidate = true;
    var kk = el('div', 'kartu-kepala');
    kk.appendChild(ikon('tambah'));
    kk.appendChild(el('h2', '', 'Tambah menu'));
    form.appendChild(kk);
    var nama = kolomIsian({ label: 'Nama menu', id: 'tambah-nama', placeholder: 'Contoh: Nasi goreng', maxlength: 40 });
    var harga = kolomIsian({ label: 'Harga (Rp)', id: 'tambah-harga', placeholder: 'Contoh: 15000', inputmode: 'numeric' });
    var kat = pilihKategori('Makanan');
    var foto = pilihFoto(null);
    var stokIn = kolomIsian({ label: 'Stok per hari (porsi, opsional)', id: 'tambah-stok', inputmode: 'numeric', placeholder: 'Kosongkan bila tidak dibatasi' });
    form.appendChild(nama);
    form.appendChild(harga);
    form.appendChild(stokIn);
    form.appendChild(el('span', 'label-isian', 'Kategori'));
    form.appendChild(kat);
    form.appendChild(el('span', 'label-isian', 'Foto (boleh menyusul)'));
    form.appendChild(foto);
    var err = buatError();
    var b = tombolMemuat('utama', 'Simpan menu');
    b.type = 'submit';
    form.appendChild(b);
    form.appendChild(err);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (foto.galat) { tampilSalah(err, foto.galat); return; }
      b.classList.add('memuat');
      var idBaru = null;
      kirimJson('/api/menu', 'POST', { nama: nama.input.value, harga: angkaHarga(harga.input.value), kategori: kat.nilai, stok: stokIn.input.value.trim() === '' ? null : angkaHarga(stokIn.input.value) })
        .then(function (m) { idBaru = m.id; return kirimFoto(m.id, foto.dataUrl); })
        .then(function () { return muatUlangMenu(idBaru); })
        .catch(function (x) {
          b.classList.remove('memuat');
          tampilSalah(err, x.message);
          if (idBaru) muatUlangMenu(idBaru);
        });
    });
    return form;
  }

  /* =========================================================
     Tahap 4 · Tutup hari, cocokkan kas, layar antrean
     ========================================================= */
  IKON.layar = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
  IKON.bawah = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

  function bukaLayarAntrean() {
    pindah('layar');
  }

  function muatRekap(tanggal) {
    return ambil('/api/rekap' + (tanggal ? '?tanggal=' + encodeURIComponent(tanggal) : '')).then(function (r) { keadaan.rekap = r; return r; });
  }

  function labelTanggal(tgl) {
    var p = String(tgl || '').split('-');
    if (p.length !== 3) return tgl;
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return HARI_PANJANG[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()] + ' ' + d.getFullYear();
  }

  function bukaWarungLagi() {
    bukaDialogUmum({
      judul: 'Buka warung lagi?',
      sub: 'Catatan tutup hari ini akan dihapus. Anda bisa menutup hari lagi nanti setelah selesai melayani.',
      teksYa: 'Ya, buka lagi',
      aksi: function () {
        return ambil('/api/tutup', { method: 'DELETE' }).then(function () {
          return ambil('/api/akun/status').then(function (st) { keadaan.sesi = st; }, function () { /* abaikan */ });
        }).then(function () {
          keadaan.sesi.tutupHariIni = false;
          keadaan.pesanSukses = 'Warung dibuka lagi. Pesanan baru bisa dicatat.';
          setTimeout(function () { pindah('beranda'); }, 0);
        });
      }
    });
  }

  function kotakSudahTutup(t) {
    var k = el('section', 'kartu kotak-tutup');
    var atas = el('div', 'atas-tutup');
    var lg = el('span', 'lingkar-tutup');
    lg.appendChild(ikon('tutup'));
    atas.appendChild(lg);
    var tx = el('div');
    tx.appendChild(el('b', '', 'Hari ini sudah ditutup'));
    tx.appendChild(el('small', '', 'Ditutup pukul ' + jamTitik(t.jamTutup) + ' · ' + t.jumlahTiket + ' tiket'));
    atas.appendChild(tx);
    k.appendChild(atas);
    var rinci = el('div', 'rinci-tutup');
    [['Uang awal', rupiah(t.uangAwal)], ['Penerimaan tunai', rupiah(t.tunai)]].concat(t.keluarLaci ? [['Pengeluaran dari laci', '−' + rupiah(t.keluarLaci)]] : []).concat([['Seharusnya di laci', rupiah(t.seharusnya)], ['Uang fisik di laci', rupiah(t.uangFisik)]]).forEach(function (r) {
      var b = el('div', 'baris-ringkas');
      b.appendChild(el('span', '', r[0]));
      b.appendChild(el('span', '', r[1]));
      rinci.appendChild(b);
    });
    var sel = el('div', 'baris-ringkas');
    sel.appendChild(el('span', '', 'Selisih'));
    sel.appendChild(lencanaSelisih(t.selisih));
    rinci.appendChild(sel);
    k.appendChild(rinci);
    return k;
  }

  function lencanaSelisih(selisih) {
    var kelas = selisih === 0 ? 'sesuai' : (selisih < 0 ? 'kurang' : 'lebih');
    var teks = selisih === 0 ? 'Sesuai' : (selisih < 0 ? 'Kurang ' + rupiah(-selisih) : 'Lebih ' + rupiah(selisih));
    var l = el('span', 'lencana-selisih ' + kelas, teks);
    return l;
  }

  /* ---------- Layar 09 · Tutup hari ---------- */
  /* =========================================================
     Tahap 8 · Keuangan & tutup hari
     Tab: Ringkasan (hari/minggu/bulan/tahun) · Pengeluaran · Tutup hari
     ========================================================= */
  var TAB_UANG = [['ringkasan', 'Ringkasan'], ['pengeluaran', 'Pengeluaran'], ['tutup', 'Tutup hari']];
  var PERIODE_UANG = [['hari', 'Harian'], ['minggu', 'Mingguan'], ['bulan', 'Bulanan'], ['tahun', 'Tahunan']];
  var NAMA_BULAN_PANJANG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var KATEGORI_KELUAR = ['Bahan baku', 'Gas & listrik', 'Kemasan', 'Gaji', 'Sewa', 'Lainnya'];

  function tglKeStr(d) { return d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate()); }
  function strKeTgl(s) { var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function hariIniStr() { return tglKeStr(new Date()); }
  function rupiahPendek(n) {
    var a = Math.abs(n);
    var s = a >= 1e9 ? (a / 1e9).toFixed(a % 1e9 ? 1 : 0) + ' M' : a >= 1e6 ? (a / 1e6).toFixed(a % 1e6 ? 1 : 0).replace('.', ',') + ' jt' : a >= 1e3 ? Math.round(a / 1e3) + ' rb' : String(a);
    return (n < 0 ? '−' : '') + s.replace('.', ',');
  }
  function geserPeriode(periode, tanggal, arah) {
    var d = strKeTgl(tanggal);
    if (periode === 'minggu') d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7 * arah);
    else if (periode === 'bulan') d = new Date(d.getFullYear(), d.getMonth() + arah, 1);
    else if (periode === 'tahun') d = new Date(d.getFullYear() + arah, 0, 1);
    else d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + arah);
    return tglKeStr(d);
  }
  function labelPeriode(k) {
    var m = strKeTgl(k.mulai), a = strKeTgl(k.akhir);
    if (k.periode === 'hari') return (k.tanggal === k.hariIni ? 'Hari ini · ' : '') + labelTanggal(k.tanggal);
    if (k.periode === 'minggu') {
      var ini = k.hariIni >= k.mulai && k.hariIni <= k.akhir;
      return (ini ? 'Minggu ini · ' : '') + m.getDate() + (m.getMonth() !== a.getMonth() ? ' ' + NAMA_BULAN_PANJANG[m.getMonth()].slice(0, 3) : '') + '–' + a.getDate() + ' ' + NAMA_BULAN_PANJANG[a.getMonth()].slice(0, 3) + ' ' + a.getFullYear();
    }
    if (k.periode === 'bulan') return NAMA_BULAN_PANJANG[m.getMonth()] + ' ' + m.getFullYear();
    return 'Tahun ' + m.getFullYear();
  }
  var KATA_LALU = { hari: 'kemarin', minggu: 'minggu lalu', bulan: 'bulan lalu', tahun: 'tahun lalu' };

  function layarTutupHari() {
    kepalaUtama('Keuangan', 'Pemasukan, pengeluaran, untung, dan tutup hari');
    if (!keadaan.tabUang) keadaan.tabUang = 'ringkasan';
    var info = pesanHijau();
    if (info) elLayar.appendChild(info);
    var bar = el('div', 'tab-uang');
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', 'Bagian keuangan');
    var wadah = el('div', 'wadah-uang');
    wadah.setAttribute('role', 'tabpanel');
    keadaan.wadahUang = wadah;
    TAB_UANG.forEach(function (t) {
      var b = el('button', 'tab-uang-item' + (keadaan.tabUang === t[0] ? ' pilih' : ''), t[1]);
      b.type = 'button';
      b.id = 'tab-uang-' + t[0];
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', keadaan.tabUang === t[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        if (keadaan.tabUang === t[0]) return;
        keadaan.tabUang = t[0];
        bar.querySelectorAll('.tab-uang-item').forEach(function (x) { var on = x === b; x.classList.toggle('pilih', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
        isiTabUang();
      });
      bar.appendChild(b);
    });
    elLayar.appendChild(muncul(bar, 0));
    elLayar.appendChild(wadah);
    isiTabUang();
  }

  function isiTabUang() {
    var wadah = keadaan.wadahUang;
    wadah.textContent = '';
    wadah.classList.remove('ganti'); void wadah.offsetWidth; wadah.classList.add('ganti');
    wadah.setAttribute('aria-labelledby', 'tab-uang-' + keadaan.tabUang);
    if (keadaan.tabUang === 'pengeluaran') tabPengeluaran(wadah);
    else if (keadaan.tabUang === 'tutup') {
      wadah.appendChild(el('p', 'kosong-kecil', 'Memuat rekap…'));
      muatRekap(keadaan.tanggalRekap).then(function (r) {
        if (ruteSekarang() !== 'tutup-hari' || keadaan.tabUang !== 'tutup') return;
        keadaan.sesi.tutupHariIni = !!(r.tanggal === r.hariIni && r.tutup) || (r.tanggal !== r.hariIni && keadaan.sesi.tutupHariIni);
        isiTutupHari(r);
      }).catch(function (x) { wadah.textContent = x.message; });
    } else tabRingkasan(wadah);
  }

  /* ---------- Tab Ringkasan ---------- */
  function tabRingkasan(wadah) {
    var periode = keadaan.periodeUang || 'hari';
    var tanggal = keadaan.tanggalUang || hariIniStr();
    var atas = el('div', 'alat-periode');
    var seg = el('div', 'segmen-periode');
    seg.setAttribute('role', 'radiogroup');
    seg.setAttribute('aria-label', 'Periode');
    PERIODE_UANG.forEach(function (p) {
      var b = el('button', 'pil-periode' + (p[0] === periode ? ' pilih' : ''), p[1]);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', p[0] === periode ? 'true' : 'false');
      b.addEventListener('click', function () { keadaan.periodeUang = p[0]; isiTabUang(); });
      seg.appendChild(b);
    });
    atas.appendChild(seg);
    var nav = el('div', 'navigasi-periode');
    var kiri = el('button', 'bulat-nav'); kiri.type = 'button'; kiri.setAttribute('aria-label', 'Periode sebelumnya'); kiri.appendChild(ikon('kiri'));
    var label = el('span', 'label-periode', '…');
    var kanan = el('button', 'bulat-nav'); kanan.type = 'button'; kanan.setAttribute('aria-label', 'Periode berikutnya'); kanan.appendChild(ikon('kanan'));
    nav.appendChild(kiri); nav.appendChild(label); nav.appendChild(kanan);
    atas.appendChild(nav);
    atas.appendChild(tombolUnduhLaporan(function () { return { periode: periode, tanggal: tanggal }; }));
    wadah.appendChild(atas);
    var isi = el('div', 'isi-ringkasan');
    isi.appendChild(el('p', 'kosong-kecil', 'Menghitung…'));
    wadah.appendChild(isi);
    kiri.addEventListener('click', function () { keadaan.tanggalUang = geserPeriode(periode, tanggal, -1); isiTabUang(); });
    kanan.addEventListener('click', function () { keadaan.tanggalUang = geserPeriode(periode, tanggal, 1); isiTabUang(); });

    ambil('/api/keuangan?periode=' + periode + '&tanggal=' + tanggal).then(function (k) {
      if (keadaan.tabUang !== 'ringkasan' || !document.body.contains(isi)) return;
      label.textContent = labelPeriode(k);
      kanan.disabled = k.akhir >= k.hariIni;
      isi.textContent = '';

      // Tiga kartu angka
      var kartuAngka = el('div', 'tiga-angka');
      function kartu(kelas, judul, nilai, rinci, lalu, naikBaik) {
        var c = el('section', 'kartu kartu-angka ' + kelas);
        c.appendChild(el('span', 'judul-angka', judul));
        var a = el('b', 'angka-besar', rupiah(0));
        c.appendChild(a);
        setTimeout(function () { hitungNaik(a, 0, nilai, function (v) { return (v < 0 ? '−' : '') + rupiah(Math.abs(v)); }); }, gerakBoleh() ? 120 : 0);
        if (rinci) c.appendChild(el('small', 'rinci-angka', rinci));
        if (lalu !== null && (lalu !== 0 || nilai !== 0)) {
          var beda = nilai - lalu;
          var t = el('span', 'banding ' + (beda === 0 ? 'sama' : ((beda > 0) === naikBaik ? 'baik' : 'buruk')));
          if (beda === 0) t.textContent = 'Sama dengan ' + KATA_LALU[k.periode];
          else if (lalu <= 0 || nilai < 0 || Math.abs(beda / lalu) > 9.99) t.textContent = (beda > 0 ? '▲ ' : '▼ ') + rupiah(Math.abs(beda)) + ' dari ' + KATA_LALU[k.periode];
          else t.textContent = (beda > 0 ? '▲ ' : '▼ ') + Math.abs(Math.round(beda / Math.abs(lalu) * 100)) + '% dari ' + KATA_LALU[k.periode];
          c.appendChild(t);
        }
        kartuAngka.appendChild(c);
      }
      kartu('masuk', 'Pemasukan', k.pemasukan, 'Tunai ' + rupiah(k.tunai) + ' · QRIS ' + rupiah(k.qris), k.sebelumnya.pemasukan, true);
      kartu('keluar', 'Pengeluaran', k.pengeluaran, 'Dari laci ' + rupiah(k.keluarLaci) + ' · Rekening ' + rupiah(k.keluarRekening), k.sebelumnya.pengeluaran, false);
      kartu(k.untung < 0 ? 'untung rugi' : 'untung', k.untung < 0 ? 'Rugi' : 'Untung', k.untung, k.jumlahPesanan + ' pesanan · ' + (k.porsiTerjual || 0) + ' porsi terjual', k.sebelumnya.untung, true);
      isi.appendChild(muncul(kartuAngka, 1));

      var tata = el('div', 'tata-ringkasan');
      var kolKiri = el('div', 'kolom-kiri');
      var kolKanan = el('div', 'kolom-kanan');

      if (k.periode !== 'hari') kolKiri.appendChild(muncul(grafikKeuangan(k), 2));
      else {
        var ajak = el('section', 'kartu ajak-catat');
        ajak.appendChild(el('b', '', k.tanggal === k.hariIni ? 'Ada belanja hari ini?' : 'Pengeluaran tanggal ini'));
        var bc = tombol('utama', '+ Catat pengeluaran', function () { keadaan.tabUang = 'pengeluaran'; keadaan.tanggalKeluar = k.tanggal; layarTutupHariUlang(); });
        ajak.appendChild(bc);
        kolKiri.appendChild(muncul(ajak, 2));
      }

      kolKanan.appendChild(muncul(kartuTerlaris(k), 2));

      // Pengeluaran per kategori
      var kat = el('section', 'kartu');
      var kh = el('div', 'kartu-kepala'); kh.appendChild(ikon('grafik')); kh.appendChild(el('h2', '', 'Pengeluaran per kategori')); kat.appendChild(kh);
      if (!k.perKategori.length) kat.appendChild(el('p', 'kosong-kecil', 'Belum ada pengeluaran di periode ini.'));
      var maks = k.perKategori.length ? k.perKategori[0].jumlah : 1;
      k.perKategori.forEach(function (x, i) {
        var b = el('div', 'baris-kategori');
        var atasB = el('div', 'atas-kategori');
        atasB.appendChild(el('span', '', x.kategori));
        atasB.appendChild(el('b', '', rupiah(x.jumlah)));
        b.appendChild(atasB);
        var jalur = el('div', 'jalur-kategori');
        var isiJ = el('span');
        isiJ.style.setProperty('--lebar', Math.max(3, Math.round(x.jumlah / maks * 100)) + '%');
        isiJ.style.setProperty('--i', i);
        jalur.appendChild(isiJ);
        b.appendChild(jalur);
        b.appendChild(el('small', '', Math.round(x.jumlah / k.pengeluaran * 100) + '% dari pengeluaran'));
        kat.appendChild(b);
      });
      kolKanan.appendChild(muncul(kat, 3));

      // Pengeluaran terbaru
      if (k.pengeluaranTerbaru.length) {
        var tb = el('section', 'kartu');
        var th = el('div', 'kartu-kepala'); th.appendChild(ikon('daftar')); th.appendChild(el('h2', '', k.periode === 'hari' ? 'Pengeluaran' : 'Pengeluaran terbaru')); tb.appendChild(th);
        k.pengeluaranTerbaru.forEach(function (p) { tb.appendChild(barisPengeluaran(p, k.periode !== 'hari', function () { keadaan.tabUang = 'pengeluaran'; keadaan.tanggalKeluar = p.tanggal; keadaan.ubahKeluar = p.id; layarTutupHariUlang(); })); });
        (k.periode === 'hari' ? kolKiri : kolKanan).appendChild(muncul(tb, 4));
      }
      tata.appendChild(kolKiri);
      tata.appendChild(kolKanan);
      isi.appendChild(tata);
    }).catch(function (x) { isi.textContent = ''; isi.appendChild(el('div', 'pesan-kuning', x.message)); });
  }
  function layarTutupHariUlang() { if (ruteSekarang() === 'tutup-hari') tampilkan('tutup-hari'); else pindah('tutup-hari'); }

  // Grafik batang ganda (SVG, tanpa library): pemasukan vs pengeluaran per hari/bulan
  function grafikKeuangan(k) {
    var kartu = el('section', 'kartu kartu-grafik');
    var kh = el('div', 'kartu-kepala');
    kh.appendChild(ikon('grafik'));
    kh.appendChild(el('h2', '', k.periode === 'tahun' ? 'Per bulan' : 'Per hari'));
    var leg = el('div', 'legenda');
    [['masuk', 'Pemasukan'], ['keluar', 'Pengeluaran']].forEach(function (x) { var s = el('span', 'butir-legenda ' + x[0]); s.appendChild(el('i')); s.appendChild(document.createTextNode(x[1])); leg.appendChild(s); });
    kh.appendChild(leg);
    kartu.appendChild(kh);

    var data = k.seri;
    var maks = 0;
    data.forEach(function (d) { maks = Math.max(maks, d.pemasukan, d.pengeluaran); });
    if (!maks) { kartu.appendChild(el('p', 'kosong-kecil', 'Belum ada pemasukan atau pengeluaran di periode ini.')); return kartu; }
    // Skala "rapi": 1, 2, 2.5, 5 × 10^n
    var kasar = maks / 4, p10 = Math.pow(10, Math.floor(Math.log10(kasar))), lang = [1, 2, 2.5, 5, 10].map(function (m) { return m * p10; }).find(function (m) { return m >= kasar; });
    var atasSkala = lang * 4;
    var NS = 'http://www.w3.org/2000/svg';
    var hp = !laptop();
    var W = hp ? 400 : 640, H = hp ? 230 : 240, kiriSumbu = hp ? 56 : 52, bawah = hp ? 30 : 26, atas = 12;
    var lebarArea = W - kiriSumbu - 8, tinggiArea = H - bawah - atas;
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('class', 'svg-grafik');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Grafik pemasukan dan pengeluaran ' + labelPeriode(k));
    function buat(tag, at) { var e = document.createElementNS(NS, tag); Object.keys(at).forEach(function (a) { e.setAttribute(a, at[a]); }); return e; }
    for (var g = 0; g <= 4; g++) {
      var y = atas + tinggiArea - tinggiArea * g / 4;
      svg.appendChild(buat('line', { x1: kiriSumbu, x2: W - 8, y1: y, y2: y, class: g === 0 ? 'sumbu' : 'kisi' }));
      var t = buat('text', { x: kiriSumbu - 8, y: y + 4, class: 'label-sumbu', 'text-anchor': 'end' });
      t.textContent = g === 0 ? '0' : rupiahPendek(lang * g);
      svg.appendChild(t);
    }
    var n = data.length, slot = lebarArea / n;
    var lebarBatang = Math.max(2, Math.min(18, slot * 0.34));
    var tiap = n > 20 ? 5 : (hp && n > 8 ? 2 : 1);
    var tip = el('div', 'tip-grafik');
    tip.setAttribute('role', 'status');
    data.forEach(function (d, i) {
      var cx = kiriSumbu + slot * i + slot / 2;
      var gr = buat('g', { class: 'kelompok-batang', tabindex: '0' });
      gr.style.setProperty('--i', i);
      [['masuk', d.pemasukan, -1], ['keluar', d.pengeluaran, 1]].forEach(function (b) {
        var h = b[1] / atasSkala * tinggiArea;
        if (b[1] > 0) h = Math.max(h, 2);
        var x = cx + (b[2] < 0 ? -lebarBatang - 1 : 1);
        gr.appendChild(buat('rect', { x: x, y: atas + tinggiArea - h, width: lebarBatang, height: h, rx: Math.min(3, lebarBatang / 2), class: 'batang ' + b[0] }));
      });
      gr.appendChild(buat('rect', { x: kiriSumbu + slot * i, y: atas, width: slot, height: tinggiArea, class: 'area-sentuh' }));
      var tampilTip = function () {
        svg.querySelectorAll('.kelompok-batang.aktif').forEach(function (x) { x.classList.remove('aktif'); });
        gr.classList.add('aktif');
        tip.textContent = '';
        tip.appendChild(el('b', '', k.periode === 'tahun' ? NAMA_BULAN_PANJANG[i] + ' ' + k.mulai.slice(0, 4) : labelTanggal(d.kunci)));
        tip.appendChild(el('span', 'masuk', 'Pemasukan ' + rupiah(d.pemasukan)));
        tip.appendChild(el('span', 'keluar', 'Pengeluaran ' + rupiah(d.pengeluaran)));
        tip.appendChild(el('span', '', (d.pemasukan - d.pengeluaran < 0 ? 'Rugi ' : 'Untung ') + rupiah(Math.abs(d.pemasukan - d.pengeluaran))));
        tip.classList.add('tampil');
      };
      gr.addEventListener('mouseenter', tampilTip);
      gr.addEventListener('focus', tampilTip);
      gr.addEventListener('click', tampilTip);
      svg.appendChild(gr);
      if (i % tiap === 0 || i === n - 1) {
        var lb = buat('text', { x: cx, y: H - 8, class: 'label-sumbu' + (d.kunci === k.hariIni || d.kunci === k.hariIni.slice(0, 7) ? ' hari-ini' : ''), 'text-anchor': 'middle' });
        lb.textContent = k.periode === 'minggu' ? d.label.split(' ')[0] : d.label;
        svg.appendChild(lb);
      }
    });
    var bungkus = el('div', 'bungkus-grafik');
    bungkus.appendChild(svg);
    kartu.appendChild(bungkus);
    tip.appendChild(el('span', 'petunjuk-tip', 'Ketuk batang untuk detail.'));
    kartu.appendChild(tip);
    return kartu;
  }

  function barisPengeluaran(p, denganTanggal, klik) {
    var b = el('button', 'baris-keluar');
    b.type = 'button';
    var ik = el('span', 'ikon-kategori k' + Math.max(0, KATEGORI_KELUAR.indexOf(p.kategori)), p.kategori.charAt(0));
    b.appendChild(ik);
    var t = el('span', 'teks');
    t.appendChild(el('b', '', p.catatan || p.kategori));
    t.appendChild(el('small', '', (denganTanggal ? labelTanggal(p.tanggal) + ' · ' : '') + jamTitik(p.jam) + ' · ' + p.kategori + (p.foto ? ' · ada nota' : '')));
    b.appendChild(t);
    var kanan = el('span', 'kanan-keluar');
    kanan.appendChild(el('b', '', '−' + rupiah(p.jumlah)));
    kanan.appendChild(el('span', 'chip ' + (p.sumber === 'laci' ? 'tunai' : 'qris'), p.sumber === 'laci' ? 'Laci' : 'Rekening'));
    b.appendChild(kanan);
    if (klik) b.addEventListener('click', klik);
    return b;
  }

  /* ---------- Tab Pengeluaran ---------- */
  function tabPengeluaran(wadah) {
    var tanggal = keadaan.tanggalKeluar || hariIniStr();
    var tata = el('div', 'tata-keluar');
    var kiri = el('section', 'kartu form-keluar');
    var kanan = el('section', 'kartu daftar-keluar');
    tata.appendChild(kiri);
    tata.appendChild(kanan);
    wadah.appendChild(muncul(tata, 1));

    // Pilih tanggal
    var barTgl = el('div', 'baris-tanggal-keluar');
    var lab = el('label', 'label-isian', 'Tanggal');
    lab.htmlFor = 'keluar-tanggal';
    var inTgl = el('input', 'kolom');
    inTgl.type = 'date'; inTgl.id = 'keluar-tanggal'; inTgl.max = hariIniStr(); inTgl.value = tanggal;
    inTgl.addEventListener('change', function () { if (!inTgl.value) return; keadaan.tanggalKeluar = inTgl.value; keadaan.ubahKeluar = null; isiTabUang(); });
    barTgl.appendChild(lab); barTgl.appendChild(inTgl);

    ambil('/api/pengeluaran?tanggal=' + tanggal).then(function (d) {
      if (!document.body.contains(tata)) return;
      var ubah = keadaan.ubahKeluar ? d.daftar.find(function (x) { return x.id === keadaan.ubahKeluar; }) : null;
      keadaan.ubahKeluar = null;
      isiFormKeluar(kiri, barTgl, tanggal, ubah);
      isiDaftarKeluar(kanan, d, tanggal);
    }).catch(function (x) { kanan.textContent = x.message; });
  }

  function isiDaftarKeluar(k, d, tanggal) {
    k.textContent = '';
    var kh = el('div', 'kartu-kepala');
    kh.appendChild(ikon('daftar'));
    kh.appendChild(el('h2', '', (tanggal === hariIniStr() ? 'Hari ini' : labelTanggal(tanggal))));
    var total = d.daftar.reduce(function (j, p) { return j + p.jumlah; }, 0);
    kh.appendChild(el('span', 'total-keluar', '−' + rupiah(total)));
    k.appendChild(kh);
    var laci = d.daftar.filter(function (p) { return p.sumber === 'laci'; }).reduce(function (j, p) { return j + p.jumlah; }, 0);
    if (laci) k.appendChild(el('p', 'catatan-kecil', rupiah(laci) + ' diambil dari laci kas: mengurangi uang yang seharusnya ada di laci saat tutup hari.'));
    if (!d.daftar.length) {
      var kosong = el('div', 'kosong-keluar');
      kosong.appendChild(ikon('uang'));
      kosong.appendChild(el('p', '', 'Belum ada pengeluaran di tanggal ini.'));
      k.appendChild(kosong);
      return;
    }
    d.daftar.forEach(function (p, i) {
      var b = barisPengeluaran(p, false, function () { keadaan.ubahKeluar = p.id; isiTabUang(); });
      b.classList.add('muncul');
      b.style.setProperty('--i', i);
      k.appendChild(b);
    });
  }

  function isiFormKeluar(k, barTgl, tanggal, ubah) {
    k.textContent = '';
    var kh = el('div', 'kartu-kepala');
    kh.appendChild(ikon(ubah ? 'catatan' : 'tambah'));
    kh.appendChild(el('h2', '', ubah ? 'Ubah pengeluaran' : 'Catat pengeluaran'));
    k.appendChild(kh);
    k.appendChild(barTgl);
    var form = el('form', 'isi-form-keluar');
    form.noValidate = true;
    var jumlah = kolomIsian({ label: 'Jumlah (Rp)', id: 'keluar-jumlah', ikon: 'uang', inputmode: 'numeric', placeholder: 'Contoh: 50.000', nilai: ubah ? String(ubah.jumlah) : '' });
    formatRibuan(jumlah.input);
    jumlah.input.addEventListener('input', function () { formatRibuan(jumlah.input); });
    form.appendChild(jumlah);

    form.appendChild(el('span', 'label-isian', 'Kategori'));
    var kat = el('div', 'pilihan pilihan-kategori-keluar');
    kat.setAttribute('role', 'radiogroup');
    kat.setAttribute('aria-label', 'Kategori');
    var kategori = ubah ? ubah.kategori : 'Bahan baku';
    KATEGORI_KELUAR.forEach(function (x) {
      var b = el('button', 'pil' + (x === kategori ? ' pilih' : ''), x);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', x === kategori ? 'true' : 'false');
      b.addEventListener('click', function () {
        kategori = x;
        kat.querySelectorAll('.pil').forEach(function (y) { var on = y === b; y.classList.toggle('pilih', on); y.setAttribute('aria-checked', on ? 'true' : 'false'); });
      });
      kat.appendChild(b);
    });
    form.appendChild(kat);

    form.appendChild(el('span', 'label-isian', 'Uang diambil dari'));
    var sumber = ubah ? ubah.sumber : 'laci';
    var sb = el('div', 'pilih-cara-bayar pilihan-ubin');
    sb.setAttribute('role', 'radiogroup');
    sb.setAttribute('aria-label', 'Sumber uang');
    [['laci', 'Laci', 'kas'], ['rekening', 'Rekening', 'bank']].forEach(function (o) {
      var b = el('button', 'opsi-bayar' + (o[0] === sumber ? ' pilih' : ''));
      b.type = 'button';
      b.dataset.cara = o[0];
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', o[0] === sumber ? 'true' : 'false');
      isiUbinOpsi(b, o[2], o[1]);
      b.addEventListener('click', function () {
        sumber = o[0];
        sb.querySelectorAll('.opsi-bayar').forEach(function (y) { var on = y === b; y.classList.toggle('pilih', on); y.setAttribute('aria-checked', on ? 'true' : 'false'); });
      });
      sb.appendChild(b);
    });
    form.appendChild(sb);

    var catatan = kolomIsian({ label: 'Catatan (opsional)', id: 'keluar-catatan', ikon: 'catatan', maxlength: 80, placeholder: 'Contoh: Mi instan 2 dus', nilai: ubah ? ubah.catatan : '' });
    form.appendChild(catatan);

    // Foto nota (opsional), diperkecil tanpa dipotong
    var nota = el('div', 'nota-keluar');
    var pratinjau = el('span', 'pratinjau-nota');
    var dataNota = null, hapusNota = false;
    function aturPratinjau(src) {
      pratinjau.textContent = '';
      if (src) { var im = el('img'); im.alt = 'Foto nota'; im.src = src; pratinjau.appendChild(im); pratinjau.classList.add('ada'); }
      else { pratinjau.appendChild(ikon('kamera')); pratinjau.classList.remove('ada'); }
    }
    aturPratinjau(ubah && ubah.foto);
    nota.appendChild(pratinjau);
    var kn = el('div');
    var inNota = el('input'); inNota.type = 'file'; inNota.accept = 'image/jpeg,image/png,image/webp'; inNota.className = 'tersembunyi-file';
    var bNota = el('button', 'tombol-kecil'); bNota.type = 'button'; bNota.appendChild(ikon('kamera')); bNota.appendChild(document.createTextNode(ubah && ubah.foto ? 'Ganti foto nota' : 'Foto nota (opsional)'));
    bNota.addEventListener('click', function () { inNota.click(); });
    kn.appendChild(bNota);
    if (ubah && ubah.foto) {
      var hn = el('button', 'tautan merah', 'Hapus nota'); hn.type = 'button';
      hn.addEventListener('click', function () { hapusNota = true; dataNota = null; aturPratinjau(null); hn.remove(); });
      kn.appendChild(hn);
    }
    kn.appendChild(inNota);
    nota.appendChild(kn);
    inNota.addEventListener('change', function () {
      bacaFoto(inNota.files[0]).then(kecilkanGambar).then(function (url) { inNota.value = ''; if (!url) return; dataNota = url; hapusNota = false; aturPratinjau(url); })
        .catch(function (x) { inNota.value = ''; tampilSalah(err, x.message); });
    });
    form.appendChild(nota);

    var err = buatError();
    var baris = el('div', 'aksi-form-keluar');
    var simpan = tombolMemuat('utama', ubah ? 'Simpan perubahan' : 'Simpan pengeluaran');
    simpan.type = 'submit';
    if (ubah) {
      var batal = tombol('garis', 'Batal', function () { isiTabUang(); });
      baris.appendChild(batal);
    }
    baris.appendChild(simpan);
    form.appendChild(err);
    form.appendChild(baris);
    if (ubah) {
      var hapus = el('button', 'tautan merah tengah-blok', 'Hapus pengeluaran ini');
      hapus.type = 'button';
      hapus.addEventListener('click', function () {
        bukaDialogUmum({
          judul: 'Hapus pengeluaran ' + rupiah(ubah.jumlah) + '?',
          sub: (ubah.catatan || ubah.kategori) + ' akan dihapus dari catatan keuangan.',
          teksYa: 'Ya, hapus', kelasYa: 'merah',
          aksi: function () {
            return kirimJson('/api/pengeluaran/' + encodeURIComponent(ubah.id), 'DELETE').then(function () { keadaan.pesanSukses = 'Pengeluaran dihapus.'; setTimeout(layarTutupHariUlang, 0); });
          }
        });
      });
      form.appendChild(hapus);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var j = angkaHarga(jumlah.input.value);
      if (isNaN(j) || j < 100) { tampilSalah(err, 'Isi jumlah pengeluaran (minimal Rp100).'); jumlah.input.focus(); return; }
      simpan.classList.add('memuat');
      var isi = { tanggal: tanggal, jumlah: j, kategori: kategori, sumber: sumber, catatan: catatan.input.value };
      if (dataNota) isi.foto = dataNota;
      if (hapusNota) isi.hapusFoto = true;
      kirimJson(ubah ? '/api/pengeluaran/' + encodeURIComponent(ubah.id) : '/api/pengeluaran', ubah ? 'PUT' : 'POST', isi).then(function () {
        keadaan.pesanSukses = ubah ? 'Pengeluaran diubah.' : 'Pengeluaran ' + rupiah(j) + ' dicatat.';
        layarTutupHariUlang();
      }).catch(function (x) { simpan.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    k.appendChild(form);
    if (!ubah) setTimeout(function () { if (laptop()) jumlah.input.focus(); }, 60);
  }

  // Perkecil foto nota (sisi terpanjang 1000 px, JPEG) tanpa memotong
  function kecilkanGambar(dataUrl) {
    return new Promise(function (selesai) {
      if (!dataUrl) return selesai(null);
      var img = new Image();
      img.onload = function () {
        var s = Math.min(1, 1000 / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
        var g = c.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        selesai(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = function () { selesai(null); };
      img.src = dataUrl;
    });
  }

  function isiTutupHari(r) {
    var L = keadaan.wadahUang && document.body.contains(keadaan.wadahUang) ? keadaan.wadahUang : elLayar;
    L.textContent = '';
    var hariIni = r.tanggal === r.hariIni;

    // Pilih tanggal (daftar turun)
    var pilih = el('div', 'pilih-tanggal');
    var tombolTgl = el('button', 'tombol-tanggal');
    tombolTgl.type = 'button';
    tombolTgl.setAttribute('aria-haspopup', 'listbox');
    tombolTgl.setAttribute('aria-expanded', 'false');
    tombolTgl.appendChild(ikon('kalender'));
    tombolTgl.appendChild(el('span', 'teks', (hariIni ? 'Hari ini · ' : '') + labelTanggal(r.tanggal)));
    tombolTgl.appendChild(ikon('bawah', 'panah-bawah'));
    pilih.appendChild(tombolTgl);
    var daftarTgl = el('ul', 'daftar-tanggal');
    daftarTgl.setAttribute('role', 'listbox');
    r.daftarTanggal.forEach(function (t) {
      var li = el('li');
      var b = el('button', t === r.tanggal ? 'pilih' : '', (t === r.hariIni ? 'Hari ini · ' : '') + labelTanggal(t));
      b.type = 'button';
      b.setAttribute('role', 'option');
      b.setAttribute('aria-selected', t === r.tanggal ? 'true' : 'false');
      b.addEventListener('click', function () {
        keadaan.tanggalRekap = t === r.hariIni ? null : t;
        tutupDaftar();
        muatRekap(keadaan.tanggalRekap).then(function (baru) { if (keadaan.tabUang === 'tutup') isiTutupHari(baru); });
      });
      li.appendChild(b);
      daftarTgl.appendChild(li);
    });
    pilih.appendChild(daftarTgl);
    function tutupDaftar() { pilih.classList.remove('buka'); tombolTgl.setAttribute('aria-expanded', 'false'); }
    tombolTgl.addEventListener('click', function (e) {
      e.stopPropagation();
      var buka = !pilih.classList.contains('buka');
      pilih.classList.toggle('buka', buka);
      tombolTgl.setAttribute('aria-expanded', buka ? 'true' : 'false');
    });
    document.addEventListener('click', function luar(e) {
      if (!document.body.contains(pilih)) { document.removeEventListener('click', luar); return; }
      if (!pilih.contains(e.target)) tutupDaftar();
    });
    L.appendChild(muncul(pilih, 1));

    var tata = el('div', 'tata-tiket');
    var kiri = el('div', 'kolom-kiri');
    var kanan = el('div', 'kolom-kanan');

    // Penerimaan
    var kartu = el('section', 'kartu kartu-penerimaan');
    var kk = el('div', 'kartu-kepala');
    kk.appendChild(ikon('uang'));
    kk.appendChild(el('h2', '', 'Penerimaan'));
    kartu.appendChild(kk);
    function baris(label, nilai, kelas) {
      var b = el('div', 'baris-terima ' + (kelas || ''));
      b.appendChild(el('span', '', label));
      var a = el('span', 'angka', rupiah(0));
      b.appendChild(a);
      kartu.appendChild(b);
      setTimeout(function () { hitungNaik(a, 0, nilai, function (v) { return (v < 0 ? '−' : '') + rupiah(Math.abs(v)); }); }, gerakBoleh() ? 150 : 0);
    }
    baris('Tunai', r.tunai);
    baris('QRIS', r.qris);
    kartu.appendChild(el('div', 'garis-putus'));
    baris('Total penerimaan', r.total, 'total');
    if (r.pengeluaran) {
      kartu.appendChild(el('div', 'garis-putus'));
      baris('Pengeluaran (laci ' + rupiah(r.keluarLaci) + ')', -r.pengeluaran, 'keluar');
      baris(r.untung < 0 ? 'Rugi hari ini' : 'Untung hari ini', r.untung, 'untung');
    }
    kartu.appendChild(el('p', 'catatan-kecil', r.pembayaran.length + ' pembayaran · ' + r.jumlahTiket + ' tiket tercatat'));
    kiri.appendChild(muncul(kartu, 2));

    // Riwayat pembayaran
    var riwayat = el('section', 'kartu');
    var kr = el('div', 'kartu-kepala');
    kr.appendChild(ikon('daftar'));
    kr.appendChild(el('h2', '', 'Riwayat pembayaran'));
    riwayat.appendChild(kr);
    if (!r.pembayaran.length) riwayat.appendChild(el('p', 'kosong-kecil', 'Belum ada pembayaran pada tanggal ini.'));
    r.pembayaran.forEach(function (p, i) {
      var b = el('button', 'baris-riwayat muncul');
      b.type = 'button';
      b.style.setProperty('--i', i + 3);
      b.appendChild(el('span', 'jam', jamTitik(p.jamBayar)));
      b.appendChild(el('span', 'nomor-kotak kecil', p.nomor));
      b.appendChild(el('span', 'chip ' + (p.metode === 'qris' ? 'qris' : 'tunai'), p.metode === 'qris' ? 'QRIS' : 'Tunai'));
      b.appendChild(el('span', 'nominal', rupiah(p.nominal)));
      b.addEventListener('click', function () { pindah('tiket/' + p.id); });
      riwayat.appendChild(b);
    });
    kiri.appendChild(muncul(riwayat, 3));

    // Belum lunas
    if (r.belumLunas.length) {
      var peringatan = el('section', 'kartu kartu-peringatan');
      var kp = el('div', 'kartu-kepala');
      kp.appendChild(ikon('seru'));
      kp.appendChild(el('h2', '', 'Belum lunas (' + r.belumLunas.length + ')'));
      peringatan.appendChild(kp);
      peringatan.appendChild(el('p', 'catatan-kecil', 'Tagih dulu sebelum tutup hari.'));
      r.belumLunas.forEach(function (t) {
        var b = el('button', 'baris-aktif');
        b.type = 'button';
        b.appendChild(el('span', 'nomor-kotak', t.nomor));
        var tx = el('div', 'teks');
        tx.appendChild(el('b', '', t.isi));
        tx.appendChild(el('small', '', rupiah(t.total)));
        b.appendChild(tx);
        b.appendChild(chipStatus(t.status));
        b.addEventListener('click', function () { pindah('tiket/' + t.id); });
        peringatan.appendChild(b);
      });
      kanan.appendChild(muncul(peringatan, 2));
    }

    // Tutup / sudah tutup
    if (r.tutup) {
      kanan.appendChild(muncul(kotakSudahTutup(r.tutup), 3));
      if (hariIni) kanan.appendChild(muncul(tombol('garis', 'Buka warung lagi', bukaWarungLagi), 4));
    } else if (hariIni) {
      var aksi = el('section', 'kartu');
      aksi.appendChild(el('b', 'judul-kecil', 'Selesai melayani hari ini?'));
      aksi.appendChild(el('p', 'catatan-kecil', 'Hitung uang laci, lalu cocokkan.'));
      var b = tombol('utama', 'Cocokkan kas laci', function () { pindah('cocokkan'); });
      b.style.marginTop = '12px';
      aksi.appendChild(b);
      kanan.appendChild(muncul(aksi, 3));
    } else {
      kanan.appendChild(muncul(el('p', 'kotak-info', 'Tanggal ini tidak ditutup lewat aplikasi.'), 3));
    }

    tata.appendChild(kiri);
    tata.appendChild(kanan);
    L.appendChild(tata);
  }

  /* ---------- Layar 13 · Cocokkan kas ---------- */
  function formatRibuan(input) {
    var angka = input.value.replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '');
    input.value = angka ? angka.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '';
  }

  function layarCocokkan() {
    keadaan.tabUang = 'tutup';
    kepalaKembali('Cocokkan kas', 'tutup-hari', 'Hitung uang di laci sebelum menutup hari');
    var memuat = el('p', 'kosong-kecil', 'Memuat rekap…');
    elLayar.appendChild(memuat);
    keadaan.tanggalRekap = null;
    muatRekap(null).then(function (r) {
      if (ruteSekarang() !== 'cocokkan') return;
      elLayar.textContent = '';
      if (r.tutup) { kotakSelesaiTutup(r.tutup); return; }
      isiCocokkan(r);
    }).catch(function (x) { memuat.textContent = x.message; });
  }

  function isiCocokkan(r) {
    var tata = el('div', 'tata-tiket');
    var kiri = el('div', 'kolom-kiri');
    var kanan = el('div', 'kolom-kanan');

    var form = el('section', 'kartu');
    var awal = kolomIsian({ label: 'Uang awal untuk kembalian (Rp)', id: 'uang-awal', ikon: 'uang', inputmode: 'numeric', placeholder: 'Contoh: 100.000', nilai: keadaan.uangAwal || '' });
    var fisik = kolomIsian({ label: 'Uang fisik di laci sekarang (Rp)', id: 'uang-fisik', ikon: 'uang', inputmode: 'numeric', placeholder: 'Hitung semua uang di laci' });
    form.appendChild(muncul(awal, 0));
    form.appendChild(muncul(fisik, 1));
    form.appendChild(el('p', 'catatan-kecil', 'QRIS tidak dihitung (masuk rekening).'));
    kiri.appendChild(form);

    if (r.belumLunas.length) {
      kiri.appendChild(muncul(el('div', 'pesan-kuning', 'Masih ada ' + r.belumLunas.length + ' tiket belum lunas. Hari tetap bisa ditutup, tetapi tiket itu tercatat belum lunas.'), 2));
    }

    var hitung = el('section', 'kartu kartu-hitung');
    var kk = el('div', 'kartu-kepala');
    kk.appendChild(ikon('tutup'));
    kk.appendChild(el('h2', '', 'Hitungan kas'));
    hitung.appendChild(kk);
    function baris(label, id, tanda) {
      var b = el('div', 'baris-ringkas');
      b.appendChild(el('span', '', (tanda ? tanda + ' ' : '') + label));
      var n = el('span', 'nilai-hitung');
      n.id = id;
      b.appendChild(n);
      hitung.appendChild(b);
    }
    baris('Uang awal', 'h-awal');
    baris('Penerimaan tunai', 'h-tunai', '+');
    if (r.keluarLaci) baris('Pengeluaran dari laci', 'h-keluar', '−');
    hitung.appendChild(el('div', 'garis-putus'));
    var seh = el('div', 'baris-total');
    seh.appendChild(el('span', '', 'Seharusnya di laci'));
    var sehN = el('span', '');
    sehN.id = 'h-seharusnya';
    seh.appendChild(sehN);
    hitung.appendChild(seh);
    baris('Uang fisik di laci', 'h-fisik');
    var sel = el('div', 'baris-selisih');
    sel.appendChild(el('span', '', 'Selisih'));
    var selW = el('span', '');
    selW.id = 'h-selisih';
    sel.appendChild(selW);
    hitung.appendChild(sel);

    var err = buatError();
    var b = tombolMemuat('utama', 'Tutup hari');
    b.style.marginTop = '14px';
    hitung.appendChild(b);
    hitung.appendChild(err);
    kanan.appendChild(muncul(hitung, 1));

    tata.appendChild(kiri);
    tata.appendChild(kanan);
    elLayar.appendChild(tata);

    function perbarui(beranimasi) {
      var a = angkaHarga(awal.input.value), f = angkaHarga(fisik.input.value);
      a = isNaN(a) ? 0 : a;
      var seharusnya = a + r.tunai - (r.keluarLaci || 0);
      var set = function (id, v) { var n = document.getElementById(id); if (!n) return; if (beranimasi) digitGulir(n, v); else n.textContent = v; };
      set('h-awal', rupiah(a));
      set('h-tunai', rupiah(r.tunai));
      set('h-keluar', rupiah(r.keluarLaci || 0));
      set('h-seharusnya', rupiah(seharusnya));
      set('h-fisik', isNaN(f) ? '–' : rupiah(f));
      var w = document.getElementById('h-selisih');
      w.textContent = '';
      if (isNaN(f)) { w.appendChild(el('span', 'lencana-selisih kosong', 'Isi uang fisik')); return; }
      w.appendChild(lencanaSelisih(f - seharusnya));
    }
    [awal.input, fisik.input].forEach(function (inp) {
      inp.addEventListener('input', function () { formatRibuan(inp); keadaan.uangAwal = awal.input.value; perbarui(true); });
    });
    perbarui(false);
    setTimeout(function () { (awal.input.value ? fisik.input : awal.input).focus(); }, 50);

    b.addEventListener('click', function () {
      var a = angkaHarga(awal.input.value), f = angkaHarga(fisik.input.value);
      if (isNaN(a)) { tampilSalah(err, 'Isi uang awal untuk kembalian (boleh 0).'); return; }
      if (isNaN(f)) { tampilSalah(err, 'Isi jumlah uang fisik di laci.'); return; }
      var selisih = f - (a + r.tunai - (r.keluarLaci || 0));
      bukaDialogUmum({
        judul: 'Tutup hari ini?',
        sub: (selisih === 0 ? 'Kas sesuai.' : (selisih < 0 ? 'Kas kurang ' + rupiah(-selisih) + '.' : 'Kas lebih ' + rupiah(selisih) + '.')) + ' Setelah ditutup, pesanan baru tidak bisa dicatat sampai warung dibuka lagi.',
        teksYa: 'Ya, tutup hari',
        aksi: function () {
          return kirimJson('/api/tutup', 'POST', { uangAwal: a, uangFisik: f }).then(function (t) {
            keadaan.sesi.tutupHariIni = true;
            keadaan.uangAwal = '';
            setTimeout(function () { elLayar.textContent = ''; elAksi.textContent = ''; kotakSelesaiTutup(t, true); buatNavigasi('cocokkan'); }, 0);
          });
        }
      });
    });
  }

  function kotakSelesaiTutup(t, baru) {
    var w = el('section', 'selesai-tutup');
    if (baru) {
      var svgNS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 64 64');
      svg.setAttribute('class', 'centang-besar');
      svg.setAttribute('aria-hidden', 'true');
      var c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', '32'); c.setAttribute('cy', '32'); c.setAttribute('r', '30');
      var p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M19 33l9 9 17-18');
      svg.appendChild(c); svg.appendChild(p);
      w.appendChild(svg);
      w.appendChild(muncul(el('h2', '', 'Hari ini sudah ditutup'), 3));
      w.appendChild(muncul(el('p', 'catatan-kecil', 'Rekap tersimpan.'), 4));
    }
    w.appendChild(muncul(kotakSudahTutup(t), 5));
    var aksi = el('div', 'aksi-dalam');
    aksi.appendChild(tombol('utama', 'Kembali ke Beranda', function () { pindah('beranda'); }));
    aksi.appendChild(tombol('garis', 'Lihat rekap', function () { keadaan.tabUang = 'ringkasan'; keadaan.periodeUang = 'hari'; keadaan.tanggalUang = null; pindah('tutup-hari'); }));
    w.appendChild(muncul(aksi, 6));
    elLayar.appendChild(w);
  }

  /* ---------- Kasir saat warung tutup ---------- */
  // Warung baru: menu masih kosong
  function kosongMenu() {
    var k = el('div', 'kosong kartu');
    var lingkar = el('div', 'lingkaran');
    lingkar.appendChild(ikon('sendok'));
    k.appendChild(lingkar);
    k.appendChild(el('h2', '', 'Menu warung masih kosong'));
    k.appendChild(el('p', '', 'Tambah minimal 1 menu agar warung tampil ke pelanggan.'));
    k.appendChild(tombol('utama', '+ Tambah menu', function () { pindah('menu'); }));
    return k;
  }

  function kasirTutup() {
    var k = el('div', 'kosong');
    var lingkar = el('div', 'lingkaran');
    lingkar.appendChild(ikon('tutup'));
    k.appendChild(lingkar);
    k.appendChild(el('h2', '', 'Warung sudah ditutup hari ini'));
    k.appendChild(el('p', '', 'Buka warung lagi untuk mencatat pesanan.'));
    k.appendChild(tombol('utama', 'Buka warung lagi', bukaWarungLagi));
    elLayar.appendChild(k);
  }

  /* ---------- Layar 11 · Layar antrean pelanggan ---------- */
  function layarAntreanPelanggan() {
    var w = el('div', 'layar-pelanggan');
    var atas = el('header', 'atas-layar');
    var kembali = el('button', 'kembali-layar');
    kembali.type = 'button';
    kembali.appendChild(ikon('kiri'));
    kembali.appendChild(document.createTextNode('Kembali'));
    kembali.addEventListener('click', function () { pindah(keadaan.sesi.masuk ? 'beranda' : 'mulai'); });
    atas.appendChild(kembali);
    var logo = el('span', 'logo');
    logo.appendChild(ikon('struk'));
    atas.appendChild(logo);
    var nm = el('div');
    var namaEl = el('b', '', namaWarung());
    nm.appendChild(namaEl);
    nm.appendChild(el('small', '', 'Antrean pesanan'));
    atas.appendChild(nm);
    var jam = el('span', 'jam-layar');
    atas.appendChild(jam);
    w.appendChild(atas);

    var sorot = el('section', 'sorot-layar');
    sorot.appendChild(el('span', 'label-sorot', 'Baru saja disajikan'));
    var nomorBesar = el('div', 'nomor-sorot kosong', 'Belum ada');
    nomorBesar.setAttribute('aria-live', 'polite');
    sorot.appendChild(nomorBesar);
    sorot.appendChild(el('span', 'ajak-sorot', 'Silakan ambil pesanan Anda di kasir'));
    sorot.appendChild(el('span', 'pesan-galat-layar', 'Server tidak terhubung. Mencoba lagi…'));
    w.appendChild(sorot);

    var kolom = el('div', 'kolom-layar');
    var wadahKolom = {};
    [['diterima', 'Diterima'], ['dimasak', 'Sedang dimasak'], ['disajikan', 'Disajikan']].forEach(function (k) {
      var c = el('section', 'kolom-status ' + k[0]);
      var h = el('h2');
      h.appendChild(el('span', 'titik'));
      h.appendChild(document.createTextNode(k[1]));
      c.appendChild(h);
      var isi = el('div', 'isi-kolom');
      c.appendChild(isi);
      kolom.appendChild(c);
      wadahKolom[k[0]] = isi;
    });
    w.appendChild(kolom);

    var kaki = el('footer', 'kaki-layar');
    w.appendChild(kaki);
    elLayar.appendChild(w);

    var kotakNomor = {};   // nomor -> elemen
    var sorotLama = null;

    function perbaruiJam() {
      var d = new Date();
      jam.textContent = dua(d.getHours()) + '.' + dua(d.getMinutes());
    }

    function terapkan(data) {
      sorot.classList.remove('galat');
      namaEl.textContent = data.namaWarung || namaWarung();
      // Posisi lama untuk animasi FLIP (kotak pindah kolom dengan halus)
      var posLama = {};
      Object.keys(kotakNomor).forEach(function (n) { posLama[n] = kotakNomor[n].getBoundingClientRect(); });

      var ada = {};
      var urut = data.tiket.slice().sort(function (a, b) { return parseInt(a.nomor, 10) - parseInt(b.nomor, 10); });
      var disajikan = urut.filter(function (t) { return t.status === 'disajikan'; })
        .sort(function (a, b) { return String(b.jam).localeCompare(String(a.jam)) || parseInt(b.nomor, 10) - parseInt(a.nomor, 10); });
      var tampil = urut.filter(function (t) { return t.status !== 'disajikan'; }).concat(disajikan.slice(0, 6));

      tampil.forEach(function (t) {
        ada[t.nomor] = true;
        var k = kotakNomor[t.nomor];
        if (!k) {
          k = el('span', 'kotak-layar baru', t.nomor);
          kotakNomor[t.nomor] = k;
        }
        k.className = 'kotak-layar ' + t.status + (posLama[t.nomor] ? '' : ' baru');
        wadahKolom[t.status].appendChild(k);
      });
      // Urutan di kolom disajikan: terbaru di atas
      disajikan.slice(0, 6).forEach(function (t) { wadahKolom.disajikan.appendChild(kotakNomor[t.nomor]); });
      Object.keys(kotakNomor).forEach(function (n) {
        if (!ada[n]) { kotakNomor[n].remove(); delete kotakNomor[n]; }
      });
      ['diterima', 'dimasak', 'disajikan'].forEach(function (s) {
        var c = wadahKolom[s];
        var kosong = c.querySelector('.kosong-kolom');
        var jumlah = c.querySelectorAll('.kotak-layar').length;
        if (!jumlah && !kosong) c.appendChild(el('span', 'kosong-kolom', '–'));
        if (jumlah && kosong) kosong.remove();
      });

      if (gerakBoleh()) {
        Object.keys(posLama).forEach(function (n) {
          var k = kotakNomor[n];
          if (!k) return;
          var baru = k.getBoundingClientRect();
          var dx = posLama[n].left - baru.left, dy = posLama[n].top - baru.top;
          if (dx || dy) {
            k.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(0.34, 1.45, 0.64, 1)' });
          }
        });
      }

      // Nomor terbaru yang disajikan
      var terbaru = disajikan[0] ? disajikan[0].nomor : null;
      if (terbaru !== sorotLama) {
        nomorBesar.textContent = terbaru || 'Belum ada';
        nomorBesar.classList.toggle('kosong', !terbaru);
        if (sorotLama !== null && terbaru) {
          nomorBesar.classList.remove('balik'); void nomorBesar.offsetWidth; nomorBesar.classList.add('balik');
          sorot.classList.remove('bersinar'); void sorot.offsetWidth; sorot.classList.add('bersinar');
        }
        sorotLama = terbaru;
      }
    }

    function muat() {
      if (!document.body.contains(w)) return;
      var slugLayar = keadaan.idRute || (keadaan.sesi.akun && keadaan.sesi.akun.slug);
      fetch(slugLayar ? '/api/w/' + encodeURIComponent(slugLayar) + '/layar' : '/api/layar')
        .then(function (r) {
          if (!r.ok) throw new Error('server');
          return r.json();
        })
        .then(function (d) {
          if (!d || !Array.isArray(d.tiket)) throw new Error('data');
          terapkan(d);
        })
        .catch(function () {
          // Server mati atau masih versi lama: tampilkan pesan yang jelas, coba lagi 4 detik kemudian
          sorot.classList.add('galat');
          nomorBesar.textContent = 'Data belum bisa dimuat';
          nomorBesar.classList.add('kosong');
          sorotLama = null;
        });
      perbaruiJam();
    }
    sorotLama = null;
    muat();
    if (keadaan.pewaktuLayar) clearInterval(keadaan.pewaktuLayar);
    keadaan.pewaktuLayar = setInterval(muat, 4000);
  }

  /* =========================================================
     Tahap 5 · Pesanan online: sisi pemilik
     ========================================================= */
  IKON.keranjang = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11h11l2-8H6.3"/><circle cx="9.5" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>';
  IKON.salin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>';
  IKON.lonceng = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>';

  // Waktu datang: '0' = sudah di tempat, '1'–'60' = menit lagi (data lama: 'secepatnya')
  // "Datang 19.52" / "Sudah di tempat" / "Secepatnya" — satu label pendek
  function jamDatangSingkat(t) {
    var v = t.datang;
    if (v === '0' || v === 0) return 'Sudah di tempat';
    if (v === 'secepatnya') return 'Secepatnya';
    var n = parseInt(v, 10);
    if (isNaN(n) || !t.jamPesan || !/^\d{1,2}[:.]\d{2}$/.test(t.jamPesan)) return 'Datang ' + labelDatang(v, t.jamPesan).toLowerCase();
    var p = t.jamPesan.split(/[:.]/);
    var total = parseInt(p[0], 10) * 60 + parseInt(p[1], 10) + n;
    return 'Datang ' + dua(Math.floor(total / 60) % 24) + '.' + dua(total % 60);
  }

  function labelDatang(v, jamPesan) {
    if (v === undefined || v === null || v === '') return '-';
    if (v === 'secepatnya') return 'Secepatnya';
    var n = parseInt(v, 10);
    if (isNaN(n)) return '-';
    if (n === 0) return 'Sudah di tempat';
    var teks = n === 60 ? '±1 jam lagi' : '±' + n + ' menit lagi';
    if (jamPesan && /^\d{1,2}[:.]\d{2}$/.test(jamPesan)) {
      var p = jamPesan.split(/[:.]/);
      var total = parseInt(p[0], 10) * 60 + parseInt(p[1], 10) + n;
      teks += ' (sekitar ' + dua(Math.floor(total / 60) % 24) + '.' + dua(total % 60) + ')';
    }
    return teks;
  }
  var ALASAN_TOLAK = ['Menu habis', 'Warung sedang penuh', 'Warung akan tutup', 'Data pemesan tidak jelas'];

  function bagianPesananOnline() {
    var daftar = tiketMenunggu();
    if (!daftar.length) return null;
    var w = el('section', 'bagian-online');
    var jb = el('div', 'judul-bagian');
    var h = el('h2');
    h.appendChild(ikon('lonceng'));
    h.appendChild(document.createTextNode('Pesanan online menunggu'));
    h.appendChild(el('span', 'hitung-online', String(daftar.length)));
    jb.appendChild(h);
    w.appendChild(jb);
    var grid = el('div', 'grid-online');
    daftar.forEach(function (t, i) { grid.appendChild(muncul(kartuPesananOnline(t), i)); });
    w.appendChild(grid);
    return w;
  }

  function kartuPesananOnline(t) {
    var k = el('article', 'kartu-online');
    var atas = el('div', 'atas-online');
    var nm = el('div');
    nm.appendChild(el('b', '', t.pelanggan ? t.pelanggan.nama : 'Pelanggan'));
    atas.appendChild(nm);
    atas.appendChild(el('span', 'chip online', jamDatangSingkat(t)));
    k.appendChild(atas);
    k.appendChild(el('p', 'isi-online', semuaItem(t)));
    if (t.catatan) k.appendChild(el('span', 'chip catatan', t.catatan));
    if (t.dibuatMs) {
      var hm = el('p', 'hitung-tolak');
      hm.appendChild(ikon('jam'));
      var sisaEl = el('span');
      sisaEl.dataset.sampai = String(t.dibuatMs + 30 * 60 * 1000);
      sisaEl.dataset.format = 'tolak';
      hm.appendChild(sisaEl);
      k.appendChild(hm);
      mulaiHitungMundur(0);
    }
    var bawah = el('div', 'bawah-online');
    bawah.appendChild(el('b', '', rupiah(t.total)));
    var tolak = tombol('garis-merah', 'Tolak', function () { bukaDialogTolak(t); });
    var terima = tombolMemuat('utama', 'Terima');
    var err = buatError();
    terima.addEventListener('click', function () {
      terima.classList.add('memuat');
      kirimJson('/api/tiket/' + encodeURIComponent(t.id) + '/terima', 'POST')
        .then(function (baru) {
          keadaan.pesanSukses = 'Pesanan ' + (t.pelanggan ? t.pelanggan.nama : '') + ' diterima dengan nomor antrean ' + baru.nomor + '.';
          return muatData();
        })
        .then(function () { tampilkan(ruteSekarang()); })
        .catch(function (x) { terima.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    var tb = el('div', 'tombol-online');
    tb.appendChild(tolak);
    tb.appendChild(terima);
    bawah.appendChild(tb);
    k.appendChild(bawah);
    k.appendChild(err);
    return k;
  }

  function bukaDialogTolak(t) {
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog');
    d.setAttribute('role', 'alertdialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var h = el('h2', '', 'Tolak pesanan ' + (t.pelanggan ? t.pelanggan.nama : '') + '?');
    h.id = 'judul-dialog';
    d.appendChild(h);
    d.appendChild(el('p', 'sub-dialog', 'Alasan tampil ke pelanggan.'));
    var pilihan = el('div', 'pilihan-alasan');
    pilihan.setAttribute('role', 'radiogroup');
    var dipilih = null;
    ALASAN_TOLAK.forEach(function (a) {
      var b = el('button', 'opsi-bayar');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.appendChild(el('span', 'radio'));
      b.appendChild(el('b', '', a));
      b.addEventListener('click', function () {
        dipilih = a;
        pilihan.querySelectorAll('.opsi-bayar').forEach(function (x) { var on = x === b; x.classList.toggle('pilih', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
      });
      pilihan.appendChild(b);
    });
    d.appendChild(pilihan);
    var err = buatError();
    var baris = el('div', 'tombol-dialog');
    var batal = tombol('garis', 'Batal', tutupDialog);
    var ya = tombolMemuat('merah', 'Tolak pesanan');
    ya.addEventListener('click', function () {
      if (!dipilih) { tampilSalah(err, 'Pilih alasan penolakan.'); return; }
      ya.classList.add('memuat');
      kirimJson('/api/tiket/' + encodeURIComponent(t.id) + '/tolak', 'POST', { alasan: dipilih })
        .then(function () { keadaan.pesanSukses = 'Pesanan ditolak. Pelanggan melihat alasannya di halaman lacak.'; return muatData(); })
        .then(function () {
          tutupDialog(true);
          if (ruteSekarang() === 'tiket') pindah('antrean'); else tampilkan(ruteSekarang());
        })
        .catch(function (x) { ya.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    baris.appendChild(batal);
    baris.appendChild(ya);
    d.appendChild(baris);
    d.appendChild(err);
    latar.appendChild(d);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutupDialog(); });
    document.body.appendChild(latar);
    elDialog = latar;
    batal.focus();
  }

  function kartuPemesan(t) {
    var k = el('section', 'kartu kartu-pemesan');
    var kk = el('div', 'kartu-kepala');
    kk.appendChild(ikon('orang'));
    kk.appendChild(el('h2', '', 'Pesanan online'));
    k.appendChild(kk);
    [['Pemesan', t.pelanggan ? t.pelanggan.nama : '-'], ['Datang', jamDatangSingkat(t)]].forEach(function (r) {
      var b = el('div', 'baris-ringkas');
      b.appendChild(el('span', '', r[0]));
      b.appendChild(el('span', '', r[1]));
      k.appendChild(b);
    });
    return k;
  }

  function detailOnlineMenunggu(t) {
    var w = el('div', 'tata-tiket');
    var kiri = el('div', 'kolom-kiri');
    var kanan = el('div', 'kolom-kanan');
    var kartu = el('section', 'kartu ringkas-tiket');
    var atas = el('div', 'atas-tiket');
    var lg = el('span', 'lingkar-kecil');
    lg.appendChild(ikon('keranjang'));
    atas.appendChild(lg);
    var j = el('div');
    j.appendChild(el('b', '', { ditolak: 'Pesanan online ditolak', dibatalkan: 'Dibatalkan pelanggan', 'dibatalkan-warung': 'Dibatalkan warung', kedaluwarsa: 'QRIS tidak dibayar', 'menunggu-bayar': 'Menunggu pelanggan membayar QRIS' }[t.status] || 'Pesanan online menunggu'));
    j.appendChild(el('small', '', 'Dipesan ' + jamTitik(t.jamPesan) + ' · ' + tanggalTiket(t)));
    atas.appendChild(j);
    kartu.appendChild(atas);
    kartu.appendChild(el('div', 'garis-pemisah'));
    t.items.forEach(function (it) {
      var b = el('div', 'baris-item');
      b.appendChild(el('span', '', it.jumlah + 'x ' + it.nama));
      b.appendChild(el('span', 'harga', rupiah(it.harga * it.jumlah)));
      kartu.appendChild(b);
    });
    if (t.catatan) kartu.appendChild(el('span', 'chip catatan', t.catatan));
    kartu.appendChild(el('div', 'garis-pemisah'));
    var tot = el('div', 'baris-total');
    tot.appendChild(el('span', '', 'Total'));
    tot.appendChild(el('span', '', rupiah(t.total)));
    kartu.appendChild(tot);
    kiri.appendChild(muncul(kartu, 0));
    kiri.appendChild(muncul(kartuPemesan(t), 1));
    if (t.status === 'ditolak') {
      kanan.appendChild(muncul(el('p', 'pesan-kuning', (t.ditolakOtomatis ? 'Ditolak otomatis pukul ' : 'Ditolak pukul ') + jamTitik(t.waktuStatus && t.waktuStatus.ditolak) + ' · alasan: ' + (t.alasanTolak || '-')), 2));
    } else if (t.status === 'dibatalkan-warung') {
      kanan.appendChild(muncul(el('p', 'pesan-kuning', 'Dibatalkan warung pukul ' + jamTitik(t.waktuStatus && t.waktuStatus['dibatalkan-warung']) + ' · alasan: ' + (t.alasanBatal || '-') + (t.danaKembali ? '. Dana ' + rupiah(t.danaKembali.nominal) + ' dikembalikan ke pelanggan.' : '.')), 2));
    } else if (t.status === 'dibatalkan') {
      kanan.appendChild(muncul(el('p', 'pesan-kuning', 'Pelanggan membatalkan pesanan pukul ' + jamTitik(t.waktuStatus && t.waktuStatus.dibatalkan) + '.'), 2));
    } else if (t.status === 'kedaluwarsa') {
      kanan.appendChild(muncul(el('p', 'pesan-kuning', 'QRIS tidak dibayar dalam 15 menit, pesanan batal otomatis.'), 2));
    } else if (t.status === 'menunggu-bayar') {
      kanan.appendChild(muncul(el('p', 'pesan-kuning', 'Masuk antrean setelah QRIS dibayar.'), 2));
    } else {
      kanan.appendChild(muncul(kartuPesananOnline(t), 2));
    }
    w.appendChild(kiri);
    w.appendChild(kanan);
    elLayar.appendChild(w);
  }

  // Beranda & Antrean pemilik memeriksa pesanan baru setiap 10 detik
  function tandaTiket() {
    return keadaan.tiket.map(function (t) { return t.id + t.status + t.bayar; }).join('|');
  }

  function mulaiPantauOnline(rute) {
    if (keadaan.pewaktuPemilik) clearInterval(keadaan.pewaktuPemilik);
    keadaan.pewaktuPemilik = setInterval(function () {
      if (elDialog || document.hidden || ruteSekarang() !== rute) return;
      var aktif = document.activeElement;
      if (aktif && (aktif.tagName === 'INPUT' || aktif.tagName === 'TEXTAREA')) return;
      var lama = tandaTiket();
      var menungguLama = tiketMenunggu().length;
      ambil('/api/tiket').then(function (d) {
        keadaan.tiket = Array.isArray(d) ? d : keadaan.tiket;
        if (tandaTiket() !== lama && ruteSekarang() === rute && !elDialog) {
          if (tiketMenunggu().length > menungguLama) keadaan.pesanSukses = 'Ada pesanan online baru.';
          var y = window.scrollY;
          tampilkan(rute);
          window.scrollTo(0, y);
        }
      }).catch(function () { /* coba lagi nanti */ });
    }, 10000);
  }

  /* =========================================================
     Tahap 5 · Sisi pelanggan (tanpa akun)
     ========================================================= */
  var SIMPAN_KP = 'tiketDigital.keranjang';
  try { localStorage.removeItem('tiketDigital.pesananku'); } catch (e) { /* data lama Tahap 5 */ }
  keadaan.plg = { masuk: false };

  // Kolom username + aturannya (dipakai pemilik & pelanggan)
  function cekUsername(u) {
    u = String(u || '').trim().toLowerCase();
    if (!/^[a-z0-9._]{4,20}$/.test(u)) return 'Username 4–20 karakter: huruf kecil, angka, titik, atau garis bawah.';
    if (/^[0-9]+$/.test(u)) return 'Username tidak boleh angka semua.';
    return null;
  }
  function kolomUsername(id, nilai) {
    var k = kolomIsian({ label: 'Username', id: id, ikon: 'orang', placeholder: 'Contoh: rina.anugerah', maxlength: 20, autocomplete: 'username', autocapitalize: 'none', nilai: nilai });
    k.input.addEventListener('input', function () {
      var v = k.input.value.toLowerCase().replace(/\s/g, '');
      if (v !== k.input.value) k.input.value = v;
    });
    k.appendChild(el('small', 'bantuan-isian', '4–20 huruf kecil, angka, titik (.) atau garis bawah (_). Dipakai untuk masuk.'));
    return k;
  }

  function hpSamar(hp) { return hp ? hp.slice(0, 4) + '••••' + hp.slice(-3) : ''; }

  function muatPelanggan() {
    return ambil('/api/pelanggan/saya').then(function (p) { keadaan.plg = p || { masuk: false }; })
      .catch(function () { keadaan.plg = { masuk: false }; });
  }

  function keluarPelanggan() {
    return kirimJson('/api/pelanggan/keluar', 'POST', {}).catch(function () {}).then(function () {
      keadaan.plg = { masuk: false };
      keadaan.kp.nama = ''; keadaan.kp.hp = ''; keadaan.kp.keranjang = {}; keadaan.kp.catatan = '';
      simpanKp();
      pindah('pesan');
    });
  }

  // Pergi ke layar Masuk/Daftar, lalu kembali ke rute asal setelah berhasil
  function keMasukPelanggan(mode) {
    var r = ruteSekarang();
    keadaan.kembaliPlg = r === 'lacak' && keadaan.idRute ? 'lacak/' + keadaan.idRute : (r === 'masuk-plg' || r === 'mulai' ? (keadaan.kp.slug ? 'pesan' : 'warung') : r);
    keadaan.plgAlur = { mode: mode || 'masuk', langkah: 'isi', hp: '', nama: '', token: null };
    if (r === 'masuk-plg') tampilkan('masuk-plg'); else pindah('masuk-plg');
  }

  function setelahMasukPelanggan(p) {
    keadaan.plg = { masuk: true, hp: p.hp, nama: p.nama, username: p.username || '', aktif: 0 };
    keadaan.kp.nama = p.nama;
    simpanKp();
    var tujuan = keadaan.kembaliPlg || (keadaan.kp.slug ? 'pesan' : 'warung');
    keadaan.kembaliPlg = null;
    keadaan.plgAlur = null;
    keadaan.pesanPlg = 'Halo, ' + p.nama + '! Anda sudah masuk.';
    muatPelanggan().then(function () {
      if (ruteSekarang() === tujuan) tampilkan(tujuan); else pindah(tujuan);
    });
  }

  function kolomPin(label, id, otomatis) {
    return kolomIsian({ label: label, id: id, ikon: 'gembok', type: 'password', maxlength: 64, autocomplete: otomatis || 'current-password',
      placeholder: otomatis === 'new-password' ? 'Minimal 6 karakter, bebas huruf/angka/simbol' : 'Kata sandi Anda' });
  }

  /* ---------- Layar pelanggan · Masuk / Daftar / Lupa kata sandi ---------- */
  function layarMasukPelanggan() {
    if (keadaan.plg.masuk) { history.replaceState(null, '', '#pesan'); tampilkan('pesan'); return; }
    var alur = keadaan.plgAlur || (keadaan.plgAlur = { mode: 'masuk', langkah: 'isi', hp: '', nama: '', token: null });
    var judulKepala = alur.mode === 'daftar' ? 'Daftar' : (alur.mode === 'lupa' ? 'Lupa kata sandi' : 'Masuk');
    kepalaPelanggan(judulKepala, 'mulai');
    var isi = el('main', 'isi-pelanggan sempit');
    elLayar.appendChild(isi);
    if (alur.langkah === 'kode') {
      var kk = el('section', 'kartu kartu-masuk-plg');
      kk.appendChild(komponenVerifikasi({
        hp: alur.hpSamar || alur.hp,
        cek: function (k) { return kirimJson('/api/pelanggan/cek-kode', 'POST', alur.mode === 'lupa' ? { id: alur.hp, tujuan: 'lupa', kode: k } : { hp: alur.hp, kode: k }); },
        kirimUlang: function () { return kirimJson('/api/pelanggan/kode', 'POST', alur.mode === 'lupa' ? { id: alur.hp, tujuan: 'lupa' } : { hp: alur.hp, username: alur.username, tujuan: 'daftar' }); },
        teksBenar: alur.mode === 'lupa' ? 'Sekarang buat kata sandi baru Anda.' : 'Tinggal satu langkah: buat kata sandi.',
        labelLanjut: alur.mode === 'lupa' ? 'Buat kata sandi baru' : 'Buat kata sandi',
        lanjut: function (h) { alur.token = h.token; alur.langkah = 'pin'; gantiLangkah('masuk-plg'); }
      }));
      var ganti = el('button', 'tautan tengah-blok', alur.mode === 'lupa' ? 'Ganti username/nomor HP' : 'Ganti nomor HP');
      ganti.type = 'button';
      ganti.addEventListener('click', function () { alur.langkah = 'isi'; gantiLangkah('masuk-plg'); });
      kk.appendChild(ganti);
      isi.appendChild(kk);
      return;
    }
    var kartu = el('section', 'kartu kartu-masuk-plg');
    isi.appendChild(muncul(kartu, 0));
    var err = buatError('error-masuk-plg');

    function gantiMode(m) {
      keadaan.plgAlur = { mode: m, langkah: 'isi', hp: alur.hp, nama: alur.nama, username: alur.username, token: null };
      tampilkan('masuk-plg');
    }

    // Tab Masuk | Daftar
    if (alur.mode !== 'lupa' && alur.langkah === 'isi') {
      var tab = el('div', 'tab-plg');
      tab.setAttribute('role', 'tablist');
      [['masuk', 'Masuk'], ['daftar', 'Daftar']].forEach(function (x) {
        var b = el('button', 'tab-plg-item' + (alur.mode === x[0] ? ' aktif' : ''), x[1]);
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', alur.mode === x[0] ? 'true' : 'false');
        b.addEventListener('click', function () { if (alur.mode !== x[0]) gantiMode(x[0]); });
        tab.appendChild(b);
      });
      kartu.appendChild(tab);
    }

    var lg = el('div', 'lingkaran');
    lg.appendChild(ikon(alur.langkah === 'pin' ? 'gembok' : (alur.mode === 'daftar' ? 'orang' : 'telepon')));
    kartu.appendChild(lg);

    var form = el('form', 'form-plg');
    form.noValidate = true;
    var tombolUtama;

    if (alur.langkah === 'pin') {
      kartu.appendChild(el('h2', '', alur.mode === 'lupa' ? 'Buat kata sandi baru' : 'Buat kata sandi'));
      kartu.appendChild(el('p', 'catatan-kecil', 'Nomor ' + hpSamar(alur.hpSamar || alur.hp) + ' sudah terverifikasi. Bebas pakai huruf, angka, atau simbol, minimal 6 karakter. Kata sandi ini dipakai untuk masuk dari HP atau laptop mana pun.'));
      var p1 = kolomPin('Kata sandi', 'plg-pin', 'new-password');
      var p2 = kolomPin('Ulangi kata sandi', 'plg-pin2', 'new-password');
      form.appendChild(p1); form.appendChild(p2);
      tombolUtama = tombolMemuat('utama', alur.mode === 'lupa' ? 'Simpan & masuk' : 'Buat akun');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var pin = p1.input.value, pin2 = p2.input.value;
        if (pin.length < 6) { tampilSalah(err, 'Kata sandi minimal 6 karakter.'); return; }
        if (/^(.)\1+$/.test(pin) || ['123456', '1234567', '12345678', 'qwerty', 'password', '654321'].indexOf(pin.toLowerCase()) >= 0) { tampilSalah(err, 'Kata sandi terlalu mudah ditebak. Pakai kombinasi lain.'); return; }
        if (pin !== pin2) { tampilSalah(err, 'Kedua kata sandi tidak sama.'); return; }
        tombolUtama.classList.add('memuat');
        var url = alur.mode === 'lupa' ? '/api/pelanggan/pin-baru' : '/api/pelanggan/daftar';
        kirimJson(url, 'POST', { token: alur.token, pin: pin, nama: alur.nama })
          .then(setelahMasukPelanggan)
          .catch(function (x) { tombolUtama.classList.remove('memuat'); tampilSalah(err, x.message); });
      });
    } else if (alur.mode === 'daftar') {
      kartu.appendChild(el('h2', '', 'Daftar akun pelanggan'));
      kartu.appendChild(el('p', 'catatan-kecil', 'Kode 6 angka dikirim ke HP Anda.'));
      var nm = kolomIsian({ label: 'Nama', id: 'plg-nama', ikon: 'orang', placeholder: 'Nama untuk dipanggil', maxlength: 30, autocomplete: 'name', nilai: alur.nama });
      var usnD = kolomUsername('plg-usn', alur.username);
      var hpD = kolomIsian({ label: 'Nomor HP', id: 'plg-hp', ikon: 'telepon', placeholder: '08xxxxxxxxxx', inputmode: 'numeric', autocomplete: 'tel', nilai: /^\d+$/.test(alur.hp || '') ? alur.hp : '' });
      form.appendChild(nm); form.appendChild(usnD); form.appendChild(hpD);
      tombolUtama = tombolMemuat('utama', 'Kirim kode');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nama = nm.input.value.trim();
        var nomor = hpD.input.value.replace(/[^0-9]/g, '');
        var usnV = usnD.input.value.trim().toLowerCase();
        if (nama.length < 2) { tampilSalah(err, 'Isi nama Anda (minimal 2 huruf).'); return; }
        var salahU = cekUsername(usnV);
        if (salahU) { tampilSalah(err, salahU); return; }
        if (!/^08[0-9]{8,12}$/.test(nomor)) { tampilSalah(err, 'Nomor HP harus diawali 08 dan berisi 10–14 angka.'); return; }
        alur.nama = nama; alur.hp = nomor; alur.username = usnV; alur.hpSamar = nomor;
        tampilSalah(err, '');
        tombolUtama.classList.add('memuat');
        kirimJson('/api/pelanggan/kode', 'POST', { hp: nomor, username: usnV, tujuan: 'daftar' }).then(function () {
          tombolUtama.classList.remove('memuat');
          alur.langkah = 'kode'; gantiLangkah('masuk-plg');
        }).catch(function (x) { tombolUtama.classList.remove('memuat'); tampilSalah(err, x.message); });
      });
    } else if (alur.mode === 'lupa') {
      kartu.appendChild(el('h2', '', 'Lupa kata sandi'));
      kartu.appendChild(el('p', 'catatan-kecil', 'Kode 6 angka dikirim ke HP terdaftar.'));
      var hpL = kolomIsian({ label: 'Username atau No HP', id: 'plg-hp', ikon: 'orang', placeholder: 'Contoh: sari atau 0812xxxxxxxx', autocomplete: 'username', autocapitalize: 'none', nilai: alur.hp });
      form.appendChild(hpL);
      tombolUtama = tombolMemuat('utama', 'Kirim kode');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var idL = hpL.input.value.trim();
        if (!idL) { tampilSalah(err, 'Isi username atau nomor HP akun Anda.'); return; }
        alur.hp = idL;
        tampilSalah(err, '');
        tombolUtama.classList.add('memuat');
        kirimJson('/api/pelanggan/kode', 'POST', { id: idL, tujuan: 'lupa' }).then(function (h) {
          alur.hpSamar = h.hpSamar;
          tombolUtama.classList.remove('memuat');
          alur.langkah = 'kode'; gantiLangkah('masuk-plg');
        }).catch(function (x) { tombolUtama.classList.remove('memuat'); tampilSalah(err, x.message); });
      });
    } else {
      kartu.appendChild(el('h2', '', 'Masuk ke akun Anda'));
      var hpM = kolomIsian({ label: 'Username atau No HP', id: 'plg-hp', ikon: 'orang', placeholder: 'Contoh: sari atau 0812xxxxxxxx', autocomplete: 'username', autocapitalize: 'none', nilai: alur.hp });
      var pin = kolomPin('Kata sandi', 'plg-pin');
      form.appendChild(hpM); form.appendChild(pin);
      tombolUtama = tombolMemuat('utama', 'Masuk');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var idM = hpM.input.value.trim();
        if (!idM) { tampilSalah(err, 'Isi username atau nomor HP.'); return; }
        if (!pin.input.value) { tampilSalah(err, 'Isi kata sandi Anda.'); return; }
        alur.hp = idM;
        tombolUtama.classList.add('memuat');
        kirimJson('/api/pelanggan/masuk', 'POST', { id: idM, pin: pin.input.value })
          .then(setelahMasukPelanggan)
          .catch(function (x) { tombolUtama.classList.remove('memuat'); pin.input.value = ''; tampilSalah(err, x.message); });
      });
    }
    tombolUtama.type = 'submit';
    tombolUtama.style.marginTop = '12px';
    form.appendChild(tombolUtama);
    form.appendChild(err);
    kartu.appendChild(form);

    var bawah = el('div', 'bawah-plg');
    function tautan(teks, aksi) { var t = el('button', 'tautan', teks); t.type = 'button'; t.addEventListener('click', aksi); bawah.appendChild(t); }
    if (alur.mode === 'masuk') tautan('Lupa kata sandi?', function () { gantiMode('lupa'); });
    if (alur.mode === 'lupa' || alur.langkah === 'pin') tautan('Kembali ke halaman masuk', function () { gantiMode('masuk'); });
    if (alur.langkah === 'isi') tautan('Lihat menu dulu', function () { pindah('pesan'); });
    kartu.appendChild(bawah);
    setTimeout(function () { var f = form.querySelector('input'); if (f && laptop()) f.focus(); }, 60);
  }

  function ajakMasuk(wadah, judul, teks) {
    var k = el('section', 'kartu kartu-masuk-plg');
    var lg = el('div', 'lingkaran');
    lg.appendChild(ikon('orang'));
    k.appendChild(lg);
    k.appendChild(el('h2', '', judul));
    k.appendChild(el('p', 'catatan-kecil', teks));
    var dua2 = el('div', 'dua-tombol');
    dua2.appendChild(tombol('garis', 'Daftar', function () { keMasukPelanggan('daftar'); }));
    dua2.appendChild(tombol('utama', 'Masuk', function () { keMasukPelanggan('masuk'); }));
    k.appendChild(dua2);
    wadah.appendChild(muncul(k, 0));
  }

  // Kartu akun: nama (bisa diubah), nomor HP, Keluar
  function kartuAkunPelanggan() {
    var k = el('section', 'kartu kartu-akun-plg');
    k.appendChild(barisAkunPelanggan());
    var ubah = el('button', 'tautan', 'Ubah nama');
    ubah.type = 'button';
    var err = buatError();
    ubah.addEventListener('click', function () {
      if (k.querySelector('.ubah-nama')) return;
      var f = el('div', 'ubah-nama');
      var nm = kolomIsian({ label: 'Nama', id: 'plg-ubah-nama', ikon: 'orang', maxlength: 30, nilai: keadaan.plg.nama });
      f.appendChild(nm);
      var simpan = tombolMemuat('utama', 'Simpan nama');
      simpan.addEventListener('click', function () {
        simpan.classList.add('memuat');
        kirimJson('/api/pelanggan/nama', 'PUT', { nama: nm.input.value }).then(function (h) {
          keadaan.plg.nama = h.nama; keadaan.kp.nama = h.nama; simpanKp();
          tampilkan('pesananku');
        }).catch(function (x) { simpan.classList.remove('memuat'); tampilSalah(err, x.message); });
      });
      f.appendChild(simpan);
      f.appendChild(err);
      k.appendChild(f);
      ubah.remove();
      nm.input.focus();
    });
    ubah.remove();
    var atur = el('button', 'baris-akun');
    atur.type = 'button';
    var lg = el('span', 'lingkar-kecil'); lg.appendChild(ikon('atur')); atur.appendChild(lg);
    var tk = el('span', 'teks'); tk.appendChild(el('b', '', 'Pengaturan akun')); atur.appendChild(tk);
    atur.appendChild(ikon('kanan', 'panah'));
    atur.addEventListener('click', function () { pindah('pengaturan-plg'); });
    k.appendChild(atur);
    k.appendChild(barisPasang());
    return k;
  }

  // Baris "Masuk sebagai ..." + tombol Keluar
  function barisAkunPelanggan() {
    var r = el('div', 'akun-plg');
    var lg = el('span', 'inisial', (keadaan.plg.nama || '?').trim().charAt(0).toUpperCase() || '?');
    if (keadaan.plg.foto) {
      var img = el('img'); img.alt = ''; img.src = keadaan.plg.foto;
      lg.textContent = ''; lg.appendChild(img);
    }
    r.appendChild(lg);
    var t = el('div', 'teks');
    t.appendChild(el('b', '', keadaan.plg.nama || 'Pelanggan'));
    if (keadaan.plg.username) t.appendChild(el('small', '', '@' + keadaan.plg.username));
    r.appendChild(t);
    var kl = el('button', 'tautan-merah');
    kl.type = 'button';
    kl.appendChild(ikon('keluar'));
    kl.appendChild(document.createTextNode('Keluar'));
    kl.addEventListener('click', keluarPelanggan);
    r.appendChild(kl);
    return r;
  }

  function bacaSimpan(kunci, awal) {
    try { var v = JSON.parse(localStorage.getItem(kunci)); return v || awal; } catch (e) { return awal; }
  }
  function tulisSimpan(kunci, nilai) {
    try { localStorage.setItem(kunci, JSON.stringify(nilai)); } catch (e) { /* abaikan */ }
  }

  keadaan.kp = bacaSimpan(SIMPAN_KP, null) || { keranjang: {}, catatan: '', nama: '', hp: '', datang: '15' };
  if (!keadaan.kp.keranjangPer) keadaan.kp.keranjangPer = {};
  keadaan.wPlg = null; // warung yang sedang dibuka pelanggan
  if (!/^\d+$/.test(String(keadaan.kp.datang)) || +keadaan.kp.datang > 60) keadaan.kp.datang = '15';
  if (!keadaan.kp.keranjang) keadaan.kp.keranjang = {};
  keadaan.menuPublik = [];
  keadaan.kpKategori = 'Semua';
  keadaan.kpCari = '';

  function simpanKp() { tulisSimpan(SIMPAN_KP, keadaan.kp); }

  function menuPublikCari(id) {
    for (var i = 0; i < keadaan.menuPublik.length; i++) if (keadaan.menuPublik[i].id === id) return keadaan.menuPublik[i];
    return null;
  }

  function isiKeranjang() {
    var hasil = [];
    Object.keys(keadaan.kp.keranjang).forEach(function (id) {
      var m = menuPublikCari(id);
      if (m) hasil.push({ menu: m, jumlah: keadaan.kp.keranjang[id] });
      else delete keadaan.kp.keranjang[id]; // menu sudah tidak dijual
    });
    return hasil;
  }

  function totalKp() {
    return isiKeranjang().reduce(function (j, x) { return j + x.menu.harga * x.jumlah; }, 0);
  }
  function porsiKp() {
    return isiKeranjang().reduce(function (j, x) { return j + x.jumlah; }, 0);
  }

  // Pindah warung: simpan keranjang warung lama, ambil keranjang warung baru
  function pilihWarungPlg(slug) {
    var kp = keadaan.kp;
    if (kp.slug === slug) return;
    if (kp.slug) { kp.keranjangPer[kp.slug] = { keranjang: kp.keranjang, catatan: kp.catatan }; }
    var simpan = kp.keranjangPer[slug] || { keranjang: {}, catatan: '' };
    kp.keranjang = simpan.keranjang || {};
    kp.catatan = simpan.catatan || '';
    kp.slug = slug;
    keadaan.wPlg = null;
    keadaan.kpCari = '';
    keadaan.kpKategori = 'Semua';
    simpanKp();
  }

  function namaWarungPlg() { return (keadaan.wPlg && keadaan.wPlg.nama) || 'Tiket Digital'; }

  function bisaPesan() {
    if (!keadaan.wPlg) return 'Pilih warung dulu.';
    if (keadaan.wPlg.tutupHariIni) return 'Maaf, ' + keadaan.wPlg.nama + ' sudah tutup hari ini. Silakan pesan lagi besok atau pilih warung lain.';
    if (!warungBuka(keadaan.wPlg)) return 'Maaf, ' + keadaan.wPlg.nama + ' sedang tutup (' + keteranganBuka(keadaan.wPlg) + '). Anda bisa melihat menu, tapi belum bisa memesan.';
    if (!keadaan.wPlg.menu.length) return keadaan.wPlg.nama + ' belum mengisi menu.';
    return null;
  }

  function kepalaPelanggan(judul, kembaliKe) {
    var h = el('header', 'kepala-pelanggan');
    if (kembaliKe) {
      var b = el('button', 'tombol-kembali');
      b.type = 'button';
      b.appendChild(ikon('kiri'));
      b.setAttribute('aria-label', 'Kembali');
      b.appendChild(el('span', 'hanya-laptop-teks', 'Kembali'));
      b.addEventListener('click', function () { pindah(kembaliKe); });
      h.appendChild(b);
    }
    var merek = el('div', 'merek-pelanggan');
    var logo = el('span', 'logo');
    var fotoW = keadaan.wPlg && keadaan.wPlg.fotoProfil && (ruteSekarang() === 'pesan' || ruteSekarang() === 'keranjang') ? keadaan.wPlg.fotoProfil : null;
    if (fotoW) { logo.classList.add('ada-foto'); var lf = el('img'); lf.alt = ''; lf.src = fotoW; lf.onerror = function () { logo.classList.remove('ada-foto'); logo.textContent = ''; logo.appendChild(ikon('struk')); }; logo.appendChild(lf); }
    else logo.appendChild(ikon('struk'));
    merek.appendChild(logo);
    var tx = el('div');
    tx.appendChild(el('b', '', judul || namaWarungPlg()));
    // Subjudul hanya bila menambah info (nama warung di keranjang/pengaturan); tanpa "Tiket Digital"
    if (judul && keadaan.wPlg && ['warung', 'pesananku', 'masuk-plg', 'lacak'].indexOf(ruteSekarang()) < 0) tx.appendChild(el('small', '', namaWarungPlg()));
    merek.appendChild(tx);
    // Halaman menu: nama & status sudah ada di banner, jadi kepala cukup tombol kembali + akun
    if (judul) h.appendChild(merek); else h.appendChild(el('div', 'merek-pelanggan kosong'));
    var kanan = el('div', 'kanan-pelanggan');
    if (keadaan.wPlg && ruteSekarang() === 'keranjang') {
      var tutupW = !warungBuka(keadaan.wPlg);
      var lb = el('span', 'lencana-buka hanya-laptop-teks' + (tutupW ? ' tutup' : ''));
      lb.appendChild(el('span', 'titik'));
      lb.appendChild(document.createTextNode(tutupW ? 'Tutup' : 'Buka'));
      kanan.appendChild(lb);
    }
    var pk = el('button', 'tautan-putih');
    pk.type = 'button';
    pk.appendChild(ikon('orang'));
    // Ada pesanan aktif: ikon orang + "N aktif" (kata "Akun" dilepas supaya judul tidak terpotong)
    if (!(keadaan.plg.masuk && keadaan.plg.aktif)) pk.appendChild(document.createTextNode(keadaan.plg.masuk ? 'Akun' : 'Masuk'));
    if (keadaan.plg.masuk && keadaan.plg.aktif) {
      pk.appendChild(el('span', 'hitung-kecil', keadaan.plg.aktif + ' aktif'));
      pk.setAttribute('aria-label', 'Akun, ' + keadaan.plg.aktif + ' pesanan aktif');
    }
    pk.addEventListener('click', function () { if (keadaan.plg.masuk) pindah('pesananku'); else keMasukPelanggan('masuk'); });
    if (ruteSekarang() !== 'pesananku' && ruteSekarang() !== 'masuk-plg') kanan.appendChild(pk);
    h.appendChild(kanan);
    elLayar.appendChild(h);
  }

  function muatMenuPublik() {
    if (!keadaan.kp.slug) return Promise.reject(new Error('tanpa-warung'));
    return ambil('/api/w/' + encodeURIComponent(keadaan.kp.slug)).then(function (w) {
      keadaan.wPlg = w;
      keadaan.menuPublik = Array.isArray(w.menu) ? w.menu : [];
    });
  }

  /* =========================================================
     Pembuat kode QR (tanpa library): mode byte, koreksi galat M, versi 1–10
     ========================================================= */
  var QR = (function () {
    // [kode koreksi per blok, jumlah blok grup 1, data per blok grup 1, jumlah blok grup 2, data per blok grup 2]
    var TABEL_M = [null,
      [10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0], [24, 2, 43, 0, 0],
      [16, 4, 27, 0, 0], [18, 4, 31, 0, 0], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44]];
    var POSISI_PENJAJAR = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

    // Aritmetika GF(256) dengan polinom 0x11D
    var EXP = new Array(512), LOG = new Array(256);
    (function () {
      var x = 1;
      for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11D; }
      for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
    })();
    function kali(a, b) { return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]; }

    function polinomPembangkit(n) {
      var g = [1];
      for (var i = 0; i < n; i++) {
        var baru = new Array(g.length + 1).fill(0);
        for (var j = 0; j < g.length; j++) { baru[j] ^= g[j]; baru[j + 1] ^= kali(g[j], EXP[i]); }
        g = baru;
      }
      return g;
    }
    function kodeKoreksi(data, n) {
      var g = polinomPembangkit(n);
      var sisa = data.concat(new Array(n).fill(0));
      for (var i = 0; i < data.length; i++) {
        var f = sisa[i];
        if (f !== 0) for (var j = 0; j < g.length; j++) sisa[i + j] ^= kali(g[j], f);
      }
      return sisa.slice(data.length);
    }

    function utf8(teks) {
      var hasil = [];
      var s = unescape(encodeURIComponent(teks));
      for (var i = 0; i < s.length; i++) hasil.push(s.charCodeAt(i));
      return hasil;
    }

    function buat(teks) {
      var bytes = utf8(teks);
      var versi = 0, t = null;
      for (var v = 1; v <= 10; v++) {
        t = TABEL_M[v];
        var kapasitas = t[1] * t[2] + t[3] * t[4];
        var bitHitung = v < 10 ? 8 : 16;
        if (4 + bitHitung + bytes.length * 8 <= kapasitas * 8) { versi = v; break; }
      }
      if (!versi) throw new Error('Teks terlalu panjang untuk kode QR.');
      var kap = t[1] * t[2] + t[3] * t[4];

      // 1. Susun bit data
      var bit = [];
      function tambah(nilai, panjang) { for (var i = panjang - 1; i >= 0; i--) bit.push((nilai >>> i) & 1); }
      tambah(4, 4);
      tambah(bytes.length, versi < 10 ? 8 : 16);
      bytes.forEach(function (b) { tambah(b, 8); });
      tambah(0, Math.min(4, kap * 8 - bit.length));
      while (bit.length % 8) bit.push(0);
      var data = [];
      for (var i = 0; i < bit.length; i += 8) {
        var b = 0;
        for (var j = 0; j < 8; j++) b = (b << 1) | bit[i + j];
        data.push(b);
      }
      for (var p = 0; data.length < kap; p++) data.push(p % 2 ? 0x11 : 0xEC);

      // 2. Bagi blok, buat kode koreksi, lalu selang-seling
      var blok = [], ke = 0;
      for (var g = 0; g < t[1] + t[3]; g++) {
        var pjg = g < t[1] ? t[2] : t[4];
        var d = data.slice(ke, ke + pjg);
        ke += pjg;
        blok.push({ d: d, e: kodeKoreksi(d, t[0]) });
      }
      var akhir = [];
      var maksD = Math.max(t[2], t[4]);
      for (var x = 0; x < maksD; x++) blok.forEach(function (bk) { if (x < bk.d.length) akhir.push(bk.d[x]); });
      for (var y = 0; y < t[0]; y++) blok.forEach(function (bk) { akhir.push(bk.e[y]); });

      // 3. Matriks & pola tetap
      var n = versi * 4 + 17;
      var m = [], tetap = [];
      for (var r = 0; r < n; r++) { m.push(new Array(n).fill(false)); tetap.push(new Array(n).fill(false)); }
      function atur(cx, ry, gelap) { m[ry][cx] = gelap; tetap[ry][cx] = true; }
      for (var k = 0; k < n; k++) { atur(6, k, k % 2 === 0); atur(k, 6, k % 2 === 0); }
      function pencari(cx, cy) {
        for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
          var jarak = Math.max(Math.abs(dx), Math.abs(dy));
          var xx = cx + dx, yy = cy + dy;
          if (xx >= 0 && xx < n && yy >= 0 && yy < n) atur(xx, yy, jarak !== 2 && jarak !== 4);
        }
      }
      pencari(3, 3); pencari(n - 4, 3); pencari(3, n - 4);
      var pos = POSISI_PENJAJAR[versi];
      for (var a = 0; a < pos.length; a++) for (var c = 0; c < pos.length; c++) {
        if ((a === 0 && c === 0) || (a === 0 && c === pos.length - 1) || (a === pos.length - 1 && c === 0)) continue;
        for (var ddy = -2; ddy <= 2; ddy++) for (var ddx = -2; ddx <= 2; ddx++) {
          atur(pos[a] + ddx, pos[c] + ddy, Math.max(Math.abs(ddx), Math.abs(ddy)) !== 1);
        }
      }
      function tulisFormat(mask) {
        var dt = (0 << 3) | mask; // tingkat M = 00
        var sisa = dt;
        for (var i = 0; i < 10; i++) sisa = (sisa << 1) ^ ((sisa >>> 9) * 0x537);
        var bits = ((dt << 10) | sisa) ^ 0x5412;
        function bt(i) { return ((bits >>> i) & 1) === 1; }
        for (var i2 = 0; i2 <= 5; i2++) atur(8, i2, bt(i2));
        atur(8, 7, bt(6)); atur(8, 8, bt(7)); atur(7, 8, bt(8));
        for (var i3 = 9; i3 < 15; i3++) atur(14 - i3, 8, bt(i3));
        for (var i4 = 0; i4 < 8; i4++) atur(n - 1 - i4, 8, bt(i4));
        for (var i5 = 8; i5 < 15; i5++) atur(8, n - 15 + i5, bt(i5));
        atur(8, n - 8, true);
      }
      tulisFormat(0); // cadangkan area format
      if (versi >= 7) {
        var sv = versi;
        for (var q = 0; q < 12; q++) sv = (sv << 1) ^ ((sv >>> 11) * 0x1F25);
        var vb = (versi << 12) | sv;
        for (var z = 0; z < 18; z++) {
          var gl = ((vb >>> z) & 1) === 1;
          var aa = n - 11 + z % 3, bb = Math.floor(z / 3);
          atur(aa, bb, gl); atur(bb, aa, gl);
        }
      }

      // 4. Letakkan data zig-zag
      var idx = 0;
      for (var kanan = n - 1; kanan >= 1; kanan -= 2) {
        if (kanan === 6) kanan = 5;
        for (var vert = 0; vert < n; vert++) {
          for (var jj = 0; jj < 2; jj++) {
            var cx = kanan - jj;
            var naik = ((kanan + 1) & 2) === 0;
            var ry = naik ? n - 1 - vert : vert;
            if (!tetap[ry][cx] && idx < akhir.length * 8) {
              m[ry][cx] = ((akhir[idx >>> 3] >>> (7 - (idx & 7))) & 1) === 1;
              idx++;
            }
          }
        }
      }

      // 5. Coba 8 topeng, pilih nilai penalti terkecil
      function topeng(no, cx, ry) {
        switch (no) {
          case 0: return (cx + ry) % 2 === 0;
          case 1: return ry % 2 === 0;
          case 2: return cx % 3 === 0;
          case 3: return (cx + ry) % 3 === 0;
          case 4: return (Math.floor(cx / 3) + Math.floor(ry / 2)) % 2 === 0;
          case 5: return (cx * ry) % 2 + (cx * ry) % 3 === 0;
          case 6: return ((cx * ry) % 2 + (cx * ry) % 3) % 2 === 0;
          default: return ((cx + ry) % 2 + (cx * ry) % 3) % 2 === 0;
        }
      }
      function pakaiTopeng(no) {
        for (var ry = 0; ry < n; ry++) for (var cx = 0; cx < n; cx++) if (!tetap[ry][cx] && topeng(no, cx, ry)) m[ry][cx] = !m[ry][cx];
      }
      function penalti() {
        var nilai = 0, gelap = 0;
        function baris(ambilSel) {
          for (var i = 0; i < n; i++) {
            var jalur = 1, sebelum = ambilSel(i, 0);
            var deret = [];
            for (var j = 0; j < n; j++) deret.push(ambilSel(i, j) ? 1 : 0);
            for (var j2 = 1; j2 < n; j2++) {
              var s = ambilSel(i, j2);
              if (s === sebelum) { jalur++; if (jalur === 5) nilai += 3; else if (jalur > 5) nilai++; }
              else { jalur = 1; sebelum = s; }
            }
            var str = deret.join('');
            var p1 = str.split('10111010000').length - 1, p2 = str.split('00001011101').length - 1;
            nilai += (p1 + p2) * 40;
          }
        }
        baris(function (i, j) { return m[i][j]; });
        baris(function (i, j) { return m[j][i]; });
        for (var ry = 0; ry < n - 1; ry++) for (var cx = 0; cx < n - 1; cx++) {
          var w = m[ry][cx];
          if (w === m[ry][cx + 1] && w === m[ry + 1][cx] && w === m[ry + 1][cx + 1]) nilai += 3;
        }
        for (var r2 = 0; r2 < n; r2++) for (var c2 = 0; c2 < n; c2++) if (m[r2][c2]) gelap++;
        nilai += Math.floor(Math.abs(gelap * 100 / (n * n) - 50) / 5) * 10;
        return nilai;
      }
      var terbaik = 0, nilaiTerbaik = Infinity;
      for (var mk = 0; mk < 8; mk++) {
        pakaiTopeng(mk); tulisFormat(mk);
        var pn = penalti();
        if (pn < nilaiTerbaik) { nilaiTerbaik = pn; terbaik = mk; }
        pakaiTopeng(mk); // kembalikan
      }
      pakaiTopeng(terbaik); tulisFormat(terbaik);
      return m;
    }

    // Gambar sebagai SVG (tajam di layar dan saat dicetak)
    function svg(teks, ukuran) {
      var m = buat(teks), n = m.length, tepi = 4, total = n + tepi * 2;
      var ns = 'http://www.w3.org/2000/svg';
      var s = document.createElementNS(ns, 'svg');
      s.setAttribute('viewBox', '0 0 ' + total + ' ' + total);
      s.setAttribute('width', ukuran || 200);
      s.setAttribute('height', ukuran || 200);
      s.setAttribute('shape-rendering', 'crispEdges');
      var d = '';
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (m[r][c]) d += 'M' + (c + tepi) + ' ' + (r + tepi) + 'h1v1h-1z';
      s.innerHTML = '<rect width="' + total + '" height="' + total + '" fill="#fff"/><path d="' + d + '" fill="#13233A"/>';
      return s;
    }

    // Gambar ke kanvas lalu jadikan PNG (untuk diunduh / dicetak)
    function png(teks, judul, sub) {
      var m = buat(teks), n = m.length, tepi = 4, skala = 12;
      var lebar = (n + tepi * 2) * skala;
      var atas = judul ? 90 : 0, bawah = sub ? 60 : 0;
      var kv = document.createElement('canvas');
      kv.width = lebar; kv.height = lebar + atas + bawah;
      var cx = kv.getContext('2d');
      cx.fillStyle = '#fff'; cx.fillRect(0, 0, kv.width, kv.height);
      if (judul) {
        cx.fillStyle = '#163B65'; cx.textAlign = 'center';
        cx.font = 'bold 34px Inter, Arial, sans-serif'; cx.fillText(judul, lebar / 2, 56);
      }
      cx.fillStyle = '#13233A';
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (m[r][c]) cx.fillRect((c + tepi) * skala, atas + (r + tepi) * skala, skala, skala);
      if (sub) {
        cx.fillStyle = '#5B6B80'; cx.textAlign = 'center';
        cx.font = '22px Inter, Arial, sans-serif'; cx.fillText(sub, lebar / 2, atas + lebar + 34);
      }
      return kv.toDataURL('image/png');
    }

    return { buat: buat, svg: svg, png: png };
  })();


  /* ---------- Pemilik · Kartu link & QR warung ---------- */
  function linkWarung(akun) {
    var asal = location.origin;
    // Di laptop yang membuka "localhost", pakai alamat jaringan supaya bisa dibuka dari HP
    if (/^(localhost|127\.)/.test(location.hostname) && keadaan.sesi.alamat && keadaan.sesi.alamat.length) asal = keadaan.sesi.alamat[0];
    return asal + '/#w/' + akun.slug;
  }

  function kartuLinkWarung(akun) {
    var k = el('section', 'kartu kartu-link-warung');
    var atas = el('div', 'atas-link');
    var tx = el('div');
    tx.appendChild(el('b', '', 'Link & QR warung'));
    tx.appendChild(el('small', '', 'Bagikan atau cetak QR untuk meja. Langsung ke menu ' + akun.namaWarung + '.'));
    atas.appendChild(tx);
    k.appendChild(atas);
    var link = linkWarung(akun);
    var isi = el('div', 'isi-link');
    var qr = el('div', 'bingkai-qr');
    try { qr.appendChild(QR.svg(link, 168)); } catch (e) { qr.appendChild(el('small', '', 'QR tidak bisa dibuat.')); }
    isi.appendChild(qr);
    var kanan = el('div', 'kanan-link');
    var kotak = el('div', 'kotak-link');
    var teks = el('span', 'teks-link', link);
    kotak.appendChild(teks);
    kanan.appendChild(kotak);
    var tb = el('div', 'tombol-link');
    var salin = tombol('garis', 'Salin link', function () {
      var selesai = function () {
        salin.textContent = 'Tersalin ✓';
        salin.classList.add('tersalin');
        setTimeout(function () { salin.textContent = 'Salin link'; salin.classList.remove('tersalin'); }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(link).then(selesai, function () { window.prompt('Salin link ini:', link); });
      else window.prompt('Salin link ini:', link);
    });
    var unduh = tombol('utama', 'Unduh QR', function () {
      var a = document.createElement('a');
      a.href = QR.png(link, akun.namaWarung, 'Pindai untuk pesan online');
      a.download = 'QR ' + akun.namaWarung.replace(/[^A-Za-z0-9 ]/g, '') + '.png';
      document.body.appendChild(a); a.click(); a.remove();
    });
    tb.appendChild(salin); tb.appendChild(unduh);
    kanan.appendChild(tb);
    var layarLink = link.replace('/#w/', '/#layar/');
    var ly = el('p', 'catatan-kecil');
    ly.appendChild(document.createTextNode('Layar antrean untuk TV/HP lain: '));
    ly.appendChild(el('span', 'teks-link-kecil', layarLink));
    kanan.appendChild(ly);
    if (/^(localhost|127\.)/.test(location.hostname) && !(keadaan.sesi.alamat && keadaan.sesi.alamat.length)) {
      kanan.appendChild(el('p', 'catatan-kecil', 'Laptop belum tersambung Wi-Fi.'));
    } else {
      kanan.appendChild(el('p', 'catatan-kecil', 'HP harus di Wi-Fi yang sama.'));
    }
    isi.appendChild(kanan);
    k.appendChild(isi);
    return k;
  }

  /* ---------- Pelanggan · Buka link warung (#w/slug) ---------- */
  function bukaLinkWarung() {
    var slug = keadaan.idRute;
    if (!slug) { history.replaceState(null, '', '#warung'); tampilkan('warung'); return; }
    pilihWarungPlg(slug);
    history.replaceState(null, '', '#pesan');
    tampilkan('pesan');
  }

  /* ---------- Pelanggan · Daftar warung ---------- */
  function layarDaftarWarung() {
    kepalaPelanggan('Pilih warung', 'mulai');
    var isi = el('main', 'isi-pelanggan');
    elLayar.appendChild(isi);
    if (keadaan.pesanPlg) { isi.appendChild(el('div', /tidak ditemukan/.test(keadaan.pesanPlg) ? 'pesan-kuning' : 'pesan-hijau', keadaan.pesanPlg)); keadaan.pesanPlg = ''; }
    var sapa = el('div', 'sapa-warung');
    sapa.appendChild(el('h1', '', keadaan.plg.masuk ? 'Mau pesan di mana, ' + (keadaan.plg.nama || '').split(' ')[0] + '?' : 'Mau pesan di mana?'));
    isi.appendChild(muncul(sapa, 0));
    var cari = el('div', 'kolom-cari cari-warung');
    cari.appendChild(ikon('cari'));
    var input = el('input', 'kolom');
    input.type = 'search';
    input.placeholder = 'Cari warung atau menu…';
    input.setAttribute('aria-label', 'Cari warung atau menu');
    cari.appendChild(input);
    isi.appendChild(muncul(cari, 1));
    var grid = el('div', 'grid-warung');
    grid.setAttribute('aria-live', 'polite');
    isi.appendChild(grid);
    var semua = [];
    for (var s0 = 0; s0 < 3; s0++) grid.appendChild(el('div', 'kartu-warung kerangka'));

    function gambar() {
      var kata = input.value.trim().toLowerCase();
      grid.textContent = '';
      var daftar = semua.filter(function (w) {
        return !kata || w.nama.toLowerCase().indexOf(kata) >= 0 || w.contohMenu.join(' ').toLowerCase().indexOf(kata) >= 0;
      });
      if (!daftar.length) {
        var k = el('div', 'kosong');
        var lg = el('div', 'lingkaran'); lg.appendChild(ikon('toko')); k.appendChild(lg);
        k.appendChild(el('h2', '', semua.length ? 'Warung tidak ditemukan' : 'Belum ada warung'));
        k.appendChild(el('p', '', semua.length ? 'Coba kata lain, misalnya nama menu.' : 'Warung yang mendaftar akan muncul di sini.'));
        grid.appendChild(k);
        return;
      }
      var adaTutup = false;
      daftar.forEach(function (w, i) {
        if (!warungBuka(w) && !adaTutup) {
          adaTutup = true;
          grid.appendChild(el('p', 'pemisah-warung', 'Sedang tutup'));
        }
        var b = el('button', 'kartu-warung' + (!warungBuka(w) ? ' tutup' : '') + (keadaan.kp.slug === w.slug ? ' terakhir' : ''));
        b.type = 'button';
        b.style.setProperty('--i', i);
        var foto = el('span', 'foto-warung');
        // Foto profil warung saja (bukan foto menu); tanpa foto -> ikon toko
        if (w.fotoProfil) { var img = el('img'); img.alt = ''; img.src = w.fotoProfil; img.onerror = function () { foto.textContent = ''; foto.classList.add('tanpa-foto'); foto.appendChild(ikon('toko')); }; foto.appendChild(img); }
        else { foto.classList.add('tanpa-foto'); foto.appendChild(ikon('toko')); }
        b.appendChild(foto);
        var t = el('span', 'teks-warung');
        var baris1 = el('span', 'baris-nama');
        baris1.appendChild(el('b', '', w.nama));
        var st = el('span', 'lencana-buka' + (!warungBuka(w) ? ' tutup' : ''));
        st.appendChild(el('span', 'titik'));
        st.appendChild(document.createTextNode(warungBuka(w) ? 'Buka' : 'Tutup'));
        baris1.appendChild(st);
        t.appendChild(baris1);
        if (!warungBuka(w) || (w.profil && w.profil.alamat)) t.appendChild(el('small', 'ket-buka', [!warungBuka(w) ? keteranganBuka(w) : '', w.profil && w.profil.alamat ? w.profil.alamat : ''].filter(Boolean).join(' · ')));
        t.appendChild(el('small', '', w.jumlahMenu ? w.contohMenu.join(' · ') + (w.jumlahMenu > 3 ? ' · +' + (w.jumlahMenu - 3) + ' lagi' : '') : 'Menu belum diisi'));
        if (porsiKpSimpan(w.slug)) t.appendChild(el('span', 'chip-keranjang', porsiKpSimpan(w.slug) + ' porsi di keranjang'));
        b.appendChild(t);
        b.appendChild(ikon('kanan', 'panah'));
        b.addEventListener('click', function () { pilihWarungPlg(w.slug); pindah('pesan'); });
        grid.appendChild(b);
      });
    }
    input.addEventListener('input', gambar);
    ambil('/api/warung').then(function (d) {
      if (ruteSekarang() !== 'warung') return;
      semua = Array.isArray(d) ? d : [];
      gambar();
    }).catch(function (x) { grid.textContent = ''; grid.appendChild(el('div', 'pesan-kuning', x.message)); });
  }

  function porsiKpSimpan(slug) {
    var k = keadaan.kp.slug === slug ? keadaan.kp.keranjang : ((keadaan.kp.keranjangPer[slug] || {}).keranjang || {});
    return Object.keys(k).reduce(function (j, id) { return j + (k[id] || 0); }, 0);
  }

  /* ---------- Layar pelanggan · Menu ---------- */
  function layarPesanPelanggan() {
    if (!keadaan.kp.slug) { history.replaceState(null, '', '#warung'); tampilkan('warung'); return; }
    kepalaPelanggan(null, 'warung');
    var kepalaLama = elLayar.querySelector('.kepala-pelanggan');
    var isi = el('main', 'isi-pelanggan');
    elLayar.appendChild(isi);
    isi.appendChild(el('p', 'kosong-kecil', 'Memuat menu…'));
    muatMenuPublik().then(function () {
      if (ruteSekarang() !== 'pesan') return;
      // perbarui kepala dengan nama warung terbaru
      if (kepalaLama) { var tmp = el('div'); var simpanLayar = elLayar; elLayar = tmp; kepalaPelanggan(null, 'warung'); elLayar = simpanLayar; kepalaLama.replaceWith(tmp.firstChild); }
      isi.textContent = '';
      var hambat = bisaPesan();
      if (hambat) isi.appendChild(el('div', 'pesan-kuning', hambat));
      if (keadaan.pesanPlg) { isi.appendChild(el('div', 'pesan-hijau', keadaan.pesanPlg)); keadaan.pesanPlg = ''; }
      isi.appendChild(muncul(bannerWarung(keadaan.wPlg), 0));

      var tata = el('div', 'tata-kasir');
      var kiri = el('div', 'kolom-menu');
      var alat = el('div', 'alat-cari');
      var cari = el('div', 'kolom-cari');
      cari.appendChild(ikon('cari'));
      var input = el('input', 'kolom');
      input.type = 'search';
      input.placeholder = 'Cari menu…';
      input.setAttribute('aria-label', 'Cari menu');
      input.value = keadaan.kpCari;
      input.addEventListener('input', function () { keadaan.kpCari = input.value; isiGridPelanggan(); });
      cari.appendChild(input);
      alat.appendChild(cari);
      var kat = ubinKategori(keadaan.kpKategori, function (k) {
        return (keadaan.menuPublik || []).filter(function (m) { return k === 'Semua' || kategoriMenu(m) === k; }).length;
      }, function (k) { keadaan.kpKategori = k; isiGridPelanggan(); });
      alat.appendChild(kat);
      kiri.appendChild(muncul(alat, 1));
      var grid = el('div', 'grid-menu');
      grid.id = 'grid-pelanggan';
      kiri.appendChild(grid);
      tata.appendChild(kiri);

      if (laptop()) {
        var panel = el('aside', 'panel-kasir panel-pelanggan');
        panel.setAttribute('aria-label', 'Keranjang');
        buatIsiCheckout(panel);
        tata.appendChild(muncul(panel, 1));
      }
      isi.appendChild(tata);
      isiGridPelanggan(true);
      if (!laptop()) buatBilahKeranjang();
      perbaruiKp(false);
    }).catch(function (x) {
      if (x.message === 'tanpa-warung' || /tidak ditemukan/i.test(x.message)) {
        keadaan.kp.slug = null; simpanKp();
        keadaan.pesanPlg = /tidak ditemukan/i.test(x.message) ? 'Warung itu tidak ditemukan. Pilih warung dari daftar.' : '';
        history.replaceState(null, '', '#warung'); tampilkan('warung'); return;
      }
      isi.textContent = ''; isi.appendChild(el('div', 'pesan-kuning', x.message));
    });
  }

  function isiGridPelanggan(pertama) {
    var grid = document.getElementById('grid-pelanggan');
    if (!grid) return;
    grid.textContent = '';
    var kata = keadaan.kpCari.trim().toLowerCase();
    var daftar = keadaan.menuPublik.filter(function (m) {
      return (keadaan.kpKategori === 'Semua' || kategoriMenu(m) === keadaan.kpKategori) && (!kata || m.nama.toLowerCase().indexOf(kata) >= 0);
    });
    if (!daftar.length) {
      var k = el('p', 'kosong-kecil', 'Menu tidak ditemukan.');
      k.style.gridColumn = '1 / -1';
      grid.appendChild(k);
      return;
    }
    var hambat = bisaPesan();
    daftar.forEach(function (m, i) {
      var k = el('article', 'kartu-menu');
      k.dataset.id = m.id;
      var lencana = el('span', 'lencana-jumlah', '0');
      lencana.setAttribute('aria-hidden', 'true');
      k.appendChild(lencana);
      var foto = el('button', 'foto foto-besar');
      foto.type = 'button';
      foto.setAttribute('aria-label', 'Tambah ' + m.nama);
      pasangFoto(foto, m);
      foto.addEventListener('click', function () { ubahKp(m.id, 1); });
      k.appendChild(foto);
      var badan = el('div', 'badan');
      badan.appendChild(el('span', 'nama', m.nama));
      badan.appendChild(el('span', 'harga', rupiah(m.harga)));
      var p = el('div', 'pengatur');
      var kurang = el('button', 'bulat kurang');
      kurang.type = 'button';
      kurang.setAttribute('aria-label', 'Kurangi ' + m.nama);
      kurang.appendChild(ikon('kurang'));
      kurang.addEventListener('click', function () { ubahKp(m.id, -1); });
      var jumlah = el('span', 'jumlah nol', '0');
      jumlah.setAttribute('aria-live', 'polite');
      var tambah = el('button', 'bulat tambah');
      tambah.type = 'button';
      tambah.setAttribute('aria-label', 'Tambah ' + m.nama);
      tambah.appendChild(ikon('tambah'));
      tambah.addEventListener('click', function () { ubahKp(m.id, 1); });
      p.appendChild(kurang); p.appendChild(jumlah); p.appendChild(tambah);
      badan.appendChild(p);
      k.appendChild(badan);
      if (!menuHabis(m) && labelSisa(m)) k.appendChild(labelSisa(m));
      else if (keadaan.wPlg && keadaan.wPlg.terlaris === m.id && !menuHabis(m)) { var tl = el('span', 'label-terlaris'); tl.appendChild(ikon('bintang')); tl.appendChild(document.createTextNode('Terlaris')); k.appendChild(tl); }
      if (menuHabis(m) || hambat) {
        if (menuHabis(m)) { k.classList.add('habis'); k.appendChild(el('span', 'label-habis', 'Habis')); }
        tambah.disabled = true;
        foto.disabled = true;
      }
      grid.appendChild(muncul(k, (pertama ? 2 : 0) + i));
      perbaruiKartuKp(m.id, false);
    });
  }

  function ubahKp(id, beda) {
    var m = menuPublikCari(id);
    if (beda > 0 && (!m || menuHabis(m) || bisaPesan())) return;
    var lama = keadaan.kp.keranjang[id] || 0;
    if (beda > 0 && lama >= batasStok(m)) { kabarStokMentok(id, m); return; }
    var baru = Math.max(0, Math.min(99, lama + beda));
    if (baru === lama) return;
    if (baru === 0) delete keadaan.kp.keranjang[id]; else keadaan.kp.keranjang[id] = baru;
    simpanKp();
    if (navigator.vibrate && gerakBoleh()) { try { navigator.vibrate(8); } catch (e) { /* abaikan */ } }
    perbaruiKartuKp(id, true);
    perbaruiKp(true);
    var err = document.getElementById('error-checkout');
    if (err) err.textContent = '';
  }

  function perbaruiKartuKp(id, beranimasi) {
    var semua = document.querySelectorAll('#grid-pelanggan .kartu-menu');
    var k = null;
    for (var i = 0; i < semua.length; i++) if (semua[i].dataset.id === id) k = semua[i];
    if (!k) return;
    var j = keadaan.kp.keranjang[id] || 0;
    k.classList.toggle('dipilih', j > 0);
    var angka = k.querySelector('.jumlah');
    angka.classList.toggle('nol', j === 0);
    if (beranimasi) digitGulir(angka, String(j)); else angka.textContent = String(j);
    k.querySelector('.lencana-jumlah').textContent = String(j);
    k.querySelector('.bulat.kurang').disabled = j === 0;
  }

  function perbaruiKp(beranimasi) {
    var total = rupiah(totalKp());
    var porsi = porsiKp();
    var t = document.getElementById('total-kp');
    if (t) { if (beranimasi) digitGulir(t, total); else t.textContent = total; }
    var bilah = document.getElementById('bilah-keranjang');
    if (bilah) {
      bilah.classList.toggle('tampil', porsi > 0);
      document.getElementById('bilah-porsi').textContent = porsi + ' porsi';
      digitGulir(document.getElementById('bilah-total'), total);
    }
    isiDaftarKp();
  }

  function buatBilahKeranjang() {
    var b = el('button', 'bilah-keranjang');
    b.type = 'button';
    b.id = 'bilah-keranjang';
    var kiri = el('span', 'kiri');
    kiri.appendChild(ikon('keranjang'));
    var p = el('span', '', '0 porsi');
    p.id = 'bilah-porsi';
    kiri.appendChild(p);
    b.appendChild(kiri);
    var kanan = el('span', 'kanan');
    var tt = el('span', '', 'Rp0');
    tt.id = 'bilah-total';
    kanan.appendChild(tt);
    kanan.appendChild(document.createTextNode(' · Lihat keranjang'));
    b.appendChild(kanan);
    b.addEventListener('click', function () { pindah('keranjang'); });
    elLayar.appendChild(b);
  }

  // Roda gulir "Kapan Anda datang?": Sudah di tempat, 1–60 menit lagi
  function rodaDatang() {
    var TINGGI = 44;
    var w = el('div', 'isian-roda');
    var lab = el('span', 'label-isian', 'Kapan Anda sampai di warung?');
    lab.id = 'label-roda';
    w.appendChild(lab);
    // Pilihan cepat: kebanyakan orang cukup memilih salah satu ini, roda untuk menit lain
    var cepat = el('div', 'pilihan-cepat-datang');
    var pilCepat = [];
    [[0, 'Sudah di sini'], [5, '5 mnt'], [10, '10 mnt'], [15, '15 mnt'], [30, '30 mnt']].forEach(function (x) {
      var p = el('button', 'pil', x[1]);
      p.type = 'button';
      p.dataset.menit = String(x[0]);
      p.addEventListener('click', function () { keGulir(x[0], true); });
      pilCepat.push(p);
      cepat.appendChild(p);
    });
    w.appendChild(cepat);
    var bingkai = el('div', 'bingkai-roda');
    var roda = el('div', 'roda');
    roda.id = 'roda-datang';
    roda.tabIndex = 0;
    roda.setAttribute('role', 'listbox');
    roda.setAttribute('aria-labelledby', 'label-roda');
    var opsi = [];
    for (var i = 0; i <= 60; i++) {
      var o = el('div', 'opsi-roda', i === 0 ? 'Sudah di tempat' : (i === 60 ? '1 jam lagi' : i + ' menit lagi'));
      o.setAttribute('role', 'option');
      o.dataset.menit = String(i);
      (function (n) { o.addEventListener('click', function () { keGulir(n, true); }); })(i);
      opsi.push(o);
      roda.appendChild(o);
    }
    bingkai.appendChild(roda);
    w.appendChild(bingkai);
    var info = el('p', 'catatan-kecil info-roda');
    info.setAttribute('aria-live', 'polite');
    w.appendChild(info);

    var dipilih = -1;
    function tandai(n) {
      if (n === dipilih) return;
      dipilih = n;
      opsi.forEach(function (o, j) { var on = j === n; o.classList.toggle('pilih', on); o.setAttribute('aria-selected', on ? 'true' : 'false'); });
      pilCepat.forEach(function (p) { var on = Number(p.dataset.menit) === n; p.classList.toggle('pilih', on); p.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      roda.setAttribute('aria-activedescendant', '');
      keadaan.kp.datang = String(n); simpanKp();
      if (n === 0) info.textContent = 'Pesanan langsung disiapkan setelah dikonfirmasi warung.';
      else {
        var d = new Date(Date.now() + n * 60000);
        info.textContent = 'Sekitar pukul ' + dua(d.getHours()) + '.' + dua(d.getMinutes());
      }
    }
    function keGulir(n, halus) {
      n = Math.max(0, Math.min(60, n));
      roda.scrollTo({ top: n * TINGGI, behavior: halus && gerakBoleh() ? 'smooth' : 'auto' });
      tandai(n);
    }
    var jeda = null;
    roda.addEventListener('scroll', function () {
      var n = Math.round(roda.scrollTop / TINGGI);
      tandai(Math.max(0, Math.min(60, n)));
      clearTimeout(jeda);
      jeda = setTimeout(function () { if (Math.abs(roda.scrollTop - dipilih * TINGGI) > 1) keGulir(dipilih, true); }, 140);
    });
    roda.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); keGulir(dipilih + 1, true); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); keGulir(dipilih - 1, true); }
      else if (e.key === 'PageDown') { e.preventDefault(); keGulir(dipilih + 5, true); }
      else if (e.key === 'PageUp') { e.preventDefault(); keGulir(dipilih - 5, true); }
      else if (e.key === 'Home') { e.preventDefault(); keGulir(0, true); }
      else if (e.key === 'End') { e.preventDefault(); keGulir(60, true); }
    });
    var awal = parseInt(keadaan.kp.datang, 10);
    if (isNaN(awal)) awal = 15;
    tandai(awal);
    // posisikan setelah elemen tampil di halaman
    requestAnimationFrame(function () { roda.scrollTop = awal * TINGGI; });
    return w;
  }

  // Isi keranjang + formulir pemesan (dipakai panel laptop dan layar keranjang HP)
  function buatIsiCheckout(wadah) {
    // Data pemesan di paling atas
    var dp = el('div', 'data-pemesan');
    dp.appendChild(el('small', 'label-kecil', 'Data pemesan'));
    if (keadaan.plg.masuk) {
      if (!keadaan.kp.nama) keadaan.kp.nama = keadaan.plg.nama || '';
      var r = el('div', 'pemesan-ringkas');
      var ini = el('span', 'inisial');
      r.appendChild(ini);
      var t = el('div', 'teks');
      var nb = el('b');
      t.appendChild(nb);
      r.appendChild(t);
      var ubah = el('button', 'tautan', 'Ubah');
      ubah.type = 'button';
      r.appendChild(ubah);
      dp.appendChild(r);
      var nama = kolomIsian({ label: 'Nama panggilan untuk pesanan ini', id: 'kp-nama', ikon: 'orang', placeholder: 'Nama untuk dipanggil', nilai: keadaan.kp.nama, maxlength: 30, autocomplete: 'name' });
      nama.classList.add('nama-pesanan');
      var segar = function () {
        var n = keadaan.kp.nama.trim() || keadaan.plg.nama || '?';
        nb.textContent = n;
        ini.textContent = n.charAt(0).toUpperCase();
      };
      segar();
      nama.input.addEventListener('input', function () { keadaan.kp.nama = nama.input.value; simpanKp(); segar(); });
      if (keadaan.kp.nama.trim().length >= 2) nama.hidden = true; else ubah.hidden = true;
      ubah.addEventListener('click', function () { nama.hidden = false; ubah.hidden = true; nama.input.focus(); nama.input.select(); });
      dp.appendChild(nama);
    } else {
      dp.appendChild(el('p', 'teks-ajak', 'Masuk dulu untuk memesan.'));
      var dua2 = el('div', 'dua-tombol');
      dua2.appendChild(tombol('garis', 'Masuk', function () { keMasukPelanggan('masuk'); }));
      dua2.appendChild(tombol('utama', 'Daftar', function () { keMasukPelanggan('daftar'); }));
      dp.appendChild(dua2);
    }
    wadah.appendChild(dp);

    var kk = el('div', 'panel-kepala');
    var kkKiri = el('div');
    kkKiri.appendChild(el('b', '', 'Pesanan'));
    kk.appendChild(kkKiri);
    wadah.appendChild(kk);
    var daftar = el('div', 'daftar-item');
    daftar.id = 'daftar-kp';
    wadah.appendChild(daftar);

    var catLabel = el('label', 'label-bagian');
    catLabel.htmlFor = 'kp-catatan';
    catLabel.appendChild(ikon('catatan'));
    catLabel.appendChild(document.createTextNode('Catatan (opsional)'));
    wadah.appendChild(catLabel);
    var cat = el('input', 'kolom');
    cat.id = 'kp-catatan';
    cat.placeholder = 'Contoh: tanpa cabai, dibungkus';
    cat.value = keadaan.kp.catatan;
    cat.maxLength = 100;
    cat.addEventListener('input', function () { keadaan.kp.catatan = cat.value; cat.classList.toggle('terisi', !!cat.value.trim()); simpanKp(); });
    cat.classList.toggle('terisi', !!cat.value.trim());
    wadah.appendChild(cat);

    wadah.appendChild(el('div', 'garis-putus'));
    wadah.appendChild(rodaDatang());

    var tb = el('div', 'total-baris');
    tb.style.marginTop = '14px';
    tb.appendChild(el('span', 'label', 'Total'));
    var n = el('span', 'nilai');
    n.id = 'total-kp';
    tb.appendChild(n);
    wadah.appendChild(tb);
    if (keadaan.kp.caraBayar !== 'qris') keadaan.kp.caraBayar = 'warung';
    wadah.appendChild(el('span', 'label-isian', 'Cara bayar'));
    var pilihBayar = el('div', 'pilih-cara-bayar');
    pilihBayar.setAttribute('role', 'radiogroup');
    pilihBayar.setAttribute('aria-label', 'Cara bayar');
    var kirim = tombolMemuat('utama', 'Kirim pesanan');
    var infoBayar = el('p', 'catatan-kecil info-bayar');
    function aturCaraBayar() {
      pilihBayar.querySelectorAll('.opsi-bayar').forEach(function (x) {
        var on = x.dataset.cara === keadaan.kp.caraBayar;
        x.classList.toggle('pilih', on);
        x.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      var qris = keadaan.kp.caraBayar === 'qris';
      var teks = kirim.querySelector('.teks-tombol') || kirim;
      teks.textContent = qris ? 'Bayar dengan QRIS' : 'Kirim pesanan';
      infoBayar.textContent = qris ? 'Lunas otomatis, langsung masuk antrean.' : 'Bayar saat ambil · konfirmasi maks. 30 menit';
    }
    pilihBayar.classList.add('pilihan-ubin');
    [['warung', 'Tunai', 'kas'], ['qris', 'QRIS', 'qris']].forEach(function (o) {
      var b = el('button', 'opsi-bayar');
      b.type = 'button';
      b.dataset.cara = o[0];
      b.setAttribute('role', 'radio');
      isiUbinOpsi(b, o[2], o[1]);
      b.addEventListener('click', function () { keadaan.kp.caraBayar = o[0]; simpanKp(); aturCaraBayar(); });
      pilihBayar.appendChild(b);
    });
    wadah.appendChild(pilihBayar);
    wadah.appendChild(infoBayar);
    var err = buatError('error-checkout');
    aturCaraBayar();
    kirim.style.marginTop = '8px';
    kirim.addEventListener('click', function () { kirimPesananOnline(kirim, err); });
    wadah.appendChild(kirim);
    wadah.appendChild(err);
  }

  function isiDaftarKp() {
    var wadah = document.getElementById('daftar-kp');
    if (!wadah) return;
    var isi = isiKeranjang();
    var ada = {};
    wadah.querySelectorAll('.item-pesan').forEach(function (r) { ada[r.dataset.id] = r; });
    var kosong = wadah.querySelector('.kosong-kecil');
    if (!isi.length) { if (!kosong) wadah.appendChild(el('p', 'kosong-kecil', 'Keranjang masih kosong. Pilih menu dulu.')); }
    else if (kosong) kosong.remove();
    var ids = isi.map(function (x) { return x.menu.id; });
    Object.keys(ada).forEach(function (id) {
      if (ids.indexOf(id) < 0 && !ada[id].classList.contains('keluar')) {
        var r = ada[id];
        if (gerakBoleh()) { r.classList.add('keluar'); setTimeout(function () { r.remove(); }, 290); } else r.remove();
      }
    });
    isi.forEach(function (x) {
      var r = ada[x.menu.id];
      if (!r || r.classList.contains('keluar')) {
        r = el('div', 'item-pesan' + (gerakBoleh() ? ' baru' : ''));
        r.dataset.id = x.menu.id;
        r.appendChild(pasangFoto(el('span', 'foto kotak'), x.menu));
        var info = el('div', 'info');
        info.appendChild(el('b', '', x.menu.nama));
        info.appendChild(el('small', 'kali'));
        r.appendChild(info);
        var p = el('div', 'pengatur kecil');
        var kurang = el('button', 'bulat kurang');
        kurang.type = 'button';
        kurang.setAttribute('aria-label', 'Kurangi ' + x.menu.nama);
        kurang.appendChild(ikon('kurang'));
        kurang.addEventListener('click', function () { ubahKp(x.menu.id, -1); });
        var jm = el('span', 'jumlah');
        var tambah = el('button', 'bulat tambah');
        tambah.type = 'button';
        tambah.setAttribute('aria-label', 'Tambah ' + x.menu.nama);
        tambah.appendChild(ikon('tambah'));
        tambah.addEventListener('click', function () { ubahKp(x.menu.id, 1); });
        p.appendChild(kurang); p.appendChild(jm); p.appendChild(tambah);
        r.appendChild(p);
        wadah.appendChild(r);
      }
      r.querySelector('.kali').textContent = x.jumlah + ' × ' + rupiah(x.menu.harga);
      digitGulir(r.querySelector('.jumlah'), String(x.jumlah));
    });
  }

  function kirimPesananOnline(b, err) {
    var hambat = bisaPesan();
    if (hambat) { tampilSalah(err, hambat); return; }
    var isi = isiKeranjang();
    if (!isi.length) { tampilSalah(err, 'Keranjang masih kosong. Pilih minimal 1 menu.'); return; }
    if (!keadaan.plg.masuk) { tampilSalah(err, 'Masuk atau daftar dulu untuk mengirim pesanan.'); return; }
    if (keadaan.kp.nama.trim().length < 2) { tampilSalah(err, 'Isi nama Anda (minimal 2 huruf).'); return; }
    b.classList.add('memuat');
    kirimJson('/api/w/' + encodeURIComponent(keadaan.kp.slug) + '/pesan-online', 'POST', {
      items: isi.map(function (x) { return { menuId: x.menu.id, jumlah: x.jumlah }; }),
      catatan: keadaan.kp.catatan,
      nama: keadaan.kp.nama,
      datang: keadaan.kp.datang,
      caraBayar: keadaan.kp.caraBayar === 'qris' ? 'qris' : 'warung'
    }).then(function (h) {
      keadaan.plg.aktif = (keadaan.plg.aktif || 0) + 1;
      keadaan.kp.keranjang = {};
      keadaan.kp.catatan = '';
      simpanKp();
      keadaan.lacakBaru = h.kode;
      pindah('lacak/' + h.kode);
    }).catch(function (x) {
      b.classList.remove('memuat');
      if (/masuk atau daftar/i.test(x.message)) { keadaan.plg = { masuk: false }; tampilkan(ruteSekarang()); return; }
      tampilSalah(err, x.message);
    });
  }

  /* ---------- Layar pelanggan · Keranjang (HP) ---------- */
  function layarKeranjangPelanggan() {
    if (laptop()) { history.replaceState(null, '', '#pesan'); layarPesanPelanggan(); return; }
    if (!keadaan.kp.slug) { history.replaceState(null, '', '#warung'); tampilkan('warung'); return; }
    if (!keadaan.wPlg || keadaan.wPlg.slug !== keadaan.kp.slug) {
      elLayar.appendChild(el('p', 'kosong-kecil', 'Memuat keranjang…'));
      muatMenuPublik().then(function () { if (ruteSekarang() === 'keranjang') tampilkan('keranjang'); })
        .catch(function () { history.replaceState(null, '', '#warung'); tampilkan('warung'); });
      return;
    }
    kepalaPelanggan('Keranjang', 'pesan');
    var isi = el('main', 'isi-pelanggan');
    elLayar.appendChild(isi);
    muatMenuPublik().then(function () {
      if (ruteSekarang() !== 'keranjang') return;
      var hambat = bisaPesan();
      if (hambat) isi.appendChild(el('div', 'pesan-kuning', hambat));
      var kartu = el('section', 'kartu');
      buatIsiCheckout(kartu);
      isi.appendChild(muncul(kartu, 0));
      var tambah = el('button', 'tombol-tambah-menu');
      tambah.type = 'button';
      tambah.appendChild(ikon('tambah'));
      tambah.appendChild(document.createTextNode('Tambah menu lain'));
      tambah.addEventListener('click', function () { pindah('pesan'); });
      kartu.insertBefore(tambah, kartu.querySelector('.label-bagian'));
      perbaruiKp(false);
    });
  }

  /* =========================================================
     Tahap 7 · Batal, tolak otomatis, notifikasi, bayar QRIS (simulasi bank)
     ========================================================= */
  if (!IKON.jam) IKON.jam = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  IKON.qris = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v7h-7M17 21v-1"/></svg>';

  // Hitung mundur: semua elemen [data-sampai] diperbarui tiap detik
  function mulaiHitungMundur(selisihServer) {
    keadaan.selisihServer = selisihServer || keadaan.selisihServer || 0;
    if (keadaan.pewaktuHitung) return;
    var detik = function () {
      var els = document.querySelectorAll('[data-sampai]');
      if (!els.length) { clearInterval(keadaan.pewaktuHitung); keadaan.pewaktuHitung = null; return; }
      var kini = Date.now() + keadaan.selisihServer;
      els.forEach(function (e) {
        var sisa = Math.max(0, parseInt(e.dataset.sampai, 10) - kini);
        var m = Math.floor(sisa / 60000), s = Math.floor((sisa % 60000) / 1000);
        var teks = m + ':' + dua(s);
        if (e.dataset.format === 'tolak') e.textContent = sisa ? 'Jawab dalam ' + teks : 'Waktu habis';
        else if (e.dataset.format === 'tunggu') e.textContent = sisa ? 'Batal otomatis dalam ' + teks : 'Memeriksa…';
        else e.textContent = sisa ? teks : '0:00';
        e.closest('.hitung-tolak, .sisa-bayar') && e.closest('.hitung-tolak, .sisa-bayar').classList.toggle('mepet', sisa < 120000);
      });
    };
    detik();
    keadaan.pewaktuHitung = setInterval(detik, 1000);
  }

  // Suara pendek (dibuka setelah pelanggan menyentuh layar, aturan browser)
  var konteksSuara = null;
  function bukaSuara() {
    try {
      if (!konteksSuara) konteksSuara = new (window.AudioContext || window.webkitAudioContext)();
      if (konteksSuara.state === 'suspended') konteksSuara.resume();
    } catch (e) { konteksSuara = null; }
  }
  document.addEventListener('pointerdown', bukaSuara, { once: true });
  function bunyi(nada) {
    if (!konteksSuara) return;
    try {
      var t0 = konteksSuara.currentTime;
      (nada || [880, 1320]).forEach(function (f, i) {
        var o = konteksSuara.createOscillator(), g = konteksSuara.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + i * 0.18);
        g.gain.exponentialRampToValueAtTime(0.25, t0 + i * 0.18 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.18 + 0.16);
        o.connect(g); g.connect(konteksSuara.destination);
        o.start(t0 + i * 0.18); o.stop(t0 + i * 0.18 + 0.17);
      });
    } catch (e) { /* abaikan */ }
  }

  // Pemberitahuan saat status pesanan berubah
  function beriTahuPelanggan(d) {
    var judul = null, isi = '';
    if (d.status === 'diterima' && d.bayar === 'lunas' && d.metode === 'qris' && d.caraBayar === 'qris') { judul = 'Pembayaran diterima · nomor ' + d.nomor; isi = d.namaWarung + ' sudah memasukkan pesanan Anda ke antrean.'; }
    else if (d.status === 'diterima') { judul = 'Pesanan diterima · nomor ' + d.nomor; isi = d.namaWarung + ' menerima pesanan Anda.'; }
    else if (d.status === 'disajikan') { judul = 'Pesanan siap diambil!'; isi = 'Nomor ' + d.nomor + ' di ' + d.namaWarung + ' sudah siap.'; }
    else if (d.status === 'ditolak') { judul = 'Pesanan tidak diproses'; isi = d.alasanTolak || ''; }
    else if (d.status === 'dibatalkan-warung') { judul = 'Pesanan dibatalkan warung'; isi = (d.alasanBatal || '') + (d.danaKembali ? ' · dana dikembalikan' : ''); }
    if (!judul) return;
    bunyi(d.status === 'ditolak' || d.status === 'dibatalkan-warung' ? [520, 390] : null);
    if (navigator.vibrate) { try { navigator.vibrate(d.status === 'disajikan' ? [200, 100, 200, 100, 300] : [180, 80, 180]); } catch (e) { /* abaikan */ } }
    document.title = (d.status === 'disajikan' ? '✓ Siap diambil · ' : '• ') + (d.nomor || '') + ' · Tiket Digital';
    var pulih = function () { if (!document.hidden) { document.title = keadaan.judulAsli || 'Tiket Digital'; document.removeEventListener('visibilitychange', pulih); } };
    document.addEventListener('visibilitychange', pulih);
    setTimeout(pulih, 8000);
    if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
      try { new Notification(judul, { body: isi, tag: 'tiket-digital' }); } catch (e) { /* abaikan */ }
    }
  }

  // Kartu QRIS di halaman lacak
  function kartuQrisPelanggan(d) {
    var k = el('section', 'kartu kartu-qris');
    var atas = el('div', 'atas-qris');
    var lg = el('span', 'logo-qris', 'QRIS');
    atas.appendChild(lg);
    var tx = el('div');
    tx.appendChild(el('b', '', d.namaWarung));
    tx.appendChild(el('small', '', 'Ref. ' + d.pembayaran.id.slice(0, 8).toUpperCase()));
    atas.appendChild(tx);
    k.appendChild(atas);
    var link = location.origin + location.pathname + '#bank/' + d.pembayaran.id;
    var bingkai = el('div', 'bingkai-qr qr-bayar');
    try { bingkai.appendChild(QR.svg(link, 200)); } catch (e) { bingkai.appendChild(el('small', '', 'QR tidak bisa dibuat.')); }
    k.appendChild(bingkai);
    k.appendChild(el('div', 'nominal-qris', rupiah(d.pembayaran.nominal)));
    var sisa = el('p', 'sisa-bayar');
    sisa.appendChild(ikon('jam'));
    sisa.appendChild(document.createTextNode('Bayar dalam '));
    var sp = el('b');
    sp.dataset.sampai = String(d.pembayaran.sampaiMs);
    sisa.appendChild(sp);
    k.appendChild(sisa);
    mulaiHitungMundur(d.sekarangMs - Date.now());
    var langkah = el('ol', 'cara-qris');
    ['Buka aplikasi e-wallet atau m-banking', 'Pindai QRIS ini, cek nominal, lalu bayar', 'Halaman ini otomatis berubah jadi Lunas'].forEach(function (t) { langkah.appendChild(el('li', '', t)); });
    k.appendChild(langkah);
    var sim = el('a', 'tombol garis tombol-simulasi', 'Buka aplikasi bank (simulasi)');
    sim.href = '#bank/' + d.pembayaran.id;
    sim.target = '_blank';
    sim.rel = 'noopener';
    k.appendChild(sim);
    k.appendChild(el('p', 'catatan-kecil tengah', 'Simulasi untuk prototipe.'));
    var tunggu = el('p', 'menunggu-bayar-teks');
    var dn = el('span', 'denyut-tunggu kecil');
    dn.appendChild(el('span')); dn.appendChild(el('span')); dn.appendChild(el('span'));
    tunggu.appendChild(dn);
    tunggu.appendChild(document.createTextNode('Menunggu pembayaran masuk…'));
    k.appendChild(tunggu);
    return k;
  }

  function bukaDialogBatal(kode) {
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog');
    d.setAttribute('role', 'alertdialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var h = el('h2', '', 'Batalkan pesanan ini?');
    h.id = 'judul-dialog';
    d.appendChild(h);
    d.appendChild(el('p', 'sub-dialog', 'Pesanan dihapus dari warung dan tidak bisa dikembalikan. Anda bisa memesan lagi kapan saja.'));
    var err = buatError();
    var baris = el('div', 'tombol-dialog');
    var tidak = tombol('garis', 'Tidak jadi', tutupDialog);
    var ya = tombolMemuat('merah', 'Ya, batalkan');
    ya.addEventListener('click', function () {
      ya.classList.add('memuat');
      kirimJson('/api/lacak/' + encodeURIComponent(kode) + '/batal', 'POST', {})
        .then(function () { tutupDialog(true); keadaan.plg.aktif = Math.max(0, (keadaan.plg.aktif || 1) - 1); tampilkan('lacak'); })
        .catch(function (x) { ya.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    baris.appendChild(tidak); baris.appendChild(ya);
    d.appendChild(err);
    d.appendChild(baris);
    latar.appendChild(d);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutupDialog(); });
    document.body.appendChild(latar);
    elDialog = latar;
    setTimeout(function () { tidak.focus(); }, 50);
  }

  /* ---------- Bank simulasi (#bank/<id>) — berperan seperti aplikasi e-wallet ---------- */
  function layarBankSimulasi() {
    var id = keadaan.idRute;
    var w = el('main', 'bank-sim');
    elLayar.appendChild(w);
    var kepala = el('header', 'bank-kepala');
    var merek = el('div', 'bank-merek');
    merek.appendChild(el('span', 'bank-logo', 'D'));
    var mt = el('div');
    mt.appendChild(el('b', '', 'DompetSim'));
    mt.appendChild(el('small', '', 'Aplikasi bank simulasi'));
    merek.appendChild(mt);
    kepala.appendChild(merek);
    kepala.appendChild(el('span', 'bank-label', 'SIMULASI'));
    w.appendChild(kepala);
    var isi = el('section', 'bank-isi');
    w.appendChild(isi);
    isi.appendChild(el('p', 'kosong-kecil', 'Membaca QRIS…'));
    if (!id) { isi.textContent = ''; isi.appendChild(el('div', 'pesan-kuning', 'Kode QRIS tidak ada di link.')); return; }
    ambil('/api/bank/' + encodeURIComponent(id)).then(function (t) {
      isi.textContent = '';
      var kartu = el('div', 'bank-kartu');
      kartu.appendChild(el('span', 'bank-kecil', 'Bayar ke'));
      kartu.appendChild(el('b', 'bank-penerima', t.penerima));
      kartu.appendChild(el('span', 'bank-kecil', 'QRIS · Ref. ' + t.referensi));
      kartu.appendChild(el('div', 'bank-nominal', rupiah(t.nominal)));
      isi.appendChild(muncul(kartu, 0));
      var err = buatError();
      if (t.status !== 'belum') {
        var pesan = { lunas: 'Tagihan ini sudah dibayar.', batal: 'Pesanan sudah dibatalkan pelanggan.', kedaluwarsa: 'Tagihan sudah kedaluwarsa.' }[t.status];
        isi.appendChild(el('div', t.status === 'lunas' ? 'pesan-hijau' : 'pesan-kuning', pesan));
        return;
      }
      var saldo = el('div', 'bank-saldo');
      saldo.appendChild(el('span', '', 'Saldo DompetSim'));
      saldo.appendChild(el('b', '', 'Rp500.000'));
      isi.appendChild(muncul(saldo, 1));
      var b = tombolMemuat('utama', 'Bayar ' + rupiah(t.nominal));
      b.classList.add('bank-bayar');
      b.addEventListener('click', function () {
        b.classList.add('memuat');
        kirimJson('/api/bank/' + encodeURIComponent(id) + '/bayar', 'POST', {}).then(function (h) {
          isi.textContent = '';
          var ok = el('div', 'bank-berhasil');
          var svgNS = 'http://www.w3.org/2000/svg';
          var svg = document.createElementNS(svgNS, 'svg');
          svg.setAttribute('viewBox', '0 0 64 64');
          svg.setAttribute('class', 'centang-besar');
          svg.setAttribute('aria-hidden', 'true');
          var c = document.createElementNS(svgNS, 'circle');
          c.setAttribute('cx', '32'); c.setAttribute('cy', '32'); c.setAttribute('r', '30');
          var pt = document.createElementNS(svgNS, 'path');
          pt.setAttribute('d', 'M19 33l9 9 17-18');
          svg.appendChild(c); svg.appendChild(pt);
          ok.appendChild(svg);
          ok.appendChild(el('h1', '', 'Pembayaran berhasil'));
          ok.appendChild(el('div', 'bank-nominal', rupiah(h.nominal)));
          ok.appendChild(el('p', '', 'Ke ' + h.penerima + ' · ' + jamTitik(h.jam)));
          ok.appendChild(el('p', 'catatan-kecil', 'Lunas · nomor ' + h.nomor + '.'));
          isi.appendChild(ok);
        }).catch(function (x) { b.classList.remove('memuat'); tampilSalah(err, x.message); });
      });
      isi.appendChild(muncul(b, 2));
      isi.appendChild(err);
      isi.appendChild(el('p', 'catatan-kecil tengah', 'Simulasi, bukan transaksi sungguhan.'));
    }).catch(function (x) { isi.textContent = ''; isi.appendChild(el('div', 'pesan-kuning', x.message)); });
  }


  /* =========================================================
     Revisi 2 · crop foto, pengaturan akun, jam buka, tutup sementara,
     bunyi pesanan masuk, batal pesanan oleh warung
     ========================================================= */
  (function () {
    var tambah = {
      lonceng: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
      lokasi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
      wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>',
      atur: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
      jeda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/></svg>'
    };
    Object.keys(tambah).forEach(function (k) { if (!IKON[k]) IKON[k] = tambah[k]; });
  })();

  // Status buka sebuah warung (dari server). Data lama tanpa statusBuka: pakai tutupHariIni.
  function warungBuka(w) {
    if (!w) return false;
    if (w.statusBuka) return !!w.statusBuka.buka;
    return !w.tutupHariIni;
  }
  function keteranganBuka(w) {
    if (w && w.statusBuka) return w.statusBuka.keterangan;
    return warungBuka(w) ? 'Buka' : 'Tutup';
  }
  function linkWa(nomor, teks) {
    var n = String(nomor || '').replace(/[^0-9]/g, '');
    if (n.charAt(0) === '0') n = '62' + n.slice(1);
    return 'https://wa.me/' + n + (teks ? '?text=' + encodeURIComponent(teks) : '');
  }

  /* ---------- Potong foto 1:1 ---------- */
  // Membuka jendela potong; hasil: dataURL JPEG persegi 600×600 (atau null bila batal)
  function potongFoto(dataUrl, judul) {
    return new Promise(function (selesai) {
      var img = new Image();
      img.onload = function () { bukaPotong(img, selesai, judul); };
      img.onerror = function () { selesai(null); };
      img.src = dataUrl;
    });
  }
  function bukaPotong(img, selesai, judul) {
    var fokusLama = document.activeElement;
    var latar = el('div', 'potong-latar');
    var kotak = el('div', 'potong-kotak');
    kotak.setAttribute('role', 'dialog');
    kotak.setAttribute('aria-modal', 'true');
    kotak.setAttribute('aria-label', 'Potong foto');
    kotak.appendChild(el('h2', '', judul || 'Atur foto menu'));
    kotak.appendChild(el('p', 'sub-dialog', 'Geser foto dan perbesar sampai ' + (judul ? 'wajah' : 'menu') + ' terlihat pas di kotak.'));
    var jendela = el('div', 'potong-jendela');
    var gambar = el('img', 'potong-gambar');
    gambar.src = img.src;
    gambar.alt = '';
    gambar.draggable = false;
    jendela.appendChild(gambar);
    jendela.appendChild(el('span', 'potong-garis'));
    kotak.appendChild(jendela);

    var baris = el('div', 'potong-zoom');
    var kecil = el('span', 'zoom-ikon kecil'); kecil.appendChild(ikon('kamera'));
    var besar = el('span', 'zoom-ikon'); besar.appendChild(ikon('kamera'));
    var slider = el('input');
    slider.type = 'range'; slider.min = '1'; slider.max = '3'; slider.step = '0.01'; slider.value = '1';
    slider.setAttribute('aria-label', 'Perbesar foto');
    baris.appendChild(kecil); baris.appendChild(slider); baris.appendChild(besar);
    kotak.appendChild(baris);

    var tombolBaris = el('div', 'tombol-dialog');
    var batal = tombol('garis', 'Batal');
    var pakai = tombol('utama', 'Pakai foto');
    tombolBaris.appendChild(batal); tombolBaris.appendChild(pakai);
    kotak.appendChild(tombolBaris);
    latar.appendChild(kotak);
    document.body.appendChild(latar);

    var V = 0, dasar = 1, zoom = 1, x = 0, y = 0;
    var W = img.naturalWidth, H = img.naturalHeight;
    function ukur() {
      V = jendela.clientWidth;
      dasar = Math.max(V / W, V / H);
    }
    function batasi() {
      var s = dasar * zoom;
      x = Math.min(0, Math.max(V - W * s, x));
      y = Math.min(0, Math.max(V - H * s, y));
    }
    function gambarUlang() {
      batasi();
      var s = dasar * zoom;
      gambar.style.width = (W * s) + 'px';
      gambar.style.height = (H * s) + 'px';
      gambar.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    }
    function aturZoom(baru, cx, cy) {
      baru = Math.max(1, Math.min(3, baru));
      if (cx == null) { cx = V / 2; cy = V / 2; }
      var s0 = dasar * zoom, s1 = dasar * baru;
      x = cx - (cx - x) * (s1 / s0);
      y = cy - (cy - y) * (s1 / s0);
      zoom = baru;
      slider.value = String(zoom);
      gambarUlang();
    }
    ukur();
    x = (V - W * dasar) / 2; y = (V - H * dasar) / 2;
    gambarUlang();

    // Geser & cubit (pointer events: mouse, jari, pena)
    var jari = {};
    var awalCubit = null;
    jendela.addEventListener('pointerdown', function (e) {
      jendela.setPointerCapture(e.pointerId);
      jari[e.pointerId] = { x: e.clientX, y: e.clientY };
      jendela.classList.add('geser');
      var ids = Object.keys(jari);
      if (ids.length === 2) {
        var a = jari[ids[0]], b = jari[ids[1]];
        awalCubit = { jarak: Math.hypot(a.x - b.x, a.y - b.y), zoom: zoom };
      }
    });
    jendela.addEventListener('pointermove', function (e) {
      if (!jari[e.pointerId]) return;
      var lama = jari[e.pointerId];
      var ids = Object.keys(jari);
      if (ids.length === 1) {
        x += e.clientX - lama.x; y += e.clientY - lama.y;
        jari[e.pointerId] = { x: e.clientX, y: e.clientY };
        gambarUlang();
      } else if (ids.length === 2 && awalCubit) {
        jari[e.pointerId] = { x: e.clientX, y: e.clientY };
        var a = jari[ids[0]], b = jari[ids[1]];
        var r = jendela.getBoundingClientRect();
        aturZoom(awalCubit.zoom * Math.hypot(a.x - b.x, a.y - b.y) / awalCubit.jarak, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      }
    });
    function lepas(e) {
      delete jari[e.pointerId];
      if (Object.keys(jari).length < 2) awalCubit = null;
      if (!Object.keys(jari).length) jendela.classList.remove('geser');
    }
    jendela.addEventListener('pointerup', lepas);
    jendela.addEventListener('pointercancel', lepas);
    jendela.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = jendela.getBoundingClientRect();
      aturZoom(zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    slider.addEventListener('input', function () { aturZoom(parseFloat(slider.value)); });
    // Panah keyboard untuk menggeser, +/- untuk zoom
    jendela.tabIndex = 0;
    jendela.setAttribute('aria-label', 'Area foto. Panah untuk menggeser, plus atau minus untuk memperbesar.');
    jendela.addEventListener('keydown', function (e) {
      var langkah = 12;
      if (e.key === 'ArrowLeft') x += langkah; else if (e.key === 'ArrowRight') x -= langkah;
      else if (e.key === 'ArrowUp') y += langkah; else if (e.key === 'ArrowDown') y -= langkah;
      else if (e.key === '+' || e.key === '=') { aturZoom(zoom + 0.1); return; }
      else if (e.key === '-') { aturZoom(zoom - 0.1); return; }
      else return;
      e.preventDefault(); gambarUlang();
    });
    function onResize() { var rx = x / V, ry = y / V; ukur(); x = rx * V; y = ry * V; gambarUlang(); }
    window.addEventListener('resize', onResize);

    function tutup(hasil) {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', esc);
      latar.classList.add('keluar');
      setTimeout(function () { latar.remove(); if (fokusLama && fokusLama.focus) fokusLama.focus(); }, 270);
      selesai(hasil);
    }
    function esc(e) { if (e.key === 'Escape') { e.stopPropagation(); tutup(null); } }
    document.addEventListener('keydown', esc);
    batal.addEventListener('click', function () { tutup(null); });
    pakai.addEventListener('click', function () {
      var s = dasar * zoom;
      var c = document.createElement('canvas');
      c.width = 600; c.height = 600;
      var g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, 600, 600);
      g.imageSmoothingQuality = 'high';
      g.drawImage(img, -x / s, -y / s, V / s, V / s, 0, 0, 600, 600);
      tutup(c.toDataURL('image/jpeg', 0.86));
    });
    setTimeout(function () { jendela.focus(); }, 60);
  }

  /* ---------- Bunyi pesanan masuk (pemilik) ---------- */
  var KUNCI_BUNYI = 'tiketDigital.bunyiPemilik';
  function bunyiPemilikAktif() { try { return localStorage.getItem(KUNCI_BUNYI) !== 'mati'; } catch (e) { return true; } }
  function pantauPesananMasuk() {
    if (keadaan.pewaktuMasuk) return;
    var kenal = null;
    var judulAsli = document.title;
    var kedip = null;
    function tanda(t) { return t.sumber === 'online' && (t.status === 'menunggu' || (t.metode === 'qris' && t.bayar === 'lunas' && t.status === 'diterima')); }
    function cek() {
      if (!keadaan.sesi || !keadaan.sesi.masuk) { clearInterval(keadaan.pewaktuMasuk); keadaan.pewaktuMasuk = null; return; }
      ambil('/api/tiket').then(function (d) {
        if (!Array.isArray(d)) return;
        var baru = d.filter(function (t) { return tanda(t) && (!kenal || !kenal[t.id]); });
        if (kenal && baru.length) {
          var qris = baru.filter(function (t) { return t.status === 'diterima'; }).length;
          var judul = qris === baru.length ? 'Pesanan QRIS lunas masuk antrean' : 'Ada ' + baru.length + ' pesanan online baru';
          if (bunyiPemilikAktif()) {
            bunyi([988, 1319, 988, 1319]);
            if (navigator.vibrate) { try { navigator.vibrate([200, 100, 200]); } catch (e) { /* abaikan */ } }
          }
          if (kedip) clearInterval(kedip);
          var nyala = false;
          kedip = setInterval(function () { nyala = !nyala; document.title = nyala ? '🔔 ' + judul : judulAsli; }, 1000);
          var berhenti = function () { if (!document.hidden) { clearInterval(kedip); kedip = null; document.title = judulAsli; document.removeEventListener('visibilitychange', berhenti); } };
          document.addEventListener('visibilitychange', berhenti);
          setTimeout(berhenti, 6000);
          if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
            try { new Notification(judul, { body: baru.map(function (t) { return (t.pelanggan ? t.pelanggan.nama : 'Pelanggan') + ' · ' + rupiah(t.total); }).join('\n'), tag: 'tiket-pemilik' }); } catch (e) { /* abaikan */ }
          }
          if (['beranda', 'antrean'].indexOf(ruteSekarang()) < 0) {
            var t = el('div', 'toast-pesanan');
            t.setAttribute('role', 'status');
            t.appendChild(ikon('lonceng'));
            t.appendChild(el('span', '', judul));
            var lihat = el('button', 'tautan', 'Lihat');
            lihat.type = 'button';
            lihat.addEventListener('click', function () { t.remove(); pindah('beranda'); });
            t.appendChild(lihat);
            document.body.appendChild(t);
            setTimeout(function () { t.classList.add('keluar'); setTimeout(function () { t.remove(); }, 300); }, 7000);
          }
        }
        kenal = kenal || {};
        d.forEach(function (t) { if (tanda(t)) kenal[t.id] = true; });
      }).catch(function () { /* coba lagi */ });
    }
    cek();
    keadaan.pewaktuMasuk = setInterval(cek, 5000);
  }

  /* ---------- Tutup sementara (pemilik) ---------- */
  function bukaDialogTutupSementara() {
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog');
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var h = el('h2', '', 'Tutup pesan online sementara?');
    h.id = 'judul-dialog';
    d.appendChild(h);
    d.appendChild(el('p', 'sub-dialog', 'Pelanggan tidak bisa memesan selama warung tutup. Pesanan yang sudah masuk tetap di antrean.'));
    var pilihan = el('div', 'pilihan-alasan');
    var dipilih = 30;
    [[30, '30 menit'], [60, '1 jam'], [120, '2 jam'], [null, 'Sampai saya buka lagi']].forEach(function (o, i) {
      var b = el('button', 'opsi-bayar' + (i === 0 ? ' pilih' : ''));
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', i === 0 ? 'true' : 'false');
      b.appendChild(el('span', 'radio'));
      b.appendChild(el('b', '', o[1]));
      b.addEventListener('click', function () {
        dipilih = o[0];
        pilihan.querySelectorAll('.opsi-bayar').forEach(function (x) { var on = x === b; x.classList.toggle('pilih', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
      });
      pilihan.appendChild(b);
    });
    d.appendChild(pilihan);
    var err = buatError();
    var baris = el('div', 'tombol-dialog');
    var batal = tombol('garis', 'Batal', tutupDialog);
    var ya = tombolMemuat('kuning', 'Tutup sementara');
    ya.addEventListener('click', function () {
      ya.classList.add('memuat');
      kirimJson('/api/akun/tutup-sementara', 'POST', dipilih == null ? { aktif: true } : { aktif: true, menit: dipilih })
        .then(function (h) { keadaan.sesi.statusBuka = h.statusBuka; keadaan.sesi.akun = h.akun; keadaan.pesanSukses = 'Pesan online ditutup sementara.'; tutupDialog(true); tampilkan(ruteSekarang()); })
        .catch(function (x) { ya.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    baris.appendChild(batal); baris.appendChild(ya);
    d.appendChild(err);
    d.appendChild(baris);
    latar.appendChild(d);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutupDialog(); });
    document.body.appendChild(latar);
    elDialog = latar;
    setTimeout(function () { batal.focus(); }, 50);
  }
  function bukaLagiSementara(b) {
    if (b) b.classList.add('memuat');
    return kirimJson('/api/akun/tutup-sementara', 'POST', { aktif: false })
      .then(function (h) { keadaan.sesi.statusBuka = h.statusBuka; keadaan.sesi.akun = h.akun; keadaan.pesanSukses = 'Pesan online dibuka lagi.'; tampilkan(ruteSekarang()); })
      .catch(function (x) { if (b) b.classList.remove('memuat'); alert(x.message); });
  }

  /* ---------- Batal pesanan oleh warung (+ pengembalian dana QRIS) ---------- */
  var ALASAN_BATAL_WARUNG = ['Menu habis', 'Warung harus tutup', 'Kendala di dapur', 'Permintaan pelanggan'];
  function bukaDialogBatalWarung(t) {
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog');
    d.setAttribute('role', 'alertdialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var h = el('h2', '', 'Batalkan pesanan ' + t.nomor + '?');
    h.id = 'judul-dialog';
    d.appendChild(h);
    var lunasQris = t.bayar === 'lunas';
    d.appendChild(el('p', 'sub-dialog', lunasQris
      ? 'Pesanan ini sudah dibayar ' + (t.metode === 'qris' ? 'QRIS' : 'tunai') + ' ' + rupiah(t.total) + '. Dana ' + (t.metode === 'qris' ? 'dikembalikan otomatis ke e-wallet pelanggan.' : 'harus dikembalikan tunai ke pelanggan.')
      : 'Pelanggan melihat alasannya di halaman lacak pesanan.'));
    var pilihan = el('div', 'pilihan-alasan');
    var dipilih = null;
    ALASAN_BATAL_WARUNG.forEach(function (a) {
      var b = el('button', 'opsi-bayar');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.appendChild(el('span', 'radio'));
      b.appendChild(el('b', '', a));
      b.addEventListener('click', function () {
        dipilih = a;
        pilihan.querySelectorAll('.opsi-bayar').forEach(function (x) { var on = x === b; x.classList.toggle('pilih', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
      });
      pilihan.appendChild(b);
    });
    d.appendChild(pilihan);
    var err = buatError();
    var baris = el('div', 'tombol-dialog');
    var batal = tombol('garis', 'Tidak jadi', tutupDialog);
    var ya = tombolMemuat('merah', lunasQris && t.metode === 'qris' ? 'Batalkan & kembalikan dana' : 'Batalkan pesanan');
    ya.addEventListener('click', function () {
      if (!dipilih) { tampilSalah(err, 'Pilih alasan pembatalan.'); return; }
      ya.classList.add('memuat');
      kirimJson('/api/tiket/' + encodeURIComponent(t.id) + '/batal-warung', 'POST', { alasan: dipilih })
        .then(function (r) {
          keadaan.pesanSukses = r.danaKembali && r.danaKembali.metode === 'qris' ? 'Pesanan dibatalkan. Dana ' + rupiah(r.danaKembali.nominal) + ' dikembalikan ke pelanggan.' : 'Pesanan dibatalkan.';
          return muatData();
        })
        .then(function () { tutupDialog(true); pindah('antrean'); })
        .catch(function (x) { ya.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    baris.appendChild(batal); baris.appendChild(ya);
    d.appendChild(err);
    d.appendChild(baris);
    latar.appendChild(d);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutupDialog(); });
    document.body.appendChild(latar);
    elDialog = latar;
    setTimeout(function () { batal.focus(); }, 50);
  }

  /* ---------- Komponen: ganti nomor HP dengan kode ke nomor baru ---------- */
  function bagianGantiHp(o) {
    // o: { hpSekarang, urlKode, urlSimpan, sesudah(h) }
    var w = el('div', 'ganti-hp');
    var baris = el('div', 'baris-hp');
    var info = el('div');
    if (!o.tanpaLabel) info.appendChild(el('span', 'label-isian', 'Nomor HP'));
    info.appendChild(el('b', '', o.hpSekarang || '-'));
    baris.appendChild(info);
    var ubah = el('button', 'tombol-kecil', 'Ganti nomor');
    ubah.type = 'button';
    baris.appendChild(ubah);
    w.appendChild(baris);
    var area = el('div', 'area-ganti-hp');
    w.appendChild(area);
    ubah.addEventListener('click', function () {
      ubah.hidden = true;
      area.textContent = '';
      var hp = kolomIsian({ label: 'Nomor HP baru', id: 'hp-baru', ikon: 'telepon', placeholder: '08xxxxxxxxxx', inputmode: 'numeric', autocomplete: 'tel' });
      area.appendChild(hp);
      area.appendChild(el('small', 'bantuan-isian', 'Kode 6 angka dikirim ke nomor baru.'));
      var err = buatError();
      var tb = el('div', 'baris-tombol-kecil');
      var batal = tombol('garis', 'Batal', function () { area.textContent = ''; ubah.hidden = false; });
      var kirim = tombolMemuat('utama', 'Kirim kode');
      tb.appendChild(batal); tb.appendChild(kirim);
      area.appendChild(tb);
      area.appendChild(err);
      hp.input.focus();
      kirim.addEventListener('click', function () {
        var nomor = hp.input.value.replace(/[^0-9]/g, '');
        if (!/^08[0-9]{8,12}$/.test(nomor)) { tampilSalah(err, 'Nomor HP harus diawali 08 dan berisi 10–14 angka.'); return; }
        kirim.classList.add('memuat');
        kirimJson(o.urlKode, 'POST', { hp: nomor }).then(function (h) {
          area.textContent = '';
          area.appendChild(komponenVerifikasi({
            hp: h.hpSamar,
            cek: function (k) { return kirimJson(o.urlSimpan, 'POST', { kode: k }); },
            kirimUlang: function () { return kirimJson(o.urlKode, 'POST', { hp: nomor }); },
            teksBenar: 'Nomor HP berhasil diganti',
            labelLanjut: 'Selesai',
            lanjut: function (hasil) { o.sesudah(hasil); }
          }));
        }).catch(function (x) { kirim.classList.remove('memuat'); tampilSalah(err, x.message); });
      });
    });
    return w;
  }

  /* ---------- Layar pemilik · Pengaturan akun ---------- */
  function layarPengaturan() {
    kepalaKembali('Pengaturan akun', 'akun', 'Profil warung, jam buka, dan akun masuk');
    var akun = keadaan.sesi.akun || {};
    var tata = el('div', 'tata-pengaturan ber-tab');
    var info = pesanHijau();
    if (info) tata.appendChild(info);
    // HP: satu bagian per layar lewat tab, supaya tidak menggulir halaman panjang. Laptop: semua tampil.
    var BAGIAN_ATUR = [['profil', 'Profil'], ['jam', 'Jam buka'], ['akun', 'Akun'], ['notif', 'Notifikasi']];
    if (!keadaan.bagianAtur) keadaan.bagianAtur = 'profil';
    var tabAtur = el('div', 'segmen tab-atur hanya-hp');
    tabAtur.setAttribute('role', 'tablist');
    var penandaAtur = el('span', 'penanda-segmen');
    tabAtur.appendChild(penandaAtur);
    function pilihBagian(id, gerak) {
      keadaan.bagianAtur = id;
      var idx = 0;
      BAGIAN_ATUR.forEach(function (b, i) { if (b[0] === id) idx = i; });
      if (!gerak) penandaAtur.style.transition = 'none';
      penandaAtur.style.transform = 'translateX(' + (idx * 100) + '%)';
      if (!gerak) { void penandaAtur.offsetWidth; penandaAtur.style.transition = ''; }
      tabAtur.querySelectorAll('button').forEach(function (b) {
        var on = b.dataset.tabBagian === id; b.classList.toggle('aktif', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      tata.querySelectorAll('[data-bagian]').forEach(function (k) { k.classList.toggle('tampak', k.dataset.bagian === id); });
      tata.dataset.bagianAktif = id;
    }
    BAGIAN_ATUR.forEach(function (b) {
      var t = el('button', '', b[1]);
      t.type = 'button'; t.setAttribute('role', 'tab'); t.dataset.tabBagian = b[0];
      t.addEventListener('click', function () { pilihBagian(b[0], true); });
      tabAtur.appendChild(t);
    });
    tata.appendChild(tabAtur);
    var form = el('form', 'kolom-pengaturan');
    form.noValidate = true;

    var k1 = el('section', 'kartu bagian-atur');
    k1.dataset.bagian = 'profil';
    k1.appendChild(el('h2', '', 'Profil warung'));
    k1.appendChild(bagianFotoProfil(akun));
    var nWarung = kolomIsian({ label: 'Nama warung', id: 'atur-p-warung', ikon: 'toko', maxlength: 40, nilai: akun.namaWarung });
    var nPemilik = kolomIsian({ label: 'Nama pemilik', id: 'atur-p-pemilik', ikon: 'orang', maxlength: 40, nilai: akun.namaPemilik });
    var alamat = kolomIsian({ label: 'Alamat / patokan', id: 'atur-p-alamat', ikon: 'lokasi', maxlength: 120, placeholder: 'Contoh: Jl. Sisingamangaraja, depan gerbang IT Del', nilai: akun.alamat });
    var wa = kolomIsian({ label: 'Nomor WhatsApp warung (opsional)', id: 'atur-p-wa', ikon: 'wa', placeholder: '08xxxxxxxxxx', inputmode: 'numeric', nilai: akun.wa });
    var peta = bagianLokasiPeta(akun);
    [nWarung, nPemilik, alamat, peta, wa].forEach(function (x) { k1.appendChild(x); });
    k1.appendChild(el('small', 'bantuan-isian', 'Ganti nama tidak mengubah link & QR.'));
    form.appendChild(muncul(k1, 0));

    var k2 = el('section', 'kartu bagian-atur');
    k2.dataset.bagian = 'jam';
    k2.appendChild(el('h2', '', 'Jam buka pesan online'));
    var pakaiJam = !!akun.jam;
    var sakelar = el('label', 'sakelar-cek');
    var cek = el('input'); cek.type = 'checkbox'; cek.checked = pakaiJam; cek.id = 'atur-p-pakai-jam';
    sakelar.appendChild(cek);
    sakelar.appendChild(el('span', 'jalur'));
    sakelar.appendChild(el('span', '', 'Atur jam buka'));
    k2.appendChild(sakelar);
    var jamBaris = el('div', 'baris-jam');
    function kolomJam(label, id, nilai) {
      var w = el('label', 'kolom-jam');
      w.appendChild(el('span', 'label-isian', label));
      var i = el('input', 'kolom'); i.type = 'time'; i.id = id; i.value = nilai; i.step = 300;
      w.appendChild(i); w.input = i;
      return w;
    }
    var jBuka = kolomJam('Buka', 'atur-p-buka', akun.jam ? akun.jam.buka : '07:00');
    var jTutup = kolomJam('Tutup', 'atur-p-tutup', akun.jam ? akun.jam.tutup : '21:00');
    jamBaris.appendChild(jBuka); jamBaris.appendChild(jTutup);
    k2.appendChild(jamBaris);
    var ketJam = el('small', 'bantuan-isian');
    function aturJam() {
      jamBaris.classList.toggle('mati', !cek.checked);
      jBuka.input.disabled = !cek.checked; jTutup.input.disabled = !cek.checked;
      ketJam.textContent = cek.checked ? 'Di luar jam ini pesan online tutup.' : 'Pesan online buka sampai tutup hari.';
    }
    cek.addEventListener('change', aturJam);
    aturJam();
    k2.appendChild(ketJam);
    form.appendChild(muncul(k2, 1));

    var k3 = el('section', 'kartu bagian-atur');
    k3.dataset.bagian = 'akun';
    k3.appendChild(el('h2', '', 'Akun masuk'));
    var usn = kolomUsername('atur-p-usn', akun.username);
    k3.appendChild(usn);
    form.appendChild(muncul(k3, 2));

    var err = buatError();
    var simpan = tombolMemuat('utama', 'Simpan perubahan');
    simpan.type = 'submit';
    var bawah = el('div', 'simpan-atur');
    bawah.appendChild(err);
    bawah.appendChild(simpan);
    form.appendChild(bawah);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var salahU = cekUsername(usn.input.value);
      if (salahU) { pilihBagian('akun', true); tampilSalah(err, salahU); usn.input.focus(); return; }
      if (cek.checked && (!jBuka.input.value || !jTutup.input.value)) { pilihBagian('jam', true); tampilSalah(err, 'Isi jam buka dan jam tutup.'); return; }
      simpan.classList.add('memuat');
      kirimJson('/api/akun/profil', 'PATCH', {
        namaWarung: nWarung.input.value, namaPemilik: nPemilik.input.value, username: usn.input.value.trim().toLowerCase(),
        alamat: alamat.input.value, wa: wa.input.value,
        lokasi: peta.ambilNilai().lokasi, linkMaps: peta.ambilNilai().linkMaps,
        jam: cek.checked ? { buka: jBuka.input.value, tutup: jTutup.input.value } : null
      }).then(function (a) {
        keadaan.sesi.akun = a;
        keadaan.sesi.namaWarung = a.namaWarung;
        return ambil('/api/akun/status').then(function (s) { keadaan.sesi = s; });
      }).then(function () {
        keadaan.pesanSukses = 'Pengaturan disimpan.';
        pindah('akun');
      }).catch(function (x) { simpan.classList.remove('memuat'); tampilSalah(err, x.message); });
    });
    tata.appendChild(form);

    // Kolom kanan: nomor HP, kata sandi, pemberitahuan
    var kanan = el('div', 'kolom-pengaturan');
    var k4 = el('section', 'kartu bagian-atur');
    k4.dataset.bagian = 'akun';
    k4.appendChild(el('h2', '', 'Keamanan'));
    k4.appendChild(bagianGantiHp({
      hpSekarang: akun.hp, urlKode: '/api/akun/hp/kode', urlSimpan: '/api/akun/hp',
      sesudah: function (a) { keadaan.sesi.akun = a; keadaan.pesanSukses = 'Nomor HP diganti. Gunakan nomor baru saat masuk.'; tampilkan('pengaturan'); }
    }));
    var ks = el('button', 'baris-akun');
    ks.type = 'button';
    var lg = el('span', 'lingkar-kecil'); lg.appendChild(ikon('gembok')); ks.appendChild(lg);
    var tk = el('span', 'teks'); tk.appendChild(el('b', '', 'Ubah kata sandi')); ks.appendChild(tk);
    ks.appendChild(ikon('kanan', 'panah'));
    ks.addEventListener('click', function () { pindah('ubah-sandi'); });
    k4.appendChild(ks);
    kanan.appendChild(muncul(k4, 1));

    var k5 = el('section', 'kartu bagian-atur');
    k5.dataset.bagian = 'notif';
    k5.appendChild(el('h2', '', 'Pemberitahuan pesanan'));
    var sk = el('label', 'sakelar-cek');
    var cb = el('input'); cb.type = 'checkbox'; cb.checked = bunyiPemilikAktif(); cb.id = 'atur-p-bunyi';
    sk.appendChild(cb); sk.appendChild(el('span', 'jalur')); sk.appendChild(el('span', '', 'Bunyi saat ada pesanan masuk'));
    cb.addEventListener('change', function () {
      try { localStorage.setItem(KUNCI_BUNYI, cb.checked ? 'nyala' : 'mati'); } catch (e) { /* abaikan */ }
      if (cb.checked) { bukaSuara(); bunyi([988, 1319]); }
    });
    k5.appendChild(sk);
    var coba = el('button', 'tautan', 'Coba bunyi');
    coba.type = 'button';
    coba.addEventListener('click', function () { bukaSuara(); bunyi([988, 1319, 988, 1319]); });
    k5.appendChild(coba);
    if ('Notification' in window && window.isSecureContext && Notification.permission === 'default') {
      var izin = el('button', 'tautan', 'Izinkan notifikasi browser');
      izin.type = 'button';
      izin.addEventListener('click', function () { Notification.requestPermission().then(function () { izin.remove(); }); });
      k5.appendChild(izin);
    }
    k5.appendChild(el('small', 'bantuan-isian', 'Biarkan tab ini tetap terbuka.'));
    kanan.appendChild(muncul(k5, 2));
    tata.appendChild(kanan);
    elLayar.appendChild(tata);
    pilihBagian(keadaan.bagianAtur, false);
  }

  /* ---------- Layar pelanggan · Pengaturan akun ---------- */
  function layarPengaturanPelanggan() {
    if (!keadaan.plg.masuk) { keMasukPelanggan('masuk'); return; }
    kepalaPelanggan('Pengaturan akun', 'pesananku');
    var isi = el('main', 'isi-pelanggan tata-pengaturan plg');
    elLayar.appendChild(isi);
    if (keadaan.pesanPlg) { isi.appendChild(el('div', 'pesan-hijau', keadaan.pesanPlg)); keadaan.pesanPlg = ''; }

    var k1 = el('form', 'kartu bagian-atur');
    k1.noValidate = true;
    k1.appendChild(el('h2', '', 'Profil'));
    var nm = kolomIsian({ label: 'Nama', id: 'plg-atur-nama', ikon: 'orang', maxlength: 30, nilai: keadaan.plg.nama });
    var usn = kolomUsername('plg-atur-usn', keadaan.plg.username);
    k1.appendChild(nm); k1.appendChild(usn);
    var err1 = buatError();
    var s1 = tombolMemuat('utama', 'Simpan profil');
    s1.type = 'submit';
    k1.appendChild(err1); k1.appendChild(s1);
    k1.addEventListener('submit', function (e) {
      e.preventDefault();
      var salahU = cekUsername(usn.input.value);
      if (salahU) { tampilSalah(err1, salahU); return; }
      s1.classList.add('memuat');
      kirimJson('/api/pelanggan/profil', 'PATCH', { nama: nm.input.value, username: usn.input.value.trim().toLowerCase() }).then(function (h) {
        keadaan.plg.nama = h.nama; keadaan.plg.username = h.username; keadaan.kp.nama = h.nama; simpanKp();
        keadaan.pesanPlg = 'Profil disimpan.';
        tampilkan('pengaturan-plg');
      }).catch(function (x) { s1.classList.remove('memuat'); tampilSalah(err1, x.message); });
    });
    k1.insertBefore(bagianFotoPelanggan(), k1.children[1]);
    isi.appendChild(muncul(k1, 0));

    var k2 = el('section', 'kartu bagian-atur');
    k2.appendChild(el('h2', '', 'Nomor HP'));
    k2.appendChild(bagianGantiHp({
      tanpaLabel: true, hpSekarang: hpSamar(keadaan.plg.hp), urlKode: '/api/pelanggan/hp/kode', urlSimpan: '/api/pelanggan/hp',
      sesudah: function (h) { keadaan.plg.hp = h.hp; keadaan.pesanPlg = 'Nomor HP diganti. Riwayat pesanan ikut pindah.'; tampilkan('pengaturan-plg'); }
    }));
    isi.appendChild(muncul(k2, 1));

    var k3 = el('form', 'kartu bagian-atur');
    k3.noValidate = true;
    k3.appendChild(el('h2', '', 'Ubah kata sandi'));
    var lama = kolomIsian({ label: 'Kata sandi sekarang', id: 'plg-atur-lama', ikon: 'gembok', type: 'password', autocomplete: 'current-password' });
    var baru = kolomIsian({ label: 'Kata sandi baru', id: 'plg-atur-baru', ikon: 'gembok', type: 'password', autocomplete: 'new-password' });
    var ulang = kolomIsian({ label: 'Ulangi kata sandi baru', id: 'plg-atur-ulang', ikon: 'gembok', type: 'password', autocomplete: 'new-password' });
    [lama, baru, ulang].forEach(function (x) { k3.appendChild(x); });
    k3.appendChild(el('small', 'bantuan-isian', 'Minimal 6 karakter, bebas huruf, angka, atau simbol.'));
    var err3 = buatError();
    var s3 = tombolMemuat('garis', 'Ubah kata sandi');
    s3.type = 'submit';
    k3.appendChild(err3); k3.appendChild(s3);
    var lupaAkun = el('button', 'tautan', 'Lupa kata sandi?');
    lupaAkun.type = 'button';
    lupaAkun.addEventListener('click', function () { lupaSandiDiAkun(k3); });
    k3.appendChild(lupaAkun);
    k3.addEventListener('submit', function (e) {
      e.preventDefault();
      if (baru.input.value.length < 6) { tampilSalah(err3, 'Kata sandi baru minimal 6 karakter.'); return; }
      if (baru.input.value !== ulang.input.value) { tampilSalah(err3, 'Kata sandi baru dan ulangannya belum sama.'); return; }
      s3.classList.add('memuat');
      kirimJson('/api/pelanggan/sandi', 'POST', { lama: lama.input.value, baru: baru.input.value }).then(function () {
        keadaan.pesanPlg = 'Kata sandi berhasil diubah.';
        tampilkan('pengaturan-plg');
      }).catch(function (x) { s3.classList.remove('memuat'); tampilSalah(err3, x.message); });
    });
    isi.appendChild(muncul(k3, 2));
  }

  function bagianFotoPelanggan() {
    var w = el('div', 'foto-profil-atur');
    w.appendChild(avatarWarung(keadaan.plg.foto, inisialDari(keadaan.plg.nama)));
    var kanan = el('div', 'aksi-foto-profil');
    kanan.appendChild(el('b', '', 'Foto profil'));
    var input = el('input'); input.type = 'file'; input.accept = 'image/jpeg,image/png,image/webp'; input.className = 'tersembunyi-file';
    var baris = el('div', 'baris-foto-profil');
    var pilih = tombolMemuat('garis', keadaan.plg.foto ? 'Ganti foto' : 'Pilih foto');
    pilih.classList.add('tombol-kecil-garis');
    pilih.type = 'button';
    pilih.addEventListener('click', function () { input.click(); });
    baris.appendChild(pilih);
    var err = buatError();
    function simpan(url, pesan) {
      pilih.classList.add('memuat');
      return kirimJson('/api/pelanggan/foto', 'POST', { foto: url }).then(function (h) {
        keadaan.plg.foto = h.foto; keadaan.pesanPlg = pesan; tampilkan('pengaturan-plg');
      });
    }
    function gagal(x) { pilih.classList.remove('memuat'); input.value = ''; tampilSalah(err, x.message); }
    if (keadaan.plg.foto) {
      var hapus = el('button', 'tautan merah', 'Hapus');
      hapus.type = 'button';
      hapus.addEventListener('click', function () { simpan(null, 'Foto profil dihapus.').catch(gagal); });
      baris.appendChild(hapus);
    }
    input.addEventListener('change', function () {
      bacaFoto(input.files[0]).then(function (asli) { return asli ? potongFoto(asli, 'Atur foto profil') : null; }).then(function (url) {
        input.value = '';
        if (url) return simpan(url, 'Foto profil disimpan.');
      }).catch(gagal);
    });
    kanan.appendChild(baris); kanan.appendChild(err); kanan.appendChild(input);
    w.appendChild(kanan);
    return w;
  }

  // Lupa kata sandi dari Pengaturan akun: kirim kode → verifikasi → kata sandi baru
  function lupaSandiDiAkun(kartu) {
    var hp = keadaan.plg.hp;
    var minta = function () { return kirimJson('/api/pelanggan/kode', 'POST', { id: hp, tujuan: 'lupa' }); };
    var err = kartu.querySelector('.err-lupa') || buatError();
    err.classList.add('err-lupa');
    minta().then(function (h) {
      var wadah = el('section', 'kartu bagian-atur');
      wadah.appendChild(komponenVerifikasi({
        hp: h.hpSamar,
        cek: function (k) { return kirimJson('/api/pelanggan/cek-kode', 'POST', { id: hp, tujuan: 'lupa', kode: k }); },
        kirimUlang: minta,
        teksBenar: 'Sekarang buat kata sandi baru Anda.',
        labelLanjut: 'Buat kata sandi baru',
        lanjut: function (v) {
          wadah.textContent = '';
          var form = el('form', 'bagian-atur');
          form.noValidate = true;
          form.appendChild(el('h2', '', 'Buat kata sandi baru'));
          var p1 = kolomPin('Kata sandi baru', 'atur-pin', 'new-password');
          var p2 = kolomPin('Ulangi kata sandi baru', 'atur-pin2', 'new-password');
          var s = tombolMemuat('utama', 'Simpan kata sandi');
          s.type = 'submit';
          var errForm = buatError();
          [p1, p2, s, errForm].forEach(function (x) { form.appendChild(x); });
          form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (p1.input.value.length < 6) { tampilSalah(errForm, 'Kata sandi minimal 6 karakter.'); return; }
            if (p1.input.value !== p2.input.value) { tampilSalah(errForm, 'Kedua kata sandi tidak sama.'); return; }
            s.classList.add('memuat');
            kirimJson('/api/pelanggan/pin-baru', 'POST', { token: v.token, pin: p1.input.value }).then(function () {
              keadaan.pesanPlg = 'Kata sandi berhasil diubah.';
              tampilkan('pengaturan-plg');
            }).catch(function (x) { s.classList.remove('memuat'); tampilSalah(errForm, x.message); });
          });
          wadah.appendChild(form);
        }
      }));
      kartu.replaceWith(wadah);
    }).catch(function (x) { kartu.appendChild(err); tampilSalah(err, x.message); });
  }

  function inisialDari(nama) {
    return String(nama || 'W').split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x.charAt(0).toUpperCase(); }).join('');
  }
  function avatarWarung(foto, inisial) {
    var a = el('span', 'inisial-profil' + (foto ? ' ada-foto' : ''));
    if (foto) {
      var img = el('img'); img.alt = ''; img.src = foto;
      img.onerror = function () { a.classList.remove('ada-foto'); a.textContent = inisial; };
      a.appendChild(img);
    } else a.textContent = inisial;
    return a;
  }
  // Foto profil warung: pilih → potong 1:1 → langsung disimpan
  function bagianFotoProfil(akun) {
    var w = el('div', 'foto-profil-atur');
    var av = el('div', 'tempat-avatar');
    av.appendChild(avatarWarung(akun.foto, inisialDari(akun.namaWarung)));
    w.appendChild(av);
    var kanan = el('div', 'aksi-foto-profil');
    kanan.appendChild(el('b', '', 'Foto profil warung'));
    kanan.appendChild(el('small', 'bantuan-isian', 'Foto depan warung atau logo. Dipotong persegi 1:1.'));
    var baris = el('div', 'baris-foto-profil');
    var input = el('input'); input.type = 'file'; input.accept = 'image/jpeg,image/png,image/webp'; input.className = 'tersembunyi-file';
    var pilih = tombolMemuat('garis', akun.foto ? 'Ganti foto' : 'Pilih foto');
    pilih.classList.add('tombol-kecil-garis');
    pilih.type = 'button';
    pilih.addEventListener('click', function () { input.click(); });
    baris.appendChild(pilih);
    if (akun.foto) {
      var hapus = el('button', 'tautan merah', 'Hapus');
      hapus.type = 'button';
      hapus.addEventListener('click', function () {
        kirimJson('/api/akun/foto', 'DELETE').then(function (a) { keadaan.sesi.akun = a; keadaan.pesanSukses = 'Foto profil dihapus.'; tampilkan('pengaturan'); })
          .catch(function (x) { tampilSalah(err, x.message); });
      });
      baris.appendChild(hapus);
    }
    kanan.appendChild(baris);
    var err = buatError();
    kanan.appendChild(err);
    kanan.appendChild(input);
    w.appendChild(kanan);
    input.addEventListener('change', function () {
      bacaFoto(input.files[0]).then(function (asli) { return asli ? potongFoto(asli) : null; }).then(function (url) {
        input.value = '';
        if (!url) return;
        pilih.classList.add('memuat');
        return kirimJson('/api/akun/foto', 'POST', { foto: url }).then(function (a) {
          keadaan.sesi.akun = a;
          av.textContent = '';
          var baru = avatarWarung(a.foto, inisialDari(a.namaWarung));
          baru.classList.add('pop');
          av.appendChild(baru);
          pilih.classList.remove('memuat');
          (pilih.querySelector('.teks-tombol') || pilih).textContent = 'Ganti foto';
          tampilSalah(err, '');
        });
      }).catch(function (x) { pilih.classList.remove('memuat'); input.value = ''; tampilSalah(err, x.message); });
    });
    return w;
  }

  // Banner gradasi di atas menu pelanggan: status, nama, perkiraan, alamat/WA
  function bannerWarung(w) {
    var bn = el('section', 'banner-warung');
    var kiri = el('div', 'banner-teks');
    var st = el('span', 'lencana-buka' + (warungBuka(w) ? '' : ' tutup'));
    st.appendChild(el('span', 'titik'));
    st.appendChild(document.createTextNode(keteranganBuka(w)));
    kiri.appendChild(st);
    kiri.appendChild(el('h1', '', w.nama));
    var p = w.profil || {};
    var sub = warungBuka(w)
      ? (w.estimasiMenit ? 'Siap ± ' + w.estimasiMenit + ' menit' + (w.antrean ? ' · ' + w.antrean + ' antrean' : '') : 'Pesan dulu, ambil tanpa antre')
      : (p.jam ? 'Jam buka ' + p.jam.buka + '–' + p.jam.tutup : 'Belum menerima pesanan');
    kiri.appendChild(el('p', '', sub));
    var info = el('div', 'banner-info');
    if (adaPeta(p)) info.appendChild(tautanPeta(p, 'butir-banner tautan-peta', p.alamat || 'Lihat lokasi'));
    if (p.wa) {
      var l = el('a', 'butir-banner tautan-wa');
      l.href = linkWa(p.wa, 'Halo ' + w.nama + ', saya mau tanya soal pesanan.');
      l.target = '_blank'; l.rel = 'noopener';
      l.appendChild(ikon('wa')); l.appendChild(el('span', '', 'WhatsApp'));
      info.appendChild(l);
    }
    if (info.childNodes.length) kiri.appendChild(info);
    bn.appendChild(kiri);
    var gbr = el('div', 'banner-foto');
    gbr.setAttribute('aria-hidden', 'true');
    // Hanya foto profil warung (diatur pemilik di Akun › Pengaturan), bukan foto menu
    if (w.fotoProfil) { bn.classList.add('ada-foto'); var im = el('img'); im.src = w.fotoProfil; im.alt = ''; im.loading = 'lazy'; gbr.appendChild(im); }
    else { gbr.classList.add('tanpa-foto'); gbr.appendChild(ikon('toko')); }
    bn.appendChild(gbr);
    return bn;
  }

  // Kartu info warung di halaman menu pelanggan
  function kartuInfoWarung(w) {
    var k = el('section', 'info-warung');
    var st = el('span', 'lencana-buka' + (warungBuka(w) ? '' : ' tutup'));
    st.appendChild(el('span', 'titik'));
    st.appendChild(document.createTextNode(keteranganBuka(w)));
    k.appendChild(st);
    var p = w.profil || {};
    if (w.estimasiMenit && warungBuka(w)) { var e = el('span', 'butir-info'); e.appendChild(ikon('jam')); e.appendChild(document.createTextNode((w.antrean ? w.antrean + ' pesanan di antrean · ' : 'Antrean kosong · ') + 'siap ± ' + w.estimasiMenit + ' menit')); k.appendChild(e); }
    if (p.jam && !warungBuka(w)) { var j = el('span', 'butir-info'); j.appendChild(ikon('jam')); j.appendChild(document.createTextNode('Jam buka ' + p.jam.buka + '–' + p.jam.tutup)); k.appendChild(j); }
    if (adaPeta(p)) k.appendChild(tautanPeta(p, 'butir-info tautan-peta', p.alamat || 'Lihat lokasi'));
    if (p.wa) {
      var l = el('a', 'butir-info tautan-wa');
      l.href = linkWa(p.wa, 'Halo ' + w.nama + ', saya mau tanya soal pesanan.');
      l.target = '_blank'; l.rel = 'noopener';
      l.appendChild(ikon('wa')); l.appendChild(document.createTextNode('Chat WhatsApp'));
      k.appendChild(l);
    }
    return k;
  }

  /* =========================================================
     Tahap 9 · Stok porsi, menu terlaris, struk digital, perkiraan waktu tunggu
     ========================================================= */
  function menuHabis(m) { return !m || m.tersedia === false || m.sisa === 0; }
  function batasStok(m) { return m && m.sisa != null ? m.sisa : 99; }
  function labelSisa(m) {
    if (!m || m.sisa == null || m.sisa === 0 || m.tersedia === false) return null;
    if (m.sisa > 10) return null;
    return el('span', 'label-sisa', 'Sisa ' + m.sisa);
  }
  // Getar kecil + pesan saat jumlah sudah mencapai stok
  function kabarStokMentok(id, m) {
    document.querySelectorAll('.kartu-menu[data-id="' + id + '"]').forEach(function (k) {
      k.classList.remove('mentok'); void k.offsetWidth; k.classList.add('mentok');
      var l = k.querySelector('.label-sisa');
      if (!l) { l = el('span', 'label-sisa'); k.appendChild(l); }
      l.textContent = 'Stok tinggal ' + m.sisa;
    });
  }

  /* ---------- Struk digital (gambar PNG dibuat dengan canvas) ---------- */
  function gambarStruk(s) {
    var L = 380, skala = 2, pad = 24;
    var baris = [];
    function tambah(teks, o) { baris.push(Object.assign({ teks: teks }, o || {})); }
    tambah(s.namaWarung, { tebal: true, besar: 20, tengah: true });
    if (s.alamat) {
      // Alamat panjang dibagi ke beberapa baris sesuai lebar kertas struk
      var ukur = document.createElement('canvas').getContext('2d');
      ukur.font = '400 12px "Inter", "Segoe UI", system-ui, -apple-system, sans-serif';
      var lebarMaks = L - pad * 2, sisa = '';
      String(s.alamat).split(/\s+/).filter(Boolean).forEach(function (kata) {
        var coba = sisa ? sisa + ' ' + kata : kata;
        if (ukur.measureText(coba).width <= lebarMaks) { sisa = coba; return; }
        if (sisa) tambah(sisa, { kecil: true, tengah: true, abu: true });
        sisa = kata;
        while (ukur.measureText(sisa).width > lebarMaks) {
          var n = sisa.length - 1;
          while (n > 1 && ukur.measureText(sisa.slice(0, n)).width > lebarMaks) n--;
          tambah(sisa.slice(0, n), { kecil: true, tengah: true, abu: true });
          sisa = sisa.slice(n);
        }
      });
      if (sisa) tambah(sisa, { kecil: true, tengah: true, abu: true });
    }
    tambah('—', { garis: true });
    if (s.nomor) { tambah('NOMOR ANTREAN', { kecil: true, tengah: true, abu: true }); tambah(s.nomor, { tebal: true, besar: 40, tengah: true }); }
    tambah(labelTanggal(s.tanggal) + (s.jam ? ' · ' + jamTitik(s.jam) : ''), { kecil: true, tengah: true, abu: true });
    if (s.pelanggan) tambah('Atas nama ' + s.pelanggan, { kecil: true, tengah: true, abu: true });
    tambah('—', { garis: true });
    s.items.forEach(function (i) { tambah(i.jumlah + 'x ' + i.nama, { kanan: rupiah(i.harga * i.jumlah) }); });
    if (s.catatan) tambah('Catatan: ' + s.catatan, { kecil: true, abu: true });
    tambah('—', { garis: true });
    tambah('Total', { tebal: true, besar: 17, kanan: rupiah(s.total) });
    if (s.kembalian > 0) { tambah('Tunai diterima', { kanan: rupiah(s.uangDiterima) }); tambah('Kembalian', { tebal: true, kanan: rupiah(s.kembalian) }); }
    var status = s.bayar === 'lunas' ? 'LUNAS · ' + (s.metode === 'qris' ? 'QRIS' : 'Tunai') + (s.jamBayar ? ' · ' + jamTitik(s.jamBayar) : '')
      : s.bayar === 'dikembalikan' ? 'DIBATALKAN · dana dikembalikan' : 'BELUM LUNAS · bayar di warung';
    tambah(status, { tebal: true, tengah: true, warna: s.bayar === 'lunas' ? '#0F8A4B' : (s.bayar === 'dikembalikan' ? '#4F46E5' : '#C2410C'), kotak: true });
    if (s.ref) tambah('Ref. QRIS ' + s.ref, { kecil: true, tengah: true, abu: true });
    tambah('Terima kasih sudah memesan!', { kecil: true, tengah: true, abu: true, atas: 8 });
    tambah('Tiket Digital', { kecil: true, tengah: true, abu: true });

    function tinggiBaris(b) { return b.garis ? 22 : (b.besar || (b.kecil ? 12 : 14)) * 1.45 + (b.kotak ? 14 : 0) + (b.atas || 0); }
    var H = pad * 2 + baris.reduce(function (j, b) { return j + tinggiBaris(b); }, 0) + 14;
    var c = document.createElement('canvas');
    c.width = L * skala; c.height = H * skala;
    var g = c.getContext('2d');
    g.scale(skala, skala);
    g.fillStyle = '#F4F6FA'; g.fillRect(0, 0, L, H);
    // Kertas dengan tepi bawah bergerigi
    g.fillStyle = '#fff';
    g.beginPath(); g.moveTo(8, 8); g.lineTo(L - 8, 8); g.lineTo(L - 8, H - 14);
    for (var x = L - 8; x > 8; x -= 12) { g.lineTo(x - 6, H - 6); g.lineTo(Math.max(8, x - 12), H - 14); }
    g.closePath(); g.fill();
    var huruf = '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif';
    var y = pad + 4;
    baris.forEach(function (b) {
      var t = tinggiBaris(b);
      y += b.atas || 0;
      if (b.garis) {
        g.strokeStyle = '#D5DCE5'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(pad, y + 10); g.lineTo(L - pad, y + 10); g.stroke(); g.setLineDash([]);
        y += t; return;
      }
      var ukuran = b.besar || (b.kecil ? 12 : 14);
      g.font = (b.tebal ? '700 ' : '400 ') + ukuran + 'px ' + huruf;
      g.fillStyle = b.warna || (b.abu ? '#6B7385' : '#1A2B45');
      g.textBaseline = 'top';
      if (b.kotak) {
        var lebar = g.measureText(b.teks).width + 24;
        g.fillStyle = b.warna + '1A';
        g.beginPath(); if (g.roundRect) g.roundRect((L - lebar) / 2, y, lebar, ukuran + 14, 8); else g.rect((L - lebar) / 2, y, lebar, ukuran + 14); g.fill();
        g.fillStyle = b.warna;
        g.textAlign = 'center'; g.fillText(b.teks, L / 2, y + 7);
      } else if (b.tengah) { g.textAlign = 'center'; g.fillText(b.teks, L / 2, y); }
      else {
        g.textAlign = 'left';
        var maks = L - pad * 2 - (b.kanan ? 110 : 0);
        var teks = b.teks;
        while (g.measureText(teks).width > maks && teks.length > 4) teks = teks.slice(0, -2);
        if (teks !== b.teks) teks = teks.slice(0, -1) + '…';
        g.fillText(teks, pad, y);
        if (b.kanan) { g.textAlign = 'right'; g.fillText(b.kanan, L - pad, y); }
      }
      y += t;
    });
    return c.toDataURL('image/png');
  }

  function bukaStruk(s) {
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog dialog-struk');
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var h = el('h2', '', 'Struk pesanan' + (s.nomor ? ' ' + s.nomor : ''));
    h.id = 'judul-dialog';
    d.appendChild(h);
    var url = gambarStruk(s);
    var img = el('img', 'gambar-struk');
    img.src = url;
    img.alt = 'Struk ' + s.namaWarung + (s.nomor ? ' nomor ' + s.nomor : '') + ', total ' + rupiah(s.total) + (s.bayar === 'lunas' ? ', lunas' : '');
    var gulir = el('div', 'gulir-struk');
    gulir.appendChild(img);
    d.appendChild(gulir);
    var namaFile = 'struk-' + String(s.namaWarung).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + (s.nomor || 'pesanan') + '.png';
    var baris = el('div', 'tombol-dialog');
    var unduh = el('a', 'tombol garis', 'Unduh');
    unduh.href = url; unduh.download = namaFile;
    baris.appendChild(unduh);
    var bisaBagi = false;
    try {
      var b = atob(url.split(',')[1]); var arr = new Uint8Array(b.length);
      for (var i = 0; i < b.length; i++) arr[i] = b.charCodeAt(i);
      var file = new File([arr], namaFile, { type: 'image/png' });
      bisaBagi = !!(navigator.canShare && navigator.canShare({ files: [file] }));
    } catch (e) { bisaBagi = false; }
    if (bisaBagi) {
      baris.appendChild(tombol('utama', 'Bagikan', function () {
        navigator.share({ files: [file], title: 'Struk ' + s.namaWarung }).catch(function () { /* dibatalkan */ });
      }));
    }
    baris.appendChild(tombol(bisaBagi ? 'garis' : 'utama', 'Tutup', tutupDialog));
    d.appendChild(baris);
    latar.appendChild(d);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutupDialog(); });
    document.body.appendChild(latar);
    elDialog = latar;
    setTimeout(function () { unduh.focus(); }, 50);
  }

  function strukDariTiketPemilik(t) {
    var a = keadaan.sesi.akun || {};
    return {
      namaWarung: a.namaWarung || 'Warung', alamat: a.alamat || '', nomor: t.nomor, tanggal: t.tanggalBayar || t.tanggal,
      jam: t.jamMasuk, pelanggan: t.pelanggan ? t.pelanggan.nama : '', items: t.items, catatan: t.catatan, total: t.total,
      bayar: t.bayar, metode: t.metode, jamBayar: t.jamBayar, uangDiterima: t.uangDiterima, kembalian: t.kembalian, ref: t.pembayaran && t.metode === 'qris' ? String(t.pembayaran.id).slice(0, 8).toUpperCase() : ''
    };
  }
  function strukDariLacak(d) {
    return {
      namaWarung: d.namaWarung, alamat: d.profilWarung ? d.profilWarung.alamat : '', nomor: d.nomor, tanggal: d.buktiBayar ? d.buktiBayar.tanggal : d.tanggal,
      jam: d.jamPesan, pelanggan: d.nama, items: d.items, catatan: d.catatan, total: d.total,
      bayar: d.bayar, metode: d.metode, jamBayar: d.buktiBayar ? d.buktiBayar.jam : null, uangDiterima: d.uangDiterima, kembalian: d.kembalian, ref: d.buktiBayar ? d.buktiBayar.ref : ''
    };
  }

  // Kartu menu terlaris (Ringkasan keuangan)
  function kartuTerlaris(k) {
    var kartu = el('section', 'kartu');
    var kh = el('div', 'kartu-kepala'); kh.appendChild(ikon('grafik')); kh.appendChild(el('h2', '', 'Menu terlaris')); kartu.appendChild(kh);
    if (!k.terlaris || !k.terlaris.length) { kartu.appendChild(el('p', 'kosong-kecil', 'Belum ada pesanan lunas di periode ini.')); return kartu; }
    var maks = k.terlaris[0].porsi;
    k.terlaris.forEach(function (x, i) {
      var b = el('div', 'baris-laris');
      b.appendChild(el('span', 'peringkat p' + (i + 1), String(i + 1)));
      var f = el('span', 'foto kotak kecil-laris');
      pasangFoto(f, { id: x.menuId, nama: x.nama, foto: x.foto });
      b.appendChild(f);
      var t = el('div', 'teks-laris');
      var at = el('div', 'atas-kategori');
      at.appendChild(el('b', '', x.nama));
      at.appendChild(el('span', 'porsi-laris', x.porsi + ' porsi'));
      t.appendChild(at);
      var jalur = el('div', 'jalur-kategori laris');
      var isiJ = el('span'); isiJ.style.setProperty('--lebar', Math.max(4, Math.round(x.porsi / maks * 100)) + '%'); isiJ.style.setProperty('--i', i);
      jalur.appendChild(isiJ); t.appendChild(jalur);
      t.appendChild(el('small', '', rupiah(x.pemasukan)));
      b.appendChild(t);
      kartu.appendChild(b);
    });
    return kartu;
  }

  /* ---------- Layar pelanggan · Lacak pesanan ---------- */
  function layarLacak() {
    var kode = keadaan.idRute;
    kepalaPelanggan('Lacak pesanan', 'pesananku');
    var isi = el('main', 'isi-pelanggan sempit');
    elLayar.appendChild(isi);
    if (!kode) { isi.appendChild(el('div', 'pesan-kuning', 'Kode pesanan tidak ada di link.')); return; }
    var baru = keadaan.lacakBaru === kode;
    keadaan.lacakBaru = null;
    var statusLama = null;
    keadaan.judulAsli = keadaan.judulAsli || document.title;

    function muat(pertama) {
      return ambil('/api/lacak/' + encodeURIComponent(kode)).then(function (d) {
        if (ruteSekarang() !== 'lacak' || keadaan.idRute !== kode) return;
        var berubah = statusLama !== null && statusLama !== d.status + d.bayar;
        if (statusLama === d.status + d.bayar) return;
        if (berubah) beriTahuPelanggan(d);
        statusLama = d.status + d.bayar;
        isi.textContent = '';
        tampilLacak(isi, d, kode, pertama && baru, berubah);
      }).catch(function (x) {
        if (!pertama) return;
        isi.textContent = '';
        if (!keadaan.plg.masuk) {
          clearInterval(keadaan.pewaktuLacak); keadaan.pewaktuLacak = null;
          ajakMasuk(isi, 'Masuk untuk melihat pesanan', 'Pesanan ini hanya bisa dilihat oleh akun pemesannya.');
          return;
        }
        isi.appendChild(el('div', 'pesan-kuning', x.message));
        if (/bukan milik/.test(x.message)) {
          clearInterval(keadaan.pewaktuLacak); keadaan.pewaktuLacak = null;
          isi.appendChild(barisAkunPelanggan());
        }
      });
    }
    muat(true);
    if (keadaan.pewaktuLacak) clearInterval(keadaan.pewaktuLacak);
    keadaan.pewaktuLacak = setInterval(function () { muat(false); }, 4000);
  }

  function tampilLacak(isi, d, kode, baruDikirim, berubah) {
    if (baruDikirim) isi.appendChild(el('div', 'pesan-hijau', 'Pesanan terkirim!'));

    // Kartu status besar
    var st = el('section', 'status-lacak ' + d.status + (d.bayar === 'lunas' ? ' lunas' : '') + (berubah ? ' berubah' : ''));
    if (d.namaWarung) st.appendChild(el('span', 'warung-lacak', d.namaWarung));
    var judul, sub;
    if (d.status === 'menunggu') { judul = 'Menunggu konfirmasi'; sub = ''; }
    else if (d.status === 'menunggu-bayar') { judul = 'Selesaikan pembayaran'; sub = 'Pindai QRIS di bawah.'; }
    else if (d.status === 'dibatalkan-warung') { judul = 'Pesanan dibatalkan warung'; sub = 'Alasan: ' + (d.alasanBatal || '-') + '.' + (d.danaKembali ? ' Dana ' + rupiah(d.danaKembali.nominal) + ' sudah dikembalikan ke e-wallet Anda (' + jamTitik(d.danaKembali.jam) + ').' : ''); }
    else if (d.status === 'dibatalkan') { judul = 'Pesanan dibatalkan'; sub = 'Anda membatalkan pesanan ini. Tidak ada tagihan.'; }
    else if (d.status === 'kedaluwarsa') { judul = 'Waktu bayar habis'; sub = 'QRIS tidak dibayar dalam 15 menit.'; }
    else if (d.status === 'ditolak' && d.ditolakOtomatis) { judul = 'Warung belum merespons'; sub = 'Tidak dijawab dalam 30 menit.'; }
    else if (d.status === 'ditolak') { judul = 'Pesanan tidak bisa diproses'; sub = 'Alasan: ' + (d.alasanTolak || '-') + '. Maaf atas ketidaknyamanannya.'; }
    else if (d.status === 'selesai') { judul = 'Selesai. Terima kasih!'; sub = 'Pesanan sudah diambil.'; }
    else if (d.status === 'disajikan') { judul = 'Siap diambil!'; sub = d.bayar === 'lunas' ? 'Sudah lunas. Ambil di kasir.' : 'Ambil dan bayar di kasir.'; }
    else if (d.status === 'dimasak') { judul = 'Sedang dimasak'; sub = d.didepan ? d.didepan + ' pesanan lagi sebelum pesanan Anda.' : 'Pesanan Anda berikutnya.'; }
    else { judul = 'Pesanan diterima'; sub = d.didepan ? d.didepan + ' antrean di depan Anda.' : 'Pesanan Anda paling depan.'; }
    if (d.estimasiMenit) {
      var siapJam = new Date(Date.now() + d.estimasiMenit * 60000);
      sub += ' Perkiraan siap ± ' + d.estimasiMenit + ' menit lagi (sekitar ' + dua(siapJam.getHours()) + '.' + dua(siapJam.getMinutes()) + ').';
    }
    if (d.nomor && d.status !== 'dibatalkan-warung') {
      st.appendChild(el('span', 'label-sorot', 'Nomor antrean'));
      st.appendChild(el('div', 'nomor-lacak', d.nomor));
    } else if (d.status === 'menunggu') {
      var tunggu = el('div', 'denyut-tunggu');
      tunggu.appendChild(el('span'));
      tunggu.appendChild(el('span'));
      tunggu.appendChild(el('span'));
      st.appendChild(tunggu);
    }
    st.appendChild(el('h1', '', judul));
    if (sub) st.appendChild(el('p', '', sub));
    if (d.status === 'menunggu' && d.batasTerimaMs) {
      var hb = el('p', 'hitung-tolak tengah');
      hb.appendChild(ikon('jam'));
      var sp = el('span');
      sp.dataset.sampai = String(d.batasTerimaMs);
      sp.dataset.format = 'tunggu';
      hb.appendChild(sp);
      st.appendChild(hb);
      mulaiHitungMundur(d.sekarangMs - Date.now());
    }
    isi.appendChild(muncul(st, 0));

    if (d.status === 'menunggu-bayar' && d.pembayaran) isi.appendChild(muncul(kartuQrisPelanggan(d), 1));
    if (d.profilWarung && (adaPeta(d.profilWarung) || d.profilWarung.wa) && ['diterima', 'dimasak', 'disajikan', 'menunggu', 'menunggu-bayar'].indexOf(d.status) >= 0) {
      isi.appendChild(muncul(kartuInfoWarung({ nama: d.namaWarung, statusBuka: { buka: true, keterangan: 'Ambil di ' + d.namaWarung }, profil: d.profilWarung }), 1));
    }

    // Notifikasi
    if ((d.status === 'menunggu' || d.status === 'menunggu-bayar' || d.status === 'diterima' || d.status === 'dimasak') && 'Notification' in window && Notification.permission === 'default' && window.isSecureContext) {
      var nt = el('div', 'ajak-notif');
      nt.appendChild(ikon('lonceng'));
      nt.appendChild(el('span', '', 'Beri tahu saya saat pesanan siap'));
      var bn = el('button', 'tautan', 'Aktifkan');
      bn.type = 'button';
      bn.addEventListener('click', function () {
        bukaSuara();
        Notification.requestPermission().then(function () { nt.remove(); });
      });
      nt.appendChild(bn);
      isi.appendChild(nt);
    }

    // Langkah progres
    if (DI_LUAR_ANTREAN.indexOf(d.status) < 0 || d.status === 'menunggu') {
      var langkah = [
        ['menunggu', 'Pesanan dikirim', d.jamPesan],
        ['diterima', 'Dikonfirmasi warung', d.waktuStatus.diterima],
        ['dimasak', 'Sedang dimasak', d.waktuStatus.dimasak],
        ['disajikan', 'Siap diambil', d.waktuStatus.disajikan],
        ['selesai', 'Diambil', d.waktuStatus.selesai]
      ];
      var urutan = ['menunggu', 'diterima', 'dimasak', 'disajikan', 'selesai'];
      var pos = urutan.indexOf(d.status);
      var kartuL = el('section', 'kartu');
      var ol = el('ol', 'langkah-status');
      langkah.forEach(function (l, i) {
        var li = el('li', i <= pos ? 'selesai' : (i === pos + 1 ? 'berikut' : ''));
        if (berubah && i === pos) li.classList.add('baru');
        var bulat = el('span', 'titik-langkah');
        if (i <= pos) bulat.appendChild(svgCentang('centang-kecil'));
        li.appendChild(bulat);
        li.appendChild(el('span', 'nama-langkah', l[1]));
        li.appendChild(el('span', 'jam-langkah', l[2] ? jamTitik(l[2]) : '–'));
        ol.appendChild(li);
      });
      kartuL.appendChild(ol);
      isi.appendChild(muncul(kartuL, 1));
    }

    // Rincian
    var r = el('section', 'kartu');
    var kk = el('div', 'kartu-kepala');
    kk.appendChild(ikon('daftar'));
    kk.appendChild(el('h2', '', 'Rincian pesanan'));
    r.appendChild(kk);
    r.appendChild(el('p', 'catatan-kecil', jamDatangSingkat(d)));
    d.items.forEach(function (it) {
      var b = el('div', 'baris-item');
      b.appendChild(el('span', '', it.jumlah + 'x ' + it.nama));
      b.appendChild(el('span', 'harga', rupiah(it.harga * it.jumlah)));
      r.appendChild(b);
    });
    if (d.catatan) r.appendChild(el('span', 'chip catatan', d.catatan));
    r.appendChild(el('div', 'garis-pemisah'));
    var tot = el('div', 'baris-total');
    tot.appendChild(el('span', '', 'Total'));
    tot.appendChild(el('span', '', rupiah(d.total)));
    r.appendChild(tot);
    var bayar = el('div', 'baris-status');
    if (d.bayar === 'dikembalikan') { var cd = el('span', 'chip kembali'); cd.appendChild(el('span', 'titik')); cd.appendChild(document.createTextNode('Dikembalikan')); bayar.appendChild(cd); }
    else bayar.appendChild(chipBayar(d.bayar));
    bayar.appendChild(el('span', '', d.bayar === 'dikembalikan' ? 'Dana dikembalikan ' + rupiah(d.danaKembali ? d.danaKembali.nominal : d.total) : d.bayar === 'lunas' ? (d.metode === 'qris' ? 'QRIS' : 'Tunai') : (d.caraBayar === 'qris' ? 'QRIS' : 'Tunai di warung')));
    r.appendChild(bayar);
    isi.appendChild(muncul(r, 2));

    // Aksi
    var aksi = el('div', 'aksi-dalam');
    var salin = el('button', 'tombol garis');
    salin.type = 'button';
    salin.appendChild(ikon('salin'));
    var teksSalin = el('span', 'teks-tombol', 'Salin link lacak');
    salin.appendChild(teksSalin);
    salin.addEventListener('click', function () {
      var link = location.origin + location.pathname + '#lacak/' + kode;
      var selesai = function () { teksSalin.textContent = 'Link tersalin'; setTimeout(function () { teksSalin.textContent = 'Salin link lacak'; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(selesai, function () { window.prompt('Salin link ini:', link); });
      else window.prompt('Salin link ini:', link);
    });
    if (d.status === 'menunggu' || d.status === 'menunggu-bayar') {
      aksi.appendChild(salin);
      var bt = el('button', 'tautan merah tautan-batal', 'Batalkan pesanan');
      bt.type = 'button';
      bt.addEventListener('click', function () { bukaDialogBatal(kode); });
      aksi.appendChild(bt);
    } else if (d.nomor) aksi.appendChild(tombol('garis', 'Lihat struk', function () { bukaStruk(strukDariLacak(d)); }));
    else aksi.appendChild(salin);
    if (d.status === 'ditolak' || d.status === 'kedaluwarsa' || d.status === 'dibatalkan' || d.status === 'dibatalkan-warung') {
      aksi.appendChild(tombol('utama', d.status === 'ditolak' ? 'Pilih warung lain' : 'Pesan lagi', function () {
        if (d.status === 'ditolak') pindah('warung'); else { if (d.slug) pilihWarungPlg(d.slug); pindah('pesan'); }
      }));
    } else if (d.status !== 'menunggu' && d.status !== 'menunggu-bayar') {
      aksi.appendChild(tombol('utama', 'Pesan lagi', function () { if (d.slug) pilihWarungPlg(d.slug); pindah('pesan'); }));
    }
    isi.appendChild(muncul(aksi, 3));
    isi.appendChild(el('p', 'catatan-kecil tengah', 'Kode: ' + kode));
  }

  // "Hari ini" / "Kemarin" / "Senin, 21 Des 2026"
  function labelTanggalGrup(tgl) {
    var p = String(tgl || '').split('-');
    if (p.length !== 3) return tgl || '';
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    var hari = new Date(); hari.setHours(0, 0, 0, 0);
    var selisih = Math.round((hari - d) / 86400000);
    if (selisih === 0) return 'Hari ini';
    if (selisih === 1) return 'Kemarin';
    return HARI_PANJANG[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()] + (d.getFullYear() !== hari.getFullYear() ? ' ' + d.getFullYear() : '');
  }

  /* ---------- Layar pelanggan · Pesananku ---------- */
  function layarPesananku() {
    kepalaPelanggan(keadaan.plg.masuk ? 'Akun saya' : 'Masuk', 'pesan');
    var isi = el('main', 'isi-pelanggan sempit');
    elLayar.appendChild(isi);
    if (!keadaan.plg.masuk) {
      ajakMasuk(isi, 'Lihat riwayat pesanan', 'Masuk untuk melihat pesanan Anda.');
      return;
    }
    isi.appendChild(muncul(kartuAkunPelanggan(), 0));
    isi.appendChild(el('h2', 'judul-riwayat', 'Riwayat pesanan'));
    var wadah = el('div');
    wadah.appendChild(el('p', 'kosong-kecil', 'Memuat pesanan…'));
    isi.appendChild(wadah);
    ambil('/api/pelanggan/pesanan').then(function (daftarP) {
      if (ruteSekarang() !== 'pesananku') return;
      wadah.textContent = '';
      keadaan.plg.aktif = daftarP.filter(function (p) { return ['menunggu', 'diterima', 'dimasak'].indexOf(p.status) >= 0; }).length;
      if (!daftarP.length) {
        var k = el('div', 'kosong');
        var lingkar = el('div', 'lingkaran');
        lingkar.appendChild(ikon('keranjang'));
        k.appendChild(lingkar);
        k.appendChild(el('h2', '', 'Belum ada pesanan'));
        k.appendChild(el('p', '', 'Pesanan yang Anda kirim dari akun ini akan muncul di sini.'));
        k.appendChild(tombol('utama', 'Pesan sekarang', function () { pindah('pesan'); }));
        wadah.appendChild(k);
        return;
      }
      // Kelompokkan per tanggal (terbaru di atas)
      var urutP = daftarP.slice().sort(function (a, c) { return String(c.tanggal + c.jam).localeCompare(String(a.tanggal + a.jam)); });
      var daftar = null, tglLama = null, nGrup = 0;
      urutP.forEach(function (p, i) {
        if (p.tanggal !== tglLama) {
          tglLama = p.tanggal;
          var hd = el('h3', 'judul-tanggal muncul', labelTanggalGrup(p.tanggal));
          hd.style.setProperty('--i', nGrup++);
          wadah.appendChild(hd);
          daftar = el('section', 'kartu daftar-akun grup-tanggal');
          wadah.appendChild(daftar);
        }
        var b = el('button', 'baris-akun muncul');
        b.style.setProperty('--i', i);
        b.type = 'button';
        var lg = el('span', 'lingkar-kecil' + (p.nomor ? ' ada-nomor' : ''));
        if (p.nomor) lg.textContent = p.nomor; else lg.appendChild(ikon('struk'));
        b.appendChild(lg);
        var t = el('span', 'teks');
        t.appendChild(el('b', '', p.isi || 'Pesanan'));
        t.appendChild(el('small', 'nama-warung-riwayat', p.namaWarung || ''));
        t.appendChild(el('small', '', jamTitik(p.jam) + ' · ' + rupiah(p.total)));
        b.appendChild(t);
        var c = el('span', 'chip ' + p.status, LABEL_STATUS[p.status] || p.status);
        if (p.status === 'selesai') c.className = 'chip lunas';
        b.appendChild(c);
        b.appendChild(ikon('kanan', 'panah'));
        b.addEventListener('click', function () { pindah('lacak/' + p.kode); });
        daftar.appendChild(b);
      });
    }).catch(function (x) {
      wadah.textContent = '';
      wadah.appendChild(el('div', 'pesan-kuning', x.message));
    });
  }

  /* =========================================================
     Fitur 6 · Pasang ke layar utama (PWA)
     ========================================================= */
  IKON.hp = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 8v6M9.5 11.5 12 14l2.5-2.5"/></svg>';
  IKON.bagikan = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  IKON.riwayat = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3 4v4h4"/><path d="M12 8v4.5l3 1.8"/></svg>';
  IKON.unduh = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19h14"/></svg>';
  IKON.cetak = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/></svg>';
  IKON.tabel = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/></svg>';
  IKON.rute = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 21 3l-8 18-2-8-8-2Z"/></svg>';
  IKON.gps = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';

  var pwa = { acara: null };
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pwa.acara = e; segarkanBarisPasang(); });
  window.addEventListener('appinstalled', function () { pwa.acara = null; pwa.terpasang = true; segarkanBarisPasang(); });
  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* abaikan */ }); });
  }
  function modeAplikasi() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  }
  function perangkatIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function bisaPasang() { return !modeAplikasi() && !pwa.terpasang && (!!pwa.acara || perangkatIos()); }
  function segarkanBarisPasang() {
    document.querySelectorAll('.baris-pasang').forEach(function (b) { b.hidden = !bisaPasang(); });
  }
  // Baris "Pasang aplikasi" (muncul hanya bila browser mendukung & belum terpasang)
  function barisPasang() {
    var b = el('button', 'baris-akun baris-pasang');
    b.type = 'button';
    var lg = el('span', 'lingkar-kecil'); lg.appendChild(ikon('hp')); b.appendChild(lg);
    var t = el('span', 'teks'); t.appendChild(el('b', '', 'Pasang di layar utama')); b.appendChild(t);
    b.appendChild(ikon('kanan', 'panah'));
    b.addEventListener('click', pasangAplikasi);
    b.hidden = !bisaPasang();
    return b;
  }
  function pasangAplikasi() {
    if (pwa.acara) {
      var a = pwa.acara;
      a.prompt();
      a.userChoice.then(function (p) { if (p && p.outcome === 'accepted') { pwa.acara = null; pwa.terpasang = true; } segarkanBarisPasang(); }).catch(function () { /* abaikan */ });
      return;
    }
    // iPhone/iPad: pemasangan lewat menu Bagikan Safari
    var isi = el('ol', 'langkah-pasang');
    var l1 = el('li'); l1.appendChild(document.createTextNode('Ketuk ')); var ib = ikon('bagikan'); l1.appendChild(ib); l1.appendChild(el('b', '', ' Bagikan')); isi.appendChild(l1);
    var l2 = el('li'); l2.appendChild(document.createTextNode('Pilih ')); l2.appendChild(el('b', '', 'Tambah ke Layar Utama')); isi.appendChild(l2);
    var l3 = el('li'); l3.appendChild(document.createTextNode('Ketuk ')); l3.appendChild(el('b', '', 'Tambah')); isi.appendChild(l3);
    bukaDialogInfo('Pasang di layar utama', isi);
  }
  function bukaDialogInfo(judul, isiEl, tombolLain) {
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog');
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var h = el('h2', '', judul); h.id = 'judul-dialog';
    d.appendChild(h);
    d.appendChild(isiEl);
    var baris = el('div', 'tombol-dialog' + (tombolLain && tombolLain.length ? '' : ' satu'));
    (tombolLain || []).forEach(function (b) { baris.appendChild(b); });
    var ok = tombol(tombolLain && tombolLain.length ? 'garis' : 'utama', 'Tutup', tutupDialog);
    baris.insertBefore(ok, baris.firstChild);
    d.appendChild(baris);
    latar.appendChild(d);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutupDialog(); });
    document.body.appendChild(latar);
    elDialog = latar;
    ok.focus();
  }

  /* =========================================================
     Alamat warung terhubung ke peta
     - Pemilik memilih titik langsung di peta (geser peta, pin di tengah, "Pilih lokasi ini").
     - Pelanggan mengetuk alamat -> Google Maps menampilkan LOKASI warung (bukan rute).
     Peta memakai ubin OpenStreetMap tanpa library; pencarian alamat memakai Nominatim (OSM).
     ========================================================= */
  var UBIN_PETA = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  var UBIN_SATELIT = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
  var CARI_PETA = 'https://nominatim.openstreetmap.org/';
  var PUSAT_AWAL = { lat: 2.3836, lng: 99.1490 }; // sekitar IT Del, Laguboti

  function adaTitik(p) { return !!(p && p.lokasi && isFinite(p.lokasi.lat)); }
  function adaPeta(p) { return !!(p && (adaTitik(p) || p.linkMaps || p.alamat)); }
  // Selalu "lihat lokasi" (bukan rute). Di Google Maps tetap ada tombol Rute bila pelanggan butuh.
  function urlPeta(p) {
    if (!p) return '';
    if (adaTitik(p)) return 'https://www.google.com/maps/search/?api=1&query=' + p.lokasi.lat + '%2C' + p.lokasi.lng;
    if (p.linkMaps) return p.linkMaps;
    if (p.alamat) return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.alamat);
    return '';
  }
  function tautanPeta(p, kelas, teks) {
    var a = el('a', kelas);
    a.href = urlPeta(p);
    a.target = '_blank'; a.rel = 'noopener';
    a.appendChild(ikon('lokasi'));
    a.appendChild(el('span', '', teks || p.alamat || 'Lihat lokasi'));
    return a;
  }

  // ---------- Peta ubin sederhana (tanpa library) ----------
  function kePiksel(lat, lng, z) {
    var n = 256 * Math.pow(2, z);
    var s = Math.sin(Math.max(-85, Math.min(85, lat)) * Math.PI / 180);
    return { x: (lng + 180) / 360 * n, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n };
  }
  function keLatLng(x, y, z) {
    var n = 256 * Math.pow(2, z);
    var lng = x / n * 360 - 180;
    var m = Math.PI - 2 * Math.PI * y / n;
    var lat = 180 / Math.PI * Math.atan(0.5 * (Math.exp(m) - Math.exp(-m)));
    return { lat: lat, lng: lng };
  }
  // o: { lat, lng, z, interaktif, saatBerubah(pusat), saatSelesai(pusat) }
  function buatPeta(wadah, o) {
    var peta = { lat: o.lat, lng: o.lng, z: o.z || 16 };
    wadah.classList.add('peta');
    var lapis = el('div', 'lapis-ubin');
    wadah.appendChild(lapis);
    var pin = el('div', 'pin-peta');
    pin.innerHTML = '<svg viewBox="0 0 32 42" aria-hidden="true"><path d="M16 41C16 41 30 26 30 15A14 14 0 0 0 2 15C2 26 16 41 16 41Z" fill="#1579E6" stroke="#fff" stroke-width="2.5"/><circle cx="16" cy="15" r="5.5" fill="#fff"/></svg>';
    wadah.appendChild(pin);
    var atribusi = el('span', 'atribusi-peta', '© OpenStreetMap');
    wadah.appendChild(atribusi);
    var ubin = {};
    peta.lapisan = o.lapisan || 'peta';
    peta.muat = 0; peta.gagal = 0;
    function templat() { return peta.lapisan === 'satelit' ? UBIN_SATELIT : UBIN_PETA; }
    peta.gantiLapisan = function (l) {
      peta.lapisan = l;
      atribusi.textContent = l === 'satelit' ? '© Esri, Maxar' : '© OpenStreetMap';
      Object.keys(ubin).forEach(function (k) { ubin[k].remove(); delete ubin[k]; });
      peta.muat = 0; peta.gagal = 0;
      gambar();
    };
    function gambar() {
      var L = wadah.clientWidth, T = wadah.clientHeight;
      if (!L || !T) return;
      var p = kePiksel(peta.lat, peta.lng, peta.z);
      var kiri = p.x - L / 2, atas = p.y - T / 2;
      var maks = Math.pow(2, peta.z);
      var x0 = Math.floor(kiri / 256), x1 = Math.floor((kiri + L) / 256), y0 = Math.floor(atas / 256), y1 = Math.floor((atas + T) / 256);
      var dipakai = {};
      for (var tx = x0; tx <= x1; tx++) for (var ty = y0; ty <= y1; ty++) {
        if (ty < 0 || ty >= maks) continue;
        var wx = ((tx % maks) + maks) % maks;
        var k = peta.z + '/' + tx + '/' + ty;
        dipakai[k] = true;
        var im = ubin[k];
        if (!im) {
          im = el('img', 'ubin-peta');
          im.alt = ''; im.draggable = false; im.decoding = 'async';
          im.onerror = function () { this.style.visibility = 'hidden'; peta.gagal++; if (o.saatGagal && peta.muat === 0 && peta.gagal >= 4) o.saatGagal(peta); };
          im.onload = function () { peta.muat++; if (o.saatMuat) o.saatMuat(peta); };
          im.src = templat().replace('{z}', peta.z).replace('{x}', wx).replace('{y}', ty);
          ubin[k] = im; lapis.appendChild(im);
        }
        im.style.transform = 'translate(' + Math.round(tx * 256 - kiri) + 'px,' + Math.round(ty * 256 - atas) + 'px)';
      }
      Object.keys(ubin).forEach(function (k) { if (!dipakai[k]) { ubin[k].remove(); delete ubin[k]; } });
    }
    function setPusat(lat, lng, z) {
      peta.lat = lat; peta.lng = lng; if (z) peta.z = Math.max(3, Math.min(19, z));
      gambar();
      if (o.saatBerubah) o.saatBerubah(peta);
    }
    peta.setPusat = setPusat;
    peta.gambar = gambar;
    peta.zoom = function (d) { setPusat(peta.lat, peta.lng, peta.z + d); selesai(); };
    var tSelesai = null;
    function selesai() { clearTimeout(tSelesai); tSelesai = setTimeout(function () { if (o.saatSelesai) o.saatSelesai(peta); }, 450); }
    if (o.interaktif) {
      wadah.tabIndex = 0;
      wadah.setAttribute('role', 'application');
      wadah.setAttribute('aria-label', 'Peta. Geser untuk memindahkan pin. Panah untuk menggeser, plus/minus untuk zoom.');
      var seret = null;
      wadah.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        seret = { x: e.clientX, y: e.clientY, p: kePiksel(peta.lat, peta.lng, peta.z) };
        wadah.setPointerCapture(e.pointerId);
        wadah.classList.add('menyeret');
      });
      wadah.addEventListener('pointermove', function (e) {
        if (!seret) return;
        var q = keLatLng(seret.p.x - (e.clientX - seret.x), seret.p.y - (e.clientY - seret.y), peta.z);
        setPusat(q.lat, q.lng);
      });
      function lepas() { if (seret) { seret = null; wadah.classList.remove('menyeret'); selesai(); } }
      wadah.addEventListener('pointerup', lepas);
      wadah.addEventListener('pointercancel', lepas);
      wadah.addEventListener('wheel', function (e) { e.preventDefault(); peta.zoom(e.deltaY < 0 ? 1 : -1); }, { passive: false });
      wadah.addEventListener('dblclick', function () { peta.zoom(1); });
      wadah.addEventListener('keydown', function (e) {
        var g = { ArrowLeft: [-80, 0], ArrowRight: [80, 0], ArrowUp: [0, -80], ArrowDown: [0, 80] }[e.key];
        if (g) { e.preventDefault(); var p = kePiksel(peta.lat, peta.lng, peta.z); var q = keLatLng(p.x + g[0], p.y + g[1], peta.z); setPusat(q.lat, q.lng); selesai(); }
        else if (e.key === '+' || e.key === '=') peta.zoom(1);
        else if (e.key === '-') peta.zoom(-1);
      });
    }
    if (window.ResizeObserver) new ResizeObserver(gambar).observe(wadah);
    setTimeout(gambar, 0);
    return peta;
  }

  // Alamat dari titik (OSM Nominatim) — dipersingkat agar mudah dibaca
  function alamatDariTitik(lat, lng) {
    return fetch(CARI_PETA + 'reverse?format=jsonv2&zoom=18&accept-language=id&lat=' + lat + '&lon=' + lng)
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(function (d) {
        var a = d.address || {};
        var bagian = [a.road || a.pedestrian || a.amenity || a.building, a.village || a.suburb || a.neighbourhood || a.hamlet, a.city_district || a.county || a.town || a.city, a.state];
        var s = bagian.filter(Boolean).filter(function (x, i, arr) { return arr.indexOf(x) === i; }).join(', ');
        return s || d.display_name || '';
      });
  }

  // Jendela pemilih lokasi: cari, geser peta, "Lokasi saya", lalu "Pilih lokasi ini"
  function bukaPemilihLokasi(awal, saatPilih, alamatAwal) {
    // Titik lama yang sama persis dengan titik awal peta = belum pernah benar-benar dipilih
    if (awal && Math.abs(awal.lat - PUSAT_AWAL.lat) < 1e-6 && Math.abs(awal.lng - PUSAT_AWAL.lng) < 1e-6) awal = null;
    if (elDialog) return;
    fokusSebelum = document.activeElement;
    var latar = el('div', 'dialog-latar latar-peta');
    var d = el('div', 'dialog dialog-peta');
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-labelledby', 'judul-dialog');
    var kp = el('div', 'kepala-dialog-peta');
    var h = el('h2', '', 'Pilih lokasi warung'); h.id = 'judul-dialog';
    var tutup = el('button', 'tombol-tutup-peta', 'Batal'); tutup.type = 'button';
    tutup.addEventListener('click', tutupDialog);
    kp.appendChild(tutup); kp.appendChild(h); kp.appendChild(el('span'));
    d.appendChild(kp);

    var cari = el('div', 'cari-peta');
    var kc = el('div', 'kolom-cari');
    kc.appendChild(ikon('cari'));
    var input = el('input', 'kolom');
    input.type = 'search'; input.placeholder = 'Cari jalan, tempat, atau desa';
    input.setAttribute('aria-label', 'Cari lokasi');
    kc.appendChild(input);
    cari.appendChild(kc);
    var hasil = el('div', 'hasil-cari-peta'); hasil.hidden = true;
    cari.appendChild(hasil);
    d.appendChild(cari);

    var bidang = el('div', 'bidang-peta');
    d.appendChild(bidang);
    var alat = el('div', 'alat-peta');
    var bSaya = el('button', 'bulat-peta'); bSaya.type = 'button'; bSaya.setAttribute('aria-label', 'Lokasi saya'); bSaya.appendChild(ikon('gps'));
    var bPlus = el('button', 'bulat-peta'); bPlus.type = 'button'; bPlus.setAttribute('aria-label', 'Perbesar'); bPlus.appendChild(ikon('tambah'));
    var bMin = el('button', 'bulat-peta'); bMin.type = 'button'; bMin.setAttribute('aria-label', 'Perkecil'); bMin.appendChild(ikon('kurang'));
    alat.appendChild(bPlus); alat.appendChild(bMin); alat.appendChild(bSaya);
    bidang.appendChild(alat);
    var lapisanPil = el('div', 'pil-lapisan');
    lapisanPil.setAttribute('role', 'radiogroup');
    lapisanPil.setAttribute('aria-label', 'Jenis peta');
    [['peta', 'Peta'], ['satelit', 'Satelit']].forEach(function (x) {
      var b = el('button', x[0] === 'peta' ? 'pilih' : '', x[1]); b.type = 'button';
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', x[0] === 'peta' ? 'true' : 'false');
      b.addEventListener('click', function () {
        lapisanPil.querySelectorAll('button').forEach(function (y) { var on = y === b; y.classList.toggle('pilih', on); y.setAttribute('aria-checked', on ? 'true' : 'false'); });
        peta.gantiLapisan(x[0]);
      });
      lapisanPil.appendChild(b);
    });
    bidang.appendChild(lapisanPil);
    var pesanPeta = el('div', 'pesan-peta'); pesanPeta.hidden = true;
    bidang.appendChild(pesanPeta);

    var bawah = el('div', 'bawah-peta');
    var teksAlamat = el('p', 'alamat-titik', 'Geser peta sampai pin tepat di atap warung');
    bawah.appendChild(teksAlamat);
    var ok = tombol('utama', 'Pilih lokasi ini');
    // Titik baru wajib digeser/dicari dulu, supaya tidak tersimpan titik awal peta
    var sudahPilih = !!awal;
    ok.disabled = !sudahPilih;
    function aktifkan() { if (!sudahPilih) { sudahPilih = true; ok.disabled = false; } }
    bidang.addEventListener('pointerdown', function (e) { if (!e.target.closest('.pil-lapisan, .alat-peta')) aktifkan(); });
    bidang.addEventListener('keydown', aktifkan);
    bawah.appendChild(ok);
    d.appendChild(bawah);
    latar.appendChild(d);
    document.body.appendChild(latar);
    elDialog = latar;

    var alamatTerakhir = '';
    var nomorMinta = 0;
    var peta = buatPeta(bidang, {
      lat: awal ? awal.lat : PUSAT_AWAL.lat, lng: awal ? awal.lng : PUSAT_AWAL.lng, z: awal ? 18 : 15, interaktif: true,
      saatBerubah: function () { teksAlamat.classList.add('redup'); },
      saatGagal: function () { pesanPeta.textContent = 'Peta tidak bisa dimuat. Pastikan internet tersambung.'; pesanPeta.hidden = false; },
      saatMuat: function () { pesanPeta.hidden = true; },
      saatSelesai: function (p) {
        var n = ++nomorMinta;
        alamatDariTitik(p.lat, p.lng).then(function (s) {
          if (n !== nomorMinta) return;
          alamatTerakhir = s;
          teksAlamat.textContent = s || p.lat.toFixed(5) + ', ' + p.lng.toFixed(5);
          teksAlamat.classList.remove('redup');
        }).catch(function () {
          if (n !== nomorMinta) return;
          alamatTerakhir = '';
          teksAlamat.textContent = p.lat.toFixed(5) + ', ' + p.lng.toFixed(5);
          teksAlamat.classList.remove('redup');
        });
      }
    });
    if (awal) peta.zoom(0);
    bPlus.addEventListener('click', function () { peta.zoom(1); });
    bMin.addEventListener('click', function () { peta.zoom(-1); });
    function keLokasiSaya(diam) {
      if (!navigator.geolocation || !window.isSecureContext) { if (!diam) { teksAlamat.textContent = 'Lokasi HP/laptop hanya bisa dibaca lewat localhost atau HTTPS. Cari atau geser peta saja.'; } return; }
      bSaya.classList.add('memuat');
      navigator.geolocation.getCurrentPosition(function (pos) {
        bSaya.classList.remove('memuat');
        peta.setPusat(pos.coords.latitude, pos.coords.longitude, 18); peta.zoom(0);
        if (!diam) aktifkan();
      }, function () {
        bSaya.classList.remove('memuat');
        if (!diam) teksAlamat.textContent = 'Izinkan akses lokasi, atau cari/geser peta.';
      }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 });
    }
    bSaya.addEventListener('click', function () { keLokasiSaya(false); });
    // Titik baru: mulai dari alamat yang diketik (bila ditemukan), kalau tidak dari lokasi perangkat
    if (!awal) {
      var q0 = String(alamatAwal || '').trim();
      if (q0.length >= 5) {
        fetch(CARI_PETA + 'search?format=jsonv2&limit=1&countrycodes=id&accept-language=id&q=' + encodeURIComponent(q0))
          .then(function (r) { return r.json(); })
          .then(function (dft) {
            if (dft && dft[0]) { peta.setPusat(parseFloat(dft[0].lat), parseFloat(dft[0].lon), 17); peta.zoom(0); teksAlamat.textContent = 'Dekat alamat yang diketik. Geser pin tepat ke warung.'; }
            else keLokasiSaya(true);
          }).catch(function () { keLokasiSaya(true); });
      } else keLokasiSaya(true);
    }

    var tCari = null;
    input.addEventListener('input', function () {
      clearTimeout(tCari);
      var q = input.value.trim();
      if (q.length < 3) { hasil.hidden = true; return; }
      tCari = setTimeout(function () {
        fetch(CARI_PETA + 'search?format=jsonv2&limit=5&countrycodes=id&accept-language=id&q=' + encodeURIComponent(q))
          .then(function (r) { return r.json(); })
          .then(function (daftar) {
            hasil.textContent = '';
            if (!daftar.length) { hasil.appendChild(el('p', 'kosong-kecil', 'Tidak ditemukan. Coba nama jalan atau desa.')); }
            daftar.forEach(function (x) {
              var b = el('button', 'baris-hasil-peta'); b.type = 'button';
              b.appendChild(ikon('lokasi'));
              b.appendChild(el('span', '', x.display_name));
              b.addEventListener('click', function () {
                hasil.hidden = true; input.value = '';
                peta.setPusat(parseFloat(x.lat), parseFloat(x.lon), 18); peta.zoom(0); aktifkan();
              });
              hasil.appendChild(b);
            });
            hasil.hidden = false;
          }).catch(function () { hasil.textContent = ''; hasil.appendChild(el('p', 'kosong-kecil', 'Pencarian butuh internet.')); hasil.hidden = false; });
      }, 450);
    });
    ok.addEventListener('click', function () {
      var t = { lat: Math.round(peta.lat * 1e6) / 1e6, lng: Math.round(peta.lng * 1e6) / 1e6 };
      tutupDialog(true);
      saatPilih(t, alamatTerakhir);
    });
    input.focus();
  }

  // Bagian "Lokasi warung" pada Pengaturan akun
  function bagianLokasiPeta(akun) {
    var w = el('div', 'lokasi-peta');
    w.appendChild(el('span', 'label-isian', 'Titik lokasi'));
    var st = { lokasi: akun.lokasi || null, linkMaps: akun.linkMaps || '' };
    var kartu = el('button', 'kartu-titik');
    kartu.type = 'button';
    var mini = el('div', 'mini-peta');
    var teks = el('span', 'teks-titik');
    kartu.appendChild(mini); kartu.appendChild(teks);
    var aksi = el('div', 'baris-tombol-peta');
    var ubah = el('button', 'tombol-kecil'); ubah.type = 'button';
    var hapus = el('button', 'tombol-kecil merah'); hapus.type = 'button'; hapus.textContent = 'Hapus';
    var cek = el('a', 'tombol-kecil'); cek.target = '_blank'; cek.rel = 'noopener'; cek.appendChild(ikon('lokasi')); cek.appendChild(document.createTextNode('Lihat di Google Maps'));
    aksi.appendChild(ubah); aksi.appendChild(cek); aksi.appendChild(hapus);
    function gambar() {
      mini.textContent = '';
      mini.className = 'mini-peta';
      ubah.textContent = '';
      ubah.appendChild(ikon('lokasi'));
      if (st.lokasi) {
        buatPeta(mini, { lat: st.lokasi.lat, lng: st.lokasi.lng, z: 17 });
        teks.textContent = '';
        ubah.appendChild(document.createTextNode('Ubah titik'));
      } else {
        mini.classList.add('kosong');
        mini.appendChild(ikon('lokasi'));
        teks.textContent = 'Ketuk untuk memilih lokasi di peta';
        ubah.appendChild(document.createTextNode('Pilih di peta'));
      }
      teks.hidden = !!st.lokasi;
      hapus.hidden = !st.lokasi && !st.linkMaps;
      var u = urlPeta({ lokasi: st.lokasi, linkMaps: st.linkMaps, alamat: (document.getElementById('atur-p-alamat') || {}).value || '' });
      cek.hidden = !u; if (u) cek.href = u;
    }
    function pilih() {
      bukaPemilihLokasi(st.lokasi, function (t, alamatOsm) {
        st.lokasi = t;
        st.linkMaps = '';
        var kolomAlamat = document.getElementById('atur-p-alamat');
        if (kolomAlamat && !kolomAlamat.value.trim() && alamatOsm) kolomAlamat.value = alamatOsm.slice(0, 120);
        gambar();
      }, (document.getElementById('atur-p-alamat') || {}).value || akun.alamat || '');
    }
    kartu.addEventListener('click', pilih);
    ubah.addEventListener('click', pilih);
    hapus.addEventListener('click', function () { st.lokasi = null; st.linkMaps = ''; gambar(); });
    w.appendChild(kartu);
    w.appendChild(aksi);
    setTimeout(gambar, 0);
    w.ambilNilai = function () { return { lokasi: st.lokasi, linkMaps: st.linkMaps }; };
    return w;
  }

  /* =========================================================
     Fitur 7 · Ekspor laporan keuangan (Excel/CSV & cetak/PDF)
     ========================================================= */
  function tombolUnduhLaporan(dapatPeriode) {
    var b = el('button', 'tombol-kecil tombol-unduh');
    b.type = 'button';
    b.appendChild(ikon('unduh'));
    b.appendChild(document.createTextNode('Unduh'));
    b.addEventListener('click', function () {
      var p = dapatPeriode();
      var isi = el('div', 'pilihan-unduh');
      function opsi(ik, judul, sub, aksi) {
        var o = el('button', 'baris-akun');
        o.type = 'button';
        var lg = el('span', 'lingkar-kecil'); lg.appendChild(ikon(ik)); o.appendChild(lg);
        var t = el('span', 'teks'); t.appendChild(el('b', '', judul)); t.appendChild(el('small', '', sub)); o.appendChild(t);
        o.appendChild(ikon('kanan', 'panah'));
        o.addEventListener('click', function () {
          o.classList.add('memuat');
          ambil('/api/keuangan/ekspor?periode=' + p.periode + '&tanggal=' + p.tanggal).then(function (d) {
            tutupDialog(true);
            aksi(d);
          }).catch(function (x) { o.classList.remove('memuat'); alert(x.message); });
        });
        isi.appendChild(o);
      }
      opsi('tabel', 'Excel (CSV)', 'Rincian per transaksi', unduhCsvLaporan);
      opsi('struk', 'PDF', 'Laporan siap kirim atau cetak', unduhPdfLaporan);
      bukaDialogInfo('Unduh laporan', isi);
    });
    return b;
  }
  function namaFileLaporan(d, ext) {
    var r = d.ringkas;
    var tgl = r.mulai === r.akhir ? r.mulai : r.mulai + '_sd_' + r.akhir;
    return 'laporan-' + String(d.namaWarung || 'warung').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + tgl + '.' + ext;
  }
  function labelRentang(r) {
    function f(t) { var p = t.split('-'); return parseInt(p[2], 10) + ' ' + BULAN[parseInt(p[1], 10) - 1] + ' ' + p[0]; }
    return r.mulai === r.akhir ? f(r.mulai) : f(r.mulai) + ' – ' + f(r.akhir);
  }
  function unduhCsvLaporan(d) {
    // Pemisah titik koma + baris "sep=;" supaya Excel versi Indonesia/Inggris sama-sama memisah kolom dengan benar
    function sel(v) { var s = String(v == null ? '' : v).replace(/\r?\n/g, ' '); return /[;"]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
    function baris(a) { return a.map(sel).join(';'); }
    var r = d.ringkas, L = [];
    L.push('sep=;');
    L.push(baris(['Laporan keuangan', d.namaWarung]));
    L.push(baris(['Periode', labelRentang(r)]));
    L.push('');
    L.push(baris(['Ringkasan', 'Rupiah']));
    L.push(baris(['Pemasukan', r.pemasukan]));
    L.push(baris(['  Tunai', r.tunai]));
    L.push(baris(['  QRIS', r.qris]));
    L.push(baris(['Pengeluaran', r.pengeluaran]));
    L.push(baris(['  Dari laci', r.keluarLaci]));
    L.push(baris(['  Dari rekening', r.keluarRekening]));
    L.push(baris([r.untung < 0 ? 'Rugi' : 'Untung', r.untung]));
    L.push(baris(['Pesanan lunas', r.jumlahPesanan]));
    L.push(baris(['Porsi terjual', r.porsiTerjual || 0]));
    L.push('');
    L.push(baris(['PEMASUKAN']));
    L.push(baris(['Tanggal', 'Jam', 'No', 'Pesanan', 'Porsi', 'Metode', 'Total']));
    d.pemasukan.forEach(function (x) { L.push(baris([x.tanggal, x.jam, x.nomor, x.isi, x.porsi, x.metode, x.total])); });
    L.push('');
    L.push(baris(['PENGELUARAN']));
    L.push(baris(['Tanggal', 'Jam', 'Kategori', 'Catatan', 'Sumber', 'Jumlah']));
    d.pengeluaran.forEach(function (x) { L.push(baris([x.tanggal, x.jam, x.kategori, x.catatan, x.sumber, x.jumlah])); });
    if (r.terlaris && r.terlaris.length) {
      L.push('');
      L.push(baris(['MENU TERLARIS']));
      L.push(baris(['Menu', 'Porsi', 'Pemasukan']));
      r.terlaris.forEach(function (x) { L.push(baris([x.nama, x.porsi, x.pemasukan])); });
    }
    unduhBlob(new Blob([L.join('\r\n')], { type: 'text/csv;charset=utf-8' }), namaFileLaporan(d, 'csv'));
  }
  // ---------- PDF sederhana tanpa library (Helvetica, A4) ----------
  var LEBAR_HELV = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  var LEBAR_HELV_B = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
  function teksPdfAman(s) {
    return String(s == null ? '' : s).replace(/[−–—]/g, '-').replace(/[×]/g, 'x').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
      .replace(/…/g, '...').replace(/[^\x20-\x7E\xB7]/g, '');
  }
  function lebarTeks(s, ukuran, tebal) {
    var t = tebal ? LEBAR_HELV_B : LEBAR_HELV, w = 0;
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); w += (c >= 32 && c <= 126) ? t[c - 32] : 278; }
    return w * ukuran / 1000;
  }
  function potongTeks(s, ukuran, tebal, maks) {
    if (lebarTeks(s, ukuran, tebal) <= maks) return s;
    while (s.length > 1 && lebarTeks(s + '...', ukuran, tebal) > maks) s = s.slice(0, -1);
    return s + '...';
  }
  function buatPdf() {
    var W = 595.28, H = 841.89, hal = [], h = null;
    function warna(hex) { var n = parseInt(hex.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255].map(function (v) { return v.toFixed(3); }).join(' '); }
    var pdf = {
      W: W, H: H,
      halamanBaru: function () { h = []; hal.push(h); },
      teks: function (s, x, y, o) {
        o = o || {}; var uk = o.ukuran || 10; s = teksPdfAman(s);
        if (o.maks) s = potongTeks(s, uk, o.tebal, o.maks);
        if (o.kanan) x -= lebarTeks(s, uk, o.tebal);
        h.push('BT /' + (o.tebal ? 'F2' : 'F1') + ' ' + uk + ' Tf ' + warna(o.warna || '#0A1F44') + ' rg ' + x.toFixed(2) + ' ' + (H - y).toFixed(2) + ' Td (' + s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)') + ') Tj ET');
      },
      garis: function (x1, y1, x2, y2, hex, tebal) { h.push(warna(hex || '#D9E3EF') + ' RG ' + (tebal || 0.6) + ' w ' + x1.toFixed(2) + ' ' + (H - y1).toFixed(2) + ' m ' + x2.toFixed(2) + ' ' + (H - y2).toFixed(2) + ' l S'); },
      kotak: function (x, y, w, t, isi, tepi) {
        if (isi) h.push(warna(isi) + ' rg ' + x.toFixed(2) + ' ' + (H - y - t).toFixed(2) + ' ' + w.toFixed(2) + ' ' + t.toFixed(2) + ' re f');
        if (tepi) h.push(warna(tepi) + ' RG 0.7 w ' + x.toFixed(2) + ' ' + (H - y - t).toFixed(2) + ' ' + w.toFixed(2) + ' ' + t.toFixed(2) + ' re S');
      },
      hasil: function () {
        var obj = [];
        obj.push('<< /Type /Catalog /Pages 2 0 R >>');
        var kids = hal.map(function (_, i) { return (5 + i * 2) + ' 0 R'; }).join(' ');
        obj.push('<< /Type /Pages /Kids [' + kids + '] /Count ' + hal.length + ' >>');
        obj.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
        obj.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
        hal.forEach(function (isi, i) {
          var aliran = isi.join('\n');
          obj.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + (6 + i * 2) + ' 0 R >>');
          obj.push('<< /Length ' + aliran.length + ' >>\nstream\n' + aliran + '\nendstream');
        });
        var keluar = '%PDF-1.4\n', posisi = [];
        obj.forEach(function (o, i) { posisi.push(keluar.length); keluar += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
        var xref = keluar.length;
        keluar += 'xref\n0 ' + (obj.length + 1) + '\n0000000000 65535 f \n';
        posisi.forEach(function (p) { keluar += ('0000000000' + p).slice(-10) + ' 00000 n \n'; });
        keluar += 'trailer\n<< /Size ' + (obj.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF';
        var b = new Uint8Array(keluar.length);
        for (var k = 0; k < keluar.length; k++) b[k] = keluar.charCodeAt(k) & 255;
        return new Blob([b], { type: 'application/pdf' });
      }
    };
    pdf.halamanBaru();
    return pdf;
  }
  function unduhBlob(blob, nama) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nama;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function rpPdf(v) { return (v < 0 ? '-' : '') + 'Rp' + Math.abs(Math.round(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function unduhPdfLaporan(d) {
    var r = d.ringkas, P = buatPdf(), M = 42, LB = P.W - 2 * M, y = 52;
    var BIRU = '#0D3E7C', ABU = '#5E6A7D', GARIS = '#D9E3EF', MUDA = '#EEF5FD';
    function kop(lanjut) {
      P.teks(d.namaWarung, M, y + 4, { ukuran: lanjut ? 12 : 18, tebal: true, maks: LB * 0.6 });
      P.teks('Laporan keuangan', P.W - M, y - 2, { ukuran: 11, tebal: true, kanan: true, warna: BIRU });
      P.teks(labelRentang(r), P.W - M, y + 12, { ukuran: 9, kanan: true, warna: ABU });
      if (!lanjut && d.alamat) P.teks(d.alamat, M, y + 20, { ukuran: 9, warna: ABU, maks: LB * 0.6 });
      y += lanjut ? 22 : 32;
      P.garis(M, y, P.W - M, y, BIRU, 1.4);
      y += 18;
    }
    kop(false);
    // Tiga kotak angka
    var lk = (LB - 16) / 3;
    [['Pemasukan', r.pemasukan, 'Tunai ' + rpPdf(r.tunai) + ' · QRIS ' + rpPdf(r.qris)],
     ['Pengeluaran', r.pengeluaran, 'Laci ' + rpPdf(r.keluarLaci) + ' · Rekening ' + rpPdf(r.keluarRekening)],
     [r.untung < 0 ? 'Rugi' : 'Untung', r.untung, r.jumlahPesanan + ' pesanan · ' + (r.porsiTerjual || 0) + ' porsi terjual']].forEach(function (x, i) {
      var kx = M + i * (lk + 8);
      P.kotak(kx, y, lk, 58, '#FFFFFF', GARIS);
      P.teks(x[0], kx + 10, y + 16, { ukuran: 8.5, warna: ABU });
      P.teks(rpPdf(x[1]), kx + 10, y + 35, { ukuran: 15, tebal: true, warna: i === 2 && x[1] < 0 ? '#D64545' : '#0A1F44' });
      P.teks(x[2], kx + 10, y + 49, { ukuran: 7.5, warna: ABU, maks: lk - 18 });
    });
    y += 80;
    function cekHalaman(perlu) {
      if (y + perlu > P.H - 50) { P.halamanBaru(); y = 52; kop(true); return true; }
      return false;
    }
    // kolom: [{judul, lebar(0-1), kanan}]
    function tabel(judul, kolom, baris) {
      cekHalaman(60);
      P.teks(judul, M, y, { ukuran: 11, tebal: true });
      y += 10;
      function kepala() {
        P.kotak(M, y, LB, 18, MUDA);
        P.garis(M, y + 18, P.W - M, y + 18, BIRU, 0.8);
        var x = M;
        kolom.forEach(function (k) { var lw = k.lebar * LB; P.teks(k.judul, k.kanan ? x + lw - 6 : x + 6, y + 12.5, { ukuran: 8.5, tebal: true, kanan: k.kanan }); x += lw; });
        y += 18;
      }
      kepala();
      if (!baris.length) { P.teks('Tidak ada data.', M + 6, y + 14, { ukuran: 8.5, warna: ABU }); y += 30; return; }
      baris.forEach(function (b) {
        if (cekHalaman(18)) { P.teks(judul + ' (lanjutan)', M, y, { ukuran: 11, tebal: true }); y += 10; kepala(); }
        var x = M;
        kolom.forEach(function (k, i) { var lw = k.lebar * LB; P.teks(String(b[i]), k.kanan ? x + lw - 6 : x + 6, y + 12.5, { ukuran: 8.5, kanan: k.kanan, maks: lw - 12 }); x += lw; });
        y += 18;
        P.garis(M, y, P.W - M, y, '#E6ECF3', 0.5);
      });
      y += 20;
    }
    var multi = r.mulai !== r.akhir;
    function tglP(t) { var p = t.split('-'); return parseInt(p[2], 10) + ' ' + BULAN[parseInt(p[1], 10) - 1]; }
    var kolMasuk = (multi ? [{ judul: 'Tanggal', lebar: 0.11 }] : []).concat([{ judul: 'Jam', lebar: 0.09 }, { judul: 'No', lebar: 0.07 }, { judul: 'Pesanan', lebar: multi ? 0.42 : 0.53 }, { judul: 'Metode', lebar: 0.12 }, { judul: 'Total', lebar: 0.19, kanan: true }]);
    tabel('Pemasukan', kolMasuk, d.pemasukan.map(function (x) { return (multi ? [tglP(x.tanggal)] : []).concat([jamTitik(x.jam), x.nomor || '-', x.isi, x.metode, rpPdf(x.total)]); }));
    var kolKeluar = (multi ? [{ judul: 'Tanggal', lebar: 0.11 }] : []).concat([{ judul: 'Kategori', lebar: 0.18 }, { judul: 'Catatan', lebar: multi ? 0.38 : 0.49 }, { judul: 'Sumber', lebar: 0.14 }, { judul: 'Jumlah', lebar: 0.19, kanan: true }]);
    tabel('Pengeluaran', kolKeluar, d.pengeluaran.map(function (x) { return (multi ? [tglP(x.tanggal)] : []).concat([x.kategori, x.catatan || '-', x.sumber, rpPdf(x.jumlah)]); }));
    if (r.terlaris && r.terlaris.length) {
      tabel('Menu terlaris', [{ judul: 'Menu', lebar: 0.56 }, { judul: 'Porsi', lebar: 0.2, kanan: true }, { judul: 'Pemasukan', lebar: 0.24, kanan: true }],
        r.terlaris.map(function (x) { return [x.nama, x.porsi, rpPdf(x.pemasukan)]; }));
    }
    cekHalaman(20);
    P.teks('Dibuat dari Tiket Digital · ' + tanggalPanjang() + ' ' + jamTitik(d.dibuat && d.dibuat.jam), M, y + 4, { ukuran: 7.5, warna: '#8A94A6' });
    unduhBlob(P.hasil(), namaFileLaporan(d, 'pdf'));
  }

  /* =========================================================
     Fitur 8 · Riwayat pesanan pemilik (per tanggal, cari, saring)
     ========================================================= */
  keadaan.riwayat = { cari: '', saring: 'semua', data: null };
  var SARING_RIWAYAT = [['semua', 'Semua'], ['lunas', 'Lunas'], ['belum', 'Belum lunas'], ['batal', 'Batal']];
  var STATUS_BATAL = ['ditolak', 'dibatalkan', 'kedaluwarsa', 'dibatalkan-warung'];
  function tombolRiwayat() {
    var b = el('button', 'tombol-kecil tombol-riwayat');
    b.type = 'button';
    b.appendChild(ikon('riwayat'));
    b.appendChild(document.createTextNode('Riwayat'));
    b.addEventListener('click', function () { pindah('riwayat'); });
    return b;
  }
  function layarRiwayatPemilik() {
    kepalaKembali('Riwayat pesanan', 'antrean', '');
    var R = keadaan.riwayat;
    var alat = el('div', 'alat-riwayat');
    var cari = el('div', 'kolom-cari');
    cari.appendChild(ikon('cari'));
    var input = el('input', 'kolom');
    input.type = 'search';
    input.placeholder = 'Cari nomor, nama, atau menu';
    input.setAttribute('aria-label', 'Cari pesanan');
    input.value = R.cari;
    cari.appendChild(input);
    alat.appendChild(cari);
    var pil = el('div', 'pil-saring');
    pil.setAttribute('role', 'radiogroup');
    pil.setAttribute('aria-label', 'Saring pesanan');
    SARING_RIWAYAT.forEach(function (s) {
      var b = el('button', 'pil' + (R.saring === s[0] ? ' pilih' : ''), s[1]);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', R.saring === s[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        R.saring = s[0];
        pil.querySelectorAll('.pil').forEach(function (x) { var on = x === b; x.classList.toggle('pilih', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
        isiRiwayat();
      });
      pil.appendChild(b);
    });
    alat.appendChild(pil);
    elLayar.appendChild(muncul(alat, 0));
    var wadah = el('div', 'daftar-riwayat');
    wadah.id = 'daftar-riwayat';
    wadah.appendChild(el('p', 'kosong-kecil', 'Memuat…'));
    elLayar.appendChild(wadah);
    var tunda = null;
    input.addEventListener('input', function () { R.cari = input.value; clearTimeout(tunda); tunda = setTimeout(isiRiwayat, 150); });
    ambil('/api/riwayat?hari=90').then(function (d) {
      if (ruteSekarang() !== 'riwayat') return;
      R.data = d.tiket || [];
      isiRiwayat(true);
    }).catch(function (x) { wadah.textContent = ''; wadah.appendChild(el('div', 'pesan-kuning', x.message)); });
  }
  function cocokRiwayat(t, R) {
    if (R.saring === 'lunas' && t.bayar !== 'lunas') return false;
    if (R.saring === 'belum' && (t.bayar !== 'belum' || STATUS_BATAL.indexOf(t.status) >= 0)) return false;
    if (R.saring === 'batal' && STATUS_BATAL.indexOf(t.status) < 0) return false;
    var k = R.cari.trim().toLowerCase();
    if (!k) return true;
    var teks = [t.nomor, t.nama, t.items.map(function (i) { return i.nama; }).join(' ')].join(' ').toLowerCase();
    return teks.indexOf(k) >= 0;
  }
  function isiRiwayat(pertama) {
    var wadah = document.getElementById('daftar-riwayat');
    var R = keadaan.riwayat;
    if (!wadah || !R.data) return;
    wadah.textContent = '';
    var daftar = R.data.filter(function (t) { return cocokRiwayat(t, R); });
    if (!daftar.length) {
      var k = el('div', 'kosong');
      var lg = el('div', 'lingkaran'); lg.appendChild(ikon('riwayat')); k.appendChild(lg);
      k.appendChild(el('h2', '', R.data.length ? 'Tidak ditemukan' : 'Belum ada pesanan'));
      wadah.appendChild(k);
      return;
    }
    var grup = null, tglLama = null, n = 0;
    daftar.forEach(function (t) {
      if (t.tanggal !== tglLama) {
        tglLama = t.tanggal;
        var semuaTgl = daftar.filter(function (x) { return x.tanggal === t.tanggal; });
        var lunasTgl = semuaTgl.filter(function (x) { return x.bayar === 'lunas'; }).reduce(function (j, x) { return j + x.total; }, 0);
        var kepala = el('div', 'judul-tanggal-riwayat');
        kepala.appendChild(el('h3', 'judul-tanggal', labelTanggalGrup(t.tanggal)));
        kepala.appendChild(el('span', 'total-tanggal', semuaTgl.length + ' pesanan · ' + rupiah(lunasTgl)));
        wadah.appendChild(pertama ? muncul(kepala, n++) : kepala);
        grup = el('section', 'kartu daftar-akun grup-tanggal');
        wadah.appendChild(pertama ? muncul(grup, n++) : grup);
      }
      var b = el('button', 'baris-akun baris-riwayat-pemilik' + (STATUS_BATAL.indexOf(t.status) >= 0 ? ' batal' : ''));
      b.type = 'button';
      var lg = el('span', 'nomor-kotak' + (t.nomor ? '' : ' tanpa-nomor'));
      if (t.nomor) lg.textContent = t.nomor; else lg.appendChild(ikon('struk'));
      b.appendChild(lg);
      var tx = el('span', 'teks');
      tx.appendChild(el('b', '', ringkasItem(t)));
      tx.appendChild(el('small', '', jamTitik(t.jam) + (t.nama ? ' · ' + t.nama : '') + ' · ' + rupiah(t.total)));
      b.appendChild(tx);
      b.appendChild(chipRiwayat(t));
      b.addEventListener('click', function () { bukaRincianRiwayat(t); });
      grup.appendChild(b);
    });
  }
  function chipRiwayat(t) {
    if (STATUS_BATAL.indexOf(t.status) >= 0) return el('span', 'chip ditolak', LABEL_STATUS[t.status] || 'Batal');
    if (t.bayar === 'dikembalikan') return el('span', 'chip ditolak', 'Dikembalikan');
    if (t.bayar === 'lunas') return el('span', 'chip lunas', t.metode === 'qris' ? 'QRIS' : 'Tunai');
    if (t.status === 'menunggu' || t.status === 'menunggu-bayar') return el('span', 'chip ' + t.status, LABEL_STATUS[t.status]);
    return el('span', 'chip belum', 'Belum lunas');
  }
  function bukaRincianRiwayat(t) {
    var isi = el('div', 'rincian-riwayat');
    var sub = el('p', 'sub-dialog', labelTanggalGrup(t.tanggal) + ' · ' + jamTitik(t.jam) + (t.nama ? ' · ' + t.nama : ''));
    isi.appendChild(sub);
    var tb = el('div', 'item-rincian');
    t.items.forEach(function (i) {
      var r = el('div', 'baris-rincian');
      r.appendChild(el('span', '', i.jumlah + '× ' + i.nama));
      r.appendChild(el('span', '', rupiah(i.harga * i.jumlah)));
      tb.appendChild(r);
    });
    var tot = el('div', 'baris-rincian total');
    tot.appendChild(el('b', '', 'Total'));
    tot.appendChild(el('b', '', rupiah(t.total)));
    tb.appendChild(tot);
    isi.appendChild(tb);
    var chips = el('div', 'chips');
    if (STATUS_BATAL.indexOf(t.status) < 0) chips.appendChild(chipStatus(t.status));
    chips.appendChild(chipRiwayat(t));
    isi.appendChild(chips);
    if (t.catatan) isi.appendChild(el('p', 'catatan-kecil', 'Catatan: ' + t.catatan));
    if (t.alasan) isi.appendChild(el('p', 'catatan-kecil', 'Alasan: ' + t.alasan));
    var lain = [];
    var hariIni = tiketHariIni().some(function (x) { return x.id === t.id; });
    if (t.bayar === 'lunas') {
      lain.push(tombol('utama', 'Struk', function () {
        tutupDialog(true);
        var a = keadaan.sesi.akun || {};
        bukaStruk({ namaWarung: a.namaWarung || 'Warung', alamat: a.alamat || '', nomor: t.nomor, tanggal: t.tanggal, jam: t.jam,
          pelanggan: t.nama, items: t.items, catatan: t.catatan, total: t.total, bayar: t.bayar, metode: t.metode, jamBayar: '', ref: '' });
      }));
    } else if (hariIni) {
      lain.push(tombol('utama', 'Buka tiket', function () { tutupDialog(true); pindah('tiket/' + t.id); }));
    }
    bukaDialogInfo(t.nomor ? 'Pesanan ' + t.nomor : 'Pesanan online', isi, lain);
  }

  /* ================= Mulai ================= */
  window.addEventListener('hashchange', gantiLayar);

  // Ganti tata letak saat jendela diperlebar/dipersempit (laptop <-> HP)
  var ubahLebar = function () { tampilkan(ruteSekarang()); };
  if (layarLebar.addEventListener) layarLebar.addEventListener('change', ubahLebar);
  else if (layarLebar.addListener) layarLebar.addListener(ubahLebar);

  // Peran terakhir (pemilik/pelanggan) diingat supaya saat dibuka lagi langsung masuk
  function ingatPeran(rute, pelanggan) {
    var peran = null;
    if (pelanggan && keadaan.plg && keadaan.plg.masuk) peran = 'pelanggan';
    else if (LAYAR_PENJUAL.indexOf(rute) >= 0 && keadaan.sesi && keadaan.sesi.masuk) peran = 'pemilik';
    if (!peran) return;
    try { localStorage.setItem('tiketDigital.peran', peran); } catch (e) { /* abaikan */ }
  }

  function layarAwal() {
    var peran = null;
    try { peran = localStorage.getItem('tiketDigital.peran'); } catch (e) { /* abaikan */ }
    if (!peran) peran = keadaan.sesi.masuk ? 'pemilik' : (keadaan.plg.masuk ? 'pelanggan' : null);
    if (peran === 'pemilik' && keadaan.sesi.masuk) return 'beranda';
    if (peran === 'pelanggan' && keadaan.plg.masuk) return 'warung';
    return 'mulai';
  }

  function mulai() {
    muatStatus().then(function () { return muatData(); }).then(function () {
      if (!location.hash || location.hash === '#mulai') history.replaceState(null, '', '#' + layarAwal());
      gantiLayarLangsung();
    }).catch(function (e) {
      kepalaUtama('Tiket Digital', namaWarung());
      elLayar.textContent = '';
      var k = el('div', 'kosong');
      k.appendChild(el('h2', '', 'Data belum bisa dimuat'));
      k.appendChild(el('p', '', e.message + ' Pastikan server masih berjalan di CMD, lalu muat ulang halaman.'));
      elLayar.appendChild(k);
    });
  }

  mulai();
})();
