// DUNIA PART 05 — 4 LOKASI BARU KHUSUS "PART 05 — JARAK YANG BELUM TERASA & KEPUTUSAN TENGAH MALAM"
// 1. tokoRetailManado — Toko retail modern tempat Cindy bekerja di Manado (rak produk rapi, kasir rendah anti-kepala-melayang, siang & malam!)
// 2. kotaManado       — Boulevard pesisir Kota Manado (pohon kelapa, jalan aspal pesisir, kafe/ruko Manado, laut Teluk Manado & siluet Pulau Manado Tua!)
// 3. kabinPesawat     — Interior kabin pesawat malam (jendela oval malam berbintang, kursi pesawat dangkal anti-tembus kaki, lampu baca hangat!)
// 4. kamarVero        — Kamar/ruang santai Kak Vero (palet sage-krem hangat, rak buku, kursi empuk dangkal anti-tembus, lampu lantai hangat!)
import * as THREE from './mesin/lib/three.module.js';
import { terapkanPBR } from './efek.js';
import { buatWargaKota, gerakWarga, resetPenghitungWarga } from './warga.js';

export function buatDuniaPart5(helpers) {
  const { buatTekstur, pasangKanstin, pasangMobilKota, pasangKendaraan2 } = helpers;
  const _bagian = {};

  const tambahWargaKe = (daftar, akar, opsi, pos, arahDeg, cfg) => {
    const { tokoh, ekspresi } = buatWargaKota(opsi);
    akar.add(tokoh.akar);
    const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
    daftar.push(item);
    return item;
  };

  // Pembantu pohon kelapa tropis pesisir Manado (batang melengkung tipis + pelepah daun kipas rapi — TANPA menembus bangunan!)
  function pasangPohonKelapa(akar, kelompok, pasang, x, z, skala = 1.0, condong = 0.08) {
    const g = kelompok();
    g.position.set(x, 0, z);
    g.scale.setScalar(skala);
    akar.add(g);

    // Batang kelapa beruas sedikit melengkung
    const ruas = 6;
    let cx = 0, cy = 0;
    for (let i = 0; i < ruas; i++) {
      const h = 0.82;
      const r = 0.14 - i * 0.011;
      const tilt = condong * (i + 0.5);
      const nx = cx + Math.sin(tilt) * h * 0.5;
      const ny = cy + Math.cos(tilt) * h * 0.5;
      const seg = pasang(g, [r * 2, h + 0.04, r * 2], i % 2 === 0 ? '#7c5d43' : '#6c4f38', [nx, ny, 0], { bentuk: 'prisma', sudut: 0.25 });
      seg.rotation.z = -tilt;
      cx += Math.sin(tilt) * h;
      cy += Math.cos(tilt) * h;
    }

    // Buah kelapa di mahkota atas
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1;
      pasang(g, [0.18, 0.20, 0.18], '#5c4b28', [cx + Math.cos(a) * 0.16, cy - 0.10, Math.sin(a) * 0.16], { bentuk: 'bulat', sudut: 0.85 });
    }

    // 7 pelepah daun kelapa menjuntai tropis
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + 0.3;
      const pelepah = kelompok();
      pelepah.position.set(cx, cy + 0.04, 0);
      pelepah.rotation.y = a;
      g.add(pelepah);
      // Pangkal daun naik
      const d1 = pasang(pelepah, [0.95, 0.07, 0.34], k % 2 === 0 ? '#2f7a44' : '#3a8c4e', [0.46, 0.18, 0], { sudut: 0.15 });
      d1.rotation.z = 0.24;
      // Ujung daun melengkung turun
      const d2 = pasang(pelepah, [0.92, 0.06, 0.28], k % 2 === 0 ? '#3d8f52' : '#4a9e5c', [1.26, 0.04, 0], { sudut: 0.15 });
      d2.rotation.z = -0.34;
    }
    return g;
  }

  return {
    // ==================== 1. TOKO RETAIL MANADO (TEMPAT KERJA BARU CINDY) ====================
    tokoRetailManado: {
      cahaya: ['dalam', 'kamarMalam', 'siang'],
      kamera: { dari: [0.15, 1.56, 3.10], lihat: [0.0, 1.10, -1.20], fov: 46 },
      berdiri: [0.35, 0, -0.45],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai keramik toko retail terang & bersih
        terapkanPBR(pasang(akar, [10.0, 0.20, 9.0], '#f4f5f7', [0, -0.10, -0.8], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.25, roughness: 0.34 });

        // Dinding belakang, kiri, kanan (nuansa retail modern putih-biru muda-kayu terang)
        terapkanPBR(pasang(akar, [10.0, 4.0, 0.22], '#eef2f6', [0, 2.0, -4.65], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.25 });
        // Pita warna brand retail (biru-teal segar) di dinding atas
        pasang(akar, [10.0, 0.42, 0.26], '#297299', [0, 3.25, -4.62], { sudut: 0 });
        pasang(akar, [10.0, 0.10, 0.27], '#f0b44c', [0, 3.00, -4.61], { sudut: 0 });

        terapkanPBR(pasang(akar, [0.22, 4.0, 9.0], '#e6ecf2', [-4.85, 2.0, -0.8], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.25 });
        terapkanPBR(pasang(akar, [0.22, 4.0, 9.0], '#e6ecf2', [4.85, 2.0, -0.8], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.25 });

        // Plafon & 4 panel lampu LED toko terang (emissive!)
        pasang(akar, [10.0, 0.16, 9.0], '#f8fafc', [0, 3.96, -0.8], { sudut: 0, garis: false });
        for (const lx of [-2.2, 2.2]) for (const lz of [-2.6, 0.2]) {
          pasang(akar, [1.55, 0.06, 0.48], '#fffdf5', [lx, 3.86, lz], { sudut: 0.02, sinar: true, garis: false });
        }

        // Papan nama toko retail di dinding belakang tengah
        pasang(akar, [3.60, 0.68, 0.08], '#1f5678', [0.0, 3.25, -4.46], { sudut: 0.04 });
        gambarDi(akar, [3.46, 0.56], (c, w, h) => {
          c.fillStyle = '#1f5678'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#f0b44c'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16);
          c.fillStyle = '#ffffff'; c.font = 'bold 46px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('BINTANG MART · MANADO', w / 2, h * 0.44);
          c.fillStyle = '#f6d27a'; c.font = 'bold 22px Arial, sans-serif';
          c.fillText('RETAIL & MINIMARKET HARIAN', w / 2, h * 0.78);
        }, [0.0, 3.25, -4.40]);

        // ===== RAK GONDOLA DISPLAY PRODUK RETAIL (kiri-belakang, tengah-belakang, kanan-belakang) =====
        const warnaProduk = ['#d9534f', '#f0ad4e', '#4b9cd3', '#5cb85c', '#e67e96', '#7b68ee', '#f5e1a4', '#40a89b'];
        const buatRak = (rx, rz, lebar, rotY = 0) => {
          const rak = kelompok();
          rak.position.set(rx, 0, rz);
          rak.rotation.y = rotY;
          akar.add(rak);
          // Papan belakang rak + alas
          pasang(rak, [lebar, 2.05, 0.08], '#dde4ec', [0, 1.04, -0.22], { sudut: 0.02 });
          pasang(rak, [lebar + 0.04, 0.14, 0.54], '#2e6f95', [0, 0.07, 0], { sudut: 0.02 });
          // 4 tingkat ambalan + kotak/botol produk warna-warni rapi
          let pi = Math.abs(Math.round(rx * 3 + rz * 2));
          for (let lv = 0; lv < 4; lv++) {
            const sy = 0.48 + lv * 0.44;
            pasang(rak, [lebar, 0.045, 0.46], '#f7f9fb', [0, sy, 0.02], { sudut: 0.01 });
            // Strip label harga kuning tipis
            pasang(rak, [lebar, 0.032, 0.02], '#f2c14e', [0, sy, 0.25], { sudut: 0, garis: false });
            // Produk rapi di atas ambalan
            const jumlah = Math.floor(lebar / 0.28);
            for (let k = 0; k < jumlah; k++) {
              const px = -lebar / 2 + 0.18 + k * ((lebar - 0.36) / Math.max(1, jumlah - 1));
              const col = warnaProduk[(pi++) % warnaProduk.length];
              const isBotol = (pi % 3 === 0);
              const ph = isBotol ? 0.24 : 0.26;
              pasang(rak, [isBotol ? 0.12 : 0.18, ph, 0.16], col, [px, sy + 0.025 + ph / 2, 0.04], {
                bentuk: isBotol ? 'prisma' : 'balok',
                sudut: 0.04,
              });
            }
          }
          // Papan kategori atas rak
          pasang(rak, [lebar * 0.65, 0.22, 0.05], '#2e6f95', [0, 2.18, -0.18], { sudut: 0.02 });
          return rak;
        };

        buatRak(-1.90, -3.90, 2.40, 0);
        buatRak(1.75, -3.90, 2.60, 0);
        // Rak sisi kanan menghadap lorong tengah (terlihat jelas di frame 9:16!)
        buatRak(2.45, -1.75, 2.40, -Math.PI / 2);
        // Rak display promo rendah sisi kiri-belakang (tidak menghalangi Cindy!)
        buatRak(-3.20, -1.85, 2.20, Math.PI / 2);

        // ===== MEJA KASIR RENDAH & MODERN DI SISI KIRI (x=-1.65, z=-1.55 — TINGGI 0.84m & TANPA NPC TERSEMBUNYI!) =====
        const kasir = kelompok();
        kasir.position.set(-1.65, 0, -1.55);
        akar.add(kasir);
        terapkanPBR(pasang(kasir, [1.55, 0.82, 0.64], '#ffffff', [0, 0.41, 0], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.35 });
        pasang(kasir, [1.59, 0.06, 0.68], '#297299', [0, 0.84, 0], { sudut: 0.02 });
        // Monitor POS kasir & scanner kecil
        pasang(kasir, [0.34, 0.26, 0.05], '#262d38', [-0.36, 1.06, -0.06], { sudut: 0.02 });
        pasang(kasir, [0.28, 0.20, 0.02], '#59b5e6', [-0.36, 1.06, -0.03], { sudut: 0, sinar: true, garis: false });
        pasang(kasir, [0.06, 0.16, 0.06], '#262d38', [-0.36, 0.92, -0.06], { sudut: 0.02 });
        // Keranjang belanja hijau & promo meja kecil
        pasang(kasir, [0.34, 0.20, 0.26], '#3a9d6e', [0.38, 0.97, 0.04], { sudut: 0.04 });

        // Jendela kaca etalase di dinding kiri depan (cahaya luar kota Manado)
        pasang(akar, [0.10, 2.20, 2.60], '#9ec8e2', [-4.72, 1.65, 0.60], { sudut: 0 });
        pasang(akar, [0.14, 0.08, 2.66], '#2e3846', [-4.72, 2.75, 0.60], { sudut: 0 });
        pasang(akar, [0.14, 0.08, 2.66], '#2e3846', [-4.72, 0.55, 0.60], { sudut: 0 });

        // 2 pembeli santai di lorong belakang (bisa disembunyikan saat adegan lembur malam!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { gender: 'cewek', ekspresi: 'tenang', bawaan: 'belanja' }, [1.55, 0, -2.95], 150, { mode: 'ngobrol', fasa: 0.5 });
        tambahWargaKe(warga, akar, { gender: 'cowok', ekspresi: 'penasaran', bawaan: 'hp' }, [-1.35, 0, -3.10], -165, { mode: 'hp', fasa: 1.8 });

        const bagian = { kasir, warga };
        _bagian.tokoRetailManado = bagian;
        return bagian;
      },
      gerak: (T) => {
        const b = _bagian.tokoRetailManado;
        if (b?.warga) gerakWarga(b.warga, T);
      },
    },

    // ==================== 2. KOTA MANADO — BOULEVARD PESISIR & PULAU MANADO TUA ====================
    kotaManado: {
      cahaya: ['pagi', 'siang', 'sore', 'malam'],
      kamera: { dari: [0.30, 1.68, 5.40], lihat: [0.0, 1.25, -4.50], fov: 46 },
      berdiri: [0.20, 0, 1.20],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // ===== 1. LAUT TELUK MANADO & SILUET IKONIK PULAU MANADO TUA DI CAKRAWALA BELAKANG =====
        // Laut biru-toska berkilau mulai z = -9.5 sampai z = -75
        const lautMat = new THREE.MeshStandardMaterial({
          color: '#2d84a8',
          roughness: 0.22,
          metalness: 0.28,
        });
        const laut = new THREE.Mesh(new THREE.PlaneGeometry(140, 68), lautMat);
        laut.rotation.x = -Math.PI / 2;
        laut.position.set(0, -0.35, -43.5);
        akar.add(laut);

        // Garis kilau ombak putih halus di tepi tanggul Boulevard
        pasang(akar, [110, 0.04, 0.55], '#b8e4f2', [0, -0.32, -9.85], { sudut: 0, garis: false, bayang: false });

        // Siluet Pulau Manado Tua (kerucut gunung vulkanik ikonik di tengah Teluk Manado!)
        const pulauMat = new THREE.MeshLambertMaterial({ color: '#4c758c' });
        const manadoTua = new THREE.Mesh(new THREE.ConeGeometry(11.5, 9.8, 12), pulauMat);
        manadoTua.position.set(5.5, 4.3, -46.0);
        akar.add(manadoTua);
        // Pulau Bunaken rendah di sisi kiri cakrawala
        const bunaken = new THREE.Mesh(new THREE.ConeGeometry(9.0, 2.8, 10), new THREE.MeshLambertMaterial({ color: '#588296' }));
        bunaken.position.set(-14.0, 0.9, -44.0);
        akar.add(bunaken);
        // Kapal perahu kecil di Teluk Manado
        const perahu = kelompok();
        perahu.position.set(-4.2, -0.22, -21.0);
        akar.add(perahu);
        pasang(perahu, [2.2, 0.36, 0.72], '#f5f2ea', [0, 0.16, 0], { sudut: 0.08 });
        pasang(perahu, [0.95, 0.42, 0.58], '#2b6cb0', [-0.15, 0.48, 0], { sudut: 0.04 });

        // ===== 2. PROMENADE PESISIR + TANGGUL PAGAR BOULEVARD (z = -6.2 .. -9.6) =====
        terapkanPBR(pasang(akar, [76, 0.24, 3.6], '#e2dbd0', [0, -0.06, -7.8], { sudut: 0, garis: false, peta: tex.trotoar }), 'keramik', { normalScale: 0.35, roughness: 0.65 });
        // Pagar pengaman tepi laut putih-biru
        pasang(akar, [76, 0.22, 0.24], '#d0cbc2', [0, 0.16, -9.45], { sudut: 0 });
        pasang(akar, [76, 0.07, 0.07], '#ffffff', [0, 0.92, -9.45], { sudut: 0 });
        pasang(akar, [76, 0.05, 0.05], '#6eb4d1', [0, 0.56, -9.45], { sudut: 0 });
        for (let px = -24; px <= 24; px += 3.0) {
          pasang(akar, [0.10, 0.88, 0.10], '#eef2f5', [px, 0.52, -9.45], { sudut: 0.02 });
        }

        // Papan ikonik "BOULEVARD MANADO" di tepi promenade
        pasang(akar, [3.6, 0.72, 0.12], '#1d5e82', [-0.8, 1.38, -8.80], { sudut: 0.04 });
        pasang(akar, [0.12, 1.15, 0.12], '#d6dce2', [-2.2, 0.58, -8.80], { sudut: 0.02 });
        pasang(akar, [0.12, 1.15, 0.12], '#d6dce2', [0.6, 0.58, -8.80], { sudut: 0.02 });
        gambarDi(akar, [3.44, 0.58], (c, w, h) => {
          const gr = c.createLinearGradient(0, 0, w, 0);
          gr.addColorStop(0, '#185478'); gr.addColorStop(1, '#267fa6');
          c.fillStyle = gr; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#f6d27a'; c.lineWidth = 5; c.strokeRect(8, 8, w - 16, h - 16);
          c.fillStyle = '#ffffff'; c.font = 'bold 42px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('BOULEVARD MANADO', w / 2, h * 0.44);
          c.fillStyle = '#ffe599'; c.font = 'bold 21px Arial, sans-serif';
          c.fillText('SULAWESI UTARA · PESISIR TELUK', w / 2, h * 0.78);
        }, [-0.8, 1.38, -8.72]);

        // ===== 3. JALAN ASPAL BOULEVARD MANADO RAPI (z = -6.0 .. -0.8) + TROTOAR DEPAN LUAS (z = -0.8 .. +6.8) =====
        terapkanPBR(pasang(akar, [76, 0.16, 5.2], '#4b5059', [0, -0.10, -3.4], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.55, roughness: 0.78 });
        // Marka putus-putus putih rapi di tengah jalan (tanpa blok putih aneh!)
        for (let mx = -28; mx <= 28; mx += 3.6) {
          pasang(akar, [1.75, 0.014, 0.11], '#f3f1e8', [mx, -0.015, -3.4], { sudut: 0, garis: false, bayang: false });
        }
        // Trotoar depan tempat Feil berdiri & berjalan (y = 0.00 tepat!)
        terapkanPBR(pasang(akar, [76, 0.20, 7.8], '#e5dfd4', [0, -0.10, 3.1], { sudut: 0, garis: false, peta: tex.trotoar }), 'keramik', { normalScale: 0.35, roughness: 0.65 });
        pasangKanstin(akar, pasang, -0.85, 64, 0.02);
        pasangKanstin(akar, pasang, -5.95, 64, 0.02);

        // ===== 4. DERETAN POHON KELAPA TROPIS PESISIR (BERSIH DI PROMENADE z = -7.6, TAMPIL DI FRAME 9:16 & NOL TABRAKAN!) =====
        for (const [kx, kz, ks, kc] of [
          [-9.5, -7.6, 1.05, 0.09],
          [-2.85, -7.5, 0.92, -0.07],
          [2.35, -7.6, 0.98, 0.08],
          [8.2, -7.5, 1.08, -0.09],
          [14.5, -7.6, 0.95, 0.07],
        ]) {
          pasangPohonKelapa(akar, kelompok, pasang, kx, kz, ks, kc);
        }

        // Lampu jalan pesisir elegan (emissive glow!)
        for (const lx of [-8.0, -1.6, 6.2, 12.6]) {
          pasang(akar, [0.11, 3.6, 0.11], '#394654', [lx, 1.8, -6.5], { bentuk: 'prisma', sudut: 0.2 });
          pasang(akar, [0.55, 0.08, 0.08], '#394654', [lx, 3.55, -6.22], { sudut: 0.02 });
          pasang(akar, [0.36, 0.14, 0.24], '#fff0c4', [lx, 3.46, -5.98], { sudut: 0.06, sinar: true, garis: false });
        }

        // ===== 5. RUKO & KAFE PESISIR MANADO DI SISI KIRI & KANAN DEPAN (JAUH DARI POHON KELAPA!) =====
        const buatRukoManado = (rx, rz, lebar, tinggi, warnaDinding, warnaKanopi, judul, sub) => {
          const g = kelompok();
          g.position.set(rx, 0, rz);
          akar.add(g);
          terapkanPBR(pasang(g, [lebar, tinggi, 3.4], warnaDinding, [0, tinggi / 2, 0], { sudut: 0.03, peta: tex.plesterKrem }), 'plester', { normalScale: 0.35 });
          // Atap listplank modern
          pasang(g, [lebar + 0.24, 0.24, 3.65], '#2f4556', [0, tinggi + 0.12, 0], { sudut: 0.02 });
          // Kanopi tropis bergaris di atas pintu
          pasang(g, [lebar - 0.30, 0.14, 0.92], warnaKanopi, [0, 2.38, 1.92], { sudut: 0.04, putar: [14, 0, 0] });
          // Pintu & jendela kaca terang
          pasang(g, [0.98, 1.95, 0.08], '#2d3b4a', [-lebar * 0.22, 0.98, 1.71], { sudut: 0.02 });
          pasang(g, [0.82, 1.75, 0.04], '#bfe0f2', [-lebar * 0.22, 0.98, 1.75], { sudut: 0 });
          pasang(g, [1.25, 1.15, 0.08], '#2d3b4a', [lebar * 0.22, 1.38, 1.71], { sudut: 0.02 });
          pasang(g, [1.10, 1.00, 0.04], '#d0eaf8', [lebar * 0.22, 1.38, 1.75], { sudut: 0 });
          // Papan nama bersih di atas kanopi (TIDAK pernah tembus jendela!)
          pasang(g, [lebar - 0.65, 0.56, 0.09], '#233648', [0, 3.02, 1.74], { sudut: 0.03 });
          gambarDi(g, [lebar - 0.78, 0.46], (c, w, h) => {
            c.fillStyle = '#233648'; c.fillRect(0, 0, w, h);
            c.fillStyle = '#ffffff'; c.font = 'bold 34px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(judul, w / 2, h * 0.42);
            c.fillStyle = '#f6d27a'; c.font = 'bold 18px Arial, sans-serif';
            c.fillText(sub, w / 2, h * 0.78);
          }, [0, 3.02, 1.80]);
          return g;
        };

        // Ruko di sisi kiri-belakang trotoar (x = -6.2, z = 1.6 menghadap +X) & kanan (x = +6.6, z = 1.4 menghadap -X)
        const rukoKiri = buatRukoManado(-5.8, 0.6, 4.2, 4.0, '#f4e7d4', '#d96b4e', 'KOPI MANADO', 'BOULEVARD CAFE');
        rukoKiri.rotation.y = Math.PI / 2;
        const rukoKanan = buatRukoManado(6.2, 0.8, 4.2, 4.2, '#e2eef0', '#2d8a8a', 'TINUTUAN', 'KHAS MINAHASA');
        rukoKanan.rotation.y = -Math.PI / 2;

        // Koper kecil / bangku taman pesisir di trotoar kanan
        const bangku = kelompok();
        bangku.position.set(2.35, 0, 0.15);
        akar.add(bangku);
        terapkanPBR(pasang(bangku, [1.42, 0.07, 0.44], '#7c5338', [0, 0.42, 0], { sudut: 0.02, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        pasang(bangku, [1.42, 0.36, 0.06], '#7c5338', [0, 0.68, -0.20], { sudut: 0.02 });
        for (const bx of [-0.58, 0.58]) {
          pasang(bangku, [0.08, 0.42, 0.42], '#2c343f', [bx, 0.21, 0], { sudut: 0.02 });
        }

        // Kendaraan melintas halus di Boulevard Manado (jauh di jalur jalan z = -2.2 dan z = -4.5, jarak putar luas [-36..+36] agar tidak pernah pop-in!)
        const mobil1 = pasangMobilKota(akar, kelompok, pasang, -12, -2.25, Math.PI / 2, '#d9e2ec', 'sedanKota');
        const mobil2 = pasangMobilKota(akar, kelompok, pasang, 18, -4.55, -Math.PI / 2, '#2e5d7c', 'mpvKeluarga');
        const motor1 = pasangKendaraan2(akar, 5, -2.05, Math.PI / 2, 'motorSkutik', '#c74d44');

        // 2 warga Manado santai di promenade belakang
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { gender: 'cewek', ekspresi: 'senang', bawaan: 'hp' }, [-3.2, 0, -7.2], 20, { mode: 'hp', fasa: 0.4 });
        tambahWargaKe(warga, akar, { gender: 'cowok', ekspresi: 'tenang' }, [4.4, 0, -7.1], 90, { mode: 'jalan', sumbu: 'x', awal: 4.4, batasA: 3.2, batasB: 13.5, kec: 0.72, fasa: 1.2 });

        const bagian = { perahu, mobil1, mobil2, motor1, warga };
        _bagian.kotaManado = bagian;
        return bagian;
      },
      gerak: (T) => {
        const b = _bagian.kotaManado;
        if (!b) return;
        if (b.perahu) b.perahu.position.y = -0.22 + Math.sin(T * 1.6) * 0.04;
        if (b.mobil1?.grup) b.mobil1.grup.position.x = -34 + ((T * 3.8 + 18) % 68);
        if (b.mobil2?.grup) b.mobil2.grup.position.x = 34 - ((T * 3.2 + 12) % 68);
        if (b.motor1?.grup) b.motor1.grup.position.x = -34 + ((T * 4.6 + 40) % 68);
        if (b.warga) gerakWarga(b.warga, T);
      },
    },

    // ==================== 3. KABIN PESAWAT MALAM (FEIL DALAM PENERBANGAN KE MANADO) ====================
    kabinPesawat: {
      cahaya: ['kamarMalam', 'malam'],
      kamera: { dari: [0.48, 1.34, 1.72], lihat: [-0.36, 1.06, -0.35], fov: 44 },
      berdiri: [-0.46, 0, -0.35],
      bangun: ({ akar, pasang, kelompok, gambarDi }) => {
        // Lantai lorong karpet biru tua kabin pesawat
        pasang(akar, [4.6, 0.16, 8.6], '#233044', [0, -0.08, -0.8], { sudut: 0, garis: false });
        pasang(akar, [0.92, 0.02, 8.6], '#2f405c', [0.55, 0.01, -0.8], { sudut: 0, garis: false });

        // Dinding badan pesawat (fuselage) kiri & kanan + plafon lengkung kabin
        pasang(akar, [0.22, 2.75, 8.6], '#dce1e8', [-1.42, 1.38, -0.8], { sudut: 0.04 });
        pasang(akar, [0.22, 2.75, 8.6], '#dce1e8', [2.15, 1.38, -0.8], { sudut: 0.04 });
        pasang(akar, [3.8, 0.22, 8.6], '#e6eaf0', [0.36, 2.72, -0.8], { sudut: 0.04 });

        // Kompartemen bagasi atas (overhead bin) + strip lampu kabin biru-hangat (emissive!)
        pasang(akar, [1.10, 0.56, 8.4], '#cfd7e2', [-0.84, 2.38, -0.8], { sudut: 0.08 });
        pasang(akar, [1.10, 0.56, 8.4], '#cfd7e2', [1.56, 2.38, -0.8], { sudut: 0.08 });
        pasang(akar, [0.06, 0.05, 8.2], '#a8d0ff', [-0.28, 2.12, -0.8], { sudut: 0, sinar: true, garis: false });
        pasang(akar, [0.06, 0.05, 8.2], '#a8d0ff', [1.02, 2.12, -0.8], { sudut: 0, sinar: true, garis: false });
        // Lampu baca hangat tepat di atas kursi Feil (x=-0.52, z=-0.42)
        pasang(akar, [0.16, 0.04, 0.16], '#ffe8b5', [-0.52, 2.08, -0.35], { bentuk: 'prisma', sudut: 0.2, sinar: true, garis: false });

        // Jendela oval pesawat malam di dinding kiri (langit malam berbintang + sayap samar!)
        for (const wz of [-2.4, -1.25, -0.15, 0.95]) {
          pasang(akar, [0.08, 0.58, 0.42], '#b6c0ce', [-1.28, 1.36, wz], { sudut: 0.18 });
          const jnd = gambarDi(akar, [0.34, 0.48], (c, w, h) => {
            const gr = c.createLinearGradient(0, 0, 0, h);
            gr.addColorStop(0, '#070d1a'); gr.addColorStop(0.65, '#12213d'); gr.addColorStop(1, '#1d3254');
            c.fillStyle = gr; c.fillRect(0, 0, w, h);
            // Bintang malam halus
            c.fillStyle = '#fff9e6';
            for (const [sx, sy, sr] of [[0.24, 0.22, 3], [0.68, 0.18, 2.5], [0.52, 0.42, 2], [0.78, 0.50, 3], [0.30, 0.58, 2]]) {
              c.beginPath(); c.arc(w * sx, h * sy, sr, 0, Math.PI * 2); c.fill();
            }
            // Awan malam samar di bawah
            c.fillStyle = 'rgba(130, 165, 210, 0.22)';
            c.fillRect(0, h * 0.72, w, h * 0.28);
          }, [-1.23, 1.36, wz]);
          jnd.rotation.y = Math.PI / 2;
        }

        // Dinding belakang kabin (bulkhead)
        pasang(akar, [3.8, 2.8, 0.18], '#c9d2de', [0.36, 1.4, -4.45], { sudut: 0.02 });
        // Lampu tanda sabuk pengaman (Seatbelt sign) di bulkhead belakang
        pasang(akar, [0.62, 0.22, 0.05], '#1e2736', [0.36, 2.24, -4.34], { sudut: 0.02 });
        pasang(akar, [0.50, 0.12, 0.02], '#ffca6b', [0.36, 2.24, -4.31], { sudut: 0, sinar: true, garis: false });

        // ===== BARISAN KURSI PESAWAT BIRU TUA (DUDUKAN DANGKAL 0.42m — KAKI FEIL 100% DI DEPAN KURSI, NOL TEMBUS!) =====
        const buatKursiPesawat = (kx, kz) => {
          const k = kelompok();
          k.position.set(kx, 0, kz);
          akar.add(k);
          // Kaki rangka logam ramping
          for (const lx of [-0.22, 0.22]) {
            pasang(k, [0.05, 0.34, 0.36], '#3a4250', [lx, 0.17, -0.06], { sudut: 0.02 });
          }
          // Bantalan dudukan dangkal (top y = 0.44, tepi depan local z = +0.15!)
          pasang(k, [0.56, 0.12, 0.42], '#274c77', [0, 0.38, -0.06], { sudut: 0.05 });
          // Sandaran tinggi ergonomis + headrest kain krem
          pasang(k, [0.54, 0.78, 0.13], '#23436b', [0, 0.80, -0.26], { sudut: 0.06 });
          pasang(k, [0.40, 0.22, 0.03], '#e8edf2', [0, 1.04, -0.18], { sudut: 0.04 });
          // Sandaran tangan kanan-kiri
          for (const ax of [-0.29, 0.29]) {
            pasang(k, [0.06, 0.07, 0.38], '#313a47', [ax, 0.58, -0.06], { sudut: 0.03 });
          }
          return k;
        };

        // Baris belakang (-1.75), baris Feil (-0.42 -> Feil duduk di x=-0.52, z=-0.34 duduk:0.45!), baris kanan lorong
        for (const rz of [-2.95, -1.72, -0.42]) {
          buatKursiPesawat(-0.52, rz); // kursi jendela
          buatKursiPesawat(0.10, rz);  // kursi tengah/lorong
          buatKursiPesawat(1.38, rz);  // kursi seberang lorong
        }

        const bagian = {};
        _bagian.kabinPesawat = bagian;
        return bagian;
      },
    },

    // ==================== 4. KAMAR / RUANG SANTAI KAK VERO (SAGE-KREM HANGAT, SUPPORT FEIL) ====================
    kamarVero: {
      cahaya: ['kamarMalam', 'dalam', 'sore'],
      kamera: { dari: [0.18, 1.44, 2.55], lihat: [0.0, 1.06, -0.95], fov: 44 },
      berdiri: [0.0, 0, -0.85],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Lantai kayu hangat + karpet krem lembut
        terapkanPBR(pasang(akar, [6.8, 0.20, 6.4], '#cfa780', [0, -0.10, -0.4], { sudut: 0, garis: false, peta: tex.kayu }), 'kayu', { normalScale: 0.40, roughness: 0.52 });
        pasang(akar, [3.1, 0.025, 2.3], '#e8dfd1', [0.0, 0.012, -0.65], { sudut: 0.02, garis: false });

        // Dinding sage-hijau lembut dewasa (berbeda total dari kamar Cindy peach & kamar Feil abu!)
        terapkanPBR(pasang(akar, [6.8, 3.6, 0.20], '#d4dfd5', [0, 1.8, -2.55], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.28 });
        terapkanPBR(pasang(akar, [0.20, 3.6, 6.4], '#cad6cb', [-3.3, 1.8, -0.4], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.28 });
        terapkanPBR(pasang(akar, [0.20, 3.6, 6.4], '#cad6cb', [3.3, 1.8, -0.4], { sudut: 0, garis: false, peta: tex.plesterKrem }), 'plester', { normalScale: 0.28 });
        pasang(akar, [6.8, 0.16, 6.4], '#f4f2ec', [0, 3.58, -0.4], { sudut: 0, garis: false });

        // Lukisan botani minimalis berbingkai kayu di dinding belakang tengah
        pasang(akar, [0.96, 1.12, 0.06], '#7a5a3e', [0.0, 1.98, -2.42], { sudut: 0.02 });
        gambarDi(akar, [0.84, 1.00], (c, w, h) => {
          c.fillStyle = '#faf6ee'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#4e7359'; c.lineWidth = 10; c.lineCap = 'round';
          c.beginPath(); c.moveTo(w * 0.5, h * 0.85); c.quadraticCurveTo(w * 0.45, h * 0.5, w * 0.56, h * 0.18); c.stroke();
          c.fillStyle = '#6b9474';
          for (const [lx, ly, rot] of [[0.36, 0.62, -0.6], [0.64, 0.52, 0.6], [0.38, 0.36, -0.5], [0.62, 0.30, 0.5]]) {
            c.save(); c.translate(w * lx, h * ly); c.rotate(rot);
            c.beginPath(); c.ellipse(0, 0, 26, 52, 0, 0, Math.PI * 2); c.fill();
            c.restore();
          }
        }, [0.0, 1.98, -2.38]);

        // Rak buku kayu rapi di kiri belakang
        const rakBuku = kelompok();
        rakBuku.position.set(-1.68, 0, -2.18);
        akar.add(rakBuku);
        terapkanPBR(pasang(rakBuku, [1.10, 1.95, 0.38], '#8c6646', [0, 0.98, 0], { sudut: 0.02, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        const warnaBuku = ['#c46e5a', '#4a6e8c', '#d8a657', '#6c8c6e', '#8e6b8a', '#e2d2b5'];
        for (let lv = 0; lv < 3; lv++) {
          const sy = 0.42 + lv * 0.52;
          pasang(rakBuku, [0.98, 0.04, 0.34], '#755336', [0, sy, 0.02], { sudut: 0.01 });
          for (let b = 0; b < 6; b++) {
            pasang(rakBuku, [0.10, 0.28 + (b % 2) * 0.05, 0.24], warnaBuku[(lv * 3 + b) % warnaBuku.length], [-0.34 + b * 0.13, sy + 0.16, 0.04], { sudut: 0.01 });
          }
        }
        // Tanaman pot kecil di atas rak buku
        pasang(rakBuku, [0.22, 0.20, 0.22], '#d48766', [0.24, 2.06, 0], { bentuk: 'prisma', sudut: 0.2 });
        pasang(rakBuku, [0.36, 0.30, 0.36], '#4d8259', [0.24, 2.26, 0], { bentuk: 'bulat', sudut: 0.85 });

        // Lampu lantai hangat di kanan belakang (emissive bloom!)
        pasang(akar, [0.32, 0.05, 0.32], '#4b453e', [1.45, 0.025, -1.95], { bentuk: 'prisma', sudut: 0.2 });
        pasang(akar, [0.05, 1.52, 0.05], '#5c544b', [1.45, 0.78, -1.95], { bentuk: 'prisma', sudut: 0.2 });
        pasang(akar, [0.46, 0.38, 0.46], '#ffebc0', [1.45, 1.64, -1.95], { bentuk: 'prisma', sudut: 0.3, sinar: true, garis: false });

        // ===== SOFA LOVESEAT SAGE-KREM DANGKAL (Kak Vero duduk [0.0, 0, -0.88], duduk: 0.43 — tepi depan kursi z=-0.92, NOL TEMBUS!) =====
        const sofaVero = kelompok();
        sofaVero.position.set(0.0, 0, -1.16);
        akar.add(sofaVero);
        terapkanPBR(pasang(sofaVero, [1.58, 0.16, 0.46], '#7a593f', [0, 0.12, -0.02], { sudut: 0.03, peta: tex.kayu }), 'kayu', { normalScale: 0.4 });
        pasang(sofaVero, [1.44, 0.20, 0.44], '#a69888', [0, 0.31, -0.01], { sudut: 0.06 }); // top y = 0.41, tepi depan local z = +0.21 -> world z = -0.95!
        pasang(sofaVero, [1.46, 0.60, 0.16], '#998b7c', [0, 0.68, -0.26], { sudut: 0.08 });
        for (const ax of [-0.74, 0.74]) {
          pasang(sofaVero, [0.16, 0.46, 0.50], '#8d8072', [ax, 0.39, -0.02], { sudut: 0.06 });
        }
        // Bantal aksen lavender lembut di sudut sofa
        pasang(sofaVero, [0.30, 0.30, 0.10], '#b59eb8', [-0.52, 0.56, -0.14], { sudut: 0.18, putar: [0, 0, 14] });

        // Meja samping bundar kecil + cangkir teh hangat di samping kanan sofa
        pasang(akar, [0.52, 0.05, 0.52], '#8c6646', [1.18, 0.52, -0.82], { bentuk: 'prisma', sudut: 0.25 });
        pasang(akar, [0.08, 0.50, 0.08], '#6e4e35', [1.18, 0.25, -0.82], { bentuk: 'prisma', sudut: 0.2 });
        pasang(akar, [0.11, 0.12, 0.11], '#faf3e6', [1.14, 0.61, -0.80], { bentuk: 'prisma', sudut: 0.25 });

        const bagian = { sofaVero };
        _bagian.kamarVero = bagian;
        return bagian;
      },
    },
  };
}
