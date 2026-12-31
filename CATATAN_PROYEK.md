# 🎬 CATATAN PROYEK & CHECKPOINT SERIAL ANIMASI "MUSE" (FEIL & CINDY)

> **Terakhir diperbarui:** 31 Desember 2026 (Checkpoint **Part 01 Remake Kompleks `proyek4/`** selesai & terverifikasi; `proyek8` / Part 05 selesai)  
> **Repositori GitHub:** `https://github.com/tengkuthufeiladdausy-cyber/muse` (branch `main`)  
> **Tujuan dokumen ini:** Menyimpan seluruh riwayat keputusan kreatif, katalog karakter, daftar dunia 3D, aturan kualitas anti-bug, alur cerita Part 01–05, serta panduan melanjutkan produksi apabila sesi login habis atau berganti perangkat.

---

## 1. Status Proyek Saat Ini

| Folder | Episode | Status | Catatan Utama |
|---|---|---|---|
| `proyek4/` | **Part 01 — Awal Cerita (Remake Kompleks)** | ✅ Selesai & terverifikasi (0 catatan `periksa`) | **31 shot · 217,2 detik (~3m 37d) · 31/31 VO ElevenLabs baru sinkron 1:1.** Upgrade `layarHP` 256×512 di genggaman + `dollyHP` close-up tegak rapi (tanpa `chatPanel` raksasa), 100% beda kamar (`kamarFeil` vs `kamarCindy`), lip-sync amplop suara per suku kata (`suara/amplop.json`), napas asinkron, kedip natural, `Feil ❤️` / `Cindy ❤️`. **Siap render Colab!** |
| `proyek5/` | **Part 02 — Secangkir Kopi** | ✅ Approved & pushed | Pertemuan langsung pertama di salon nail art Cibinong (`salonNailArt`, `komplekCibinong`). |
| `proyek6/` | **Part 03 — Hari-Hari di Cibinong** | ✅ Approved & pushed | Masa pacaran di Cibinong (Solaria, Timezone, Puncak, toko boneka, gereja salib tunggal, VC doa bersama split-screen). |
| `proyek7/` | **Part 04 — Natal yang Tertunda** | ✅ Approved & pushed | Kak Vina (antagonis) menghasut orang tua Feil; Natal terpisah pertama; GrabCar ke Bandara Jakarta (CGK T3) → Bandara Manado (MDC) → `kamarCindyManado`. |
| `proyek8/` | **Part 05 — Jarak yang Belum Terasa & Keputusan Tengah Malam** | ✅ Selesai & pushed (`fd15d49`, 0 catatan `periksa`) | **34 shot · 586,9 detik (~9m 47d) · 92/92 VO sinkron 1:1.** Tokoh baru Kak Vero, ekspresi bertengkar aktif `marah`, 4 dunia baru Manado/LDR, 100% LDR Split-Screen, Shot 27 GrabCar sudah diperbaiki (nol tembus mobil). **Siap render Colab!** |
| `proyek9/` | **Part 06 — *(Berikutnya)*** | ⏳ Belum dimulai | Siap disalin dari `proyek8/` sebagai basis terbaru. |

> **Catatan folder lama:** Folder lokal `proyek/`, `proyek2/`, dan `proyek3/` (video 1–3 format cerita lepas sebelumnya) **tidak masuk GitHub dan jangan disentuh/diubah**.

### Format & Standar Teknis
- **Resolusi & FPS:** Vertikal 9:16 **`1080×1920`, 30 fps** (mode pratinjau cepat `cepat`: `540×960`, 15 fps).
- **Gaya Visual:** **"Senja Ilustrasi"** (Arah B) — proporsi kapsul ramping, outline tinta dongker tegas (`#262b38`), ACES Filmic Tone Mapping, PBR (procedural noise, normal/roughness), soft shadow, refraksi kaca, refleksi lantai, kabut volumetrik, dan emissive bloom.
- **Voice Over:** Setiap tokoh memakai suara terpisah dari rekaman Google Drive user (di-slice presisi + `loudnorm` ke `suara/*.mp3`), ditambah BGM dan SFX sesuai adegan.

---

## 2. Ringkasan Alur Cerita (Kontinuitas Part 01 → Part 05)

1. **Part 01 — Awal Cerita (`proyek4`):** Feil awalnya sibuk sendiri & tidak mencari pasangan. Teman-temannya mengenalkan Cindy lewat cerita hingga Feil penasaran, memulai chat, semakin dekat lewat pesan, dan resmi berpacaran (belum bertemu langsung).
2. **Part 02 — Secangkir Kopi (`proyek5`):** Cindy bekerja sebagai nail artist di Cibinong dan tinggal hanya beberapa rumah dari Feil. Feil membelikan secangkir kopi dan mengantarkannya ke tempat kerja Cindy — pertemuan langsung pertama mereka.
3. **Part 03 — Hari-Hari di Cibinong (`proyek6`):** 6–7 bulan kebersamaan di Cibinong (mal, Solaria, Timezone, Puncak, kafe, beli boneka). Mereka sepakat menikah **25 November 2027**, sehingga Feil mulai menabung. Meski berbeda keyakinan (Feil dulunya ateis, Cindy Kristen taat), Feil sesekali menemani ke gereja dan rutin video call doa bersama sebelum tidur. Di akhir, Cindy harus pulang ke Manado.
4. **Part 04 — Natal yang Tertunda (`proyek7`):** Feil & Cindy berencana merayakan Natal bersama di Manado dan sudah mendapat izin awal dari **Kak Vina** (bos Cindy & kerabat jauh). Mendekati keberangkatan, Kak Vina menghasut orang tua Feil dengan cerita buruk tentang Manado hingga Feil dilarang berangkat dan terpaksa membatalkan tiket. Kontrak kerja Cindy berakhir, Kak Vina memutus komunikasi, dan Feil mencarikan GrabCar + kerabat dekat bandara agar Cindy tidak sendirian pulang. Natal dijalani terpisah.
5. **Part 05 — Jarak yang Belum Terasa & Keputusan Tengah Malam (`proyek8`):**
   - Awal LDR masih hangat (VC tiap malam sampai tertidur). Cindy izin bekerja lagi di **toko retail di Manado** untuk membantu orang tua.
   - Perlahan komunikasi memendek, Cindy sering lembur malam di toko, beda paham soal tabungan masa depan, hingga sering bertengkar hebat dan nomor Feil sempat diblokir-buka. Cindy akhirnya menolak melanjutkan hubungan.
   - Feil terpukul bahkan saat bekerja sebagai **editor video & moderator live**. Ia curhat ke **Kak Vero** (salah satu dari 8 saudara Cindy, dekat dengan Feil) yang memberi nasihat tenang.
   - Sekitar pukul 9 malam seusai live, pikiran Feil tak karuan. Meski pribadi tertutup dan tak terbiasa bepergian jauh sendirian, Feil nekat berkemas, naik GrabCar ke Bandara Jakarta, dan terbang tengah malam ke Manado. Dari dalam pesawat ia mengabari Kak Vero, lalu Kak Vero memberi tahu Cindy.
   - Pukul 05:00–06:00 pagi Feil mendarat di Manado dan menginjakkan kaki di **Kota Manado (Boulevard Manado)**. Cindy mengirim chat: *"Kenapa kamu datang?"* / *"Kenapa harus datang jauh-jauh?"* — Feil menjawab ingin bicara langsung karena banyak hal belum selesai. **Cerita Part 05 berhenti tepat di pagi pertama Feil di Manado (belum bertemu langsung dengan Cindy di Part 05).**

---

## 3. Katalog Karakter (`proyek8/karakter.js`) & Ekspresi (`proyek8/gaya.js`)

### Pemeran Serial Feil & Cindy
| Key `KARAKTER` | Nama & Peran | Ciri Visual Terkunci | Prop Khusus |
|---|---|---|---|
| `feil` | **Feil** (Protagonis) | Tinggi `1.0`, kulit hangat, rambut `belahTengah` hitam (`#221c1a`), jaket bomber navy (`#2d4660`), chino gelap, sneaker, jam tangan | `hp`, `kopi` |
| `cindy` | **Cindy** (Protagonis) | Tubuh mungil (`0.91`), kulit cerah, **tidak berhijab**, bulu mata, rambut `panjang` cokelat gelap (`#3b261e`), kardigan hijau sage (`#6b8e78`), kulot krem, slip-on krem, jepit, tas selempang | `hp`, `kopi`, `tasBelanja` |
| `temanFeil` | **Teman Feil 1** | `0.99`, kulit sawo, rambut `jambul`, hoodie terakota (`#c86c49`), jeans, kanvas | — |
| `temanFeil2` | **Teman Feil 2** | `0.97`, rambut `undercut`, kemeja hijau, kacamata kotak | — |
| `vina` | **Kak Vina** (Antagonis — bos salon & kerabat jauh Cindy) | `0.97`, `antagonis: true` (eyeshadow smoky plum, eyeliner winged tajam, alis menukik, lipstik merah marun `#a81c3a`, tahi lalat), bob gelap, blazer marun (`#611830`), highwaist hitam, boots hitam | `anting`, `hp` |
| `ayahFeil` | **Ayah Feil** (Side character) | `1.02`, kumis, kerutan halus, rambut `belahSamping`, batik cokelat, celana formal, pantofel, kacamata kotak | `hp` |
| `ibuFeil` | **Ibu Feil** (Side character) | `0.93`, kerutan halus, bulu mata, rambut `cepol`, tunik dusty-rose, kulot gelap, flat shoes, kalung | `hp` |
| `vero` | **Kak Vero** (Kakak Cindy — support Feil) | `0.95`, mirip Cindy (kulit cerah, rambut cokelat gelap `#3d2820`, bulu mata) namun dewasa dengan `kuncirKuda`, kacamata bulat emas hangat, sweater dusty-lavender (`#8c6b88`), kulot navy, flat shoes, jam tangan | `hp` |

### 15 Ekspresi Tersedia (`GAYA.ekspresi`)
`tenang`, `senang`, `tertawa`, `penasaran`, `malu`, `terharu`, `sedih`, `kaget`, `kesal`, `bingung`, `lelah`, `bangga`, `sinis`, `licik`, **`marah`** *(baru di Part 05: alis menukik V tajam, kerutan dahi tegang, mata menyipit tajam, rona pipi tegang, mulut berdebat terbuka saat berbicara)*.

### Warga Kota & Katalog Pakaian
- `karakter.js` memuat 20+ template rambut, baju, celana/rok, sepatu, dan aksesoris.
- `warga.js` (`buatWargaKota` + `gerakWarga`) **selalu** memakai boneka resmi `buatTokoh` dan mengacak aset dari `karakter.js` agar tidak pernah ada warga duplikat atau gaya boneka berbeda.

---

## 4. Katalog Lengkap Dunia 3D (`proyek8/dunia*.js`)

- **`dunia.js`:** `perempatanKota`, `sudutRuko`, `dalamKedai`, `gudangSekolah`, `dalamGudang`, `tamanSepeda`, `terasRumah`, `lapanganFutsal`, `kamarAyah`, **`kamarFeil`** *(dilengkapi meja editor video/live, kasur `selonjor`, panel chat 3D `chatPanel`, dan prop `tasTravel`)*, **`kamarCindy`** *(kamar Cibinong)*, `tamanSenja`.
- **`dunia_baru.js` (Kota diperluas):** `malKota`, `warungKopi`, `warungBiasa`, `lapanganWarga`, `tamanKota`, `balaiDesa`.
- **`dunia_desa.js` (Desa dataran tinggi — siap pakai untuk part mendatang!):** `kebunSayur`, `jalanDesaTinggi`, `terasRumahDesa`, `warungDesa`, `sungaiJembatanDesa`, `bukitPandangDesa`.
- **`dunia_cibinong.js`:** `salonNailArt`, **`komplekCibinong`** *(jalanan aspal bersih, rumah Cibinong, MPV putih bersih `grabCar` tanpa papan atap di `z = 3.15`)*.
- **`dunia_part3.js`:** `restoranSolaria`, `arenaTimezone`, `puncakBogor`, `gerejaCibinong` *(salib tunggal & jalur bangku bersih)*, **`bandaraJakarta`** *(CGK T3)*, **`bandaraManado`** *(MDC)*, `tokoBoneka`.
- **`dunia_part4.js`:** `ruangTamuFeil` *(sofa & kursi dangkal anti-tembus)*, `butikBaju`, **`kamarCindyManado`** *(kamar Cindy di Manado, terpisah dari kamar Cibinong; punya prop `pohonNatal` yang bisa di-toggle!)*.
- **`dunia_part5.js`:**
  - **`tokoRetailManado`** (`BINTANG MART · MANADO`, rak produk penuh, kasir rendah, mode siang ramai / malam sepi via `warga`).
  - **`kotaManado`** (`BOULEVARD MANADO`, jalan aspal pesisir, pohon kelapa tropis, kafe Kopi Manado & Tinutuan, laut Teluk Manado, dan siluet **Pulau Manado Tua**).
  - **`kabinPesawat`** (interior kabin pesawat malam, jendela oval berbintang, kursi dangkal anti-tembus).
  - **`kamarVero`** (ruang santai sage-krem hangat, rak buku, lampu lantai, sofa dangkal anti-tembus).

---

## 5. Aturan Kualitas Wajib & Koordinat Terverifikasi (Anti-Bug)

1. **Duduk di kasur WAJIB `selonjor: true`:**
   - `kamarFeil`: `{ pos: [-2.25, 0, -0.95], duduk: 0.57, selonjor: true }`
   - `kamarCindyManado`: `{ pos: [-0.10, 0, -0.95], duduk: 0.53, selonjor: true }` (dan **WAJIB** set `if (dunia.pohonNatal) dunia.pohonNatal.visible = false;` untuk semua episode setelah Natal!).
2. **Duduk di kursi / meja kerja / pesawat / sofa (anti kaki tembus):**
   - `kamarFeil` meja editor: `{ pos: [2.05, 0, -1.04], duduk: 0.46 }`, `arah: -136`, kamera `[-0.30, 1.48, -1.45] -> [2.04, 1.08, -1.22], fov: 46`.
   - `kamarVero` sofa: `{ pos: [0.0, 0, -0.88], duduk: 0.43 }`.
   - `kabinPesawat` kursi jendela: `{ pos: [-0.52, 0, -0.34], duduk: 0.45 }`.
   - Jika membuat kursi/sofa baru, buat dudukan dangkal (`depth = 0.42–0.46m`) dan dudukkan tokoh sedikit ke depan dari tepi dudukan.
3. **GrabCar di `komplekCibinong`:**
   - **Tanpa** papan tulisan "GrabCar" di atas atap.
   - Jalur aspal resmi di **`z = 3.15`**, **`grabCar.rotation.y = 0`** (sudah berputar `+90°` di dalam `dunia_cibinong.js`!). Jangan pernah putar `-Math.PI/2` atau taruh di trotoar (`z < 2.2`).
4. **Split-Screen & Subtitle (`mesin/panggung.js`):**
   - Mendukung `mode: 'vc'` (`VIDEO CALL`), `'telpon'` (`TELEPON`), `'doa'` (`VIDEO CALL · DOA`), `'chat'` (`CHAT · ONLINE`), `'chatBlokir'` (`CHAT · DIBLOKIR`), dan `'ldr'` (tanpa HUD bar).
   - Subtitle pada Split-Screen **otomatis di tengah (`0.50`)**; pada layar penuh di posisi normal (`0.74`).
5. **Konvensi Engine (`mesin/gerak.js` & `mesin/kerangka.js`):**
   - Pose tangan valid **hanya**: `'turun'`, `'depan'`, `'pegang'`, `'ketik'`, `'dada'`, `'pinggang'`, `'dagu'`, `'tunjuk'`, `'lambai'`, `'angkat'`.
   - Urutan argumen `jalanKe`: `jalanKe(t, mulai, selesai, dari, ke, arahAkhir)`.
   - Bentuk valid `pasang()`: `'balok'`, `'kapsul'`, `'bulat'`, `'prisma'`, `'kertas'` (untuk kerucut gunakan `THREE.ConeGeometry`).
6. **Audit Wajib Sebelum Push:**
   - Jalankan `node alat.mjs suara && node alat.mjs periksa` → **harus `Tidak ada catatan.` (0 warning)**.
   - Render lembar verifikasi karakter baru + lembar 12 panel adegan kunci dan periksa secara visual.
   - **Jangan pernah commit symlink `node_modules`** (`rm -f proyekX/node_modules` sebelum `git add`).
   - **Jangan pernah menulis atau meng-commit API key / rahasia** ke repositori GitHub.

---

## 6. Panduan Render GPU di Google Colab

1. Buka notebook langsung dari GitHub di Google Colab:  
   `https://colab.research.google.com/github/tengkuthufeiladdausy-cyber/muse/blob/main/proyek8/render_gpu_colab.ipynb`
2. Pastikan Runtime: **GPU T4** (`Runtime → Change runtime type → T4 GPU`).
3. Jalankan berurutan **Sel 1 → Sel 5**:
   - **Sel 2:** Pilih dropdown `PROYEK` (`proyek8` untuk Part 05, atau `proyek7`/`proyek6`/`proyek5`/`proyek4` untuk part sebelumnya).
   - **Sel 3:** Uji WebGL + preview `THUMBNAIL.jpg` otomatis sebelum render penuh.
   - **Sel 4:** Render pratinjau cepat (`cepat`, 540×960 15fps) atau final (`1080×1920 30fps`).
   - **Sel 5:** Otomatis simpan MP4 + Thumbnail ke Google Drive.

### Arsip Link Folder Audio Google Drive (Referensi)
- **Part 01:** `https://drive.google.com/drive/folders/1IdvrpmqVkM6jFx_lhGL_-PA2aonwvF8w?usp=sharing`
- **Part 02:** `https://drive.google.com/drive/folders/1bi1SGbRhj0zKd4WT5VCMyXV5CB0cGyin?usp=sharing`
- **Part 03:** `https://drive.google.com/drive/folders/1aHIJVX-r5dAfx-2p5psz9ChHv4ldslBU?usp=sharing`
- **Part 04:** `https://drive.google.com/drive/folders/1mpoAeVt5x0swVkkrhEoNUCtXCNCm-exe?usp=sharing`
- **Part 05:** `https://drive.google.com/drive/folders/1Qh6HgBT896Q6bvGk9CHGYk6iZmeW2ZGj?usp=sharing`

---

## 7. Cara Melanjutkan Proyek di Sesi Baru / Ganti Perangkat

Jika login habis, buka chat baru, atau pindah perangkat, cukup pastikan repo `tengkuthufeiladdausy-cyber/muse` dan plugin **GitHub + Google Drive** terhubung, lalu kirim pesan singkat seperti ini:

> *"Baca dulu `CATATAN_PROYEK.md` di repo `muse` untuk semua aturan, karakter, dunia, dan status Part 01–05. Sekarang kita lanjut ke **Part 06 (`proyek9/`, salin dasar dari `proyek8/`)** dengan naskah dan folder audio Google Drive berikut..."*
