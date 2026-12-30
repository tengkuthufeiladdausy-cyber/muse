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

        // ===== SOFA KELUARGA UTAMA (Duduk Ayah Feil [0.04, 0, -1.48] & Ibu Feil [0.96, 0, -1.48] — tepi depan kursi di z=-1.44, nol kaki tembus!) =====
        const sofa = kelompok();
        sofa.position.set(0.50, 0, -1.78);
        akar.add(sofa);
        // Rangka kayu bawah + dudukan empuk krem-abu (top tepat y = 0.42, depan di local z = +0.26 -> world z = -1.52!)
        terapkanPBR(pasang(sofa, [2.26, 0.18, 0.56], '#6e4d36', [0, 0.13, -0.02], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        pasang(sofa, [2.10, 0.20, 0.54], '#8f8476', [0, 0.32, -0.01], { sudut: 0.06 }); // top y = 0.42, tepi depan z = +0.26!
        pasang(sofa, [2.14, 0.62, 0.18], '#857a6d', [0, 0.70, -0.34], { sudut: 0.08 }); // sandaran belakang
        for (const sx of [-1.08, 1.08]) {
          pasang(sofa, [0.18, 0.48, 0.62], '#7d7265', [sx, 0.40, -0.04], { sudut: 0.06 }); // sandaran tangan
        }
        // 2 bantal sofa dekoratif di sudut jauh
        pasang(sofa, [0.28, 0.28, 0.10], '#c88c6b', [-0.84, 0.57, -0.20], { sudut: 0.18, putar: [0, 0, 12] });
        pasang(sofa, [0.28, 0.28, 0.10], '#c88c6b', [0.84, 0.57, -0.20], { sudut: 0.18, putar: [0, 0, -12] });

        // ===== KURSI TAMU SAMPING KIRI (Dudukan dangkal rapi: tepi depan di local z = +0.16, kaki Vina/Feil 100% di luar kursi!) =====
        const kursiTamu = kelompok();
        kursiTamu.position.set(-1.26, 0, -1.08);
        kursiTamu.rotation.y = 72 * Math.PI / 180;
        akar.add(kursiTamu);
        terapkanPBR(pasang(kursiTamu, [0.76, 0.16, 0.44], '#6e4d36', [0, 0.12, -0.06], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        pasang(kursiTamu, [0.68, 0.20, 0.44], '#9e8d7a', [0, 0.31, -0.06], { sudut: 0.06 }); // top y = 0.41, tepi depan local z = +0.16!
        pasang(kursiTamu, [0.70, 0.58, 0.14], '#8f7f6d', [0, 0.66, -0.28], { sudut: 0.08 });
        for (const ax of [-0.36, 0.36]) {
          pasang(kursiTamu, [0.12, 0.42, 0.48], '#807060', [ax, 0.38, -0.06], { sudut: 0.06 });
        }

        // ===== MEJA TAMU KAYU (di depan sofa [0.44, 0, -0.45], nol tabrakan kaki!) =====
        const meja = kelompok();
        meja.position.set(0.44, 0, -0.45);
        akar.add(meja);
        terapkanPBR(pasang(meja, [1.04, 0.07, 0.52], '#7c563a', [0, 0.40, 0], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.42 });
        for (const [kx, kz] of [[-0.44, -0.19], [0.44, -0.19], [-0.44, 0.19], [0.44, 0.19]]) {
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

    // ==================== 3. KAMAR RUMAH KELUARGA CINDY DI MANADO (TERPISAH DARI KAMAR CIBINONG!) ====================
    kamarCindyManado: {
      cahaya: ['kamarMalam', 'kamarPagi', 'sore'],
      kamera: { dari: [0.22, 1.38, 1.95], lihat: [0.18, 1.04, -0.82], fov: 46 },
      berdiri: [0, 0, -0.95],
      bangun: ({ THREE, akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai kayu hangat & dinding biru-langit pesisir Manado + panel wainscoting putih rapi (sangat berbeda dari kamar Cibinong!)
        terapkanPBR(pasang(akar, [7.2, 0.2, 6.8], '#d8c3a8', [0, -0.1, -0.8], { sudut: 0, garis: false, peta: tex.kayu }), 'kayu', { normalScale: 0.36 });
        terapkanPBR(pasang(akar, [7.2, 3.7, 0.2], '#d2e2ec', [0, 1.85, -2.55], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.24 });
        pasang(akar, [7.2, 0.92, 0.24], '#f5f1ea', [0, 0.46, -2.50], { sudut: 0, garis: false });
        pasang(akar, [7.2, 0.06, 0.27], '#d8d0c4', [0, 0.94, -2.48], { sudut: 0 });
        terapkanPBR(pasang(akar, [0.2, 3.7, 6.8], '#c9dae5', [-3.4, 1.85, -0.8], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.24 });
        terapkanPBR(pasang(akar, [0.2, 3.7, 6.8], '#c9dae5', [3.4, 1.85, -0.8], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.24 });

        // Tempat tidur rumah Manado: rangka kayu jati putih + selimut biru-lavender + bantal empuk (lebar 1.86 -> x ∈ [-1.03, +0.83])
        // Kasur digeser sedikit ke kiri (-0.10) agar ruang kanan sangat lega untuk Pohon Natal tanpa sedikit pun tembus kasur!
        const bx = -0.10;
        terapkanPBR(pasang(akar, [1.86, 0.34, 2.02], '#f2ece2', [bx, 0.17, -1.32], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
        pasang(akar, [1.78, 0.16, 1.94], '#faf8f5', [bx, 0.40, -1.30], { sudut: 0.08 }); // top kasur y = 0.48
        pasang(akar, [1.80, 0.10, 1.38], '#7c94bd', [bx, 0.47, -1.04], { sudut: 0.10 }); // selimut biru-lavender (top y = 0.52!)
        pasang(akar, [1.80, 0.06, 0.32], '#f5efe6', [bx, 0.51, -1.62], { sudut: 0.08, garis: false }); // lipatan sprei putih
        pasang(akar, [0.64, 0.18, 0.38], '#f7f9fc', [bx - 0.40, 0.56, -1.98], { sudut: 0.16 });
        pasang(akar, [0.64, 0.18, 0.38], '#dce7f5', [bx + 0.40, 0.56, -1.98], { sudut: 0.16 });
        // Headboard jati hangat + untaian lampu tumblr (fairy lights) romantis di atas headboard!
        terapkanPBR(pasang(akar, [1.94, 1.02, 0.10], '#b88c62', [bx, 0.88, -2.32], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.40 });
        for (let i = 0; i < 7; i++) {
          const lx = bx - 0.78 + i * 0.26;
          const ly = 1.44 + Math.sin((i / 6) * Math.PI) * -0.10;
          pasang(akar, [0.055, 0.055, 0.055], '#ffe8a3', [lx, ly, -2.26], { bentuk: 'bulat', sudut: 0.95, sinar: true, garis: false });
        }

        // Salib Kayu Jati + Bingkai Foto Keluarga Manado di Dinding Belakang
        pasang(akar, [0.06, 0.46, 0.05], '#7a5233', [bx, 1.96, -2.42], { sudut: 0.01 });
        pasang(akar, [0.28, 0.06, 0.05], '#7a5233', [bx, 2.06, -2.42], { sudut: 0.01 });
        pasang(akar, [0.68, 0.52, 0.05], '#7a5233', [bx + 0.84, 1.94, -2.42], { sudut: 0.02 });
        gambarDi(akar, [0.58, 0.42], (c, w, h) => {
          c.fillStyle = '#c8e0f0'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#3c7a89'; c.fillRect(0, h * 0.65, w, h * 0.35);
          c.fillStyle = '#4c8058'; c.beginPath(); c.moveTo(0, h * 0.68); c.lineTo(w * 0.45, h * 0.25); c.lineTo(w * 0.95, h * 0.68); c.fill();
        }, [bx + 0.84, 1.94, -2.38]);

        // Jendela Malam Manado Berbingkai Putih + Tirai Biru Muda di Sisi Kiri + Nakas Lampu Tidur
        pasang(akar, [1.14, 1.38, 0.08], '#14243e', [-1.82, 1.72, -2.42], { sudut: 0 });
        pasang(akar, [0.09, 0.09, 0.06], '#fff6c7', [-2.08, 2.08, -2.36], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        pasang(akar, [0.28, 1.56, 0.12], '#f2f6fa', [-2.38, 1.70, -2.34], { sudut: 0.04 });
        pasang(akar, [0.28, 1.56, 0.12], '#f2f6fa', [-1.26, 1.70, -2.34], { sudut: 0.04 });
        terapkanPBR(pasang(akar, [0.56, 0.54, 0.46], '#f2ece2', [-1.52, 0.27, -1.96], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
        pasang(akar, [0.09, 0.20, 0.09], '#c9a66b', [-1.52, 0.64, -1.96], { bentuk: 'prisma', sudut: 0.2 });
        pasang(akar, [0.32, 0.25, 0.32], '#ffecb8', [-1.52, 0.86, -1.96], { bentuk: 'prisma', sudut: 0.25, sinar: true });

        // POHON NATAL BERCAHAYA DI SUDUT KANAN (x = 1.48, z = -1.48 -> tepi kasur x = +0.83, tepi pohon x = +1.10 -> CELAH 27 CM, 100% BEBAS TEMBUS!)
        const pohonNatal = kelompok();
        pohonNatal.position.set(1.48, 0, -1.48);
        akar.add(pohonNatal);
        pasang(pohonNatal, [0.30, 0.24, 0.30], '#7a4b32', [0, 0.12, 0], { bentuk: 'prisma', sudut: 0.2 });
        pasang(pohonNatal, [0.10, 0.30, 0.10], '#5c3824', [0, 0.33, 0], { bentuk: 'prisma', sudut: 0.2 });
        for (const [r, h, y, col] of [
          [0.38, 0.42, 0.62, '#1f5236'],
          [0.31, 0.38, 0.90, '#266341'],
          [0.24, 0.34, 1.15, '#2e754d'],
          [0.16, 0.28, 1.37, '#388759'],
        ]) {
          const cone = new THREE.Mesh(
            new THREE.ConeGeometry(r, h, 10),
            new THREE.MeshToonMaterial({ color: col })
          );
          cone.position.set(0, y, 0);
          pohonNatal.add(cone);
        }
        pasang(pohonNatal, [0.14, 0.14, 0.06], '#ffe47a', [0, 1.56, 0], { bentuk: 'bulat', sudut: 0.8, sinar: true, garis: false });
        for (const [ox, oy, oz, col] of [
          [-0.20, 0.56, 0.21, '#e6495c'], [0.19, 0.60, 0.21, '#ffd966'], [0.02, 0.64, 0.29, '#fff0b3'],
          [-0.15, 0.86, 0.18, '#ffd966'], [0.15, 0.88, 0.17, '#e6495c'], [-0.01, 0.94, 0.22, '#fff0b3'],
          [-0.10, 1.14, 0.13, '#e6495c'], [0.10, 1.16, 0.12, '#ffd966'], [0.0, 1.32, 0.10, '#fff0b3'],
        ]) {
          pasang(pohonNatal, [0.056, 0.056, 0.056], col, [ox, oy, oz], { bentuk: 'bulat', sudut: 0.95, sinar: true, garis: false });
        }
        // Kotak kado Natal rapi di bawah pohon (semua di x >= 1.24, jauh dari kasur!)
        pasang(pohonNatal, [0.22, 0.18, 0.22], '#d9534f', [-0.12, 0.09, 0.26], { sudut: 0.03 });
        pasang(pohonNatal, [0.045, 0.19, 0.23], '#ffd966', [-0.12, 0.09, 0.26], { sudut: 0, garis: false });
        pasang(pohonNatal, [0.18, 0.15, 0.18], '#4a8f7a', [0.18, 0.075, 0.26], { sudut: 0.03 });
        pasang(pohonNatal, [0.04, 0.16, 0.19], '#fff2cc', [0.18, 0.075, 0.26], { sudut: 0, garis: false });
        pohonNatal.visible = true;

        return { pohonNatal };
      },
    },
  };
}
