# Catatan Perbaikan Part 01 & Integrasi Render GPU Google Colab

Status: **SEMUA 4 PERBAIKAN VISUAL SELESAI & TERVERIFIKASI (`periksa`: 23 shot, 172.7 detik, 0 catatan)** + **Siap Render GPU Google Colab**.

## Daftar Perbaikan Visual (Selesai & Terverifikasi)
- [x] **1. Posisi Kursi Tidak Lagi Menyamping (`warungKopi`, `kamarFeil`, `terasRumahDesa`)**
  - `proyek4/dunia_baru.js` (`warungKopi`): Semua 6 kursi di 3 meja bundar kini menggunakan `kelompok()` yang diputar `±80°` menghadap meja, tinggi permukaan atas dudukan tepat `y = 0.48`, sandaran tepat di belakang punggung (`local z = -0.22`). Semua 4 NPC pengunjung kafe juga disejajarkan ke koordinat & sudut kursi (`±80°`, `yKursi: 0.50`).
  - `proyek4/cerita.js` (Shot 1, Shot 3–9, Shot 16): Feil, Teman, dan Cindy disejajarkan tepat di atas kursi (`±80°`, `duduk: 0.50`).
  - `proyek4/dunia.js` (`kamarFeil`) & `proyek4/dunia_desa.js` (`terasRumahDesa`): Kursi kerja Feil diturunkan ke permukaan `y = 0.48` dan kursi teras desa diputar `±80°` menghadap meja untuk Part 02+.
- [x] **2. Duduk di Bangku Depan Bookstore Tidak Tembus & Kaki Tidak Tenggelam (`malKota`)**
  - `proyek4/dunia_baru.js` (`malKota`): Kedalaman bangku kayu disesuaikan menjadi `0.44m` dengan permukaan atas tepat `y = 0.38` (`center y = 0.34, tebal = 0.08`) agar betis & kaki turun bebas di depan tepi papan kayu, dan jalur jalan 2 NPC (`seed 505`, `seed 507`) digeser ke koridor tengah atrium agar tidak menghalangi kamera Shot 17.
  - `proyek4/cerita.js` (Shot 17): Feil duduk bersih di atas papan bangku (`pos: [-3.10, 0, -8.27], arah: 18, duduk: 0.40`) dengan paha di atas papan dan betis/sepatu bebas di depan tepi bangku tanpa tenggelam.
- [x] **3. Outline Karakter Utuh & Tidak Putus-Putus**
  - `proyek4/gaya.js`: Ketebalan outline ditingkatkan dari `0.011` menjadi `0.0145`.
  - `proyek4/mesin/kerangka.js`: Mengganti metode scaling kotak + `polygonOffsetFactor: 1` dengan ekstrusi normal rata-rata per verteks (`geometriGaris`) pada sisi `BackSide` tanpa `polygonOffset` positif sehingga sudut dan lekukan selalu tersambung solid.
- [x] **4. Kacamata Solid & Tidak Terputus**
  - `proyek4/karakter.js` (`kacamataBulat`, `kacamataKotak`, `kacamataHitam`): Bingkai dimajukan ke `z = kd/2 + 0.032` (bebas dari lapisan outline kepala), ketebalan bingkai diperkuat (`t = 0.018`), sudut saling mengunci (`w + t`, `h + t`), serta ditambahkan engsel penyambung ke tangkai samping telinga.

## Integrasi Render GPU Google Colab
- [x] `proyek4/alat.mjs`: Ditambahkan dukungan `GPU_RENDER=1` (backend WebGL NVIDIA `gl-egl` / `vulkan` / `egl`), `RENDER_WORKERS`, dan `BUDGET_SECS` tanpa mengganggu mode CPU lokal.
- [x] `proyek4/render_gpu_colab.ipynb`: Notebook Colab siap pakai (deteksi GPU otomatis, pasang Node 22 + Playwright + FFmpeg, auto-pilih backend WebGL GPU tercepat, render 1080×1920 30fps, dan simpan otomatis ke Google Drive `MyDrive/Muse_Part01_Final/`).
- [x] `.gitignore`: Mengecualikan `node_modules/` dan cache render sementara agar push ke GitHub bersih dan ringan.
