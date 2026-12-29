// KATALOG 5 MODEL MOBIL 3D AERODINAMIS (proyek3/mobil.js)
// Bodi bawah berprofil kurva + bevel halus 4-segmen tanpa lipatan diagonal + lubang rumah roda konsentris,
// kabin kaca meruncing (tumblehome) + pilar A/B/C/D 3D + atap melengkung,
// fascia depan/belakang menonjol rapi (gril, lampu LED, sein, foglamp, plat nomor, knalpot), & velg 5-palang.
// Konvensi arah: DEPAN mobil menghadap +Z, roda berputar pada sumbu X.
import * as THREE from './mesin/lib/three.module.js';

const _matMobil = new Map();
function mat(color, opsi = {}) {
  const k = `${color}|${opsi.sinar ? 's' : opsi.kaca ? 'k' : 'd'}`;
  let m = _matMobil.get(k);
  if (!m) {
    if (opsi.sinar) m = new THREE.MeshBasicMaterial({ color });
    else m = new THREE.MeshLambertMaterial({ color });
    _matMobil.set(k, m);
  }
  return m;
}

function addMesh(parent, geo, color, pos = [0, 0, 0], rot = [0, 0, 0], opsi = {}) {
  const m = new THREE.Mesh(geo, mat(color, opsi));
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.castShadow = opsi.bayang === true;
  m.receiveShadow = opsi.terima === true;
  parent.add(m);
  return m;
}

// Bodi bawah dari profil 2D (x2d -> +Z, y2d -> +Y) dengan lubang rumah roda konsentris
// Tanpa distorsi vertex samping -> dinding pintu 100% mulus tanpa garis lipatan diagonal!
function buatBodiBawah({
  zBelakang, zDepan, yBawah,
  zRodaBelakang, zRodaDepan, rBan,
  profilAtas, // array titik dari depan ke belakang: [z, y] atau [cz, cy, z, y]
  lebar, bevel = 0.068,
}) {
  const rWell = rBan + 0.052 + bevel;
  const sh = new THREE.Shape();
  sh.moveTo(zBelakang, yBawah);
  sh.lineTo(zRodaBelakang - rWell, yBawah);
  sh.absarc(zRodaBelakang, yBawah, rWell, Math.PI, 0, true);
  sh.lineTo(zRodaDepan - rWell, yBawah);
  sh.absarc(zRodaDepan, yBawah, rWell, Math.PI, 0, true);
  sh.lineTo(zDepan, yBawah);

  for (const t of profilAtas) {
    if (t.length === 4) sh.quadraticCurveTo(t[0], t[1], t[2], t[3]);
    else sh.lineTo(t[0], t[1]);
  }
  sh.closePath();

  const depth = Math.max(0.08, lebar - bevel * 2);
  const geo = new THREE.ExtrudeGeometry(sh, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 10,
  });
  // Pusatkan di X=0, rotasi sehingga X2d -> +Z dan Y2d -> +Y
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

// Kaca kabin meruncing (tumblehome nyata: lebih lebar di pinggang, ramping di atap)
function buatPrismaTapered(zFrontBot, zFrontTop, zRearTop, zRearBot, yBot, yTop, wBot, wTop) {
  const verts = [
    wBot, yBot, zFrontBot,
    -wBot, yBot, zFrontBot,
    -wBot, yBot, zRearBot,
    wBot, yBot, zRearBot,
    wTop, yTop, zFrontTop,
    -wTop, yTop, zFrontTop,
    -wTop, yTop, zRearTop,
    wTop, yTop, zRearTop,
  ];
  const indices = [
    1, 0, 4, 1, 4, 5, // Depan (+Z)
    3, 2, 6, 3, 6, 7, // Belakang (-Z)
    0, 3, 7, 0, 7, 4, // Kanan (+X)
    2, 1, 5, 2, 5, 6, // Kiri (-X)
    5, 4, 7, 5, 7, 6, // Atas (+Y)
  ];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setIndex(indices);
  const nonIdx = geo.toNonIndexed();
  nonIdx.computeVertexNormals();
  return nonIdx;
}

function pasangPilar(parent, p0, p1, lebarX, tebalZ, color, opsi = {}) {
  const v0 = new THREE.Vector3(...p0);
  const v1 = new THREE.Vector3(...p1);
  const dir = new THREE.Vector3().subVectors(v1, v0);
  const len = dir.length();
  const mid = new THREE.Vector3().addVectors(v0, v1).multiplyScalar(0.5);
  const geo = new THREE.BoxGeometry(lebarX, len + 0.035, tebalZ);
  const m = new THREE.Mesh(geo, mat(color, opsi));
  m.position.copy(mid);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// Bangun kabin lengkap: kaca biru-langit halus, wiper depan, pilar A/B/C/D 3D, bingkai, & atap melengkung
function pasangKabin(g, {
  zFrontBot, zFrontTop, zRearTop, zRearBot,
  yBot, yTop, wBot, wTop,
  warnaBody, warnaAtap = null, warnaKaca = '#385c7a',
  pilarTengah = [],
  tebalPilarA = 0.088, tebalPilarC = 0.15,
  atapTebal = 0.068,
}) {
  // 1. Inti kaca kabin meruncing
  const geoKaca = buatPrismaTapered(
    zFrontBot, zFrontTop, zRearTop, zRearBot,
    yBot - 0.025, yTop - 0.008, wBot, wTop
  );
  addMesh(g, geoKaca, warnaKaca, [0, 0, 0], [0, 0, 0], { kaca: true, bayang: false });

  // 2. Lis bingkai kaca bawah hitam tipis
  const zMidBot = (zFrontBot + zRearBot) / 2;
  const lenBot = zFrontBot - zRearBot;
  for (const s of [-1, 1]) {
    addMesh(g, new THREE.BoxGeometry(0.036, 0.032, lenBot + 0.02), '#1e242c', [s * (wBot + 0.008), yBot + 0.015, zMidBot], [0, 0, 0], { bayang: false });
  }
  // Sepasang wiper kaca depan di pangkal kaca
  for (const wx of [-0.28, 0.22]) {
    addMesh(g, new THREE.BoxGeometry(0.42, 0.022, 0.025), '#1b2028', [wx, yBot + 0.055, zFrontBot + 0.006], [0, 0, 0.08], { bayang: false });
  }

  // 3. Pilar A (depan) & Pilar C (belakang) sewarna bodi + pilar tengah
  for (const s of [-1, 1]) {
    pasangPilar(
      g,
      [s * (wBot + 0.006), yBot - 0.015, zFrontBot - 0.02],
      [s * (wTop + 0.006), yTop + 0.012, zFrontTop - 0.01],
      0.068, tebalPilarA, warnaBody
    );
    pasangPilar(
      g,
      [s * (wBot + 0.006), yBot - 0.015, zRearBot + tebalPilarC * 0.35],
      [s * (wTop + 0.006), yTop + 0.012, zRearTop + tebalPilarC * 0.25],
      0.072, tebalPilarC, warnaBody
    );
    for (const pt of pilarTengah) {
      const zb = zRearBot + (zFrontBot - zRearBot) * pt.t;
      const zt = zRearTop + (zFrontTop - zRearTop) * pt.t;
      pasangPilar(
        g,
        [s * (wBot + 0.010), yBot, zb],
        [s * (wTop + 0.010), yTop, zt],
        0.044, pt.tebal || 0.085, pt.warna || '#1e242c'
      );
    }
  }

  // 4. Atap melengkung mulus di atas kabin
  const shAtap = new THREE.Shape();
  const zRoofF = zFrontTop + 0.03;
  const zRoofR = zRearTop - 0.03;
  const zMid = (zRoofF + zRoofR) / 2;
  shAtap.moveTo(zRoofR, yTop - 0.01);
  shAtap.lineTo(zRoofF, yTop - 0.01);
  shAtap.lineTo(zRoofF - 0.05, yTop + atapTebal * 0.72);
  shAtap.quadraticCurveTo(zMid, yTop + atapTebal * 1.15, zRoofR + 0.05, yTop + atapTebal * 0.72);
  shAtap.closePath();

  const bevelAtap = 0.036;
  const wRoof = wTop * 2 + 0.07;
  const geoAtap = new THREE.ExtrudeGeometry(shAtap, {
    depth: Math.max(0.05, wRoof - bevelAtap * 2),
    bevelEnabled: true,
    bevelThickness: bevelAtap,
    bevelSize: bevelAtap,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geoAtap.translate(0, 0, -(wRoof - bevelAtap * 2) / 2);
  geoAtap.rotateY(-Math.PI / 2);
  geoAtap.computeVertexNormals();
  addMesh(g, geoAtap, warnaAtap || warnaBody, [0, 0, 0], [0, 0, 0], { bayang: true });
}

// 4 Roda 3D bulat nyata + fender flare lengkung atas + liner gelap + velg 5-palang
function pasangRodaEmpat(g, {
  xTrack, zDepan, zBelakang, yBawah,
  rBan = 0.30, tebal = 0.22,
  warnaFender = '#232830', tebalFender = 0.040,
}) {
  const geoBan = new THREE.CylinderGeometry(rBan, rBan, tebal, 18);
  geoBan.rotateZ(Math.PI / 2);
  const geoSidewall = new THREE.CylinderGeometry(rBan * 0.84, rBan * 0.84, tebal + 0.012, 16);
  geoSidewall.rotateZ(Math.PI / 2);
  const geoVelg = new THREE.CylinderGeometry(rBan * 0.63, rBan * 0.63, tebal + 0.018, 14);
  geoVelg.rotateZ(Math.PI / 2);
  const geoDisc = new THREE.CylinderGeometry(rBan * 0.50, rBan * 0.50, tebal + 0.022, 12);
  geoDisc.rotateZ(Math.PI / 2);
  const geoHub = new THREE.CylinderGeometry(rBan * 0.21, rBan * 0.21, tebal + 0.040, 10);
  geoHub.rotateZ(Math.PI / 2);
  const geoSpoke = new THREE.BoxGeometry(tebal + 0.032, rBan * 1.14, 0.048);

  const geoLiner = new THREE.CylinderGeometry(rBan + 0.048, rBan + 0.048, 0.28, 12, 1, false, 0, Math.PI);
  geoLiner.rotateZ(Math.PI / 2);

  const geoFlare = new THREE.TorusGeometry(rBan + 0.062, tebalFender, 6, 14, Math.PI);
  geoFlare.rotateY(Math.PI / 2);

  const roda = [];
  for (const rz of [zDepan, zBelakang]) {
    for (const s of [-1, 1]) {
      const rx = s * xTrack;
      addMesh(g, geoLiner, '#171b21', [rx - s * 0.14, yBawah + 0.01, rz], [0, 0, 0], { bayang: false });
      addMesh(g, geoFlare, warnaFender, [rx + s * 0.072, yBawah + 0.015, rz], [0, 0, 0], { bayang: false });

      const rg = new THREE.Group();
      rg.position.set(rx, rBan, rz);
      g.add(rg);
      const ban = new THREE.Mesh(geoBan, mat('#1e222a'));
      ban.castShadow = true; ban.receiveShadow = false;
      const sidewall = new THREE.Mesh(geoSidewall, mat('#2c323d'));
      const velg = new THREE.Mesh(geoVelg, mat('#dce3eb', { metal: true }));
      const disc = new THREE.Mesh(geoDisc, mat('#343b46'));
      const hub = new THREE.Mesh(geoHub, mat('#f0f4f8', { metal: true }));
      rg.add(ban, sidewall, velg, disc, hub);
      for (let k = 0; k < 5; k++) {
        const sp = new THREE.Mesh(geoSpoke, mat('#d0d8e2', { metal: true }));
        sp.rotation.x = (k / 5) * Math.PI;
        rg.add(sp);
      }
      roda.push(rg);
    }
  }
  addMesh(g, new THREE.BoxGeometry(xTrack * 1.65, 0.08, (zDepan - zBelakang) + 0.6), '#181c23', [0, yBawah + 0.05, (zDepan + zBelakang) / 2], [0, 0, 0], { bayang: false });
  return roda;
}

// Fascia depan & belakang menonjol utuh di luar permukaan bevel bodi (nol kliping!)
function pasangDetailEksterior(g, {
  lebar, zFrontFace, zRearFace, // koordinat Z terluar bodi depan (+Z) & belakang (-Z) SUDAH termasuk bevel!
  yBumper = 0.34, yLampuDepan = 0.62, yLampuBelakang = 0.72,
  ySpion = 0.92, zSpion = 0.65,
  yGagang = 0.80, zGagang = [0.22, -0.46],
  zGarisPintu = [-0.05],
  warnaBody, warnaBumper = '#232932',
  skid = false, lampuKabut = true, grilTinggi = 0.20,
  lampuBelakangSambung = false,
}) {
  const wF = lebar - 0.08;
  const wR = lebar - 0.08;

  // Bumper depan & belakang berdimensi tegas + sudut membungkus samping
  addMesh(g, new THREE.BoxGeometry(lebar + 0.04, 0.18, 0.16), warnaBumper, [0, yBumper, zFrontFace - 0.02]);
  addMesh(g, new THREE.BoxGeometry(lebar + 0.04, 0.18, 0.16), warnaBumper, [0, yBumper, zRearFace + 0.02]);
  // Air intake bawah depan
  addMesh(g, new THREE.BoxGeometry(wF * 0.56, 0.085, 0.04), '#13171d', [0, yBumper - 0.005, zFrontFace + 0.055], [0, 0, 0], { bayang: false });
  if (skid) {
    addMesh(g, new THREE.BoxGeometry(wF * 0.54, 0.095, 0.045), '#c4cdd6', [0, yBumper - 0.045, zFrontFace + 0.06], [0, 0, 0], { metal: true, bayang: false });
    addMesh(g, new THREE.BoxGeometry(wR * 0.54, 0.095, 0.045), '#c4cdd6', [0, yBumper - 0.045, zRearFace - 0.06], [0, 0, 0], { metal: true, bayang: false });
  }

  // Gril depan gelap + 2 bilah krom + emblem tengah — menonjol bersih di depan zFrontFace!
  addMesh(g, new THREE.BoxGeometry(wF * 0.48, grilTinggi, 0.07), '#181c23', [0, yLampuDepan - 0.02, zFrontFace - 0.005], [0, 0, 0], { bayang: false });
  addMesh(g, new THREE.BoxGeometry(wF * 0.45, 0.024, 0.075), '#e4eaf0', [0, yLampuDepan + 0.025, zFrontFace + 0.002], [0, 0, 0], { metal: true, bayang: false });
  addMesh(g, new THREE.BoxGeometry(wF * 0.42, 0.022, 0.075), '#cbd3dc', [0, yLampuDepan - 0.06, zFrontFace + 0.002], [0, 0, 0], { metal: true, bayang: false });
  addMesh(g, new THREE.BoxGeometry(0.11, 0.068, 0.085), '#f2f6fa', [0, yLampuDepan - 0.015, zFrontFace + 0.008], [0, 0, 0], { metal: true, bayang: false });

  // Plat nomor depan & belakang berbingkai hitam
  addMesh(g, new THREE.BoxGeometry(0.46, 0.125, 0.03), '#1a1f27', [0, yBumper + 0.025, zFrontFace + 0.055], [0, 0, 0], { bayang: false });
  addMesh(g, new THREE.BoxGeometry(0.42, 0.095, 0.036), '#f5f3ea', [0, yBumper + 0.025, zFrontFace + 0.060], [0, 0, 0], { bayang: false });
  addMesh(g, new THREE.BoxGeometry(0.46, 0.125, 0.03), '#1a1f27', [0, yBumper + 0.21, zRearFace - 0.015], [0, 0, 0], { bayang: false });
  addMesh(g, new THREE.BoxGeometry(0.42, 0.095, 0.036), '#f5f3ea', [0, yBumper + 0.21, zRearFace - 0.020], [0, 0, 0], { bayang: false });

  // Lampu depan LED utuh menonjol rapi + sein samping amber + foglamp
  for (const s of [-1, 1]) {
    // Housing headlamp gelap
    addMesh(g, new THREE.BoxGeometry(0.36, 0.145, 0.09), '#1d232c', [s * (wF * 0.35), yLampuDepan, zFrontFace - 0.015], [0, 0, 0], { bayang: false });
    // Lampu utama LED terang
    addMesh(g, new THREE.BoxGeometry(0.28, 0.105, 0.085), '#fff9d6', [s * (wF * 0.34), yLampuDepan + 0.006, zFrontFace - 0.002], [0, 0, 0], { sinar: true, bayang: false });
    // Garis DRL putih atas
    addMesh(g, new THREE.BoxGeometry(0.31, 0.022, 0.09), '#ffffff', [s * (wF * 0.35), yLampuDepan + 0.052, zFrontFace - 0.002], [0, 0, 0], { sinar: true, bayang: false });
    // Sein sudut amber membungkus sudut samping
    addMesh(g, new THREE.BoxGeometry(0.085, 0.105, 0.14), '#f3a436', [s * (wF * 0.48), yLampuDepan + 0.004, zFrontFace - 0.045], [0, 0, 0], { sinar: true, bayang: false });

    if (lampuKabut) {
      addMesh(g, new THREE.CylinderGeometry(0.048, 0.048, 0.05, 16), '#191e26', [s * (wF * 0.38), yBumper + 0.025, zFrontFace + 0.048], [Math.PI / 2, 0, 0], { bayang: false });
      addMesh(g, new THREE.CylinderGeometry(0.036, 0.036, 0.055, 14), '#ffefb8', [s * (wF * 0.38), yBumper + 0.025, zFrontFace + 0.052], [Math.PI / 2, 0, 0], { sinar: true, bayang: false });
    }

    // Lampu rem belakang merah utuh membungkus sudut + lampu mundur putih
    addMesh(g, new THREE.BoxGeometry(0.40, 0.145, 0.09), '#251a1e', [s * (wR * 0.35), yLampuBelakang, zRearFace + 0.015], [0, 0, 0], { bayang: false });
    addMesh(g, new THREE.BoxGeometry(0.35, 0.108, 0.085), '#e53935', [s * (wR * 0.35), yLampuBelakang + 0.008, zRearFace + 0.002], [0, 0, 0], { sinar: true, bayang: false });
    // Sisi samping lampu rem wrap-around
    addMesh(g, new THREE.BoxGeometry(0.06, 0.108, 0.14), '#d8322e', [s * (wR * 0.495), yLampuBelakang + 0.008, zRearFace + 0.055], [0, 0, 0], { sinar: true, bayang: false });
    addMesh(g, new THREE.BoxGeometry(0.12, 0.044, 0.092), '#f5f8fc', [s * (wR * 0.26), yLampuBelakang - 0.026, zRearFace - 0.002], [0, 0, 0], { sinar: true, bayang: false });
    // Reflektor bumper belakang
    addMesh(g, new THREE.BoxGeometry(0.18, 0.035, 0.03), '#d63e38', [s * (wR * 0.36), yBumper + 0.02, zRearFace - 0.062], [0, 0, 0], { bayang: false });
  }
  // Lis krom / LED garnish belakang penghubung antar lampu rem
  if (lampuBelakangSambung) {
    addMesh(g, new THREE.BoxGeometry(wR * 0.46, 0.038, 0.04), '#e4eaf0', [0, yLampuBelakang + 0.02, zRearFace - 0.012], [0, 0, 0], { metal: true, bayang: false });
  }
  // Emblem belakang kecil
  addMesh(g, new THREE.BoxGeometry(0.10, 0.055, 0.03), '#e4eaf0', [0, yLampuBelakang + 0.02, zRearFace - 0.018], [0, 0, 0], { metal: true, bayang: false });

  // Pipa knalpot logam di sudut kanan belakang bawah
  addMesh(g, new THREE.CylinderGeometry(0.038, 0.038, 0.16, 12), '#c2ccd6', [wR * 0.32, yBumper - 0.075, zRearFace - 0.025], [Math.PI / 2, 0, 0], { metal: true, bayang: false });

  // Spion samping aerodinamis bertangkai
  for (const s of [-1, 1]) {
    addMesh(g, new THREE.BoxGeometry(0.11, 0.042, 0.055), '#222830', [s * (lebar * 0.48), ySpion, zSpion], [0, 0, s * 0.25]);
    addMesh(g, new THREE.BoxGeometry(0.16, 0.10, 0.11), warnaBody, [s * (lebar * 0.56), ySpion + 0.03, zSpion - 0.02], [0, s * -0.15, 0]);
    addMesh(g, new THREE.BoxGeometry(0.12, 0.072, 0.02), '#9bb8d0', [s * (lebar * 0.56), ySpion + 0.03, zSpion - 0.072], [0, s * -0.15, 0], { kaca: true, bayang: false });
  }

  // Gagang pintu krom, lis bawah, & garis celah pintu tipis
  for (const s of [-1, 1]) {
    for (const hz of zGagang) {
      addMesh(g, new THREE.BoxGeometry(0.046, 0.036, 0.15), '#e4e9ef', [s * (lebar / 2 + 0.008), yGagang, hz], [0, 0, 0], { metal: true, bayang: false });
    }
    for (const gz of zGarisPintu) {
      addMesh(g, new THREE.BoxGeometry(0.014, 0.44, 0.018), '#1c222a', [s * (lebar / 2 + 0.001), yBumper + 0.32, gz], [0, 0, 0], { bayang: false });
    }
    addMesh(g, new THREE.BoxGeometry(0.026, 0.052, (zFrontFace - zRearFace) * 0.42), '#232932', [s * (lebar / 2 - 0.002), yBumper + 0.06, 0], [0, 0, 0], { bayang: false });
  }
}

export const DAFTAR_MOBIL = {
  // 1. SEDAN KOTA AERODINAMIS (gaya Civic / Vios modern)
  sedanKota: {
    nama: '1. Sedan Kota',
    deskripsi: 'Profil 3-box ramping, kap mesin landai, kabin kaca meruncing aerodinamis, bagasi tegas + lip spoiler',
    warnaDefault: '#2f7a96',
    bangun(warna = '#2f7a96') {
      const g = new THREE.Group();
      const W = 1.66, BEV = 0.065;
      const bodi = buatBodiBawah({
        zBelakang: -1.84, zDepan: 1.84, yBawah: 0.26,
        zRodaBelakang: -1.10, zRodaDepan: 1.12, rBan: 0.30,
        lebar: W, bevel: BEV,
        profilAtas: [
          [1.86, 0.56],
          [1.80, 0.68],
          [1.42, 0.78, 0.88, 0.84], // kap mesin landai halus
          [-1.18, 0.86], // garis pinggang lurus elegan
          [-1.76, 0.81], // dek bagasi sedikit melandai
          [-1.85, 0.64],
        ],
      });
      addMesh(g, bodi, warna);

      pasangKabin(g, {
        zFrontBot: 0.84, zFrontTop: 0.32,
        zRearTop: -0.58, zRearBot: -1.24,
        yBot: 0.84, yTop: 1.33,
        wBot: W / 2 - 0.11, wTop: W / 2 - 0.27,
        warnaBody: warna,
        pilarTengah: [{ t: 0.47, tebal: 0.085, warna: '#1e242c' }],
        tebalPilarA: 0.085, tebalPilarC: 0.16,
      });

      // Lip spoiler sporty tipis di ujung bagasi
      addMesh(g, new THREE.BoxGeometry(W * 0.80, 0.042, 0.13), '#232932', [0, 0.89, -1.78]);

      pasangDetailEksterior(g, {
        lebar: W, zFrontFace: 1.86 + BEV, zRearFace: -1.85 - BEV,
        yBumper: 0.33, yLampuDepan: 0.58, yLampuBelakang: 0.71,
        ySpion: 0.90, zSpion: 0.66,
        yGagang: 0.76, zGagang: [0.18, -0.48],
        zGarisPintu: [-0.08],
        warnaBody: warna, lampuBelakangSambung: true, grilTinggi: 0.18,
      });
      const roda = pasangRodaEmpat(g, {
        xTrack: W / 2 - 0.06, zDepan: 1.12, zBelakang: -1.10,
        yBawah: 0.26, rBan: 0.30, tebal: 0.22, warnaFender: warna, tebalFender: 0.036,
      });
      return { grup: g, roda };
    },
  },

  // 2. MPV KELUARGA INDONESIA (gaya Avanza / Xpander / Innova)
  mpvKeluarga: {
    nama: '2. MPV Keluarga',
    deskripsi: 'Kabin 7-penumpang panjang & lega, moncong aerodinamis, roof rail silver & spoiler belakang',
    warnaDefault: '#e5e1d6',
    bangun(warna = '#e5e1d6') {
      const g = new THREE.Group();
      const W = 1.68, BEV = 0.065;
      const bodi = buatBodiBawah({
        zBelakang: -1.90, zDepan: 1.90, yBawah: 0.28,
        zRodaBelakang: -1.18, zRodaDepan: 1.20, rBan: 0.31,
        lebar: W, bevel: BEV,
        profilAtas: [
          [1.92, 0.62],
          [1.86, 0.76],
          [1.52, 0.88, 1.04, 0.93], // hidung MPV modern
          [-1.86, 0.94], // garis pinggang tinggi lega
          [-1.92, 0.66],
        ],
      });
      addMesh(g, bodi, warna);

      pasangKabin(g, {
        zFrontBot: 1.00, zFrontTop: 0.48,
        zRearTop: -1.56, zRearBot: -1.86,
        yBot: 0.93, yTop: 1.52,
        wBot: W / 2 - 0.10, wTop: W / 2 - 0.24,
        warnaBody: warna,
        pilarTengah: [
          { t: 0.58, tebal: 0.085, warna: '#1e242c' },
          { t: 0.25, tebal: 0.095, warna: '#1e242c' },
        ],
        tebalPilarA: 0.09, tebalPilarC: 0.14,
      });

      // Spoiler atap menyatu rapi + roof rail silver + antena sirip hiu
      addMesh(g, new THREE.BoxGeometry(W - 0.46, 0.062, 0.18), warna, [0, 1.545, -1.66]);
      for (const s of [-1, 1]) {
        addMesh(g, new THREE.BoxGeometry(0.044, 0.052, 1.72), '#9da7b2', [s * (W / 2 - 0.29), 1.60, -0.52], [0, 0, 0], { metal: true, bayang: false });
      }
      addMesh(g, new THREE.BoxGeometry(0.044, 0.075, 0.15), warna, [0, 1.61, -1.26], [0, 0, 0], { bayang: false });

      pasangDetailEksterior(g, {
        lebar: W, zFrontFace: 1.92 + BEV, zRearFace: -1.92 - BEV,
        yBumper: 0.36, yLampuDepan: 0.67, yLampuBelakang: 0.78,
        ySpion: 0.98, zSpion: 0.82,
        yGagang: 0.84, zGagang: [0.34, -0.52],
        zGarisPintu: [-0.08],
        warnaBody: warna, skid: true, lampuBelakangSambung: true, grilTinggi: 0.21,
      });
      const roda = pasangRodaEmpat(g, {
        xTrack: W / 2 - 0.06, zDepan: 1.20, zBelakang: -1.18,
        yBawah: 0.28, rBan: 0.31, tebal: 0.22, warnaFender: '#282e38', tebalFender: 0.040,
      });
      return { grup: g, roda };
    },
  },

  // 3. SUV MODERN TANGGUH (gaya HR-V / Rush / Fortuner)
  suvModern: {
    nama: '3. SUV Modern',
    deskripsi: 'Ground clearance tinggi, cladding fender hitam tegas, skid plate silver, roof rack & ban besar',
    warnaDefault: '#c9563c',
    bangun(warna = '#c9563c') {
      const g = new THREE.Group();
      const W = 1.74, BEV = 0.068;
      const bodi = buatBodiBawah({
        zBelakang: -1.86, zDepan: 1.88, yBawah: 0.35,
        zRodaBelakang: -1.16, zRodaDepan: 1.18, rBan: 0.36,
        lebar: W, bevel: BEV,
        profilAtas: [
          [1.90, 0.72],
          [1.84, 0.90],
          [1.48, 0.99, 0.94, 1.02], // kap mesin SUV gagah
          [-1.82, 1.03],
          [-1.88, 0.70],
        ],
      });
      addMesh(g, bodi, warna);

      // Side-step & cladding bawah gelap khas SUV
      addMesh(g, new THREE.BoxGeometry(W + 0.03, 0.13, 1.50), '#222730', [0, 0.40, 0.01], [0, 0, 0], { bayang: false });

      pasangKabin(g, {
        zFrontBot: 0.90, zFrontTop: 0.42,
        zRearTop: -1.40, zRearBot: -1.80,
        yBot: 1.02, yTop: 1.60,
        wBot: W / 2 - 0.11, wTop: W / 2 - 0.26,
        warnaBody: warna,
        pilarTengah: [
          { t: 0.56, tebal: 0.095, warna: '#1d222b' },
          { t: 0.24, tebal: 0.10, warna: '#1d222b' },
        ],
        tebalPilarA: 0.095, tebalPilarC: 0.18,
      });

      // Roof rack tangguh + palang melintang + spoiler
      for (const s of [-1, 1]) {
        addMesh(g, new THREE.BoxGeometry(0.06, 0.072, 1.64), '#262c35', [s * (W / 2 - 0.29), 1.67, -0.48]);
      }
      for (const rz of [0.10, -0.94]) {
        addMesh(g, new THREE.BoxGeometry(W - 0.58, 0.036, 0.072), '#262c35', [0, 1.70, rz], [0, 0, 0], { bayang: false });
      }
      addMesh(g, new THREE.BoxGeometry(W - 0.50, 0.065, 0.17), warna, [0, 1.625, -1.52]);

      pasangDetailEksterior(g, {
        lebar: W, zFrontFace: 1.90 + BEV, zRearFace: -1.88 - BEV,
        yBumper: 0.42, yLampuDepan: 0.77, yLampuBelakang: 0.87,
        ySpion: 1.07, zSpion: 0.72,
        yGagang: 0.92, zGagang: [0.26, -0.54],
        zGarisPintu: [-0.08],
        warnaBody: warna, skid: true, grilTinggi: 0.24, lampuBelakangSambung: true,
      });
      const roda = pasangRodaEmpat(g, {
        xTrack: W / 2 - 0.05, zDepan: 1.18, zBelakang: -1.16,
        yBawah: 0.35, rBan: 0.36, tebal: 0.25, warnaFender: '#222730', tebalFender: 0.050,
      });
      return { grup: g, roda };
    },
  },

  // 4. HATCHBACK KOMPAK LINCAH (gaya Brio / Jazz / Yaris)
  hatchback: {
    nama: '4. Hatchback Kompak',
    deskripsi: 'Mungil, bulat-dinamis, cocok untuk jalanan & gang padat Indonesia, lengkap dengan spoiler hitam',
    warnaDefault: '#e0a42b',
    bangun(warna = '#e0a42b') {
      const g = new THREE.Group();
      const W = 1.58, BEV = 0.066;
      const bodi = buatBodiBawah({
        zBelakang: -1.48, zDepan: 1.54, yBawah: 0.26,
        zRodaBelakang: -0.96, zRodaDepan: 0.98, rBan: 0.29,
        lebar: W, bevel: BEV,
        profilAtas: [
          [1.57, 0.56],
          [1.51, 0.69],
          [1.22, 0.82, 0.78, 0.87], // kap pendek bulat lincah
          [-1.44, 0.90],
          [-1.50, 0.60],
        ],
      });
      addMesh(g, bodi, warna);

      pasangKabin(g, {
        zFrontBot: 0.74, zFrontTop: 0.24,
        zRearTop: -1.06, zRearBot: -1.44,
        yBot: 0.87, yTop: 1.42,
        wBot: W / 2 - 0.10, wTop: W / 2 - 0.24,
        warnaBody: warna,
        pilarTengah: [{ t: 0.46, tebal: 0.085, warna: '#1e242c' }],
        tebalPilarA: 0.085, tebalPilarC: 0.16,
      });

      // Spoiler sporty hitam menyatu rapi + antena sirip hiu hitam
      addMesh(g, new THREE.BoxGeometry(W - 0.46, 0.062, 0.18), '#232830', [0, 1.445, -1.16]);
      addMesh(g, new THREE.BoxGeometry(0.044, 0.082, 0.14), '#232830', [0, 1.51, -0.80], [0, 0, 0], { bayang: false });

      pasangDetailEksterior(g, {
        lebar: W, zFrontFace: 1.57 + BEV, zRearFace: -1.50 - BEV,
        yBumper: 0.33, yLampuDepan: 0.60, yLampuBelakang: 0.73,
        ySpion: 0.92, zSpion: 0.56,
        yGagang: 0.79, zGagang: [0.16, -0.44],
        zGarisPintu: [-0.14],
        warnaBody: warna, grilTinggi: 0.18,
      });
      const roda = pasangRodaEmpat(g, {
        xTrack: W / 2 - 0.06, zDepan: 0.98, zBelakang: -0.96,
        yBawah: 0.26, rBan: 0.29, tebal: 0.21, warnaFender: warna, tebalFender: 0.036,
      });
      return { grup: g, roda };
    },
  },

  // 5. ANGKOT / MINIBUS KOTA IKONIK INDONESIA (gaya Carry / GranMax)
  angkotKota: {
    nama: '5. Angkot / Minibus Kota',
    deskripsi: 'Ikon jalanan Indonesia: moncong minibus membulat, atap krem dua-nada, strip kuning, & papan trayek menyala',
    warnaDefault: '#2f8599',
    bangun(warna = '#2f8599') {
      const g = new THREE.Group();
      const W = 1.62, BEV = 0.064;
      const bodi = buatBodiBawah({
        zBelakang: -1.80, zDepan: 1.78, yBawah: 0.27,
        zRodaBelakang: -1.12, zRodaDepan: 1.06, rBan: 0.30,
        lebar: W, bevel: BEV,
        profilAtas: [
          [1.81, 0.58],
          [1.80, 0.88],
          [1.76, 0.96, 1.64, 0.99], // moncong cab-over membulat ikonik!
          [-1.76, 0.99],
          [-1.82, 0.60],
        ],
      });
      addMesh(g, bodi, warna);

      const zFrontFace = 1.81 + BEV;
      const zRearFace = -1.82 - BEV;

      // Garis strip kuning khas angkot mengelilingi pinggang bodi (samping, depan, & belakang!)
      for (const s of [-1, 1]) {
        addMesh(g, new THREE.BoxGeometry(0.024, 0.13, 3.52), '#edb63b', [s * (W / 2 + 0.002), 0.78, -0.01], [0, 0, 0], { bayang: false });
      }
      addMesh(g, new THREE.BoxGeometry(W - 0.10, 0.12, 0.03), '#edb63b', [0, 0.82, zFrontFace - 0.005], [0, 0, 0], { bayang: false });
      addMesh(g, new THREE.BoxGeometry(W - 0.10, 0.12, 0.03), '#edb63b', [0, 0.82, zRearFace + 0.005], [0, 0, 0], { bayang: false });

      pasangKabin(g, {
        zFrontBot: 1.66, zFrontTop: 1.36,
        zRearTop: -1.64, zRearBot: -1.78,
        yBot: 0.98, yTop: 1.64,
        wBot: W / 2 - 0.07, wTop: W / 2 - 0.16,
        warnaBody: warna, warnaAtap: '#f3ede0',
        pilarTengah: [
          { t: 0.68, tebal: 0.09, warna },
          { t: 0.34, tebal: 0.09, warna },
        ],
        tebalPilarA: 0.09, tebalPilarC: 0.14,
      });

      // Kotak papan trayek menyala hangat di atas kaca depan
      addMesh(g, new THREE.BoxGeometry(0.76, 0.18, 0.20), '#242a32', [0, 1.78, 1.06]);
      addMesh(g, new THREE.BoxGeometry(0.68, 0.12, 0.04), '#fff1ba', [0, 1.78, 1.165], [0, 0, 0], { sinar: true, bayang: false });
      // Rel pintu geser samping khas angkot
      addMesh(g, new THREE.BoxGeometry(0.03, 0.035, 1.25), '#1e242c', [W / 2 + 0.008, 0.94, -0.58], [0, 0, 0], { bayang: false });

      pasangDetailEksterior(g, {
        lebar: W, zFrontFace, zRearFace,
        yBumper: 0.35, yLampuDepan: 0.61, yLampuBelakang: 0.68,
        ySpion: 1.06, zSpion: 1.54,
        yGagang: 0.88, zGagang: [1.02, -0.08],
        zGarisPintu: [0.58],
        warnaBody: warna, lampuKabut: false, grilTinggi: 0.18,
      });
      const roda = pasangRodaEmpat(g, {
        xTrack: W / 2 - 0.06, zDepan: 1.06, zBelakang: -1.12,
        yBawah: 0.27, rBan: 0.30, tebal: 0.21, warnaFender: '#242a32', tebalFender: 0.038,
      });
      return { grup: g, roda };
    },
  },
};
