// Koleksi efek visual ringan 2D flat untuk memperkuat emosi/punchline tiap beat.
import { C, FONT, pop, prog } from "./gaya";

export type Efek = "tanda-seru" | "tanda-tanya" | "sparkle" | "confetti" | "centang";
export const EFEK: Efek[] = ["tanda-seru", "tanda-tanya", "sparkle", "confetti", "centang"];

function bintang4(x: number, y: number, r: number, fill: string) {
  const d = `M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r}Z`;
  return `<path transform="translate(${x} ${y})" d="${d}" fill="${fill}" stroke="${C.garis}" stroke-width="4" stroke-linejoin="round"/>`;
}

export function efek(nama: Efek, u: number, t: number): string {
  if (nama === "tanda-seru") {
    return pop(
      u,
      0.25,
      560,
      980,
      `<text text-anchor="middle" font-family="${FONT}" font-size="150" fill="${C.coral}" stroke="${C.garis}" stroke-width="12" paint-order="stroke">!</text>`,
      8,
    );
  }
  if (nama === "tanda-tanya") {
    return pop(
      u,
      0.25,
      560,
      980,
      `<text text-anchor="middle" font-family="${FONT}" font-size="150" fill="${C.kuning}" stroke="${C.garis}" stroke-width="12" paint-order="stroke">?</text>`,
      -8,
    );
  }
  if (nama === "centang") {
    return pop(
      u,
      0.3,
      560,
      930,
      `<circle r="54" fill="${C.teal}" stroke="${C.garis}" stroke-width="7"/>
      <path d="M-22 2 L-5 20 L26 -16" fill="none" stroke="${C.putih}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
      0,
    );
  }
  if (nama === "sparkle") {
    const p = prog(u, 0.2, 0.3);
    if (p <= 0) return "";
    const s1 = 0.8 + Math.sin(t * 7) * 0.2;
    const s2 = 0.8 + Math.cos(t * 6) * 0.2;
    return `<g opacity="${p}">
      <g transform="translate(550 860) scale(${s1})">${bintang4(0, 0, 32, C.kuning)}</g>
      <g transform="translate(615 925) scale(${s2})">${bintang4(0, 0, 20, C.putih)}</g>
      <g transform="translate(210 880) scale(${s2})">${bintang4(0, 0, 24, C.kuning)}</g>
    </g>`;
  }
  // confetti
  const p = prog(u, 0.15, 0.25);
  if (p <= 0) return "";
  const buah: [number, number, string, number][] = [
    [220, 740, C.kuning, 15],
    [340, 680, C.coral, -25],
    [520, 720, C.teal, 40],
    [680, 700, C.putih, -15],
    [820, 750, C.kuning, 30],
    [440, 640, C.coral, 55],
  ];
  return `<g opacity="${p}">${buah
    .map(([x, y, warna, rot], i) => {
      const jatuh = ((u * 140 + i * 23) % 180) - 40;
      const goyang = Math.sin(t * 5 + i) * 12;
      return `<rect x="${x + goyang}" y="${y + jatuh}" width="22" height="12" rx="4" transform="rotate(${rot + t * 60} ${x + goyang} ${y + jatuh})" fill="${warna}" stroke="${C.garis}" stroke-width="3"/>`;
    })
    .join("")}</g>`;
}
