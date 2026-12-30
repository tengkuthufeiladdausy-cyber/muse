// CERITA PROYEK 8 — SERIAL KISAH PERJALANAN HIDUP: PART 05
// "JARAK YANG BELUM TERASA & KEPUTUSAN TENGAH MALAM"
// ATURAN KETAT LDR: Feil, Cindy, dan Kak Vero TIDAK PERNAH berada di satu dunia 3D bersamaan — semua percakapan melalui Video Call, Telepon, atau Chat (Split-Screen)!
// Tokoh baru: Kak Vero (vero — kakak Cindy, pendengar & pemberi nasihat hangat untuk Feil)
// Dunia baru: tokoRetailManado, kotaManado (Boulevard Manado & Pulau Manado Tua), kabinPesawat, kamarVero
import { halus, jalanKe } from './mesin/gerak.js';

const masukPeta = (t) => 1 - halus(t, 0, 0.35);
const keluarPeta = (t, dur = 4) => halus(t, Math.max(0, dur - 0.35), dur);
const transisiPeta = (t, dur = 4) => Math.max(masukPeta(t), keluarPeta(t, dur));
const transisiAkhir = (t, dur = 6) => Math.max(masukPeta(t), halus(t, Math.max(0, dur - 0.95), dur));
const goyangToleh = (t, pusat = 0, amp = 7, kec = 1.15) => pusat + Math.sin(t * kec) * amp;

const aturAlat = (tokoh, { hpFeil = false, hpCindy = false, hpVero = false } = {}) => {
  if (tokoh.feil?.bagian?.hp) tokoh.feil.bagian.hp.visible = hpFeil;
  if (tokoh.cindy?.bagian?.hp) tokoh.cindy.bagian.hp.visible = hpCindy;
  if (tokoh.vero?.bagian?.hp) tokoh.vero.bagian.hp.visible = hpVero;
  if (tokoh.feil?.bagian?.kopi) tokoh.feil.bagian.kopi.visible = false;
  if (tokoh.cindy?.bagian?.kopi) tokoh.cindy.bagian.kopi.visible = false;
  if (tokoh.cindy?.bagian?.tasBelanja) tokoh.cindy.bagian.tasBelanja.visible = false;
};

// Pembantu sembunyikan pohon Natal di kamarCindyManado (Natal sudah lewat di Part 05!)
const tanpaNatal = (dunia) => {
  if (dunia?.pohonNatal) dunia.pohonNatal.visible = false;
};

// Pembantu atur pembeli di tokoRetailManado (siang ramai, malam lembur sepi!)
const aturToko = (dunia, ramai) => {
  if (dunia?.warga) dunia.warga.forEach((w) => { w.tokoh.akar.visible = ramai; });
};

// Cari dialog aktif berdasarkan nama file suara (untuk ekspresi & gestur bertengkar super aktif baris demi baris!)
const cekBaris = (dlg, t, prefix) => {
  const d = dlg.find((e) => e.file === prefix || e.suara === prefix);
  return d ? (t >= d.mulai - 0.08 && t <= d.akhir + 0.15) : false;
};
const aktifSiapa = (dlg, t) => dlg.find((e) => t >= e.mulai - 0.05 && t <= e.akhir + 0.08);

// Posisi duduk standar anti-tembus yang sudah terverifikasi
const POS_FEIL_KASUR = [-2.25, 0, -0.95];
const POS_CINDY_MDC = [-0.10, 0, -0.95];
const POS_FEIL_MEJA = [2.05, 0, -1.04];
const POS_VERO_SOFA = [0.0, 0, -0.88];
const POS_FEIL_PESAWAT = [-0.52, 0, -0.34];

const DUDUK_FEIL_KASUR = { pos: POS_FEIL_KASUR, duduk: 0.57, selonjor: true };
const DUDUK_CINDY_MDC = { pos: POS_CINDY_MDC, duduk: 0.53, selonjor: true };
const DUDUK_FEIL_MEJA = { pos: POS_FEIL_MEJA, duduk: 0.46 };
const DUDUK_VERO_SOFA = { pos: POS_VERO_SOFA, duduk: 0.43 };
const DUDUK_FEIL_PESAWAT = { pos: POS_FEIL_PESAWAT, duduk: 0.45 };

export const CERITA = {
  judul: 'Part 05 — Jarak yang Belum Terasa & Keputusan Tengah Malam',
  asli: {
    aturan: 'Feil di Cibinong dan Cindy di Manado menjalani hubungan jarak jauh (LDR) sepenuhnya lewat telepon, video call, dan chat; kesibukan baru Cindy di toko retail perlahan memicu pertengkaran, blokir, dan penolakan, hingga Feil yang biasanya pendiam nekat terbang sendirian tengah malam ke Manado.',
    masalah: 'Komunikasi yang kian singkat, beda pandangan soal menabung masa depan, dan pertengkaran berulang membuat Cindy menolak melanjutkan hubungan, meninggalkan Feil terpukul sampai ia memutuskan datang langsung ke Manado.',
    inti: 'Keberanian terbesar sering lahir bukan dari kebiasaan, melainkan dari tekad mempertahankan seseorang yang sangat berarti.',
    dariPengalaman: 'Hangat akrab di awal LDR, perlahan dingin dan memanas saat pertengkaran, teduh ketika curhat ke Kak Vero, lalu tegang penuh tekad saat penerbangan tengah malam hingga fajar pertama di Manado.',
  },
  musik: { file: 'bgm_part05.mp3', volume: 0.16 },
  warnaTeks: {
    narator: '#ffffff',
    feil: '#d6ecff',
    cindy: '#ffe0e8',
    vero: '#e9d8ff',
  },

  shot: [
    // ==================== BABAK 1: AWAL LDR — MASIH HANGAT & VIDEO CALL TIAP MALAM ====================

    // SHOT 1: Pembuka LDR Split-Screen (Feil di Cibinong & Cindy di Manado)
    {
      nama: 'Pembuka LDR Cibinong - Manado',
      split: {
        mode: 'ldr',
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 18, gerak: 'maju', tinggi: 0.06, fov: 36 },
          tokoh: (t) => ({
            feil: { ...DUDUK_FEIL_KASUR, arah: 22, toleh: goyangToleh(t, -2, 6, 1.0), ekspresi: t < 7 ? 'senang' : 'tenang', tanganKanan: 'pegang', tanganKiri: 'turun' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'maju', tinggi: 0.06, fov: 36 },
          tokoh: (t) => ({
            cindy: { ...DUDUK_CINDY_MDC, arah: -18, toleh: goyangToleh(t, 2, 6, 1.1), ekspresi: t < 8 ? 'senang' : 'malu', tanganKanan: 'pegang', tanganKiri: 'turun' },
          }),
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      gelap: masukPeta,
      dialog: [
        { siapa: 'narator', suara: 'n01_ldr_awal', jeda: 0.35, teks: 'Setelah Cindy kembali ke Manado, Feil dan Cindy harus kembali menjalani hubungan jarak jauh. Meskipun terpisah kota, pada awalnya keduanya masih berusaha menjaga hubungan seperti saat masih bersama di Cibinong.' },
      ],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.2, volume: 0.24 },
        { file: 'sfx_notif_chat.mp3', pada: 5.5, volume: 0.40 },
      ],
    },

    // SHOT 2: Hampir setiap malam VC & telepon sampai tertidur
    {
      nama: 'Video Call Tiap Malam',
      split: {
        mode: 'vc',
        durasiAwal: 2415,
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 16, gerak: 'diam', tinggi: 0.05, fov: 36 },
          tokoh: (t) => ({
            feil: { ...DUDUK_FEIL_KASUR, arah: 20, toleh: goyangToleh(t, 0, 5, 0.9), ekspresi: t < 5.5 ? 'senang' : 'lelah', tanganKanan: 'pegang', tanganKiri: t > 6 ? 'dagu' : 'turun' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -14, gerak: 'diam', tinggi: 0.05, fov: 36 },
          tokoh: (t) => ({
            cindy: { ...DUDUK_CINDY_MDC, arah: -16, toleh: goyangToleh(t, 0, 5, 0.95), ekspresi: t < 5.5 ? 'senang' : 'lelah', tanganKanan: 'pegang', tanganKiri: t > 6 ? 'dada' : 'turun' },
          }),
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      dialog: [
        { siapa: 'narator', suara: 'n02_tiap_malam', jeda: 0.3, teks: 'Hampir setiap malam mereka menghabiskan waktu lewat telepon dan video call. Bahkan, tidak jarang keduanya tertidur dengan panggilan yang masih tersambung.' },
      ],
      efek: [
        { file: 'sfx_panggilan_vc.mp3', pada: 0.15, volume: 0.42 },
      ],
    },

    // SHOT 3: Dialog Video Call Manis ("Kamu belum tidur? / Belum ngantuk. Temenin aku dulu.")
    {
      nama: 'Dialog VC Malam Hangat',
      split: {
        mode: 'vc',
        durasiAwal: 2430,
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 18, gerak: 'maju', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            feil: {
              ...DUDUK_FEIL_KASUR,
              arah: 20,
              toleh: goyangToleh(t, 0, 6, 1.3),
              ekspresi: cekBaris(dlg, t, 'f02_sini') ? 'tertawa' : cekBaris(dlg, t, 'f01_belum') ? 'penasaran' : 'senang',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'f02_sini') ? 'depan' : 'turun',
            },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'maju', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            cindy: {
              ...DUDUK_CINDY_MDC,
              arah: -18,
              toleh: goyangToleh(t, 0, 6, 1.25),
              ekspresi: cekBaris(dlg, t, 'c01_belumtidur') ? 'penasaran' : cekBaris(dlg, t, 'c02_temenin') ? 'malu' : 'senang',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'c02_temenin') ? 'dagu' : 'turun',
            },
          }),
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      dialog: [
        { siapa: 'cindy', suara: 'c01_belumtidur', jeda: 0.30, teks: 'Kamu belum tidur?' },
        { siapa: 'feil', suara: 'f01_belum', jeda: 0.25, teks: 'Belum. Kamu sendiri kenapa belum tidur?' },
        { siapa: 'cindy', suara: 'c02_temenin', jeda: 0.25, teks: 'Belum ngantuk. Temenin aku dulu.' },
        { siapa: 'feil', suara: 'f02_sini', jeda: 0.25, teks: 'Ya udah, sini. Mau cerita apa hari ini?' },
      ],
    },

    // ==================== BABAK 2: CINDY INGIN KERJA LAGI DI TOKO RETAIL MANADO ====================

    // SHOT 4: Establishing Kota Manado (Boulevard Manado!) — Narasi Cindy ingin kerja lagi
    {
      nama: 'Kota Manado & Niat Kerja',
      dunia: 'kotaManado',
      cahaya: 'siang',
      kamera: { dari: [0.35, 1.72, 5.20], lihat: [0.0, 1.30, -4.50], dariAkhir: [-0.25, 1.66, 4.35], lihatAkhir: [0.15, 1.28, -4.80], fov: 46 },
      tokoh: (t) => ({
        cindy: { pos: [0.35, 0, 1.35], arah: 14, toleh: goyangToleh(t, -6, 9, 1.0), ekspresi: t < 5 ? 'tenang' : 'penasaran', tanganKanan: 'pegang', tanganKiri: t > 5 ? 'dagu' : 'turun' },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n03_kerja_lagi', jeda: 0.35, teks: 'Hari-hari mereka masih dipenuhi percakapan sederhana seperti itu. Sampai suatu ketika, Cindy mulai membicarakan keinginannya untuk kembali bekerja.' },
      ],
      efek: [
        { file: 'sfx_kota_sore.mp3', pada: 0.2, volume: 0.28 },
      ],
    },

    // SHOT 5: Dialog Telepon / VC — Cindy izin bekerja lagi, Feil mendukung
    {
      nama: 'Dialog Izin Bekerja Lagi',
      split: {
        mode: 'vc',
        durasiAwal: 615,
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 16, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            feil: {
              ...DUDUK_FEIL_KASUR,
              arah: 18,
              toleh: goyangToleh(t, 0, 6, 1.2),
              ekspresi: cekBaris(dlg, t, 'f03_kerjadimana') ? 'kaget' : cekBaris(dlg, t, 'f04_yakin') ? 'penasaran' : cekBaris(dlg, t, 'f05_gaklarang') ? 'senang' : 'tenang',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'f03_kerjadimana') || cekBaris(dlg, t, 'f05_gaklarang') ? 'depan' : 'turun',
            },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            cindy: {
              ...DUDUK_CINDY_MDC,
              arah: -16,
              toleh: goyangToleh(t, 0, 6, 1.25),
              ekspresi: cekBaris(dlg, t, 'c03_bolehkerja') ? 'penasaran' : cekBaris(dlg, t, 'c04_bantuortu') ? 'tenang' : cekBaris(dlg, t, 'c05_kesibukan') ? 'senang' : 'tenang',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'c04_bantuortu') ? 'dada' : 'turun',
            },
          }),
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'cindy', suara: 'c03_bolehkerja', jeda: 0.30, teks: 'Feil, aku boleh kerja lagi nggak?' },
        { siapa: 'feil', suara: 'f03_kerjadimana', jeda: 0.25, teks: 'Kerja? Emangnya kamu mau kerja di mana?' },
        { siapa: 'cindy', suara: 'c04_bantuortu', jeda: 0.25, teks: 'Aku pengin bantu orang tua. Nggak enak juga kalau terus-terusan di rumah.' },
        { siapa: 'feil', suara: 'f04_yakin', jeda: 0.25, teks: 'Memang kamu udah yakin mau kerja lagi?' },
        { siapa: 'cindy', suara: 'c05_kesibukan', jeda: 0.25, teks: 'Iya. Aku juga pengin punya kesibukan.' },
        { siapa: 'feil', suara: 'f05_gaklarang', jeda: 0.25, teks: 'Ya udah, kalau memang itu yang kamu mau, aku nggak larang. Yang penting kamu nyaman sama pekerjaannya.' },
      ],
    },

    // SHOT 6: DUNIA BARU tokoRetailManado (Siang ramai!) — Cindy mulai bekerja di toko retail
    {
      nama: 'Cindy Kerja di Toko Retail Manado',
      dunia: 'tokoRetailManado',
      cahaya: 'dalam',
      kamera: { fokus: ['cindy'], bidang: 'badan', sudut: -16, gerak: 'maju', tinggi: 0.06, fov: 40, ikut: true },
      tokoh: (t) => ({
        cindy: {
          ...jalanKe(t, 0.5, 4.5, [0.95, 0, -1.65], [0.25, 0, -0.45]),
          arah: t < 4.6 ? -24 : 10,
          toleh: goyangToleh(t, 0, 8, 1.15),
          ekspresi: t < 9 ? 'senang' : 'tenang',
          tanganKanan: t > 6 ? 'pegang' : 'depan',
          tanganKiri: t > 10 ? 'pinggang' : 'turun',
        },
      }),
      gerak: (t, { dunia, tokoh }) => { aturToko(dunia, true); aturAlat(tokoh, { hpCindy: t > 6 }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n04_toko_retail', jeda: 0.35, teks: 'Beberapa waktu kemudian, Cindy mulai bekerja di sebuah toko retail. Awalnya, Feil tidak terlalu mempermasalahkan kesibukan baru Cindy. Mereka masih berkomunikasi seperti biasanya, meskipun waktu luang Cindy mulai berkurang.' },
      ],
      efek: [
        { file: 'sfx_kafe_hangat.mp3', pada: 0.2, volume: 0.22 },
        { file: 'sfx_notif_chat.mp3', pada: 8.5, volume: 0.38 },
      ],
    },

    // SHOT 7: Feil mulai merasakan perubahan (kamarFeil malam)
    {
      nama: 'Feil Merasakan Perubahan',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { fokus: ['feil'], bidang: 'dada', sudut: 22, gerak: 'maju', tinggi: 0.06, fov: 36 },
      tokoh: (t) => ({
        feil: { ...DUDUK_FEIL_KASUR, arah: 24, toleh: goyangToleh(t, -6, 6, 1.0), ekspresi: t < 2.2 ? 'bingung' : 'sedih', tanganKanan: 'pegang', tanganKiri: 'dagu' },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n05_perubahan', jeda: 0.30, teks: 'Namun, perlahan-lahan Feil mulai merasakan perubahan.' },
      ],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.2, volume: 0.25 },
      ],
    },

    // SHOT 8: Chat Singkat Malam — Feil di kamar, Cindy lembur di toko retail (sepi malam!)
    {
      nama: 'Chat Singkat Lembur Toko',
      split: {
        mode: 'chat',
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong (Malam)',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 18, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            feil: {
              ...DUDUK_FEIL_KASUR,
              arah: 20,
              toleh: goyangToleh(t, 0, 5, 1.15),
              ekspresi: cekBaris(dlg, t, 'f06_lagiapa') ? 'penasaran' : cekBaris(dlg, t, 'f07_belumpul') ? 'bingung' : cekBaris(dlg, t, 'f08_janganlupa') ? 'sedih' : 'lelah',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'f07_belumpul') ? 'dagu' : 'turun',
            },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'tokoRetailManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Toko Retail (Malam)',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'diam', tinggi: 0.05, fov: 36 },
          tokoh: (t, dlg) => ({
            cindy: {
              pos: [0.35, 0, -0.55],
              arah: -12,
              toleh: goyangToleh(t, 4, 6, 1.1),
              ekspresi: cekBaris(dlg, t, 'c07_belumkerja') ? 'kesal' : cekBaris(dlg, t, 'c08_iya') ? 'lelah' : 'lelah',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'c07_belumkerja') ? 'pinggang' : 'turun',
            },
          }),
          gerak: (t, { dunia, tokoh }) => { aturToko(dunia, false); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      dialog: [
        { siapa: 'feil', suara: 'f06_lagiapa', jeda: 0.25, teks: 'Kamu lagi apa?' },
        { siapa: 'cindy', suara: 'c06_masihditoko', jeda: 0.30, teks: 'Masih di toko.' },
        { siapa: 'feil', suara: 'f07_belumpul', jeda: 0.25, teks: 'Belum pulang? Udah malam.' },
        { siapa: 'cindy', suara: 'c07_belumkerja', jeda: 0.30, teks: 'Belum. Masih ada kerjaan.' },
        { siapa: 'feil', suara: 'f08_janganlupa', jeda: 0.25, teks: 'Oh, ya udah. Jangan lupa makan.' },
        { siapa: 'cindy', suara: 'c08_iya', jeda: 0.30, teks: 'Iya.' },
      ],
      efek: [
        { file: 'sfx_kirim_chat.mp3', pada: 0.15, volume: 0.42 },
        { file: 'sfx_notif_chat.mp3', pada: 1.55, volume: 0.42 },
        { file: 'sfx_kirim_chat.mp3', pada: 3.15, volume: 0.42 },
        { file: 'sfx_notif_chat.mp3', pada: 5.75, volume: 0.42 },
        { file: 'sfx_kirim_chat.mp3', pada: 8.40, volume: 0.42 },
        { file: 'sfx_notif_chat.mp3', pada: 11.45, volume: 0.42 },
      ],
    },

    // SHOT 9: Narasi percakapan semakin singkat + Chat minta telepon ditolak lelah
    {
      nama: 'Percakapan Semakin Singkat',
      split: {
        mode: 'chat',
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 18, gerak: 'maju', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            feil: {
              ...DUDUK_FEIL_KASUR,
              arah: 20,
              toleh: goyangToleh(t, -2, 6, 1.1),
              ekspresi: cekBaris(dlg, t, 'f09_nantimalam') ? 'penasaran' : cekBaris(dlg, t, 'f10_istirahat') ? 'sedih' : 'lelah',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'f10_istirahat') ? 'dada' : 'turun',
            },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'maju', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            cindy: {
              ...DUDUK_CINDY_MDC,
              arah: -18,
              toleh: goyangToleh(t, 6, 6, 1.0),
              ekspresi: cekBaris(dlg, t, 'c09_lihatnanti') ? 'kesal' : 'lelah',
              tanganKanan: 'pegang',
              tanganKiri: 'turun',
            },
          }),
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      dialog: [
        { siapa: 'narator', suara: 'n06_semakin_singkat', jeda: 0.30, teks: 'Percakapan yang sebelumnya bisa berlangsung lama kini semakin singkat. Waktu untuk menelepon juga semakin sulit ditemukan.' },
        { siapa: 'feil', suara: 'f09_nantimalam', jeda: 0.30, teks: 'Nanti malam kita teleponan, ya?' },
        { siapa: 'cindy', suara: 'c09_lihatnanti', jeda: 0.30, teks: 'Lihat nanti. Aku capek kalau pulang kerja.' },
        { siapa: 'feil', suara: 'f10_istirahat', jeda: 0.30, teks: 'Ya udah, kalau capek istirahat aja.' },
      ],
      efek: [
        { file: 'sfx_kirim_chat.mp3', pada: 8.45, volume: 0.42 },
        { file: 'sfx_notif_chat.mp3', pada: 10.45, volume: 0.42 },
        { file: 'sfx_kirim_chat.mp3', pada: 14.15, volume: 0.42 },
      ],
    },

    // ==================== BABAK 3: PERHATIAN FEIL & BEDA PANDANGAN SOAL KEUANGAN ====================

    // SHOT 10: Feil tetap berusaha perhatian + memikirkan rencana masa depan (di meja kerja kamarFeil!)
    {
      nama: 'Feil Mengatur Rencana Masa Depan',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.30, 1.48, -1.45], lihat: [2.04, 1.08, -1.22], dariAkhir: [-0.10, 1.44, -1.35], lihatAkhir: [2.04, 1.06, -1.22], fov: 46 },
      tokoh: (t) => ({
        feil: {
          ...DUDUK_FEIL_MEJA,
          arah: -136,
          toleh: goyangToleh(t, -4, 7, 1.0),
          ekspresi: t < 13 ? 'tenang' : 'lelah',
          tanganKanan: t < 12 ? 'pegang' : 'dagu',
          tanganKiri: 'depan',
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: t < 12 }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n07_tetap_perhatian', jeda: 0.35, teks: 'Meskipun begitu, Feil tetap berusaha memberikan perhatian seperti sebelumnya. Kalau Cindy menginginkan sesuatu, Feil sebisa mungkin tetap berusaha membelikannya meskipun mereka sudah terpisah jarak.' },
        { siapa: 'narator', suara: 'n08_rencana_besar', jeda: 0.35, teks: 'Di sisi lain, Feil juga mulai memperhatikan pengeluaran. Ada rencana besar yang sedang dia persiapkan untuk masa depan mereka berdua.' },
      ],
      efek: [
        { file: 'sfx_ketik_hp.mp3', pada: 4.5, volume: 0.30 },
        { file: 'sfx_malam_tenang.mp3', pada: 14.0, volume: 0.22 },
      ],
    },

    // SHOT 11: Chat Cindy menginginkan sesuatu + narasi Feil menyisihkan uang
    {
      nama: 'Chat Keinginan Cindy & Tabungan',
      split: {
        mode: 'chat',
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 18, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            feil: {
              ...DUDUK_FEIL_KASUR,
              arah: 20,
              toleh: goyangToleh(t, 0, 6, 1.15),
              ekspresi: cekBaris(dlg, t, 'f11_apa') ? 'penasaran' : cekBaris(dlg, t, 'f12_usahain') ? 'bingung' : 'lelah',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'f12_usahain') ? 'dagu' : 'turun',
            },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            cindy: {
              ...DUDUK_CINDY_MDC,
              arah: -18,
              toleh: goyangToleh(t, 0, 6, 1.2),
              ekspresi: cekBaris(dlg, t, 'c10_pengin') || cekBaris(dlg, t, 'c11_ini') ? 'senang' : 'kesal',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'c11_ini') ? 'depan' : 'turun',
            },
          }),
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'cindy', suara: 'c10_pengin', jeda: 0.30, teks: 'Feil, aku pengin sesuatu.' },
        { siapa: 'feil', suara: 'f11_apa', jeda: 0.25, teks: 'Apa? Coba kasih tahu.' },
        { siapa: 'cindy', suara: 'c11_ini', jeda: 0.25, teks: 'Ini…' },
        { siapa: 'feil', suara: 'f12_usahain', jeda: 0.30, teks: 'Ya udah, nanti aku usahain, ya.' },
        { siapa: 'narator', suara: 'n09_menyisihkan', jeda: 0.35, teks: 'Feil sebenarnya masih ingin memenuhi keinginan Cindy. Namun, dia juga harus mulai menyisihkan uang untuk kehidupan yang sudah mereka rencanakan bersama.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.2, volume: 0.42 },
        { file: 'sfx_kirim_chat.mp3', pada: 2.95, volume: 0.42 },
        { file: 'sfx_notif_chat.mp3', pada: 5.10, volume: 0.42 },
        { file: 'sfx_kirim_chat.mp3', pada: 6.25, volume: 0.42 },
      ],
    },

    // SHOT 12: Cindy tidak memahami perubahan keuangan Feil (kamarCindyManado)
    {
      nama: 'Cindy Merasa Tidak Dipahami',
      dunia: 'kamarCindyManado',
      cahaya: 'kamarMalam',
      kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -20, gerak: 'maju', tinggi: 0.06, fov: 36 },
      tokoh: (t) => ({
        cindy: { ...DUDUK_CINDY_MDC, arah: -18, toleh: goyangToleh(t, -10, 6, 1.15), ekspresi: t < 3 ? 'kesal' : 'sinis', tanganKanan: 'pegang', tanganKiri: 'pinggang' },
      }),
      gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n10a_keuangan', jeda: 0.30, teks: 'Sayangnya, perubahan cara Feil mengatur keuangan tidak selalu bisa dipahami Cindy.' },
      ],
      efek: [
        { file: 'sfx_tegang_halus.mp3', pada: 0.3, volume: 0.24 },
      ],
    },

    // SHOT 13: Waktu berjalan — Cindy di toko retail / Feil di Cibinong masih berpikir positif
    {
      nama: 'Kesibukan Cindy & Pikiran Positif Feil',
      split: {
        mode: 'ldr',
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'sore',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 18, gerak: 'maju', tinggi: 0.06, fov: 36 },
          tokoh: (t) => ({
            feil: { ...DUDUK_FEIL_KASUR, arah: 20, toleh: goyangToleh(t, -4, 6, 1.0), ekspresi: t < 8 ? 'bingung' : 'tenang', tanganKanan: 'pegang', tanganKiri: t > 7 ? 'dagu' : 'turun' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'tokoRetailManado',
          cahaya: 'dalam',
          label: 'Cindy · Toko Retail Manado',
          kamera: { fokus: ['cindy'], bidang: 'badan', sudut: -14, gerak: 'kiri', tinggi: 0.05, fov: 40 },
          tokoh: (t) => ({
            cindy: { pos: [0.35, 0, -0.50], arah: -10, toleh: goyangToleh(t, 8, 8, 1.2), ekspresi: t < 7 ? 'lelah' : 'kesal', tanganKanan: 'pegang', tanganKiri: 'pinggang' },
          }),
          gerak: (t, { dunia, tokoh }) => { aturToko(dunia, true); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n10b_sibuk_positif', jeda: 0.30, teks: 'Waktu terus berjalan. Kesibukan Cindy semakin sering menjadi alasan sulitnya mereka berkomunikasi. Feil mulai merasa ada sesuatu yang berubah, tetapi dia masih berusaha berpikir positif.' },
      ],
    },

    // ==================== BABAK 4: PERTENGKARAN MEMANAS (EKSPRESI BERTENGKAR AKTIF!) ====================

    // SHOT 14: PERTENGKARAN 1 — Telepon/Chat panas ("Akhir-akhir ini kamu sibuk banget / Ya namanya juga kerja!")
    {
      nama: 'Pertengkaran 1 — Soal Kesibukan',
      split: {
        mode: 'telpon',
        durasiAwal: 412,
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 16, gerak: 'maju', tinggi: 0.05, fov: 34 },
          tokoh: (t, dlg) => {
            const f13 = cekBaris(dlg, t, 'f13_sibuk');
            const c12 = cekBaris(dlg, t, 'c12_namanyakerja');
            const f14 = cekBaris(dlg, t, 'f14_jarangngobrol');
            const c13 = cekBaris(dlg, t, 'c13_harusgimana');
            const f15 = cekBaris(dlg, t, 'f15_punyawaktu');
            const eksp = f15 ? 'marah' : c13 ? 'kesal' : f14 ? 'kesal' : c12 ? 'kaget' : f13 ? 'bingung' : 'sedih';
            return {
              feil: {
                ...DUDUK_FEIL_KASUR,
                arah: 18,
                toleh: (f15 || f14) ? Math.sin(t * 7.5) * 9 : goyangToleh(t, 0, 5, 1.4),
                ekspresi: eksp,
                tanganKanan: 'dagu',
                tanganKiri: f15 ? 'depan' : f14 ? 'dada' : c13 ? 'pinggang' : 'turun',
              },
            };
          },
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'maju', tinggi: 0.05, fov: 34 },
          tokoh: (t, dlg) => {
            const c12 = cekBaris(dlg, t, 'c12_namanyakerja');
            const f14 = cekBaris(dlg, t, 'f14_jarangngobrol');
            const c13 = cekBaris(dlg, t, 'c13_harusgimana');
            const f15 = cekBaris(dlg, t, 'f15_punyawaktu');
            const eksp = (c12 || c13) ? 'marah' : f15 ? 'sinis' : f14 ? 'kesal' : 'sinis';
            return {
              cindy: {
                ...DUDUK_CINDY_MDC,
                arah: -18,
                toleh: (c12 || c13) ? Math.sin(t * 8.5) * 11 : goyangToleh(t, -8, 5, 1.3),
                ekspresi: eksp,
                tanganKanan: 'dagu',
                tanganKiri: c13 ? 'depan' : c12 ? 'pinggang' : 'pinggang',
              },
            };
          },
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      dialog: [
        { siapa: 'feil', suara: 'f13_sibuk', jeda: 0.25, teks: 'Akhir-akhir ini kamu sibuk banget, ya?' },
        { siapa: 'cindy', suara: 'c12_namanyakerja', jeda: 0.22, teks: 'Ya namanya juga kerja.' },
        { siapa: 'feil', suara: 'f14_jarangngobrol', jeda: 0.22, teks: 'Aku ngerti kamu kerja. Cuma sekarang kita jadi jarang ngobrol.' },
        { siapa: 'cindy', suara: 'c13_harusgimana', jeda: 0.20, teks: 'Terus aku harus gimana? Aku juga punya kerjaan.' },
        { siapa: 'feil', suara: 'f15_punyawaktu', jeda: 0.22, teks: 'Aku nggak nyuruh kamu berhenti kerja. Aku cuma pengin kita tetap punya waktu buat satu sama lain.' },
      ],
      efek: [
        { file: 'sfx_tegang_halus.mp3', pada: 2.8, volume: 0.32 },
      ],
    },

    // SHOT 15: Narasi pulang larut malam & pesan dibalas terlambat (Split LDR: Feil menunggu di Cibinong, Cindy di jalan malam Manado!)
    {
      nama: 'Pulang Larut Malam di Manado',
      split: {
        mode: 'ldr',
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Menunggu Balasan',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 20, gerak: 'diam', tinggi: 0.06, fov: 36 },
          tokoh: (t) => ({
            feil: { ...DUDUK_FEIL_KASUR, arah: 20, toleh: goyangToleh(t, -6, 6, 1.0), ekspresi: t < 6 ? 'bingung' : 'kesal', tanganKanan: 'pegang', tanganKiri: 'dagu' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kotaManado',
          cahaya: 'malam',
          label: 'Cindy · Manado (Larut Malam)',
          kamera: { fokus: ['cindy'], bidang: 'badan', sudut: 12, gerak: 'kiri', tinggi: 0.06, fov: 40, ikut: true },
          tokoh: (t) => ({
            cindy: { ...jalanKe(t, 0.3, 12.5, [-0.8, 0, 1.3], [0.8, 0, 1.3]), arah: 75, toleh: goyangToleh(t, -15, 7, 1.2), ekspresi: t < 7 ? 'sinis' : 'kesal', tanganKanan: 'pegang', tanganKiri: 'turun' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n11_bertengkar_malam', jeda: 0.30, teks: 'Namun, percakapan seperti itu justru semakin sering berujung pertengkaran. Cindy semakin sering pulang larut malam dan mengatakan masih berada di toko. Pesan Feil juga semakin sering dibalas terlambat.' },
      ],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.2, volume: 0.26 },
        { file: 'sfx_notif_chat.mp3', pada: 10.5, volume: 0.38 },
      ],
    },

    // SHOT 16: PERTENGKARAN 2 — Emosi memuncak! ("Iya, Feil. Kenapa sih?! / Aku bisa jaga diri sendiri!")
    {
      nama: 'Pertengkaran 2 — Emosi Memuncak',
      split: {
        mode: 'telpon',
        durasiAwal: 188,
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 16, gerak: 'maju', tinggi: 0.05, fov: 33 },
          tokoh: (t, dlg) => {
            const f16 = cekBaris(dlg, t, 'f16_belumpul2');
            const f17 = cekBaris(dlg, t, 'f17_masihkerjaan');
            const c15 = cekBaris(dlg, t, 'c15_kenapasih');
            const f18 = cekBaris(dlg, t, 'f18_cumananya');
            const c16 = cekBaris(dlg, t, 'c16_banyaknanya');
            const f19 = cekBaris(dlg, t, 'f19_khawatir');
            const c17 = cekBaris(dlg, t, 'c17_jagadiri');
            const eksp = f19 ? 'marah' : c17 ? 'sedih' : c16 ? 'kaget' : f18 ? 'bingung' : c15 ? 'kesal' : f17 ? 'kesal' : f16 ? 'bingung' : 'sedih';
            return {
              feil: {
                ...DUDUK_FEIL_KASUR,
                arah: 18,
                toleh: (f17 || f19) ? Math.sin(t * 7.8) * 10 : goyangToleh(t, 0, 5, 1.3),
                ekspresi: eksp,
                tanganKanan: 'dagu',
                tanganKiri: f19 ? 'dada' : f18 ? 'depan' : f17 ? 'pinggang' : 'turun',
              },
            };
          },
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'tokoRetailManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado (Malam)',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -15, gerak: 'maju', tinggi: 0.05, fov: 33 },
          tokoh: (t, dlg) => {
            const c14 = cekBaris(dlg, t, 'c14_belum');
            const c15 = cekBaris(dlg, t, 'c15_kenapasih');
            const c16 = cekBaris(dlg, t, 'c16_banyaknanya');
            const c17 = cekBaris(dlg, t, 'c17_jagadiri');
            const eksp = (c15 || c16 || c17) ? 'marah' : c14 ? 'kesal' : 'sinis';
            return {
              cindy: {
                pos: [0.35, 0, -0.55],
                arah: -12,
                toleh: (c15 || c16) ? Math.sin(t * 9.5) * 12 : c17 ? -22 : goyangToleh(t, -4, 6, 1.3),
                ekspresi: eksp,
                tanganKanan: 'dagu',
                tanganKiri: c16 ? 'depan' : (c15 || c17) ? 'pinggang' : 'turun',
              },
            };
          },
          gerak: (t, { dunia, tokoh }) => { aturToko(dunia, false); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      dialog: [
        { siapa: 'feil', suara: 'f16_belumpul2', jeda: 0.22, teks: 'Kamu belum pulang juga?' },
        { siapa: 'cindy', suara: 'c14_belum', jeda: 0.20, teks: 'Belum.' },
        { siapa: 'feil', suara: 'f17_masihkerjaan', jeda: 0.20, teks: 'Memangnya masih ada kerjaan?' },
        { siapa: 'cindy', suara: 'c15_kenapasih', jeda: 0.18, teks: 'Iya, Feil. Kenapa sih?' },
        { siapa: 'feil', suara: 'f18_cumananya', jeda: 0.20, teks: 'Nggak apa-apa. Aku cuma nanya.' },
        { siapa: 'cindy', suara: 'c16_banyaknanya', jeda: 0.18, teks: 'Kamu tuh akhir-akhir ini banyak banget nanyanya.' },
        { siapa: 'feil', suara: 'f19_khawatir', jeda: 0.20, teks: 'Aku cuma khawatir.' },
        { siapa: 'cindy', suara: 'c17_jagadiri', jeda: 0.20, teks: 'Aku bisa jaga diri sendiri.' },
      ],
      efek: [
        { file: 'sfx_tegang_halus.mp3', pada: 3.5, volume: 0.36 },
        { file: 'sfx_tegang_halus.mp3', pada: 9.8, volume: 0.38 },
      ],
    },

    // SHOT 17: Kecurigaan muncul di pikiran Feil (kamarFeil malam, murung di kasur)
    {
      nama: 'Kecurigaan di Pikiran Feil',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { fokus: ['feil'], bidang: 'dada', sudut: 24, gerak: 'maju', tinggi: 0.06, fov: 35 },
      tokoh: (t) => ({
        feil: { ...DUDUK_FEIL_KASUR, arah: 22, toleh: goyangToleh(t, -8, 6, 1.0), ekspresi: t < 5 ? 'bingung' : 'sedih', tanganKanan: 'pegang', tanganKiri: t > 4 ? 'dagu' : 'turun' },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n12_kecurigaan', jeda: 0.35, teks: 'Kecurigaan mulai muncul di pikiran Feil. Dia merasa ada sesuatu yang tidak beres, tetapi belum memiliki bukti untuk memastikan apa yang sebenarnya terjadi.' },
      ],
      efek: [
        { file: 'sfx_tegang_halus.mp3', pada: 0.4, volume: 0.28 },
      ],
    },

    // SHOT 18: Nomor Feil Diblokir & Dibuka Kembali (Split-Screen mode 'chatBlokir' + ekspresi marah/terpukul!)
    {
      nama: 'Nomor Feil Diblokir Cindy',
      split: {
        mode: 'chatBlokir',
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Pesan Tak Terkirim',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 18, gerak: 'maju', tinggi: 0.05, fov: 35 },
          tokoh: (t) => ({
            feil: { ...DUDUK_FEIL_KASUR, arah: 20, toleh: goyangToleh(t, 0, 7, 1.2), ekspresi: t < 4 ? 'kaget' : t < 11 ? 'sedih' : 'terharu', tanganKanan: 'pegang', tanganKiri: t > 5 ? 'dada' : 'dagu' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -18, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t) => ({
            cindy: { ...DUDUK_CINDY_MDC, arah: -22, toleh: goyangToleh(t, -12, 6, 1.1), ekspresi: t < 7 ? 'marah' : 'sinis', tanganKanan: 'pegang', tanganKiri: 'pinggang' },
          }),
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n13a_diblokir', jeda: 0.30, teks: 'Pertengkaran mereka pun semakin sering. Bahkan, nomor Feil beberapa kali diblokir dan dibuka kembali oleh Cindy.' },
        { siapa: 'narator', suara: 'n13b_menolak_kembali', jeda: 0.30, teks: 'Sebelumnya mereka memang pernah bertengkar hingga sempat berpisah. Namun, kali ini terasa berbeda karena Cindy benar-benar menolak untuk kembali bersama Feil.' },
      ],
      efek: [
        { file: 'sfx_tegang_halus.mp3', pada: 0.3, volume: 0.32 },
        { file: 'sfx_kirim_chat.mp3', pada: 3.2, volume: 0.35 },
      ],
    },

    // SHOT 19: KLIMAKS PERTENGKARAN — Cindy menolak lanjut ("Aku udah capek, Feil / Aku udah bilang nggak mau lanjut.")
    {
      nama: 'Pertengkaran 3 — Penolakan Cindy',
      split: {
        mode: 'telpon',
        durasiAwal: 95,
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 16, gerak: 'maju', tinggi: 0.05, fov: 33 },
          tokoh: (t, dlg) => {
            const f20 = cekBaris(dlg, t, 'f20_kenapabegini');
            const f21 = cekBaris(dlg, t, 'f21_perbaiki');
            const c19 = cekBaris(dlg, t, 'c19_gakmaulanjut');
            const f22 = cekBaris(dlg, t, 'f22_selesaiin');
            const c20 = cekBaris(dlg, t, 'c20_iya_putus');
            const eksp = c20 ? 'sedih' : f22 ? 'kaget' : c19 ? 'terharu' : f21 ? 'terharu' : f20 ? 'sedih' : 'sedih';
            return {
              feil: {
                ...DUDUK_FEIL_KASUR,
                arah: 18,
                toleh: (f20 || f21) ? Math.sin(t * 6.5) * 9 : goyangToleh(t, -2, 5, 1.2),
                ekspresi: eksp,
                tanganKanan: 'dagu',
                tanganKiri: f21 ? 'dada' : f20 ? 'depan' : f22 ? 'dagu' : 'turun',
              },
            };
          },
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'maju', tinggi: 0.05, fov: 33 },
          tokoh: (t, dlg) => {
            const c18 = cekBaris(dlg, t, 'c18_capek');
            const c19 = cekBaris(dlg, t, 'c19_gakmaulanjut');
            const c20 = cekBaris(dlg, t, 'c20_iya_putus');
            const eksp = c19 ? 'marah' : c20 ? 'sinis' : c18 ? 'lelah' : 'kesal';
            return {
              cindy: {
                ...DUDUK_CINDY_MDC,
                arah: -18,
                toleh: c19 ? Math.sin(t * 9.0) * 12 : c20 ? -24 : goyangToleh(t, -8, 5, 1.2),
                ekspresi: eksp,
                tanganKanan: 'dagu',
                tanganKiri: c19 ? 'depan' : c18 ? 'pinggang' : 'turun',
              },
            };
          },
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      dialog: [
        { siapa: 'feil', suara: 'f20_kenapabegini', jeda: 0.25, teks: 'Kenapa sekarang jadi begini? Kita kan masih bisa bicarain semuanya.' },
        { siapa: 'cindy', suara: 'c18_capek', jeda: 0.25, teks: 'Aku udah capek, Feil.' },
        { siapa: 'feil', suara: 'f21_perbaiki', jeda: 0.22, teks: 'Kalau ada yang salah dari aku, bilang. Kita perbaiki sama-sama.' },
        { siapa: 'cindy', suara: 'c19_gakmaulanjut', jeda: 0.22, teks: 'Aku udah bilang nggak mau lanjut.' },
        { siapa: 'feil', suara: 'f22_selesaiin', jeda: 0.28, teks: 'Jadi kamu benar-benar mau selesaiin semuanya?' },
        { siapa: 'cindy', suara: 'c20_iya_putus', jeda: 0.28, teks: 'Iya.' },
      ],
      efek: [
        { file: 'sfx_tegang_halus.mp3', pada: 5.5, volume: 0.36 },
        { file: 'sfx_tegang_halus.mp3', pada: 13.0, volume: 0.34 },
      ],
    },

    // ==================== BABAK 5: TERPUKUL SAAT KERJA & CURHAT KE KAK VERO ====================

    // SHOT 20: Feil terpukul saat bekerja sebagai editor video & moderator live di depan komputer!
    {
      nama: 'Feil Terpukul di Meja Kerja',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.30, 1.48, -1.45], lihat: [2.04, 1.08, -1.22], dariAkhir: [-0.10, 1.44, -1.35], lihatAkhir: [2.04, 1.06, -1.22], fov: 46 },
      tokoh: (t) => ({
        feil: {
          ...DUDUK_FEIL_MEJA,
          arah: -136,
          toleh: goyangToleh(t, -4, 7, 0.9),
          ekspresi: t < 5.5 ? 'sedih' : 'lelah',
          tanganKanan: t < 6 ? 'depan' : 'dagu',
          tanganKiri: 'depan',
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, {}); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n14_terpukul_editor', jeda: 0.35, teks: 'Penolakan itu membuat Feil terpukul. Bahkan ketika sedang bekerja sebagai editor video dan moderator live, pikirannya tetap dipenuhi masalah hubungan mereka.' },
      ],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.2, volume: 0.24 },
      ],
    },

    // SHOT 21: Perkenalan KAK VERO di DUNIA BARU kamarVero! (Split LDR: Feil di Cibinong, Kak Vero di kamarnya!)
    {
      nama: 'Perkenalan Kak Vero Support Feil',
      split: {
        mode: 'ldr',
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 18, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t) => ({
            feil: { ...DUDUK_FEIL_KASUR, arah: 20, toleh: goyangToleh(t, 0, 6, 1.0), ekspresi: t < 12 ? 'sedih' : 'bingung', tanganKanan: 'pegang', tanganKiri: 'dada' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarVero',
          cahaya: 'kamarMalam',
          label: 'Kak Vero · Kakak Cindy',
          kamera: { fokus: ['vero'], bidang: 'dada', sudut: -14, gerak: 'maju', tinggi: 0.06, fov: 36 },
          tokoh: (t) => ({
            vero: { ...DUDUK_VERO_SOFA, arah: 10, toleh: goyangToleh(t, -2, 6, 1.05), ekspresi: t < 12 ? 'tenang' : 'senang', tanganKanan: 'pegang', tanganKiri: t > 11 ? 'dada' : 'turun' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpVero: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n15a_kak_vero', jeda: 0.35, teks: 'Di tengah keadaan tersebut, Feil beberapa kali mencari tempat untuk bercerita. Salah satu orang yang paling sering mendengarkan keluh kesahnya adalah Kak Vero, salah satu dari delapan saudara Cindy.' },
        { siapa: 'narator', suara: 'n15b_vero_dekat', jeda: 0.30, teks: 'Kak Vero cukup dekat dengan Feil. Selama hubungan mereka berlangsung, Feil memang sering menceritakan masalah yang sedang dihadapinya bersama Cindy.' },
      ],
      efek: [
        { file: 'sfx_panggilan_vc.mp3', pada: 0.3, volume: 0.36 },
      ],
    },

    // SHOT 22: Dialog Curhat Feil & Nasihat Hangat Kak Vero (Split-Screen Telepon!)
    {
      nama: 'Curhat Feil & Nasihat Kak Vero',
      split: {
        mode: 'telpon',
        durasiAwal: 725,
        atas: {
          dunia: 'kamarFeil',
          cahaya: 'kamarMalam',
          label: 'Feil · Cibinong',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 16, gerak: 'maju', tinggi: 0.05, fov: 34 },
          tokoh: (t, dlg) => {
            const f23 = cekBaris(dlg, t, 'f23_kakbingung');
            const f24 = cekBaris(dlg, t, 'f24_kakcoba');
            const f25 = cekBaris(dlg, t, 'f25_kakpertahanin');
            const eksp = f25 ? 'terharu' : f24 ? 'kesal' : f23 ? 'bingung' : 'sedih';
            return {
              feil: {
                ...DUDUK_FEIL_KASUR,
                arah: 18,
                toleh: (f23 || f24) ? Math.sin(t * 5.8) * 8 : goyangToleh(t, -2, 5, 1.1),
                ekspresi: eksp,
                tanganKanan: 'dagu',
                tanganKiri: f25 ? 'dada' : f24 ? 'depan' : f23 ? 'dagu' : 'turun',
              },
            };
          },
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarVero',
          cahaya: 'kamarMalam',
          label: 'Kak Vero · Kakak Cindy',
          kamera: { fokus: ['vero'], bidang: 'dada', sudut: -12, gerak: 'maju', tinggi: 0.05, fov: 34 },
          tokoh: (t, dlg) => {
            const v01 = cekBaris(dlg, t, 'v01_tenang');
            const v02 = cekBaris(dlg, t, 'v02_masalah');
            const v03 = cekBaris(dlg, t, 'v03_pikirkan');
            const eksp = v03 ? 'terharu' : v02 ? 'tenang' : v01 ? 'senang' : 'tenang';
            return {
              vero: {
                ...DUDUK_VERO_SOFA,
                arah: 8,
                toleh: goyangToleh(t, 0, 6, 1.15),
                ekspresi: eksp,
                tanganKanan: 'dagu',
                tanganKiri: (v01 || v03) ? 'dada' : v02 ? 'depan' : 'turun',
              },
            };
          },
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpVero: true }); },
        },
      },
      dialog: [
        { siapa: 'feil', suara: 'f23_kakbingung', jeda: 0.25, teks: 'Kak, aku bingung harus gimana lagi. Sekarang Cindy susah banget diajak ngomong.' },
        { siapa: 'vero', suara: 'v01_tenang', jeda: 0.25, teks: 'Ya kamu coba tenang dulu, Feil. Jangan semuanya dipikirin sekaligus.' },
        { siapa: 'feil', suara: 'f24_kakcoba', jeda: 0.25, teks: 'Aku udah coba, Kak. Tapi setiap aku ajak ngomong baik-baik, ujung-ujungnya malah berantem.' },
        { siapa: 'vero', suara: 'v02_masalah', jeda: 0.25, teks: 'Namanya hubungan pasti ada masalah. Tapi jangan sampai kamu mengambil keputusan karena lagi emosi.' },
        { siapa: 'feil', suara: 'f25_kakpertahanin', jeda: 0.25, teks: 'Aku sebenarnya masih mau pertahanin hubungan ini, Kak.' },
        { siapa: 'vero', suara: 'v03_pikirkan', jeda: 0.25, teks: 'Kalau memang masih mau, coba pikirkan baik-baik langkah kamu. Jangan sampai kamu malah menyakiti diri sendiri.' },
      ],
    },

    // ==================== BABAK 6: PUKUL 9 MALAM — KEPUTUSAN TENGAH MALAM ====================

    // SHOT 23: Pukul 9 malam di depan komputer — mencoba menghubungi Cindy sekali lagi
    {
      nama: 'Pukul 9 Malam di Depan Komputer',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.30, 1.48, -1.45], lihat: [2.04, 1.08, -1.22], dariAkhir: [-0.10, 1.44, -1.35], lihatAkhir: [2.04, 1.06, -1.22], fov: 46 },
      tokoh: (t, dlg) => ({
        feil: {
          ...DUDUK_FEIL_MEJA,
          arah: -136,
          toleh: goyangToleh(t, -2, 6, 1.0),
          ekspresi: cekBaris(dlg, t, 'f26_cindyngobrol') ? 'terharu' : t < 11 ? 'lelah' : 'sedih',
          tanganKanan: t > 18 ? 'pegang' : 'dagu',
          tanganKiri: 'depan',
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: t > 18 }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n16a_nasihat_tenang', jeda: 0.35, teks: 'Nasihat Kak Vero beberapa kali membuat Feil sedikit lebih tenang. Namun, malam itu pikirannya benar-benar sudah tidak karuan.' },
        { siapa: 'narator', suara: 'n16b_jam9_komputer', jeda: 0.30, teks: 'Sekitar pukul sembilan malam, setelah live selesai dan seluruh pekerjaannya beres, Feil hanya duduk terdiam di depan komputernya.' },
        { siapa: 'narator', suara: 'n17_hubungi_lagi', jeda: 0.30, teks: 'Dia mencoba menghubungi Cindy sekali lagi.' },
        { siapa: 'feil', suara: 'f26_cindyngobrol', jeda: 0.30, teks: 'Cindy, kita bisa ngobrol sebentar nggak?' },
      ],
      efek: [
        { file: 'sfx_malam_tenang.mp3', pada: 0.2, volume: 0.24 },
        { file: 'sfx_kirim_chat.mp3', pada: 24.8, volume: 0.44 },
      ],
    },

    // SHOT 24: Tidak ada jawaban — membaca pesan lama + "Gue harus gimana lagi sebenarnya…"
    {
      nama: 'Membaca Pesan Lama & Menghela Napas',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { fokus: ['feil'], bidang: 'dada', sudut: 20, gerak: 'maju', tinggi: 0.05, fov: 34 },
      tokoh: (t, dlg) => ({
        feil: {
          ...DUDUK_FEIL_KASUR,
          arah: 22,
          toleh: goyangToleh(t, -4, 6, 0.95),
          ekspresi: cekBaris(dlg, t, 'f27_gimanalagi') ? 'terharu' : 'sedih',
          tanganKanan: 'pegang',
          tanganKiri: t > 8 ? 'dada' : 'dagu',
        },
      }),
      gerak: (t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: true });
        if (dunia.chatPanel) {
          dunia.chatPanel.grup.visible = true;
          dunia.chatPanel.atur('Cindy', 'terakhir dilihat 20:11', [
            { dari: 'kanan', teks: ['Cindy, kita bisa ngobrol', 'sebentar nggak?'], jam: '21:08' },
            { dari: 'kanan', teks: ['Aku cuma pengin bicara', 'baik-baik sama kamu...'], jam: '21:14' },
          ]);
        }
      },
      dialog: [
        { siapa: 'narator', suara: 'n18_baca_pesan_lama', jeda: 0.30, teks: 'Tidak ada jawaban yang sesuai harapannya. Feil kembali membuka percakapan mereka, membaca beberapa pesan lama, lalu menghela napas panjang.' },
        { siapa: 'feil', suara: 'f27_gimanalagi', jeda: 0.35, teks: 'Gue harus gimana lagi sebenarnya…' },
      ],
      efek: [
        { file: 'sfx_tegang_halus.mp3', pada: 0.5, volume: 0.25 },
      ],
    },

    // SHOT 25: Pribadi Feil yang tertutup & tidak terbiasa bepergian jauh sendirian
    {
      nama: 'Feil Pribadi Tertutup',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { fokus: ['feil'], bidang: 'badan', sudut: 30, gerak: 'mundur', tinggi: 0.06, fov: 40 },
      tokoh: (t) => ({
        feil: {
          ...DUDUK_FEIL_KASUR,
          arah: 30,
          toleh: goyangToleh(t, -10, 7, 0.9),
          ekspresi: t < 15 ? 'lelah' : 'bingung',
          tanganKanan: t < 14 ? 'pegang' : 'dagu',
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: t < 14 }); },
      dialog: [
        { siapa: 'narator', suara: 'n19a_tertutup', jeda: 0.30, teks: 'Selama ini Feil bukanlah orang yang terbiasa bepergian jauh sendirian. Dia termasuk pribadi yang tertutup, jarang bersosialisasi, lebih nyaman menghabiskan waktu di rumah, dan tidak terbiasa pergi ke tempat yang belum dikenalnya.' },
        { siapa: 'narator', suara: 'n19b_tak_terbayang', jeda: 0.30, teks: 'Bahkan, perjalanan keluar kota seorang diri bukan sesuatu yang pernah terbayangkan akan dilakukannya.' },
      ],
    },

    // SHOT 26: KEPUTUSAN — Feil berdiri, mengambil tas & memasukkan pakaian! ("Oke gue harus samperin dia!")
    {
      nama: 'Feil Kemas Baju & Keputusan',
      dunia: 'kamarFeil',
      cahaya: 'kamarMalam',
      kamera: { dari: [-0.08, 1.48, 1.72], lihat: [-1.52, 0.96, -0.62], dariAkhir: [-0.24, 1.44, 1.48], lihatAkhir: [-1.55, 0.94, -0.62], fov: 45 },
      tokoh: (t, dlg) => {
        const berdiri = t > 9.0;
        const tekad = cekBaris(dlg, t, 'f28_samperin');
        return {
          feil: berdiri
            ? {
                pos: [-1.18, 0, -0.58],
                arah: tekad ? 18 : -68,
                toleh: tekad ? goyangToleh(t, 0, 5, 1.5) : goyangToleh(t, -10, 8, 1.4),
                ekspresi: tekad ? 'kesal' : 'penasaran',
                tanganKanan: tekad ? 'depan' : 'depan',
                tanganKiri: tekad ? 'pinggang' : 'depan',
              }
            : {
                ...DUDUK_FEIL_KASUR,
                arah: 26,
                toleh: goyangToleh(t, 0, 6, 1.2),
                ekspresi: t < 5 ? 'sedih' : 'penasaran',
                tanganKanan: 'pegang',
                tanganKiri: 'dada',
              },
        };
      },
      gerak: (t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: t <= 9.0 });
        if (dunia.tasTravel) dunia.tasTravel.visible = t > 9.0;
      },
      dialog: [
        { siapa: 'narator', suara: 'n20a_satu_hal', jeda: 0.30, teks: 'Namun, malam itu pikirannya tertuju pada satu hal: dia tidak ingin kehilangan Cindy begitu saja.' },
        { siapa: 'narator', suara: 'n20b_ambil_tas', jeda: 0.30, teks: 'Feil akhirnya mengambil keputusan. Dia berdiri, mengambil tas, lalu mulai memasukkan beberapa pakaian ke dalamnya.' },
        { siapa: 'feil', suara: 'f28_samperin', jeda: 0.25, teks: 'Oke gue harus samperin dia, Gue berangkat aja sekarang.' },
      ],
      efek: [
        { file: 'sfx_langkah_kaki.mp3', pada: 9.2, volume: 0.42 },
      ],
    },

    // ==================== BABAK 7: PERJALANAN TENGAH MALAM — GRABCAR, BANDARA & PESAWAT ====================

    // SHOT 27: GrabCar tengah malam di Komplek Cibinong (jalur aspal z=3.15, Feil terlihat penuh di trotoar lalu masuk & mobil melaju!)
    {
      nama: 'GrabCar Tengah Malam ke Bandara',
      dunia: 'komplekCibinong',
      cahaya: 'malam',
      kamera: { dari: [-1.65, 1.82, 8.35], lihat: [0.15, 1.12, 2.05], dariAkhir: [0.95, 1.82, 8.55], lihatAkhir: [2.75, 1.12, 2.65], fov: 50 },
      tokoh: (t) => ({
        feil: t < 5.6
          ? {
              ...jalanKe(t, 0.3, 5.1, [-0.55, 0, 1.52], [0.78, 0, 1.98], 62),
              toleh: goyangToleh(t, -6, 7, 1.2),
              ekspresi: t < 3.5 ? 'tenang' : 'penasaran',
              tanganKanan: 'pegang',
              tanganKiri: 'turun',
            }
          : {
              pos: [2.95, 0, 3.15],
              tampil: false,
            },
      }),
      gerak: (t, { dunia, tokoh }) => {
        aturAlat(tokoh, { hpFeil: t < 5.6 });
        if (dunia.warga) dunia.warga.forEach((w) => { w.tokoh.akar.visible = false; });
        if (dunia.koperCibinong) dunia.koperCibinong.visible = false;
        if (dunia.grabCar) {
          dunia.grabCar.visible = true;
          dunia.grabCar.rotation.y = 0;
          const uLaju = halus(t, 5.9, 9.2);
          dunia.grabCar.position.set(2.95 + uLaju * 3.8, 0, 3.15);
        }
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n21a_grabcar_tiket', jeda: 0.35, teks: 'Feil memesan GrabCar menuju bandara. Tanpa banyak pertimbangan lagi, dia membeli tiket pesawat menuju Manado.' },
      ],
      efek: [
        { file: 'sfx_langkah_kaki.mp3', pada: 0.6, volume: 0.35 },
        { file: 'sfx_mobil_grab.mp3', pada: 5.7, volume: 0.50 },
      ],
    },

    // SHOT 28: Bandara Jakarta (Malam!) — Feil berjalan sendirian dengan tekad kuat
    {
      nama: 'Feil di Bandara Jakarta Malam',
      dunia: 'bandaraJakarta',
      cahaya: 'malam',
      kamera: { fokus: ['feil'], bidang: 'badan', sudut: 14, gerak: 'maju', tinggi: 0.06, fov: 42, ikut: true },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.4, 15.5, [-1.35, 0, 1.55], [0.55, 0, 0.35]),
          arah: 54,
          toleh: goyangToleh(t, -18, 8, 1.0),
          ekspresi: t < 9 ? 'tenang' : 'terharu',
          tanganKanan: 'pegang',
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n21b_berani_sendiri', jeda: 0.35, teks: 'Malam itu, seseorang yang biasanya lebih memilih diam di rumah justru memberanikan diri melakukan perjalanan jauh sendirian. Bukan karena terbiasa bepergian, melainkan karena masih ingin mempertahankan hubungan yang berarti baginya.' },
      ],
      efek: [
        { file: 'sfx_bandara.mp3', pada: 0.2, volume: 0.34 },
        { file: 'sfx_langkah_kaki.mp3', pada: 1.5, volume: 0.32 },
      ],
    },

    // SHOT 29: DUNIA BARU kabinPesawat (Split-Screen Chat: Feil di dalam pesawat & Kak Vero di kamarVero!)
    {
      nama: 'Di Dalam Pesawat — Chat Kak Vero',
      split: {
        mode: 'chat',
        atas: {
          dunia: 'kabinPesawat',
          cahaya: 'kamarMalam',
          label: 'Feil · Dalam Pesawat ke Manado',
          kamera: { dari: [0.46, 1.32, 1.56], lihat: [-0.46, 1.04, -0.34], dariAkhir: [0.36, 1.30, 1.42], lihatAkhir: [-0.48, 1.04, -0.34], fov: 42 },
          tokoh: (t, dlg) => ({
            feil: {
              ...DUDUK_FEIL_PESAWAT,
              arah: 22,
              toleh: goyangToleh(t, -4, 6, 1.1),
              ekspresi: cekBaris(dlg, t, 'f29_dipesawat') ? 'tenang' : 'penasaran',
              tanganKanan: 'pegang',
              tanganKiri: 'turun',
            },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarVero',
          cahaya: 'kamarMalam',
          label: 'Kak Vero · Kakak Cindy',
          kamera: { fokus: ['vero'], bidang: 'dada', sudut: -12, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => ({
            vero: {
              ...DUDUK_VERO_SOFA,
              arah: 10,
              toleh: goyangToleh(t, 0, 6, 1.2),
              ekspresi: cekBaris(dlg, t, 'v04_hatihati') ? 'kaget' : 'penasaran',
              tanganKanan: 'pegang',
              tanganKiri: cekBaris(dlg, t, 'v04_hatihati') ? 'dada' : 'turun',
            },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpVero: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n22_dalam_pesawat', jeda: 0.30, teks: 'Setelah berada di dalam pesawat, Feil kembali mengirim pesan kepada Kak Vero.' },
        { siapa: 'feil', suara: 'f29_dipesawat', jeda: 0.25, teks: 'Kak, Feil udah di pesawat. Feil mau ke Manado.' },
        { siapa: 'vero', suara: 'v04_hatihati', jeda: 0.30, teks: 'Ya ampun, Feil. Hati-hati, ya.' },
      ],
      efek: [
        { file: 'sfx_pesawat_kabin.mp3', pada: 0.1, volume: 0.34 },
        { file: 'sfx_kirim_chat.mp3', pada: 5.7, volume: 0.44 },
        { file: 'sfx_notif_chat.mp3', pada: 9.2, volume: 0.44 },
      ],
    },

    // SHOT 30: Kak Vero menyampaikan kabar kedatangan Feil kepada Cindy (Split-Screen Chat: kamarVero & kamarCindyManado!)
    {
      nama: 'Kak Vero Kabari Cindy',
      split: {
        mode: 'chat',
        atas: {
          dunia: 'kamarVero',
          cahaya: 'kamarMalam',
          label: 'Kak Vero',
          kamera: { fokus: ['vero'], bidang: 'dada', sudut: -12, gerak: 'diam', tinggi: 0.05, fov: 35 },
          tokoh: (t) => ({
            vero: { ...DUDUK_VERO_SOFA, arah: 10, toleh: goyangToleh(t, 0, 6, 1.15), ekspresi: t < 3.5 ? 'bingung' : 'tenang', tanganKanan: 'pegang', tanganKiri: 'dagu' },
          }),
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpVero: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarMalam',
          label: 'Cindy · Manado',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'maju', tinggi: 0.05, fov: 35 },
          tokoh: (t) => ({
            cindy: { ...DUDUK_CINDY_MDC, arah: -18, toleh: goyangToleh(t, 0, 7, 1.3), ekspresi: t < 3.2 ? 'bingung' : 'kaget', tanganKanan: 'pegang', tanganKiri: t > 3.2 ? 'dada' : 'turun' },
          }),
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n23_vero_kabari', jeda: 0.30, teks: 'Setelah menerima pesan tersebut, Kak Vero kemudian menyampaikan kabar kedatangan Feil kepada Cindy.' },
      ],
      efek: [
        { file: 'sfx_kirim_chat.mp3', pada: 1.5, volume: 0.42 },
        { file: 'sfx_notif_chat.mp3', pada: 3.1, volume: 0.44 },
      ],
    },

    // ==================== BABAK 8: FAJAR DI MANADO — PUKUL 05:00–06:00 PAGI ====================

    // SHOT 31: Mendarat di Bandara Sam Ratulangi Manado (Pagi pukul 05:00–06:00!)
    {
      nama: 'Mendarat di Bandara Manado Pagi',
      dunia: 'bandaraManado',
      cahaya: 'pagi',
      kamera: { fokus: ['feil'], bidang: 'badan', sudut: -14, gerak: 'maju', tinggi: 0.06, fov: 42, ikut: true },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.3, 8.8, [-1.15, 0, 0.35], [0.25, 0, 1.45]),
          arah: 28,
          toleh: goyangToleh(t, -6, 9, 1.05),
          ekspresi: t < 5 ? 'lelah' : 'tenang',
          tanganKanan: 'pegang',
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n24a_mendarat', jeda: 0.35, teks: 'Beberapa jam kemudian, pesawat yang ditumpangi Feil akhirnya mendarat di Manado, sekitar pukul lima sampai enam pagi waktu setempat.' },
      ],
      efek: [
        { file: 'sfx_bandara.mp3', pada: 0.2, volume: 0.32 },
        { file: 'sfx_langkah_kaki.mp3', pada: 0.8, volume: 0.34 },
      ],
    },

    // SHOT 32: Untuk pertama kalinya menginjakkan kaki di Kota Manado (Boulevard Manado Pagi!) — Pesan Cindy masuk!
    {
      nama: 'Langkah Pertama di Boulevard Manado',
      dunia: 'kotaManado',
      cahaya: 'pagi',
      kamera: { dari: [0.42, 1.66, 4.95], lihat: [0.10, 1.24, -4.50], dariAkhir: [0.12, 1.56, 3.65], lihatAkhir: [0.15, 1.20, -2.50], fov: 45 },
      tokoh: (t) => ({
        feil: {
          ...jalanKe(t, 0.4, 5.2, [-0.85, 0, 1.45], [0.15, 0, 1.25]),
          arah: t < 5.5 ? 62 : 12,
          toleh: goyangToleh(t, -4, 8, 1.1),
          ekspresi: t < 9.5 ? 'penasaran' : 'kaget',
          tanganKanan: 'pegang',
          tanganKiri: t > 9.5 ? 'dada' : 'turun',
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'narator', suara: 'n24b_injak_manado', jeda: 0.30, teks: 'Untuk pertama kalinya, Feil menginjakkan kaki di kota tempat Cindy tinggal. Tidak lama setelah tiba, ponselnya berbunyi. Sebuah pesan dari Cindy masuk.' },
      ],
      efek: [
        { file: 'sfx_angin_puncak.mp3', pada: 0.2, volume: 0.24 },
        { file: 'sfx_notif_chat.mp3', pada: 9.2, volume: 0.50 },
      ],
    },

    // SHOT 33: Chat Akhir di Pagi Manado (Split-Screen: Feil di Boulevard Manado Pagi & Cindy di kamarCindyManado Pagi — TETAP TERPISAH!)
    {
      nama: 'Chat Pagi Manado — Kenapa Kamu Datang',
      split: {
        mode: 'chat',
        atas: {
          dunia: 'kotaManado',
          cahaya: 'pagi',
          label: 'Feil · Boulevard Manado (Pagi)',
          kamera: { fokus: ['feil'], bidang: 'dada', sudut: 12, gerak: 'maju', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => {
            const f30 = cekBaris(dlg, t, 'f30_penginketemu');
            const f31 = cekBaris(dlg, t, 'f31_ngobrollangsung');
            const c21 = cekBaris(dlg, t, 'c21_kenapadatan');
            const eksp = f31 ? 'terharu' : f30 ? 'tenang' : c21 ? 'kaget' : 'sedih';
            return {
              feil: {
                pos: [0.15, 0, 1.25],
                arah: 10,
                toleh: goyangToleh(t, 0, 6, 1.15),
                ekspresi: eksp,
                tanganKanan: 'pegang',
                tanganKiri: f31 ? 'dada' : f30 ? 'depan' : 'turun',
              },
            };
          },
          gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: true }); },
        },
        bawah: {
          dunia: 'kamarCindyManado',
          cahaya: 'kamarPagi',
          label: 'Cindy · Kamar Manado (Pagi)',
          kamera: { fokus: ['cindy'], bidang: 'dada', sudut: -16, gerak: 'maju', tinggi: 0.05, fov: 35 },
          tokoh: (t, dlg) => {
            const c21 = cekBaris(dlg, t, 'c21_kenapadatan');
            const c22 = cekBaris(dlg, t, 'c22_jauhjauh');
            const eksp = c22 ? 'marah' : c21 ? 'kaget' : 'bingung';
            return {
              cindy: {
                ...DUDUK_CINDY_MDC,
                arah: -16,
                toleh: c22 ? Math.sin(t * 7.8) * 9 : goyangToleh(t, -2, 6, 1.2),
                ekspresi: eksp,
                tanganKanan: 'pegang',
                tanganKiri: c22 ? 'pinggang' : c21 ? 'dagu' : 'turun',
              },
            };
          },
          gerak: (t, { dunia, tokoh }) => { tanpaNatal(dunia); aturAlat(tokoh, { hpCindy: true }); },
        },
      },
      gelap: transisiPeta,
      dialog: [
        { siapa: 'cindy', suara: 'c21_kenapadatan', jeda: 0.25, teks: 'Kenapa kamu datang?' },
        { siapa: 'narator', suara: 'n25_baca_respon', jeda: 0.30, teks: 'Feil membaca pesan itu. Setelah perjalanan jauh yang baru saja ditempuhnya, akhirnya dia mendapatkan respons langsung dari Cindy.' },
        { siapa: 'feil', suara: 'f30_penginketemu', jeda: 0.25, teks: 'Aku pengin ketemu kamu. Kita perlu ngomong.' },
        { siapa: 'cindy', suara: 'c22_jauhjauh', jeda: 0.25, teks: 'Kenapa harus datang jauh-jauh?' },
        { siapa: 'feil', suara: 'f31_ngobrollangsung', jeda: 0.25, teks: 'Aku cuma pengin kita ngobrol langsung. Banyak hal yang belum selesai.' },
      ],
      efek: [
        { file: 'sfx_notif_chat.mp3', pada: 0.15, volume: 0.44 },
        { file: 'sfx_kirim_chat.mp3', pada: 12.1, volume: 0.44 },
        { file: 'sfx_notif_chat.mp3', pada: 15.1, volume: 0.44 },
        { file: 'sfx_kirim_chat.mp3', pada: 17.3, volume: 0.44 },
      ],
    },

    // SHOT 34: Penutup Part 05 — Pagi di Boulevard Manado menatap Pulau Manado Tua (Harapan & Awal Baru!)
    {
      nama: 'Penutup — Awal Perjalanan di Manado',
      dunia: 'kotaManado',
      cahaya: 'pagi',
      kamera: { dari: [-0.30, 1.56, 3.85], lihat: [0.15, 1.24, -4.80], dariAkhir: [-0.85, 1.88, 5.45], lihatAkhir: [0.35, 1.38, -6.50], fov: 46 },
      tokoh: (t) => ({
        feil: {
          pos: [0.15, 0, 1.25],
          arah: t < 13 ? 12 : 165,
          toleh: goyangToleh(t, 0, 7, 0.9),
          ekspresi: t < 13 ? 'terharu' : 'tenang',
          tanganKanan: t < 13 ? 'pegang' : 'turun',
          tanganKiri: 'turun',
        },
      }),
      gerak: (t, { tokoh }) => { aturAlat(tokoh, { hpFeil: t < 13 }); },
      gelap: transisiAkhir,
      dialog: [
        { siapa: 'narator', suara: 'n26a_pagi_harapan', jeda: 0.35, teks: 'Pagi itu, Feil sudah berada di Manado. Dia datang dengan harapan masih bisa memperbaiki hubungan mereka, sementara Cindy masih mempertanyakan keputusannya untuk datang.' },
        { siapa: 'narator', suara: 'n26b_awal_manado', jeda: 0.40, teks: 'Perjalanan yang begitu jauh itu akhirnya membawa Feil ke hadapan kenyataan yang belum tentu sesuai harapannya. Dan pagi itu, perjalanan Feil di Manado baru saja dimulai.' },
      ],
      efek: [
        { file: 'sfx_angin_puncak.mp3', pada: 0.4, volume: 0.24 },
      ],
      sisa: 1.4,
    },
  ],
};
