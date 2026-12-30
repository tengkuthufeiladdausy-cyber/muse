// DUNIA CIBINONG — 2 LOKASI KHUSUS PART 02 "SECANGKIR KOPI" (SALON NAIL ART & KOMPLEK PERUMAHAN CIBINONG)
import { terapkanPBR, terapkanSSS, bahanKacaRefraksi, pasangSinarVolumetrik, gerakSinarVolumetrik } from './efek.js';
import { buatWargaKota, gerakWarga, resetPenghitungWarga } from './warga.js';

export function buatDuniaCibinong(helpers) {
  const { buatTekstur, pasangPohonRimbun, pasangKanstin, pasangBangkuTrotoar, pasangMobilKota, pasangKendaraan2 } = helpers;
  const _bagian = {};

  const tambahWargaKe = (daftar, akar, opsi, pos, arahDeg, cfg) => {
    const { tokoh, ekspresi } = buatWargaKota(opsi);
    akar.add(tokoh.akar);
    const item = { tokoh, ekspresi, pos, arahDeg, ...cfg };
    daftar.push(item);
    return item;
  };

  return {
    // ==================== 1. SALON NAIL ART CIBINONG & GERBANG PERTEMUAN PERTAMA ====================
    salonNailArt: {
      cahaya: ['siang', 'sore', 'pagi'],
      kamera: { dari: [1.9, 1.75, 6.2], lihat: [0.0, 1.25, -0.4], fov: 46 },
      berdiri: [0, 0, 1.2],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Pelataran halaman salon (keramik krem hangat) + trotoar + jalan aspal Cibinong rapi
        terapkanPBR(pasang(akar, [13.5, 0.22, 6.2], '#f4ede2', [0, -0.09, -3.2], { sudut: 0, garis: false, peta: tex.keramik }), 'keramik', { normalScale: 0.35, roughness: 0.45 });
        terapkanPBR(pasang(akar, [48, 0.20, 4.4], '#ffffff', [0, -0.10, 1.9], { sudut: 0, garis: false, peta: tex.trotoar }), 'trotoar', { normalScale: 0.65 });
        terapkanPBR(pasang(akar, [52, 0.20, 9.2], '#ffffff', [0, -0.12, 8.6], { sudut: 0, garis: false, peta: tex.aspal }), 'aspal', { normalScale: 0.78 });
        pasangKanstin(akar, pasang, tex, 0, 4.05, 30, false);

        // Bangunan Butik Salon Nail Art (dinding samping + belakang + dinding depan berlubang etalase!)
        terapkanPBR(pasang(akar, [9.2, 4.2, 3.4], '#f7ede4', [0, 2.1, -6.9], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.42 });
        // Pilar fasad depan di kiri, kanan, dan antara etalase-pintu sehingga interior salon tampak jelas lewat kaca!
        for (const [fx, fw] of [[-4.18, 0.84], [-1.02, 0.34], [1.02, 0.34], [4.18, 0.84]]) {
          terapkanPBR(pasang(akar, [fw, 4.2, 1.35], '#f7ede4', [fx, 2.1, -4.55], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.42 });
        }
        terapkanPBR(pasang(akar, [9.2, 1.55, 1.35], '#f7ede4', [0, 3.42, -4.55], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.42 });
        terapkanPBR(pasang(akar, [9.2, 0.22, 1.35], '#efe3d6', [0, 0.11, -4.55], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.42 });
        // Lis atap teras depan & kanopi rose-gold / pastel sage
        pasang(akar, [9.6, 0.42, 5.2], '#e8b4a8', [0, 4.28, -5.9], { sudut: 0.04 });
        terapkanPBR(pasang(akar, [9.8, 0.75, 5.4], '#ffffff', [0, 4.82, -6.0], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.62 });
        // Kanopi garis pastel putih-pink di atas etalase kaca salon
        pasang(akar, [7.6, 0.14, 1.35], '#e59c9c', [0, 3.12, -3.35], { sudut: 0.04 });
        for (let sx = -3.2; sx <= 3.2; sx += 0.8) {
          pasang(akar, [0.38, 0.15, 1.36], '#fff7f2', [sx, 3.13, -3.35], { sudut: 0, garis: false });
        }

        // Interior Salon terlihat CERAH melalui jendela kaca besar (meja manicure, rak kutek pastel, lampu gantung hangat!)
        pasang(akar, [7.4, 2.6, 0.14], '#fff6ed', [0, 1.45, -5.12], { sudut: 0, garis: false });
        // Rak pajangan kutek warna-warni di dinding dalam salon
        for (let ry = 0; ry < 3; ry++) {
          pasang(akar, [2.1, 0.06, 0.18], '#c99e76', [-2.45, 1.25 + ry * 0.42, -4.96], { sudut: 0, garis: false });
          const cols = ['#f28c9f', '#f7c59f', '#a8d5ba', '#d4a5e8', '#f5e08e', '#8ecae6'];
          for (let k = 0; k < 6; k++) {
            pasang(akar, [0.10, 0.18, 0.10], cols[(k + ry * 2) % cols.length], [-3.25 + k * 0.32, 1.37 + ry * 0.42, -4.92], { bentuk: 'silinder', sudut: 0.2, garis: false });
          }
        }
        // Meja manicure rapi di dalam kaca salon kanan
        pasang(akar, [1.8, 0.72, 0.65], '#ffffff', [2.45, 0.48, -4.65], { sudut: 0.04, garis: false });
        pasang(akar, [0.24, 0.24, 0.24], '#fff3c4', [-2.45, 2.38, -4.55], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        pasang(akar, [0.24, 0.24, 0.24], '#fff3c4', [2.45, 2.38, -4.55], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        pasang(akar, [0.22, 0.22, 0.22], '#fff3c4', [0.0, 2.42, -4.55], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });

        // Jendela kaca etalase berbingkai 4-sisi (BERLUBANG -> interior salon terlihat jelas!)
        for (const jx of [-2.48, 2.48]) {
          pasang(akar, [2.62, 0.10, 0.14], '#5c463b', [jx, 2.58, -3.90], { sudut: 0 });
          pasang(akar, [2.62, 0.10, 0.14], '#5c463b', [jx, 0.26, -3.90], { sudut: 0 });
          pasang(akar, [0.10, 2.42, 0.14], '#5c463b', [jx - 1.26, 1.42, -3.90], { sudut: 0 });
          pasang(akar, [0.10, 2.42, 0.14], '#5c463b', [jx + 1.26, 1.42, -3.90], { sudut: 0 });
          const kc = pasang(akar, [2.42, 2.22, 0.03], '#e3f4fc', [jx, 1.42, -3.88], { sudut: 0, garis: false, bayang: false });
          kc.material = bahanKacaRefraksi('#e3f4fc', 0.18);
        }
        // Pintu masuk kaca berbingkai kayu-emas berlubang di tengah
        pasang(akar, [1.68, 0.10, 0.14], '#5c463b', [0, 2.58, -3.90], { sudut: 0 });
        pasang(akar, [0.10, 2.48, 0.14], '#5c463b', [-0.79, 1.34, -3.90], { sudut: 0 });
        pasang(akar, [0.10, 2.48, 0.14], '#5c463b', [0.79, 1.34, -3.90], { sudut: 0 });
        const kp = pasang(akar, [1.48, 2.38, 0.03], '#e6f5fc', [0, 1.34, -3.88], { sudut: 0, garis: false, bayang: false });
        kp.material = bahanKacaRefraksi('#e6f5fc', 0.20);
        pasang(akar, [0.05, 0.42, 0.06], '#d4b375', [0.35, 1.20, -3.80], { sudut: 0.1 });

        // Papan Nama Butik Besar "CINDY NAIL STUDIO — CIBINONG" (terbaca jelas & estetik di 9:16!)
        pasang(akar, [5.6, 1.05, 0.12], '#5c463b', [0, 3.74, -3.80], { sudut: 0.04 });
        gambarDi(akar, [5.42, 0.90], (c, w, h) => {
          c.fillStyle = '#fff6f0'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#d98c8c'; c.lineWidth = 14; c.strokeRect(14, 14, w - 28, h - 28);
          c.fillStyle = '#4a3531'; c.font = 'bold 88px Georgia, serif'; c.textAlign = 'center';
          c.fillText('NAIL ART STUDIO', w / 2, h * 0.47);
          c.fillStyle = '#c46c72'; c.font = 'bold 42px Arial';
          c.fillText('MANICURE  ·  NAIL ART  ·  CIBINONG', w / 2, h * 0.80);
        }, [0, 3.74, -3.72]);

        // ===== PAGAR TEMBOK RENDAH & GERBANG BUKA-TUTUP DEPAN SALON (z = -0.35) =====
        // Tembok pagar kiri & kanan (celah gerbang lebar x = -1.15 .. +1.15 -> luas & bebas tembus!)
        for (const [px, pw] of [[-3.75, 4.9], [3.75, 4.9]]) {
          terapkanPBR(pasang(akar, [pw, 1.05, 0.24], '#f5ece1', [px, 0.52, -0.35], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.45 });
          pasang(akar, [pw + 0.08, 0.09, 0.30], '#d4b375', [px, 1.08, -0.35], { sudut: 0 });
          // Kisi-kisi besi minimalis di atas tembok pagar
          for (let rx = px - pw / 2 + 0.35; rx <= px + pw / 2 - 0.30; rx += 0.38) {
            pasang(akar, [0.04, 0.58, 0.04], '#3c424d', [rx, 1.40, -0.35], { sudut: 0 });
          }
          pasang(akar, [pw, 0.05, 0.06], '#3c424d', [px, 1.68, -0.35], { sudut: 0 });
        }
        // 2 Pilar gerbang kokoh + lampu pilar kuning hangat
        for (const gx of [-1.22, 1.22]) {
          terapkanPBR(pasang(akar, [0.34, 1.88, 0.34], '#efe3d6', [gx, 0.94, -0.35], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.45 });
          pasang(akar, [0.40, 0.08, 0.40], '#c9a675', [gx, 1.92, -0.35], { sudut: 0 });
          pasang(akar, [0.22, 0.22, 0.22], '#fff3c4', [gx, 2.08, -0.35], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }
        // Daun Gerbang Berengsel Kiri & Kanan (bisa dibuka halus di cerita.js!)
        const gerbangKiri = kelompok();
        gerbangKiri.position.set(-1.05, 0, -0.35);
        akar.add(gerbangKiri);
        pasang(gerbangKiri, [1.02, 0.08, 0.06], '#3c424d', [0.51, 1.54, 0], { sudut: 0 });
        pasang(gerbangKiri, [1.02, 0.08, 0.06], '#3c424d', [0.51, 0.22, 0], { sudut: 0 });
        for (let i = 0; i < 4; i++) {
          terapkanPBR(pasang(gerbangKiri, [0.18, 1.26, 0.05], '#ffffff', [0.14 + i * 0.24, 0.88, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
        }

        const gerbangKanan = kelompok();
        gerbangKanan.position.set(1.05, 0, -0.35);
        akar.add(gerbangKanan);
        pasang(gerbangKanan, [1.02, 0.08, 0.06], '#3c424d', [-0.51, 1.54, 0], { sudut: 0 });
        pasang(gerbangKanan, [1.02, 0.08, 0.06], '#3c424d', [-0.51, 0.22, 0], { sudut: 0 });
        for (let i = 0; i < 4; i++) {
          terapkanPBR(pasang(gerbangKanan, [0.18, 1.26, 0.05], '#ffffff', [-0.14 - i * 0.24, 0.88, 0], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
        }

        // Pot Bunga Bougenville Pink Cerah di kiri-kanan gerbang & bangku santai tepi trotoar
        for (const [fx, fz] of [[-1.75, 0.12], [1.75, 0.12], [-2.55, -2.85], [2.55, -2.85]]) {
          pasang(akar, [0.42, 0.36, 0.42], '#c47b5c', [fx, 0.18, fz], { bentuk: 'silinder', sudut: 0.25 });
          terapkanSSS(pasang(akar, [0.62, 0.54, 0.62], '#4b8248', [fx, 0.56, fz], { bentuk: 'bulat', sudut: 0.88 }), { warnaSSS: '#a2d462', intensitas: 0.22 });
          pasang(akar, [0.20, 0.18, 0.20], '#eb7898', [fx + 0.12, 0.72, fz + 0.12], { bentuk: 'bulat', sudut: 0.9, garis: false });
          pasang(akar, [0.18, 0.16, 0.18], '#f59eb6', [fx - 0.14, 0.68, fz + 0.10], { bentuk: 'bulat', sudut: 0.9, garis: false });
        }
        // Bangku kayu samping kiri trotoar (tinggi atas y=0.38, dalam 0.44m -> nol tembus!)
        terapkanPBR(pasang(akar, [1.50, 0.08, 0.44], '#ffffff', [-3.35, 0.34, 0.55], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
        for (const bx of [-3.92, -2.78]) pasang(akar, [0.10, 0.30, 0.36], '#3a424c', [bx, 0.15, 0.55], { sudut: 0 });

        // Ruko tetangga Cibinong di kiri & kanan + pohon peneduh + motor Vespa parkir
        terapkanPBR(pasang(akar, [5.4, 4.8, 4.2], '#ffffff', [-8.4, 2.4, -6.4], { sudut: 0, peta: tex.plesterHijau }), 'plester', { normalScale: 0.45 });
        terapkanPBR(pasang(akar, [5.8, 0.75, 4.6], '#ffffff', [-8.4, 5.1, -6.4], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.6 });
        terapkanPBR(pasang(akar, [5.4, 5.0, 4.2], '#ffffff', [8.4, 2.5, -6.4], { sudut: 0, peta: tex.plesterTerrakota }), 'plester', { normalScale: 0.45 });
        terapkanPBR(pasang(akar, [5.8, 0.75, 4.6], '#ffffff', [8.4, 5.3, -6.4], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.6 });
        pasangPohonRimbun(akar, kelompok, pasang, -5.9, 1.2, 1.12, 'teduh');
        pasangPohonRimbun(akar, kelompok, pasang, 5.9, 1.1, 1.10, 'teduh');
        pasangKendaraan2(akar, 4.4, 1.9, -0.75, 'motorVespa', '#e5b869');
        pasangKendaraan2(akar, -4.8, 2.3, 0.55, 'motorSkutik', '#3b738c');
        pasangMobilKota(akar, kelompok, pasang, 8.2, 6.2, -1.57, '#e5e2dc', 'sedanModern');

        const sinar = [
          pasangSinarVolumetrik(akar, [-1.5, 4.8, -0.2], { lebar: 4.5, tinggi: 10.0, warna: '#ffe8bd', opasitas: 0.14, miringZ: -0.32, miringX: 0.12 }),
        ];

        // 3 Warga lingkungan Cibinong melintas jauh di tepi trotoar bawah (z = 3.15 -> 100% BEBAS gerbang & adegan utama!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 2101, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-7.5, 0, 3.25], 90, { mode: 'jalan', sumbu: 'x', awal: -7.5, batasA: -15, batasB: 15, kec: 1.12, fasa: 0.5 });
        tambahWargaKe(warga, akar, { seed: 2102, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [8.5, 0, 3.55], -90, { mode: 'jalan', sumbu: 'x', awal: 8.5, batasA: 15, batasB: -15, kec: -1.18, fasa: 1.6 });
        tambahWargaKe(warga, akar, { seed: 2103, peran: 'duduk', gender: 'cewek', bawaan: 'hp', ekspresi: 'senang' }, [-3.35, 0, 0.68], 12, { mode: 'duduk', yKursi: 0.40, lihatHP: true, fasa: 0.9 });
        gerakWarga(warga, 0);

        const bagian = { gerbangKiri, gerbangKanan, sinar, warga };
        _bagian.salonNailArt = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.salonNailArt;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },

    // ==================== 2. KOMPLEK PERUMAHAN CIBINONG (RUMAH FEIL & RUMAH CINDY DEKAT!) ====================
    komplekCibinong: {
      cahaya: ['sore', 'pagi', 'siang', 'malam'],
      kamera: { dari: [2.4, 2.25, 8.8], lihat: [0.0, 1.45, -2.5], fov: 48 },
      berdiri: [0, 0, 1.4],
      bangun: ({ akar, pasang, kelompok, gambarDi, teksturKanvas }) => {
        const tex = buatTekstur(teksturKanvas);

        // Jalan komplek aspal perumahan bersih (tekstur tajam anti-melar!) + trotoar paving rapi + halaman rumput depan rumah
        const aspalKomplek = teksturKanvas(512, 256, (c, w, h) => {
          c.fillStyle = '#3b4048';
          c.fillRect(0, 0, w, h);
          // Butiran agregat aspal halus natural
          for (let i = 0; i < 2400; i++) {
            const x = (i * 73) % w;
            const y = (i * 137) % h;
            c.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(18,20,24,0.12)';
            c.fillRect(x, y, 2, 2);
          }
          // Garis tepi jalan tipis bersih & garis putus-putus tengah halus
          c.fillStyle = 'rgba(235, 238, 242, 0.42)';
          c.fillRect(0, 12, w, 5);
          c.fillRect(0, h - 17, w, 5);
          c.fillStyle = 'rgba(240, 242, 245, 0.55)';
          for (let x = 24; x < w; x += 128) c.fillRect(x, h / 2 - 4, 64, 8);
        });
        aspalKomplek.repeat.set(9, 1);

        const trotoarKomplek = teksturKanvas(256, 256, (c, w, h) => {
          c.fillStyle = '#d4cec4';
          c.fillRect(0, 0, w, h);
          c.strokeStyle = 'rgba(95, 90, 82, 0.28)';
          c.lineWidth = 3;
          for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
          for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
        });
        trotoarKomplek.repeat.set(22, 2);

        terapkanPBR(pasang(akar, [60, 0.20, 26], '#ffffff', [0, -0.14, -9.5], { sudut: 0, garis: false, peta: tex.rumput }), 'rumput', { normalScale: 0.55 });
        terapkanPBR(pasang(akar, [56, 0.20, 3.8], '#ffffff', [0, -0.10, 0.2], { sudut: 0, garis: false, peta: trotoarKomplek }), 'trotoar', { normalScale: 0.42 });
        terapkanPBR(pasang(akar, [56, 0.20, 7.6], '#ffffff', [0, -0.12, 5.8], { sudut: 0, garis: false, peta: aspalKomplek }), 'aspal', { normalScale: 0.45, roughness: 0.82 });
        pasangKanstin(akar, pasang, tex, 0, 2.08, 36, false);

        // Pembantu Rumah Perumahan Cibinong (berderet hangat, hanya berjarak beberapa rumah!)
        const buatRumahKomplek = (rx, warnaDinding, warnaAksen, labelNomor) => {
          const rm = kelompok();
          rm.position.set(rx, 0, -5.2);
          akar.add(rm);
          // Badan rumah + teras depan + atap genteng limasan rapi
          terapkanPBR(pasang(rm, [4.6, 3.5, 4.0], warnaDinding, [0, 1.75, 0], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.45 });
          terapkanPBR(pasang(rm, [4.8, 0.24, 1.45], '#e8e0d2', [0, 0.12, 2.65], { sudut: 0, peta: tex.keramik }), 'keramik', { normalScale: 0.35 });
          pasang(rm, [5.1, 0.16, 1.65], warnaAksen, [0, 3.02, 2.65], { sudut: 0 });
          for (const tx of [-2.15, 2.15]) pasang(rm, [0.16, 2.85, 0.16], warnaAksen, [tx, 1.56, 3.30], { sudut: 0 });
          // Atap genteng segitiga / pelana bersih
          terapkanPBR(pasang(rm, [5.3, 0.95, 4.6], '#ffffff', [0, 3.98, 0], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.65 });
          terapkanPBR(pasang(rm, [3.6, 0.62, 3.2], '#ffffff', [0, 4.72, 0], { sudut: 0, peta: tex.genteng }), 'genteng', { normalScale: 0.65 });
          // Pintu kayu + jendela besar + lampu teras menyala lembut
          terapkanPBR(pasang(rm, [1.02, 2.12, 0.10], '#ffffff', [-0.75, 1.24, 2.02], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.55 });
          pasang(rm, [1.45, 1.28, 0.10], '#ffffff', [1.05, 1.68, 2.02], { sudut: 0, peta: tex.kaca });
          pasang(rm, [0.20, 0.20, 0.20], '#fff2c2', [-0.75, 2.55, 2.15], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
          // Pagar rendah rapi depan rumah (celah masuk di sisi kiri)
          terapkanPBR(pasang(rm, [2.65, 0.95, 0.18], warnaDinding, [1.02, 0.48, 3.82], { sudut: 0, peta: tex.plesterKrem }), 'plester', { normalScale: 0.45 });
          pasang(rm, [0.30, 1.18, 0.30], warnaAksen, [-0.42, 0.59, 3.82], { sudut: 0 });
          pasang(rm, [0.30, 1.18, 0.30], warnaAksen, [-2.22, 0.59, 3.82], { sudut: 0 });
          // Plakat nomor rumah kecil rapi
          gambarDi(rm, [0.46, 0.24], (c, w, h) => {
            c.fillStyle = '#2d4660'; c.fillRect(0, 0, w, h);
            c.strokeStyle = '#f2c968'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16);
            c.fillStyle = '#ffffff'; c.font = 'bold 110px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(labelNomor, w / 2, h / 2 + 4);
          }, [-0.42, 0.85, 3.99]);
        };

        // 3 Rumah berderet akrab: Rumah Feil (No. 12 kiri), Tetangga (No. 14 tengah), Rumah Cindy (No. 16 kanan!)
        buatRumahKomplek(-5.8, '#e8eef2', '#3f5b73', 'NO. 12');
        buatRumahKomplek(0.0, '#f4ecdf', '#7a6552', 'NO. 14');
        buatRumahKomplek(5.8, '#f5ece4', '#6b8e78', 'NO. 16');
        // Rumah tetangga jauh di ujung kiri & kanan
        buatRumahKomplek(-11.8, '#ece9e1', '#5a6b5e', 'NO. 10');
        buatRumahKomplek(11.8, '#f0e6db', '#8c5a4a', 'NO. 18');

        // Plang Nama Jalan Komplek "JL. MELATI — CIBINONG" di dekat tepi trotoar!
        pasang(akar, [0.09, 2.75, 0.09], '#39424e', [-2.95, 1.38, -0.95], { bentuk: 'silinder', sudut: 0.25 });
        gambarDi(akar, [1.55, 0.44], (c, w, h) => {
          c.fillStyle = '#225e42'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#ffffff'; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20);
          c.fillStyle = '#ffffff'; c.font = 'bold 96px Arial'; c.textAlign = 'center';
          c.fillText('JL. MELATI', w / 2, h * 0.48);
          c.fillStyle = '#ffe58f'; c.font = 'bold 62px Arial';
          c.fillText('CIBINONG', w / 2, h * 0.84);
        }, [-2.95, 2.52, -0.89]);

        // Bangku Taman Komplek Depan No. 14 (z = -0.75, atas papan tepat y = 0.38!) + Lampu Jalan Hangat
        terapkanPBR(pasang(akar, [1.65, 0.08, 0.44], '#ffffff', [0.0, 0.34, -0.75], { sudut: 0, peta: tex.kayu }), 'kayu', { normalScale: 0.5 });
        for (const bx of [-0.62, 0.62]) pasang(akar, [0.10, 0.30, 0.36], '#3a424c', [bx, 0.15, -0.75], { sudut: 0 });
        for (const lx of [-8.8, -2.9, 2.9, 8.8]) {
          pasang(akar, [0.10, 3.85, 0.10], '#353d47', [lx, 1.92, -1.02], { bentuk: 'silinder', sudut: 0.3 });
          pasang(akar, [0.28, 0.28, 0.28], '#fff2c2', [lx, 3.92, -1.02], { bentuk: 'bulat', sudut: 0.9, sinar: true, garis: false });
        }

        // Pohon peneduh ber-SSS di BELAKANG deretan rumah & ujung jalan (100% BEBAS menembus atap/teras/pagar rumah!)
        for (const [px, pz, sc] of [[-15.6, -1.4, 1.10], [-8.8, -10.8, 1.35], [-2.9, -11.2, 1.40], [3.0, -11.0, 1.38], [8.8, -10.8, 1.35], [15.6, -1.4, 1.10]]) {
          pasangPohonRimbun(akar, kelompok, pasang, px, pz, sc, 'teduh');
        }
        // Pot bunga hias rapi rendah di kiri-kanan bangku (nol tembus rumah!)
        for (const fx of [-2.45, 2.45]) {
          pasang(akar, [0.38, 0.32, 0.38], '#c47b5c', [fx, 0.16, -0.92], { bentuk: 'silinder', sudut: 0.22 });
          pasang(akar, [0.54, 0.46, 0.54], '#4b8248', [fx, 0.50, -0.92], { bentuk: 'bulat', sudut: 0.88 });
        }
        pasangKendaraan2(akar, -4.6, 1.0, 0.45, 'motorSkutik', '#2d4660');
        pasangKendaraan2(akar, 4.9, 1.0, -0.55, 'motorVespa', '#d98a5b');
        pasangMobilKota(akar, kelompok, pasang, 11.2, 5.2, -1.57, '#dce4ec', 'mpvKeluarga');

        const sinar = [
          pasangSinarVolumetrik(akar, [-2.2, 5.2, -1.2], { lebar: 5.2, tinggi: 11.0, warna: '#ffe2ad', opasitas: 0.14, miringZ: -0.34, miringX: 0.10 }),
          pasangSinarVolumetrik(akar, [3.2, 5.0, -1.5], { lebar: 4.8, tinggi: 10.6, warna: '#ffda9e', opasitas: 0.12, miringZ: -0.32, miringX: 0.08 }),
        ];

        // 3 Warga komplek ramah (berjalan santai di tepi jauh jalan agar tidak menghalangi Feil & Cindy!)
        resetPenghitungWarga();
        const warga = [];
        tambahWargaKe(warga, akar, { seed: 2201, peran: 'umum', gender: 'cewek', bawaan: 'belanja', ekspresi: 'senang' }, [-10.0, 0, 2.85], 90, { mode: 'jalan', sumbu: 'x', awal: -10.0, batasA: -16, batasB: 16, kec: 1.05, fasa: 0.4 });
        tambahWargaKe(warga, akar, { seed: 2202, peran: 'umum', gender: 'cowok', ekspresi: 'tenang' }, [9.5, 0, 3.20], -90, { mode: 'jalan', sumbu: 'x', awal: 9.5, batasA: 16, batasB: -16, kec: -1.12, fasa: 1.5 });
        gerakWarga(warga, 0);

        // Mobil MPV Putih Penjemputan Cindy (bersih tanpa papan tulisan di atas atap!) + Koper Pastel Cindy
        const grabCar = kelompok();
        grabCar.position.set(2.35, 0, 3.15);
        akar.add(grabCar);
        pasangMobilKota(grabCar, kelompok, pasang, 0, 0, 1.57, '#f2f5f7', 'mpvKeluarga');
        grabCar.visible = false;

        const koperCibinong = kelompok();
        koperCibinong.position.set(0.95, 0, 0.85);
        akar.add(koperCibinong);
        pasang(koperCibinong, [0.40, 0.58, 0.22], '#e89ba8', [0, 0.34, 0], { sudut: 0.08 });
        for (const wx of [-0.13, 0.13]) pasang(koperCibinong, [0.07, 0.07, 0.07], '#262a33', [wx, 0.04, 0], { bentuk: 'silinder', sudut: 0.3 });
        for (const tx of [-0.09, 0.09]) pasang(koperCibinong, [0.024, 0.42, 0.024], '#c2cad6', [tx, 0.84, 0], { sudut: 0 });
        pasang(koperCibinong, [0.22, 0.05, 0.04], '#2c313b', [0, 1.05, 0], { sudut: 0.04 });
        koperCibinong.visible = false;

        const bagian = { sinar, warga, grabCar, koperCibinong };
        _bagian.komplekCibinong = bagian;
        return bagian;
      },
      gerak(T) {
        const b = _bagian.komplekCibinong;
        if (!b) return;
        gerakSinarVolumetrik(b.sinar, T);
        gerakWarga(b.warga, T);
      },
    },
  };
}
