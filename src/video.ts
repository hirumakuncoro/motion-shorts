// Pakai: `bun src/video.ts <nama>` → out/<nama>.mp4, `bun src/video.ts <nama> preview` → PNG di .cache/preview/<nama>.
// Input: content/<nama>/story.json (+ opsional content/<nama>/custom.ts & gambar).
import { Resvg } from "@resvg/resvg-js";
import { $ } from "bun";
import { mkdir, readdir, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { EFEK, efek, type Efek } from "./efek";
import { FONT_FILE, FONT, FPS, H, W, caption, pop, prog, stiker, watermark } from "./gaya";
import { LAYAR, SET_NAMA, belakang, depan, posTokoh, type Layar, type SetNama } from "./set";
import { EKSPRESI, tokoh, type Ekspresi } from "./tokoh";
import { aktifProvider, tts } from "./tts";

type SfxInput = string | { nama: string; pada?: number; volume?: number };
type Beat = {
  narasi: string;
  caption: string;
  stiker?: string;
  ekspresi: Ekspresi;
  set?: SetNama;
  layar?: Layar;
  gambar?: string;
  efek?: Efek;
  lambai?: number;
  kamera?: "masuk" | "keluar";
  jeda?: number;
  sfx?: SfxInput;
  custom?: string;
};

export type CustomContext = {
  u: number;
  t: number;
  bicara: number;
  beatIndex: number;
  custom?: string;
};

type CustomModule = {
  belakang?: (ctx: CustomContext) => string;
  depan?: (ctx: CustomContext) => string;
};

const [arg1, arg2] = Bun.argv.slice(2);
const mode = arg1 === "preview" || arg2 === "preview" ? "preview" : undefined;
const name = arg1 === "preview" ? arg2 : arg1;
if (!name || !/^[a-z0-9-]+$/.test(name)) {
  throw new Error("Pakai: bun run render <nama>  atau  bun run preview <nama>  (huruf kecil, angka, -)");
}

const dirKonten = `content/${name}`;
const file = `${dirKonten}/story.json`;
if (!(await Bun.file(file).exists())) throw new Error(`${file} tidak ada. Buat dulu dengan: bun run baru ${name}`);

const data = (await Bun.file(file).json()) as { beats?: Beat[] };
const beats = data.beats;
if (!Array.isArray(beats) || !beats.length) {
  throw new Error(`${file}: "beats" harus berisi minimal satu beat`);
}

// Daftar SFX yang tersedia di assets/sfx/
const sfxTersedia = new Set<string>();
try {
  for (const f of await readdir("assets/sfx")) {
    if (f.endsWith(".wav")) sfxTersedia.add(f.slice(0, -4));
  }
} catch {
  // Folder assets/sfx opsional jika belum ada SFX yang dipakai
}

function parseSfx(sfx: SfxInput) {
  return typeof sfx === "string"
    ? { nama: sfx, pada: 0.15, volume: 0.28 }
    : { nama: sfx.nama, pada: sfx.pada ?? 0.15, volume: sfx.volume ?? 0.28 };
}

// Validasi seluruh beat & siapkan cache gambar sebelum render
const gambarCache = new Map<string, string>();
for (const [i, b] of beats.entries()) {
  const err = !b.narasi || !b.caption ? "narasi dan caption wajib diisi"
    : !EKSPRESI.includes(b.ekspresi) ? `ekspresi harus salah satu dari: ${EKSPRESI.join(", ")}`
    : b.set && !SET_NAMA.includes(b.set) ? `set harus salah satu dari: ${SET_NAMA.join(", ")}`
    : b.layar && !LAYAR.includes(b.layar) ? `layar harus salah satu dari: ${LAYAR.join(", ")}`
    : b.efek && !EFEK.includes(b.efek) ? `efek harus salah satu dari: ${EFEK.join(", ")}`
    : b.kamera && b.kamera !== "masuk" && b.kamera !== "keluar" ? `kamera harus "masuk" atau "keluar"`
    : "";
  if (err) throw new Error(`${file}: beat ${i + 1}: ${err}`);

  if (b.sfx) {
    const { nama } = parseSfx(b.sfx);
    if (!sfxTersedia.has(nama)) {
      const daftar = [...sfxTersedia].sort().join(", ") || "(kosong)";
      throw new Error(`${file}: beat ${i + 1}: sfx "${nama}" tidak ada di assets/sfx/. Tersedia: ${daftar}`);
    }
  }

  if (b.gambar && !gambarCache.has(b.gambar)) {
    const gPath = `${dirKonten}/${b.gambar}`;
    const gFile = Bun.file(gPath);
    if (!(await gFile.exists())) throw new Error(`${file}: beat ${i + 1}: gambar "${gPath}" tidak ditemukan`);
    const ext = b.gambar.toLowerCase().endsWith(".png") ? "png" : "jpeg";
    const b64 = Buffer.from(await gFile.arrayBuffer()).toString("base64");
    gambarCache.set(b.gambar, `data:image/${ext};base64,${b64}`);
  }
}

// Opsional: muat content/<nama>/custom.ts jika ada
let customMod: CustomModule = {};
const customPath = resolve(`${dirKonten}/custom.ts`);
if (await Bun.file(customPath).exists()) {
  customMod = (await import(pathToFileURL(customPath).href)) as CustomModule;
}

/** Satu frame SVG. `t` = detik sejak awal video, `u` = detik sejak awal beat, `bicara` = durasi suara. */
function frame(b: Beat, beatIndex: number, u: number, t: number, bicara: number) {
  const frasa = b.caption.split("/");
  const total = frasa.reduce((n, f) => n + f.length, 0) || 1;
  let akhir = 0;
  const idx = frasa.findIndex((f) => (akhir += (f.length / total) * bicara) > u);
  const cap = frasa[idx < 0 ? frasa.length - 1 : idx];
  const capMulai = frasa.slice(0, Math.max(idx, 0)).reduce((n, f) => n + (f.length / total) * bicara, 0);

  const set = b.set ?? "kamar";
  const goyang = u < 0.25 ? Math.sin(u * 90) * 10 * (1 - u / 0.25) : 0;
  const layarRaw = b.layar ?? "kode";
  const layar = layarRaw === "rilis" && u < 0.25 ? "ditekan" : layarRaw;
  const gambar = b.gambar ? gambarCache.get(b.gambar) : undefined;
  const pos = posTokoh(set);
  const sedangBicara = u < bicara;
  const efekNama = b.efek ?? (b.ekspresi === "kaget" ? "tanda-seru" : undefined);
  const ctx: CustomContext = { u, t, bicara, beatIndex, custom: b.custom };

  // Zoom pelan ke tengah layar sepanjang beat; caption ikut ke dalam grup, jadi ikut membesar sedikit.
  const zoom = b.kamera === "masuk" ? 1 + Math.min(u / 4, 1) * 0.08 : b.kamera === "keluar" ? 1.08 - Math.min(u / 4, 1) * 0.08 : 1;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <g transform="translate(${W / 2} ${H / 2}) scale(${zoom}) translate(${-W / 2} ${-H / 2})"><g transform="translate(${goyang} ${-goyang / 2})">
    ${belakang({ set, jam: t * 40 })}
    ${customMod.belakang ? customMod.belakang(ctx) : ""}
    <g transform="translate(${pos.x} ${pos.y + (1 - prog(u, 0, 0.4)) * 40})">${tokoh(t, b.ekspresi, b.lambai ? prog(u, 0.3, 0.3) : 0, sedangBicara)}</g>
    ${depan({ set, layar, gambar })}
    ${customMod.depan ? customMod.depan(ctx) : ""}
    ${efekNama ? efek(efekNama, u, t) : ""}
    ${b.stiker ? pop(u, 0.5, 540, 840, stiker(b.stiker), -4) : ""}
    ${pop(u - capMulai, 0, 540, 1600, caption(cap))}
  </g></g>${watermark()}</svg>`;
}

const render = (svg: string) =>
  new Resvg(svg, { font: { fontFiles: [FONT_FILE], loadSystemFonts: false, defaultFontFamily: FONT } }).render();

if (mode === "preview") {
  const dir = `.cache/preview/${name}`;
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  let mulai = 0;
  for (const [i, b] of beats.entries()) {
    await Bun.write(`${dir}/${i}.png`, render(frame(b, i, 0.9, mulai + 0.9, 3)).asPng());
    mulai += 3.5;
  }
  console.log(`preview siap: ${dir}/0..${beats.length - 1}.png`);
  process.exit(0);
}

// Cek prasyarat sistem sebelum render video (ramah untuk pengguna baru)
if (!Bun.which("ffmpeg") || !Bun.which("ffprobe")) {
  throw new Error("ffmpeg/ffprobe belum terpasang. Di macOS jalankan: brew install ffmpeg");
}
if (aktifProvider() === "edge" && !Bun.which("edge-tts")) {
  throw new Error("edge-tts belum terpasang. Jalankan: pipx install edge-tts (atau isi GOOGLE_API_KEY di .env)");
}

const work = `.cache/render/${name}`;
await rm(work, { recursive: true, force: true });
await mkdir(work, { recursive: true });
await mkdir("out", { recursive: true });

let t0 = 0;
for (const [i, b] of beats.entries()) {
  const asli = await tts(b.narasi);
  const audio = asli ? `${work}/${i}.wav` : null;
  const potong = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05";
  if (asli) await $`ffmpeg -v error -y -i ${asli} -af ${`${potong},areverse,${potong},areverse`} ${audio}`;
  const bicara = audio
    ? Number(await $`ffprobe -v error -show_entries format=duration -of csv=p=0 ${audio}`.text())
    : 3;
  const jeda = b.jeda ?? 0.3;
  const frames = Math.ceil((bicara + jeda) * FPS);

  const audioInputs = audio ? ["-i", audio] : ["-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo"];
  const sfxArgs: string[] = [];
  const audioFilter: string[] = [];

  if (b.sfx) {
    const { nama, pada, volume } = parseSfx(b.sfx);
    const delayMs = Math.max(0, Math.round(pada * 1000));
    sfxArgs.push("-i", `assets/sfx/${nama}.wav`);
    audioFilter.push(
      "-filter_complex",
      `[1:a]apad[v];[2:a]adelay=${delayMs}|${delayMs},volume=${volume}[s];[v][s]amix=inputs=2:duration=first:dropout_transition=0[a]`,
      "-map", "0:v",
      "-map", "[a]",
    );
  } else {
    audioFilter.push("-af", "apad");
  }

  const ff = Bun.spawn(
    [
      "ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", `${FPS}`, "-i", "-",
      ...audioInputs,
      ...sfxArgs,
      ...audioFilter,
      "-ar", "44100", "-ac", "2", "-c:a", "aac",
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-t", `${frames / FPS}`, `${work}/${i}.mp4`,
    ],
    { stdin: "pipe", stderr: "inherit" },
  );

  for (let f = 0; f < frames; f++) {
    ff.stdin.write(render(frame(b, i, f / FPS, t0 + f / FPS, bicara)).asPng());
    await ff.stdin.flush();
  }
  ff.stdin.end();
  if (await ff.exited) throw new Error(`ffmpeg gagal di beat ${i + 1}`);
  t0 += frames / FPS;
  console.log(`beat ${i + 1}/${beats.length}`);
}

await Bun.write(`${work}/list.txt`, beats.map((_, i) => `file '${i}.mp4'`).join("\n"));
await $`ffmpeg -v error -y -f concat -safe 0 -i ${work}/list.txt -c:v copy -c:a aac -b:a 192k out/${name}.mp4`;
console.log(`jadi: out/${name}.mp4 (${t0.toFixed(1)} dtk)`);
