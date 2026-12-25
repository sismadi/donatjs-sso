/* SSO sisi penerbit (sso.donat.id): menerima permintaan aplikasi, memeriksa hak akses, mengirim token.
   UJI COBA SAJA: token TIDAK bertanda tangan. Tanpa server, siapa pun bisa memalsukannya.
   Dimuat setelah auth.js, config.js, dan script.js. */
var sso = {
    KUNCI: 'sso.minta',
    ambil: function() { try { return JSON.parse(sessionStorage.getItem(sso.KUNCI)); } catch (e) { return null; } },
    hapus: function() { try { sessionStorage.removeItem(sso.KUNCI); } catch (e) {} },
    // aplikasi Aktif dan pengguna punya akses Aktif yang belum lewat tanggal
    boleh: function(app, orang) {
        var hari = auth.hariIni();
        if (!app || !orang || app.status !== 'Aktif') { return false; }
        if (orang.peran === appAkses.admin) { return true; }
        return !!(ui.baris('akses').some(function(x) {
            return x.pengguna_id == orang.id && x.aplikasi_id == app.id && x.status === 'Aktif' && (!x.tgl || x.tgl <= hari) && (!x.sampai || x.sampai >= hari);
        }));
    },
    kode: function(o) {
        var b = new TextEncoder().encode(JSON.stringify(o)), s = '';
        b.forEach(function(x) { s += String.fromCharCode(x); });
        return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    },
    // klien terdaftar menurut kode aplikasi
    klien: function(kode) {
        return Object.keys(appSso.klien).map(function(s) { return appSso.klien[s]; }).filter(function(k) { return k.app === kode; })[0] || null;
    },
    // true = permintaan sudah ditangani (dialihkan atau ditolak)
    proses: function() {
        var m = sso.ambil(); if (!m) { return false; }
        if (Date.now() - m.at > appSso.tunggu) { sso.hapus(); return false; }
        if (!auth.session()) { return false; }
        var orang = auth.akun(), klien = sso.klien(m.app), tujuan = klien && klien.url;
        var app = ui.baris('aplikasi').filter(function(a) { return a.kode === m.app; })[0];
        sso.hapus();
        if (!tujuan || !sso.boleh(app, orang) || orang.status === 'Nonaktif') {
            auth.renderBox();
            d.gebi('content').innerHTML = ui.panel(ui.head('Akses ditolak', ui.esc(m.app)),
                '<p>Akun ' + ui.esc(auth.session().email) + ' belum punya akses aktif ke aplikasi ini.</p><div class="aksi-bar">' +
                ui.btn('Ke Beranda', 'house', "navigate('beranda/beranda/1')", true, 'Info') + ui.btn('Ganti akun', 'prev', 'auth.logout()', true, 'Back') + '</div>');
            ui.gambar();
            return true;
        }
        var token = sso.kode({ iss: location.origin, aud: m.app, email: auth.session().email, nama: orang.nama, state: m.state, exp: Date.now() + appSso.umur });
        // alamat tujuan hanya dari config.js (appSso.klien), tidak pernah dari URL permintaan
        location.replace(tujuan + '?auth/sso/1#sso=' + token);
        return true;
    },
    // kartu portal: hanya aplikasi yang boleh dibuka, tombol "Buka" (bukan "Unduh")
    portal: function(c) {
        var e = ui.esc, orang = auth.akun();
        var rows = ui.baris('aplikasi').filter(function(a) { return sso.boleh(a, orang); });
        var kartu = function(a) {
            var k = sso.klien(a.kode), url = k ? k.url + '?auth/login/1' : String(a.url || '');
            var tombol = ui.urlAman(url) ? '<a class="' + css.button + '" href="' + e(url) + '">Buka</a>' : '';
            return ui.kartu('database', e(a.nama), '<p>' + e(a.uraian || '') + '</p><div class="aksi-bar">' + tombol + '</div>', { kelas: 'tetap' });
        };
        ui.halaman(c.judul, c.sub, rows.length ? ui.kisi(rows.map(kartu)) : '<p>Belum ada aplikasi yang bisa Anda buka. Minta akses lewat menu Pesan.</p>');
    }
};

(function() {
    var asliUrl = window.url;
    window.url = function(id) {
        var keluar = /^\?logout(?:=([a-z0-9-]+))?$/.exec(location.search);
        if (keluar) {
            sso.hapus(); auth.db.del('auth_session');
            // kembali hanya ke alamat slug terdaftar
            if (keluar[1] && Object.prototype.hasOwnProperty.call(appSso.klien, keluar[1])) { location.replace(appSso.klien[keluar[1]].url + '?beranda/beranda/1'); return; }
            history.replaceState(null, '', '?beranda/beranda/1');
        }
        if (location.search === '?beranda/beranda/1') { sso.hapus(); } // batal masuk ke aplikasi
        if (sso.proses()) { return; }
        return asliUrl(id);
    };

    // ?auth/login/<slug> = permintaan masuk dari aplikasi; ?auth/login/1 = masuk portal biasa
    var formMasuk = auth.controller.login;
    auth.controller.login = function(param) {
        if (!param || param === '1') { return formMasuk(); }
        var klien = Object.prototype.hasOwnProperty.call(appSso.klien, param) ? appSso.klien[param] : null;
        if (!klien) { auth.shell('Aplikasi tidak terdaftar', 'Slug "' + ui.esc(param) + '" tidak ada di daftar SSO.', ''); return; }
        var h = /^#state=([a-f0-9]{32})$/.exec(location.hash), m = sso.ambil();
        if (h) {
            m = { app: klien.app, state: h[1], at: Date.now() };
            try { sessionStorage.setItem(sso.KUNCI, JSON.stringify(m)); } catch (e) {}
            history.replaceState(null, '', location.pathname + location.search);
        }
        // dibuka langsung (tanpa state): mulai dari aplikasinya, yang akan kembali ke sini membawa state
        if (!m || m.app !== klien.app) { location.replace(klien.url + '?auth/login/1'); return; }
        if (sso.proses()) { return; }
        formMasuk();
        var sub = document.querySelector('.au-sub'), a = ui.baris('aplikasi').filter(function(x) { return x.kode === klien.app; })[0];
        if (sub && a) { sub.textContent = 'Masuk untuk melanjutkan ke ' + a.nama + '.'; }
    };
    var asliKartu = crud.kartu;
    crud.kartu = function(c) { return c.kartu.portal ? sso.portal(c) : asliKartu.call(crud, c); };
})();
