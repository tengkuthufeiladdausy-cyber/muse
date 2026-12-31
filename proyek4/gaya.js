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
  ],

  wajah(x, e) {
    const tinta = e.palet.gelap;
    const nama = e.nama;
    const pipi = ['senang', 'tertawa', 'malu', 'terharu', 'bangga'].includes(nama);

    // Semu pipi hangat
    if (pipi) {
      x.save();
      x.fillStyle = nama === 'malu' ? 'rgba(217, 107, 67, 0.42)' : 'rgba(217, 107, 67, 0.24)';
      for (const s of [-1, 1]) {
        x.beginPath();
        x.ellipse(s * 116, 52, 34, 18, 0, 0, Math.PI * 2);
        x.fill();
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
      x.arc(-96, 42, 4.2, 0, Math.PI * 2);
      x.fill();
    }

    // Mata & alis tipis
    for (const s of [-1, 1]) {
      const mx = s * 84;
      const my = -16;
      const gX = (e.lirik || 0) * 11;
      const gY = (e.lirikY || 0) * 8;
      const alisShift = (e.alis || 0) * -10;

      if (e.kedip === 2 || e.kedip === true) {
        x.strokeStyle = tinta;
        x.lineWidth = 12;
        x.beginPath();
        x.moveTo(mx - 24, my + 6);
        x.quadraticCurveTo(mx, my + 18, mx + 24, my + 6);
        x.stroke();
      } else if (e.kedip === 1) {
        x.strokeStyle = tinta;
        x.lineWidth = 12;
        x.beginPath();
        x.moveTo(mx - 24, my + 2);
        x.quadraticCurveTo(mx, my + 9, mx + 24, my + 2);
        x.stroke();
      } else if (nama === 'senang' || nama === 'tertawa' || nama === 'bangga') {
        x.strokeStyle = tinta;
        x.lineWidth = 13;
        x.beginPath();
        x.moveTo(mx - 26, my + 10);
        x.quadraticCurveTo(mx, my - (nama === 'tertawa' ? 28 : 22), mx + 26, my + 10);
        x.stroke();
      } else {
        const rx = nama === 'kaget' ? 24 : 21;
        const ry = nama === 'kaget' ? 35 : nama === 'terharu' ? 30 : nama === 'lelah' ? 20 : 28;
        const lirik = (nama === 'malu' ? 8 : nama === 'bingung' ? -6 : 0) + gX;
        const ly = (nama === 'lelah' ? 6 : 0) + gY;

        // Bola mata oval lembut
        x.fillStyle = tinta;
        x.beginPath();
        x.ellipse(mx + lirik, my + ly, rx, ry, 0, 0, Math.PI * 2);
        x.fill();

        // Titik kilau hangat
        if (nama !== 'lelah') {
          x.fillStyle = '#ffffff';
          x.beginPath();
          x.arc(mx + lirik + 7, my + ly - 10, nama === 'terharu' ? 9 : 7, 0, Math.PI * 2);
          x.fill();
        }

        // Kelopak atas untuk lelah atau kesal
        if (nama === 'lelah' || nama === 'kesal') {
          x.strokeStyle = tinta;
          x.lineWidth = 10;
          x.beginPath();
          if (nama === 'lelah') {
            x.moveTo(mx - 28, my - 8);
            x.lineTo(mx + 28, my - 8);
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

      // Alis tipis melengkung sesuai emosi + gerak alis dinamis
      x.strokeStyle = tinta;
      x.lineWidth = 9;
      x.beginPath();
      if (nama === 'penasaran') {
        const naik = (s === 1 ? -18 : 2) + alisShift;
        x.moveTo(mx - 24, my - 46 + naik);
        x.quadraticCurveTo(mx, my - 60 + naik, mx + 24, my - 46 + naik);
      } else if (nama === 'bingung') {
        const yKiri = (s === -1 ? -46 : -62) + alisShift;
        const yKanan = (s === -1 ? -60 : -46) + alisShift;
        x.moveTo(mx - 24, my + yKiri);
        x.quadraticCurveTo(mx, my + (yKiri + yKanan) / 2 - 8, mx + 24, my + yKanan);
      } else if (nama === 'terharu' || nama === 'malu' || nama === 'sedih') {
        x.moveTo(mx - s * 24, my - 62 + alisShift);
        x.quadraticCurveTo(mx, my - 56 + alisShift, mx + s * 24, my - 44 + alisShift);
      } else if (nama === 'kesal') {
        x.moveTo(mx - s * 26, my - 44 + alisShift);
        x.lineTo(mx + s * 26, my - 62 + alisShift);
      } else if (nama === 'kaget') {
        x.moveTo(mx - 24, my - 62 + alisShift);
        x.quadraticCurveTo(mx, my - 80 + alisShift, mx + 24, my - 62 + alisShift);
      } else if (nama === 'bangga') {
        const naik = (s === 1 ? -12 : -4) + alisShift;
        x.moveTo(mx - 24, my - 48 + naik);
        x.quadraticCurveTo(mx, my - 64 + naik, mx + 24, my - 48 + naik);
      } else if (nama === 'lelah') {
        x.moveTo(mx - 24, my - 42 + alisShift);
        x.lineTo(mx + 24, my - 42 + alisShift);
      } else {
        x.moveTo(mx - 22, my - 52 + alisShift);
        x.quadraticCurveTo(mx, my - 58 + alisShift, mx + 22, my - 52 + alisShift);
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

    // Mulut (4 tahap halus mengikuti amplop suara: 0=diam, 1=buka kecil/jeda frasa, 2=bicara sedang, 3=vokal lebar/senyum bicara)
    x.strokeStyle = tinta;
    x.fillStyle = tinta;
    x.lineWidth = 11;
    const by = 82;

    if (e.mulut) {
      const senyumBicara = nama === 'senang' || nama === 'tertawa' || nama === 'malu' || nama === 'bangga';
      if (e.mulut === 1) {
        // Buka kecil halus (jeda antarfrasa / transisi konsonan)
        x.beginPath();
        x.ellipse(0, by + 4, senyumBicara ? 20 : 15, 7, 0, 0, Math.PI * 2);
        x.fill();
      } else {
        const rx = e.mulut >= 3 ? (senyumBicara ? 28 : 25) : (senyumBicara ? 23 : 19);
        const ry = e.mulut >= 3 ? 21 : 14;
        if (senyumBicara) {
          // Senyum bicara bentuk D-lembut agar tetap hangat saat berbicara
          x.beginPath();
          x.moveTo(-rx, by - 1);
          x.quadraticCurveTo(0, by + 4, rx, by - 1);
          x.quadraticCurveTo(rx * 0.78, by + ry * 1.45, 0, by + ry * 1.45);
          x.quadraticCurveTo(-rx * 0.78, by + ry * 1.45, -rx, by - 1);
          x.closePath();
          x.fill();
          x.fillStyle = '#d97a6c';
          x.beginPath();
          x.ellipse(0, by + ry * 0.85, rx * 0.56, ry * 0.36, 0, 0, Math.PI * 2);
          x.fill();
        } else {
          x.beginPath();
          x.ellipse(0, by + 5, rx, ry, 0, 0, Math.PI * 2);
          x.fill();
          x.fillStyle = '#d97a6c';
          x.beginPath();
          x.ellipse(0, by + 5 + ry * 0.38, rx * 0.58, ry * 0.38, 0, 0, Math.PI * 2);
          x.fill();
        }
      }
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
    } else if (nama === 'bangga') {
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
    } else if (nama === 'kesal') {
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
