// 6 DUNIA BARU DIPERLUAS UNTUK SERIAL KISAH HIDUP (proyek4):
// 1. malKota        — Mal / Pusat Perbelanjaan Modern 2 Lantai + Eskalator + Air Mancur
// 2. warungKopi     — Coffee Shop Industrial Kayu & Teras Terbuka + Bar Espresso
// 3. warungBiasa    — Warung Makan & Kelontong Pinggir Jalan Autentik Indonesia
// 4. lapanganWarga  — Lapangan Olahraga / Alun-Alun Luas + Trek Lari + Ring Basket + Tribun
// 5. tamanKota      — Taman Kota Luas Berkolam Caustics + Jembatan Kayu + Gazebo
// 6. balaiDesa      — Pendopo Balai Desa Nusantara + Atap Limasan + Tiang Bendera Merah Putih
import * as THREE from './mesin/lib/three.module.js';
import { buatWargaKota, gerakWarga, resetPenghitungWarga } from './warga.js';
import {
  terapkanPBR, terapkanSSS, pasangGenanganCaustics, gerakCaustics,
  pasangRefleksiLantai, bahanKacaRefraksi, pasangSinarVolumetrik,
  gerakSinarVolumetrik,
} from './efek.js';

export function buatDuniaBaru(H) {
  const _bagian = {};
  const {
    buatTekstur, pasangPohonRimbun, pasangBangkuTrotoar,
    pasangGedungTinggi, pasangKanstin, pasangMobilKota, pasangKendaraan2,
  } = H;

  const tambahWargaKe = (daftar, akar, opsi, pos, arahDeg, cfg) => {
    const { tokoh, ekspresi } = buatWargaKota(opsi);
    akar.add(tokoh.akar);
    const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
    daftar.push(item);
    return item;
  };

  // Atap limasan / joglo 4-sisi miring rapi khas arsitektur Nusantara (bukan prisma heksagonal!)
  const buatAtapLimasan = (induk, [w, h, d], [x, y, z], texGenteng, rasioAtas = 0.24) => {
    const geo = new THREE.CylinderGeometry(rasioAtas / Math.SQRT2, 1 / Math.SQRT2, 1, 4, 1);
    geo.rotateY(Math.PI / 4);
    geo.scale(w, h, d);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#ffffff', map: texGenteng }));
    terapkanPBR(m, 'genteng', { normalScale: 0.72, roughness: 0.76 });
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    induk.add(m);
    return m;
  };

  return {
    // ==================== 1. MAL KOTA MODERN (ATRIUM 2 LANTAI + ESKALATOR TANGGA PRESISI + MEZANIN + KIOS) ====================
    malKota: {
      cahaya: ['siang', 'sore', 'malam'],
      kamera: { dari: [1.9, 2.35, 9.2], lihat: [0, 2.35, -6.2], fov: 48 },
      berdiri: [0, 0, 2.2],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Tekstur lantai granit marmer mal hangat dengan aksen garis inlay mewah
        const texMarmer = teksturKanvas(512, 512, (x, w, h) => {
          x.fillStyle = '#efe8dc'; x.fillRect(0, 0, w, h);
          const n = 4, s = w / n;
          for (let gy = 0; gy < n; gy++) for (let gx = 0; gx < n; gx++) {
            x.fillStyle = (gx + gy) % 2 ? '#f5efe4' : '#e7dfd0';
            x.fillRect(gx * s + 2, gy * s + 2, s - 4, s - 4);
            x.strokeStyle = 'rgba(155,138,116,0.18)'; x.lineWidth = 3;
            x.strokeRect(gx * s, gy * s, s, s);
          }
          x.strokeStyle = 'rgba(192,170,136,0.22)'; x.lineWidth = 4;
          for (let i = 0; i < 6; i++) {
            x.beginPath(); x.moveTo(0, i * 90); x.bezierCurveTo(160, i * 90 + 26, 340, i * 90 - 22, w, i * 90 + 10); x.stroke();
          }
        }, 7, 10);

        // Lantai atrium luas + jalur marmer inlay bergaris geometris mewah + Planar Reflection!
        const texRunner = teksturKanvas(256, 512, (x, w, h) => {
          x.fillStyle = '#e7dcc8'; x.fillRect(0, 0, w, h);
          x.fillStyle = '#c8a66e'; x.fillRect(0, 0, 14, h); x.fillRect(w - 14, 0, 14, h);
          x.strokeStyle = 'rgba(176,144,96,0.34)'; x.lineWidth = 4;
          for (let ry = 0; ry < h; ry += 64) {
            x.strokeRect(20, ry + 4, w - 40, 56);
            x.beginPath(); x.moveTo(w / 2, ry + 12); x.lineTo(w / 2 + 22, ry + 32); x.lineTo(w / 2, ry + 52); x.lineTo(w / 2 - 22, ry + 32); x.closePath();
            x.fillStyle = 'rgba(200,166,110,0.22)'; x.fill(); x.stroke();
          }
        }, 1, 6);
        terapkanPBR(pasang(akar, [24, 0.2, 34], '#ffffff', [0, -0.1, -6], { sudut: 0, garis: false, peta: texMarmer }), 'keramik', { normalScale: 0.26, roughness: 0.24, metalness: 0.12 });
        terapkanPBR(pasang(akar, [3.3, 0.012, 16.5], '#ffffff', [0, 0.004, -3.5], { sudut: 0, garis: false, peta: texRunner }), 'keramik', { normalScale: 0.22, roughness: 0.24, metalness: 0.12 });
        pasangRefleksiLantai(akar, 0, -5, 22, 30, 0.22);

        // Dinding belakang kaca lengkung megah + pilar struktural
        pasang(akar, [24, 9.8, 0.4], '#eae2d6', [0, 4.9, -21.6], { sudut: 0, garis: false });
        const kacaUjung = pasang(akar, [10.4, 7.2, 0.08], '#cce8fa', [0, 5.2, -21.3], { sudut: 0, garis: false, bayang: false });
        kacaUjung.material = bahanKacaRefraksi('#cce8fa', 0.20);
        for (const kx of [-3.4, 0, 3.4]) pasang(akar, [0.18, 7.4, 0.24], '#39434f', [kx, 5.2, -21.22], { sudut: 0 });
        for (const ky of [2.6, 5.2, 7.8]) pasang(akar, [10.5, 0.16, 0.24], '#39434f', [0, ky, -21.22], { sudut: 0 });

        // ===== GALERI 2 LANTAI KIRI & KANAN (xBal = ±5.1 agar kedua sisi terlihat megah di 9:16!) =====
        const yL2 = 4.00; // permukaan atas lantai 2 = 4.14
        const tokoKiri = [
          [-1.5, '#356a7e', 'BOUTIQUE', 'baju'],
          [-7.5, '#923d46', 'CINEMA XXI', 'bioskop'],
          [-13.5, '#3f7358', 'BOOKSTORE', 'buku'],
        ];
        const tokoKanan = [
          [-1.5, '#b87139', 'CAFE LOUNGE', 'kafe'],
          [-7.5, '#2e5578', 'GADGET HUB', 'gadget'],
          [-13.5, '#7a5280', 'FASHION CO', 'baju'],
        ];

        for (const sisi of [-1, 1]) {
          const xBal = sisi * 5.1;
          const xToko = sisi * 7.8;
          // Lantai 2 balkon memanjang + lis kayu oak hangat + lis emas
          pasang(akar, [5.6, 0.28, 30], '#eee7db', [sisi * 7.9, yL2, -6], { sudut: 0, garis: false });
          terapkanPBR(pasang(akar, [0.22, 0.42, 30], '#ffffff', [xBal, yL2 + 0.04, -6], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.45 });
          pasang(akar, [0.26, 0.08, 30], '#d4b375', [xBal, yL2 + 0.24, -6], { sudut: 0, garis: false });
          // Pagar kaca balkon lantai 2 + tiang & pegangan stainless rapi
          const railKaca = pasang(akar, [0.06, 0.96, 29.6], '#c8e4f7', [xBal, yL2 + 0.72, -6], { sudut: 0, garis: false, bayang: false });
          railKaca.material = bahanKacaRefraksi('#c8e4f7', 0.24);
          pasang(akar, [0.10, 0.07, 30], '#d4dce4', [xBal, yL2 + 1.22, -6], { sudut: 0 });
          for (let rz = 4; rz >= -18; rz -= 2.75) {
            pasang(akar, [0.06, 1.02, 0.06], '#9ba5b0', [xBal, yL2 + 0.72, rz], { sudut: 0 });
          }

          // Pilar struktural mal berlapis kayu & aksen emas
          for (const pz of [3.5, -3.5, -10.5, -17.2]) {
            pasang(akar, [0.54, 9.0, 0.54], '#e2dacd', [xBal + sisi * 0.24, 4.5, pz], { sudut: 0 });
            pasang(akar, [0.62, 0.26, 0.62], '#cca86a', [xBal + sisi * 0.24, yL2, pz], { sudut: 0 });
          }

          // Deretan fasad toko lantai 1 & lantai 2 lengkap dengan interior hangat & etalase display!
          const daftar = sisi < 0 ? tokoKiri : tokoKanan;
          for (const [tz, warnaToko, namaToko, jenis] of daftar) {
            // --- Lantai 1 ---
            pasang(akar, [3.6, 3.8, 5.4], '#f6f0e4', [xToko + sisi * 0.6, 1.9, tz], { sudut: 0, garis: false });
            // Interior hangat menyala + kusen etalase toko yang rapi
            pasang(akar, [0.12, 2.65, 4.4], '#f5e4c3', [xBal + sisi * 2.0, 1.4, tz], { sudut: 0, garis: false });
            pasang(akar, [0.6, 0.08, 3.8], '#fff3cf', [xBal + sisi * 1.45, 2.72, tz], { sudut: 0, sinar: true, garis: false });
            // Bingkai kusen gelap di kiri-kanan & bawah kaca etalase toko
            pasang(akar, [0.10, 0.14, 4.5], '#343c47', [xBal + sisi * 0.98, 0.07, tz], { sudut: 0 });
            pasang(akar, [0.10, 2.72, 0.12], '#343c47', [xBal + sisi * 0.98, 1.38, tz - 2.22], { sudut: 0 });
            pasang(akar, [0.10, 2.72, 0.12], '#343c47', [xBal + sisi * 0.98, 1.38, tz + 2.22], { sudut: 0 });
            // Display isi toko sesuai jenis
            if (jenis === 'baju') {
              // Podium display kayu + rak gantung + manekin berpakaian
              terapkanPBR(pasang(akar, [0.76, 0.24, 3.8], '#ffffff', [xBal + sisi * 1.52, 0.12, tz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.45 });
              pasang(akar, [0.06, 0.06, 3.5], '#3b424c', [xBal + sisi * 1.72, 2.02, tz], { sudut: 0 });
              for (const [dz, col] of [[-1.15, '#d96b52'], [0.0, '#4f86a8'], [1.15, '#e6b85c']]) {
                pasang(akar, [0.06, 0.35, 0.06], '#2e343d', [xBal + sisi * 1.48, 0.36, tz + dz], { sudut: 0 });
                pasang(akar, [0.34, 1.05, 0.44], col, [xBal + sisi * 1.48, 1.02, tz + dz], { sudut: 0.12 });
                pasang(akar, [0.18, 0.22, 0.18], '#f0d8be', [xBal + sisi * 1.48, 1.68, tz + dz], { bentuk: 'bulat', sudut: 0.85 });
              }
            } else if (jenis === 'bioskop') {
              for (const [dz, col] of [[-1.2, '#d44c3c'], [0, '#3a6ea5'], [1.2, '#e3a83b']]) {
                pasang(akar, [0.10, 1.55, 1.02], '#242a34', [xBal + sisi * 1.72, 1.55, tz + dz], { sudut: 0 });
                pasang(akar, [0.08, 1.38, 0.86], col, [xBal + sisi * 1.66, 1.55, tz + dz], { sudut: 0, sinar: true, garis: false });
              }
            } else if (jenis === 'buku') {
              for (const by of [0.6, 1.25, 1.9]) {
                terapkanPBR(pasang(akar, [0.42, 0.08, 3.8], '#ffffff', [xBal + sisi * 1.65, by, tz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.45 });
                pasang(akar, [0.32, 0.34, 3.4], '#c76f4a', [xBal + sisi * 1.65, by + 0.22, tz], { sudut: 0, garis: false });
              }
            } else if (jenis === 'kafe') {
              terapkanPBR(pasang(akar, [0.75, 0.95, 3.6], '#ffffff', [xBal + sisi * 1.55, 0.48, tz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
              pasang(akar, [0.22, 0.22, 0.22], '#ffe8a8', [xBal + sisi * 1.4, 2.3, tz - 0.9], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
              pasang(akar, [0.22, 0.22, 0.22], '#ffe8a8', [xBal + sisi * 1.4, 2.3, tz + 0.9], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
            } else {
              for (const dz of [-1.0, 1.0]) {
                pasang(akar, [0.68, 0.78, 1.25], '#eef2f6', [xBal + sisi * 1.5, 0.39, tz + dz], { sudut: 0 });
                pasang(akar, [0.36, 0.26, 0.42], '#4ea8de', [xBal + sisi * 1.5, 0.94, tz + dz], { sudut: 0, sinar: true, garis: false });
              }
            }
            // Kaca etalase toko + papan nama menyala
            const vit = pasang(akar, [0.06, 2.6, 4.4], '#cbe6f5', [xBal + sisi * 1.0, 1.32, tz], { sudut: 0, garis: false, bayang: false });
            vit.material = bahanKacaRefraksi('#cbe6f5', 0.20);
            pasang(akar, [0.14, 0.74, 4.6], warnaToko, [xBal + sisi * 0.96, 3.20, tz], { sudut: 0 });
            gambarDi(akar, [4.3, 0.60], (c, w, h) => {
              c.fillStyle = warnaToko; c.fillRect(0, 0, w, h);
              c.strokeStyle = '#fff5dc'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
              c.fillStyle = '#ffffff'; c.font = 'bold 92px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
              c.fillText(namaToko, w / 2, h / 2 + 4);
            }, [xBal + sisi * 0.87, 3.20, tz], sisi < 0 ? 90 : -90);

            // --- Lantai 2 ---
            pasang(akar, [3.6, 3.8, 5.4], '#f4eee2', [xToko + sisi * 0.6, 6.1, tz], { sudut: 0, garis: false });
            pasang(akar, [0.12, 2.5, 4.3], '#f9ebcf', [xBal + sisi * 1.9, 5.5, tz], { sudut: 0, garis: false });
            const vit2 = pasang(akar, [0.06, 2.5, 4.3], '#cbe6f5', [xBal + sisi * 1.0, 5.45, tz], { sudut: 0, garis: false, bayang: false });
            vit2.material = bahanKacaRefraksi('#cbe6f5', 0.20);
            pasang(akar, [0.14, 0.70, 4.5], warnaToko, [xBal + sisi * 0.96, 7.25, tz], { sudut: 0 });
            gambarDi(akar, [4.2, 0.56], (c, w, h) => {
              c.fillStyle = '#242d3a'; c.fillRect(0, 0, w, h);
              c.strokeStyle = '#e8c468'; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
              c.fillStyle = '#f5d284'; c.font = 'bold 88px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
              c.fillText(namaToko, w / 2, h / 2 + 4);
            }, [xBal + sisi * 0.87, 7.25, tz], sisi < 0 ? 90 : -90);
          }
        }

        // ===== JEMBATAN MEZANIN LANTAI 2 PENGHUBUNG KIRI-KANAN & UJUNG ATAS ESKALATOR! (z = -17.1 .. -21.2) =====
        pasang(akar, [10.6, 0.28, 4.2], '#eee7db', [0, yL2, -19.2], { sudut: 0, garis: false });
        terapkanPBR(pasang(akar, [10.4, 0.42, 0.22], '#ffffff', [0, yL2 + 0.04, -17.15], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.45 });
        pasang(akar, [10.4, 0.08, 0.26], '#d4b375', [0, yL2 + 0.24, -17.15], { sudut: 0, garis: false });
        for (const [mx, mw] of [[-3.65, 2.9], [3.65, 2.9]]) {
          const rk = pasang(akar, [mw, 0.96, 0.06], '#c8e4f7', [mx, yL2 + 0.72, -17.15], { sudut: 0, garis: false, bayang: false });
          rk.material = bahanKacaRefraksi('#c8e4f7', 0.24);
          pasang(akar, [mw + 0.08, 0.07, 0.10], '#d4dce4', [mx, yL2 + 1.22, -17.15], { sudut: 0 });
        }
        for (const px of [-2.45, 2.45]) {
          pasang(akar, [0.38, 4.05, 0.38], '#ded6c8', [px, 2.02, -17.25], { sudut: 0 });
          pasang(akar, [0.46, 0.16, 0.46], '#cca86a', [px, 3.86, -17.25], { sudut: 0 });
        }

        // ===== ATAP SKYLIGHT KAYU-BAJA MODERN + CHANDELIER LED HANGAT + BANNER PROMO TEBAL =====
        for (let bz = 4; bz >= -20; bz -= 3.5) {
          pasang(akar, [11.2, 0.22, 0.24], '#cfd7e0', [0, 8.95, bz], { sudut: 0, garis: false });
          terapkanPBR(pasang(akar, [10.8, 0.14, 0.18], '#ffffff', [0, 8.78, bz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        }
        // Lampu gantung modern bingkai emas & cahaya hangat (tanpa lubang hitam!)
        for (const cz of [-2.0, -7.8, -13.6]) {
          pasang(akar, [0.04, 1.55, 0.04], '#78808a', [0, 8.05, cz], { sudut: 0, garis: false });
          pasang(akar, [2.15, 0.14, 2.15], '#d4b375', [0, 7.28, cz], { sudut: 0, garis: false });
          pasang(akar, [1.96, 0.10, 1.96], '#fff3c4', [0, 7.22, cz], { sudut: 0, sinar: true, garis: false });
          pasang(akar, [1.32, 0.12, 1.32], '#f4ead8', [0, 7.23, cz], { sudut: 0, garis: false });
        }
        // 4 Banner vertikal warna-warni berhuruf besar & jelas di kiri-kanan atas atrium!
        for (const [bx, bz, col, judul, sub] of [
          [-3.7, -4.5, '#c84343', 'GRAND', 'SALE'],
          [3.7, -4.5, '#2b6d8f', 'NEW', 'STYLE'],
          [-3.7, -11.6, '#d4822e', 'FOOD', 'FEST'],
          [3.7, -11.6, '#3e7856', 'SUPER', 'DEAL'],
        ]) {
          pasang(akar, [0.03, 1.4, 0.03], '#636c78', [bx, 8.15, bz], { sudut: 0, garis: false });
          pasang(akar, [1.26, 0.08, 0.08], '#d4b375', [bx, 7.46, bz], { sudut: 0 });
          pasang(akar, [1.26, 0.08, 0.08], '#d4b375', [bx, 5.54, bz], { sudut: 0 });
          gambarDi(akar, [1.18, 1.84], (c, w, h) => {
            c.fillStyle = col; c.fillRect(0, 0, w, h);
            c.strokeStyle = '#fff5dc'; c.lineWidth = 28; c.strokeRect(24, 24, w - 48, h - 48);
            c.fillStyle = '#ffe58f'; c.fillRect(80, h * 0.16, w - 160, 26);
            c.fillStyle = '#fff9eb'; c.font = 'bold 210px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(judul, w / 2, h * 0.41);
            c.fillStyle = '#ffe58f'; c.font = 'bold 225px Arial';
            c.fillText(sub, w / 2, h * 0.64);
            c.fillStyle = '#fff5dc'; c.fillRect(140, h * 0.80, w - 280, 22);
          }, [bx, 6.50, bz]);
        }

        // ===== ESKALATOR KEMBAR PRESISI 20 ANAK TANGGA + BALUSTRADE KACA + LANDING ATAS/BAWAH =====
        const zBawah = -10.8, zAtas = -17.2, hEsk = 4.14;
        const dzEsk = zBawah - zAtas; // 6.40m
        const lenEsk = Math.hypot(dzEsk, hEsk); // 7.62m
        const thetaEsk = Math.atan2(hEsk, dzEsk); // 0.5742 rad
        const zMidEsk = (zBawah + zAtas) / 2; // -14.0
        const yMidEsk = hEsk / 2; // 2.07

        for (const [ex, warnaLED] of [[-1.08, '#4ce08a'], [1.08, '#f06458']]) {
          // 1) Pelat landing horizontal bawah & atas (menyatu rapi dengan lantai 1 & mezanin lantai 2!)
          pasang(akar, [1.46, 0.08, 1.15], '#cfd6de', [ex, 0.04, zBawah + 0.55], { sudut: 0 });
          pasang(akar, [1.14, 0.015, 0.08], '#e8c24a', [ex, 0.088, zBawah + 0.04], { sudut: 0, garis: false });
          pasang(akar, [1.46, 0.10, 0.90], '#cfd6de', [ex, hEsk - 0.03, zAtas - 0.35], { sudut: 0 });

          // 2) Rangka truss bawah eskalator (kokoh & tertutup rapat, tidak ada celah melayang!)
          const truss = pasang(akar, [1.46, 0.44, lenEsk], '#bfc8d2', [ex, yMidEsk - 0.24, zMidEsk], { sudut: 0 });
          truss.rotation.x = thetaEsk;
          const deckGelap = pasang(akar, [1.18, 0.16, lenEsk], '#2f3640', [ex, yMidEsk - 0.02, zMidEsk], { sudut: 0, garis: false });
          deckGelap.rotation.x = thetaEsk;

          // 3) 20 Anak Tangga Horizontal 3D + Garis Keselamatan Kuning di Setiap Tepi Tangga!
          const jumlahTangga = 20;
          for (let i = 0; i < jumlahTangga; i++) {
            const u = (i + 0.5) / jumlahTangga;
            const sz = zBawah - u * dzEsk;
            const sy = u * hEsk;
            pasang(akar, [1.10, 0.16, 0.34], '#444d58', [ex, sy - 0.04, sz], { sudut: 0 });
            pasang(akar, [1.08, 0.02, 0.045], '#f0c846', [ex, sy + 0.045, sz + 0.14], { sudut: 0, garis: false });
          }

          // 4) Sisi kaca balustrade miring + pegangan tangan karet hitam (flush atas-bawah!)
          for (const sx of [-0.66, 0.66]) {
            const xS = ex + sx;
            const skirt = pasang(akar, [0.12, 0.34, lenEsk], '#d5dce4', [xS, yMidEsk + 0.15, zMidEsk], { sudut: 0 });
            skirt.rotation.x = thetaEsk;
            const kacaE = pasang(akar, [0.05, 0.78, lenEsk], '#c6e5f8', [xS, yMidEsk + 0.62, zMidEsk], { sudut: 0, garis: false, bayang: false });
            kacaE.rotation.x = thetaEsk;
            kacaE.material = bahanKacaRefraksi('#c6e5f8', 0.28);
            const relMiring = pasang(akar, [0.11, 0.08, lenEsk + 0.12], '#1f232a', [xS, yMidEsk + 1.04, zMidEsk], { sudut: 0 });
            relMiring.rotation.x = thetaEsk;
            // Ujung horizontal bawah & atas pegangan eskalator (rata menyambung!)
            pasang(akar, [0.14, 0.90, 0.92], '#d5dce4', [xS, 0.45, zBawah + 0.46], { sudut: 0 });
            pasang(akar, [0.12, 0.08, 1.00], '#1f232a', [xS, 0.93, zBawah + 0.46], { sudut: 0 });
            pasang(akar, [0.14, 0.84, 0.72], '#d5dce4', [xS, hEsk + 0.42, zAtas - 0.36], { sudut: 0 });
            pasang(akar, [0.12, 0.08, 0.80], '#1f232a', [xS, hEsk + 0.88, zAtas - 0.36], { sudut: 0 });
          }
          // Lampu indikator arah LED di pangkal bawah eskalator
          pasang(akar, [0.10, 0.10, 0.04], warnaLED, [ex - 0.66, 0.68, zBawah + 0.94], { sudut: 0, sinar: true, garis: false });
        }

        // ===== KOLAM AIR MANCUR HIAS TENGAH + BANGKU TAMAN INDOOR & POT POHON HIAS =====
        pasang(akar, [3.6, 0.44, 0.24], '#e2dacb', [0, 0.22, -4.55], { sudut: 0 });
        pasang(akar, [3.6, 0.44, 0.24], '#e2dacb', [0, 0.22, -6.65], { sudut: 0 });
        pasang(akar, [0.24, 0.44, 2.34], '#e2dacb', [-1.68, 0.22, -5.6], { sudut: 0 });
        pasang(akar, [0.24, 0.44, 2.34], '#e2dacb', [1.68, 0.22, -5.6], { sudut: 0 });
        pasang(akar, [3.16, 0.22, 1.88], '#267da6', [0, 0.12, -5.6], { sudut: 0, garis: false });
        const caustics = [
          pasangGenanganCaustics(akar, 0, -5.6, 3.12, 1.84, { y: 0.40, warnaAir: '#66d2f8', opasitasRef: 0.86, opasitasCaustics: 0.68, opasitasBasah: 0.04 }),
        ];
        pasang(akar, [0.44, 0.92, 0.44], '#d4cab8', [0, 0.68, -5.6], { bentuk: 'silinder', sudut: 0.35 });
        pasang(akar, [1.14, 0.12, 1.14], '#e2dacb', [0, 1.18, -5.6], { bentuk: 'silinder', sudut: 0.35 });
        pasang(akar, [0.94, 0.04, 0.94], '#6ed8fa', [0, 1.24, -5.6], { bentuk: 'silinder', sudut: 0.3, sinar: true, garis: false });
        pasang(akar, [0.15, 0.74, 0.15], '#e0f6ff', [0, 1.62, -5.6], { bentuk: 'silinder', sudut: 0.4, sinar: true, garis: false, bayang: false });

        // ===== KIOS PULAU "BOBA & GELATO" DI SISI KANAN ATRIUM + MEJA SANTAI DEPAN KIOS =====
        const kios = kelompok();
        kios.position.set(3.25, 0, -2.2);
        akar.add(kios);
        terapkanPBR(pasang(kios, [2.1, 0.92, 2.3], '#ffffff', [0, 0.46, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        pasang(kios, [2.22, 0.08, 2.42], '#f5efe2', [0, 0.95, 0], { sudut: 0 });
        pasang(kios, [0.92, 0.46, 0.62], '#e8f5fc', [-0.42, 1.22, 0.62], { sudut: 0, garis: false });
        for (const gx of [-0.66, -0.42, -0.18]) pasang(kios, [0.18, 0.12, 0.36], gx < -0.5 ? '#f29cb0' : (gx > -0.3 ? '#9cd48e' : '#f5d278'), [gx, 1.12, 0.62], { sudut: 0.2 });
        for (const kx of [-0.95, 0.95]) for (const kz of [-1.05, 1.05]) {
          pasang(kios, [0.08, 2.65, 0.08], '#313a45', [kx, 1.32, kz], { sudut: 0 });
        }
        pasang(kios, [2.35, 0.48, 2.55], '#357b7c', [0, 2.74, 0], { sudut: 0 });
        gambarDi(kios, [2.18, 0.38], (c, w, h) => {
          c.fillStyle = '#357b7c'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#fff5dc'; c.font = 'bold 82px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('BOBA & GELATO', w / 2, h / 2 + 4);
        }, [0, 2.74, 1.29]);
        pasang(kios, [0.20, 0.20, 0.20], '#ffe8a8', [0, 2.40, 0.4], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });

        // Meja kafe santai depan kios (x = 2.9, z = 1.0) + Papan Standee Promo di depan Boutique (x = -3.4, z = 1.6)!
        terapkanPBR(pasang(akar, [0.92, 0.07, 0.92], '#ffffff', [2.95, 0.72, 1.15], { bentuk: 'silinder', sudut: 0.2, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
        pasang(akar, [0.10, 0.70, 0.10], '#343c46', [2.95, 0.35, 1.15], { bentuk: 'silinder', sudut: 0.2 });
        pasang(akar, [0.48, 0.05, 0.48], '#343c46', [2.95, 0.03, 1.15], { bentuk: 'silinder', sudut: 0.2 });
        pasang(akar, [0.11, 0.16, 0.11], '#e68c9a', [2.80, 0.84, 1.10], { bentuk: 'silinder', sudut: 0.25 }); // cup boba
        pasang(akar, [0.11, 0.16, 0.11], '#7db585', [3.10, 0.84, 1.20], { bentuk: 'silinder', sudut: 0.25 }); // cup matcha

        // Standee Promo A-Frame di depan Boutique kiri depan
        pasang(akar, [0.76, 1.12, 0.10], '#2c3642', [-3.45, 0.56, 1.45], { sudut: 0 });
        gambarDi(akar, [0.64, 0.98], (c, w, h) => {
          c.fillStyle = '#c84343'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#fff5dc'; c.lineWidth = 22; c.strokeRect(20, 20, w - 40, h - 40);
          c.fillStyle = '#fff9eb'; c.font = 'bold 170px Arial'; c.textAlign = 'center';
          c.fillText('SALE', w / 2, h * 0.36);
          c.fillStyle = '#ffe58f'; c.font = 'bold 210px Arial';
          c.fillText('50%', w / 2, h * 0.64);
          c.fillStyle = '#ffffff'; c.font = 'bold 90px Arial';
          c.fillText('ALL ITEMS', w / 2, h * 0.84);
        }, [-3.45, 0.56, 1.51]);

        // ===== TOTEM DIGITAL "MALL DIRECTORY" & PLANTER BENCH DI SISI KIRI ATRIUM (x = -3.15, z = -1.6) =====
        pasang(akar, [0.88, 0.14, 0.56], '#343c46', [-3.15, 0.07, -1.6], { sudut: 0 });
        pasang(akar, [0.76, 1.95, 0.18], '#2a313b', [-3.15, 1.08, -1.6], { sudut: 0 });
        gambarDi(akar, [0.64, 1.42], (c, w, h) => {
          c.fillStyle = '#1e2c3e'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#f2c968'; c.fillRect(0, 0, w, h * 0.16);
          c.fillStyle = '#1e2c3e'; c.font = 'bold 115px Arial'; c.textAlign = 'center';
          c.fillText('DIRECTORY', w / 2, h * 0.11);
          c.fillStyle = '#5eb8d9'; c.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.34);
          c.fillStyle = '#f59a7a'; c.fillRect(w * 0.18, h * 0.30, w * 0.28, h * 0.20);
          c.fillStyle = '#8ad49c'; c.fillRect(w * 0.54, h * 0.30, w * 0.28, h * 0.20);
          c.fillStyle = '#eef5fb'; c.font = 'bold 72px Arial';
          c.fillText('L1 FASHION', w / 2, h * 0.70);
          c.fillText('L2 CINEMA', w / 2, h * 0.80);
          c.fillStyle = '#9be8b4'; c.fillText('● ANDA DI SINI', w / 2, h * 0.91);
        }, [-3.15, 1.16, -1.50]);

        // Bangku Kayu Planter (kedalaman 0.44m, atas tepat y = 0.38 agar betis & paha 100% bebas di depan tepi papan — NOL TEMBUS!)
        for (const [bx, bz] of [[-3.1, -4.6], [-3.1, -8.4], [3.1, -8.4]]) {
          terapkanPBR(pasang(akar, [1.55, 0.08, 0.44], '#ffffff', [bx, 0.34, bz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
          for (const kx of [-0.60, 0.60]) pasang(akar, [0.10, 0.30, 0.36], '#39404a', [bx + kx, 0.15, bz], { sudut: 0 });
        }
        for (const [px, pz] of [[-3.4, -6.5], [3.4, -6.5], [-3.6, -10.2], [3.6, -10.2]]) {
          terapkanPBR(pasang(akar, [0.82, 0.64, 0.82], '#ffffff', [px, 0.32, pz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
          pasang(akar, [0.12, 0.95, 0.12], '#6b4d35', [px, 1.02, pz], { bentuk: 'silinder', sudut: 0.2 });
          terapkanSSS(pasang(akar, [1.28, 1.15, 1.28], '#477e45', [px, 1.72, pz], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#9ed462', intensitas: 0.24 });
        }

        // Berkas Sinar Skylight Volumetrik
        const sinar = [
          pasangSinarVolumetrik(akar, [-1.0, 5.2, -5.0], { lebar: 4.4, tinggi: 10.5, warna: '#fff0cc', opasitas: 0.12, miringZ: -0.22, miringX: 0.08 }),
          pasangSinarVolumetrik(akar, [1.5, 5.4, -12.5], { lebar: 4.8, tinggi: 10.8, warna: '#ffecd0', opasitas: 0.11, miringZ: -0.20, miringX: 0.06 }),
        ];

        // ===== 15 WARGA MAL RESMI (DI JALUR KORIDOR BERSIH + 2 NAIK/TURUN ESKALATOR — NOL TEMBUS KOLAM & ESKALATOR!) =====
        resetPenghitungWarga();
        const warga = [];
        // Lantai 1: Barista Kios Boba, pengunjung di Directory & duduk di bangku
        tambahWargaKe(warga, akar, { seed: 501, peran: 'penjual', gender: 'cewek', ekspresi: 'senang' }, [3.35, 0.06, -2.55], -16, { mode: 'penjual', fasa: 0.4 });
        tambahWargaKe(warga, akar, { seed: 502, peran: 'umum', gender: 'cowok', ekspresi: 'penasaran' }, [-3.05, 0, -0.55], 175, { mode: 'ngobrol', fasa: 1.0 });
        tambahWargaKe(warga, akar, { seed: 503, peran: 'duduk', gender: 'cewek', bawaan: 'hp', ekspresi: 'senang' }, [-3.05, 0, -4.47], 16, { mode: 'duduk', yKursi: 0.40, lihatHP: true, fasa: 0.5 });
        tambahWargaKe(warga, akar, { seed: 504, peran: 'duduk', gender: 'cowok', bawaan: 'kopi', ekspresi: 'tenang' }, [3.05, 0, -8.27], -16, { mode: 'duduk', yKursi: 0.40, fasa: 1.8 });
        // 2 Penumpang Eskalator Sungguhan: kiri NAIK (x=-1.08), kanan TURUN (x=+1.08) — kaki menapak mulus di atas tangga!
        tambahWargaKe(warga, akar, { seed: 505, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-1.08, 0.08, -10.8], 180, { mode: 'eskalator', zAwal: -10.8, zAkhir: -17.2, yAwal: 0.12, yAkhir: 4.14, awalU: 0.25, kec: 0.72, fasa: 0.2 });
        tambahWargaKe(warga, akar, { seed: 507, peran: 'umum', gender: 'cewek', bawaan: 'kopi', ekspresi: 'senang' }, [1.08, 4.14, -17.2], 0, { mode: 'eskalator', zAwal: -17.2, zAkhir: -10.8, yAwal: 4.14, yAkhir: 0.12, awalU: 0.35, kec: 0.72, pegangKopi: true, fasa: 2.2 });
        // Pejalan kaki HANYA di koridor lebar kiri (x=-4.65), kanan (x=+4.75), & promenade depan (z=+3.2) -> 100% BEBAS KOLAM & ESKALATOR!
        tambahWargaKe(warga, akar, { seed: 506, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [-4.65, 0, -8.0], 180, { mode: 'jalan', sumbu: 'z', awal: -8.0, batasA: 3.2, batasB: -14.8, kec: -1.18, fasa: 1.4 });
        tambahWargaKe(warga, akar, { seed: 515, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [4.75, 0, -11.5], 0, { mode: 'jalan', sumbu: 'z', awal: -11.5, batasA: -14.8, batasB: 3.2, kec: 1.15, fasa: 0.9 });
        tambahWargaKe(warga, akar, { seed: 516, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [-2.8, 0, 3.35], 90, { mode: 'jalan', sumbu: 'x', awal: -2.8, batasA: -4.6, batasB: 4.6, kec: 1.12, fasa: 2.1 });
        // Pengunjung santai di dekat Kios Boba & Boutique (posisi aman bebas rintangan)
        tambahWargaKe(warga, akar, { seed: 508, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [1.95, 0, -0.8], -45, { mode: 'ngobrol', fasa: 2.9 });
        tambahWargaKe(warga, akar, { seed: 513, peran: 'umum', gender: 'cewek', bawaan: 'kopi', ekspresi: 'senang' }, [2.15, 0, 1.35], 70, { mode: 'ngobrol', pegangKopi: true, fasa: 1.3 });
        tambahWargaKe(warga, akar, { seed: 514, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-2.35, 0, 1.85], -65, { mode: 'ngobrol', fasa: 0.7 });
        // Lantai 2 (y = 4.14): 2 pengunjung jalan di balkon kiri/kanan + 2 di jembatan mezanin atas eskalator!
        tambahWargaKe(warga, akar, { seed: 509, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-5.75, 4.14, -5.0], 0, { mode: 'jalan', sumbu: 'z', awal: -5.0, batasA: -16.5, batasB: 2.0, kec: 1.10, fasa: 0.6 });
        tambahWargaKe(warga, akar, { seed: 510, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [5.75, 4.14, -9.5], 180, { mode: 'jalan', sumbu: 'z', awal: -9.5, batasA: 2.0, batasB: -16.5, kec: -1.15, fasa: 1.9 });
        tambahWargaKe(warga, akar, { seed: 511, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-1.8, 4.14, -18.5], 90, { mode: 'jalan', sumbu: 'x', awal: -1.8, batasA: -4.8, batasB: 4.8, kec: 1.05, fasa: 0.9 });
        tambahWargaKe(warga, akar, { seed: 512, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [2.4, 4.14, -19.2], -90, { mode: 'jalan', sumbu: 'x', awal: 2.4, batasA: 4.8, batasB: -4.8, kec: -1.08, fasa: 2.4 });
        gerakWarga(warga, 0);

        const bagian = { caustics, sinar, warga };
        _bagian.malKota = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.malKota;
        if (!b) return;
        gerakCaustics(b.caustics, T);
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 2. WARUNG KOPI KEKINIAN (INDUSTRIAL KAYU + BAR ESPRESSO + TERAS TERBUKA) ====================
    warungKopi: {
      cahaya: ['sore', 'pagi', 'malam', 'siang'],
      kamera: { dari: [2.4, 2.05, 6.4], lihat: [-0.2, 1.48, -2.6], fov: 48 },
      berdiri: [0, 0, 1.4],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Tekstur dinding bata hangat industrial
        const texBata = teksturKanvas(512, 512, (x, w, h) => {
          x.fillStyle = '#c9bdb0'; x.fillRect(0, 0, w, h);
          const rows = 12, cols = 6, bh = h / rows, bw = w / cols;
          for (let r = 0; r < rows; r++) {
            const off = (r % 2) * (bw / 2);
            for (let c = -1; c <= cols; c++) {
              const v = ((r * 17 + c * 31) % 24) - 12;
              x.fillStyle = `rgb(${156 + v},${92 + Math.floor(v * 0.6)},${72 + Math.floor(v * 0.5)})`;
              x.fillRect(c * bw + off + 3, r * bh + 3, bw - 6, bh - 6);
            }
          }
        }, 3, 2);

        // Lantai kafe luas (semen ekspos hangat + aksen kayu) & halaman luar
        terapkanPBR(pasang(akar, [14, 0.2, 12], '#ffffff', [0, -0.1, 0.2], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.36, roughness: 0.38, metalness: 0.08 });
        pasangRefleksiLantai(akar, 0, 0.0, 13, 11, 0.18);
        terapkanPBR(pasang(akar, [44, 0.2, 26], '#ffffff', [0, -0.14, -12], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.65 });

        // Dinding belakang bata hangat industrial + jendela kaca lipat lebar ke luar di sisi kanan & kiri
        terapkanPBR(pasang(akar, [8.4, 4.4, 0.26], '#ffffff', [0, 2.2, -4.8], { sudut: 0, peta: texBata }), 'plester', { normalScale: 0.68 });
        // Pilar & balok kayu plafon kafe aesthetic
        for (const px of [-6.4, -4.2, 4.2, 6.4]) {
          terapkanPBR(pasang(akar, [0.24, 4.4, 0.24], '#ffffff', [px, 2.2, -4.7], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        }
        pasang(akar, [14.4, 0.24, 12.4], '#3a332e', [0, 4.42, 0.2], { sudut: 0, garis: false });
        for (const kz of [-3.6, -1.2, 1.2, 3.6]) {
          terapkanPBR(pasang(akar, [14.0, 0.18, 0.22], '#ffffff', [0, 4.26, kz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
        }

        // Bar Espresso Panjang di Belakang (tinggi 0.90m -> barista terlihat proporsional di balik bar!)
        terapkanPBR(pasang(akar, [5.8, 0.88, 0.92], '#ffffff', [0, 0.44, -3.4], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.62 });
        pasang(akar, [6.0, 0.07, 1.04], '#ede6d8', [0, 0.91, -3.4], { sudut: 0.02 });
        // Mesin Espresso Krom 3D
        pasang(akar, [0.82, 0.50, 0.50], '#cfd6de', [-1.25, 1.19, -3.35], { sudut: 0.06 });
        pasang(akar, [0.74, 0.13, 0.42], '#2c323b', [-1.25, 1.00, -3.26], { sudut: 0.03 });
        pasang(akar, [0.22, 0.34, 0.22], '#2c323b', [-0.48, 1.11, -3.35], { bentuk: 'silinder', sudut: 0.25 }); // grinder
        // Etalase kue/pastry kaca mini di atas bar
        const vitKue = pasang(akar, [1.25, 0.50, 0.54], '#d6eef8', [1.45, 1.19, -3.35], { sudut: 0, garis: false, bayang: false });
        vitKue.material = bahanKacaRefraksi('#d6eef8', 0.28);
        for (const cx of [1.1, 1.45, 1.8]) pasang(akar, [0.22, 0.12, 0.22], '#d99a5b', [cx, 1.06, -3.35], { bentuk: 'bulat', sudut: 0.75 });

        // Papan Menu Kapur Besar "KOPI KITA" di dinding belakang bar
        pasang(akar, [3.2, 1.18, 0.08], '#4f3827', [0, 2.66, -4.64], { sudut: 0.03 });
        gambarDi(akar, [3.04, 1.04], (c, w, h) => {
          c.fillStyle = '#23292e'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#e5cf99'; c.lineWidth = 8; c.strokeRect(14, 14, w - 28, h - 28);
          c.fillStyle = '#f5d284'; c.font = 'bold 88px Georgia, serif'; c.textAlign = 'center';
          c.fillText('KOPI KITA', w / 2, h * 0.34);
          c.fillStyle = '#f5efe4'; c.font = 'bold 42px Arial';
          c.fillText('ESPRESSO  ·  LATTE  ·  MATCHA', w / 2, h * 0.66);
          c.fillStyle = '#a8c9b0'; c.font = '32px Arial';
          c.fillText('Buka Setiap Hari 08.00 - 23.00', w / 2, h * 0.86);
        }, [0, 2.66, -4.59]);

        // Deretan 5 Lampu Gantung Edison Hangat (Emissive Bloom!)
        for (const lx of [-3.2, -1.6, 0, 1.6, 3.2]) {
          pasang(akar, [0.03, 1.25, 0.03], '#262a30', [lx, 3.65, -2.1], { sudut: 0.2, garis: false });
          pasang(akar, [0.24, 0.24, 0.24], '#ffebb0', [lx, 2.98, -2.1], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }

        // 3 Set Meja Bundar Kayu Kafe (tinggi meja 0.72m -> kursi 0.48m berjarak 0.86m dari pusat meja, NOL TEMBUS!)
        const buatMejaKafe = (mx, mz) => {
          terapkanPBR(pasang(akar, [1.06, 0.07, 1.06], '#ffffff', [mx, 0.72, mz], { bentuk: 'silinder', sudut: 0.2, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
          pasang(akar, [0.12, 0.70, 0.12], '#2d333c', [mx, 0.35, mz], { bentuk: 'silinder', sudut: 0.2 });
          pasang(akar, [0.54, 0.05, 0.54], '#2d333c', [mx, 0.03, mz], { bentuk: 'silinder', sudut: 0.2 });
          // 2 cangkir kopi + piring kecil di atas meja
          pasang(akar, [0.12, 0.13, 0.12], '#faf3e4', [mx - 0.20, 0.81, mz - 0.10], { bentuk: 'silinder', sudut: 0.3 });
          pasang(akar, [0.12, 0.13, 0.12], '#c86c49', [mx + 0.22, 0.81, mz + 0.10], { bentuk: 'silinder', sudut: 0.3 });
          // 2 Kursi kafe diputar menghadap meja (±80° -> punggung karakter tepat di sandaran, NOL MENYAMPING!)
          const buatKursiKafe = (cx, cz, arahDeg) => {
            const k = kelompok();
            k.position.set(cx, 0, cz);
            k.rotation.y = arahDeg * Math.PI / 180;
            akar.add(k);
            // Dudukan permukaan atas tepat y = 0.48 (pusat 0.45, tebal 0.06)
            pasang(k, [0.50, 0.06, 0.48], '#46615a', [0, 0.45, 0], { sudut: 0.10 });
            // Sandaran lurus di belakang duduk (local z = -0.22)
            pasang(k, [0.50, 0.48, 0.06], '#46615a', [0, 0.72, -0.22], { sudut: 0.10 });
            for (const kx of [-0.19, 0.19]) for (const kz of [-0.18, 0.18]) {
              pasang(k, [0.05, 0.44, 0.05], '#2e333c', [kx, 0.22, kz], { sudut: 0.1 });
            }
          };
          buatKursiKafe(mx - 0.86, mz - 0.06, 80);
          buatKursiKafe(mx + 0.86, mz - 0.06, -80);
        };
        buatMejaKafe(0.0, -0.35);    // Meja utama tengah (Feil & teman / Cindy)
        buatMejaKafe(-3.5, -1.35);   // Meja samping kiri
        buatMejaKafe(3.5, -1.35);    // Meja samping kanan

        // Pemandangan luar teras kafe: pohon rimbun ber-SSS, motor Vespa parkir, & gedung kota
        pasangPohonRimbun(akar, kelompok, pasang, -7.8, -5.8, 1.05, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, 7.6, -5.5, 1.02, 'palem');
        pasangKendaraan2(akar, -7.2, -1.2, 0.55, 'motorVespa', '#e2b24a');
        pasangKendaraan2(akar, 7.4, -1.5, -0.75, 'sepedaKota', '#2f7d6e');
        pasangGedungTinggi(akar, pasang, tex, -9.2, -18, 5.8, 12.5, 4.8, '#e2ebf2', true);
        pasangGedungTinggi(akar, pasang, tex, 9.5, -19, 6.2, 13.5, 4.8, '#e6eef5', true);

        const sinar = [
          pasangSinarVolumetrik(akar, [-3.8, 3.4, -0.5], { lebar: 3.4, tinggi: 7.5, warna: '#ffe2ad', opasitas: 0.14, miringZ: -0.32, miringX: 0.18 }),
        ];

        // 5 Warga Kafe Resmi (1 Barista di pijakan rendah + 4 Pengunjung duduk tepat searah kursi ±80°!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 601, peran: 'penjual', gender: 'cowok', ekspresi: 'senang' }, [0.25, 0.08, -4.08], 8, { mode: 'penjual', fasa: 0.3 });
        tambahWargaKe(warga, akar, { seed: 602, peran: 'duduk', gender: 'cewek', bawaan: 'hp', ekspresi: 'senang' }, [-4.36, 0, -1.41], 80, { mode: 'duduk', yKursi: 0.50, lihatHP: true, fasa: 0.8 });
        tambahWargaKe(warga, akar, { seed: 603, peran: 'duduk', gender: 'cowok', ekspresi: 'senang' }, [-2.64, 0, -1.41], -80, { mode: 'duduk', yKursi: 0.50, fasa: 1.9 });
        tambahWargaKe(warga, akar, { seed: 604, peran: 'duduk', gender: 'cewek', ekspresi: 'tenang' }, [2.64, 0, -1.41], 80, { mode: 'duduk', yKursi: 0.50, fasa: 1.2 });
        tambahWargaKe(warga, akar, { seed: 605, peran: 'duduk', gender: 'cowok', bawaan: 'kopi', ekspresi: 'senang' }, [4.36, 0, -1.41], -80, { mode: 'duduk', yKursi: 0.50, fasa: 2.6 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.warungKopi = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.warungKopi;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 3. WARUNG BIASA PINGGIR JALAN (AUTENTIK INDONESIA) ====================
    warungBiasa: {
      cahaya: ['sore', 'pagi', 'siang', 'malam'],
      kamera: { dari: [2.5, 2.05, 8.2], lihat: [-0.2, 1.55, -1.6], fov: 48 },
      berdiri: [0, 0, 1.6],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai semen teras warung + trotoar + jalan aspal lingkungan luas
        terapkanPBR(pasang(akar, [10.5, 0.22, 5.6], '#ffffff', [0, -0.05, -1.5], { sudut: 0, garis: false, peta: tex.beton }), 'trotoar', { normalScale: 0.55 });
        terapkanPBR(pasang(akar, [46, 0.2, 6.0], '#ffffff', [0, -0.10, 2.2], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.65 });
        terapkanPBR(pasang(akar, [50, 0.2, 9.0], '#ffffff', [0, -0.12, 8.8], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.8 });
        pasangKanstin(akar, pasang, tex, 0, 4.8, 28, false);

        // Bangunan Warung Hijau-Krem Autentik + Atap Seng Miring (bersih di atas spanduk!) + Tiang Kayu
        terapkanPBR(pasang(akar, [8.6, 3.5, 3.6], '#ffffff', [0, 1.75, -4.4], { sudut: 0, peta: tex.plesterHijau }), 'plester', { normalScale: 0.52 });
        const atapSeng = pasang(akar, [9.6, 0.14, 5.4], '#5e6b78', [0, 3.56, -1.75], { sudut: 0 });
        atapSeng.rotation.x = 0.13;
        for (const tx of [-4.2, -1.4, 1.4, 4.2]) {
          terapkanPBR(pasang(akar, [0.16, 3.2, 0.16], '#ffffff', [tx, 1.60, 0.95], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.6 });
        }

        // Spanduk Kain Khas Warung Indonesia (bersih di bawah atap seng, terbaca penuh di 9:16!)
        gambarDi(akar, [5.4, 0.86], (c, w, h) => {
          c.fillStyle = '#e8b93c'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#c83e2b'; c.fillRect(14, 14, w - 28, h - 28);
          c.fillStyle = '#fff9e6'; c.font = 'bold 92px Arial'; c.textAlign = 'center';
          c.fillText('WARUNG MAS BUDI', w / 2, h * 0.46);
          c.fillStyle = '#ffe58f'; c.font = 'bold 42px Arial';
          c.fillText('NASI GORENG · GORENGAN · KOPI · ES TEH', w / 2, h * 0.80);
        }, [0, 2.52, 1.06]);

        // Etalase Kaca Lauk & Gorengan Berbingkai Aluminium + Kaleng Kerupuk Biru Ikonik!
        terapkanPBR(pasang(akar, [1.95, 0.84, 0.78], '#ffffff', [-2.25, 0.42, -1.35], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        const kacaEt = pasang(akar, [1.86, 0.68, 0.68], '#d8f0fc', [-2.25, 1.18, -1.35], { sudut: 0, garis: false, bayang: false });
        kacaEt.material = bahanKacaRefraksi('#d8f0fc', 0.24);
        // Bingkai aluminium tipis etalase + rak lauk
        for (const ex of [-3.18, -1.32]) for (const ez of [-1.69, -1.01]) {
          pasang(akar, [0.05, 0.70, 0.05], '#cfd6de', [ex, 1.18, ez], { sudut: 0 });
        }
        pasang(akar, [1.92, 0.04, 0.74], '#cfd6de', [-2.25, 1.54, -1.35], { sudut: 0 });
        for (const [lx, col] of [[-2.78, '#e3963e'], [-2.25, '#f2e8cf'], [-1.72, '#c8603a']]) {
          pasang(akar, [0.38, 0.14, 0.36], col, [lx, 0.94, -1.35], { sudut: 0.04 });
        }
        // Kaleng kerupuk biru ikonik warung Indonesia di atas etalase!
        pasang(akar, [0.30, 0.38, 0.30], '#3b7eb8', [-1.56, 1.75, -1.35], { sudut: 0 });
        pasang(akar, [0.22, 0.22, 0.02], '#f6ebd4', [-1.56, 1.75, -1.19], { bentuk: 'bulat', sudut: 0.9, garis: false });
        pasang(akar, [0.20, 0.06, 0.20], '#d4dce6', [-1.56, 1.97, -1.35], { bentuk: 'silinder', sudut: 0.2 });

        // Meja Makan Kayu Panjang + Bangku Panjang di sisi kanan warung (x = 1.25, z = -0.75)
        terapkanPBR(pasang(akar, [2.2, 0.08, 0.86], '#ffffff', [1.25, 0.74, -0.75], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.58 });
        for (const mx of [0.32, 2.18]) for (const mz of [-1.08, -0.42]) {
          pasang(akar, [0.08, 0.72, 0.08], '#5c3f2a', [mx, 0.36, mz], { sudut: 0 });
        }
        // Bangku panjang belakang & depan meja (y = 0.48)
        for (const bz of [-1.42, -0.08]) {
          terapkanPBR(pasang(akar, [2.1, 0.07, 0.38], '#ffffff', [1.25, 0.48, bz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
          for (const bx of [0.38, 2.12]) pasang(akar, [0.08, 0.46, 0.32], '#5c3f2a', [bx, 0.23, bz], { sudut: 0 });
        }
        // Gelas es teh & botol kecap di atas meja
        pasang(akar, [0.11, 0.16, 0.11], '#d98a3b', [0.85, 0.86, -0.72], { bentuk: 'silinder', sudut: 0.25 });
        pasang(akar, [0.11, 0.16, 0.11], '#d98a3b', [1.65, 0.86, -0.78], { bentuk: 'silinder', sudut: 0.25 });
        pasang(akar, [0.08, 0.20, 0.08], '#232022', [1.25, 0.88, -0.75], { bentuk: 'silinder', sudut: 0.3 });

        // Lampu bohlam hangat di bawah kanopi warung
        for (const lx of [-1.8, 1.8]) {
          pasang(akar, [0.22, 0.22, 0.22], '#fff4c8', [lx, 2.95, -0.4], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }

        // Rumah tetangga + pohon peneduh ber-SSS + motor parkir di samping warung
        terapkanPBR(pasang(akar, [4.6, 4.2, 3.4], '#ffffff', [-7.2, 2.1, -4.5], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.45 });
        terapkanPBR(pasang(akar, [5.0, 0.72, 3.8], '#ffffff', [-7.2, 4.5, -4.5], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.65 });
        terapkanPBR(pasang(akar, [4.8, 4.4, 3.4], '#ffffff', [7.4, 2.2, -4.5], { sudut: 0, peta: tex.plesterTerrakota }), 'plester', { normalScale: 0.45 });
        terapkanPBR(pasang(akar, [5.2, 0.72, 3.8], '#ffffff', [7.4, 4.7, -4.5], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.65 });
        pasangPohonRimbun(akar, kelompok, pasang, -5.8, 0.5, 1.05, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, 5.8, 0.4, 1.02, 'teduh');
        pasangKendaraan2(akar, -4.4, 2.2, 0.75, 'motorBebek', '#297a54');
        pasangKendaraan2(akar, 4.3, 2.1, -0.65, 'motorSkutik', '#2e6c94');
        pasangGedungTinggi(akar, pasang, tex, -5.0, -18, 6.0, 12.5, 4.8, '#e3edf5', true);
        pasangGedungTinggi(akar, pasang, tex, 5.5, -19, 6.2, 13.5, 4.8, '#e6eef5', false);

        const sinar = [
          pasangSinarVolumetrik(akar, [-1.2, 4.2, 1.0], { lebar: 4.0, tinggi: 9.0, warna: '#ffe2ad', opasitas: 0.13, miringZ: -0.32, miringX: 0.12 }),
        ];

        // 4 Warga Warung Resmi (Penjual + Pejalan Kaki!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 701, peran: 'penjual', gender: 'cowok', ekspresi: 'senang' }, [-2.25, 0.10, -2.18], 12, { mode: 'penjual', fasa: 0.5 });
        tambahWargaKe(warga, akar, { seed: 702, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-3.5, 0, 2.9], 90, { mode: 'jalan', sumbu: 'x', awal: -3.5, batasA: -14, batasB: 14, kec: 1.25, fasa: 0.8 });
        tambahWargaKe(warga, akar, { seed: 703, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [4.2, 0, 3.6], -90, { mode: 'jalan', sumbu: 'x', awal: 4.2, batasA: 14, batasB: -14, kec: -1.30, fasa: 1.7 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.warungBiasa = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.warungBiasa;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 4. LAPANGAN WARGA / ALUN-ALUN LUAS (TREK LARI + BASKET + TRIBUN) ====================
    lapanganWarga: {
      cahaya: ['pagi', 'sore', 'siang'],
      kamera: { dari: [2.4, 2.65, 9.2], lihat: [-0.2, 1.40, -5.5], fov: 48 },
      berdiri: [0, 0, 1.0],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Hamparan rumput alun-alun luas + Lintasan Jogging Track bata-merah mengelilingi!
        terapkanPBR(pasang(akar, [56, 0.2, 56], '#ffffff', [0, -0.14, -8], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.90 });
        // Trek lari bata merah depan & samping (lebar 3.2m!)
        terapkanPBR(pasang(akar, [30, 0.06, 3.2], '#b55a45', [0, -0.02, 0.6], { sudut: 0, garis: false }), 'aspal', { normalScale: 0.45, roughness: 0.82 });
        terapkanPBR(pasang(akar, [30, 0.06, 3.2], '#b55a45', [0, -0.02, -16.4], { sudut: 0, garis: false }), 'aspal', { normalScale: 0.45, roughness: 0.82 });
        terapkanPBR(pasang(akar, [3.2, 0.06, 20.2], '#b55a45', [-13.4, -0.02, -7.9], { sudut: 0, garis: false }), 'aspal', { normalScale: 0.45, roughness: 0.82 });
        terapkanPBR(pasang(akar, [3.2, 0.06, 20.2], '#b55a45', [13.4, -0.02, -7.9], { sudut: 0, garis: false }), 'aspal', { normalScale: 0.45, roughness: 0.82 });
        // Garis jalur putih trek lari
        for (const lz of [-0.45, 0.60, 1.65]) pasang(akar, [26, 0.01, 0.07], '#f5f0e6', [0, 0.015, lz], { sudut: 0, garis: false });

        // Lapangan Basket mini ber-garis putih lengkap di dalam alun-alun sisi kanan (x = 2.8, z = -7.6)
        terapkanPBR(pasang(akar, [7.6, 0.05, 10.6], '#356b78', [2.8, -0.01, -7.6], { sudut: 0, garis: false }), 'aspal', { normalScale: 0.35, roughness: 0.78 });
        // Garis batas & kotak paint putih lapangan basket
        pasang(akar, [7.2, 0.012, 0.08], '#f8f5ee', [2.8, 0.022, -2.5], { sudut: 0, garis: false });
        pasang(akar, [7.2, 0.012, 0.08], '#f8f5ee', [2.8, 0.022, -12.7], { sudut: 0, garis: false });
        pasang(akar, [0.08, 0.012, 10.2], '#f8f5ee', [-0.8, 0.022, -7.6], { sudut: 0, garis: false });
        pasang(akar, [0.08, 0.012, 10.2], '#f8f5ee', [6.4, 0.022, -7.6], { sudut: 0, garis: false });
        pasang(akar, [2.8, 0.012, 3.6], '#c86042', [2.8, 0.020, -10.8], { sudut: 0, garis: false });
        pasang(akar, [7.2, 0.012, 0.08], '#f8f5ee', [2.8, 0.022, -7.6], { sudut: 0, garis: false });
        // Ring Basket 3D Lengkap!
        const tiangBasket = kelompok();
        tiangBasket.position.set(2.8, 0, -12.6);
        akar.add(tiangBasket);
        pasang(tiangBasket, [0.18, 3.45, 0.18], '#353c46', [0, 1.72, 0], { bentuk: 'silinder', sudut: 0.25 });
        pasang(tiangBasket, [0.14, 0.14, 1.05], '#353c46', [0, 3.32, 0.50], { sudut: 0.2 });
        pasang(tiangBasket, [1.65, 1.08, 0.08], '#f8f5ee', [0, 3.35, 1.00], { sudut: 0 });
        pasang(tiangBasket, [0.72, 0.50, 0.09], '#d14b3a', [0, 3.22, 1.01], { sudut: 0, garis: false });
        pasang(tiangBasket, [0.54, 0.06, 0.54], '#e0582c', [0, 3.00, 1.32], { bentuk: 'silinder', sudut: 0.4 });
        const jaringB = pasang(tiangBasket, [0.42, 0.46, 0.42], '#faf6ee', [0, 2.75, 1.32], { bentuk: 'silinder', sudut: 0.3, garis: false, bayang: false });
        jaringB.material.transparent = true; jaringB.material.opacity = 0.55;

        // Tribun Beton Bertingkat 3 Trap di kiri-belakang (x = -4.6, z = -12.2) + Papan Alun-Alun!
        for (let i = 0; i < 3; i++) {
          pasang(akar, [7.6, 0.44, 0.85], '#d8d0c2', [-4.6, 0.22 + i * 0.44, -11.4 - i * 0.82], { sudut: 0 });
        }
        pasang(akar, [0.12, 2.4, 0.12], '#3a424d', [-6.6, 1.2, -10.2], { bentuk: 'silinder', sudut: 0.3 });
        pasang(akar, [0.12, 2.4, 0.12], '#3a424d', [-2.6, 1.2, -10.2], { bentuk: 'silinder', sudut: 0.3 });
        gambarDi(akar, [4.2, 0.72], (c, w, h) => {
          c.fillStyle = '#2d5a4c'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#f2c94c'; c.lineWidth = 12; c.strokeRect(10, 10, w - 20, h - 20);
          c.fillStyle = '#ffffff'; c.font = 'bold 74px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('ALUN-ALUN KOTA', w / 2, h / 2 + 4);
        }, [-4.6, 2.15, -10.14]);

        // Bangku pinggir trek lari + lampu taman + pohon peneduh & palem penuh + gedung cakrawala
        pasangBangkuTrotoar(akar, kelompok, pasang, tex, -3.5, -1.6, 0);
        pasangBangkuTrotoar(akar, kelompok, pasang, tex, 3.5, -1.6, 0);
        for (const lx of [-8.0, 0.0, 8.0]) {
          pasang(akar, [0.12, 4.4, 0.12], '#343b44', [lx, 2.2, -14.8], { bentuk: 'silinder', sudut: 0.3 });
          pasang(akar, [0.34, 0.34, 0.34], '#fff4c8', [lx, 4.48, -14.8], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }
        for (const [px, pz, sc, tp] of [
          [-11.5, -18.5, 1.2, 'teduh'], [-6.5, -19.2, 1.15, 'teduh'], [-1.2, -19.5, 1.22, 'palem'],
          [4.2, -19.0, 1.18, 'teduh'], [9.5, -18.5, 1.16, 'palem'], [-15.8, -8.5, 1.15, 'teduh'], [15.8, -8.5, 1.15, 'palem'],
        ]) pasangPohonRimbun(akar, kelompok, pasang, px, pz, sc, tp);

        pasangGedungTinggi(akar, pasang, tex, -12.0, -28, 6.8, 15.0, 5.2, '#e3edf5', true);
        pasangGedungTinggi(akar, pasang, tex, -3.2, -30, 6.5, 14.0, 5.2, '#e8eff5', false);
        pasangGedungTinggi(akar, pasang, tex, 5.4, -29, 6.6, 16.0, 5.2, '#e2ebf2', true);
        pasangGedungTinggi(akar, pasang, tex, 13.5, -28, 6.4, 14.5, 5.0, '#e6eef5', false);

        const sinar = [
          pasangSinarVolumetrik(akar, [-2.5, 5.2, -7.5], { lebar: 5.4, tinggi: 11.5, warna: '#ffe6b8', opasitas: 0.14, miringZ: -0.34, miringX: 0.10 }),
          pasangSinarVolumetrik(akar, [3.8, 5.5, -11.5], { lebar: 5.0, tinggi: 11.2, warna: '#ffdfa8', opasitas: 0.12, miringZ: -0.32, miringX: 0.08 }),
        ];

        // 5 Warga Alun-Alun Resmi (jogging di trek, duduk di bangku, ngobrol!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 801, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [-5.5, 0, 1.15], 90, { mode: 'jalan', sumbu: 'x', awal: -5.5, batasA: -13, batasB: 13, kec: 1.85, fasa: 0.3 });
        tambahWargaKe(warga, akar, { seed: 802, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [6.0, 0, 0.05], -90, { mode: 'jalan', sumbu: 'x', awal: 6.0, batasA: 13, batasB: -13, kec: -1.75, fasa: 1.4 });
        tambahWargaKe(warga, akar, { seed: 803, peran: 'duduk', gender: 'cewek', bawaan: 'hp', ekspresi: 'tenang' }, [-3.5, 0, -1.54], 8, { mode: 'duduk', yKursi: 0.49, lihatHP: true, fasa: 0.7 });
        tambahWargaKe(warga, akar, { seed: 804, peran: 'duduk', gender: 'cowok', ekspresi: 'senang' }, [3.5, 0, -1.54], -10, { mode: 'duduk', yKursi: 0.49, fasa: 2.0 });
        tambahWargaKe(warga, akar, { seed: 805, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [3.2, 0, -7.5], 25, { mode: 'ngobrol', fasa: 1.1 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.lapanganWarga = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.lapanganWarga;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 5. TAMAN KOTA LUAS BERKOLAM, JEMBATAN KAYU & GAZEBO ====================
    tamanKota: {
      cahaya: ['sore', 'pagi', 'siang', 'malam'],
      kamera: { dari: [2.6, 2.75, 7.2], lihat: [-0.2, 0.90, -5.2], fov: 48 },
      berdiri: [0, 0, 1.0],
      bangun: ({ akar, pasang, kelompok, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Hamparan rumput taman luas + jalur batu alam depan kolam
        terapkanPBR(pasang(akar, [54, 0.2, 54], '#ffffff', [0, -0.12, -8], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.90 });
        terapkanPBR(pasang(akar, [36, 0.2, 4.2], '#ffffff', [0, -0.095, 0.55], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.72, roughness: 0.78 });
        pasangKanstin(akar, pasang, tex, 0, -1.56, 32, false);
        pasangKanstin(akar, pasang, tex, 0, 2.66, 32, false);

        // Kolam Taman Besar Terbuka (4 bibir batu + dasar biru toska + air caustics berkilau + daun teratai!)
        pasang(akar, [13.6, 0.24, 0.34], '#c8bfb0', [0, 0.12, -2.55], { sudut: 0 });
        pasang(akar, [13.6, 0.24, 0.34], '#c8bfb0', [0, 0.12, -8.45], { sudut: 0 });
        pasang(akar, [0.34, 0.24, 6.24], '#c8bfb0', [-6.63, 0.12, -5.5], { sudut: 0 });
        pasang(akar, [0.34, 0.24, 6.24], '#c8bfb0', [6.63, 0.12, -5.5], { sudut: 0 });
        pasang(akar, [12.9, 0.08, 5.6], '#247299', [0, 0.05, -5.5], { sudut: 0, garis: false });
        const caustics = [
          pasangGenanganCaustics(akar, 0, -5.5, 12.7, 5.4, { y: 0.15, warnaAir: '#5ec8f0', opasitasRef: 0.88, opasitasCaustics: 0.68, opasitasBasah: 0.06 }),
        ];
        // Daun teratai & bunga lotus mengapung di kolam
        for (const [lx, lz, bunga] of [[0.6, -4.4, true], [1.4, -4.9, false], [-0.4, -6.4, true], [2.4, -6.0, true], [-4.8, -4.2, false]]) {
          pasang(akar, [0.58, 0.03, 0.58], '#468a4d', [lx, 0.17, lz], { bentuk: 'silinder', sudut: 0.2, garis: false });
          if (bunga) pasang(akar, [0.18, 0.12, 0.18], '#f59eb2', [lx, 0.23, lz], { bentuk: 'bulat', sudut: 0.85, garis: false });
        }

        // Jembatan Kayu Lengkung Berpagar melintasi sisi kiri kolam (x = -2.4, z = -5.5)
        const jmb = kelompok();
        jmb.position.set(-2.4, 0, -5.5);
        akar.add(jmb);
        for (let i = -4; i <= 4; i++) {
          const yArc = 0.24 + Math.cos((i / 4) * (Math.PI / 2)) * 0.62;
          terapkanPBR(pasang(jmb, [1.85, 0.10, 0.72], '#ffffff', [0, yArc, i * 0.70], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.58 });
          for (const sx of [-0.88, 0.88]) {
            pasang(jmb, [0.08, 0.82, 0.08], '#63432b', [sx, yArc + 0.42, i * 0.70], { sudut: 0 });
          }
        }
        // Pegangan lengkung jembatan
        for (const sx of [-0.88, 0.88]) {
          pasang(jmb, [0.10, 0.08, 6.0], '#7a5234', [sx, 1.18, 0], { sudut: 0 });
        }

        // Gazebo Kayu Beratap Genteng Limasan di tepi kanan belakang kolam (x = 3.5, z = -7.6)
        const gaz = kelompok();
        gaz.position.set(3.5, 0, -7.6);
        akar.add(gaz);
        terapkanPBR(pasang(gaz, [3.2, 0.24, 3.2], '#ffffff', [0, 0.12, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        for (const gx of [-1.35, 1.35]) for (const gz of [-1.35, 1.35]) {
          terapkanPBR(pasang(gaz, [0.16, 2.65, 0.16], '#ffffff', [gx, 1.45, gz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        }
        buatAtapLimasan(gaz, [4.2, 1.05, 4.2], [0, 3.25, 0], tex.genteng, 0.08);
        pasang(gaz, [0.24, 0.24, 0.24], '#fff2c2', [0, 2.55, 0], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });

        // Bangku Taman Utama di Tengah Depan Kolam (z = -1.45, y = 0.49 -> Feil & Cindy duduk romantis!)
        pasangBangkuTrotoar(akar, kelompok, pasang, tex, 0.0, -1.45, 0);
        pasangBangkuTrotoar(akar, kelompok, pasang, tex, 4.8, -1.45, -0.15);

        // Lampu Taman Klasik Hangat (Emissive Bloom!) & Rumpun Bunga Warna-Warni
        for (const lx of [-2.3, 2.3, -6.5, 6.5]) {
          pasang(akar, [0.10, 3.25, 0.10], '#343b44', [lx, 1.62, -1.95], { bentuk: 'silinder', sudut: 0.3 });
          pasang(akar, [0.28, 0.28, 0.28], '#fff2c2', [lx, 3.32, -1.95], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
          const halo = pasang(akar, [0.50, 0.50, 0.50], '#ffdfa0', [lx, 3.32, -1.95], { bentuk: 'bulat', sudut: 0.95, sinar: true, garis: false, bayang: false });
          halo.material.transparent = true; halo.material.opacity = 0.14;
        }
        for (const [fx, fz, col] of [
          [-2.8, -2.05, '#f08c9a'], [-1.4, -2.08, '#f5d06e'], [1.4, -2.08, '#f08c9a'], [2.8, -2.05, '#faf0d7'],
          [-5.2, -2.1, '#f5d06e'], [5.5, -2.1, '#f08c9a'], [-3.8, 3.1, '#f5d06e'], [3.5, 3.1, '#f08c9a'],
        ]) {
          pasang(akar, [0.54, 0.28, 0.54], '#4b8045', [fx, 0.14, fz], { bentuk: 'bulat', sudut: 0.88, garis: false });
          pasang(akar, [0.16, 0.16, 0.16], col, [fx + 0.08, 0.30, fz + 0.05], { bentuk: 'bulat', sudut: 0.9, garis: false });
        }

        // Barisan Pohon Rimbun & Palem Ber-SSS + Siluet Gedung Kota
        for (const [px, pz, sc, tp] of [
          [-8.2, -9.8, 1.25, 'teduh'], [-2.6, -11.2, 1.22, 'teduh'], [1.5, -11.6, 1.18, 'palem'],
          [8.0, -9.5, 1.24, 'teduh'], [-10.5, -4.5, 1.12, 'palem'], [10.2, -4.2, 1.14, 'teduh'],
        ]) pasangPohonRimbun(akar, kelompok, pasang, px, pz, sc, tp);
        pasangGedungTinggi(akar, pasang, tex, -10.5, -25, 6.4, 14.5, 5.2, '#e6e2dc', true);
        pasangGedungTinggi(akar, pasang, tex, -1.8, -28, 6.6, 13.0, 5.2, '#eae3da', false);
        pasangGedungTinggi(akar, pasang, tex, 8.2, -26, 6.8, 15.5, 5.2, '#e6e2dc', true);

        const sinar = [
          pasangSinarVolumetrik(akar, [-2.2, 4.6, -4.5], { lebar: 4.8, tinggi: 10.5, warna: '#ffd796', opasitas: 0.16, miringZ: -0.36, miringX: 0.10 }),
          pasangSinarVolumetrik(akar, [2.8, 5.0, -6.5], { lebar: 5.0, tinggi: 11.0, warna: '#ffcf88', opasitas: 0.14, miringZ: -0.34, miringX: 0.10 }),
        ];

        // 4 Pengunjung Taman Santai (di jalur jauh & bangku samping)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 901, peran: 'duduk', gender: 'cewek', ekspresi: 'senang' }, [4.8, 0, -1.39], -18, { mode: 'duduk', yKursi: 0.49, fasa: 0.5 });
        tambahWargaKe(warga, akar, { seed: 902, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [-6.5, 0, 1.65], 90, { mode: 'jalan', sumbu: 'x', awal: -6.5, batasA: -14, batasB: 14, kec: 1.15, fasa: 0.9 });
        tambahWargaKe(warga, akar, { seed: 903, peran: 'umum', gender: 'cewek', bawaan: 'kopi', ekspresi: 'senang' }, [5.8, 0, 2.05], -90, { mode: 'jalan', sumbu: 'x', awal: 5.8, batasA: 14, batasB: -14, kec: -1.10, pegangKopi: true, fasa: 2.1 });
        gerakWarga(warga, 0);

        const bagian = { caustics, sinar, warga };
        _bagian.tamanKota = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.tamanKota;
        if (!b) return;
        gerakCaustics(b.caustics, T);
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 6. BALAI DESA / PENDOPO NUSANTARA (ATAP LIMASAN + TIANG BENDERA) ====================
    balaiDesa: {
      cahaya: ['pagi', 'siang', 'sore', 'malam'],
      kamera: { dari: [2.6, 2.45, 11.4], lihat: [-0.4, 2.35, -3.0], fov: 48 },
      berdiri: [0, 0, 2.2],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Halaman Paving Luas Balai Desa + Rumput tepi & jalan desa di depan
        terapkanPBR(pasang(akar, [44, 0.2, 34], '#ffffff', [0, -0.10, 2.0], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.68 });
        terapkanPBR(pasang(akar, [54, 0.2, 20], '#ffffff', [0, -0.14, -14], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.62 });

        // Panggung Teras Pendopo Balai Desa (y atas = 0.24) + Tangga Masuk Depan
        terapkanPBR(pasang(akar, [11.6, 0.30, 7.4], '#ffffff', [0, 0.09, -4.4], { sudut: 0.02, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.4, roughness: 0.38 });
        pasang(akar, [3.6, 0.14, 0.65], '#dcd2c2', [0, 0.07, -0.45], { sudut: 0.02, garis: false });

        // Dinding Ruang Kantor Belakang Pendopo (plester krem bersih + pintu kayu ganda + jendela)
        terapkanPBR(pasang(akar, [10.6, 3.6, 3.2], '#ffffff', [0, 2.04, -7.2], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.48 });
        terapkanPBR(pasang(akar, [1.65, 2.25, 0.10], '#ffffff', [0, 1.36, -5.58], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.6 });
        for (const jx of [-3.2, 3.2]) pasang(akar, [1.85, 1.25, 0.10], '#ffffff', [jx, 1.85, -5.58], { sudut: 0, peta: tex.kaca });

        // 6 Pilar Kayu Pendopo Nusantara Kokoh Berumpak Batu
        for (const px of [-4.8, -1.8, 1.8, 4.8]) {
          pasang(akar, [0.44, 0.32, 0.44], '#54585e', [px, 0.40, -1.1], { sudut: 0.06 }); // umpak batu
          terapkanPBR(pasang(akar, [0.28, 3.15, 0.28], '#ffffff', [px, 2.08, -1.1], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.65 });
        }
        for (const px of [-4.8, 4.8]) {
          pasang(akar, [0.44, 0.32, 0.44], '#54585e', [px, 0.40, -4.4], { sudut: 0.06 });
          terapkanPBR(pasang(akar, [0.28, 3.15, 0.28], '#ffffff', [px, 2.08, -4.4], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.65 });
        }

        // Balok kayu blandar atas penghubung pilar pendopo (y = 3.64)
        terapkanPBR(pasang(akar, [10.4, 0.24, 0.30], '#ffffff', [0, 3.64, -1.1], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.65 });
        for (const bx of [-4.8, 4.8]) {
          terapkanPBR(pasang(akar, [0.30, 0.24, 6.8], '#ffffff', [bx, 3.64, -4.4], { sudut: 0.04, peta: tex.kayu }), 'kayu', { normalScale: 0.65 });
        }

        // Atap Limasan / Joglo Bertingkat Khas Nusantara (4-sisi miring rapi, genteng terakota PBR!)
        buatAtapLimasan(akar, [13.2, 1.08, 9.6], [0, 4.28, -4.4], tex.genteng, 0.52);
        buatAtapLimasan(akar, [7.2, 1.55, 5.4], [0, 5.52, -4.4], tex.genteng, 0.14);
        // Lis bubungan genteng di puncak atap joglo
        pasang(akar, [1.45, 0.18, 0.26], '#8f3f2a', [0, 6.32, -4.4], { sudut: 0.06 });

        // Papan Nama Resmi "BALAI DESA HARAPAN" di Fasad Pendopo
        pasang(akar, [4.6, 0.78, 0.10], '#4a3220', [0, 3.35, -0.96], { sudut: 0.04 });
        gambarDi(akar, [4.42, 0.66], (c, w, h) => {
          c.fillStyle = '#244b3c'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#e8c468'; c.lineWidth = 12; c.strokeRect(10, 10, w - 20, h - 20);
          c.fillStyle = '#fff9eb'; c.font = 'bold 82px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('BALAI DESA HARAPAN', w / 2, h / 2 + 4);
        }, [0, 3.35, -0.90]);

        // Lampu Gantung Pendopo Hangat (Emissive Bloom!)
        for (const lx of [-2.8, 0, 2.8]) {
          pasang(akar, [0.04, 0.55, 0.04], '#2e2620', [lx, 3.35, -2.8], { sudut: 0.2, garis: false });
          pasang(akar, [0.28, 0.28, 0.28], '#fff3c4', [lx, 3.02, -2.8], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }

        // Tiang Bendera Merah Putih di Halaman Kiri Depan (x = -2.35, z = 2.4 -> terlihat megah di 9:16!)
        pasang(akar, [0.80, 0.34, 0.80], '#e5dfd2', [-2.35, 0.17, 2.4], { sudut: 0.04 });
        pasang(akar, [0.09, 5.2, 0.09], '#dce2ea', [-2.35, 2.85, 2.4], { bentuk: 'silinder', sudut: 0.3 });
        // Bendera Merah Putih berkibar lembut
        const bendera = kelompok();
        bendera.position.set(-2.30, 4.92, 2.4);
        akar.add(bendera);
        pasang(bendera, [1.22, 0.40, 0.03], '#d62828', [0.61, 0.20, 0], { sudut: 0.04, garis: false });
        pasang(bendera, [1.22, 0.40, 0.03], '#fbf9f5', [0.61, -0.20, 0], { sudut: 0.04, garis: false });

        // Pot Tanaman Hias, Bangku Halaman, Pohon Beringin/Teduh Besar Ber-SSS, & Motor Parkir
        for (const px of [-2.6, 2.6]) {
          pasang(akar, [0.52, 0.46, 0.52], '#b56345', [px, 0.23, -0.55], { bentuk: 'silinder', sudut: 0.25 });
          terapkanSSS(pasang(akar, [0.76, 0.62, 0.76], '#4d8246', [px, 0.68, -0.55], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#9ed462', intensitas: 0.22 });
        }
        pasangBangkuTrotoar(akar, kelompok, pasang, tex, 4.2, 2.2, -0.35);
        pasangPohonRimbun(akar, kelompok, pasang, -8.2, -3.5, 1.35, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, 8.2, -3.2, 1.28, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, -5.5, -12.5, 1.20, 'palem');
        pasangPohonRimbun(akar, kelompok, pasang, 5.8, -12.2, 1.22, 'palem');
        pasangKendaraan2(akar, 5.8, 3.6, -0.8, 'motorBebek', '#297a54');
        pasangMobilKota(akar, kelompok, pasang, -7.2, 5.2, 0.35, '#e5e1d6', 'mpvKeluarga');

        // Rumah warga di kiri-kanan kejauhan
        terapkanPBR(pasang(akar, [4.6, 3.8, 3.2], '#ffffff', [-11.5, 1.9, -9.5], { sudut: 0, peta: tex.plesterHijau }), 'plester', { normalScale: 0.45 });
        terapkanPBR(pasang(akar, [5.0, 0.68, 3.6], '#ffffff', [-11.5, 4.1, -9.5], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.6 });
        terapkanPBR(pasang(akar, [4.8, 4.0, 3.2], '#ffffff', [11.8, 2.0, -9.5], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.45 });
        terapkanPBR(pasang(akar, [5.2, 0.68, 3.6], '#ffffff', [11.8, 4.3, -9.5], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.6 });

        const sinar = [
          pasangSinarVolumetrik(akar, [-2.0, 5.0, -1.5], { lebar: 4.8, tinggi: 10.5, warna: '#ffe6b8', opasitas: 0.14, miringZ: -0.34, miringX: 0.10 }),
        ];

        // 4 Warga Balai Desa Resmi (mengobrol di pendopo & halaman!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 951, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [-1.6, 0.24, -2.6], 35, { mode: 'ngobrol', fasa: 0.4 });
        tambahWargaKe(warga, akar, { seed: 952, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [-0.5, 0.24, -2.8], -40, { mode: 'ngobrol', fasa: 1.5 });
        tambahWargaKe(warga, akar, { seed: 953, peran: 'duduk', gender: 'cowok', bawaan: 'hp', ekspresi: 'tenang' }, [4.2, 0, 2.25], -22, { mode: 'duduk', yKursi: 0.49, lihatHP: true, fasa: 0.9 });
        tambahWargaKe(warga, akar, { seed: 954, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-5.2, 0, 4.2], 90, { mode: 'jalan', sumbu: 'x', awal: -5.2, batasA: -13, batasB: 13, kec: 1.20, fasa: 1.8 });
        gerakWarga(warga, 0);

        const bagian = { bendera, sinar, warga };
        _bagian.balaiDesa = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.balaiDesa;
        if (!b) return;
        if (b.bendera) b.bendera.rotation.y = Math.sin(T * 2.8) * 0.18;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },
  };
}
