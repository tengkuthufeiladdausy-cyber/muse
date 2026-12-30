// KATALOG 5 MODEL SEPEDA & MOTOR 3D INDONESIA (proyek3/motor_sepeda.js)
// 1. Sepeda Kota Klasik (Onthel / Keranjang), 2. Sepeda Gunung Modern (MTB),
// 3. Motor Skutik Harian (Beat/Vario), 4. Motor Bebek / Ojek Klasik (Supra/Revo),
// 5. Motor Skutik Retro / Vespa Klasik.
// Konvensi arah: DEPAN menghadap +Z, roda berputar pada sumbu X, ban menyentuh y = 0.
import * as THREE from './mesin/lib/three.module.js';

const _matMotor = new Map();
function mat(color, opsi = {}) {
  const k = `${color}|${opsi.sinar ? 's' : 'd'}`;
  let m = _matMotor.get(k);
  if (!m) {
    m = opsi.sinar ? new THREE.MeshBasicMaterial({ color }) : new THREE.MeshLambertMaterial({ color });
    _matMotor.set(k, m);
  }
  return m;
}

function addMesh(parent, geo, color, pos = [0, 0, 0], rot = [0, 0, 0], opsi = {}) {
  const m = new THREE.Mesh(geo, mat(color, opsi));
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.castShadow = opsi.bayang === true;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

function buatTabung(parent, p0, p1, radius, color, opsi = {}) {
  const v0 = new THREE.Vector3(...p0);
  const v1 = new THREE.Vector3(...p1);
  const dir = new THREE.Vector3().subVectors(v1, v0);
  const len = dir.length();
  if (len < 1e-4) return null;
  const mid = new THREE.Vector3().addVectors(v0, v1).multiplyScalar(0.5);
  const geo = new THREE.CylinderGeometry(radius, radius, len, Math.min(opsi.seg || 8, 8));
  const m = new THREE.Mesh(geo, mat(color, opsi));
  m.position.copy(mid);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  m.castShadow = false;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

function buatKurvaTabung(parent, titik, radius, color, opsi = {}) {
  const curve = new THREE.CatmullRomCurve3(titik.map((t) => new THREE.Vector3(...t)));
  const geo = new THREE.TubeGeometry(curve, Math.min(opsi.steps || 10, 10), radius, Math.min(opsi.seg || 6, 6), false);
  return addMesh(parent, geo, color, [0, 0, 0], [0, 0, 0], opsi);
}

// Bodi / fairing berprofil samping kurva ExtrudeGeometry (X2d -> +Z, Y2d -> +Y, dipusatkan di X=0)
function buatProfil(titik, lebar, bevel = 0.030) {
  const sh = new THREE.Shape();
  sh.moveTo(titik[0][0], titik[0][1]);
  for (let i = 1; i < titik.length; i++) {
    const t = titik[i];
    if (t.length === 4) sh.quadraticCurveTo(t[0], t[1], t[2], t[3]);
    else sh.lineTo(t[0], t[1]);
  }
  sh.closePath();
  const depth = Math.max(0.02, lebar - bevel * 2);
  const geo = new THREE.ExtrudeGeometry(sh, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

// Roda bulat 3D nyata (ban torus bundar + velg + jari-jari / palang bintang + cakram rem)
function buatRoda(parent, posZ, {
  rBan = 0.32, rTube = 0.036,
  mode = 'jari',
  jumlahJari = 10,
  warnaVelg = '#d6dde6',
  whitewall = false,
  cakram = false,
}) {
  const rg = new THREE.Group();
  rg.position.set(0, rBan, posZ);
  parent.add(rg);

  const rMajor = rBan - rTube;
  const geoBan = new THREE.TorusGeometry(rMajor, rTube, 8, 18);
  geoBan.rotateY(Math.PI / 2);
  const ban = new THREE.Mesh(geoBan, mat('#1e222a'));
  ban.castShadow = true; ban.receiveShadow = false;
  rg.add(ban);

  if (whitewall) {
    const geoWW = new THREE.CylinderGeometry(rMajor - rTube * 0.08, rMajor - rTube * 0.08, rTube * 1.92, 16);
    geoWW.rotateZ(Math.PI / 2);
    rg.add(new THREE.Mesh(geoWW, mat('#f4efe2')));
  }

  const rRim = rMajor - rTube * 0.62;
  const geoRim = new THREE.TorusGeometry(rRim, rTube * 0.32, 6, 16);
  geoRim.rotateY(Math.PI / 2);
  rg.add(new THREE.Mesh(geoRim, mat(warnaVelg)));

  const tebalHub = rTube * 2.25;
  const geoHub = new THREE.CylinderGeometry(rBan * 0.14, rBan * 0.14, tebalHub, 10);
  geoHub.rotateZ(Math.PI / 2);
  rg.add(new THREE.Mesh(geoHub, mat('#aeb7c2')));

  if (mode === 'jari') {
    const geoSpoke = new THREE.CylinderGeometry(0.0055, 0.0055, rRim * 2, 4);
    for (let k = 0; k < Math.min(jumlahJari, 8); k++) {
      const sp = new THREE.Mesh(geoSpoke, mat('#cfd7e0'));
      sp.rotation.x = (k / Math.min(jumlahJari, 8)) * Math.PI;
      rg.add(sp);
    }
  } else {
    const geoSpoke = new THREE.BoxGeometry(rTube * 1.15, rRim * 1.92, 0.026);
    for (let k = 0; k < 5; k++) {
      const sp = new THREE.Mesh(geoSpoke, mat(warnaVelg));
      sp.rotation.x = (k / 5) * Math.PI;
      rg.add(sp);
    }
    const geoCap = new THREE.CylinderGeometry(rBan * 0.24, rBan * 0.24, tebalHub + 0.015, 10);
    geoCap.rotateZ(Math.PI / 2);
    rg.add(new THREE.Mesh(geoCap, mat(whitewall ? '#e8edf2' : '#4a535f')));
  }

  if (cakram) {
    const geoDisc = new THREE.CylinderGeometry(rBan * 0.36, rBan * 0.36, 0.012, 12);
    geoDisc.rotateZ(Math.PI / 2);
    const disc = new THREE.Mesh(geoDisc, mat('#cfd7e0'));
    disc.position.x = rTube * 0.85;
    rg.add(disc);
  }
  return rg;
}

// Spakbor melengkung TEPAT DI ATAS BAN!
// Setelah rotateZ(PI/2): theta = 0 di +Z (depan), theta = PI/2 di +Y (ATAS!), theta = PI di -Z (belakang).
function pasangSpakbor(parent, posZ, rBan, rTube, color, arcStart, arcLen, lebarExtra = 0.016) {
  const geo = new THREE.CylinderGeometry(
    rBan + 0.025, rBan + 0.025, rTube * 2 + lebarExtra,
    22, 1, true, arcStart, arcLen
  );
  geo.rotateZ(Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }));
  m.position.set(0, rBan, posZ);
  m.castShadow = true;
  parent.add(m);
  return m;
}

function pasangSpionMotor(g, yStang, zStang, xPangkal = 0.16, bulat = false) {
  for (const s of [-1, 1]) {
    buatTabung(g, [s * xPangkal, yStang + 0.02, zStang], [s * (xPangkal + 0.13), yStang + 0.16, zStang - 0.02], 0.011, bulat ? '#cfd7e0' : '#262c35', { metal: bulat });
    if (bulat) {
      addMesh(g, new THREE.CylinderGeometry(0.056, 0.056, 0.024, 18), '#dce2ea', [s * (xPangkal + 0.14), yStang + 0.17, zStang - 0.025], [Math.PI / 2, s * -0.15, 0], { metal: true });
      addMesh(g, new THREE.CylinderGeometry(0.046, 0.046, 0.026, 18), '#a8c6de', [s * (xPangkal + 0.14), yStang + 0.17, zStang - 0.029], [Math.PI / 2, s * -0.15, 0], { kaca: true, bayang: false });
    } else {
      addMesh(g, new THREE.BoxGeometry(0.11, 0.068, 0.028), '#232830', [s * (xPangkal + 0.14), yStang + 0.165, zStang - 0.025], [0, s * -0.18, 0]);
      addMesh(g, new THREE.BoxGeometry(0.095, 0.054, 0.012), '#a8c6de', [s * (xPangkal + 0.14), yStang + 0.165, zStang - 0.038], [0, s * -0.18, 0], { kaca: true, bayang: false });
    }
  }
}

export const DAFTAR_MOTOR_SEPEDA = {
  // 1. SEPEDA KOTA KLASIK (ONTHEL / KERANJANG ROTAN)
  sepedaKota: {
    nama: '1. Sepeda Kota Klasik',
    deskripsi: 'Rangka lengkung step-through elegan, keranjang rotan depan, sadel kulit, lampu bulat & boncengan belakang',
    warnaDefault: '#2f7d6e',
    bangun(warna = '#2f7d6e') {
      const g = new THREE.Group();
      const rBan = 0.34, rTube = 0.030;
      const zF = 0.56, zR = -0.54;

      const rodaDepan = buatRoda(g, zF, { rBan, rTube, mode: 'jari', jumlahJari: 12, warnaVelg: '#dce2ea' });
      const rodaBelakang = buatRoda(g, zR, { rBan, rTube, mode: 'jari', jumlahJari: 12, warnaVelg: '#dce2ea' });

      // Spakbor melengkung TEPAT DI ATAS BAN depan & belakang!
      pasangSpakbor(g, zF, rBan, rTube, warna, Math.PI * 0.18, Math.PI * 0.64);
      pasangSpakbor(g, zR, rBan, rTube, warna, Math.PI * 0.30, Math.PI * 0.78);

      // Rangka step-through klasik
      const headBot = [0, 0.64, 0.39], headTop = [0, 0.88, 0.32];
      const bb = [0, 0.31, -0.08], seatTop = [0, 0.78, -0.22];
      buatTabung(g, headBot, headTop, 0.022, warna);
      buatTabung(g, bb, seatTop, 0.020, warna);
      buatKurvaTabung(g, [headTop, [0, 0.64, 0.18], [0, 0.44, 0.03], bb], 0.017, warna);
      buatKurvaTabung(g, [headBot, [0, 0.50, 0.19], [0, 0.35, 0.05], bb], 0.017, warna);
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.045, rBan, zF], [s * 0.028, 0.64, 0.39], 0.013, warna);
        buatTabung(g, [s * 0.055, rBan, zR], [s * 0.025, 0.31, -0.08], 0.012, warna);
        buatTabung(g, [s * 0.055, rBan, zR], [s * 0.022, 0.75, -0.21], 0.011, warna);
      }

      // Tiang stang krom + stang cruiser melengkung + grip kulit cokelat + bel
      buatTabung(g, headTop, [0, 1.00, 0.28], 0.014, '#d6dde6', { metal: true });
      buatKurvaTabung(g, [
        [-0.27, 1.00, 0.14], [-0.18, 1.02, 0.26], [0, 1.01, 0.28], [0.18, 1.02, 0.26], [0.27, 1.00, 0.14],
      ], 0.013, '#d6dde6', { metal: true });
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.21, 1.015, 0.22], [s * 0.275, 0.998, 0.135], 0.019, '#6e472b');
      }
      addMesh(g, new THREE.SphereGeometry(0.028, 12, 10), '#e8eef5', [0.14, 1.045, 0.26], [0, 0, 0], { metal: true });

      // Keranjang rotan depan + penyangga krom + lampu bulat retro
      addMesh(g, new THREE.BoxGeometry(0.28, 0.21, 0.21), '#c99c61', [0, 0.85, 0.50]);
      addMesh(g, new THREE.BoxGeometry(0.30, 0.032, 0.23), '#a67a44', [0, 0.955, 0.50]);
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.055, rBan, zF], [s * 0.10, 0.75, 0.50], 0.008, '#c8d0da', { metal: true });
      }
      addMesh(g, new THREE.CylinderGeometry(0.042, 0.036, 0.065, 14), '#d8e0e8', [0, 0.71, 0.52], [Math.PI / 2, 0, 0], { metal: true });
      addMesh(g, new THREE.CylinderGeometry(0.036, 0.036, 0.015, 14), '#fff5c8', [0, 0.71, 0.555], [Math.PI / 2, 0, 0], { sinar: true, bayang: false });

      // Tiang sadel + sadel kulit cokelat nyaman
      buatTabung(g, seatTop, [0, 0.90, -0.25], 0.014, '#d6dde6', { metal: true });
      addMesh(g, new THREE.BoxGeometry(0.18, 0.06, 0.24), '#6e472b', [0, 0.93, -0.26]);
      addMesh(g, new THREE.BoxGeometry(0.10, 0.052, 0.12), '#6e472b', [0, 0.925, -0.14]);

      // Pelindung rantai, gir, & pedal kiri-kanan
      const chainGuard = buatProfil([
        [-0.54, 0.29], [-0.08, 0.24], [-0.02, 0.31], [-0.08, 0.38], [-0.54, 0.39],
      ], 0.045, 0.01);
      addMesh(g, chainGuard, warna, [0.055, 0, 0]);
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.06, 0.31, -0.08], [s * 0.09, 0.31 + s * 0.11, -0.08 + s * 0.04], 0.010, '#c8d0da', { metal: true });
        addMesh(g, new THREE.BoxGeometry(0.085, 0.022, 0.065), '#252a33', [s * 0.135, 0.31 + s * 0.11, -0.08 + s * 0.04]);
      }

      // Rak boncengan krom di atas spakbor belakang + reflektor merah + standar samping
      addMesh(g, new THREE.BoxGeometry(0.17, 0.022, 0.38), '#cfd7e0', [0, 0.76, -0.56], [0, 0, 0], { metal: true });
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.06, rBan, zR], [s * 0.075, 0.75, -0.68], 0.009, '#cfd7e0', { metal: true });
        buatTabung(g, [s * 0.02, 0.74, -0.22], [s * 0.075, 0.76, -0.40], 0.009, '#cfd7e0', { metal: true });
      }
      addMesh(g, new THREE.BoxGeometry(0.055, 0.045, 0.025), '#e53935', [0, 0.75, -0.76], [0, 0, 0], { sinar: true, bayang: false });
      buatTabung(g, [-0.05, 0.30, -0.14], [-0.14, 0.02, -0.22], 0.009, '#2a303a');

      return { grup: g, roda: [rodaDepan, rodaBelakang] };
    },
  },

  // 2. SEPEDA GUNUNG / SPORT MODERN (MTB)
  sepedaGunung: {
    nama: '2. Sepeda Gunung Modern',
    deskripsi: 'Rangka diamond MTB sporty, ban tebal cakram ganda, suspensi depan, stang datar & botol minum',
    warnaDefault: '#d14b3a',
    bangun(warna = '#d14b3a') {
      const g = new THREE.Group();
      const rBan = 0.33, rTube = 0.044;
      const zF = 0.58, zR = -0.54;

      const rodaDepan = buatRoda(g, zF, { rBan, rTube, mode: 'jari', jumlahJari: 10, warnaVelg: '#2a303a', cakram: true });
      const rodaBelakang = buatRoda(g, zR, { rBan, rTube, mode: 'jari', jumlahJari: 10, warnaVelg: '#2a303a', cakram: true });

      const headBot = [0, 0.68, 0.40], headTop = [0, 0.87, 0.34];
      const bb = [0, 0.32, -0.06], seatTop = [0, 0.76, -0.21];
      buatTabung(g, headBot, headTop, 0.026, '#232830');
      buatTabung(g, headTop, seatTop, 0.021, warna);
      buatTabung(g, headBot, bb, 0.026, warna);
      buatTabung(g, bb, seatTop, 0.022, warna);
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.052, 0.69, 0.40], [s * 0.055, 0.54, 0.47], 0.016, '#dce2ea', { metal: true });
        buatTabung(g, [s * 0.055, 0.54, 0.47], [s * 0.058, rBan, zF], 0.021, '#232830');
        buatTabung(g, [s * 0.062, rBan, zR], [s * 0.028, 0.32, -0.06], 0.015, warna);
        buatTabung(g, [s * 0.062, rBan, zR], [s * 0.025, 0.74, -0.20], 0.014, warna);
      }
      addMesh(g, new THREE.BoxGeometry(0.14, 0.036, 0.048), '#232830', [0, 0.69, 0.40]);

      // Stem + stang datar lebar MTB + grip hitam + tuas rem + lampu LED
      buatTabung(g, headTop, [0, 0.94, 0.39], 0.016, '#232830');
      buatTabung(g, [-0.31, 0.95, 0.38], [0.31, 0.95, 0.38], 0.014, '#232830');
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.21, 0.95, 0.38], [s * 0.32, 0.95, 0.38], 0.020, '#181c23');
        addMesh(g, new THREE.BoxGeometry(0.06, 0.018, 0.045), '#aeb7c2', [s * 0.19, 0.935, 0.41], [0, 0, 0], { metal: true });
      }
      addMesh(g, new THREE.BoxGeometry(0.05, 0.036, 0.055), '#1e242c', [0, 0.985, 0.40]);
      addMesh(g, new THREE.BoxGeometry(0.04, 0.024, 0.012), '#fff9d6', [0, 0.985, 0.432], [0, 0, 0], { sinar: true, bayang: false });

      // Seatpost + sadel balap tipis + spakbor sport tersambung langsung ke tiang sadel!
      buatTabung(g, seatTop, [0, 0.94, -0.27], 0.015, '#232830');
      addMesh(g, new THREE.BoxGeometry(0.13, 0.042, 0.25), '#1d222b', [0, 0.96, -0.25]);
      addMesh(g, new THREE.BoxGeometry(0.07, 0.036, 0.09), warna, [0, 0.962, -0.32]);
      // Penyangga & spakbor sport belakang (terhubung rapi ke seatpost, tidak melayang!)
      buatTabung(g, [0, 0.82, -0.23], [0, 0.77, -0.42], 0.012, '#232830');
      addMesh(g, new THREE.BoxGeometry(0.085, 0.022, 0.34), '#232830', [0, 0.76, -0.56], [0.16, 0, 0]);
      addMesh(g, new THREE.BoxGeometry(0.045, 0.032, 0.02), '#e53935', [0, 0.87, -0.265], [0, 0, 0], { sinar: true, bayang: false });

      // Botol minum di rangka down-tube + gir depan & pedal
      addMesh(g, new THREE.CylinderGeometry(0.036, 0.036, 0.17, 12), '#dce7f2', [0, 0.56, 0.12], [-0.88, 0, 0]);
      addMesh(g, new THREE.CylinderGeometry(0.028, 0.034, 0.035, 12), '#232830', [0, 0.635, 0.20], [-0.88, 0, 0]);
      addMesh(g, new THREE.CylinderGeometry(0.09, 0.09, 0.018, 18), '#343b46', [0.05, 0.32, -0.06], [0, 0, Math.PI / 2], { metal: true });
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.06, 0.32, -0.06], [s * 0.09, 0.32 + s * 0.12, -0.06 - s * 0.03], 0.011, '#232830');
        addMesh(g, new THREE.BoxGeometry(0.09, 0.024, 0.075), '#252a33', [s * 0.14, 0.32 + s * 0.12, -0.06 - s * 0.03]);
      }
      buatTabung(g, [-0.06, 0.32, -0.52], [-0.15, 0.02, -0.48], 0.010, '#232830');

      return { grup: g, roda: [rodaDepan, rodaBelakang] };
    },
  },

  // 3. MOTOR SKUTIK HARIAN INDONESIA (BEAT / VARIO)
  motorSkutik: {
    nama: '3. Motor Skutik Harian',
    deskripsi: 'Skutik modern jalanan Indonesia: tameng depan aerodinamis, lampu LED, dek rata, jok bertingkat & knalpot sporty',
    warnaDefault: '#2e6c94',
    bangun(warna = '#2e6c94') {
      const g = new THREE.Group();
      const rBan = 0.24, rTube = 0.056;
      const zF = 0.62, zR = -0.60;

      const rodaDepan = buatRoda(g, zF, { rBan, rTube, mode: 'palang', warnaVelg: '#2c323c', cakram: true });
      const rodaBelakang = buatRoda(g, zR, { rBan, rTube, mode: 'palang', warnaVelg: '#2c323c' });

      // Spakbor depan tepat di atas ban depan + garpu teleskopik
      pasangSpakbor(g, zF, rBan, rTube, warna, Math.PI * 0.16, Math.PI * 0.56, 0.028);
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.082, rBan, zF], [s * 0.068, 0.62, 0.46], 0.019, '#363d48');
      }

      // Tameng depan aerodinamis meruncing (Beat/Vario) + bagian belakang leg-shield hitam
      const tameng = buatProfil([
        [0.42, 0.32], [0.54, 0.36],
        [0.68, 0.50, 0.72, 0.64], // hidung runcing aerodinamis!
        [0.67, 0.78, 0.58, 0.90],
        [0.44, 0.92], [0.38, 0.42],
      ], 0.38, 0.032);
      addMesh(g, tameng, warna);
      // Dasi V-panel gelap + headlamp LED kembar + DRL + sein amber (menonjol bersih di luar bevel!)
      addMesh(g, new THREE.BoxGeometry(0.17, 0.26, 0.055), '#1c222a', [0, 0.73, 0.71], [-0.46, 0, 0], { bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.30, 0.13, 0.07), '#181d24', [0, 0.60, 0.735], [-0.28, 0, 0], { bayang: false });
      for (const s of [-1, 1]) {
        addMesh(g, new THREE.BoxGeometry(0.115, 0.088, 0.065), '#fff9d8', [s * 0.078, 0.60, 0.755], [-0.28, s * -0.18, 0], { sinar: true, bayang: false });
        addMesh(g, new THREE.BoxGeometry(0.058, 0.082, 0.075), '#f3a436', [s * 0.165, 0.66, 0.715], [-0.30, s * -0.26, 0], { sinar: true, bayang: false });
      }
      // Plat nomor depan di dasi atas (terlihat jelas di luar tameng!)
      addMesh(g, new THREE.BoxGeometry(0.20, 0.074, 0.024), '#1a1f27', [0, 0.80, 0.705], [-0.52, 0, 0], { bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.18, 0.054, 0.028), '#f5f3ea', [0, 0.80, 0.710], [-0.52, 0, 0], { bayang: false });

      // Dek pijakan kaki rata gelap + konsol bawah
      addMesh(g, new THREE.BoxGeometry(0.40, 0.10, 0.62), '#232830', [0, 0.28, 0.14]);
      addMesh(g, new THREE.BoxGeometry(0.36, 0.16, 0.18), '#232830', [0, 0.42, 0.37]);

      // Bodi samping belakang skutik ramping aerodinamis + aksen garis putih/silver
      const bodiBelakang = buatProfil([
        [-0.78, 0.60], [-0.24, 0.35], [0.00, 0.35], [-0.04, 0.66],
        [-0.44, 0.74, -0.76, 0.78], [-0.88, 0.72],
      ], 0.40, 0.032);
      addMesh(g, bodiBelakang, warna);
      for (const s of [-1, 1]) {
        addMesh(g, new THREE.BoxGeometry(0.02, 0.042, 0.56), '#e6ecf2', [s * 0.205, 0.64, -0.44], [-0.14, 0, 0], { bayang: false });
      }

      // Jok hitam bertingkat nyaman + behel pegangan silver
      const jok = buatProfil([
        [-0.74, 0.74], [-0.02, 0.68], [0.02, 0.76], [-0.30, 0.79], [-0.42, 0.84], [-0.74, 0.85], [-0.80, 0.79],
      ], 0.32, 0.030);
      addMesh(g, jok, '#1e232b');
      buatKurvaTabung(g, [
        [-0.13, 0.81, -0.68], [-0.14, 0.85, -0.84], [0, 0.86, -0.88], [0.14, 0.85, -0.84], [0.13, 0.81, -0.68],
      ], 0.016, '#cfd7e0', { metal: true });

      // Batok stang + visor gelap mini + speedometer + grip + spion
      addMesh(g, new THREE.BoxGeometry(0.25, 0.12, 0.16), warna, [0, 0.98, 0.44]);
      addMesh(g, new THREE.BoxGeometry(0.18, 0.075, 0.04), '#1c222a', [0, 1.045, 0.505], [-0.45, 0, 0]);
      addMesh(g, new THREE.BoxGeometry(0.15, 0.028, 0.10), '#1b2028', [0, 1.045, 0.42], [0.35, 0, 0]);
      buatTabung(g, [-0.33, 0.97, 0.41], [0.33, 0.97, 0.41], 0.015, '#232830');
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.21, 0.97, 0.41], [s * 0.33, 0.97, 0.41], 0.022, '#171b22');
      }
      pasangSpionMotor(g, 1.01, 0.43, 0.15, false);

      // Mesin CVT kiri, suspensi belakang merah, & knalpot sporty kanan + pelindung panas silver
      addMesh(g, new THREE.BoxGeometry(0.11, 0.15, 0.46), '#343b46', [-0.14, 0.27, -0.40]);
      buatTabung(g, [-0.13, 0.29, -0.58], [-0.13, 0.56, -0.52], 0.024, '#c94338');
      buatTabung(g, [0.12, 0.26, -0.26], [0.17, 0.34, -0.74], 0.044, '#20252e');
      addMesh(g, new THREE.BoxGeometry(0.022, 0.065, 0.32), '#cfd7e0', [0.21, 0.31, -0.52], [-0.18, 0, 0], { metal: true });

      // Lampu rem belakang merah + sein + spakbor belakang + plat nomor belakang
      addMesh(g, new THREE.BoxGeometry(0.24, 0.10, 0.05), '#251a1e', [0, 0.70, -0.88]);
      addMesh(g, new THREE.BoxGeometry(0.20, 0.075, 0.04), '#e53935', [0, 0.70, -0.898], [0, 0, 0], { sinar: true, bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.18, 0.24, 0.04), '#20252e', [0, 0.51, -0.85], [0.36, 0, 0]);
      addMesh(g, new THREE.BoxGeometry(0.20, 0.085, 0.02), '#1b2028', [0, 0.49, -0.885], [0.36, 0, 0], { bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.18, 0.065, 0.024), '#f5f3ea', [0, 0.49, -0.892], [0.36, 0, 0], { bayang: false });
      buatTabung(g, [-0.14, 0.24, -0.18], [-0.22, 0.02, -0.24], 0.012, '#252b34');

      return { grup: g, roda: [rodaDepan, rodaBelakang] };
    },
  },

  // 4. MOTOR BEBEK / OJEK KLASIK (SUPRA / REVO)
  motorBebek: {
    nama: '4. Motor Bebek / Ojek',
    deskripsi: 'Motor bebek tangguh harian & ojek: roda besar, sayap depan dua-nada, mesin terlihat, knalpot krom & rak belakang',
    warnaDefault: '#297a54',
    bangun(warna = '#297a54') {
      const g = new THREE.Group();
      const rBan = 0.29, rTube = 0.044;
      const zF = 0.64, zR = -0.60;

      const rodaDepan = buatRoda(g, zF, { rBan, rTube, mode: 'jari', jumlahJari: 10, warnaVelg: '#d6dde6', cakram: true });
      const rodaBelakang = buatRoda(g, zR, { rBan, rTube, mode: 'jari', jumlahJari: 10, warnaVelg: '#d6dde6' });

      // Spakbor depan tinggi tepat di atas ban depan + garpu teleskopik
      pasangSpakbor(g, zF, rBan, rTube, warna, Math.PI * 0.18, Math.PI * 0.56, 0.022);
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.075, rBan, zF], [s * 0.06, 0.72, 0.48], 0.019, '#323842');
      }

      // Tameng depan ramping + sepasang sayap leg-shield krem ikonik motor bebek!
      const tameng = buatProfil([
        [0.38, 0.44], [0.54, 0.46], [0.66, 0.74], [0.52, 0.88], [0.36, 0.68],
      ], 0.27, 0.026);
      addMesh(g, tameng, warna);
      // Dasi hitam + plat nomor depan menonjol bersih di luar tameng!
      addMesh(g, new THREE.BoxGeometry(0.15, 0.16, 0.04), '#1c222a', [0, 0.77, 0.64], [-0.52, 0, 0], { bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.20, 0.075, 0.024), '#1b2028', [0, 0.74, 0.685], [-0.36, 0, 0], { bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.18, 0.055, 0.028), '#f5f3ea', [0, 0.74, 0.690], [-0.36, 0, 0], { bayang: false });
      for (const s of [-1, 1]) {
        const sayap = buatProfil([
          [0.24, 0.32], [0.46, 0.34], [0.56, 0.68], [0.40, 0.72], [0.22, 0.44],
        ], 0.055, 0.012);
        addMesh(g, sayap, '#ece7dc', [s * 0.16, 0, 0], [0, s * 0.12, 0]);
      }

      // Tulang tengah bodi melengkung step-through + bodi belakang ramping + lis krem
      const bodi = buatProfil([
        [-0.78, 0.62], [-0.26, 0.44], [0.28, 0.46], [0.38, 0.66], [0.16, 0.61], [-0.10, 0.69], [-0.82, 0.77], [-0.88, 0.69],
      ], 0.27, 0.028);
      addMesh(g, bodi, warna);
      for (const s of [-1, 1]) {
        addMesh(g, new THREE.BoxGeometry(0.018, 0.036, 0.56), '#ece7dc', [s * 0.14, 0.68, -0.44], [-0.10, 0, 0], { bayang: false });
      }

      // Blok mesin & sirip silinder terlihat di tengah bawah + footstep pengendara
      addMesh(g, new THREE.BoxGeometry(0.24, 0.20, 0.34), '#4c5460', [0, 0.31, 0.04], [0, 0, 0], { metal: true });
      addMesh(g, new THREE.BoxGeometry(0.18, 0.14, 0.18), '#8a94a0', [0, 0.34, 0.24], [0.25, 0, 0], { metal: true });
      buatTabung(g, [-0.22, 0.26, 0.08], [0.22, 0.26, 0.08], 0.014, '#232830');

      // Swingarm + suspensi belakang kembar krom + knalpot krom panjang di kanan
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.09, rBan, zR], [s * 0.09, 0.32, -0.14], 0.018, '#2c323c');
        buatTabung(g, [s * 0.11, rBan + 0.04, zR + 0.02], [s * 0.11, 0.62, -0.52], 0.020, '#cfd7e0', { metal: true });
      }
      buatKurvaTabung(g, [
        [0.08, 0.24, 0.18], [0.14, 0.22, -0.10], [0.15, 0.32, -0.72],
      ], 0.036, '#d6dde6', { metal: true });

      // Jok panjang datar nyaman + rak barang krom di belakang
      const jok = buatProfil([
        [-0.72, 0.74], [-0.06, 0.70], [-0.04, 0.80], [-0.74, 0.83], [-0.78, 0.78],
      ], 0.27, 0.028);
      addMesh(g, jok, '#1e232b');
      addMesh(g, new THREE.BoxGeometry(0.24, 0.025, 0.24), '#d2dae2', [0, 0.81, -0.84], [0, 0, 0], { metal: true });
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.11, 0.67, -0.68], [s * 0.11, 0.80, -0.92], 0.010, '#cfd7e0', { metal: true });
      }

      // Batok lampu kepala stang (lampu depan menyala + sein + speedometer + spion)
      addMesh(g, new THREE.BoxGeometry(0.28, 0.15, 0.19), warna, [0, 0.99, 0.44]);
      addMesh(g, new THREE.BoxGeometry(0.16, 0.10, 0.04), '#fff9d6', [0, 0.99, 0.535], [0, 0, 0], { sinar: true, bayang: false });
      for (const s of [-1, 1]) {
        addMesh(g, new THREE.BoxGeometry(0.055, 0.08, 0.045), '#f3a436', [s * 0.115, 0.99, 0.525], [0, 0, 0], { sinar: true, bayang: false });
      }
      buatTabung(g, [-0.34, 0.98, 0.40], [0.34, 0.98, 0.40], 0.015, '#232830');
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.22, 0.98, 0.40], [s * 0.34, 0.98, 0.40], 0.021, '#171b22');
      }
      pasangSpionMotor(g, 1.03, 0.42, 0.16, false);

      // Lampu rem belakang + spakbor + plat nomor belakang
      addMesh(g, new THREE.BoxGeometry(0.18, 0.095, 0.05), '#251a1e', [0, 0.71, -0.87]);
      addMesh(g, new THREE.BoxGeometry(0.15, 0.072, 0.04), '#e53935', [0, 0.71, -0.888], [0, 0, 0], { sinar: true, bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.16, 0.26, 0.04), '#20252e', [0, 0.51, -0.84], [0.30, 0, 0]);
      addMesh(g, new THREE.BoxGeometry(0.19, 0.08, 0.02), '#1b2028', [0, 0.49, -0.875], [0.30, 0, 0], { bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.17, 0.06, 0.024), '#f5f3ea', [0, 0.49, -0.882], [0.30, 0, 0], { bayang: false });
      buatTabung(g, [-0.11, 0.25, -0.12], [-0.20, 0.02, -0.18], 0.012, '#252b34');

      return { grup: g, roda: [rodaDepan, rodaBelakang] };
    },
  },

  // 5. MOTOR SKUTIK RETRO / VESPA KLASIK
  motorVespa: {
    nama: '5. Skutik Retro / Vespa',
    deskripsi: 'Bodi bulat klasik ikonik: tepong samping membulat, lampu bundar krom, ban whitewall, jok kulit cokelat & rak krom',
    warnaDefault: '#e2b24a',
    bangun(warna = '#e2b24a') {
      const g = new THREE.Group();
      const rBan = 0.23, rTube = 0.058;
      const zF = 0.60, zR = -0.56;

      const rodaDepan = buatRoda(g, zF, { rBan, rTube, mode: 'palang', warnaVelg: '#dce2ea', whitewall: true });
      const rodaBelakang = buatRoda(g, zR, { rBan, rTube, mode: 'palang', warnaVelg: '#dce2ea', whitewall: true });

      // Spakbor depan membulat klasik + jambul krom kecil di atas spakbor
      const spakborDepan = buatProfil([
        [0.42, 0.34],
        [0.54, 0.51, 0.72, 0.47],
        [0.82, 0.41, 0.80, 0.30],
        [0.68, 0.30], [0.54, 0.36],
      ], 0.19, 0.032);
      addMesh(g, spakborDepan, warna);
      addMesh(g, new THREE.BoxGeometry(0.028, 0.032, 0.14), '#e2e8f0', [0, 0.515, 0.65], [0, 0, 0], { metal: true });
      buatTabung(g, [-0.04, rBan, zF], [0, 0.64, 0.48], 0.022, '#cfd7e0', { metal: true });

      // Tameng depan melengkung mulus retro
      const tameng = buatProfil([
        [0.36, 0.24], [0.48, 0.25],
        [0.66, 0.46, 0.62, 0.68],
        [0.58, 0.82, 0.53, 0.88],
        [0.40, 0.89], [0.30, 0.32],
      ], 0.44, 0.042);
      addMesh(g, tameng, warna);
      // Dasi klakson krom menonjol rapi + logo perisai + sein bulat amber di depan tameng!
      addMesh(g, new THREE.BoxGeometry(0.11, 0.32, 0.06), warna, [0, 0.66, 0.665], [-0.18, 0, 0]);
      addMesh(g, new THREE.BoxGeometry(0.085, 0.085, 0.055), '#e4eaf0', [0, 0.57, 0.688], [-0.18, 0, 0], { metal: true });
      addMesh(g, new THREE.BoxGeometry(0.062, 0.052, 0.055), '#294866', [0, 0.74, 0.662], [-0.18, 0, 0]);
      for (const s of [-1, 1]) {
        addMesh(g, new THREE.CylinderGeometry(0.032, 0.032, 0.045, 16), '#f3a436', [s * 0.155, 0.68, 0.658], [Math.PI / 2 - 0.16, 0, 0], { sinar: true, bayang: false });
        // Lis krom tipis sepanjang sisi tameng
        buatTabung(g, [s * 0.22, 0.30, 0.52], [s * 0.22, 0.86, 0.55], 0.010, '#e2e8f0', { metal: true });
      }

      // Dek lantai rata + 3 strip karet hitam
      addMesh(g, new THREE.BoxGeometry(0.42, 0.085, 0.56), warna, [0, 0.24, 0.10]);
      for (const sx of [-0.13, 0, 0.13]) {
        addMesh(g, new THREE.BoxGeometry(0.030, 0.018, 0.46), '#232830', [sx, 0.288, 0.10], [0, 0, 0], { bayang: false });
      }

      // Bodi belakang utama + DUA TEPONG SAMPING MEMBULAT KURVA TEARDROP IKONIK VESPA!
      const bodiUtama = buatProfil([
        [-0.76, 0.36], [-0.14, 0.24], [0.02, 0.30], [-0.04, 0.66],
        [-0.46, 0.76, -0.82, 0.60],
        [-0.86, 0.44],
      ], 0.34, 0.040);
      addMesh(g, bodiUtama, warna);
      for (const s of [-1, 1]) {
        const tepong = buatProfil([
          [-0.72, 0.35],
          [-0.42, 0.28, -0.18, 0.38],
          [-0.08, 0.50, -0.22, 0.65],
          [-0.50, 0.70, -0.78, 0.56],
          [-0.85, 0.46, -0.72, 0.35],
        ], 0.14, 0.046);
        addMesh(g, tepong, warna, [s * 0.185, 0, 0]);
        // Lis krom melintang manis di tepong samping
        addMesh(g, new THREE.BoxGeometry(0.018, 0.024, 0.44), '#e4eaf0', [s * 0.26, 0.52, -0.46], [0, 0, 0], { metal: true, bayang: false });
      }

      // Jok kulit cokelat retro + rak barang krom lipat di belakang
      const jok = buatProfil([
        [-0.68, 0.71], [-0.04, 0.67], [0.00, 0.77], [-0.30, 0.79], [-0.68, 0.81], [-0.74, 0.75],
      ], 0.33, 0.036);
      addMesh(g, jok, '#784b2c');
      addMesh(g, new THREE.BoxGeometry(0.28, 0.024, 0.22), '#dce2ea', [0, 0.74, -0.84], [0, 0, 0], { metal: true });
      buatTabung(g, [-0.13, 0.75, -0.74], [-0.13, 0.89, -0.74], 0.011, '#dce2ea', { metal: true });
      buatTabung(g, [0.13, 0.75, -0.74], [0.13, 0.89, -0.74], 0.011, '#dce2ea', { metal: true });
      buatTabung(g, [-0.13, 0.89, -0.74], [0.13, 0.89, -0.74], 0.011, '#dce2ea', { metal: true });

      // Stang retro melengkung + LAMPU DEPAN BUNDAR KROM IKONIK + spion bulat krom
      addMesh(g, new THREE.BoxGeometry(0.26, 0.115, 0.16), warna, [0, 0.95, 0.44]);
      addMesh(g, new THREE.CylinderGeometry(0.084, 0.076, 0.095, 22), '#dce2ea', [0, 0.96, 0.53], [Math.PI / 2, 0, 0], { metal: true });
      addMesh(g, new THREE.CylinderGeometry(0.070, 0.070, 0.022, 22), '#fff9d8', [0, 0.96, 0.578], [Math.PI / 2, 0, 0], { sinar: true, bayang: false });
      buatTabung(g, [-0.32, 0.95, 0.42], [0.32, 0.95, 0.42], 0.016, warna);
      for (const s of [-1, 1]) {
        buatTabung(g, [s * 0.21, 0.95, 0.42], [s * 0.32, 0.95, 0.42], 0.022, '#6b4226');
      }
      pasangSpionMotor(g, 0.98, 0.43, 0.14, true);

      // Lampu rem belakang bingkai krom + plat nomor + knalpot krom pendek
      addMesh(g, new THREE.BoxGeometry(0.12, 0.11, 0.06), '#dce2ea', [0, 0.57, -0.875], [0, 0, 0], { metal: true });
      addMesh(g, new THREE.BoxGeometry(0.09, 0.08, 0.045), '#e53935', [0, 0.57, -0.892], [0, 0, 0], { sinar: true, bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.20, 0.085, 0.02), '#1b2028', [0, 0.39, -0.875], [0.16, 0, 0], { bayang: false });
      addMesh(g, new THREE.BoxGeometry(0.18, 0.065, 0.024), '#f5f3ea', [0, 0.39, -0.882], [0.16, 0, 0], { bayang: false });
      buatTabung(g, [0.10, 0.22, -0.34], [0.16, 0.24, -0.74], 0.032, '#cfd7e0', { metal: true });
      buatTabung(g, [-0.14, 0.22, -0.14], [-0.22, 0.02, -0.20], 0.012, '#cfd7e0', { metal: true });

      return { grup: g, roda: [rodaDepan, rodaBelakang] };
    },
  },
};
