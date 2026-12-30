// CERITA PROYEK 4 — SERIAL KISAH PERJALANAN HIDUP: PART 01 "AWAL CERITA" (FEIL & CINDY)
// 100% DUNIA KOTA BARU (kamarFeil, kamarCindy, malKota, warungKopi, warungBiasa, lapanganWarga, tamanKota).
// ATURAN CERITA: Feil & Cindy TIDAK dipertemukan di tempat yang sama di Part 01 — seluruh interaksi melalui HP & Panel Chat 3D + SFX chat lengkap!
import { ganti, halus, jalanKe, urut } from './mesin/gerak.js';

const masukPeta = (t) => 1 - halus(t, 0, 0.35);
const keluarPeta = (t, dur = 4) => halus(t, Math.max(0, dur - 0.35), dur);
const transisiPeta = (t, dur = 4) => Math.max(masukPeta(t), keluarPeta(t, dur));
const transisiAkhir = (t, dur = 6) => Math.max(masukPeta(t), halus(t, Math.max(0, dur - 0.85), dur));
const goyangToleh = (t, pusat = 0, amp = 9, kec = 1.15) => pusat + Math.sin(t * kec) * amp;

const resetHP = (tokoh) => {
  if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = false;
  if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = false;
};

export const CERITA = {
  judul: 'Part 01 — Awal Cerita (Feil & Cindy)',
  asli: {
    aturan: 'Serial kisah perjalanan hidup nyata tentang Feil dan Cindy, dimulai dari perkenalan lewat chat di dunia kota yang tak pernah direncanakan.',
    masalah: 'Feil awalnya tidak berniat mencari hubungan baru dan cuek saat teman-temannya mengenalkan Cindy, hingga rasa penasaran mendorongnya mengirim pesan pertama.',
    inti: 'Pesan sederhana membawa kenyamanan, kedekatan, dan harapan baru lewat obrolan jarak jauh—tanpa Feil tahu betapa besar arti Cindy dan liku perjalanan yang menanti mereka.',
    dariPengalaman: 'Nuansa hangat nostalgia awal jatuh cinta lewat chat yang pelan-pelan tumbuh, dibalut rasa penasaran tentang takdir di part berikutnya.',
  },
  musik: { file: 'bgm_part01.mp3', volume: 0.15 },
  warnaTeks: {
    narator: '#ffffff',
    feil: '#d6ecff',
    temanFeil: '#ffd996',
    cindy: '#ffe0e8',
  },

  shot: [
    // ==================== BABAK 1: KESEHARIAN FEIL YANG SIBUK SENDIRI ====================
    {
      nama: 'Feil sibuk mengetik di meja laptop kamarnya',
      dunia: 'kamarFeil',
      cahaya: 'sore',
      kamera: { dari: [0.05, 1.54, 0.72], dariAkhir: [0.28, 1.48, 0.36], lihat: [1.96, 1.06, -1.32], lihatAkhir: [1.98, 1.08, -1.36], fov: 44 },
      tokoh: (t) => ({
        feil: {
          pos: [2.05, 0, -1.00],
          arah: -172,
          duduk: 0.50,
          bungkuk: 8,
          ekspresi: ganti(t, [[0, 'tenang'], [3.8, 'penasaran'], [6.4, 'tenang']]),
          // Pose 'ketik' khusus di atas meja rendah y=0.70 -> tangan bersih di atas laptop, NOL TEMBUS!
          tanganKanan: urut(t, [[0, 'ketik'], [2.6, 'depan'], [4.2, 'ketik'], [6.8, 'ketik']]),
          tanganKiri: urut(t, [[0, 'ketik'], [3.2, 'ketik'], [5.4, 'depan'], [7.0, 'ketik']]),
          toleh: goyangToleh(t, -4, 8, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.09 },
        { file: 'sfx_ketik_laptop.mp3', pada: 0.3, volume: 0.28 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '01_narator',
        jeda: 0.25,
        teks: 'Feil bukan seseorang yang sedang mencari hubungan baru. Saat itu, dia lebih banyak menghabiskan waktunya dengan kesibukan sendiri.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Hari-harinya berjalan biasa di Mal Kota Modern',
      dunia: 'malKota',
      cahaya: 'siang',
      kamera: { dari: [1.95, 2.25, 7.6], dariAkhir: [0.85, 1.95, 5.8], lihat: [-0.1, 1.65, -4.5], lihatAkhir: [0.15, 1.35, -1.5], fov: 46 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 4.6, [-0.55, 0, -0.2], [0.22, 0, 2.55], 12),
          ekspresi: 'tenang',
          toleh: goyangToleh(t, 4, 12, 1.05),
          tanganKanan: urut(t, [[0, 'turun'], [4.5, 'pinggang']]),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '02_narator',
        jeda: 0.2,
        teks: 'Hari-harinya berjalan seperti biasa, tanpa terlalu memikirkan soal percintaan.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 2: TEMAN-TEMAN MEMBICARAKAN CINDY DI WARUNG KOPI ====================
    {
      nama: 'Teman-teman mulai membicarakan Cindy di Warung Kopi',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [1.45, 1.92, 4.85], dariAkhir: [1.15, 1.82, 4.45], lihat: [0.0, 1.14, -0.45], lihatAkhir: [0.0, 1.14, -0.45], fov: 48 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'senang'], [2.4, 'tertawa'], [4.4, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [1.8, 'lambai'], [3.8, 'depan']]),
          toleh: goyangToleh(t, 4, 8, 1.3),
        },
        temanFeil2: {
          pos: [-0.18, 0, -1.48],
          arah: 22,
          ekspresi: ganti(t, [[0, 'senang'], [2.6, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'pinggang'], [2.0, 'depan'], [4.0, 'lambai']]),
          toleh: goyangToleh(t, 2, 9, 1.2),
        },
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          ekspresi: 'tenang',
          tanganKanan: urut(t, [[0, 'depan'], [2.4, 'turun'], [4.2, 'depan']]),
          toleh: goyangToleh(t, -2, 8, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.20 }],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '03_narator',
        jeda: 0.2,
        teks: 'Sampai suatu hari, teman-temannya mulai membicarakan seorang perempuan bernama Cindy.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Awalnya Feil nggak terlalu menanggapi',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [-0.95, 1.52, 1.85], dariAkhir: [-0.62, 1.48, 1.48], lihat: [0.86, 1.10, -0.41], lihatAkhir: [0.86, 1.12, -0.41], fov: 42 },
      tokoh: (t) => ({
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'tenang'], [3.8, 'lelah'], [7.4, 'tenang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.8, 'turun'], [5.6, 'depan'], [8.4, 'turun']]),
          toleh: goyangToleh(t, 0, 9, 1.05),
        },
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [2.6, 'lambai'], [5.4, 'depan'], [8.2, 'lambai']]),
          toleh: goyangToleh(t, 4, 8, 1.25),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.18 }],
      dialog: [{
        siapa: 'narator',
        suara: '04_narator',
        jeda: 0.2,
        teks: 'Awalnya Feil nggak terlalu menanggapi. Buat dia, perkenalan seperti itu bukan sesuatu yang penting. Apalagi dia belum punya niat untuk menjalin hubungan dengan siapa pun.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Dialog Teman: Kenalan cewek namanya Cindy',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [1.05, 1.50, 1.45], dariAkhir: [0.82, 1.48, 1.15], lihat: [-0.86, 1.12, -0.41], lihatAkhir: [-0.86, 1.12, -0.41], fov: 40 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          bungkuk: 6,
          ekspresi: ganti(t, [[0, 'senang'], [3.0, 'tertawa'], [5.2, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.0, 'lambai'], [4.2, 'depan']]),
          toleh: goyangToleh(t, 2, 8, 1.35),
        },
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          ekspresi: 'tenang',
          toleh: goyangToleh(t, 0, 6, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      dialog: [{
        siapa: 'temanFeil',
        suara: '05_teman',
        jeda: 0.15,
        teks: 'Feil, gue punya kenalan cewek. Namanya Cindy. Orangnya cantik, loh.',
      }],
      sisa: 0.25,
    },

    {
      nama: 'Feil hanya menoleh sebentar',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [-0.72, 1.48, 1.48], dariAkhir: [-0.58, 1.46, 1.35], lihat: [0.86, 1.12, -0.41], lihatAkhir: [0.86, 1.12, -0.41], fov: 39 },
      tokoh: (t) => ({
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          ekspresi: 'tenang',
          tanganKanan: urut(t, [[0, 'turun'], [1.1, 'depan']]),
          toleh: urut(t, [[0, -16], [0.9, 10], [2.0, 2]]),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      dur: 3.1,
      dialog: [{
        siapa: 'narator',
        suara: '06_narator',
        jeda: 0.15,
        teks: 'Feil hanya menoleh sebentar.',
      }],
      sisa: 0.25,
    },

    {
      nama: 'Dialog Feil: Terus kenapa?',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [-0.62, 1.46, 1.38], dariAkhir: [-0.50, 1.45, 1.26], lihat: [0.86, 1.12, -0.41], lihatAkhir: [0.86, 1.12, -0.41], fov: 39 },
      tokoh: (t) => ({
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          ekspresi: 'bingung',
          tanganKanan: urut(t, [[0, 'depan'], [1.1, 'turun']]),
          toleh: goyangToleh(t, 2, 6, 1.3),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      dur: 3.1,
      dialog: [{
        siapa: 'feil',
        suara: '07_feil',
        jeda: 0.15,
        teks: 'Terus kenapa?',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Dialog Teman: Siapa tahu lu cocok',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [0.86, 1.48, 1.25], dariAkhir: [1.05, 1.48, 1.05], lihat: [-0.86, 1.12, -0.41], lihatAkhir: [-0.86, 1.12, -0.41], fov: 39 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          bungkuk: 6,
          ekspresi: ganti(t, [[0, 'senang'], [2.0, 'bangga']]),
          tanganKanan: urut(t, [[0, 'lambai'], [2.0, 'depan']]),
          toleh: goyangToleh(t, 2, 8, 1.3),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      dialog: [{
        siapa: 'temanFeil',
        suara: '08_teman',
        jeda: 0.15,
        teks: 'Ya siapa tahu lu cocok. Coba kenalan dulu.',
      }],
      sisa: 0.25,
    },

    {
      nama: 'Dialog Feil: Lagi nggak nyari siapa-siapa',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { dari: [-0.62, 1.46, 1.38], dariAkhir: [-0.78, 1.46, 1.52], lihat: [0.86, 1.12, -0.41], lihatAkhir: [0.86, 1.12, -0.41], fov: 40 },
      tokoh: (t) => ({
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'lelah'], [2.2, 'tenang']]),
          tanganKanan: urut(t, [[0, 'lambai'], [2.0, 'turun']]),
          toleh: goyangToleh(t, 2, 10, 1.2),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [{ file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 }],
      gelap: keluarPeta,
      dialog: [{
        siapa: 'feil',
        suara: '09_feil',
        jeda: 0.15,
        teks: 'Ah, nggak usah. Gue lagi nggak nyari siapa-siapa.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Teman tertawa di Warung Mas Budi, Feil mulai penasaran',
      dunia: 'warungBiasa',
      cahaya: 'sore',
      kamera: { dari: [1.15, 1.78, 7.6], dariAkhir: [-0.35, 1.72, 7.1], lihat: [0.0, 1.24, 1.2], lihatAkhir: [0.0, 1.24, 1.2], fov: 46 },
      tokoh: (t) => ({
        feil: {
          pos: [0.0, 0, 1.48],
          arah: 8,
          ekspresi: ganti(t, [[0, 'tenang'], [6.0, 'penasaran']]),
          tanganKanan: urut(t, [[0, 'pinggang'], [3.5, 'depan'], [7.0, 'dagu'], [10.5, 'depan']]),
          toleh: goyangToleh(t, 0, 13, 1.1),
        },
        temanFeil: {
          pos: [-0.95, 0, 1.18],
          arah: 38,
          ekspresi: ganti(t, [[0, 'tertawa'], [4.5, 'senang'], [8.5, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'lambai'], [3.4, 'depan'], [6.8, 'lambai'], [10.2, 'pinggang']]),
          toleh: goyangToleh(t, 4, 10, 1.3),
        },
        temanFeil2: {
          pos: [0.95, 0, 1.18],
          arah: -38,
          ekspresi: ganti(t, [[0, 'tertawa'], [5.0, 'senang'], [9.5, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'angkat'], [3.5, 'depan'], [7.2, 'lambai'], [10.8, 'pinggang']]),
          toleh: goyangToleh(t, -4, 10, 1.25),
        },
      }),
      gerak: (_t, { tokoh }) => { resetHP(tokoh); },
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.15 },
        { file: 'sfx_tawa_teman.mp3', pada: 0.2, volume: 0.24 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '10_narator',
        jeda: 0.2,
        teks: 'Temannya tertawa. Tapi pembicaraan tentang Cindy ternyata nggak berhenti sampai di situ. Beberapa kali mereka kembali menyebut nama perempuan itu, sampai akhirnya Feil mulai penasaran.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 3: PENASARAN & PESAN PERTAMA (100% CHAT JARAK JAUH!) ====================
    {
      nama: 'Sore hari di Alun-Alun Kota, Feil hanya ingin tahu siapa Cindy',
      dunia: 'lapanganWarga',
      cahaya: 'sore',
      kamera: { dari: [1.65, 1.85, 5.4], dariAkhir: [0.85, 1.55, 4.1], lihat: [-0.35, 1.18, 1.2], lihatAkhir: [-0.35, 1.15, 1.5], fov: 44 },
      tokoh: (t) => ({
        feil: {
          pos: [-0.35, 0, 1.65],
          arah: 14,
          ekspresi: ganti(t, [[0, 'penasaran'], [3.5, 'tenang'], [5.8, 'penasaran']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.8, 'dada'], [5.4, 'depan']]),
          tanganKiri: urut(t, [[0, 'turun'], [3.2, 'pinggang'], [5.6, 'turun']]),
          toleh: goyangToleh(t, -2, 10, 1.05),
        },
      }),
      gerak: (_t, { tokoh }) => {
        resetHP(tokoh);
        if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = true;
      },
      efek: [{ file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.20 }],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '11_narator',
        jeda: 0.2,
        teks: 'Bukan karena berharap banyak. Dia hanya ingin tahu siapa sebenarnya perempuan yang terus dibicarakan teman-temannya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Malam hari di kamarnya, Feil memutuskan menghubungi Cindy',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'maju', sudut: -12 },
      tokoh: (t) => ({
        feil: {
          pos: [-1.42, 0, -0.78],
          arah: 30,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.6, 'malu'], [4.5, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.4, 'dada'], [4.4, 'depan']]),
          tanganKiri: urut(t, [[0, 'depan'], [2.8, 'depan'], [4.8, 'turun']]),
          toleh: goyangToleh(t, 4, 8, 1.1),
        },
      }),
      gerak: (_t, { tokoh }) => {
        resetHP(tokoh);
        if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = true;
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_ketik_hp.mp3', pada: 2.2, volume: 0.55 },
      ],
      gelap: masukPeta,
      dialog: [{
        siapa: 'narator',
        suara: '12_narator',
        jeda: 0.2,
        teks: 'Setelah beberapa waktu, Feil akhirnya memutuskan untuk menghubungi Cindy lebih dulu.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Pesan sederhana menjadi awal dari semuanya (Panel Chat 3D)',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.88, 1.54, 3.32], dariAkhir: [-0.82, 1.50, 2.95], lihat: [-0.94, 1.24, -0.78], lihatAkhir: [-0.90, 1.26, -0.78], fov: 45 },
      tokoh: (t) => ({
        feil: {
          pos: [-1.42, 0, -0.78],
          arah: 34,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'malu'], [1.8, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [1.6, 'dada']]),
          tanganKiri: urut(t, [[0, 'depan'], [1.8, 'turun']]),
          toleh: goyangToleh(t, 12, 6, 1.2),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh);
        if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = true;
        dunia.chatPanel.grup.visible = true;
        dunia.chatPanel.grup.scale.setScalar(0.88);
        dunia.chatPanel.grup.position.set(-0.48, 1.38 + Math.sin(t * 2.0) * 0.02, -0.78);
        dunia.chatPanel.atur('Cindy', 'online', t < 1.5
          ? [{ dari: 'kanan', teks: ['Halo Cindy, aku Feil', 'temannya Raka :)'], jam: '20:14' }]
          : [
              { dari: 'kanan', teks: ['Halo Cindy, aku Feil', 'temannya Raka :)'], jam: '20:14 ✓✓' },
              { dari: 'kanan', teks: ['Boleh kenalan?'], jam: '20:14 ✓✓' },
            ]
        );
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_ketik_hp.mp3', pada: 0.1, volume: 0.55 },
        { file: 'sfx_kirim_chat.mp3', pada: 1.5, volume: 0.65 },
      ],
      gelap: keluarPeta,
      dialog: [{
        siapa: 'narator',
        suara: '13_narator',
        jeda: 0.15,
        teks: 'Pesan sederhana menjadi awal dari semuanya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Cindy di kamarnya membalas pesan Feil dengan canggung',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      kamera: { dari: [0.82, 1.54, 3.32], dariAkhir: [0.76, 1.50, 2.95], lihat: [0.88, 1.24, -0.78], lihatAkhir: [0.84, 1.26, -0.78], fov: 45 },
      tokoh: (t) => ({
        cindy: {
          pos: [1.34, 0, -0.78],
          arah: -34,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'kaget'], [2.4, 'malu'], [6.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.8, 'dada'], [5.6, 'depan'], [8.2, 'depan']]),
          tanganKiri: urut(t, [[0, 'turun'], [3.0, 'depan'], [6.2, 'turun']]),
          toleh: goyangToleh(t, -12, 8, 1.15),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh);
        if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = true;
        dunia.chatPanel.grup.visible = true;
        dunia.chatPanel.grup.scale.setScalar(0.88);
        dunia.chatPanel.grup.position.set(0.42, 1.38 + Math.sin(t * 2.0) * 0.02, -0.78);
        dunia.chatPanel.atur('Feil', 'online', t < 4.5
          ? [{ dari: 'kiri', teks: ['Halo Cindy, aku Feil', 'temannya Raka :)'], jam: '20:14' }]
          : [
              { dari: 'kiri', teks: ['Halo Cindy, aku Feil', 'temannya Raka :)'], jam: '20:14' },
              { dari: 'kanan', teks: ['Eh halo Feil! Iya,', 'salam kenal juga ya...'], jam: '20:19 ✓✓' },
            ]
        );
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
        { file: 'sfx_notif_chat.mp3', pada: 0.25, volume: 0.62 },
        { file: 'sfx_ketik_hp.mp3', pada: 2.6, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 4.5, volume: 0.60 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '14a_narator',
        jeda: 0.2,
        teks: 'Awalnya mereka hanya saling menyapa. Percakapan mereka masih terasa canggung, seperti dua orang yang baru pertama kali mencoba mengenal satu sama lain.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Namun hari demi hari obrolan di chat mulai terasa nyaman',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.88, 1.54, 3.30], dariAkhir: [-0.82, 1.50, 2.92], lihat: [-0.94, 1.24, -0.78], lihatAkhir: [-0.90, 1.26, -0.78], fov: 45 },
      tokoh: (t) => ({
        feil: {
          pos: [-1.42, 0, -0.78],
          arah: 32,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'senang'], [2.4, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.2, 'dada'], [4.2, 'depan']]),
          toleh: goyangToleh(t, 12, 8, 1.25),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh);
        if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = true;
        dunia.chatPanel.grup.visible = true;
        dunia.chatPanel.grup.scale.setScalar(0.88);
        dunia.chatPanel.grup.position.set(-0.48, 1.38 + Math.sin(t * 2.0) * 0.02, -0.78);
        dunia.chatPanel.atur('Cindy', 'mengetik...', [
          { dari: 'kiri', teks: ['Hahaha seriusan tadi', 'kamu kehujanan?'], jam: '21:42' },
          { dari: 'kanan', teks: ['Iya beneran! Besok', 'aku ceritain deh :)'], jam: '21:43 ✓✓' },
        ]);
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
        { file: 'sfx_notif_chat.mp3', pada: 0.3, volume: 0.62 },
        { file: 'sfx_kirim_chat.mp3', pada: 3.1, volume: 0.58 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '14b_narator',
        jeda: 0.15,
        teks: 'Namun, hari demi hari, obrolan itu mulai terasa semakin nyaman.',
      }],
      sisa: 0.35,
    },

    // ==================== BABAK 4: BERTUKAR CERITA & MENANTI PESAN (TERPISAH — CHAT ONLY!) ====================
    {
      nama: 'Cindy sendiri di Warung Kopi membalas chat cerita seharian',
      dunia: 'warungKopi',
      cahaya: 'pagi',
      kamera: { dari: [1.35, 1.54, 1.15], dariAkhir: [0.95, 1.48, 0.85], lihat: [-0.86, 1.12, -0.41], lihatAkhir: [-0.86, 1.14, -0.41], fov: 43 },
      tokoh: (t) => ({
        // HANYA Cindy sendirian duduk lurus di kursi kafe (menghadap 80° searah kursi, punggung rapi di sandaran!)
        cindy: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'senang'], [3.2, 'tertawa'], [6.6, 'senang'], [9.4, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.8, 'dada'], [5.6, 'depan'], [8.6, 'dada'], [10.8, 'depan']]),
          tanganKiri: urut(t, [[0, 'depan'], [3.4, 'depan'], [6.8, 'turun'], [9.6, 'depan']]),
          toleh: goyangToleh(t, -10, 8, 1.15),
        },
      }),
      gerak: (_t, { tokoh }) => {
        resetHP(tokoh);
        if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = true;
      },
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.18 },
        { file: 'sfx_notif_chat.mp3', pada: 1.0, volume: 0.62 },
        { file: 'sfx_ketik_hp.mp3', pada: 3.2, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 5.8, volume: 0.60 },
        { file: 'sfx_notif_chat.mp3', pada: 8.6, volume: 0.62 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '15_narator',
        jeda: 0.2,
        teks: 'Mereka mulai bertukar cerita, membicarakan kegiatan sehari-hari, saling bertanya tentang kehidupan masing-masing, bahkan terkadang menghabiskan waktu cukup lama hanya untuk mengobrol.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Feil sendiri di bangku Mal Kota menantikan pesan dari Cindy',
      dunia: 'malKota',
      cahaya: 'sore',
      kamera: { dari: [-0.95, 1.44, -5.8], dariAkhir: [-1.35, 1.40, -6.2], lihat: [-3.10, 0.88, -8.27], lihatAkhir: [-3.10, 0.90, -8.27], fov: 46 },
      tokoh: (t) => ({
        // HANYA Feil sendirian duduk rapi DI ATAS bangku kayu depan Bookstore (tepi depan papan z=-8.18, betis di -8.12 -> NOL TEMBUS!)
        feil: {
          pos: [-3.10, 0, -8.27],
          arah: 18,
          duduk: 0.40,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.6, 'senang'], [4.8, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.5, 'dada'], [4.8, 'depan']]),
          tanganKiri: urut(t, [[0, 'depan'], [3.0, 'turun'], [5.0, 'depan']]),
          toleh: goyangToleh(t, 4, 8, 1.15),
        },
      }),
      gerak: (_t, { tokoh }) => {
        resetHP(tokoh);
        if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = true;
      },
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_notif_chat.mp3', pada: 2.5, volume: 0.64 },
        { file: 'sfx_ketik_hp.mp3', pada: 3.6, volume: 0.52 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '16_narator',
        jeda: 0.2,
        teks: 'Feil yang awalnya menganggap perkenalan itu biasa saja perlahan mulai menantikan pesan dari Cindy.',
      }],
      sisa: 0.3,
    },

    {
      nama: 'Begitu juga sebaliknya — Cindy tersenyum menanti chat Feil',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      kamera: { dari: [0.82, 1.54, 3.22], dariAkhir: [0.76, 1.50, 2.95], lihat: [0.88, 1.24, -0.78], lihatAkhir: [0.84, 1.26, -0.78], fov: 44 },
      tokoh: (t) => ({
        cindy: {
          pos: [1.34, 0, -0.78],
          arah: -34,
          duduk: 0.50,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [1.0, 'dada']]),
          toleh: goyangToleh(t, -10, 6, 1.2),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh);
        if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = true;
        dunia.chatPanel.grup.visible = true;
        dunia.chatPanel.grup.scale.setScalar(0.88);
        dunia.chatPanel.grup.position.set(0.42, 1.38 + Math.sin(t * 2.0) * 0.02, -0.78);
        dunia.chatPanel.atur('Feil', 'online', [
          { dari: 'kiri', teks: ['Udah makan belum?', 'Jangan telat ya :)'], jam: '20:45' },
          { dari: 'kanan', teks: ['Baru aja kok! Kamu', 'juga jangan begadang ya'], jam: '20:46 ✓✓' },
        ]);
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_notif_chat.mp3', pada: 0.25, volume: 0.64 },
      ],
      gelap: transisiPeta,
      dur: 3.1,
      dialog: [{
        siapa: 'narator',
        suara: '17_narator',
        jeda: 0.15,
        teks: 'Begitu juga sebaliknya.',
      }],
      sisa: 0.3,
    },

    // ==================== BABAK 5: RESMI JADIAN LEWAT CHAT & PENUTUP EMOSIONAL ====================
    {
      nama: 'Feil mengirim pesan serius lewat chat untuk membawa hubungan lebih jauh',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.88, 1.54, 3.30], dariAkhir: [-0.80, 1.48, 2.88], lihat: [-0.94, 1.24, -0.78], lihatAkhir: [-0.88, 1.26, -0.78], fov: 45 },
      tokoh: (t) => ({
        feil: {
          pos: [-1.42, 0, -0.78],
          arah: 34,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'penasaran'], [3.5, 'malu'], [6.4, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.8, 'dada'], [5.4, 'depan'], [7.8, 'dada']]),
          tanganKiri: urut(t, [[0, 'depan'], [3.2, 'depan'], [6.0, 'turun']]),
          toleh: goyangToleh(t, 12, 7, 1.1),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh);
        if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = true;
        dunia.chatPanel.grup.visible = true;
        dunia.chatPanel.grup.scale.setScalar(0.88);
        dunia.chatPanel.grup.position.set(-0.48, 1.38 + Math.sin(t * 2.0) * 0.02, -0.78);
        dunia.chatPanel.atur('Cindy', 'online', t < 4.8
          ? [
              { dari: 'kanan', teks: ['Cin, aku nyaman banget', 'tiap ngobrol sama kamu...'], jam: '22:08 ✓✓' },
            ]
          : [
              { dari: 'kanan', teks: ['Cin, aku nyaman banget', 'tiap ngobrol sama kamu...'], jam: '22:08 ✓✓' },
              { dari: 'kanan', teks: ['Kita jalanin ini', 'lebih serius, mau ya?'], jam: '22:09 ✓✓' },
            ]
        );
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_ketik_hp.mp3', pada: 2.2, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 4.8, volume: 0.64 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '18_narator',
        jeda: 0.2,
        teks: 'Hari demi hari berlalu. Keduanya semakin dekat hingga akhirnya memutuskan untuk membawa hubungan itu ke tahap yang lebih serius.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Mereka resmi menjadi pasangan (Cindy membalas lewat chat!)',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      kamera: { dari: [0.80, 1.52, 3.18], dariAkhir: [0.74, 1.48, 2.86], lihat: [0.86, 1.24, -0.78], lihatAkhir: [0.82, 1.26, -0.78], fov: 44 },
      tokoh: (t) => ({
        cindy: {
          pos: [1.34, 0, -0.78],
          arah: -34,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'malu'], [0.9, 'senang']]),
          tanganKanan: urut(t, [[0, 'depan'], [1.0, 'dada']]),
          toleh: goyangToleh(t, -10, 6, 1.2),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh);
        if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = true;
        dunia.chatPanel.grup.visible = true;
        dunia.chatPanel.grup.scale.setScalar(0.88);
        dunia.chatPanel.grup.position.set(0.42, 1.38 + Math.sin(t * 2.0) * 0.02, -0.78);
        dunia.chatPanel.atur('Feil ❤️', 'online', [
          { dari: 'kiri', teks: ['Kita jalanin ini', 'lebih serius, mau ya?'], jam: '22:09' },
          { dari: 'kanan', teks: ['Iya Feil, aku mau ❤️', 'Terima kasih ya :)'], jam: '22:10 ✓✓' },
        ]);
      },
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.62 },
        { file: 'sfx_kirim_chat.mp3', pada: 1.15, volume: 0.64 },
      ],
      gelap: transisiPeta,
      dur: 3.1,
      dialog: [{
        siapa: 'narator',
        suara: '19_narator',
        jeda: 0.15,
        teks: 'Mereka resmi menjadi pasangan.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Feil bahagia di Taman Kota Berkolam sambil membalas chat Cindy',
      dunia: 'tamanKota',
      cahaya: 'sore',
      kamera: { dari: [2.45, 2.35, 6.0], dariAkhir: [1.35, 1.72, 4.2], lihat: [0.0, 1.05, -2.6], lihatAkhir: [0.0, 1.15, -0.2], fov: 46 },
      tokoh: (t) => ({
        // HANYA Feil sendirian di Taman Kota menikmati awal baru sambil chatting!
        feil: {
          ...jalanKe(t, 0.0, 4.8, [-1.45, 0, 0.72], [0.08, 0, 0.58], 18),
          ekspresi: ganti(t, [[0, 'senang'], [5.2, 'tertawa'], [10.0, 'senang']]),
          tanganKanan: urut(t, [[0, 'turun'], [5.0, 'depan'], [8.5, 'dada'], [12.0, 'depan']]),
          tanganKiri: urut(t, [[0, 'turun'], [5.2, 'depan'], [10.0, 'turun']]),
          toleh: goyangToleh(t, 6, 10, 1.1),
        },
      }),
      gerak: (t, { tokoh }) => {
        resetHP(tokoh);
        if (t >= 4.8 && tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = true;
      },
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.22 },
        { file: 'sfx_notif_chat.mp3', pada: 5.0, volume: 0.62 },
        { file: 'sfx_ketik_hp.mp3', pada: 7.2, volume: 0.50 },
        { file: 'sfx_kirim_chat.mp3', pada: 10.2, volume: 0.60 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '20_narator',
        jeda: 0.2,
        teks: 'Bagi Feil, semuanya terasa seperti awal dari sesuatu yang baru. Ada seseorang yang bisa diajak berbagi cerita, ada seseorang yang mulai mengisi hari-harinya, dan ada harapan bahwa hubungan ini bisa berjalan jauh.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Cindy pagi hari di kamarnya tersenyum memeluk HP',
      dunia: 'kamarCindy',
      cahaya: 'kamarPagi',
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'maju', sudut: 14 },
      tokoh: (t) => ({
        // HANYA Cindy sendirian di kamarnya — melambangkan seberapa besar artinya nanti!
        cindy: {
          pos: [1.34, 0, -0.78],
          arah: -24,
          duduk: 0.50,
          ekspresi: ganti(t, [[0, 'senang'], [3.5, 'tenang']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.5, 'dada'], [5.0, 'depan']]),
          toleh: goyangToleh(t, -6, 8, 1.0),
        },
      }),
      gerak: (_t, { tokoh }) => {
        resetHP(tokoh);
        if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = true;
      },
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.10 },
        { file: 'sfx_notif_chat.mp3', pada: 1.4, volume: 0.58 },
      ],
      gelap: transisiPeta,
      dialog: [{
        siapa: 'narator',
        suara: '21_narator',
        jeda: 0.2,
        teks: 'Namun, saat itu Feil belum tahu seberapa besar arti Cindy nantinya dalam hidupnya.',
      }],
      sisa: 0.35,
    },

    {
      nama: 'Penutup emosional — Feil sendiri di bangku Taman Kota malam',
      dunia: 'tamanKota',
      cahaya: 'malam',
      kamera: { dari: [1.25, 1.54, 1.85], dariAkhir: [2.25, 1.98, 3.65], lihat: [0.0, 1.12, -1.39], lihatAkhir: [0.0, 1.18, -2.2], fov: 44 },
      tokoh: (t) => ({
        // HANYA Feil sendirian duduk di bangku tepi kolam malam, menatap HP dengan haru!
        feil: {
          pos: [0.0, 0, -1.39],
          arah: 8,
          duduk: 0.49,
          ekspresi: ganti(t, [[0, 'tenang'], [5.5, 'terharu'], [9.8, 'tenang']]),
          tanganKanan: urut(t, [[0, 'depan'], [4.0, 'dada'], [8.5, 'depan']]),
          tanganKiri: urut(t, [[0, 'turun'], [4.5, 'depan'], [9.0, 'turun']]),
          toleh: goyangToleh(t, 0, 9, 0.9),
        },
      }),
      gerak: (_t, { tokoh }) => {
        resetHP(tokoh);
        if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = true;
      },
      efek: [{ file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.22 }],
      gelap: transisiAkhir,
      dialog: [{
        siapa: 'narator',
        suara: '22_narator',
        jeda: 0.25,
        teks: 'Dia juga belum tahu bahwa perjalanan bersama perempuan ini akan membawanya melewati begitu banyak kebahagiaan, pertengkaran, perpisahan, dan kenangan yang sulit dilupakan.',
      }],
      sisa: 1.4,
    },
  ],
};
