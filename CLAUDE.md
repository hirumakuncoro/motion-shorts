# video-motion

Video pendek 2D flat motion graphic 9:16 (20–60 dtk) dari brief, narasi satu suara + caption besar.
Bun + TypeScript, KISS, dependency minimal (`@resvg/resvg-js`). Tanpa REST API AI berbayar di dalam pipeline; TTS: Google TTS (`id-ID-Chirp3-HD-Charon`) jika `GOOGLE_API_KEY` terisi, `edge-tts` sebagai cadangan.

## Alur per video (urut, jangan loncat)

1. **`content/<nama>/brief.md`**: ide kasar / tema + fakta mentah dari pengguna.
2. **`content/<nama>/storyboard.md`**: ditulis asisten (naskah + visual + caption per beat). **Berhenti dan tunggu persetujuan pengguna.** Jangan lanjut sebelum disetujui.
3. **`content/<nama>/story.json`**: diisi dari storyboard yang sudah disetujui (+ opsional screenshot atau `content/<nama>/custom.ts`).
4. **Render**: `bun run preview <nama>` (PNG di `.cache/preview/<nama>`), lalu `bun run render <nama>` (→ `out/<nama>.mp4`). Override suara lewat `TTS=google|edge|none`.

`<nama>`: huruf kecil, angka, `-`.

## Aturan konten

- Jangan mengarang fitur, angka, atau klaim produk. Pakai hanya fakta dari brief.
- Bahasa santai, tidak lebay. Tanpa dialog (satu suara narasi).
- Watermark: `ikhsanheriyawan.my.id`. Tokoh utama tetap, mulut bergerak saat narasi (`bicara`).
- Gaya: simpel, rapi, banyak ruang kosong, ekspresi berubah, ada variasi set/efek/SFX, ada punchline.

## Struktur kode

- `src/gaya.ts`: ukuran, palet, font Montserrat ExtraBold, easing, caption, stiker, watermark.
- `src/tokoh.ts`: tokoh utama, ekspresi (`netral`, `kaget`, `senang`, `berpikir`, `sedih`, `ngantuk`), animasi mulut bicara.
- `src/set.ts`: koleksi set (`kamar`, `studio`, `panggung`, `hp`, `taman`, `gelap`, `kafe`, `kantor`, `jalan`, `dapur`, `kelas`, `pantai`, `kota-malam`, `abstrak`, `angkasa`) dan layar/screenshot HP.
- `src/efek.ts`: koleksi efek (`tanda-seru`, `tanda-tanya`, `sparkle`, `confetti`, `centang`, `lampu`, `hati`, `zzz`, `koin`, `garis-fokus`, `petir`, `api`, `ledakan`, `panah-naik`, `panah-turun`, `silang`, `bintang-jatuh`, `hujan`, `gelembung`, `salju`, `gelombang`, `roket`).
- `src/tts.ts`: Google TTS (utama) + `edge-tts` (cadangan).
- `src/video.ts`: baca `story.json` (+ opsional `custom.ts`), render SVG → PNG → ffmpeg + mixing SFX dari `assets/sfx/`.
- `src/baru.ts`: generator folder `content/<nama>/` (`brief.md` + `story.json`).

## Jangan disentuh tanpa izin

- `arsip/` dan `out/sawerblox.mp4`.
- `.env` (berisi key). Jangan tampilkan nilainya.
