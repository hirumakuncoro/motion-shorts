// Gaya bersama semua video: ukuran, palet, easing, teks. Ubah di sini, semua video ikut.
export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const FONT = "Montserrat";
export const FONT_FILE = "fonts/Montserrat-ExtraBold.ttf";
export const WATERMARK = "ikhsanheriyawan.my.id";

export const C = {
  garis: "#1F1B2D",
  indigo: "#4B5BD6",
  krem: "#FFF4E0",
  kuning: "#FFC93C",
  coral: "#FF6B57",
  teal: "#1FA2A6",
  putih: "#FFFFFF",
};

export const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** Progres 0..1 dari detik `a` selama `d` detik. */
export const prog = (t: number, a: number, d: number) => clamp((t - a) / d);
export const back = (x: number) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Muncul dengan efek pop mulai detik `a`; sebelum itu tidak digambar. */
export function pop(t: number, a: number, x: number, y: number, body: string, rot = 0) {
  if (t < a) return "";
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${back(prog(t, a, 0.35))})">${body}</g>`;
}

/** Teks putih tebal dengan stroke hitam, titik (0,0) = tengah-baseline. */
export function teks(s: string, size: number, fill = C.putih) {
  return `<text text-anchor="middle" font-family="${FONT}" font-size="${size}" fill="${fill}" stroke="${C.garis}" stroke-width="${size / 6}" stroke-linejoin="round" paint-order="stroke">${esc(s)}</text>`;
}

/** Caption besar, otomatis dipecah dua baris kalau panjang dan diskalakan agar tidak terpotong. */
export function caption(s: string, size = 96) {
  const kata = s.split(" ");
  const bagi = s.length > 14 && kata.length > 1 ? Math.ceil(kata.length / 2) : kata.length;
  const baris = [kata.slice(0, bagi).join(" "), kata.slice(bagi).join(" ")].filter(Boolean);
  const maxLen = Math.max(1, ...baris.map((b) => b.length));
  const fSize = maxLen > 16 ? Math.max(56, Math.round((size * 16) / maxLen)) : size;
  return baris.map((b, i) => `<g transform="translate(0 ${i * fSize * 1.15})">${teks(b, fSize)}</g>`).join("");
}

/** Stiker kuning miring ala referensi. Lebar dihitung kasar dari panjang teks. */
export function stiker(s: string, size = 54) {
  const w = s.length * size * 0.74 + 70;
  const h = size * 1.7;
  return `<rect x="${-w / 2 + 6}" y="${-h / 2 + 8}" width="${w}" height="${h}" fill="#000" opacity=".2"/>
  <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${C.kuning}" stroke="${C.garis}" stroke-width="6"/>
  <text y="${size * 0.36}" text-anchor="middle" font-family="${FONT}" font-size="${size}" fill="${C.garis}">${esc(s)}</text>`;
}

export const watermark = () =>
  `<text x="${W / 2}" y="130" text-anchor="middle" font-family="${FONT}" font-size="34" fill="#fff" opacity=".55">${WATERMARK}</text>`;
