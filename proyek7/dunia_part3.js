// 6 DUNIA BARU KHUSUS PART 03 "HARI-HARI DI CIBINONG" (proyek6):
// 1. restoranSolaria     — Restoran Keluarga Solaria di Mal (papan SOLARIA ungu-krem, booth makan, piring nasi goreng & es teh)
// 2. arenaTimezone       — Arena Bermain Timezone Neon (mesin capit kaca isi boneka, basket arcade, balap, lampu neon)
// 3. puncakBogor         — Puncak Pass Bogor (perkebunan teh hijau berundak, kabut gunung, dek kayu pandang, warung teh hangat)
// 4. gerejaCibinong      — Gereja Cibinong (fasad gereja hangat, menara & salib emas menyala, kaca patri, tangga batu, bangku halaman teduh)
// 5. kamarCindy          — Kamar Tidur Cindy Malam Hari (pastel hangat, lampu tidur, salib kecil dinding — untuk Split-Screen Video Call!)
// 6. bandaraKeberangkatan — Terminal Keberangkatan Bandara ke Manado (jendela kaca besar + pesawat 3D di luar, papan MANADO MDC, koper roda animasi)
import * as THREE from './mesin/lib/three.module.js';
import { buatWargaKota, gerakWarga, resetPenghitungWarga } from './warga.js';
import {
  terapkanPBR, terapkanSSS, pasangRefleksiLantai,
  bahanKacaRefraksi, pasangSinarVolumetrik, gerakSinarVolumetrik,
} from './efek.js';

export function buatDuniaPart3(helpers) {
  const { buatTekstur, pasangPohonRimbun, pasangKanstin, pasangMobilKota, pasangKendaraan2 } = helpers;
  const _bagian = {};

  const tambahWargaKe = (daftar, akar, opsi, pos, arahDeg, cfg) => {
    const { tokoh, ekspresi } = buatWargaKota(opsi);
    akar.add(tokoh.akar);
    const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
    daftar.push(item);
    return item;
  };

  return {
    // ==================== 1. RESTORAN SOLARIA (MAKAN BERSAMA DI MAL) ====================
    restoranSolaria: {
      cahaya: ['dalam', 'siang'],
      kamera: { dari: [0.0, 1.72, 4.15], lihat: [0.0, 1.05, -0.4], fov: 46 },
      berdiri: [0, 0, 1.5],
      bangun: ({ akar, pasang, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai keramik krem hangat + dinding restoran modern krem & aksen ungu khas Solaria
        terapkanPBR(pasang(akar, [14, 0.2, 12], '#f4ede2', [0, -0.1, -1.0], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.35, roughness: 0.38 });
        terapkanPBR(pasang(akar, [14, 4.4, 0.2], '#faf3e8', [0, 2.2, -5.2], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.3 });
        terapkanPBR(pasang(akar, [0.2, 4.4, 12], '#f4eadc', [-6.8, 2.2, -1.0], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.3 });
        terapkanPBR(pasang(akar, [0.2, 4.4, 12], '#f4eadc', [6.8, 2.2, -1.0], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.3 });
        pasang(akar, [14, 0.2, 12], '#f7f1e7', [0, 4.35, -1.0], { sudut: 0, garis: false });

        // Panel lis kayu bawah & pita aksen ungu elegan di dinding belakang
        terapkanPBR(pasang(akar, [13.6, 1.15, 0.12], '#ffffff', [0, 0.58, -5.06], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.45 });
        pasang(akar, [13.6, 0.55, 0.08], '#5e3578', [0, 3.65, -5.05], { sudut: 0, garis: false });

        // Papan Nama Besar "SOLARIA · Family Restaurant"
        pasang(akar, [4.6, 1.08, 0.12], '#492560', [0, 3.12, -4.96], { sudut: 0.05 });
        gambarDi(akar, [4.42, 0.92], (c, w, h) => {
          c.fillStyle = '#5b2e78'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#f2d08a'; c.lineWidth = 10; c.strokeRect(12, 12, w - 24, h - 24);
          c.fillStyle = '#ffffff'; c.font = 'bold 104px Georgia, serif'; c.textAlign = 'center';
          c.fillText('SOLARIA', w / 2, h * 0.56);
          c.fillStyle = '#f7d996'; c.font = 'bold 34px Arial';
          c.fillText('FAMILY RESTAURANT', w / 2, h * 0.84);
        }, [0, 3.12, -4.88]);

        // Meja Kasir & Menu Dinding di belakang
        terapkanPBR(pasang(akar, [4.2, 1.02, 0.85], '#ffffff', [-2.6, 0.51, -4.35], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        pasang(akar, [4.3, 0.08, 0.92], '#efe6da', [-2.6, 1.05, -4.35], { sudut: 0.02 });
        // Papan Menu Makanan di kanan belakang
        gambarDi(akar, [2.2, 1.15], (c, w, h) => {
          c.fillStyle = '#33243b'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#f5d288'; c.font = 'bold 40px Arial'; c.textAlign = 'center';
          c.fillText('MENU FAVORIT', w / 2, 54);
          c.fillStyle = '#fff5ea'; c.font = '32px Arial'; c.textAlign = 'left';
          c.fillText('• Nasi Goreng Spesial', 36, 114);
          c.fillText('• Kwitiau Siram Sapi', 36, 162);
          c.fillText('• Chicken Cordon Bleu', 36, 210);
          c.fillText('• Es Teh Manis Jumbo', 36, 258);
        }, [2.8, 2.25, -4.98]);

        // Lampu gantung hangat di atas meja makan
        for (const lx of [-2.2, 0, 2.2]) {
          pasang(akar, [0.03, 1.1, 0.03], '#3d3430', [lx, 3.75, -0.35], { sudut: 0, garis: false });
          pasang(akar, [0.46, 0.24, 0.46], '#e8b976', [lx, 3.16, -0.35], { bentuk: 'silinder', sudut: 0.25 });
          pasang(akar, [0.22, 0.16, 0.22], '#fff4cc', [lx, 3.04, -0.35], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }

        // ===== MEJA MAKAN UTAMA FEIL & CINDY (x = 0, z = -0.35) =====
        // Permukaan meja y = 0.74, tinggi kursi y = 0.42 (dudukan bersih 0.44m, menghadap ke meja!)
        terapkanPBR(pasang(akar, [1.26, 0.08, 0.86], '#ffffff', [0, 0.72, -0.35], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
        pasang(akar, [0.14, 0.68, 0.14], '#3d3840', [0, 0.34, -0.35], { bentuk: 'silinder', sudut: 0.2 });
        pasang(akar, [0.64, 0.05, 0.50], '#3d3840', [0, 0.03, -0.35], { sudut: 0.1 });

        // 2 Piring Nasi Goreng Spesial + Telur Mata Sapi + 2 Gelas Es Teh Manis di atas meja!
        for (const px of [-0.34, 0.34]) {
          pasang(akar, [0.30, 0.03, 0.30], '#ffffff', [px, 0.78, -0.35], { bentuk: 'silinder', sudut: 0.3, garis: false });
          pasang(akar, [0.22, 0.05, 0.22], '#d49a52', [px, 0.81, -0.35], { bentuk: 'bulat', sudut: 0.8, garis: false }); // nasi goreng
          pasang(akar, [0.09, 0.02, 0.09], '#fffcf2', [px + 0.03, 0.84, -0.34], { bentuk: 'silinder', sudut: 0.4, garis: false }); // putih telur
          pasang(akar, [0.045, 0.025, 0.045], '#f5a824', [px + 0.03, 0.85, -0.34], { bentuk: 'bulat', sudut: 0.9, garis: false }); // kuning telur
          // Gelas Es Teh Manis + Sedotan
          pasang(akar, [0.085, 0.16, 0.085], '#b8682c', [px * 0.75, 0.84, -0.10], { bentuk: 'silinder', sudut: 0.25 });
          pasang(akar, [0.012, 0.22, 0.012], '#f5f5f5', [px * 0.75 + 0.02, 0.90, -0.10], { bentuk: 'silinder', sudut: 0.1, garis: false });
        }
        // Kotak tisu & botol sambal di tengah meja
        pasang(akar, [0.16, 0.09, 0.10], '#6c3e8c', [0, 0.80, -0.58], { sudut: 0.08 });
        pasang(akar, [0.05, 0.14, 0.05], '#c9382b', [0.12, 0.83, -0.58], { bentuk: 'silinder', sudut: 0.25, garis: false });

        // 2 Sofa Booth Ungu-Krem Kiri & Kanan menghadap meja (seat top y = 0.42, x = -0.96 & +0.96)
        for (const [sx, dir] of [[-0.96, -1], [0.96, 1]]) {
          pasang(akar, [0.46, 0.10, 0.88], '#6a3e85', [sx, 0.37, -0.35], { sudut: 0.06 }); // dudukan
          pasang(akar, [0.12, 0.66, 0.88], '#5b3275', [sx + dir * 0.20, 0.68, -0.35], { sudut: 0.06 }); // sandaran
          pasang(akar, [0.40, 0.32, 0.82], '#3f3247', [sx, 0.16, -0.35], { sudut: 0.02 }); // kaki sofa
        }

        // Meja makan latar belakang kiri & kanan + pot tanaman hias
        for (const mx of [-3.3, 3.3]) {
          terapkanPBR(pasang(akar, [1.15, 0.08, 0.80], '#ffffff', [mx, 0.72, -2.55], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
          pasang(akar, [0.12, 0.68, 0.12], '#3d3840', [mx, 0.34, -2.55], { bentuk: 'silinder', sudut: 0.2 });
          for (const dx of [-0.82, 0.82]) {
            pasang(akar, [0.42, 0.10, 0.74], '#6a3e85', [mx + dx, 0.37, -2.55], { sudut: 0.05 });
            pasang(akar, [0.36, 0.32, 0.68], '#3f3247', [mx + dx, 0.16, -2.55], { sudut: 0.02 });
          }
        }
        for (const px of [-4.9, 4.9]) {
          pasang(akar, [0.46, 0.42, 0.46], '#c98863', [px, 0.21, -3.9], { bentuk: 'silinder', sudut: 0.2 });
          terapkanSSS(pasang(akar, [0.76, 0.72, 0.76], '#4d874a', [px, 0.76, -3.9], { bentuk: 'bulat', sudut: 0.85 }), { warnaSSS: '#9bd462', intensitas: 0.22 });
        }

        // 3 Pengunjung latar di Solaria (duduk rapi di meja belakang!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 3101, peran: 'duduk', gender: 'cowok', ekspresi: 'senang' }, [-4.12, 0, -2.55], 90, { mode: 'duduk', yKursi: 0.42, fasa: 0.3 });
        tambahWargaKe(warga, akar, { seed: 3102, peran: 'duduk', gender: 'cewek', ekspresi: 'senang' }, [-2.48, 0, -2.55], -90, { mode: 'duduk', yKursi: 0.42, fasa: 1.2 });
        tambahWargaKe(warga, akar, { seed: 3103, peran: 'duduk', gender: 'cewek', ekspresi: 'tenang' }, [2.48, 0, -2.55], 90, { mode: 'duduk', yKursi: 0.42, fasa: 2.1 });
        gerakWarga(warga, 0);

        const bagian = { warga };
        _bagian.restoranSolaria = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.restoranSolaria;
        if (b) gerakWarga(b.warga, T);
      },
    },

    // ==================== 2. ARENA TIMEZONE (ARCADE NEON DI MAL) ====================
    arenaTimezone: {
      cahaya: ['arcade', 'malam'],
      kamera: { dari: [0.0, 1.72, 4.75], lihat: [0.0, 1.25, -1.2], fov: 48 },
      berdiri: [0, 0, 1.2],
      bangun: ({ akar, pasang, gambarDi }) => {
        // Lantai arcade gelap beraksen neon magenta & cyan + dinding indigo gelap
        pasang(akar, [15, 0.2, 13], '#1c1d30', [0, -0.1, -1.2], { sudut: 0, garis: false });
        pasangRefleksiLantai(akar, [14, 12], [0, 0.005, -1.2], { warna: '#2d2b52', opasitas: 0.26 });
        pasang(akar, [15, 4.8, 0.2], '#18192b', [0, 2.4, -5.8], { sudut: 0, garis: false });
        pasang(akar, [0.2, 4.8, 13], '#1b1d32', [-7.2, 2.4, -1.2], { sudut: 0, garis: false });
        pasang(akar, [0.2, 4.8, 13], '#1b1d32', [7.2, 2.4, -1.2], { sudut: 0, garis: false });
        pasang(akar, [15, 0.2, 13], '#141524', [0, 4.7, -1.2], { sudut: 0, garis: false });

        // Strip neon bercahaya di lantai & langit-langit
        const stripNeon = [];
        for (const [nx, col] of [[-2.6, '#38e8ff'], [2.6, '#ff4fc3']]) {
          stripNeon.push(pasang(akar, [0.08, 0.02, 10.5], col, [nx, 0.015, -1.0], { sudut: 0, sinar: true, garis: false }));
          stripNeon.push(pasang(akar, [0.10, 0.10, 10.5], col, [nx, 4.48, -1.0], { sudut: 0, sinar: true, garis: false }));
        }

        // Papan Marquee Neon Besar "TIMEZONE"
        pasang(akar, [5.4, 1.18, 0.18], '#2b1b59', [0, 3.62, -5.58], { sudut: 0.05 });
        gambarDi(akar, [5.22, 1.0], (c, w, h) => {
          const gr = c.createLinearGradient(0, 0, w, 0);
          gr.addColorStop(0, '#1f2366'); gr.addColorStop(0.5, '#591b7a'); gr.addColorStop(1, '#1f2366');
          c.fillStyle = gr; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#38f2ff'; c.lineWidth = 14; c.strokeRect(12, 12, w - 24, h - 24);
          c.fillStyle = '#ffe552'; c.font = '900 112px Arial'; c.textAlign = 'center';
          c.fillText('TIMEZONE', w / 2, h * 0.58);
          c.fillStyle = '#6cf7ff'; c.font = 'bold 36px Arial';
          c.fillText('PLAY  ·  WIN  ·  FUN', w / 2, h * 0.86);
        }, [0, 3.62, -5.47]);

        // ===== 3 MESIN CAPIT BONEKA (CLAW MACHINES) DI KIRI BELAKANG (z = -3.4) =====
        const warnaMesin = ['#ff5ca8', '#36c9ff', '#ffb838'];
        const warnaBoneka = ['#ffd6e0', '#fff0a6', '#b8f2e6', '#d8b4fe', '#fca5a5'];
        for (let i = 0; i < 3; i++) {
          const mx = -2.45 + i * 1.15;
          pasang(akar, [0.96, 0.88, 0.88], warnaMesin[i], [mx, 0.44, -3.55], { sudut: 0.04 }); // badan bawah
          pasang(akar, [0.96, 0.28, 0.88], warnaMesin[i], [mx, 2.08, -3.55], { sudut: 0.04 }); // topi atas
          pasang(akar, [0.84, 0.14, 0.05], '#fff5cc', [mx, 2.08, -3.09], { sudut: 0.05, sinar: true, garis: false }); // lampu marquee
          // 4 pilar sudut etalase kaca + isi boneka warna-warni!
          for (const [cx, cz] of [[-0.44, -0.40], [0.44, -0.40], [-0.44, 0.40], [0.44, 0.40]]) {
            pasang(akar, [0.07, 1.08, 0.07], '#eef4ff', [mx + cx, 1.42, -3.55 + cz], { sudut: 0 });
          }
          const kc = pasang(akar, [0.84, 1.04, 0.03], '#d8f4ff', [mx, 1.42, -3.14], { sudut: 0, garis: false, bayang: false });
          kc.material = bahanKacaRefraksi('#d8f4ff', 0.22);
          // Boneka-boneka lucu di dalam mesin capit
          for (let b = 0; b < 5; b++) {
            pasang(akar, [0.22, 0.22, 0.22], warnaBoneka[(b + i) % warnaBoneka.length], [mx - 0.25 + (b % 3) * 0.24, 1.00 + Math.floor(b / 3) * 0.18, -3.45 - (b % 2) * 0.20], { bentuk: 'bulat', sudut: 0.9, garis: false });
          }
          // Joystick & tombol merah
          pasang(akar, [0.04, 0.12, 0.04], '#222630', [mx - 0.15, 0.92, -3.05], { sudut: 0 });
          pasang(akar, [0.09, 0.09, 0.09], '#ff385c', [mx - 0.15, 1.00, -3.05], { bentuk: 'bulat', sudut: 0.9, garis: false });
        }

        // ===== 2 MESIN BASKET ARCADE DI KANAN BELAKANG (x = 1.65 & 2.75) =====
        for (const bx of [1.55, 2.75]) {
          pasang(akar, [1.02, 2.38, 1.15], '#23326b', [bx, 1.19, -3.65], { sudut: 0.04 });
          pasang(akar, [0.92, 0.56, 0.06], '#ffffff', [bx, 1.98, -3.06], { sudut: 0.02 }); // papan pantul
          pasang(akar, [0.36, 0.05, 0.36], '#ff5b24', [bx, 1.82, -2.86], { bentuk: 'silinder', sudut: 0.4, sinar: true, garis: false }); // ring basket menyala
          pasang(akar, [0.84, 0.22, 0.06], '#ff3c64', [bx, 2.32, -3.05], { sudut: 0.04, sinar: true, garis: false }); // skor LED
          // Bola basket oranye berjajar di rak
          for (const ox of [-0.26, 0, 0.26]) {
            pasang(akar, [0.20, 0.20, 0.20], '#e86a24', [bx + ox, 0.96, -3.00], { bentuk: 'bulat', sudut: 0.9 });
          }
        }

        // Pengunjung latar arcade (di tepi kiri/kanan mesin agar 100% bebas dari tengah kamera!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 3201, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [2.75, 0, -2.15], 175, { mode: 'ngobrol', fasa: 0.4 });
        tambahWargaKe(warga, akar, { seed: 3202, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [-3.55, 0, -2.15], 175, { mode: 'ngobrol', fasa: 1.2 });
        gerakWarga(warga, 0);

        const bagian = { stripNeon, warga };
        _bagian.arenaTimezone = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.arenaTimezone;
        if (!b) return;
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 3. PUNCAK BOGOR (PERKEBUNAN TEH & DEK PANDANG BERKABUT) ====================
    puncakBogor: {
      cahaya: ['pagi', 'sore'],
      kamera: { dari: [0.0, 1.68, 4.45], lihat: [0.0, 1.25, -1.2], fov: 48 },
      berdiri: [0, 0, 0.8],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Dek Pandang Kayu Puncak (y = 0) + Pagar Pembatas Kayu di z = -1.65 (pandangan luas ke kebun teh!)
        terapkanPBR(pasang(akar, [14, 0.24, 5.4], '#ffffff', [0, -0.12, 0.95], { sudut: 0, garis: false, peta: tex.kayu }), 'kayu', { normalScale: 0.52 });
        // Pagar pengaman kayu di tepi tebing (z = -1.65)
        pasang(akar, [13.6, 0.08, 0.10], '#6e4c34', [0, 0.98, -1.65], { sudut: 0.02 });
        pasang(akar, [13.6, 0.06, 0.08], '#7c583e', [0, 0.56, -1.65], { sudut: 0.02 });
        for (let px = -6.4; px <= 6.4; px += 1.6) {
          pasang(akar, [0.11, 1.06, 0.11], '#5e3f2a', [px, 0.52, -1.65], { sudut: 0.02 });
        }

        // Papan Spot Foto Ikonik "PUNCAK PASS · BOGOR" tepat di tengah latar 9:16!
        pasang(akar, [0.11, 2.75, 0.11], '#5e3f2a', [-0.95, 1.38, -1.62], { sudut: 0.02 });
        pasang(akar, [0.11, 2.75, 0.11], '#5e3f2a', [0.95, 1.38, -1.62], { sudut: 0.02 });
        pasang(akar, [2.14, 0.84, 0.10], '#4c3423', [0.0, 2.48, -1.62], { sudut: 0.04 });
        gambarDi(akar, [2.00, 0.72], (c, w, h) => {
          c.fillStyle = '#33593a'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#e5cf9c'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
          c.fillStyle = '#fff9eb'; c.font = 'bold 62px Georgia, serif'; c.textAlign = 'center';
          c.fillText('PUNCAK PASS', w / 2, h * 0.48);
          c.fillStyle = '#f2d999'; c.font = 'bold 34px Arial';
          c.fillText('BOGOR  ·  1.450 MDPL', w / 2, h * 0.80);
        }, [0.0, 2.48, -1.56]);

        // Hamparan Bukit Perkebunan Teh Hijau Zamrud Berundak + Gunung Berkabut di Kejauhan!
        const tehBukit = [
          [-6.5, -1.9, -7.2, 13.5, 4.2, 7.5, '#468245'],
          [5.8, -1.7, -8.5, 14.5, 4.6, 8.2, '#3d773f'],
          [0.0, -2.2, -13.5, 22.0, 6.2, 10.0, '#4f8c4d'],
          [-11.0, -0.4, -22.0, 22.0, 11.5, 14.0, '#5a8878'],
          [11.5, 0.2, -25.0, 24.0, 13.0, 15.0, '#629088'],
          [0.0, 1.4, -32.0, 30.0, 16.5, 16.0, '#789ea8'],
        ];
        for (const [bx, by, bz, bw, bh, bd, col] of tehBukit) {
          terapkanSSS(pasang(akar, [bw, bh, bd], col, [bx, by, bz], { bentuk: 'bulat', sudut: 0.92, garis: false }), { warnaSSS: '#a4d96c', intensitas: 0.16 });
        }
        // Barisan semak teh rapi di lereng depan
        for (let row = 0; row < 3; row++) {
          for (let tx = -7; tx <= 7; tx += 1.75) {
            terapkanSSS(pasang(akar, [1.55, 0.58, 1.15], row % 2 ? '#4c8e45' : '#3d7d3a', [tx, -0.35 - row * 0.42, -3.2 - row * 1.5], { bentuk: 'bulat', sudut: 0.88, garis: false }), { warnaSSS: '#a8dc6a', intensitas: 0.20 });
          }
        }

        // Pohon Cemara Dataran Tinggi (kanan & kiri lereng)
        const buatCemara = (cx, cy, cz, s = 1) => {
          pasang(akar, [0.24 * s, 1.6 * s, 0.24 * s], '#5c4132', [cx, cy + 0.8 * s, cz], { bentuk: 'silinder', sudut: 0.2 });
          for (let k = 0; k < 3; k++) {
            const g = new THREE.ConeGeometry((1.25 - k * 0.26) * s, 1.55 * s, 7);
            const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: k === 2 ? '#3e7346' : '#2f5e3a', roughness: 0.85 }));
            m.position.set(cx, cy + (1.75 + k * 0.88) * s, cz);
            m.castShadow = true;
            akar.add(m);
          }
        };
        buatCemara(-5.6, -0.4, -3.4, 1.25);
        buatCemara(-7.4, -0.8, -5.8, 1.45);
        buatCemara(5.4, -0.3, -3.1, 1.20);
        buatCemara(7.2, -0.7, -5.5, 1.38);

        // Bangku Kayu Pandang + Awan Kabut Lembut + Sinar Matahari Pagi Pegunungan
        terapkanPBR(pasang(akar, [1.95, 0.09, 0.44], '#ffffff', [2.6, 0.36, -0.65], { sudut: 0.02, peta: tex.kayu }), 'kayu', { normalScale: 0.45 });
        for (const kx of [1.85, 3.35]) pasang(akar, [0.10, 0.34, 0.36], '#4a372a', [kx, 0.17, -0.65], { sudut: 0 });
        const kabut = [];
        for (const [kx, ky, kz, ks] of [[-5.5, 2.2, -12.0, 4.2], [4.8, 2.8, -14.5, 4.8], [0.5, 1.8, -10.5, 3.6]]) {
          const m = pasang(akar, [ks, ks * 0.32, ks * 0.45], '#ffffff', [kx, ky, kz], { bentuk: 'bulat', sudut: 0.95, garis: false, bayang: false });
          m.material = new THREE.MeshBasicMaterial({ color: '#f3f8fc', transparent: true, opacity: 0.42, depthWrite: false });
          kabut.push({ mesh: m, x0: kx, kec: 0.14 + Math.abs(kx) * 0.01 });
        }
        const sinar = [
          pasangSinarVolumetrik(akar, [-1.5, 5.2, -2.5], { lebar: 5.5, tinggi: 11.5, warna: '#fff0c7', opasitas: 0.16, miringZ: -0.28, miringX: 0.14 }),
        ];

        const bagian = { kabut, sinar };
        _bagian.puncakBogor = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.puncakBogor;
        if (!b) return;
        for (const k of b.kabut) k.mesh.position.x = k.x0 + Math.sin(T * k.kec) * 1.4;
        gerakSinarVolumetrik(b.sinar, T);
      },
    },

    // ==================== 4. GEREJA CIBINONG (ANTAR KE GEREJA & OBROLAN KEYAKINAN) ====================
    gerejaCibinong: {
      cahaya: ['pagi', 'siang', 'sore'],
      kamera: { dari: [0.0, 1.95, 6.45], lihat: [0.0, 1.75, -2.4], fov: 48 },
      berdiri: [0, 0, 1.5],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Pelataran Halaman Gereja (batu blok krem hangat + rumput taman kiri-kanan + jalan depan)
        terapkanPBR(pasang(akar, [18, 0.22, 11.5], '#ffffff', [0, -0.11, -1.0], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.52 });
        terapkanPBR(pasang(akar, [14, 0.22, 12], '#669952', [-14.0, -0.12, -2.0], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.5 });
        terapkanPBR(pasang(akar, [14, 0.22, 12], '#669952', [14.0, -0.12, -2.0], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.5 });
        terapkanPBR(pasang(akar, [46, 0.20, 8.0], '#ffffff', [0, -0.13, 8.2], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.72 });
        pasangKanstin(akar, pasang, tex, 0, 4.35, 28, false);

        // ===== BANGUNAN UTAMA GEREJA CIBINONG (z = -6.8) =====
        // Tangga batu masuk 3 undakan lebar menuju pintu kayu gereja
        pasang(akar, [4.8, 0.14, 1.65], '#e5ddd0', [0, 0.07, -3.55], { sudut: 0 });
        pasang(akar, [4.3, 0.14, 1.15], '#ebe4d8', [0, 0.21, -3.80], { sudut: 0 });
        pasang(akar, [3.8, 0.14, 0.70], '#f0eae0', [0, 0.35, -4.05], { sudut: 0 });

        // Badan gedung gereja (krem hangat + fondasi batu alam)
        terapkanPBR(pasang(akar, [10.4, 5.2, 5.6], '#f7f1e6', [0, 2.6, -7.1], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.40 });
        terapkanPBR(pasang(akar, [10.6, 0.85, 5.8], '#d4cbbd', [0, 0.42, -7.1], { sudut: 0, peta: tex.trotoar }), 'trotoar', { normalScale: 0.55 });

        // Atap Pelana Gereja Tinggi Anggun (prisma segitiga genteng gelap-terakota)
        const buatSegitiga = (lebar, tinggi, dalam, warna, [x, y, z]) => {
          const shp = new THREE.Shape();
          shp.moveTo(-lebar / 2, 0); shp.lineTo(lebar / 2, 0); shp.lineTo(0, tinggi); shp.closePath();
          const geo = new THREE.ExtrudeGeometry(shp, { depth: dalam, bevelEnabled: false });
          geo.translate(0, 0, -dalam / 2);
          const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: warna, roughness: 0.72 }));
          m.position.set(x, y, z);
          m.castShadow = true; m.receiveShadow = true;
          akar.add(m);
          return m;
        };
        buatSegitiga(11.4, 3.1, 6.2, '#6b473a', [0, 5.15, -7.1]);
        buatSegitiga(10.0, 2.65, 0.16, '#f7f1e6', [0, 5.22, -4.24]); // fasad segitiga depan krem

        // Menara Lonceng & SALIB EMAS BERSINAR HANGAT di puncak fasad depan!
        terapkanPBR(pasang(akar, [1.85, 2.35, 1.85], '#f5efe4', [0, 7.65, -4.95], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.35 });
        const menaraAtap = new THREE.Mesh(new THREE.ConeGeometry(1.48, 2.25, 4), new THREE.MeshStandardMaterial({ color: '#5c3c31', roughness: 0.68 }));
        menaraAtap.rotation.y = Math.PI / 4;
        menaraAtap.position.set(0, 9.95, -4.95);
        akar.add(menaraAtap);

        // Salib puncak menara lonceng (hanya untuk siluet langit tinggi)
        pasang(akar, [0.16, 1.35, 0.16], '#f2cc6e', [0, 11.45, -4.95], { sudut: 0.02, sinar: true });
        pasang(akar, [0.82, 0.16, 0.16], '#f2cc6e', [0, 11.72, -4.95], { sudut: 0.02, sinar: true });

        // SATU Salib Emas konsisten & utuh (tanpa salib ganda / tiang terpotong!) tepat di atas pintu gereja (y = 3.38)
        pasang(akar, [0.11, 0.84, 0.08], '#f5cf6e', [0, 3.38, -3.50], { sudut: 0.02, sinar: true });
        pasang(akar, [0.54, 0.11, 0.08], '#f5cf6e', [0, 3.55, -3.50], { sudut: 0.02, sinar: true });

        // Pintu Kayu Ganda Gereja + Bingkai Batu & Kanopi Portico
        terapkanPBR(pasang(akar, [2.45, 2.75, 0.22], '#5e3c28', [0, 1.78, -4.28], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.48 });
        pasang(akar, [0.06, 2.68, 0.25], '#3d2416', [0, 1.78, -4.26], { sudut: 0 }); // garis tengah pintu ganda
        for (const hx of [-0.18, 0.18]) pasang(akar, [0.05, 0.36, 0.06], '#e6c36e', [hx, 1.62, -4.14], { sudut: 0.1 });
        // 2 Pilar portico kiri-kanan pintu
        for (const px of [-1.72, 1.72]) {
          terapkanPBR(pasang(akar, [0.34, 3.85, 0.34], '#efe8dc', [px, 2.15, -3.85], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.35 });
        }
        pasang(akar, [4.0, 0.30, 1.05], '#e6dccb', [0, 4.08, -3.98], { sudut: 0.02 });

        // Jendela Kaca Patri Warna-Warni Lembut di kiri & kanan pintu (biru langit, emas, mawar hangat!)
        for (const jx of [-3.35, 3.35]) {
          pasang(akar, [1.38, 2.48, 0.16], '#d8cebe', [jx, 2.45, -4.28], { sudut: 0 });
          pasang(akar, [1.14, 0.72, 0.06], '#88c5ed', [jx, 3.22, -4.22], { sudut: 0, sinar: true, garis: false });
          pasang(akar, [1.14, 0.74, 0.06], '#f7d98b', [jx, 2.45, -4.22], { sudut: 0, sinar: true, garis: false });
          pasang(akar, [1.14, 0.72, 0.06], '#e8a2b2', [jx, 1.68, -4.22], { sudut: 0, sinar: true, garis: false });
          pasang(akar, [0.06, 2.32, 0.09], '#4a3d35', [jx, 2.45, -4.18], { sudut: 0, garis: false });
        }

        // Papan Nama Halaman Gereja
        pasang(akar, [0.10, 1.65, 0.10], '#5c4b40', [-3.35, 0.82, 0.85], { sudut: 0 });
        pasang(akar, [2.25, 0.72, 0.10], '#5c4b40', [-3.35, 1.62, 0.85], { sudut: 0.03 });
        gambarDi(akar, [2.12, 0.62], (c, w, h) => {
          c.fillStyle = '#fff9f0'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#c49d56'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
          c.fillStyle = '#3d312a'; c.font = 'bold 46px Georgia, serif'; c.textAlign = 'center';
          c.fillText('GEREJA CIBINONG', w / 2, h * 0.46);
          c.fillStyle = '#8c6936'; c.font = 'bold 28px Arial';
          c.fillText('IBADAH MINGGU · 08.00 WIB', w / 2, h * 0.78);
        }, [-3.35, 1.62, 0.91]);

        // ===== BANGKU KAYU TEDUH DI SISI SAMPING HALAMAN GEREJA (x = 3.45 -> JALUR TENGAH 100% BEBAS TEMBUS!) =====
        terapkanPBR(pasang(akar, [1.88, 0.08, 0.44], '#ffffff', [3.45, 0.36, -0.35], { sudut: 0.02, peta: tex.kayu }), 'kayu', { normalScale: 0.45 });
        terapkanPBR(pasang(akar, [1.88, 0.34, 0.08], '#ffffff', [3.45, 0.66, -0.57], { sudut: 0.02, peta: tex.kayu }), 'kayu', { normalScale: 0.45 });
        for (const bx of [2.71, 4.19]) pasang(akar, [0.10, 0.34, 0.38], '#3b3f48', [bx, 0.17, -0.35], { sudut: 0 });

        // Pohon peneduh kiri-kanan + semak bunga putih-pink + motor parkir
        pasangPohonRimbun(akar, kelompok, pasang, -5.8, -1.6, 1.25, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, 5.8, -1.5, 1.20, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, -6.4, 2.2, 1.05, 'teduh');
        pasangKendaraan2(akar, 4.9, 2.4, -0.7, 'motorVespa', '#4f7a94');
        pasangMobilKota(akar, kelompok, pasang, -7.8, 6.2, 1.57, '#e6e3dc', 'sedanModern');

        const sinar = [
          pasangSinarVolumetrik(akar, [-1.2, 6.4, -2.5], { lebar: 5.5, tinggi: 12.5, warna: '#fff2cc', opasitas: 0.17, miringZ: -0.25, miringX: 0.12 }),
        ];

        // 3 Jemaat berjalan tenang di tepi halaman (jauh dari bangku tengah & pintu utama!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 3301, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [-4.6, 0, -2.35], 90, { mode: 'jalan', sumbu: 'x', awal: -4.6, batasA: -6.2, batasB: -2.6, kec: 0.72, fasa: 0.3 });
        tambahWargaKe(warga, akar, { seed: 3302, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [4.4, 0, -2.45], -90, { mode: 'jalan', sumbu: 'x', awal: 4.4, batasA: 6.0, batasB: 2.6, kec: -0.70, fasa: 1.5 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.gerejaCibinong = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.gerejaCibinong;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 5. KAMAR CINDY MALAM HARI (UNTUK SPLIT-SCREEN VIDEO CALL!) ====================
    kamarCindy: {
      cahaya: ['kamarMalam', 'kamarPagi'],
      kamera: { dari: [0.0, 1.32, 2.05], lihat: [0.0, 1.04, -0.55], fov: 44 },
      berdiri: [0, 0, -0.55],
      bangun: ({ THREE, akar, pasang, kelompok, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Kamar tidur pastel krem-blush hangat Cindy
        terapkanPBR(pasang(akar, [6.2, 0.2, 6.2], '#e8d8c5', [0, -0.1, -0.8], { sudut: 0, garis: false, peta: tex.kayu }), 'kayu', { normalScale: 0.38 });
        terapkanPBR(pasang(akar, [6.2, 3.6, 0.2], '#f7e6df', [0, 1.8, -2.4], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.28 });
        terapkanPBR(pasang(akar, [0.2, 3.6, 6.2], '#f2dfd6', [-3.0, 1.8, -0.8], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.28 });
        terapkanPBR(pasang(akar, [0.2, 3.6, 6.2], '#f2dfd6', [3.0, 1.8, -0.8], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.28 });

        // Tempat tidur pastel sage-putih (tepi tempat tidur tempat Cindy duduk video call di z = -0.55, tinggi y = 0.48!)
        terapkanPBR(pasang(akar, [2.15, 0.36, 1.85], '#ffffff', [0, 0.18, -1.32], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
        pasang(akar, [2.05, 0.16, 1.78], '#fff7f2', [0, 0.40, -1.30], { sudut: 0.08 }); // kasur lembut (top y = 0.48!)
        pasang(akar, [2.08, 0.10, 1.12], '#9ec4b0', [0, 0.46, -1.62], { sudut: 0.08 }); // selimut pastel sage
        pasang(akar, [0.68, 0.18, 0.38], '#fff2e8', [-0.45, 0.56, -1.96], { sudut: 0.14 }); // bantal 1
        pasang(akar, [0.68, 0.18, 0.38], '#f7d5dc', [0.45, 0.56, -1.96], { sudut: 0.14 }); // bantal 2
        // Headboard kayu + boneka kecil lucu di sudut kasur
        terapkanPBR(pasang(akar, [2.20, 0.95, 0.10], '#ffffff', [0, 0.85, -2.22], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.38 });
        pasang(akar, [0.22, 0.26, 0.20], '#e0b088', [0.76, 0.62, -1.78], { bentuk: 'bulat', sudut: 0.85 });

        // Nakas & Lampu Tidur Hangat Menyala di sebelah kiri
        terapkanPBR(pasang(akar, [0.58, 0.54, 0.48], '#ffffff', [-1.42, 0.27, -1.88], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
        pasang(akar, [0.10, 0.20, 0.10], '#d4b378', [-1.42, 0.64, -1.88], { bentuk: 'prisma', sudut: 0.2 });
        pasang(akar, [0.34, 0.26, 0.34], '#ffe8b8', [-1.42, 0.86, -1.88], { bentuk: 'prisma', sudut: 0.25, sinar: true });

        // Salib Kayu Hangat Kecil + Bingkai Foto Pastel di Dinding Belakang (simbol hangat keyakinan Cindy!)
        pasang(akar, [0.06, 0.48, 0.05], '#a8794f', [0.0, 1.88, -2.28], { sudut: 0.01 });
        pasang(akar, [0.30, 0.06, 0.05], '#a8794f', [0.0, 1.98, -2.28], { sudut: 0.01 });
        // Jendela malam berbingkai tirai krem di sebelah kanan
        pasang(akar, [1.18, 1.32, 0.08], '#182542', [1.55, 1.68, -2.28], { sudut: 0 });
        pasang(akar, [0.08, 0.08, 0.06], '#fff4c2', [1.85, 2.02, -2.22], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false }); // bulan malam
        pasang(akar, [0.32, 1.52, 0.12], '#f5dfd5', [0.95, 1.66, -2.22], { sudut: 0.04 }); // tirai kiri
        pasang(akar, [0.32, 1.52, 0.12], '#f5dfd5', [2.15, 1.66, -2.22], { sudut: 0.04 }); // tirai kanan

        // Pohon Natal mini bercahaya hangat di kanan kasur (tersembunyi default, aktif di penutup Natal Part 04!)
        const pohonNatal = kelompok();
        pohonNatal.position.set(1.02, 0, -1.35);
        akar.add(pohonNatal);
        pasang(pohonNatal, [0.32, 0.24, 0.32], '#7a4b32', [0, 0.12, 0], { bentuk: 'prisma', sudut: 0.2 });
        pasang(pohonNatal, [0.11, 0.32, 0.11], '#5c3824', [0, 0.34, 0], { bentuk: 'prisma', sudut: 0.2 });
        // 4 tingkat kerucut cemara hijau dengan THREE.ConeGeometry!
        for (const [r, h, y, col] of [
          [0.44, 0.44, 0.64, '#215438'],
          [0.36, 0.40, 0.94, '#286643'],
          [0.27, 0.36, 1.20, '#30784f'],
          [0.18, 0.30, 1.43, '#398a5b'],
        ]) {
          const cone = new THREE.Mesh(
            new THREE.ConeGeometry(r, h, 10),
            new THREE.MeshToonMaterial({ color: col })
          );
          cone.position.set(0, y, 0);
          pohonNatal.add(cone);
        }
        // Bintang emas bercahaya di puncak
        pasang(pohonNatal, [0.15, 0.15, 0.07], '#ffe47a', [0, 1.64, 0], { bentuk: 'bulat', sudut: 0.8, sinar: true, garis: false });
        // Lampu-lampu & bola ornamen Natal menyala lembut
        for (const [ox, oy, oz, col] of [
          [-0.22, 0.58, 0.24, '#e6495c'], [0.22, 0.62, 0.24, '#ffd966'], [0.02, 0.66, 0.34, '#fff0b3'],
          [-0.18, 0.90, 0.20, '#ffd966'], [0.17, 0.92, 0.19, '#e6495c'], [-0.02, 0.98, 0.26, '#fff0b3'],
          [-0.12, 1.18, 0.15, '#e6495c'], [0.11, 1.20, 0.14, '#ffd966'], [0.0, 1.38, 0.12, '#fff0b3'],
        ]) {
          pasang(pohonNatal, [0.062, 0.062, 0.062], col, [ox, oy, oz], { bentuk: 'bulat', sudut: 0.95, sinar: true, garis: false });
        }
        // Kotak kado Natal kecil di bawah pohon
        pasang(pohonNatal, [0.24, 0.20, 0.24], '#d9534f', [-0.26, 0.10, 0.26], { sudut: 0.03 });
        pasang(pohonNatal, [0.05, 0.21, 0.25], '#ffd966', [-0.26, 0.10, 0.26], { sudut: 0, garis: false });
        pasang(pohonNatal, [0.20, 0.16, 0.20], '#4a8f7a', [0.22, 0.08, 0.28], { sudut: 0.03 });
        pasang(pohonNatal, [0.04, 0.17, 0.21], '#fff2cc', [0.22, 0.08, 0.28], { sudut: 0, garis: false });
        pohonNatal.visible = false;

        return { pohonNatal };
      },
    },

    // ==================== 6. BANDARA JAKARTA — TERMINAL 3 SOEKARNO-HATTA (CGK) [SIAP UNTUK PART 04+] ====================
    bandaraJakarta: {
      cahaya: ['sore', 'pagi', 'siang'],
      kamera: { dari: [0.0, 1.72, 4.95], lihat: [0.0, 1.32, -1.8], fov: 49 },
      berdiri: [0, 0, 1.0],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai Terrazzo Mengilap Terminal 3 CGK + Jalur Guiding Block Kuning Bandara + Plafon Kisi Kayu Hangat
        terapkanPBR(pasang(akar, [24, 0.2, 16], '#efeae2', [0, -0.1, -1.5], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.26, roughness: 0.28 });
        pasangRefleksiLantai(akar, [22, 14], [0, 0.005, -1.5], { warna: '#dde7f2', opasitas: 0.24 });
        // Jalur pemandu lantai terminal
        pasang(akar, [0.34, 0.015, 11.0], '#e0bc4b', [0.0, 0.008, -0.2], { sudut: 0, garis: false });
        // Plafon tinggi + kisi-kisi kayu hangat khas Terminal 3 Soekarno-Hatta Jakarta + lampu downlight
        pasang(akar, [24, 0.24, 16], '#f5f2ec', [0, 5.75, -1.5], { sudut: 0, garis: false });
        for (let wx = -8.0; wx <= 8.0; wx += 1.6) {
          terapkanPBR(pasang(akar, [0.22, 0.26, 14.5], '#ffffff', [wx, 5.52, -1.5], { sudut: 0, garis: false, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
          pasang(akar, [0.24, 0.06, 0.24], '#fff6d6', [wx + 0.8, 5.60, -1.8], { bentuk: 'silinder', sudut: 0.3, sinar: true, garis: false });
        }

        // ===== DINDING KACA CURTAIN-WALL BERBINGKAI BAJA (z = -6.3) — JELAS MEMISAHKAN DALAM & LUAR! =====
        pasang(akar, [24, 0.72, 0.34], '#d6d0c7', [0, 0.36, -6.32], { sudut: 0 }); // dinding parapet granit bawah kaca
        const kc = pasang(akar, [22, 4.9, 0.05], '#bfe0f5', [0, 3.15, -6.35], { sudut: 0, garis: false, bayang: false });
        kc.material = bahanKacaRefraksi('#bfe0f5', 0.26);
        // Rangka mullion baja vertikal & horizontal jendela terminal
        for (let mx = -9.6; mx <= 9.6; mx += 1.6) {
          pasang(akar, [0.10, 5.05, 0.14], '#39424f', [mx, 3.20, -6.28], { sudut: 0 });
        }
        for (const my of [2.15, 3.65, 5.10]) {
          pasang(akar, [22, 0.10, 0.14], '#39424f', [0, my, -6.28], { sudut: 0 });
        }
        for (const bx of [-6.4, -3.2, 3.2, 6.4]) {
          pasang(akar, [0.36, 5.8, 0.36], '#cfd6e0', [bx, 2.85, -6.05], { sudut: 0 });
        }

        // ===== APRON LUAR + PESAWAT TERBANG MENAPAK TANAH (BERODA + GARBARATA + MENARA ATC!) =====
        terapkanPBR(pasang(akar, [50, 0.2, 26], '#ffffff', [0, -0.18, -19.5], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.7 });
        pasang(akar, [14, 0.02, 0.18], '#f2c94c', [0, -0.06, -11.5], { sudut: 0, garis: false }); // garis parkir kuning apron
        pasang(akar, [0.18, 0.02, 10], '#f2c94c', [-1.8, -0.06, -15.5], { sudut: 0, garis: false });
        // Menara ATC bandara di kejauhan kiri
        pasang(akar, [1.5, 11.5, 1.5], '#dce2ea', [-9.5, 5.75, -24.0], { sudut: 0.02 });
        pasang(akar, [3.1, 1.4, 3.1], '#2e4159', [-9.5, 11.9, -24.0], { sudut: 0.04 });
        pasang(akar, [3.5, 0.35, 3.5], '#edf2f7', [-9.5, 12.75, -24.0], { sudut: 0.04 });

        // Pesawat Komersial 3D MENAPAK LANDASAN DENGAN RODA PENDARATAN (TIDAK MELAYANG!)
        const psw = kelompok();
        psw.position.set(1.2, 0, -16.8);
        psw.rotation.y = 0.18;
        akar.add(psw);
        const badanPsw = new THREE.Mesh(new THREE.CapsuleGeometry(0.95, 9.6, 8, 14), new THREE.MeshStandardMaterial({ color: '#f7f9fc', roughness: 0.35 }));
        badanPsw.rotation.z = Math.PI / 2;
        badanPsw.position.y = 1.95;
        psw.add(badanPsw);
        // Garis biru-cyan maskapai di badan pesawat
        pasang(psw, [9.2, 0.24, 1.94], '#1b6aa8', [0.1, 1.85, 0], { sudut: 0.02, garis: false });
        // Kokpit & jendela kabin kecil
        pasang(psw, [0.85, 0.42, 1.38], '#223142', [4.65, 2.22, 0], { sudut: 0.12, garis: false });
        pasang(psw, [2.5, 0.16, 10.6], '#e4ebf5', [0.2, 1.62, 0], { sudut: 0.04 }); // sayap utama
        pasang(psw, [1.85, 2.55, 0.20], '#16528e', [-4.9, 3.45, 0], { sudut: 0.08 }); // ekor biru
        pasang(psw, [0.95, 0.14, 3.8], '#dfe7f2', [-5.1, 2.22, 0], { sudut: 0.04 }); // sayap ekor
        for (const mz of [-2.3, 2.3]) {
          pasang(psw, [1.45, 0.66, 0.66], '#cfd8e6', [0.65, 1.18, mz], { bentuk: 'silinder', sudut: 0.3 });
        }
        // Roda pendaratan depan & utama MENAPAK PENUH di aspal y = 0!
        for (const [gx, gz] of [[3.5, 0], [-0.4, -1.15], [-0.4, 1.15]]) {
          pasang(psw, [0.16, 1.25, 0.16], '#4d5563', [gx, 0.72, gz], { bentuk: 'silinder', sudut: 0.15 });
          pasang(psw, [0.46, 0.46, 0.24], '#22262e', [gx, 0.23, gz], { bentuk: 'silinder', sudut: 0.35 });
        }
        // Garbarata (Jetbridge) menghubungkan gedung terminal ke pintu depan pesawat!
        pasang(akar, [1.55, 1.75, 8.8], '#dfe4ec', [3.25, 2.15, -10.8], { sudut: 0.02 });
        pasang(akar, [0.42, 2.25, 0.42], '#4b5563', [3.25, 1.12, -13.6], { bentuk: 'silinder', sudut: 0.15 });

        // ===== INTERIOR RAMAI & NYATA TERMINAL 3 CGK (TERLIHAT JELAS DI FRAME 9:16!) =====
        // 1. Konter Boarding Gate B4 di kiri tengah (x = -1.35, z = -3.45) + Layar monitor + Petugas!
        terapkanPBR(pasang(akar, [1.75, 1.05, 0.76], '#f5f2eb', [-1.45, 0.52, -3.45], { sudut: 0.03, peta: tex.plesterKrem }), 'plester', { normalScale: 0.3 });
        pasang(akar, [1.82, 0.08, 0.82], '#2c3d59', [-1.45, 1.08, -3.45], { sudut: 0.02 });
        pasang(akar, [0.42, 0.32, 0.06], '#1f2937', [-1.45, 1.28, -3.42], { sudut: 0.02 }); // monitor boarding
        pasang(akar, [0.36, 0.24, 0.03], '#4ec3ff', [-1.45, 1.28, -3.38], { sudut: 0, sinar: true, garis: false });
        // Papan tegak Gate B4 di belakang konter
        pasang(akar, [1.55, 2.25, 0.14], '#1a2f52', [-1.55, 1.12, -4.35], { sudut: 0.04 });
        gambarDi(akar, [1.40, 0.85], (c, w, h) => {
          c.fillStyle = '#132747'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#f5c542'; c.font = 'bold 72px Arial'; c.textAlign = 'center';
          c.fillText('GATE B4', w / 2, h * 0.48);
          c.fillStyle = '#ffffff'; c.font = 'bold 40px Arial';
          c.fillText('MANADO · GA 606', w / 2, h * 0.82);
        }, [-1.55, 1.72, -4.26]);

        // 2. Layar Jadwal Penerbangan FIDS (Kanan Tengah x = +1.55, z = -3.85) — terlihat jelas di 9:16!
        pasang(akar, [0.22, 1.15, 0.22], '#333b4a', [1.55, 0.58, -3.85], { sudut: 0.02 });
        pasang(akar, [1.28, 1.55, 0.12], '#182236', [1.55, 1.72, -3.85], { sudut: 0.04 });
        gambarDi(akar, [1.18, 1.42], (c, w, h) => {
          c.fillStyle = '#0e1726'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#f5c542'; c.fillRect(0, 0, w, 44);
          c.fillStyle = '#111827'; c.font = 'bold 28px Arial'; c.textAlign = 'center';
          c.fillText('KEBERANGKATAN · CGK T3', w / 2, 32);
          const rows = [
            ['MDC  MANADO', 'B4', '#4ade80', 'BOARDING'],
            ['SUB  SURABAYA', 'B2', '#facc15', 'ON TIME'],
            ['DPS  DENPASAR', 'B6', '#facc15', 'ON TIME'],
            ['UPG  MAKASSAR', 'B5', '#93c5fd', '17:45'],
          ];
          rows.forEach(([dst, gt, col, st], idx) => {
            const ry = 90 + idx * 62;
            c.fillStyle = '#ffffff'; c.font = 'bold 24px Arial'; c.textAlign = 'left'; c.fillText(dst, 18, ry);
            c.fillStyle = col; c.textAlign = 'right'; c.fillText(`${gt} · ${st}`, w - 18, ry);
          });
        }, [1.55, 1.72, -3.77]);

        // 3. Deretan Kursi Tunggu Bandara & Tanaman Tropis di sisi kiri & kanan (masuk pinggir frame 9:16!)
        for (let k = 0; k < 3; k++) {
          pasang(akar, [0.58, 0.08, 0.48], '#2d456b', [1.55 + k * 0.64, 0.42, -1.65], { sudut: 0.04 });
          pasang(akar, [0.58, 0.46, 0.08], '#2d456b', [1.55 + k * 0.64, 0.68, -1.88], { sudut: 0.04 });
          pasang(akar, [0.06, 0.40, 0.40], '#8b95a5', [1.55 + k * 0.64, 0.20, -1.65], { sudut: 0 });
        }
        for (const [tx, tz] of [[-2.65, -2.15], [2.85, -3.45]]) {
          pasang(akar, [0.72, 0.54, 0.72], '#e8dfd4', [tx, 0.27, tz], { sudut: 0.05 });
          terapkanSSS(pasang(akar, [0.96, 1.05, 0.96], '#427d46', [tx, 0.98, tz], { bentuk: 'bulat', sudut: 0.85 }), { warnaSSS: '#9bd462', intensitas: 0.22 });
        }
        // Troli koper bandara di tepi kiri depan
        pasang(akar, [0.56, 0.05, 0.76], '#94a3b8', [-1.85, 0.16, -0.45], { sudut: 0.02 });
        pasang(akar, [0.04, 0.86, 0.04], '#64748b', [-2.10, 0.58, -0.80], { sudut: 0 });
        pasang(akar, [0.04, 0.86, 0.04], '#64748b', [-1.60, 0.58, -0.80], { sudut: 0 });
        pasang(akar, [0.54, 0.05, 0.05], '#1e293b', [-1.85, 0.98, -0.80], { sudut: 0.03 });
        pasang(akar, [0.38, 0.52, 0.24], '#3b5998', [-1.85, 0.44, -0.45], { sudut: 0.06 }); // koper penumpang di troli

        // 4. Papan Gantung Atas "BANDARA JAKARTA (CGK) · T3 | KEBERANGKATAN MANADO (MDC)"
        for (const gx of [-1.25, 1.25]) pasang(akar, [0.06, 1.5, 0.06], '#626d7d', [gx, 4.92, -2.2], { sudut: 0, garis: false });
        pasang(akar, [3.56, 1.14, 0.14], '#172338', [0, 3.82, -2.2], { sudut: 0.04 });
        gambarDi(akar, [3.42, 1.00], (c, w, h) => {
          c.fillStyle = '#132036'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#f5c542'; c.fillRect(0, 0, w, 16);
          c.fillStyle = '#f5c542'; c.font = 'bold 38px Arial'; c.textAlign = 'center';
          c.fillText('✈  BANDARA JAKARTA (CGK) · T3', w / 2, 70);
          c.fillStyle = '#ffffff'; c.font = 'bold 54px Arial';
          c.fillText('TUJUAN: MANADO (MDC)', w / 2, 140);
          c.fillStyle = '#6cf0a2'; c.font = 'bold 34px Arial';
          c.fillText('GATE B4  ·  ● BOARDING', w / 2, 194);
        }, [0, 3.82, -2.11]);

        // Koper Roda Pastel Cindy (animatable via dunia.koperCindy!)
        const koperCindy = kelompok();
        koperCindy.position.set(0.45, 0, 1.05);
        akar.add(koperCindy);
        pasang(koperCindy, [0.42, 0.62, 0.24], '#e89ba8', [0, 0.36, 0], { sudut: 0.08 });
        pasang(koperCindy, [0.38, 0.04, 0.26], '#d17b8a', [0, 0.44, 0], { sudut: 0.04, garis: false });
        pasang(koperCindy, [0.38, 0.04, 0.26], '#d17b8a', [0, 0.28, 0], { sudut: 0.04, garis: false });
        for (const wx of [-0.14, 0.14]) pasang(koperCindy, [0.07, 0.07, 0.07], '#262a33', [wx, 0.04, 0], { bentuk: 'silinder', sudut: 0.3 });
        for (const tx of [-0.10, 0.10]) pasang(koperCindy, [0.025, 0.44, 0.025], '#c2cad6', [tx, 0.88, 0], { sudut: 0 });
        pasang(koperCindy, [0.24, 0.05, 0.04], '#2c313b', [0, 1.10, 0], { sudut: 0.04 });

        const sinar = [
          pasangSinarVolumetrik(akar, [1.2, 4.6, -4.5], { lebar: 6.0, tinggi: 10.5, warna: '#ffd4a3', opasitas: 0.16, miringZ: 0.22, miringX: -0.15 }),
        ];

        // Petugas Gate B4 + Penumpang Duduk & Penumpang Melintas (membuat bandara hidup & nyata!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 3403, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [-1.45, 0, -3.95], 12, { mode: 'penjual', fasa: 0.2 });
        tambahWargaKe(warga, akar, { seed: 3404, peran: 'duduk', gender: 'cowok', bawaan: 'hp', ekspresi: 'tenang' }, [1.55, 0, -1.55], 0, { mode: 'duduk', yKursi: 0.44, lihatHP: true, fasa: 0.8 });
        tambahWargaKe(warga, akar, { seed: 3405, peran: 'duduk', gender: 'cewek', ekspresi: 'senang' }, [2.19, 0, -1.55], -10, { mode: 'duduk', yKursi: 0.44, fasa: 1.9 });
        tambahWargaKe(warga, akar, { seed: 3401, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [-4.6, 0, -4.95], 90, { mode: 'jalan', sumbu: 'x', awal: -4.6, batasA: -8.5, batasB: 8.5, kec: 1.05, fasa: 0.2 });
        tambahWargaKe(warga, akar, { seed: 3402, peran: 'umum', gender: 'cewek', ekspresi: 'tenang' }, [5.2, 0, -5.25], -90, { mode: 'jalan', sumbu: 'x', awal: 5.2, batasA: 8.5, batasB: -8.5, kec: -1.0, fasa: 1.4 });
        gerakWarga(warga, 0);

        const bagian = { koperCindy, sinar, warga };
        _bagian.bandaraJakarta = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.bandaraJakarta;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 7. BANDARA MANADO — SAM RATULANGI (MDC) [DISIAPKAN UNTUK PART SELANJUTNYA!] ====================
    bandaraManado: {
      cahaya: ['siang', 'pagi', 'sore'],
      kamera: { dari: [0.0, 1.72, 4.95], lihat: [0.0, 1.32, -1.8], fov: 49 },
      berdiri: [0, 0, 1.0],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        terapkanPBR(pasang(akar, [22, 0.2, 16], '#eceae3', [0, -0.1, -1.5], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.28, roughness: 0.30 });
        pasangRefleksiLantai(akar, [20, 14], [0, 0.005, -1.5], { warna: '#d4ebf2', opasitas: 0.24 });
        pasang(akar, [22, 0.25, 16], '#f2f6f8', [0, 5.65, -1.5], { sudut: 0, garis: false });
        for (let bx = -8; bx <= 8; bx += 4) {
          pasang(akar, [0.34, 5.8, 0.34], '#c8d6df', [bx, 2.8, -6.05], { sudut: 0 });
          pasang(akar, [0.24, 0.32, 14], '#d6e3eb', [bx, 5.45, -1.5], { sudut: 0, garis: false });
        }

        // Dinding Kaca Berbingkai Baja + Parapet Granit
        pasang(akar, [22, 0.72, 0.34], '#cfd8dc', [0, 0.36, -6.32], { sudut: 0 });
        const kc = pasang(akar, [20, 4.9, 0.05], '#c9ecfa', [0, 3.15, -6.35], { sudut: 0, garis: false, bayang: false });
        kc.material = bahanKacaRefraksi('#c9ecfa', 0.26);
        for (let mx = -8.0; mx <= 8.0; mx += 1.6) pasang(akar, [0.10, 5.05, 0.14], '#37474f', [mx, 3.20, -6.28], { sudut: 0 });
        for (const my of [2.15, 3.65, 5.10]) pasang(akar, [20, 0.10, 0.14], '#37474f', [0, my, -6.28], { sudut: 0 });

        // Apron & Pesawat Menapak Roda di Luar Bandara Sam Ratulangi Manado
        terapkanPBR(pasang(akar, [46, 0.2, 24], '#ffffff', [0, -0.18, -18.5], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.7 });
        const psw = kelompok();
        psw.position.set(-1.2, 0, -16.8);
        psw.rotation.y = -0.18;
        akar.add(psw);
        const badanPsw = new THREE.Mesh(new THREE.CapsuleGeometry(0.92, 9.4, 8, 14), new THREE.MeshStandardMaterial({ color: '#f7f9fc', roughness: 0.35 }));
        badanPsw.rotation.z = Math.PI / 2;
        badanPsw.position.y = 1.95;
        psw.add(badanPsw);
        pasang(psw, [2.4, 0.15, 10.2], '#e4ebf5', [0.2, 1.62, 0], { sudut: 0.04 });
        pasang(psw, [1.8, 2.45, 0.18], '#0e7c86', [-4.8, 3.40, 0], { sudut: 0.08 });
        pasang(psw, [0.95, 0.12, 3.6], '#dfe7f2', [-5.0, 2.20, 0], { sudut: 0.04 });
        for (const [gx, gz] of [[3.4, 0], [-0.4, -1.1], [-0.4, 1.1]]) {
          pasang(psw, [0.16, 1.25, 0.16], '#4d5563', [gx, 0.72, gz], { bentuk: 'silinder', sudut: 0.15 });
          pasang(psw, [0.46, 0.46, 0.24], '#22262e', [gx, 0.23, gz], { bentuk: 'silinder', sudut: 0.35 });
        }

        // Konter Informasi Kedatangan + Kursi Tunggu + Papan Sam Ratulangi Manado
        terapkanPBR(pasang(akar, [1.75, 1.02, 0.72], '#eef4f5', [-1.55, 0.51, -3.55], { sudut: 0.03, peta: tex.plesterKrem }), 'plester', { normalScale: 0.3 });
        pasang(akar, [1.80, 0.08, 0.78], '#0e5b66', [-1.55, 1.05, -3.55], { sudut: 0.02 });
        for (let k = 0; k < 3; k++) {
          pasang(akar, [0.58, 0.08, 0.48], '#17606b', [1.45 + k * 0.64, 0.42, -1.75], { sudut: 0.04 });
          pasang(akar, [0.58, 0.46, 0.08], '#17606b', [1.45 + k * 0.64, 0.68, -1.98], { sudut: 0.04 });
        }
        for (const gx of [-1.25, 1.25]) pasang(akar, [0.06, 1.5, 0.06], '#5a727a', [gx, 4.92, -2.3], { sudut: 0, garis: false });
        pasang(akar, [3.56, 1.12, 0.14], '#103b45', [0, 3.82, -2.3], { sudut: 0.04 });
        gambarDi(akar, [3.42, 0.98], (c, w, h) => {
          c.fillStyle = '#0f3f4a'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#f2c14e'; c.fillRect(0, 0, w, 16);
          c.fillStyle = '#f2c14e'; c.font = 'bold 36px Arial'; c.textAlign = 'center';
          c.fillText('✈  BANDARA SAM RATULANGI', w / 2, 74);
          c.fillStyle = '#ffffff'; c.font = 'bold 58px Arial';
          c.fillText('MANADO (MDC)', w / 2, 146);
          c.fillStyle = '#8ef5d4'; c.font = 'bold 32px Arial';
          c.fillText('SELAMAT DATANG · KEDATANGAN', w / 2, 198);
        }, [0, 3.82, -2.21]);

        const koperCindy = kelompok();
        koperCindy.position.set(0.45, 0, 1.05);
        akar.add(koperCindy);
        pasang(koperCindy, [0.42, 0.62, 0.24], '#e89ba8', [0, 0.36, 0], { sudut: 0.08 });
        for (const wx of [-0.14, 0.14]) pasang(koperCindy, [0.07, 0.07, 0.07], '#262a33', [wx, 0.04, 0], { bentuk: 'silinder', sudut: 0.3 });
        for (const tx of [-0.10, 0.10]) pasang(koperCindy, [0.025, 0.44, 0.025], '#c2cad6', [tx, 0.88, 0], { sudut: 0 });
        pasang(koperCindy, [0.24, 0.05, 0.04], '#2c313b', [0, 1.10, 0], { sudut: 0.04 });

        const sinar = [
          pasangSinarVolumetrik(akar, [1.5, 4.6, -4.2], { lebar: 6.0, tinggi: 10.5, warna: '#fff2cc', opasitas: 0.16, miringZ: 0.22, miringX: -0.15 }),
        ];

        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 3503, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [-1.55, 0, -4.05], 12, { mode: 'penjual', fasa: 0.4 });
        tambahWargaKe(warga, akar, { seed: 3504, peran: 'duduk', gender: 'cowok', ekspresi: 'senang' }, [1.45, 0, -1.65], 0, { mode: 'duduk', yKursi: 0.44, fasa: 1.0 });
        tambahWargaKe(warga, akar, { seed: 3501, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [-5.2, 0, -4.8], 90, { mode: 'jalan', sumbu: 'x', awal: -5.2, batasA: -8.5, batasB: 8.5, kec: 1.05, fasa: 0.2 });
        tambahWargaKe(warga, akar, { seed: 3502, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [5.8, 0, -5.2], -90, { mode: 'jalan', sumbu: 'x', awal: 5.8, batasA: 8.5, batasB: -8.5, kec: -1.0, fasa: 1.4 });
        gerakWarga(warga, 0);

        const bagian = { koperCindy, sinar, warga };
        _bagian.bandaraManado = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.bandaraManado;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 8. TOKO BONEKA & KADO PASTEL DI MAL (ADEGAN CINDY MENUNJUK BONEKA LUCU!) ====================
    tokoBoneka: {
      cahaya: ['dalam', 'siang'],
      kamera: { dari: [0.0, 1.56, 3.85], lihat: [0.0, 1.12, -0.45], fov: 47 },
      berdiri: [0, 0, 0.8],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai kayu hangat terang + dinding pastel krem-blush butik boneka!
        terapkanPBR(pasang(akar, [12, 0.2, 10], '#f5eadf', [0, -0.1, -1.0], { sudut: 0, garis: false, peta: tex.kayu }), 'kayu', { normalScale: 0.30, roughness: 0.42 });
        terapkanPBR(pasang(akar, [12, 4.2, 0.2], '#fff3ef', [0, 2.1, -4.2], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.26 });
        terapkanPBR(pasang(akar, [0.2, 4.2, 10], '#fcebe6', [-5.5, 2.1, -1.0], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.26 });
        terapkanPBR(pasang(akar, [0.2, 4.2, 10], '#fcebe6', [5.5, 2.1, -1.0], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.26 });
        pasang(akar, [12, 0.2, 10], '#fff9f5', [0, 4.15, -1.0], { sudut: 0, garis: false });

        // Papan Nama Butik Pastel "CUTE PLUSH · GIFT SHOP" di dinding belakang
        pasang(akar, [4.2, 0.88, 0.10], '#e08ca1', [0, 3.22, -4.02], { sudut: 0.05 });
        gambarDi(akar, [4.04, 0.74], (c, w, h) => {
          c.fillStyle = '#fff5f7'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#eb8fa6'; c.lineWidth = 12; c.strokeRect(12, 12, w - 24, h - 24);
          c.fillStyle = '#c94f6e'; c.font = 'bold 82px Georgia, serif'; c.textAlign = 'center';
          c.fillText('CUTE PLUSH', w / 2, h * 0.52);
          c.fillStyle = '#9e5d70'; c.font = 'bold 34px Arial';
          c.fillText('BONEKA  ·  KADO  ·  AKSESORIS', w / 2, h * 0.84);
        }, [0, 3.22, -3.95]);

        // Helper boneka beruang 3D menggemaskan (kepala bulat, telinga, pipi pink, mata kancing, pita!)
        const buatBonekaBeruang = (induk, [x, y, z], warnaBulat, warnaPita, sc = 1.0) => {
          const b = kelompok();
          b.position.set(x, y, z);
          b.scale.setScalar(sc);
          induk.add(b);
          // Badan & perut krem lembut
          pasang(b, [0.24, 0.26, 0.20], warnaBulat, [0, 0.13, 0], { bentuk: 'bulat', sudut: 0.88 });
          pasang(b, [0.15, 0.16, 0.06], '#fff4e8', [0, 0.12, 0.09], { bentuk: 'bulat', sudut: 0.9, garis: false });
          // Kepala bulat lucu + telinga bundar kiri & kanan
          pasang(b, [0.26, 0.24, 0.23], warnaBulat, [0, 0.34, 0], { bentuk: 'bulat', sudut: 0.90 });
          for (const ex of [-0.11, 0.11]) {
            pasang(b, [0.09, 0.09, 0.07], warnaBulat, [ex, 0.45, -0.01], { bentuk: 'bulat', sudut: 0.9 });
            pasang(b, [0.05, 0.05, 0.04], '#f7b2c4', [ex, 0.45, 0.02], { bentuk: 'bulat', sudut: 0.9, garis: false });
          }
          // Moncong krem + hidung mungil + mata kancing hitam + pipi merah muda
          pasang(b, [0.10, 0.075, 0.06], '#fff4e8', [0, 0.31, 0.105], { bentuk: 'bulat', sudut: 0.9, garis: false });
          pasang(b, [0.032, 0.024, 0.024], '#3a2a26', [0, 0.325, 0.135], { bentuk: 'bulat', sudut: 0.9, garis: false });
          for (const mx of [-0.055, 0.055]) {
            pasang(b, [0.026, 0.026, 0.02], '#222228', [mx, 0.36, 0.115], { bentuk: 'bulat', sudut: 0.9, garis: false });
            pasang(b, [0.042, 0.024, 0.015], '#f58ca3', [mx * 1.35, 0.315, 0.108], { bentuk: 'bulat', sudut: 0.9, garis: false });
          }
          // Pita lucu di leher + tangan & kaki mungil duduk!
          pasang(b, [0.11, 0.042, 0.04], warnaPita, [0, 0.23, 0.10], { sudut: 0.25, garis: false });
          for (const sx of [-0.13, 0.13]) {
            pasang(b, [0.08, 0.12, 0.08], warnaBulat, [sx, 0.16, 0.04], { bentuk: 'bulat', sudut: 0.85 });
            pasang(b, [0.09, 0.08, 0.13], warnaBulat, [sx * 0.72, 0.045, 0.09], { bentuk: 'bulat', sudut: 0.85 });
          }
          return b;
        };

        // Rak Pajangan Kayu Belakang Penuh Boneka Pastel Warna-Warni!
        const paletBoneka = ['#f2c6a0', '#f7b2c4', '#c7e3cf', '#d7c2f0', '#f7e09e', '#b8dcf0'];
        for (const rx of [-2.45, 0.0, 2.45]) {
          terapkanPBR(pasang(akar, [2.15, 2.45, 0.50], '#ffffff', [rx, 1.22, -3.72], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
          for (let row = 0; row < 3; row++) {
            const sy = 0.62 + row * 0.64;
            pasang(akar, [2.04, 0.06, 0.48], '#fff7f0', [rx, sy, -3.65], { sudut: 0 });
            for (let k = 0; k < 3; k++) {
              const col = paletBoneka[(row * 3 + k + Math.round(rx + 3)) % paletBoneka.length];
              buatBonekaBeruang(akar, [rx - 0.62 + k * 0.62, sy + 0.04, -3.62], col, '#e85d75', 0.82);
            }
          }
        }

        // ===== MEJA PAJANGAN BONEKA UTAMA TEPAT DI DEPAN FEIL & CINDY (x = 0, z = -1.15) =====
        // Permukaan meja y = 0.88 -> Boneka beruang utama duduk manis di y = 0.90 (PAS SEJAJAR DADA/TANGAN CINDY!)
        pasang(akar, [0.92, 0.86, 0.72], '#fff4f6', [0.0, 0.43, -1.15], { sudut: 0.06 });
        pasang(akar, [1.02, 0.08, 0.82], '#f2b8c6', [0.0, 0.88, -1.15], { sudut: 0.04 });
        // Label "NEW · LUCU!" kecil di tepi meja pajangan
        pasang(akar, [0.32, 0.16, 0.04], '#e85d75', [0.28, 0.98, -0.82], { sudut: 0.04 });
        // BONEKA BERUANG UTAMA YANG DITUNJUK CINDY (animatable via dunia.bonekaLucu!)
        const bonekaLucu = buatBonekaBeruang(akar, [0.0, 0.92, -1.15], '#f5d5b8', '#e85d75', 1.38);
        // Boneka kelinci pastel pendamping di sampingnya
        buatBonekaBeruang(akar, [-0.30, 0.92, -1.26], '#f7c5d4', '#7ab5d6', 0.86);

        // Lampu gantung hangat pastel di langit-langit butik
        for (const lx of [-1.8, 0.0, 1.8]) {
          pasang(akar, [0.03, 0.95, 0.03], '#c7a497', [lx, 3.65, -1.15], { sudut: 0, garis: false });
          pasang(akar, [0.38, 0.24, 0.38], '#f7c8d2', [lx, 3.12, -1.15], { bentuk: 'silinder', sudut: 0.3 });
          pasang(akar, [0.20, 0.16, 0.20], '#fff5d1', [lx, 2.98, -1.15], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }

        // Pengunjung latar di sisi kiri-kanan butik
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 3601, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-3.15, 0, -2.55], 175, { mode: 'ngobrol', fasa: 0.3 });
        tambahWargaKe(warga, akar, { seed: 3602, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [3.15, 0, -2.55], 175, { mode: 'penjual', fasa: 1.2 });
        gerakWarga(warga, 0);

        const bagian = { bonekaLucu, warga };
        _bagian.tokoBoneka = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.tokoBoneka;
        if (b) gerakWarga(b.warga, T);
      },
    },
  };
}
