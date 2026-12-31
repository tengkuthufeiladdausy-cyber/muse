// KERANGKA: mengubah GAYA dan data karakter menjadi tokoh 3D yang bisa bergerak. Netral: tidak membawa rambut, baju, atau wajah bawaan.
import * as THREE from './lib/three.module.js';
import { GAYA } from '../gaya.js';
import { POSE, pose } from './gerak.js';
const RAD = Math.PI / 180, BENTUK = ['balok', 'kapsul', 'bulat', 'prisma', 'kertas'], BAHAN = ['lembut', 'kartun', 'datar'];

export function kurangGaya() {
  const k = [], g = GAYA, isi = (v) => typeof v === 'string' && v.trim().length > 2, angka = (a, n) => Array.isArray(a) && a.length === n && a.every((v) => v > 0);
  if (!isi(g.nama)) k.push('nama'); if (!isi(g.dariMana)) k.push('dariMana (sumber idemu)'); if (new Set((g.campuran || []).filter(isi).map((v) => (v.match(/^\s*(\d+|ingatan[^:]*)\s*:/i) || [])[1]).filter(Boolean)).size < 3) k.push("campuran: minimal 3 sumber berbeda, ditulis '03: garis tinta tebal' (nomor di referensi.jpg) atau 'ingatan dapur nenek: ubin hijau'"); if ((g.beda || []).filter(isi).length < 3) k.push('beda (minimal 3 hal)'); if (!angka(g.ukuran, 2)) k.push('ukuran');
  if (!BENTUK.includes(g.bentuk)) k.push('bentuk: ' + BENTUK.join(' | ')); if (typeof g.sudut !== 'number') k.push('sudut: 0 sampai 1'); if (!BAHAN.includes(g.bahan)) k.push('bahan: ' + BAHAN.join(' | ')); if (g.garis === null || g.garis === undefined) k.push('garis: false atau { warna, tebal }'); if (g.piksel === null || g.piksel === undefined) k.push('piksel: false atau angka');
  if (!g.palet || !['utama', 'kedua', 'aksen', 'terang', 'gelap'].every((w) => g.palet[w])) k.push('palet: utama, kedua, aksen, terang, gelap');
  const t = g.tubuh; if (!t || !angka(t.kepala, 3) || !angka(t.badan, 3) || !angka(t.lengan, 2) || !angka(t.kaki, 2) || !angka(t.telapak, 3) || typeof t.leher !== 'number') k.push('tubuh: kepala, leher, badan, lengan, kaki, telapak');
  if ((g.ekspresi || []).length < 4) k.push('ekspresi (minimal 4)'); if (typeof g.wajah !== 'function') k.push('wajah: fungsi (x, e)'); if (!g.teks) k.push('teks'); return k;
}
if (GAYA.pose) Object.assign(POSE, GAYA.pose);

// ---------- bentuk ----------
const _geo = {};
export function geometri(bentuk, w, h, d, sudut) {
  const kunci = [bentuk, w, h, d, sudut].map((v) => typeof v === 'number' ? v.toFixed(4) : v).join('|'); if (_geo[kunci]) return _geo[kunci]; const s = [w / 2, h / 2, d / 2]; let g;
  if (bentuk === 'prisma') { g = new THREE.CylinderGeometry(0.5 * (0.86 + 0.14 * sudut), 0.5, 1, 6, 1).toNonIndexed(); g.rotateY(Math.PI / 6); g.scale(w / 0.93, h, d); g.computeVertexNormals(); }
  else if (bentuk === 'kertas') { const r = Math.max(0.0005, Math.min(w, h, 0.5) / 2 * sudut * 0.999), [a, b] = s, q = new THREE.Shape(); q.moveTo(-a + r, -b); q.lineTo(a - r, -b); q.absarc(a - r, -b + r, r, -Math.PI / 2, 0); q.lineTo(a, b - r); q.absarc(a - r, b - r, r, 0, Math.PI / 2); q.lineTo(-a + r, b); q.absarc(-a + r, b - r, r, Math.PI / 2, Math.PI); q.lineTo(-a, -b + r); q.absarc(-a + r, -b + r, r, Math.PI, Math.PI * 1.5); g = new THREE.ExtrudeGeometry(q, { depth: d, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, -d / 2); }
  else if (bentuk === 'bulat') {
    const e = 2 + (1 - sudut) * 4; g = new THREE.BoxGeometry(2, 2, 2, 14, 14, 14); const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)].map((c) => Math.tan(c * Math.PI / 4)), f = v.reduce((a, c) => a + Math.abs(c) ** e, 0) ** (-1 / e), q = v.map((c) => c * f), m = q.map((c, k) => Math.sign(c) * Math.abs(c) ** (e - 1) / s[k]), pj = Math.hypot(...m) || 1; p.setXYZ(i, ...q.map((c, k) => c * s[k])); n.setXYZ(i, ...m.map((c) => c / pj)); }
  } else if (sudut <= 0.01) { g = new THREE.BoxGeometry(w, h, d); }
  else {
    const mn = Math.min(...s), r = Math.max(0.0005, bentuk === 'kapsul' ? mn * (0.75 + 0.25 * sudut) * 0.999 : mn * sudut * 0.999), N = 9; g = new THREE.BoxGeometry(2, 2, 2, N, N, N); const p = g.attributes.position, n = g.attributes.normal;
    const peta = (c, k) => { const i = Math.round((c + 1) / 2 * N), j = Math.min(i, N - i), o = -s[k] + r * (1 - Math.tan((1 - j / 4) * Math.PI / 4)); return i > N / 2 ? -o : o; };
    for (let i = 0; i < p.count; i++) { const v = [peta(p.getX(i), 0), peta(p.getY(i), 1), peta(p.getZ(i), 2)], c = v.map((q, k) => Math.max(-s[k] + r, Math.min(s[k] - r, q))), a = v.map((q, k) => q - c[k]), pj = Math.hypot(...a); if (pj > 1e-7) { p.setXYZ(i, ...c.map((q, k) => q + a[k] / pj * r)); n.setXYZ(i, ...a.map((q) => q / pj)); } else p.setXYZ(i, ...v); }
  }
  return (_geo[kunci] = g);
}
// ---------- bahan & tekstur ----------
const _bahan = {}; let _tangga;
function tanggaToon() {
  if (!_tangga) {
    _tangga = new THREE.DataTexture(new Uint8Array([112, 162, 212, 255]), 4, 1, THREE.RedFormat);
    _tangga.minFilter = _tangga.magFilter = THREE.NearestFilter;
    _tangga.needsUpdate = true;
  }
  return _tangga;
}
export function teksturKanvas(w, h, gambar, ulangX = 1, ulangY = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  gambar(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(ulangX, ulangY);
  t.anisotropy = 8;
  return t;
}
export function bahan(warna, sinar, opsi = {}) {
  const peta = opsi.peta || null;
  if (peta || opsi.opasitas !== undefined) {
    const cfg = { color: warna || '#ffffff', ...(peta ? { map: peta } : {}), ...(opsi.opasitas !== undefined ? { transparent: true, opacity: opsi.opasitas } : {}) };
    if (sinar || GAYA.bahan === 'datar') return new THREE.MeshBasicMaterial(cfg);
    if (peta) return new THREE.MeshLambertMaterial(cfg);
    if (GAYA.bahan === 'kartun') return new THREE.MeshToonMaterial({ ...cfg, gradientMap: tanggaToon() });
    return new THREE.MeshLambertMaterial(cfg);
  }
  const k = warna + (sinar ? '*' : ''); if (_bahan[k]) return _bahan[k]; if (sinar || GAYA.bahan === 'datar') return (_bahan[k] = new THREE.MeshBasicMaterial({ color: warna }));
  if (GAYA.bahan === 'kartun') return (_bahan[k] = new THREE.MeshToonMaterial({ color: warna, gradientMap: tanggaToon() }));
  return (_bahan[k] = new THREE.MeshLambertMaterial({ color: warna }));
}
const _garis = {}, _geoGaris = new WeakMap();
const bahanGaris = (w) => _garis[w] ||= new THREE.MeshBasicMaterial({ color: w, side: THREE.BackSide });
function geometriGaris(geo, t) {
  let map = _geoGaris.get(geo);
  if (!map) { map = new Map(); _geoGaris.set(geo, map); }
  const k = t.toFixed(4);
  if (map.has(k)) return map.get(k);
  const g = geo.clone();
  const p = g.attributes.position, n = g.attributes.normal;
  // Rata-ratakan normal pada posisi simpul yang sama agar sudut tajam tidak retak/putus-putus!
  const acc = new Map();
  const key = (i) => `${Math.round(p.getX(i) * 1e4)},${Math.round(p.getY(i) * 1e4)},${Math.round(p.getZ(i) * 1e4)}`;
  for (let i = 0; i < p.count; i++) {
    const id = key(i);
    let v = acc.get(id);
    if (!v) { v = [0, 0, 0]; acc.set(id, v); }
    v[0] += n.getX(i); v[1] += n.getY(i); v[2] += n.getZ(i);
  }
  for (let i = 0; i < p.count; i++) {
    const v = acc.get(key(i));
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    p.setXYZ(i, p.getX(i) + (v[0] / len) * t, p.getY(i) + (v[1] / len) * t, p.getZ(i) + (v[2] / len) * t);
  }
  p.needsUpdate = true;
  map.set(k, g);
  return g;
}
/** Pasang satu bentuk. opsi: { bentuk, sudut, putar: [x,y,z] derajat, garis: false, sinar: true, bayang: false, peta, bump, bumpScale, opasitas } */
export function pasang(induk, [w, h, d], warna, [x, y, z] = [0, 0, 0], opsi = {}) {
  const b = opsi.bentuk || GAYA.bentuk; if (!induk?.isObject3D || ![w, h, d, x, y, z].every(Number.isFinite)) throw new Error('pasang(induk, [lebar, tinggi, tebal], warna, [x, y, z], opsi): induk atau ukurannya salah');
  const m = new THREE.Mesh(geometri(b, w, h, d, opsi.sudut ?? GAYA.sudut), bahan(warna, opsi.sinar, opsi)); m.position.set(x, y, z); if (opsi.putar) m.rotation.set(...opsi.putar.map((v) => v * RAD)); m.castShadow = opsi.bayang !== false && !opsi.sinar; m.receiveShadow = !opsi.sinar; induk.add(m);
  if (GAYA.garis && opsi.garis !== false) { const t = GAYA.garis.tebal, o = new THREE.Mesh(geometriGaris(m.geometry, t), bahanGaris(GAYA.garis.warna)); m.add(o); } return m;
}
export const kelompok = (...isi) => { const g = new THREE.Group(); isi.forEach((i) => { if (!i) return; if (!i.isObject3D) throw new Error('kelompok(...benda) hanya menerima benda. Untuk menaruhnya: const k = kelompok(); k.position.set(x, y, z); akar.add(k)'); g.add(i); }); return g; };
export const taruh = (g, x = 0, y = 0, z = 0, arah = 0) => { g.position.set(x, y, z); g.rotation.y = arah * RAD; return g; };
export const gelapkan = (warna, k = 0.8) => '#' + new THREE.Color(warna).multiplyScalar(k).getHexString();
/** Gambar bebas di permukaan datar: tulisan, poster, layar. gambar(x, lebar, tinggi) memakai kanvas 2D. */
export function gambarDi(induk, [w, h], gambar, [x, y, z] = [0, 0, 0], arah = 0) { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); gambar(c.getContext('2d'), c.width, c.height); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const M = GAYA.bahan === 'datar' ? THREE.MeshBasicMaterial : THREE.MeshLambertMaterial, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new M({ map: t, transparent: true })); m.position.set(x, y, z); m.rotation.y = arah * RAD; induk.add(m); return m; }
/** Semua yang boleh dipakai karakter.js dan dunia.js */
export const ALAT = { THREE, GAYA, pasang, kelompok, taruh, gelapkan, gambarDi, bahan, teksturKanvas };

// ---------- wajah ----------
const _wajah = {};
function teksturWajah(T, nama, kedip, mulut, lirik = 0, lirikY = 0, alis = 0) {
  if (!GAYA.ekspresi.includes(nama)) throw new Error(`Ekspresi "${nama}" tidak ada. Pilihan: ${GAYA.ekspresi.join(', ')}`);
  const lk = Math.max(-1, Math.min(1, Math.round(lirik))), ly = Math.max(-1, Math.min(1, Math.round(lirikY))), al = Math.max(-1, Math.min(1, Math.round(alis)));
  const k = `${T.kunci}|${nama}|${kedip}|${mulut}|${lk}|${ly}|${al}`;
  if (_wajah[k]) return _wajah[k];
  const [w, h] = GAYA.tubuh.kepala, c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const x = c.getContext('2d'); x.translate(256, c.height / 2); x.lineCap = x.lineJoin = 'round';
  GAYA.wajah(x, { nama, kedip, mulut, lirik: lk, lirikY: ly, alis: al, tinggi: c.height, tokoh: T, palet: GAYA.palet });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return (_wajah[k] = t);
}
function kulitWajah(mesh, w, h) { const g = new THREE.PlaneGeometry(w, h, 16, 16), p = g.attributes.position, ray = new THREE.Raycaster(), m = new THREE.Mesh(mesh.geometry, new THREE.MeshBasicMaterial()); m.updateMatrixWorld(); for (let i = 0; i < p.count; i++) { ray.set(new THREE.Vector3(p.getX(i) * 0.985, p.getY(i) * 0.985, 9), new THREE.Vector3(0, 0, -1)); const q = ray.intersectObject(m)[0]; p.setZ(i, q ? q.point.z + 0.006 : 0); } return g; }

// Jadwal kedip natural tidak metronom (interval bervariasi ±2.2–4.8 dtk per tokoh, transisi 2 tahap ~120ms)
function statusKedip(t, id, cepat = false, jarang = false) {
  const skala = cepat ? 0.72 : jarang ? 1.38 : 1.0;
  let u = (t + id * 1.37) / skala;
  const pola = [3.1, 4.4, 2.4, 3.8, 4.7, 2.7];
  const tot = 21.1;
  u = ((u % tot) + tot) % tot;
  let acc = 0;
  for (let i = 0; i < pola.length; i++) {
    acc += pola[i];
    const d = Math.abs(u - acc);
    if (d < 0.045) return 2; // tertutup penuh (~90ms)
    if (d < 0.085) return 1; // setengah menutup/membuka (~40ms tiap sisi)
  }
  return 0;
}

// ---------- tokoh ----------
let nomor = 0;
export function buatTokoh(kunci, D) {
  if (!D.warna?.kulit || !D.warna?.baju || !D.warna?.bawahan || !D.warna?.sepatu) throw new Error(`Karakter "${kunci}": warna kulit, baju, bawahan, dan sepatu harus diisi`);
  const T = { kunci, ...D }, W = { lengan: D.warna.baju, ...D.warna }, U = GAYA.tubuh, s = D.skala || 1, id = ++nomor, rok = D.bawahan === 'rok', [BW, BH, BD] = U.badan, [KW, KH, KD] = U.kepala, [LP, LT] = U.lengan, [KP, KT] = U.kaki, [TW, TH, TP] = U.telapak, paha0 = KP * 0.47, betis0 = KP - paha0, PG = KP + TH;
  const akar = new THREE.Group(), pipih = new THREE.Group(), badan = new THREE.Group(), kepala = new THREE.Group(); akar.scale.setScalar(s); if (GAYA.bentuk === 'kertas') pipih.scale.z = 0.12; akar.add(pipih); badan.position.y = PG; pipih.add(badan); pasang(badan, [BW, BH, BD], W.baju, [0, BH / 2, 0]);
  const jx = Math.min(BW / 2 - KT / 2 + 0.01, Math.max(KT * 0.53, BW * 0.25));
  const kaki = [-1, 1].map((q) => { const a = new THREE.Group(), b = new THREE.Group(), c = new THREE.Group(); a.position.set(q * jx, PG, 0); b.position.y = -paha0; c.position.y = -betis0; pipih.add(a); a.add(b); b.add(c); const w = rok ? W.kulit : W.bawahan; if (!rok) pasang(a, [KT, paha0 + KT * 0.35, KT], w, [0, -paha0 / 2, 0]); pasang(b, [KT * 0.985, betis0 + KT * (rok ? 0 : 0.35), KT * 0.985], w, [0, -betis0 / 2 + (rok ? 0 : KT * 0.15), 0]); pasang(c, [TW, TH, TP], W.sepatu, [0, -TH / 2, TP / 2 - KT * 0.55]); return { a, b, c }; });
  let rA, rB; if (rok) { const lb = Math.max(BW * 1.04, 2 * jx + KT * 1.1), tb = Math.max(BD * 1.06, KT * 1.35); rA = new THREE.Group(); rB = new THREE.Group(); rA.position.y = PG; rB.position.y = -paha0; pipih.add(rA); rA.add(rB); pasang(rA, [lb, paha0 + KT * 0.4, tb], W.bawahan, [0, -paha0 / 2, 0]); pasang(rB, [lb * 1.05, betis0 + KT * 0.2, tb * 1.05], W.bawahan, [0, -betis0 / 2 + KT * 0.14, 0]); }
  const la = LP * 0.47, lb = LP - la, tangan = [-1, 1].map((q) => { const a = new THREE.Group(), b = new THREE.Group(), g = new THREE.Group(); a.position.set(q * (BW / 2 + LT * 0.58), BH - LT * 0.42, 0); a.rotation.order = 'XZY'; b.position.y = -la; badan.add(a); a.add(b); pasang(a, [LT, la + LT * 0.75, LT * 1.06], W.lengan, [0, -la / 2 + LT * 0.1, 0]); const pd = D.lenganPendek; pasang(b, [LT * 0.93, lb * 0.72 + LT * 0.3, LT * 0.98], pd ? W.kulit : W.lengan, [0, -lb * 0.36 + LT * 0.15, 0]); pasang(b, [LT * 0.98, lb * 0.36, LT * 1.02], W.kulit, [0, -lb * 0.82, 0]); g.position.set(0, -lb * 0.84, LT * 0.5); b.add(g); return { q, a, b, g }; });
  kepala.position.y = BH + U.leher; badan.add(kepala); if (U.leher > 0.01) pasang(badan, [KW * 0.34, U.leher + 0.08, KD * 0.34], W.kulit, [0, BH + U.leher / 2, 0]); const mk = pasang(kepala, [KW, KH, KD], W.kulit, [0, KH / 2, 0]), wajah = new THREE.Mesh(kulitWajah(mk, KW, KH), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); wajah.position.y = KH / 2; kepala.add(wajah);
  const bagian = D.tambahan?.({ ...ALAT, kepala, badan, genggamKanan: tangan[0].g, genggamKiri: tangan[1].g, lenganKanan: tangan[0].a, lenganKiri: tangan[1].a, ukuran: { kepala: U.kepala, badan: U.badan, lengan: U.lengan, kaki: U.kaki }, warna: W }) || {};
  const kontak = new THREE.Mesh(new THREE.CircleGeometry(BW * 0.78, 32), new THREE.MeshBasicMaterial({ color: '#1b1f2a', transparent: true, opacity: 0.22, depthWrite: false }));
  kontak.rotation.x = -Math.PI / 2; kontak.scale.y = 0.56; kontak.position.y = 0.008; akar.add(kontak);
  akar.updateMatrixWorld(true); const kotak = new THREE.Box3().setFromObject(kepala), hias = Math.min(KH * 0.7 * s, Math.max(0, kotak.max.y - (PG + BH + U.leher + KH) * s));
  const gt = GAYA.garis ? GAYA.garis.tebal : 0, zBel = -KT * 0.55 - gt, zDep = TP - KT * 0.55 + gt, ySep = -TH - gt - 0.005;
  const freqNapas = 1.48 + (id % 4) * 0.14; // siklus ±3.6–4.2 detik, berbeda tiap tokoh agar tidak serempak!

  function atur(k, t, bicara = 0, aktif = 0) {
    const f = id * 1.93, dd = k.duduk !== undefined && k.duduk !== false, tg = dd ? (k.duduk === true ? (PG - paha0 - KT / 2) * s : k.duduk) : 0, p = k.pos || [0, 0, 0], ay = k.ayun || 0, lari = k.lari || 0, lk = (k.jarak || 0) / (KP * (2.2 - 0.3 * lari) * s) * Math.PI * 2;
    const eks = k.ekspresi || GAYA.ekspresi[0];
    // Napas hidup selalu jalan (lebih dalam saat napasDalam / gugup / lega / sedih; tertahan saat tahanNapas)
    const ampNapas = k.tahanNapas ? 0.25 : k.napasDalam ? 1.85 : (eks === 'lelah' || eks === 'sedih' || eks === 'terharu') ? 1.35 : 1.0;
    const napas = Math.sin(t * freqNapas + f) * ampNapas;
    // Gerak sekunder berbasis emosi & amplop suara bicara nyata
    const tawa = eks === 'tertawa' ? Math.abs(Math.sin(t * 8.2 + f)) : 0;
    const isak = (eks === 'sedih' || eks === 'terharu') ? Math.sin(t * 4.2 + f) : 0;
    const mantulLangkah = ay * KP * (0.072 + 0.055 * lari) * Math.abs(Math.cos(lk)) * s;
    akar.position.set(p[0], p[1] + (dd ? tg - (PG - KT / 2) * s : 0) + mantulLangkah + tawa * 0.013 * s, p[2]);
    akar.rotation.y = (k.arah || 0) * RAD;
    if (kontak) { kontak.visible = !dd; kontak.position.y = (p[1] - akar.position.y) / s + 0.008; }
    // Dada & bahu naik-turun alami mengikuti napas (squash & stretch halus)
    const sy = 1 + 0.015 * napas - 0.028 * ay * Math.abs(Math.sin(lk)) + 0.020 * tawa + 0.009 * isak;
    const sxz = 1 / Math.sqrt(sy);
    badan.scale.set(sxz, sy, sxz);
    // Rotasi badan dinamis: idle napas & geser berat badan tipis + gerak bicara mengikuti aksen suara
    const majuJalan = ay * (5 + 12 * lari);
    const putarBahu = Math.sin(lk) * ay * (8.5 + 7.5 * lari);
    const goyangSamping = Math.cos(lk) * ay * (3.2 + 2.2 * lari) + (1 - ay) * 1.15 * Math.sin(t * 1.05 + f);
    const aksenSuara = bicara * aktif;
    badan.rotation.set(
      ((k.bungkuk || 0) + majuJalan + napas * 0.8 + aksenSuara * 2.4 - tawa * 3.0 + isak * 1.2) * RAD,
      ((k.putar || 0) + putarBahu + aktif * 2.1 * Math.sin(t * 2.1 + f)) * RAD,
      ((k.condong || 0) + goyangSamping) * RAD
    );
    // Gerak kepala organik: ikut napas mikro, angguk pada kata beraksen suara, rahang turun sangat tipis saat vokal lebar
    const anggukSuara = aksenSuara * 4.2 * (0.4 + 0.6 * Math.sin(t * 6.4 + f));
    const miringSuara = aktif * 2.8 * Math.sin(t * 2.4 + f);
    kepala.rotation.set(
      ((k.angguk || 0) - majuJalan * 0.45 + 1.15 * napas + ay * 3.5 * Math.cos(lk * 2) - tawa * 4.8 + isak * 1.8 + anggukSuara) * RAD,
      ((k.toleh || 0) - putarBahu * 0.55 + 1.5 * Math.sin(t * 0.85 + f * 1.7)) * RAD,
      ((k.miring || 0) - goyangSamping * 0.45 + 1.25 * Math.sin(t * 0.95 + f) + miringSuara) * RAD
    );
    let minKaki = Infinity;
    kaki.forEach((q, i) => {
      const o = i ? Math.PI : 0, a = Math.sin(lk + o) * ay, n = Math.max(0, Math.cos(lk + o)) * ay, dorong = Math.max(0, -a) * lari;
      if (dd) {
        if (k.selonjor) {
          q.a.rotation.x = -Math.PI / 2; q.b.rotation.x = 0.08 + 0.03 * Math.sin(t * 1.8 + i * 2 + f); q.c.rotation.x = 0.14;
        } else {
          const g = tg > (PG - paha0) * s * 1.1 ? 0.06 * Math.sin(t * 2.2 + i * 2 + f) : 0;
          q.a.rotation.x = -Math.PI / 2; q.b.rotation.x = Math.PI / 2 + g; q.c.rotation.x = 0;
        }
      } else {
        q.a.rotation.x = -a * (rok ? 0.34 : 0.58 + 0.34 * lari) - n * (rok ? 0.14 : 0.28 + 0.22 * lari);
        q.b.rotation.x = n * (rok ? 0.32 : 0.84 + 0.5 * lari) + dorong * 0.42;
        q.c.rotation.x = -(q.a.rotation.x + q.b.rotation.x) * 0.86 + a * 0.14 * ay;
        const a1 = q.a.rotation.x, a2 = a1 + q.b.rotation.x, a3 = a2 + q.c.rotation.x, yC = PG - paha0 * Math.cos(a1) - betis0 * Math.cos(a2), y1 = yC + ySep * Math.cos(a3) + zBel * Math.sin(a3), y2 = yC + ySep * Math.cos(a3) + zDep * Math.sin(a3);
        minKaki = Math.min(minKaki, y1, y2);
      }
    });
    if (!dd && minKaki < Infinity) { const batas = p[1] - minKaki * s; if (akar.position.y < batas) akar.position.y = batas; }
    if (rok) { rA.rotation.x = dd ? -Math.PI / 2 : 0.05 * Math.sin(lk) * ay; rB.rotation.x = dd ? Math.PI / 2 : -0.06 * Math.sin(lk) * ay; }
    tangan.forEach((q, i) => {
      const pName = i ? k.tanganKiri : k.tanganKanan;
      const v = pose(pName);
      const ayunLengan = Math.sin(lk + (i ? 0 : Math.PI)) * ay * (38 + 24 * lari);
      const lagSiku = Math.max(0, Math.sin(lk + (i ? 0 : Math.PI) - 0.45)) * ay * (18 + 18 * lari);
      const gerakNapas = (1 - ay) * (1.8 * napas);
      const ketikJari = (k.ketikHP && i === 0) ? Math.sin(t * 22 + f) * 1.4 : (pName === 'ketik') ? Math.sin(t * 16 + i * 2.4) * 3.8 : 0;
      const bahuAngkat = (k.bahu || 0);
      // Saat pegang HP, tangan kanan bergerak mikro mengikuti napas & ketikan (tidak merusak kestabilan close-up layar!)
      const bicaraLengan = (pName === 'pegang' && i === 0) ? aksenSuara * 1.2 : aksenSuara * (5.5 * Math.sin(t * 4.2 + i * 1.9) + 2.5 * Math.sin(t * 6.5 + i));
      q.a.rotation.set(
        -(v[0] + ayunLengan + gerakNapas + bicaraLengan + ketikJari) * RAD,
        -q.q * v[2] * RAD,
        q.q * (v[1] + 1.5 * napas + tawa * 3.5 + bahuAngkat * 2.2) * RAD
      );
      q.b.rotation.x = -Math.max(0, v[3] + Math.abs(ayunLengan) * 0.45 + lagSiku + lari * ay * 32 + ketikJari * 0.8) * RAD;
    });
    // Kedip natural (lebih cepat saat gugup/malu, lebih jarang saat fokus menatap layar HP)
    const kedip = statusKedip(t, id, eks === 'malu' || !!k.gugup, !!k.fokusHP);
    // 4-tahap lip-sync dari amplop suara asli (0=diam total, 1=buka kecil/transisi, 2=bicara sedang, 3=vokal keras)
    const mulut = bicara > 0.62 ? 3 : bicara > 0.30 ? 2 : bicara > 0.11 ? 1 : 0;
    const lirik = k.lirik ?? (k.fokusHP ? 0 : Math.abs(Math.sin(t * 0.55 + f)) > 0.86 ? Math.sign(Math.sin(t * 0.31 + f)) : 0);
    const lirikY = k.lirikY ?? (k.fokusHP ? 1 : 0);
    const alis = k.alis ?? (aksenSuara > 0.58 ? 1 : 0);
    const tx = teksturWajah(T, eks, kedip, mulut, lirik, lirikY, alis);
    if (wajah.material.map !== tx) { wajah.material.map = tx; wajah.material.needsUpdate = true; }
    akar.visible = k.tampil !== false;
  }
  return { akar, badan, kepala, kaki, tangan, bagian, atur, hias, skala: s, pinggul: PG * s, tebalKaki: KT * s, tinggi: (PG + BH + U.leher + KH) * s, dudukan: (PG - paha0 - KT / 2) * s, lebar: (BW + 2 * LT) * s, genggamKanan: tangan[0].g, genggamKiri: tangan[1].g };
}
