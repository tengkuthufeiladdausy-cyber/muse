// GAYA: keputusan tampilan "Senja Ilustrasi" (Arah B dengan sentuhan palet hangat).
// Berisi 12 ekspresi siap pakai + dukungan ciri wajah opsional (buluMata, bintik, kumis).
export const GAYA = {
  nama: 'Senja Ilustrasi',
  dariMana: 'Perpaduan buku cerita bergambar dan cahaya sore hangat di keseharian Indonesia.',
  campuran: [
    '01: pencahayaan sore hangat keemasan yang akrab dan hidup, tanpa model Roblox',
    '02: alur emosional dan kontras cahaya terang-ke-gelap, tanpa tubuh balok atau wajah khas Bang Lucky',
    '03: gerak berjalan luwes, reaksi hidup, dan perpindahan bidang kamera, tanpa avatar Roblox',
    'ingatan sore rumah: warna kertas krem hangat, tinta dongker, dan aksen terakota/madu',
  ],
  beda: [
    'Bentuk tubuh kapsul lonjong dengan proporsi remaja/dewasa muda yang ramping (bukan balok tajam)',
    'Bahan kartun bertingkat dengan garis tepi tinta dongker tipis dan tegas',
    'Wajah bergaya ilustrasi: mata oval lembut berkilau dengan alis tipis melengkung, bukan mata kotak gelap',
  ],

  ukuran: [1080, 1920],
  bentuk: 'kapsul',
  sudut: 0.55,
  bahan: 'kartun',
  garis: { warna: '#262b38', tebal: 0.0145 },
  piksel: false,

  palet: {
    utama: '#3f6a73',
    kedua: '#e8b86d',
    aksen: '#d96b43',
    terang: '#faf3e6',
    gelap: '#262b38',
  },

  tubuh: {
    kepala: [0.42, 0.44, 0.40],
    leher: 0.06,
    badan: [0.38, 0.48, 0.24],
    lengan: [0.46, 0.115],
    kaki: [0.52, 0.145],
    telapak: [0.16, 0.08, 0.24],
  },

  ekspresi: [
    'tenang',
    'senang',
    'tertawa',
    'penasaran',
    'malu',
    'terharu',
    'sedih',
    'kaget',
    'kesal',
    'bingung',
    'lelah',
    'bangga',
    'sinis',
    'licik',
    'marah',
  ],

  wajah(x, e) {
    const tinta = e.palet.gelap;
    const nama = e.nama;
    const ant = !!e.tokoh.antagonis;
    const pipi = !ant && ['senang', 'tertawa', 'malu', 'terharu', 'bangga'].includes(nama);

    // Semu pipi hangat (untuk tokoh non-antagonis) atau kontur tipis elegan untuk antagonis / rona tegang saat marah
    if (pipi) {
      x.save();
      x.fillStyle = nama === 'malu' ? 'rgba(217, 107, 67, 0.42)' : 'rgba(217, 107, 67, 0.24)';
      for (const s of [-1, 1]) {
        x.beginPath();
        x.ellipse(s * 116, 52, 34, 18, 0, 0, Math.PI * 2);
        x.fill();
      }
      x.restore();
    } else if (!ant && nama === 'marah') {
      x.save();
      x.fillStyle = 'rgba(208, 66, 58, 0.26)';
      for (const s of [-1, 1]) {
        x.beginPath();
        x.ellipse(s * 114, 48, 32, 16, 0, 0, Math.PI * 2);
        x.fill();
      }
      // Kerutan dahi tegang di antara dua alis saat bertengkar
      x.strokeStyle = 'rgba(65, 36, 30, 0.55)';
      x.lineWidth = 6;
      x.lineCap = 'round';
      for (const s of [-1, 1]) {
        x.beginPath();
        x.moveTo(s * 14, -56);
        x.lineTo(s * 10, -34);
        x.stroke();
      }
      x.restore();
    } else if (ant) {
      // Kontur tulang pipi & eyeshadow smoky plum tipis khas antagonis
      x.save();
      x.fillStyle = 'rgba(128, 42, 68, 0.18)';
      for (const s of [-1, 1]) {
        x.beginPath();
        x.ellipse(s * 124, 58, 32, 12, s * -0.32, 0, Math.PI * 2);
        x.fill();
      }
      x.restore();
    }

    // Garis kedewasaan halus untuk karakter orang tua (ayahFeil / ibuFeil)
    if (e.tokoh.kerutan) {
      x.save();
      x.strokeStyle = 'rgba(85, 56, 40, 0.32)';
      x.lineWidth = 4.5;
      x.lineCap = 'round';
      for (const s of [-1, 1]) {
        // Garis senyum halus di sisi pipi
        x.beginPath();
        x.moveTo(s * 66, 56);
        x.quadraticCurveTo(s * 78, 76, s * 68, 96);
        x.stroke();
        // Garis sudut mata halus
        x.beginPath();
        x.moveTo(s * 118, -10);
        x.lineTo(s * 130, -14);
        x.stroke();
      }
      x.restore();
    }

    // Bintik pipi opsional (freckles)
    if (e.tokoh.bintik) {
      x.save();
      x.fillStyle = 'rgba(130, 74, 48, 0.45)';
      for (const s of [-1, 1]) {
        for (const [dx, dy] of [[96, 44], [116, 52], [132, 42]]) {
          x.beginPath();
          x.arc(s * dx, dy, 4.2, 0, Math.PI * 2);
          x.fill();
        }
      }
      x.restore();
    }

    // Plester kecil di pipi kanan opsional
    if (e.tokoh.plester) {
      x.save();
      x.translate(106, 46);
      x.rotate(-0.18);
      x.fillStyle = '#f4dfc4';
      x.strokeStyle = tinta;
      x.lineWidth = 4;
      x.beginPath();
      x.roundRect(-24, -10, 48, 20, 8);
      x.fill();
      x.stroke();
      x.fillStyle = '#e6c59c';
      x.fillRect(-8, -8, 16, 16);
      x.restore();
    }

    // Tahi lalat kecil opsional
    if (e.tokoh.tahiLalat) {
      x.fillStyle = tinta;
      x.beginPath();
      x.arc(-96, 42, 4.8, 0, Math.PI * 2);
      x.fill();
    }

    // Mata & alis tipis
    for (const s of [-1, 1]) {
      const mx = s * 84;
      const my = -16;

      if (e.kedip) {
        x.strokeStyle = tinta;
        x.lineWidth = 12;
        x.beginPath();
        x.moveTo(mx - 24, my + 4);
        x.quadraticCurveTo(mx, my + 18, mx + 24, my + 4);
        x.stroke();
      } else if (!ant && (nama === 'senang' || nama === 'tertawa' || nama === 'bangga')) {
        x.strokeStyle = tinta;
        x.lineWidth = 13;
        x.beginPath();
        x.moveTo(mx - 26, my + 10);
        x.quadraticCurveTo(mx, my - (nama === 'tertawa' ? 28 : 22), mx + 26, my + 10);
        x.stroke();
      } else if (ant) {
        // MATA KHAS ANTAGONIS (Kak Vina): tajam, menyipit dingin, eyeshadow plum gelap, eyeliner sayap tegas!
        const lirik = nama === 'sinis' ? 12 : nama === 'licik' ? -10 : nama === 'bingung' ? -6 : 4;
        const sipit = ['sinis', 'licik', 'kesal', 'bangga', 'tenang', 'senang'].includes(nama);

        // Eyeshadow smoky plum di kelopak atas (tegas terbaca dari jauh!)
        x.save();
        x.fillStyle = 'rgba(118, 24, 56, 0.42)';
        x.beginPath();
        x.ellipse(mx + s * 6, my - 12, 40, 20, s * -0.22, 0, Math.PI * 2);
        x.fill();
        x.restore();

        // Bagian putih mata (sclera memanjang tajam seperti cat-eye)
        x.fillStyle = '#fcf8f4';
        x.beginPath();
        x.ellipse(mx, my + 2, 33, sipit ? 19 : 26, s * -0.14, 0, Math.PI * 2);
        x.fill();

        // Iris/pupil tajam gelap + sorot kecil dingin
        const prx = nama === 'kaget' ? 18 : 17;
        const pry = sipit ? 16 : 22;
        x.fillStyle = '#140e16';
        x.beginPath();
        x.ellipse(mx + lirik, my + 3, prx, pry, 0, 0, Math.PI * 2);
        x.fill();

        // Kilau mata kecil & dingin
        x.fillStyle = '#ffffff';
        x.beginPath();
        x.arc(mx + lirik + 5, my - 4, 4.6, 0, Math.PI * 2);
        x.fill();

        // Kelopak atas tebal & gelap + winged cat-eye eyeliner menjulang tajam ke luar!
        x.strokeStyle = '#120c14';
        x.lineWidth = 13;
        x.lineCap = 'round';
        x.beginPath();
        const yDalam = nama === 'kesal' || nama === 'sinis' ? my - 1 : sipit ? my - 8 : my - 18;
        const yLuar = nama === 'kesal' || nama === 'sinis' ? my - 22 : my - 17;
        x.moveTo(mx - s * 34, yDalam);
        x.quadraticCurveTo(mx, yDalam - 11, mx + s * 32, yLuar);
        // Ekor winged eyeliner tajam menjulang!
        x.lineTo(mx + s * 52, yLuar - 18);
        x.stroke();

        // Garis bawah mata tajam untuk efek tatapan menusuk
        x.strokeStyle = 'rgba(22, 14, 24, 0.72)';
        x.lineWidth = 5.5;
        x.beginPath();
        x.moveTo(mx - s * 28, my + 19);
        x.quadraticCurveTo(mx, my + 24, mx + s * 30, my + 13);
        x.stroke();
      } else {
        const rx = nama === 'kaget' ? 24 : nama === 'marah' ? 22 : 21;
        const ry = nama === 'kaget' ? 35 : nama === 'terharu' ? 30 : nama === 'lelah' ? 20 : nama === 'marah' ? 22 : 28;
        const lirik = nama === 'malu' ? 8 : nama === 'bingung' ? -6 : nama === 'sinis' ? 9 : 0;

        // Bola mata oval lembut (atau sorot tajam menukik saat marah)
        x.fillStyle = tinta;
        x.beginPath();
        x.ellipse(mx + lirik, my + (nama === 'lelah' ? 6 : nama === 'marah' ? 3 : 0), rx, ry, 0, 0, Math.PI * 2);
        x.fill();

        // Titik kilau hangat
        if (nama !== 'lelah') {
          x.fillStyle = '#ffffff';
          x.beginPath();
          x.arc(mx + lirik + 7, my - (nama === 'marah' ? 4 : 10), nama === 'terharu' ? 9 : nama === 'marah' ? 5.5 : 7, 0, Math.PI * 2);
          x.fill();
        }

        // Kelopak atas untuk lelah, kesal, sinis, licik, atau marah (menukik tajam saat bertengkar!)
        if (nama === 'lelah' || nama === 'kesal' || nama === 'sinis' || nama === 'licik' || nama === 'marah') {
          x.strokeStyle = tinta;
          x.lineWidth = nama === 'marah' ? 13 : 10;
          x.beginPath();
          if (nama === 'lelah') {
            x.moveTo(mx - 28, my - 8);
            x.lineTo(mx + 28, my - 8);
          } else if (nama === 'marah') {
            x.moveTo(mx - s * 30, my - 6);
            x.lineTo(mx + s * 28, my - 26);
          } else {
            x.moveTo(mx - s * 28, my - 26);
            x.lineTo(mx + s * 24, my - 12);
          }
          x.stroke();
        }

        // Kantung mata tipis untuk lelah
        if (nama === 'lelah') {
          x.strokeStyle = 'rgba(38, 43, 56, 0.35)';
          x.lineWidth = 6;
          x.beginPath();
          x.moveTo(mx - 18, my + 32);
          x.quadraticCurveTo(mx, my + 39, mx + 18, my + 32);
          x.stroke();
        }

        // Air mata untuk terharu atau sedih
        if (nama === 'terharu' || nama === 'sedih') {
          if (nama === 'terharu') {
            x.fillStyle = '#ffffff';
            x.beginPath();
            x.arc(mx - 7, my + 10, 4.5, 0, Math.PI * 2);
            x.fill();
          }
          x.fillStyle = 'rgba(165, 224, 245, 0.85)';
          x.beginPath();
          x.ellipse(mx + s * 10, my + 34, 8, 12, s * 0.2, 0, Math.PI * 2);
          x.fill();
        }

        // Lentik bulu mata kecil
        if (e.tokoh.buluMata) {
          x.strokeStyle = tinta;
          x.lineWidth = 8;
          x.beginPath();
          x.moveTo(mx + s * (rx - 2), my - 10);
          x.lineTo(mx + s * (rx + 14), my - 20);
          x.stroke();
        }
      }

      // Alis tipis melengkung sesuai emosi (untuk antagonis: alis menukik tajam & berbusur tinggi!)
      x.strokeStyle = ant ? '#120c14' : tinta;
      x.lineWidth = ant ? 13 : nama === 'marah' ? 12 : 9;
      x.lineCap = 'round';
      x.beginPath();
      if (ant) {
        if (nama === 'kesal' || nama === 'sinis' || nama === 'marah') {
          // Alis menukik tajam agresif ke tengah pangkal hidung!
          x.moveTo(mx - s * 36, my - 30);
          x.lineTo(mx + s * 10, my - 72);
          x.lineTo(mx + s * 40, my - 58);
        } else if (nama === 'licik' || nama === 'bangga') {
          // Satu alis naik sombong/licik, satu menyudut tajam!
          const naik = s === 1 ? -18 : 6;
          x.moveTo(mx - s * 34, my - 38 + naik * 0.4);
          x.lineTo(mx + s * 10, my - 72 + naik);
          x.lineTo(mx + s * 40, my - 52 + naik * 0.6);
        } else if (nama === 'kaget') {
          x.moveTo(mx - s * 30, my - 62);
          x.lineTo(mx + s * 10, my - 88);
          x.lineTo(mx + s * 36, my - 68);
        } else {
          // Default antagonis ('tenang' / 'senang' palsu): tetap berbusur tajam & angkuh!
          x.moveTo(mx - s * 34, my - 38);
          x.lineTo(mx + s * 12, my - 70);
          x.lineTo(mx + s * 40, my - 54);
        }
      } else if (nama === 'marah') {
        // Alis menukik tajam bentuk V tegas ke tengah hidung saat bertengkar!
        x.moveTo(mx - s * 32, my - 32);
        x.lineTo(mx + s * 28, my - 66);
      } else if (nama === 'penasaran') {
        const naik = s === 1 ? -18 : 2;
        x.moveTo(mx - 24, my - 46 + naik);
        x.quadraticCurveTo(mx, my - 60 + naik, mx + 24, my - 46 + naik);
      } else if (nama === 'bingung') {
        const yKiri = s === -1 ? -46 : -62;
        const yKanan = s === -1 ? -60 : -46;
        x.moveTo(mx - 24, my + yKiri);
        x.quadraticCurveTo(mx, my + (yKiri + yKanan) / 2 - 8, mx + 24, my + yKanan);
      } else if (nama === 'terharu' || nama === 'malu' || nama === 'sedih') {
        x.moveTo(mx - s * 24, my - 62);
        x.quadraticCurveTo(mx, my - 56, mx + s * 24, my - 44);
      } else if (nama === 'kesal' || nama === 'sinis' || nama === 'licik') {
        x.moveTo(mx - s * 26, my - 44);
        x.lineTo(mx + s * 26, my - 62);
      } else if (nama === 'kaget') {
        x.moveTo(mx - 24, my - 62);
        x.quadraticCurveTo(mx, my - 80, mx + 24, my - 62);
      } else if (nama === 'bangga') {
        const naik = s === 1 ? -12 : -4;
        x.moveTo(mx - 24, my - 48 + naik);
        x.quadraticCurveTo(mx, my - 64 + naik, mx + 24, my - 48 + naik);
      } else if (nama === 'lelah') {
        x.moveTo(mx - 24, my - 42);
        x.lineTo(mx + 24, my - 42);
      } else {
        x.moveTo(mx - 22, my - 52);
        x.quadraticCurveTo(mx, my - 58, mx + 22, my - 52);
      }
      x.stroke();
    }

    // Kumis tipis opsional
    if (e.tokoh.kumis) {
      x.fillStyle = e.tokoh.warnaKumis || tinta;
      x.beginPath();
      x.ellipse(-18, 56, 24, 9, -0.15, 0, Math.PI * 2);
      x.ellipse(18, 56, 24, 9, 0.15, 0, Math.PI * 2);
      x.fill();
    }

    // Mulut
    const warnaBibir = e.tokoh.lipstik || tinta;
    x.strokeStyle = warnaBibir;
    x.fillStyle = warnaBibir;
    x.lineWidth = ant ? 13 : 11;
    x.lineCap = 'round';
    const by = 82;

    if (e.mulut && nama === 'marah') {
      // Mulut terbuka tegang membantah / bertengkar (dengan sedikit gigi atas terlihat)
      const rx = e.mulut === 2 ? 32 : 24;
      const ry = e.mulut === 2 ? 25 : 16;
      x.fillStyle = tinta;
      x.beginPath();
      x.moveTo(-rx, by + 12);
      x.quadraticCurveTo(0, by - ry * 0.9, rx, by + 12);
      x.quadraticCurveTo(0, by + ry * 1.15, -rx, by + 12);
      x.closePath();
      x.fill();
      x.fillStyle = '#fff9f2';
      x.beginPath();
      x.roundRect(-rx * 0.62, by - ry * 0.34, rx * 1.24, Math.max(6, ry * 0.36), 3);
      x.fill();
      x.fillStyle = '#d96e62';
      x.beginPath();
      x.ellipse(0, by + ry * 0.55, rx * 0.55, ry * 0.32, 0, 0, Math.PI * 2);
      x.fill();
    } else if (e.mulut) {
      const rx = e.mulut === 2 ? 26 : 19;
      const ry = e.mulut === 2 ? 24 : 13;
      x.fillStyle = tinta;
      x.beginPath();
      x.ellipse(0, by + 4, rx, ry, 0, 0, Math.PI * 2);
      x.fill();
      if (e.tokoh.lipstik) {
        x.strokeStyle = e.tokoh.lipstik;
        x.lineWidth = 7;
        x.stroke();
      }
      x.fillStyle = '#d97a6c';
      x.beginPath();
      x.ellipse(0, by + 11, rx * 0.62, ry * 0.42, 0, 0, Math.PI * 2);
      x.fill();
    } else if (ant) {
      // BIBIR LIPSTIK MERAH MARUN ANTAGONIS (smirk miring licik / sinis!)
      x.fillStyle = warnaBibir;
      x.strokeStyle = '#681224';
      x.lineWidth = 5;
      if (nama === 'licik' || nama === 'bangga' || nama === 'senang' || nama === 'tertawa') {
        // Senyum miring licik (smirk sudut kanan naik tajam!)
        x.beginPath();
        x.moveTo(-28, by + 10);
        x.quadraticCurveTo(-4, by + 14, 34, by - 10);
        x.quadraticCurveTo(8, by + 26, -28, by + 10);
        x.closePath();
        x.fill();
        x.stroke();
      } else if (nama === 'kesal' || nama === 'sinis' || nama === 'marah') {
        // Cemberut sinis & dingin menghina
        x.beginPath();
        x.moveTo(-28, by + 14);
        x.quadraticCurveTo(0, by - 4, 28, by + 10);
        x.quadraticCurveTo(0, by + 14, -28, by + 14);
        x.closePath();
        x.fill();
        x.stroke();
      } else if (nama === 'kaget') {
        x.beginPath();
        x.ellipse(0, by + 6, 15, 20, 0, 0, Math.PI * 2);
        x.fill();
        x.stroke();
      } else {
        // 'tenang' antagonis: bibir penuh dingin dengan sedikit seringai miring
        x.beginPath();
        x.moveTo(-26, by + 6);
        x.quadraticCurveTo(-8, by - 2, 0, by + 3);
        x.quadraticCurveTo(10, by - 4, 28, by + 1);
        x.quadraticCurveTo(4, by + 18, -26, by + 6);
        x.closePath();
        x.fill();
        x.stroke();
      }
    } else if (nama === 'marah') {
      // Bibir cemberut tajam tegang saat marah (terbaca jelas di split-screen!)
      x.beginPath();
      x.moveTo(-28, by + 18);
      x.quadraticCurveTo(0, by - 10, 28, by + 18);
      x.stroke();
    } else if (nama === 'tertawa') {
      x.beginPath();
      x.arc(0, by - 4, 30, 0, Math.PI);
      x.closePath();
      x.fill();
      x.fillStyle = '#d97a6c';
      x.beginPath();
      x.ellipse(0, by + 13, 18, 9, 0, 0, Math.PI * 2);
      x.fill();
    } else if (nama === 'senang') {
      x.beginPath();
      x.moveTo(-34, by - 4);
      x.quadraticCurveTo(0, by + 30, 34, by - 4);
      x.stroke();
    } else if (nama === 'bangga' || nama === 'licik') {
      x.beginPath();
      x.moveTo(-26, by + 4);
      x.quadraticCurveTo(6, by + 20, 32, by - 8);
      x.stroke();
    } else if (nama === 'kaget') {
      x.beginPath();
      x.ellipse(0, by + 6, 16, 22, 0, 0, Math.PI * 2);
      x.fill();
    } else if (nama === 'penasaran') {
      x.beginPath();
      x.moveTo(-16, by + 4);
      x.quadraticCurveTo(4, by - 4, 22, by + 6);
      x.stroke();
    } else if (nama === 'malu' || nama === 'bingung') {
      x.beginPath();
      x.moveTo(-22, by + 4);
      x.quadraticCurveTo(-7, by + 16, 0, by + 6);
      x.quadraticCurveTo(7, by + 16, 22, by + 4);
      x.stroke();
    } else if (nama === 'terharu' || nama === 'sedih') {
      x.beginPath();
      x.moveTo(-24, by + 14);
      x.quadraticCurveTo(0, by - (nama === 'sedih' ? 12 : 4), 24, by + 14);
      x.stroke();
    } else if (nama === 'kesal' || nama === 'sinis') {
      x.beginPath();
      x.moveTo(-24, by + 10);
      x.lineTo(24, by + 4);
      x.stroke();
    } else if (nama === 'lelah') {
      x.beginPath();
      x.moveTo(-20, by + 8);
      x.quadraticCurveTo(0, by + 2, 20, by + 8);
      x.stroke();
    } else {
      // tenang
      x.beginPath();
      x.moveTo(-22, by + 2);
      x.quadraticCurveTo(0, by + 14, 22, by + 2);
      x.stroke();
    }
  },

  teks: {
    huruf: 'Arial',
    tebal: 800,
    ukuran: 76,
    warna: '#faf3e6',
    tepi: '#262b38',
    tebalTepi: 0.24,
    posisi: 0.74,
    kapital: false,
  },
};
