// CERITA PROYEK 4 — THE STORY OF US · PART 01: AWAL CERITA (REMAKE KOMPLEKS FINAL — 31 SHOT)
// Aturan wajib:
// - Percakapan langsung Feil <-> Teman HANYA di warungKopi (satu meja sama, hari berganti via cahaya sore -> pagi)
// - Chat Feil <-> Cindy SELALU beda ruangan (kamarFeil vs kamarCindy), tidak pernah satu frame/ruangan bersama
// - Chat HANYA tampil di layar HP di tangan tokoh (layarHP.atur), dengan urutan beat: karakter -> dollyHP close-up -> chat muncul -> reaksi -> potong kamar
// - chatPanel raksasa lama selalu mati (visible = false)
// - Gerakan hidup real: lip-sync amplop suara per suku kata, napas asinkron, kedip natural, lirikan mata, alis, angguk aksen bicara, ketik ibu jari HP
import { ganti, halus, jalanKe, urut } from './mesin/gerak.js';

const masukPeta = (t) => 1 - halus(t, 0, 0.35);
const keluarPeta = (t, dur = 4) => halus(t, Math.max(0, dur - 0.35), dur);
const transisiPeta = (t, dur = 4) => Math.max(masukPeta(t), keluarPeta(t, dur));
const transisiAkhir = (t, dur = 6) => Math.max(masukPeta(t), halus(t, Math.max(0, dur - 1.1), dur));
const goyangToleh = (t, pusat = 0, amp = 7, kec = 1.1) => pusat + Math.sin(t * kec) * amp;

// Reset semua HP & matikan panel chat raksasa lama di semua shot
const resetHP = (tokoh, dunia) => {
  if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = false;
  if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = false;
  if (dunia?.chatPanel?.grup) dunia.chatPanel.grup.visible = false;
};

// Posisi baku chat di kamar masing-masing (sesuai spesifikasi & anti-tembus kasur!)
const POS_FEIL_KAMAR = [-1.42, 0, -0.78];
const POS_CINDY_KAMAR = [1.34, 0, -0.78];

export const CERITA = {
  judul: 'The Story of Us — Part 01: Awal Cerita',
  asli: {
    aturan: 'Feil yang belum mencari hubungan baru terus digoda teman-temannya di warung kopi tentang Cindy hingga penasaran dan memulai chat dari kamarnya sendiri; percakapan jarak jauh antar kamar berkembang dari canggung menjadi nyaman hingga resmi jadian, sementara di taman sore-malam Feil belum tahu betapa besar perjalanan yang menantinya.',
    masalah: 'Dari ketidaktertarikan tulus, rasa penasaran mendorong Feil melangkah keluar dari zona nyamannya dan berani menyatakan keseriusan lewat chat.',
    inti: 'Pesan sederhana dari dua kamar yang terpisah bisa menjadi awal dari kisah panjang yang mengubah hidup seseorang.',
    dariPengalaman: 'Tenang akrab di awal, canggung manis saat pesan pertama, hangat bertumbuh seiring balasan makin dekat, lega penuh harap saat resmi jadian, lalu hening reflektif di tepi kolam malam.',
  },
  musik: { file: 'bgm_part01.mp3', volume: 0.15 },
  warnaTeks: {
    narator: '#ffffff',
    feil: '#d6ecff',
    cindy: '#ffe0e8',
    temanFeil: '#ffe5a8',
  },

  shot: [
    // ==================== ADEGAN 1.1 — FEIL TIDAK SEDANG MENCARI SIAPA-SIAPA ====================

    // SHOT 01 — Pembuka sendiri (kamarFeil, sore)
    {
      nama: 'Pembuka sendiri',
      dunia: 'kamarFeil',
      cahaya: 'sore',
      dur: 5.0,
      kamera: { dari: [0.58, 1.46, -2.02], dariAkhir: [0.52, 1.42, -1.52], lihat: [2.05, 1.06, -1.06], lihatAkhir: [2.05, 1.03, -1.08], fov: 40 },
      tokoh: (t) => ({
        feil: {
          pos: [2.05, 0, -1.00],
          arah: -172,
          duduk: 0.50,
          bungkuk: 8,
          ekspresi: 'tenang',
          toleh: goyangToleh(t, -4, 8, 1.1),
          angguk: urut(t, [[0, 6], [1.6, -4], [3.2, 6]]),
          alis: t > 1.5 && t < 3.1 ? 1 : 0,
          napasDalam: t > 1.6 && t < 3.0,
          tanganKanan: urut(t, [[0, 'ketik'], [1.7, 'depan'], [3.2, 'ketik']]),
          tanganKiri: urut(t, [[0, 'ketik'], [1.8, 'depan'], [3.2, 'ketik']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => { resetHP(tokoh, dunia); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n01_bukan_mencari', jeda: 0.45, teks: 'Feil bukan seseorang yang sedang mencari hubungan baru.' },
      ],
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.0, volume: 0.09 },
        { file: 'sfx_ketik_laptop.mp3', pada: 0.3, volume: 0.28 },
      ],
      sisa: 0.35,
    },

    // SHOT 02 — Godaan pertama (warungKopi, sore — satu meja yang sama)
    {
      nama: 'Godaan pertama',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { fokus: ['temanFeil', 'feil', 'temanFeil2'], bidang: 'lebar', gerak: 'maju', sudut: 16, sudutAkhir: 22, tinggi: 0.07, fov: 44 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          bungkuk: urut(t, [[0, 6], [1.8, 12], [4.5, 8]]),
          miring: urut(t, [[0, 0], [1.5, 8], [3.5, -6], [5.0, 4]]),
          toleh: goyangToleh(t, 4, 8, 1.3),
          ekspresi: ganti(t, [[0, 'senang'], [3.4, 'tertawa']]),
          alis: t > 1.2 && t < 4.8 ? 1 : 0,
          tanganKanan: urut(t, [[0, 'depan'], [1.5, 'lambai'], [3.8, 'depan']]),
          tanganKiri: urut(t, [[0, 'depan'], [2.4, 'dada'], [4.4, 'depan']]),
        },
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          toleh: urut(t, [[0, 12], [1.8, -14], [3.4, 8], [4.8, 12]]),
          lirik: t > 1.6 && t < 3.4 ? -1 : 0,
          ekspresi: 'tenang',
          tanganKanan: 'depan',
          tanganKiri: 'turun',
        },
        temanFeil2: {
          pos: [-0.18, 0, -1.48],
          arah: 22,
          toleh: goyangToleh(t, 6, 9, 1.0),
          angguk: urut(t, [[0, 0], [2.4, 8], [3.6, 0]]),
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'pinggang'], [2.6, 'depan']]),
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { dunia, tokoh }) => { resetHP(tokoh, dunia); },
      dialog: [
        { siapa: 'temanFeil', suara: 't01_godaan', jeda: 0.25, teks: 'Feil, gue punya kenalan cewek. Namanya Cindy. Orangnya cantik, loh.' },
      ],
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 },
      ],
      sisa: 0.20,
    },

    // SHOT 03 — Cuek (warungKopi, sore — cut langsung, posisi sama)
    {
      nama: 'Cuek',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { fokus: ['temanFeil', 'feil', 'temanFeil2'], bidang: 'lebar', gerak: 'maju', sudut: -22, sudutAkhir: 22, tinggi: 0.06, fov: 44 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          toleh: goyangToleh(t, 4, 7, 1.2),
          bahu: t > 1.7 && t < 3.4 ? 1 : 0,
          ekspresi: 'senang',
          tanganKanan: urut(t, [[0, 'depan'], [1.8, 'lambai'], [4.0, 'depan']]),
          tanganKiri: 'depan',
        },
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          toleh: urut(t, [[0, -16], [0.9, 10], [2.0, 2], [3.8, 12]]),
          miring: urut(t, [[0, 0], [0.4, -6], [1.6, 0]]),
          alis: t < 1.4 ? 1 : 0,
          ekspresi: ganti(t, [[0, 'bingung'], [1.6, 'tenang']]),
          tanganKanan: urut(t, [[0, 'depan'], [1.8, 'turun']]),
          tanganKiri: 'turun',
        },
        temanFeil2: {
          pos: [-0.18, 0, -1.48],
          arah: 22,
          toleh: goyangToleh(t, 12, 6, 1.0),
          ekspresi: 'senang',
          tanganKanan: 'depan',
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { dunia, tokoh }) => { resetHP(tokoh, dunia); },
      dialog: [
        { siapa: 'feil', suara: 'f01_terus_kenapa', jeda: 0.25, teks: 'Terus kenapa?' },
        { siapa: 'temanFeil', suara: 't02_cocok', jeda: 0.25, teks: 'Ya siapa tahu lu cocok. Coba kenalan dulu.' },
      ],
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 },
      ],
      sisa: 0.25,
    },

    // SHOT 04 — Penolakan tulus (warungKopi, sore — cut langsung)
    {
      nama: 'Penolakan tulus',
      dunia: 'warungKopi',
      cahaya: 'sore',
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'mundur', sudut: -26, tinggi: 0.06, fov: 38 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          toleh: goyangToleh(t, 6, 8, 1.4),
          ekspresi: ganti(t, [[0, 'senang'], [3.2, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.3, 'angkat']]),
          tanganKiri: 'depan',
        },
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          toleh: goyangToleh(t, 2, 10, 1.4),
          angguk: urut(t, [[0, 0], [3.2, 10]]),
          napasDalam: t > 2.2 && t < 3.6,
          ekspresi: ganti(t, [[0, 'lelah'], [2.6, 'tenang']]),
          tanganKanan: urut(t, [[0, 'lambai'], [2.2, 'turun']]),
          tanganKiri: 'turun',
        },
        temanFeil2: {
          pos: [-0.18, 0, -1.48],
          arah: 22,
          toleh: goyangToleh(t, 10, 7, 1.2),
          ekspresi: ganti(t, [[0, 'senang'], [3.2, 'tertawa']]),
          tanganKanan: 'pinggang',
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { dunia, tokoh }) => { resetHP(tokoh, dunia); },
      dialog: [
        { siapa: 'feil', suara: 'f02_nggak_usah', jeda: 0.25, teks: 'Ah, nggak usah. Gue lagi nggak nyari siapa-siapa.' },
      ],
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_tawa_teman.mp3', pada: 3.3, volume: 0.18 },
      ],
      sisa: 0.30,
    },

    // ==================== ADEGAN 1.2 — NAMA ITU MUNCUL LAGI ====================

    // SHOT 05 — Montage nama disebut lagi (warungKopi, sore, dur 4.5, tanpa dialog)
    {
      nama: 'Montage nama disebut lagi',
      dunia: 'warungKopi',
      cahaya: 'sore',
      dur: 4.5,
      kamera: { fokus: ['temanFeil', 'feil'], bidang: 'lebar', gerak: 'orbitKiri', sudut: -14, tinggi: 0.08, fov: 42 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          toleh: goyangToleh(t, 6, 10, 1.6),
          ekspresi: ganti(t, [[0, 'tertawa'], [2.8, 'senang']]),
          tanganKanan: urut(t, [[0, 'lambai'], [1.8, 'tunjuk'], [3.2, 'depan']]),
          tanganKiri: 'depan',
        },
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          toleh: urut(t, [[0, 6], [2.6, -12], [3.8, -6]]),
          lirik: t > 2.5 ? -1 : 0,
          alis: t > 2.8 ? 1 : 0,
          ekspresi: ganti(t, [[0, 'tenang'], [3.0, 'penasaran']]),
          tanganKanan: urut(t, [[0, 'depan'], [3.1, 'dagu']]),
          tanganKiri: 'turun',
        },
        temanFeil2: {
          pos: [-0.18, 0, -1.48],
          arah: 22,
          toleh: goyangToleh(t, -4, 12, 1.5),
          ekspresi: ganti(t, [[0, 'tertawa'], [2.6, 'senang']]),
          tanganKanan: urut(t, [[0, 'angkat'], [2.2, 'depan']]),
          tanganKiri: 'pinggang',
        },
      }),
      gerak: (t, { dunia, tokoh }) => { resetHP(tokoh, dunia); },
      dialog: [],
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.15 },
        { file: 'sfx_tawa_teman.mp3', pada: 0.2, volume: 0.24 },
      ],
    },

    // SHOT 06 — Kepikiran sendirian (warungKopi, sore — teman sudah pergi, kursi seberang kosong)
    {
      nama: 'Kepikiran sendirian',
      dunia: 'warungKopi',
      cahaya: 'sore',
      dur: 6.2,
      kamera: { fokus: ['feil'], bidang: 'badan', gerak: 'turunDekat', sudut: -24, tinggi: 0.08, fov: 40 },
      tokoh: (t) => ({
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          toleh: urut(t, [[0, -12], [2.4, 8], [4.2, -10]]),
          angguk: urut(t, [[0, 6], [2.2, 14], [4.0, 4]]),
          gugup: true,
          napasDalam: t > 2.2 && t < 3.8,
          fokusHP: t > 2.0 && t < 4.0,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.4, 'tenang'], [4.2, 'penasaran']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'turun'], [2.0, 'pinggang'], [4.2, 'turun']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', [], { jamBar: '17:18' });
        }
      },
      dialog: [
        { siapa: 'narator', suara: 'n02_nama_cindy', jeda: 0.35, teks: 'Tapi nama Cindy terus kembali disebut, sampai Feil mulai penasaran.' },
      ],
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.12 },
      ],
      sisa: 0.30,
    },

    // SHOT 07 — Digoda lagi, hari lain (warungKopi, pagi — hari berbeda, meja sama)
    {
      nama: 'Digoda lagi, hari lain',
      dunia: 'warungKopi',
      cahaya: 'pagi',
      kamera: { fokus: ['temanFeil', 'feil', 'temanFeil2'], bidang: 'lebar', gerak: 'maju', sudut: 18, sudutAkhir: 12, tinggi: 0.10, fov: 45 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          bungkuk: 8,
          toleh: goyangToleh(t, 6, 10, 1.5),
          ekspresi: ganti(t, [[0, 'senang'], [2.4, 'tertawa']]),
          tanganKanan: urut(t, [[0, 'lambai'], [2.0, 'tunjuk'], [3.5, 'depan']]),
          tanganKiri: 'depan',
        },
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          bungkuk: urut(t, [[0, 2], [1.8, 6], [3.6, 8]]),
          toleh: goyangToleh(t, -6, 6, 1.1),
          lirik: -1,
          ekspresi: ganti(t, [[0, 'tenang'], [2.8, 'penasaran']]),
          tanganKanan: 'depan',
          tanganKiri: 'depan',
        },
        temanFeil2: {
          pos: [-0.18, 0, -1.48],
          arah: 22,
          toleh: goyangToleh(t, 8, 8, 1.2),
          ekspresi: 'senang',
          tanganKanan: 'depan',
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { dunia, tokoh }) => { resetHP(tokoh, dunia); },
      dialog: [
        { siapa: 'temanFeil', suara: 't03_cindy_lagi', jeda: 0.25, teks: 'Cindy lagi, Cindy lagi. Lu beneran nggak mau kenalan?' },
      ],
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.18 },
      ],
      sisa: 0.20,
    },

    // SHOT 08 — Penasaran bocor (warungKopi, pagi -> transisiPeta ke kamarFeil!)
    {
      nama: 'Penasaran bocor',
      dunia: 'warungKopi',
      cahaya: 'pagi',
      kamera: { fokus: ['feil', 'temanFeil', 'temanFeil2'], bidang: 'lebar', gerak: 'maju', sudut: -18, sudutAkhir: 20, tinggi: 0.15, fov: 44 },
      tokoh: (t) => ({
        temanFeil: {
          pos: [-0.86, 0, -0.41],
          arah: 80,
          duduk: 0.50,
          bungkuk: urut(t, [[0, 4], [2.0, -4]]),
          toleh: goyangToleh(t, 4, 8, 1.3),
          ekspresi: ganti(t, [[0, 'senang'], [2.0, 'bangga']]),
          tanganKanan: urut(t, [[0, 'depan'], [2.1, 'tunjuk'], [3.8, 'depan']]),
          tanganKiri: 'pinggang',
        },
        feil: {
          pos: [0.86, 0, -0.41],
          arah: -80,
          duduk: 0.50,
          bungkuk: 8,
          toleh: goyangToleh(t, -8, 6, 1.1),
          alis: t < 2.0 ? 1 : 0,
          ekspresi: 'penasaran',
          tanganKanan: urut(t, [[0, 'depan'], [1.9, 'dagu']]),
          tanganKiri: 'depan',
        },
        temanFeil2: {
          pos: [-0.10, 0, -1.52],
          arah: 18,
          toleh: goyangToleh(t, 6, 7, 1.1),
          ekspresi: 'senang',
          tanganKanan: 'pinggang',
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { dunia, tokoh }) => { resetHP(tokoh, dunia); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'feil', suara: 'f03_siapa_sih', jeda: 0.25, teks: 'Emangnya dia siapa, sih?' },
        { siapa: 'temanFeil', suara: 't04_makanya', jeda: 0.25, teks: 'Makanya, kenalan dulu.' },
      ],
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.0, volume: 0.18 },
      ],
      sisa: 0.30,
    },

    // ==================== ADEGAN 1.3 — PESAN PERTAMA (BEDA RUANGAN: kamarFeil <-> kamarCindy) ====================

    // SHOT 09 — Ragu sebelum mengirim (kamarFeil, kamarMalam, dur 4.5, tanpa dialog)
    {
      nama: 'Ragu sebelum mengirim',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      dur: 4.5,
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'diam', sudut: -12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'feil', masuk: [1.7, 3.2], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 5, 1.1),
          angguk: urut(t, [[0, 10], [1.4, 14]]),
          gugup: true,
          tahanNapas: t < 1.8,
          napasDalam: t >= 1.8 && t < 3.2,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.0, 'malu']]),
          tanganKanan: 'pegang',
          tanganKiri: 'depan',
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', [], { jamBar: '20:14' });
        }
      },
      dialog: [],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 },
      ],
    },

    // SHOT 10 — Pesan pertama terkirim (kamarFeil, kamarMalam)
    {
      nama: 'Pesan pertama terkirim',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      dur: 6.8,
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'diam', sudut: -10, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'feil', masuk: [1.0, 2.0], keluar: [4.8, 5.7], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 4, 1.0),
          angguk: urut(t, [[0, 12], [5.2, 6]]),
          ketikHP: t > 0.3 && t < 2.1,
          napasDalam: t > 4.6 && t < 6.0,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'malu'], [4.6, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [5.0, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          tokoh.feil.bagian.layarHP?.atur(
            'Cindy',
            t < 2.2 ? 'online' : 'online',
            t >= 2.25 ? [{ dari: 'kanan', teks: ['Hai, Cin. Kenalin,', 'aku Feil.'], jam: '20:14 ✓✓' }] : [],
            { jamBar: '20:14' }
          );
        }
      },
      dialog: [
        { siapa: 'feil', suara: 'f04_hai_cin', jeda: 2.2, teks: 'Hai, Cin. Kenalin, aku Feil.' },
      ],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.16 },
        { file: 'sfx_ketik_hp.mp3', pada: 0.35, volume: 0.55 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.2, volume: 0.65 },
      ],
      sisa: 0.30,
    },

    // SHOT 11 — Balasan yang menggoda (kamarCindy, kamarMalam)
    {
      nama: 'Balasan yang menggoda',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      dur: 8.2,
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'cindy', masuk: [1.3, 2.2], keluar: [6.4, 7.2], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        cindy: {
          pos: POS_CINDY_KAMAR,
          arah: -34,
          duduk: 0.50,
          toleh: goyangToleh(t, 2, 5, 1.15),
          angguk: urut(t, [[0, 12], [0.4, 2], [1.4, 12], [6.6, 6]]),
          miring: urut(t, [[0, 0], [6.5, 8]]),
          ketikHP: t > 1.8 && t < 3.0,
          fokusHP: true,
          alis: t > 6.5 ? 1 : 0,
          ekspresi: ganti(t, [[0, 'kaget'], [1.5, 'malu'], [6.3, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [6.5, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.cindy?.bagian?.hp) {
          tokoh.cindy.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Hai, Cin. Kenalin,', 'aku Feil.'], jam: '20:14' }];
          if (t >= 3.0) {
            msgs.push({ dari: 'kanan', teks: ['Hai. Kata temanmu, kamu', 'awalnya nggak mau', 'kenalan, ya?'], jam: '20:19 ✓✓' });
          }
          tokoh.cindy.bagian.layarHP?.atur('Feil', 'online', msgs, { jamBar: '20:19' });
        }
      },
      dialog: [
        { siapa: 'cindy', suara: 'c01_balasan_goda', jeda: 2.6, teks: 'Hai. Kata temanmu, kamu awalnya nggak mau kenalan, ya?' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.62 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.8, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.95, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.30,
    },

    // SHOT 12 — Ketahuan (kamarFeil, kamarMalam)
    {
      nama: 'Ketahuan',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      dur: 6.8,
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'diam', sudut: -12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'feil', masuk: [1.3, 2.2], keluar: [4.8, 5.6], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 5, 1.2),
          angguk: urut(t, [[0, 6], [1.2, 12], [5.2, 14]]),
          ketikHP: t > 1.7 && t < 2.6,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'kaget'], [1.5, 'tertawa'], [5.4, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [5.0, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Hai. Kata temanmu, kamu', 'awalnya nggak mau', 'kenalan, ya?'], jam: '20:19' }];
          if (t >= 2.6) {
            msgs.push({ dari: 'kanan', teks: ['Wah, udah', 'diceritain aja.'], jam: '20:20 ✓✓' });
          }
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', msgs, { jamBar: '20:20' });
        }
      },
      dialog: [
        { siapa: 'feil', suara: 'f05_ketahuan', jeda: 2.4, teks: 'Wah, udah diceritain aja.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.62 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.65, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.55, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.30,
    },

    // SHOT 13 — Tenang, nggak gigit (kamarCindy, kamarMalam)
    {
      nama: 'Tenang, nggak gigit',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      dur: 6.8,
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'cindy', masuk: [1.1, 2.0], keluar: [5.2, 6.0], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        cindy: {
          pos: POS_CINDY_KAMAR,
          arah: -34,
          duduk: 0.50,
          toleh: goyangToleh(t, 2, 5, 1.25),
          miring: urut(t, [[0, 0], [5.4, -8]]),
          alis: t > 5.3 ? 1 : 0,
          ketikHP: t > 1.4 && t < 2.3,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'tertawa'], [5.2, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: 'depan',
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.cindy?.bagian?.hp) {
          tokoh.cindy.bagian.hp.visible = true;
          const msgs = t >= 2.35 ? [{ dari: 'kanan', teks: ['Tenang. Aku', 'nggak gigit.'], jam: '20:21 ✓✓' }] : [];
          tokoh.cindy.bagian.layarHP?.atur('Feil', 'online', msgs, { jamBar: '20:21' });
        }
      },
      dialog: [
        { siapa: 'cindy', suara: 'c02_nggak_gigit', jeda: 2.1, teks: 'Tenang. Aku nggak gigit.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.60 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.35, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.30, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.30,
    },

    // SHOT 14 — Cair (kamarFeil, kamarMalam — Feil balas + Narator masuk saat mundur hangat!)
    {
      nama: 'Cair',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'mundur', sudut: -12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'feil', masuk: [1.0, 1.9], keluar: [4.7, 5.6], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 5, 1.0),
          angguk: urut(t, [[0, 10], [5.5, 6]]),
          ketikHP: t > 1.3 && t < 2.2,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'senang'], [2.0, 'tertawa'], [5.4, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [5.6, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Tenang. Aku', 'nggak gigit.'], jam: '20:21' }];
          if (t >= 2.25) {
            msgs.push({ dari: 'kanan', teks: ['Syukurlah. Aku', 'juga nggak.'], jam: '20:22 ✓✓' });
          }
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', msgs, { jamBar: '20:22' });
        }
      },
      dialog: [
        { siapa: 'feil', suara: 'f06_syukurlah', jeda: 2.0, teks: 'Syukurlah. Aku juga nggak.' },
        { siapa: 'narator', suara: 'n03_pesan_sederhana', jeda: 0.35, teks: 'Pesan sederhana itu menjadi awal dari semuanya.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.60 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.25, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.20, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.40,
    },

    // ==================== ADEGAN 1.4 — DARI CANGGUNG MENJADI NYAMAN ====================

    // SHOT 15 — Obrolan malam dibuka (kamarCindy, kamarMalam)
    {
      nama: 'Obrolan malam dibuka',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      dur: 6.4,
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'cindy', masuk: [1.1, 2.0], keluar: [4.5, 5.4], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        cindy: {
          pos: POS_CINDY_KAMAR,
          arah: -34,
          duduk: 0.50,
          toleh: goyangToleh(t, 2, 5, 1.05),
          ketikHP: t > 0.4 && t < 2.2,
          fokusHP: true,
          ekspresi: 'senang',
          tanganKanan: 'pegang',
          tanganKiri: 'depan',
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.cindy?.bagian?.hp) {
          tokoh.cindy.bagian.hp.visible = true;
          const msgs = t >= 2.25 ? [{ dari: 'kanan', teks: ['Kamu hari ini', 'ngapain aja?'], jam: '21:05 ✓✓' }] : [];
          tokoh.cindy.bagian.layarHP?.atur('Feil', 'online', msgs, { jamBar: '21:05' });
        }
      },
      dialog: [
        { siapa: 'cindy', suara: 'c03_ngapain_aja', jeda: 2.2, teks: 'Kamu hari ini ngapain aja?' },
      ],
      efek: [
        { file: 'sfx_ketik_hp.mp3', pada: 0.4, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.2, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.30,
    },

    // SHOT 16 — Jadwal ngobrol (kamarFeil, kamarMalam — ketik-hapus-ketik!)
    {
      nama: 'Jadwal ngobrol',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      dur: 7.8,
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'diam', sudut: -12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'feil', masuk: [1.3, 2.2], keluar: [6.2, 7.0], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 5, 1.1),
          ketikHP: (t > 0.7 && t < 1.3) || (t > 1.7 && t < 2.5),
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.4, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: 'depan',
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Kamu hari ini', 'ngapain aja?'], jam: '21:05' }];
          if (t >= 2.65) {
            msgs.push({ dari: 'kanan', teks: ['Biasa. Kerja, pulang,', 'terus ngobrol', 'sama kamu.'], jam: '21:07 ✓✓' });
          }
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', msgs, { jamBar: '21:07' });
        }
      },
      dialog: [
        { siapa: 'feil', suara: 'f07_biasa', jeda: 2.4, teks: 'Biasa. Kerja, pulang, terus ngobrol sama kamu.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.60 },
        { file: 'sfx_ketik_hp.mp3', pada: 0.75, volume: 0.50 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.75, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.60, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.30,
    },

    // SHOT 17 — Jadwal tetap (kamarCindy, kamarPagi — suasana pagi segar!)
    {
      nama: 'Jadwal tetap',
      dunia: 'kamarCindy',
      cahaya: 'kamarPagi',
      dur: 6.4,
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'cindy', masuk: [1.1, 2.0], keluar: [4.6, 5.4], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        cindy: {
          pos: POS_CINDY_KAMAR,
          arah: -34,
          duduk: 0.50,
          toleh: goyangToleh(t, 2, 6, 1.3),
          miring: urut(t, [[0, 0], [5.0, -9]]),
          alis: t > 5.0 ? 1 : 0,
          ketikHP: t > 1.3 && t < 2.2,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'senang'], [1.0, 'tertawa'], [5.0, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: 'depan',
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.cindy?.bagian?.hp) {
          tokoh.cindy.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Biasa. Kerja, pulang,', 'terus ngobrol', 'sama kamu.'], jam: '07:12' }];
          if (t >= 2.3) {
            msgs.push({ dari: 'kanan', teks: ['Itu udah jadi', 'jadwal tetap, ya?'], jam: '07:13 ✓✓' });
          }
          tokoh.cindy.bagian.layarHP?.atur('Feil', 'online', msgs, { jamBar: '07:13' });
        }
      },
      dialog: [
        { siapa: 'cindy', suara: 'c04_jadwal_tetap', jeda: 2.2, teks: 'Itu udah jadi jadwal tetap, ya?' },
      ],
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.08 },
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.60 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.30, volume: 0.50 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.25, volume: 0.60 },
      ],
      sisa: 0.30,
    },

    // SHOT 18 — Menantikan pesan (kamarFeil, sore — senyum tepat saat notif masuk!)
    {
      nama: 'Menantikan pesan',
      dunia: 'kamarFeil',
      cahaya: 'sore',
      dur: 7.4,
      kamera: { fokus: ['feil'], bidang: 'badan', gerak: 'maju', sudut: -14, tinggi: 0.06, fov: 38 },
      dollyHP: { tokoh: 'feil', masuk: [1.7, 2.6], keluar: [5.5, 6.4], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 6, 1.25),
          gugup: t < 1.1,
          alis: t >= 1.1 && t < 2.2 ? 1 : 0,
          ketikHP: t > 2.0 && t < 2.9,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'penasaran'], [1.15, 'senang'], [6.0, 'tertawa']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [6.0, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          const msgs = t >= 1.0 ? [{ dari: 'kiri', teks: ['Itu udah jadi', 'jadwal tetap, ya?'], jam: '17:39' }] : [];
          if (t >= 2.95) {
            msgs.push({ dari: 'kanan', teks: ['Kayaknya iya. Kamu', 'sendiri gimana?'], jam: '17:40 ✓✓' });
          }
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', msgs, { jamBar: '17:40' });
        }
      },
      dialog: [
        { siapa: 'feil', suara: 'f08_kayaknya_iya', jeda: 2.8, teks: 'Kayaknya iya. Kamu sendiri gimana?' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.95, volume: 0.64 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.95, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.90, volume: 0.60 },
      ],
      sisa: 0.30,
    },

    // SHOT 19 — Capek yang berkurang (kamarCindy, kamarMalam — lelah -> senyum tumbuh bertahap!)
    {
      nama: 'Capek yang berkurang',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      dur: 8.6,
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'cindy', masuk: [1.3, 2.2], keluar: [6.8, 7.6], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        cindy: {
          pos: POS_CINDY_KAMAR,
          arah: -34,
          duduk: 0.50,
          bungkuk: urut(t, [[0, 7], [7.2, 2]]),
          toleh: goyangToleh(t, 2, 4, 0.9),
          napasDalam: t < 2.2,
          ketikHP: t > 1.8 && t < 3.0,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'lelah'], [6.6, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [7.0, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.cindy?.bagian?.hp) {
          tokoh.cindy.bagian.hp.visible = true;
          const msgs = t >= 2.85 ? [{ dari: 'kanan', teks: ['Capek, tapi ngobrol gini', 'lumayan ngurangin', 'capeknya.'], jam: '22:31 ✓✓' }] : [];
          tokoh.cindy.bagian.layarHP?.atur('Feil', 'online', msgs, { jamBar: '22:31' });
        }
      },
      dialog: [
        { siapa: 'cindy', suara: 'c05_capek', jeda: 2.3, teks: 'Capek, tapi ngobrol gini lumayan ngurangin capeknya.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.58 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.75, volume: 0.48 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.80, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.20,
    },

    // SHOT 20 — Jangan buru-buru tidur (kamarFeil, kamarMalam)
    {
      nama: 'Jangan buru-buru tidur',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      dur: 6.8,
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'diam', sudut: -12, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'feil', masuk: [1.1, 2.0], keluar: [4.9, 5.7], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 4, 1.0),
          miring: urut(t, [[0, 0], [5.2, 6]]),
          ketikHP: t > 1.3 && t < 2.3,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'tenang'], [1.5, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [5.0, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Capek, tapi ngobrol gini', 'lumayan ngurangin', 'capeknya.'], jam: '22:31' }];
          if (t >= 2.35) {
            msgs.push({ dari: 'kanan', teks: ['Kalau gitu jangan', 'buru-buru tidur.'], jam: '22:32 ✓✓' });
          }
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', msgs, { jamBar: '22:32' });
        }
      },
      dialog: [
        { siapa: 'feil', suara: 'f09_jangan_tidur', jeda: 2.2, teks: 'Kalau gitu jangan buru-buru tidur.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.58 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.30, volume: 0.50 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.30, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.20,
    },

    // SHOT 21 — Bawel (kamarCindy, kamarMalam — manja menggoda, BUKAN marah!)
    {
      nama: 'Bawel',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      dur: 5.8,
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 35 },
      dollyHP: { tokoh: 'cindy', masuk: [1.1, 2.0], keluar: [3.8, 4.6], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        cindy: {
          pos: POS_CINDY_KAMAR,
          arah: -34,
          duduk: 0.50,
          toleh: goyangToleh(t, 4, 5, 1.25),
          miring: urut(t, [[0, 6], [4.4, -7]]),
          alis: 1,
          lirik: -1,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'senang'], [2.0, 'tertawa'], [4.4, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'dada'], [4.2, 'depan']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.cindy?.bagian?.hp) {
          tokoh.cindy.bagian.hp.visible = true;
          const msgs = t >= 2.15 ? [{ dari: 'kanan', teks: ['Bawel.'], jam: '22:32 ✓✓' }] : [];
          tokoh.cindy.bagian.layarHP?.atur('Feil', 'online', msgs, { jamBar: '22:32' });
        }
      },
      dialog: [
        { siapa: 'cindy', suara: 'c06_bawel', jeda: 2.1, teks: 'Bawel.' },
      ],
      efek: [
        { file: 'sfx_kirim_chat.mp3', pada: 2.10, volume: 0.60 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.15 },
      ],
      sisa: 0.30,
    },

    // SHOT 22 — Nyaman (montage narator, BEDA KAMAR via bagian: kamarFeil -> hard cut kamarCindy!)
    {
      nama: 'Nyaman',
      dur: 8.6,
      bagian: [
        {
          sampai: 4.3,
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'orbitKiri', sudut: -12, tinggi: 0.05, fov: 36 },
          tokoh: (lt) => ({
            feil: {
              pos: POS_FEIL_KAMAR,
              arah: 32,
              duduk: 0.50,
              toleh: goyangToleh(lt, -2, 6, 1.1),
              fokusHP: true,
              ekspresi: ganti(lt, [[0, 'tertawa'], [2.4, 'senang']]),
              tanganKanan: 'pegang',
              tanganKiri: 'dada',
            },
          }),
          gerak: (lt, { dunia, tokoh }) => {
            resetHP(tokoh, dunia);
            if (tokoh.feil?.bagian?.hp) {
              tokoh.feil.bagian.hp.visible = true;
              tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', [
                { dari: 'kanan', teks: ['Kalau gitu jangan', 'buru-buru tidur.'], jam: '22:32 ✓✓' },
                { dari: 'kiri', teks: ['Bawel.'], jam: '22:32' },
              ], { jamBar: '22:33' });
            }
          },
        },
        {
          dunia: 'kamarCindy',
          cahaya: 'kamarMalam',
          kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'maju', sudut: 12, tinggi: 0.05, fov: 36 },
          tokoh: (lt) => ({
            cindy: {
              pos: POS_CINDY_KAMAR,
              arah: -34,
              duduk: 0.50,
              toleh: goyangToleh(lt, 2, 5, 1.0),
              fokusHP: true,
              ekspresi: ganti(lt, [[0, 'senang'], [2.6, 'tenang']]),
              tanganKanan: 'pegang',
              tanganKiri: 'depan',
            },
          }),
          gerak: (lt, { dunia, tokoh }) => {
            resetHP(tokoh, dunia);
            if (tokoh.cindy?.bagian?.hp) {
              tokoh.cindy.bagian.hp.visible = true;
              tokoh.cindy.bagian.layarHP?.atur('Feil', 'online', [
                { dari: 'kiri', teks: ['Kalau gitu jangan', 'buru-buru tidur.'], jam: '22:32' },
                { dari: 'kanan', teks: ['Bawel.'], jam: '22:32 ✓✓' },
              ], { jamBar: '22:33' });
            }
          },
        },
      ],
      dialog: [
        { siapa: 'narator', suara: 'n04_makin_nyaman', jeda: 0.55, teks: 'Hari demi hari, obrolan yang awalnya canggung mulai terasa semakin nyaman.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.58 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
      ],
      sisa: 0.40,
    },

    // ==================== ADEGAN 1.5 — RESMI MENJADI PASANGAN (TETAP BEDA RUANGAN) ====================

    // SHOT 23 — Mengumpulkan keberanian (kamarFeil, kamarMalam)
    {
      nama: 'Mengumpulkan keberanian',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      dur: 9.6,
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'diam', sudut: -12, tinggi: 0.05, fov: 35 },
      dollyHP: { tokoh: 'feil', masuk: [1.5, 2.5], keluar: [7.6, 8.5], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 4, 0.9),
          napasDalam: t < 1.5,
          tahanNapas: t > 7.8,
          gugup: t < 2.4,
          ketikHP: t > 1.2 && t < 3.0,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'penasaran'], [2.4, 'malu']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [7.8, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          const msgs = t >= 3.0 ? [{ dari: 'kanan', teks: ['Cin, kita udah ngobrol', 'sejauh ini. Aku nggak mau', 'nganggep ini cuma', 'perkenalan biasa.'], jam: '22:08 ✓✓' }] : [];
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', msgs, { jamBar: '22:08' });
        }
      },
      dialog: [
        { siapa: 'feil', suara: 'f10_keberanian', jeda: 2.3, teks: 'Cin, kita udah ngobrol sejauh ini. Aku nggak mau nganggep ini cuma perkenalan biasa.' },
      ],
      efek: [
        { file: 'sfx_ketik_hp.mp3', pada: 1.15, volume: 0.52 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.95, volume: 0.64 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
      ],
      sisa: 0.50,
    },

    // SHOT 24 — Maunya apa (kamarCindy, kamarMalam)
    {
      nama: 'Maunya apa',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      dur: 7.4,
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 35 },
      dollyHP: { tokoh: 'cindy', masuk: [1.3, 2.2], keluar: [5.4, 6.2], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        cindy: {
          pos: POS_CINDY_KAMAR,
          arah: -34,
          duduk: 0.50,
          toleh: goyangToleh(t, 2, 5, 1.1),
          miring: urut(t, [[0, 0], [5.8, -7]]),
          tahanNapas: t < 1.2,
          alis: t > 5.6 ? 1 : 0,
          ketikHP: t > 1.8 && t < 2.7,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'kaget'], [1.8, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [5.8, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.cindy?.bagian?.hp) {
          tokoh.cindy.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Cin, kita udah ngobrol', 'sejauh ini...'], jam: '22:08' }];
          if (t >= 2.75) {
            msgs.push({ dari: 'kanan', teks: ['Terus kamu', 'maunya apa?'], jam: '22:09 ✓✓' });
          }
          tokoh.cindy.bagian.layarHP?.atur('Feil', 'online', msgs, { jamBar: '22:09' });
        }
      },
      dialog: [
        { siapa: 'cindy', suara: 'c07_maunya_apa', jeda: 2.6, teks: 'Terus kamu maunya apa?' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.62 },
        { file: 'sfx_ketik_hp.mp3', pada: 1.75, volume: 0.50 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.70, volume: 0.62 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
      ],
      sisa: 0.40,
    },

    // SHOT 25 — Pertanyaan itu (kamarFeil, kamarMalam — jeda menunggu jawaban!)
    {
      nama: 'Pertanyaan itu',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      dur: 9.4,
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'mundur', sudut: -10, tinggi: 0.05, fov: 35 },
      dollyHP: { tokoh: 'feil', masuk: [1.2, 2.1], keluar: [7.0, 7.9], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 3, 0.8),
          tahanNapas: t > 6.8,
          ketikHP: t > 1.3 && t < 2.5,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'malu'], [6.8, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'dada'], [7.4, 'depan']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          const msgs = t >= 2.55 ? [{ dari: 'kanan', teks: ['Aku mau kita jalanin', 'ini serius. Kamu mau', 'jadi pacarku?'], jam: '22:10 ✓✓' }] : [];
          tokoh.feil.bagian.layarHP?.atur('Cindy', 'online', msgs, { jamBar: '22:10' });
        }
      },
      dialog: [
        { siapa: 'feil', suara: 'f11_pacarku', jeda: 2.3, teks: 'Aku mau kita jalanin ini serius. Kamu mau jadi pacarku?' },
      ],
      efek: [
        { file: 'sfx_ketik_hp.mp3', pada: 1.25, volume: 0.50 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.50, volume: 0.64 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
      ],
      sisa: 0.80,
    },

    // SHOT 26 — Jawaban Cindy (kamarCindy, kamarMalam — header berubah Feil ❤️!)
    {
      nama: 'Jawaban Cindy',
      dunia: 'kamarCindy',
      cahaya: 'kamarMalam',
      dur: 8.2,
      kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 35 },
      dollyHP: { tokoh: 'cindy', masuk: [1.3, 2.2], keluar: [6.2, 7.0], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        cindy: {
          pos: POS_CINDY_KAMAR,
          arah: -34,
          duduk: 0.50,
          toleh: goyangToleh(t, 2, 5, 1.05),
          angguk: urut(t, [[0, 6], [1.1, 14], [1.6, 6], [6.6, 10]]),
          ketikHP: t > 1.8 && t < 2.7,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'kaget'], [1.2, 'malu'], [5.8, 'senang']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'depan'], [6.4, 'dada']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.cindy?.bagian?.hp) {
          tokoh.cindy.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Kamu mau jadi', 'pacarku?'], jam: '22:10' }];
          if (t >= 2.75) {
            msgs.push({ dari: 'kanan', teks: ['Mau. Tapi jangan', 'setengah-setengah, ya.'], jam: '22:11 ✓✓' });
          }
          tokoh.cindy.bagian.layarHP?.atur(t >= 2.5 ? 'Feil ❤️' : 'Feil', 'online', msgs, { jamBar: '22:11' });
        }
      },
      dialog: [
        { siapa: 'cindy', suara: 'c08_mau_serius', jeda: 2.5, teks: 'Mau. Tapi jangan setengah-setengah, ya.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.62 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.70, volume: 0.64 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
      ],
      sisa: 0.40,
    },

    // SHOT 27 — Lega (kamarFeil, kamarMalam — header Cindy ❤️ + Narator "Mereka pun resmi menjadi pasangan.")
    {
      nama: 'Lega',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      dur: 9.2,
      kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'orbitKiri', sudut: -18, tinggi: 0.05, fov: 36 },
      dollyHP: { tokoh: 'feil', masuk: [1.1, 2.0], keluar: [4.6, 5.5], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          pos: POS_FEIL_KAMAR,
          arah: 32,
          duduk: 0.50,
          toleh: goyangToleh(t, -2, 6, 1.15),
          napasDalam: t > 4.8 && t < 6.4,
          fokusHP: true,
          ekspresi: ganti(t, [[0, 'kaget'], [1.0, 'senang'], [5.2, 'tertawa']]),
          tanganKanan: 'pegang',
          tanganKiri: urut(t, [[0, 'dada'], [5.6, 'depan']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          const msgs = [{ dari: 'kiri', teks: ['Mau. Tapi jangan', 'setengah-setengah, ya.'], jam: '22:11' }];
          if (t >= 2.35) {
            msgs.push({ dari: 'kanan', teks: ['Nggak. Aku serius.'], jam: '22:11 ✓✓' });
          }
          tokoh.feil.bagian.layarHP?.atur('Cindy ❤️', 'online', msgs, { jamBar: '22:11' });
        }
      },
      gelap: keluarPeta,
      dialog: [
        { siapa: 'feil', suara: 'f12_aku_serius', jeda: 2.2, teks: 'Nggak. Aku serius.' },
        { siapa: 'narator', suara: 'n05_resmi_pasangan', jeda: 0.85, teks: 'Mereka pun resmi menjadi pasangan.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.60 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.30, volume: 0.62 },
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.14 },
      ],
      sisa: 0.50,
    },

    // ==================== ADEGAN 1.6 — AWAL YANG BELUM FEIL PAHAMI ====================

    // SHOT 28 — Pagi setelah jadian (beda kamar via bagian: kamarFeil pagi -> kamarCindy pagi + dollyHP Feil ❤️!)
    {
      nama: 'Pagi setelah jadian',
      dur: 5.2,
      bagian: [
        {
          sampai: 2.2,
          dunia: 'kamarFeil',
          cahaya: 'kamarPagi',
          kamera: { fokus: ['feil'], bidang: 'dada', gerak: 'maju', sudut: -12, tinggi: 0.05, fov: 36 },
          tokoh: (lt) => ({
            feil: {
              pos: POS_FEIL_KAMAR,
              arah: 32,
              duduk: 0.50,
              toleh: goyangToleh(lt, -2, 5, 1.0),
              ketikHP: lt > 0.6 && lt < 1.6,
              fokusHP: true,
              ekspresi: 'senang',
              tanganKanan: 'pegang',
              tanganKiri: 'depan',
            },
          }),
          gerak: (lt, { dunia, tokoh }) => {
            resetHP(tokoh, dunia);
            if (tokoh.feil?.bagian?.hp) {
              tokoh.feil.bagian.hp.visible = true;
              tokoh.feil.bagian.layarHP?.atur('Cindy ❤️', 'online', [
                { dari: 'kanan', teks: ['Nggak. Aku serius.'], jam: '22:11 ✓✓' },
              ], { jamBar: '07:05' });
            }
          },
        },
        {
          dunia: 'kamarCindy',
          cahaya: 'kamarPagi',
          kamera: { fokus: ['cindy'], bidang: 'dada', gerak: 'diam', sudut: 12, tinggi: 0.05, fov: 36 },
          dollyHP: { tokoh: 'cindy', masuk: [1.0, 2.0], jarak: 0.255, fov: 30 },
          tokoh: (lt) => ({
            cindy: {
              pos: POS_CINDY_KAMAR,
              arah: -34,
              duduk: 0.50,
              toleh: goyangToleh(lt, 2, 5, 1.0),
              ketikHP: lt > 0.4 && lt < 1.2,
              fokusHP: true,
              ekspresi: ganti(lt, [[0, 'senang'], [1.8, 'tenang']]),
              tanganKanan: 'pegang',
              tanganKiri: 'depan',
            },
          }),
          gerak: (lt, { dunia, tokoh }) => {
            resetHP(tokoh, dunia);
            if (tokoh.cindy?.bagian?.hp) {
              tokoh.cindy.bagian.hp.visible = true;
              tokoh.cindy.bagian.layarHP?.atur('Feil ❤️', 'online', [
                { dari: 'kiri', teks: ['Nggak. Aku serius.'], jam: '22:11' },
              ], { jamBar: '07:05' });
            }
          },
        },
      ],
      gelap: transisiPeta,
      dialog: [],
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.10 },
      ],
    },

    // SHOT 29 — Jalan sore yang bahagia (tamanKota, sore — berjalan -> berhenti cek HP -> dollyHP -> senyum!)
    {
      nama: 'Jalan sore yang bahagia',
      dunia: 'tamanKota',
      cahaya: 'sore',
      dur: 10.0,
      kamera: { fokus: ['feil'], bidang: 'lebar', gerak: 'turunDekat', sudut: 24, tinggi: 0.08, fov: 40, ikut: true },
      dollyHP: { tokoh: 'feil', masuk: [5.4, 6.4], keluar: [8.0, 8.9], jarak: 0.255, fov: 30 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.0, 4.8, [-1.45, 0, 0.72], [0.08, 0, 0.58], 18),
          toleh: goyangToleh(t, 0, 6, 1.1),
          alis: t > 5.0 && t < 6.0 ? 1 : 0,
          ketikHP: t > 7.2 && t < 8.8,
          fokusHP: t >= 4.8,
          ekspresi: ganti(t, [[0, 'senang'], [5.4, 'tertawa'], [8.4, 'senang']]),
          tanganKanan: urut(t, [[0, 'turun'], [4.75, 'pegang'], [9.1, 'dada']]),
          tanganKiri: urut(t, [[0, 'turun'], [4.9, 'depan']]),
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = t >= 4.8;
          tokoh.feil.bagian.layarHP?.atur('Cindy ❤️', 'online', [
            { dari: 'kiri', teks: ['Mau. Tapi jangan', 'setengah-setengah, ya.'], jam: '22:11' },
          ], { jamBar: '17:24' });
        }
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n06_arti_cindy', jeda: 0.80, teks: 'Saat itu, Feil belum tahu seberapa besar arti Cindy dalam hidupnya.' },
      ],
      efek: [
        { file: 'sfx_taman_senja.mp3', pada: 0.0, volume: 0.22 },
        { file: 'sfx_notif_chat.mp3', pada: 5.0, volume: 0.62 },
        { file: 'sfx_ketik_hp.mp3', pada: 7.2, volume: 0.50 },
        { file: 'sfx_kirim_chat.mp3', pada: 9.2, volume: 0.60 },
      ],
      sisa: 0.35,
    },

    // SHOT 30 — Senja berganti malam (tamanKota, malam, dur 3.2, tanpa dialog — hening hidup)
    {
      nama: 'Senja berganti malam',
      dunia: 'tamanKota',
      cahaya: 'malam',
      dur: 3.2,
      kamera: { fokus: ['feil'], bidang: 'badan', gerak: 'diam', sudut: 18, tinggi: 0.07, fov: 40 },
      tokoh: (t) => ({
        feil: {
          pos: [0.0, 0, -1.39],
          arah: 8,
          duduk: 0.49,
          toleh: goyangToleh(t, -4, 5, 0.8),
          angguk: urut(t, [[0, 6], [1.6, 10]]),
          napasDalam: true,
          ekspresi: ganti(t, [[0, 'senang'], [1.5, 'tenang']]),
          tanganKanan: urut(t, [[0, 'pegang'], [1.6, 'turun']]),
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          tokoh.feil.bagian.layarHP?.atur('', '', [], { redup: true, jamLayar: '20:42' });
        }
      },
      dialog: [],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.20 },
      ],
      sisa: 0.20,
    },

    // SHOT 31 — Foreshadowing penutup (tamanKota, malam — dolly-out lambat + fade akhir panjang!)
    {
      nama: 'Foreshadowing penutup',
      dunia: 'tamanKota',
      cahaya: 'malam',
      kamera: { fokus: ['feil'], bidang: 'badan', gerak: 'mundur', sudut: -16, tinggi: 0.08, fov: 42 },
      tokoh: (t) => ({
        feil: {
          pos: [0.0, 0, -1.39],
          arah: 8,
          duduk: 0.49,
          toleh: goyangToleh(t, 2, 5, 0.7),
          angguk: urut(t, [[0, 12], [2.4, 2], [6.8, -2]]),
          napasDalam: t > 1.2 && t < 3.6,
          ekspresi: ganti(t, [[0, 'tenang'], [3.8, 'terharu'], [9.2, 'tenang']]),
          tanganKanan: urut(t, [[0, 'depan'], [4.0, 'dada'], [8.8, 'depan']]),
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        resetHP(tokoh, dunia);
        if (tokoh.feil?.bagian?.hp) {
          tokoh.feil.bagian.hp.visible = true;
          tokoh.feil.bagian.layarHP?.atur('', '', [], { redup: true, jamLayar: '20:45' });
        }
      },
      gelap: transisiAkhir,
      dialog: [
        { siapa: 'narator', suara: 'n07_foreshadowing', jeda: 0.45, teks: 'Ia juga belum tahu perjalanan ini akan membawa mereka melewati kebahagiaan, pertengkaran, perpisahan, dan kenangan yang sulit dilupakan.' },
      ],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.0, volume: 0.22 },
      ],
      sisa: 1.40,
    },
  ],
};
