# video-motion

Generator video pendek 2D flat motion graphic (9:16, 20–60 detik) dengan narasi suara dan caption besar untuk Reels, TikTok, dan Shorts.

## Persiapan Awal (sekali saja)

Pastikan di komputer sudah terpasang:
1. **Bun** — jalankan perintah dari [bun.sh](https://bun.sh)
2. **FFmpeg** — di macOS: `brew install ffmpeg`
3. **Suara (TTS)** — pilih salah satu:
   - **Google TTS (utama, suara paling natural)**: isi `GOOGLE_API_KEY` di file `.env`
   - **edge-tts (gratis, cadangan)**: `pipx install edge-tts` (atau `pip install edge-tts`)

Lalu install dependency project:
```sh
bun install
cp .env.example .env
```

## Cara Bikin Video

1. **Buat folder konten baru**:
   ```sh
   bun run baru judul-video
   ```
   Ini akan membuat `content/judul-video/brief.md` dan `content/judul-video/story.json`.

2. **Isi naskah & adegan** di `content/judul-video/story.json`:
   - `narasi`: teks yang diucapkan suara (TTS).
   - `caption`: teks besar di bawah layar (pakai `/` untuk memecah pergantian frasa).
   - `set`: `"kamar"` | `"studio"` | `"panggung"` | `"hp"` | `"taman"` | `"gelap"` | `"kafe"` | `"kantor"` | `"jalan"` | `"dapur"` | `"kelas"` | `"pantai"` | `"kota-malam"` | `"abstrak"` | `"angkasa"`
   - `ekspresi`: `"netral"` | `"kaget"` | `"senang"` | `"berpikir"` | `"sedih"` | `"ngantuk"`
   - `efek` *(opsional)*: `"tanda-seru"` | `"tanda-tanya"` | `"sparkle"` | `"confetti"` | `"centang"` | `"lampu"` | `"hati"` | `"zzz"` | `"koin"` | `"garis-fokus"` | `"petir"` | `"api"` | `"ledakan"` | `"panah-naik"` | `"panah-turun"` | `"silang"` | `"bintang-jatuh"` | `"hujan"` | `"gelembung"` | `"salju"` | `"gelombang"` | `"roket"`
   - `layar` *(opsional, untuk set kamar/hp)*: `"kode"` | `"tombol"` | `"ditekan"` | `"rilis"` | `"chat"` | `"notif"` | `"qris"` | `"saldo"` | `"grafik"` (layar saldo/grafik hanya tampil di set `hp`)
   - `gambar` *(opsional, untuk set hp)*: nama file screenshot PNG/JPG di folder `content/judul-video/`
   - `sfx` *(opsional)*: nama file di `assets/sfx/` (contoh: `"pop"`, `"koin"`, `"ding"`, `"error"`, `"woosh"`) atau `{ "nama": "koin", "pada": 0.4, "volume": 0.28 }`
   - `stiker` *(opsional)*: label kuning miring di tengah layar
   - `lambai` *(opsional)*: `1` untuk melambaikan tangan
   - `kamera` *(opsional)*: `"masuk"` (zoom pelan mendekat) | `"keluar"` (menjauh)
   - `jeda` *(opsional)*: jeda ekstra setelah bicara dalam detik (default `0.3`)

3. **Cek gambar preview per beat** (cepat, tanpa suara):
   ```sh
   bun run preview judul-video
   ```
   Hasil PNG ada di `.cache/preview/judul-video/`.

4. **Render video final + suara**:
   ```sh
   bun run render judul-video
   ```
   Hasil video ada di `out/judul-video.mp4`.

## Kustomisasi Per Video (opsional)

Jika butuh visual khusus yang belum ada di koleksi, buat `content/judul-video/custom.ts` dengan export `belakang(ctx)` dan/atau `depan(ctx)` yang mengembalikan string SVG. Yang bagus bisa dipindahkan ke `src/set.ts` atau `src/efek.ts`.
