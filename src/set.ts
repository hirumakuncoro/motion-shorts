// Koleksi set latar dan prop. Tokoh digambar di antara `belakang` dan `depan`.
import { C, FONT, H, W } from "./gaya";

export type SetNama =
  | "kamar" | "studio" | "panggung" | "hp" | "taman" | "gelap"
  | "kafe" | "kantor" | "jalan" | "dapur" | "kelas" | "pantai" | "kota-malam" | "abstrak" | "angkasa";
export const SET_NAMA: SetNama[] = [
  "kamar", "studio", "panggung", "hp", "taman", "gelap",
  "kafe", "kantor", "jalan", "dapur", "kelas", "pantai", "kota-malam", "abstrak", "angkasa",
];

export type Layar = "kode" | "tombol" | "ditekan" | "rilis" | "chat" | "notif" | "qris" | "saldo" | "grafik";
export const LAYAR: Layar[] = ["kode", "tombol", "ditekan", "rilis", "chat", "notif", "qris", "saldo", "grafik"];

export type OpsiSet = {
  set?: SetNama;
  jam?: number; // sudut jarum menit (derajat)
  layar?: Layar;
  gambar?: string; // data URI screenshot untuk set "hp"
};

export function posTokoh(set: SetNama = "kamar") {
  if (set === "hp") return { x: 310, y: 1210 };
  if (set === "studio" || set === "panggung" || set === "gelap" || set === "abstrak" || set === "angkasa") return { x: 540, y: 1180 };
  if (set === "kafe" || set === "dapur" || set === "kantor") return { x: 380, y: 1225 };
  if (set === "taman") return { x: 540, y: 1200 };
  return { x: 380, y: 1225 };
}

const MEJA_Y = 1190;
const LANTAI_Y = 1340;
const g = (w = 7) => `stroke="${C.garis}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const G = g();

const bintang = [[150, 380], [260, 470], [420, 400], [210, 640], [380, 600], [330, 340]];

export function belakang({ set = "kamar", jam = 0 }: OpsiSet = {}): string {
  if (set === "studio") {
    return `<rect width="${W}" height="${H}" fill="#177E83"/>
    <circle cx="880" cy="340" r="240" fill="#fff" opacity=".08"/>
    <circle cx="190" cy="680" r="170" fill="${C.kuning}" opacity=".12"/>
    <rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="#116266"/>
    <ellipse cx="540" cy="${LANTAI_Y + 25}" rx="220" ry="24" fill="#0B4649" opacity=".45"/>`;
  }

  if (set === "panggung") {
    return `<rect width="${W}" height="${H}" fill="#323C96"/>
    <polygon points="540,120 120,1360 960,1360" fill="#fff" opacity=".08"/>
    <circle cx="540" cy="760" r="320" fill="${C.kuning}" opacity=".07"/>
    <rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="#242C75"/>
    <ellipse cx="540" cy="${LANTAI_Y + 28}" rx="260" ry="26" fill="${C.garis}" opacity=".25"/>`;
  }

  if (set === "taman") {
    const awan = (x: number, y: number, k: number) =>
      `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".9"><ellipse rx="90" ry="34"/><ellipse cx="-40" cy="-22" rx="50" ry="36"/><ellipse cx="30" cy="-30" rx="56" ry="40"/></g>`;
    return `<rect width="${W}" height="${H}" fill="#8FD3F4"/>
    <circle cx="860" cy="320" r="110" fill="${C.kuning}" ${G}/>
    ${awan(260, 420, 1.3)}${awan(700, 640, 1)}${awan(120, 800, 0.8)}
    <path d="M-20 1140 Q250 960 520 1130 T1100 1090 V${LANTAI_Y} H-20Z" fill="#5BBF7A" ${G}/>
    <rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="#3FA463"/>
    <ellipse cx="540" cy="${LANTAI_Y + 25}" rx="220" ry="24" fill="#2B7A47" opacity=".5"/>`;
  }

  if (set === "gelap") {
    return `<rect width="${W}" height="${H}" fill="#14112A"/>
    <circle cx="540" cy="700" r="420" fill="${C.coral}" opacity=".10"/>
    <circle cx="540" cy="700" r="260" fill="${C.coral}" opacity=".10"/>
    <rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="#0D0B1E"/>
    <ellipse cx="540" cy="${LANTAI_Y + 25}" rx="220" ry="24" fill="#000" opacity=".5"/>`;
  }

  if (set === "hp") {
    return `<rect width="${W}" height="${H}" fill="#2E3A9C"/>
    <circle cx="220" cy="360" r="210" fill="#fff" opacity=".06"/>
    <circle cx="840" cy="940" r="300" fill="${C.teal}" opacity=".18"/>
    <rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="#222B78"/>
    <ellipse cx="310" cy="${LANTAI_Y + 24}" rx="170" ry="22" fill="${C.garis}" opacity=".28"/>`;
  }

  const t = jam / 40; // belakang() hanya menerima `jam = t * 40`; dipakai balik untuk animasi
  const lantai = (warna: string, bayang = "#000") =>
    `<rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="${warna}"/>
    <ellipse cx="380" cy="${LANTAI_Y + 25}" rx="220" ry="24" fill="${bayang}" opacity=".25"/>`;

  if (set === "kafe") {
    const lampu = (x: number, p: number) =>
      `<path d="M${x} 0 V${p}" stroke="${C.garis}" stroke-width="5"/><path d="M${x - 50} ${p + 50} Q${x} ${p - 20} ${x + 50} ${p + 50}Z" fill="${C.kuning}" ${g(6)}/><circle cx="${x}" cy="${p + 60}" r="70" fill="${C.kuning}" opacity=".15"/>`;
    return `<rect width="${W}" height="${H}" fill="#C98F5E"/>
    <rect y="900" width="${W}" height="440" fill="#A9714B"/>
    <rect x="620" y="360" width="340" height="360" fill="#9ADBE8" ${G}/><path d="M790 360 V720 M620 540 H960" stroke="${C.garis}" stroke-width="8"/>
    <g transform="translate(110 420)"><rect width="300" height="200" fill="${C.krem}" ${G}/><text x="150" y="80" text-anchor="middle" font-family="${FONT}" font-size="48" fill="${C.garis}">KOPI</text><text x="150" y="150" text-anchor="middle" font-family="${FONT}" font-size="48" fill="${C.coral}">BUKA</text></g>
    ${lampu(200, 200)}${lampu(540, 130)}${lampu(880, 230)}
    ${lantai("#7A4F34")}`;
  }

  if (set === "kantor") {
    const bar = (x: number, h: number) => `<rect x="${x}" y="${600 - h}" width="40" height="${h}" fill="${C.indigo}" ${g(5)}/>`;
    return `<rect width="${W}" height="${H}" fill="#E8ECF8"/>
    <rect y="1000" width="${W}" height="340" fill="#D3DAF0"/>
    <g transform="translate(100 260)"><rect width="460" height="340" fill="${C.putih}" ${G}/>${bar(50, 90)}${bar(130, 160)}${bar(210, 120)}${bar(290, 230)}
    <path d="M40 290 L170 200 L250 230 L400 70" fill="none" stroke="${C.coral}" stroke-width="10" stroke-linecap="round"/></g>
    <g transform="translate(760 330)"><rect x="-120" width="240" height="420" fill="#9ADBE8" ${G}/><path d="M0 0 V420" stroke="${C.garis}" stroke-width="6"/></g>
    <g transform="translate(920 1010)"><rect x="-8" y="-100" width="16" height="100" fill="#6B4A32" ${G}/><ellipse cx="-30" cy="-110" rx="26" ry="50" fill="#5BBF7A" ${g(5)} transform="rotate(-25 -30 -110)"/><ellipse cx="30" cy="-120" rx="26" ry="56" fill="#3FA463" ${g(5)} transform="rotate(25 30 -120)"/><rect x="-36" y="-10" width="72" height="50" fill="${C.coral}" ${g(5)}/></g>
    ${lantai("#B5BEDF")}`;
  }

  if (set === "jalan") {
    const gedung = (x: number, w: number, h: number, warna: string) =>
      `<rect x="${x}" y="${1000 - h}" width="${w}" height="${h}" fill="${warna}" ${G}/>${Array.from({ length: Math.floor(h / 110) }, (_, r) => [0, 1].map((c) => `<rect x="${x + 25 + c * (w / 2 - 10)}" y="${1000 - h + 30 + r * 110}" width="${w / 2 - 40}" height="64" fill="#FFF4E0" ${g(4)}/>`).join("")).join("")}`;
    const mobilX = ((t * 160) % 1500) - 300;
    return `<rect width="${W}" height="${H}" fill="#FFB88C"/>
    <circle cx="820" cy="420" r="130" fill="${C.kuning}" opacity=".9"/>
    ${gedung(0, 260, 520, "#6C77C9")}${gedung(250, 220, 760, "#E36C5B")}${gedung(470, 280, 420, "#3F9DA0")}${gedung(750, 330, 640, "#8A6CC9")}
    <rect y="1000" width="${W}" height="140" fill="#9AA0B8" ${G}/><rect y="1140" width="${W}" height="200" fill="#5A607A"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${i * 260 + 40}" y="1230" width="120" height="14" fill="${C.putih}"/>`).join("")}
    <g transform="translate(${mobilX} 1200)"><rect x="-110" y="-60" width="220" height="60" rx="18" fill="${C.coral}" ${G}/><path d="M-60 -60 L-30 -110 H50 L80 -60Z" fill="#9ADBE8" ${G}/><circle cx="-60" cy="4" r="24" fill="${C.garis}"/><circle cx="60" cy="4" r="24" fill="${C.garis}"/></g>
    ${lantai("#4A506B")}`;
  }

  if (set === "dapur") {
    return `<rect width="${W}" height="${H}" fill="#FFE9B8"/>
    ${Array.from({ length: 8 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<rect x="${c * 130 - 20}" y="${r * 130 + 100}" width="124" height="124" fill="${(r + c) % 2 ? "#FFF4E0" : "#FFE2A0"}"/>`).join("")).join("")}
    <rect x="80" y="260" width="360" height="200" fill="#C98F5E" ${G}/><rect x="640" y="260" width="360" height="200" fill="#C98F5E" ${G}/>
    <path d="M260 260 V460 M820 260 V460" stroke="${C.garis}" stroke-width="6"/>
    <g transform="translate(540 690)"><rect x="-110" y="-70" width="220" height="140" fill="#B7BED6" ${G}/><circle cx="0" cy="0" r="46" fill="#8F97B5" ${g(5)}/><path d="M-30 -60 Q-40 -120 0 -140 M10 -60 Q20 -130 -10 -160" fill="none" stroke="#fff" stroke-width="8" opacity="${0.4 + Math.sin(t * 3) * 0.3}" stroke-linecap="round"/></g>
    ${lantai("#C98F5E")}`;
  }

  if (set === "kelas") {
    return `<rect width="${W}" height="${H}" fill="#F3E6C8"/>
    <rect y="1000" width="${W}" height="340" fill="#D9C79B"/>
    <rect x="110" y="300" width="860" height="500" fill="#2F6F5E" stroke="#8A5A3C" stroke-width="22"/>
    <path d="M200 420 H520 M200 500 H640 M200 580 H420" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>
    <circle cx="780" cy="560" r="70" fill="none" stroke="${C.kuning}" stroke-width="10" opacity=".85"/>
    <g transform="translate(900 180)"><circle r="60" fill="${C.krem}" ${G}/><path d="M0 -44 V0 L28 16" fill="none" stroke="${C.garis}" stroke-width="7" stroke-linecap="round"/></g>
    ${lantai("#B89E6A")}`;
  }

  if (set === "pantai") {
    const ombak = (y: number, f: number) => `<path d="M-20 ${y + Math.sin(t * 2 + f) * 12} Q150 ${y - 40} 320 ${y} T660 ${y} T1000 ${y} T1100 ${y} V1100 H-20Z" fill="${f ? "#4FB8D6" : "#6CCBE4"}" ${G}/>`;
    return `<rect width="${W}" height="${H}" fill="#9BE2F5"/>
    <circle cx="540" cy="520" r="150" fill="${C.kuning}" ${G}/>
    ${ombak(800, 0)}${ombak(900, 2)}${ombak(1000, 4)}
    <rect y="1100" width="${W}" height="240" fill="#F6D58E"/>
    <g transform="translate(880 1110)"><rect x="-6" y="-300" width="12" height="300" fill="#8A5A3C" ${g(5)}/><path d="M-170 -300 Q0 -440 170 -300Z" fill="${C.coral}" ${G}/></g>
    ${lantai("#F0C873")}`;
  }

  if (set === "kota-malam") {
    const gedung = (x: number, w: number, h: number) =>
      `<rect x="${x}" y="${1340 - h}" width="${w}" height="${h}" fill="#1D1A44"/>${Array.from({ length: Math.floor(h / 70) }, (_, r) => Array.from({ length: Math.floor(w / 55) }, (_, c) => ((r * 7 + c * 3 + Math.floor(t)) % 5 ? `<rect x="${x + 14 + c * 55}" y="${1340 - h + 20 + r * 70}" width="28" height="36" fill="${(r + c) % 3 ? C.kuning : "#7DE3EA"}" opacity=".85"/>` : "")).join("")).join("")}`;
    return `<rect width="${W}" height="${H}" fill="#0F0C2E"/>
    <circle cx="840" cy="340" r="90" fill="${C.krem}"/><circle cx="880" cy="320" r="82" fill="#0F0C2E"/>
    ${bintang.map(([x, y]) => `<circle cx="${x + 300}" cy="${y - 100}" r="5" fill="${C.putih}" opacity="${0.5 + Math.sin(t * 3 + x) * 0.4}"/>`).join("")}
    ${gedung(-20, 240, 700)}${gedung(240, 200, 520)}${gedung(450, 260, 860)}${gedung(730, 180, 600)}${gedung(920, 200, 760)}
    ${lantai("#08061F")}`;
  }

  if (set === "abstrak") {
    const bentuk = [[160, 360, 150, C.coral], [900, 520, 190, C.kuning], [240, 960, 210, C.teal], [880, 1060, 130, C.krem]] as const;
    return `<rect width="${W}" height="${H}" fill="#F4C95D"/>
    ${bentuk.map(([x, y, r, w], i) => `<circle cx="${x + Math.sin(t * 1.2 + i) * 30}" cy="${y + Math.cos(t * 1.4 + i) * 30}" r="${r}" fill="${w}" ${G}/>`).join("")}
    <polygon points="540,300 620,460 460,460" fill="${C.indigo}" ${G} transform="rotate(${t * 20} 540 400)"/>
    <rect x="720" y="740" width="150" height="150" fill="#fff" ${G} transform="rotate(${-t * 25} 795 815)" opacity=".9"/>
    <rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="#E6B340"/>`;
  }

  if (set === "angkasa") {
    const planet = (x: number, y: number, r: number, w: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${w}" ${G}/><ellipse cx="${x}" cy="${y}" rx="${r * 1.7}" ry="${r * 0.3}" fill="none" stroke="${C.putih}" stroke-width="8" opacity=".8"/>`;
    return `<rect width="${W}" height="${H}" fill="#0A0830"/>
    ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 197) % W}" cy="${(i * 313) % 1300 + 100}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.4 + Math.sin(t * 2 + i) * 0.4}"/>`).join("")}
    ${planet(820, 420, 110, C.coral)}${planet(200, 880, 70, C.teal)}
    <rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="#16124A"/>`;
  }

  // Default: "kamar" (kamar kerja malam)
  const hand = (deg: number, len: number, w: number) =>
    `<path d="M0 0 V${-len}" transform="rotate(${deg})" stroke="${C.garis}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<rect width="${W}" height="${H}" fill="${C.indigo}"/>
  <circle cx="900" cy="300" r="260" fill="#fff" opacity=".06"/><circle cx="160" cy="1000" r="200" fill="#fff" opacity=".05"/>
  <rect y="${LANTAI_Y}" width="${W}" height="${H - LANTAI_Y}" fill="#3A47B0"/>
  <g>
    <rect x="90" y="320" width="400" height="400" fill="#1B2150" ${G}/>
    ${bintang.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${C.kuning}"/>`).join("")}
    <circle cx="390" cy="450" r="42" fill="${C.krem}"/><circle cx="410" cy="438" r="38" fill="#1B2150"/>
    <path d="M290 320 V720 M90 520 H490" stroke="${C.garis}" stroke-width="10"/>
  </g>
  <g transform="translate(800 470)">
    <circle r="95" fill="${C.krem}" ${G}/>
    ${[0, 90, 180, 270].map((a) => `<path d="M0 -78 V-62" transform="rotate(${a})" stroke="${C.garis}" stroke-width="6"/>`).join("")}
    ${hand(jam / 12, 46, 9)}${hand(jam, 68, 6)}<circle r="8" fill="${C.coral}"/>
  </g>`;
}

function isiLayarLaptop(l: Layar) {
  const tombol = (skala: number, warna: string, label: string) =>
    `<g transform="translate(0 4) scale(${skala})"><rect x="-75" y="-24" width="150" height="48" rx="24" fill="${warna}" ${g(5)}/>
    <text y="9" text-anchor="middle" font-family="${FONT}" font-size="26" fill="#fff">${label}</text></g>`;
  if (l === "tombol") return tombol(1, C.coral, "RILIS");
  if (l === "ditekan") return tombol(0.9, "#D9503E", "RILIS");
  if (l === "rilis") {
    return `<rect x="-100" y="-62" width="200" height="124" fill="${C.teal}"/>
    <path d="M-34 4 L-10 30 L38 -26" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return [-34, -8, 18, 44].map((y, i) => `<rect x="-84" y="${y}" width="${[110, 150, 80, 130][i]}" height="10" rx="5" fill="#8FA0FF"/>`).join("");
}

function isiLayarHp(l: Layar) {
  if (l === "chat") {
    return `<rect x="-135" y="-240" width="270" height="480" fill="#F4F6FF"/>
    <rect x="-135" y="-240" width="270" height="64" fill="${C.indigo}"/>
    <rect x="-110" y="-140" width="175" height="52" rx="16" fill="${C.putih}" ${g(4)}/>
    <rect x="-65" y="-66" width="175" height="52" rx="16" fill="${C.kuning}" ${g(4)}/>
    <rect x="-110" y="8" width="190" height="52" rx="16" fill="${C.putih}" ${g(4)}/>
    <rect x="-45" y="82" width="155" height="52" rx="16" fill="${C.teal}" ${g(4)}/>`;
  }
  if (l === "notif") {
    return `<rect x="-135" y="-240" width="270" height="480" fill="#1F2766"/>
    <rect x="-112" y="-120" width="224" height="108" rx="20" fill="${C.krem}" ${g(5)}/>
    <circle cx="-72" cy="-66" r="20" fill="${C.coral}"/>
    <rect x="-36" y="-82" width="124" height="16" rx="8" fill="${C.garis}"/>
    <rect x="-36" y="-54" width="88" height="12" rx="6" fill="#7D85B2"/>`;
  }
  if (l === "saldo") {
    return `<rect x="-135" y="-240" width="270" height="480" fill="#F4F6FF"/>
    <rect x="-135" y="-240" width="270" height="140" fill="${C.teal}"/>
    <rect x="-90" y="-196" width="100" height="14" rx="7" fill="#fff" opacity=".7"/>
    <rect x="-90" y="-160" width="180" height="40" rx="12" fill="#fff"/>
    ${[-60, 10, 80].map((y, i) => `<rect x="-110" y="${y}" width="220" height="50" rx="14" fill="#fff" ${g(4)}/><rect x="-92" y="${y + 18}" width="${[110, 80, 130][i]}" height="12" rx="6" fill="#8FA0FF"/><rect x="48" y="${y + 18}" width="46" height="12" rx="6" fill="${C.coral}"/>`).join("")}`;
  }
  if (l === "grafik") {
    return `<rect x="-135" y="-240" width="270" height="480" fill="#F4F6FF"/>
    <rect x="-135" y="-240" width="270" height="64" fill="${C.indigo}"/>
    ${[60, 120, 90, 180, 150, 230].map((h, i) => `<rect x="${-110 + i * 38}" y="${200 - h}" width="28" height="${h}" rx="6" fill="${i === 5 ? C.coral : C.indigo}" ${g(4)}/>`).join("")}`;
  }
  if (l === "qris") {
    return `<rect x="-135" y="-240" width="270" height="480" fill="${C.putih}"/>
    <rect x="-135" y="-240" width="270" height="68" fill="${C.coral}"/>
    <text y="-196" text-anchor="middle" font-family="${FONT}" font-size="28" fill="#fff">QRIS</text>
    <rect x="-80" y="-120" width="160" height="160" rx="14" fill="${C.krem}" ${g(5)}/>
    <rect x="-56" y="-96" width="44" height="44" fill="${C.garis}"/>
    <rect x="12" y="-96" width="44" height="44" fill="${C.garis}"/>
    <rect x="-56" y="-28" width="44" height="44" fill="${C.garis}"/>
    <rect x="12" y="-28" width="44" height="44" fill="${C.teal}"/>
    <rect x="-80" y="76" width="160" height="42" rx="21" fill="${C.indigo}"/>`;
  }
  return `<rect x="-135" y="-240" width="270" height="480" fill="#2B3480"/>${isiLayarLaptop(l)}`;
}

export function depan({ set = "kamar", layar = "kode", gambar }: OpsiSet = {}): string {
  if (set !== "kamar" && set !== "hp") return "";

  if (set === "hp") {
    const konten = gambar
      ? `<image href="${gambar}" x="-135" y="-240" width="270" height="480" preserveAspectRatio="xMidYMid slice"/>`
      : isiLayarHp(layar);
    return `<g transform="translate(760 940)">
      <defs><clipPath id="layar-hp"><rect x="-135" y="-240" width="270" height="480" rx="26"/></clipPath></defs>
      <rect x="-144" y="-262" width="308" height="544" rx="42" fill="#000" opacity=".22"/>
      <rect x="-154" y="-272" width="308" height="544" rx="42" fill="${C.garis}" ${G}/>
      <g clip-path="url(#layar-hp)">${konten}</g>
      <rect x="-135" y="-240" width="270" height="480" rx="26" fill="none" stroke="#36314A" stroke-width="4"/>
      <rect x="-42" y="-256" width="84" height="10" rx="5" fill="#46405E"/>
    </g>`;
  }

  // Default: "kamar" (meja + laptop)
  return `<rect x="-20" y="${MEJA_Y}" width="${W + 40}" height="150" fill="#8A5A3C" ${G}/>
  <rect x="-20" y="${MEJA_Y}" width="${W + 40}" height="34" fill="#A9714B" ${G}/>
  <g transform="translate(790 ${MEJA_Y})">
    <rect x="-130" y="-176" width="260" height="176" rx="14" fill="${C.garis}"/>
    <rect x="-112" y="-160" width="224" height="140" fill="#2B3480"/>
    <g transform="translate(0 -90)">${isiLayarLaptop(layar)}</g>
    <path d="M-160 0 L-130 -10 H130 L160 0Z" fill="#CBD0F5" ${g(5)}/>
  </g>`;
}
