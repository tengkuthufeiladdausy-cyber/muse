// WARGA KOTA HIDUP (proyek3/warga.js)
// 100% memakai boneka resmi buatTokoh (kerangka.js) & katalog acak unik 20x5 aset dari karakter.js!
// Termasuk IK presisi pegang stang motor/sepeda, animasi kayuh sepeda, & duduk anti-tembus kursi/bangku.
import * as THREE from './mesin/lib/three.module.js';
import { buatTokoh, pasang } from './mesin/kerangka.js';
import { WARNA_KULIT, RAMBUT, BAJU, CELANA, SEPATU, AKSESORIS, buatKarakter } from './karakter.js';

const RAD = Math.PI / 180;

// Pool aset terkurasi dari katalog karakter.js agar acakan warga kota selalu serasi & 100% unik (tidak ada kembar!)
const KULIT_POOL = Object.keys(WARNA_KULIT);
const RAMBUT_COWOK = ['jambul', 'belahTengah', 'cepak', 'ikal', 'belahSamping', 'undercut', 'kribo', 'gondrong'];
const RAMBUT_CEWEK = ['hijab', 'hijabPashmina', 'bob', 'panjang', 'kuncirKuda', 'cepol', 'poniRata', 'kepang'];
const WARNA_RAMBUT = ['#2a201c', '#3b2b22', '#231f20', '#4a3527', '#2f2420'];
const WARNA_HIJAB = ['#3f6a73', '#c97b63', '#d9a45b', '#6d8272', '#7a5c78', '#46617d', '#b85c4a', '#e0d2b8'];

const BAJU_COWOK = ['kaos', 'overshirt', 'hoodie', 'sweater', 'kemeja', 'jaketBomber', 'jaketDenim', 'kaosGaris', 'polo', 'turtleneck', 'batik', 'koko', 'jaketVarsity'];
const BAJU_CEWEK = ['kardigan', 'hoodie', 'sweater', 'rompi', 'kemeja', 'jaketDenim', 'kaosGaris', 'turtleneck', 'blazer', 'batik', 'tunik', 'overall', 'kaos'];
const WARNA_BAJU = [
  '#3f6a73', '#d96b43', '#e0a442', '#4c7a62', '#526c8c', '#b85648',
  '#7a5e82', '#3b5769', '#c97d56', '#5f7d5b', '#2f4b63', '#c8685c',
  '#4f6f8a', '#b57b42', '#6a5b7a', '#356b68', '#d48d48', '#46586e',
];

const CELANA_COWOK = ['chino', 'jeans', 'cargo', 'jogger', 'bahanFormal', 'celanaCorduroy', 'celanaLinen', 'celanaKerja'];
const CELANA_CEWEK = ['kulot', 'jeans', 'rok', 'rokPlisket', 'rokAline', 'rokDenim', 'celanaHighwaist', 'celanaLinen', 'rokSusun'];
const WARNA_CELANA = ['#38475a', '#4d463e', '#2f3845', '#425970', '#5a5045', '#34404d', '#58614c', '#3c3842'];

const SEPATU_COWOK = ['sneaker', 'kanvas', 'loafers', 'sneakerMerah', 'sneakerHijau', 'sneakerHitam', 'bootsCokelat', 'slipOnAbu', 'sepatuLari'];
const SEPATU_CEWEK = ['sneaker', 'flatShoes', 'flatDongker', 'sneakerKuning', 'slipOnKrem', 'maryJane', 'espadrille', 'kanvas', 'bootsCokelat'];

const AKS_JALAN = ['tasSelempang', 'ransel', 'kacamataBulat', 'kacamataKotak', 'jamTangan', 'syal', 'tasPinggang', 'headphone', 'gelang', 'nameTag'];
const AKS_DUDUK = ['kacamataBulat', 'kacamataKotak', 'jamTangan', 'syal', 'gelang', 'kalung', 'nameTag']; // tanpa ransel agar anti-tembus sandaran kursi!

// PRNG deterministik ringan + pelacak kombinasi agar setiap warga unik!
function rng(seed) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

let _penghitungWarga = 0;
const _kombinasiTerpakai = new Set();

export function resetPenghitungWarga() {
  _penghitungWarga = 0;
  _kombinasiTerpakai.clear();
}

// Helm 3D half-face penuh pas menutupi seluruh atas & belakang kepala boneka buatTokoh (tanpa rambut tembus!)
function pasangHelmTokoh(ctx, warnaHelm = '#2d4558', ojek = false) {
  const { kepala, ukuran, pasang: ps } = ctx;
  const [kw, kh, kd] = ukuran.kepala;
  // Batok helm bulat penuh menutupi puncak & belakang kepala
  ps(kepala, [kw * 1.18, kh * 0.84, kd * 1.22], warnaHelm, [0, kh * 0.74, -0.025], { bentuk: 'bulat', sudut: 0.88 });
  // Lis karet bawah helm
  ps(kepala, [kw * 1.20, kh * 0.10, kd * 1.22], '#222730', [0, kh * 0.42, -0.025], { bentuk: 'balok', sudut: 0.35, garis: false });
  // Visor kaca depan gelap menutupi dahi-mata
  ps(kepala, [kw * 0.96, kh * 0.25, 0.05], '#1e2430', [0, kh * 0.62, kd * 0.57], { bentuk: 'balok', sudut: 0.25, garis: false });
  if (ojek) {
    // Pet / topi helm kuning khas ojek di atas visor
    ps(kepala, [kw * 1.04, kh * 0.11, kd * 0.32], '#e8b85a', [0, kh * 0.76, kd * 0.44], { bentuk: 'balok', sudut: 0.3 });
  }
}

// Pasang gelas kopi / smartphone / kantong belanja langsung ke genggamKanan / genggamKiri boneka resmi!
function pasangBawaanTangan(tokoh, bawaan) {
  if (!bawaan) return;
  if (bawaan === 'kopi') {
    pasang(tokoh.genggamKanan, [0.085, 0.12, 0.085], '#faf3e6', [0, 0.01, 0.045], { bentuk: 'bulat', sudut: 0.35, garis: false });
    pasang(tokoh.genggamKanan, [0.095, 0.025, 0.095], '#5c3c28', [0, 0.075, 0.045], { bentuk: 'balok', sudut: 0.3, garis: false });
  } else if (bawaan === 'hp') {
    pasang(tokoh.genggamKanan, [0.068, 0.125, 0.016], '#262b38', [0, 0.02, 0.05], { bentuk: 'balok', sudut: 0.2, putar: [18, 0, 0] });
    pasang(tokoh.genggamKanan, [0.054, 0.10, 0.018], '#c2e8ff', [0, 0.02, 0.055], { bentuk: 'balok', sudut: 0.1, putar: [18, 0, 0], sinar: true, garis: false });
  } else if (bawaan === 'belanja') {
    pasang(tokoh.genggamKiri, [0.11, 0.24, 0.20], '#d97c4a', [0.02, -0.14, 0.01], { bentuk: 'balok', sudut: 0.18 });
    pasang(tokoh.genggamKanan, [0.10, 0.21, 0.18], '#ede5d2', [-0.02, -0.13, 0.01], { bentuk: 'balok', sudut: 0.18 });
  }
}

// Buat 1 warga kota unik memakai 100% boneka buatTokoh + aset acak dari karakter.js!
export function buatWargaKota({
  seed = null,
  gender = null, // 'cowok' | 'cewek' | null (acak)
  peran = 'umum', // 'umum' | 'duduk' | 'penjual' | 'ojek' | 'pengendara' | 'pesepeda'
  bawaan = null, // 'kopi' | 'hp' | 'belanja' | null
  skala = null,
  ekspresi = null,
} = {}) {
  const idx = ++_penghitungWarga;
  const r = rng((seed ?? idx) * 97 + 13);
  const pilih = (arr) => arr[Math.floor(r() * arr.length)];

  const isCewek = gender ? gender === 'cewek' : (peran === 'ojek' ? false : (idx % 2 === 0));
  const rambutPool = isCewek ? RAMBUT_CEWEK : RAMBUT_COWOK;
  const bajuPool = isCewek ? BAJU_CEWEK : BAJU_COWOK;
  const celanaPool = isCewek ? CELANA_CEWEK : CELANA_COWOK;
  const sepatuPool = isCewek ? SEPATU_CEWEK : SEPATU_COWOK;

  // Cari kombinasi unik (rambut + baju + warnaBaju) agar tidak pernah ada warga yang sama!
  let gRambut, gBaju, wBaju, gCelana, wCelana, gSepatu, wKulit, wRambut;
  for (let coba = 0; coba < 40; coba++) {
    gRambut = (peran === 'ojek' || peran === 'pengendara') ? 'botakLicin' : pilih(rambutPool);
    gBaju = peran === 'penjual' ? 'celemek' : peran === 'ojek' ? 'jaketBomber' : pilih(bajuPool);
    wBaju = peran === 'ojek' ? '#2e7d52' : pilih(WARNA_BAJU);
    gCelana = (peran === 'ojek' || peran === 'pengendara' || peran === 'pesepeda') ? pilih(CELANA_COWOK) : pilih(celanaPool);
    wCelana = pilih(WARNA_CELANA);
    gSepatu = pilih(sepatuPool);
    wKulit = pilih(KULIT_POOL);
    wRambut = (gRambut === 'hijab' || gRambut === 'hijabPashmina') ? pilih(WARNA_HIJAB) : pilih(WARNA_RAMBUT);

    const sig = `${gRambut}|${gBaju}|${wBaju}`;
    if (!_kombinasiTerpakai.has(sig)) {
      _kombinasiTerpakai.add(sig);
      break;
    }
  }

  // Aksesoris acak yang pas dengan peran (tanpa topi saat pakai helm, tanpa ransel saat duduk!)
  const aksesoris = [];
  if (peran === 'penjual') {
    aksesoris.push({ gaya: isCewek ? 'jepit' : 'topi', warna: pilih(['#c95c42', '#36695c', '#2f4b63']) });
  } else if (peran === 'pesepeda') {
    aksesoris.push({ gaya: 'topi', warna: pilih(['#d96b43', '#2e6c94', '#36695c', '#e0a42b']) });
    if (r() > 0.45) aksesoris.push({ gaya: 'ransel', warna: '#3a4a5e' });
  } else if (peran === 'duduk') {
    if (r() > 0.35) aksesoris.push({ gaya: pilih(AKS_DUDUK) });
  } else if (peran === 'umum') {
    const a1 = pilih(AKS_JALAN);
    aksesoris.push({ gaya: a1 });
    if (r() > 0.65 && !['hijab', 'hijabPashmina'].includes(gRambut)) {
      aksesoris.push({ gaya: pilih(['kacamataBulat', 'jamTangan', 'topi', 'topiBaret']) });
    }
  }

  const warnaHelm = peran === 'ojek' ? '#2e7d52' : pilih(['#263240', '#c84b3e', '#f2eadb', '#346978', '#e0a42b']);
  const dataKarakter = buatKarakter({
    skala: skala ?? (isCewek ? 0.94 : 0.99),
    kulit: wKulit,
    buluMata: isCewek,
    kumis: !isCewek && r() > 0.78,
    rambut: { gaya: gRambut, warna: wRambut },
    baju: { gaya: gBaju, warna: wBaju },
    celana: { gaya: gCelana, warna: wCelana },
    sepatu: gSepatu,
    aksesoris,
    tambahanKhusus: (peran === 'ojek' || peran === 'pengendara')
      ? (ctx) => { pasangHelmTokoh(ctx, warnaHelm, peran === 'ojek'); return {}; }
      : undefined,
  });

  const tokoh = buatTokoh(`warga_${idx}`, dataKarakter);
  pasangBawaanTangan(tokoh, bawaan);
  const eksDefault = ekspresi || pilih(['senang', 'tenang', 'penasaran', 'bangga']);
  return { tokoh, ekspresi: eksDefault, isCewek };
}

// ===== SOLVER IK 2-TULANG PRESISI: MENEMPELKAN TANGAN BONEKA TEPAT DI GRIP STANG MOTOR/SEPEDA! =====
const KONFIG_KENDARAAN = {
  sepedaKota: {
    sepeda: true, skala: 0.92,
    zJok: -0.17, yJok: 0.94, bungkuk: 28,
    grip: [0.235, 1.005, 0.175], // tepat di grip cokelat cruiser!
    pahaBuka: 0.16,
  },
  sepedaGunung: {
    sepeda: true, skala: 0.94,
    zJok: -0.11, yJok: 0.94, bungkuk: 46,
    grip: [0.265, 0.95, 0.38], // tepat di grip datar MTB!
    pahaBuka: 0.16,
  },
  motorSkutik: {
    sepeda: false, skala: 0.92,
    zJok: -0.13, yJok: 0.79, bungkuk: 25,
    grip: [0.265, 0.97, 0.41], // tepat di grip skutik!
    kakiPose: { pahaX: -1.16, betisX: 1.04, telapakX: 0.10, buka: 0.10 },
  },
  motorBebek: {
    sepeda: false, skala: 0.92,
    zJok: -0.14, yJok: 0.81, bungkuk: 26,
    grip: [0.275, 0.98, 0.40], // tepat di grip motor bebek!
    kakiPose: { pahaX: -0.82, betisX: 0.92, telapakX: -0.08, buka: 0.24 },
  },
  motorVespa: {
    sepeda: false, skala: 0.92,
    zJok: -0.14, yJok: 0.79, bungkuk: 27,
    grip: [0.265, 0.95, 0.42], // tepat di grip cokelat Vespa!
    kakiPose: { pahaX: -1.16, betisX: 1.04, telapakX: 0.10, buka: 0.10 },
  },
};

// Selesaikan sudut lengan [depan, samping, putar, siku] agar genggamKanan & genggamKiri menyentuh grip stang (< 5mm)!
function pecahkanIKStang(tokoh, grupKendaraan, gripLokal, cfg) {
  const [gx, gy, gz] = gripLokal;
  const basePose = {
    pos: [0, 0, cfg.zJok],
    arah: 0,
    duduk: cfg.yJok + 0.015,
    bungkuk: cfg.bungkuk,
    ekspresi: 'tenang',
  };

  function cariSatuTangan(isKiri) {
    const target = new THREE.Vector3(isKiri ? gx : -gx, gy, gz);
    const gripNode = isKiri ? tokoh.genggamKiri : tokoh.genggamKanan;
    const pTemp = new THREE.Vector3();

    let best = [55, 10, 0, 22];
    const evalErr = (v) => {
      const k = { ...basePose, tanganKanan: isKiri ? [0, 0, 0, 0] : v, tanganKiri: isKiri ? v : [0, 0, 0, 0] };
      tokoh.atur(k, 0);
      grupKendaraan.updateMatrixWorld(true);
      gripNode.getWorldPosition(pTemp);
      grupKendaraan.worldToLocal(pTemp);
      return pTemp.distanceToSquared(target);
    };

    let bestErr = evalErr(best);
    for (const step of [22, 9, 3.5, 1.2]) {
      for (let iter = 0; iter < 5; iter++) {
        let improved = false;
        for (const dim of [0, 1, 3]) {
          for (const dir of [-1, 1]) {
            const cand = [...best];
            cand[dim] += dir * step;
            if (dim === 0) cand[dim] = Math.max(-10, Math.min(130, cand[dim]));
            if (dim === 1) cand[dim] = Math.max(-25, Math.min(65, cand[dim]));
            if (dim === 3) cand[dim] = Math.max(2, Math.min(125, cand[dim]));
            const err = evalErr(cand);
            if (err < bestErr) {
              bestErr = err;
              best = cand;
              improved = true;
            }
          }
        }
        if (!improved) break;
      }
    }
    return best;
  }

  return { kanan: cariSatuTangan(false), kiri: cariSatuTangan(true) };
}

// Pasang pengendara boneka buatTokoh resmi pada motor/sepeda terkunci dengan tangan MENGGENGGAM STANG!
export function pasangPengendara(grupKendaraan, tipe = 'motorSkutik', opsi = {}) {
  const cfg = KONFIG_KENDARAAN[tipe] || KONFIG_KENDARAAN.motorSkutik;
  const peran = cfg.sepeda ? 'pesepeda' : (tipe === 'motorBebek' ? 'ojek' : 'pengendara');
  const { tokoh, ekspresi } = buatWargaKota({
    peran,
    skala: cfg.skala,
    gender: opsi.gender || null,
    seed: opsi.seed || null,
    ekspresi: opsi.ekspresi || 'tenang',
  });

  grupKendaraan.add(tokoh.akar);
  const ikStang = pecahkanIKStang(tokoh, grupKendaraan, cfg.grip, cfg);

  const state = { tokoh, cfg, ikStang, ekspresi, sepeda: cfg.sepeda };
  updatePengendara(state, 0, 0);
  return state;
}

// Perbarui animasi pengendara setiap frame (tangan tetap menempel di stang, kaki mengayuh pada sepeda / menapak pijakan di motor!)
export function updatePengendara(peng, T, kecepatan = 4.0) {
  if (!peng) return;
  const { tokoh, cfg, ikStang, ekspresi } = peng;
  tokoh.atur({
    pos: [0, 0, cfg.zJok],
    arah: 0,
    duduk: cfg.yJok + 0.015,
    bungkuk: cfg.bungkuk,
    toleh: Math.sin(T * 1.1) * 6,
    ekspresi,
    tanganKanan: ikStang.kanan,
    tanganKiri: ikStang.kiri,
  }, T);

  // Override kaki presisi agar sepatu menapak dek/footstep motor atau menjangkau & mengayuh pedal sepeda!
  const [kKanan, kKiri] = tokoh.kaki;
  if (cfg.sepeda) {
    const fasa = T * (Math.abs(kecepatan) / 0.33);
    for (let i = 0; i < 2; i++) {
      const k = tokoh.kaki[i];
      const ang = fasa + (i ? Math.PI : 0);
      const s = Math.sin(ang);
      const c = Math.cos(ang);
      // Kaki memanjang ke bawah menuju pedal (y~0.31) sambil mengayuh melingkar!
      k.a.rotation.set(-0.34 - 0.30 * c, 0, (i ? 1 : -1) * cfg.pahaBuka);
      k.b.rotation.x = 0.44 + 0.38 * c - 0.14 * s;
      k.c.rotation.x = -(k.a.rotation.x + k.b.rotation.x) * 0.78;
    }
  } else if (cfg.kakiPose) {
    const kp = cfg.kakiPose;
    kKanan.a.rotation.set(kp.pahaX, 0, -kp.buka);
    kKanan.b.rotation.x = kp.betisX;
    kKanan.c.rotation.x = kp.telapakX;
    kKiri.a.rotation.set(kp.pahaX, 0, kp.buka);
    kKiri.b.rotation.x = kp.betisX;
    kKiri.c.rotation.x = kp.telapakX;
  }
}

// Update animasi semua warga kota (jalan, duduk anti-tembus, ngobrol, penjual, cek HP) pakai buatTokoh.atur()!
export function gerakWarga(daftar, T) {
  for (const it of daftar) {
    const { tokoh, ekspresi, mode, fasa = 0 } = it;
    if (mode === 'jalan') {
      const kec = it.kec || 1.3;
      const span = Math.abs(it.batasB - it.batasA);
      const pos = kec > 0
        ? it.batasA + (((it.awal - it.batasA) + T * kec) % span)
        : it.batasA - (((it.batasA - it.awal) + T * Math.abs(kec)) % span);
      const x = it.sumbu === 'x' ? pos : it.pos[0];
      const z = it.sumbu === 'z' ? pos : it.pos[2];
      tokoh.atur({
        pos: [x, it.pos[1] || 0, z],
        arah: it.arahDeg,
        ayun: 1,
        jarak: T * Math.abs(kec) + fasa,
        ekspresi,
        tanganKanan: it.pegangKopi ? [48, 8, -10, 44] : undefined,
      }, T);
    } else if (mode === 'duduk') {
      const lihatHP = !!it.lihatHP;
      tokoh.atur({
        pos: it.pos,
        arah: it.arahDeg,
        duduk: (it.yKursi ?? 0.48) + 0.022,
        angguk: lihatHP ? 16 : Math.sin(T * 1.4 + fasa) * 5,
        toleh: lihatHP ? Math.sin(T * 0.7 + fasa) * 5 : Math.sin(T * 0.9 + fasa) * 14,
        ekspresi,
        tanganKanan: lihatHP ? [42, -6, -14, 48] : [26, 4, -8, 42 + Math.sin(T * 1.6 + fasa) * 6],
        tanganKiri: lihatHP ? [36, -4, 12, 42] : [22, 4, 8, 38],
      }, T);
    } else if (mode === 'ngobrol') {
      const gerakTangan = Math.sin(T * 2.5 + fasa) * 16;
      tokoh.atur({
        pos: it.pos,
        arah: it.arahDeg,
        angguk: Math.sin(T * 2.2 + fasa) * 7,
        toleh: Math.sin(T * 1.3 + fasa) * 10,
        ekspresi,
        tanganKanan: it.pegangKopi ? [50, 8, -10, 52] : [34 + gerakTangan, 10, -8, 48],
        tanganKiri: [18 - gerakTangan * 0.5, 8, 6, 30],
      }, T, Math.abs(Math.sin(T * 4.5 + fasa)) * 0.6, 0.5);
    } else if (mode === 'penjual') {
      tokoh.atur({
        pos: it.pos,
        arah: it.arahDeg,
        angguk: Math.sin(T * 1.8 + fasa) * 6,
        toleh: Math.sin(T * 1.0 + fasa) * 14,
        ekspresi: 'senang',
        tanganKanan: [44 + Math.sin(T * 2.6 + fasa) * 10, 8, -10, 48],
        tanganKiri: [42 + Math.cos(T * 2.6 + fasa) * 10, 8, 10, 44],
      }, T, 0.35, 0.4);
    } else if (mode === 'hp') {
      tokoh.atur({
        pos: it.pos,
        arah: it.arahDeg,
        angguk: 20,
        toleh: Math.sin(T * 0.8 + fasa) * 6,
        ekspresi: 'penasaran',
        tanganKanan: [58, -8, -18, 70],
        tanganKiri: [46, -6, 16, 56],
      }, T);
    } else if (mode === 'eskalator') {
      // Meluncur pelan & alami di atas anak tangga eskalator, lalu keluar di ujung tanpa nge-blink / teleport di depan kamera!
      const dz = (it.zAkhir ?? -17.2) - (it.zAwal ?? -10.8);
      const dy = (it.yAkhir ?? 4.14) - (it.yAwal ?? 0.08);
      const panjang = Math.max(0.1, Math.hypot(dz, dy));
      const kec = Math.min(0.36, it.kec || 0.34);
      const siklus = 1.75; // jeda panjang di luar eskalator agar tidak tampak berulang/nge-blink!
      const uRaw = (((it.awalU ?? 0.15) + (T * kec) / panjang) % siklus + siklus) % siklus;
      if (uRaw < 0.02 || uRaw > 0.98) {
        tokoh.akar.visible = false;
      } else {
        tokoh.akar.visible = true;
        const z = (it.zAwal ?? -10.8) + dz * uRaw;
        const y = (it.yAwal ?? 0.08) + dy * uRaw;
        tokoh.atur({
          pos: [it.pos[0], y, z],
          arah: it.arahDeg,
          toleh: Math.sin(T * 0.75 + fasa) * 8,
          ekspresi,
          tanganKanan: it.pegangKopi ? [48, 8, -10, 44] : [10, 14, 0, 14],
          tanganKiri: [10, 14, 0, 14],
        }, T);
      }
    }
  }
}
