// DUNIA PART 04 — 2 LOKASI BARU KHUSUS "PART 04 — NATAL YANG TERTUNDA"
// 1. ruangTamuFeil — Ruang tamu rumah orang tua Feil (sofa keluarga, meja teh, kursi tamu samping untuk Kak Vina & Feil!)
// 2. butikBaju     — Butik pakaian & perlengkapan travel di mal (rak baju gantung, koper travel, baju baru untuk ke Manado!)
import { terapkanPBR } from './efek.js';
import { buatWargaKota, gerakWarga, resetPenghitungWarga } from './warga.js';

export function buatDuniaPart4(helpers) {
  const { buatTekstur } = helpers;
  const _bagian = {};

  const tambahWargaKe = (daftar, akar, opsi, pos, arahDeg, cfg) => {
    const { tokoh, ekspresi } = buatWargaKota(opsi);
    akar.add(tokoh.akar);
    const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
    daftar.push(item);
    return item;
  };

  return {
    // ==================== 1. RUANG TAMU RUMAH ORANG TUA FEIL ====================
    ruangTamuFeil: {
      cahaya: ['dalam', 'kamarMalam', 'sore'],
      kamera: { dari: [-0.08, 1.56, 3.35], lihat: [-0.04, 1.08, -1.35], fov: 46 },
      berdiri: [0.0, 0, -0.2],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai keramik krem hangat & karpet tenun lembut di tengah ruang tamu
        terapkanPBR(pasang(akar, [8.6, 0.20, 7.6], '#f3ece0', [0, -0.10, -0.4], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.30, roughness: 0.42 });
        pasang(akar, [3.8, 0.025, 2.7], '#d4b898', [0.05, 0.012, -0.95], { sudut: 0.02, garis: false });
        pasang(akar, [3.5, 0.028, 2.4], '#e6d3ba', [0.05, 0.014, -0.95], { sudut: 0.02, garis: false });

        // Dinding belakang, kiri, kanan + wainscoting panel kayu bawah khas rumah Indonesia rapi
        terapkanPBR(pasang(akar, [8.6, 3.8, 0.22], '#f5eadc', [0, 1.9, -3.15], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.30 });
        terapkanPBR(pasang(akar, [8.6, 0.95, 0.26], '#d9c2a3', [0, 0.48, -3.10], { sudut: 0, garis: false, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
        pasang(akar, [8.6, 0.08, 0.30], '#9e7852', [0, 0.98, -3.08], { sudut: 0 });
        terapkanPBR(pasang(akar, [0.22, 3.8, 7.6], '#efe2d2', [-4.15, 1.9, -0.4], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.30 });
        terapkanPBR(pasang(akar, [0.22, 3.8, 7.6], '#efe2d2', [4.15, 1.9, -0.4], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.30 });
        // Plafon & lampu gantung hangat
        pasang(akar, [8.6, 0.16, 7.6], '#faf4ea', [0, 3.78, -0.4], { sudut: 0, garis: false });
        pasang(akar, [0.06, 0.58, 0.06], '#5c4635', [0.0, 3.45, -1.15], { bentuk: 'prisma', sudut: 0.2 });
        pasang(akar, [0.56, 0.28, 0.56], '#fff0c8', [0.0, 3.08, -1.15], { bentuk: 'prisma', sudut: 0.3, sinar: true });

        // Bingkai foto keluarga & jam dinding di dinding belakang
        pasang(akar, [1.28, 0.88, 0.07], '#6e4c34', [0.48, 2.02, -3.00], { sudut: 0.02 });
        gambarDi(akar, [1.14, 0.74], (c, w, h) => {
          const gr = c.createLinearGradient(0, 0, 0, h);
          gr.addColorStop(0, '#f3d8b0'); gr.addColorStop(1, '#c89b6e');
          c.fillStyle = gr; c.fillRect(0, 0, w, h);
          c.fillStyle = '#4a6b54'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.35, h * 0.45); c.lineTo(w * 0.72, h); c.fill();
          c.fillStyle = '#3c5945'; c.beginPath(); c.moveTo(w * 0.4, h); c.lineTo(w * 0.78, h * 0.38); c.lineTo(w, h); c.fill();
          c.fillStyle = '#fff5cf'; c.beginPath(); c.arc(w * 0.78, h * 0.26, 36, 0, Math.PI * 2); c.fill();
        }, [0.48, 2.02, -2.95]);
        // Jam dinding bundar klasik
        pasang(akar, [0.46, 0.46, 0.08], '#5c3f2a', [-1.15, 2.18, -3.00], { bentuk: 'bulat', sudut: 0.85 });
        pasang(akar, [0.38, 0.38, 0.09], '#fffaf0', [-1.15, 2.18, -2.99], { bentuk: 'bulat', sudut: 0.85, garis: false });
        pasang(akar, [0.025, 0.13, 0.02], '#262b38', [-1.15, 2.23, -2.93], { sudut: 0, garis: false });
        pasang(akar, [0.11, 0.025, 0.02], '#262b38', [-1.10, 2.18, -2.93], { sudut: 0, garis: false });

        // Jendela bertirai di dinding belakang kanan + tanaman pot sudut
        pasang(akar, [1.26, 1.48, 0.08], '#d8e9f5', [2.52, 1.88, -3.02], { sudut: 0 });
        pasang(akar, [0.34, 1.72, 0.14], '#bfa388', [1.88, 1.84, -2.94], { sudut: 0.04 });
        pasang(akar, [0.34, 1.72, 0.14], '#bfa388', [3.16, 1.84, -2.94], { sudut: 0.04 });
        // Tanaman pot sudut kiri belakang
        pasang(akar, [0.42, 0.40, 0.42], '#b56e4d', [-2.35, 0.20, -2.55], { bentuk: 'prisma', sudut: 0.25 });
        pasang(akar, [0.08, 0.72, 0.08], '#6e4e38', [-2.35, 0.68, -2.55], { bentuk: 'prisma', sudut: 0.2 });
        pasang(akar, [0.68, 0.62, 0.68], '#467a4e', [-2.35, 1.18, -2.55], { bentuk: 'bulat', sudut: 0.85 });
        pasang(akar, [0.48, 0.44, 0.48], '#589460', [-2.18, 1.42, -2.45], { bentuk: 'bulat', sudut: 0.85 });

        // ===== SOFA KELUARGA UTAMA (Duduk Ayah Feil [0.04, 0, -1.55] & Ibu Feil [0.96, 0, -1.55] — top y = 0.44!) =====
        const sofa = kelompok();
        sofa.position.set(0.50, 0, -1.72);
        akar.add(sofa);
        // Rangka kayu bawah + dudukan empuk krem-abu (top tepat y = 0.44!)
        terapkanPBR(pasang(sofa, [2.26, 0.18, 0.80], '#6e4d36', [0, 0.15, 0], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        pasang(sofa, [2.10, 0.20, 0.76], '#8f8476', [0, 0.34, 0.02], { sudut: 0.06 }); // top y = 0.44!
        pasang(sofa, [2.14, 0.60, 0.20], '#857a6d', [0, 0.70, -0.34], { sudut: 0.08 }); // sandaran belakang
        for (const sx of [-1.08, 1.08]) {
          pasang(sofa, [0.18, 0.48, 0.82], '#7d7265', [sx, 0.42, 0], { sudut: 0.06 }); // sandaran tangan
        }
        // 2 bantal sofa dekoratif di sudut jauh
        pasang(sofa, [0.30, 0.30, 0.12], '#c88c6b', [-0.82, 0.59, -0.18], { sudut: 0.18, putar: [0, 0, 12] });
        pasang(sofa, [0.30, 0.30, 0.12], '#c88c6b', [0.82, 0.59, -0.18], { sudut: 0.18, putar: [0, 0, -12] });

        // ===== KURSI TAMU SAMPING KIRI (Untuk Kak Vina / Feil duduk di [-1.18, 0, -1.08], menghadap +72°, top y = 0.44!) =====
        const kursiTamu = kelompok();
        kursiTamu.position.set(-1.18, 0, -1.08);
        kursiTamu.rotation.y = 72 * Math.PI / 180;
        akar.add(kursiTamu);
        terapkanPBR(pasang(kursiTamu, [0.76, 0.16, 0.70], '#6e4d36', [0, 0.14, 0], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        pasang(kursiTamu, [0.68, 0.20, 0.64], '#9e8d7a', [0, 0.34, 0.02], { sudut: 0.06 }); // top y = 0.44!
        pasang(kursiTamu, [0.70, 0.56, 0.16], '#8f7f6d', [0, 0.68, -0.28], { sudut: 0.08 });
        for (const ax of [-0.36, 0.36]) {
          pasang(kursiTamu, [0.12, 0.44, 0.66], '#807060', [ax, 0.40, 0], { sudut: 0.06 });
        }

        // ===== MEJA TAMU KAYU (di depan sofa [0.38, 0, -0.45], nol tabrakan kaki!) =====
        const meja = kelompok();
        meja.position.set(0.38, 0, -0.45);
        akar.add(meja);
        terapkanPBR(pasang(meja, [1.08, 0.07, 0.54], '#7c563a', [0, 0.40, 0], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.42 });
        for (const [kx, kz] of [[-0.46, -0.20], [0.46, -0.20], [-0.46, 0.20], [0.46, 0.20]]) {
          pasang(meja, [0.06, 0.38, 0.06], '#5c3d28', [kx, 0.19, kz], { sudut: 0.02 });
        }
        // Nampan kayu + 3 cangkir teh hangat + toples kue kaca
        pasang(meja, [0.46, 0.025, 0.28], '#a3754e', [-0.14, 0.45, 0.02], { sudut: 0.02 });
        for (const [cx, cz] of [[-0.26, -0.02], [-0.12, 0.05], [-0.02, -0.04]]) {
          pasang(meja, [0.08, 0.09, 0.08], '#f5efe6', [cx, 0.50, cz], { bentuk: 'prisma', sudut: 0.2 });
        }
        pasang(meja, [0.16, 0.18, 0.16], '#e8d8b5', [0.30, 0.52, -0.02], { bentuk: 'prisma', sudut: 0.25 });
        pasang(meja, [0.17, 0.04, 0.17], '#c4644e', [0.30, 0.62, -0.02], { bentuk: 'prisma', sudut: 0.2 });

        const bagian = { sofa, kursiTamu, meja };
        _bagian.ruangTamuFeil = bagian;
        return bagian;
      },
    },

    // ==================== 2. BUTIK BAJU & PERLENGKAPAN TRAVEL (BELI BAJU BARU UNTUK KE MANADO!) ====================
    butikBaju: {
      cahaya: ['dalam', 'siang'],
      kamera: { dari: [0.18, 1.56, 3.65], lihat: [0.0, 1.15, -0.85], fov: 48 },
      berdiri: [0.0, 0, -0.45],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai parket kayu hangat & dinding butik pastel krem-putih terang
        terapkanPBR(pasang(akar, [9.2, 0.20, 8.2], '#e8d7be', [0, -0.10, -0.6], { sudut: 0, garis: false, peta: tex.kayu }), 'kayu', { normalScale: 0.32 });
        terapkanPBR(pasang(akar, [9.2, 3.8, 0.22], '#faf2e8', [0, 1.9, -3.25], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.24 });
        terapkanPBR(pasang(akar, [0.22, 3.8, 8.2], '#f5eadc', [-4.35, 1.9, -0.6], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.24 });
        terapkanPBR(pasang(akar, [0.22, 3.8, 8.2], '#f5eadc', [4.35, 1.9, -0.6], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.24 });
        pasang(akar, [9.2, 0.16, 8.2], '#fff9f2', [0, 3.78, -0.6], { sudut: 0, garis: false });

        // Papan nama butik elegan terbaca jelas di 9:16
        pasang(akar, [3.65, 0.68, 0.08], '#c9a675', [0, 2.86, -3.10], { sudut: 0.02 });
        gambarDi(akar, [3.52, 0.56], (c, w, h) => {
          c.fillStyle = '#fffaf2'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#c9a675'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
          c.fillStyle = '#3b2e2a'; c.font = 'bold 92px Georgia, serif'; c.textAlign = 'center';
          c.fillText('BUTIK SENJA', w / 2, h * 0.50);
          c.fillStyle = '#9e7454'; c.font = 'bold 42px Arial';
          c.fillText('PAKAIAN BARU  ·  JAKET  ·  TRAVEL', w / 2, h * 0.84);
        }, [0, 2.86, -3.04]);

        // Pembantu rak gantung pakaian warna-warni (gantungan baju & deretan kemeja/sweater!)
        const buatRakBaju = (rx, rz, warnaBaju) => {
          const r = kelompok();
          r.position.set(rx, 0, rz);
          akar.add(r);
          // Rangka tiang logam emas-hitam
          for (const tx of [-0.92, 0.92]) {
            pasang(r, [0.06, 1.82, 0.06], '#2f343d', [tx, 0.91, 0], { sudut: 0.02 });
            pasang(r, [0.10, 0.06, 0.56], '#2f343d', [tx, 0.03, 0], { sudut: 0.02 });
          }
          pasang(r, [1.92, 0.05, 0.05], '#d6b472', [0, 1.80, 0], { sudut: 0.02 });
          // Deretan baju tergantung rapi
          warnaBaju.forEach((col, i) => {
            const bx = -0.68 + i * 0.27;
            pasang(r, [0.03, 0.14, 0.03], '#c9a66b', [bx, 1.72, 0], { sudut: 0, garis: false });
            pasang(r, [0.22, 0.66, 0.18], col, [bx, 1.34, 0], { sudut: 0.08 });
          });
        };

        buatRakBaju(-1.92, -2.25, ['#e8969e', '#f2d0a4', '#8eb8a0', '#6d8da8', '#d97a66', '#f4ede1']);
        buatRakBaju(1.92, -2.25, ['#5c7d99', '#e3b261', '#7d9e87', '#c96f7a', '#f2e6d5', '#425b76']);

        // Meja pajangan tengah berisi tumpukan baju baru, tas belanja, dan koper travel pastel!
        terapkanPBR(pasang(akar, [1.56, 0.84, 0.78], '#f7efe3', [0.0, 0.42, -1.52], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
        pasang(akar, [1.64, 0.07, 0.84], '#d9b990', [0.0, 0.86, -1.52], { sudut: 0.03 });
        // Tumpukan baju lipat warna hangat di atas meja pajangan
        pasang(akar, [0.38, 0.08, 0.30], '#7a9e8c', [-0.46, 0.94, -1.50], { sudut: 0.04 });
        pasang(akar, [0.36, 0.08, 0.28], '#f2d6c4', [-0.46, 1.02, -1.50], { sudut: 0.04 });
        pasang(akar, [0.34, 0.08, 0.26], '#d98a7c', [-0.46, 1.10, -1.50], { sudut: 0.04 });
        pasang(akar, [0.38, 0.08, 0.30], '#3e5a75', [0.46, 0.94, -1.50], { sudut: 0.04 });
        pasang(akar, [0.36, 0.08, 0.28], '#e8c488', [0.46, 1.02, -1.50], { sudut: 0.04 });
        // Koper travel pink-pastel lucu di tengah meja pajangan (simbol persiapan ke Manado!)
        pasang(akar, [0.34, 0.48, 0.18], '#e89ba8', [0.0, 1.15, -1.52], { sudut: 0.08 });
        pasang(akar, [0.16, 0.04, 0.04], '#2c313b', [0.0, 1.44, -1.52], { sudut: 0.02 });
        // Lampu gantung butik
        for (const lx of [-1.45, 0.0, 1.45]) {
          pasang(akar, [0.04, 0.55, 0.04], '#c9a66b', [lx, 3.48, -1.45], { bentuk: 'prisma', sudut: 0.2 });
          pasang(akar, [0.32, 0.22, 0.32], '#fff1c9', [lx, 3.16, -1.45], { bentuk: 'bulat', sudut: 0.85, sinar: true, garis: false });
        }

        const bagian = {};
        _bagian.butikBaju = bagian;
        return bagian;
      },
    },
  };
}
