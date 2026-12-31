// KARAKTER: Katalog Template Modular Lengkap (Siap Pakai Ulang)
// Berisi: 6 warna kulit, 20 rambut/hijab, 20 baju, 20 celana/rok, 20 sepatu, 20 aksesoris.
// Cara pakai: tambahkan entri baru di KARAKTER memakai buatKarakter({ ... }).

export const WARNA_KULIT = {
  pucat: '#fae0cb',
  cerah: '#f6d5b8',
  hangat: '#f0c49b',
  kuningLangsat: '#e8b98a',
  sawo: '#d89f72',
  cokelat: '#b07850',
};

// ---------- 20 PRESET SEPATU ----------
export const SEPATU = {
  sneaker: '#faf3e6',
  kanvas: '#2f3b4c',
  loafers: '#6e4b3a',
  pantofel: '#3b2820',
  sandal: '#b88c65',
  sneakerMerah: '#c8523b',
  sneakerHijau: '#4b6e58',
  sneakerKuning: '#e0ac4b',
  sneakerHitam: '#262b38',
  bootsCokelat: '#5c3a28',
  bootsHitam: '#22242a',
  slipOnAbu: '#7a808a',
  slipOnKrem: '#dfd3be',
  flatShoes: '#c98a7c',
  flatDongker: '#2e3c52',
  sandalJepit: '#488b8f',
  sepatuSekolah: '#202226',
  sepatuLari: '#d96b43',
  maryJane: '#5a312c',
  espadrille: '#c4a678',
};

// ---------- 20 PRESET CELANA / ROK ----------
const banPinggang = ({ badan, ukuran, pasang }, warna, tinggi = 0.042, y = 0.032) => {
  const [bw, , bd] = ukuran.badan;
  pasang(badan, [bw + 0.018, tinggi, bd + 0.018], warna, [0, y, 0], { sudut: 0.28 });
};

export const CELANA = {
  chino: {
    bawahan: 'celana',
    warnaDefault: '#595248',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.55));
      ctx.pasang(ctx.badan, [0.055, 0.046, 0.02], aksen || '#e8b86d', [0, 0.032, bd / 2 + 0.01], { sudut: 0.2, garis: false });
    },
  },
  jeans: {
    bawahan: 'celana',
    warnaDefault: '#3a536b',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.78), 0.046, 0.034);
      ctx.pasang(ctx.badan, [0.024, 0.024, 0.018], aksen || '#e8b86d', [0, 0.035, bd / 2 + 0.012], { sudut: 0.9, garis: false });
    },
  },
  kulot: {
    bawahan: 'celana',
    warnaDefault: '#38475a',
    pasangDetail: (ctx, warna, aksen) => {
      const [bw, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, warna, 0.038, 0.03);
      ctx.pasang(ctx.badan, [0.055, 0.028, 0.022], aksen || '#faf3e6', [bw * 0.24, 0.03, bd / 2 + 0.01], { sudut: 0.6, garis: false });
    },
  },
  rok: {
    bawahan: 'rok',
    warnaDefault: '#38475a',
    pasangDetail: (ctx, warna, aksen) => {
      banPinggang(ctx, aksen || ctx.gelapkan(warna, 0.8), 0.048, 0.032);
    },
  },
  cargo: {
    bawahan: 'celana',
    warnaDefault: '#5a6349',
    pasangDetail: (ctx, warna, aksen) => {
      const [bw, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.65), 0.044, 0.032);
      ctx.pasang(ctx.badan, [0.05, 0.04, 0.018], aksen || '#262b38', [0, 0.032, bd / 2 + 0.01], { sudut: 0.2, garis: false });
      for (const s of [-1, 1]) {
        ctx.pasang(ctx.badan, [0.032, 0.085, 0.09], ctx.gelapkan(warna, 0.86), [s * (bw / 2 + 0.012), 0.02, 0], { sudut: 0.3 });
      }
    },
  },
  jogger: {
    bawahan: 'celana',
    warnaDefault: '#4a525e',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.86), 0.044, 0.032);
      for (const s of [-1, 1]) {
        ctx.pasang(ctx.badan, [0.014, 0.07, 0.014], aksen || '#faf3e6', [s * 0.028, 0.01, bd / 2 + 0.012], { sudut: 0.6, garis: false });
      }
    },
  },
  bahanFormal: {
    bawahan: 'celana',
    warnaDefault: '#2f3542',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, '#22242a', 0.04, 0.032);
      ctx.pasang(ctx.badan, [0.052, 0.038, 0.018], aksen || '#d5dae0', [0, 0.032, bd / 2 + 0.01], { sudut: 0.15, garis: false });
    },
  },
  jeansRobek: {
    bawahan: 'celana',
    warnaDefault: '#4d6c8a',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, aksen || '#6e4b3a', 0.042, 0.032);
      ctx.pasang(ctx.badan, [0.045, 0.038, 0.018], '#e8b86d', [0, 0.032, bd / 2 + 0.01], { sudut: 0.2, garis: false });
    },
  },
  celanaPendek: {
    bawahan: 'celana',
    warnaDefault: '#7a6f5d',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.84), 0.038, 0.03);
      ctx.pasang(ctx.badan, [0.05, 0.022, 0.016], aksen || '#faf3e6', [0, 0.03, bd / 2 + 0.01], { sudut: 0.5, garis: false });
    },
  },
  rokPlisket: {
    bawahan: 'rok',
    warnaDefault: '#b87a68',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.88), 0.045, 0.034);
      ctx.pasang(ctx.badan, [0.07, 0.032, 0.02], aksen || '#faf3e6', [0, 0.034, bd / 2 + 0.012], { sudut: 0.6, garis: false });
    },
  },
  rokAline: {
    bawahan: 'rok',
    warnaDefault: '#6b5344',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.82), 0.046, 0.034);
      for (const s of [-1, 1]) {
        ctx.pasang(ctx.badan, [0.022, 0.022, 0.016], aksen || '#e8b86d', [s * 0.055, 0.034, bd / 2 + 0.012], { sudut: 0.9, garis: false });
      }
    },
  },
  rokDenim: {
    bawahan: 'rok',
    warnaDefault: '#3d5a78',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.78), 0.048, 0.034);
      ctx.pasang(ctx.badan, [0.024, 0.024, 0.018], aksen || '#e8b86d', [0, 0.036, bd / 2 + 0.012], { sudut: 0.9, garis: false });
    },
  },
  sarung: {
    bawahan: 'rok',
    warnaDefault: '#3b5249',
    pasangDetail: (ctx, warna, aksen) => {
      banPinggang(ctx, aksen || '#e8b86d', 0.068, 0.042);
      banPinggang(ctx, ctx.gelapkan(warna, 0.72), 0.028, 0.042);
    },
  },
  celanaTraining: {
    bawahan: 'celana',
    warnaDefault: '#2c3545',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.85), 0.045, 0.032);
      ctx.pasang(ctx.badan, [0.12, 0.018, 0.016], aksen || '#faf3e6', [0, 0.032, bd / 2 + 0.012], { sudut: 0.4, garis: false });
    },
  },
  celanaCorduroy: {
    bawahan: 'celana',
    warnaDefault: '#8c5a3c',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.74), 0.05, 0.034);
      ctx.pasang(ctx.badan, [0.026, 0.026, 0.018], aksen || '#3b2820', [0, 0.035, bd / 2 + 0.012], { sudut: 0.9, garis: false });
    },
  },
  celanaHighwaist: {
    bawahan: 'celana',
    warnaDefault: '#4d4843',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.85), 0.068, 0.044);
      for (const y of [0.056, 0.03]) {
        ctx.pasang(ctx.badan, [0.022, 0.022, 0.016], aksen || '#e8b86d', [0, y, bd / 2 + 0.012], { sudut: 0.9, garis: false });
      }
    },
  },
  celanaKerja: {
    bawahan: 'celana',
    warnaDefault: '#4b555c',
    pasangDetail: (ctx, warna, aksen) => {
      const [bw, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, '#2b2d30', 0.044, 0.032);
      ctx.pasang(ctx.badan, [0.04, 0.036, 0.018], aksen || '#c9cfd6', [0, 0.032, bd / 2 + 0.01], { sudut: 0.2, garis: false });
      ctx.pasang(ctx.badan, [0.024, 0.05, 0.024], aksen || '#d96b43', [bw / 2 + 0.012, 0.022, 0.03], { sudut: 0.4, garis: false });
    },
  },
  rokSpan: {
    bawahan: 'rok',
    warnaDefault: '#363d4d',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.72), 0.044, 0.034);
      ctx.pasang(ctx.badan, [0.048, 0.034, 0.018], aksen || '#e8b86d', [0, 0.034, bd / 2 + 0.012], { sudut: 0.2, garis: false });
    },
  },
  celanaLinen: {
    bawahan: 'celana',
    warnaDefault: '#d8cbb5',
    pasangDetail: (ctx, warna, aksen) => {
      const [, , bd] = ctx.ukuran.badan;
      banPinggang(ctx, ctx.gelapkan(warna, 0.92), 0.042, 0.032);
      ctx.pasang(ctx.badan, [0.06, 0.024, 0.018], aksen || '#8c6e54', [0, 0.032, bd / 2 + 0.01], { sudut: 0.5, garis: false });
    },
  },
  rokSusun: {
    bawahan: 'rok',
    warnaDefault: '#5a7870',
    pasangDetail: (ctx, warna, aksen) => {
      banPinggang(ctx, aksen || '#faf3e6', 0.038, 0.032);
    },
  },
};

// ---------- 20 PRESET BAJU ----------
export const BAJU = {
  kaos: {
    lenganPendek: true,
    warnaDefault: '#3f6a73',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      pasang(badan, [0.16, 0.045, 0.04], dalam || gelapkan(warna, 0.78), [0, bh - 0.018, bd / 2 - 0.004], { sudut: 0.65 });
      pasang(badan, [bw * 0.84, 0.055, 0.018], aksen || '#faf3e6', [0, bh * 0.66, bd / 2 + 0.004], { sudut: 0.2, garis: false });
    },
  },
  overshirt: {
    lenganPendek: false,
    warnaDefault: '#3f6a73',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [, bh, bd] = ukuran.badan;
      pasang(badan, [0.17, 0.055, 0.04], dalam || '#faf3e6', [0, bh - 0.02, bd / 2 - 0.005], { sudut: 0.6 });
      pasang(badan, [0.095, 0.095, 0.022], gelapkan(warna, 0.82), [0.09, bh * 0.68, bd / 2 + 0.006], { sudut: 0.25 });
      pasang(badan, [0.024, 0.024, 0.018], aksen || '#e8b86d', [0.09, bh * 0.71, bd / 2 + 0.018], { sudut: 0.9, garis: false });
    },
  },
  kardigan: {
    lenganPendek: true,
    warnaDefault: '#e8b86d',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      pasang(badan, [bw * 0.36, bh * 0.94, 0.032], dalam || '#faf3e6', [0, bh * 0.49, bd / 2 - 0.004], { sudut: 0.35 });
      pasang(badan, [0.024, 0.024, 0.018], aksen || '#d96b43', [bw * 0.24, bh * 0.64, bd / 2 + 0.012], { sudut: 0.9, garis: false });
      pasang(badan, [0.024, 0.024, 0.018], gelapkan('#3f6a73', 0.9), [bw * 0.24, bh * 0.44, bd / 2 + 0.012], { sudut: 0.9, garis: false });
      pasang(badan, [0.075, 0.075, 0.018], gelapkan(warna, 0.88), [-bw * 0.3, bh * 0.24, bd / 2 + 0.006], { sudut: 0.3 });
    },
  },
  hoodie: {
    lenganPendek: false,
    warnaDefault: '#4f6d7a',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      pasang(badan, [bw * 0.82, 0.13, 0.11], gelapkan(warna, 0.88), [0, bh - 0.03, -(bd / 2 + 0.025)], { sudut: 0.75 });
      for (const s of [-1, 1]) {
        pasang(badan, [0.018, 0.14, 0.016], dalam || '#faf3e6', [s * 0.055, bh * 0.78, bd / 2 + 0.008], { sudut: 0.6, garis: false });
      }
      pasang(badan, [bw * 0.64, bh * 0.28, 0.026], gelapkan(warna, 0.85), [0, bh * 0.24, bd / 2 + 0.008], { sudut: 0.35 });
      if (aksen) pasang(badan, [0.035, 0.02, 0.014], aksen, [bw * 0.2, bh * 0.31, bd / 2 + 0.02], { sudut: 0.4, garis: false });
    },
  },
  sweater: {
    lenganPendek: false,
    warnaDefault: '#c97b63',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam) => {
      const [bw, bh, bd] = ukuran.badan;
      pasang(badan, [0.18, 0.055, 0.05], dalam || '#faf3e6', [0, bh - 0.012, bd / 2 - 0.008], { sudut: 0.55 });
      pasang(badan, [bw + 0.016, 0.055, bd + 0.016], gelapkan(warna, 0.82), [0, 0.04, 0], { sudut: 0.3 });
    },
  },
  rompi: {
    lenganPendek: false,
    warnaDefault: '#3f6a73',
    pakaiLenganDalam: true,
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [, bh, bd] = ukuran.badan;
      pasang(badan, [0.14, 0.14, 0.026], dalam || '#faf3e6', [0, bh - 0.06, bd / 2 - 0.002], { sudut: 0.2, putar: [0, 0, 45] });
      for (const y of [0.56, 0.38, 0.22]) {
        pasang(badan, [0.022, 0.022, 0.016], aksen || gelapkan(warna, 0.55), [0, bh * y, bd / 2 + 0.01], { sudut: 0.9, garis: false });
      }
    },
  },
  kemeja: {
    lenganPendek: false,
    warnaDefault: '#faf3e6',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [, bh, bd] = ukuran.badan;
      for (const s of [-1, 1]) {
        pasang(badan, [0.085, 0.05, 0.024], gelapkan(warna, 0.93), [s * 0.065, bh - 0.032, bd / 2 + 0.006], { sudut: 0.3, putar: [0, 0, s * -16] });
      }
      pasang(badan, [0.032, bh * 0.88, 0.014], gelapkan(warna, 0.94), [0, bh * 0.47, bd / 2 + 0.005], { sudut: 0.2, garis: false });
      for (const y of [0.76, 0.58, 0.4, 0.22]) {
        pasang(badan, [0.018, 0.018, 0.014], aksen || '#595248', [0, bh * y, bd / 2 + 0.012], { sudut: 0.9, garis: false });
      }
      pasang(badan, [0.085, 0.085, 0.018], gelapkan(warna, 0.9), [0.095, bh * 0.68, bd / 2 + 0.006], { sudut: 0.25 });
    },
  },
  jaketBomber: {
    lenganPendek: false,
    warnaDefault: '#4b6e58',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      const rib = aksen || gelapkan(warna, 0.68);
      pasang(badan, [0.19, 0.052, 0.06], rib, [0, bh - 0.012, 0], { sudut: 0.5 });
      pasang(badan, [bw + 0.018, 0.056, bd + 0.018], rib, [0, 0.04, 0], { sudut: 0.3 });
      pasang(badan, [0.02, bh * 0.86, 0.016], dalam || '#e8b86d', [0, bh * 0.48, bd / 2 + 0.008], { sudut: 0.3, garis: false });
      for (const s of [-1, 1]) {
        pasang(badan, [0.08, 0.022, 0.016], rib, [s * 0.11, bh * 0.32, bd / 2 + 0.009], { sudut: 0.3, putar: [0, 0, s * 22], garis: false });
      }
    },
  },
  jaketDenim: {
    lenganPendek: false,
    warnaDefault: '#3d5a78',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      pasang(badan, [bw * 0.3, bh * 0.9, 0.022], dalam || '#faf3e6', [0, bh * 0.49, bd / 2 - 0.002], { sudut: 0.3 });
      for (const s of [-1, 1]) {
        pasang(badan, [0.085, 0.085, 0.022], gelapkan(warna, 0.85), [s * 0.11, bh * 0.68, bd / 2 + 0.009], { sudut: 0.25 });
        pasang(badan, [0.02, 0.02, 0.014], aksen || '#e8b86d', [s * 0.11, bh * 0.71, bd / 2 + 0.02], { sudut: 0.9, garis: false });
      }
    },
  },
  kaosGaris: {
    lenganPendek: true,
    warnaDefault: '#faf3e6',
    pasangDetail: ({ badan, ukuran, pasang }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      const g = aksen || '#3f6a73';
      for (const y of [0.76, 0.56, 0.36]) {
        pasang(badan, [bw + 0.014, 0.044, bd + 0.014], g, [0, bh * y, 0], { sudut: 0.2, garis: false });
      }
    },
  },
  polo: {
    lenganPendek: true,
    warnaDefault: '#3f6a73',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [, bh, bd] = ukuran.badan;
      for (const s of [-1, 1]) {
        pasang(badan, [0.088, 0.048, 0.026], aksen || gelapkan(warna, 0.78), [s * 0.066, bh - 0.026, bd / 2 + 0.006], { sudut: 0.3, putar: [0, 0, s * -16] });
      }
      pasang(badan, [0.044, 0.16, 0.016], gelapkan(warna, 0.88), [0, bh * 0.76, bd / 2 + 0.005], { sudut: 0.25, garis: false });
      for (const y of [0.81, 0.72]) {
        pasang(badan, [0.018, 0.018, 0.014], dalam || '#faf3e6', [0, bh * y, bd / 2 + 0.013], { sudut: 0.9, garis: false });
      }
    },
  },
  turtleneck: {
    lenganPendek: false,
    warnaDefault: '#38475a',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna) => {
      const [bw, bh, bd] = ukuran.badan;
      pasang(badan, [0.19, 0.095, 0.18], gelapkan(warna, 0.9), [0, bh + 0.018, 0], { sudut: 0.65 });
      pasang(badan, [bw + 0.014, 0.048, bd + 0.014], gelapkan(warna, 0.84), [0, 0.036, 0], { sudut: 0.3 });
    },
  },
  blazer: {
    lenganPendek: false,
    warnaDefault: '#363d4d',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      pasang(badan, [bw * 0.34, bh * 0.92, 0.026], dalam || '#faf3e6', [0, bh * 0.49, bd / 2 - 0.002], { sudut: 0.3 });
      for (const s of [-1, 1]) {
        pasang(badan, [0.065, 0.18, 0.024], gelapkan(warna, 0.84), [s * 0.088, bh * 0.74, bd / 2 + 0.01], { sudut: 0.3, putar: [0, 0, s * -18] });
      }
      for (const y of [0.46, 0.3]) {
        pasang(badan, [0.024, 0.024, 0.018], aksen || '#e8b86d', [0.055, bh * y, bd / 2 + 0.012], { sudut: 0.9, garis: false });
      }
    },
  },
  batik: {
    lenganPendek: true,
    warnaDefault: '#7a442d',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      const m = aksen || '#e8b86d';
      pasang(badan, [0.06, bh * 0.92, 0.016], gelapkan(warna, 0.78), [0, bh * 0.48, bd / 2 + 0.005], { sudut: 0.2, garis: false });
      for (const y of [0.72, 0.48, 0.24]) {
        pasang(badan, [0.046, 0.046, 0.014], m, [-0.11, bh * y, bd / 2 + 0.008], { sudut: 0.15, putar: [0, 0, 45], garis: false });
        pasang(badan, [0.046, 0.046, 0.014], m, [0.11, bh * y, bd / 2 + 0.008], { sudut: 0.15, putar: [0, 0, 45], garis: false });
      }
      pasang(badan, [bw + 0.014, 0.036, bd + 0.014], m, [0, 0.06, 0], { sudut: 0.2, garis: false });
    },
  },
  koko: {
    lenganPendek: false,
    warnaDefault: '#faf3e6',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [, bh, bd] = ukuran.badan;
      const b = aksen || '#3f6a73';
      pasang(badan, [0.18, 0.052, 0.16], gelapkan(warna, 0.94), [0, bh + 0.008, 0], { sudut: 0.55 });
      pasang(badan, [0.075, bh * 0.52, 0.016], b, [0, bh * 0.68, bd / 2 + 0.006], { sudut: 0.25, garis: false });
      for (const y of [0.84, 0.7, 0.56]) {
        pasang(badan, [0.02, 0.02, 0.014], dalam || '#e8b86d', [0, bh * y, bd / 2 + 0.014], { sudut: 0.9, garis: false });
      }
    },
  },
  overall: {
    lenganPendek: true,
    warnaDefault: '#faf3e6',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      const denim = aksen || '#3d5a78';
      pasang(badan, [bw * 0.72, bh * 0.58, 0.028], denim, [0, bh * 0.36, bd / 2 + 0.006], { sudut: 0.3 });
      pasang(badan, [bw * 0.42, bh * 0.22, 0.022], gelapkan(denim, 0.85), [0, bh * 0.48, bd / 2 + 0.018], { sudut: 0.25 });
      for (const s of [-1, 1]) {
        pasang(badan, [0.044, bh * 0.42, 0.02], denim, [s * 0.1, bh * 0.8, bd / 2 + 0.007], { sudut: 0.3 });
        pasang(badan, [0.044, bh * 0.42, 0.02], denim, [s * 0.1, bh * 0.8, -(bd / 2 + 0.007)], { sudut: 0.3 });
        pasang(badan, [0.024, 0.024, 0.016], '#e8b86d', [s * 0.1, bh * 0.62, bd / 2 + 0.018], { sudut: 0.9, garis: false });
      }
    },
  },
  tunik: {
    lenganPendek: false,
    warnaDefault: '#b87a68',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      pasang(badan, [bw + 0.024, 0.042, bd + 0.024], aksen || gelapkan(warna, 0.78), [0, bh * 0.22, 0], { sudut: 0.35 });
      pasang(badan, [0.032, bh * 0.44, 0.014], gelapkan(warna, 0.88), [0, bh * 0.74, bd / 2 + 0.005], { sudut: 0.25, garis: false });
      for (const y of [0.84, 0.72, 0.6]) {
        pasang(badan, [0.018, 0.018, 0.014], dalam || '#faf3e6', [0, bh * y, bd / 2 + 0.012], { sudut: 0.9, garis: false });
      }
    },
  },
  celemek: {
    lenganPendek: true,
    warnaDefault: '#faf3e6',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      const apron = aksen || '#595248';
      pasang(badan, [bw * 0.78, bh * 0.74, 0.028], apron, [0, bh * 0.4, bd / 2 + 0.008], { sudut: 0.3 });
      pasang(badan, [bw * 0.54, bh * 0.22, 0.02], gelapkan(apron, 0.84), [0, bh * 0.24, bd / 2 + 0.02], { sudut: 0.25 });
      for (const s of [-1, 1]) {
        pasang(badan, [0.03, bh * 0.26, 0.018], apron, [s * 0.095, bh * 0.86, bd / 2 + 0.008], { sudut: 0.3 });
      }
      pasang(badan, [bw + 0.02, 0.032, bd + 0.02], apron, [0, bh * 0.14, 0], { sudut: 0.3 });
    },
  },
  seragamSMA: {
    lenganPendek: true,
    warnaDefault: '#faf3e6',
    pasangDetail: ({ badan, ukuran, pasang, gelapkan }, warna, dalam, aksen) => {
      const [, bh, bd] = ukuran.badan;
      const dasi = aksen || '#6c7a89';
      for (const s of [-1, 1]) {
        pasang(badan, [0.085, 0.048, 0.022], gelapkan(warna, 0.94), [s * 0.064, bh - 0.028, bd / 2 + 0.006], { sudut: 0.3, putar: [0, 0, s * -16] });
      }
      pasang(badan, [0.046, bh * 0.54, 0.02], dasi, [0, bh * 0.62, bd / 2 + 0.01], { sudut: 0.25 });
      pasang(badan, [0.082, 0.082, 0.018], gelapkan(warna, 0.92), [0.1, bh * 0.68, bd / 2 + 0.006], { sudut: 0.25 });
    },
  },
  jaketVarsity: {
    lenganPendek: false,
    warnaDefault: '#38475a',
    pakaiLenganDalam: true,
    pasangDetail: ({ badan, ukuran, pasang }, warna, dalam, aksen) => {
      const [bw, bh, bd] = ukuran.badan;
      const l = dalam || '#faf3e6';
      pasang(badan, [0.18, 0.048, 0.055], aksen || '#d96b43', [0, bh - 0.01, 0], { sudut: 0.45 });
      pasang(badan, [bw + 0.016, 0.052, bd + 0.016], aksen || '#d96b43', [0, 0.04, 0], { sudut: 0.3 });
      for (const y of [0.76, 0.58, 0.4, 0.22]) {
        pasang(badan, [0.022, 0.022, 0.016], l, [0, bh * y, bd / 2 + 0.01], { sudut: 0.9, garis: false });
      }
      // Patch huruf kecil di dada kiri
      pasang(badan, [0.072, 0.072, 0.016], aksen || '#e8b86d', [0.1, bh * 0.68, bd / 2 + 0.009], { sudut: 0.25, garis: false });
    },
  },
};

// ---------- 20 PRESET RAMBUT / HIJAB ----------
export const RAMBUT = {
  jambul: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.05, 0.14, kd + 0.05], warna, [0, kh - 0.03, -0.015], { sudut: 0.75 });
    pasang(kepala, [kw + 0.04, kh * 0.66, 0.12], warna, [0, kh * 0.56, -(kd / 2 - 0.02)], { sudut: 0.7 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.08, kh * 0.42, kd * 0.65], warna, [s * (kw / 2 - 0.01), kh * 0.68, -0.04], { sudut: 0.7 });
    }
    pasang(kepala, [0.22, 0.11, 0.14], warna, [-0.05, kh + 0.02, kd / 2 - 0.03], { sudut: 0.8, putar: [10, 12, -16] });
  },

  belahTengah: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.055, 0.13, kd + 0.055], warna, [0, kh - 0.028, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.045, kh * 0.72, 0.12], warna, [0, kh * 0.52, -(kd / 2 - 0.02)], { sudut: 0.75 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.085, kh * 0.52, kd * 0.68], warna, [s * (kw / 2 - 0.005), kh * 0.62, -0.04], { sudut: 0.75 });
      pasang(kepala, [0.16, 0.095, 0.08], warna, [s * 0.105, kh - 0.06, kd / 2 - 0.015], { sudut: 0.7, putar: [0, 0, s * -18] });
    }
  },

  cepak: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.035, 0.11, kd + 0.035], warna, [0, kh - 0.03, -0.012], { sudut: 0.7 });
    pasang(kepala, [kw + 0.03, kh * 0.56, 0.09], warna, [0, kh * 0.6, -(kd / 2 - 0.015)], { sudut: 0.7 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.06, kh * 0.34, kd * 0.6], warna, [s * (kw / 2 - 0.01), kh * 0.72, -0.04], { sudut: 0.7 });
    }
  },

  ikal: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.08, 0.17, kd + 0.08], warna, [0, kh - 0.01, -0.01], { bentuk: 'bulat', sudut: 0.85 });
    pasang(kepala, [kw + 0.06, kh * 0.66, 0.14], warna, [0, kh * 0.56, -(kd / 2 - 0.01)], { bentuk: 'bulat', sudut: 0.8 });
    for (const [x, y, z, r] of [
      [-0.14, kh + 0.05, 0.06, 0.14],
      [0.02, kh + 0.07, 0.08, 0.15],
      [0.15, kh + 0.04, 0.04, 0.13],
      [-0.2, kh * 0.78, -0.02, 0.12],
      [0.2, kh * 0.78, -0.02, 0.12],
    ]) {
      pasang(kepala, [r, r, r], warna, [x, y, z], { bentuk: 'bulat', sudut: 1 });
    }
  },

  bob: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.055, 0.135, kd + 0.055], warna, [0, kh - 0.025, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.055, kh * 0.92, 0.14], warna, [0, kh * 0.45, -(kd / 2 - 0.015)], { sudut: 0.75 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.082, kh * 0.84, kd * 0.72], warna, [s * (kw / 2 + 0.002), kh * 0.48, -0.04], { sudut: 0.8 });
    }
    pasang(kepala, [kw * 0.72, 0.088, 0.085], warna, [-0.04, kh - 0.055, kd / 2 - 0.012], { sudut: 0.7, putar: [0, 0, -9] });
  },

  panjang: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.055, 0.135, kd + 0.055], warna, [0, kh - 0.025, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.06, kh * 1.48, 0.15], warna, [0, kh * 0.18, -(kd / 2 - 0.01)], { sudut: 0.75 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.084, kh * 1.05, kd * 0.72], warna, [s * (kw / 2 + 0.004), kh * 0.38, -0.04], { sudut: 0.8 });
    }
    pasang(kepala, [kw * 0.74, 0.09, 0.085], warna, [0.03, kh - 0.055, kd / 2 - 0.012], { sudut: 0.7, putar: [0, 0, 8] });
  },

  kuncirKuda: ({ kepala, ukuran, pasang }, warna, aksen) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.05, 0.13, kd + 0.05], warna, [0, kh - 0.028, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.045, kh * 0.72, 0.12], warna, [0, kh * 0.54, -(kd / 2 - 0.02)], { sudut: 0.75 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.075, kh * 0.54, kd * 0.65], warna, [s * (kw / 2 - 0.005), kh * 0.62, -0.04], { sudut: 0.75 });
    }
    pasang(kepala, [kw * 0.7, 0.085, 0.08], warna, [-0.03, kh - 0.055, kd / 2 - 0.012], { sudut: 0.7, putar: [0, 0, -8] });
    pasang(kepala, [0.075, 0.075, 0.06], aksen || '#d96b43', [0, kh * 0.66, -(kd / 2 + 0.035)], { sudut: 0.9 });
    pasang(kepala, [0.11, 0.3, 0.11], warna, [0, kh * 0.44, -(kd / 2 + 0.095)], { sudut: 0.85, putar: [18, 0, 0] });
  },

  hijab: ({ kepala, badan, ukuran, pasang, gelapkan }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    const [bw, bh, bd] = ukuran.badan;
    pasang(kepala, [kw + 0.075, 0.145, kd + 0.07], warna, [0, kh - 0.02, -0.01], { sudut: 0.85 });
    pasang(kepala, [kw + 0.08, kh * 0.98, 0.17], warna, [0, kh * 0.45, -(kd / 2 - 0.01)], { sudut: 0.8 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.095, kh * 0.92, kd * 0.86], warna, [s * (kw / 2 + 0.006), kh * 0.46, -0.02], { sudut: 0.8 });
    }
    pasang(kepala, [kw * 0.78, 0.11, kd * 0.75], gelapkan(warna, 0.94), [0, -0.01, -0.01], { sudut: 0.7 });
    pasang(badan, [bw * 0.96, 0.15, bd + 0.05], warna, [0, bh - 0.04, 0.005], { sudut: 0.65 });
  },

  kuncirDua: ({ kepala, ukuran, pasang }, warna, aksen) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.05, 0.13, kd + 0.05], warna, [0, kh - 0.028, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.045, kh * 0.72, 0.12], warna, [0, kh * 0.54, -(kd / 2 - 0.02)], { sudut: 0.75 });
    pasang(kepala, [kw * 0.76, 0.085, 0.08], warna, [0, kh - 0.055, kd / 2 - 0.012], { sudut: 0.7 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.07, 0.07, 0.07], aksen || '#e8b86d', [s * (kw / 2 + 0.03), kh * 0.72, -0.03], { sudut: 0.9 });
      pasang(kepala, [0.1, 0.28, 0.1], warna, [s * (kw / 2 + 0.09), kh * 0.52, -0.04], { sudut: 0.85, putar: [0, 0, s * -16] });
    }
  },

  cepol: ({ kepala, ukuran, pasang }, warna, aksen) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.05, 0.13, kd + 0.05], warna, [0, kh - 0.028, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.045, kh * 0.7, 0.12], warna, [0, kh * 0.55, -(kd / 2 - 0.02)], { sudut: 0.75 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.075, kh * 0.5, kd * 0.65], warna, [s * (kw / 2 - 0.005), kh * 0.64, -0.04], { sudut: 0.75 });
    }
    pasang(kepala, [0.17, 0.15, 0.16], warna, [0, kh + 0.075, -0.055], { bentuk: 'bulat', sudut: 0.95 });
    pasang(kepala, [0.12, 0.04, 0.12], aksen || '#d96b43', [0, kh + 0.015, -0.055], { sudut: 0.8 });
  },

  cepolDua: ({ kepala, ukuran, pasang }, warna, aksen) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.05, 0.13, kd + 0.05], warna, [0, kh - 0.028, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.045, kh * 0.7, 0.12], warna, [0, kh * 0.55, -(kd / 2 - 0.02)], { sudut: 0.75 });
    pasang(kepala, [kw * 0.72, 0.085, 0.08], warna, [0, kh - 0.055, kd / 2 - 0.012], { sudut: 0.7 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.145, 0.14, 0.14], warna, [s * (kw * 0.44), kh + 0.055, -0.02], { bentuk: 'bulat', sudut: 0.95 });
      pasang(kepala, [0.095, 0.036, 0.095], aksen || '#d96b43', [s * (kw * 0.4), kh + 0.005, -0.02], { sudut: 0.8 });
    }
  },

  mohawk: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [0.13, 0.14, kd + 0.08], warna, [0, kh + 0.045, 0], { sudut: 0.7 });
    pasang(kepala, [0.12, kh * 0.58, 0.1], warna, [0, kh * 0.62, -(kd / 2 - 0.01)], { sudut: 0.7 });
    pasang(kepala, [0.11, 0.09, 0.12], warna, [0, kh + 0.05, kd / 2 - 0.01], { sudut: 0.75, putar: [16, 0, 0] });
  },

  poniRata: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.055, 0.135, kd + 0.055], warna, [0, kh - 0.025, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.055, kh * 0.96, 0.14], warna, [0, kh * 0.44, -(kd / 2 - 0.015)], { sudut: 0.75 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.082, kh * 0.86, kd * 0.72], warna, [s * (kw / 2 + 0.002), kh * 0.48, -0.04], { sudut: 0.8 });
    }
    // Poni rata penuh di atas alis
    pasang(kepala, [kw * 0.86, 0.1, 0.09], warna, [0, kh - 0.058, kd / 2 - 0.012], { sudut: 0.5 });
  },

  belahSamping: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.045, 0.12, kd + 0.045], warna, [0, kh - 0.028, -0.015], { sudut: 0.75 });
    pasang(kepala, [kw + 0.04, kh * 0.64, 0.11], warna, [0, kh * 0.58, -(kd / 2 - 0.02)], { sudut: 0.7 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.072, kh * 0.42, kd * 0.64], warna, [s * (kw / 2 - 0.008), kh * 0.68, -0.04], { sudut: 0.7 });
    }
    pasang(kepala, [kw * 0.64, 0.095, 0.09], warna, [0.06, kh - 0.042, kd / 2 - 0.015], { sudut: 0.75, putar: [0, 0, 12] });
  },

  kribo: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.18, kh * 0.72, kd + 0.16], warna, [0, kh * 0.86, -0.03], { bentuk: 'bulat', sudut: 0.95 });
    pasang(kepala, [kw + 0.14, kh * 0.68, 0.18], warna, [0, kh * 0.55, -(kd / 2 - 0.01)], { bentuk: 'bulat', sudut: 0.9 });
  },

  gondrong: ({ kepala, ukuran, pasang }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.06, 0.14, kd + 0.06], warna, [0, kh - 0.025, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.07, kh * 1.04, 0.15], warna, [0, kh * 0.38, -(kd / 2 - 0.01)], { sudut: 0.75 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.09, kh * 0.9, kd * 0.7], warna, [s * (kw / 2 + 0.005), kh * 0.44, -0.045], { sudut: 0.8, putar: [0, 0, s * -6] });
    }
    pasang(kepala, [0.18, 0.095, 0.09], warna, [-0.09, kh - 0.055, kd / 2 - 0.014], { sudut: 0.75, putar: [0, 0, -14] });
  },

  kepang: ({ kepala, ukuran, pasang }, warna, aksen) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.05, 0.13, kd + 0.05], warna, [0, kh - 0.028, -0.015], { sudut: 0.8 });
    pasang(kepala, [kw + 0.05, kh * 0.76, 0.13], warna, [0, kh * 0.52, -(kd / 2 - 0.015)], { sudut: 0.75 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.078, kh * 0.56, kd * 0.66], warna, [s * (kw / 2 - 0.004), kh * 0.6, -0.04], { sudut: 0.75 });
    }
    pasang(kepala, [kw * 0.7, 0.085, 0.08], warna, [-0.03, kh - 0.055, kd / 2 - 0.012], { sudut: 0.7, putar: [0, 0, -8] });
    // Buku-buku kepang di belakang
    for (const [i, y] of [0.36, 0.22, 0.08, -0.05].entries()) {
      const r = 0.115 - i * 0.012;
      pasang(kepala, [r, 0.12, r], warna, [0, kh * y, -(kd / 2 + 0.045)], { bentuk: 'bulat', sudut: 0.9 });
    }
    pasang(kepala, [0.07, 0.045, 0.07], aksen || '#d96b43', [0, -0.05, -(kd / 2 + 0.045)], { sudut: 0.85 });
  },

  undercut: ({ kepala, ukuran, pasang, gelapkan }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.06, 0.16, kd + 0.07], warna, [0.015, kh + 0.005, 0.005], { sudut: 0.8, putar: [0, 0, -5] });
    pasang(kepala, [kw + 0.025, kh * 0.52, 0.08], gelapkan(warna, 1.15), [0, kh * 0.62, -(kd / 2 - 0.01)], { sudut: 0.65 });
  },

  botakLicin: ({ kepala, ukuran, pasang }) => {
    const [, kh, kd] = ukuran.kepala;
    // Kilau halus kecil di dahi atas
    pasang(kepala, [0.06, 0.022, 0.018], '#ffffff', [0.08, kh - 0.03, kd / 2 - 0.025], { sudut: 0.9, garis: false, sinar: true });
  },

  hijabPashmina: ({ kepala, badan, ukuran, pasang, gelapkan }, warna) => {
    const [kw, kh, kd] = ukuran.kepala;
    const [bw, bh, bd] = ukuran.badan;
    pasang(kepala, [kw + 0.075, 0.145, kd + 0.07], warna, [0, kh - 0.02, -0.01], { sudut: 0.85 });
    pasang(kepala, [kw + 0.08, kh * 0.98, 0.17], warna, [0, kh * 0.45, -(kd / 2 - 0.01)], { sudut: 0.8 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.095, kh * 0.92, kd * 0.86], warna, [s * (kw / 2 + 0.006), kh * 0.46, -0.02], { sudut: 0.8 });
    }
    pasang(kepala, [kw * 0.78, 0.11, kd * 0.75], gelapkan(warna, 0.94), [0, -0.01, -0.01], { sudut: 0.7 });
    pasang(badan, [bw * 0.96, 0.14, bd + 0.05], warna, [0, bh - 0.04, 0.005], { sudut: 0.65 });
    // Ujung pashmina menjuntai lembut di bahu kanan depan
    pasang(badan, [0.13, 0.34, 0.04], gelapkan(warna, 0.92), [-0.11, bh - 0.19, bd / 2 + 0.02], { sudut: 0.55, putar: [0, 0, 8] });
  },
};

// ---------- 20 PRESET AKSESORIS ----------
export const AKSESORIS = {
  tasSelempang: ({ badan, ukuran, pasang, gelapkan }, warna = '#d96b43', aksen = '#e8b86d') => {
    const [bw, bh, bd] = ukuran.badan;
    pasang(badan, [0.042, bh * 0.92, 0.022], warna, [0, bh * 0.5, bd / 2 + 0.005], { sudut: 0.35, putar: [0, 0, 34] });
    pasang(badan, [0.042, bh * 0.92, 0.022], warna, [0, bh * 0.5, -(bd / 2 + 0.005)], { sudut: 0.35, putar: [0, 0, -34] });
    pasang(badan, [0.05, 0.03, bd + 0.024], warna, [0.115, bh - 0.006, 0], { sudut: 0.4 });
    pasang(badan, [0.085, 0.17, 0.15], gelapkan(warna, 0.9), [-(bw / 2 + 0.03), bh * 0.2, -0.02], { sudut: 0.4 });
    pasang(badan, [0.09, 0.05, 0.155], aksen, [-(bw / 2 + 0.032), bh * 0.285, -0.02], { sudut: 0.35 });
  },

  ransel: ({ badan, ukuran, pasang, gelapkan }, warna = '#595248', aksen = '#e8b86d') => {
    const [bw, bh, bd] = ukuran.badan;
    pasang(badan, [bw * 0.78, bh * 0.68, 0.14], warna, [0, bh * 0.52, -(bd / 2 + 0.068)], { sudut: 0.45 });
    pasang(badan, [bw * 0.62, bh * 0.24, 0.045], gelapkan(warna, 0.82), [0, bh * 0.34, -(bd / 2 + 0.13)], { sudut: 0.35 });
    pasang(badan, [bw * 0.44, 0.024, 0.02], aksen, [0, bh * 0.46, -(bd / 2 + 0.145)], { sudut: 0.5, garis: false });
    for (const s of [-1, 1]) {
      pasang(badan, [0.04, bh * 0.74, 0.018], gelapkan(warna, 0.78), [s * (bw * 0.32), bh * 0.6, bd / 2 + 0.006], { sudut: 0.35 });
      pasang(badan, [0.044, 0.028, bd + 0.025], gelapkan(warna, 0.78), [s * (bw * 0.32), bh - 0.004, 0], { sudut: 0.35 });
    }
  },

  kacamataBulat: ({ THREE, kepala, ukuran, bahan, pasang }, warna = '#262b38') => {
    const [kw, kh, kd] = ukuran.kepala;
    const y = kh * 0.52, z = kd / 2 + 0.032, t = 0.017;
    const mat = bahan(warna), geo = new THREE.TorusGeometry(0.056, 0.0125, 10, 26);
    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(s * 0.074, y, z);
      kepala.add(m);
      const xSisi = s * (kw / 2 + 0.020);
      pasang(kepala, [Math.abs(xSisi) - 0.122 + t, t, t], warna, [s * (0.122 + (Math.abs(xSisi) - 0.122) / 2), y + 0.008, z], { sudut: 0.2, garis: false });
      pasang(kepala, [t, t, z + 0.03], warna, [xSisi, y + 0.008, (z - 0.03) / 2], { sudut: 0.2, garis: false });
    }
    pasang(kepala, [0.052, t, t], warna, [0, y + 0.008, z], { sudut: 0.2, garis: false });
  },

  topi: ({ kepala, ukuran, pasang, gelapkan }, warna = '#d96b43', aksen = '#faf3e6') => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.065, 0.15, kd + 0.065], warna, [0, kh + 0.01, -0.01], { sudut: 0.85 });
    pasang(kepala, [kw * 0.86, 0.032, 0.16], gelapkan(warna, 0.86), [0, kh - 0.04, kd / 2 + 0.055], { sudut: 0.55, putar: [8, 0, 0] });
    pasang(kepala, [0.04, 0.025, 0.04], aksen, [0, kh + 0.088, -0.01], { sudut: 0.9, garis: false });
  },

  jepit: ({ kepala, ukuran, pasang }, warna = '#d96b43') => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [0.085, 0.036, 0.034], warna, [kw * 0.34, kh - 0.075, kd / 2 + 0.008], { sudut: 0.5, putar: [0, 22, 16] });
  },

  syal: ({ badan, ukuran, pasang, gelapkan }, warna = '#d96b43') => {
    const [bw, bh, bd] = ukuran.badan;
    pasang(badan, [bw * 0.84, 0.095, bd + 0.06], warna, [0, bh + 0.015, 0], { sudut: 0.75 });
    pasang(badan, [0.095, 0.22, 0.035], gelapkan(warna, 0.9), [0.075, bh - 0.11, bd / 2 + 0.02], { sudut: 0.45, putar: [0, 0, -8] });
  },

  jamTangan: ({ genggamKiri, ukuran, pasang }, warna = '#3b2820', aksen = '#faf3e6') => {
    const [, lt] = ukuran.lengan;
    pasang(genggamKiri, [lt + 0.022, 0.036, lt + 0.024], warna, [0, 0.055, -lt * 0.5], { sudut: 0.4, garis: false });
    pasang(genggamKiri, [0.04, 0.04, 0.018], aksen, [0, 0.055, -(lt * 0.5 - (lt / 2 + 0.014))], { sudut: 0.8, garis: false });
  },

  kacamataKotak: ({ kepala, ukuran, pasang }, warna = '#262b38') => {
    const [kw, kh, kd] = ukuran.kepala;
    const y = kh * 0.52, z = kd / 2 + 0.032, w = 0.112, h = 0.078, t = 0.018;
    for (const s of [-1, 1]) {
      const cx = s * 0.078;
      pasang(kepala, [w + t, t, t], warna, [cx, y + h / 2, z], { sudut: 0.15, garis: false });
      pasang(kepala, [w + t, t, t], warna, [cx, y - h / 2, z], { sudut: 0.15, garis: false });
      pasang(kepala, [t, h + t, t], warna, [cx - w / 2, y, z], { sudut: 0.15, garis: false });
      pasang(kepala, [t, h + t, t], warna, [cx + w / 2, y, z], { sudut: 0.15, garis: false });
      const xSisi = s * (kw / 2 + 0.020);
      const xLuar = s * (0.078 + w / 2);
      pasang(kepala, [Math.abs(xSisi - xLuar) + t, t, t], warna, [(xSisi + xLuar) / 2, y + 0.014, z], { sudut: 0.15, garis: false });
      pasang(kepala, [t, t, z + 0.03], warna, [xSisi, y + 0.014, (z - 0.03) / 2], { sudut: 0.15, garis: false });
    }
    pasang(kepala, [0.056, t, t], warna, [0, y + 0.014, z], { sudut: 0.15, garis: false });
  },

  kacamataHitam: ({ kepala, ukuran, pasang }, warna = '#1c1f26', aksen = '#38475a') => {
    const [kw, kh, kd] = ukuran.kepala;
    const y = kh * 0.52, z = kd / 2 + 0.032, t = 0.018;
    for (const s of [-1, 1]) {
      pasang(kepala, [0.128, 0.090, 0.024], warna, [s * 0.078, y, z], { sudut: 0.35, garis: false });
      pasang(kepala, [0.038, 0.015, 0.012], aksen, [s * 0.09, y + 0.016, z + 0.012], { sudut: 0.4, garis: false });
      const xSisi = s * (kw / 2 + 0.020);
      pasang(kepala, [Math.abs(xSisi) - 0.132 + t, t, t], warna, [s * (0.132 + (Math.abs(xSisi) - 0.132) / 2), y + 0.016, z], { sudut: 0.2, garis: false });
      pasang(kepala, [t, t, z + 0.03], warna, [xSisi, y + 0.016, (z - 0.03) / 2], { sudut: 0.2, garis: false });
    }
    pasang(kepala, [0.058, t, t], warna, [0, y + 0.018, z], { sudut: 0.2, garis: false });
  },

  kupluk: ({ kepala, ukuran, pasang, gelapkan }, warna = '#c8523b') => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.075, 0.18, kd + 0.075], warna, [0, kh + 0.025, -0.01], { bentuk: 'bulat', sudut: 0.85 });
    pasang(kepala, [kw + 0.085, 0.075, kd + 0.085], gelapkan(warna, 0.84), [0, kh - 0.03, -0.01], { sudut: 0.6 });
    pasang(kepala, [0.09, 0.09, 0.09], gelapkan(warna, 1.08), [0, kh + 0.135, -0.015], { bentuk: 'bulat', sudut: 1 });
  },

  topiBaret: ({ kepala, ukuran, pasang, gelapkan }, warna = '#7a3b3b') => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.14, 0.11, kd + 0.12], warna, [0.035, kh + 0.03, -0.015], { bentuk: 'bulat', sudut: 0.9, putar: [0, 0, -14] });
    pasang(kepala, [0.026, 0.045, 0.026], gelapkan(warna, 0.72), [0.055, kh + 0.095, -0.015], { sudut: 0.7, putar: [0, 0, -14] });
  },

  topiPantai: ({ kepala, ukuran, pasang }, warna = '#e4c997', aksen = '#d96b43') => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.06, 0.14, kd + 0.06], warna, [0, kh + 0.035, -0.01], { sudut: 0.8 });
    pasang(kepala, [kw + 0.24, 0.035, kd + 0.24], warna, [0, kh - 0.02, -0.01], { bentuk: 'bulat', sudut: 0.95 });
    pasang(kepala, [kw + 0.075, 0.038, kd + 0.075], aksen, [0, kh - 0.002, -0.01], { sudut: 0.7, garis: false });
  },

  peci: ({ kepala, ukuran, pasang }, warna = '#202226') => {
    const [kw, kh, kd] = ukuran.kepala;
    pasang(kepala, [kw + 0.02, 0.155, kd + 0.03], warna, [0, kh + 0.025, -0.01], { sudut: 0.25 });
  },

  bando: ({ kepala, ukuran, pasang }, warna = '#d96b43', aksen = '#faf3e6') => {
    const [kw, kh] = ukuran.kepala;
    pasang(kepala, [kw + 0.075, 0.042, 0.046], warna, [0, kh + 0.042, 0.02], { sudut: 0.65 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.045, 0.14, 0.042], warna, [s * (kw / 2 + 0.03), kh * 0.84, 0.02], { sudut: 0.6 });
    }
    pasang(kepala, [0.095, 0.055, 0.04], aksen, [0.11, kh + 0.065, 0.045], { sudut: 0.6, putar: [0, 0, -18] });
  },

  headphone: ({ kepala, ukuran, pasang, gelapkan }, warna = '#3f6a73', aksen = '#262b38') => {
    const [kw, kh] = ukuran.kepala;
    pasang(kepala, [kw + 0.1, 0.046, 0.06], warna, [0, kh + 0.065, -0.01], { sudut: 0.65 });
    for (const s of [-1, 1]) {
      pasang(kepala, [0.042, 0.22, 0.048], gelapkan(warna, 0.85), [s * (kw / 2 + 0.045), kh * 0.78, -0.01], { sudut: 0.5 });
      pasang(kepala, [0.065, 0.135, 0.135], warna, [s * (kw / 2 + 0.055), kh * 0.48, -0.01], { bentuk: 'bulat', sudut: 0.85 });
      pasang(kepala, [0.038, 0.115, 0.115], aksen, [s * (kw / 2 + 0.032), kh * 0.48, -0.01], { bentuk: 'bulat', sudut: 0.85, garis: false });
    }
  },

  kalung: ({ badan, ukuran, pasang }, warna = '#e8b86d', aksen = '#d96b43') => {
    const [, bh, bd] = ukuran.badan;
    pasang(badan, [0.16, 0.02, 0.022], warna, [0, bh - 0.045, bd / 2 + 0.008], { sudut: 0.6, garis: false });
    pasang(badan, [0.042, 0.048, 0.022], aksen, [0, bh - 0.085, bd / 2 + 0.012], { sudut: 0.85, garis: false });
  },

  dasiPita: ({ badan, ukuran, pasang, gelapkan }, warna = '#c8523b') => {
    const [, bh, bd] = ukuran.badan;
    for (const s of [-1, 1]) {
      pasang(badan, [0.068, 0.048, 0.026], warna, [s * 0.04, bh - 0.028, bd / 2 + 0.014], { sudut: 0.4, putar: [0, 0, s * -12] });
    }
    pasang(badan, [0.032, 0.032, 0.03], gelapkan(warna, 0.8), [0, bh - 0.028, bd / 2 + 0.016], { sudut: 0.7 });
  },

  nameTag: ({ badan, ukuran, pasang }, warna = '#3f6a73', aksen = '#faf3e6') => {
    const [, bh, bd] = ukuran.badan;
    for (const s of [-1, 1]) {
      pasang(badan, [0.016, 0.22, 0.014], warna, [s * 0.042, bh * 0.78, bd / 2 + 0.009], { sudut: 0.4, putar: [0, 0, s * -14], garis: false });
    }
    pasang(badan, [0.088, 0.115, 0.018], aksen, [0, bh * 0.54, bd / 2 + 0.014], { sudut: 0.25 });
    pasang(badan, [0.06, 0.022, 0.012], warna, [0, bh * 0.57, bd / 2 + 0.022], { sudut: 0.3, garis: false });
  },

  tasPinggang: ({ badan, ukuran, pasang, gelapkan }, warna = '#262b38', aksen = '#e8b86d') => {
    const [bw, , bd] = ukuran.badan;
    pasang(badan, [bw + 0.026, 0.038, bd + 0.026], gelapkan(warna, 0.85), [0, 0.06, 0], { sudut: 0.3 });
    pasang(badan, [0.19, 0.095, 0.075], warna, [0.04, 0.065, bd / 2 + 0.034], { sudut: 0.55 });
    pasang(badan, [0.12, 0.018, 0.016], aksen, [0.04, 0.085, bd / 2 + 0.068], { sudut: 0.4, garis: false });
  },

  gelang: ({ genggamKanan, ukuran, pasang }, warna = '#d96b43', aksen = '#e8b86d') => {
    const [, lt] = ukuran.lengan;
    pasang(genggamKanan, [lt + 0.02, 0.024, lt + 0.022], warna, [0, 0.055, -lt * 0.5], { sudut: 0.5, garis: false });
    pasang(genggamKanan, [lt + 0.02, 0.018, lt + 0.022], aksen, [0, 0.078, -lt * 0.5], { sudut: 0.5, garis: false });
  },
};

/**
 * Rakit tokoh 3D dari katalog preset modular di atas.
 */
export function buatKarakter(opsi = {}) {
  const kulit = WARNA_KULIT[opsi.kulit] || opsi.kulit || WARNA_KULIT.hangat;
  const rOpsi = typeof opsi.rambut === 'string' ? { gaya: opsi.rambut } : (opsi.rambut || { gaya: 'jambul' });
  const bOpsi = typeof opsi.baju === 'string' ? { gaya: opsi.baju } : (opsi.baju || { gaya: 'kaos' });
  const cOpsi = typeof opsi.celana === 'string' ? { gaya: opsi.celana } : (opsi.celana || { gaya: 'chino' });
  const sOpsi = typeof opsi.sepatu === 'string' ? { gaya: opsi.sepatu } : (opsi.sepatu || { gaya: 'sneaker' });

  const bPreset = BAJU[bOpsi.gaya] || BAJU.kaos;
  const cPreset = CELANA[cOpsi.gaya] || CELANA.chino;
  const warnaBaju = bOpsi.warna || bPreset.warnaDefault;
  const warnaDalam = bOpsi.dalam || '#faf3e6';
  const warnaCelana = cOpsi.warna || cPreset.warnaDefault;
  const warnaSepatu = sOpsi.warna || SEPATU[sOpsi.gaya] || SEPATU.sneaker;
  const warnaRambut = rOpsi.warna || '#2d2522';
  const berhijab = rOpsi.gaya === 'hijab' || rOpsi.gaya === 'hijabPashmina';

  return {
    skala: opsi.skala ?? 1.0,
    bawahan: cPreset.bawahan,
    lenganPendek: bOpsi.lenganPendek ?? bPreset.lenganPendek,
    buluMata: !!opsi.buluMata,
    bintik: !!opsi.bintik,
    kumis: !!opsi.kumis,
    warnaKumis: opsi.warnaKumis,
    plester: !!opsi.plester,
    tahiLalat: !!opsi.tahiLalat,
    warna: {
      kulit,
      baju: warnaBaju,
      bawahan: warnaCelana,
      sepatu: warnaSepatu,
      lengan: bOpsi.lengan || (bPreset.pakaiLenganDalam ? warnaDalam : warnaBaju),
    },
    tambahan: (ctx) => {
      const { kepala, ukuran, pasang, gelapkan } = ctx;
      const [kw, kh] = ukuran.kepala;

      // Telinga (otomatis disembunyikan kalau memakai hijab)
      if (!berhijab) {
        const wTelinga = gelapkan(kulit, 0.96);
        for (const s of [-1, 1]) {
          pasang(kepala, [0.058, 0.088, 0.058], wTelinga, [s * (kw / 2 + 0.012), kh * 0.46, -0.01], { sudut: 0.8 });
        }
      }

      const fnRambut = RAMBUT[rOpsi.gaya];
      if (fnRambut) fnRambut(ctx, warnaRambut, rOpsi.aksen);

      bPreset.pasangDetail?.(ctx, warnaBaju, warnaDalam, bOpsi.aksen);
      cPreset.pasangDetail?.(ctx, warnaCelana, cOpsi.aksen);

      for (const item of opsi.aksesoris || []) {
        const a = typeof item === 'string' ? { gaya: item } : item;
        const fnAks = AKSESORIS[a.gaya];
        if (fnAks) fnAks(ctx, a.warna, a.aksen);
      }

      return opsi.tambahanKhusus?.(ctx) || {};
    },
  };
}

// ---------- Daftar Karakter Contoh (dibangun dari katalog 20x5 preset) ----------
export const KARAKTER = {
  cowok: buatKarakter({
    skala: 1.0,
    kulit: 'hangat',
    rambut: { gaya: 'jambul', warna: '#2d2522' },
    baju: { gaya: 'overshirt', warna: '#3f6a73', dalam: '#faf3e6', aksen: '#e8b86d' },
    celana: { gaya: 'chino', warna: '#595248', aksen: '#e8b86d' },
    sepatu: 'sneaker',
    aksesoris: [{ gaya: 'tasSelempang', warna: '#d96b43', aksen: '#e8b86d' }],
  }),

  cewek: buatKarakter({
    skala: 0.95,
    kulit: 'hangat',
    buluMata: true,
    rambut: { gaya: 'bob', warna: '#3b2a22' },
    baju: { gaya: 'kardigan', warna: '#e8b86d', dalam: '#faf3e6', aksen: '#d96b43' },
    celana: { gaya: 'kulot', warna: '#38475a', aksen: '#faf3e6' },
    sepatu: 'loafers',
    aksesoris: [{ gaya: 'jepit', warna: '#d96b43' }],
  }),

  teman_hoodie: buatKarakter({
    skala: 0.98,
    kulit: 'sawo',
    rambut: { gaya: 'ikal', warna: '#251e1c' },
    baju: { gaya: 'hoodie', warna: '#4f6d7a', dalam: '#faf3e6', aksen: '#e8b86d' },
    celana: { gaya: 'jeans', warna: '#3a536b' },
    sepatu: 'kanvas',
    aksesoris: ['kacamataBulat', { gaya: 'ransel', warna: '#595248', aksen: '#e8b86d' }],
  }),

  teman_hijab: buatKarakter({
    skala: 0.94,
    kulit: 'cerah',
    buluMata: true,
    rambut: { gaya: 'hijabPashmina', warna: '#d96b43' },
    baju: { gaya: 'sweater', warna: '#faf3e6', dalam: '#e8b86d' },
    celana: { gaya: 'rokPlisket', warna: '#38475a', aksen: '#e8b86d' },
    sepatu: 'pantofel',
    aksesoris: [{ gaya: 'jamTangan', warna: '#3b2820', aksen: '#faf3e6' }],
  }),

  anak_varsity: buatKarakter({
    skala: 1.0,
    kulit: 'kuningLangsat',
    plester: true,
    rambut: { gaya: 'belahTengah', warna: '#2d2522' },
    baju: { gaya: 'jaketVarsity', warna: '#38475a', dalam: '#faf3e6', aksen: '#d96b43' },
    celana: { gaya: 'cargo', warna: '#5a6349' },
    sepatu: 'sneakerMerah',
    aksesoris: ['headphone', 'tasPinggang', 'gelang'],
  }),

  kafe_baret: buatKarakter({
    skala: 0.95,
    kulit: 'cerah',
    buluMata: true,
    bintik: true,
    rambut: { gaya: 'kepang', warna: '#4a3326', aksen: '#e8b86d' },
    baju: { gaya: 'celemek', warna: '#faf3e6', aksen: '#595248' },
    celana: { gaya: 'rokAline', warna: '#6b5344', aksen: '#e8b86d' },
    sepatu: 'maryJane',
    aksesoris: ['topiBaret', 'kacamataKotak', 'nameTag'],
  }),

  // ---------- Tokoh Cerita: Angka Kebohongan Pak Santai ----------
  pakSantai: buatKarakter({
    skala: 1.02,
    kulit: 'sawo',
    kumis: true,
    warnaKumis: '#2d2522',
    rambut: { gaya: 'belahSamping', warna: '#2d2522' },
    baju: { gaya: 'overshirt', warna: '#4a635d', dalam: '#faf3e6', aksen: '#e8b86d' },
    celana: { gaya: 'chino', warna: '#4e463e', aksen: '#e8b86d' },
    sepatu: 'loafers',
    aksesoris: [{ gaya: 'jamTangan', warna: '#3b2820', aksen: '#faf3e6' }],
    tambahanKhusus: (ctx) => ({ angka: pasangAngkaKepala(ctx, '1', '#f4c95d', '#262b38') }),
  }),

  anak: buatKarakter({
    skala: 0.76,
    kulit: 'hangat',
    rambut: { gaya: 'jambul', warna: '#2d2522' },
    baju: { gaya: 'kaosGaris', warna: '#faf3e6', aksen: '#3f6a73' },
    celana: { gaya: 'jeans', warna: '#3a536b' },
    sepatu: 'sneaker',
    aksesoris: [{ gaya: 'ransel', warna: '#d96b43', aksen: '#e8b86d' }],
    tambahanKhusus: (ctx) => ({ angka: pasangAngkaKepala(ctx, '1000', '#fff6d6', '#262b38', '#e8b86d') }),
  }),

  buWarung: buatKarakter({
    skala: 0.94,
    kulit: 'sawo',
    buluMata: true,
    rambut: { gaya: 'cepol', warna: '#3b2a22', aksen: '#d96b43' },
    baju: { gaya: 'celemek', warna: '#f2d7b6', aksen: '#4b6e58' },
    celana: { gaya: 'rok', warna: '#4e463e', aksen: '#e8b86d' },
    sepatu: 'sandal',
    aksesoris: [{ gaya: 'gelang', warna: '#e8b86d', aksen: '#d96b43' }],
    tambahanKhusus: (ctx) => ({ angka: pasangAngkaKepala(ctx, '0', '#d9534f', '#faf3e6') }),
  }),

  pelanggan: buatKarakter({
    skala: 0.98,
    kulit: 'hangat',
    rambut: { gaya: 'belahTengah', warna: '#2d2522' },
    baju: { gaya: 'kaos', warna: '#4f6d7a', dalam: '#faf3e6', aksen: '#e8b86d' },
    celana: { gaya: 'chino', warna: '#595248' },
    sepatu: 'sneaker',
    aksesoris: [{ gaya: 'tasSelempang', warna: '#c45b36', aksen: '#e8b86d' }],
    tambahanKhusus: (ctx) => ({ angka: pasangAngkaKepala(ctx, '42', '#789aa6', '#faf3e6') }),
  }),

  // ---------- 4 Warga Lalu-Lalang Kota ----------
  warga1: buatKarakter({
    skala: 0.94,
    kulit: 'cerah',
    buluMata: true,
    rambut: { gaya: 'hijabPashmina', warna: '#c97b63' },
    baju: { gaya: 'tunik', warna: '#faf3e6', dalam: '#e8b86d', aksen: '#c97b63' },
    celana: { gaya: 'rok', warna: '#38475a' },
    sepatu: 'flatShoes',
    aksesoris: [{ gaya: 'tasSelempang', warna: '#595248', aksen: '#e8b86d' }],
    tambahanKhusus: (ctx) => ({ angka: pasangAngkaKepala(ctx, '15', '#8fb39c', '#262b38') }),
  }),

  warga2: buatKarakter({
    skala: 1.0,
    kulit: 'sawo',
    rambut: { gaya: 'cepak', warna: '#251e1c' },
    baju: { gaya: 'jaketBomber', warna: '#4b6e58', dalam: '#faf3e6', aksen: '#e8b86d' },
    celana: { gaya: 'jeans', warna: '#3a536b' },
    sepatu: 'sneakerHitam',
    aksesoris: [{ gaya: 'ransel', warna: '#4e463e', aksen: '#e8b86d' }],
    tambahanKhusus: (ctx) => ({ angka: pasangAngkaKepala(ctx, '88', '#789aa6', '#faf3e6') }),
  }),

  warga3: buatKarakter({
    skala: 0.95,
    kulit: 'kuningLangsat',
    buluMata: true,
    rambut: { gaya: 'kuncirKuda', warna: '#3b2a22', aksen: '#e8b86d' },
    baju: { gaya: 'kardigan', warna: '#d98a6c', dalam: '#faf3e6', aksen: '#3f6a73' },
    celana: { gaya: 'kulot', warna: '#4e463e' },
    sepatu: 'loafers',
    aksesoris: ['kacamataBulat'],
    tambahanKhusus: (ctx) => ({ angka: pasangAngkaKepala(ctx, '7', '#e8b86d', '#262b38') }),
  }),

  warga4: buatKarakter({
    skala: 0.92,
    kulit: 'hangat',
    rambut: { gaya: 'ikal', warna: '#2d2522' },
    baju: { gaya: 'hoodie', warna: '#38475a', dalam: '#faf3e6', aksen: '#d96b43' },
    celana: { gaya: 'cargo', warna: '#5a6349' },
    sepatu: 'sneakerMerah',
    aksesoris: [{ gaya: 'topi', warna: '#d96b43', aksen: '#faf3e6' }],
    tambahanKhusus: (ctx) => ({ angka: pasangAngkaKepala(ctx, '230', '#9db4bd', '#262b38') }),
  }),

  // ---------- Tokoh Cerita Video 2: Seribu Langkah Sehari ----------
  bima: buatKarakter({
    skala: 0.96,
    kulit: 'hangat',
    plester: true,
    rambut: { gaya: 'jambul', warna: '#251e1c' },
    baju: { gaya: 'jaketVarsity', warna: '#d96b43', dalam: '#faf3e6', aksen: '#e8b86d' },
    celana: { gaya: 'jeans', warna: '#38475a' },
    sepatu: 'sepatuLari',
    aksesoris: ['gelang'],
    tambahanKhusus: (ctx) => ({
      langkah: pasangPenghitungLangkah(ctx, '420/1000', '#faf3e6', '#262b38'),
      hp: pasangHP(ctx),
    }),
  }),

  nara: buatKarakter({
    skala: 0.76,
    kulit: 'cerah',
    buluMata: true,
    rambut: { gaya: 'kepang', warna: '#3b2a22', aksen: '#d96b43' },
    baju: { gaya: 'seragamSMA', warna: '#faf3e6', aksen: '#38475a' },
    celana: { gaya: 'rokPlisket', warna: '#38475a', aksen: '#e8b86d' },
    sepatu: 'sepatuSekolah',
    aksesoris: [{ gaya: 'ransel', warna: '#e8b86d', aksen: '#d96b43' }],
    tambahanKhusus: (ctx) => ({
      langkah: pasangPenghitungLangkah(ctx, '310/1000', '#faf3e6', '#262b38'),
      hp: pasangHP(ctx),
    }),
  }),

  ibu: buatKarakter({
    skala: 0.94,
    kulit: 'hangat',
    buluMata: true,
    rambut: { gaya: 'hijabPashmina', warna: '#3f6a73' },
    baju: { gaya: 'tunik', warna: '#f2d7b6', dalam: '#faf3e6', aksen: '#d96b43' },
    celana: { gaya: 'rok', warna: '#4e463e' },
    sepatu: 'sandal',
    tambahanKhusus: (ctx) => ({
      langkah: pasangPenghitungLangkah(ctx, '280/1000', '#faf3e6', '#262b38'),
    }),
  }),

  pakRT: buatKarakter({
    skala: 1.03,
    kulit: 'sawo',
    kumis: true,
    warnaKumis: '#2d2522',
    rambut: { gaya: 'belahSamping', warna: '#2d2522' },
    baju: { gaya: 'batik', warna: '#5b4636', aksen: '#e8b86d' },
    celana: { gaya: 'chino', warna: '#3a352f', aksen: '#e8b86d' },
    sepatu: 'pantofel',
    aksesoris: [{ gaya: 'peci', warna: '#202226' }, { gaya: 'jamTangan', warna: '#3b2820', aksen: '#faf3e6' }],
    tambahanKhusus: (ctx) => ({
      langkah: pasangPenghitungLangkah(ctx, '140/1000', '#e8f5e9', '#262b38'),
    }),
  }),

  buArisan1: buatKarakter({
    skala: 0.94,
    kulit: 'sawo',
    buluMata: true,
    rambut: { gaya: 'cepol', warna: '#3b2a22', aksen: '#e8b86d' },
    baju: { gaya: 'kardigan', warna: '#d96b43', dalam: '#faf3e6', aksen: '#e8b86d' },
    celana: { gaya: 'rokAline', warna: '#38475a' },
    sepatu: 'flatShoes',
    aksesoris: [{ gaya: 'tasSelempang', warna: '#e8b86d', aksen: '#38475a' }],
    tambahanKhusus: (ctx) => ({
      langkah: pasangPenghitungLangkah(ctx, '215/1000', '#faf3e6', '#262b38'),
    }),
  }),

  buArisan2: buatKarakter({
    skala: 0.93,
    kulit: 'kuningLangsat',
    buluMata: true,
    rambut: { gaya: 'hijabPashmina', warna: '#e8b86d' },
    baju: { gaya: 'tunik', warna: '#4f6d7a', dalam: '#faf3e6', aksen: '#e8b86d' },
    celana: { gaya: 'kulot', warna: '#4e463e' },
    sepatu: 'loafers',
    tambahanKhusus: (ctx) => ({
      langkah: pasangPenghitungLangkah(ctx, '185/1000', '#faf3e6', '#262b38'),
    }),
  }),

  ojek: buatKarakter({
    skala: 1.0,
    kulit: 'sawo',
    rambut: { gaya: 'cepak', warna: '#251e1c' },
    baju: { gaya: 'jaketBomber', warna: '#2e7d52', dalam: '#262b38', aksen: '#e8b86d' },
    celana: { gaya: 'jeans', warna: '#2f3a4a' },
    sepatu: 'sneakerHitam',
    tambahanKhusus: (ctx) => ({
      helm: pasangHelmOjek(ctx),
      langkah: pasangPenghitungLangkah(ctx, '45/1000', '#d8f3dc', '#1b4332'),
    }),
  }),

  // ==================== TOKOH VIDEO 3: AKU DAPAT SEMUANYA, AYAH KEHILANGAN AKU ====================
  bimo: buatKarakter({
    skala: 0.98,
    kulit: 'hangat',
    rambut: { gaya: 'jambul', warna: '#261f1d' },
    baju: { gaya: 'jaketDenim', warna: '#3a607a', dalam: '#faf3e6', aksen: '#d98a4a' },
    celana: { gaya: 'chino', warna: '#4a453f', aksen: '#e8b86d' },
    sepatu: 'sneaker',
    aksesoris: ['gelang'],
    tambahanKhusus: (ctx) => ({
      surat: pasangSuratBeasiswa(ctx),
    }),
  }),

  bimoKecil: buatKarakter({
    skala: 0.76,
    kulit: 'hangat',
    plester: true,
    rambut: { gaya: 'jambul', warna: '#261f1d' },
    baju: { gaya: 'kaosPolos', warna: '#e07248', aksen: '#faf3e6' },
    celana: { gaya: 'celanaPendek', warna: '#3b4e63' },
    sepatu: 'sneaker',
  }),

  bimoFutsal: buatKarakter({
    skala: 0.90,
    kulit: 'hangat',
    rambut: { gaya: 'jambul', warna: '#261f1d' },
    baju: { gaya: 'kaosPolos', warna: '#c94c3e', aksen: '#faf3e6' },
    celana: { gaya: 'celanaPendek', warna: '#252c38' },
    sepatu: 'sepatuLari',
  }),

  ayah: buatKarakter({
    skala: 1.05,
    kulit: 'sawo',
    kumis: true,
    warnaKumis: '#3d3735',
    rambut: { gaya: 'belahSamping', warna: '#3b3634' },
    baju: { gaya: 'kemeja', warna: '#e6dcc8', dalam: '#faf3e6', aksen: '#6e5846' },
    celana: { gaya: 'chino', warna: '#3d3832', aksen: '#c49a6c' },
    sepatu: 'loafers',
    aksesoris: [{ gaya: 'jamTangan', warna: '#4a3525', aksen: '#faf3e6' }],
    tambahanKhusus: (ctx) => ({
      buku: pasangBukuKecil(ctx),
    }),
  }),

  teman1: buatKarakter({
    skala: 0.96,
    kulit: 'cerah',
    rambut: { gaya: 'poniBelah', warna: '#2b2422' },
    baju: { gaya: 'hoodie', warna: '#4f7363', aksen: '#faf3e6' },
    celana: { gaya: 'jeans', warna: '#38475a' },
    sepatu: 'kanvas',
    aksesoris: [{ gaya: 'ransel', warna: '#38475a', aksen: '#e8b86d' }],
  }),

  teman2: buatKarakter({
    skala: 0.94,
    kulit: 'kuningLangsat',
    buluMata: true,
    rambut: { gaya: 'bob', warna: '#362721' },
    baju: { gaya: 'kardigan', warna: '#d98a4a', dalam: '#faf3e6', aksen: '#38475a' },
    celana: { gaya: 'kulot', warna: '#3d4552' },
    sepatu: 'slipOnKrem',
  }),

  // ==================== TOKOH SERIAL KISAH HIDUP: FEIL & CINDY (PROYEK 4+) ====================
  feil: buatKarakter({
    skala: 1.0,
    kulit: 'hangat',
    rambut: { gaya: 'belahTengah', warna: '#221c1a' },
    baju: { gaya: 'jaketBomber', warna: '#2d4660', dalam: '#f4efe6', aksen: '#c9a66b' },
    celana: { gaya: 'chino', warna: '#2c313b', aksen: '#8c6d4e' },
    sepatu: 'sneaker',
    aksesoris: [{ gaya: 'jamTangan', warna: '#3a2d24', aksen: '#f4efe6' }],
    tambahanKhusus: (ctx) => pasangHP(ctx),
  }),

  cindy: buatKarakter({
    skala: 0.94,
    kulit: 'cerah',
    buluMata: true,
    rambut: { gaya: 'panjang', warna: '#3b261e' },
    baju: { gaya: 'kardigan', warna: '#6b8e78', dalam: '#faf5ea', aksen: '#e5c998' },
    celana: { gaya: 'kulot', warna: '#ebe0cf' },
    sepatu: 'slipOnKrem',
    aksesoris: [
      { gaya: 'jepit', warna: '#e5c998' },
      { gaya: 'tasSelempang', warna: '#c48d68', aksen: '#e8b86d' },
    ],
    tambahanKhusus: (ctx) => pasangHP(ctx),
  }),

  temanFeil: buatKarakter({
    skala: 0.99,
    kulit: 'sawo',
    rambut: { gaya: 'jambul', warna: '#251e1c' },
    baju: { gaya: 'hoodie', warna: '#c86c49', aksen: '#faf3e6' },
    celana: { gaya: 'jeans', warna: '#35485e' },
    sepatu: 'kanvas',
    aksesoris: ['gelang'],
  }),

  temanFeil2: buatKarakter({
    skala: 0.97,
    kulit: 'hangat',
    rambut: { gaya: 'undercut', warna: '#231e1c' },
    baju: { gaya: 'kemeja', warna: '#5a7a6a', dalam: '#faf3e6', aksen: '#e5c998' },
    celana: { gaya: 'chino', warna: '#4a433b' },
    sepatu: 'sneakerHitam',
    aksesoris: [{ gaya: 'kacamataKotak', warna: '#262b38' }],
  }),
};

// Pembantu papan angka melayang menyala lembut di atas kepala tokoh
function pasangAngkaKepala({ THREE, kepala, ukuran, kelompok }, teks, warnaLatar, warnaTeks, warnaTepi = '#262b38') {
  const [, kh] = ukuran.kepala;
  const wadah = kelompok();
  wadah.position.set(0, kh + 0.25, 0.02);
  kepala.add(wadah);

  const lebar = teks.length >= 4 ? 0.42 : teks.length >= 2 ? 0.28 : 0.22;
  const tinggi = 0.19;
  const c = document.createElement('canvas');
  c.width = Math.round(lebar * 900);
  c.height = Math.round(tinggi * 900);
  const x = c.getContext('2d');
  const pad = 16;
  const r = (c.height - pad * 2) / 2;

  x.fillStyle = warnaLatar;
  x.strokeStyle = warnaTepi;
  x.lineWidth = 14;
  x.beginPath();
  x.roundRect(pad, pad, c.width - pad * 2, c.height - pad * 2, r);
  x.fill();
  x.stroke();

  x.fillStyle = warnaTeks;
  x.font = `900 ${Math.round(c.height * 0.58)}px Arial, sans-serif`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(teks, c.width / 2, c.height / 2 + 4);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(lebar, tinggi),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  wadah.add(mesh);
  return wadah;
}

// Penghitung langkah dinamis (bisa berubah angka & warna secara real-time, misal 999 -> 1000 merah!)
function pasangPenghitungLangkah({ THREE, kepala, ukuran, kelompok }, teksAwal, warnaLatar, warnaTeks, warnaTepi = '#262b38') {
  const [, kh] = ukuran.kepala;
  const wadah = kelompok();
  wadah.position.set(0, kh + 0.26, 0.02);
  kepala.add(wadah);

  const lebar = 0.54;
  const tinggi = 0.19;
  const c = document.createElement('canvas');
  c.width = 486;
  c.height = 171;
  const x = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  let kunciTerakhir = '';
  function atur(teks, latar = warnaLatar, tWarna = warnaTeks, tepi = warnaTepi) {
    const k = `${teks}|${latar}|${tWarna}|${tepi}`;
    if (k === kunciTerakhir) return;
    kunciTerakhir = k;
    x.clearRect(0, 0, c.width, c.height);
    const pad = 14;
    const r = (c.height - pad * 2) / 2;
    x.fillStyle = latar;
    x.strokeStyle = tepi;
    x.lineWidth = 14;
    x.beginPath();
    x.roundRect(pad, pad, c.width - pad * 2, c.height - pad * 2, r);
    x.fill();
    x.stroke();
    x.fillStyle = tWarna;
    x.font = `900 ${teks.length > 7 ? 74 : 84}px Arial, sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(teks, c.width / 2, c.height / 2 + 4);
    tex.needsUpdate = true;
  }

  atur(teksAwal);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(lebar, tinggi),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  wadah.add(mesh);
  return { wadah, atur };
}

// HP realistis seukuran aset asli dengan layar CanvasTexture 256x512 dinamis (layarHP.atur(nama, status, pesanArray))
function pasangHP({ THREE, genggamKanan, kelompok, pasang }) {
  const hp = kelompok();
  // Posisi pas di depan ujung jari kanan (tidak tembus telapak/jari) & tegak miring 30° menghadap depan-atas saat pose 'pegang'
  hp.position.set(0.012, -0.028, 0.044);
  hp.rotation.set(1.22, 0.06, 0);
  genggamKanan.add(hp);

  // Bodi HP tetap seukuran aset asli [0.068, 0.128, 0.016] — bukan panel raksasa!
  pasang(hp, [0.068, 0.128, 0.016], '#262b38', [0, 0, 0], { bentuk: 'balok', sudut: 0.18 });
  // Punggung kamera mungil (opsional bila dilihat dari belakang)
  pasang(hp, [0.022, 0.022, 0.004], '#181c24', [-0.014, 0.042, -0.009], { bentuk: 'balok', sudut: 0.25, garis: false });

  // Layar CanvasTexture 256x512 (super tajam di 1080x1920 saat dolly close-up!)
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  let kunciTerakhir = '';
  function gambarHati(x0, y0, sz) {
    ctx.save();
    ctx.fillStyle = '#ff5a79';
    ctx.beginPath();
    ctx.moveTo(x0, y0 + sz * 0.35);
    ctx.bezierCurveTo(x0 - sz * 0.75, y0 - sz * 0.25, x0 - sz * 0.55, y0 - sz * 0.85, x0, y0 - sz * 0.30);
    ctx.bezierCurveTo(x0 + sz * 0.55, y0 - sz * 0.85, x0 + sz * 0.75, y0 - sz * 0.25, x0, y0 + sz * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function atur(nama = '', status = 'online', pesan = [], opsi = {}) {
    const k = JSON.stringify([nama, status, pesan, opsi]);
    if (k === kunciTerakhir) return;
    kunciTerakhir = k;
    const w = c.width, h = c.height;

    if (opsi.redup) {
      // Layar redup/lock screen (mis. Shot 30 malam tenang di taman)
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#141d2b'); g.addColorStop(1, '#24344c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,0.68)';
      ctx.font = '700 44px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(opsi.jamLayar || '21:15', w / 2, h * 0.32);
      tex.needsUpdate = true;
      return;
    }

    // Latar belakang chat hangat
    ctx.fillStyle = '#ece5dd';
    ctx.fillRect(0, 0, w, h);

    // Status bar tipis atas
    ctx.fillStyle = '#1f4944';
    ctx.fillRect(0, 0, w, 24);
    ctx.fillStyle = '#e6f5f2';
    ctx.font = '700 13px Arial, sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(opsi.jamBar || (pesan[pesan.length - 1]?.jam?.slice(0, 5) || '20:14'), 12, 13);
    ctx.textAlign = 'right';
    ctx.fillText('4G  94%', w - 12, 13);

    // Header kontak
    ctx.fillStyle = '#295e58';
    ctx.fillRect(0, 24, w, 64);
    // Avatar lingkaran
    const punyaHati = nama.includes('❤') || nama.includes('♥');
    const namaBersih = nama.replace(/[❤️♥\uFE0F]/g, '').trim();
    ctx.fillStyle = punyaHati ? '#f5b7c2' : '#e8b86d';
    ctx.beginPath(); ctx.arc(32, 56, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#262b38';
    ctx.font = '900 20px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText((namaBersih || 'C')[0].toUpperCase(), 32, 57);

    // Nama kontak + ikon hati vektor tajam (jika sudah jadian!)
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 21px Arial, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(namaBersih || 'Chat', 62, 46);
    if (punyaHati) {
      const tw = ctx.measureText(namaBersih || 'Chat').width;
      gambarHati(62 + tw + 14, 48, 12);
    }
    ctx.fillStyle = status.includes('mengetik') ? '#a7f3d0' : '#cbe8e2';
    ctx.font = '600 14px Arial, sans-serif';
    ctx.fillText(status || 'online', 62, 70);

    // Gelembung chat (terbaca super jelas saat close-up!)
    let y = 104;
    for (const p of pesan) {
      const baris = Array.isArray(p.teks) ? p.teks : [String(p.teks || '')];
      ctx.font = '700 17px Arial, sans-serif';
      const maxT = Math.max(70, ...baris.map((b) => ctx.measureText(b).width));
      const bw = Math.min(w - 28, Math.max(96, maxT + 26));
      const bh = baris.length * 23 + 30;
      const isKanan = p.dari === 'kanan';
      const bx = isKanan ? w - bw - 10 : 10;

      // Bayangan gelembung halus
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.beginPath(); ctx.roundRect(bx + 1, y + 2, bw, bh, 12); ctx.fill();

      // Isi gelembung
      ctx.fillStyle = isKanan ? '#d8f6c5' : '#ffffff';
      ctx.beginPath(); ctx.roundRect(bx, y, bw, bh, 12); ctx.fill();
      ctx.strokeStyle = isKanan ? '#b6de9e' : '#dcd5cc';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Teks baris per baris
      ctx.fillStyle = '#1d232b';
      ctx.font = '700 17px Arial, sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      baris.forEach((b, idx) => {
        ctx.fillText(b, bx + 12, y + 10 + idx * 23);
      });

      // Jam & centang terkirim (biru halus jika ✓✓)
      if (p.jam) {
        const adaCentang = p.jam.includes('✓');
        ctx.font = '700 12px Arial, sans-serif';
        ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
        ctx.fillStyle = adaCentang ? '#2d82c4' : '#73828c';
        ctx.fillText(p.jam, bx + bw - 10, y + bh - 6);
      }
      y += bh + 12;
    }

    // Kolom ketik bawah
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(10, h - 48, w - 58, 36, 18); ctx.fill();
    ctx.strokeStyle = '#d4cdc3'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = status.includes('mengetik') ? '#2c3e50' : '#8d969f';
    ctx.font = '600 14px Arial, sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(status.includes('mengetik') ? 'Mengetik...' : 'Ketik pesan...', 24, h - 30);

    // Tombol kirim bundar hijau
    ctx.fillStyle = '#295e58';
    ctx.beginPath(); ctx.arc(w - 26, h - 30, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(w - 31, h - 36); ctx.lineTo(w - 19, h - 30); ctx.lineTo(w - 31, h - 24);
    ctx.closePath(); ctx.fill();

    tex.needsUpdate = true;
  }

  atur('', 'online', []);
  const layarMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.056, 0.108),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide })
  );
  layarMesh.position.set(0, 0, 0.0088);
  hp.add(layarMesh);

  hp.visible = false;
  return { hp, layarHP: { atur, mesh: layarMesh } };
}

// Helm hijau khas tukang ojek Indonesia
function pasangHelmOjek({ kepala, ukuran, pasang }) {
  const [kw, kh, kd] = ukuran.kepala;
  pasang(kepala, [kw * 1.16, kh * 0.62, kd * 1.16], '#2e7d52', [0, kh * 0.78, -0.01], { bentuk: 'bulat', sudut: 0.85 });
  pasang(kepala, [kw * 1.06, kh * 0.14, kd * 0.35], '#e8b86d', [0, kh * 0.62, kd * 0.45], { bentuk: 'balok', sudut: 0.3 });
  pasang(kepala, [kw * 0.96, kh * 0.24, 0.04], '#262b38', [0, kh * 0.68, kd * 0.56], { bentuk: 'balok', sudut: 0.25, garis: false });
  return true;
}

// Surat penerimaan beasiswa di tangan kanan Bimo (tersembunyi default)
function pasangSuratBeasiswa({ genggamKanan, kelompok, pasang }) {
  const g = kelompok();
  g.position.set(0, 0.02, 0.07);
  g.rotation.set(0.25, 0.1, 0);
  genggamKanan.add(g);
  pasang(g, [0.18, 0.24, 0.012], '#fbf7ee', [0, 0, 0], { bentuk: 'balok', sudut: 0.08 });
  pasang(g, [0.13, 0.024, 0.015], '#345e7d', [0, 0.07, 0.002], { bentuk: 'balok', sudut: 0.05, garis: false });
  pasang(g, [0.045, 0.045, 0.016], '#d99c3b', [0.04, -0.06, 0.002], { bentuk: 'bulat', sudut: 0.9, garis: false });
  g.visible = false;
  return g;
}

// Buku catatan kecil bersampul kulit cokelat di tangan kanan Ayah (tersembunyi default)
function pasangBukuKecil({ genggamKanan, kelompok, pasang }) {
  const g = kelompok();
  g.position.set(0, 0.01, 0.07);
  g.rotation.set(0.3, -0.1, 0);
  genggamKanan.add(g);
  pasang(g, [0.14, 0.19, 0.028], '#6e452e', [0, 0, 0], { bentuk: 'balok', sudut: 0.14 });
  pasang(g, [0.13, 0.18, 0.022], '#f5ecd9', [0.005, 0, 0], { bentuk: 'balok', sudut: 0.08, garis: false });
  pasang(g, [0.02, 0.19, 0.030], '#4a2d1c', [-0.062, 0, 0], { bentuk: 'balok', sudut: 0.1, garis: false });
  g.visible = false;
  return g;
}
