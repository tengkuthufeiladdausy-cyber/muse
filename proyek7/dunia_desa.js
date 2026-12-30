// 6 DUNIA DESA DATARAN TINGGI NUSANTARA (proyek4 — Kontras Kota vs Desa):
// 1. kebunSayur         — Perkebunan Sayur Terasering (Kol, Wortel, Cabai, Tomat) + Saung Bambu
// 2. jalanDesaTinggi    — Jalan Desa Dataran Tinggi + Deretan Rumah Sederhana + Pagar Bambu
// 3. terasRumahDesa     — Teras & Halaman Rumah Sederhana Menghadap Kebun & Pegunungan
// 4. warungDesa         — Warung Kopi & Teh Hangat Pinggir Kebun Kayu-Bambu
// 5. sungaiJembatanDesa — Aliran Sungai Pegunungan Ber-Caustics + Jembatan Bambu Lengkung
// 6. bukitPandangDesa   — Gardu Pandang / Bukit Sunrise & Senja Menghadap Lembah Sayur & Gunung
import * as THREE from './mesin/lib/three.module.js';
import { buatWargaKota, gerakWarga, resetPenghitungWarga } from './warga.js';
import {
  terapkanPBR, terapkanSSS, pasangGenanganCaustics, gerakCaustics,
  pasangSinarVolumetrik, gerakSinarVolumetrik,
} from './efek.js';

export function buatDuniaDesa(H) {
  const {
    buatTekstur, pasangPohonRimbun, pasangKendaraan2,
  } = H;
  const _bagian = {};

  const tambahWargaKe = (daftar, akar, opsi, pos, arahDeg, cfg) => {
    const { tokoh, ekspresi } = buatWargaKota(opsi);
    akar.add(tokoh.akar);
    const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
    daftar.push(item);
    return item;
  };

  // Atap limasan / pelana 4-sisi miring rapi khas rumah sederhana Nusantara
  const buatAtapLimasan = (induk, [w, h, d], [x, y, z], texAtap, rasioAtas = 0.22, warna = '#ffffff') => {
    const geo = new THREE.CylinderGeometry(rasioAtas / Math.SQRT2, 1 / Math.SQRT2, 1, 4, 1);
    geo.rotateY(Math.PI / 4);
    geo.scale(w, h, d);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: warna, map: texAtap || null }));
    if (texAtap) terapkanPBR(m, 'genteng', { normalScale: 0.72, roughness: 0.78 });
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    induk.add(m);
    return m;
  };

  // Pohon Cemara Dataran Tinggi bertingkat (khas Dieng / Batu / Lembang!) ber-SSS
  const pasangPohonCemara = (akar, kelompok, pasang, x, z, skala = 1.0) => {
    const g = kelompok();
    g.position.set(x, 0, z);
    g.scale.setScalar(skala);
    akar.add(g);
    pasang(g, [0.24, 1.8, 0.24], '#5c412d', [0, 0.9, 0], { bentuk: 'silinder', sudut: 0.2 });
    const tingkat = [
      [1.95, 1.35, 1.85, '#336143'],
      [1.55, 1.25, 2.75, '#3a6e4b'],
      [1.15, 1.15, 3.55, '#427c54'],
      [0.72, 0.95, 4.25, '#4c8a5e'],
    ];
    for (const [r, h, cy, col] of tingkat) {
      const geo = new THREE.ConeGeometry(r * 0.62, h, 7);
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: 0.78 }));
      terapkanSSS(m, { warnaSSS: '#7ec468', intensitas: 0.18 });
      m.position.set(0, cy, 0);
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    }
    return g;
  };

  // Latar Pegunungan Dataran Tinggi Organik & Bukit Terasering Sayur Berlapis (Khas Dieng / Batu / Lembang!)
  const pasangPegununganLatar = (akar, pasang, zOffset = 0, yOffset = 0) => {
    // 1) Barisan gunung biru-kelabu jauh yang landai & organik (bukan segitiga tajam!)
    const puncakJauh = [
      [-32, 11.5, -56, 30, '#6a8ba0'],
      [-12, 15.2, -62, 36, '#5c7e94'],
      [10, 13.8, -58, 34, '#638499'],
      [30, 11.2, -54, 28, '#6e8ea2'],
    ];
    for (const [mx, mh, mz, mr, col] of puncakJauh) {
      const geo = new THREE.SphereGeometry(1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
      geo.scale(mr, mh, mr * 0.55);
      const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: col }));
      m.position.set(mx, yOffset - 1.2, mz + zOffset);
      akar.add(m);
    }
    // Lapisan kabut tipis pegunungan di kaki gunung jauh
    const kabut = new THREE.Mesh(
      new THREE.PlaneGeometry(110, 5.2),
      new THREE.MeshBasicMaterial({ color: '#e6eff6', transparent: true, opacity: 0.28, depthWrite: false })
    );
    kabut.position.set(0, yOffset + 3.2, -45 + zOffset);
    akar.add(kabut);

    // 2) Perbukitan hijau zamrud menengah bergelombang alami
    const bukitTengah = [
      [-24, 6.4, -36, 22, '#4e7e56'],
      [-4, 7.8, -39, 25, '#46754e'],
      [18, 7.0, -37, 23, '#528359'],
    ];
    for (const [bx, bh, bz, br, col] of bukitTengah) {
      const geo = new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
      geo.scale(br, bh, br * 0.5);
      const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: col }));
      m.position.set(bx, yOffset - 0.8, bz + zOffset);
      akar.add(m);
    }
    // 3) Bukit terasering perkebunan sayur dekat (berundak warna hijau-cokelat subur!)
    for (let t = 0; t < 3; t++) {
      const ty = yOffset + 0.55 + t * 1.15;
      const tz = -20.5 - t * 3.8 + zOffset;
      pasang(akar, [60, 1.35, 4.2], t % 2 === 0 ? '#5b8f4d' : '#4e7f43', [0, ty, tz], { sudut: 0, garis: false });
      pasang(akar, [60, 0.24, 0.45], '#6b533b', [0, ty + 0.62, tz + 1.95], { sudut: 0, garis: false });
    }
  };

  // Pagar Bambu Desa Autentik antara dua titik
  const pasangPagarBambu = (akar, pasang, x0, z0, x1, z1, yBase = 0) => {
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const n = Math.max(3, Math.round(len / 0.55));
    const ang = Math.atan2(dx, dz);
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const px = x0 + dx * u, pz = z0 + dz * u;
      pasang(akar, [0.065, 0.88, 0.065], i % 2 ? '#b89a63' : '#a88a54', [px, yBase + 0.44, pz], { bentuk: 'silinder', sudut: 0.25 });
    }
    for (const ry of [0.28, 0.66]) {
      const palang = pasang(akar, [0.055, 0.055, len + 0.06], '#c4a870', [(x0 + x1) / 2, yBase + ry, (z0 + z1) / 2], { sudut: 0 });
      palang.rotation.y = ang;
    }
  };

  // Bedengan Kebun Sayur 3D Subur (kol / wortel / cabai / tomat berlanjaran bambu!)
  const pasangBedenganSayur = (akar, pasang, tex, x, z, w = 2.8, d = 1.05, jenis = 'kol', yBase = 0) => {
    // Gundukan tanah gembur gelap PBR
    terapkanPBR(pasang(akar, [w, 0.22, d], '#5e4330', [x, yBase + 0.11, z], { sudut: 0, garis: false }), 'rumput', { normalScale: 0.85, roughness: 0.94 });
    const cols = Math.max(3, Math.floor(w / 0.58));
    for (let i = 0; i < cols; i++) {
      const px = x - w * 0.38 + (cols > 1 ? (i / (cols - 1)) * (w * 0.76) : 0);
      for (const rz of [-0.24, 0.24]) {
        const pz = z + rz;
        if (jenis === 'kol') {
          // Kubis / Kol hijau segar berlapis daun luar
          terapkanSSS(pasang(akar, [0.44, 0.18, 0.44], '#4b8c48', [px, yBase + 0.26, pz], { bentuk: 'bulat', sudut: 0.88, garis: false }), { warnaSSS: '#92d462', intensitas: 0.22 });
          pasang(akar, [0.26, 0.22, 0.26], '#92d174', [px, yBase + 0.32, pz], { bentuk: 'bulat', sudut: 0.92, garis: false });
        } else if (jenis === 'wortel') {
          // Daun wortel rimbun + pangkal oranye mengintip dari tanah!
          pasang(akar, [0.12, 0.12, 0.12], '#eb7a2e', [px, yBase + 0.24, pz], { bentuk: 'silinder', sudut: 0.3, garis: false });
          terapkanSSS(pasang(akar, [0.36, 0.28, 0.36], '#4e9146', [px, yBase + 0.38, pz], { bentuk: 'bulat', sudut: 0.88, garis: false }), { warnaSSS: '#98d664', intensitas: 0.22 });
        } else if (jenis === 'cabai') {
          // Semak cabai rindang dengan buah cabai merah menyala terlihat jelas!
          terapkanSSS(pasang(akar, [0.42, 0.34, 0.42], '#3c7a40', [px, yBase + 0.38, pz], { bentuk: 'bulat', sudut: 0.88, garis: false }), { warnaSSS: '#86c85c', intensitas: 0.20 });
          pasang(akar, [0.08, 0.14, 0.08], '#e0332b', [px + 0.14, yBase + 0.44, pz + 0.16], { bentuk: 'bulat', sudut: 0.85, garis: false });
          pasang(akar, [0.08, 0.14, 0.08], '#e0332b', [px - 0.12, yBase + 0.48, pz + 0.14], { bentuk: 'bulat', sudut: 0.85, garis: false });
          pasang(akar, [0.08, 0.12, 0.08], '#f04e30', [px + 0.02, yBase + 0.54, pz + 0.06], { bentuk: 'bulat', sudut: 0.85, garis: false });
        } else {
          // Tomat / buncis berlanjaran bambu ramping khas kebun pegunungan!
          pasang(akar, [0.04, 1.18, 0.04], '#bda066', [px, yBase + 0.78, pz], { bentuk: 'silinder', sudut: 0.2, garis: false });
          terapkanSSS(pasang(akar, [0.36, 0.62, 0.36], '#468745', [px, yBase + 0.62, pz], { bentuk: 'bulat', sudut: 0.88, garis: false }), { warnaSSS: '#90cf60', intensitas: 0.20 });
          pasang(akar, [0.11, 0.11, 0.11], '#e63e32', [px + 0.14, yBase + 0.66, pz + 0.13], { bentuk: 'bulat', sudut: 0.9, garis: false });
        }
      }
    }
    if (jenis === 'tomat') {
      // Palang bambu horizontal pengikat lanjaran
      pasang(akar, [w * 0.84, 0.035, 0.035], '#c2a66c', [x, yBase + 1.12, z - 0.24], { sudut: 0, garis: false });
      pasang(akar, [w * 0.84, 0.035, 0.035], '#c2a66c', [x, yBase + 1.12, z + 0.24], { sudut: 0, garis: false });
    }
  };

  // Rumah Sederhana Dataran Tinggi (dinding plester bawah + papan kayu atas + atap genteng limasan + teras kecil!)
  const pasangRumahSederhana = (akar, kelompok, pasang, tex, x, z, rotY = 0, opsi = {}) => {
    const g = kelompok();
    g.position.set(x, opsi.y ?? 0, z);
    g.rotation.y = rotY;
    akar.add(g);
    const w = opsi.w ?? 5.4, d = opsi.d ?? 4.2, h = opsi.h ?? 2.85;
    const warnaDinding = opsi.warna ?? '#eee5d5';
    const papanAtas = opsi.papanAtas ?? true;

    // Pondasi batu kali & lantai teras kecil
    pasang(g, [w + 0.3, 0.26, d + 1.3], '#8c867c', [0, 0.13, 0.45], { sudut: 0 });
    // Dinding bawah plester sederhana + dinding atas papan kayu hangat
    terapkanPBR(pasang(g, [w, papanAtas ? h * 0.46 : h, d], warnaDinding, [0, 0.26 + (papanAtas ? h * 0.23 : h * 0.5), 0], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.5 });
    if (papanAtas) {
      terapkanPBR(pasang(g, [w - 0.04, h * 0.56, d - 0.04], '#d4b48c', [0, 0.26 + h * 0.72, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
    }
    // Atap genteng limasan miring rapi menutupi rumah & teras depan!
    buatAtapLimasan(g, [w + 1.3, 1.55, d + 2.4], [0, 0.26 + h + 0.74, 0.42], tex.genteng, 0.22);
    // 2 Tiang kayu teras depan + pintu kayu + jendela kayu hangat menyala
    for (const tx of [-w * 0.42, w * 0.42]) {
      terapkanPBR(pasang(g, [0.16, h, 0.16], '#ffffff', [tx, 0.26 + h * 0.5, d * 0.5 + 0.92], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
    }
    terapkanPBR(pasang(g, [1.02, 2.02, 0.08], '#ffffff', [0, 1.28, d * 0.5 + 0.03], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.6 });
    for (const jx of [-w * 0.28, w * 0.28]) {
      pasang(g, [1.08, 1.02, 0.10], '#63462e', [jx, 1.66, d * 0.5 + 0.03], { sudut: 0 });
      pasang(g, [0.88, 0.82, 0.04], opsi.lampuNyala ? '#ffe39c' : '#9cc2d9', [jx, 1.66, d * 0.5 + 0.08], { sudut: 0, sinar: !!opsi.lampuNyala, garis: false });
    }
    // Bohlam teras hangat
    pasang(g, [0.18, 0.18, 0.18], '#fff2c2', [0, 2.86, d * 0.5 + 0.48], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
    return g;
  };

  return {
    // ==================== 1. PERKEBUNAN SAYUR TERASERING DATARAN TINGGI ====================
    kebunSayur: {
      cahaya: ['pagi', 'sore', 'siang'],
      kamera: { dari: [2.4, 2.55, 8.2], lihat: [-0.2, 1.15, -4.8], fov: 48 },
      berdiri: [0, 0, 1.8],
      bangun: ({ akar, pasang, kelompok, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Tanah rumput dataran tinggi + jalan setapak tanah kebun melengkung
        terapkanPBR(pasang(akar, [60, 0.2, 60], '#ffffff', [0, -0.12, -10], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.92 });
        terapkanPBR(pasang(akar, [2.3, 0.06, 20], '#8b6d4e', [0.0, -0.02, -3.5], { sudut: 0, garis: false }), 'aspal', { normalScale: 0.72, roughness: 0.92 });

        // Deretan Bedengan Sayur Terasering Kiri & Kanan (Kol, Wortel, Cabai, Tomat berlanjaran!)
        // Teras depan (y = 0)
        pasangBedenganSayur(akar, pasang, tex, -3.1, 0.2, 3.2, 1.15, 'kol', 0);
        pasangBedenganSayur(akar, pasang, tex, -3.1, -1.6, 3.2, 1.15, 'wortel', 0);
        pasangBedenganSayur(akar, pasang, tex, 3.1, 0.2, 3.2, 1.15, 'cabai', 0);
        pasangBedenganSayur(akar, pasang, tex, 3.1, -1.6, 3.2, 1.15, 'kol', 0);

        // Teras kebun tingkat 2 (undakan tanah hijau naik y = 0.45 di z = -4.0 .. -9.5!)
        terapkanPBR(pasang(akar, [24, 0.48, 5.8], '#538246', [0, 0.22, -6.5], { sudut: 0, garis: false }), 'rumput', { normalScale: 0.6 });
        pasang(akar, [24, 0.46, 0.28], '#6e523a', [0, 0.22, -3.55], { sudut: 0, garis: false });
        pasangBedenganSayur(akar, pasang, tex, -3.5, -5.0, 3.6, 1.15, 'tomat', 0.46);
        pasangBedenganSayur(akar, pasang, tex, -3.5, -7.2, 3.6, 1.15, 'kol', 0.46);
        pasangBedenganSayur(akar, pasang, tex, 3.4, -5.2, 3.4, 1.15, 'wortel', 0.46);
        pasangBedenganSayur(akar, pasang, tex, 3.4, -7.4, 3.4, 1.15, 'cabai', 0.46);

        // Teras kebun tingkat 3 (undakan naik y = 0.95 di z = -10.5 .. -15.5!)
        terapkanPBR(pasang(akar, [28, 0.98, 5.4], '#4b7840', [0, 0.48, -12.6], { sudut: 0, garis: false }), 'rumput', { normalScale: 0.6 });
        pasangBedenganSayur(akar, pasang, tex, -4.2, -11.4, 4.2, 1.15, 'kol', 0.96);
        pasangBedenganSayur(akar, pasang, tex, 4.2, -11.4, 4.2, 1.15, 'tomat', 0.96);

        // Saung Kebun Bambu Sederhana di atas teras 2 sisi kanan-tengah (x = 0.6, y = 0.46, z = -7.8)
        const saung = kelompok();
        saung.position.set(0.3, 0.46, -7.8);
        akar.add(saung);
        terapkanPBR(pasang(saung, [2.8, 0.42, 2.5], '#ffffff', [0, 0.24, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        for (const sx of [-1.2, 1.2]) for (const sz of [-1.05, 1.05]) {
          pasang(saung, [0.11, 2.35, 0.11], '#b8965c', [sx, 1.22, sz], { bentuk: 'silinder', sudut: 0.2 });
        }
        buatAtapLimasan(saung, [3.7, 1.08, 3.4], [0, 2.86, 0], tex.genteng, 0.14);
        // Keranjang panen sayur & gembor penyiram di samping saung
        pasang(saung, [0.46, 0.34, 0.46], '#b88e52', [-0.72, 0.62, 0.85], { bentuk: 'silinder', sudut: 0.25 });
        pasang(saung, [0.22, 0.20, 0.22], '#7bc460', [-0.72, 0.82, 0.85], { bentuk: 'bulat', sudut: 0.9, garis: false });
        pasang(saung, [0.28, 0.30, 0.28], '#3b829e', [0.82, 0.60, 0.90], { bentuk: 'silinder', sudut: 0.25 });

        // Pagar bambu tepi kebun + rumah sederhana petani di lereng jauh + pohon cemara & pegunungan berkabut!
        pasangPagarBambu(akar, pasang, -5.2, 1.8, -1.4, 1.8, 0);
        pasangPagarBambu(akar, pasang, 1.4, 1.8, 5.2, 1.8, 0);
        pasangRumahSederhana(akar, kelompok, pasang, tex, -7.8, -13.5, 0.22, { y: 0.95, w: 4.8, d: 3.6, lampuNyala: false });
        pasangRumahSederhana(akar, kelompok, pasang, tex, 8.2, -13.8, -0.25, { y: 0.95, w: 4.6, d: 3.6, warna: '#e8dfd0' });
        for (const [cx, cz, sc] of [
          [-6.4, -3.5, 1.15], [6.5, -3.2, 1.10], [-9.2, -9.8, 1.35], [9.0, -9.5, 1.30], [-2.8, -15.5, 1.25], [3.5, -15.8, 1.22],
        ]) pasangPohonCemara(akar, kelompok, pasang, cx, cz, sc);
        pasangPegununganLatar(akar, pasang, 0, 0.6);

        const sinar = [
          pasangSinarVolumetrik(akar, [-2.2, 5.2, -6.0], { lebar: 5.2, tinggi: 11.0, warna: '#fff0cc', opasitas: 0.15, miringZ: -0.34, miringX: 0.10 }),
          pasangSinarVolumetrik(akar, [3.0, 5.5, -11.0], { lebar: 5.6, tinggi: 11.5, warna: '#ffe6b8', opasitas: 0.13, miringZ: -0.32, miringX: 0.08 }),
        ];

        // 3 Warga Petani & Penduduk Desa Resmi
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 1101, peran: 'penjual', gender: 'cowok', ekspresi: 'senang' }, [-1.9, 0, -0.8], 75, { mode: 'ngobrol', fasa: 0.4 });
        tambahWargaKe(warga, akar, { seed: 1102, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [2.0, 0.46, -4.4], -35, { mode: 'ngobrol', fasa: 1.5 });
        tambahWargaKe(warga, akar, { seed: 1103, peran: 'duduk', gender: 'cowok', ekspresi: 'tenang' }, [0.3, 0.46, -6.75], 8, { mode: 'duduk', yKursi: 0.46, fasa: 2.1 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.kebunSayur = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.kebunSayur;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 2. JALAN DESA & DERETAN RUMAH SEDERHANA DATARAN TINGGI ====================
    jalanDesaTinggi: {
      cahaya: ['pagi', 'sore', 'siang', 'malam'],
      kamera: { dari: [1.6, 2.15, 8.6], lihat: [-0.2, 1.55, -4.8], fov: 48 },
      berdiri: [0, 0, 2.0],
      bangun: ({ akar, pasang, kelompok, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Tanah rumput desa + jalan aspal-batu desa ramping (lebar 3.8m) diapit rumput & pagar bambu!
        terapkanPBR(pasang(akar, [60, 0.2, 60], '#ffffff', [0, -0.13, -10], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.90 });
        terapkanPBR(pasang(akar, [3.8, 0.08, 36], '#8b867d', [0, -0.04, -8], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.78, roughness: 0.88 });
        // Tepi bahu jalan tanah & batu kali
        terapkanPBR(pasang(akar, [0.55, 0.06, 36], '#7a634b', [-2.15, -0.04, -8], { sudut: 0, garis: false }), 'rumput', { normalScale: 0.75 });
        terapkanPBR(pasang(akar, [0.55, 0.06, 36], '#7a634b', [2.15, -0.04, -8], { sudut: 0, garis: false }), 'rumput', { normalScale: 0.75 });

        // Deretan Rumah Sederhana Dataran Tinggi di Kiri & Kanan Jalan (menghadap jalan dengan halaman kebun!)
        pasangRumahSederhana(akar, kelompok, pasang, tex, -6.2, -1.8, Math.PI / 2, { w: 5.2, d: 4.0, warna: '#f0e7d8', lampuNyala: true });
        pasangRumahSederhana(akar, kelompok, pasang, tex, -6.5, -10.2, Math.PI / 2, { w: 5.0, d: 3.8, warna: '#e3ebd8', papanAtas: true });
        pasangRumahSederhana(akar, kelompok, pasang, tex, 6.2, -3.5, -Math.PI / 2, { w: 5.2, d: 4.0, warna: '#ebe3d5', lampuNyala: true });
        pasangRumahSederhana(akar, kelompok, pasang, tex, 6.4, -12.0, -Math.PI / 2, { w: 5.0, d: 3.8, warna: '#e8e2d6', papanAtas: false });

        // Pagar bambu + petak sayur pekarangan di depan rumah-rumah warga!
        pasangPagarBambu(akar, pasang, -2.55, 3.2, -2.55, -14.5, 0);
        pasangPagarBambu(akar, pasang, 2.55, 3.2, 2.55, -14.5, 0);
        pasangBedenganSayur(akar, pasang, tex, -3.4, 1.8, 1.4, 2.2, 'kol', 0);
        pasangBedenganSayur(akar, pasang, tex, 3.4, 0.5, 1.4, 2.2, 'cabai', 0);
        pasangBedenganSayur(akar, pasang, tex, -3.4, -6.2, 1.4, 2.2, 'wortel', 0);

        // Tiang lampu jalan desa sederhana dari kayu/besi + motor bebek & sepeda warga parkir!
        for (const [lx, lz] of [[-2.4, -0.5], [2.4, -7.2], [-2.4, -13.5]]) {
          pasang(akar, [0.11, 4.2, 0.11], '#4e473f', [lx, 2.1, lz], { bentuk: 'silinder', sudut: 0.25 });
          pasang(akar, [0.75, 0.08, 0.08], '#4e473f', [lx + (lx < 0 ? 0.35 : -0.35), 4.08, lz], { sudut: 0 });
          pasang(akar, [0.24, 0.24, 0.24], '#ffeeb5', [lx + (lx < 0 ? 0.68 : -0.68), 3.96, lz], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }
        pasangKendaraan2(akar, -2.0, -4.5, 0.25, 'motorBebek', '#2b7856');
        pasangKendaraan2(akar, 2.1, -0.6, -0.35, 'sepedaKota', '#b8503c');

        // Pohon Cemara Dataran Tinggi, Pohon Teduh, & Pegunungan Hijau di Ujung Jalan!
        for (const [cx, cz, sc] of [
          [-4.8, 3.2, 1.05], [4.9, 2.6, 1.12], [-4.5, -16.2, 1.28], [4.6, -16.8, 1.32], [0.2, -18.5, 1.18],
        ]) pasangPohonCemara(akar, kelompok, pasang, cx, cz, sc);
        pasangPohonRimbun(akar, kelompok, pasang, -8.5, -6.2, 1.1, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, 8.6, -7.8, 1.12, 'teduh');
        pasangPegununganLatar(akar, pasang, 2.0, 0.3);

        const sinar = [
          pasangSinarVolumetrik(akar, [-1.5, 4.8, -5.5], { lebar: 4.5, tinggi: 10.2, warna: '#ffe6b8', opasitas: 0.14, miringZ: -0.32, miringX: 0.10 }),
        ];

        // 4 Warga Desa Resmi (berjalan di jalan desa & mengobrol di depan pagar rumah!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 1201, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-1.05, 0, -2.2], 0, { mode: 'jalan', sumbu: 'z', awal: -2.2, batasA: -14.0, batasB: 4.0, kec: 1.08, fasa: 0.3 });
        tambahWargaKe(warga, akar, { seed: 1202, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [1.05, 0, -8.0], 180, { mode: 'jalan', sumbu: 'z', awal: -8.0, batasA: 4.0, batasB: -14.0, kec: -1.12, fasa: 1.4 });
        tambahWargaKe(warga, akar, { seed: 1203, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [-2.1, 0, -5.8], 70, { mode: 'ngobrol', fasa: 0.9 });
        tambahWargaKe(warga, akar, { seed: 1204, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [2.0, 0, -4.0], -65, { mode: 'ngobrol', fasa: 2.0 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.jalanDesaTinggi = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.jalanDesaTinggi;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 3. TERAS & HALAMAN RUMAH SEDERHANA DATARAN TINGGI ====================
    terasRumahDesa: {
      cahaya: ['pagi', 'sore', 'malam'],
      kamera: { dari: [2.2, 1.95, 7.2], lihat: [-0.2, 1.45, -2.0], fov: 48 },
      berdiri: [0, 0, 1.5],
      bangun: ({ akar, pasang, kelompok, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Halaman tanah berumput rapi + jalur batu pijakan menuju teras rumah
        terapkanPBR(pasang(akar, [58, 0.2, 58], '#ffffff', [0, -0.12, -8], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.92 });
        for (let i = 0; i < 6; i++) {
          terapkanPBR(pasang(akar, [1.05, 0.06, 0.56], '#c4bdb0', [0, 0.01, 0.2 + i * 0.78], { sudut: 0.04, garis: false }), 'trotoar', { normalScale: 0.6 });
        }

        // Rumah Utama Sederhana Berteras Kayu Hangat (z = -3.8, teras sampai z = -0.7, permukaan teras y = 0.26!)
        pasangRumahSederhana(akar, kelompok, pasang, tex, 0, -4.0, 0, { w: 6.8, d: 4.4, h: 3.0, warna: '#f2eadc', papanAtas: true, lampuNyala: true });

        // Meja & 2 Kursi Kayu Sederhana di Teras Depan + Teko Teh Hangat & 2 Gelas!
        terapkanPBR(pasang(akar, [0.95, 0.06, 0.68], '#ffffff', [1.55, 0.86, -1.25], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        for (const mx of [1.16, 1.94]) for (const mz of [-1.52, -0.98]) {
          pasang(akar, [0.06, 0.60, 0.06], '#5c412d', [mx, 0.56, mz], { sudut: 0 });
        }
        // Teko & 2 cangkir teh hangat
        pasang(akar, [0.18, 0.22, 0.18], '#c46c44', [1.55, 1.00, -1.25], { bentuk: 'silinder', sudut: 0.3 });
        pasang(akar, [0.10, 0.11, 0.10], '#faf3e4', [1.26, 0.95, -1.20], { bentuk: 'silinder', sudut: 0.3 });
        pasang(akar, [0.10, 0.11, 0.10], '#faf3e4', [1.84, 0.95, -1.30], { bentuk: 'silinder', sudut: 0.3 });
        // 2 Kursi teras diputar menghadap meja (±80°, tidak menyamping, atas dudukan = 0.72 = 0.46 di atas lantai teras!)
        for (const [cx, cz, arahDeg] of [[0.92, -1.25, 80], [2.18, -1.25, -80]]) {
          const k = kelompok();
          k.position.set(cx, 0.26, cz);
          k.rotation.y = arahDeg * Math.PI / 180;
          akar.add(k);
          terapkanPBR(pasang(k, [0.48, 0.06, 0.46], '#ffffff', [0, 0.43, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
          terapkanPBR(pasang(k, [0.48, 0.44, 0.06], '#ffffff', [0, 0.68, -0.21], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
          for (const kx of [-0.18, 0.18]) for (const kz of [-0.18, 0.18]) {
            pasang(k, [0.05, 0.42, 0.05], '#5c412d', [kx, 0.21, kz], { sudut: 0 });
          }
        }
        // Bangku kayu panjang di sisi kiri teras (x = -1.65, z = -1.25)
        terapkanPBR(pasang(akar, [1.55, 0.07, 0.44], '#ffffff', [-1.65, 0.72, -1.25], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        for (const bx of [-2.25, -1.05]) pasang(akar, [0.08, 0.46, 0.36], '#5c412d', [bx, 0.49, -1.25], { sudut: 0 });

        // Kebun sayur mini pekarangan + pot bunga + pagar bambu halaman + motor parkir!
        pasangBedenganSayur(akar, pasang, tex, -4.6, 1.2, 2.4, 1.05, 'cabai', 0);
        pasangBedenganSayur(akar, pasang, tex, 4.6, 1.2, 2.4, 1.05, 'kol', 0);
        pasangPagarBambu(akar, pasang, -6.5, 3.4, -1.2, 3.4, 0);
        pasangPagarBambu(akar, pasang, 1.2, 3.4, 6.5, 3.4, 0);
        for (const [fx, fz, col] of [[-2.8, -0.35, '#e87a90'], [2.8, -0.35, '#f2c85b'], [-3.8, -0.4, '#faf0d7'], [3.8, -0.4, '#e87a90']]) {
          pasang(akar, [0.34, 0.28, 0.34], '#b56345', [fx, 0.14, fz], { bentuk: 'silinder', sudut: 0.25 });
          pasang(akar, [0.44, 0.32, 0.44], '#4b8245', [fx, 0.38, fz], { bentuk: 'bulat', sudut: 0.88, garis: false });
          pasang(akar, [0.16, 0.14, 0.16], col, [fx, 0.54, fz], { bentuk: 'bulat', sudut: 0.9, garis: false });
        }
        pasangKendaraan2(akar, -4.2, -1.2, 0.45, 'motorBebek', '#2e6c94');

        // Rumah tetangga jauh + Pohon Cemara & Teduh + Pegunungan Dataran Tinggi di belakang!
        pasangRumahSederhana(akar, kelompok, pasang, tex, -10.5, -10.5, 0.18, { w: 4.8, d: 3.6, warna: '#e8e0d2' });
        pasangRumahSederhana(akar, kelompok, pasang, tex, 10.5, -10.2, -0.22, { w: 4.8, d: 3.6, warna: '#e3eadc' });
        for (const [cx, cz, sc] of [[-6.8, -4.5, 1.25], [6.8, -4.2, 1.22], [-4.5, -12.5, 1.32], [4.8, -12.8, 1.28]]) {
          pasangPohonCemara(akar, kelompok, pasang, cx, cz, sc);
        }
        pasangPohonRimbun(akar, kelompok, pasang, -7.8, 1.5, 1.15, 'teduh');
        pasangPegununganLatar(akar, pasang, 0, 0.4);

        const sinar = [
          pasangSinarVolumetrik(akar, [-2.0, 4.6, -1.5], { lebar: 4.4, tinggi: 9.8, warna: '#ffe8bc', opasitas: 0.14, miringZ: -0.32, miringX: 0.12 }),
        ];

        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 1301, peran: 'duduk', gender: 'cowok', ekspresi: 'tenang' }, [-1.65, 0.26, -1.22], 14, { mode: 'duduk', yKursi: 0.46, fasa: 0.6 });
        tambahWargaKe(warga, akar, { seed: 1302, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [4.2, 0, 2.2], -40, { mode: 'ngobrol', fasa: 1.8 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.terasRumahDesa = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.terasRumahDesa;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 4. WARUNG KOPI & TEH HANGAT PINGGIR KEBUN (KAYU-BAMBU) ====================
    warungDesa: {
      cahaya: ['sore', 'pagi', 'malam'],
      kamera: { dari: [2.4, 2.15, 8.6], lihat: [-0.2, 1.60, -2.0], fov: 48 },
      berdiri: [0, 0, 1.8],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Tanah rumput lereng + pelataran tanah padat & batu alam depan warung
        terapkanPBR(pasang(akar, [58, 0.2, 58], '#ffffff', [0, -0.12, -10], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.92 });
        terapkanPBR(pasang(akar, [11.5, 0.14, 7.2], '#8f7b62', [0, -0.04, 0.2], { sudut: 0, garis: false }), 'trotoar', { normalScale: 0.68, roughness: 0.90 });

        // Bangunan Warung Kayu-Bambu Terbuka Menghadap Pemandangan Kebun!
        terapkanPBR(pasang(akar, [7.6, 0.22, 4.6], '#ffffff', [0, 0.11, -2.6], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        // Dinding belakang papan kayu separuh (bagian atas terbuka memperlihatkan pegunungan & kebun!)
        terapkanPBR(pasang(akar, [7.4, 1.25, 0.18], '#c4a072', [0, 0.84, -4.8], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.58 });
        // 6 Tiang bambu/kayu penopang atap limasan warung
        for (const px of [-3.5, 0, 3.5]) for (const pz of [-0.45, -4.75]) {
          pasang(akar, [0.16, 3.15, 0.16], '#7a5838', [px, 1.75, pz], { bentuk: 'silinder', sudut: 0.2 });
        }
        buatAtapLimasan(akar, [9.2, 1.45, 6.4], [0, 4.02, -2.6], tex.genteng, 0.26);

        // Papan Nama Kayu Autentik "WARUNG KOPI & TEH GUNUNG" (bersih di bawah atap!)
        pasang(akar, [4.6, 0.82, 0.08], '#4f3622', [0, 2.86, -0.35], { sudut: 0 });
        gambarDi(akar, [4.42, 0.68], (c, w, h) => {
          c.fillStyle = '#3b2c20'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#e5c172'; c.lineWidth = 12; c.strokeRect(10, 10, w - 20, h - 20);
          c.fillStyle = '#fff5dc'; c.font = 'bold 78px Georgia, serif'; c.textAlign = 'center';
          c.fillText('WARUNG KOPI GUNUNG', w / 2, h * 0.44);
          c.fillStyle = '#f2cf7e'; c.font = 'bold 40px Arial';
          c.fillText('TEH HANGAT · PISANG GORENG · MIE REBUS', w / 2, h * 0.78);
        }, [0, 2.86, -0.29]);

        // Meja Bar Kayu Penjual di sisi kiri (x = -1.75, z = -2.2) + Termos, Gorengan, Kaleng Kerupuk Biru!
        terapkanPBR(pasang(akar, [2.6, 0.86, 0.82], '#ffffff', [-1.75, 0.65, -2.2], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.58 });
        pasang(akar, [0.22, 0.40, 0.22], '#c84232', [-2.55, 1.28, -2.15], { bentuk: 'silinder', sudut: 0.25 }); // termos air panas merah
        pasang(akar, [0.58, 0.14, 0.44], '#e0963e', [-1.75, 1.15, -2.15], { sudut: 0.06 }); // nampan pisang goreng
        pasang(akar, [0.30, 0.36, 0.30], '#3b7eb8', [-0.95, 1.26, -2.15], { sudut: 0 }); // kaleng kerupuk biru
        pasang(akar, [0.20, 0.20, 0.02], '#f6ebd4', [-0.95, 1.26, -1.99], { bentuk: 'bulat', sudut: 0.9, garis: false });

        // Meja & Bangku Kayu Pengunjung di sisi kanan warung (x = 1.65, z = -1.8) + gelas kopi panas!
        terapkanPBR(pasang(akar, [2.05, 0.08, 0.82], '#ffffff', [1.65, 0.94, -1.8], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        for (const mx of [0.80, 2.50]) for (const mz of [-2.12, -1.48]) {
          pasang(akar, [0.08, 0.70, 0.08], '#5c3f2a', [mx, 0.58, mz], { sudut: 0 });
        }
        for (const bz of [-2.44, -1.16]) {
          terapkanPBR(pasang(akar, [1.95, 0.07, 0.36], '#ffffff', [1.65, 0.70, bz], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
          for (const bx of [0.85, 2.45]) pasang(akar, [0.08, 0.46, 0.30], '#5c3f2a', [bx, 0.46, bz], { sudut: 0 });
        }
        pasang(akar, [0.11, 0.14, 0.11], '#faf3e4', [1.30, 1.05, -1.78], { bentuk: 'silinder', sudut: 0.3 });
        pasang(akar, [0.11, 0.14, 0.11], '#b86842', [2.00, 1.05, -1.82], { bentuk: 'silinder', sudut: 0.3 });

        // 3 Lampu Bohlam Gantung Hangat Emissive Bloom
        for (const lx of [-2.0, 0, 2.0]) {
          pasang(akar, [0.03, 0.55, 0.03], '#2e2620', [lx, 3.05, -1.8], { sudut: 0, garis: false });
          pasang(akar, [0.22, 0.22, 0.22], '#ffecb0', [lx, 2.76, -1.8], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }

        // Petak sayur di sekeliling warung + pagar bambu + motor parkir + pohon cemara + pegunungan!
        pasangBedenganSayur(akar, pasang, tex, -6.2, -1.5, 2.6, 1.15, 'kol', 0);
        pasangBedenganSayur(akar, pasang, tex, 6.2, -1.5, 2.6, 1.15, 'wortel', 0);
        pasangBedenganSayur(akar, pasang, tex, -2.5, -8.2, 4.2, 1.15, 'cabai', 0);
        pasangBedenganSayur(akar, pasang, tex, 2.8, -8.2, 4.2, 1.15, 'tomat', 0);
        pasangKendaraan2(akar, -4.5, 1.6, 0.65, 'motorBebek', '#b8483a');
        for (const [cx, cz, sc] of [[-7.2, -6.5, 1.25], [7.2, -6.2, 1.22], [-4.5, -13.5, 1.35], [4.8, -13.8, 1.30]]) {
          pasangPohonCemara(akar, kelompok, pasang, cx, cz, sc);
        }
        pasangPegununganLatar(akar, pasang, 0, 0.4);

        const sinar = [
          pasangSinarVolumetrik(akar, [-1.5, 4.6, -1.0], { lebar: 4.4, tinggi: 9.8, warna: '#ffe2ad', opasitas: 0.14, miringZ: -0.34, miringX: 0.12 }),
        ];

        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 1401, peran: 'penjual', gender: 'cewek', ekspresi: 'senang' }, [-1.75, 0.22, -3.10], 10, { mode: 'penjual', fasa: 0.4 });
        tambahWargaKe(warga, akar, { seed: 1402, peran: 'duduk', gender: 'cowok', ekspresi: 'senang' }, [1.65, 0.22, -2.42], 12, { mode: 'duduk', yKursi: 0.48, fasa: 1.3 });
        tambahWargaKe(warga, akar, { seed: 1403, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [-4.2, 0, 3.2], 90, { mode: 'jalan', sumbu: 'x', awal: -4.2, batasA: -13, batasB: 13, kec: 1.15, fasa: 0.8 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.warungDesa = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.warungDesa;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 5. SUNGAI PEGUNUNGAN & JEMBATAN BAMBU DESA ====================
    sungaiJembatanDesa: {
      cahaya: ['pagi', 'sore', 'siang'],
      kamera: { dari: [2.6, 2.55, 7.6], lihat: [-0.2, 1.05, -4.6], fov: 48 },
      berdiri: [0, 0, 1.8],
      bangun: ({ akar, pasang, kelompok, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Tepian rumput hijau sejajar y = 0 depan & seberang sungai (alur sungai di z = -2.2 .. -7.4!)
        terapkanPBR(pasang(akar, [58, 0.26, 18], '#ffffff', [0, -0.14, 6.8], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.90 });
        terapkanPBR(pasang(akar, [58, 0.26, 36], '#ffffff', [0, -0.14, -25.4], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.90 });
        // Jalan setapak tanah sejajar y = 0 (sepatu menapak sempurna!)
        terapkanPBR(pasang(akar, [2.1, 0.05, 8.5], '#8a6c4e', [0, -0.02, 1.8], { sudut: 0, garis: false }), 'aspal', { normalScale: 0.72 });
        terapkanPBR(pasang(akar, [2.1, 0.05, 10.0], '#8a6c4e', [0, -0.02, -12.2], { sudut: 0, garis: false }), 'aspal', { normalScale: 0.72 });

        // Aliran Sungai Pegunungan Jernih Ber-Caustics + Batu Kali Alami di Kiri-Kanan!
        pasang(akar, [56, 0.08, 6.0], '#25708f', [0, -0.30, -4.8], { sudut: 0, garis: false });
        const caustics = [
          pasangGenanganCaustics(akar, -4.8, -4.8, 12.0, 5.2, { y: -0.14, warnaAir: '#66ccf2', opasitasRef: 0.88, opasitasCaustics: 0.70, opasitasBasah: 0.08 }),
          pasangGenanganCaustics(akar, 5.2, -4.8, 12.0, 5.2, { y: -0.14, warnaAir: '#66ccf2', opasitasRef: 0.88, opasitasCaustics: 0.70, opasitasBasah: 0.08 }),
        ];
        // Batu-batu kali alami di tepian & tengah sungai
        for (const [bx, bz, sx, sy, sz] of [
          [-3.2, -2.5, 0.95, 0.55, 0.80], [-2.1, -2.3, 0.68, 0.42, 0.62], [2.4, -2.4, 0.88, 0.52, 0.76],
          [3.6, -2.7, 0.72, 0.44, 0.66], [-3.8, -6.9, 1.05, 0.58, 0.85], [3.1, -7.1, 0.92, 0.50, 0.80],
          [2.8, -4.6, 0.76, 0.46, 0.68], [-4.5, -4.9, 0.84, 0.50, 0.74],
        ]) {
          pasang(akar, [sx, sy, sz], '#7c7e7c', [bx, -0.09, bz], { bentuk: 'bulat', sudut: 0.72 });
        }

        // Jembatan Bambu & Kayu Lengkung Ikonik melintasi Sungai (x = 0, z = -2.0 .. -7.6)
        const jmb = kelompok();
        jmb.position.set(0, 0, -4.8);
        akar.add(jmb);
        for (let i = -4; i <= 4; i++) {
          const yArc = 0.06 + Math.cos((i / 4) * (Math.PI / 2)) * 0.58;
          terapkanPBR(pasang(jmb, [2.1, 0.10, 0.68], '#ffffff', [0, yArc, i * 0.70], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.58 });
          for (const sx of [-0.98, 0.98]) {
            pasang(jmb, [0.09, 0.90, 0.09], '#bfa065', [sx, yArc + 0.45, i * 0.70], { bentuk: 'silinder', sudut: 0.2 });
          }
        }
        for (const sx of [-0.98, 0.98]) {
          pasang(jmb, [0.09, 0.09, 6.2], '#ccb074', [sx, 1.07, 0], { sudut: 0 });
          pasang(jmb, [0.06, 0.06, 6.2], '#b8985c', [sx, 0.68, 0], { sudut: 0 });
        }

        // Kebun sayur & rumah sederhana di seberang sungai + rumpun bambu & cemara + pegunungan!
        pasangBedenganSayur(akar, pasang, tex, -4.2, -9.8, 3.4, 1.15, 'kol', 0);
        pasangBedenganSayur(akar, pasang, tex, 4.2, -9.8, 3.4, 1.15, 'wortel', 0);
        pasangRumahSederhana(akar, kelompok, pasang, tex, -5.2, -14.8, 0.18, { y: 0, w: 5.0, d: 3.8, warna: '#f0e7d8' });
        pasangRumahSederhana(akar, kelompok, pasang, tex, 5.8, -14.6, -0.22, { y: 0, w: 4.8, d: 3.8, warna: '#e6ebd9' });
        for (const [cx, cz, sc] of [[-7.2, -3.5, 1.25], [7.4, -3.8, 1.20], [-2.5, -16.8, 1.32], [2.6, -16.5, 1.28]]) {
          pasangPohonCemara(akar, kelompok, pasang, cx, cz, sc);
        }
        pasangPohonRimbun(akar, kelompok, pasang, -5.6, -0.2, 1.12, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, 5.8, -0.4, 1.10, 'teduh');
        pasangPegununganLatar(akar, pasang, 0, 0.4);

        const sinar = [
          pasangSinarVolumetrik(akar, [-1.8, 4.8, -5.2], { lebar: 4.8, tinggi: 10.5, warna: '#fff0cc', opasitas: 0.15, miringZ: -0.34, miringX: 0.10 }),
        ];

        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 1501, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-0.25, 0.65, -4.8], 0, { mode: 'ngobrol', fasa: 0.5 });
        tambahWargaKe(warga, akar, { seed: 1502, peran: 'umum', gender: 'cowok', ekspresi: 'senang' }, [-3.5, 0, -8.5], 45, { mode: 'ngobrol', fasa: 1.6 });
        gerakWarga(warga, 0);

        const bagian = { caustics, sinar, warga };
        _bagian.sungaiJembatanDesa = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.sungaiJembatanDesa;
        if (!b) return;
        gerakCaustics(b.caustics, T);
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 6. BUKIT PANDANG / GARDU PANDANG SUNRISE & SENJA DESA ====================
    bukitPandangDesa: {
      cahaya: ['sore', 'pagi', 'malam'],
      kamera: { dari: [2.2, 2.35, 7.6], lihat: [-0.2, 1.25, -5.5], fov: 48 },
      berdiri: [0, 0, 1.2],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Puncak bukit rumput + Dek Kayu Gardu Pandang menjorok menghadap lembah desa & gunung!
        terapkanPBR(pasang(akar, [30, 0.4, 16], '#ffffff', [0, -0.20, 4.2], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.65, roughness: 0.90 });
        terapkanPBR(pasang(akar, [8.6, 0.24, 5.2], '#ffffff', [0, -0.02, -1.6], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.58 });
        // Pagar bambu-kayu pengaman di tepi dek pandang (z = -4.1)
        pasangPagarBambu(akar, pasang, -4.2, -4.1, 4.2, -4.1, 0.08);
        pasangPagarBambu(akar, pasang, -4.2, -4.1, -4.2, 0.9, 0.08);
        pasangPagarBambu(akar, pasang, 4.2, -4.1, 4.2, 0.9, 0.08);

        // Bangku Kayu Romantis Menghadap Lembah Pegunungan (x = 0, z = -2.2 -> y = 0.54!)
        terapkanPBR(pasang(akar, [2.1, 0.08, 0.54], '#ffffff', [0, 0.54, -2.2], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        terapkanPBR(pasang(akar, [2.1, 0.42, 0.07], '#ffffff', [0, 0.80, -1.94], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
        for (const bx of [-0.84, 0.84]) pasang(akar, [0.10, 0.48, 0.44], '#4f3927', [bx, 0.30, -2.2], { sudut: 0 });

        // 2 Lentera Kayu Hangat di Sudut Dek + Papan Penunjuk Kayu "BUKIT ASRI • 1.250 MDPL" (terbaca penuh di 9:16!)
        for (const lx of [-3.6, 3.6]) {
          pasang(akar, [0.14, 2.75, 0.14], '#5e422c', [lx, 1.45, -3.9], { sudut: 0 });
          pasang(akar, [0.42, 0.10, 0.42], '#4a3322', [lx, 2.86, -3.9], { sudut: 0 });
          pasang(akar, [0.26, 0.30, 0.26], '#ffebb0', [lx, 2.66, -3.9], { bentuk: 'bulat', sudut: 0.85, sinar: true, garis: false });
        }
        pasang(akar, [0.12, 1.9, 0.12], '#5e422c', [-1.85, 1.0, -3.55], { sudut: 0 });
        gambarDi(akar, [1.95, 0.58], (c, w, h) => {
          c.fillStyle = '#4a3423'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#e5c172'; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20);
          c.fillStyle = '#fff6df'; c.font = 'bold 95px Georgia, serif'; c.textAlign = 'center';
          c.fillText('BUKIT ASRI', w / 2, h * 0.46);
          c.fillStyle = '#f2cf7e'; c.font = 'bold 58px Arial';
          c.fillText('1.250 MDPL', w / 2, h * 0.80);
        }, [-1.85, 1.72, -3.47]);

        // Lembah Desa & Perkebunan Sayur Luas di Bawah Bukit (y = -3.8 -> menciptakan efek dataran tinggi dramatis!)
        terapkanPBR(pasang(akar, [76, 0.4, 52], '#4a7a42', [0, -4.2, -24], { sudut: 0, garis: false }), 'rumput', { normalScale: 0.55 });
        // Rumah-rumah kecil desa & petak sayur di lembah bawah
        pasangRumahSederhana(akar, kelompok, pasang, tex, -6.5, -14.5, 0.35, { y: -3.9, w: 3.8, d: 3.0, lampuNyala: true });
        pasangRumahSederhana(akar, kelompok, pasang, tex, 1.2, -16.5, -0.20, { y: -3.9, w: 4.0, d: 3.0, lampuNyala: true });
        pasangRumahSederhana(akar, kelompok, pasang, tex, 7.5, -13.8, -0.42, { y: -3.9, w: 3.6, d: 2.8, lampuNyala: true });
        pasangBedenganSayur(akar, pasang, tex, -2.5, -11.5, 4.5, 1.6, 'kol', -3.9);
        pasangBedenganSayur(akar, pasang, tex, 4.5, -11.8, 4.5, 1.6, 'wortel', -3.9);

        // Pohon Cemara membingkai kiri-kanan bukit + Barisan Pegunungan Megah di Cakrawala!
        for (const [cx, cz, sc] of [[-6.4, -2.8, 1.35], [6.4, -2.6, 1.32], [-8.8, -7.2, 1.45], [8.6, -7.5, 1.42]]) {
          pasangPohonCemara(akar, kelompok, pasang, cx, cz, sc);
        }
        pasangPegununganLatar(akar, pasang, -2.0, -2.2);

        const sinar = [
          pasangSinarVolumetrik(akar, [-2.4, 4.8, -7.0], { lebar: 5.8, tinggi: 12.0, warna: '#ffd694', opasitas: 0.17, miringZ: -0.36, miringX: 0.10 }),
          pasangSinarVolumetrik(akar, [2.6, 5.2, -10.5], { lebar: 6.0, tinggi: 12.5, warna: '#ffcb82', opasitas: 0.15, miringZ: -0.34, miringX: 0.08 }),
        ];

        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 1601, peran: 'umum', gender: 'cewek', ekspresi: 'senang' }, [2.5, 0.10, -3.2], 170, { mode: 'ngobrol', fasa: 0.6 });
        gerakWarga(warga, 0);

        const bagian = { sinar, warga };
        _bagian.bukitPandangDesa = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.bukitPandangDesa;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },
  };
}
