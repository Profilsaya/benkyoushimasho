
const { build } = require('./harness'); const assert = require('assert'); let n = 0; const ok = (c, m) => { assert(c, 'GAGAL: ' + m); n++; console.log('  ok -', m); };
const h = build(); h.run('setup()'); h.run('setupMateriIds()');
const reg = (u, p) => h.call('register', { firstName: 'Uji', lastName: 'Coba', phone: '081234567890', username: u, password: 'password-uji-123' }).data;
const A = reg('akun_a'), B = reg('akun_b'); reg('akun_c');
const id = h.call('getWords', { books: ['A2_2'], chapters: ['L1'] }).data.words[0].id, now = Date.now();
h.call('submitAnswers', { answers: [{ answerId: 'a1', wordId: id, benar: true, ts: now - 1000, jenis: 'arti' }] }, A.token);
h.call('submitAnswers', { answers: [{ answerId: 'b1', wordId: id, benar: false, ts: now - 3 * 864e5, jenis: 'arti' }, { answerId: 'b2', wordId: id, benar: true, ts: now - 2000, jenis: 'arti' }] }, B.token);
const r = h.run('ringkasanPemilik()');
ok(r.akun_terdaftar === 3 && r.akun_password === 3 && r.akun_google === 0, 'akun terdaftar: ' + r.akun_terdaftar);
ok(r.daftar_baru_7_hari === 3, 'pendaftar baru 7 hari: 3');
ok(r.aktif_24_jam === 2 && r.aktif_7_hari === 2 && r.aktif_30_hari === 2, 'aktif 24 jam/7/30 hari = 2 (akun yang tidak mengerjakan soal tidak dihitung)');
ok(r.jawaban_total === 3, 'total jawaban: 3');
ok(!JSON.stringify(r).includes('081234567890') && !JSON.stringify(r).includes('akun_a'), 'ringkasan tidak memuat nama, username, atau telepon');
console.log('\nSEMUA ' + n + ' PEMERIKSAAN RINGKASAN LULUS');
