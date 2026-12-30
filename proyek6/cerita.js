// CERITA PROYEK 6 — SERIAL KISAH PERJALANAN HIDUP: PART 03 "HARI-HARI DI CIBINONG"
// 10 Dunia Hidup (termasuk 6 dunia baru: Solaria, Timezone, Puncak Bogor, Gereja Cibinong, Kamar Cindy, Bandara Manado)
// + Fitur Split-Screen 3D Video Call Doa Bersama, BGM khusus Part 03, SFX sinkron, & transisi antar-peta mulus!
import { ganti, halus, jalanKe, urut } from './mesin/gerak.js';

const masukPeta = (t) => 1 - halus(t, 0, 0.35);
const keluarPeta = (t, dur = 4) => halus(t, Math.max(0, dur - 0.35), dur);
const transisiPeta = (t, dur = 4) => Math.max(masukPeta(t), keluarPeta(t, dur));
const transisiAkhir = (t, dur = 6) => Math.max(masukPeta(t), halus(t, Math.max(0, dur - 0.90), dur));
const goyangToleh = (t, pusat = 0, amp = 8, kec = 1.15) => pusat + Math.sin(t * kec) * amp;

const aturAlat = (tokoh, { hpFeil = false, hpCindy = false, kopiFeil = false, kopiCindy = false, tasCindy = false } = {}) => {
  if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = hpFeil;
  if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = hpCindy;
  if (tokoh.feil?.bagian?.kopi) tokoh.feil.bagian.kopi.visible = kopiFeil;
  if (tokoh.cindy?.bagian?.kopi) tokoh.cindy.bagian.kopi.visible = kopiCindy;
  if (tokoh.cindy?.bagian?.tasBelanja) tokoh.cindy.bagian.tasBelanja.visible = tasCindy;
};

export const CERITA = {
  judul: 'Part 03 — Hari-Hari di Cibinong (Feil & Cindy)',
  asli: {
    aturan: 'Kelanjutan kisah nyata Feil dan Cindy selama 6–7 bulan di Cibinong: kencan manis, ujian finansial & rencana nikah 25 November 2027, perbedaan keyakinan & menemani ke gereja, doa bersama lewat video call, hingga perpisahan menuju LDR Manado.',
    masalah: 'Di balik kebahagiaan harian, keduanya menghadapi perbedaan kebiasaan belanja vs menabung untuk masa depan, perbedaan keyakinan, dan kenyataan Cindy harus pulang ke Manado.',
    inti: 'Cinta tumbuh bukan hanya dari momen senang di mal atau Puncak, tetapi dari kesediaan saling mengerti, menemani ke gereja, berdoa bersama tiap malam, dan bertahan meski terpisah jarak.',
    dariPengalaman: 'Hangat, manis, jujur tentang konflik kecil pasangan muda, menyentuh hati di adegan gereja & video call doa bersama, serta haru di bandara.',
  },
  musik: { file: 'bgm_part03.mp3', volume: 0.16 },
  warnaTeks: {
    narator: '#ffffff',
    feil: '#d6ecff',
    cindy: '#ffe0e8',
  },

  shot: [
    // ==================== BABAK 1: KEBERSAMAAN 6–7 BULAN DI CIBINONG ====================
    {
      nama: 'Komplek Cibinong — Rumah hanya berjarak beberapa rumah, hampir tiap minggu bertemu',
      dunia: 'komplekCibinong',
      cahaya: 'pagi',
      kamera: { dari: [1.35, 1.85, 5.55], dariAkhir: [-0.25, 1.72, 5.15], lihat: [-0.45, 1.18, 0.45], lihatAkhir: [0.45, 1.18, 0.45], fov: 48 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 11.2, [-2.25, 0, 0.48], [0.85, 0, 0.48], 18),
          ekspresi: ganti(t, [[0, 'senang'], [5.0, 'tertawa'], [8.5, 'senang']]),
          toleh: goyangToleh(t, -10, 8, 1.1),
        },
        cindy: {
          ...jalanKe(t, 0.0, 11.2, [-1.25, 0, 0.72], [1.85, 0, 0.72], -18),
          ekspresi: ganti(t, [[0, 'senang'], [4.2, 'tertawa'], [8.0, 'senang']]),
          toleh: goyangToleh(t, 10, 8, 1.15),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh);
        if (dunia?.grabCar) dunia.grabCar.visible = false;
        if (dunia?.koperCibinong) dunia.koperCibinong.visible = false;
      },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.4, volume: 0.28 },
        { file: 'sfx_langkah_kaki.mp3', pada: 5.5, volume: 0.26 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '01_narator',
        jeda: 0.25,
        teks: 'Setelah resmi bersama, hari-hari Feil dan Cindy semakin dekat. Rumah mereka hanya berjarak beberapa rumah, jadi hampir setiap minggu mereka punya waktu untuk bertemu.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Makan bersama di Solaria — 6 sampai 7 bulan penuh kenangan di Cibinong',
      dunia: 'restoranSolaria',
      cahaya: 'dalam',
      kamera: { dari: [0.25, 1.78, 5.55], dariAkhir: [-0.20, 1.72, 5.20], lihat: [0.0, 1.12, -0.35], lihatAkhir: [0.0, 1.12, -0.35], fov: 49 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.94, 0, -0.35],
          arah: 82,
          duduk: 0.44,
          ekspresi: ganti(t, [[0, 'senang'], [2.8, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.4, 'dada'], [4.8, 'depan']]),
          toleh: goyangToleh(t, -6, 7, 1.2),
        },
        cindy: {
          pos: [0.94, 0, -0.35],
          arah: -82,
          duduk: 0.44,
          ekspresi: ganti(t, [[0, 'tertawa'], [2.6, 'senang'], [4.8, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.2, 'lambai'], [4.5, 'depan']]),
          toleh: goyangToleh(t, 6, 7, 1.25),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.22 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '02_narator',
        jeda: 0.2,
        teks: 'Selama kurang lebih enam sampai tujuh bulan di Cibinong, banyak hal yang mereka lakukan bersama.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Bermain seru di Timezone — Mal, Solaria, Timezone, Puncak, hingga Kafe',
      dunia: 'arenaTimezone',
      cahaya: 'arcade',
      kamera: { dari: [0.45, 1.66, 3.85], dariAkhir: [-0.35, 1.60, 3.55], lihat: [0.0, 1.22, -0.65], lihatAkhir: [0.0, 1.24, -0.65], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, -0.65],
          arah: 36,
          ekspresi: ganti(t, [[0, 'senang'], [3.0, 'tertawa'], [6.0, 'bangga']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.6, 'lambai'], [5.5, 'pinggang'], [7.8, 'depan']]),
          toleh: goyangToleh(t, 8, 9, 1.3),
        },
        cindy: {
          pos: [0.52, 0, -0.65],
          arah: -36,
          ekspresi: ganti(t, [[0, 'senang'], [2.8, 'kaget'], [5.6, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'dada'], [2.8, 'lambai'], [5.6, 'depan'], [7.8, 'dada']]),
          tanganKiri: urut(t, [[0, 'depan'], [3.0, 'dada'], [6.0, 'depan']]),
          toleh: goyangToleh(t, -8, 9, 1.35),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_arcade_timezone.mp3', pada: 0.0, volume: 0.34 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '03_narator',
        jeda: 0.2,
        teks: 'Mulai dari pergi ke mal, makan di Solaria, bermain di Timezone, jalan-jalan ke Puncak, sampai sekadar menghabiskan waktu di kafe.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 2: MEMANJAKAN CINDY DI MAL ====================
    {
      nama: 'Di Mal — Feil suka memanjakan Cindy dan berusaha membelikan yang ia inginkan',
      dunia: 'malKota',
      cahaya: 'siang',
      kamera: { dari: [0.32, 1.62, 2.85], dariAkhir: [-0.15, 1.56, 2.55], lihat: [0.0, 1.15, -1.35], lihatAkhir: [0.0, 1.15, -1.35], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, -1.35],
          arah: 54,
          ekspresi: ganti(t, [[0, 'senang'], [4.2, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.5, 'pinggang'], [6.5, 'depan']]),
          toleh: goyangToleh(t, 6, 8, 1.1),
        },
        cindy: {
          pos: [0.52, 0, -1.35],
          arah: -54,
          ekspresi: ganti(t, [[0, 'penasaran'], [3.2, 'senang'], [6.4, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.8, 'tunjuk'], [6.0, 'dada']]),
          toleh: goyangToleh(t, -6, 8, 1.2),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '04_narator',
        jeda: 0.2,
        teks: 'Feil termasuk orang yang suka memanjakan Cindy. Kalau Cindy menginginkan sesuatu, Feil sebisa mungkin berusaha membelikannya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Dialog Belanja 1: Eh, aku mau itu — Yang mana? — Itu, lucu banget',
      dunia: 'malKota',
      cahaya: 'siang',
      kamera: { dari: [0.0, 1.54, 2.65], dariAkhir: [0.10, 1.50, 2.48], lihat: [0.0, 1.14, -1.35], lihatAkhir: [0.0, 1.14, -1.35], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, -1.35],
          arah: 68,
          ekspresi: ganti(t, [[0, 'tenang'], [1.9, 'penasaran'], [4.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'turun'], [2.0, 'depan'], [4.2, 'dada']]),
          toleh: goyangToleh(t, 4, 7, 1.2),
        },
        cindy: {
          pos: [0.52, 0, -1.35],
          arah: -62,
          ekspresi: ganti(t, [[0, 'senang'], [2.2, 'senang'], [3.8, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'tunjuk'], [2.2, 'depan'], [3.8, 'tunjuk']]),
          toleh: goyangToleh(t, -4, 7, 1.25),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
      dialog: [
        { siapa: 'cindy', suara: '05_cindy', jeda: 0.18, teks: 'Eh, aku mau itu.' },
        { siapa: 'feil', suara: '06_feil', jeda: 0.18, teks: 'Yang mana?' },
        { siapa: 'cindy', suara: '07_cindy', jeda: 0.18, teks: 'Itu, lucu banget.' },
      ],
      sisa: 0.3,
    },

    {
      nama: 'Dialog Belanja 2: Ya udah, ambil aja — Serius? — Nggak, kalau kamu suka ya udah',
      dunia: 'malKota',
      cahaya: 'siang',
      kamera: { dari: [-0.20, 1.54, 2.65], dariAkhir: [0.18, 1.50, 2.45], lihat: [0.0, 1.14, -1.35], lihatAkhir: [0.0, 1.14, -1.35], fov: 47 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, -1.35],
          arah: 68,
          ekspresi: ganti(t, [[0, 'senang'], [4.5, 'bangga'], [7.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.4, 'pinggang'], [5.0, 'depan'], [7.5, 'dada']]),
          toleh: goyangToleh(t, 4, 7, 1.15),
        },
        cindy: {
          pos: [0.52, 0, -1.35],
          arah: -68,
          ekspresi: ganti(t, [[0, 'senang'], [2.4, 'kaget'], [5.2, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'dada'], [2.4, 'depan'], [5.2, 'lambai']]),
          tanganKiri: 'turun',
          toleh: goyangToleh(t, -4, 7, 1.2),
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { tasCindy: t >= 5.0 }); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
      gelap: keluarPeta,
      dialog: [
        { siapa: 'feil', suara: '08_feil', jeda: 0.18, teks: 'Ya udah, ambil aja.' },
        { siapa: 'cindy', suara: '09_cindy', jeda: 0.18, teks: 'Serius? Kamu nggak keberatan?' },
        { siapa: 'feil', suara: '10_feil', jeda: 0.20, teks: 'Nggak. Kalau kamu suka, ya udah.' },
      ],
      sisa: 0.35,
    },

    // ==================== BABAK 3: PUNCAK BOGOR & UJIAN KEUANGAN ====================
    {
      nama: 'Puncak Pass Bogor — Melihat Cindy senang sudah cukup membuat Feil bahagia',
      dunia: 'puncakBogor',
      cahaya: 'pagi',
      kamera: { dari: [0.35, 1.66, 3.85], dariAkhir: [-0.25, 1.62, 3.55], lihat: [0.0, 1.22, -0.55], lihatAkhir: [0.0, 1.24, -0.55], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, -0.55],
          arah: 32,
          ekspresi: ganti(t, [[0, 'senang'], [2.2, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.2, 'dada']]),
          toleh: goyangToleh(t, 10, 8, 1.15),
        },
        cindy: {
          pos: [0.52, 0, -0.55],
          arah: -32,
          ekspresi: ganti(t, [[0, 'tertawa'], [2.4, 'senang']]),
          tanganKanan: [50, 8, -8, 46],
          tanganKiri: urut(t, [[0, 'lambai'], [2.2, 'depan']]),
          toleh: goyangToleh(t, -10, 8, 1.2),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { kopiCindy: true }); },
      efek: [{ file: 'sfx_angin_puncak.mp3', pada: 0.0, volume: 0.30 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '11_narator',
        jeda: 0.2,
        teks: 'Buat Feil, melihat Cindy senang sudah cukup membuatnya bahagia.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Keadaan keuangan Feil tidak selalu stabil — duduk di kafe memikirkan pengeluaran',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [0.35, 1.82, 4.75], dariAkhir: [-0.15, 1.74, 4.45], lihat: [0.0, 1.14, -0.41], lihatAkhir: [0.0, 1.14, -0.41], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.86, 0, -0.41],
          arah: 74,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'bingung'], [4.2, 'sedih'], [7.5, 'tenang']]),
          tanganKanan: urut(t, [[0, 'dagu'], [3.8, 'depan'], [7.0, 'dagu']]),
          toleh: goyangToleh(t, -4, 7, 1.0),
        },
        cindy: {
          pos: [0.86, 0, -0.41],
          arah: -74,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'penasaran'], [4.5, 'bingung']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.8, 'dada'], [7.2, 'depan']]),
          toleh: goyangToleh(t, 4, 7, 1.05),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '12_narator',
        jeda: 0.2,
        teks: 'Tapi, keadaan keuangan Feil tidak selalu stabil. Ada kalanya dia belum bisa membelikan sesuatu saat Cindy menginginkannya.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Cindy diam atau ngambek ketika harus menunggu beberapa hari',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [-0.45, 1.78, 4.70], dariAkhir: [0.15, 1.72, 4.45], lihat: [0.0, 1.14, -0.41], lihatAkhir: [0.0, 1.14, -0.41], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.86, 0, -0.41],
          arah: 78,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'tenang'], [5.0, 'sedih'], [8.5, 'bingung']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.5, 'dada'], [7.0, 'depan']]),
          toleh: goyangToleh(t, 2, 7, 1.05),
        },
        cindy: {
          pos: [0.86, 0, -0.41],
          arah: -62,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'bingung'], [4.2, 'kesal'], [7.8, 'sedih']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.2, 'pinggang'], [7.8, 'dada']]),
          toleh: goyangToleh(t, -18, 6, 0.9),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
      dialog: [{
        siapa: 'narator',
        suara: '13_narator',
        jeda: 0.2,
        teks: 'Biasanya Feil akan bilang kalau barang itu bisa dibeli besok atau beberapa hari lagi. Namun, terkadang Cindy justru berubah diam atau ngambek karena harus menunggu.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Feil menenangkan dan menjelaskan dengan sabar kepada Cindy',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [0.42, 1.78, 4.65], dariAkhir: [0.0, 1.72, 4.40], lihat: [0.0, 1.14, -0.41], lihatAkhir: [0.0, 1.14, -0.41], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'terharu'], [4.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.8, 'dada'], [5.8, 'depan']]),
          toleh: goyangToleh(t, 4, 6, 1.05),
        },
        cindy: {
          pos: [0.86, 0, -0.41],
          arah: -76,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'sedih'], [4.2, 'tenang'], [6.8, 'senang']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.0, 'depan']]),
          toleh: goyangToleh(t, -6, 6, 1.0),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
      gelap: keluarPeta,
      dialog: [{
        siapa: 'narator',
        suara: '14_narator',
        jeda: 0.2,
        teks: 'Feil pun berusaha menenangkan dan menjelaskan bahwa dia bukan tidak mau membelikan, hanya saja belum bisa saat itu juga.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 4: JANJI MASA DEPAN (25 NOVEMBER 2027) & MENABUNG ====================
    {
      nama: 'Senja di Taman Kota — Sepakat menikah pada 25 November 2027',
      dunia: 'tamanKota',
      cahaya: 'sore',
      kamera: { dari: [1.15, 1.62, 2.75], dariAkhir: [0.25, 1.54, 2.40], lihat: [0.0, 1.08, -1.39], lihatAkhir: [0.0, 1.10, -1.39], fov: 46 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.42, 0, -1.39],
          arah: 22,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'senang'], [5.5, 'terharu'], [9.2, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [4.2, 'dada'], [8.0, 'depan']]),
          toleh: goyangToleh(t, 14, 7, 1.05),
        },
        cindy: {
          pos: [0.42, 0, -1.39],
          arah: -22,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'senang'], [5.2, 'malu'], [8.8, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.5, 'depan'], [8.2, 'dada']]),
          toleh: goyangToleh(t, -14, 7, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.22 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '15_narator',
        jeda: 0.25,
        teks: 'Di balik semua kebahagiaan itu, Feil dan Cindy juga mulai membicarakan masa depan mereka. Keduanya bahkan sudah sepakat untuk menikah pada 25 November 2027.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Kamar Feil malam hari — Serius menabung dan mengatur pengeluaran demi masa depan',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.62, 1.56, 3.15], dariAkhir: [-0.92, 1.48, 2.55], lihat: [-1.42, 1.22, -0.78], lihatAkhir: [-1.42, 1.22, -0.78], fov: 44 },
      tokoh: (t) => ({
        feil: {
          pos: [-1.42, 0, -0.78],
          arah: 24,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'tenang'], [5.5, 'bingung'], [11.0, 'terharu'], [14.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'dagu'], [4.5, 'depan'], [9.2, 'dada'], [13.5, 'depan']]),
          tanganKiri: urut(t, [[0, 'depan'], [5.0, 'turun'], [10.0, 'depan']]),
          toleh: goyangToleh(t, 4, 8, 1.0),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: true });
        if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_ketik_hp.mp3', pada: 4.5, volume: 0.35 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '16_narator',
        jeda: 0.2,
        teks: 'Sejak kesepakatan itu, Feil mulai lebih serius memikirkan masa depan. Dia mulai menyisihkan uang dan lebih memperhatikan pengeluarannya. Bukan karena ingin mengurangi kebahagiaan Cindy, melainkan karena dia ingin punya persiapan yang cukup untuk kehidupan mereka nanti.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Perubahan cara mengatur keuangan tidak selalu dipahami — menahan hari ini demi masa depan',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [-0.35, 1.80, 4.75], dariAkhir: [0.30, 1.74, 4.50], lihat: [0.0, 1.14, -0.41], lihatAkhir: [0.0, 1.14, -0.41], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.86, 0, -0.41],
          arah: 74,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'sedih'], [4.8, 'tenang'], [9.5, 'terharu']]),
          tanganKanan: urut(t, [[0, 'dagu'], [4.2, 'depan'], [8.5, 'dada']]),
          toleh: goyangToleh(t, 2, 7, 0.95),
        },
        cindy: {
          pos: [0.86, 0, -0.41],
          arah: -66,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'bingung'], [4.5, 'sedih'], [9.0, 'tenang']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.5, 'depan'], [8.8, 'dagu']]),
          toleh: goyangToleh(t, -12, 7, 0.95),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '17_narator',
        jeda: 0.2,
        teks: 'Sayangnya, perubahan cara Feil mengatur keuangan itu tidak selalu dipahami Cindy. Bagi Feil, ada hal-hal yang memang harus ditahan sekarang demi sesuatu yang lebih besar di masa depan.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 5: PERBEDAAN KEYAKINAN & MENEMANI KE GEREJA ====================
    {
      nama: 'Gereja Cibinong pagi Minggu — Perbedaan keyakinan di antara mereka',
      dunia: 'gerejaCibinong',
      cahaya: 'pagi',
      kamera: { dari: [0.55, 2.05, 6.25], dariAkhir: [0.0, 1.85, 5.45], lihat: [0.0, 1.65, -2.2], lihatAkhir: [0.0, 1.55, -1.8], fov: 48 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 9.6, [-1.45, 0, 2.65], [-0.52, 0, -1.15], 172),
          ekspresi: ganti(t, [[0, 'tenang'], [5.2, 'penasaran']]),
          toleh: goyangToleh(t, 6, 8, 1.0),
        },
        cindy: {
          ...jalanKe(t, 0.0, 9.6, [-0.45, 0, 2.55], [0.52, 0, -1.25], 188),
          ekspresi: ganti(t, [[0, 'senang'], [5.0, 'tenang']]),
          toleh: goyangToleh(t, -6, 8, 1.05),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_lonceng_gereja.mp3', pada: 0.4, volume: 0.38 },
        { file: 'sfx_langkah_kaki.mp3', pada: 1.0, volume: 0.24 },
      ],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '18_narator',
        jeda: 0.2,
        teks: 'Selain soal masa depan, ada satu hal lain yang cukup berbeda di antara mereka. Feil dulunya seorang ateis, sementara Cindy adalah seorang Kristen yang taat.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Feil menemani Cindy sampai ke depan pintu Gereja Cibinong',
      dunia: 'gerejaCibinong',
      cahaya: 'pagi',
      kamera: { dari: [-0.30, 1.88, 3.85], dariAkhir: [0.15, 1.82, 3.55], lihat: [0.0, 1.72, -1.95], lihatAkhir: [0.0, 1.72, -1.95], fov: 49 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.54, 0, -1.85],
          arah: 64,
          ekspresi: ganti(t, [[0, 'tenang'], [4.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.5, 'dada'], [7.0, 'lambai']]),
          toleh: goyangToleh(t, 4, 7, 1.05),
        },
        cindy: {
          pos: [0.54, 0, -1.85],
          arah: -64,
          ekspresi: ganti(t, [[0, 'senang'], [4.5, 'terharu']]),
          tanganKanan: urut(t, [[0, 'dada'], [3.5, 'depan'], [7.0, 'dada']]),
          toleh: goyangToleh(t, -4, 7, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_lonceng_gereja.mp3', pada: 3.5, volume: 0.28 },
      ],
      dialog: [{
        siapa: 'narator',
        suara: '19_narator',
        jeda: 0.2,
        teks: 'Meski memiliki keyakinan yang berbeda, Feil berusaha memahami kehidupan Cindy. Bahkan, sesekali Feil juga menemani Cindy pergi ke gereja.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Duduk di bangku halaman gereja — Membicarakan soal keyakinan masing-masing',
      dunia: 'gerejaCibinong',
      cahaya: 'sore',
      kamera: { dari: [0.32, 1.56, 5.05], dariAkhir: [0.0, 1.54, 4.80], lihat: [0.0, 1.24, 0.45], lihatAkhir: [0.0, 1.24, 0.45], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.46, 0, 0.68],
          arah: 24,
          duduk: 0.42,
          ekspresi: ganti(t, [[0, 'tenang'], [2.4, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.2, 'dada']]),
          toleh: goyangToleh(t, 12, 6, 1.0),
        },
        cindy: {
          pos: [0.46, 0, 0.68],
          arah: -24,
          duduk: 0.42,
          ekspresi: ganti(t, [[0, 'tenang'], [2.2, 'sedih']]),
          tanganKanan: urut(t, [[0, 'dada'], [2.2, 'depan']]),
          toleh: goyangToleh(t, -12, 6, 1.0),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.16 }],
      dialog: [{
        siapa: 'narator',
        suara: '20_narator',
        jeda: 0.2,
        teks: 'Suatu hari, mereka sempat membicarakan soal keyakinan masing-masing.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Cindy bicara tulus soal Tuhan dan keyakinan di halaman gereja',
      dunia: 'gerejaCibinong',
      cahaya: 'sore',
      kamera: { dari: [-0.15, 1.50, 4.95], dariAkhir: [-0.05, 1.48, 4.75], lihat: [0.02, 1.24, 0.45], lihatAkhir: [0.02, 1.24, 0.45], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.46, 0, 0.68],
          arah: 28,
          duduk: 0.42,
          ekspresi: ganti(t, [[0, 'tenang'], [3.8, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.5, 'dada']]),
          toleh: goyangToleh(t, 14, 5, 0.95),
        },
        cindy: {
          pos: [0.46, 0, 0.68],
          arah: -18,
          duduk: 0.42,
          ekspresi: ganti(t, [[0, 'terharu'], [4.0, 'sedih'], [6.2, 'terharu']]),
          tanganKanan: urut(t, [[0, 'dada'], [3.6, 'depan'], [6.0, 'dada']]),
          toleh: goyangToleh(t, -10, 6, 1.0),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.14 }],
      dialog: [{
        siapa: 'cindy',
        suara: '21_cindy',
        jeda: 0.2,
        teks: 'Aku nggak mau kamu kehilangan Tuhan karena aku. Tapi aku juga nggak mau kehilangan Tuhanku karena kamu.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Feil menjawab tulus: Aku bakal coba belajar dan ngikutin keyakinan kamu',
      dunia: 'gerejaCibinong',
      cahaya: 'sore',
      kamera: { dari: [0.22, 1.50, 4.90], dariAkhir: [0.0, 1.48, 4.70], lihat: [-0.02, 1.24, 0.45], lihatAkhir: [0.0, 1.24, 0.45], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.46, 0, 0.68],
          arah: 22,
          duduk: 0.42,
          ekspresi: ganti(t, [[0, 'terharu'], [4.2, 'senang']]),
          tanganKanan: urut(t, [[0, 'dada'], [3.8, 'depan'], [6.5, 'dada']]),
          toleh: goyangToleh(t, 12, 6, 1.0),
        },
        cindy: {
          pos: [0.46, 0, 0.68],
          arah: -28,
          duduk: 0.42,
          ekspresi: ganti(t, [[0, 'terharu'], [4.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'dada'], [4.2, 'depan']]),
          toleh: goyangToleh(t, -12, 6, 1.0),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.14 }],
      gelap: keluarPeta,
      dialog: [
        { siapa: 'feil', suara: '22_feil', jeda: 0.2, teks: 'Aku ngerti. Aku juga nggak mau maksa kamu buat berubah.' },
        { siapa: 'feil', suara: '23_feil', jeda: 0.28, teks: 'Aku bakal coba belajar dan ngikutin keyakinan kamu.' },
      ],
      sisa: 0.35,
    },

    // ==================== BABAK 6: SPLIT-SCREEN VIDEO CALL & DOA BERSAMA TIAP MALAM ====================
    {
      nama: 'Split-Screen Video Call malam hari sebelum tidur — Feil & Cindy makin dekat',
      split: {
        mode: 'chat',
        durasiAwal: 862,
        atas: {
          label: 'Feil',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-1.18, 1.38, 1.32], dariAkhir: [-1.24, 1.36, 1.18], lihat: [-1.42, 1.06, -0.78], lihatAkhir: [-1.42, 1.06, -0.78], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: [-1.42, 0, -0.78],
              arah: 14,
              duduk: 0.50,
              ekspresi: ganti(t, [[0, 'senang'], [4.5, 'tertawa'], [7.5, 'senang']]),
              tanganKanan: urut(t, [[0, 'depan'], [3.5, 'dada'], [6.8, 'lambai']]),
              toleh: goyangToleh(t, 2, 7, 1.15),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh, { hpFeil: true });
            if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
          },
        },
        bawah: {
          label: 'Cindy ❤️',
          dunia: 'kamarCindy',
          cahaya: 'kamarMalam',
          kamera: { dari: [0.12, 1.34, 1.48], dariAkhir: [0.04, 1.32, 1.34], lihat: [0.0, 1.04, -0.55], lihatAkhir: [0.0, 1.04, -0.55], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              pos: [0.0, 0, -0.55],
              arah: -8,
              duduk: 0.48,
              ekspresi: ganti(t, [[0, 'senang'], [4.0, 'tertawa'], [7.2, 'senang']]),
              tanganKanan: urut(t, [[0, 'depan'], [3.2, 'lambai'], [6.5, 'dada']]),
              toleh: goyangToleh(t, -2, 7, 1.2),
            },
          }),
          gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_panggilan_vc.mp3', pada: 0.15, volume: 0.45 },
      ],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '24_narator',
        jeda: 0.25,
        teks: 'Seiring berjalannya waktu, kebiasaan mereka semakin dekat. Hampir setiap malam mereka melakukan panggilan telepon atau video call sebelum tidur.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Split-Screen Video Call — Mengakhiri malam dengan BERDOA BERSAMA',
      split: {
        mode: 'doa',
        durasiAwal: 872,
        atas: {
          label: 'Feil',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-1.24, 1.38, 1.28], dariAkhir: [-1.28, 1.36, 1.15], lihat: [-1.42, 1.06, -0.78], lihatAkhir: [-1.42, 1.06, -0.78], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: [-1.42, 0, -0.78],
              arah: 10,
              duduk: 0.50,
              ekspresi: ganti(t, [[0, 'tenang'], [2.0, 'terharu']]),
              // Kedua tangan terkatup simetris khusyuk di tengah dada saat berdoa bersama!
              tanganKanan: [48, 8, 34, 72],
              tanganKiri: [48, 8, 34, 72],
              angguk: 10,
              toleh: goyangToleh(t, 0, 3, 0.8),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh);
            if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
          },
        },
        bawah: {
          label: 'Cindy ❤️',
          dunia: 'kamarCindy',
          cahaya: 'kamarMalam',
          kamera: { dari: [0.06, 1.32, 1.44], dariAkhir: [0.0, 1.30, 1.32], lihat: [0.0, 1.04, -0.55], lihatAkhir: [0.0, 1.04, -0.55], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              pos: [0.0, 0, -0.55],
              arah: -6,
              duduk: 0.48,
              ekspresi: ganti(t, [[0, 'terharu'], [2.2, 'tenang']]),
              // Kedua tangan terkatup simetris khusyuk di tengah dada saat berdoa bersama!
              tanganKanan: [48, 8, 34, 72],
              tanganKiri: [48, 8, 34, 72],
              angguk: 10,
              toleh: goyangToleh(t, 0, 3, 0.8),
            },
          }),
          gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
        },
      },
      efek: [{ file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 }],
      dialog: [{
        siapa: 'narator',
        suara: '25_narator',
        jeda: 0.2,
        teks: 'Bahkan, mereka sering mengakhiri malam dengan berdoa bersama.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Split-Screen Video Call — Bagian dari kehidupan yang ingin dijalani Feil bersama Cindy',
      split: {
        mode: 'chat',
        durasiAwal: 877,
        atas: {
          label: 'Feil',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-1.26, 1.38, 1.24], dariAkhir: [-1.20, 1.38, 1.36], lihat: [-1.42, 1.06, -0.78], lihatAkhir: [-1.42, 1.06, -0.78], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: [-1.42, 0, -0.78],
              arah: 12,
              duduk: 0.50,
              ekspresi: ganti(t, [[0, 'terharu'], [2.8, 'senang']]),
              tanganKanan: urut(t, [[0, 'dada'], [2.6, 'lambai']]),
              toleh: goyangToleh(t, 2, 6, 1.05),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh);
            if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
          },
        },
        bawah: {
          label: 'Cindy ❤️',
          dunia: 'kamarCindy',
          cahaya: 'kamarMalam',
          kamera: { dari: [0.02, 1.32, 1.38], dariAkhir: [0.08, 1.34, 1.50], lihat: [0.0, 1.04, -0.55], lihatAkhir: [0.0, 1.04, -0.55], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              pos: [0.0, 0, -0.55],
              arah: -8,
              duduk: 0.48,
              ekspresi: ganti(t, [[0, 'senang'], [3.0, 'tertawa']]),
              tanganKanan: urut(t, [[0, 'dada'], [2.8, 'lambai']]),
              toleh: goyangToleh(t, -2, 6, 1.1),
            },
          }),
          gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
        },
      },
      efek: [{ file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 }],
      gelap: keluarPeta,
      dialog: [{
        siapa: 'narator',
        suara: '26_narator',
        jeda: 0.2,
        teks: 'Buat Feil, semua itu terasa seperti bagian dari kehidupan yang ingin dia jalani bersama Cindy.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 7: SENJA TERAKHIR DI CIBINONG & BAYANGAN BABAK BARU LDR ====================
    {
      nama: 'Senja terakhir di Cibinong — Kebersamaan di Cibinong tidak berlangsung selamanya',
      dunia: 'komplekCibinong',
      cahaya: 'sore',
      kamera: { dari: [0.35, 1.68, 4.95], dariAkhir: [-0.20, 1.64, 4.65], lihat: [0.0, 1.15, 0.72], lihatAkhir: [0.0, 1.15, 0.72], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, 0.72],
          arah: 64,
          ekspresi: ganti(t, [[0, 'tenang'], [3.2, 'sedih'], [5.5, 'terharu']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.0, 'dada'], [5.5, 'depan']]),
          toleh: goyangToleh(t, 4, 6, 0.9),
        },
        cindy: {
          pos: [0.52, 0, 0.72],
          arah: -64,
          ekspresi: ganti(t, [[0, 'sedih'], [3.4, 'terharu'], [5.6, 'sedih']]),
          tanganKanan: urut(t, [[0, 'dada'], [3.2, 'depan'], [5.4, 'dada']]),
          toleh: goyangToleh(t, -4, 6, 0.9),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh);
        if (dunia?.grabCar) dunia.grabCar.visible = false;
        if (dunia?.koperCibinong) dunia.koperCibinong.visible = false;
      },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.18 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '27a_narator',
        jeda: 0.25,
        teks: 'Namun, waktu kebersamaan mereka di Cibinong tidak berlangsung selamanya. Cindy harus kembali ke Manado,',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Split-Screen Cibinong & Manado — Memasuki babak baru hubungan jarak jauh',
      split: {
        mode: 'ldr',
        atas: {
          label: 'Feil · Cibinong',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-1.18, 1.38, 1.36], dariAkhir: [-1.10, 1.40, 1.56], lihat: [-1.42, 1.06, -0.78], lihatAkhir: [-1.42, 1.06, -0.78], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: [-1.42, 0, -0.78],
              arah: 18,
              duduk: 0.50,
              ekspresi: ganti(t, [[0, 'sedih'], [2.8, 'terharu']]),
              tanganKanan: urut(t, [[0, 'depan'], [2.8, 'dada']]),
              toleh: goyangToleh(t, 4, 6, 0.85),
            },
          }),
          gerak: (_t, { dunia, tokoh }) => {
            aturAlat(tokoh, { hpFeil: true });
            if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
          },
        },
        bawah: {
          label: 'Cindy · Manado',
          dunia: 'kamarCindy',
          cahaya: 'kamarMalam',
          kamera: { dari: [0.10, 1.34, 1.46], dariAkhir: [0.18, 1.36, 1.66], lihat: [0.0, 1.04, -0.55], lihatAkhir: [0.0, 1.04, -0.55], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              pos: [0.0, 0, -0.55],
              arah: -12,
              duduk: 0.48,
              ekspresi: ganti(t, [[0, 'sedih'], [2.6, 'terharu']]),
              tanganKanan: urut(t, [[0, 'depan'], [2.6, 'dada']]),
              toleh: goyangToleh(t, -4, 6, 0.85),
            },
          }),
          gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      efek: [{ file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 }],
      gelap: transisiAkhir,
      dialog: [{
        siapa: 'narator',
        suara: '27b_narator',
        jeda: 0.2,
        teks: 'dan sejak saat itu, hubungan mereka akan memasuki babak baru hubungan jarak jauh.',
      }],
      sisa: 0.9,
    },
  ],
};
