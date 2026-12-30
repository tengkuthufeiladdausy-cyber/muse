// CERITA PROYEK 5 — SERIAL KISAH PERJALANAN HIDUP: PART 02 "SECANGKIR KOPI" (FEIL & CINDY DI CIBINONG)
// Transisi antar-peta mulus (fade-out 0.35s + fade-in 0.35s), BGM romantis khusus Part 02, & SFX sinkron per aksi!
import { ganti, halus, jalanKe, urut } from './mesin/gerak.js';

const masukPeta = (t) => 1 - halus(t, 0, 0.35);
const keluarPeta = (t, dur = 4) => halus(t, Math.max(0, dur - 0.35), dur);
const transisiPeta = (t, dur = 4) => Math.max(masukPeta(t), keluarPeta(t, dur));
const transisiAkhir = (t, dur = 6) => Math.max(masukPeta(t), halus(t, Math.max(0, dur - 0.90), dur));
const goyangToleh = (t, pusat = 0, amp = 8, kec = 1.15) => pusat + Math.sin(t * kec) * amp;

const aturAlat = (tokoh, { hpFeil = false, hpCindy = false, kopiFeil = false, kopiCindy = false } = {}) => {
  if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = hpFeil;
  if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = hpCindy;
  if (tokoh.feil?.bagian?.kopi) tokoh.feil.bagian.kopi.visible = kopiFeil;
  if (tokoh.cindy?.bagian?.kopi) tokoh.cindy.bagian.kopi.visible = kopiCindy;
};

const aturGerbang = (dunia, bukaRad = 0) => {
  if (dunia?.gerbangKanan) dunia.gerbangKanan.rotation.y = bukaRad;
  if (dunia?.gerbangKiri) dunia.gerbangKiri.rotation.y = 0;
};

export const CERITA = {
  judul: 'Part 02 — Secangkir Kopi (Feil & Cindy)',
  asli: {
    aturan: 'Kelanjutan kisah nyata Feil dan Cindy setelah resmi jadian: pertemuan langsung pertama mereka yang diawali secangkir kopi di Cibinong.',
    masalah: 'Setelah akrab lewat chat, Feil ingin segera bertemu Cindy secara langsung meski ada sedikit rasa canggung pada pertemuan pertama di depan tempat kerjanya.',
    inti: 'Gestur sederhana mengantarkan secangkir kopi ke salon nail art Cindy mencairkan kecanggungan dan membuka masa-masa hangat penuh kenangan di Cibinong.',
    dariPengalaman: 'Nuansa hangat, manis, sedikit malu-malu pada pertemuan pertama yang sederhana namun membekas sepanjang perjalanan hubungan.',
  },
  musik: { file: 'bgm_part02.mp3', volume: 0.15 },
  warnaTeks: {
    narator: '#ffffff',
    feil: '#d6ecff',
    cindy: '#ffe0e8',
  },

  shot: [
    // ==================== BABAK 1: MAKIN DEKAT LEWAT CHAT & LINGKUNGAN CIBINONG ====================
    {
      nama: 'Malam hari — Feil & Cindy makin dekat bertukar pesan setiap hari',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.88, 1.54, 3.30], dariAkhir: [-0.80, 1.48, 2.86], lihat: [-0.92, 1.24, -0.78], lihatAkhir: [-0.88, 1.26, -0.78], fov: 45 },
      tokoh: (t) => ({
        feil: {
          pos: [-1.42, 0, -0.78],
          arah: 34,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'senang'], [4.2, 'tertawa'], [8.4, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.6, 'dada'], [7.2, 'depan'], [10.4, 'dada']]),
          tanganKiri: urut(t, [[0, 'depan'], [4.0, 'turun'], [8.0, 'depan']]),
          toleh: goyangToleh(t, 12, 7, 1.15),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: true });
        dunia.chatPanel.grup.visible = true;
        dunia.chatPanel.grup.scale.setScalar(0.88);
        dunia.chatPanel.grup.position.set(-0.48, 1.38 + Math.sin(t * 2.0) * 0.02, -0.78);
        dunia.chatPanel.atur('Cindy ❤️', 'online', t < 5.5
          ? [
              { dari: 'kiri', teks: ['Hari ini rame banget', 'di salon, capek tapi seru!'], jam: '20:32' },
              { dari: 'kanan', teks: ['Semangat terus ya Cin :)', 'Jangan lupa istirahat'], jam: '20:33 ✓✓' },
            ]
          : [
              { dari: 'kanan', teks: ['Semangat terus ya Cin :)', 'Jangan lupa istirahat'], jam: '20:33 ✓✓' },
              { dari: 'kiri', teks: ['Iyaa makasih Feil ❤️', 'Kamu juga ya!'], jam: '20:34' },
            ]
        );
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.4, volume: 0.48 },
        { file: 'sfx_kirim_chat.mp3', pada: 3.2, volume: 0.58 },
        { file: 'sfx_notif_chat.mp3', pada: 5.5, volume: 0.62 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '01_narator',
        jeda: 0.25,
        teks: 'Setelah resmi menjalin hubungan, Feil dan Cindy mulai semakin dekat. Hampir setiap hari mereka menghabiskan waktu untuk saling bertukar pesan dan mengenal satu sama lain lebih jauh.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Pagi di kamarnya — Feil ingin segera bertemu Cindy secara langsung',
      dunia: 'kamarFeil',
      cahaya: 'kamarPagi',
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'maju', sudut: -12 },
      tokoh: (t) => ({
        feil: {
          pos: [-1.42, 0, -0.78],
          arah: 26,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.8, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.5, 'dada'], [4.8, 'depan']]),
          toleh: goyangToleh(t, 4, 9, 1.0),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.10 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '02_narator',
        jeda: 0.2,
        teks: 'Namun, ada satu hal yang membuat Feil ingin segera bertemu Cindy secara langsung.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Perumahan Cibinong — Rumah Feil dan Cindy hanya berjarak beberapa rumah',
      dunia: 'komplekCibinong',
      cahaya: 'siang',
      kamera: { dari: [2.2, 2.05, 6.8], dariAkhir: [0.6, 1.85, 5.8], lihat: [-0.8, 1.25, -1.2], lihatAkhir: [0.6, 1.25, -1.2], fov: 48 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 9.5, [-1.85, 0, 0.65], [1.25, 0, 0.65], 12),
          ekspresi: ganti(t, [[0, 'tenang'], [5.0, 'senang']]),
          toleh: goyangToleh(t, -12, 10, 1.0),
          tanganKanan: urut(t, [[0, 'turun'], [5.2, 'pinggang'], [9.6, 'depan']]),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.15 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.6, volume: 0.30 },
        { file: 'sfx_langkah_kaki.mp3', pada: 4.5, volume: 0.28 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '03_narator',
        jeda: 0.2,
        teks: 'Saat itu Cindy sedang bekerja sebagai nail artist di Cibinong. Feil sendiri sudah mengetahui tempat tinggal Cindy karena rumah mereka memang hanya berjarak beberapa rumah.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 2: MEMBELI SECANGKIR KOPI & MENGABARI CINDY ====================
    {
      nama: 'Feil membeli secangkir kopi di kedai untuk diantar ke tempat kerja Cindy',
      dunia: 'warungKopi',
      cahaya: 'siang',
      kamera: { dari: [1.55, 1.62, 1.25], dariAkhir: [0.95, 1.54, 0.72], lihat: [-0.25, 1.15, -1.95], lihatAkhir: [-0.25, 1.15, -1.95], fov: 44 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.25, 0, -1.95],
          arah: 28,
          ekspresi: ganti(t, [[0, 'tenang'], [3.8, 'senang'], [7.5, 'bangga']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.5, 'dada'], [7.2, 'depan']]),
          tanganKiri: urut(t, [[0, 'turun'], [4.2, 'pinggang'], [7.8, 'turun']]),
          toleh: goyangToleh(t, 4, 9, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { kopiFeil: true }); },
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.18 },
        { file: 'sfx_kopi_serah.mp3', pada: 3.4, volume: 0.50 },
      ],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '04_narator',
        jeda: 0.2,
        teks: 'Suatu hari, Feil memutuskan untuk melakukan sesuatu yang sederhana. Dia membeli secangkir kopi untuk Cindy dan berniat mengantarkannya langsung ke tempat kerja.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Sebelum berangkat, Feil menghubungi Cindy terlebih dahulu',
      dunia: 'warungKopi',
      cahaya: 'siang',
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'maju', sudut: 18 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.25, 0, -1.95],
          arah: 22,
          ekspresi: ganti(t, [[0, 'penasaran'], [3.6, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.5, 'dada']]),
          toleh: goyangToleh(t, -2, 7, 1.15),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.8, volume: 0.50 },
        { file: 'sfx_kirim_chat.mp3', pada: 3.6, volume: 0.62 },
      ],
      gelap: keluarPeta,
      dialog: [
        {
          siapa: 'narator',
          suara: '05_narator',
          jeda: 0.2,
          teks: 'Sebelum berangkat, Feil menghubungi Cindy terlebih dahulu.',
        },
        {
          siapa: 'feil',
          suara: '06_feil',
          jeda: 0.25,
          teks: 'Cin, lu lagi kerja?',
        },
      ],
      sisa: 0.35,
    },

    {
      nama: 'Cindy di tempat kerjanya membalas pesan Feil',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.72, 1.42, -0.78], dariAkhir: [0.52, 1.40, -0.96], lihat: [0.0, 1.10, -2.40], lihatAkhir: [0.0, 1.10, -2.40], fov: 45 },
      tokoh: (t) => ({
        cindy: {
          pos: [0.0, 0, -2.40],
          arah: 18,
          ekspresi: ganti(t, [[0, 'penasaran'], [1.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [1.4, 'dada']]),
          toleh: goyangToleh(t, 0, 7, 1.2),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, 0);
        aturAlat(tokoh, { hpCindy: true });
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_notif_chat.mp3', pada: 0.2, volume: 0.62 },
      ],
      gelap: transisiPeta,
      dur: 3.1,
      dialog: [{
        siapa: 'cindy',
        suara: '07_cindy',
        jeda: 0.25,
        teks: 'Iya, kenapa?',
      }],
      sisa: 0.4,
    },

    {
      nama: 'Feil bilang mau mampir sebentar ke tempat kerja Cindy',
      dunia: 'warungKopi',
      cahaya: 'siang',
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'kiri', sudut: -16 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.25, 0, -1.95],
          arah: 16,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [1.6, 'dada']]),
          toleh: goyangToleh(t, 2, 7, 1.2),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_kirim_chat.mp3', pada: 0.2, volume: 0.60 },
      ],
      gelap: transisiPeta,
      dur: 3.2,
      dialog: [{
        siapa: 'feil',
        suara: '08_feil',
        jeda: 0.2,
        teks: 'Nggak, gue mau ke tempat lu sebentar.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Cindy penasaran bertanya mau ngapain',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [-0.70, 1.42, -0.80], dariAkhir: [-0.50, 1.40, -0.98], lihat: [0.0, 1.10, -2.40], lihatAkhir: [0.0, 1.10, -2.40], fov: 45 },
      tokoh: (t) => ({
        cindy: {
          pos: [0.0, 0, -2.40],
          arah: -14,
          ekspresi: 'bingung',
          tanganKanan: urut(t, [[0, 'depan'], [1.4, 'dagu']]),
          toleh: goyangToleh(t, -2, 8, 1.25),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, 0);
        aturAlat(tokoh, { hpCindy: true });
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_notif_chat.mp3', pada: 0.2, volume: 0.62 },
      ],
      gelap: transisiPeta,
      dur: 3.1,
      dialog: [{
        siapa: 'cindy',
        suara: '09_cindy',
        jeda: 0.25,
        teks: 'Mau ngapain?',
      }],
      sisa: 0.4,
    },

    {
      nama: 'Feil melangkah santai membawa kopi sambil tersenyum penuh kejutan',
      dunia: 'komplekCibinong',
      cahaya: 'siang',
      kamera: { dari: [1.85, 1.65, 3.85], dariAkhir: [1.15, 1.58, 3.15], lihat: [-0.35, 1.12, 0.55], lihatAkhir: [0.55, 1.12, 0.55], fov: 44 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 2.9, [-1.45, 0, 0.55], [0.85, 0, 0.55], 12),
          ekspresi: 'senang',
          tanganKanan: [46, 8, -10, 48],
          toleh: goyangToleh(t, -18, 8, 1.2),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { kopiFeil: true }); },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.15 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.1, volume: 0.32 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.2, volume: 0.58 },
      ],
      gelap: transisiPeta,
      dur: 3.1,
      dialog: [{
        siapa: 'feil',
        suara: '10_feil',
        jeda: 0.2,
        teks: 'Udah, nanti juga tahu.',
      }],
      sisa: 0.4,
    },

    // ==================== BABAK 3: TIBA DI DEPAN GERBANG SALON & PERTEMUAN PERTAMA ====================
    {
      nama: 'Feil tiba di depan gerbang Salon Nail Art Cibinong dan mengabari Cindy',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [1.85, 1.72, 4.95], dariAkhir: [1.15, 1.58, 3.95], lihat: [-0.55, 1.22, 0.45], lihatAkhir: [-0.65, 1.18, 0.95], fov: 46 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 4.2, [-2.45, 0, 1.15], [-0.65, 0, 1.05], 42),
          ekspresi: ganti(t, [[0, 'tenang'], [4.5, 'senang'], [7.8, 'penasaran']]),
          tanganKanan: urut(t, [[0, [48, 8, -10, 46]], [4.6, 'depan'], [7.8, 'dada']]),
          tanganKiri: urut(t, [[0, 'turun'], [4.8, 'depan'], [8.2, 'turun']]),
          toleh: goyangToleh(t, 8, 8, 1.1),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        aturGerbang(dunia, 0);
        // Pegang kopi saat berjalan, pegang HP saat mengabari Cindy sudah di depan!
        aturAlat(tokoh, { kopiFeil: t < 5.2, hpFeil: t >= 5.2 });
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.15 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.2, volume: 0.30 },
        { file: 'sfx_ketik_hp.mp3', pada: 5.5, volume: 0.50 },
        { file: 'sfx_kirim_chat.mp3', pada: 8.2, volume: 0.62 },
      ],
      gelap: masukPeta,
      dialog: [
        {
          siapa: 'narator',
          suara: '11_narator',
          jeda: 0.2,
          teks: 'Setelah membeli kopi, Feil langsung menuju tempat kerja Cindy. Dia kemudian mengabari Cindy bahwa dirinya sudah sampai.',
        },
        {
          siapa: 'feil',
          suara: '12_feil',
          jeda: 0.25,
          teks: 'Cin, gue udah di depan.',
        },
      ],
      sisa: 0.35,
    },

    {
      nama: 'Cindy di halaman salon kaget senang mendengar Feil sudah di depan',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.75, 1.42, -0.78], dariAkhir: [0.55, 1.40, -0.96], lihat: [0.15, 1.10, -2.35], lihatAkhir: [0.15, 1.10, -2.35], fov: 45 },
      tokoh: (t) => ({
        cindy: {
          pos: [0.15, 0, -2.35],
          arah: 14,
          ekspresi: ganti(t, [[0, 'kaget'], [1.3, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [1.2, 'dada']]),
          toleh: goyangToleh(t, 4, 7, 1.3),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, 0);
        aturAlat(tokoh, { hpCindy: true });
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.62 },
      ],
      dur: 3.1,
      dialog: [{
        siapa: 'cindy',
        suara: '13_cindy',
        jeda: 0.2,
        teks: 'Serius? Tunggu bentar, ya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Gerbang terbuka — Cindy keluar melangkah menemui Feil',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.82, 1.66, 5.45], dariAkhir: [0.42, 1.56, 5.10], lihat: [0.0, 1.14, 0.45], lihatAkhir: [0.0, 1.14, 0.95], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 1.05],
          arah: 54,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.2, 'senang']]),
          tanganKanan: [46, 8, -10, 48],
          toleh: goyangToleh(t, -12, 7, 1.1),
        },
        cindy: {
          ...jalanKe(t, 0.3, 3.8, [0.42, 0, -1.65], [0.52, 0, 1.05], -72),
          ekspresi: ganti(t, [[0, 'senang'], [2.8, 'malu']]),
          tanganKanan: urut(t, [[0, 'turun'], [3.8, 'depan']]),
          toleh: goyangToleh(t, -6, 6, 1.1),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        // Daun gerbang kanan terbuka mulus 0° -> 105° saat Cindy melangkah keluar!
        aturGerbang(dunia, -halus(t, 0.1, 1.35) * 1.82);
        aturAlat(tokoh, { kopiFeil: true });
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_gerbang_buka.mp3', pada: 0.1, volume: 0.45 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.5, volume: 0.30 },
      ],
      dialog: [{
        siapa: 'narator',
        suara: '14_narator',
        jeda: 0.2,
        teks: 'Nggak lama kemudian, Cindy keluar menuju gerbang tempat kerjanya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Pertemuan pertama mereka secara langsung di depan gerbang',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.0, 1.54, 5.20], dariAkhir: [0.0, 1.48, 4.85], lihat: [0.0, 1.14, 1.05], lihatAkhir: [0.0, 1.14, 1.05], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 1.05],
          arah: 74,
          ekspresi: ganti(t, [[0, 'kaget'], [1.8, 'senang']]),
          tanganKanan: [46, 8, -10, 48],
          toleh: goyangToleh(t, 4, 6, 1.0),
        },
        cindy: {
          pos: [0.52, 0, 1.05],
          arah: -74,
          ekspresi: ganti(t, [[0, 'malu'], [2.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.2, 'dada']]),
          toleh: goyangToleh(t, -4, 6, 1.0),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiFeil: true });
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 }],
      dialog: [{
        siapa: 'narator',
        suara: '15_narator',
        jeda: 0.2,
        teks: 'Dan akhirnya, mereka bertemu untuk pertama kalinya secara langsung.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Feil memperhatikan Cindy yang kini berdiri tepat di hadapannya',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [-0.88, 1.48, 2.75], dariAkhir: [-0.68, 1.45, 2.50], lihat: [0.52, 1.12, 1.05], lihatAkhir: [0.52, 1.14, 1.05], fov: 42 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 1.05],
          arah: 76,
          ekspresi: ganti(t, [[0, 'terharu'], [5.5, 'senang'], [10.5, 'terharu']]),
          tanganKanan: [46, 8, -10, 48],
          toleh: goyangToleh(t, 2, 5, 0.9),
        },
        cindy: {
          pos: [0.52, 0, 1.05],
          arah: -66,
          ekspresi: ganti(t, [[0, 'malu'], [4.5, 'senang'], [9.5, 'malu']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.8, 'depan'], [9.2, 'dada']]),
          toleh: goyangToleh(t, 4, 8, 1.0),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiFeil: true });
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 }],
      dialog: [{
        siapa: 'narator',
        suara: '16_narator',
        jeda: 0.2,
        teks: 'Feil memperhatikan Cindy yang sekarang berdiri tepat di hadapannya. Selama ini dia hanya bisa melihat wajah perempuan itu melalui layar ponsel. Tapi ternyata, melihatnya secara langsung memberikan kesan yang berbeda.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Close-up Cindy bertubuh mungil, berkulit putih, dan berwajah lucu',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [-0.18, 1.40, 2.55], dariAkhir: [-0.08, 1.38, 2.32], lihat: [0.52, 1.12, 1.05], lihatAkhir: [0.52, 1.14, 1.05], fov: 40 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 1.05],
          arah: 76,
          ekspresi: ganti(t, [[0, 'senang'], [3.0, 'terharu']]),
          tanganKanan: [46, 8, -10, 48],
          tanganKiri: urut(t, [[0, 'turun'], [2.8, 'depan']]),
          toleh: goyangToleh(t, 4, 6, 1.05),
        },
        cindy: {
          pos: [0.52, 0, 1.05],
          arah: -52,
          ekspresi: ganti(t, [[0, 'senang'], [2.6, 'malu'], [4.8, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.5, 'dada'], [4.6, 'depan']]),
          toleh: goyangToleh(t, 6, 8, 1.15),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiFeil: true });
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 }],
      dialog: [{
        siapa: 'narator',
        suara: '17_narator',
        jeda: 0.2,
        teks: 'Cindy memiliki tubuh mungil, kulit putih, dan wajah yang menurut Feil terlihat lucu.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Sedikit kecanggungan dan saling menatap di pertemuan pertama',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.18, 1.52, 5.15], dariAkhir: [-0.18, 1.50, 4.95], lihat: [0.0, 1.14, 1.05], lihatAkhir: [0.0, 1.14, 1.05], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 1.05],
          arah: 72,
          ekspresi: ganti(t, [[0, 'malu'], [5.5, 'tenang'], [11.0, 'malu']]),
          tanganKanan: [46, 8, -10, 48],
          tanganKiri: urut(t, [[0, 'turun'], [4.5, 'pinggang'], [9.5, 'turun'], [13.5, 'depan']]),
          toleh: goyangToleh(t, 2, 10, 0.95),
        },
        cindy: {
          pos: [0.52, 0, 1.05],
          arah: -72,
          ekspresi: ganti(t, [[0, 'malu'], [5.8, 'penasaran'], [11.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.8, 'turun'], [9.6, 'depan'], [13.8, 'dada']]),
          toleh: goyangToleh(t, -2, 10, 0.95),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiFeil: true });
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 }],
      dialog: [
        {
          siapa: 'narator',
          suara: '18_narator',
          jeda: 0.2,
          teks: 'Ada sedikit kecanggungan di antara keduanya. Meskipun sudah resmi menjadi pasangan, mereka tetap membutuhkan waktu untuk menyesuaikan diri dengan pertemuan pertama tersebut.',
        },
        {
          siapa: 'narator',
          suara: '19_narator',
          jeda: 0.3,
          teks: 'Keduanya sempat saling menatap sebelum akhirnya Cindy membuka percakapan.',
        },
      ],
      sisa: 0.3,
    },

    // ==================== BABAK 4: PERCAKAPAN HANGAT & MENYERAHKAN SECANGKIR KOPI ====================
    {
      nama: 'Dialog: Kok diem aja? — Hahaha, nggak. Lagi lihat aja.',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.12, 1.48, 4.95], dariAkhir: [-0.12, 1.46, 4.80], lihat: [0.0, 1.14, 1.05], lihatAkhir: [0.0, 1.14, 1.05], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 1.05],
          arah: 70,
          ekspresi: ganti(t, [[0, 'malu'], [1.7, 'tertawa'], [4.2, 'senang']]),
          tanganKanan: [46, 8, -10, 48],
          tanganKiri: urut(t, [[0, 'turun'], [1.8, 'depan'], [4.0, 'turun']]),
          toleh: goyangToleh(t, 4, 7, 1.25),
        },
        cindy: {
          pos: [0.52, 0, 1.05],
          arah: -70,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [1.8, 'dada'], [3.8, 'depan']]),
          toleh: goyangToleh(t, -4, 7, 1.2),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiFeil: true });
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 }],
      dialog: [
        {
          siapa: 'cindy',
          suara: '20_cindy',
          jeda: 0.18,
          teks: 'Kok diem aja?',
        },
        {
          siapa: 'feil',
          suara: '21_feil',
          jeda: 0.22,
          teks: 'Hahaha, nggak. Lagi lihat aja.',
        },
      ],
      sisa: 0.3,
    },

    {
      nama: 'Dialog: Lihat apaan? — Ya lihat lu. Biasanya cuma lihat dari HP.',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.42, 1.48, 5.00], dariAkhir: [0.18, 1.46, 4.82], lihat: [-0.04, 1.14, 1.05], lihatAkhir: [-0.02, 1.14, 1.05], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 1.05],
          arah: 64,
          ekspresi: ganti(t, [[0, 'senang'], [1.5, 'tertawa'], [4.4, 'senang']]),
          tanganKanan: [46, 8, -10, 48],
          tanganKiri: urut(t, [[0, 'turun'], [1.8, 'lambai'], [4.2, 'depan']]),
          toleh: goyangToleh(t, 4, 7, 1.2),
        },
        cindy: {
          pos: [0.52, 0, 1.05],
          arah: -68,
          ekspresi: ganti(t, [[0, 'bingung'], [2.4, 'malu'], [4.6, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.4, 'dada']]),
          toleh: goyangToleh(t, -2, 8, 1.15),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiFeil: true });
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 }],
      dialog: [
        {
          siapa: 'cindy',
          suara: '22_cindy',
          jeda: 0.18,
          teks: 'Lihat apaan?',
        },
        {
          siapa: 'feil',
          suara: '23_feil',
          jeda: 0.22,
          teks: 'Ya lihat lu. Biasanya cuma lihat dari HP.',
        },
      ],
      sisa: 0.3,
    },

    {
      nama: 'Feil mengulurkan secangkir kopi ke Cindy: Nih, buat lu.',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.0, 1.46, 4.85], dariAkhir: [0.0, 1.44, 4.65], lihat: [0.0, 1.12, 1.05], lihatAkhir: [0.0, 1.12, 1.05], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.50, 0, 1.05],
          arah: 76,
          ekspresi: 'senang',
          // Mengulurkan secangkir kopi ke depan ke arah Cindy!
          tanganKanan: urut(t, [[0, [46, 8, -10, 48]], [2.2, [74, 4, -8, 18]], [5.4, [76, 4, -8, 16]]]),
          toleh: goyangToleh(t, 2, 5, 1.1),
        },
        cindy: {
          pos: [0.50, 0, 1.05],
          arah: -76,
          ekspresi: ganti(t, [[0, 'malu'], [2.5, 'senang'], [5.2, 'kaget']]),
          tanganKanan: urut(t, [[0, 'dada'], [3.0, 'depan'], [5.4, [66, 4, 8, 22]]]),
          toleh: goyangToleh(t, -2, 6, 1.1),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiFeil: true });
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 },
        { file: 'sfx_kopi_serah.mp3', pada: 5.2, volume: 0.58 },
      ],
      dialog: [
        {
          siapa: 'narator',
          suara: '24_narator',
          jeda: 0.2,
          teks: 'Cindy tersenyum kecil, sementara Feil menyerahkan kopi yang sejak tadi dibawanya.',
        },
        {
          siapa: 'feil',
          suara: '25_feil',
          jeda: 0.22,
          teks: 'Nih, buat lu.',
        },
      ],
      sisa: 0.25,
    },

    {
      nama: 'Kopi berpindah ke tangan Cindy: Eh, kopi? Buat aku?',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [-0.36, 1.46, 4.92], dariAkhir: [-0.16, 1.44, 4.74], lihat: [0.04, 1.14, 1.05], lihatAkhir: [0.02, 1.14, 1.05], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.50, 0, 1.05],
          arah: 74,
          ekspresi: ganti(t, [[0, 'senang'], [2.4, 'bangga']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.2, 'pinggang']]),
          toleh: goyangToleh(t, 4, 6, 1.2),
        },
        cindy: {
          pos: [0.50, 0, 1.05],
          arah: -70,
          ekspresi: ganti(t, [[0, 'kaget'], [1.8, 'senang']]),
          // Cindy menerima & memegang secangkir kopi 3D di tangan kanan!
          tanganKanan: [52, 8, -8, 46],
          tanganKiri: urut(t, [[0, 'dada'], [2.2, 'depan']]),
          toleh: goyangToleh(t, -2, 6, 1.2),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiCindy: true });
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 },
        { file: 'sfx_kopi_serah.mp3', pada: 0.15, volume: 0.48 },
      ],
      dialog: [
        {
          siapa: 'cindy',
          suara: '26_cindy',
          jeda: 0.18,
          teks: 'Eh, kopi? Buat aku?',
        },
        {
          siapa: 'feil',
          suara: '27_feil',
          jeda: 0.22,
          teks: 'Ya buat siapa lagi?',
        },
      ],
      sisa: 0.25,
    },

    {
      nama: 'Tertawa hangat: Makasih ya — Diminum jangan cuma dibawa — Iya, bawel',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.0, 1.48, 4.92], dariAkhir: [0.10, 1.46, 4.78], lihat: [0.0, 1.14, 1.05], lihatAkhir: [0.0, 1.14, 1.05], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.50, 0, 1.05],
          arah: 72,
          ekspresi: ganti(t, [[0, 'senang'], [2.2, 'tertawa'], [5.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.4, 'lambai'], [5.4, 'pinggang']]),
          toleh: goyangToleh(t, 4, 8, 1.25),
        },
        cindy: {
          pos: [0.50, 0, 1.05],
          arah: -72,
          ekspresi: ganti(t, [[0, 'tertawa'], [2.6, 'senang'], [5.4, 'tertawa']]),
          tanganKanan: [52, 8, -8, 46],
          tanganKiri: urut(t, [[0, 'dada'], [2.8, 'depan'], [5.6, 'lambai']]),
          toleh: goyangToleh(t, -4, 8, 1.25),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiCindy: true });
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.12 }],
      dialog: [
        {
          siapa: 'cindy',
          suara: '28_cindy',
          jeda: 0.18,
          teks: 'Hahaha. Makasih, ya.',
        },
        {
          siapa: 'feil',
          suara: '29_feil',
          jeda: 0.22,
          teks: 'Iya. Diminum, jangan cuma dibawa.',
        },
        {
          siapa: 'cindy',
          suara: '30_cindy',
          jeda: 0.22,
          teks: 'Iya, bawel.',
        },
      ],
      sisa: 0.35,
    },

    {
      nama: 'Momen sederhana sebelum Cindy kembali bekerja di salon',
      dunia: 'salonNailArt',
      cahaya: 'sore',
      kamera: { dari: [0.58, 1.62, 5.35], dariAkhir: [0.92, 1.78, 5.75], lihat: [0.0, 1.15, 0.75], lihatAkhir: [0.0, 1.20, 0.45], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 1.05],
          arah: 64,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [4.2, 'lambai'], [8.0, 'lambai']]),
          toleh: goyangToleh(t, 4, 8, 1.1),
        },
        cindy: {
          ...jalanKe(t, 5.2, 9.8, [0.50, 0, 1.05], [0.35, 0, -1.25], 165),
          arah: t < 5.2 ? -64 : 165,
          ekspresi: 'senang',
          tanganKanan: [52, 8, -8, 46],
          tanganKiri: urut(t, [[0, 'depan'], [3.8, 'lambai'], [5.5, 'turun']]),
          toleh: t < 5.2 ? goyangToleh(t, -4, 7, 1.1) : 18,
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturGerbang(dunia, -1.82);
        aturAlat(tokoh, { kopiCindy: true });
      },
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_langkah_kaki.mp3', pada: 5.4, volume: 0.28 },
      ],
      gelap: keluarPeta,
      dialog: [{
        siapa: 'narator',
        suara: '31_narator',
        jeda: 0.2,
        teks: 'Momen itu memang sederhana. Feil hanya datang, memberikan kopi, lalu menghabiskan sedikit waktu bersama Cindy sebelum perempuan itu kembali bekerja.',
      }],
      sisa: 0.4,
    },

    // ==================== BABAK 5: KEBIASAAN BARU & MASA-MASA MEMBEKAS DI CIBINONG ====================
    {
      nama: 'Awal kebiasaan baru di lingkungan komplek Cibinong yang berdekatan',
      dunia: 'komplekCibinong',
      cahaya: 'sore',
      kamera: { dari: [2.25, 2.05, 6.8], dariAkhir: [0.65, 1.72, 5.2], lihat: [0.0, 1.25, -0.5], lihatAkhir: [0.4, 1.18, 0.4], fov: 46 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 7.5, [-4.2, 0, 0.55], [-0.45, 0, 0.55], 68),
          ekspresi: ganti(t, [[0, 'senang'], [6.5, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'turun'], [7.5, 'lambai'], [10.5, 'depan']]),
          toleh: goyangToleh(t, 4, 8, 1.1),
        },
        cindy: {
          ...jalanKe(t, 0.0, 7.5, [4.2, 0, 0.55], [0.55, 0, 0.55], -68),
          ekspresi: ganti(t, [[0, 'senang'], [6.8, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'turun'], [7.2, 'lambai'], [10.4, 'dada']]),
          toleh: goyangToleh(t, -4, 8, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.20 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.4, volume: 0.26 },
        { file: 'sfx_langkah_kaki.mp3', pada: 4.0, volume: 0.26 },
      ],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '32_narator',
        jeda: 0.2,
        teks: 'Namun, pertemuan tersebut menjadi awal dari kebiasaan baru mereka. Karena tinggal di lingkungan yang sama dan hanya terpisah beberapa rumah, mereka punya banyak kesempatan untuk bertemu.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Berjalan berdampingan santai di trotoar komplek Cibinong',
      dunia: 'komplekCibinong',
      cahaya: 'sore',
      kamera: { dari: [1.35, 1.64, 4.45], dariAkhir: [2.85, 1.60, 4.25], lihat: [-0.4, 1.12, 0.45], lihatAkhir: [1.6, 1.12, 0.45], fov: 44 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 8.2, [-1.85, 0, 0.25], [1.45, 0, 0.25], 68),
          ekspresi: ganti(t, [[0, 'senang'], [4.2, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'turun'], [4.5, 'depan'], [7.2, 'turun']]),
          toleh: goyangToleh(t, -18, 8, 1.1),
        },
        cindy: {
          ...jalanKe(t, 0.0, 8.2, [-1.45, 0, 1.02], [1.85, 0, 1.02], 78),
          ekspresi: ganti(t, [[0, 'senang'], [3.8, 'tertawa'], [6.8, 'senang']]),
          tanganKiri: urut(t, [[0, 'turun'], [4.0, 'dada'], [7.0, 'turun']]),
          toleh: goyangToleh(t, 16, 8, 1.15),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.20 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.3, volume: 0.26 },
        { file: 'sfx_langkah_kaki.mp3', pada: 4.2, volume: 0.26 },
      ],
      gelap: keluarPeta,
      dialog: [{
        siapa: 'narator',
        suara: '33_narator',
        jeda: 0.2,
        teks: 'Nggak perlu perjalanan jauh, nggak perlu menunggu kesempatan khusus. Selama keduanya punya waktu, mereka bisa saling mengunjungi.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Menghabiskan waktu hangat bersama di bangku Taman Kota',
      dunia: 'tamanKota',
      cahaya: 'sore',
      kamera: { dari: [1.45, 1.62, 2.55], dariAkhir: [0.55, 1.54, 2.15], lihat: [0.0, 1.08, -1.39], lihatAkhir: [0.0, 1.10, -1.39], fov: 44 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.42, 0, -1.39],
          arah: 20,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'senang'], [4.0, 'tertawa'], [6.8, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.8, 'lambai'], [6.8, 'depan']]),
          toleh: goyangToleh(t, 14, 7, 1.1),
        },
        cindy: {
          pos: [0.42, 0, -1.39],
          arah: -20,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'senang'], [3.6, 'tertawa'], [6.5, 'senang']]),
          tanganKanan: [50, 8, -8, 46],
          tanganKiri: urut(t, [[0, 'depan'], [3.5, 'dada'], [6.5, 'depan']]),
          toleh: goyangToleh(t, -14, 7, 1.15),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { kopiCindy: true }); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.22 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '34_narator',
        jeda: 0.2,
        teks: 'Hari itu mungkin hanya dimulai dengan secangkir kopi. Tapi setelahnya, semakin banyak waktu yang mereka habiskan bersama.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Penutup — Masa-masa di Cibinong yang akan paling membekas',
      dunia: 'komplekCibinong',
      cahaya: 'sore',
      kamera: { dari: [0.65, 1.54, 3.45], dariAkhir: [1.55, 2.05, 5.45], lihat: [0.0, 1.14, 0.35], lihatAkhir: [0.0, 1.28, -0.45], fov: 45 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.46, 0, 0.45],
          arah: 18,
          ekspresi: ganti(t, [[0, 'senang'], [4.2, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [4.0, 'dada']]),
          toleh: goyangToleh(t, 10, 7, 0.9),
        },
        cindy: {
          pos: [0.46, 0, 0.45],
          arah: -18,
          ekspresi: ganti(t, [[0, 'senang'], [4.5, 'terharu']]),
          tanganKanan: [50, 8, -8, 46],
          tanganKiri: urut(t, [[0, 'depan'], [4.2, 'dada']]),
          toleh: goyangToleh(t, -10, 7, 0.9),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { kopiCindy: true }); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.22 }],
      gelap: transisiAkhir,
      dialog: [{
        siapa: 'narator',
        suara: '35_narator',
        jeda: 0.25,
        teks: 'Dan tanpa disadari, masa-masa di Cibinong akan menjadi salah satu bagian yang paling membekas dalam perjalanan hubungan mereka.',
      }],
      sisa: 1.4,
    },
  ],
};
