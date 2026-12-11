// Koleksi efek visual ringan 2D flat untuk memperkuat emosi/punchline tiap beat.
import { C, FONT, pop, prog } from "./gaya";

export type Efek = "tanda-seru" | "tanda-tanya" | "sparkle" | "confetti" | "centang" | "lampu" | "hati" | "zzz" | "koin" | "garis-fokus";
export const EFEK: Efek[] = ["tanda-seru", "tanda-tanya", "sparkle", "confetti", "centang", "lampu", "hati", "zzz", "koin", "garis-fokus"];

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
  if (nama === "lampu") {
    const sinar = [0, 45, 90, 135, 180, 225, 270, 315]
      .map((a) => `<path d="M0 -78 V-100" transform="rotate(${a})" stroke="${C.kuning}" stroke-width="8" stroke-linecap="round" opacity="${0.5 + Math.sin(t * 8 + a) * 0.5}"/>`)
      .join("");
    return pop(
      u,
      0.25,
      560,
      900,
      `${sinar}<circle r="56" fill="${C.kuning}" stroke="${C.garis}" stroke-width="7"/>
      <rect x="-24" y="52" width="48" height="26" rx="8" fill="${C.krem}" stroke="${C.garis}" stroke-width="6"/>`,
      0,
    );
  }
  if (nama === "hati") {
    const p = prog(u, 0.2, 0.3);
    if (p <= 0) return "";
    return [0, 1, 2]
      .map((i) => {
        const naik = ((u * 120 + i * 60) % 180);
        const x = 480 + i * 90 + Math.sin(t * 3 + i) * 14;
        return `<g opacity="${p * (1 - naik / 220)}" transform="translate(${x} ${900 - naik}) scale(${0.8 + i * 0.15})">
        <path d="M0 22 C-52 -18 -26 -52 0 -26 C26 -52 52 -18 0 22Z" fill="${C.coral}" stroke="${C.garis}" stroke-width="6" stroke-linejoin="round"/></g>`;
      })
      .join("");
  }
  if (nama === "zzz") {
    return [0, 1, 2]
      .map((i) => {
        const a = u - i * 0.35;
        if (a < 0) return "";
        const naik = (a * 70) % 140;
        return `<text x="${520 + i * 44 + naik * 0.3}" y="${900 - naik - i * 40}" font-family="${FONT}" font-size="${50 + i * 22}" fill="${C.putih}" stroke="${C.garis}" stroke-width="8" paint-order="stroke" opacity="${1 - naik / 160}">Z</text>`;
      })
      .join("");
  }
  if (nama === "koin") {
    if (u < 0.1) return "";
    return [0, 1, 2, 3, 4, 5, 6]
      .map((i) => {
        const jatuh = ((u * 520 + i * 170) % 900) - 100;
        const x = 120 + i * 140;
        const lebar = Math.abs(Math.cos(t * 6 + i)) * 30 + 6;
        return `<ellipse cx="${x}" cy="${jatuh}" rx="${lebar}" ry="30" fill="${C.kuning}" stroke="${C.garis}" stroke-width="5"/>`;
      })
      .join("");
  }
  if (nama === "garis-fokus") {
    const p = prog(u, 0, 0.25);
    if (p <= 0) return "";
    return `<g opacity="${p * 0.55}">${Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2 + Math.sin(t * 20 + i) * 0.01;
      const r1 = 560 + (i % 3) * 40;
      return `<path d="M${540 + Math.cos(a) * r1} ${960 + Math.sin(a) * r1 * 1.4} L${540 + Math.cos(a) * 1500} ${960 + Math.sin(a) * 2100}" stroke="${C.putih}" stroke-width="${10 + (i % 4) * 6}" stroke-linecap="round"/>`;
    }).join("")}</g>`;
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
