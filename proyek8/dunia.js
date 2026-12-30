// DUNIA GENERASI BARU (proyek3): Kota Indonesia berkedalaman atmosfer, langit awan lukis,
// pencahayaan 3 titik, jalanan perspektif panjang, dan interior berjendela tembus pandang ke luar.
import * as THREE from './mesin/lib/three.module.js';
import { DAFTAR_MOBIL } from './mobil.js';
import { DAFTAR_MOTOR_SEPEDA } from './motor_sepeda.js';
import { buatWargaKota, pasangPengendara, updatePengendara, gerakWarga, resetPenghitungWarga } from './warga.js';
import {
  terapkanPBR, terapkanSSS, pasangGenanganCaustics, gerakCaustics,
  pasangRefleksiLantai, bahanKacaRefraksi, pasangSinarVolumetrik,
  gerakSinarVolumetrik, buatJalurKendaraan,
} from './efek.js';
import { buatDuniaBaru } from './dunia_baru.js';
import { buatDuniaDesa } from './dunia_desa.js';
import { buatDuniaCibinong } from './dunia_cibinong.js';
import { buatDuniaPart3 } from './dunia_part3.js';
import { buatDuniaPart4 } from './dunia_part4.js';
import { buatDuniaPart5 } from './dunia_part5.js';

export const CAHAYA = {
  pagi: {
    langit: ['#6db0e8', '#dfeffa'],
    awanLangit: 'cerah',
    sekitar: ['#f4f8ff', '#a89680', 1.48],
    surya: ['#fff3d6', 1.88, [7.5, 11.5, 8.0]],
    rim: ['#ffe8c2', 0.44, [-6.0, 5.2, -7.0]],
    kabut: ['#dbeaf6', 18, 56],
  },
  siang: {
    langit: ['#549ee2', '#d2ebfb'],
    awanLangit: 'cerah',
    sekitar: ['#ffffff', '#a2988c', 1.55],
    surya: ['#fff9ea', 1.98, [5.5, 14.0, 6.5]],
    rim: ['#e6f3ff', 0.42, [-6.5, 6.0, -6.5]],
    kabut: ['#d6eaf7', 20, 60],
  },
  sore: {
    langit: ['#566ea6', '#f4b57e'],
    awanLangit: 'senja',
    sekitar: ['#ffdcb8', '#6f5c66', 1.4],
    surya: ['#ffba70', 1.92, [-9.5, 6.8, 6.2]],
    rim: ['#ffd49c', 0.56, [7.5, 4.2, -5.5]],
    kabut: ['#eec298', 15, 50],
  },
  malam: {
    langit: ['#141f3a', '#2b3e63'],
    awanLangit: 'malam',
    sekitar: ['#4b6598', '#1d2230', 0.92],
    surya: ['#a0bce8', 0.78, [-5.0, 10.0, 5.5]],
    rim: ['#ffcb80', 0.46, [5.0, 4.2, -4.5]],
    titik: ['#ffc774', 2.7, [1.4, 2.7, 0.8]],
    kabut: ['#233352', 14, 46],
  },
  hujan: {
    langit: ['#516375', '#8fa0b0'],
    awanLangit: 'mendung',
    sekitar: ['#aebfd0', '#48525e', 1.24],
    surya: ['#cde0f2', 1.05, [-4.5, 10.5, 6.0]],
    rim: ['#b6d0ea', 0.48, [6.0, 4.5, -5.5]],
    titik: ['#ffd694', 1.75, [-1.5, 2.75, 0.8]],
    kabut: ['#8b9caa', 12, 40],
  },
  gudangGelap: {
    langit: ['#1e2a38', '#334252'],
    awanLangit: 'mendung',
    sekitar: ['#6b86a3', '#232830', 0.88],
    surya: ['#8fb4db', 0.68, [-3.0, 6.5, 4.0]],
    rim: ['#a3c8eb', 0.35, [3.0, 3.0, -3.0]],
    titik: ['#9bc6ed', 1.25, [0.4, 2.5, 0.6]],
    kabut: ['#242f3c', 7, 22],
  },
  kamarMalam: {
    langit: ['#101830', '#1f2e4d'],
    awanLangit: 'malam',
    sekitar: ['#6b7ca3', '#2e2420', 0.96],
    surya: ['#a8c4ef', 0.62, [-5.0, 7.5, -4.0]],
    rim: ['#ffd394', 0.52, [3.2, 3.4, 2.2]],
    titik: ['#ffca7a', 3.4, [1.55, 1.55, -1.55]],
    kabut: ['#1c2438', 10, 32],
    bloom: 0.62,
    bloomAmbang: 0.64,
    eksposur: 1.12,
  },
  kamarPagi: {
    langit: ['#6db0e8', '#f5e4c8'],
    awanLangit: 'cerah',
    sekitar: ['#fff6e8', '#b59d82', 1.50],
    surya: ['#ffe7b8', 1.95, [-7.5, 8.2, -5.5]],
    rim: ['#ffdca0', 0.50, [5.0, 4.2, 4.5]],
    titik: ['#ffdfab', 1.15, [0.4, 2.2, 0.2]],
    kabut: ['#f0dfc4', 14, 42],
    bloom: 0.44,
    bloomAmbang: 0.74,
    eksposur: 1.06,
  },
  dalam: {
    langit: ['#f5ecdf', '#ebe0cf'],
    awanLangit: 'cerah',
    sekitar: ['#fff7ea', '#b59f88', 1.62],
    surya: ['#fff2d6', 1.55, [3.0, 9.5, 5.5]],
    rim: ['#ffe8c4', 0.48, [-4.5, 4.8, -3.5]],
    titik: ['#ffe4b0', 2.2, [0.0, 3.0, -0.35]],
    kabut: ['#f0e6d8', 16, 48],
    bloom: 0.42,
    bloomAmbang: 0.76,
    eksposur: 1.06,
  },
  arcade: {
    langit: ['#121428', '#221c42'],
    awanLangit: 'malam',
    sekitar: ['#8b95d6', '#3d2858', 1.28],
    surya: ['#d4e2ff', 1.08, [2.0, 8.0, 5.0]],
    rim: ['#ff7ed4', 0.72, [-5.0, 3.8, -2.0]],
    titik: ['#6cf0ff', 2.8, [0.0, 3.2, -1.2]],
    kabut: ['#1a1a36', 12, 34],
    bloom: 0.68,
    bloomAmbang: 0.60,
    eksposur: 1.14,
  },
};

// ==================== GENERATOR TEKSTUR PROSEDURAL KAYA DETAIL ====================
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

let _texCache = null;
function buatTekstur(teksturKanvas) {
  if (_texCache) return _texCache;

  // 1. Aspal jalan raya halus berbutir + jejak roda realistis (TANPA blok putih)
  const aspal = teksturKanvas(512, 512, (x, w, h) => {
    const r = rng(101);
    x.fillStyle = '#535a64';
    x.fillRect(0, 0, w, h);
    // Jejak roda kendaraan sangat halus
    x.fillStyle = 'rgba(32,37,44,0.16)';
    x.fillRect(w * 0.18, 0, w * 0.14, h);
    x.fillRect(w * 0.68, 0, w * 0.14, h);
    // Butiran agregat aspal
    for (let i = 0; i < 6500; i++) {
      const v = r() > 0.52 ? 102 + Math.floor(r() * 34) : 48 + Math.floor(r() * 26);
      x.fillStyle = `rgba(${v},${v + 2},${v + 5},${0.16 + r() * 0.16})`;
      const s = 1 + r() * 2.8;
      x.fillRect(r() * w, r() * h, s, s);
    }
    // Retakan aspal sangat tipis & natural
    x.strokeStyle = 'rgba(28,32,38,0.38)';
    x.lineWidth = 1.6;
    for (let c = 0; c < 4; c++) {
      let cx = r() * w, cy = r() * h;
      x.beginPath(); x.moveTo(cx, cy);
      for (let k = 0; k < 7; k++) { cx += (r() - 0.5) * 44; cy += (r() - 0.5) * 44; x.lineTo(cx, cy); }
      x.stroke();
    }
  }, 5, 10);

  // 2. Trotoar ubin persegi Indonesia hangat (rapi, bertekstur batu alam)
  const trotoar = teksturKanvas(512, 512, (x, w, h) => {
    const r = rng(202);
    x.fillStyle = '#8b7e6d';
    x.fillRect(0, 0, w, h);
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const d = Math.round((r() - 0.5) * 16);
        x.fillStyle = `rgb(${214 + d},${198 + d},${175 + d})`;
        x.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
        // Bevel cahaya atas-kiri & bayangan bawah-kanan
        x.fillStyle = 'rgba(255,250,240,0.34)';
        x.fillRect(i * s + 3, j * s + 3, s - 6, 4);
        x.fillRect(i * s + 3, j * s + 3, 4, s - 6);
        x.fillStyle = 'rgba(72,62,50,0.22)';
        x.fillRect(i * s + 3, (j + 1) * s - 7, s - 6, 4);
      }
    }
    for (let i = 0; i < 2600; i++) {
      x.fillStyle = r() > 0.5 ? 'rgba(255,250,240,0.14)' : 'rgba(65,55,44,0.13)';
      x.fillRect(r() * w, r() * h, 2, 2);
    }
  }, 9, 3);

  // 3. Guiding block kuning difabel khas trotoar Indonesia
  const guidingBlock = teksturKanvas(256, 256, (x, w, h) => {
    x.fillStyle = '#e5b838';
    x.fillRect(0, 0, w, h);
    // Garis taktil timbul (4 rel kuning mengkilap + bayangan tipis)
    for (let k = 0; k < 4; k++) {
      const y = 26 + k * 60;
      x.fillStyle = '#c49422'; x.fillRect(0, y + 14, w, 6);
      x.fillStyle = '#f5d262'; x.fillRect(0, y, w, 14);
    }
    // Sambungan antar ubin
    x.strokeStyle = 'rgba(130,96,18,0.55)';
    x.lineWidth = 4;
    x.strokeRect(2, 2, w - 4, h - 4);
  }, 18, 1);

  // 4. Beton kanstin bertekstur kasar (untuk tepi trotoar hitam-putih)
  const kanstinPutih = teksturKanvas(256, 256, (x, w, h) => {
    const r = rng(255);
    x.fillStyle = '#e6e0d4';
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      x.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.28)' : 'rgba(95,88,78,0.24)';
      x.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3);
    }
    x.fillStyle = 'rgba(60,55,48,0.22)';
    x.fillRect(0, h - 22, w, 22);
  }, 1, 1);

  // 5. Plester dinding bangunan dengan ambient-occlusion bawah & butiran halus
  const buatPlester = (seed, r0, g0, b0) => teksturKanvas(512, 512, (x, w, h) => {
    const r = rng(seed);
    x.fillStyle = `rgb(${r0},${g0},${b0})`;
    x.fillRect(0, 0, w, h);
    // Garis panel plester halus
    x.strokeStyle = `rgba(${Math.max(0, r0 - 42)},${Math.max(0, g0 - 42)},${Math.max(0, b0 - 42)},0.18)`;
    x.lineWidth = 2;
    for (let row = 0; row < 12; row++) {
      const y = (row / 12) * h;
      x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke();
    }
    // Butiran dinding
    for (let i = 0; i < 3600; i++) {
      x.fillStyle = r() > 0.5 ? 'rgba(255,252,244,0.12)' : 'rgba(42,36,30,0.12)';
      x.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3);
    }
    // Bayangan kaki dinding (AO halus)
    const g = x.createLinearGradient(0, h * 0.78, 0, h);
    g.addColorStop(0, 'rgba(30,26,22,0)');
    g.addColorStop(1, 'rgba(30,26,22,0.28)');
    x.fillStyle = g; x.fillRect(0, h * 0.78, w, h * 0.22);
  }, 2, 2);

  const plesterKrem = buatPlester(301, 232, 220, 200);
  const plesterHijau = buatPlester(302, 184, 209, 194);
  const plesterTerrakota = buatPlester(303, 226, 178, 152);
  const plesterPutih = buatPlester(304, 236, 238, 240);
  const plesterSekolah = buatPlester(305, 224, 212, 186);

  // 6. Gedung bertingkat modern Indonesia (grid jendela kaca + pilar beton rapi)
  const gedungKaca = teksturKanvas(512, 512, (x, w, h) => {
    x.fillStyle = '#dde4ea';
    x.fillRect(0, 0, w, h);
    const cols = 4, rows = 4, cw = w / cols, rh = h / rows;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        // Kaca biru-toska dengan pantulan langit
        const gx = c * cw + 12, gy = r * rh + 16, gw = cw - 24, gh = rh - 28;
        const g = x.createLinearGradient(gx, gy, gx + gw, gy + gh);
        g.addColorStop(0, '#88b4cc'); g.addColorStop(0.5, '#648ea8'); g.addColorStop(1, '#4c718a');
        x.fillStyle = g; x.fillRect(gx, gy, gw, gh);
        // Pantulan cahaya diagonal
        x.fillStyle = 'rgba(255,255,255,0.28)';
        x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + gw * 0.45, gy); x.lineTo(gx, gy + gh * 0.55); x.fill();
        // Kusen tipis
        x.strokeStyle = '#3b4a58'; x.lineWidth = 4;
        x.strokeRect(gx, gy, gw, gh);
        x.fillStyle = '#3b4a58'; x.fillRect(gx + gw * 0.5 - 1.5, gy, 3, gh);
        // Lis beton bawah jendela
        x.fillStyle = '#bcc6d0'; x.fillRect(gx - 4, gy + gh + 2, gw + 8, 6);
      }
    }
    // Pilar pemisah lantai
    x.fillStyle = 'rgba(85,96,110,0.22)';
    for (let r = 0; r < rows; r++) x.fillRect(0, r * rh, w, 5);
  }, 2, 3);

  // 7. Genteng terakota Indonesia rapi
  const genteng = teksturKanvas(512, 512, (x, w, h) => {
    const r = rng(404);
    x.fillStyle = '#9c4c34'; x.fillRect(0, 0, w, h);
    const cols = 10, rows = 8, cw = w / cols, rh = h / rows;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const d = Math.round((r() - 0.5) * 18);
        x.fillStyle = `rgb(${180 + d},${94 + d},${66 + d})`;
        x.fillRect(col * cw + 2, row * rh + 2, cw - 4, rh - 5);
        x.fillStyle = 'rgba(255,220,192,0.24)';
        x.fillRect(col * cw + 4, row * rh + 3, cw * 0.36, rh - 9);
        x.fillStyle = 'rgba(54,22,14,0.44)';
        x.fillRect(col * cw, (row + 1) * rh - 5, cw, 5);
      }
    }
  }, 3, 1);

  // 8. Papan kayu hangat berserat bersih
  const kayu = teksturKanvas(512, 512, (x, w, h) => {
    const r = rng(505);
    x.fillStyle = '#8b5e3c'; x.fillRect(0, 0, w, h);
    const planks = 6, pw = w / planks;
    for (let p = 0; p < planks; p++) {
      const d = Math.round((r() - 0.5) * 18);
      x.fillStyle = `rgb(${144 + d},${98 + d},${64 + d})`;
      x.fillRect(p * pw + 2, 0, pw - 4, h);
      x.fillStyle = 'rgba(46,28,16,0.48)';
      x.fillRect(p * pw, 0, 3, h);
    }
    for (let i = 0; i < 160; i++) {
      x.strokeStyle = r() > 0.5 ? 'rgba(225,180,138,0.16)' : 'rgba(54,32,18,0.18)';
      x.lineWidth = 1.5;
      const sx = r() * w;
      x.beginPath(); x.moveTo(sx, 0); x.lineTo(sx + (r() - 0.5) * 10, h); x.stroke();
    }
  }, 1, 1);

  // 9. Kaca jendela tajam berpantul
  const kaca = teksturKanvas(512, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#c8e4f2'); g.addColorStop(0.55, '#92bed6'); g.addColorStop(1, '#6893ae');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(255,255,255,0.38)';
    x.beginPath(); x.moveTo(w * 0.14, 0); x.lineTo(w * 0.34, 0); x.lineTo(0, h * 0.42); x.lineTo(0, h * 0.18); x.fill();
    x.beginPath(); x.moveTo(w * 0.48, 0); x.lineTo(w * 0.56, 0); x.lineTo(0, h * 0.68); x.lineTo(0, h * 0.58); x.fill();
    x.strokeStyle = '#5c4230'; x.lineWidth = 18;
    x.strokeRect(9, 9, w - 18, h - 18);
    x.fillStyle = '#5c4230';
    x.fillRect(w * 0.5 - 7, 0, 14, h);
    x.fillRect(0, h * 0.5 - 7, w, 14);
  }, 1, 1);

  // 10. Keramik lantai ruangan hangat
  const keramik = teksturKanvas(512, 512, (x, w, h) => {
    const r = rng(606);
    x.fillStyle = '#d4c6b2'; x.fillRect(0, 0, w, h);
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const d = Math.round((r() - 0.5) * 12);
      x.fillStyle = `rgb(${232 + d},${220 + d},${202 + d})`;
      x.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
      x.fillStyle = 'rgba(255,252,246,0.38)'; x.fillRect(i * s + 6, j * s + 6, s * 0.45, 6);
    }
    x.strokeStyle = 'rgba(118,104,88,0.52)'; x.lineWidth = 5;
    for (let k = 0; k <= n; k++) {
      x.beginPath(); x.moveTo(k * s, 0); x.lineTo(k * s, h); x.stroke();
      x.beginPath(); x.moveTo(0, k * s); x.lineTo(w, k * s); x.stroke();
    }
  }, 6, 6);

  // 11. Beton gudang tua
  const beton = teksturKanvas(512, 512, (x, w, h) => {
    const r = rng(707);
    x.fillStyle = '#5c6674'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4500; i++) {
      x.fillStyle = r() > 0.5 ? 'rgba(185,200,218,0.14)' : 'rgba(20,25,34,0.22)';
      x.fillRect(r() * w, r() * h, 2 + r() * 7, 2 + r() * 6);
    }
    const g = x.createLinearGradient(0, h * 0.55, 0, h);
    g.addColorStop(0, 'rgba(24,36,48,0)'); g.addColorStop(1, 'rgba(18,28,38,0.48)');
    x.fillStyle = g; x.fillRect(0, h * 0.55, w, h * 0.45);
  }, 3, 3);

  // 12. Rumput taman & semak bertekstur daun
  const rumput = teksturKanvas(256, 256, (x, w, h) => {
    const r = rng(808);
    x.fillStyle = '#5a8f49'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2800; i++) {
      x.fillStyle = r() > 0.45 ? 'rgba(128,184,82,0.34)' : 'rgba(42,78,34,0.34)';
      x.fillRect(r() * w, r() * h, 3 + r() * 4, 3 + r() * 5);
    }
  }, 3, 12);

  _texCache = {
    aspal, trotoar, guidingBlock, kanstinPutih,
    plesterKrem, plesterHijau, plesterTerrakota, plesterPutih, plesterSekolah,
    gedungKaca, genteng, kayu, kaca, keramik, beton, rumput,
  };
  return _texCache;
}

// ==================== PEMBANTU ELEMEN KOTA INDONESIA GENERASI BARU ====================

function pasangKanstin(akar, pasang, tex, x0, z0, panjang, arahZ = false) {
  const seg = 0.85, n = Math.max(1, Math.round(panjang / seg));
  for (let i = 0; i < n; i++) {
    const pos = -panjang / 2 + (i + 0.5) * (panjang / n);
    const putih = i % 2 === 0;
    const uk = arahZ ? [0.18, 0.14, panjang / n - 0.015] : [panjang / n - 0.015, 0.14, 0.18];
    const p = arahZ ? [x0, 0.05, z0 + pos] : [x0 + pos, 0.05, z0];
    pasang(akar, uk, putih ? '#ffffff' : '#2f343c', p, {
      sudut: 0, garis: false, peta: putih ? tex.kanstinPutih : undefined,
    });
  }
}

function pasangBollard(akar, pasang, x, z, warna = '#c94b3e') {
  pasang(akar, [0.14, 0.62, 0.14], warna, [x, 0.31, z], { bentuk: 'silinder', sudut: 0.4 });
  pasang(akar, [0.145, 0.1, 0.145], '#f5efe2', [x, 0.52, z], { bentuk: 'silinder', sudut: 0.4, garis: false });
  pasang(akar, [0.15, 0.12, 0.15], '#f5efe2', [x, 0.63, z], { bentuk: 'bulat', sudut: 0.85 });
}

function pasangPohonRimbun(akar, kelompok, pasang, x, z, skala = 1, jenis = 'teduh') {
  const g = kelompok();
  g.position.set(x, 0, z);
  akar.add(g);
  // Bak pot bata / beton
  pasang(g, [0.76 * skala, 0.24 * skala, 0.76 * skala], '#a85f42', [0, 0.12 * skala, 0], { sudut: 0.08 });
  pasang(g, [0.64 * skala, 0.06 * skala, 0.64 * skala], '#4b3b2c', [0, 0.25 * skala, 0], { sudut: 0, garis: false });

  if (jenis === 'palem') {
    // Batang palem bertingkat ramping
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      pasang(g, [(0.24 - t * 0.08) * skala, 0.58 * skala, (0.24 - t * 0.08) * skala], i % 2 ? '#6e533d' : '#7d5f46', [Math.sin(t * 0.8) * 0.18 * skala, (0.42 + i * 0.52) * skala, 0], { bentuk: 'silinder', sudut: 0.3, garis: false });
    }
    const tajuk = kelompok();
    tajuk.position.set(0.14 * skala, 3.35 * skala, 0);
    g.add(tajuk);
    for (let k = 0; k < 7; k++) {
      const ang = (k / 7) * Math.PI * 2;
      const pelepah = kelompok();
      pelepah.rotation.y = ang;
      pelepah.rotation.z = -0.35 - (k % 2) * 0.18;
      tajuk.add(pelepah);
      terapkanSSS(pasang(pelepah, [1.35 * skala, 0.08 * skala, 0.32 * skala], k % 2 ? '#4d7c42' : '#5e904e', [0.68 * skala, 0, 0], { sudut: 0.55, garis: false }), { warnaSSS: '#92c44e', intensitas: 0.22 });
      terapkanSSS(pasang(pelepah, [0.75 * skala, 0.06 * skala, 0.22 * skala], '#699c56', [1.45 * skala, -0.18 * skala, 0], { sudut: 0.55, garis: false }), { warnaSSS: '#a4d45a', intensitas: 0.25 });
    }
    return { grup: g, tajuk };
  }

  // Pohon peneduh berlapis daun (lebih kaya & organik + Subsurface Scattering hangat tembus matahari!)
  pasang(g, [0.24 * skala, 1.85 * skala, 0.24 * skala], '#6d4b34', [0, 1.05 * skala, 0], { bentuk: 'silinder', sudut: 0.25 });
  const c1 = pasang(g, [0.11 * skala, 0.72 * skala, 0.11 * skala], '#6d4b34', [0.22 * skala, 1.82 * skala, 0.05], { bentuk: 'silinder', sudut: 0.25, garis: false });
  c1.rotation.z = -0.52;
  const c2 = pasang(g, [0.1 * skala, 0.65 * skala, 0.1 * skala], '#6d4b34', [-0.2 * skala, 1.75 * skala, -0.05], { bentuk: 'silinder', sudut: 0.25, garis: false });
  c2.rotation.z = 0.48;

  const tajuk = kelompok();
  tajuk.position.set(0, 2.35 * skala, 0);
  g.add(tajuk);
  terapkanSSS(pasang(tajuk, [1.55 * skala, 1.15 * skala, 1.38 * skala], '#4e7c44', [0, 0.05 * skala, 0], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#8fc04c', intensitas: 0.20 });
  terapkanSSS(pasang(tajuk, [1.18 * skala, 0.92 * skala, 1.08 * skala], '#5e904e', [-0.55 * skala, -0.12 * skala, 0.18 * skala], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#9ed058', intensitas: 0.24 });
  terapkanSSS(pasang(tajuk, [1.12 * skala, 0.86 * skala, 1.04 * skala], '#426b3a', [0.58 * skala, -0.15 * skala, -0.12 * skala], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#7eb244', intensitas: 0.18 });
  terapkanSSS(pasang(tajuk, [0.98 * skala, 0.78 * skala, 0.94 * skala], '#6ea158', [0.12 * skala, 0.52 * skala, 0.14 * skala], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#b4e064', intensitas: 0.28 });
  // Aksen bunga bugenvil / flambiyan hangat
  for (const [bx, by, bz] of [[-0.45, 0.12, 0.58], [0.35, 0.34, 0.54], [0.02, -0.16, 0.65], [-0.2, 0.44, 0.46]]) {
    terapkanSSS(pasang(tajuk, [0.16 * skala, 0.14 * skala, 0.14 * skala], '#e6715b', [bx * skala, by * skala, bz * skala], { bentuk: 'bulat', sudut: 0.9, garis: false }), { warnaSSS: '#ff967a', intensitas: 0.28 });
  }
  return { grup: g, tajuk };
}

function pasangLampuMerah(akar, kelompok, pasang, gambarDi, x, z, rotY = 0, angka = '42') {
  const g = kelompok();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  akar.add(g);
  // Tiang vertikal baja gelap + lengan palang melintang
  pasang(g, [0.14, 4.4, 0.14], '#2c313a', [0, 2.2, 0], { bentuk: 'silinder', sudut: 0.3 });
  pasang(g, [2.35, 0.11, 0.11], '#2c313a', [1.12, 4.25, 0], { sudut: 0.2 });
  // Rumah lampu merah di tiang bawah + ujung palang
  for (const [lx, ly, lz] of [[0.22, 3.05, 0.08], [2.05, 3.82, 0.05]]) {
    pasang(g, [0.34, 0.92, 0.24], '#252930', [lx, ly, lz], { sudut: 0.14 });
    // Merah (menyala!), Kuning, Hijau
    pasang(g, [0.19, 0.19, 0.08], '#ff4d42', [lx, ly + 0.27, lz + 0.12], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
    pasang(g, [0.19, 0.19, 0.08], '#63532b', [lx, ly, lz + 0.12], { bentuk: 'bulat', sudut: 0.9, garis: false });
    pasang(g, [0.19, 0.19, 0.08], '#264d36', [lx, ly - 0.27, lz + 0.12], { bentuk: 'bulat', sudut: 0.9, garis: false });
  }
  // Kotak angka hitung mundur digital
  pasang(g, [0.46, 0.38, 0.16], '#22262e', [0.68, 3.22, 0.05], { sudut: 0.08 });
  gambarDi(g, [0.40, 0.32], (c, w, h) => {
    c.fillStyle = '#181c22'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ff574a'; c.font = 'bold 420px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(angka, w / 2, h / 2 + 24);
  }, [0.68, 3.22, 0.14]);
  return g;
}

function pasangLampuJalanGanda(akar, pasang, x, z, tinggi = 4.6) {
  pasang(akar, [0.11, tinggi, 0.11], '#333942', [x, tinggi / 2, z], { bentuk: 'silinder', sudut: 0.3 });
  pasang(akar, [0.22, 0.34, 0.22], '#444b56', [x, 0.17, z], { bentuk: 'silinder', sudut: 0.25 });
  // Lengan kiri & kanan melengkung
  for (const dir of [-1, 1]) {
    const lgn = pasang(akar, [0.95, 0.07, 0.07], '#333942', [x + dir * 0.45, tinggi - 0.05, z], { sudut: 0.3, garis: false });
    lgn.rotation.z = dir * 0.18;
    pasang(akar, [0.28, 0.08, 0.16], '#292e36', [x + dir * 0.92, tinggi + 0.05, z], { sudut: 0.3, garis: false });
    pasang(akar, [0.22, 0.05, 0.12], '#fff0c2', [x + dir * 0.92, tinggi + 0.0, z], { sudut: 0.3, sinar: true, garis: false });
  }
}

function pasangMedianJalan(akar, pasang, tex, xCenter, zStart, zEnd) {
  const len = Math.abs(zEnd - zStart);
  const zMid = (zStart + zEnd) / 2;
  // Dasar taman rumput hijau bertekstur
  pasang(akar, [1.28, 0.16, len], '#ffffff', [xCenter, 0.06, zMid], { sudut: 0, garis: false, peta: tex.rumput });
  // Kanstin kiri & kanan median
  pasangKanstin(akar, pasang, tex, xCenter - 0.66, zMid, len, true);
  pasangKanstin(akar, pasang, tex, xCenter + 0.66, zMid, len, true);
  // Barisan semak pangkas rapi & bunga warna-warni
  const nSemak = Math.floor(len / 1.4);
  for (let i = 0; i < nSemak; i++) {
    const zs = Math.max(zStart, zEnd) - 0.85 - i * 1.4;
    pasang(akar, [0.72, 0.56, 1.18], i % 2 ? '#4d8242' : '#58904a', [xCenter - 0.12, 0.40, zs], { sudut: 0.32 });
    // Bunga kecil di tepi taman
    pasang(akar, [0.16, 0.14, 0.16], i % 3 === 0 ? '#e85d56' : i % 3 === 1 ? '#f2c94c' : '#f28ca6', [xCenter + 0.36, 0.21, zs + 0.2], { bentuk: 'bulat', sudut: 0.9, garis: false });
  }
}

function pasangPapanJalan(akar, kelompok, pasang, gambarDi, x, z, teks, rotY = 0) {
  const g = kelompok();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  akar.add(g);
  pasang(g, [0.07, 2.75, 0.07], '#3a414c', [0, 1.37, 0], { bentuk: 'silinder', sudut: 0.3 });
  pasang(g, [1.38, 0.36, 0.06], '#1f6e49', [0, 2.58, 0], { sudut: 0 });
  gambarDi(g, [1.32, 0.30], (c, w, h) => {
    c.fillStyle = '#1f6e49'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#f5f0e2'; c.lineWidth = 14; c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = '#ffffff'; c.font = 'bold 100px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(teks, w / 2, h / 2 + 4);
  }, [0, 2.58, 0.042]);
  return g;
}

function pasangGedungTinggi(akar, pasang, tex, x, z, w, h, d, warna = '#ffffff', toren = true) {
  pasang(akar, [w, h, d], warna, [x, h / 2, z], { sudut: 0, garis: false, peta: tex.gedungKaca });
  // Lis atap / parapet
  pasang(akar, [w + 0.18, 0.24, d + 0.18], '#c9d2da', [x, h + 0.12, z], { sudut: 0, garis: false });
  if (toren) {
    // Toren air oranye / biru khas atap kota Indonesia
    pasang(akar, [0.55, 0.72, 0.55], x > 0 ? '#d9813b' : '#4a85b8', [x - w * 0.22, h + 0.60, z], { bentuk: 'silinder', sudut: 0.4, garis: false });
  }
}

let _texPayungCache = null;
function buatTeksturPayung(warnaA = '#d6553e', warnaB = '#faf2df') {
  const k = warnaA + '|' + warnaB;
  if (_texPayungCache?.[k]) return _texPayungCache[k];
  _texPayungCache = _texPayungCache || {};
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const panels = 8, pw = c.width / panels;
  for (let i = 0; i < panels; i++) {
    g.fillStyle = i % 2 === 0 ? warnaA : warnaB;
    g.fillRect(i * pw, 0, pw + 1, c.height);
    // Garis jahitan rusuk payung halus di tepi tiap panel
    g.fillStyle = 'rgba(40,22,14,0.22)';
    g.fillRect(i * pw, 0, 3, c.height);
    // Lipatan kain halus di tengah panel
    g.fillStyle = 'rgba(255,250,240,0.14)';
    g.fillRect(i * pw + pw * 0.42, 0, pw * 0.16, c.height);
  }
  // Lis pita hangat di tepi rumbai bawah payung
  g.fillStyle = '#332620';
  g.fillRect(0, c.height - 14, c.width, 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.anisotropy = 4;
  return (_texPayungCache[k] = t);
}

function pasangPayungGerobak(akar, kelompok, pasang, gambarDi, tex, x, z, rotY = 0, label = 'KOPI SENJA') {
  const g = kelompok();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  akar.add(g);
  // Badan gerobak kayu ber-PBR + etalase kaca refraksi
  terapkanPBR(pasang(g, [1.18, 0.82, 0.66], '#ffffff', [0, 0.58, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.7 });
  terapkanPBR(pasang(g, [1.24, 0.07, 0.74], '#c99762', [0, 1.02, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
  const etalase = pasang(g, [0.58, 0.56, 0.56], '#d9eef8', [-0.24, 1.32, 0], { sudut: 0 });
  etalase.material = bahanKacaRefraksi('#d9eef8', 0.34);
  pasang(g, [0.34, 0.34, 0.34], '#aeb8c2', [0.30, 1.21, 0], { bentuk: 'silinder', sudut: 0.3 }); // panci/termos
  // Roda kayu/besi
  for (const rx of [-0.42, 0.42]) {
    const rd = pasang(g, [0.08, 0.42, 0.42], '#2d3138', [rx, 0.21, 0.36], { bentuk: 'silinder', sudut: 0.85 });
    rd.rotation.z = Math.PI / 2;
  }
  // Papan nama gerobak
  gambarDi(g, [0.92, 0.26], (c, w, h) => {
    c.fillStyle = '#faf2e1'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#c85038'; c.lineWidth = 16; c.strokeRect(12, 12, w - 24, h - 24);
    c.fillStyle = '#b8422d'; c.font = 'bold 120px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(label, w / 2, h / 2 + 6);
  }, [0, 0.62, 0.345]);

  // Payung dagang KUBAH LENGKUNG ASLI (LatheGeometry 8-sisi + rumbai kain + rusuk dalam + kenop kuningan + SSS tembus matahari!)
  pasang(g, [0.055, 2.25, 0.055], '#4b5058', [0, 1.48, 0], { bentuk: 'silinder', sudut: 0.3 });
  // Cincin pengunci rusuk pada tiang
  pasang(g, [0.10, 0.09, 0.10], '#363a42', [0, 2.18, 0], { bentuk: 'silinder', sudut: 0.3, garis: false });

  const profilPayung = [
    new THREE.Vector2(0.015, 2.66),
    new THREE.Vector2(0.22, 2.61),
    new THREE.Vector2(0.48, 2.52),
    new THREE.Vector2(0.76, 2.40),
    new THREE.Vector2(1.02, 2.25),
    new THREE.Vector2(1.16, 2.15),
    new THREE.Vector2(1.17, 2.02), // rumbai kain menggantung rapi di tepi luar
  ];
  const geoKubah = new THREE.LatheGeometry(profilPayung, 8);
  const matKubah = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: buatTeksturPayung('#d6553e', '#faf2df'),
    roughness: 0.78,
    metalness: 0.02,
    emissive: new THREE.Color('#ff8e4a'),
    emissiveIntensity: 0.24, // Subsurface Scattering hangat kain terkena matahari!
    side: THREE.DoubleSide,
  });
  const kubah = new THREE.Mesh(geoKubah, matKubah);
  kubah.castShadow = true;
  kubah.receiveShadow = true;
  g.add(kubah);

  // 8 Rusuk penyangga dalam payung (100% rapi di BAWAH kubah, tidak menembus atap!) + kenop kuningan di puncak
  const matRusuk = new THREE.MeshLambertMaterial({ color: '#46372d' });
  const geoRusuk = new THREE.CylinderGeometry(0.010, 0.010, 1.02, 6);
  for (let k = 0; k < 8; k++) {
    const ang = (k / 8) * Math.PI * 2;
    const rib = new THREE.Mesh(geoRusuk, matRusuk);
    // Dari cincin tiang (r=0.05, y=2.18) miring sedikit ke bawah menuju tepi kubah (r=1.06, y=2.13)
    rib.position.set(Math.cos(ang) * 0.54, 2.155, Math.sin(ang) * 0.54);
    rib.rotation.y = -ang;
    rib.rotation.z = Math.PI * 0.5 + 0.05;
    g.add(rib);
  }
  // Topi/kenop kuningan di puncak payung
  pasang(g, [0.11, 0.08, 0.11], '#d9a441', [0, 2.69, 0], { bentuk: 'bulat', sudut: 0.9, garis: false });
  return g;
}

// Mobil kota 3D aerodinamis TERKUNCI dari katalog mobil.js (sedanKota, mpvKeluarga, suvModern, hatchback, angkotKota)
function pasangMobilKota(akar, kelompok, pasang, x, z, rotY = 0, warna = null, tipe = 'sedanKota') {
  const alias = { sedan: 'sedanKota', suv: 'suvModern', mpv: 'mpvKeluarga', hatch: 'hatchback', angkot: 'angkotKota' };
  const kunci = DAFTAR_MOBIL[tipe] ? tipe : (alias[tipe] || 'sedanKota');
  const spec = DAFTAR_MOBIL[kunci];
  const { grup, roda } = spec.bangun(warna || spec.warnaDefault);
  grup.position.set(x, 0, z);
  grup.rotation.y = rotY;
  akar.add(grup);
  return { grup, roda };
}

function pasangHujan(akar, kelompok, pasang) {
  const g = kelompok();
  g.visible = false;
  akar.add(g);
  const tetes = [];
  for (let i = 0; i < 120; i++) {
    const x0 = ((i * 1.37) % 10.6) - 5.3;
    const y0 = ((i * 0.83) % 5.6) + 0.25;
    const z0 = ((i * 1.13) % 5.2) - 2.4;
    const m = pasang(g, [0.014, 0.34, 0.014], '#dbeaf7', [x0, y0, z0], { sudut: 0, garis: false, bayang: false });
    m.material.transparent = true;
    m.material.opacity = 0.56;
    m.rotation.z = -0.16;
    tetes.push({ m, x0, y0, z0, v: 5.8 + (i % 5) * 0.7 });
  }
  return {
    grup: g,
    gerak: (t) => {
      for (const d of tetes) {
        const y = 5.6 - ((d.y0 + t * d.v) % 5.6);
        d.m.position.set(d.x0 - (5.6 - y) * 0.14, y, d.z0);
      }
    },
  };
}

function pasangTiangListrik(akar, pasang, titikX, z) {
  for (const x of titikX) {
    pasang(akar, [0.13, 5.2, 0.13], '#424752', [x, 2.6, z], { bentuk: 'silinder', sudut: 0.25 });
    pasang(akar, [0.85, 0.07, 0.07], '#393e48', [x, 4.75, z], { sudut: 0.2, garis: false });
  }
  for (let i = 0; i < titikX.length - 1; i++) {
    const len = Math.abs(titikX[i + 1] - titikX[i]);
    const mid = (titikX[i] + titikX[i + 1]) / 2;
    for (const ky of [4.62, 4.35]) {
      pasang(akar, [len, 0.022, 0.022], '#242730', [mid, ky, z], { sudut: 0, garis: false, bayang: false });
    }
  }
}

// Kendaraan roda 2 TERKUNCI dari motor_sepeda.js (opsional dengan pengendara buatTokoh resmi memegang stang!)
function pasangKendaraan2(akar, x, z, rotY = 0, tipe = 'motorSkutik', warna = null, pengendara = null) {
  const spec = DAFTAR_MOTOR_SEPEDA[tipe] || DAFTAR_MOTOR_SEPEDA.motorSkutik;
  const { grup, roda } = spec.bangun(warna || spec.warnaDefault);
  grup.position.set(x, 0, z);
  grup.rotation.y = rotY;
  akar.add(grup);
  let peng = null;
  if (pengendara) {
    peng = pasangPengendara(grup, tipe, pengendara === true ? {} : pengendara);
  }
  return { grup, roda, peng, rBan: tipe.startsWith('sepeda') ? 0.33 : 0.25 };
}

function pasangSepeda(akar) {
  const { grup } = DAFTAR_MOTOR_SEPEDA.sepedaKota.bangun();
  grup.visible = false;
  akar.add(grup);
  return grup;
}

function pasangMotorOjek(akar) {
  const { grup } = DAFTAR_MOTOR_SEPEDA.motorBebek.bangun();
  grup.visible = false;
  akar.add(grup);
  return grup;
}

// Furnitur trotoar hidup: bangku kayu-besi, meja kafe luar dengan cangkir kopi, & tempat sampah kota
function pasangBangkuTrotoar(akar, kelompok, pasang, tex, x, z, rotY = 0) {
  const g = kelompok();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  akar.add(g);
  // Permukaan atas dudukan: y = 0.45 + 0.04 = 0.49; sandaran di local z = -0.23
  pasang(g, [1.55, 0.08, 0.46], '#ffffff', [0, 0.45, 0], { sudut: 0, peta: tex.kayu });
  pasang(g, [1.55, 0.36, 0.06], '#ffffff', [0, 0.72, -0.23], { sudut: 0, peta: tex.kayu });
  for (const bx of [-0.62, 0.62]) {
    pasang(g, [0.08, 0.44, 0.40], '#2f3540', [bx, 0.22, 0], { sudut: 0.1 });
    pasang(g, [0.06, 0.40, 0.06], '#2f3540', [bx, 0.65, -0.24], { sudut: 0.1 });
  }
  return g;
}

function pasangMejaKafeLuar(akar, kelompok, pasang, tex, x, z) {
  const g = kelompok();
  g.position.set(x, 0, z);
  akar.add(g);
  // Meja bistro bundar kayu + 2 cangkir kopi
  pasang(g, [0.76, 0.06, 0.76], '#ffffff', [0, 0.74, 0], { bentuk: 'silinder', sudut: 0.4, peta: tex.kayu });
  pasang(g, [0.08, 0.72, 0.08], '#2d333d', [0, 0.36, 0], { bentuk: 'silinder', sudut: 0.3 });
  pasang(g, [0.44, 0.04, 0.44], '#2d333d', [0, 0.02, 0], { bentuk: 'silinder', sudut: 0.3 });
  pasang(g, [0.09, 0.11, 0.09], '#faf3e4', [0, 0.82, 0.16], { bentuk: 'silinder', sudut: 0.3 });
  pasang(g, [0.09, 0.11, 0.09], '#d96b45', [0.06, 0.82, -0.16], { bentuk: 'silinder', sudut: 0.3 });
  // 2 Kursi kafe di sisi ±0.78 (permukaan atas dudukan y = 0.48, sandaran di ±0.99 -> lutut & punggung 100% bebas tembus!)
  for (const sz of [-0.78, 0.78]) {
    pasang(g, [0.44, 0.06, 0.44], '#3b6a64', [0, 0.45, sz], { sudut: 0.08 });
    pasang(g, [0.44, 0.40, 0.05], '#3b6a64', [0, 0.68, sz + (sz > 0 ? 0.21 : -0.21)], { sudut: 0.08 });
    for (const kx of [-0.17, 0.17]) for (const kz of [-0.17, 0.17]) {
      pasang(g, [0.045, 0.44, 0.045], '#2f3540', [kx, 0.22, sz + kz], { sudut: 0.1 });
    }
  }
  return g;
}

function pasangTongSampah(akar, pasang, x, z) {
  pasang(akar, [0.34, 0.68, 0.34], '#2e7a56', [x, 0.34, z], { sudut: 0.08 });
  pasang(akar, [0.38, 0.10, 0.38], '#233038', [x, 0.71, z], { sudut: 0.08 });
  pasang(akar, [0.34, 0.68, 0.34], '#d9a43b', [x + 0.38, 0.34, z], { sudut: 0.08 });
  pasang(akar, [0.38, 0.10, 0.38], '#233038', [x + 0.38, 0.71, z], { sudut: 0.08 });
}

// ==================== 5 DUNIA GENERASI BARU ====================
let _mobilPerempatan = [], _mobilRuko = [], _mobilKedai = [];
let _wargaPerempatan = [], _wargaRuko = [], _wargaKedai = [];
let _causticsPerempatan = [], _sinarPerempatan = [];
let _causticsRuko = [], _sinarRuko = [], _sinarKedai = [];
export const DUNIA = {
  // ---------- 1. PEREMPATAN KOTA PERSPEKTIF JALAN RAYA INDONESIA ----------
  perempatanKota: {
    cahaya: ['pagi', 'siang', 'sore', 'malam', 'hujan'],
    kamera: { dari: [1.8, 1.75, 6.4], lihat: [-0.4, 1.25, -4.5], fov: 36 },
    berdiri: [0, 0, 0.7],
    bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);

      // Trotoar depan DIPERLUAS (5.8m lebar!) + PBR normal/roughness/bump + guiding block kuning + kanstin beton
      terapkanPBR(pasang(akar, [60, 0.2, 5.8], '#ffffff', [0, -0.1, 1.9], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.75, roughness: 0.82 });
      pasang(akar, [60, 0.012, 0.36], '#ffffff', [0, 0.002, -0.62], { sudut: 0, garis: false, peta: tex.guidingBlock });
      pasangKanstin(akar, pasang, tex, 0, -1.0, 34, false);
      pasangKanstin(akar, pasang, tex, 0, 4.8, 34, false);

      // Jalan raya perempatan lebar (±30m ke kiri-kanan, z=-60 ke cakrawala!) + PBR aspal
      terapkanPBR(pasang(akar, [64, 0.2, 62], '#ffffff', [0, -0.104, -31.5], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.85, roughness: 0.78 });
      terapkanPBR(pasang(akar, [60, 0.2, 7.0], '#ffffff', [0, -0.104, 8.3], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.85, roughness: 0.78 });

      // Zebra cross ramping & rapi di tepi trotoar depan (z = -1.95)
      for (let i = -4; i <= 4; i++) {
        pasang(akar, [0.24, 0.005, 1.05], '#e8e5dc', [i * 0.62 - 0.1, 0.001, -1.95], { sudut: 0, garis: false });
      }
      // Garis putih tipis pembatas lajur di sepanjang jalan raya utara-selatan
      for (let zM = -15.5; zM >= -50; zM -= 3.6) {
        pasang(akar, [0.10, 0.005, 1.55], '#e4e1d8', [-2.35, 0.001, zM], { sudut: 0, garis: false });
        pasang(akar, [0.10, 0.005, 1.55], '#e4e1d8', [2.75, 0.001, zM], { sudut: 0, garis: false });
      }
      // Garis putus-putus pembatas lajur jalan melintang (z = -4.65)
      for (let xM = -24; xM <= 24; xM += 3.6) {
        if (Math.abs(xM - 0.2) < 4.5) continue;
        pasang(akar, [1.55, 0.005, 0.10], '#e4e1d8', [xM, 0.001, -4.65], { sudut: 0, garis: false });
      }
      // Yellow Box Junction presisi sudut-ke-sudut tepat di tengah perempatan (z = -5.6)
      const ybx = 0.2, ybz = -5.6, ybw = 6.2, ybd = 3.4, ybt = 0.11;
      pasang(akar, [ybw, 0.006, ybt], '#e4b738', [ybx, 0.002, ybz + ybd / 2], { sudut: 0, garis: false });
      pasang(akar, [ybw, 0.006, ybt], '#e4b738', [ybx, 0.002, ybz - ybd / 2], { sudut: 0, garis: false });
      pasang(akar, [ybt, 0.006, ybd], '#e4b738', [ybx - ybw / 2, 0.002, ybz], { sudut: 0, garis: false });
      pasang(akar, [ybt, 0.006, ybd], '#e4b738', [ybx + ybw / 2, 0.002, ybz], { sudut: 0, garis: false });
      const diagLen = Math.hypot(ybw - ybt, ybd - ybt) - 0.06;
      const diagAng = Math.atan2(ybd - ybt, ybw - ybt);
      const d1 = pasang(akar, [diagLen, 0.006, ybt * 0.85], '#e4b738', [ybx, 0.002, ybz], { sudut: 0, garis: false });
      d1.rotation.y = diagAng;
      const d2 = pasang(akar, [diagLen, 0.006, ybt * 0.85], '#e4b738', [ybx, 0.002, ybz], { sudut: 0, garis: false });
      d2.rotation.y = -diagAng;

      // Genangan air hujan ber-Refraksi + Caustics animasi + Planar Reflection di tepi jalan & perempatan!
      _causticsPerempatan = [
        pasangGenanganCaustics(akar, -2.6, -2.9, 2.9, 1.55, { rotY: 0.12, opasitasRef: 0.52, opasitasCaustics: 0.26, opasitasBasah: 0.34 }),
        pasangGenanganCaustics(akar, 3.2, -10.8, 2.7, 2.2, { rotY: -0.18, opasitasRef: 0.50, opasitasCaustics: 0.24, opasitasBasah: 0.32 }),
        pasangGenanganCaustics(akar, -3.4, -18.5, 2.6, 2.8, { rotY: 0.08, opasitasRef: 0.48, opasitasCaustics: 0.22, opasitasBasah: 0.30 }),
      ];

      // Median taman berumput & bunga membentang jauh di tengah jalan raya!
      pasangMedianJalan(akar, pasang, tex, 0.2, -13.5, -50);

      // Trotoar kiri & kanan mulai dari z = -7.2 (membuka jalan simpang bersih lebar 6.2m di z = -1.0..-7.2!)
      terapkanPBR(pasang(akar, [6.4, 0.2, 46], '#ffffff', [-8.1, -0.095, -30.2], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.72, roughness: 0.82 });
      pasang(akar, [0.34, 0.012, 46], '#ffffff', [-5.42, 0.006, -30.2], { sudut: 0, garis: false, peta: tex.guidingBlock });
      pasangKanstin(akar, pasang, tex, -4.9, -30.2, 46, true);
      pasangKanstin(akar, pasang, tex, -8.1, -7.2, 6.4, false);

      terapkanPBR(pasang(akar, [6.4, 0.2, 46], '#ffffff', [8.5, -0.095, -30.2], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.72, roughness: 0.82 });
      pasang(akar, [0.34, 0.012, 46], '#ffffff', [5.82, 0.006, -30.2], { sudut: 0, garis: false, peta: tex.guidingBlock });
      pasangKanstin(akar, pasang, tex, 5.3, -30.2, 46, true);
      pasangKanstin(akar, pasang, tex, 8.5, -7.2, 6.4, false);

      // Lampu lalu lintas + hitung mundur tepat di sudut perempatan (bebas jalur belok!)
      pasangLampuMerah(akar, kelompok, pasang, gambarDi, -4.85, -7.45, 0.22, '42');
      pasangLampuMerah(akar, kelompok, pasang, gambarDi, 5.25, -12.8, Math.PI - 0.15, '18');

      // Barisan tiang lampu jalan ganda mengecil ke kejauhan
      for (const zL of [-14.5, -22.5, -30.5, -38.5, -46.5]) {
        pasangLampuJalanGanda(akar, pasang, 0.2, zL, 4.9);
      }

      // Bollard merah-putih khas trotoar
      for (const bx of [-4.1, -3.1, -2.1, 2.2, 3.2, 4.2]) {
        pasangBollard(akar, pasang, bx, -0.82, '#c84b3e');
      }
      for (const bz of [-13.5, -16.5, -19.5, -23.5]) {
        pasangBollard(akar, pasang, -4.72, bz, '#c84b3e');
        pasangBollard(akar, pasang, 5.12, bz, '#c84b3e');
      }

      // Plang nama jalan khas Indonesia
      pasangPapanJalan(akar, kelompok, pasang, gambarDi, -4.4, -0.6, 'JL. SENJA RAYA', 0.28);

      // Halte Kota di sisi kanan trotoar depan (memberi ruang tengah lega untuk tokoh utama!)
      const halte = kelompok();
      halte.position.set(3.15, 0, -0.25);
      akar.add(halte);
      pasang(halte, [2.75, 0.14, 1.15], '#34585c', [0, 2.38, 0], { sudut: 0.06 });
      pasang(halte, [0.1, 2.32, 0.1], '#2e333c', [-1.22, 1.16, -0.38], { sudut: 0.2 });
      pasang(halte, [0.1, 2.32, 0.1], '#2e333c', [1.22, 1.16, -0.38], { sudut: 0.2 });
      const kacaHalte = pasang(halte, [2.36, 1.62, 0.05], '#c9dde8', [0, 1.24, -0.38], { sudut: 0 });
      kacaHalte.material = bahanKacaRefraksi('#c9dde8', 0.36);
      pasang(halte, [1.56, 0.72, 0.04], '#2c313b', [0, 1.48, -0.33], { sudut: 0, garis: false });
      gambarDi(halte, [1.46, 0.62], (c, w, h) => {
        c.fillStyle = '#f2f5f7'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#2d5a5e'; c.fillRect(0, 0, w, h * 0.40);
        c.fillStyle = '#ffffff'; c.font = 'bold 92px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('HALTE SENJA', w / 2, h * 0.21);
        c.fillStyle = '#2f3540'; c.font = 'bold 76px Arial';
        c.fillText('06:00 - 21:00', w / 2, h * 0.72);
      }, [0, 1.48, -0.30]);
      terapkanPBR(pasang(halte, [1.85, 0.09, 0.42], '#ffffff', [0, 0.48, 0.04], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.65 });
      for (const kx of [-0.72, 0.72]) pasang(halte, [0.09, 0.46, 0.34], '#42464f', [kx, 0.23, 0.04], { sudut: 0.15 });

      // Gerobak kopi hangat dengan PAYUNG KUBAH LENGKUNG BARU di sisi kiri trotoar depan + tong sampah pilah
      pasangPayungGerobak(akar, kelompok, pasang, gambarDi, tex, -3.45, 0.25, 0.20, 'KOPI SENJA');
      pasangTongSampah(akar, pasang, -5.85, -0.35);

      // Deretan ruko & gedung bertingkat di sisi kiri (PBR plester + fasad di x = -8.2, mulai rapi belakang simpang!)
      const bangunanKiri = [
        [-10.4, -10.2, 4.4, 5.2, 3.8, tex.plesterPutih, '#2f7282', 'APOTEK SEHAT', false],
        [-10.5, -16.8, 4.6, 8.2, 4.6, tex.plesterTerrakota, '#c96b45', 'TOKO BUKU', true],
        [-10.7, -24.4, 5.0, 10.5, 5.6, tex.gedungKaca, null, null, false],
        [-11.0, -33.4, 5.6, 13.0, 6.4, tex.gedungKaca, null, null, false],
      ];
      for (const [bx, bz, bw, bh, bd, pTex, awn, sign, bertingkatKaca] of bangunanKiri) {
        if (bertingkatKaca) {
          const hPod = 4.8;
          terapkanPBR(pasang(akar, [bw, hPod, bd], '#ffffff', [bx, hPod / 2, bz], { sudut: 0, garis: false, peta: pTex }), 'plester', { normalScale: 0.55 });
          pasang(akar, [bw + 0.14, 0.18, bd + 0.14], '#d0d7df', [bx, hPod + 0.09, bz], { sudut: 0, garis: false });
          pasang(akar, [bw - 0.16, bh - hPod, bd - 0.16], '#ffffff', [bx, hPod + (bh - hPod) / 2, bz], { sudut: 0, garis: false, peta: tex.gedungKaca });
          pasang(akar, [bw + 0.04, 0.22, bd + 0.04], '#c7cfd8', [bx, bh + 0.11, bz], { sudut: 0, garis: false });
        } else {
          const bMesh = pasang(akar, [bw, bh, bd], '#ffffff', [bx, bh / 2, bz], { sudut: 0, garis: false, peta: pTex });
          if (pTex !== tex.gedungKaca) terapkanPBR(bMesh, 'plester', { normalScale: 0.55 });
          pasang(akar, [bw + 0.16, 0.22, bd + 0.16], '#c7cfd8', [bx, bh + 0.11, bz], { sudut: 0, garis: false });
        }
        const xFasad = bx + bw / 2;
        if (awn) {
          pasang(akar, [0.06, 1.96, bd * 0.52], '#ffffff', [xFasad + 0.01, 0.98, bz], { sudut: 0, peta: tex.kaca });
          pasang(akar, [0.68, 0.14, bd * 0.72], awn, [xFasad + 0.32, 2.26, bz], { sudut: 0.06 });
          pasang(akar, [0.08, 1.06, 1.28], '#ffffff', [xFasad + 0.02, 3.82, bz], { sudut: 0, peta: tex.kaca });
        }
        if (sign) {
          pasang(akar, [0.08, 0.46, 2.48], '#232932', [xFasad + 0.04, 2.66, bz], { sudut: 0, garis: false });
          gambarDi(akar, [2.38, 0.40], (c, w, h) => {
            c.fillStyle = awn; c.fillRect(0, 0, w, h);
            c.strokeStyle = '#fff6e0'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
            c.fillStyle = '#fff9eb'; c.font = 'bold 100px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(sign, w / 2, h / 2 + 4);
          }, [xFasad + 0.086, 2.66, bz], 90);
        }
      }

      // Deretan ruko & gedung bertingkat di sisi kanan (PBR plester + fasad di x = +8.6)
      const bangunanKanan = [
        [10.8, -10.2, 4.4, 4.8, 4.0, tex.plesterKrem, '#387564', 'KOPI & ROTI', false],
        [11.0, -16.8, 4.8, 8.6, 4.8, tex.plesterPutih, '#c9883b', 'BANK KOTA', true],
        [11.2, -24.6, 5.2, 11.4, 5.8, tex.gedungKaca, null, null, false],
        [11.5, -33.8, 5.8, 14.5, 6.6, tex.gedungKaca, null, null, false],
      ];
      for (const [bx, bz, bw, bh, bd, pTex, awn, sign, bertingkatKaca] of bangunanKanan) {
        if (bertingkatKaca) {
          const hPod = 4.8;
          terapkanPBR(pasang(akar, [bw, hPod, bd], '#ffffff', [bx, hPod / 2, bz], { sudut: 0, garis: false, peta: pTex }), 'plester', { normalScale: 0.55 });
          pasang(akar, [bw + 0.14, 0.18, bd + 0.14], '#d0d7df', [bx, hPod + 0.09, bz], { sudut: 0, garis: false });
          pasang(akar, [bw - 0.16, bh - hPod, bd - 0.16], '#ffffff', [bx, hPod + (bh - hPod) / 2, bz], { sudut: 0, garis: false, peta: tex.gedungKaca });
          pasang(akar, [bw + 0.04, 0.22, bd + 0.04], '#c7cfd8', [bx, bh + 0.11, bz], { sudut: 0, garis: false });
        } else {
          const bMesh = pasang(akar, [bw, bh, bd], '#ffffff', [bx, bh / 2, bz], { sudut: 0, garis: false, peta: pTex });
          if (pTex !== tex.gedungKaca) terapkanPBR(bMesh, 'plester', { normalScale: 0.55 });
          pasang(akar, [bw + 0.16, 0.22, bd + 0.16], '#c7cfd8', [bx, bh + 0.11, bz], { sudut: 0, garis: false });
        }
        const xFasad = bx - bw / 2;
        if (awn) {
          pasang(akar, [0.06, 1.96, bd * 0.52], '#ffffff', [xFasad - 0.01, 0.98, bz], { sudut: 0, peta: tex.kaca });
          pasang(akar, [0.68, 0.14, bd * 0.72], awn, [xFasad - 0.32, 2.26, bz], { sudut: 0.06 });
          pasang(akar, [0.08, 1.06, 1.28], '#ffffff', [xFasad - 0.02, 3.82, bz], { sudut: 0, peta: tex.kaca });
        }
        if (sign) {
          pasang(akar, [0.08, 0.46, 2.48], '#232932', [xFasad - 0.04, 2.66, bz], { sudut: 0, garis: false });
          gambarDi(akar, [2.38, 0.40], (c, w, h) => {
            c.fillStyle = awn; c.fillRect(0, 0, w, h);
            c.strokeStyle = '#fff6e0'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
            c.fillStyle = '#fff9eb'; c.font = 'bold 100px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(sign, w / 2, h / 2 + 4);
          }, [xFasad - 0.086, 2.66, bz], -90);
        }
      }

      // Gedung cakrawala tinggi di kejauhan (membuka koridor langit awan lukis di tengah jalan)
      pasangGedungTinggi(akar, pasang, tex, -11.6, -45, 6.4, 15, 5.0, '#e3edf5', true);
      pasangGedungTinggi(akar, pasang, tex, 12.0, -47, 6.8, 17, 5.4, '#e6eef5', true);

      // Pohon peneduh ber-SSS, bangku trotoar, meja kafe luar KOPI & ROTI, & tong sampah di zona tepi trotoar lebar!
      const p1 = pasangPohonRimbun(akar, kelompok, pasang, -5.65, -13.2, 0.80, 'teduh');
      const p2 = pasangPohonRimbun(akar, kelompok, pasang, 6.05, -8.2, 0.88, 'palem');
      pasangPohonRimbun(akar, kelompok, pasang, -5.65, -20.6, 0.86, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, 6.05, -20.8, 0.86, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, -5.75, -29.0, 0.92, 'palem');
      pasangPohonRimbun(akar, kelompok, pasang, 6.05, -29.2, 0.88, 'palem');
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, -5.75, -16.8, Math.PI / 2);
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, 6.10, -16.8, -Math.PI / 2);
      pasangMejaKafeLuar(akar, kelompok, pasang, tex, 7.95, -10.2);
      pasangTongSampah(akar, pasang, 5.95, -13.0);

      // Berkas Sinar Volumetrik (Volumetric Fog / God-Rays) melintas lembut di atas jalan raya!
      _sinarPerempatan = [
        pasangSinarVolumetrik(akar, [-1.5, 4.6, -9.5], { lebar: 4.2, tinggi: 10.5, warna: '#ffe8bd', opasitas: 0.13, miringZ: -0.34, miringX: 0.10 }),
        pasangSinarVolumetrik(akar, [2.2, 5.0, -18.5], { lebar: 4.8, tinggi: 11.5, warna: '#ffe2ad', opasitas: 0.12, miringZ: -0.32, miringX: 0.08 }),
        pasangSinarVolumetrik(akar, [-2.4, 5.4, -27.0], { lebar: 5.2, tinggi: 12.0, warna: '#ffdfa8', opasitas: 0.10, miringZ: -0.30, miringX: 0.08 }),
      ];

      // Sepeda & Motor TERKUNCI terparkir rapi di tepi ruko & trotoar
      pasangKendaraan2(akar, -4.95, 0.55, 0.65, 'sepedaKota', '#2f7d6e');
      pasangKendaraan2(akar, 5.25, 0.35, -0.55, 'motorBebek', '#297a54');
      pasangKendaraan2(akar, 7.85, -12.6, -1.25, 'motorVespa', '#e2b24a');
      pasangKendaraan2(akar, -7.75, -15.4, 0.35, 'sepedaGunung', '#d14b3a');

      // ===== LALU LINTAS JALUR BELOK 90° MULUS (ANTI POPPING / TIDAK PERNAH HILANG MENDADAK!) =====
      // Semua jalur mulai & berakhir di luar layar (±28m) atau jauh di dalam kabut cakrawala (z = -56m)!
      const jalurKiriMobil = buatJalurKendaraan([
        { x: 28, z: -5.8 }, { x: -2.55, z: -5.8, r: 4.2 }, { x: -2.55, z: -56 },
      ]);
      const jalurKiriMotor = buatJalurKendaraan([
        { x: -28, z: -3.5 }, { x: -3.95, z: -3.5, r: 2.8 }, { x: -3.95, z: -56 },
      ]);
      const jalurKananMobil = buatJalurKendaraan([
        { x: 2.85, z: -56 }, { x: 2.85, z: -3.4, r: 3.4 }, { x: 28, z: -3.4 },
      ]);
      const jalurKananMotor = buatJalurKendaraan([
        { x: 4.15, z: -56 }, { x: 4.15, z: -5.4, r: 3.6 }, { x: -28, z: -5.4 },
      ]);
      const jalurLintasKanan = buatJalurKendaraan([
        { x: -28, z: -3.1 }, { x: 28, z: -3.1 },
      ]);
      const jalurLintasKiri = buatJalurKendaraan([
        { x: 28, z: -5.9 }, { x: -28, z: -5.9 },
      ]);

      const mJalurKiri1 = pasangMobilKota(akar, kelompok, pasang, 0, -56, Math.PI, '#c9563c', 'suvModern');
      const mJalurKiri2 = pasangMobilKota(akar, kelompok, pasang, 0, -56, Math.PI, '#e5e1d6', 'mpvKeluarga');
      const mJalurKanan1 = pasangMobilKota(akar, kelompok, pasang, 0, -56, 0, '#2f7a96', 'sedanKota');
      const mJalurKanan2 = pasangMobilKota(akar, kelompok, pasang, 0, -56, 0, '#2f8599', 'angkotKota');
      const mLintasDepan = pasangMobilKota(akar, kelompok, pasang, -28, -3.1, Math.PI / 2, '#e0a42b', 'hatchback');

      const motKiri = pasangKendaraan2(akar, -28, -3.5, Math.PI, 'motorSkutik', '#2e6c94', { baju: '#d96b43', warnaHijab: '#232830' });
      const sepKiri = pasangKendaraan2(akar, -28, -3.5, Math.PI, 'sepedaGunung', '#d14b3a', { baju: '#4b7a5e', warnaHijab: '#c8583e' });
      const motKanan1 = pasangKendaraan2(akar, 4.15, -56, 0, 'motorBebek', '#297a54', { baju: '#2e7d52', gayaRambut: 'helmOjek' });
      const motKanan2 = pasangKendaraan2(akar, 4.15, -56, 0, 'motorVespa', '#e2b24a', { baju: '#c97b63', warnaHijab: '#f2eadb' });
      const motLintas = pasangKendaraan2(akar, 28, -5.9, -Math.PI / 2, 'motorSkutik', '#c94c42', { baju: '#365878', warnaHijab: '#2a303a' });

      _mobilPerempatan = [
        { ...mJalurKiri1, jalur: jalurKiriMobil, s0: 36.0, kec: 4.3, rBan: 0.36 },
        { ...mJalurKiri2, jalur: jalurKiriMobil, s0: 58.0, kec: 4.3, rBan: 0.31 },
        { ...mJalurKanan1, jalur: jalurKananMobil, s0: 36.0, kec: 4.5, rBan: 0.30 },
        { ...mJalurKanan2, jalur: jalurKananMobil, s0: 14.0, kec: 4.5, rBan: 0.30 },
        { ...mLintasDepan, jalur: jalurLintasKanan, s0: 14.0, kec: 4.8, rBan: 0.29 },
        { ...motKiri, jalur: jalurKiriMotor, s0: 32.0, kec: 5.0 },
        { ...sepKiri, jalur: jalurKiriMotor, s0: 52.0, kec: 2.6 },
        { ...motKanan1, jalur: jalurKananMotor, s0: 41.0, kec: 5.2 },
        { ...motKanan2, jalur: jalurKananMotor, s0: 19.0, kec: 4.5 },
        { ...motLintas, jalur: jalurLintasKiri, s0: 2.0, kec: 5.2 },
      ];

      // ===== 19 WARGA KOTA RESMI (100% BONEKA buatTokoh + ASET ACAK UNIK DARI karakter.js!) =====
      resetPenghitungWarga();
      _wargaPerempatan = [];
      const tambahWarga = (opsi, pos, arahDeg, cfg) => {
        const { tokoh, ekspresi } = buatWargaKota(opsi);
        akar.add(tokoh.akar);
        const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
        _wargaPerempatan.push(item);
        return item;
      };

      // A. Penjual bercelemek & Pembeli kopi di gerobak KOPI SENJA (trotoar depan kiri)
      tambahWarga({ seed: 101, peran: 'penjual', ekspresi: 'senang' }, [-3.58, 0, -0.34], 14, { mode: 'penjual', fasa: 0.4 });
      tambahWarga({ seed: 102, peran: 'umum', bawaan: 'kopi', ekspresi: 'senang' }, [-3.10, 0, 1.00], 190, { mode: 'ngobrol', pegangKopi: true, fasa: 1.2 });

      // B. 2 Penumpang duduk presisi anti-tembus (yKursi=0.525, maju 5cm dari tengah bangku!) + 1 berdiri cek HP di HALTE SENJA
      tambahWarga({ seed: 103, peran: 'duduk', gender: 'cewek', bawaan: 'hp', ekspresi: 'penasaran' }, [2.72, 0, -0.16], 10, { mode: 'duduk', yKursi: 0.525, lihatHP: true, fasa: 0.2 });
      tambahWarga({ seed: 104, peran: 'duduk', gender: 'cowok', ekspresi: 'tenang' }, [3.56, 0, -0.16], -10, { mode: 'duduk', yKursi: 0.525, fasa: 2.1 });
      tambahWarga({ seed: 105, peran: 'umum', bawaan: 'hp', ekspresi: 'penasaran' }, [4.70, 0, 0.25], -26, { mode: 'hp', fasa: 1.5 });

      // C. 2 Pengunjung duduk anti-tembus di kursi kafe luar KOPI & ROTI (kursi di z=-9.42 & -10.98, yKursi=0.48)
      tambahWarga({ seed: 106, peran: 'duduk', gender: 'cewek', ekspresi: 'senang' }, [7.95, 0, -9.47], 180, { mode: 'duduk', yKursi: 0.48, fasa: 0.7 });
      tambahWarga({ seed: 107, peran: 'duduk', gender: 'cowok', ekspresi: 'senang' }, [7.95, 0, -10.93], 0, { mode: 'duduk', yKursi: 0.48, fasa: 2.5 });

      // D. 2 Teman mengobrol di depan APOTEK SEHAT + 2 warga duduk rapi di bangku kanan & kiri trotoar (yKursi=0.49)
      tambahWarga({ seed: 108, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-7.55, 0, -9.72], 168, { mode: 'ngobrol', fasa: 0.9 });
      tambahWarga({ seed: 109, peran: 'umum', gender: 'cowok', bawaan: 'kopi', ekspresi: 'senang' }, [-7.55, 0, -10.68], 12, { mode: 'ngobrol', pegangKopi: true, fasa: 2.3 });
      tambahWarga({ seed: 110, peran: 'duduk', gender: 'cewek', bawaan: 'hp', ekspresi: 'tenang' }, [6.04, 0, -16.8], -90, { mode: 'duduk', yKursi: 0.49, lihatHP: true, fasa: 1.7 });
      tambahWarga({ seed: 111, peran: 'duduk', gender: 'cowok', bawaan: 'kopi', ekspresi: 'senang' }, [-5.69, 0, -16.8], 90, { mode: 'duduk', yKursi: 0.49, fasa: 0.6 });

      // E. 8 PEJALAN KAKI UNIK berlalu-lalang aktif di kedua trotoar lebar (aman belakang simpang z <= -8.4) & zebra cross!
      tambahWarga({ seed: 112, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [-6.45, 0, -12.5], 0, { mode: 'jalan', sumbu: 'z', awal: -12.5, batasA: -40.0, batasB: -8.4, kec: 1.35, fasa: 0.3 });
      tambahWarga({ seed: 113, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [-6.45, 0, -25.5], 0, { mode: 'jalan', sumbu: 'z', awal: -25.5, batasA: -40.0, batasB: -8.4, kec: 1.45, fasa: 2.0 });
      tambahWarga({ seed: 114, peran: 'umum', gender: 'cewek', bawaan: 'kopi', ekspresi: 'senang' }, [-7.25, 0, -10.0], 180, { mode: 'jalan', sumbu: 'z', awal: -10.0, batasA: -8.4, batasB: -40.0, kec: -1.30, pegangKopi: true, fasa: 1.1 });
      tambahWarga({ seed: 115, peran: 'umum', gender: 'cowok', bawaan: 'belanja', ekspresi: 'tenang' }, [-7.25, 0, -22.0], 180, { mode: 'jalan', sumbu: 'z', awal: -22.0, batasA: -8.4, batasB: -40.0, kec: -1.40, fasa: 3.1 });

      tambahWarga({ seed: 116, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [6.75, 0, -11.5], 180, { mode: 'jalan', sumbu: 'z', awal: -11.5, batasA: -8.4, batasB: -40.0, kec: -1.35, fasa: 0.8 });
      tambahWarga({ seed: 117, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [6.75, 0, -25.5], 180, { mode: 'jalan', sumbu: 'z', awal: -25.5, batasA: -8.4, batasB: -40.0, kec: -1.45, fasa: 2.6 });
      tambahWarga({ seed: 118, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [7.45, 0, -17.0], 0, { mode: 'jalan', sumbu: 'z', awal: -17.0, batasA: -40.0, batasB: -8.4, kec: 1.30, fasa: 1.9 });

      // Pejalan kaki menyeberang di zebra cross (z = -1.95) & trotoar depan (z = 3.25)
      tambahWarga({ seed: 119, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [-2.2, 0, -1.95], 90, { mode: 'jalan', sumbu: 'x', awal: -2.2, batasA: -14.0, batasB: 14.0, kec: 1.35, fasa: 0.5 });
      tambahWarga({ seed: 120, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [4.2, 0, 3.25], -90, { mode: 'jalan', sumbu: 'x', awal: 4.2, batasA: -16.0, batasB: 16.0, kec: -1.30, fasa: 1.4 });
      gerakWarga(_wargaPerempatan, 0);

      // Lampu jalan depan & pendar emissive bloom malam (bebas dari pohon & halte)
      pasang(akar, [0.12, 3.85, 0.12], '#343a44', [-1.85, 1.92, -0.78], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.75, 0.08, 0.08], '#343a44', [-1.52, 3.78, -0.78], { sudut: 0.3 });
      pasang(akar, [0.28, 0.28, 0.28], '#fff4c8', [-1.18, 3.64, -0.78], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
      const haloLampu = pasang(akar, [0.46, 0.46, 0.46], '#ffebb0', [-1.18, 3.64, -0.78], { bentuk: 'bulat', sudut: 0.95, sinar: true, garis: false, bayang: false });
      haloLampu.material.transparent = true; haloLampu.material.opacity = 0.14;

      const hujan = pasangHujan(akar, kelompok, pasang);
      const sepeda = pasangSepeda(akar);
      const motorOjek = pasangMotorOjek(akar);
      return { halte, haloLampu, hujan, sepeda, motorOjek, tajukPohon: [p1.tajuk, p2.tajuk] };
    },
    gerak: (T) => {
      for (const m of _mobilPerempatan) {
        const s = m.s0 + T * m.kec;
        const pt = m.jalur.titikPada(s);
        m.grup.position.set(pt.x, 0, pt.z);
        m.grup.rotation.y = pt.rotY;
        const putar = s / (m.rBan || 0.31);
        for (const r of m.roda) r.rotation.x = putar;
        if (m.peng) updatePengendara(m.peng, T, m.kec);
      }
      gerakWarga(_wargaPerempatan, T);
      gerakCaustics(_causticsPerempatan, T);
      gerakSinarVolumetrik(_sinarPerempatan, T);
    },
  },

  // ---------- 2. SUDUT RUKO KAMPUNG BERTEKSTUR & HIDUP ----------
  sudutRuko: {
    cahaya: ['pagi', 'siang', 'sore', 'malam', 'hujan'],
    kamera: { dari: [1.4, 1.65, 6.2], lihat: [-0.2, 1.15, -0.4], fov: 35 },
    berdiri: [0, 0, 0.6],
    bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);

      // Trotoar ubin DIPERLUAS (5.4m lebar!) + PBR + guiding block kuning + kanstin beton + jalan aspal depan lebar (±30m!)
      terapkanPBR(pasang(akar, [58, 0.2, 5.4], '#ffffff', [0, -0.1, 1.0], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.72 });
      pasang(akar, [58, 0.012, 0.34], '#ffffff', [0, 0.002, 3.25], { sudut: 0, garis: false, peta: tex.guidingBlock });
      terapkanPBR(pasang(akar, [60, 0.2, 8.0], '#ffffff', [0, -0.104, 7.6], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.85, roughness: 0.76 });
      pasangKanstin(akar, pasang, tex, 0, 3.7, 30, false);
      for (let i = -8; i <= 8; i++) {
        pasang(akar, [1.05, 0.006, 0.11], '#e6dec8', [i * 2.4, 0.001, 6.2], { sudut: 0, garis: false });
      }
      _causticsRuko = [
        pasangGenanganCaustics(akar, -1.8, 4.9, 2.5, 1.35, { rotY: 0.10, opasitasRef: 0.62, opasitasCaustics: 0.38 }),
        pasangGenanganCaustics(akar, 3.6, 5.4, 2.2, 1.25, { rotY: -0.14, opasitasRef: 0.58, opasitasCaustics: 0.34 }),
      ];

      // Ruko utama (krem & hijau) dengan PBR plester & genteng, jendela tajam, AC, kanopi belang, & signage
      terapkanPBR(pasang(akar, [3.9, 4.2, 2.8], '#ffffff', [-2.25, 2.1, -2.5], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.55 });
      terapkanPBR(pasang(akar, [4.2, 0.72, 3.1], '#ffffff', [-2.25, 4.52, -2.5], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.75 });
      terapkanPBR(pasang(akar, [4.4, 4.4, 2.8], '#ffffff', [2.15, 2.2, -2.5], { sudut: 0, peta: tex.plesterHijau }), 'plester', { normalScale: 0.55 });
      terapkanPBR(pasang(akar, [4.7, 0.72, 3.1], '#ffffff', [2.15, 4.72, -2.5], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.75 });
      // Ruko tetangga kiri & kanan + gedung bertingkat di belakang
      terapkanPBR(pasang(akar, [3.8, 3.9, 2.6], '#ffffff', [-6.2, 1.95, -2.7], { sudut: 0, peta: tex.plesterTerrakota }), 'plester', { normalScale: 0.5 });
      terapkanPBR(pasang(akar, [4.0, 0.65, 2.9], '#ffffff', [-6.2, 4.2, -2.7], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.7 });
      terapkanPBR(pasang(akar, [4.0, 4.0, 2.6], '#ffffff', [6.4, 2.0, -2.7], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.5 });
      terapkanPBR(pasang(akar, [4.2, 0.65, 2.9], '#ffffff', [6.4, 4.3, -2.7], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.7 });
      pasangGedungTinggi(akar, pasang, tex, -4.5, -14.5, 5.8, 12.5, 4.6, '#e2ebf2', true);
      pasangGedungTinggi(akar, pasang, tex, 4.8, -16.0, 6.2, 14.5, 4.8, '#e6eef5', true);

      // Pintu kayu & jendela kaca tajam (jendela lantai 2 dinaikkan ke y=3.44 -> 22 cm bersih di atas papan nama!)
      pasang(akar, [0.96, 1.95, 0.08], '#ffffff', [-2.95, 0.98, -1.08], { sudut: 0, peta: tex.kayu });
      pasang(akar, [1.28, 1.05, 0.08], '#ffffff', [-1.45, 1.28, -1.08], { sudut: 0, peta: tex.kaca });
      for (const jx of [-2.95, -1.45, 1.15, 2.95]) {
        pasang(akar, [0.94, 0.92, 0.08], '#ffffff', [jx, 3.44, -1.08], { sudut: 0, peta: tex.kaca });
      }
      // Kanopi belang (y=2.18, bebas di bawah papan nama!)
      for (let i = 0; i < 6; i++) {
        const k1 = pasang(akar, [0.64, 0.09, 0.92], i % 2 ? '#faf3e4' : '#c95c42', [-3.85 + i * 0.64, 2.18, -0.78], { sudut: 0.08 });
        k1.rotation.x = 0.24;
      }
      for (let i = 0; i < 7; i++) {
        const k2 = pasang(akar, [0.62, 0.09, 0.92], i % 2 ? '#faf3e4' : '#356d5c', [0.3 + i * 0.62, 2.18, -0.78], { sudut: 0.08 });
        k2.rotation.x = 0.24;
      }
      // Papan nama 3D berbingkai untuk warung & gang (y=2.40..2.76 -> bebas dari kanopi & 22 cm di bawah jendela!)
      pasang(akar, [1.94, 0.42, 0.08], '#232932', [-2.25, 2.58, -1.06], { sudut: 0, garis: false });
      gambarDi(akar, [1.84, 0.36], (c, w, h) => {
        c.fillStyle = '#c8583e'; c.fillRect(0, 0, w, h);
        c.strokeStyle = '#faf3e4'; c.lineWidth = 12; c.strokeRect(10, 10, w - 20, h - 20);
        c.fillStyle = '#fff9ee'; c.font = 'bold 100px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('WARUNG SENJA', w / 2, h / 2 + 4);
      }, [-2.25, 2.58, -1.015]);
      pasang(akar, [1.74, 0.40, 0.08], '#232932', [2.15, 2.58, -1.06], { sudut: 0, garis: false });
      gambarDi(akar, [1.64, 0.34], (c, w, h) => {
        c.fillStyle = '#295748'; c.fillRect(0, 0, w, h);
        c.strokeStyle = '#e5cf99'; c.lineWidth = 12; c.strokeRect(10, 10, w - 20, h - 20);
        c.fillStyle = '#faf3e4'; c.font = 'bold 100px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('GANG RT 04', w / 2, h / 2 + 4);
      }, [2.15, 2.58, -1.015]);

      // Unit AC outdoor rapi, bangku kayu, tong sampah, & bollard di tepi trotoar lebar (z=3.45)
      for (const ax of [-2.20, 2.05]) {
        pasang(akar, [0.58, 0.40, 0.26], '#e5dfd2', [ax, 3.44, -0.96], { sudut: 0.10 });
        pasang(akar, [0.22, 0.22, 0.05], '#393e48', [ax - 0.1, 3.44, -0.82], { bentuk: 'bulat', sudut: 0.85, garis: false });
      }
      terapkanPBR(pasang(akar, [1.55, 0.08, 0.44], '#ffffff', [1.75, 0.46, -0.35], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.65 });
      for (const bx of [1.15, 2.35]) pasang(akar, [0.09, 0.44, 0.36], '#523b2c', [bx, 0.22, -0.35], { sudut: 0.12 });
      for (const bx of [-3.6, -2.0, 2.0, 3.6]) pasangBollard(akar, pasang, bx, 3.48, '#c84b3e');
      pasangTongSampah(akar, pasang, 4.45, -0.45);

      // Tiang listrik di ujung jauh kiri & kanan, pohon ber-SSS, & gerobak ES TEH berpayung kubah
      pasangTiangListrik(akar, pasang, [-6.4, 6.4], -0.42);
      const ph1 = pasangPohonRimbun(akar, kelompok, pasang, 4.45, 2.55, 0.86, 'teduh');
      const ph2 = pasangPohonRimbun(akar, kelompok, pasang, -4.85, 2.55, 0.92, 'palem');
      pasangPayungGerobak(akar, kelompok, pasang, gambarDi, tex, -2.95, 0.30, 0.12, 'ES TEH');

      _sinarRuko = [
        pasangSinarVolumetrik(akar, [-1.4, 4.2, 0.4], { lebar: 3.6, tinggi: 8.8, warna: '#ffe6b8', opasitas: 0.11, miringZ: -0.32, miringX: 0.10 }),
        pasangSinarVolumetrik(akar, [2.6, 4.5, 1.2], { lebar: 3.8, tinggi: 9.2, warna: '#ffe2ac', opasitas: 0.10, miringZ: -0.30, miringX: 0.10 }),
      ];

      // Motor & Sepeda TERKUNCI parkir rapi di depan ruko!
      pasangKendaraan2(akar, 3.55, -0.15, 0.85, 'motorBebek', '#297a54');
      pasangKendaraan2(akar, -4.65, -0.25, -0.75, 'sepedaKota', '#2f7d6e');

      // Lampu jalan malam di tepi trotoar depan kiri (emissive bloom!)
      pasang(akar, [0.11, 3.65, 0.11], '#333842', [-1.45, 1.82, 2.95], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.65, 0.07, 0.07], '#333842', [-1.15, 3.58, 2.95], { sudut: 0.3 });
      pasang(akar, [0.26, 0.26, 0.26], '#fff4c8', [-0.86, 3.45, 2.95], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
      const haloLampu = pasang(akar, [0.46, 0.46, 0.46], '#ffebb0', [-0.86, 3.45, 2.95], { bentuk: 'bulat', sudut: 0.95, sinar: true, garis: false, bayang: false });
      haloLampu.material.transparent = true; haloLampu.material.opacity = 0.14;

      // Kendaraan terkunci dengan rentang ±28m penuh di luar layar (ANTI POPPING!)
      const mRuko1 = pasangMobilKota(akar, kelompok, pasang, -12, 7.6, Math.PI / 2, '#2f7a96', 'sedanKota');
      const mRuko2 = pasangMobilKota(akar, kelompok, pasang, 14, 7.6, Math.PI / 2, '#2f8599', 'angkotKota');
      const motRuko = pasangKendaraan2(akar, 11.0, 5.1, -Math.PI / 2, 'motorSkutik', '#2e6c94', { baju: '#d96b43', warnaHijab: '#232830' });
      const sepRuko = pasangKendaraan2(akar, -8.0, 4.7, Math.PI / 2, 'sepedaGunung', '#d14b3a', { baju: '#4b7a5e', warnaHijab: '#e0a42b' });
      _mobilRuko = [
        { ...mRuko1, x0: -9.5, batasA: -28, batasB: 28, kec: 4.5, rBan: 0.30 },
        { ...mRuko2, x0: 14.5, batasA: -28, batasB: 28, kec: 4.5, rBan: 0.30 },
        { ...motRuko, x0: 11.5, batasA: -28, batasB: 28, kec: -5.0 },
        { ...sepRuko, x0: -7.5, batasA: -28, batasB: 28, kec: 2.6 },
      ];

      // ===== 7 WARGA KAMPUNG RESMI (100% BONEKA buatTokoh + ASET ACAK UNIK!) =====
      resetPenghitungWarga();
      _wargaRuko = [];
      const tambahRuko = (opsi, pos, arahDeg, cfg) => {
        const { tokoh, ekspresi } = buatWargaKota(opsi);
        akar.add(tokoh.akar);
        const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
        _wargaRuko.push(item);
        return item;
      };
      // Penjual bercelemek & Pembeli di gerobak ES TEH
      tambahRuko({ seed: 201, peran: 'penjual', ekspresi: 'senang' }, [-3.05, 0, -0.32], 10, { mode: 'penjual', fasa: 0.6 });
      tambahRuko({ seed: 202, peran: 'umum', bawaan: 'kopi', ekspresi: 'senang' }, [-2.65, 0, 1.04], 188, { mode: 'ngobrol', pegangKopi: true, fasa: 1.4 });
      // 2 Tetangga duduk presisi anti-tembus di bangku depan GANG RT 04 (bangku di z=-0.35, yKursi=0.50 -> maju 5cm ke z=-0.30!)
      tambahRuko({ seed: 203, peran: 'duduk', gender: 'cewek', ekspresi: 'senang' }, [1.38, 0, -0.30], 14, { mode: 'duduk', yKursi: 0.50, fasa: 0.3 });
      tambahRuko({ seed: 204, peran: 'duduk', gender: 'cowok', bawaan: 'hp', ekspresi: 'penasaran' }, [2.12, 0, -0.30], -14, { mode: 'duduk', yKursi: 0.50, lihatHP: true, fasa: 2.0 });
      // 3 Pejalan kaki unik berlalu-lalang di trotoar lebar (z = 1.95 & z = 2.55)
      tambahRuko({ seed: 205, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-5.2, 0, 1.95], 90, { mode: 'jalan', sumbu: 'x', awal: -5.2, batasA: -14.5, batasB: 14.5, kec: 1.30, fasa: 0.5 });
      tambahRuko({ seed: 206, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [4.8, 0, 2.55], -90, { mode: 'jalan', sumbu: 'x', awal: 4.8, batasA: -14.5, batasB: 14.5, kec: -1.35, fasa: 1.8 });
      tambahRuko({ seed: 207, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [-0.8, 0, 2.55], -90, { mode: 'jalan', sumbu: 'x', awal: -0.8, batasA: -14.5, batasB: 14.5, kec: -1.25, fasa: 2.9 });
      gerakWarga(_wargaRuko, 0);

      const hujan = pasangHujan(akar, kelompok, pasang);
      const sepeda = pasangSepeda(akar);
      const motorOjek = pasangMotorOjek(akar);
      return { haloLampu, hujan, sepeda, motorOjek, tajukPohon: [ph1.tajuk, ph2.tajuk] };
    },
    gerak: (T) => {
      for (const m of _mobilRuko) {
        const span = Math.abs(m.batasB - m.batasA);
        m.grup.position.x = m.kec > 0
          ? m.batasA + (((m.x0 - m.batasA) + T * m.kec) % span)
          : m.batasB - (((m.batasB - m.x0) + T * Math.abs(m.kec)) % span);
        const putar = (T * Math.abs(m.kec)) / (m.rBan || 0.31);
        for (const r of m.roda) r.rotation.x = putar;
        if (m.peng) updatePengendara(m.peng, T, m.kec);
      }
      gerakWarga(_wargaRuko, T);
      gerakCaustics(_causticsRuko, T);
      gerakSinarVolumetrik(_sinarRuko, T);
    },
  },

  // ---------- 3. DALAM KEDAI / RUANG BERJENDELA TEMBUS PANDANG KE JALANAN LUAR! ----------
  dalamKedai: {
    cahaya: ['pagi', 'siang', 'sore', 'malam'],
    kamera: { dari: [1.35, 1.52, 3.85], lihat: [-0.25, 1.15, -0.6], fov: 36 },
    berdiri: [0, 0, 0.25],
    bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);

      // Lantai keramik hangat interior ber-PBR + Planar Reflection lembut!
      terapkanPBR(pasang(akar, [9.2, 0.2, 7.6], '#ffffff', [0, -0.1, 0.6], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.45, roughness: 0.35, metalness: 0.08 });
      pasangRefleksiLantai(akar, 0, 0.2, 8.8, 6.8, 0.20);

      // Dinding belakang BERLUBANG JENDELA BESAR (4 potong dinding mengelilingi jendela nyata!)
      pasang(akar, [9.2, 1.05, 0.22], '#f2eadb', [0, 0.525, -2.2], { sudut: 0 });
      pasang(akar, [9.2, 1.35, 0.22], '#f2eadb', [0, 3.425, -2.2], { sudut: 0 });
      pasang(akar, [3.15, 1.70, 0.22], '#f2eadb', [-3.025, 1.90, -2.2], { sudut: 0 });
      pasang(akar, [2.95, 1.70, 0.22], '#f2eadb', [3.125, 1.90, -2.2], { sudut: 0 });
      pasang(akar, [9.2, 0.10, 0.26], '#386e7a', [0, 1.03, -2.18], { sudut: 0, garis: false });
      pasang(akar, [0.22, 4.1, 7.6], '#ebe1cf', [-4.5, 2.05, 0.6], { sudut: 0 });
      pasang(akar, [0.22, 4.1, 7.6], '#ebe1cf', [4.5, 2.05, 0.6], { sudut: 0 });
      pasang(akar, [9.2, 0.2, 7.6], '#f7f2e8', [0, 4.1, 0.6], { sudut: 0, garis: false });

      // Kusen jendela kayu rapi + kaca refraksi fisik bening yang MENAMPAKKAN DUNIA LUAR!
      pasang(akar, [3.22, 0.09, 0.28], '#524032', [0.1, 1.07, -2.2], { sudut: 0 });
      pasang(akar, [3.22, 0.09, 0.28], '#524032', [0.1, 2.74, -2.2], { sudut: 0 });
      pasang(akar, [0.09, 1.74, 0.28], '#524032', [-1.46, 1.90, -2.2], { sudut: 0 });
      pasang(akar, [0.09, 1.74, 0.28], '#524032', [1.66, 1.90, -2.2], { sudut: 0 });
      pasang(akar, [0.07, 1.66, 0.14], '#524032', [0.1, 1.90, -2.2], { sudut: 0 });
      const kacaBening = pasang(akar, [3.08, 1.62, 0.02], '#d6eef8', [0.1, 1.90, -2.2], { sudut: 0, garis: false, bayang: false });
      kacaBening.material = bahanKacaRefraksi('#d6eef8', 0.18);

      // Sinar Volumetrik hangat menembus jendela ke atas meja kafe!
      _sinarKedai = [
        pasangSinarVolumetrik(akar, [0.15, 1.55, -0.95], { lebar: 2.3, tinggi: 3.4, warna: '#ffe6bc', opasitas: 0.14, miringZ: -0.22, miringX: 0.48 }),
      ];

      // ===== PEMANDANGAN 3D NYATA DI LUAR JENDELA (mobil melaju lewat di luar kaca, ±28m ANTI POPPING!) =====
      const teras = pasang(akar, [4.6, 0.22, 1.45], '#ffffff', [1.2, 2.68, -3.15], { sudut: 0, peta: tex.genteng });
      teras.rotation.x = 0.35;
      pasang(akar, [0.16, 2.55, 0.16], '#7a573c', [1.55, 1.28, -3.55], { sudut: 0.1 });
      pasang(akar, [58, 0.2, 14], '#ffffff', [0, -0.1, -9.5], { sudut: 0, garis: false, peta: tex.trotoar });
      pasang(akar, [60, 0.2, 14], '#ffffff', [0, -0.12, -16.5], { sudut: 0, garis: false, peta: tex.aspal });
      pasang(akar, [7.5, 0.72, 0.22], '#e8e0d0', [-0.6, 0.36, -5.2], { sudut: 0 });
      pasang(akar, [0.42, 1.38, 0.42], '#e8e0d0', [-0.45, 0.69, -5.2], { sudut: 0 });
      pasang(akar, [0.28, 0.28, 0.28], '#fff3cf', [-0.45, 1.52, -5.2], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
      pasang(akar, [2.4, 0.52, 0.08], '#316b55', [0.85, 0.88, -5.2], { sudut: 0 });
      // Pohon jauh dari teras & jauh dari tiang lampu!
      pasangPohonRimbun(akar, kelompok, pasang, -2.8, -7.8, 0.90, 'teduh');
      pasangLampuJalanGanda(akar, pasang, 1.6, -9.8, 4.4);
      // Mobil modern + Vespa & Sepeda terkunci melaju melewati jendela kafe (±28m ANTI POPPING!)
      const mKedai1 = pasangMobilKota(akar, kelompok, pasang, -6.0, -11.8, Math.PI / 2, '#e0a42b', 'hatchback');
      const mKedai2 = pasangMobilKota(akar, kelompok, pasang, 7.0, -14.2, -Math.PI / 2, '#c9563c', 'suvModern');
      const mKedai3 = pasangMobilKota(akar, kelompok, pasang, -22.0, -11.8, Math.PI / 2, '#e5e1d6', 'mpvKeluarga');
      const motKedai = pasangKendaraan2(akar, 3.0, -10.5, -Math.PI / 2, 'motorVespa', '#e2b24a', { baju: '#c97b63', warnaHijab: '#f2eadb' });
      const sepKedai = pasangKendaraan2(akar, -4.0, -9.2, Math.PI / 2, 'sepedaKota', '#2f7d6e', { baju: '#e0a94c', warnaHijab: '#36695c' });
      _mobilKedai = [
        { ...mKedai1, x0: -4.5, batasA: -28, batasB: 28, kec: 4.2, rBan: 0.29 },
        { ...mKedai2, x0: 5.5, batasA: -28, batasB: 28, kec: -4.6, rBan: 0.36 },
        { ...mKedai3, x0: -22.0, batasA: -28, batasB: 28, kec: 4.2, rBan: 0.31 },
        { ...motKedai, x0: 2.5, batasA: -28, batasB: 28, kec: -4.8 },
        { ...sepKedai, x0: -3.5, batasA: -28, batasB: 28, kec: 2.4 },
      ];
      // Pejalan kaki berlalu-lalang di trotoar luar jendela kafe (boneka resmi buatTokoh!)
      resetPenghitungWarga();
      _wargaKedai = [];
      const tambahKedai = (opsi, pos, arahDeg, cfg) => {
        const { tokoh, ekspresi } = buatWargaKota(opsi);
        akar.add(tokoh.akar);
        const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
        _wargaKedai.push(item);
        return item;
      };
      tambahKedai({ seed: 301, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [-3.0, 0, -6.4], 90, { mode: 'jalan', sumbu: 'x', awal: -3.0, batasA: -14.0, batasB: 14.0, kec: 1.30, fasa: 0.4 });
      tambahKedai({ seed: 302, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [2.5, 0, -7.0], -90, { mode: 'jalan', sumbu: 'x', awal: 2.5, batasA: -14.0, batasB: 14.0, kec: -1.35, fasa: 1.9 });
      gerakWarga(_wargaKedai, 0);

      pasangGedungTinggi(akar, pasang, tex, -4.8, -19.5, 5.4, 11.0, 4.5, '#e2ebf2', false);
      pasangGedungTinggi(akar, pasang, tex, 4.2, -20.5, 5.8, 12.5, 4.5, '#e8eef2', true);

      // ===== PERABOT INTERIOR HANGAT =====
      terapkanPBR(pasang(akar, [1.85, 0.09, 0.96], '#ffffff', [0, 0.76, -0.2], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.65, roughness: 0.46 });
      for (const mx of [-0.82, 0.82]) for (const mz of [-0.58, 0.18]) {
        pasang(akar, [0.09, 0.74, 0.09], '#5e3f2a', [mx, 0.37, mz], { sudut: 0.08 });
      }
      for (const [cx, cz, sndZ] of [[-0.62, -0.92, -1.16], [0.68, 0.52, 0.76]]) {
        pasang(akar, [0.54, 0.08, 0.50], '#3b6f8a', [cx, 0.48, cz], { sudut: 0.12 });
        pasang(akar, [0.54, 0.52, 0.07], '#3b6f8a', [cx, 0.76, sndZ], { sudut: 0.12 });
        for (const kx of [-0.21, 0.21]) for (const kz of [-0.19, 0.19]) {
          pasang(akar, [0.06, 0.46, 0.06], '#4d3728', [cx + kx, 0.23, cz + kz], { sudut: 0.1 });
        }
      }
      pasang(akar, [0.14, 0.16, 0.14], '#faf3e4', [-0.36, 0.88, -0.18], { bentuk: 'silinder', sudut: 0.35 });
      pasang(akar, [0.14, 0.16, 0.14], '#d6704e', [0.38, 0.88, -0.25], { bentuk: 'silinder', sudut: 0.35 });
      pasang(akar, [0.34, 0.04, 0.26], '#4d7c8a', [0.02, 0.82, -0.22], { sudut: 0.06 });

      pasang(akar, [0.46, 0.46, 0.08], '#4a3d33', [-2.25, 2.38, -2.06], { bentuk: 'bulat', sudut: 0.9 });
      gambarDi(akar, [0.36, 0.36], (c, w, h) => {
        c.fillStyle = '#faf5ea';
        c.beginPath(); c.arc(w / 2, h / 2, w * 0.47, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#333'; c.lineWidth = 26;
        c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2, h * 0.20); c.stroke();
        c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w * 0.74, h * 0.58); c.stroke();
      }, [-2.25, 2.38, -2.00]);

      pasang(akar, [0.04, 0.95, 0.04], '#393e48', [0, 3.62, -0.2], { sudut: 0.2, garis: false });
      pasang(akar, [0.44, 0.24, 0.44], '#d88c4a', [0, 3.08, -0.2], { bentuk: 'silinder', sudut: 0.45 });
      pasang(akar, [0.22, 0.22, 0.22], '#fff4cc', [0, 2.94, -0.2], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });

      return { kacaBening };
    },
    gerak: (T) => {
      for (const m of _mobilKedai) {
        const span = Math.abs(m.batasB - m.batasA);
        m.grup.position.x = m.kec > 0
          ? m.batasA + (((m.x0 - m.batasA) + T * m.kec) % span)
          : m.batasB - (((m.batasB - m.x0) + T * Math.abs(m.kec)) % span);
        const putar = (T * Math.abs(m.kec)) / (m.rBan || 0.31);
        for (const r of m.roda) r.rotation.x = putar;
        if (m.peng) updatePengendara(m.peng, T, m.kec);
      }
      gerakWarga(_wargaKedai, T);
      gerakSinarVolumetrik(_sinarKedai, T);
    },
  },

  // ---------- 4. GUDANG SEKOLAH ----------
  gudangSekolah: {
    cahaya: ['hujan', 'pagi', 'sore', 'malam'],
    kamera: { dari: [1.1, 1.55, 5.4], lihat: [0, 1.15, -0.4], fov: 35 },
    berdiri: [0, 0, 0.45],
    bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      pasang(akar, [18, 0.2, 6.2], '#ffffff', [0, -0.1, 1.2], { sudut: 0, garis: false, peta: tex.trotoar });
      pasang(akar, [18, 0.2, 5.2], '#ffffff', [0, -0.104, 5.6], { sudut: 0, garis: false, peta: tex.aspal });
      pasang(akar, [8.4, 3.8, 2.8], '#ffffff', [0, 1.9, -2.5], { sudut: 0, peta: tex.plesterSekolah });
      pasang(akar, [8.8, 0.72, 3.2], '#ffffff', [0, 4.12, -2.5], { sudut: 0, peta: tex.genteng });
      pasang(akar, [1.26, 2.15, 0.14], '#4b382a', [0, 1.075, -1.12], { sudut: 0 });
      pasang(akar, [1.12, 2.02, 0.12], '#1d242e', [0, 1.01, -1.16], { sudut: 0, garis: false });
      const engselPintu = kelompok();
      engselPintu.position.set(-0.56, 0, -1.04);
      akar.add(engselPintu);
      pasang(engselPintu, [1.12, 2.02, 0.08], '#ffffff', [0.56, 1.01, 0], { sudut: 0, peta: tex.kayu });
      gambarDi(akar, [1.95, 0.36], (c, w, h) => {
        c.fillStyle = '#2d3b4c'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#faf3e4'; c.font = 'bold 96px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('GUDANG SEKOLAH', w / 2, h / 2 + 4);
      }, [0, 2.52, -1.06]);
      pasangPohonRimbun(akar, kelompok, pasang, -3.5, -0.6, 0.95, 'teduh');
      const hujan = pasangHujan(akar, kelompok, pasang);
      const sepeda = pasangSepeda(akar, kelompok, pasang);
      return { engselPintu, hujan, sepeda };
    },
    gerak: (T) => { void T; },
  },

  // ---------- 5. DALAM GUDANG ----------
  dalamGudang: {
    cahaya: ['gudangGelap'],
    kamera: { dari: [0.5, 1.35, 3.2], lihat: [0, 0.95, -0.5], fov: 36 },
    berdiri: [0, 0, 0.25],
    bangun: ({ akar, pasang, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      pasang(akar, [5.6, 0.2, 5.2], '#ffffff', [0, -0.1, 0.2], { sudut: 0, garis: false, peta: tex.beton });
      pasang(akar, [5.6, 3.6, 0.2], '#ffffff', [0, 1.8, -1.9], { sudut: 0, peta: tex.beton });
      pasang(akar, [0.2, 3.6, 5.2], '#ffffff', [-2.7, 1.8, 0.2], { sudut: 0, peta: tex.beton });
      pasang(akar, [0.2, 3.6, 5.2], '#ffffff', [2.7, 1.8, 0.2], { sudut: 0, peta: tex.beton });
      pasang(akar, [1.28, 2.15, 0.08], '#ffffff', [0.35, 1.075, -1.78], { sudut: 0, peta: tex.kayu });
      const airMasuk = pasang(akar, [2.6, 0.03, 1.9], '#4a7696', [0.2, 0.015, -0.5], { sudut: 0, garis: false });
      airMasuk.material.transparent = true; airMasuk.material.opacity = 0.72;
      return { airMasuk };
    },
    gerak: (T) => { void T; },
  },

  // ---------- 6. TAMAN SEPEDA SORE (Video 3: Bimo 8 tahun belajar naik sepeda) ----------
  tamanSepeda: {
    cahaya: ['sore', 'pagi', 'siang'],
    kamera: { dari: [1.6, 1.45, 5.4], lihat: [0, 0.95, -0.5], fov: 36 },
    berdiri: [0, 0, 0.2],
    bangun: ({ akar, pasang, kelompok, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      // Hamparan rumput taman luas + jalan setapak paving PBR
      terapkanPBR(pasang(akar, [46, 0.2, 46], '#ffffff', [0, -0.11, -6], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.92 });
      terapkanPBR(pasang(akar, [28, 0.2, 3.6], '#ffffff', [0, -0.095, 0.2], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.75, roughness: 0.80 });
      pasangKanstin(akar, pasang, tex, 0, -1.62, 26, false);
      pasangKanstin(akar, pasang, tex, 0, 2.02, 26, false);

      // Genangan air taman dengan refraksi + caustics animasi + planar reflection
      const caustics = [
        pasangGenanganCaustics(akar, -2.4, 0.8, 2.1, 1.2, { rotY: 0.14, opasitasRef: 0.56, opasitasCaustics: 0.34, opasitasBasah: 0.28 }),
      ];

      // Pagar taman kayu putih rapi & bangku taman kayu PBR
      for (let px = -11; px <= 11; px += 1.6) {
        pasang(akar, [0.10, 0.78, 0.10], '#f0eadc', [px, 0.39, -3.4], { sudut: 0.08 });
      }
      pasang(akar, [23, 0.08, 0.06], '#f0eadc', [0, 0.64, -3.4], { sudut: 0.04, garis: false });
      pasang(akar, [23, 0.08, 0.06], '#f0eadc', [0, 0.32, -3.4], { sudut: 0.04, garis: false });
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, -3.6, -2.35, 0);
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, 3.8, -2.35, 0);

      // Rumpun bunga taman warna hangat + barisan pohon peneduh ber-SSS
      for (const [fx, fz, col] of [[-5.0, -2.6, '#f2c94c'], [-1.8, -2.7, '#e86f5c'], [1.9, -2.8, '#f28ca6'], [5.1, -2.6, '#f2c94c'], [-4.2, 2.9, '#e86f5c'], [2.8, 2.8, '#f2c94c']]) {
        pasang(akar, [0.46, 0.26, 0.46], '#4d8242', [fx, 0.13, fz], { bentuk: 'bulat', sudut: 0.88, garis: false });
        pasang(akar, [0.14, 0.14, 0.14], col, [fx + 0.08, 0.28, fz + 0.05], { bentuk: 'bulat', sudut: 0.9, garis: false });
      }
      const p1 = pasangPohonRimbun(akar, kelompok, pasang, -5.8, -5.2, 1.08, 'teduh');
      const p2 = pasangPohonRimbun(akar, kelompok, pasang, 0.2, -6.2, 1.16, 'teduh');
      const p3 = pasangPohonRimbun(akar, kelompok, pasang, 5.9, -5.0, 1.05, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, -9.2, -9.5, 1.20, 'palem');
      pasangPohonRimbun(akar, kelompok, pasang, 9.0, -9.8, 1.15, 'palem');
      pasangGedungTinggi(akar, pasang, tex, -9.5, -24, 6.2, 13.0, 5.0, '#e3edf5', false);
      pasangGedungTinggi(akar, pasang, tex, 8.8, -26, 6.5, 15.0, 5.0, '#e6eef5', true);

      // Lampu taman klasik hangat + berkas sinar matahari sore volumetrik (god-rays)
      for (const lx of [-6.0, 6.0]) {
        pasang(akar, [0.10, 3.1, 0.10], '#343b44', [lx, 1.55, -2.2], { bentuk: 'silinder', sudut: 0.3 });
        pasang(akar, [0.26, 0.26, 0.26], '#fff3c4', [lx, 3.18, -2.2], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
      }
      const sinar = [
        pasangSinarVolumetrik(akar, [-2.0, 4.4, -3.5], { lebar: 4.5, tinggi: 9.8, warna: '#ffdca2', opasitas: 0.16, miringZ: -0.38, miringX: 0.10 }),
        pasangSinarVolumetrik(akar, [2.8, 4.8, -5.2], { lebar: 4.8, tinggi: 10.2, warna: '#ffd898', opasitas: 0.14, miringZ: -0.36, miringX: 0.10 }),
      ];

      // Sepeda anak ukuran pas usia 8 tahun (skala 0.56 -> sadel y ≈ 0.44m, pas untuk bimoKecil tanpa tembus!)
      const sep = DAFTAR_MOTOR_SEPEDA.sepedaKota.bangun('#3c8a7b');
      sep.grup.scale.setScalar(0.56);
      sep.grup.position.set(0, 0, 0.2);
      akar.add(sep.grup);

      const bagian = { sepeda: sep.grup, rodaSepeda: sep.roda, caustics, sinar, tajuk: [p1.tajuk, p2.tajuk, p3.tajuk] };
      DUNIA.tamanSepeda._lastBagian = bagian;
      return bagian;
    },
    gerak: (T, _t, _S) => {
      const b = DUNIA.tamanSepeda._lastBagian;
      if (b) {
        gerakCaustics(b.caustics, T);
        gerakSinarVolumetrik(b.sinar, T);
      }
    },
  },

  // ---------- 7. TERAS RUMAH KELUARGA BIMO (Video 3: Sepeda merah muncul & Ayah menatap bingung) ----------
  terasRumah: {
    cahaya: ['pagi', 'sore', 'malam'],
    kamera: { dari: [1.5, 1.55, 5.2], lihat: [0, 1.05, -0.8], fov: 36 },
    berdiri: [0, 0, 0.4],
    bangun: ({ akar, pasang, kelompok, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      // Lantai teras keramik PBR + planar sheen + halaman rumput & jalan paving depan rumah
      terapkanPBR(pasang(akar, [8.6, 0.24, 3.8], '#ffffff', [0, -0.02, -0.8], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.45, roughness: 0.34, metalness: 0.06 });
      pasangRefleksiLantai(akar, 0, -0.8, 8.2, 3.5, 0.16);
      terapkanPBR(pasang(akar, [36, 0.2, 24], '#ffffff', [0, -0.12, 8.5], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.72 });
      terapkanPBR(pasang(akar, [14, 0.16, 4.6], '#ffffff', [-8.5, -0.08, 3.5], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65 });
      terapkanPBR(pasang(akar, [14, 0.16, 4.6], '#ffffff', [8.5, -0.08, 3.5], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65 });
      // Anak tangga teras
      pasang(akar, [2.6, 0.10, 0.48], '#d8ccba', [0, 0.04, 1.32], { sudut: 0.02, garis: false });

      // Dinding fasad rumah keluarga (plester krem hangat PBR + genteng terakota PBR)
      terapkanPBR(pasang(akar, [8.6, 3.8, 3.2], '#ffffff', [0, 1.9, -4.1], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.55 });
      const atap = terapkanPBR(pasang(akar, [9.6, 0.34, 4.6], '#ffffff', [0, 3.92, -2.0], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.78 });
      atap.rotation.x = 0.22;
      // 2 Pilar teras kokoh
      for (const px of [-3.8, 3.8]) {
        pasang(akar, [0.28, 3.5, 0.28], '#e8dfd0', [px, 1.75, 0.85], { sudut: 0.06 });
        pasang(akar, [0.36, 0.22, 0.36], '#cbbba4', [px, 0.18, 0.85], { sudut: 0.06 });
      }
      // Pintu kayu utama + jendela kaca berbingkai + lampu teras hangat (emissive bloom!)
      terapkanPBR(pasang(akar, [1.08, 2.15, 0.10], '#ffffff', [-0.85, 1.18, -2.48], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.65 });
      pasang(akar, [0.06, 0.06, 0.06], '#d9a441', [-0.46, 1.12, -2.40], { bentuk: 'bulat', sudut: 0.9, garis: false });
      pasang(akar, [1.65, 1.18, 0.10], '#ffffff', [1.45, 1.56, -2.48], { sudut: 0, peta: tex.kaca });
      pasang(akar, [0.24, 0.24, 0.24], '#fff3c4', [-0.85, 2.62, -2.35], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });

      // Kursi kayu teras & pot tanaman hangat
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, 1.55, -1.85, 0);
      for (const [tx, tz] of [[-3.1, 0.4], [3.1, 0.4]]) {
        pasang(akar, [0.46, 0.44, 0.46], '#b56345', [tx, 0.32, tz], { bentuk: 'silinder', sudut: 0.3 });
        terapkanSSS(pasang(akar, [0.68, 0.56, 0.68], '#4f8246', [tx, 0.72, tz], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#98cb52', intensitas: 0.22 });
      }
      pasangPohonRimbun(akar, kelompok, pasang, -6.2, -1.5, 1.05, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, 6.4, -1.8, 1.0, 'palem');

      // SEPEDA MERAH BARU MENGKILAP DI TENGAH DEPAN TERAS (pasti masuk kamera & jadi pusat perhatian!)
      const sepMerah = DAFTAR_MOTOR_SEPEDA.sepedaGunung.bangun('#d93028');
      sepMerah.grup.scale.setScalar(0.68);
      sepMerah.grup.position.set(-0.08, 0.10, 0.42);
      sepMerah.grup.rotation.y = 0.52;
      akar.add(sepMerah.grup);

      // Sinar pagi volumetrik menyapu teras
      const sinar = [
        pasangSinarVolumetrik(akar, [-1.5, 3.6, 0.2], { lebar: 3.8, tinggi: 8.0, warna: '#ffe8bd', opasitas: 0.14, miringZ: -0.30, miringX: 0.12 }),
      ];

      // Partikel cahaya kenangan emas melayang (untuk efek magis saat keinginan terkabul!)
      const partikelKenangan = kelompok();
      partikelKenangan.visible = false;
      akar.add(partikelKenangan);
      const butir = [];
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const m = pasang(partikelKenangan, [0.07, 0.07, 0.07], i % 2 ? '#fff4c4' : '#ffcf70', [Math.cos(a) * 0.45, 0.9 + (i % 5) * 0.22, Math.sin(a) * 0.45], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false, bayang: false });
        butir.push({ m, a, r: 0.25 + (i % 4) * 0.16, y0: 0.75 + (i % 5) * 0.18, v: 0.55 + (i % 3) * 0.22 });
      }

      const bagian = { sepedaMerah: sepMerah.grup, sinar, partikelKenangan, butir };
      DUNIA.terasRumah._lastBagian = bagian;
      return bagian;
    },
    gerak: (T) => {
      const b = DUNIA.terasRumah._lastBagian;
      if (!b) return;
      gerakSinarVolumetrik(b.sinar, T);
      if (b.partikelKenangan.visible) {
        for (const p of b.butir) {
          p.m.position.y = p.y0 + ((T * p.v) % 1.4);
          p.m.position.x = Math.cos(p.a + T * 0.8) * p.r;
          p.m.position.z = Math.sin(p.a + T * 0.8) * p.r;
        }
      }
    },
  },

  // ---------- 8. LAPANGAN FUTSAL LINGKUNGAN (Video 3: Bimo 14 tahun seleksi futsal & Ayah bersorak!) ----------
  lapanganFutsal: {
    cahaya: ['siang', 'sore', 'pagi'],
    kamera: { dari: [1.8, 1.75, 6.2], lihat: [0, 1.0, -1.8], fov: 38 },
    berdiri: [0, 0, 0.4],
    bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      // Permukaan lapangan futsal biru-hijau dengan tekstur garis lapangan tajam + PBR
      const texLap = teksturKanvas(512, 512, (x, w, h) => {
        x.fillStyle = '#2e7c64'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 16; i++) {
          x.fillStyle = i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
          x.fillRect(0, i * (h / 16), w, h / 16);
        }
        x.strokeStyle = '#f5f2e8'; x.lineWidth = 10;
        x.strokeRect(24, 24, w - 48, h - 48);
        x.beginPath(); x.moveTo(24, h / 2); x.lineTo(w - 24, h / 2); x.stroke();
        x.beginPath(); x.arc(w / 2, h / 2, 74, 0, Math.PI * 2); x.stroke();
        x.strokeRect(w * 0.30, 24, w * 0.40, 88);
        x.strokeRect(w * 0.30, h - 112, w * 0.40, 88);
      }, 1, 1);
      terapkanPBR(pasang(akar, [14, 0.2, 18], '#ffffff', [0, -0.1, -2.5], { sudut: 0, garis: false, peta: texLap }), 'aspal', { normalScale: 0.38, roughness: 0.78 });
      terapkanPBR(pasang(akar, [42, 0.2, 42], '#ffffff', [0, -0.12, -6.5], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.65 });

      // Gawang futsal 3D lengkap (tiang putih + jaring belakang)
      const gawang = kelompok();
      gawang.position.set(0, 0, -9.8);
      akar.add(gawang);
      pasang(gawang, [0.10, 2.05, 0.10], '#f5f2e8', [-1.55, 1.025, 0], { bentuk: 'silinder', sudut: 0.3 });
      pasang(gawang, [0.10, 2.05, 0.10], '#f5f2e8', [1.55, 1.025, 0], { bentuk: 'silinder', sudut: 0.3 });
      pasang(gawang, [3.20, 0.10, 0.10], '#f5f2e8', [0, 2.05, 0], { sudut: 0.2 });
      const jaring = pasang(gawang, [3.08, 1.98, 0.95], '#eef5f8', [0, 1.0, -0.52], { sudut: 0, garis: false, bayang: false });
      jaring.material.transparent = true; jaring.material.opacity = 0.28;

      // ===== LATAR BELAKANG GAWANG PENUH & HIDUP (pagar kawat, spanduk, lampu sorot, barisan pohon, rumah & gedung kota!) =====
      // Pagar jaring baja belakang gawang + palang horizontal + tembok pendek pembatas
      pasang(akar, [15.4, 0.62, 0.22], '#d6cebe', [0, 0.31, -11.45], { sudut: 0.04 });
      for (let fx = -7.2; fx <= 7.2; fx += 1.8) {
        pasang(akar, [0.09, 3.2, 0.09], '#3c4652', [fx, 1.6, -11.45], { bentuk: 'silinder', sudut: 0.3 });
      }
      for (const fy of [1.2, 2.1, 3.1]) {
        pasang(akar, [14.8, 0.06, 0.06], '#3c4652', [0, fy, -11.45], { sudut: 0.2, garis: false });
      }
      // Spanduk turnamen futsal warna hangat membentang di pagar belakang gawang
      gambarDi(akar, [5.6, 0.86], (c, w, h) => {
        c.fillStyle = '#295770'; c.fillRect(0, 0, w, h);
        c.strokeStyle = '#f2c94c'; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20);
        c.fillStyle = '#ffffff'; c.font = 'bold 74px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('SELEKSI FUTSAL KOTA', w / 2, h / 2 + 4);
      }, [0, 1.72, -11.30]);
      // 2 Menara lampu sorot lapangan di sudut belakang kiri & kanan
      for (const lx of [-6.8, 6.8]) {
        pasang(akar, [0.16, 6.4, 0.16], '#3a424d', [lx, 3.2, -11.6], { bentuk: 'silinder', sudut: 0.3 });
        pasang(akar, [0.95, 0.32, 0.24], '#2c333c', [lx, 6.45, -11.45], { sudut: 0.1 });
        pasang(akar, [0.82, 0.20, 0.10], '#fff5d1', [lx, 6.45, -11.32], { sudut: 0.1, sinar: true, garis: false });
      }
      // Tribun penonton kecil + bangku samping
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, 5.4, -2.6, -Math.PI / 2);
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, -5.4, -2.6, Math.PI / 2);
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, 4.4, -10.5, 0);
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, -4.4, -10.5, 0);

      // Barisan pohon peneduh & palem ber-SSS penuh di seluruh belakang gawang (NOL langit kosong!)
      pasangPohonRimbun(akar, kelompok, pasang, -7.8, -13.4, 1.12, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, -4.2, -13.8, 1.05, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, -0.8, -14.2, 1.16, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, 2.6, -13.8, 1.08, 'palem');
      pasangPohonRimbun(akar, kelompok, pasang, 5.8, -13.5, 1.10, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, 8.6, -13.2, 1.02, 'palem');

      // Ruko & rumah warga Indonesia + gedung bertingkat di belakang barisan pohon
      terapkanPBR(pasang(akar, [4.6, 4.4, 3.4], '#ffffff', [-5.8, 2.2, -18.5], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.45 });
      terapkanPBR(pasang(akar, [5.0, 0.72, 3.8], '#ffffff', [-5.8, 4.72, -18.5], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.65 });
      terapkanPBR(pasang(akar, [4.8, 4.6, 3.4], '#ffffff', [-0.4, 2.3, -19.0], { sudut: 0, peta: tex.plesterHijau }), 'plester', { normalScale: 0.45 });
      terapkanPBR(pasang(akar, [5.2, 0.72, 3.8], '#ffffff', [-0.4, 4.92, -19.0], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.65 });
      terapkanPBR(pasang(akar, [4.6, 4.2, 3.4], '#ffffff', [5.2, 2.1, -18.6], { sudut: 0, peta: tex.plesterTerrakota }), 'plester', { normalScale: 0.45 });
      terapkanPBR(pasang(akar, [5.0, 0.72, 3.8], '#ffffff', [5.2, 4.52, -18.6], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.65 });
      pasangGedungTinggi(akar, pasang, tex, -9.8, -25, 6.2, 14.0, 5.0, '#e3edf5', true);
      pasangGedungTinggi(akar, pasang, tex, -2.5, -27, 6.4, 13.5, 5.2, '#e8eff5', false);
      pasangGedungTinggi(akar, pasang, tex, 4.8, -26, 6.0, 15.0, 5.0, '#e2ebf2', true);
      pasangGedungTinggi(akar, pasang, tex, 10.6, -25, 6.4, 15.5, 5.0, '#e6eef5', false);

      // 3 Penonton & pemain cadangan resmi buatTokoh di tepi lapangan!
      resetPenghitungWarga();
      const wargaFutsal = [];
      const addPenonton = (opsi, pos, arahDeg, cfg) => {
        const { tokoh, ekspresi } = buatWargaKota(opsi);
        akar.add(tokoh.akar);
        wargaFutsal.push({ tokoh, ekspresi, pos, arahDeg, ...cfg });
      };
      addPenonton({ seed: 401, peran: 'duduk', gender: 'cowok', ekspresi: 'senang' }, [4.0, 0, -10.45], 8, { mode: 'duduk', yKursi: 0.49, fasa: 0.4 });
      addPenonton({ seed: 402, peran: 'duduk', gender: 'cewek', ekspresi: 'senang' }, [4.8, 0, -10.45], -10, { mode: 'duduk', yKursi: 0.49, fasa: 1.5 });
      addPenonton({ seed: 403, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [-3.8, 0, -9.8], 20, { mode: 'ngobrol', fasa: 0.9 });
      gerakWarga(wargaFutsal, 0);

      // Papan pengumuman TIM INTI FUTSAL tepat di tengah belakang Bimo & Ayah (PASTI MASUK KAMERA & TERBACA!)
      const papanTim = kelompok();
      papanTim.position.set(-2.45, 0, -2.45);
      papanTim.rotation.y = 0.06;
      akar.add(papanTim);
      pasang(papanTim, [0.09, 2.25, 0.09], '#3a424d', [-0.78, 1.12, 0], { bentuk: 'silinder', sudut: 0.3 });
      pasang(papanTim, [0.09, 2.25, 0.09], '#3a424d', [0.78, 1.12, 0], { bentuk: 'silinder', sudut: 0.3 });
      pasang(papanTim, [1.74, 1.24, 0.08], '#3b566e', [0, 1.62, 0], { sudut: 0.05 });
      gambarDi(papanTim, [1.62, 1.12], (c, w, h) => {
        c.fillStyle = '#faf5ea'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#2d5a6e'; c.fillRect(0, 0, w, h * 0.26);
        c.fillStyle = '#ffffff'; c.font = 'bold 82px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('DAFTAR TIM INTI', w / 2, h * 0.13);
        c.fillStyle = '#c84232'; c.font = 'bold 96px Arial'; c.textAlign = 'left';
        c.fillText('1. BIMO  ★', w * 0.10, h * 0.46);
        c.fillStyle = '#2f3540'; c.font = 'bold 70px Arial';
        c.fillText('2. RIAN', w * 0.10, h * 0.67);
        c.fillText('3. DIMAS', w * 0.10, h * 0.85);
      }, [0, 1.62, 0.048]);

      // Bola futsal (bisa digerakkan melesat ke gawang di cerita.js!)
      const bola = pasang(akar, [0.24, 0.24, 0.24], '#faf6ee', [0.2, 0.12, -0.6], { bentuk: 'bulat', sudut: 0.95 });
      pasang(bola, [0.09, 0.09, 0.245], '#232830', [0, 0, 0], { bentuk: 'bulat', sudut: 0.9, garis: false });

      const sinar = [
        pasangSinarVolumetrik(akar, [-2.2, 5.0, -5.5], { lebar: 5.0, tinggi: 11.0, warna: '#fff0cc', opasitas: 0.12, miringZ: -0.28, miringX: 0.10 }),
      ];
      const bagian = { bola, papanTim, sinar, wargaFutsal };
      DUNIA.lapanganFutsal._lastBagian = bagian;
      return bagian;
    },
    gerak: (T) => {
      const b = DUNIA.lapanganFutsal._lastBagian;
      if (!b) return;
      gerakWarga(b.wargaFutsal, T);
      gerakSinarVolumetrik(b.sinar, T);
    },
  },

  // ---------- 9. KAMAR AYAH & MEJA KENANGAN (Video 3: Inti emosional, buku catatan basah & album foto!) ----------
  kamarAyah: {
    cahaya: ['kamarMalam', 'kamarPagi', 'sore'],
    kamera: { dari: [1.3, 1.52, 3.8], lihat: [-0.1, 1.05, -0.8], fov: 36 },
    berdiri: [0, 0, 0.3],
    bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      // Lantai keramik hangat PBR + Planar Reflection lembut
      terapkanPBR(pasang(akar, [7.6, 0.2, 7.2], '#ffffff', [0, -0.1, 0.2], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.45, roughness: 0.34, metalness: 0.08 });
      pasangRefleksiLantai(akar, 0, 0.0, 7.2, 6.6, 0.22);

      // Dinding kamar (belakang berjendela terbuka menampakkan langit malam/pagi + sinar volumetrik!)
      terapkanPBR(pasang(akar, [7.6, 1.05, 0.22], '#efe5d4', [0, 0.525, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.42 });
      terapkanPBR(pasang(akar, [7.6, 1.35, 0.22], '#efe5d4', [0, 3.425, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.42 });
      terapkanPBR(pasang(akar, [2.60, 1.70, 0.22], '#efe5d4', [-2.50, 1.90, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.42 });
      terapkanPBR(pasang(akar, [3.10, 1.70, 0.22], '#efe5d4', [2.25, 1.90, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.42 });
      terapkanPBR(pasang(akar, [0.22, 4.1, 7.2], '#e8dcc8', [-3.7, 2.05, 0.2], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.4 });
      terapkanPBR(pasang(akar, [0.22, 4.1, 7.2], '#e8dcc8', [3.7, 2.05, 0.2], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.4 });
      pasang(akar, [7.6, 0.2, 7.2], '#f5efe2', [0, 4.1, 0.2], { sudut: 0, garis: false });

      // Kusen jendela kayu + kaca refraksi + tirai kain lembut (geser sedikit ke kiri agar ruang dinding kanan lega untuk foto!)
      pasang(akar, [2.00, 0.09, 0.26], '#5a4332', [-0.25, 1.07, -2.4], { sudut: 0 });
      pasang(akar, [2.00, 0.09, 0.26], '#5a4332', [-0.25, 2.74, -2.4], { sudut: 0 });
      pasang(akar, [0.09, 1.74, 0.26], '#5a4332', [-1.20, 1.90, -2.4], { sudut: 0 });
      pasang(akar, [0.09, 1.74, 0.26], '#5a4332', [0.70, 1.90, -2.4], { sudut: 0 });
      pasang(akar, [0.06, 1.66, 0.14], '#5a4332', [-0.25, 1.90, -2.4], { sudut: 0 });
      const kacaKamar = pasang(akar, [1.86, 1.62, 0.02], '#cbe4f5', [-0.25, 1.90, -2.4], { sudut: 0, garis: false, bayang: false });
      kacaKamar.material = bahanKacaRefraksi('#cbe4f5', 0.16);
      pasang(akar, [0.36, 1.96, 0.14], '#dfd4c0', [-1.36, 1.86, -2.24], { sudut: 0.15 });
      pasang(akar, [0.36, 1.96, 0.14], '#dfd4c0', [0.86, 1.86, -2.24], { sudut: 0.15 });

      // Pemandangan pohon di luar jendela kamar
      pasangPohonRimbun(akar, kelompok, pasang, -1.6, -5.6, 0.92, 'teduh');

      // Tempat tidur kayu hangat di sisi kiri kamar (permukaan kasur y = 0.50 -> pas untuk duduk!)
      terapkanPBR(pasang(akar, [1.58, 0.34, 2.25], '#ffffff', [-2.25, 0.24, -0.95], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.6 });
      pasang(akar, [1.50, 0.18, 2.15], '#f5efe4', [-2.25, 0.44, -0.95], { sudut: 0.18 });
      pasang(akar, [1.52, 0.10, 1.48], '#4c6d82', [-2.25, 0.50, -0.60], { sudut: 0.22 });
      pasang(akar, [0.68, 0.16, 0.42], '#fbf7ee', [-2.25, 0.56, -1.78], { sudut: 0.45 });
      terapkanPBR(pasang(akar, [1.62, 0.96, 0.10], '#ffffff', [-2.25, 0.62, -2.08], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.6 });

      // Meja kayu belajar & kerja di sudut kanan belakang kamar (rapat dinding agar ruang tengah lega!)
      terapkanPBR(pasang(akar, [1.55, 0.08, 0.72], '#ffffff', [2.45, 0.78, -1.85], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.65, roughness: 0.46 });
      for (const mx of [1.76, 3.14]) for (const mz of [-2.14, -1.56]) {
        pasang(akar, [0.08, 0.76, 0.08], '#5c3f2a', [mx, 0.38, mz], { sudut: 0.08 });
      }
      // Lampu meja hangat bersinar (Emissive Bloom sinematik saat adegan malam!)
      pasang(akar, [0.22, 0.05, 0.22], '#3a322d', [2.85, 0.84, -1.92], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.05, 0.38, 0.05], '#5c4b3c', [2.85, 1.04, -1.92], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.34, 0.24, 0.34], '#f5d292', [2.85, 1.32, -1.92], { bentuk: 'silinder', sudut: 0.45, sinar: true, garis: false });
      pasang(akar, [0.16, 0.16, 0.16], '#fff8dc', [2.85, 1.24, -1.92], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });

      // FOTO BERBINGKAI BESAR & JELAS DI DINDING TENGAH-KANAN (x = 1.62, y = 1.88 -> 100% MASUK KAMERA saat Ayah menunjuk!)
      const fotoGerbang = kelompok();
      fotoGerbang.position.set(1.62, 1.88, -2.26);
      akar.add(fotoGerbang);
      pasang(fotoGerbang, [1.08, 0.78, 0.06], '#5c3f28', [0, 0, 0], { sudut: 0.04 });
      gambarDi(fotoGerbang, [0.96, 0.66], (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#88c5ee'); g.addColorStop(0.65, '#e8f3fa'); g.addColorStop(1, '#c8b89a');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        // Gerbang SD yang jelas & terbaca
        c.fillStyle = '#d9cbb2'; c.fillRect(w * 0.06, h * 0.18, w * 0.14, h * 0.68); c.fillRect(w * 0.80, h * 0.18, w * 0.14, h * 0.68);
        c.fillStyle = '#2c5574'; c.fillRect(w * 0.16, h * 0.10, w * 0.68, h * 0.16);
        c.fillStyle = '#ffffff'; c.font = 'bold 56px Arial'; c.textAlign = 'center'; c.fillText('SD NEGERI 01', w / 2, h * 0.205);
        // Ayah & Bimo kecil tersenyum berdampingan di depan gerbang
        c.fillStyle = '#e6dcc8'; c.beginPath(); c.roundRect(w * 0.30, h * 0.50, w * 0.18, h * 0.40, 18); c.fill();
        c.fillStyle = '#d89f72'; c.beginPath(); c.arc(w * 0.39, h * 0.40, w * 0.080, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#3b3634'; c.beginPath(); c.arc(w * 0.39, h * 0.36, w * 0.080, Math.PI, Math.PI * 2); c.fill();
        // Bimo kecil berseragam putih-merah
        c.fillStyle = '#faf5ea'; c.beginPath(); c.roundRect(w * 0.52, h * 0.60, w * 0.14, h * 0.24, 14); c.fill();
        c.fillStyle = '#c84232'; c.fillRect(w * 0.52, h * 0.78, w * 0.14, h * 0.12);
        c.fillStyle = '#f0c49b'; c.beginPath(); c.arc(w * 0.59, h * 0.52, w * 0.064, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#261f1d'; c.beginPath(); c.arc(w * 0.59, h * 0.49, w * 0.064, Math.PI, Math.PI * 2); c.fill();
      }, [0, 0, 0.038]);

      // HERO PROP 1: BUKU CATATAN KECIL TERBUKA DI LANTAI (terbaca jelas dalam close-up klimaks!)
      const bukuTerbuka = kelompok();
      bukuTerbuka.position.set(0.15, 0.02, -0.35);
      bukuTerbuka.visible = false;
      akar.add(bukuTerbuka);
      pasang(bukuTerbuka, [0.92, 0.028, 0.64], '#633d28', [0, 0.014, 0], { sudut: 0.05 });
      pasang(bukuTerbuka, [0.88, 0.026, 0.60], '#f7eedb', [0, 0.024, 0], { sudut: 0.03, garis: false });
      const halamanBuku = gambarDi(bukuTerbuka, [0.86, 0.58], (c, w, h) => {
        c.fillStyle = '#f8f0df'; c.fillRect(0, 0, w, h);
        c.fillStyle = 'rgba(72,48,30,0.22)'; c.fillRect(w / 2 - 4, 0, 8, h);
        c.strokeStyle = 'rgba(120,148,182,0.30)'; c.lineWidth = 2;
        for (let y = 76; y < h - 30; y += 44) {
          c.beginPath(); c.moveTo(26, y); c.lineTo(w / 2 - 22, y); c.stroke();
          c.beginPath(); c.moveTo(w / 2 + 22, y); c.lineTo(w - 26, y); c.stroke();
        }
        c.fillStyle = '#3d2e24'; c.font = 'bold 34px Georgia, serif'; c.textAlign = 'left';
        c.fillText('Catatan Keinginan Bimo', 34, 62);
        c.font = '28px Georgia, serif';
        c.fillText('• Sepeda merah', 34, 120);
        c.fillStyle = '#7a4d3b'; c.fillText('  Hilang: sore ajar sepeda', 34, 158);
        c.fillStyle = '#3d2e24'; c.fillText('• Nilai tertinggi SD', 34, 218);
        c.fillStyle = '#7a4d3b'; c.fillText('  Hilang: foto gerbang SD', 34, 256);
        c.fillStyle = '#3d2e24'; c.fillText('• Tim inti futsal', 34, 316);
        c.fillStyle = '#7a4d3b'; c.fillText('  Hilang: sorak di lapangan', 34, 354);
        c.fillStyle = '#3d2e24'; c.fillText('• Makanan & hari lahir...', 34, 414);
        c.fillStyle = '#7a4d3b'; c.fillText('  Semua kuamini diam-diam.', 34, 452);

        c.fillStyle = 'rgba(130,170,210,0.22)';
        c.beginPath(); c.arc(w * 0.80, h * 0.68, 52, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(w * 0.66, h * 0.79, 34, 0, Math.PI * 2); c.fill();

        c.fillStyle = '#1b2c4a'; c.font = 'bold 36px Georgia, serif';
        c.fillText('Beasiswa Bimo.', w / 2 + 34, 118);
        c.fillStyle = '#9e2e24'; c.font = 'bold 34px Georgia, serif';
        c.fillText('Hilang: wajah anakku', w / 2 + 34, 186);
        c.fillText('sendiri.', w / 2 + 34, 232);
        c.fillStyle = '#243554'; c.font = 'italic 32px Georgia, serif';
        c.fillText('Tidak apa-apa.', w / 2 + 34, 316);
        c.fillText('Asal masa depannya', w / 2 + 34, 366);
        c.fillText('tidak ikut hilang.', w / 2 + 34, 416);
      }, [0, 0.042, 0]);
      halamanBuku.rotation.x = -Math.PI / 2;

      // HERO PROP 2: MEJA RENDAH & ALBUM FOTO KENANGAN DI TENGAH RUANG (Ayah & Bimo duduk rapi DI BELAKANG meja, NOL TEMBUS!)
      const albumFoto = kelompok();
      albumFoto.position.set(0.0, 0.0, 0.35);
      albumFoto.visible = false;
      akar.add(albumFoto);
      // Meja kayu rendah (z = 0.35 ± 0.40 -> Ayah & Bimo di z = -0.58 sepenuhnya 53cm di belakang meja!)
      terapkanPBR(pasang(albumFoto, [1.56, 0.06, 0.80], '#ffffff', [0, 0.44, 0], { sudut: 0.02, peta: tex.kayu }), 'kayu', { normalScale: 0.6, roughness: 0.45 });
      for (const lx of [-0.66, 0.66]) for (const lz of [-0.30, 0.30]) {
        pasang(albumFoto, [0.07, 0.42, 0.07], '#5c3f2a', [lx, 0.21, lz], { sudut: 0.06 });
      }
      // Album foto terbuka besar & terbaca di atas meja rendah
      pasang(albumFoto, [1.14, 0.032, 0.68], '#8c5336', [0, 0.486, 0], { sudut: 0.05 });
      const halAlbum = gambarDi(albumFoto, [1.08, 0.62], (c, w, h) => {
        c.fillStyle = '#f5ead6'; c.fillRect(0, 0, w, h);
        c.fillStyle = 'rgba(72,48,30,0.24)'; c.fillRect(w / 2 - 4, 0, 8, h);
        const foto = (x, y, fw, fh, bg, label, aksen) => {
          c.fillStyle = '#ffffff'; c.fillRect(x - 10, y - 10, fw + 20, fh + 52);
          c.fillStyle = bg; c.fillRect(x, y, fw, fh);
          c.fillStyle = aksen; c.beginPath(); c.arc(x + fw * 0.38, y + fh * 0.48, 34, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#e07248'; c.beginPath(); c.arc(x + fw * 0.64, y + fh * 0.56, 26, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#3a2d24'; c.font = 'bold 26px Georgia, serif'; c.textAlign = 'center';
          c.fillText(label, x + fw / 2, y + fh + 30);
        };
        foto(44, 44, 175, 130, '#8cc4e8', 'Belajar Sepeda', '#3d7c6a');
        foto(256, 44, 175, 130, '#f0c892', 'Gerbang SD', '#335d7a');
        foto(w / 2 + 44, 44, 175, 130, '#4f9c76', 'Tim Inti Futsal', '#c94c3e');
        foto(w / 2 + 256, 44, 175, 130, '#9bd0f2', 'Ayah & Bimo', '#d98a4a');
        c.fillStyle = '#4a3525'; c.font = 'italic 32px Georgia, serif'; c.textAlign = 'center';
        c.fillText('Kenangan Kita Berdua', w * 0.25, h - 54);
        c.fillText('Bimo & Ayah', w * 0.75, h - 54);
      }, [0, 0.506, 0]);
      halAlbum.rotation.x = -Math.PI / 2;
      // 2 Cangkir teh hangat pagi di sisi meja rendah
      pasang(albumFoto, [0.10, 0.11, 0.10], '#faf3e4', [-0.66, 0.52, -0.22], { bentuk: 'silinder', sudut: 0.3 });
      pasang(albumFoto, [0.10, 0.11, 0.10], '#d6704e', [0.66, 0.52, -0.22], { bentuk: 'silinder', sudut: 0.3 });

      // Sinar Volumetrik menembus jendela kamar (cahaya bulan biru / matahari pagi emas!)
      const sinar = [
        pasangSinarVolumetrik(akar, [-0.25, 1.55, -1.1], { lebar: 2.1, tinggi: 3.6, warna: '#ffe6bc', opasitas: 0.14, miringZ: -0.18, miringX: 0.45 }),
      ];

      // Partikel kenangan emas lembut (melayang saat kenangan Ayah ditukar)
      const partikelKenangan = kelompok();
      partikelKenangan.visible = false;
      akar.add(partikelKenangan);
      const butir = [];
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const m = pasang(partikelKenangan, [0.065, 0.065, 0.065], i % 2 ? '#fff4c4' : '#ffd278', [Math.cos(a) * 0.55, 0.8 + (i % 5) * 0.22, Math.sin(a) * 0.55], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false, bayang: false });
        butir.push({ m, a, r: 0.30 + (i % 4) * 0.16, y0: 0.75 + (i % 5) * 0.20, v: 0.48 + (i % 3) * 0.20 });
      }

      const bagian = { fotoGerbang, bukuTerbuka, albumFoto, sinar, partikelKenangan, butir };
      DUNIA.kamarAyah._lastBagian = bagian;
      return bagian;
    },
    gerak: (T) => {
      const b = DUNIA.kamarAyah._lastBagian;
      if (!b) return;
      b.bukuTerbuka.visible = false;
      b.albumFoto.visible = false;
      b.partikelKenangan.visible = false;
      gerakSinarVolumetrik(b.sinar, T);
      for (const p of b.butir) {
        p.m.position.y = p.y0 + ((T * p.v) % 1.5);
        p.m.position.x = Math.cos(p.a + T * 0.7) * p.r;
        p.m.position.z = Math.sin(p.a + T * 0.7) * p.r;
      }
    },
  },

  // ---------- 10. KAMAR MODERN FEIL (Serial Feil & Cindy: sibuk sendiri & mulai chat malam!) ----------
  kamarFeil: {
    cahaya: ['kamarMalam', 'sore', 'kamarPagi'],
    kamera: { dari: [1.3, 1.52, 3.8], lihat: [-0.1, 1.05, -0.8], fov: 36 },
    berdiri: [0, 0, 0.3],
    bangun: ({ THREE, akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      // Lantai keramik hangat PBR + refleksi lembut
      terapkanPBR(pasang(akar, [7.6, 0.2, 7.2], '#ffffff', [0, -0.1, 0.2], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.42, roughness: 0.36, metalness: 0.08 });
      pasangRefleksiLantai(akar, 0, 0.0, 7.2, 6.6, 0.18);

      // Dinding kamar abu-hangat modern (jendela presisi flush x = -1.20 .. +0.70!)
      terapkanPBR(pasang(akar, [7.6, 1.05, 0.22], '#e4e0d8', [0, 0.525, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.4 });
      terapkanPBR(pasang(akar, [7.6, 1.35, 0.22], '#e4e0d8', [0, 3.425, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.4 });
      terapkanPBR(pasang(akar, [2.60, 1.70, 0.22], '#e4e0d8', [-2.50, 1.90, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.4 });
      terapkanPBR(pasang(akar, [3.10, 1.70, 0.22], '#e4e0d8', [2.25, 1.90, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.4 });
      terapkanPBR(pasang(akar, [0.22, 4.1, 7.2], '#dcd8cf', [-3.7, 2.05, 0.2], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.38 });
      terapkanPBR(pasang(akar, [0.22, 4.1, 7.2], '#dcd8cf', [3.7, 2.05, 0.2], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.38 });
      pasang(akar, [7.6, 0.2, 7.2], '#f2efe8', [0, 4.1, 0.2], { sudut: 0, garis: false });

      // Kusen jendela gelap modern + kaca refraksi + gedung kota & pohon di luar jendela
      pasang(akar, [2.00, 0.09, 0.26], '#343c48', [-0.25, 1.07, -2.4], { sudut: 0 });
      pasang(akar, [2.00, 0.09, 0.26], '#343c48', [-0.25, 2.74, -2.4], { sudut: 0 });
      pasang(akar, [0.09, 1.74, 0.26], '#343c48', [-1.20, 1.90, -2.4], { sudut: 0 });
      pasang(akar, [0.09, 1.74, 0.26], '#343c48', [0.70, 1.90, -2.4], { sudut: 0 });
      pasang(akar, [0.06, 1.66, 0.14], '#343c48', [-0.25, 1.90, -2.4], { sudut: 0 });
      const kaca = pasang(akar, [1.86, 1.62, 0.02], '#cbe4f5', [-0.25, 1.90, -2.4], { sudut: 0, garis: false, bayang: false });
      kaca.material = bahanKacaRefraksi('#cbe4f5', 0.16);
      pasang(akar, [0.34, 1.96, 0.14], '#4b5a6b', [-1.36, 1.86, -2.24], { sudut: 0.14 });
      pasang(akar, [0.34, 1.96, 0.14], '#4b5a6b', [0.86, 1.86, -2.24], { sudut: 0.14 });
      pasangPohonRimbun(akar, kelompok, pasang, -2.0, -5.8, 0.90, 'teduh');
      pasangGedungTinggi(akar, pasang, tex, 1.4, -14.0, 5.0, 10.5, 4.2, '#d8e3ee', true);

      // Tempat tidur cowok rapi di sisi kiri (permukaan kasur y = 0.50 -> pas untuk duduk!)
      terapkanPBR(pasang(akar, [1.58, 0.34, 2.25], '#ffffff', [-2.25, 0.24, -0.95], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
      pasang(akar, [1.50, 0.18, 2.15], '#f2efe9', [-2.25, 0.44, -0.95], { sudut: 0.18 });
      pasang(akar, [1.52, 0.10, 1.48], '#2d4660', [-2.25, 0.50, -0.60], { sudut: 0.22 });
      pasang(akar, [0.68, 0.16, 0.42], '#e8ecf0', [-2.25, 0.56, -1.78], { sudut: 0.45 });
      terapkanPBR(pasang(akar, [1.62, 0.94, 0.10], '#ffffff', [-2.25, 0.62, -2.08], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });

      // Meja kerja modern & laptop menyala + kursi kerja rapi (meja rendah y=0.70 & kursi z=-1.00 agar tangan mengetik bersih di atas keyboard!)
      terapkanPBR(pasang(akar, [1.65, 0.06, 0.78], '#ffffff', [2.05, 0.70, -1.80], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.6, roughness: 0.44 });
      for (const mx of [1.30, 2.80]) for (const mz of [-2.12, -1.48]) {
        pasang(akar, [0.06, 0.68, 0.06], '#2e343e', [mx, 0.34, mz], { sudut: 0.06 });
      }
      // Kursi kerja dangkal rapi (z = -0.96, depth 0.42 -> tepi depan z = -1.17, kaki Feil bebas total di kolong meja!)
      pasang(akar, [0.54, 0.06, 0.42], '#2c3542', [2.05, 0.45, -0.96], { sudut: 0.12 });
      pasang(akar, [0.54, 0.48, 0.06], '#2c3542', [2.05, 0.72, -0.76], { sudut: 0.12 });
      pasang(akar, [0.08, 0.42, 0.08], '#3b424d', [2.05, 0.22, -0.96], { bentuk: 'silinder', sudut: 0.2 });
      pasang(akar, [0.46, 0.05, 0.46], '#3b424d', [2.05, 0.03, -0.96], { bentuk: 'silinder', sudut: 0.2 });

      // Laptop terbuka dengan layar editor video & moderator live + cangkir kopi + lampu meja (emissive bloom!)
      pasang(akar, [0.46, 0.022, 0.32], '#323842', [2.02, 0.741, -1.72], { sudut: 0.04 });
      const layarLap = pasang(akar, [0.46, 0.30, 0.022], '#2c313b', [2.02, 0.885, -1.89], { sudut: 0.04 });
      layarLap.rotation.x = -0.18;
      const isiLap = gambarDi(akar, [0.42, 0.26], (c, w, h) => {
        c.fillStyle = '#18212e'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#25384f'; c.fillRect(0, 0, w, h * 0.16);
        // Preview video editor kiri + panel chat live kanan
        c.fillStyle = '#2e4a68'; c.fillRect(w * 0.06, h * 0.22, w * 0.56, h * 0.38);
        c.fillStyle = '#e5534b'; c.fillRect(w * 0.66, h * 0.22, w * 0.28, h * 0.10);
        c.fillStyle = '#c8d6e5'; c.fillRect(w * 0.66, h * 0.36, w * 0.26, h * 0.06);
        c.fillStyle = '#9bb2c9'; c.fillRect(w * 0.66, h * 0.46, w * 0.22, h * 0.06);
        // Timeline bar editor video warna-warni di bawah
        c.fillStyle = '#4fa8d6'; c.fillRect(w * 0.06, h * 0.68, w * 0.42, h * 0.09);
        c.fillStyle = '#f2c97d'; c.fillRect(w * 0.50, h * 0.68, w * 0.36, h * 0.09);
        c.fillStyle = '#6cc48c'; c.fillRect(w * 0.06, h * 0.81, w * 0.68, h * 0.09);
      }, [2.02, 0.885, -1.875]);
      isiLap.rotation.x = -0.18;
      pasang(akar, [0.11, 0.12, 0.11], '#faf3e4', [1.54, 0.79, -1.70], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.20, 0.04, 0.20], '#343a44', [2.68, 0.75, -1.92], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.04, 0.36, 0.04], '#4e5663', [2.68, 0.93, -1.92], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.28, 0.20, 0.28], '#f6d89c', [2.68, 1.17, -1.92], { bentuk: 'silinder', sudut: 0.45, sinar: true, garis: false });

      // Poster minimalis modern di dinding kanan atas meja
      pasang(akar, [0.76, 0.94, 0.05], '#2e343e', [2.05, 1.92, -2.26], { sudut: 0.04 });
      gambarDi(akar, [0.66, 0.84], (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#2c4863'); g.addColorStop(0.6, '#d98a5b'); g.addColorStop(1, '#f4d19b');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.fillStyle = '#fff5dc'; c.beginPath(); c.arc(w * 0.5, h * 0.46, w * 0.20, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#243447'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.35, h * 0.62); c.lineTo(w * 0.72, h * 0.76); c.lineTo(w, h * 0.56); c.lineTo(w, h); c.closePath(); c.fill();
      }, [2.05, 1.92, -2.228]);

      // PROP PACKING MALAM (Part 05): Tas travel & lipatan baju di atas kasur (hanya tampak saat Feil kemas baju ke Manado!)
      const tasTravel = kelompok();
      tasTravel.position.set(-1.95, 0.55, -0.58);
      tasTravel.visible = false;
      akar.add(tasTravel);
      pasang(tasTravel, [0.58, 0.30, 0.34], '#2c3e55', [0, 0.15, 0], { sudut: 0.06 });
      pasang(tasTravel, [0.46, 0.06, 0.24], '#1e2c3d', [0, 0.31, 0], { sudut: 0.03 });
      pasang(tasTravel, [0.06, 0.16, 0.06], '#1e2c3d', [-0.18, 0.36, 0.15], { sudut: 0.02 });
      pasang(tasTravel, [0.06, 0.16, 0.06], '#1e2c3d', [0.18, 0.36, 0.15], { sudut: 0.02 });
      // Lipatan baju rapi di sebelah tas yang sedang dimasukkan
      pasang(tasTravel, [0.34, 0.08, 0.28], '#e8dfd1', [0.04, 0.04, 0.44], { sudut: 0.04 });
      pasang(tasTravel, [0.32, 0.07, 0.26], '#5a7896', [0.02, 0.11, 0.43], { sudut: 0.04 });
      pasang(tasTravel, [0.28, 0.06, 0.24], '#c96f55', [0.00, 0.17, 0.42], { sudut: 0.04 });

      // HERO PROP: Panel Gelembung Chat HP 3D Melayang di sebelah Feil (dinamis, reset otomatis tiap frame!)
      const chatPanel = buatPanelChat3D(THREE, akar, pasang, kelompok, [-0.18, 1.38, -0.78], -0.14);

      const sinar = [
        pasangSinarVolumetrik(akar, [-0.25, 1.55, -1.1], { lebar: 2.1, tinggi: 3.6, warna: '#ffe6bc', opasitas: 0.13, miringZ: -0.18, miringX: 0.45 }),
      ];

      const bagian = { chatPanel, tasTravel, sinar };
      DUNIA.kamarFeil._lastBagian = bagian;
      return bagian;
    },
    gerak: (T) => {
      const b = DUNIA.kamarFeil._lastBagian;
      if (!b) return;
      b.chatPanel.grup.visible = false;
      if (b.tasTravel) b.tasTravel.visible = false;
      gerakSinarVolumetrik(b.sinar, T);
    },
  },

  // ---------- 11. KAMAR HANGAT CINDY (Nuansa krem & sage + lampu hias + panel chat HP 3D!) ----------
  kamarCindy: {
    cahaya: ['kamarMalam', 'kamarPagi', 'sore'],
    kamera: { dari: [-1.1, 1.50, 3.6], lihat: [0.2, 1.05, -0.8], fov: 36 },
    berdiri: [0, 0, 0.3],
    bangun: ({ THREE, akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      terapkanPBR(pasang(akar, [7.6, 0.2, 7.2], '#ffffff', [0, -0.1, 0.2], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.42, roughness: 0.34, metalness: 0.06 });
      pasangRefleksiLantai(akar, 0, 0.0, 7.2, 6.6, 0.18);

      // Dinding kamar krem lembut dengan aksen sage (jendela flush x = -0.70 .. +1.20!)
      terapkanPBR(pasang(akar, [7.6, 1.05, 0.22], '#f5ede2', [0, 0.525, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.38 });
      terapkanPBR(pasang(akar, [7.6, 1.35, 0.22], '#f5ede2', [0, 3.425, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.38 });
      terapkanPBR(pasang(akar, [3.10, 1.70, 0.22], '#f5ede2', [-2.25, 1.90, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.38 });
      terapkanPBR(pasang(akar, [2.60, 1.70, 0.22], '#f5ede2', [2.50, 1.90, -2.4], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.38 });
      terapkanPBR(pasang(akar, [0.22, 4.1, 7.2], '#efe6d8', [-3.7, 2.05, 0.2], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.38 });
      terapkanPBR(pasang(akar, [0.22, 4.1, 7.2], '#efe6d8', [3.7, 2.05, 0.2], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.38 });
      pasang(akar, [7.6, 0.2, 7.2], '#faf5eb', [0, 4.1, 0.2], { sudut: 0, garis: false });

      // Kusen jendela putih krem + tirai tipis + lampu tumblr (fairy lights emissive bloom!)
      pasang(akar, [2.00, 0.09, 0.26], '#d9cbb8', [0.25, 1.07, -2.4], { sudut: 0 });
      pasang(akar, [2.00, 0.09, 0.26], '#d9cbb8', [0.25, 2.74, -2.4], { sudut: 0 });
      pasang(akar, [0.09, 1.74, 0.26], '#d9cbb8', [-0.70, 1.90, -2.4], { sudut: 0 });
      pasang(akar, [0.09, 1.74, 0.26], '#d9cbb8', [1.20, 1.90, -2.4], { sudut: 0 });
      pasang(akar, [0.06, 1.66, 0.14], '#d9cbb8', [0.25, 1.90, -2.4], { sudut: 0 });
      const kaca = pasang(akar, [1.86, 1.62, 0.02], '#d6ebf8', [0.25, 1.90, -2.4], { sudut: 0, garis: false, bayang: false });
      kaca.material = bahanKacaRefraksi('#d6ebf8', 0.16);
      pasang(akar, [0.36, 1.98, 0.14], '#dce4dc', [-0.86, 1.86, -2.24], { sudut: 0.16 });
      pasang(akar, [0.36, 1.98, 0.14], '#dce4dc', [1.36, 1.86, -2.24], { sudut: 0.16 });
      for (let i = 0; i < 7; i++) {
        const fx = -0.65 + i * 0.30;
        const fy = 2.62 - Math.sin((i / 6) * Math.PI) * 0.18;
        pasang(akar, [0.065, 0.065, 0.065], '#fff2c2', [fx, fy, -2.20], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
      }
      pasangPohonRimbun(akar, kelompok, pasang, 1.6, -5.6, 0.92, 'teduh');

      // Tempat tidur Cindy rapi bernuansa sage-krem di sisi kanan (permukaan kasur y = 0.50!)
      terapkanPBR(pasang(akar, [1.58, 0.34, 2.25], '#ffffff', [2.15, 0.24, -0.95], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
      pasang(akar, [1.50, 0.18, 2.15], '#faf6ee', [2.15, 0.44, -0.95], { sudut: 0.18 });
      pasang(akar, [1.52, 0.10, 1.48], '#7c9e87', [2.15, 0.50, -0.60], { sudut: 0.22 });
      pasang(akar, [0.68, 0.16, 0.42], '#fff9ef', [2.15, 0.56, -1.78], { sudut: 0.45 });
      pasang(akar, [0.34, 0.26, 0.24], '#e8b4a0', [2.50, 0.62, -1.45], { bentuk: 'bulat', sudut: 0.72 }); // bantal aksen pastel
      terapkanPBR(pasang(akar, [1.62, 0.94, 0.10], '#ffffff', [2.15, 0.62, -2.08], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });

      // Meja nakas / rak buku kecil hangat di sisi kiri + lampu tidur menyala lembut + tanaman pot
      terapkanPBR(pasang(akar, [1.10, 0.74, 0.58], '#ffffff', [-2.05, 0.37, -1.92], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
      pasang(akar, [0.18, 0.04, 0.18], '#c4966e', [-1.80, 0.76, -1.92], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.04, 0.28, 0.04], '#c4966e', [-1.80, 0.90, -1.92], { bentuk: 'silinder', sudut: 0.3 });
      pasang(akar, [0.28, 0.22, 0.28], '#ffe3ad', [-1.80, 1.12, -1.92], { bentuk: 'silinder', sudut: 0.45, sinar: true, garis: false });
      pasang(akar, [0.24, 0.22, 0.24], '#d68c6e', [-2.35, 0.85, -1.88], { bentuk: 'silinder', sudut: 0.3 });
      terapkanSSS(pasang(akar, [0.36, 0.32, 0.36], '#5e8f58', [-2.35, 1.06, -1.88], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#a2d462', intensitas: 0.24 });

      // Bingkai lukisan bunga lembut di dinding kiri
      pasang(akar, [0.74, 0.88, 0.05], '#c9a67c', [-2.05, 1.92, -2.26], { sudut: 0.04 });
      gambarDi(akar, [0.64, 0.78], (c, w, h) => {
        c.fillStyle = '#faf4e8'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#7c9e87'; c.beginPath(); c.ellipse(w * 0.45, h * 0.65, w * 0.14, h * 0.22, -0.35, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#6b8e78'; c.beginPath(); c.ellipse(w * 0.58, h * 0.62, w * 0.14, h * 0.22, 0.35, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#e89b84'; c.beginPath(); c.arc(w * 0.50, h * 0.38, w * 0.18, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f5d284'; c.beginPath(); c.arc(w * 0.50, h * 0.38, w * 0.07, 0, Math.PI * 2); c.fill();
      }, [-2.05, 1.92, -2.228]);

      // HERO PROP: Panel Gelembung Chat HP 3D Melayang di sebelah Cindy!
      const chatPanel = buatPanelChat3D(THREE, akar, pasang, kelompok, [0.16, 1.38, -0.78], 0.14);

      const sinar = [
        pasangSinarVolumetrik(akar, [0.25, 1.55, -1.1], { lebar: 2.1, tinggi: 3.6, warna: '#ffe6bc', opasitas: 0.13, miringZ: 0.18, miringX: 0.45 }),
      ];

      const bagian = { chatPanel, sinar };
      DUNIA.kamarCindy._lastBagian = bagian;
      return bagian;
    },
    gerak: (T) => {
      const b = DUNIA.kamarCindy._lastBagian;
      if (!b) return;
      b.chatPanel.grup.visible = false;
      gerakSinarVolumetrik(b.sinar, T);
    },
  },

  // ---------- 12. TAMAN SENJA ROMANTIS (Feil & Cindy makin dekat, resmi jadian & penutup Part 01!) ----------
  tamanSenja: {
    cahaya: ['sore', 'pagi', 'malam'],
    kamera: { dari: [0.4, 1.48, 4.6], lihat: [0.0, 1.0, -1.4], fov: 38 },
    berdiri: [0, 0, 0.2],
    bangun: ({ akar, pasang, kelompok, teksturKanvas }) => {
      const tex = buatTekstur(teksturKanvas);
      // Hamparan rumput taman luas + jalur setapak batu taman rapi
      terapkanPBR(pasang(akar, [48, 0.2, 48], '#ffffff', [0, -0.11, -6], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.90 });
      terapkanPBR(pasang(akar, [32, 0.2, 3.8], '#ffffff', [0, -0.095, 0.25], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.72, roughness: 0.78 });
      pasangKanstin(akar, pasang, tex, 0, -1.66, 28, false);
      pasangKanstin(akar, pasang, tex, 0, 2.16, 28, false);

      // Kolam refleksi senja kecil + caustics hangat di kejauhan kiri
      const caustics = [
        pasangGenanganCaustics(akar, -3.6, -4.4, 4.4, 2.6, { rotY: 0.08, opasitasRef: 0.66, opasitasCaustics: 0.36, opasitasBasah: 0.26 }),
      ];

      // Bangku taman kayu utama di tengah (z = -1.65, permukaan dudukan y = 0.49 -> pas untuk Feil & Cindy duduk berdampingan!)
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, 0.0, -1.65, 0);
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, -4.8, -1.75, 0.15);
      pasangBangkuTrotoar(akar, kelompok, pasang, tex, 4.8, -1.75, -0.15);

      // Lampu taman klasik menyala hangat keemasan (Emissive Bloom!)
      for (const lx of [-2.4, 2.4, -6.5, 6.5]) {
        pasang(akar, [0.10, 3.15, 0.10], '#343b44', [lx, 1.57, -2.15], { bentuk: 'silinder', sudut: 0.3 });
        pasang(akar, [0.28, 0.28, 0.28], '#fff2c2', [lx, 3.24, -2.15], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        const halo = pasang(akar, [0.48, 0.48, 0.48], '#ffdfa0', [lx, 3.24, -2.15], { bentuk: 'bulat', sudut: 0.95, sinar: true, garis: false, bayang: false });
        halo.material.transparent = true; halo.material.opacity = 0.14;
      }

      // Rumpun bunga warna hangat romantis (rose, krem, emas)
      for (const [fx, fz, col] of [
        [-2.8, -2.3, '#f08c9a'], [-1.5, -2.35, '#f5d06e'], [1.5, -2.35, '#f08c9a'], [2.8, -2.3, '#faf0d7'],
        [-3.8, 2.6, '#f5d06e'], [0.4, 2.7, '#f08c9a'], [3.9, 2.6, '#faf0d7'],
      ]) {
        pasang(akar, [0.52, 0.28, 0.52], '#4b8045', [fx, 0.14, fz], { bentuk: 'bulat', sudut: 0.88, garis: false });
        pasang(akar, [0.16, 0.16, 0.16], col, [fx + 0.08, 0.30, fz + 0.05], { bentuk: 'bulat', sudut: 0.9, garis: false });
        pasang(akar, [0.13, 0.13, 0.13], '#fff3d6', [fx - 0.10, 0.26, fz - 0.04], { bentuk: 'bulat', sudut: 0.9, garis: false });
      }

      // Barisan pohon peneduh & palem ber-SSS + siluet kota senja hangat di cakrawala
      const p1 = pasangPohonRimbun(akar, kelompok, pasang, -5.2, -5.5, 1.15, 'teduh');
      const p2 = pasangPohonRimbun(akar, kelompok, pasang, 0.0, -7.2, 1.25, 'teduh');
      const p3 = pasangPohonRimbun(akar, kelompok, pasang, 5.4, -5.2, 1.12, 'teduh');
      pasangPohonRimbun(akar, kelompok, pasang, -9.2, -9.5, 1.22, 'palem');
      pasangPohonRimbun(akar, kelompok, pasang, 9.2, -9.8, 1.18, 'palem');
      pasangGedungTinggi(akar, pasang, tex, -9.5, -24, 6.2, 13.5, 5.0, '#e6e2dc', false);
      pasangGedungTinggi(akar, pasang, tex, -1.5, -27, 6.4, 12.0, 5.0, '#eae3da', true);
      pasangGedungTinggi(akar, pasang, tex, 7.8, -25, 6.6, 15.0, 5.0, '#e6e2dc', true);

      // Sinar matahari senja volumetrik (god-rays keemasan!)
      const sinar = [
        pasangSinarVolumetrik(akar, [-2.0, 4.4, -3.4], { lebar: 4.6, tinggi: 10.0, warna: '#ffd796', opasitas: 0.17, miringZ: -0.36, miringX: 0.10 }),
        pasangSinarVolumetrik(akar, [2.6, 4.8, -5.0], { lebar: 4.8, tinggi: 10.5, warna: '#ffcf88', opasitas: 0.15, miringZ: -0.34, miringX: 0.10 }),
      ];

      const bagian = { caustics, sinar, tajuk: [p1.tajuk, p2.tajuk, p3.tajuk] };
      DUNIA.tamanSenja._lastBagian = bagian;
      return bagian;
    },
    gerak: (T) => {
      const b = DUNIA.tamanSenja._lastBagian;
      if (!b) return;
      gerakCaustics(b.caustics, T);
      gerakSinarVolumetrik(b.sinar, T);
    },
  },
};

// Pembantu Panel Chat HP 3D Dinamis (gelembung pesan gaya modern, tajam & terbaca jelas di 9:16!)
function buatPanelChat3D(THREE, akar, pasang, kelompok, posisi, rotY = 0) {
  const grup = kelompok();
  grup.position.set(...posisi);
  grup.rotation.y = rotY;
  grup.visible = false;
  akar.add(grup);

  // Bodi HP minimalis tipis melayang
  pasang(grup, [0.96, 1.38, 0.045], '#232833', [0, 0, -0.025], { sudut: 0.08 });
  const c = document.createElement('canvas');
  c.width = 512; c.height = 736;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  let kunciTerakhir = '';
  function atur(nama, status, pesanList) {
    const k = JSON.stringify([nama, status, pesanList]);
    if (k === kunciTerakhir) return;
    kunciTerakhir = k;
    const w = c.width, h = c.height;
    // Latar chat hangat modern
    ctx.fillStyle = '#efe8dc';
    ctx.fillRect(0, 0, w, h);
    // Header aplikasi chat
    ctx.fillStyle = '#2d4660';
    ctx.fillRect(0, 0, w, 108);
    // Avatar lingkaran
    ctx.fillStyle = '#e5c998';
    ctx.beginPath(); ctx.arc(58, 56, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2d4660';
    ctx.font = 'bold 34px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(nama[0].toUpperCase(), 58, 58);
    // Nama & status online
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px Arial, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(nama, 104, 44);
    ctx.fillStyle = '#9be8b4'; ctx.font = '24px Arial, sans-serif';
    ctx.fillText('● ' + status, 104, 78);

    // Gelembung pesan
    let y = 148;
    for (const p of pesanList) {
      const isKanan = p.dari === 'kanan';
      const lines = p.teks;
      const bh = lines.length * 38 + 38;
      const bw = 375;
      const bx = isKanan ? w - bw - 26 : 26;
      ctx.fillStyle = isKanan ? '#d2f0c8' : '#ffffff';
      ctx.beginPath();
      ctx.roundRect(bx, y, bw, bh, 22);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#232833';
      ctx.font = 'bold 27px Arial, sans-serif';
      ctx.textAlign = 'left';
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, bx + 20, y + 36 + idx * 38);
      });
      if (p.jam) {
        ctx.fillStyle = '#6f7885'; ctx.font = '18px Arial, sans-serif'; ctx.textAlign = 'right';
        ctx.fillText(p.jam, bx + bw - 16, y + bh - 12);
      }
      y += bh + 26;
    }

    // Kotak ketik di bawah
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(22, h - 78, w - 44, 54, 27); ctx.fill();
    ctx.fillStyle = '#8b94a0'; ctx.font = '24px Arial, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Ketik pesan...', 46, h - 50);
    tex.needsUpdate = true;
  }

  atur('Cindy', 'online', [{ dari: 'kanan', teks: ['Halo Cindy :)'], jam: '20:14' }]);
  const layar = new THREE.Mesh(
    new THREE.PlaneGeometry(0.88, 1.28),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide })
  );
  layar.position.set(0, 0, 0.002);
  grup.add(layar);
  return { grup, atur };
}

// Daftarkan 6 dunia baru diperluas (malKota, warungKopi, warungBiasa, lapanganWarga, tamanKota, balaiDesa)
Object.assign(DUNIA, buatDuniaBaru({
  buatTekstur,
  pasangPohonRimbun,
  pasangBangkuTrotoar,
  pasangGedungTinggi,
  pasangKanstin,
  pasangMobilKota,
  pasangKendaraan2,
}));

// Daftarkan 6 dunia desa dataran tinggi (kebunSayur, jalanDesaTinggi, terasRumahDesa, warungDesa, sungaiJembatanDesa, bukitPandangDesa)
Object.assign(DUNIA, buatDuniaDesa({
  buatTekstur,
  pasangPohonRimbun,
  pasangKendaraan2,
}));

// Daftarkan 2 dunia Cibinong khusus Part 02 (salonNailArt & komplekCibinong)
Object.assign(DUNIA, buatDuniaCibinong({
  buatTekstur,
  pasangPohonRimbun,
  pasangKanstin,
  pasangBangkuTrotoar,
  pasangMobilKota,
  pasangKendaraan2,
}));

// Daftarkan 6 dunia baru khusus Part 03 (restoranSolaria, arenaTimezone, puncakBogor, gerejaCibinong, kamarCindy, bandaraKeberangkatan)
Object.assign(DUNIA, buatDuniaPart3({
  buatTekstur,
  pasangPohonRimbun,
  pasangKanstin,
  pasangMobilKota,
  pasangKendaraan2,
}));

// Daftarkan 2 dunia baru khusus Part 04 (ruangTamuFeil & butikBaju)
Object.assign(DUNIA, buatDuniaPart4({
  buatTekstur,
}));

// Daftarkan 4 dunia baru khusus Part 05 (tokoRetailManado, kotaManado, kabinPesawat, kamarVero)
Object.assign(DUNIA, buatDuniaPart5({
  buatTekstur,
  pasangKanstin,
  pasangMobilKota,
  pasangKendaraan2,
}));



