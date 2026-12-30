// EFEK & SHADER PROSEDURAL (proyek3):
// Procedural noise (fBM), normal mapping (Sobel tangent-space), roughness + displacement/bump,
// refraction + animated caustics, subsurface scattering (SSS), planar reflection sheen,
// volumetric god-rays, serta path-follower kendaraan mulus tanpa popping.
import * as THREE from './mesin/lib/three.module.js';

// ==================== 1. PROCEDURAL NOISE & FBM ====================
function hash2(ix, iy, seed = 17) {
  let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function noise2D(x, y, periodX = 16, periodY = 16, seed = 17) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % periodX) + periodX) % periodX;
  const x1 = (x0 + 1) % periodX;
  const y0 = ((yi % periodY) + periodY) % periodY;
  const y1 = (y0 + 1) % periodY;
  const a = hash2(x0, y0, seed);
  const b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed);
  const d = hash2(x1, y1, seed);
  return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
}

export function fbm2D(u, v, baseFreq = 8, octaves = 4, seed = 17) {
  let sum = 0, amp = 0.5, norm = 0, freq = baseFreq;
  for (let o = 0; o < octaves; o++) {
    sum += amp * noise2D(u * freq, v * freq, freq, freq, seed + o * 31);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return sum / (norm || 1);
}

// ==================== 2. NORMAL MAP + ROUGHNESS + BUMP/DISPLACEMENT ====================
const _pbrCache = {};

/**
 * Membangkitkan peta Normal (tangent-space Sobel), Roughness, dan Bump/Displacement secara prosedural.
 * Semua tekstur tileable mulus dan di-cache berdasarkan kunci.
 */
export function buatPetaPBR(kunci, {
  ukuran = 128,
  ulangX = 1,
  ulangY = 1,
  kekuatanNormal = 2.6,
  tinggiFn,
  kasarFn,
}) {
  const id = `${kunci}|${ukuran}|${ulangX}|${ulangY}`;
  if (_pbrCache[id]) return _pbrCache[id];

  const W = ukuran, H = ukuran;
  const tinggi = new Float32Array(W * H);
  const kasar = new Float32Array(W * H);

  for (let y = 0; y < H; y++) {
    const v = y / H;
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const idx = y * W + x;
      const hVal = Math.max(0, Math.min(1, tinggiFn(u, v)));
      tinggi[idx] = hVal;
      kasar[idx] = Math.max(0, Math.min(1, kasarFn ? kasarFn(u, v, hVal) : 0.78 - hVal * 0.16));
    }
  }

  const buatKanvas = (fillFn) => {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(W, H);
    fillFn(img.data);
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(ulangX, ulangY);
    tex.anisotropy = 4;
    return tex;
  };

  // Normal map (Sobel tangent-space)
  const normalMap = buatKanvas((d) => {
    const at = (x, y) => tinggi[((y + H) % H) * W + ((x + W) % W)];
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const tl = at(x - 1, y - 1), t = at(x, y - 1), tr = at(x + 1, y - 1);
        const l = at(x - 1, y), r = at(x + 1, y);
        const bl = at(x - 1, y + 1), b = at(x, y + 1), br = at(x + 1, y + 1);
        const dx = (tr + 2 * r + br - tl - 2 * l - bl) * kekuatanNormal;
        const dy = (bl + 2 * b + br - tl - 2 * t - tr) * kekuatanNormal;
        let nx = -dx, ny = -dy, nz = 1.0;
        const inv = 1 / Math.hypot(nx, ny, nz);
        nx *= inv; ny *= inv; nz *= inv;
        const o = (y * W + x) * 4;
        d[o] = Math.round((nx * 0.5 + 0.5) * 255);
        d[o + 1] = Math.round((ny * 0.5 + 0.5) * 255);
        d[o + 2] = Math.round((nz * 0.5 + 0.5) * 255);
        d[o + 3] = 255;
      }
    }
  });

  // Roughness map (grayscale)
  const roughnessMap = buatKanvas((d) => {
    for (let i = 0; i < W * H; i++) {
      const v = Math.round(kasar[i] * 255);
      const o = i * 4;
      d[o] = d[o + 1] = d[o + 2] = v;
      d[o + 3] = 255;
    }
  });

  // Bump / Displacement height map
  const bumpMap = buatKanvas((d) => {
    for (let i = 0; i < W * H; i++) {
      const v = Math.round(tinggi[i] * 255);
      const o = i * 4;
      d[o] = d[o + 1] = d[o + 2] = v;
      d[o + 3] = 255;
    }
  });

  return (_pbrCache[id] = { normalMap, roughnessMap, bumpMap });
}

/** Koleksi peta PBR siap pakai untuk permukaan arsitektur kota & interior. */
let _petaStandar = null;
export function ambilPetaPBRStandar() {
  if (_petaStandar) return _petaStandar;
  _petaStandar = {
    aspal: buatPetaPBR('aspal', {
      ukuran: 128, ulangX: 5, ulangY: 10, kekuatanNormal: 3.1,
      tinggiFn: (u, v) => fbm2D(u, v, 12, 4, 101) * 0.72 + fbm2D(u, v, 32, 2, 199) * 0.28,
      kasarFn: (u, v, h) => {
        // Jalur ban lebih halus sedikit & variasi aspal lembap alami
        const lembap = fbm2D(u, v, 4, 3, 145);
        return 0.58 + h * 0.28 - (lembap > 0.58 ? (lembap - 0.58) * 0.85 : 0);
      },
    }),
    trotoar: buatPetaPBR('trotoar', {
      ukuran: 128, ulangX: 9, ulangY: 3, kekuatanNormal: 3.6,
      tinggiFn: (u, v) => {
        const fx = (u * 4) % 1, fy = (v * 4) % 1;
        const nat = (fx < 0.045 || fx > 0.955 || fy < 0.045 || fy > 0.955) ? 0.12 : 0.82;
        return nat + fbm2D(u, v, 16, 3, 202) * 0.16;
      },
      kasarFn: (u, v, h) => h < 0.3 ? 0.95 : 0.64 + fbm2D(u, v, 8, 2, 219) * 0.22,
    }),
    plester: buatPetaPBR('plester', {
      ukuran: 128, ulangX: 2, ulangY: 2, kekuatanNormal: 2.0,
      tinggiFn: (u, v) => {
        const garis = Math.abs(((v * 12) % 1) - 0.5) > 0.46 ? -0.18 : 0;
        return 0.52 + fbm2D(u, v, 10, 4, 303) * 0.36 + garis;
      },
      kasarFn: (u, v) => 0.76 + fbm2D(u, v, 8, 2, 315) * 0.18,
    }),
    kayu: buatPetaPBR('kayu', {
      ukuran: 128, ulangX: 1, ulangY: 1, kekuatanNormal: 2.5,
      tinggiFn: (u, v) => {
        const fu = (u * 6) % 1;
        const celah = (fu < 0.035 || fu > 0.965) ? 0.1 : 0.65;
        const serat = fbm2D(u * 3.0, v * 0.5, 8, 3, 505) * 0.28;
        return celah + serat;
      },
      kasarFn: (u, v, h) => h < 0.3 ? 0.92 : 0.52 + fbm2D(u, v, 8, 2, 511) * 0.24,
    }),
    keramik: buatPetaPBR('keramik', {
      ukuran: 128, ulangX: 6, ulangY: 6, kekuatanNormal: 2.4,
      tinggiFn: (u, v) => {
        const fx = (u * 4) % 1, fy = (v * 4) % 1;
        const nat = (fx < 0.035 || fx > 0.965 || fy < 0.035 || fy > 0.965) ? 0.15 : 0.88;
        return nat + fbm2D(u, v, 8, 2, 606) * 0.06;
      },
      kasarFn: (u, v, h) => h < 0.3 ? 0.92 : 0.24 + fbm2D(u, v, 6, 2, 616) * 0.12,
    }),
    genteng: buatPetaPBR('genteng', {
      ukuran: 128, ulangX: 3, ulangY: 1, kekuatanNormal: 4.0,
      tinggiFn: (u, v) => {
        const waveX = Math.sin(u * 10 * Math.PI * 2) * 0.26 + 0.5;
        const stepY = ((v * 8) % 1) * 0.35;
        return Math.min(1, waveX * 0.68 + stepY + fbm2D(u, v, 12, 2, 404) * 0.1);
      },
      kasarFn: (u, v) => 0.72 + fbm2D(u, v, 10, 2, 409) * 0.2,
    }),
    rumput: buatPetaPBR('rumput', {
      ukuran: 128, ulangX: 3, ulangY: 12, kekuatanNormal: 3.4,
      tinggiFn: (u, v) => fbm2D(u, v, 16, 4, 808),
      kasarFn: () => 0.88,
    }),
  };
  return _petaStandar;
}

/**
 * Tingkatkan mesh arsitektur hasil `pasang(...)` menjadi material PBR lengkap
 * (normalMap + roughnessMap + bumpMap) dengan tetap mempertahankan tekstur albedo-nya.
 */
export function terapkanPBR(mesh, jenis, opsi = {}) {
  if (!mesh || !mesh.material) return mesh;
  const pbr = ambilPetaPBRStandar()[jenis];
  if (!pbr) return mesh;
  const lama = mesh.material;
  const scaleN = opsi.normalScale ?? 0.65;
  mesh.material = new THREE.MeshStandardMaterial({
    color: opsi.color ?? lama.color ?? 0xffffff,
    map: lama.map || opsi.map || null,
    normalMap: pbr.normalMap,
    normalScale: new THREE.Vector2(scaleN, scaleN),
    roughnessMap: pbr.roughnessMap,
    roughness: opsi.roughness ?? 0.88,
    metalness: opsi.metalness ?? 0.04,
    bumpMap: pbr.bumpMap,
    bumpScale: opsi.bumpScale ?? 0.025,
    ...(opsi.envIntensity !== undefined ? { envMapIntensity: opsi.envIntensity } : {}),
  });
  return mesh;
}

// ==================== 3. SUBSURFACE SCATTERING (SSS) ====================
/**
 * Memberikan kilau Subsurface Scattering (SSS) hangat tembus cahaya pada dedaunan pohon
 * atau kain payung dagang saat terkena cahaya matahari / lampu kota.
 */
export function terapkanSSS(mesh, { warnaSSS = '#98c44a', intensitas = 0.22, kasar = 0.72, duaSisi = false } = {}) {
  if (!mesh || !mesh.material) return mesh;
  const lama = mesh.material;
  mesh.material = new THREE.MeshStandardMaterial({
    color: lama.color ? lama.color.clone() : 0xffffff,
    map: lama.map || null,
    roughness: kasar,
    metalness: 0.0,
    emissive: new THREE.Color(warnaSSS),
    emissiveIntensity: intensitas,
    side: duaSisi ? THREE.DoubleSide : THREE.FrontSide,
  });
  return mesh;
}

// ==================== 4. REFRACTION + CAUSTICS + PLANAR REFLECTION ====================
let _texCaustics = null;
function buatTeksturCaustics() {
  if (_texCaustics) return _texCaustics;
  const W = 256, H = 256;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  const d = img.data;

  // Jaring caustics gelombang interferensi + sel Voronoi lembut (tileable mulus!)
  for (let y = 0; y < H; y++) {
    const v = y / H;
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const a = Math.sin((u * 3 + v * 2) * Math.PI * 2 + fbm2D(u, v, 4, 3, 91) * 4.2);
      const b = Math.sin((u * -2 + v * 4) * Math.PI * 2 + fbm2D(u + 0.3, v + 0.1, 4, 3, 137) * 4.2);
      const c1 = Math.sin((u * 4 + v * -3) * Math.PI * 2 + fbm2D(u + 0.6, v + 0.5, 4, 2, 211) * 3.6);
      // Puncak tajam seperti berkas cahaya refraksi air
      const ridge = 1.0 - Math.min(1.0, Math.abs(a + b * 0.7) * 0.72);
      const ridge2 = 1.0 - Math.min(1.0, Math.abs(b - c1 * 0.65) * 0.78);
      const val = Math.pow(Math.max(0, ridge * 0.65 + ridge2 * 0.55), 3.2);
      const o = (y * W + x) * 4;
      d[o] = Math.min(255, Math.round(val * 235));
      d[o + 1] = Math.min(255, Math.round(val * 248));
      d[o + 2] = Math.min(255, Math.round(val * 255));
      d[o + 3] = Math.min(255, Math.round(val * 240));
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2.2, 2.2);
  return (_texCaustics = t);
}

let _texMaskGenangan = null;
function buatMaskGenangan() {
  if (_texMaskGenangan) return _texMaskGenangan;
  const W = 256, H = 256;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  const d = img.data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const nx = (x / W) * 2 - 1, ny = (y / H) * 2 - 1;
      const dist = Math.hypot(nx, ny);
      const distort = (fbm2D(x / W, y / H, 4, 3, 777) - 0.5) * 0.42;
      const edge = 1.0 - Math.max(0, Math.min(1, (dist + distort - 0.56) / 0.28));
      const a = Math.round(edge * edge * (3 - 2 * edge) * 255);
      const o = (y * W + x) * 4;
      d[o] = d[o + 1] = d[o + 2] = 255;
      d[o + 3] = a;
    }
  }
  ctx.putImageData(img, 0, 0);
  return (_texMaskGenangan = new THREE.CanvasTexture(c));
}

let _texRefleksiLangit = null;
function buatTeksturRefleksiPlanar(mode = 'kota') {
  const k = 'ref_' + mode;
  if (_texRefleksiLangit?.[k]) return _texRefleksiLangit[k];
  _texRefleksiLangit = _texRefleksiLangit || {};
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const lg = g.createLinearGradient(0, 0, 0, 256);
  if (mode === 'interior') {
    lg.addColorStop(0, 'rgba(255,232,196,0.34)');
    lg.addColorStop(0.5, 'rgba(204,224,242,0.18)');
    lg.addColorStop(1, 'rgba(255,220,178,0.28)');
  } else {
    // Pantulan langit + siluet gedung terbalik + pendar lampu jalan hangat!
    lg.addColorStop(0, 'rgba(135,182,226,0.58)');
    lg.addColorStop(0.45, 'rgba(210,224,238,0.42)');
    lg.addColorStop(0.75, 'rgba(255,224,172,0.36)');
    lg.addColorStop(1, 'rgba(92,118,148,0.48)');
  }
  g.fillStyle = lg;
  g.fillRect(0, 0, 256, 256);
  // Kilau vertikal lembut pantulan lampu/jendela di permukaan basah
  if (mode !== 'interior') {
    for (const [rx, rw, col] of [[68, 22, 'rgba(255,234,186,0.42)'], [182, 26, 'rgba(255,212,158,0.36)'], [128, 38, 'rgba(220,238,255,0.26)']]) {
      const rg = g.createRadialGradient(rx, 128, 4, rx, 128, rw * 2.2);
      rg.addColorStop(0, col);
      rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, 256, 256);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return (_texRefleksiLangit[k] = t);
}

/**
 * Memasang genangan air realistis dengan:
 * 1) Tepi aspal basah gelap (roughness drop),
 * 2) Planar reflection langit & pendar lampu,
 * 3) Refraksi tint air bening berkilau,
 * 4) Lapisan caustics animasi yang beriak halus di `gerakCaustics(daftar, T)`.
 */
export function pasangGenanganCaustics(akar, x, z, w = 2.6, d = 1.7, opsi = {}) {
  const g = new THREE.Group();
  g.position.set(x, opsi.y ?? 0.005, z);
  g.rotation.y = opsi.rotY ?? 0;
  akar.add(g);

  const mask = buatMaskGenangan();
  const geo = new THREE.PlaneGeometry(w, d);
  geo.rotateX(-Math.PI / 2);

  // 1. Tepi basah gelap di sekitar genangan
  const matBasah = new THREE.MeshStandardMaterial({
    color: '#20262e',
    alphaMap: mask,
    transparent: true,
    opacity: opsi.opasitasBasah ?? 0.42,
    roughness: 0.16,
    metalness: 0.12,
    depthWrite: false,
  });
  const mBasah = new THREE.Mesh(geo, matBasah);
  mBasah.scale.set(1.16, 1, 1.16);
  g.add(mBasah);

  // 2. Planar reflection + permukaan refraksi air mengilap
  const matRef = new THREE.MeshPhysicalMaterial({
    color: opsi.warnaAir ?? '#9ec5df',
    map: buatTeksturRefleksiPlanar(opsi.mode || 'kota'),
    alphaMap: mask,
    transparent: true,
    opacity: opsi.opasitasRef ?? 0.62,
    roughness: 0.05,
    metalness: 0.18,
    ior: 1.333,
    reflectivity: 0.92,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    depthWrite: false,
  });
  const mRef = new THREE.Mesh(geo, matRef);
  mRef.position.y = 0.002;
  g.add(mRef);

  // 3. Jaring caustics refraksi animasi (2 lapisan berlawanan arah agar berkilau alami!)
  const texC1 = buatTeksturCaustics().clone();
  texC1.needsUpdate = true;
  texC1.repeat.set(Math.max(1.2, w * 0.75), Math.max(1.2, d * 0.75));
  const matCaustic = new THREE.MeshBasicMaterial({
    color: opsi.warnaCaustics ?? '#fff4d6',
    map: texC1,
    alphaMap: mask,
    transparent: true,
    opacity: opsi.opasitasCaustics ?? 0.36,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mCaustic = new THREE.Mesh(geo, matCaustic);
  mCaustic.position.y = 0.004;
  g.add(mCaustic);

  return { grup: g, texCaustic: texC1, mRef, mCaustic, kec: opsi.kec ?? 0.14 };
}

export function gerakCaustics(daftar, T) {
  if (!daftar) return;
  for (let i = 0; i < daftar.length; i++) {
    const c = daftar[i];
    if (!c?.texCaustic) continue;
    c.texCaustic.offset.x = (T * c.kec + i * 0.19) % 1;
    c.texCaustic.offset.y = (Math.sin(T * 0.85 + i) * 0.12 + T * c.kec * 0.65) % 1;
  }
}

/**
 * Refleksi planar halus untuk lantai keramik interior (memantulkan jendela & lampu meja).
 */
export function pasangRefleksiLantai(akar, x, z, w, d, opasitas = 0.22) {
  const geo = new THREE.PlaneGeometry(w, d);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    map: buatTeksturRefleksiPlanar('interior'),
    transparent: true,
    opacity: opasitas,
    roughness: 0.08,
    metalness: 0.14,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
    depthWrite: false,
  });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, 0.004, z);
  akar.add(m);
  return m;
}

/**
 * Kaca jendela transparan ber-refraksi lembut (IOR 1.48) + kilau permukaan fisik.
 */
export function bahanKacaRefraksi(warna = '#d6eef8', opasitas = 0.20) {
  return new THREE.MeshPhysicalMaterial({
    color: warna,
    transparent: true,
    opacity: opasitas,
    roughness: 0.06,
    metalness: 0.05,
    ior: 1.48,
    reflectivity: 0.88,
    clearcoat: 0.85,
    depthWrite: false,
  });
}

// ==================== 5. VOLUMETRIC FOG & GOD-RAYS ====================
let _texSinar = null;
function buatTeksturSinarVolumetrik() {
  if (_texSinar) return _texSinar;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const g = c.getContext('2d');
  // Sapuan sinar lembut memudar di semua tepi (nol garis keras!)
  const img = g.createImageData(256, 512);
  const d = img.data;
  for (let y = 0; y < 512; y++) {
    const v = y / 512; // 0 = atas (sumber cahaya), 1 = bawah (memudar)
    const fadeV = Math.sin(Math.min(1, v * 1.15) * Math.PI) * Math.pow(1 - v, 0.85);
    for (let x = 0; x < 256; x++) {
      const u = x / 256;
      const distX = Math.abs(u - 0.5) * 2;
      const fadeX = Math.pow(Math.max(0, 1 - distX), 2.1);
      // Garis-garis berkas cahaya tipis di dalam sinar
      const rays = 0.72 + 0.28 * Math.sin(u * Math.PI * 7) * Math.sin(u * Math.PI * 3 + 0.6);
      const a = Math.max(0, Math.min(1, fadeV * fadeX * rays));
      const o = (y * 256 + x) * 4;
      d[o] = 255; d[o + 1] = 246; d[o + 2] = 224;
      d[o + 3] = Math.round(a * 255);
    }
  }
  g.putImageData(img, 0, 0);
  return (_texSinar = new THREE.CanvasTexture(c));
}

/**
 * Memasang berkas sinar volumetrik (god-rays) lembut yang menyatu dengan kabut atmosfer 3D.
 */
export function pasangSinarVolumetrik(akar, pos, {
  lebar = 3.2,
  tinggi = 9.5,
  warna = '#ffe4b5',
  opasitas = 0.14,
  miringZ = -0.32,
  miringX = 0.12,
  rotY = 0,
} = {}) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.rotation.set(miringX, rotY, miringZ);
  akar.add(g);

  const tex = buatTeksturSinarVolumetrik();
  const mat = new THREE.MeshBasicMaterial({
    color: warna,
    map: tex,
    transparent: true,
    opacity: opasitas,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const geo = new THREE.PlaneGeometry(lebar, tinggi);
  const p1 = new THREE.Mesh(geo, mat);
  const p2 = new THREE.Mesh(geo, mat);
  p2.rotation.y = Math.PI * 0.35; // silang lembut agar tetap bervolume dari sudut serong
  g.add(p1, p2);
  return { grup: g, mat, opasitasDasar: opasitas, rotDasarZ: miringZ };
}

export function gerakSinarVolumetrik(daftar, T) {
  if (!daftar) return;
  for (let i = 0; i < daftar.length; i++) {
    const s = daftar[i];
    if (!s?.mat) continue;
    s.mat.opacity = s.opasitasDasar * (0.86 + 0.14 * Math.sin(T * 0.9 + i * 1.4));
    s.grup.rotation.z = s.rotDasarZ + Math.sin(T * 0.55 + i) * 0.018;
  }
}

// ==================== 6. PATH-FOLLOWER KENDARAAN MULUS (ANTI-POPPING!) ====================
/**
 * Membuat jalur kendaraan kontinu (lurus -> tikungan lengkung 90° -> lurus) yang
 * awal & akhirnya sepenuhnya di luar layar atau hilang dalam kabut cakrawala.
 * Mengembalikan { panjang, titikPada(s) -> { x, z, rotY } }.
 */
export function buatJalurKendaraan(titikKontrol) {
  // Bangun polyline halus dengan corner rounding (fillet busur lingkaran) di setiap belokan
  const pts = [];
  for (let i = 0; i < titikKontrol.length; i++) {
    const cur = titikKontrol[i];
    if (i === 0 || i === titikKontrol.length - 1 || !cur.r) {
      pts.push([cur.x, cur.z]);
    } else {
      const prev = titikKontrol[i - 1], next = titikKontrol[i + 1];
      const v1x = prev.x - cur.x, v1z = prev.z - cur.z;
      const v2x = next.x - cur.x, v2z = next.z - cur.z;
      const l1 = Math.hypot(v1x, v1z), l2 = Math.hypot(v2x, v2z);
      const r = Math.min(cur.r, l1 * 0.45, l2 * 0.45);
      const pStart = [cur.x + (v1x / l1) * r, cur.z + (v1z / l1) * r];
      const pEnd = [cur.x + (v2x / l2) * r, cur.z + (v2z / l2) * r];
      const seg = 14;
      for (let k = 0; k <= seg; k++) {
        const u = k / seg, mu = 1 - u;
        // Kurva Bezier kuadratik lembut di sudut belokan
        const qx = mu * mu * pStart[0] + 2 * mu * u * cur.x + u * u * pEnd[0];
        const qz = mu * mu * pStart[1] + 2 * mu * u * cur.z + u * u * pEnd[1];
        pts.push([qx, qz]);
      }
    }
  }

  const jarak = [0];
  for (let i = 1; i < pts.length; i++) {
    jarak.push(jarak[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const panjang = jarak[jarak.length - 1] || 1;

  function titikPada(sRaw) {
    const s = ((sRaw % panjang) + panjang) % panjang;
    let lo = 0, hi = jarak.length - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (jarak[mid] <= s) lo = mid; else hi = mid;
    }
    const segLen = Math.max(1e-6, jarak[hi] - jarak[lo]);
    const u = (s - jarak[lo]) / segLen;
    const x = pts[lo][0] + (pts[hi][0] - pts[lo][0]) * u;
    const z = pts[lo][1] + (pts[hi][1] - pts[lo][1]) * u;
    const dx = pts[hi][0] - pts[lo][0];
    const dz = pts[hi][1] - pts[lo][1];
    return { x, z, rotY: Math.atan2(dx, dz) };
  }

  return { panjang, titikPada };
}
