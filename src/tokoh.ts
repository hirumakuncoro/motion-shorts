// Tokoh utama (mewakili pembuat): rambut pendek hitam, kacamata, hoodie indigo.
// Titik (0,0) = tengah pinggang. Kepala di sekitar y=-190.
import { C } from "./gaya";

export type Ekspresi = "netral" | "kaget" | "senang" | "berpikir" | "sedih" | "ngantuk";
export const EKSPRESI: Ekspresi[] = ["netral", "kaget", "senang", "berpikir", "sedih", "ngantuk"];

const KULIT = "#F2C29B";
const RAMBUT = "#2A2438";
const g = (w = 7) => `stroke="${C.garis}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const G = g();
const MULUT = "#7A2430";

function mata(x: number, e: Ekspresi, kedip: boolean) {
  if (e === "senang") return `<path d="M${x - 16} -180 Q${x} -202 ${x + 16} -180" fill="none" ${G}/>`;
  if (e === "ngantuk") return `<path d="M${x - 14} -183 H${x + 14}" fill="none" ${g(8)}/>`;
  const ry = kedip ? 2 : e === "kaget" ? 6 : 9;
  const rx = e === "kaget" ? 6 : 9;
  const cy = e === "berpikir" ? -189 : -186;
  return `<ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.garis}"/>`;
}

function gambarMulut(e: Ekspresi, t: number, bicara: boolean) {
  const buka = bicara ? Math.max(0, Math.sin(t * 22) * 0.55 + Math.sin(t * 35) * 0.45) : 0;
  if (buka > 0.22) {
    const ry = 5 + buka * 12;
    const rx = e === "senang" ? 22 : 14 + buka * 5;
    const cy = e === "senang" ? -132 : -130;
    return `<ellipse cy="${cy}" rx="${rx}" ry="${ry}" fill="${MULUT}" ${G}/>`;
  }
  return {
    netral: `<path d="M-18 -136 Q0 -126 18 -136" fill="none" ${G}/>`,
    kaget: `<ellipse cy="-126" rx="14" ry="19" fill="${MULUT}" ${G}/>`,
    senang: `<path d="M-30 -144 Q0 -96 30 -144Z" fill="${MULUT}" ${G}/>`,
    berpikir: `<path d="M-16 -132 H16" fill="none" ${G}/>`,
    sedih: `<path d="M-18 -128 Q0 -144 18 -128" fill="none" ${G}/>`,
    ngantuk: `<ellipse cy="-130" rx="10" ry="${12 + Math.sin(t * 2.4) * 3}" fill="${MULUT}" ${G}/>`,
  }[e];
}

function wajah(e: Ekspresi, t: number, bicara: boolean) {
  const kedip = t % 3.2 > 3.08;
  const alisKiri = e === "kaget" ? -238 : e === "senang" ? -230 : e === "berpikir" ? -224 : -226;
  const alisKanan = e === "kaget" ? -238 : e === "senang" ? -230 : e === "berpikir" ? -236 : -226;
  const pipi = e === "senang"
    ? `<circle cx="-66" cy="-150" r="15" fill="${C.coral}" opacity=".45"/><circle cx="66" cy="-150" r="15" fill="${C.coral}" opacity=".45"/>`
    : "";
  const keringat = e === "kaget"
    ? `<path transform="translate(0 ${Math.sin(t * 8) * 4})" d="M104 -230 Q124 -196 104 -186 Q84 -196 104 -230Z" fill="#BFE8FF" ${g(5)}/>`
    : "";
  const alis = e === "sedih"
    ? `<path d="M-58 -218 L-20 -234 M20 -234 L58 -218" fill="none" ${g(8)}/>`
    : `<path d="M-58 ${alisKiri} H-20 M20 ${alisKanan} H58" fill="none" ${g(8)}/>`;
  const air = e === "sedih"
    ? `<path transform="translate(0 ${(t * 60) % 50})" d="M-52 -164 Q-42 -148 -52 -142 Q-62 -148 -52 -164Z" fill="#BFE8FF" ${g(4)}/>`
    : "";
  return `<circle cy="-190" r="96" fill="${KULIT}" ${G}/>
  ${pipi}
  <path d="M-96 -190 Q-112 -306 0 -296 Q112 -306 96 -190 Q72 -252 0 -246 Q-72 -252 -96 -190Z" fill="${RAMBUT}" ${G}/>
  ${mata(-38, e, kedip)}${mata(38, e, kedip)}
  <g fill="#fff" fill-opacity=".35" ${g(6)}><circle cx="-38" cy="-186" r="30"/><circle cx="38" cy="-186" r="30"/><path d="M-8 -190 H8" fill="none"/></g>
  ${alis}
  ${gambarMulut(e, t, bicara)}${keringat}${air}`;
}

/** Satu lengan; sudut 0 = menggantung lurus, negatif = terangkat ke luar (sisi kanan). */
const lengan = (x: number, sudut: number) =>
  `<g transform="translate(${x} -88) rotate(${sudut})"><rect x="-19" y="-10" width="38" height="125" rx="19" fill="${C.indigo}" ${G}/><circle cy="128" r="21" fill="${KULIT}" ${G}/></g>`;

/** `lambai` 0..1: seberapa tinggi tangan kanan diangkat; `bicara`: mulut bergerak saat narasi. */
export function tokoh(t: number, e: Ekspresi = "netral", lambai = 0, bicara = false) {
  const napas = 1 + Math.sin(t * 2.4) * 0.015;
  const goyang = Math.sin(t * 11) * 14 * lambai;
  const sudutKanan = -8 - lambai * (140 + goyang);
  const sudutKiri = e === "berpikir" ? 28 : 8;
  return `<g>
  <g transform="scale(1 ${napas})"><path d="M-125 10 Q-128 -112 -60 -104 H60 Q128 -112 125 10Z" fill="${C.indigo}" ${G}/>
  <path d="M-30 -104 Q0 -70 30 -104 M-12 -84 V-40 M12 -84 V-40" fill="none" ${g(6)}/></g>
  ${lengan(-112, sudutKiri)}${lengan(112, sudutKanan)}
  <g transform="translate(0 ${Math.sin(t * 2.4) * 3})">${wajah(e, t, bicara)}</g>
  </g>`;
}
