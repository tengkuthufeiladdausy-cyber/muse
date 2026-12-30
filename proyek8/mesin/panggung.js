// PANGGUNG: kamera, cahaya, subtitle, lembar contoh, dan pemutar. Tidak perlu dibaca atau diubah untuk membuat cerita.
import * as THREE from './lib/three.module.js';
import { GAYA } from '../gaya.js';
import { KARAKTER } from '../karakter.js';
import { DUNIA, CAHAYA } from '../dunia.js';
import { CERITA } from '../cerita.js';
import { ALAT, buatTokoh, kurangGaya } from './kerangka.js';
import { halus } from './gerak.js';

const kurang = kurangGaya(); if (kurang.length) throw new Error('Gaya belum lengkap. Isi dulu di gaya.js:\n- ' + kurang.join('\n- '));
if (!Object.keys(KARAKTER).length) throw new Error('Gaya sudah siap. Berikutnya: buat SATU karakter template di karakter.js.');
const CEPAT = location.search.includes('cepat'), NO_AA = location.search.includes('noaa'), [W0, H0] = GAYA.ukuran, W = CEPAT ? Math.round(W0 / 2) : W0, H = CEPAT ? Math.round(H0 / 2) : H0, FPS = CEPAT ? 15 : 30, kanvas = document.getElementById('c'), x = kanvas.getContext('2d'); kanvas.width = W; kanvas.height = H;
const R = new THREE.WebGLRenderer({ antialias: !GAYA.piksel && !CEPAT && !NO_AA, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.shadowMap.enabled = GAYA.bahan !== 'datar'; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace;
const dunia = new THREE.Scene(), kam = new THREE.PerspectiveCamera(35, W / H, 0.05, 220), langit = new THREE.HemisphereLight(), surya = new THREE.DirectionalLight(), rim = new THREE.DirectionalLight(), titik = new THREE.PointLight('#ffffff', 0, 12, 1.15);
surya.castShadow = true; surya.shadow.mapSize.set(CEPAT ? 512 : 1024, CEPAT ? 512 : 1024); Object.assign(surya.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 65 }); surya.shadow.bias = -0.00035; surya.shadow.normalBias = 0.035; surya.shadow.radius = 4.2; dunia.add(langit, surya, surya.target, rim, rim.target, titik);
const NETRAL = { langit: ['#d9d9d9', '#f2f2f2'], sekitar: ['#ffffff', '#b8b8b8', 1.9], surya: ['#ffffff', 1.5, [2.5, 6, 6]], awanLangit: 'polos' };
const _latar = {};
function latarLangit(C) {
  const [a, b] = C.langit, mode = C.awanLangit || 'cerah', k = a + '|' + b + '|' + mode;
  if (!_latar[k]) {
    const q = document.createElement('canvas'); q.width = 512; q.height = 512;
    const g = q.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 512);
    l.addColorStop(0, a); l.addColorStop(0.55, b); l.addColorStop(1, C.kabut?.[0] || b);
    g.fillStyle = l; g.fillRect(0, 0, 512, 512);
    if (mode !== 'polos') {
      // Pembantu sapuan awan lembut (radial gradient bertepi halus, TANPA lingkaran keras/flat!)
      const puff = (cx, cy, rx, ry, cIn, cMid, cOut) => {
        g.save();
        g.translate(cx, cy);
        g.scale(1, ry / rx);
        const rg = g.createRadialGradient(0, -rx * 0.14, rx * 0.08, 0, 0, rx);
        rg.addColorStop(0, cIn);
        rg.addColorStop(0.52, cMid);
        rg.addColorStop(1, cOut);
        g.fillStyle = rg;
        g.beginPath(); g.arc(0, 0, rx, 0, Math.PI * 2); g.fill();
        g.restore();
      };
      // Kilau matahari / bulan lembut
      if (mode === 'cerah' || mode === 'senja') {
        const sx = mode === 'senja' ? 345 : 395, sy = mode === 'senja' ? 235 : 120;
        puff(sx, sy, mode === 'senja' ? 230 : 185, mode === 'senja' ? 175 : 150,
          mode === 'senja' ? 'rgba(255,232,175,0.62)' : 'rgba(255,253,240,0.45)',
          mode === 'senja' ? 'rgba(255,186,122,0.22)' : 'rgba(255,248,225,0.12)',
          'rgba(255,240,210,0)');
      }
      if (mode === 'malam') {
        puff(390, 105, 115, 115, 'rgba(245,242,220,0.42)', 'rgba(170,195,235,0.12)', 'rgba(0,0,0,0)');
        let s = 918273;
        const rn = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
        for (let i = 0; i < 75; i++) {
          g.fillStyle = `rgba(255,250,230,${0.22 + rn() * 0.65})`;
          const rr = 0.7 + rn() * 1.5;
          g.beginPath(); g.arc(rn() * 512, rn() * 265, rr, 0, Math.PI * 2); g.fill();
        }
      }
      // Awan kumulus lembut bervolume (lapisan bayangan bawah -> badan -> puncak terang -> sapuan sirus halus)
      const pal = {
        cerah: {
          top: ['rgba(255,255,255,0.72)', 'rgba(250,253,255,0.34)', 'rgba(255,255,255,0)'],
          bot: ['rgba(182,208,232,0.42)', 'rgba(188,212,235,0.16)', 'rgba(195,218,240,0)'],
          wisp: ['rgba(255,255,255,0.30)', 'rgba(255,255,255,0.10)', 'rgba(255,255,255,0)'],
        },
        senja: {
          top: ['rgba(255,232,196,0.68)', 'rgba(255,204,158,0.30)', 'rgba(255,190,145,0)'],
          bot: ['rgba(168,118,128,0.38)', 'rgba(175,124,132,0.15)', 'rgba(180,128,136,0)'],
          wisp: ['rgba(255,222,182,0.34)', 'rgba(255,195,152,0.12)', 'rgba(255,190,148,0)'],
        },
        mendung: {
          top: ['rgba(186,198,212,0.48)', 'rgba(165,178,194,0.22)', 'rgba(155,168,184,0)'],
          bot: ['rgba(94,108,124,0.44)', 'rgba(102,116,132,0.18)', 'rgba(108,122,138,0)'],
          wisp: ['rgba(175,188,202,0.24)', 'rgba(150,164,178,0.08)', 'rgba(145,160,175,0)'],
        },
        malam: {
          top: ['rgba(86,106,140,0.28)', 'rgba(66,84,116,0.12)', 'rgba(52,68,98,0)'],
          bot: ['rgba(30,42,66,0.32)', 'rgba(30,42,66,0.12)', 'rgba(30,42,66,0)'],
          wisp: ['rgba(96,118,154,0.18)', 'rgba(72,92,126,0.06)', 'rgba(58,76,108,0)'],
        },
      }[mode];
      if (pal) {
        // Sapuan awan sirus tipis tinggi
        for (const [wx, wy, wrx, wry] of [[120, 72, 130, 16], [365, 88, 145, 18], [240, 155, 160, 15]]) {
          puff(wx, wy, wrx, wry, ...pal.wisp);
        }
        // Gugusan awan lembut bervolume
        const bank = [
          [78, 142, 1.05], [255, 122, 1.25], [430, 152, 0.98],
          [165, 224, 0.88], [358, 218, 0.94],
        ];
        for (const [cx, cy, sc] of bank) {
          // Alas bayangan awan lembut
          puff(cx, cy + 16 * sc, 74 * sc, 24 * sc, ...pal.bot);
          puff(cx - 28 * sc, cy + 12 * sc, 46 * sc, 20 * sc, ...pal.bot);
          puff(cx + 32 * sc, cy + 13 * sc, 48 * sc, 20 * sc, ...pal.bot);
          // Volume puncak awan terang lembut
          puff(cx - 34 * sc, cy + 2 * sc, 42 * sc, 28 * sc, ...pal.top);
          puff(cx - 6 * sc, cy - 12 * sc, 54 * sc, 38 * sc, ...pal.top);
          puff(cx + 26 * sc, cy - 4 * sc, 46 * sc, 32 * sc, ...pal.top);
          puff(cx + 50 * sc, cy + 6 * sc, 34 * sc, 22 * sc, ...pal.top);
        }
      }
      // Kabut cakrawala lembut menyatu mulus dengan kabut 3D
      const hz = g.createLinearGradient(0, 260, 0, 512);
      hz.addColorStop(0, 'rgba(255,255,255,0)');
      hz.addColorStop(1, C.kabut ? C.kabut[0] : b);
      g.fillStyle = hz; g.fillRect(0, 260, 512, 252);
    }
    _latar[k] = new THREE.CanvasTexture(q);
    _latar[k].colorSpace = THREE.SRGBColorSpace;
  }
  return _latar[k];
}
let _bloomKuat = 0.34, _bloomAmbang = 0.78;
const _bCanA = document.createElement('canvas'), _bCtxA = _bCanA.getContext('2d', { willReadFrequently: true });
const _bCanB = document.createElement('canvas'), _bCtxB = _bCanB.getContext('2d');
function terangi(C, lihat, tt) {
  dunia.background = latarLangit(C);
  dunia.fog = C.kabutExp ? new THREE.FogExp2(C.kabutExp[0], C.kabutExp[1]) : (C.kabut ? new THREE.Fog(C.kabut[0], C.kabut[1], C.kabut[2]) : null);
  const mode = C.awanLangit || 'cerah';
  R.toneMappingExposure = C.eksposur ?? (mode === 'malam' ? 1.12 : mode === 'senja' ? 1.06 : 1.04);
  _bloomKuat = C.bloom ?? (mode === 'malam' ? 0.62 : mode === 'senja' ? 0.46 : mode === 'polos' ? 0.0 : 0.32);
  _bloomAmbang = C.bloomAmbang ?? (mode === 'malam' ? 0.64 : mode === 'senja' ? 0.74 : 0.80);
  langit.color.set(C.sekitar[0]); langit.groundColor.set(C.sekitar[1]); langit.intensity = C.sekitar[2];
  surya.color.set(C.surya[0]); surya.intensity = C.surya[1]; surya.target.position.set(lihat[0], 0, lihat[2]); surya.position.set(lihat[0] + C.surya[2][0], C.surya[2][1], lihat[2] + C.surya[2][2]);
  const rC = C.rim || ['#fff5e4', 0.38, [-4.5, 4.2, -5.5]];
  rim.color.set(rC[0]); rim.intensity = rC[1]; rim.target.position.set(lihat[0], 1, lihat[2]); rim.position.set(lihat[0] + rC[2][0], rC[2][1], lihat[2] + rC[2][2]);
  if (C.titik) { titik.color.set(C.titik[0]); titik.intensity = C.titik[1]; titik.position.set(...(tt || C.titik[2])); } else titik.intensity = 0;
}
// Salin hasil WebGL ke kanvas 2D (tahan bug blank-hitam GPU headless Linux ANGLE/EGL!)
let _salinMode = 0; // 0=uji, 1=drawImage langsung, 2=gl.readPixels, 3=offscreen WebGLRenderTarget
const _glCan = document.createElement('canvas'), _glCtx = _glCan.getContext('2d');
let _glBuf = null, _glImg = null, _rt = null;
const _srgbLut = new Uint8Array(256);
for (let i = 0; i < 256; i++) { const v = i / 255; _srgbLut[i] = Math.min(255, Math.round((v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055) * 255)); }
function _adaPiksel(arr) {
  const step = Math.max(4, Math.floor(arr.length / 4 / 240)) * 4;
  for (let i = 0; i < arr.length; i += step) if ((arr[i] | arr[i + 1] | arr[i + 2]) > 8) return true;
  return false;
}
function _tulisGlBuf(x2, X, Y, w, h, n, m, toSrgb = false) {
  if (_glCan.width !== n || _glCan.height !== m) { _glCan.width = n; _glCan.height = m; _glImg = _glCtx.createImageData(n, m); }
  const dst = _glImg.data, row = n * 4;
  if (!toSrgb) {
    for (let y = 0; y < m; y++) dst.set(_glBuf.subarray((m - 1 - y) * row, (m - y) * row), y * row);
  } else {
    for (let y = 0; y < m; y++) {
      let s0 = (m - 1 - y) * row, d0 = y * row;
      for (let k = 0; k < row; k += 4) {
        dst[d0 + k] = _srgbLut[_glBuf[s0 + k]];
        dst[d0 + k + 1] = _srgbLut[_glBuf[s0 + k + 1]];
        dst[d0 + k + 2] = _srgbLut[_glBuf[s0 + k + 2]];
        dst[d0 + k + 3] = 255;
      }
    }
  }
  _glCtx.putImageData(_glImg, 0, 0);
  x2.drawImage(_glCan, X, Y, w, h);
}
function _renderKeRT(n, m) {
  if (!_rt || _rt.width !== n || _rt.height !== m) { _rt?.dispose(); _rt = new THREE.WebGLRenderTarget(n, m, { type: THREE.UnsignedByteType, depthBuffer: true }); }
  if (!_glBuf || _glBuf.length !== n * m * 4) _glBuf = new Uint8Array(n * m * 4);
  R.setRenderTarget(_rt);
  R.render(dunia, kam);
  R.readRenderTargetPixels(_rt, 0, 0, n, m, _glBuf);
  R.setRenderTarget(null);
}
function potret(x2, X, Y, w, h) {
  const n = GAYA.piksel ? Math.max(24, Math.round(GAYA.piksel * w / W)) : w, m = Math.round(n * h / w);
  if (R.domElement.width !== n || R.domElement.height !== m) { R.setPixelRatio(1); R.setSize(n, m, false); }
  kam.aspect = w / h; kam.updateProjectionMatrix();
  x2.imageSmoothingEnabled = !GAYA.piksel;
  if (_salinMode === 3) {
    _renderKeRT(n, m);
    _tulisGlBuf(x2, X, Y, w, h, n, m, true);
  } else {
    R.render(dunia, kam);
    if (_salinMode === 2) {
      const gl = R.getContext();
      if (!_glBuf || _glBuf.length !== n * m * 4) _glBuf = new Uint8Array(n * m * 4);
      gl.readPixels(0, 0, n, m, gl.RGBA, gl.UNSIGNED_BYTE, _glBuf);
      _tulisGlBuf(x2, X, Y, w, h, n, m, false);
    } else {
      x2.drawImage(R.domElement, X, Y, w, h);
      if (_salinMode === 0 && w >= 64 && h >= 64) {
        if (_adaPiksel(x2.getImageData(X, Y, w, h).data)) {
          _salinMode = 1;
        } else {
          // Tier 2: cek apakah gl.readPixels default framebuffer punya gambar GPU
          const gl = R.getContext();
          gl.finish();
          if (!_glBuf || _glBuf.length !== n * m * 4) _glBuf = new Uint8Array(n * m * 4);
          gl.readPixels(0, 0, n, m, gl.RGBA, gl.UNSIGNED_BYTE, _glBuf);
          if (_adaPiksel(_glBuf)) {
            _salinMode = 2;
            _tulisGlBuf(x2, X, Y, w, h, n, m, false);
          } else {
            // Tier 3: default framebuffer EGL kosong -> render via offscreen WebGLRenderTarget!
            _renderKeRT(n, m);
            if (_adaPiksel(_glBuf)) {
              _salinMode = 3;
              _tulisGlBuf(x2, X, Y, w, h, n, m, true);
            }
          }
        }
      }
    }
  }
  // Emissive Bloom pasca-render lembut (bright-pass soft-knee + dual-radius blur screen blend)
  if (_bloomKuat > 0.01 && !GAYA.piksel && w >= 160) {
    const bw = Math.max(48, Math.round(w / 6)), bh = Math.max(48, Math.round(h / 6));
    if (_bCanA.width !== bw || _bCanA.height !== bh) { _bCanA.width = _bCanB.width = bw; _bCanA.height = _bCanB.height = bh; }
    _bCtxA.clearRect(0, 0, bw, bh);
    _bCtxA.drawImage(_salinMode >= 2 ? _glCan : R.domElement, 0, 0, bw, bh);
    const img = _bCtxA.getImageData(0, 0, bw, bh), d = img.data, thr = _bloomAmbang * 255, inv = 1 / Math.max(1, 255 - thr);
    for (let i = 0; i < d.length; i += 4) {
      const luma = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      if (luma <= thr) { d[i] = d[i + 1] = d[i + 2] = 0; }
      else {
        const k = Math.min(1, (luma - thr) * inv);
        const s = k * k;
        d[i] = Math.round(d[i] * s);
        d[i + 1] = Math.round(d[i + 1] * s);
        d[i + 2] = Math.round(d[i + 2] * s);
      }
    }
    _bCtxA.putImageData(img, 0, 0);
    _bCtxB.clearRect(0, 0, bw, bh);
    _bCtxB.filter = 'blur(4px)';
    _bCtxB.drawImage(_bCanA, 0, 0);
    _bCtxB.filter = 'blur(9px)';
    _bCtxB.globalAlpha = 0.65;
    _bCtxB.drawImage(_bCanA, 0, 0);
    _bCtxB.globalAlpha = 1;
    _bCtxB.filter = 'none';
    x2.save();
    x2.beginPath(); x2.rect(X, Y, w, h); x2.clip();
    x2.globalCompositeOperation = 'screen';
    x2.globalAlpha = _bloomKuat;
    x2.drawImage(_bCanB, X, Y, w, h);
    x2.restore();
  }
  x2.imageSmoothingEnabled = true;
}
const TOKOH = {}, SET = {}; for (const [n, o] of Object.entries(KARAKTER)) { TOKOH[n] = buatTokoh(n, o); TOKOH[n].akar.visible = false; dunia.add(TOKOH[n].akar); }
for (const [n, o] of Object.entries(DUNIA)) { const akar = new THREE.Group(), bagian = o.bangun({ ...ALAT, akar, tokoh: TOKOH }) || {}; akar.visible = false; dunia.add(akar); SET[n] = { ...o, akar, bagian }; }
const cahaya = (n, di) => { if (!CAHAYA[n]) throw new Error(`${di}: cahaya "${n}" tidak ada di dunia.js. Pilihan: ${Object.keys(CAHAYA).join(', ')}`); return CAHAYA[n]; };
const kanvasBaru = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); q.fillStyle = '#ececec'; q.fillRect(0, 0, w, h); q.fillStyle = '#222'; q.font = '700 15px Arial'; return [c, q]; };
const sembunyi = () => { for (const t of Object.values(TOKOH)) t.akar.visible = false; for (const s of Object.values(SET)) s.akar.visible = false; };

/** Satu gambar ringkas: 4 sisi, jalan, duduk, dan semua ekspresi. */
function lembarKarakter(nama) {
  const n = nama || Object.keys(TOKOH)[0], T = TOKOH[n]; if (!T) throw new Error(`Karakter "${n}" tidak ada`); const cw = 200, ch = 300, eh = 200, e = GAYA.ekspresi, br = Math.ceil(e.length / 6), [c, q] = kanvasBaru(cw * 6, ch + br * eh); sembunyi(); terangi(NETRAL, [0, 0, 0]);
  const lantai = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshLambertMaterial({ color: '#dddddd' })); lantai.rotation.x = -Math.PI / 2; lantai.receiveShadow = true; dunia.add(lantai); const kursi = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1, 0.5), new THREE.MeshLambertMaterial({ color: '#bdbdbd' })); kursi.visible = false; dunia.add(kursi);
  const a = (T.tinggi + T.hias) * 0.56, jr = (T.tinggi + T.hias) * 1.95; kam.fov = 38;
  [['depan', { arah: 0 }], ['serong', { arah: 35 }], ['samping', { arah: 90 }], ['belakang', { arah: 180 }], ['jalan', { arah: 60, ayun: 1, jarak: T.tinggi * 0.16 }], ['duduk', { arah: 35, duduk: true, tanganKanan: 'depan', tanganKiri: 'depan' }]].forEach(([l, k], i) => { kursi.visible = !!k.duduk; if (k.duduk) { kursi.scale.y = T.dudukan; kursi.position.set(-0.12, T.dudukan / 2, -0.17); kursi.rotation.y = 0.61; } kam.position.set(0, a, jr); kam.lookAt(0, a * 0.93, 0); T.atur(k, 1); potret(q, i * cw, 0, cw, ch); q.fillText(l, i * cw + 8, ch - 8); }); kursi.visible = false;
  const kh = GAYA.tubuh.kepala[1] * (KARAKTER[n].skala || 1), ky = T.tinggi - kh / 2 + T.hias / 2; e.forEach((l, i) => { kam.position.set(0, ky, (kh + T.hias) * 2.9); kam.lookAt(0, ky, 0); T.atur({ arah: 12, ekspresi: l }, 1); potret(q, i % 6 * cw, ch + Math.floor(i / 6) * eh, cw, eh); q.strokeStyle = '#ffffff'; q.lineWidth = 4; q.strokeText(l, i % 6 * cw + 8, ch + Math.floor(i / 6) * eh + eh - 8); q.fillText(l, i % 6 * cw + 8, ch + Math.floor(i / 6) * eh + eh - 8); }); dunia.remove(lantai, kursi); return c.toDataURL('image/jpeg', 0.9);
}
/** Satu gambar per dunia: lebar, sedang, serong, untuk setiap cahaya. */
function lembarDunia(nama) {
  const n = nama || Object.keys(SET)[0], S = SET[n]; if (!S) throw new Error('Belum ada dunia. Buat SATU dunia di dunia.js.'); const l = S.cahaya || Object.keys(CAHAYA), w = W >= H ? 420 : 300, h = Math.round(w * H / W), [c, q] = kanvasBaru(w * 3, h * l.length), T = TOKOH.feil || Object.values(TOKOH)[0], K = S.kamera, b = S.berdiri || [0, 0, 0]; sembunyi(); S.akar.visible = true;
  l.forEach((cn, j) => { terangi(cahaya(cn, `Dunia "${n}"`), K.lihat); S.gerak?.(1, 1); T.atur({ pos: b, arah: 10 }, 1); kam.fov = K.fov || 40; const m = [b[0], b[1] + T.tinggi * 0.72, b[2]], dekat = K.dari.map((v, i) => m[i] + (v - m[i]) * 0.5), v = [K.dari[0] - m[0], K.dari[2] - m[2]], u = 0.45, sr = [m[0] + (v[0] * Math.cos(u) + v[1] * Math.sin(u)) * 0.72, K.dari[1], m[2] + (-v[0] * Math.sin(u) + v[1] * Math.cos(u)) * 0.72];
    [['lebar', K.dari, K.lihat], ['sedang', dekat, m], ['serong', sr, m]].forEach(([t, d, a], i) => { kam.position.set(...d); kam.lookAt(...a); potret(q, i * w, j * h, w, h); q.fillStyle = '#fff'; q.strokeStyle = '#000'; q.lineWidth = 3; q.strokeText(`${n}, ${cn}, ${t}`, i * w + 8, j * h + 20); q.fillText(`${n}, ${cn}, ${t}`, i * w + 8, j * h + 20); }); }); return c.toDataURL('image/jpeg', 0.9);
}

// ---------- waktu cerita ----------
let data = {}; try { const r = await fetch('/suara/durasi.json'); if (r.ok) data = await r.json(); } catch { /* belum ada suara */ }
let t0 = 0, nd = 0; const SHOT = (CERITA.shot || []).map((s, i) => { let akhir = 0; const dialog = (s.dialog || []).map((d, j) => { nd++; const file = d.suara || `${String(nd).padStart(2, '0')}_${d.siapa}`, a = data[file], mulai = d.mulai ?? (j ? akhir + (d.jeda ?? 0.35) : d.jeda ?? 0.4); akhir = mulai + (a?.detik || d.lama || 0.4 + d.teks.length * 0.07); return { ...d, mulai, akhir, file, ada: a?.nama || null }; }), dur = Math.max(s.dur || 0, akhir ? akhir + (s.sisa ?? 0.6) : 0), q = { ...s, no: i + 1, mulai: t0, dialog, dur: Math.round(dur * FPS) / FPS }; t0 += q.dur; return q; });
const TOTAL = Math.round(t0 * FPS);
function belumSiap() { const k = [], a = CERITA.asli || {}; if (!Object.keys(SET).length) k.push('belum ada dunia di dunia.js'); for (const n of ['aturan', 'masalah', 'inti', 'dariPengalaman']) if (!a[n] || a[n].trim().length < 8) k.push(`cerita.js: asli.${n} belum diisi`); if (!SHOT.length) k.push('cerita.js: belum ada shot'); return k; }

// ---------- subtitle ----------
function potong(teks) { const hasil = []; let k = []; for (const w of teks.split(/\s+/)) { k.push(w); if (k.join(' ').length >= 24 || (/[.,!?…]$/.test(w) && k.join(' ').length >= 9)) { hasil.push(k.join(' ')); k = []; } } if (k.length) { const s = k.join(' '); if (hasil.length && s.length < 6) hasil[hasil.length - 1] += ' ' + s; else hasil.push(s); } return hasil; }
function subtitle(d, t, posisi) {
  const G = GAYA.teks, bagian = potong(d.teks), n = bagian.reduce((a, b) => a + b.length, 0); let a = d.mulai, isi = bagian[bagian.length - 1]; for (const b of bagian) { const z = a + (d.akhir - d.mulai) * b.length / n; if (t < z) { isi = b; break; } a = z; } if (G.kapital) isi = isi.toUpperCase();
  let px = (G.ukuran ? G.ukuran * (W / W0) : W * 0.068); const maks = W * 0.82, font = () => { x.font = `${G.tebal || 800} ${px}px ${G.huruf || 'Arial'}, sans-serif`; }; font(); const baris = []; let b = ''; for (const w of isi.split(' ')) { if (b && x.measureText(b + ' ' + w).width > maks) { baris.push(b); b = w; } else b = b ? b + ' ' + w : w; } baris.push(b); const lb = Math.max(...baris.map((q) => x.measureText(q).width)); if (lb > maks) { px *= maks / lb; font(); }
  x.save(); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.globalAlpha = 0.3 + 0.7 * Math.min(1, (t - a) / 0.12); const y0 = H * (posisi ?? G.posisi ?? 0.72); baris.forEach((q, i) => { const y = y0 + (i - (baris.length - 1) / 2) * px * 1.18; if (G.tepi) { x.lineWidth = px * (G.tebalTepi ?? 0.26); x.strokeStyle = G.tepi; x.strokeText(q, W / 2, y); } x.fillStyle = CERITA.warnaTeks?.[d.siapa] || G.warna || '#ffffff'; x.fillText(q, W / 2, y); }); x.restore();
}
const campur = (a, b, k) => a.map((v, i) => v + ((b || a)[i] - v) * k);
/** Kamera sinematik. Mendukung gerak: maju, mundur, kiri, kanan, naik, orbitKiri, orbitKanan, rendahNaik, turunDekat, dollyCepat, sampingKiri, sampingKanan, diam + napas, getar, miring, sudutAkhir. */
function kameraPada(S, t) {
  const K = S.kamera, k = halus(t, 0, S.dur), v = K.fov || 35;
  const napasAmp = K.napas === false ? 0 : (typeof K.napas === 'number' ? K.napas : 0.014);
  const nx = napasAmp ? Math.sin(t * 1.35 + S.no) * napasAmp : 0;
  const ny = napasAmp ? Math.cos(t * 1.05 + S.no * 1.7) * napasAmp * 0.75 : 0;
  const gAmp = typeof K.getar === 'function' ? K.getar(t) : (K.getar || 0);
  const gx = gAmp ? Math.sin(t * 53.1) * gAmp : 0;
  const gy = gAmp ? Math.cos(t * 67.7) * gAmp * 0.85 : 0;
  const miring = (typeof K.miring === 'function' ? K.miring(t) : (K.miring || 0)) * Math.PI / 180;
  if (!K.fokus) {
    const d0 = campur(K.dari, K.dariAkhir, k), l0 = campur(K.lihat, K.lihatAkhir, k);
    return { dari: [d0[0] + nx + gx, d0[1] + ny + gy, d0[2]], lihat: [l0[0] + gx * 0.5, l0[1] + gy * 0.5, l0[2]], fov: v + ((K.fovAkhir ?? v) - v) * k, miring };
  }
  const a = S.tokoh ? S.tokoh(K.ikut ? t : (K.saat ?? S.dur * 0.6), S.dialog) : {}, f = K.fokus.map((n) => { const q = a[n], T = TOKOH[n]; if (!q || !T) throw new Error(`Shot ${S.no}: kamera fokus ke "${n}", tapi tokoh itu tidak ada di shot ini`); const p = q.pos || [0, 0, 0], tg = q.duduk !== undefined && q.duduk !== false ? T.tinggi - T.dudukan + (q.duduk === true ? 0 : q.duduk - T.dudukan) : 0; return { p, T, atas: p[1] + T.tinggi - (tg ? T.pinggul - T.dudukan - (q.duduk === true ? 0 : q.duduk - T.dudukan) - T.tebalKaki / 2 : 0) }; });
  const porsi = { lebar: 1.32, badan: 0.98, dada: 0.72, wajah: 0.48 }[K.bidang || 'badan']; if (!porsi) throw new Error(`Shot ${S.no}: bidang "${K.bidang}" tidak ada. Pilihan: lebar, badan, dada, wajah`);
  const orbitDeg = { orbitKiri: -14 * (k - 0.5), orbitKanan: 14 * (k - 0.5) }[K.gerak] || 0;
  const sdDeg = K.sudutAkhir !== undefined ? (K.sudut || 0) + (K.sudutAkhir - (K.sudut || 0)) * k : (K.sudut || 0) + orbitDeg;
  const sd = sdDeg * Math.PI / 180, kn = [Math.cos(sd), -Math.sin(sd)], pr = f.map((q) => q.p[0] * kn[0] + q.p[2] * kn[1]), sb = (T) => K.bidang === 'wajah' ? GAYA.tubuh.kepala[0] * T.skala * 0.72 : T.lebar * (K.bidang === 'dada' ? 0.46 : 0.56), kiri = Math.min(...f.map((q, i) => pr[i] - sb(q.T))), kanan = Math.max(...f.map((q, i) => pr[i] + sb(q.T))), besar = Math.max(...f.map((q) => q.T.tinggi)), tan = Math.tan(v * Math.PI / 360);
  let hv = Math.max((besar + Math.max(...f.map((q) => q.T.hias))) * porsi, (kanan - kiri) * 1.06 * H / W);
  hv *= { maju: 1.1 - 0.1 * k, mundur: 1 + 0.13 * k, dollyCepat: 1.18 - 0.22 * k, rendahNaik: 1.08 - 0.08 * k, turunDekat: 1.14 - 0.14 * k }[K.gerak] || 1;
  const jr = hv / 2 / tan;
  const geser = ((kiri + kanan) / 2 - pr.reduce((x, y) => x + y, 0) / f.length) + ({ kiri: 0.06 - 0.12 * k, kanan: -0.06 + 0.12 * k, sampingKiri: 0.14 - 0.28 * k, sampingKanan: -0.14 + 0.28 * k }[K.gerak] || 0) * hv;
  const cx = f.reduce((x, q) => x + q.p[0], 0) / f.length + kn[0] * geser, cz = f.reduce((x, q) => x + q.p[2], 0) / f.length + kn[1] * geser, atas = Math.max(...f.map((q) => q.atas)), hias = Math.max(...f.map((q) => q.T.hias)), dasar = Math.min(...f.map((q) => q.p[1]));
  const kepala = GAYA.tubuh.kepala[1] * besar / (Math.max(...f.map((q) => q.T.tinggi / q.T.skala))), muka = atas - kepala * 0.5 + hias * 0.5;
  const ly = Math.max(muka - (W >= H ? 0.1 : 0.14) * hv, Math.min(dasar + hv * 0.36, muka)) + (K.gerak === 'naik' ? (0.08 - 0.08 * k) * -hv : 0);
  const tinggiBase = K.gerak === 'rendahNaik' ? -0.18 + 0.22 * k : K.gerak === 'turunDekat' ? 0.22 - 0.16 * k : (K.tinggi ?? 0.06);
  return { dari: [cx + Math.sin(sd) * jr + nx + gx, Math.max(0.28, ly + tinggiBase * jr + ny + gy), cz + Math.cos(sd) * jr], lihat: [cx + gx * 0.4, ly + gy * 0.4, cz], fov: v, miring };
}
function gambarSplit(S, T, t, polos, tanpaRender) {
  const sp = S.split, h2 = Math.floor(H / 2);
  const panel = [[sp.atas, 0, h2], [sp.bawah, h2, H - h2]];
  for (const [P, yOff, hP] of panel) {
    const D = SET[P.dunia];
    if (!D) throw new Error(`Shot ${S.no} (split): dunia "${P.dunia}" tidak ada.`);
    sembunyi(); D.akar.visible = true; D.gerak?.(T, t, S);
    const subS = { ...S, kamera: P.kamera, tokoh: P.tokoh };
    const { dari, lihat, fov, miring } = kameraPada(subS, t);
    kam.position.set(...dari); kam.lookAt(...lihat); if (miring) kam.rotation.z += miring; kam.fov = fov;
    terangi(cahaya(P.cahaya || (D.cahaya || Object.keys(CAHAYA))[0], `Shot ${S.no}`), lihat, P.titik);
    const ada = P.tokoh ? P.tokoh(t, S.dialog) : {};
    for (const [n, q] of Object.entries(ada)) {
      if (!TOKOH[n]) throw new Error(`Shot ${S.no}: tokoh "${n}" belum ada di karakter.js`);
      const d = S.dialog.find((e) => e.siapa === n && t >= e.mulai && t < e.akhir - 0.05);
      TOKOH[n].atur(q, T, d ? 0.5 + 0.5 * Math.sin((t - d.mulai) * 21) * Math.sin((t - d.mulai) * 7.3 + 1) : 0, d ? halus(t, d.mulai, d.mulai + 0.25) * (1 - halus(t, d.akhir - 0.35, d.akhir - 0.05)) : 0);
    }
    P.gerak?.(t, { dunia: D.bagian, tokoh: TOKOH, dialog: S.dialog });
    if (!tanpaRender) potret(x, 0, yOff, W, hP);
  }
  if (tanpaRender) { kam.aspect = W / H; kam.updateProjectionMatrix(); return; }
  // Overlay HUD Video Call Split-Screen yang elegan & tidak menabrak subtitle
  const sc = W / 1080;
  x.save();
  // Efek aura doa hangat lembut saat mode === 'doa'
  if (sp.mode === 'doa') {
    const gr = x.createRadialGradient(W / 2, H / 2, W * 0.15, W / 2, H / 2, H * 0.62);
    gr.addColorStop(0, 'rgba(255, 232, 175, 0.04)');
    gr.addColorStop(1, 'rgba(255, 214, 130, 0.18)');
    x.fillStyle = gr;
    x.fillRect(0, 0, W, H);
  }
  // Garis pemisah horizontal tengah bergaya kaca gelap
  x.fillStyle = '#141720';
  x.fillRect(0, h2 - Math.round(4 * sc), W, Math.round(8 * sc));
  x.fillStyle = 'rgba(255,255,255,0.22)';
  x.fillRect(0, h2 - Math.round(4 * sc), W, Math.max(1, Math.round(1.5 * sc)));
  x.fillRect(0, h2 + Math.round(3 * sc), W, Math.max(1, Math.round(1.5 * sc)));

  const pill = (px, py, pw, ph, teks, dotCol = null) => {
    const r = ph / 2;
    x.fillStyle = 'rgba(14, 18, 28, 0.72)';
    x.beginPath();
    x.roundRect(px, py, pw, ph, r);
    x.fill();
    x.strokeStyle = 'rgba(255,255,255,0.18)';
    x.lineWidth = Math.max(1, 2 * sc);
    x.stroke();
    let tx = px + 18 * sc;
    if (dotCol) {
      x.fillStyle = dotCol;
      x.beginPath();
      x.arc(px + 22 * sc, py + ph / 2, 7 * sc, 0, Math.PI * 2);
      x.fill();
      tx = px + 38 * sc;
    }
    x.fillStyle = '#ffffff';
    x.font = `700 ${Math.round(24 * sc)}px Arial, sans-serif`;
    x.textAlign = 'left';
    x.textBaseline = 'middle';
    x.fillText(teks, tx, py + ph / 2 + 1 * sc);
  };

  // Timer Video Call / Telepon atau status Chat di pojok kanan atas (hanya tampil saat mode panggilan/chat, bukan mode sinematik 'ldr')
  x.font = `700 ${Math.round(24 * sc)}px Arial, sans-serif`;
  if (sp.mode !== 'ldr') {
    if (sp.mode === 'chat' || sp.mode === 'chatBlokir') {
      const topLabel = sp.mode === 'chatBlokir' ? 'CHAT · DIBLOKIR' : 'CHAT · ONLINE';
      const dotCol = sp.mode === 'chatBlokir' ? '#ef4444' : '#4ade80';
      const tw = x.measureText(topLabel).width + 58 * sc;
      pill(W - tw - 28 * sc, 28 * sc, tw, 48 * sc, topLabel, dotCol);
    } else {
      const totDetik = Math.floor((sp.durasiAwal ?? 860) + t);
      const mm = String(Math.floor(totDetik / 60)).padStart(2, '0');
      const ss = String(totDetik % 60).padStart(2, '0');
      const pulse = 0.55 + 0.45 * Math.sin(t * 4.5);
      const topLabel = sp.mode === 'doa'
        ? `VIDEO CALL · DOA  ${mm}:${ss}`
        : sp.mode === 'telpon'
          ? `TELEPON  ${mm}:${ss}`
          : `VIDEO CALL  ${mm}:${ss}`;
      const tw = x.measureText(topLabel).width + 58 * sc;
      pill(W - tw - 28 * sc, 28 * sc, tw, 48 * sc, topLabel, `rgba(74, 222, 128, ${pulse.toFixed(2)})`);
    }
  }

  // Label nama/lokasi di masing-masing panel (Feil di atas, Cindy / Kak Vero di bawah)
  if (sp.atas.label) {
    const wA = x.measureText(sp.atas.label).width + 42 * sc;
    pill(28 * sc, 28 * sc, wA, 48 * sc, sp.atas.label);
  }
  if (sp.bawah.label) {
    const wB = x.measureText(sp.bawah.label).width + 42 * sc;
    pill(28 * sc, h2 + 24 * sc, wB, 48 * sc, sp.bawah.label);
  }

  // Bar tombol Panggilan ramping di paling bawah (hanya untuk mode video call / telepon!)
  if (sp.mode !== 'ldr' && sp.mode !== 'chat' && sp.mode !== 'chatBlokir') {
    const by = H - 74 * sc;
    const btns = [
      { dx: -115 * sc, col: 'rgba(20, 25, 38, 0.78)', sym: 'MIC' },
      { dx: 0, col: '#e53946', sym: 'END' },
      { dx: 115 * sc, col: 'rgba(20, 25, 38, 0.78)', sym: sp.mode === 'telpon' ? 'SPK' : 'CAM' },
    ];
    for (const b of btns) {
      const cx = W / 2 + b.dx, rad = 36 * sc;
      x.fillStyle = b.col;
      x.beginPath(); x.arc(cx, by, rad, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(255,255,255,0.25)'; x.lineWidth = Math.max(1, 2 * sc); x.stroke();
      x.fillStyle = '#ffffff';
      if (b.sym === 'END') {
        x.beginPath(); x.roundRect(cx - 16 * sc, by - 5 * sc, 32 * sc, 10 * sc, 5 * sc); x.fill();
      } else if (b.sym === 'MIC') {
        x.beginPath(); x.roundRect(cx - 6 * sc, by - 14 * sc, 12 * sc, 20 * sc, 6 * sc); x.fill();
        x.strokeStyle = '#ffffff'; x.lineWidth = Math.max(1.5, 3 * sc);
        x.beginPath(); x.arc(cx, by + 2 * sc, 11 * sc, 0, Math.PI); x.stroke();
      } else if (b.sym === 'SPK') {
        x.beginPath(); x.moveTo(cx - 14 * sc, by - 6 * sc); x.lineTo(cx - 4 * sc, by - 6 * sc); x.lineTo(cx + 6 * sc, by - 14 * sc); x.lineTo(cx + 6 * sc, by + 14 * sc); x.lineTo(cx - 4 * sc, by + 6 * sc); x.lineTo(cx - 14 * sc, by + 6 * sc); x.closePath(); x.fill();
        x.strokeStyle = '#ffffff'; x.lineWidth = Math.max(1.5, 3 * sc);
        x.beginPath(); x.arc(cx + 8 * sc, by, 8 * sc, -0.7, 0.7); x.stroke();
      } else {
        x.beginPath(); x.roundRect(cx - 14 * sc, by - 10 * sc, 20 * sc, 20 * sc, 4 * sc); x.fill();
        x.beginPath(); x.moveTo(cx + 8 * sc, by - 4 * sc); x.lineTo(cx + 17 * sc, by - 10 * sc); x.lineTo(cx + 17 * sc, by + 10 * sc); x.lineTo(cx + 8 * sc, by + 4 * sc); x.closePath(); x.fill();
      }
    }
  }
  x.restore();
}
function gambar(f, polos, tanpaRender = false) {
  const T = Math.min(f, TOTAL - 1) / FPS, S = SHOT.find((s) => T < s.mulai + s.dur - 1e-6) || SHOT[SHOT.length - 1], t = T - S.mulai;
  if (S.split) {
    gambarSplit(S, T, t, polos, tanpaRender);
    if (!tanpaRender) {
      if (S.gelap) { const gVal = Math.max(0, Math.min(1, S.gelap(t, S.dur))); if (gVal > 0.002) { x.fillStyle = `rgba(0,0,0,${gVal})`; x.fillRect(0, 0, W, H); } }
      // KHUSUS LAYAR SPLIT-SCREEN: subtitle otomatis ditempatkan tepat di TENGAH (0.50) agar tidak menutupi wajah tokoh atas/bawah!
      const d = S.dialog.find((e) => t >= e.mulai && t < e.akhir + 0.1); if (d && !polos) subtitle(d, t, S.teks ?? 0.50);
    }
    return;
  }
  const D = SET[S.dunia]; if (!D) throw new Error(`Shot ${S.no}: dunia "${S.dunia}" tidak ada. Pilihan: ${Object.keys(SET).join(', ')}`); sembunyi(); D.akar.visible = true; D.gerak?.(T, t, S);
  const { dari, lihat, fov, miring } = kameraPada(S, t); kam.position.set(...dari); kam.lookAt(...lihat); if (miring) kam.rotation.z += miring; kam.fov = fov; terangi(cahaya(S.cahaya || (D.cahaya || Object.keys(CAHAYA))[0], `Shot ${S.no}`), lihat, S.titik);
  const ada = S.tokoh ? S.tokoh(t, S.dialog) : {}; for (const [n, q] of Object.entries(ada)) { if (!TOKOH[n]) throw new Error(`Shot ${S.no}: tokoh "${n}" belum ada di karakter.js`); const d = S.dialog.find((e) => e.siapa === n && t >= e.mulai && t < e.akhir - 0.05); TOKOH[n].atur(q, T, d ? 0.5 + 0.5 * Math.sin((t - d.mulai) * 21) * Math.sin((t - d.mulai) * 7.3 + 1) : 0, d ? halus(t, d.mulai, d.mulai + 0.25) * (1 - halus(t, d.akhir - 0.35, d.akhir - 0.05)) : 0); }
  S.gerak?.(t, { dunia: D.bagian, tokoh: TOKOH, dialog: S.dialog }); if (tanpaRender) { kam.aspect = W / H; kam.updateProjectionMatrix(); return; } potret(x, 0, 0, W, H); if (S.gelap) { const gVal = Math.max(0, Math.min(1, S.gelap(t, S.dur))); if (gVal > 0.002) { x.fillStyle = `rgba(0,0,0,${gVal})`; x.fillRect(0, 0, W, H); } } const d = S.dialog.find((e) => t >= e.mulai && t < e.akhir + 0.1); if (d && !polos) subtitle(d, t, S.teks);
}
function periksa() {
  const c = []; for (const s of SHOT) { const nm = `Shot ${s.no}${s.nama ? ` (${s.nama})` : ''}`; if (!s.montase && s.dur < 3) c.push(`${nm}: hanya ${s.dur.toFixed(1)} detik, penonton belum sempat membaca gambarnya.`); s.dialog.forEach((d, i) => { if (i && d.mulai < s.dialog[i - 1].akhir - 0.01) c.push(`${nm}: "${d.teks}" bertabrakan dengan dialog sebelumnya.`); if (d.siapa !== 'narator' && !TOKOH[d.siapa]) c.push(`${nm}: "${d.siapa}" berbicara tapi tidak ada di karakter.js.`); if (data[d.file]?.teks && data[d.file].teks !== d.teks) c.push(`${nm}: teks "${d.teks}" sudah berubah, tapi file suara ${d.file} masih kalimat lama ("${data[d.file].teks}").`); });
    const cekDiamFn = (tokFn) => { const diam = {}, lama = {}; for (let t = 0; t < s.dur; t += 0.1) for (const [n, q] of Object.entries(tokFn(t, s.dialog))) { if (q.tampil === false) continue; const v = s.dialog.some((d) => d.siapa === n && t >= d.mulai && t <= d.akhir) ? 'bicara' + t : JSON.stringify(q, (_, z) => typeof z === 'number' ? Math.round(z * 50) / 50 : z); if (!diam[n] || diam[n].v !== v) diam[n] = { v, t }; lama[n] = Math.max(lama[n] || 0, t - diam[n].t); } for (const [n, l] of Object.entries(lama)) if (l > 2.8) c.push(`${nm}: ${n} tidak bergerak ${l.toFixed(1)} detik. Beri satu reaksi kecil: menoleh, ganti ekspresi, atau ubah posisi tangan.`); };
    if (s.split) { if (s.split.atas?.tokoh) cekDiamFn(s.split.atas.tokoh); if (s.split.bawah?.tokoh) cekDiamFn(s.split.bawah.tokoh); continue; }
    if (s.tokoh) cekDiamFn(s.tokoh);
    const dekat = new Set(), balik = new Set(); for (const u of [0, 0.25, 0.5, 0.75, 0.99]) { const t = u * s.dur, a = s.tokoh ? s.tokoh(t, s.dialog) : {}, e = Object.entries(a).filter(([n, q]) => q.tampil !== false && TOKOH[n]); for (let i = 0; i < e.length; i++) for (let j = i + 1; j < e.length; j++) { const p = e[i][1].pos || [0, 0, 0], q = e[j][1].pos || [0, 0, 0]; if (Math.hypot(p[0] - q[0], p[2] - q[2]) < (TOKOH[e[i][0]].lebar + TOKOH[e[j][0]].lebar) * 0.4) dekat.add(`${e[i][0]} dan ${e[j][0]}`); }
      const cam = kameraPada(s, t).dari; for (const d of s.dialog) if (t >= d.mulai && t <= d.akhir && a[d.siapa]) { const q = a[d.siapa], ar = ((q.arah || 0) + (q.toleh || 0)) * Math.PI / 180, p = q.pos || [0, 0, 0], v = [cam[0] - p[0], cam[2] - p[2]]; if ((Math.sin(ar) * v[0] + Math.cos(ar) * v[1]) / Math.hypot(...v) < 0.2) balik.add(d.siapa); } } if (dekat.size) c.push(`${nm}: ${[...dekat].join(', ')} terlalu dekat, kemungkinan saling menembus.`); if (balik.size) c.push(`${nm}: ${[...balik].join(', ')} berbicara tapi hampir membelakangi kamera.`); }
  const tampak = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, atasLayar = (n, p) => p.clone().setY(p.y + GAYA.tubuh.kepala[1] * TOKOH[n].skala / 2 + TOKOH[n].hias * 0.8).project(kam).y;
  const ray = new THREE.Raycaster(), pt = new THREE.Vector3(), nd = new THREE.Vector3(); for (const s of SHOT) { if (s.split) continue; const potong = new Set(), tutup = new Set(); for (const u of [0.12, 0.4, 0.65, 0.95]) { const t = u * s.dur; gambar(Math.round((s.mulai + t) * FPS), true, true); kam.updateMatrixWorld(); dunia.updateMatrixWorld(); const a = s.tokoh ? s.tokoh(t, s.dialog) : {}; for (const n of Object.keys(a)) { if (a[n].tampil === false || a[n].ayun > 0.1 || !TOKOH[n]) continue; TOKOH[n].kepala.getWorldPosition(pt); pt.y += GAYA.tubuh.kepala[1] * TOKOH[n].skala / 2; nd.copy(pt).project(kam); const r = GAYA.tubuh.kepala[0] * TOKOH[n].skala / 2 / (kam.position.distanceTo(pt) * Math.tan(kam.fov * Math.PI / 360) * W / H), bc = s.dialog.some((d) => d.siapa === n && t >= d.mulai && t <= d.akhir), penting = bc || s.kamera.fokus?.includes(n); if (nd.z > 1) { if (bc) potong.add(n); continue; } if (Math.abs(nd.x) + r > 1.02 && (penting || Math.abs(nd.x) - r < 0.95) || (penting && (nd.y < -0.95 || atasLayar(n, pt) > 1))) potong.add(n); else if (penting) { const lain = [SET[s.dunia].akar, ...Object.keys(a).filter((q) => q !== n && TOKOH[q] && a[q].tampil !== false).map((q) => TOKOH[q].akar)]; const kn = new THREE.Vector3().setFromMatrixColumn(kam.matrixWorld, 0), up = new THREE.Vector3(0, 1, 0), [lw, lh, ld] = GAYA.tubuh.kepala.map((q) => q * TOKOH[n].skala); let kena = 0; for (const [i, j] of [[0, 0], [-0.3, 0], [0.3, 0], [0, 0.3], [0, -0.3]]) { const q = pt.clone().addScaledVector(kn, i * lw).addScaledVector(up, j * lh); ray.set(kam.position, q.clone().sub(kam.position).normalize()); ray.far = q.distanceTo(kam.position) - ld * 0.8 - 0.05; if (ray.intersectObjects(lain, true).some((e) => tampak(e.object) && !e.object.material.transparent)) kena++; } if (kena >= 2) tutup.add(n); } } }
    const nm = `Shot ${s.no}${s.nama ? ` (${s.nama})` : ''}`; if (potong.size) c.push(`${nm}: kepala ${[...potong].join(', ')} terpotong tepi layar. Pakai kamera fokus, atau dekatkan tokohnya.`); if (tutup.size) c.push(`${nm}: wajah ${[...tutup].join(', ')} tertutup benda atau tokoh lain. Ubah sudut kamera atau posisi.`); }
  const bs = SHOT.flatMap((s) => s.dialog).filter((d) => !d.ada).length; if (bs) c.push(`${bs} kalimat belum punya suara (waktunya masih perkiraan).`); return { detik: TOTAL / FPS, shot: SHOT.length, catatan: c };
}
function lembarCerita() { const p = W >= H, w = p ? 300 : 170, h = Math.round(w * H / W), kol = p ? 4 : 6, n = SHOT.length * 2, [c, q] = kanvasBaru(w * kol, Math.ceil(n / kol) * (h + 22)); SHOT.forEach((s, i) => [0.3, 0.88].forEach((u, j) => { const T = s.mulai + s.dur * u, m = i * 2 + j, X = m % kol * w, Y = Math.floor(m / kol) * (h + 22); gambar(Math.round(T * FPS)); q.drawImage(kanvas, X, Y + 22, w, h); q.fillStyle = '#222'; q.fillText(`${s.no} | ${T.toFixed(1)} dtk`, X + 5, Y + 16); })); return c.toDataURL('image/jpeg', 0.9); }
window.CB = { TOTAL, FPS, belumSiap, periksa, lembarKarakter, lembarDunia, lembarCerita, judul: CERITA.judul, polos: (dt) => { gambar(Math.max(0, Math.min(TOTAL - 1, Math.round(dt * FPS))), true); return kanvas.toDataURL('image/jpeg', 0.95); }, jpeg: (f) => { gambar(f); return kanvas.toDataURL('image/jpeg', 0.95); }, dialog: SHOT.flatMap((s) => s.dialog.map((d) => ({ file: d.file, siapa: d.siapa, teks: d.teks, nada: d.nada || '', shot: s.no }))), suara: CERITA.suara || {}, audio: { musik: CERITA.musik || null, isi: SHOT.flatMap((s) => [...s.dialog.filter((d) => d.ada).map((d) => ({ file: d.ada, pada: s.mulai + d.mulai, volume: d.volume ?? 1 })), ...(s.efek || []).map((e) => ({ file: e.file, pada: s.mulai + e.pada, volume: e.volume ?? 0.6 }))]) } };

if (!location.search.includes('alat')) {
  const b = belumSiap(); if (b.length) { const g = new Image(), n = Object.keys(SET).length; g.onload = () => { kanvas.width = g.width; kanvas.height = g.height; x.drawImage(g, 0, 0); }; g.src = n ? lembarDunia() : lembarKarakter(); document.getElementById('b').style.display = 'none'; document.getElementById('e').textContent = 'Cerita belum siap diputar:\n- ' + b.join('\n- '); }
  else { const p = document.getElementById('p'), g = document.getElementById('g'), w = document.getElementById('w'); g.max = TOTAL - 1; let main = false, awal = 0, f = 0, bunyi = []; const tampil = () => { gambar(f); g.value = f; const T = f / FPS, s = SHOT.find((q) => T < q.mulai + q.dur) || SHOT[SHOT.length - 1]; w.textContent = `${T.toFixed(1)} / ${(TOTAL / FPS).toFixed(1)} dtk, shot ${s.no}`; }, stop = () => { main = false; p.textContent = 'Putar'; bunyi.forEach((a) => { clearTimeout(a.j); a.a.pause(); }); bunyi = []; };
    const mulai = () => { if (f >= TOTAL - 1) f = 0; main = true; p.textContent = 'Jeda'; awal = performance.now() - f / FPS * 1000; const T = f / FPS, m = CERITA.musik; for (const e of window.CB.audio.isi) { if (e.pada < T) continue; const a = new Audio('/suara/' + e.file); a.volume = Math.min(1, e.volume); bunyi.push({ a, j: setTimeout(() => a.play().catch(() => {}), (e.pada - T) * 1000) }); } if (m) { const a = new Audio('/suara/' + m.file); a.volume = m.volume ?? 0.18; a.loop = true; a.currentTime = T; a.play().catch(() => {}); bunyi.push({ a }); } const putar = () => { if (!main) return; f = Math.floor((performance.now() - awal) / 1000 * FPS); if (f >= TOTAL - 1) { f = TOTAL - 1; tampil(); return stop(); } tampil(); requestAnimationFrame(putar); }; putar(); };
    p.onclick = () => main ? stop() : mulai(); g.oninput = () => { stop(); f = +g.value; tampil(); }; addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); p.click(); } }); tampil(); }
}
window.siap = true;
