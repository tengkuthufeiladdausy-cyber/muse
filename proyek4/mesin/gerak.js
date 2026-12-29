// Alat waktu dan gerak yang dipakai cerita.js
const R = Math.PI / 180;
/** 0 ke 1 dengan awal dan akhir lembut, antara detik a dan b. */
export const halus = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a || 1e-6))); return k * k * (3 - 2 * k); };
/** Seperti halus(), tapi lewat sedikit lalu kembali. */
export const pantul = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a || 1e-6))) - 1; return 1 + 2.7 * k ** 3 + 1.7 * k ** 2; };
/** [maju, keluar, putar ke dalam, tekuk siku] dalam derajat. Tambah pose sendiri lewat GAYA.pose. */
export const POSE = { turun: [3, 12, 0, 12], depan: [38, 16, 10, 48], pegang: [40, 16, 8, 60], ketik: [56, 18, 6, 56], dada: [44, 22, 18, 66], pinggang: [-18, 44, 44, 72], dagu: [56, 26, 6, 64], tunjuk: [82, 16, 0, 8], lambai: [128, 38, 0, 22], angkat: [152, 34, 0, 12] };
export const pose = (p) => { const v = Array.isArray(p) ? p : POSE[p || 'turun']; if (!v) throw new Error(`Pose "${p}" tidak ada. Pilihan: ${Object.keys(POSE).join(', ')}`); return v; };
/** Pindah pose dengan mulus: gantiPose(t, 1.2, 'turun', 'lambai') */
export const gantiPose = (t, mulai, dari, ke, lama = 0.35) => { const k = halus(t, mulai, mulai + lama), a = pose(dari), b = pose(ke); return a.map((v, i) => v + (b[i] - v) * k); };
/** Jalan lurus dari titik ke titik; langkah kaki mengikuti jarak dan otomatis mendeteksi lari cepat. Sebar hasilnya: { ...jalanKe(t, 0, 2, [0,0,0], [1,0,0], 0) } */
export function jalanKe(t, mulai, selesai, dari, ke, arahAkhir) {
  const dt = Math.max(0.05, selesai - mulai), u = Math.max(0, Math.min(1, (t - mulai) / dt));
  // Kurva awal & akhir sedikit lembut agar start/stop tidak patah seperti robot
  const k = u < 0.08 ? (u * u) / 0.08 * 0.5 : u > 0.92 ? 1 - ((1 - u) * (1 - u)) / 0.08 * 0.5 : (u - 0.04) / 0.92;
  const dx = ke[0] - dari[0], dz = ke[2] - dari[2], dist = Math.hypot(dx, dz), arah = Math.atan2(dx, dz) / R, ada = arahAkhir !== undefined;
  const putar = ada ? halus(t, selesai - 0.22, selesai + 0.32) : 0, beda = ada ? ((arahAkhir - arah + 540) % 360) - 180 : 0;
  const laju = dist / dt;
  const lari = Math.max(0, Math.min(1, (laju - 1.25) / 0.65));
  return { pos: dari.map((v, i) => v + (ke[i] - v) * k), arah: arah + beda * putar, jarak: dist * k, ayun: halus(t, mulai, mulai + 0.22) * (1 - halus(t, selesai - 0.22, selesai)), lari };
}
/** Rangkaian gerak: urut(t, [[0, 'turun'], [1.2, 'lambai'], [2.4, 'turun']]). Tiap langkah [detik, nilai, lama?].
 *  Nilai boleh angka, [x, y, z], atau nama pose. Tiap perpindahan punya ancang-ancang kecil dan sedikit lewat sebelum berhenti, supaya tidak seperti robot. */
export function urut(t, langkah) {
  const nilai = (v) => typeof v === 'string' ? pose(v) : v; let kini = nilai(langkah[0][1]);
  for (let i = 1; i < langkah.length; i++) { const [m, ke, lama = 0.45] = langkah[i]; if (t < m) break; const b = nilai(ke), u = Math.min(1, (t - m) / lama), k = u >= 1 ? 1 : u < 0.18 ? -0.05 * Math.sin(u / 0.18 * Math.PI) : 1 - Math.exp(-5.2 * (u - 0.18) / 0.82) * Math.cos(5.6 * (u - 0.18) / 0.82) * (1 - (u - 0.18) / 0.82); kini = Array.isArray(b) ? b.map((v, j) => kini[j] + (v - kini[j]) * k) : kini + (b - kini) * k; }
  return kini;
}
/** Nilai yang berganti seketika pada waktunya, untuk ekspresi: ganti(t, [[0, 'netral'], [1.4, 'kaget']]) */
export const ganti = (t, langkah) => langkah.reduce((a, [m, v]) => t >= m ? v : a, langkah[0][1]);
/** Lompatan kecil karena kaget atau senang, dalam meter. Tambahkan ke tinggi pos. */
export const lonjak = (t, mulai, tinggi = 0.08, lama = 0.32) => { const u = (t - mulai) / lama; return u > 0 && u < 1 ? 4 * tinggi * u * (1 - u) : 0; };
