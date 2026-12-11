import { mkdir } from "node:fs/promises";

const name = Bun.argv[2];
if (!name || !/^[a-z0-9-]+$/.test(name)) {
  throw new Error("Pakai: bun run baru <nama-konten>  (huruf kecil, angka, -)");
}

const dir = `content/${name}`;
const storyFile = `${dir}/story.json`;
const briefFile = `${dir}/brief.md`;
if (await Bun.file(storyFile).exists()) throw new Error(`${storyFile} sudah ada`);

await mkdir(dir, { recursive: true });

await Bun.write(
  briefFile,
  `Jenis: sharing / edukasi / tutorial / cerita
Produk: (kosongkan kalau tidak ada)
Pesan utama: 
Penonton: 
Fakta:
- 
Ajakan akhir: 
Durasi target: 30-45 detik
`,
);

await Bun.write(
  storyFile,
  JSON.stringify(
    {
      beats: [
        {
          narasi: "Tulis kalimat narasi pembuka di sini.",
          caption: "JUDUL PEMBUKA/RINGKAS",
          set: "studio",
          ekspresi: "netral",
          sfx: "pop",
        },
        {
          narasi: "Dan ini kalimat penutup atau ajakan.",
          caption: "AJAKAN AKHIR/SINGKAT",
          set: "panggung",
          ekspresi: "senang",
          efek: "sparkle",
          lambai: 1,
        },
      ],
    },
    null,
    2,
  ) + "\n",
);

console.log(`Siap! Folder ${dir}/ dibuat.`);
console.log(`1. Cek gambar per beat : bun run preview ${name}`);
console.log(`2. Render video final  : bun run render ${name}`);
