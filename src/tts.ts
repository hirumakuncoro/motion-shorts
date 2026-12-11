import { $ } from "bun";
import { mkdir } from "node:fs/promises";

export type TtsProvider = "google" | "edge" | "none";

let sudahInfoFallback = false;

export function aktifProvider(): TtsProvider {
  const env = process.env.TTS;
  if (env === "none" || env === "edge" || env === "google") return env;
  if (env) throw new Error(`TTS tidak dikenal: "${env}". Pilihan: google | edge | none`);
  if (process.env.GOOGLE_API_KEY) return "google";
  if (!sudahInfoFallback) {
    console.log("Info: GOOGLE_API_KEY kosong, memakai edge-tts sebagai cadangan.");
    sudahInfoFallback = true;
  }
  return "edge";
}

async function google(text: string, voice: string, file: string) {
  const key = process.env.GOOGLE_API_KEY;
  if (!key) throw new Error("GOOGLE_API_KEY kosong (isi di .env atau pakai TTS=edge)");
  const res = await fetch("https://texttospeech.googleapis.com/v1/text:synthesize", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode: "id-ID", name: voice },
      audioConfig: { audioEncoding: "MP3" },
    }),
  });
  if (!res.ok) throw new Error(`Google TTS ${res.status}: ${await res.text()}`);
  const { audioContent } = (await res.json()) as { audioContent?: string };
  if (!audioContent) throw new Error("Google TTS mengembalikan audio kosong");
  await Bun.write(file, Buffer.from(audioContent, "base64"));
}

async function edgeTts(text: string, voice: string, tmp: string) {
  const maxCoba = 3;
  for (let coba = 1; coba <= maxCoba; coba++) {
    // Jeda kecil antar request agar tidak memicu rate limit endpoint edge-tts
    await Bun.sleep(coba === 1 ? 400 : coba * 1500);
    try {
      await $`edge-tts --voice ${voice} --text ${text} --write-media ${tmp}`.quiet();
      return;
    } catch (err) {
      if (coba === maxCoba) {
        const msg = err instanceof Error ? err.message : String(err);
        throw new Error(
          `edge-tts gagal setelah ${maxCoba}x percobaan. Coba jalankan "pipx upgrade edge-tts" atau isi GOOGLE_API_KEY di .env.\nDetail: ${msg}`,
        );
      }
      console.log(`edge-tts terputus (percobaan ${coba}/${maxCoba}), mencoba lagi...`);
    }
  }
}

/** Mengembalikan path mp3, atau null kalau TTS=none. Hasil di-cache agar tidak bayar dua kali. */
export async function tts(text: string): Promise<string | null> {
  const provider = aktifProvider();
  if (provider === "none") return null;

  const voice =
    provider === "google"
      ? process.env.GOOGLE_VOICE || "id-ID-Chirp3-HD-Charon"
      : process.env.EDGE_VOICE || "id-ID-ArdiNeural";
  const file = `.cache/tts/${Bun.hash(`${provider}|${voice}|${text}`)}.mp3`;
  if (await Bun.file(file).exists()) return file;

  await mkdir(".cache/tts", { recursive: true });
  const tmp = `${file}.tmp.mp3`;
  if (provider === "google") await google(text, voice, tmp);
  else await edgeTts(text, voice, tmp);
  await $`mv ${tmp} ${file}`;
  return file;
}
