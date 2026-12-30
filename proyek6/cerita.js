// CERITA PROYEK 6 — SERIAL KISAH PERJALANAN HIDUP: PART 03 "HARI-HARI DI CIBINONG"
// Revisi menyeluruh:
// 1. Opening tracking kamera mengikuti Feil & Cindy penuh (00:00–00:12, nol kepotong!)
// 2. Montase 5 lokasi tepat sinkron 1:1 dengan narasi (Mal -> Solaria -> Timezone -> Puncak -> Kafe)
// 3. Butik Toko Boneka baru (tokoBoneka) dengan boneka beruang 3D lucu yang benar-benar ditunjuk Cindy
// 4. Eskalator Mal halus tanpa blink/loop, Feil duduk tepat di tengah kasur kamarFeil (nol mengambang!)
// 5. Jalur tengah Gereja Cibinong 100% bebas bangku + salib tunggal utuh
// 6. Percakapan keyakinan lewat Split-Screen Telepon di kamar masing-masing + subtitle Split-Screen di TENGAH (0.50)!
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

// Kamera & posisi standar Feil duduk rapi tepat di TENGAH kasur kamarFeil (x = -2.25, z = -0.55, nol mengambang di ujung!)
const POS_FEIL_KASUR = [-2.25, 0, -0.55];
const POS_CINDY_KASUR = [0.0, 0, -0.55];

export const CERITA = {
  judul: 'Part 03 — Hari-Hari di Cibinong (Feil & Cindy)',
  asli: {
    aturan: 'Kelanjutan kisah nyata Feil dan Cindy selama 6–7 bulan di Cibinong: kencan di mal, Solaria, Timezone, Puncak, kafe, beli boneka lucu, rencana nikah 25 November 2027, menemani ke gereja, telepon bahas keyakinan, video call doa bersama, hingga gerbang babak LDR.',
    masalah: 'Di balik kebahagiaan harian, keduanya menghadapi ujian menabung vs memanjakan, perbedaan keyakinan, dan kenyataan Cindy harus kembali ke Manado.',
    inti: 'Cinta tumbuh dari kesediaan saling mengerti—menemani ke gereja, berbicara jujur lewat telepon, berdoa bersama tiap malam, dan siap melangkah ke babak hubungan jarak jauh.',
    dariPengalaman: 'Hangat, manis, sinkron penuh antara narasi dan visual, emosional di telepon keyakinan dan video call doa bersama.',
  },
  musik: { file: 'bgm_part03.mp3', volume: 0.16 },
  warnaTeks: {
    narator: '#ffffff',
    feil: '#d6ecff',
    cindy: '#ffe0e8',
  },

  shot: [
    // ==================== BABAK 1: OPENING TRACKING & MONTASE 5 LOKASI SINKRON ====================
    {
      nama: 'Opening Cibinong — Kamera tracking mulus mengikuti Feil & Cindy berjalan berdampingan',
      dunia: 'komplekCibinong',
      cahaya: 'pagi',
      // Kamera ikut bergerak sejajar kecepatan jalan Feil & Cindy (+3.0m di sumbu X) agar keduanya TETAP DI TENGAH 00:00–00:12!
      kamera: { dari: [-1.45, 1.78, 5.75], dariAkhir: [1.55, 1.78, 5.75], lihat: [-1.45, 1.16, 0.58], lihatAkhir: [1.55, 1.16, 0.58], fov: 48 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 11.4, [-1.95, 0, 0.48], [1.05, 0, 0.48], 20),
          ekspresi: ganti(t, [[0, 'senang'], [5.0, 'tertawa'], [8.5, 'senang']]),
          toleh: goyangToleh(t, -10, 8, 1.1),
        },
        cindy: {
          ...jalanKe(t, 0.0, 11.4, [-0.95, 0, 0.68], [2.05, 0, 0.68], -20),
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
        { file: 'sfx_langkah_kaki.mp3', pada: 5.6, volume: 0.26 },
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
      nama: 'Taman Kota Cibinong — 6 sampai 7 bulan banyak hal yang mereka lakukan bersama',
      dunia: 'tamanKota',
      cahaya: 'siang',
      kamera: { dari: [0.55, 1.58, 2.75], dariAkhir: [-0.25, 1.54, 2.45], lihat: [0.0, 1.08, -1.39], lihatAkhir: [0.0, 1.08, -1.39], fov: 46 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.42, 0, -1.39],
          arah: 22,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'senang'], [2.8, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.6, 'lambai'], [4.8, 'depan']]),
          toleh: goyangToleh(t, 12, 7, 1.2),
        },
        cindy: {
          pos: [0.42, 0, -1.39],
          arah: -22,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'tertawa'], [2.8, 'senang']]),
          tanganKanan: urut(t, [[0, 'dada'], [2.4, 'depan'], [4.6, 'lambai']]),
          toleh: goyangToleh(t, -12, 7, 1.25),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.16 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '02_narator',
        jeda: 0.2,
        teks: 'Selama kurang lebih enam sampai tujuh bulan di Cibinong, banyak hal yang mereka lakukan bersama.',
      }],
      sisa: 0.2,
    },

    // --- MONTASE CEPAT 5 LOKASI SINKRON 1:1 DENGAN KATA NARATOR! ---
    {
      nama: 'Montase 1 — Pergi ke Mal (malKota)',
      montase: true,
      dunia: 'malKota',
      cahaya: 'siang',
      kamera: { dari: [0.15, 1.62, 2.75], dariAkhir: [-0.15, 1.58, 2.50], lihat: [0.0, 1.15, -1.35], lihatAkhir: [0.0, 1.15, -1.35], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.50, 0, -1.35],
          arah: 32,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [0.9, 'lambai']]),
          toleh: goyangToleh(t, 8, 7, 1.5),
        },
        cindy: {
          pos: [0.50, 0, -1.35],
          arah: -32,
          ekspresi: 'tertawa',
          tanganKanan: urut(t, [[0, 'dada'], [0.8, 'depan']]),
          toleh: goyangToleh(t, -8, 7, 1.5),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
      dialog: [{ siapa: 'narator', suara: '03a_narator', jeda: 0.05, teks: 'Mulai dari pergi ke mal,' }],
      sisa: 0.08,
    },

    {
      nama: 'Montase 2 — Makan di Solaria (restoranSolaria)',
      montase: true,
      dunia: 'restoranSolaria',
      cahaya: 'dalam',
      kamera: { dari: [0.18, 1.78, 5.45], dariAkhir: [-0.18, 1.74, 5.20], lihat: [0.0, 1.12, -0.35], lihatAkhir: [0.0, 1.12, -0.35], fov: 49 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.94, 0, -0.35],
          arah: 82,
          duduk: 0.44,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [0.7, 'dada']]),
          toleh: goyangToleh(t, -4, 6, 1.5),
        },
        cindy: {
          pos: [0.94, 0, -0.35],
          arah: -82,
          duduk: 0.44,
          ekspresi: 'tertawa',
          tanganKanan: urut(t, [[0, 'depan'], [0.7, 'lambai']]),
          toleh: goyangToleh(t, 4, 6, 1.5),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.18 }],
      dialog: [{ siapa: 'narator', suara: '03b_narator', jeda: 0.05, teks: 'makan di Solaria,' }],
      sisa: 0.08,
    },

    {
      nama: 'Montase 3 — Bermain di Timezone (arenaTimezone)',
      montase: true,
      dunia: 'arenaTimezone',
      cahaya: 'arcade',
      kamera: { dari: [0.28, 1.66, 3.80], dariAkhir: [-0.25, 1.62, 3.55], lihat: [0.0, 1.22, -0.65], lihatAkhir: [0.0, 1.24, -0.65], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, -0.65],
          arah: 34,
          ekspresi: 'tertawa',
          tanganKanan: urut(t, [[0, 'lambai'], [0.8, 'depan']]),
          toleh: goyangToleh(t, 6, 7, 1.6),
        },
        cindy: {
          pos: [0.52, 0, -0.65],
          arah: -34,
          ekspresi: 'tertawa',
          tanganKanan: urut(t, [[0, 'dada'], [0.7, 'lambai']]),
          toleh: goyangToleh(t, -6, 7, 1.6),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_arcade_timezone.mp3', pada: 0.0, volume: 0.34 }],
      dialog: [{ siapa: 'narator', suara: '03c_narator', jeda: 0.05, teks: 'bermain di Timezone,' }],
      sisa: 0.08,
    },

    {
      nama: 'Montase 4 — Jalan-jalan ke Puncak (puncakBogor)',
      montase: true,
      dunia: 'puncakBogor',
      cahaya: 'pagi',
      kamera: { dari: [0.25, 1.66, 3.80], dariAkhir: [-0.20, 1.62, 3.55], lihat: [0.0, 1.22, -0.55], lihatAkhir: [0.0, 1.24, -0.55], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.52, 0, -0.55],
          arah: 28,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [0.7, 'dada']]),
          toleh: goyangToleh(t, 8, 7, 1.5),
        },
        cindy: {
          pos: [0.52, 0, -0.55],
          arah: -28,
          ekspresi: 'tertawa',
          tanganKanan: [50, 8, -8, 46],
          tanganKiri: urut(t, [[0, 'lambai'], [0.7, 'depan']]),
          toleh: goyangToleh(t, -8, 7, 1.5),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh, { kopiCindy: true }); },
      efek: [{ file: 'sfx_angin_puncak.mp3', pada: 0.0, volume: 0.28 }],
      dialog: [{ siapa: 'narator', suara: '03d_narator', jeda: 0.05, teks: 'jalan-jalan ke Puncak,' }],
      sisa: 0.08,
    },

    {
      nama: 'Montase 5 — Menghabiskan waktu di Kafe (warungKopi)',
      montase: true,
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [0.25, 1.80, 4.70], dariAkhir: [-0.20, 1.74, 4.45], lihat: [0.0, 1.14, -0.41], lihatAkhir: [0.0, 1.14, -0.41], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.86, 0, -0.41],
          arah: 78,
          duduk: 0.50,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [1.4, 'dada']]),
          toleh: goyangToleh(t, 4, 6, 1.3),
        },
        cindy: {
          pos: [0.86, 0, -0.41],
          arah: -78,
          duduk: 0.50,
          ekspresi: 'tertawa',
          tanganKanan: urut(t, [[0, 'dada'], [1.3, 'depan']]),
          toleh: goyangToleh(t, -4, 6, 1.3),
        },
      }),
      gerak: (_t, { tokoh }) => { aturAlat(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.18 }],
      gelap: keluarPeta,
      dialog: [{ siapa: 'narator', suara: '03e_narator', jeda: 0.05, teks: 'sampai sekadar menghabiskan waktu di kafe.' }],
      sisa: 0.25,
    },

    // ==================== BABAK 2: TOKO BONEKA — CINDY MENUNJUK BONEKA BERUANG LUCU! ====================
    {
      nama: 'Di Toko Boneka — Feil suka memanjakan Cindy dan berusaha membelikannya',
      dunia: 'tokoBoneka',
      cahaya: 'dalam',
      kamera: { dari: [0.22, 1.56, 3.85], dariAkhir: [-0.15, 1.52, 3.55], lihat: [0.0, 1.12, -0.65], lihatAkhir: [0.0, 1.12, -0.65], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.72, 0, -0.50],
          arah: 48,
          ekspresi: ganti(t, [[0, 'senang'], [4.2, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.5, 'pinggang'], [6.5, 'depan']]),
          toleh: goyangToleh(t, 8, 7, 1.1),
        },
        cindy: {
          pos: [0.72, 0, -0.50],
          arah: -48,
          ekspresi: ganti(t, [[0, 'penasaran'], [3.2, 'senang'], [6.4, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'dada'], [3.0, 'depan'], [6.0, 'dada']]),
          toleh: goyangToleh(t, -12, 8, 1.2),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh);
        if (dunia?.bonekaLucu) dunia.bonekaLucu.visible = true;
      },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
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
      nama: 'Dialog Toko Boneka 1 — Cindy menunjuk langsung ke boneka beruang lucu di meja pajangan!',
      dunia: 'tokoBoneka',
      cahaya: 'dalam',
      kamera: { dari: [0.0, 1.52, 3.60], dariAkhir: [0.08, 1.48, 3.40], lihat: [0.0, 1.12, -0.75], lihatAkhir: [0.0, 1.12, -0.75], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.72, 0, -0.50],
          arah: 60,
          ekspresi: ganti(t, [[0, 'tenang'], [1.9, 'penasaran'], [4.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'turun'], [2.0, 'depan'], [4.2, 'dada']]),
          toleh: goyangToleh(t, 10, 6, 1.2),
        },
        cindy: {
          pos: [0.72, 0, -0.50],
          arah: -68,
          ekspresi: ganti(t, [[0, 'senang'], [2.2, 'senang'], [3.8, 'tertawa']]),
          // Lengan kanan terentang ke samping-kanan [10, 92, 18, 6] menunjuk LANGSUNG tepat ke boneka beruang [0.0, 0.92, -1.15]!
          tanganKanan: urut(t, [[0, [10, 92, 18, 6]], [2.2, 'dada'], [3.6, [10, 92, 18, 6]]]),
          toleh: goyangToleh(t, -12, 5, 1.25),
        },
      }),
      gerak: (_t, { dunia, tokoh }) => {
        aturAlat(tokoh);
        if (dunia?.bonekaLucu) dunia.bonekaLucu.visible = true;
      },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 }],
      dialog: [
        { siapa: 'cindy', suara: '05_cindy', jeda: 0.18, teks: 'Eh, aku mau itu.' },
        { siapa: 'feil', suara: '06_feil', jeda: 0.18, teks: 'Yang mana?' },
        { siapa: 'cindy', suara: '07_cindy', jeda: 0.18, teks: 'Itu, lucu banget.' },
      ],
      sisa: 0.3,
    },

    {
      nama: 'Dialog Toko Boneka 2 — Ya udah ambil aja — Cindy senang membawa tas kado pastel!',
      dunia: 'tokoBoneka',
      cahaya: 'dalam',
      kamera: { dari: [-0.18, 1.52, 3.65], dariAkhir: [0.16, 1.48, 3.45], lihat: [0.0, 1.12, -0.70], lihatAkhir: [0.0, 1.12, -0.70], fov: 48 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.72, 0, -0.50],
          arah: 60,
          ekspresi: ganti(t, [[0, 'senang'], [4.5, 'bangga'], [7.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.4, 'pinggang'], [5.0, 'depan'], [7.5, 'dada']]),
          toleh: goyangToleh(t, 6, 7, 1.15),
        },
        cindy: {
          pos: [0.72, 0, -0.50],
          arah: -60,
          ekspresi: ganti(t, [[0, 'senang'], [2.4, 'kaget'], [5.0, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'dada'], [2.4, 'depan'], [5.0, 'lambai']]),
          tanganKiri: 'turun',
          toleh: goyangToleh(t, -6, 7, 1.2),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        // Setelah Feil bilang "Ya udah ambil aja", boneka masuk ke tas belanja pastel Cindy!
        const sudahDiambil = t >= 4.8;
        aturAlat(tokoh, { tasCindy: sudahDiambil });
        if (dunia?.bonekaLucu) dunia.bonekaLucu.visible = !sudahDiambil;
      },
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
      nama: 'Kamar Feil malam hari — Duduk rapi di tengah kasur menyisihkan uang demi masa depan',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      // Feil duduk tepat di TENGAH kasur [-2.25, 0, -0.55] (bukan mengambang di ujung kasur!)
      kamera: { dari: [-1.85, 1.54, 2.35], dariAkhir: [-2.12, 1.48, 1.95], lihat: [-2.25, 1.12, -0.55], lihatAkhir: [-2.25, 1.12, -0.55], fov: 44 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KASUR,
          arah: 10,
          duduk: 0.52,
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
      nama: 'Gereja Cibinong pagi Minggu — Jalur tengah bebas bangku, berjalan tenang menuju gereja',
      dunia: 'gerejaCibinong',
      cahaya: 'pagi',
      kamera: { dari: [0.35, 2.02, 5.95], dariAkhir: [0.0, 1.85, 5.15], lihat: [0.0, 1.65, -2.0], lihatAkhir: [0.0, 1.62, -1.8], fov: 48 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 9.6, [-0.58, 0, 2.45], [-0.54, 0, -1.45], 172),
          ekspresi: ganti(t, [[0, 'tenang'], [5.2, 'penasaran']]),
          toleh: goyangToleh(t, 6, 8, 1.0),
        },
        cindy: {
          ...jalanKe(t, 0.0, 9.6, [0.58, 0, 2.35], [0.54, 0, -1.55], 188),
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
      nama: 'Feil menemani Cindy sampai ke depan pintu Gereja Cibinong (salib tunggal utuh)',
      dunia: 'gerejaCibinong',
      cahaya: 'pagi',
      kamera: { dari: [-0.25, 1.88, 3.85], dariAkhir: [0.15, 1.82, 3.55], lihat: [0.0, 1.72, -1.95], lihatAkhir: [0.0, 1.72, -1.95], fov: 49 },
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
      gelap: keluarPeta,
      dialog: [{
        siapa: 'narator',
        suara: '19_narator',
        jeda: 0.2,
        teks: 'Meski memiliki keyakinan yang berbeda, Feil berusaha memahami kehidupan Cindy. Bahkan, sesekali Feil juga menemani Cindy pergi ke gereja.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 5B: TELEPON DI KAMAR MASING-MASING — MEMBICARAKAN KEYAKINAN ====================
    {
      nama: 'Split-Screen Telepon di kamar masing-masing — Membicarakan soal keyakinan',
      split: {
        mode: 'telpon',
        durasiAwal: 615,
        atas: {
          label: 'Feil',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-2.10, 1.38, 1.52], dariAkhir: [-2.16, 1.36, 1.40], lihat: [-2.25, 1.06, -0.55], lihatAkhir: [-2.25, 1.06, -0.55], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: POS_FEIL_KASUR,
              arah: 8,
              duduk: 0.52,
              ekspresi: ganti(t, [[0, 'tenang'], [2.4, 'terharu']]),
              // Memegang HP menelpon di dekat telinga/pipi
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'depan'], [2.2, 'dada']]),
              toleh: goyangToleh(t, 2, 5, 0.9),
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
          kamera: { dari: [0.10, 1.34, 1.48], dariAkhir: [0.04, 1.32, 1.36], lihat: [0.0, 1.04, -0.55], lihatAkhir: [0.0, 1.04, -0.55], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              pos: POS_CINDY_KASUR,
              arah: -8,
              duduk: 0.48,
              ekspresi: ganti(t, [[0, 'tenang'], [2.2, 'sedih']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'dada'], [2.2, 'depan']]),
              toleh: goyangToleh(t, -2, 5, 0.9),
            },
          }),
          gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_panggilan_vc.mp3', pada: 0.15, volume: 0.40 },
      ],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '20_narator',
        jeda: 0.2,
        teks: 'Suatu hari, mereka sempat membicarakan soal keyakinan masing-masing.',
      }],
      sisa: 0.25,
    },

    {
      nama: 'Split-Screen Telepon — Cindy bicara tulus soal Tuhan dan keyakinan',
      split: {
        mode: 'telpon',
        durasiAwal: 620,
        atas: {
          label: 'Feil',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-2.16, 1.36, 1.40], dariAkhir: [-2.20, 1.35, 1.32], lihat: [-2.25, 1.06, -0.55], lihatAkhir: [-2.25, 1.06, -0.55], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: POS_FEIL_KASUR,
              arah: 6,
              duduk: 0.52,
              ekspresi: ganti(t, [[0, 'tenang'], [3.8, 'terharu']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'depan'], [3.5, 'dada']]),
              toleh: goyangToleh(t, 0, 4, 0.9),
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
          kamera: { dari: [0.04, 1.32, 1.36], dariAkhir: [0.0, 1.30, 1.26], lihat: [0.0, 1.04, -0.55], lihatAkhir: [0.0, 1.04, -0.55], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              pos: POS_CINDY_KASUR,
              arah: -6,
              duduk: 0.48,
              ekspresi: ganti(t, [[0, 'terharu'], [4.0, 'sedih'], [6.2, 'terharu']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'dada'], [3.6, 'depan'], [6.0, 'dada']]),
              toleh: goyangToleh(t, 0, 5, 0.95),
            },
          }),
          gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      efek: [{ file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 }],
      dialog: [{
        siapa: 'cindy',
        suara: '21_cindy',
        jeda: 0.2,
        teks: 'Aku nggak mau kamu kehilangan Tuhan karena aku. Tapi aku juga nggak mau kehilangan Tuhanku karena kamu.',
      }],
      sisa: 0.25,
    },

    {
      nama: 'Split-Screen Telepon — Feil menjawab tulus: Aku bakal coba belajar dan ngikutin keyakinan kamu',
      split: {
        mode: 'telpon',
        durasiAwal: 628,
        atas: {
          label: 'Feil',
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { dari: [-2.20, 1.36, 1.32], dariAkhir: [-2.14, 1.38, 1.44], lihat: [-2.25, 1.06, -0.55], lihatAkhir: [-2.25, 1.06, -0.55], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: POS_FEIL_KASUR,
              arah: 8,
              duduk: 0.52,
              ekspresi: ganti(t, [[0, 'terharu'], [4.2, 'senang']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'dada'], [3.8, 'depan'], [6.5, 'dada']]),
              toleh: goyangToleh(t, 2, 5, 0.95),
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
          kamera: { dari: [0.0, 1.32, 1.28], dariAkhir: [0.06, 1.34, 1.40], lihat: [0.0, 1.04, -0.55], lihatAkhir: [0.0, 1.04, -0.55], fov: 44 },
          tokoh: (t) => ({
            cindy: {
              pos: POS_CINDY_KASUR,
              arah: -8,
              duduk: 0.48,
              ekspresi: ganti(t, [[0, 'terharu'], [4.5, 'senang']]),
              tanganKanan: [64, 18, 22, 88],
              tanganKiri: urut(t, [[0, 'dada'], [4.2, 'depan']]),
              toleh: goyangToleh(t, -2, 5, 0.95),
            },
          }),
          gerak: (_t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      efek: [{ file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 }],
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
          kamera: { dari: [-2.12, 1.38, 1.50], dariAkhir: [-2.18, 1.36, 1.36], lihat: [-2.25, 1.06, -0.55], lihatAkhir: [-2.25, 1.06, -0.55], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: POS_FEIL_KASUR,
              arah: 8,
              duduk: 0.52,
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
              pos: POS_CINDY_KASUR,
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
          kamera: { dari: [-2.18, 1.38, 1.42], dariAkhir: [-2.22, 1.36, 1.30], lihat: [-2.25, 1.06, -0.55], lihatAkhir: [-2.25, 1.06, -0.55], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: POS_FEIL_KASUR,
              arah: 6,
              duduk: 0.52,
              ekspresi: ganti(t, [[0, 'tenang'], [2.0, 'terharu']]),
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
              pos: POS_CINDY_KASUR,
              arah: -6,
              duduk: 0.48,
              ekspresi: ganti(t, [[0, 'terharu'], [2.2, 'tenang']]),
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
          kamera: { dari: [-2.20, 1.38, 1.38], dariAkhir: [-2.12, 1.38, 1.50], lihat: [-2.25, 1.06, -0.55], lihatAkhir: [-2.25, 1.06, -0.55], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: POS_FEIL_KASUR,
              arah: 8,
              duduk: 0.52,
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
              pos: POS_CINDY_KASUR,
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
          kamera: { dari: [-2.12, 1.38, 1.48], dariAkhir: [-2.04, 1.40, 1.66], lihat: [-2.25, 1.06, -0.55], lihatAkhir: [-2.25, 1.06, -0.55], fov: 44 },
          tokoh: (t) => ({
            feil: {
              pos: POS_FEIL_KASUR,
              arah: 10,
              duduk: 0.52,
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
              pos: POS_CINDY_KASUR,
              arah: -10,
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
