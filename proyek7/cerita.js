// CERITA PROYEK 7 — SERIAL KISAH PERJALANAN HIDUP: PART 04 "NATAL YANG TERTUNDA"
// Tokoh baru: Kak Vina (vina — antagonis, bos nail salon), Ayah Feil (ayahFeil), Ibu Feil (ibuFeil)
// Dunia baru: ruangTamuFeil, butikBaju + pohonNatal menyala di kamarCindy + pemakaian penuh GrabCar, bandaraJakarta (CGK T3) & bandaraManado (MDC)!
import { ganti, halus, jalanKe, urut } from './mesin/gerak.js';

const masukPeta = (t) => 1 - halus(t, 0, 0.35);
const keluarPeta = (t, dur = 4) => halus(t, Math.max(0, dur - 0.35), dur);
const transisiPeta = (t, dur = 4) => Math.max(masukPeta(t), keluarPeta(t, dur));
const transisiAkhir = (t, dur = 6) => Math.max(masukPeta(t), halus(t, Math.max(0, dur - 0.95), dur));
const goyangToleh = (t, pusat = 0, amp = 7, kec = 1.1) => pusat + Math.sin(t * kec) * amp;

const aturAlat = (tokoh, { hpFeil = false, hpCindy = false, hpVina = false, kopiFeil = false, kopiCindy = false, tasCindy = false } = {}) => {
  if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = hpFeil;
  if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = hpCindy;
  if (tokoh.vina?.bagian?.hp) tokoh.vina.bagian.hp.visible = hpVina;
  if (tokoh.feil?.bagian?.kopi) tokoh.feil.bagian.kopi.visible = kopiFeil;
  if (tokoh.cindy?.bagian?.kopi) tokoh.cindy.bagian.kopi.visible = kopiCindy;
  if (tokoh.cindy?.bagian?.tasBelanja) tokoh.cindy.bagian.tasBelanja.visible = tasCindy;
};

// Posisi standar duduk SELONJOR rapi di TENGAH kasur (kaki lurus santai di atas kasur, nol tembus kasur!)
const POS_FEIL_KASUR = [-2.25, 0, -0.95];
const POS_CINDY_KASUR = [0.0, 0, -0.95];
const POS_CINDY_MANADO = [-0.10, 0, -0.95];
const DUDUK_FEIL_KASUR = { pos: POS_FEIL_KASUR, duduk: 0.57, selonjor: true };
const DUDUK_CINDY_CBG = { pos: POS_CINDY_KASUR, duduk: 0.52, selonjor: true };
const DUDUK_CINDY_MDC = { pos: POS_CINDY_MANADO, duduk: 0.53, selonjor: true };

export const CERITA = {
  judul: 'Part 04 — Natal yang Tertunda (Feil & Cindy)',
  asli: {
    aturan: 'Rencana Feil ikut merayakan Natal bersama Cindy di Manado batal mendadak karena Kak Vina (bos Cindy) menghasut orang tua Feil; kontrak kerja Cindy berakhir, Kak Vina memutus komunikasi, dan Feil membantu mengatur GrabCar serta kerabat dekat bandara agar Cindy tidak sendirian pulang ke Manado.',
    masalah: 'Pengkhianatan Kak Vina membuat orang tua Feil melarangnya berangkat meski tiket & persiapan sudah siap, memaksa mereka menjalani Natal secara terpisah untuk pertama kalinya.',
    inti: 'Meski jarak dan keadaan memisahkan dan tidak bisa mengantar langsung ke bandara, ketulusan Feil tetap hadir memastikan Cindy pulang dengan aman.',
    dariPengalaman: 'Hangat penuh harap di awal, tegang & menyakitkan saat hasutan Kak Vina, lalu haru mendalam saat keberangkatan GrabCar dan Malam Natal terpisah.',
  },
  musik: { file: 'bgm_part04.mp3', volume: 0.16 },
  warnaTeks: {
    narator: '#ffffff',
    feil: '#d6ecff',
    cindy: '#ffe0e8',
  },

  shot: [
    // ==================== BABAK 1: RENCANA NATAL BERSAMA DI MANADO ====================
    {
      nama: 'Taman Kota Cibinong — Membicarakan rencana berikutnya, Feil ikut ke Manado',
      dunia: 'tamanKota',
      cahaya: 'sore',
      kamera: { dari: [0.55, 1.56, 2.75], dariAkhir: [-0.25, 1.52, 2.45], lihat: [0.0, 1.08, -1.39], lihatAkhir: [0.0, 1.08, -1.39], fov: 46 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.42, 0, -1.39],
          arah: 24,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'senang'], [6.5, 'tertawa'], [11.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [5.0, 'dada'], [10.0, 'depan']]),
          toleh: goyangToleh(t, 12, 7, 1.1),
        },
        cindy: {
          pos: [0.42, 0, -1.39],
          arah: -24,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'senang'], [5.5, 'tertawa'], [10.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.5, 'depan'], [9.5, 'lambai']]),
          toleh: goyangToleh(t, -12, 7, 1.15),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.18 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '01_narator',
        jeda: 0.25,
        teks: 'Setelah melewati berbulan-bulan kebersamaan di Cibinong, Feil dan Cindy mulai membicarakan rencana berikutnya. Cindy akan kembali ke Manado, dan kali ini Feil sudah punya rencana untuk ikut bersamanya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Kafe Cibinong — Cindy bercerita tidak ingin melewati Natal sendirian lagi',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [0.30, 1.78, 4.65], dariAkhir: [-0.25, 1.72, 4.35], lihat: [0.0, 1.14, -0.41], lihatAkhir: [0.0, 1.14, -0.41], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.86, 0, -0.41],
          arah: 78,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'senang'], [7.0, 'terharu'], [12.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [6.0, 'dada'], [11.5, 'depan']]),
          toleh: goyangToleh(t, 4, 6, 1.05),
        },
        cindy: {
          pos: [0.86, 0, -0.41],
          arah: -78,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'senang'], [6.5, 'terharu'], [11.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'dada'], [5.5, 'depan'], [11.0, 'dada']]),
          toleh: goyangToleh(t, -4, 6, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '02_narator',
        jeda: 0.25,
        teks: 'Mereka ingin merayakan Natal bersama di Manado, kemudian kembali lagi ke Jakarta. Cindy sendiri pernah bercerita bahwa dia tidak ingin melewati Natal sendirian. Dia ingin merayakannya bersama pasangan yang dia sayangi.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 2: PERSETUJUAN AWAL KAK VINA & PERSIAPAN PERJALANAN ====================
    {
      nama: 'Depan Salon Nail Art — Menyampaikan rencana ke Kak Vina (bos Cindy)',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [0.15, 1.68, 6.25], dariAkhir: [-0.15, 1.64, 5.95], lihat: [0.0, 1.16, 0.72], lihatAkhir: [0.0, 1.16, 0.72], fov: 49 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.72, 0, 0.82],
          arah: 52,
          ekspresi: ganti(t, [[0, 'tenang'], [6.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [5.0, 'dada'], [10.0, 'depan']]),
          toleh: goyangToleh(t, 8, 6, 1.05),
        },
        cindy: {
          pos: [-0.04, 0, 0.92],
          arah: 44,
          ekspresi: ganti(t, [[0, 'senang'], [7.0, 'tenang']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.5, 'depan'], [9.5, 'dada']]),
          toleh: goyangToleh(t, 8, 6, 1.1),
        },
        vina: {
          pos: [0.72, 0, 0.65],
          arah: -54,
          ekspresi: ganti(t, [[0, 'tenang'], [6.5, 'bangga'], [10.5, 'tenang']]),
          tanganKanan: urut(t, [[0, 'pinggang'], [6.0, 'depan'], [10.5, 'pinggang']]),
          toleh: goyangToleh(t, -6, 5, 0.95),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh);
        if (dunia?.gerbangKiri) dunia.gerbangKiri.rotation.y = 1.2;
        if (dunia?.gerbangKanan) dunia.gerbangKanan.rotation.y = -1.2;
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 }],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '03_narator',
        jeda: 0.2,
        teks: 'Rencana itu sebenarnya sudah dibicarakan jauh-jauh hari. Mereka juga sudah menyampaikan rencana tersebut kepada Vina, bos Cindy yang merupakan kerabat jauhnya. Cindy biasa memanggilnya Kak Vina.',
      }],
      sisa: 0.25,
    },

    {
      nama: 'Kak Vina awalnya mengiyakan bahwa Feil boleh ikut ke Manado',
      dunia: 'salonNailArt',
      cahaya: 'siang',
      kamera: { dari: [-0.20, 1.62, 5.85], dariAkhir: [0.20, 1.58, 5.55], lihat: [0.05, 1.16, 0.72], lihatAkhir: [0.05, 1.16, 0.72], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.72, 0, 0.82],
          arah: 58,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'dada'], [4.0, 'depan']]),
          toleh: goyangToleh(t, 10, 6, 1.1),
        },
        cindy: {
          pos: [-0.04, 0, 0.92],
          arah: 48,
          ekspresi: ganti(t, [[0, 'senang'], [4.0, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [4.0, 'dada']]),
          toleh: goyangToleh(t, 8, 6, 1.15),
        },
        vina: {
          pos: [0.72, 0, 0.65],
          arah: -52,
          ekspresi: ganti(t, [[0, 'senang'], [4.2, 'bangga']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.8, 'pinggang']]),
          angguk: ganti(t, [[0, 0], [2.5, 8], [4.5, 0]]),
          toleh: goyangToleh(t, -6, 5, 1.0),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh);
        if (dunia?.gerbangKiri) dunia.gerbangKiri.rotation.y = 1.2;
        if (dunia?.gerbangKanan) dunia.gerbangKanan.rotation.y = -1.2;
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 }],
      gelap: keluarPeta,
      dialog: [{
        siapa: 'narator',
        suara: '04_narator',
        jeda: 0.2,
        teks: 'Awalnya, Vina tidak mempermasalahkan rencana itu. Dia bahkan sudah mengiyakan bahwa Feil boleh ikut ke Manado.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Butik Baju — Membeli baju baru dan menyiapkan perlengkapan ke Manado',
      dunia: 'butikBaju',
      cahaya: 'dalam',
      kamera: { dari: [0.24, 1.56, 3.65], dariAkhir: [-0.22, 1.52, 3.40], lihat: [0.0, 1.14, -0.82], lihatAkhir: [0.0, 1.14, -0.82], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.66, 0, -0.46],
          arah: 46,
          ekspresi: ganti(t, [[0, 'senang'], [6.0, 'tertawa'], [10.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [4.5, 'dada'], [9.0, 'depan']]),
          toleh: goyangToleh(t, 10, 7, 1.15),
        },
        cindy: {
          pos: [0.66, 0, -0.46],
          arah: -46,
          ekspresi: ganti(t, [[0, 'tertawa'], [5.5, 'senang'], [9.5, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.0, 'lambai'], [8.5, 'depan']]),
          toleh: goyangToleh(t, -10, 7, 1.2),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { tasCindy: true }); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '05_narator',
        jeda: 0.2,
        teks: 'Karena merasa semuanya sudah mendapat persetujuan, Feil dan Cindy mulai mempersiapkan perjalanan mereka. Mereka membeli baju baru dan menyiapkan berbagai keperluan untuk dibawa ke Manado.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Kamar Feil — Tiket pesawat untuk keduanya sudah dipesan lewat HP',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-1.85, 1.56, 2.05], dariAkhir: [-2.08, 1.50, 1.75], lihat: [-2.25, 1.06, -0.85], lihatAkhir: [-2.25, 1.06, -0.85], fov: 44 },
      tokoh: (t) => ({
        feil: {
          ...DUDUK_FEIL_KASUR,
          arah: 10,
          ekspresi: ganti(t, [[0, 'senang'], [1.8, 'bangga']]),
          tanganKanan: urut(t, [[0, 'depan'], [1.6, 'dada']]),
          toleh: goyangToleh(t, 4, 5, 1.1),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: true });
        if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_kirim_chat.mp3', pada: 1.4, volume: 0.45 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '06_narator',
        jeda: 0.2,
        teks: 'Tiket pesawat untuk keduanya pun sudah dipesan.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Dialog Kafe Penuh Harap — Nanti pas Natal kita bisa bareng, jangan sampai batal ya',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [-0.25, 1.76, 4.55], dariAkhir: [0.25, 1.72, 4.35], lihat: [0.0, 1.14, -0.41], lihatAkhir: [0.0, 1.14, -0.41], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'senang'], [6.0, 'tertawa'], [11.5, 'senang'], [13.2, 'bangga']]),
          tanganKanan: urut(t, [[0, 'depan'], [5.8, 'dada'], [11.8, 'depan'], [13.6, 'dada']]),
          toleh: goyangToleh(t, 4, 6, 1.15),
        },
        cindy: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'tertawa'], [5.8, 'senang'], [10.8, 'penasaran'], [13.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'lambai'], [5.5, 'dada'], [10.8, 'depan'], [13.8, 'dada']]),
          toleh: goyangToleh(t, -4, 6, 1.2),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      gelap: transisiPeta,
      dialog: [
        { siapa: 'cindy', suara: '07_cindy', jeda: 0.22, teks: 'Nanti pas Natal kita bisa bareng, ya. Aku seneng banget akhirnya nggak sendirian.' },
        { siapa: 'feil', suara: '08_feil', jeda: 0.22, teks: 'Iya. Kita berangkat bareng, nanti balik juga bareng.' },
        { siapa: 'cindy', suara: '09_cindy', jeda: 0.22, teks: 'Jangan sampai batal, ya.' },
        { siapa: 'feil', suara: '10_feil', jeda: 0.25, teks: 'Tenang aja. Kan semuanya udah disiapin.' },
      ],
      sisa: 0.35,
    },

    // ==================== BABAK 3: PENGKHIANATAN KAK VINA & LARANGAN ORANG TUA ====================
    {
      nama: 'Senja Cibinong — Hari keberangkatan mendekat, sesuatu yang tak terduga terjadi',
      dunia: 'komplekCibinong',
      cahaya: 'sore',
      kamera: { dari: [-1.25, 1.82, 5.85], dariAkhir: [1.15, 1.78, 5.65], lihat: [-1.25, 1.18, 0.55], lihatAkhir: [1.15, 1.18, 0.55], fov: 48 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 7.6, [-1.70, 0, 0.52], [0.70, 0, 0.52], 20),
          ekspresi: ganti(t, [[0, 'senang'], [4.2, 'tenang']]),
          toleh: goyangToleh(t, -6, 6, 1.0),
        },
        cindy: {
          ...jalanKe(t, 0.0, 7.6, [-0.80, 0, 0.68], [1.60, 0, 0.68], -20),
          ekspresi: ganti(t, [[0, 'senang'], [4.5, 'tenang']]),
          toleh: goyangToleh(t, 6, 6, 1.05),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh);
        if (dunia?.grabCar) dunia.grabCar.visible = false;
        if (dunia?.koperCibinong) dunia.koperCibinong.visible = false;
      },
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_tegang_halus.mp3', pada: 3.5, volume: 0.42 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '11_narator',
        jeda: 0.2,
        teks: 'Namun, ketika hari keberangkatan semakin dekat, sesuatu yang tidak mereka duga justru terjadi.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Ruang Tamu Orang Tua Feil — Kak Vina menghasut Ayah & Ibu Feil dengan cerita buruk Manado',
      dunia: 'ruangTamuFeil',
      cahaya: 'dalam',
      kamera: { dari: [-0.08, 1.62, 5.45], dariAkhir: [-0.15, 1.56, 5.05], lihat: [-0.08, 1.08, -1.35], lihatAkhir: [-0.10, 1.08, -1.35], fov: 49 },
      tokoh: (t) => ({
        vina: {
          pos: [-1.14, 0, -1.04],
          arah: 72,
          duduk: 0.44,
          ekspresi: ganti(t, [[0, 'licik'], [6.5, 'sinis'], [13.5, 'licik'], [18.0, 'kesal']]),
          tanganKanan: urut(t, [[0, 'depan'], [4.5, 'dada'], [9.5, 'depan'], [14.5, 'pinggang'], [18.5, 'depan']]),
          toleh: goyangToleh(t, 4, 6, 1.15),
        },
        ayahFeil: {
          pos: [0.04, 0, -1.48],
          arah: -12,
          duduk: 0.45,
          ekspresi: ganti(t, [[0, 'tenang'], [5.5, 'bingung'], [11.0, 'kaget'], [16.0, 'kesal']]),
          tanganKanan: urut(t, [[0, 'depan'], [6.0, 'dagu'], [12.0, 'dada'], [17.0, 'dagu']]),
          toleh: goyangToleh(t, -10, 5, 0.95),
        },
        ibuFeil: {
          pos: [0.96, 0, -1.48],
          arah: -22,
          duduk: 0.45,
          ekspresi: ganti(t, [[0, 'penasaran'], [5.0, 'kaget'], [11.5, 'sedih'], [16.5, 'bingung']]),
          tanganKanan: urut(t, [[0, 'dada'], [6.0, 'dagu'], [12.5, 'dada']]),
          toleh: goyangToleh(t, -12, 5, 1.0),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_tegang_halus.mp3', pada: 0.4, volume: 0.45 }],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '12_narator',
        jeda: 0.2,
        teks: 'Vina tiba-tiba berbicara kepada orang tua Feil. Dia menyampaikan berbagai hal buruk mengenai Cindy dan keluarganya di Manado. Dia menceritakan soal kebiasaan mabuk-mabukan hingga kasus penikaman yang pernah terjadi di sana. Cerita-cerita itu membuat orang tua Feil semakin khawatir.',
      }],
      sisa: 0.25,
    },

    {
      nama: 'Close-Up Antagonis Kak Vina — Padahal sejak awal Vina sudah mengiyakan rencana itu',
      dunia: 'ruangTamuFeil',
      cahaya: 'dalam',
      kamera: { dari: [-0.30, 1.38, 1.18], dariAkhir: [-0.42, 1.36, 0.95], lihat: [-1.10, 1.06, -1.02], lihatAkhir: [-1.12, 1.06, -1.04], fov: 42 },
      tokoh: (t) => ({
        vina: {
          pos: [-1.14, 0, -1.04],
          arah: 54,
          duduk: 0.44,
          ekspresi: ganti(t, [[0, 'sinis'], [4.2, 'licik']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.0, 'depan']]),
          toleh: goyangToleh(t, -6, 5, 0.9),
        },
        ayahFeil: {
          pos: [0.04, 0, -1.48],
          arah: -12,
          duduk: 0.45,
          ekspresi: ganti(t, [[0, 'bingung'], [4.5, 'kesal']]),
          tanganKanan: urut(t, [[0, 'dagu'], [4.5, 'dada']]),
          toleh: goyangToleh(t, -10, 5, 0.95),
        },
        ibuFeil: {
          pos: [0.96, 0, -1.48],
          arah: -22,
          duduk: 0.45,
          ekspresi: ganti(t, [[0, 'sedih'], [4.5, 'bingung']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.5, 'dagu']]),
          toleh: goyangToleh(t, -12, 5, 0.95),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_tegang_halus.mp3', pada: 0.2, volume: 0.36 }],
      dialog: [{
        siapa: 'narator',
        suara: '13_narator',
        jeda: 0.2,
        teks: 'Padahal, sejak awal Vina sudah mengetahui rencana perjalanan mereka dan sebelumnya tidak pernah mempermasalahkan Feil ikut ke Manado.',
      }],
      sisa: 0.25,
    },

    {
      nama: 'Ruang Tamu — Orang tua Feil akhirnya melarang Feil berangkat ke Manado',
      dunia: 'ruangTamuFeil',
      cahaya: 'dalam',
      kamera: { dari: [-0.04, 1.62, 5.45], dariAkhir: [-0.12, 1.56, 5.10], lihat: [-0.08, 1.08, -1.35], lihatAkhir: [-0.08, 1.08, -1.35], fov: 49 },
      tokoh: (t) => ({
        feil: {
          pos: [-1.14, 0, -1.04],
          arah: 72,
          duduk: 0.44,
          ekspresi: ganti(t, [[0, 'kaget'], [2.4, 'sedih']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.5, 'dada']]),
          angguk: ganti(t, [[0, 0], [3.0, 10]]),
          toleh: goyangToleh(t, 4, 5, 0.9),
        },
        ayahFeil: {
          pos: [0.04, 0, -1.48],
          arah: -16,
          duduk: 0.45,
          ekspresi: ganti(t, [[0, 'kesal'], [3.0, 'sedih']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.6, 'pinggang']]),
          toleh: goyangToleh(t, -12, 4, 0.95),
        },
        ibuFeil: {
          pos: [0.96, 0, -1.48],
          arah: -24,
          duduk: 0.45,
          ekspresi: 'sedih',
          tanganKanan: 'dada',
          toleh: goyangToleh(t, -12, 4, 0.9),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_tegang_halus.mp3', pada: 0.0, volume: 0.34 }],
      gelap: keluarPeta,
      dialog: [{
        siapa: 'narator',
        suara: '14_narator',
        jeda: 0.2,
        teks: 'Setelah mendengar perkataan Vina, orang tua Feil akhirnya melarangnya berangkat.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 4: DILEMA FEIL, TELEPON KABAR BATAL & KEKCEWAAN CINDY ====================
    {
      nama: 'Kamar Feil malam hari — Feil duduk selonjor terpukul tidak bisa mengabaikan larangan orang tuanya',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-1.80, 1.56, 2.08], dariAkhir: [-2.06, 1.50, 1.78], lihat: [-2.25, 1.04, -0.82], lihatAkhir: [-2.25, 1.04, -0.82], fov: 44 },
      tokoh: (t) => ({
        feil: {
          ...DUDUK_FEIL_KASUR,
          arah: 8,
          ekspresi: ganti(t, [[0, 'sedih'], [5.5, 'bingung'], [10.5, 'terharu']]),
          tanganKanan: urut(t, [[0, 'dagu'], [5.0, 'dada'], [10.0, 'dagu']]),
          angguk: ganti(t, [[0, 6], [6.0, 12], [11.0, 8]]),
          toleh: goyangToleh(t, 2, 6, 0.85),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: true });
        if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
      },
      efek: [{ file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '15_narator',
        jeda: 0.25,
        teks: 'Bagi Feil, keputusan itu bukan sesuatu yang mudah diterima. Dia sudah menyiapkan perjalanan tersebut bersama Cindy sejak lama. Namun, dia juga tidak bisa begitu saja mengabaikan larangan orang tuanya.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Split-Screen Telepon — Feil menyampaikan kabar berat soal larangan orang tua',
      split: {
        mode: 'telpon',
        durasiAwal: 412,
        atas: {
          label: 'Feil',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-2.05, 1.44, 1.40], dariAkhir: [-2.12, 1.40, 1.26], lihat: [-2.25, 1.02, -0.82], lihatAkhir: [-2.25, 1.02, -0.82], fov: 44 },
          tokoh: (t) => ({
            feil: {
              ...DUDUK_FEIL_KASUR,
              arah: 8,
              ekspresi: ganti(t, [[0, 'sedih'], [6.5, 'bingung'], [9.5, 'terharu']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'dada'], [6.2, 'depan'], [9.5, 'dada']]),
              toleh: goyangToleh(t, 2, 5, 0.9),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh, { hpFeil: true });
            if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
          },
        },
        bawah: {
          label: 'Cindy ❤️ (Cibinong)',
          dunia: 'kamarCindy',
          cahaya: 'kamarMalam',
          kamera: { dari: [0.12, 1.40, 1.38], dariAkhir: [0.04, 1.36, 1.24], lihat: [0.0, 1.00, -0.82], lihatAkhir: [0.0, 1.00, -0.82], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              ...DUDUK_CINDY_CBG,
              arah: -8,
              ekspresi: ganti(t, [[0, 'kaget'], [4.2, 'sedih'], [6.5, 'bingung'], [10.0, 'sedih']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'dada'], [6.4, 'depan'], [9.8, 'dada']]),
              toleh: goyangToleh(t, -2, 5, 0.9),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh, { hpCindy: true });
            if (dunia?.pohonNatal) dunia.pohonNatal.visible = false;
          },
        },
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_panggilan_vc.mp3', pada: 0.12, volume: 0.36 },
      ],
      gelap: transisiPeta,
      dialog: [
        { siapa: 'feil', suara: '16_feil', jeda: 0.22, teks: 'Aku sebenarnya masih mau ikut. Tapi orang tua aku nggak ngizinin setelah dengar omongan Kak Vina.' },
        { siapa: 'cindy', suara: '17_cindy', jeda: 0.22, teks: 'Terus gimana? Tiket kita udah dibeli.' },
        { siapa: 'feil', suara: '18_feil', jeda: 0.25, teks: 'Aku juga bingung. Aku nggak nyangka bakal jadi kayak gini.' },
      ],
      sisa: 0.35,
    },

    {
      nama: 'Kamar Cindy Cibinong malam hari — Cindy duduk selonjor kecewa perjalanan Natal gagal',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      kamera: { dari: [0.22, 1.44, 1.85], dariAkhir: [-0.05, 1.38, 1.58], lihat: [0.0, 1.00, -0.82], lihatAkhir: [0.0, 1.00, -0.82], fov: 44 },
      tokoh: (t) => ({
        cindy: {
          ...DUDUK_CINDY_CBG,
          arah: -8,
          ekspresi: ganti(t, [[0, 'sedih'], [6.0, 'terharu']]),
          tanganKanan: urut(t, [[0, 'dada'], [5.5, 'dagu']]),
          angguk: ganti(t, [[0, 6], [5.5, 12]]),
          toleh: goyangToleh(t, -2, 5, 0.85),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpCindy: true });
        if (dunia?.pohonNatal) dunia.pohonNatal.visible = false;
      },
      efek: [{ file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '19_narator',
        jeda: 0.2,
        teks: 'Cindy kecewa. Perjalanan yang sudah lama dia nantikan, terutama untuk bisa merayakan Natal bersama pasangannya, akhirnya tidak berjalan sesuai rencana.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Kamar Feil — Feil duduk selonjor dengan berat hati membatalkan tiket pesawatnya',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-1.98, 1.52, 1.92], dariAkhir: [-2.12, 1.48, 1.68], lihat: [-2.25, 1.04, -0.82], lihatAkhir: [-2.25, 1.04, -0.82], fov: 44 },
      tokoh: (t) => ({
        feil: {
          ...DUDUK_FEIL_KASUR,
          arah: 8,
          ekspresi: ganti(t, [[0, 'sedih'], [5.2, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [4.8, 'dada']]),
          angguk: 8,
          toleh: goyangToleh(t, 0, 4, 0.85),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: true });
        if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
        { file: 'sfx_ketik_hp.mp3', pada: 2.2, volume: 0.32 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '20_narator',
        jeda: 0.2,
        teks: 'Feil pun akhirnya membatalkan tiketnya. Bukan karena dia berubah pikiran atau tidak ingin menemani Cindy, tetapi karena keadaan membuatnya tidak bisa berangkat.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 5: KONTRAK KERJA BERAKHIR & KAK VINA MEMUTUS KOMUNIKASI ====================
    {
      nama: 'Salon Nail Art sore — Kontrak kerja Cindy berakhir karena Kak Vina akan menikah',
      dunia: 'salonNailArt',
      cahaya: 'sore',
      kamera: { dari: [0.25, 1.68, 6.25], dariAkhir: [-0.20, 1.64, 5.95], lihat: [-0.05, 1.16, 0.75], lihatAkhir: [-0.15, 1.16, 0.95], fov: 49 },
      tokoh: (t) => ({
        vina: {
          pos: [0.68, 0, 0.48],
          arah: -42,
          ekspresi: ganti(t, [[0, 'bangga'], [7.5, 'sinis']]),
          tanganKanan: urut(t, [[0, 'pinggang'], [7.0, 'dada']]),
          toleh: goyangToleh(t, -4, 5, 0.9),
        },
        cindy: {
          ...jalanKe(t, 5.5, 14.5, [-0.15, 0, 0.55], [-0.68, 0, 1.55], -22),
          ekspresi: ganti(t, [[0, 'tenang'], [5.5, 'sedih'], [10.5, 'lelah']]),
          toleh: goyangToleh(t, 4, 6, 0.9),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { tasCindy: true });
        if (dunia?.gerbangKiri) dunia.gerbangKiri.rotation.y = 1.15;
        if (dunia?.gerbangKanan) dunia.gerbangKanan.rotation.y = -1.15;
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_langkah_kaki.mp3', pada: 6.0, volume: 0.24 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '21_narator',
        jeda: 0.2,
        teks: 'Di tengah semua itu, pekerjaan Cindy bersama Vina juga berakhir. Kebetulan Vina akan menikah, dan kontrak kerja Cindy akhirnya dihentikan. Kepulangan Cindy ke Manado pun menjadi akhir dari pekerjaannya di sana.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Komplek Cibinong pagi — Hari keberangkatan Cindy akhirnya tiba',
      dunia: 'komplekCibinong',
      cahaya: 'pagi',
      kamera: { dari: [0.35, 1.62, 4.65], dariAkhir: [-0.15, 1.56, 4.25], lihat: [0.35, 1.12, 0.85], lihatAkhir: [0.35, 1.12, 0.85], fov: 47 },
      tokoh: (t) => ({
        cindy: {
          pos: [0.18, 0, 0.85],
          arah: 12,
          ekspresi: ganti(t, [[0, 'tenang'], [1.8, 'sedih']]),
          tanganKanan: urut(t, [[0, 'dada'], [2.0, 'depan']]),
          toleh: goyangToleh(t, 4, 8, 1.0),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpCindy: true });
        if (dunia?.grabCar) dunia.grabCar.visible = false;
        if (dunia?.koperCibinong) {
          dunia.koperCibinong.visible = true;
          dunia.koperCibinong.position.set(0.86, 0, 0.85);
        }
      },
      efek: [{ file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '22_narator',
        jeda: 0.2,
        teks: 'Sampai akhirnya, hari keberangkatan Cindy tiba.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Hubungan dengan Kak Vina memburuk — Kak Vina dingin dan membuang muka dari Cindy',
      dunia: 'salonNailArt',
      cahaya: 'pagi',
      kamera: { dari: [-0.10, 1.64, 5.75], dariAkhir: [0.12, 1.60, 5.45], lihat: [0.02, 1.16, 0.72], lihatAkhir: [0.02, 1.16, 0.72], fov: 48 },
      tokoh: (t) => ({
        cindy: {
          pos: [-0.52, 0, 0.88],
          arah: 56,
          ekspresi: ganti(t, [[0, 'bingung'], [6.0, 'sedih'], [11.0, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [6.5, 'dada'], [11.5, 'turun']]),
          toleh: goyangToleh(t, 8, 5, 0.9),
        },
        vina: {
          pos: [0.58, 0, 0.56],
          arah: 108, // Membuang badan & dingin mengabaikan Cindy!
          ekspresi: ganti(t, [[0, 'sinis'], [5.5, 'kesal'], [10.5, 'sinis']]),
          tanganKanan: urut(t, [[0, 'pinggang'], [4.5, 'depan'], [9.5, 'pinggang'], [13.0, 'dada']]),
          tanganKiri: 'dada',
          toleh: goyangToleh(t, 12, 12, 0.85),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpVina: true });
        if (dunia?.gerbangKiri) dunia.gerbangKiri.rotation.y = 0.25;
        if (dunia?.gerbangKanan) dunia.gerbangKanan.rotation.y = -0.25;
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_tegang_halus.mp3', pada: 1.0, volume: 0.34 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '23_narator',
        jeda: 0.2,
        teks: 'Alih-alih mendapat bantuan seperti yang seharusnya, hubungan Cindy dengan Vina justru semakin memburuk. Pada hari itu, Vina sudah tidak lagi berbicara atau berkomunikasi dengannya. Cindy seperti dilepas begitu saja.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Bandara Jakarta (CGK T3) — Cindy perantau yang harus mengurus perjalanan ke bandara seorang diri',
      dunia: 'bandaraJakarta',
      cahaya: 'pagi',
      kamera: { dari: [0.25, 1.72, 4.95], dariAkhir: [-0.20, 1.66, 4.60], lihat: [0.0, 1.32, -1.6], lihatAkhir: [0.0, 1.32, -1.6], fov: 49 },
      tokoh: (t) => ({
        cindy: {
          pos: [-0.15, 0, 0.72],
          arah: 14,
          ekspresi: ganti(t, [[0, 'bingung'], [4.5, 'sedih'], [8.0, 'lelah']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.2, 'dagu'], [7.8, 'depan']]),
          toleh: goyangToleh(t, 0, 14, 0.85),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
      efek: [{ file: 'sfx_bandara.mp3', pada: 0.0, volume: 0.28 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '24_narator',
        jeda: 0.2,
        teks: 'Padahal, Cindy adalah seorang perantau yang tidak terlalu mengenal seluk-beluk Jakarta. Dia harus mengurus perjalanan menuju bandara seorang diri.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 6: FEIL MEMBANTU MENGATUR GRABCAR & KERABAT DEKAT BANDARA ====================
    {
      nama: 'Kamar Feil — Mendengar keadaan itu, Feil duduk selonjor berusaha membantu sebisanya',
      dunia: 'kamarFeil',
      cahaya: 'kamarPagi',
      kamera: { dari: [-1.85, 1.56, 2.05], dariAkhir: [-2.08, 1.50, 1.75], lihat: [-2.25, 1.04, -0.82], lihatAkhir: [-2.25, 1.04, -0.82], fov: 44 },
      tokoh: (t) => ({
        feil: {
          ...DUDUK_FEIL_KASUR,
          arah: 8,
          ekspresi: ganti(t, [[0, 'bingung'], [2.0, 'tenang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.0, 'dada']]),
          toleh: goyangToleh(t, 2, 5, 1.0),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: true });
        if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.12 },
        { file: 'sfx_notif_chat.mp3', pada: 0.3, volume: 0.42 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '25_narator',
        jeda: 0.2,
        teks: 'Mendengar keadaan itu, Feil berusaha membantu sebisanya.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Split-Screen Telepon — Feil mencarikan GrabCar ke tempat kerabat dekat bandara',
      split: {
        mode: 'telpon',
        durasiAwal: 185,
        atas: {
          label: 'Feil',
          dunia: 'kamarFeil',
          cahaya: 'kamarPagi',
          kamera: { dari: [-2.05, 1.44, 1.40], dariAkhir: [-2.12, 1.40, 1.26], lihat: [-2.25, 1.02, -0.82], lihatAkhir: [-2.25, 1.02, -0.82], fov: 44 },
          tokoh: (t) => ({
            feil: {
              ...DUDUK_FEIL_KASUR,
              arah: 8,
              ekspresi: ganti(t, [[0, 'penasaran'], [4.8, 'tenang'], [10.0, 'senang']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'depan'], [4.8, 'dada'], [10.5, 'depan']]),
              toleh: goyangToleh(t, 2, 5, 1.0),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh, { hpFeil: true });
            if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
          },
        },
        bawah: {
          label: 'Cindy ❤️ (Cibinong)',
          dunia: 'kamarCindy',
          cahaya: 'kamarPagi',
          kamera: { dari: [0.12, 1.40, 1.38], dariAkhir: [0.04, 1.36, 1.24], lihat: [0.0, 1.00, -0.82], lihatAkhir: [0.0, 1.00, -0.82], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              ...DUDUK_CINDY_CBG,
              arah: -8,
              ekspresi: ganti(t, [[0, 'sedih'], [5.0, 'tenang'], [11.0, 'terharu']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'dada'], [5.5, 'depan'], [11.0, 'dada']]),
              toleh: goyangToleh(t, -2, 5, 1.0),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh, { hpCindy: true });
            if (dunia?.pohonNatal) dunia.pohonNatal.visible = false;
          },
        },
      },
      efek: [
        { file: 'sfx_panggilan_vc.mp3', pada: 0.12, volume: 0.36 },
      ],
      gelap: transisiPeta,
      dialog: [
        { siapa: 'feil', suara: '26_feil', jeda: 0.20, teks: 'Kamu nanti ke bandara sendiri?' },
        { siapa: 'cindy', suara: '27_cindy', jeda: 0.20, teks: 'Iya. Kayaknya begitu.' },
        { siapa: 'feil', suara: '28_feil', jeda: 0.22, teks: 'Ya udah, aku cariin GrabCar. Kamu ke tempat kerabat kamu dulu yang dekat bandara. Nanti dari sana lebih gampang.' },
        { siapa: 'cindy', suara: '29_cindy', jeda: 0.25, teks: 'Iya, makasih.' },
      ],
      sisa: 0.35,
    },

    {
      nama: 'Kamar Feil — Feil duduk selonjor memesan GrabCar & menghubungi orang tua Cindy',
      dunia: 'kamarFeil',
      cahaya: 'kamarPagi',
      kamera: { dari: [-1.80, 1.56, 2.08], dariAkhir: [-2.06, 1.50, 1.78], lihat: [-2.25, 1.04, -0.82], lihatAkhir: [-2.25, 1.04, -0.82], fov: 44 },
      tokoh: (t) => ({
        feil: {
          ...DUDUK_FEIL_KASUR,
          arah: 8,
          ekspresi: ganti(t, [[0, 'tenang'], [6.5, 'senang'], [12.0, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [5.5, [64, 18, 22, 88]], [13.5, 'depan']]),
          tanganKiri: urut(t, [[0, 'dada'], [6.0, 'depan'], [12.5, 'dada']]),
          toleh: goyangToleh(t, 4, 6, 1.0),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: true });
        if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
      },
      efek: [
        { file: 'sfx_ketik_hp.mp3', pada: 1.0, volume: 0.35 },
        { file: 'sfx_kirim_chat.mp3', pada: 4.5, volume: 0.42 },
        { file: 'sfx_panggilan_vc.mp3', pada: 6.2, volume: 0.30 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '30_narator',
        jeda: 0.25,
        teks: 'Feil kemudian mencarikan GrabCar untuk Cindy. Dia juga menghubungi orang tua Cindy dan memastikan bahwa ada kerabat mereka di Jakarta yang tinggal dekat bandara, sehingga Cindy punya tempat untuk singgah sebelum melanjutkan perjalanan.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 7: KEBERANGKATAN GRABCAR, TIBA DI MANADO & NATAL TERPISAH ====================
    {
      nama: 'Komplek Cibinong — Cindy berangkat menuju bandara menggunakan mobil GrabCar',
      dunia: 'komplekCibinong',
      cahaya: 'siang',
      kamera: { dari: [-0.25, 2.02, 10.6], dariAkhir: [3.10, 2.02, 10.4], lihat: [0.35, 1.18, 2.25], lihatAkhir: [3.45, 1.18, 2.45], fov: 49 },
      tokoh: (t) => {
        // Cindy berdiri di sisi trotoar kiri-tengah bersama kopernya, melambai haru, lalu masuk MPV putih bersih yang melaju!
        const uLaju = halus(t, 10.4, 15.2);
        const grabX = 2.15 + uLaju * 3.1;
        return {
          cindy: t < 10.0
            ? {
                ...jalanKe(t, 4.2, 9.6, [-0.25, 0, 1.45], [1.25, 0, 2.20], 56),
                ekspresi: ganti(t, [[0, 'terharu'], [4.2, 'sedih'], [7.5, 'tenang']]),
                tanganKanan: urut(t, [[0, 'lambai'], [3.8, 'turun']]),
                toleh: goyangToleh(t, -8, 6, 1.0),
              }
            : {
                pos: [grabX - 0.35, 0.22, 3.15],
                arah: 90,
                duduk: 0.44,
                ekspresi: 'terharu',
                tanganKanan: 'dada',
                toleh: goyangToleh(t, -18, 6, 1.1),
              },
        };
      },
      gerak: (t, { dunia, tokoh }) => {
        aturAlat(tokoh);
        if (dunia?.koperCibinong) {
          dunia.koperCibinong.visible = t < 10.0;
          const uJalan = halus(t, 4.2, 9.6);
          dunia.koperCibinong.position.set(0.32 + uJalan * 1.10, 0, 1.50 + uJalan * 0.65);
        }
        if (dunia?.grabCar) {
          dunia.grabCar.visible = true;
          const uLaju = halus(t, 10.4, 15.2);
          dunia.grabCar.position.set(2.15 + uLaju * 3.1, 0, 3.15);
        }
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_langkah_kaki.mp3', pada: 4.4, volume: 0.24 },
        { file: 'sfx_mobil_grab.mp3', pada: 10.0, volume: 0.55 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '31_narator',
        jeda: 0.25,
        teks: 'Setelah semuanya diatur, Cindy akhirnya berangkat menggunakan GrabCar. Feil tidak bisa mengantarnya langsung ke bandara, tetapi setidaknya dia memastikan Cindy tidak benar-benar sendirian mengurus kepulangannya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Bandara Sam Ratulangi Manado — Cindy mengabari sudah sampai lewat pesan singkat',
      dunia: 'bandaraManado',
      cahaya: 'sore',
      kamera: { dari: [0.35, 1.72, 4.85], dariAkhir: [-0.25, 1.66, 4.45], lihat: [0.0, 1.32, -1.6], lihatAkhir: [0.0, 1.32, -1.6], fov: 49 },
      tokoh: (t) => ({
        cindy: {
          pos: [0.0, 0, 0.65],
          arah: 8,
          ekspresi: ganti(t, [[0, 'lelah'], [4.2, 'senang'], [9.0, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [5.5, 'dada'], [9.5, 'depan']]),
          toleh: goyangToleh(t, 0, 8, 0.95),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
      efek: [
        { file: 'sfx_bandara.mp3', pada: 0.0, volume: 0.24 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.5, volume: 0.30 },
        { file: 'sfx_kirim_chat.mp3', pada: 4.0, volume: 0.44 },
        { file: 'sfx_notif_chat.mp3', pada: 7.8, volume: 0.44 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '32_narator',
        jeda: 0.25,
        teks: 'Beberapa waktu kemudian, Cindy mengabari bahwa dirinya sudah sampai. Komunikasi mereka kembali berlanjut lewat pesan singkat, meskipun kini jarak di antara mereka semakin jauh.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Bandara Manado — Pertama kalinya Cindy pulang ke Manado tanpa Feil di sampingnya',
      dunia: 'bandaraManado',
      cahaya: 'sore',
      kamera: { dari: [-0.95, 1.68, 4.75], dariAkhir: [0.85, 1.68, 4.75], lihat: [-0.95, 1.24, 0.55], lihatAkhir: [0.85, 1.24, 0.55], fov: 48 },
      tokoh: (t) => ({
        cindy: {
          ...jalanKe(t, 0.0, 5.8, [-0.95, 0, 0.55], [0.85, 0, 0.55], 12),
          ekspresi: ganti(t, [[0, 'sedih'], [3.0, 'terharu']]),
          toleh: goyangToleh(t, -4, 6, 0.9),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
      efek: [
        { file: 'sfx_bandara.mp3', pada: 0.0, volume: 0.22 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.4, volume: 0.24 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '33_narator',
        jeda: 0.25,
        teks: 'Untuk pertama kalinya, Cindy harus pulang ke Manado tanpa Feil di sampingnya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Split-Screen Malam Natal Terpisah — Feil di Cibinong & Cindy di Kamar Manado bersama Pohon Natal',
      split: {
        mode: 'ldr',
        atas: {
          label: 'Feil · Cibinong',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-2.04, 1.46, 1.46], dariAkhir: [-1.96, 1.48, 1.64], lihat: [-2.25, 1.02, -0.82], lihatAkhir: [-2.25, 1.02, -0.82], fov: 44 },
          tokoh: (t) => ({
            feil: {
              ...DUDUK_FEIL_KASUR,
              arah: 10,
              ekspresi: ganti(t, [[0, 'sedih'], [3.6, 'terharu']]),
              tanganKanan: urut(t, [[0, 'depan'], [3.8, 'dada']]),
              toleh: goyangToleh(t, 4, 5, 0.85),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh, { hpFeil: true });
            if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
          },
        },
        bawah: {
          label: 'Cindy · Manado 🎄',
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          kamera: { dari: [0.30, 1.44, 1.72], dariAkhir: [0.38, 1.46, 1.88], lihat: [0.24, 1.00, -0.88], lihatAkhir: [0.24, 1.00, -0.88], fov: 48 },
          tokoh: (t) => ({
            cindy: {
              ...DUDUK_CINDY_MDC,
              arah: -10,
              ekspresi: ganti(t, [[0, 'sedih'], [3.6, 'terharu']]),
              tanganKanan: urut(t, [[0, 'depan'], [3.8, 'dada']]),
              toleh: goyangToleh(t, -4, 5, 0.85),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh, { hpCindy: true });
            // Kamar Cindy Manado (terpisah dari Cibinong!) + Pohon Natal menyala bebas tembus kasur!
            if (dunia?.pohonNatal) dunia.pohonNatal.visible = true;
          },
        },
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_lonceng_gereja.mp3', pada: 0.6, volume: 0.24 },
      ],
      gelap: transisiAkhir,
      dialog: [{
        siapa: 'narator',
        suara: '34_narator',
        jeda: 0.25,
        teks: 'Dan Natal yang sebelumnya mereka bayangkan akan dirayakan bersama, kini harus dijalani secara terpisah.',
      }],
      sisa: 1.1,
    },
  ],
};
