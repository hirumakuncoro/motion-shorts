// Koleksi efek visual ringan 2D flat untuk memperkuat emosi/punchline tiap beat.
import { C, FONT, back, pop, prog } from "./gaya";

export type Efek =
  | "tanda-seru" | "tanda-tanya" | "sparkle" | "confetti" | "centang" | "lampu" | "hati" | "zzz" | "koin" | "garis-fokus"
  | "petir" | "api" | "ledakan" | "panah-naik" | "panah-turun" | "silang" | "bintang-jatuh" | "hujan" | "gelembung" | "salju" | "gelombang" | "roket";
export const EFEK: Efek[] = [
  "tanda-seru", "tanda-tanya", "sparkle", "confetti", "centang", "lampu", "hati", "zzz", "koin", "garis-fokus",
  "petir", "api", "ledakan", "panah-naik", "panah-turun", "silang", "bintang-jatuh", "hujan", "gelembung", "salju", "gelombang", "roket",
];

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
  const S = `stroke="${C.garis}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  if (nama === "petir") {
    if (Math.floor(u * 6) % 3 === 2) return ""; // berkedip
    return pop(u, 0.15, 560, 900, `<path d="M20 -90 L-40 10 H-4 L-24 90 L48 -20 H8Z" fill="${C.kuning}" ${S}/>`, 8);
  }
  if (nama === "api") {
    const k = 1 + Math.sin(t * 14) * 0.06;
    return pop(u, 0.2, 560, 940, `<g transform="scale(${k} ${2 - k})"><path d="M0 -100 Q50 -40 46 10 Q42 60 0 70 Q-44 60 -46 10 Q-44 -20 -20 -40 Q-16 -10 0 -10 Q-10 -60 0 -100Z" fill="${C.coral}" ${S}/><path d="M0 -10 Q28 20 20 46 Q0 62 -20 46 Q-26 20 0 -10Z" fill="${C.kuning}"/></g>`);
  }
  if (nama === "ledakan") {
    const p = prog(u, 0.1, 0.4);
    if (p <= 0) return "";
    const pts = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; const r = (i % 2 ? 90 : 170) * back(p); return `${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(" ");
    return `<g transform="translate(560 900)" opacity="${1 - prog(u, 0.7, 0.5)}"><polygon points="${pts}" fill="${C.kuning}" ${S}/><circle r="${70 * p}" fill="${C.coral}" ${S}/></g>`;
  }
  if (nama === "panah-naik" || nama === "panah-turun") {
    const naik = nama === "panah-naik";
    const gerak = Math.sin(t * 5) * 14 * (naik ? -1 : 1);
    return pop(u, 0.2, 560, 920, `<g transform="translate(0 ${gerak}) ${naik ? "" : "scale(1 -1)"}"><path d="M0 -90 L70 0 H30 V80 H-30 V0 H-70Z" fill="${naik ? C.teal : C.coral}" ${S}/></g>`);
  }
  if (nama === "silang") {
    return pop(u, 0.3, 560, 930, `<circle r="54" fill="${C.coral}" ${S}/><path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="${C.putih}" stroke-width="11" stroke-linecap="round"/>`);
  }
  if (nama === "bintang-jatuh") {
    return [0, 1, 2].map((i) => {
      const a = ((u * 1.2 + i * 0.33) % 1);
      const x = 900 - a * 700 - i * 120, y = 300 + a * 380 + i * 90;
      return `<g opacity="${1 - a}"><path d="M${x} ${y} L${x + 160} ${y - 100}" stroke="${C.putih}" stroke-width="8" stroke-linecap="round" opacity=".6"/>${bintang4(x, y, 26, C.kuning)}</g>`;
    }).join("");
  }
  if (nama === "hujan") {
    return `<g opacity=".8">${Array.from({ length: 40 }, (_, i) => {
      const x = (i * 97) % 1100, y = ((u * 1400 + i * 211) % 1500) - 100;
      return `<path d="M${x} ${y} l-14 44" stroke="#BFE8FF" stroke-width="6" stroke-linecap="round"/>`;
    }).join("")}</g>`;
  }
  if (nama === "gelembung") {
    return Array.from({ length: 10 }, (_, i) => {
      const naik = ((u * 160 + i * 130) % 1300), x = 100 + i * 95 + Math.sin(t * 2 + i) * 20;
      return `<circle cx="${x}" cy="${1350 - naik}" r="${16 + (i % 4) * 8}" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="4"/>`;
    }).join("");
  }
  if (nama === "salju") {
    return Array.from({ length: 30 }, (_, i) => {
      const y = ((u * 180 + i * 97) % 1500) - 80, x = ((i * 131) % 1080) + Math.sin(t * 2 + i) * 25;
      return `<circle cx="${x}" cy="${y}" r="${5 + (i % 3) * 3}" fill="#fff"/>`;
    }).join("");
  }
  if (nama === "gelombang") {
    return [0, 1, 2].map((i) => {
      const a = (u * 0.9 + i * 0.33) % 1;
      return `<circle cx="560" cy="900" r="${40 + a * 300}" fill="none" stroke="${C.putih}" stroke-width="${10 * (1 - a) + 2}" opacity="${1 - a}"/>`;
    }).join("");
  }
  if (nama === "roket") {
    const y = 1300 - prog(u, 0.2, 1.6) * 1200;
    return `<g transform="translate(840 ${y}) rotate(12)"><path d="M-20 70 Q0 ${150 + Math.sin(t * 20) * 20} 20 70Z" fill="${C.kuning}" ${S}/><path d="M0 -90 Q40 -30 30 70 H-30 Q-40 -30 0 -90Z" fill="${C.putih}" ${S}/><circle cy="-20" r="16" fill="#9ADBE8" ${S}/><path d="M-30 40 L-60 80 L-30 70ZM30 40 L60 80 L30 70Z" fill="${C.coral}" ${S}/></g>`;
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
