// Alat proyek. Pakai:  node alat.mjs <perintah>
//   referensi          referensi.jpg: semua isi folder referensi/ dalam satu gambar bernomor
//   karakter [nama]    karakter.jpg: 4 sisi, jalan, duduk, semua ekspresi
//   dunia [nama]       dunia.jpg: 3 sudut kamera untuk tiap cahaya
//   lihat              putar cerita di browser (http://localhost:5173)
//   periksa            cari shot terlalu pendek, dialog bertabrakan, tokoh menembus
//   lembar             lembar.jpg: 2 gambar dari tiap shot
//   naskah             daftar kalimat dan nama file suaranya
//   tts gratis         buat suara dari suara bawaan Windows atau Mac
//   tts elevenlabs     hitung pemakaian karakter; tambah --ya untuk membuatnya (perlu ELEVENLABS_API_KEY)
//   suara              ukur panjang semua file suara, supaya gerak dan subtitle pas
//   video              hasil/v1.mp4, lalu v2, v3 (versi lama tidak ditimpa)
//   thumbnail 12.5     THUMBNAIL.jpg dari detik itu, tanpa subtitle
//   siap               kumpulkan video terakhir, thumbnail, dan UPLOAD.md di SIAP_UPLOAD/
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const SINI = path.dirname(fileURLToPath(import.meta.url)), SUARA = path.join(SINI, 'suara'), [perintah = '', arg = '', ...sisa] = process.argv.slice(2), EXT = /\.(mp3|wav|m4a|ogg)$/i;
const JENIS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg' };
// Hanya file yang dipakai halaman yang disajikan, dan hanya untuk komputer ini.
const boleh = (u) => /^\/(gaya|karakter|dunia|dunia_baru|dunia_desa|dunia_cibinong|dunia_part\d+|cerita|mobil|motor_sepeda|warga|efek)\.js$/.test(u) || u.startsWith('/mesin/') || u.startsWith('/suara/');
const server = http.createServer((q, s) => { let u; try { u = path.posix.normalize(decodeURIComponent(q.url.split('?')[0])); } catch { s.writeHead(400); return s.end(); } if (u === '/') { s.writeHead(302, { Location: '/mesin/index.html' }); return s.end(); } const p = path.join(SINI, u); if (!boleh(u) || !p.startsWith(SINI + path.sep) || !fs.existsSync(p) || !fs.statSync(p).isFile()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': JENIS[path.extname(p).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(p).pipe(s); });
const buka = (port) => new Promise((ya, tidak) => { server.once('error', tidak); server.listen(port, '127.0.0.1', () => ya(server.address().port)); });
const catatan = () => { try { return JSON.parse(fs.readFileSync(path.join(SUARA, 'durasi.json'), 'utf8')); } catch { return {}; } };

async function ffmpeg() { if (process.env.FFMPEG) return process.env.FFMPEG; if (process.env.USE_NVENC === '1' && spawnSync('ffmpeg', ['-version']).status === 0) return 'ffmpeg'; try { const m = await import('ffmpeg-static'); if (m.default && fs.existsSync(m.default)) return m.default; } catch { /* coba yang sudah ada di komputer */ } if (spawnSync('ffmpeg', ['-version']).status === 0) return 'ffmpeg'; throw new Error('Pustaka video belum terpasang. Jalankan: npm install'); }
const isGpu = process.env.GPU_RENDER === '1';
const isHeaded = process.env.GPU_HEADED === '1';
const browserArgs = () => {
  if (!isGpu) return ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--no-sandbox', '--disable-dev-shm-usage'];
  const backend = process.env.GPU_BACKEND || 'gl-egl';
  if (backend === 'swiftshader') return ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--disable-dev-shm-usage'];
  const baseGpu = ['--enable-webgl', '--ignore-gpu-blocklist', '--disable-gpu-sandbox', '--no-sandbox', '--disable-dev-shm-usage', ...(isHeaded ? ['--ozone-platform=x11'] : [])];
  if (backend === 'gl') return ['--use-gl=angle', '--use-angle=gl', ...baseGpu];
  if (backend === 'vulkan') return ['--use-gl=angle', '--use-angle=vulkan', '--enable-features=Vulkan', ...baseGpu];
  if (backend === 'gl-egl') return ['--use-gl=angle', '--use-angle=gl-egl', ...baseGpu];
  if (backend === 'gles-egl') return ['--use-gl=angle', '--use-angle=gles-egl', ...baseGpu];
  if (backend === 'desktop') return ['--use-gl=egl', ...baseGpu];
  return ['--use-gl=angle', '--use-angle=egl', ...baseGpu];
};
const browserChannels = () => {
  const ch = process.env.GPU_CHANNEL;
  if (ch === 'chrome') return [{ channel: 'chrome' }, { channel: 'chromium' }, {}];
  if (ch === 'chromium') return [{ channel: 'chromium' }, { channel: 'chrome' }, {}];
  if (ch === 'default') return [{}, { channel: 'chrome' }];
  if (isGpu && isHeaded) return [{ channel: 'chrome' }, {}];
  if (isGpu) return [{ channel: 'chrome' }, { channel: 'chromium' }, {}];
  return [{ channel: 'chrome' }, { channel: 'chromium' }, { channel: 'msedge' }, {}];
};
const launchBrowser = async (pw) => {
  const args = browserArgs();
  const useSwift = !isGpu || process.env.GPU_BACKEND === 'swiftshader';
  const extra = useSwift
    ? {}
    : { headless: !isHeaded, ignoreDefaultArgs: ['--use-angle=swiftshader-webgl', '--enable-unsafe-swiftshader'] };
  let salah;
  for (const o of browserChannels()) {
    try { return await pw.chromium.launch({ ...o, ...extra, args }); } catch (e) { salah = e; }
  }
  throw new Error('Chrome atau Edge tidak ditemukan. Jalankan: npx playwright-core install chromium\n' + salah.message.split('\n')[0]);
};
let browser; async function bukaBrowser() {
  let pw; try { pw = await import('playwright-core'); } catch { throw new Error('Pustaka belum terpasang. Jalankan: npm install'); }
  browser = await launchBrowser(pw);
  return browser;
}
async function halaman(perluCerita, cepat = false) {
  await bukaBrowser(); const h = await browser.newPage(); const q = `?alat${cepat ? '&cepat' : ''}${process.env.GPU_NOAA === '1' ? '&noaa' : ''}`; await h.goto(`http://127.0.0.1:${await buka(0)}/mesin/index.html${q}`); await h.waitForFunction(() => window.siap || window.galat, null, { timeout: 90000 }); const g = await h.evaluate(() => window.galat); if (g) throw new Error(g.replace(/^Uncaught Error: /, '')); if (perluCerita) { const b = await h.evaluate(() => window.CB.belumSiap()); if (b.length) throw new Error('Cerita belum siap:\n- ' + b.join('\n- ')); } return h;
}
const simpan = (nama, u) => { fs.writeFileSync(path.join(SINI, nama), Buffer.from(u.split(',')[1], 'base64')); console.log('Selesai: ' + nama); };
async function periksa(h) { const r = await h.evaluate(() => window.CB.periksa()); console.log(`${r.shot} shot, ${r.detik.toFixed(1)} detik.`); console.log(r.catatan.length ? r.catatan.map((c) => '- ' + c).join('\n') : 'Tidak ada catatan.'); return r; }

async function ukurSuara(dialog) { const ff = await ffmpeg(), lama = catatan(), hasil = {}; for (const f of fs.readdirSync(SUARA).filter((n) => EXT.test(n)).sort()) { const m = String(spawnSync(ff, ['-hide_banner', '-i', path.join(SUARA, f)]).stderr).match(/Duration: (\d+):(\d+):([\d.]+)/), k = f.replace(EXT, ''); if (!m) { console.log(`${f}: tidak bisa dibaca`); continue; } const ubah = Math.round(fs.statSync(path.join(SUARA, f)).mtimeMs), d = dialog.find((q) => q.file === k); hasil[k] = { nama: f, detik: +(m[1] * 3600 + m[2] * 60 + +m[3]).toFixed(2), ubah, teks: lama[k]?.ubah === ubah ? lama[k].teks : d?.teks }; } fs.writeFileSync(path.join(SUARA, 'durasi.json'), JSON.stringify(hasil, null, 1)); const kurang = dialog.filter((d) => !hasil[d.file]); console.log(`${dialog.length - kurang.length} dari ${dialog.length} kalimat sudah punya suara.` + (kurang.length ? ' Belum ada: ' + kurang.map((d) => d.file).join(', ') : '')); }

function suaraWindows(daftar, tujuan) {
  const js = path.join(os.tmpdir(), `cerita-tts-${process.pid}.json`), ps = js.replace('.json', '.ps1'); fs.writeFileSync(js, JSON.stringify({ tujuan, bahasa: process.env.TTS_BAHASA || 'id', daftar }));
  fs.writeFileSync(ps, '\ufeff' + String.raw`param($berkas)
$ErrorActionPreference = 'Stop'
$d = Get-Content -Raw -Encoding UTF8 $berkas | ConvertFrom-Json
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]
[void][Windows.Storage.Streams.DataReader,Windows.Storage.Streams,ContentType=WindowsRuntime]
$as = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation${'`'}1' })[0]
function Tunggu($op, $jenis) { $t = $as.MakeGenericMethod($jenis).Invoke($null, @($op)); $t.Wait(); $t.Result }
$semua = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices
$cocok = @($semua | Where-Object { $_.Language -like ($d.bahasa + '*') })
if ($cocok.Count -eq 0) { Write-Output 'TIDAK_ADA_SUARA'; exit 3 }
foreach ($b in $d.daftar) {
  $s = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
  $v = @($semua | Where-Object { $b.suara -and $_.DisplayName -like ('*' + $b.suara + '*') })
  if ($v.Count -gt 0) { $s.Voice = $v[0] } else { $s.Voice = $cocok[0] }
  if ($b.cepat) { $s.Options.SpeakingRate = [double]$b.cepat }
  if ($b.nada) { $s.Options.AudioPitch = [double]$b.nada }
  $st = Tunggu ($s.SynthesizeTextToStreamAsync($b.teks)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
  $r = New-Object Windows.Storage.Streams.DataReader($st.GetInputStreamAt(0))
  [void](Tunggu ($r.LoadAsync([uint32]$st.Size)) ([uint32]))
  $isi = New-Object byte[] $st.Size
  $r.ReadBytes($isi)
  [IO.File]::WriteAllBytes((Join-Path $d.tujuan ($b.file + '.wav')), $isi)
  Write-Output ($b.file + '  ' + $s.Voice.DisplayName)
}
`); const r = spawnSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ps, js], { encoding: 'utf8' }); fs.rmSync(js, { force: true }); fs.rmSync(ps, { force: true });
  if (r.status === 3) throw new Error('Suara Indonesia belum ada di Windows ini. Pasang lewat Pengaturan > Waktu & bahasa > Bahasa & wilayah > Tambahkan bahasa > Indonesia, centang "Teks ke ucapan", lalu jalankan lagi.'); if (r.status !== 0) throw new Error('Suara Windows gagal: ' + (r.stderr || r.stdout).trim().slice(0, 400)); console.log(r.stdout.trim());
}
function suaraMac(daftar, tujuan, ff) { const ada = spawnSync('say', ['-v', '?'], { encoding: 'utf8' }).stdout || '', b = ada.split('\n').find((l) => /\bid_ID\b/.test(l)); if (!b) throw new Error('Suara Indonesia belum ada di Mac ini. Pasang lewat System Settings > Accessibility > Spoken Content > System Voice > Manage Voices > Indonesian.'); const bawaan = b.split(/\s{2,}/)[0].trim(); for (const d of daftar) { const a = path.join(tujuan, d.file + '.aiff'), r = spawnSync('say', ['-v', d.suara || bawaan, ...(d.cepat ? ['-r', String(Math.round(175 * d.cepat))] : []), '-o', a, d.teks]); if (r.status !== 0) throw new Error('Perintah say gagal untuk ' + d.file); spawnSync(ff, ['-y', '-v', 'error', '-i', a, path.join(tujuan, d.file + '.wav')]); fs.rmSync(a, { force: true }); console.log(d.file); } }
async function suaraEleven(daftar, tujuan) {
  const jumlah = daftar.reduce((a, d) => a + d.teks.length, 0), tanpa = [...new Set(daftar.filter((d) => !d.suara).map((d) => d.siapa))]; console.log(`${daftar.length} kalimat, ${jumlah} karakter teks.`); if (tanpa.length) throw new Error(`Isi voice ID untuk: ${tanpa.join(', ')}. Contoh di cerita.js: suara: { ${tanpa[0]}: { elevenlabs: 'VOICE_ID' } }`); if (!sisa.includes('--ya')) return console.log('Belum dibuat, supaya kreditmu tidak terpakai tanpa sengaja. Kalau setuju: node alat.mjs tts elevenlabs --ya'), false;
  const model = process.env.ELEVENLABS_MODEL || 'eleven_v4', kunci = process.env.ELEVENLABS_API_KEY; if (!kunci) throw new Error('ELEVENLABS_API_KEY belum diatur di terminal ini. Jangan tulis kuncinya di file atau di obrolan.');
  for (const d of daftar) { const r = await fetch(`${process.env.ELEVENLABS_URL || 'https://api.elevenlabs.io'}/v1/text-to-speech/${encodeURIComponent(d.suara)}?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': kunci, 'Content-Type': 'application/json' }, body: JSON.stringify({ text: (d.gaya && /v3|v4/.test(model) ? `[${d.gaya}] ` : '') + d.teks, model_id: model, ...(d.cepat ? { voice_settings: { speed: d.cepat } } : {}) }) }); if (!r.ok) throw new Error(`ElevenLabs menolak ${d.file} (${r.status}): ${(await r.text()).slice(0, 300)}\nFile sebelumnya sudah tersimpan dan tidak akan dibuat ulang.`); fs.writeFileSync(path.join(tujuan, d.file + '.mp3'), Buffer.from(await r.arrayBuffer())); console.log(d.file); }
}
async function tts(h) {
  const { dialog, suara } = await h.evaluate(() => ({ dialog: window.CB.dialog, suara: window.CB.suara })), ada = new Set(fs.readdirSync(SUARA).filter((f) => EXT.test(f)).map((f) => f.replace(EXT, ''))); if (!['gratis', 'elevenlabs'].includes(arg)) throw new Error('Pilih: node alat.mjs tts gratis   atau   node alat.mjs tts elevenlabs'); const daftar = dialog.filter((d) => !ada.has(d.file)).map((d) => { const s = suara[d.siapa] || {}; return { file: d.file, siapa: d.siapa, teks: d.teks, suara: s[arg] || '', cepat: s.cepat || 0, nada: s.nada || 0, gaya: d.nada }; });
  if (!daftar.length) console.log('Semua kalimat sudah punya file suara. Hapus file yang ingin dibuat ulang.'); else if (arg === 'elevenlabs') { if (await suaraEleven(daftar, SUARA) === false) return; } else if (process.platform === 'win32') suaraWindows(daftar, SUARA); else if (process.platform === 'darwin') suaraMac(daftar, SUARA, await ffmpeg()); else throw new Error('Suara bawaan hanya ada untuk Windows dan Mac. Di Linux, rekam sendiri atau pakai ElevenLabs.'); await ukurSuara(dialog);
}
const versi = () => { const d = path.join(SINI, 'hasil'); return fs.existsSync(d) ? fs.readdirSync(d).map((f) => +(f.match(/^v(\d+)\.mp4$/) || [])[1]).filter(Boolean).sort((a, b) => a - b) : []; };
function siap() { const v = versi().pop(); if (!v) throw new Error('Belum ada video. Jalankan: node alat.mjs video'); const cv = path.join(SINI, 'hasil', 'catatan.json'), ct = fs.existsSync(cv) ? JSON.parse(fs.readFileSync(cv, 'utf8'))[`v${v}.mp4`] : null; if (ct && ct !== 'suara lengkap' && arg !== '--bisu') throw new Error(`v${v} belum siap: ${ct} Masukkan suaranya lalu jalankan video lagi. Kalau videonya memang tanpa suara: node alat.mjs siap --bisu`); const t = path.join(SINI, 'SIAP_UPLOAD'), kurang = []; fs.mkdirSync(t, { recursive: true }); fs.copyFileSync(path.join(SINI, 'hasil', `v${v}.mp4`), path.join(t, 'VIDEO.mp4')); for (const f of ['THUMBNAIL.jpg', 'UPLOAD.md']) fs.existsSync(path.join(SINI, f)) ? fs.copyFileSync(path.join(SINI, f), path.join(t, f)) : kurang.push(f); console.log(`SIAP_UPLOAD/ berisi versi v${v}.` + (kurang.length ? ' Belum ada: ' + kurang.join(', ') : ' Lengkap.')); }
async function video(h, cepat = false) {
  const ff = await ffmpeg(), nama = cepat ? 'pratinjau.mp4' : `v${(versi().pop() || 0) + 1}.mp4`; fs.mkdirSync(path.join(SINI, 'hasil'), { recursive: true }); const cek = await periksa(h), tanpaSuara = cek.catatan.find((c) => /belum punya suara/.test(c)); const { TOTAL, FPS, audio } = await h.evaluate(() => ({ TOTAL: window.CB.TOTAL, FPS: window.CB.FPS, audio: window.CB.audio })), detik = TOTAL / FPS, ada = (f) => fs.existsSync(path.join(SUARA, f)), isi = audio.isi.filter((e) => ada(e.file)), hilang = audio.isi.filter((e) => !ada(e.file)); if (hilang.length) console.log('File belum ada, dilewati: ' + hilang.map((e) => e.file).join(', ')); const musik = audio.musik && ada(audio.musik.file) ? audio.musik : null;
  const mulai = Date.now(), maxWorkers = +(process.env.RENDER_WORKERS || (isGpu ? 4 : 2)), nProc = Math.min(maxWorkers, Math.max(1, os.cpus().length), TOTAL), urlH = h.url();
  const maxFramesPerSeg = cepat ? 200 : (isGpu ? 150 : 45);
  const nSeg = Math.max(nProc, Math.ceil(TOTAL / maxFramesPerSeg));
  const segSize = Math.ceil(TOTAL / nSeg);
  const cacheDir = path.join(SINI, 'hasil', `.cache_${nama.replace(/\.mp4$/, '')}`);
  fs.mkdirSync(cacheDir, { recursive: true });
  const segList = [];
  for (let i = 0; i < nSeg; i++) {
    const a0 = i * segSize, b0 = Math.min(TOTAL, a0 + segSize);
    if (a0 < b0) segList.push({ idx: i, a0, b0, file: path.join(cacheDir, `seg_${String(i).padStart(3, '0')}.mp4`) });
  }
  const pending = segList.filter((s) => !fs.existsSync(s.file) || fs.statSync(s.file).size < 1024);
  const budgetMs = (+process.env.BUDGET_SECS || (isGpu ? 3600 : 400)) * 1000;
  let cursor = 0, doneInRun = 0;

  const useNvenc = process.env.USE_NVENC === '1';
  async function renderOneSeg(pg, seg) {
    const tSeg = Date.now();
    const tmpOut = seg.file + '.tmp.mp4';
    const encArgs = useNvenc
      ? ['-c:v', 'h264_nvenc', '-preset', cepat ? 'p1' : 'p4', '-rc', 'vbr', '-cq', cepat ? '24' : '18', '-b:v', '0']
      : ['-c:v', 'libx264', '-preset', cepat ? 'veryfast' : 'fast', '-crf', cepat ? '23' : '17'];
    const p = spawn(ff, ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', 'scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709,format=yuv420p', ...encArgs, '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', tmpOut], { stdio: ['pipe', 'inherit', 'inherit'] });
    const selesai = new Promise((ya, tidak) => { p.on('error', tidak); p.on('close', (c) => c ? tidak(new Error(`Segmen ${seg.idx} gagal, kode ${c}`)) : ya()); });
    selesai.catch(() => {}); p.stdin.on('error', () => {});
    for (let f = seg.a0; f < seg.b0 && p.exitCode === null; f++) {
      const u = await pg.evaluate((k) => window.CB.jpeg(k), f);
      if (!p.stdin.write(Buffer.from(u.split(',')[1], 'base64'))) await Promise.race([new Promise((r) => p.stdin.once('drain', r)), selesai]);
    }
    p.stdin.end(); await selesai;
    fs.renameSync(tmpOut, seg.file);
    doneInRun++;
    const totalDone = segList.length - pending.length + doneInRun;
    console.log(`Segmen ${seg.idx + 1}/${segList.length} selesai (${Math.round((Date.now() - tSeg) / 1000)} dtk) — Total ${totalDone}/${segList.length} (${Math.round((Date.now() - mulai) / 1000)} dtk)`);
  }

  async function workerLoop(workerId, reusePage) {
    let br = null, pg = reusePage;
    try {
      while (cursor < pending.length) {
        if (doneInRun >= nProc && (Date.now() - mulai) >= budgetMs) break;
        const seg = pending[cursor++];
        if (!pg) {
          const pw = await import('playwright-core');
          br = await launchBrowser(pw);
          pg = await br.newPage();
          await pg.goto(urlH);
          await pg.waitForFunction(() => window.siap || window.galat, null, { timeout: 90000 });
        }
        await renderOneSeg(pg, seg);
      }
    } finally {
      if (br) await br.close().catch(() => {});
    }
  }

  if (pending.length) {
    const glInfo = await h.evaluate(() => {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return { vendor: 'NO_WEBGL', renderer: 'NO_WEBGL' };
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      return {
        vendor: ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR),
        renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      };
    });
    console.log(`WebGL Active -> Vendor: ${glInfo.vendor} | Renderer: ${glInfo.renderer}`);
    console.log(`Melanjutkan render ${pending.length} segmen tersisa (${segList.length - pending.length}/${segList.length} sudah selesai) dengan ${nProc} worker paralel (${isGpu ? 'GPU WebGL' : 'CPU SwiftShader'})...`);
    await Promise.all(Array.from({ length: Math.min(nProc, pending.length) }, (_, i) => workerLoop(i, i === 0 ? h : null)));
  }

  const sisaSeg = segList.filter((s) => !fs.existsSync(s.file) || fs.statSync(s.file).size < 1024);
  if (sisaSeg.length) {
    console.log(`TERSIMPAN SEMENTARA: ${segList.length - sisaSeg.length}/${segList.length} segmen selesai dalam ${Math.round((Date.now() - mulai) / 1000)} dtk. Jalankan perintah yang sama lagi untuk melanjutkan.`);
    return;
  }

  const listPath = path.join(cacheDir, 'list.txt');
  fs.writeFileSync(listPath, segList.map((s) => `file '${s.file.replace(/'/g, "'\\''")}'`).join('\n'));
  const a = ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', listPath], s = [], l = [];
  let n = 1;
  for (const e of isi) { a.push('-i', path.join(SUARA, e.file)); s.push(`[${n}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${e.volume},adelay=${Math.round(e.pada * 1000)}:all=1[a${n}]`); l.push(`[a${n++}]`); }
  if (musik) { a.push('-stream_loop', '-1', '-i', path.join(SUARA, musik.file)); s.push(`[${n}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${musik.volume ?? 0.18},atrim=0:${detik},afade=t=in:d=1,afade=t=out:st=${Math.max(0, detik - 2)}:d=2[a${n}]`); l.push(`[a${n}]`); }
  if (l.length) { s.push(`${l.join('')}amix=inputs=${l.length}:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad[s]`); a.push('-filter_complex', s.join(';'), '-map', '0:v', '-map', '[s]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k'); }
  else { a.push('-map', '0:v', '-c:v', 'copy'); }
  a.push('-t', String(detik), '-movflags', '+faststart', path.join(SINI, 'hasil', nama));
  const mx = spawnSync(ff, a, { stdio: 'inherit' });
  if (mx.status !== 0) throw new Error('Penggabungan video & audio gagal, kode ' + mx.status);
  fs.rmSync(cacheDir, { recursive: true, force: true });
  if (!cepat) { const cv = path.join(SINI, 'hasil', 'catatan.json'), cl = fs.existsSync(cv) ? JSON.parse(fs.readFileSync(cv, 'utf8')) : {}; cl[nama] = tanpaSuara || 'suara lengkap'; fs.writeFileSync(cv, JSON.stringify(cl, null, 1)); }
  console.log(`Selesai: hasil/${nama}, ${detik.toFixed(1)} detik, dibuat dalam ${Math.round((Date.now() - mulai) / 1000)} detik.${(isi.length || musik) ? '' : ' Video ini belum bersuara.'}`);
}
async function referensi() {
  const akar = path.join(SINI, 'referensi'); if (!fs.existsSync(akar)) throw new Error('Folder referensi/ belum ada di proyek ini.'); const GBR = /\.(jpe?g|png|webp|gif|bmp|avif)$/i, VID = /\.(mp4|mov|webm|m4v|mkv)$/i, isi = [], lain = []; for (const d of fs.readdirSync(akar, { recursive: true, withFileTypes: true })) { if (!d.isFile()) continue; const p = path.join(d.parentPath || d.path, d.name), r = path.relative(akar, p).split(path.sep).join('/'); if (GBR.test(r) || VID.test(r)) isi.push({ p, r }); else if (!/(^|\/)(taruh-di-sini|BACA_DULU|ceritaku)\.txt$|^\.|Thumbs\.db|desktop\.ini|\.DS_Store/i.test(r)) lain.push(r); } isi.sort((a, b) => a.r.localeCompare(b.r, 'en', { numeric: true })); if (!isi.length) throw new Error('Folder referensi/ belum berisi gambar atau video.');
  const pakai = isi.slice(0, 24), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'referensi-')), ubin = []; try { for (const [i, f] of pakai.entries()) { const no = String(i + 1).padStart(2, '0'), jenis = { jpg: 'jpeg', jpeg: 'jpeg' }[path.extname(f.p).slice(1).toLowerCase()] || path.extname(f.p).slice(1).toLowerCase(), g = []; if (VID.test(f.p)) { const ff = await ffmpeg(), m = String(spawnSync(ff, ['-hide_banner', '-i', f.p]).stderr).match(/Duration: (\d+):(\d+):([\d.]+)/), dt = m ? m[1] * 3600 + m[2] * 60 + +m[3] : 1; for (const u of [0.05, 0.35, 0.65, 0.92]) { const o = path.join(tmp, `${no}_${u}.jpg`); spawnSync(ff, ['-y', '-v', 'error', '-ss', String(dt * u), '-i', f.p, '-frames:v', '1', '-vf', 'scale=480:-2', o]); if (fs.existsSync(o)) g.push('data:image/jpeg;base64,' + fs.readFileSync(o).toString('base64')); } } else g.push(`data:image/${jenis};base64,` + fs.readFileSync(f.p).toString('base64')); ubin.push({ no, r: f.r, g }); console.log(`${no}  ${f.r}`); } } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  const h = await (await bukaBrowser()).newPage(), hasil = await h.evaluate(async (ubin) => { const kol = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(ubin.length)))), w = 300, t = 260, c = document.createElement('canvas'); c.width = kol * w; c.height = Math.ceil(ubin.length / kol) * t; const x = c.getContext('2d'), rusak = []; x.fillStyle = '#202024'; x.fillRect(0, 0, c.width, c.height); for (const [i, u] of ubin.entries()) { const X = i % kol * w, Y = Math.floor(i / kol) * t, n = u.g.length, kw = n > 1 ? w / 2 : w, kh = n > 1 ? (t - 24) / 2 : t - 24; if (!n) rusak.push(u.r); for (const [j, s] of u.g.entries()) { const g = new Image(); g.src = s; try { await g.decode(); } catch { rusak.push(u.r); continue; } const k = Math.min((kw - 6) / g.width, (kh - 4) / g.height), a = g.width * k, b = g.height * k; x.drawImage(g, X + (j % 2) * kw + (kw - a) / 2, Y + 24 + Math.floor(j / 2) * kh + (kh - b) / 2, a, b); } x.fillStyle = '#ffffff'; x.font = '700 14px Arial'; x.fillText(`${u.no}  ${u.r.split('/').pop()}`.slice(0, 38), X + 6, Y + 17); } return { u: c.toDataURL('image/jpeg', 0.88), rusak }; }, ubin); simpan('referensi.jpg', hasil.u);
  const cerita = (() => { try { return fs.readFileSync(path.join(akar, 'ceritaku.txt'), 'utf8'); } catch { return ''; } })(), dijawab = cerita.split(/^\d\..*$/m).slice(1).filter((v) => v.trim().length > 2).length, c = []; if (hasil.rusak.length) c.push('Tidak bisa dibuka: ' + hasil.rusak.join(', ')); if (lain.length) c.push('Bukan gambar atau video, baca terpisah kalau perlu: ' + lain.join(', ')); if (isi.length > 24) c.push(`Hanya 24 dari ${isi.length} yang dipakai.`); if (isi.length < 6) c.push(`Baru ${isi.length} referensi, saran minimal 6.`); for (const k of ['1_karakter', '2_dunia', '3_warna_dan_gaya']) if (!isi.some((f) => f.r.startsWith(k + '/'))) c.push(`Folder ${k} masih kosong.`); c.push(`ceritaku.txt: ${dijawab} dari 5 pertanyaan terjawab.`); console.log(c.map((v) => '- ' + v).join('\n'));
}
const JALAN = { referensi, karakter: async () => simpan('karakter.jpg', await (await halaman()).evaluate((n) => window.CB.lembarKarakter(n), arg)), dunia: async () => simpan('dunia.jpg', await (await halaman()).evaluate((n) => window.CB.lembarDunia(n), arg)), periksa: async () => periksa(await halaman(true, true)), lembar: async () => { const h = await halaman(true, true); await periksa(h); simpan('lembar.jpg', await h.evaluate(() => window.CB.lembarCerita())); }, naskah: async () => { for (const d of await (await halaman(true)).evaluate(() => window.CB.dialog)) console.log(`${d.file}  ${d.nada ? `(${d.nada}) ` : ''}${d.teks}`); }, tts: async () => tts(await halaman(true)), suara: async () => ukurSuara(await (await halaman(true)).evaluate(() => window.CB.dialog)), video: async () => video(await halaman(true)), pratinjau: async () => video(await halaman(true, true), true), thumbnail: async () => { if (!(+arg >= 0) || arg === '') throw new Error('Sebutkan detiknya, misalnya: node alat.mjs thumbnail 12.5'); simpan('THUMBNAIL.jpg', await (await halaman(true)).evaluate((d) => window.CB.polos(d), +arg)); }, siap };
try { if (perintah === 'lihat') { let port; try { port = await buka(+process.env.PORT || 5173); } catch { port = await buka(0); } console.log(`Buka di browser: http://localhost:${port}   (Ctrl+C untuk berhenti)`); } else if (JALAN[perintah]) { await JALAN[perintah](); await browser?.close(); process.exit(0); } else console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(0, 14).map((b) => b.replace(/^\/\/ ?/, '')).join('\n')); } catch (e) { console.error(e.message.replace(/^page\.evaluate: (Error: )?/, '').split('\n    at ')[0]); await browser?.close().catch(() => {}); process.exit(1); }
