/**
 * Ptak – dziób i nogi dopasowane do pokarmu i środowiska (2D, SVG), lekcja `ptaki-mistrzowie-przestworzy`.
 *
 * Pięć ptaków z tabeli w lekcji (wybór przyciskami `ptak`): wróbel (ziarnojad), sikora bogatka (owadożerna),
 * jastrząb (drapieżny), kaczka krzyżówka (wodna, filtrująca), bocian biały (brodzący). Po lewej głowa z profilu
 * z dziobem, po prawej noga: chwytna na gałęzi (trzy palce do przodu, jeden przeciwstawny do tyłu), ze szponami
 * na zdobyczy, z błoną pławną, długa noga brodząca w płytkiej wodzie. Pod rysunkami krótki opis kształtu i zadania.
 * Rysunki są schematyczne: kolory przygaszone, głowy i nogi nie są w jednej skali. Scena nie ma animacji.
 *
 * Elementy (id → YAML `parts`): "dziob", "noga".
 * Stan (`controls` / `state` / `params`):
 *   ptak ("wrobel") – "wrobel" | "sikora" | "jastrzab" | "kaczka" | "bocian".
 * zespół: B6d
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B } from "./svg-wspolne";
import { Karta, Kropla, Napis, VB, Z, gladka, type Pt } from "./gad-przystosowania-do-ladu-wspolne";

type Ptak = "wrobel" | "sikora" | "jastrzab" | "kaczka" | "bocian";
const PTAKI: Record<Ptak, { nazwa: string; dziob: [string, string]; noga: [string, string] }> = {
  wrobel: { nazwa: "wróbel · ziarnojad", dziob: ["gruby, stożkowaty", "rozłupuje nasiona"], noga: ["chwytna: 3 palce + 1", "obejmuje gałąź"] },
  sikora: { nazwa: "sikora bogatka · owadożerna", dziob: ["cienki, spiczasty", "wyciąga owady ze szpar"], noga: ["chwytna: 3 palce + 1", "obejmuje gałązkę"] },
  jastrzab: { nazwa: "jastrząb · ptak drapieżny", dziob: ["mocny, hakowaty", "rozrywa mięso"], noga: ["silne palce, szpony", "chwytają zdobycz"] },
  kaczka: { nazwa: "kaczka krzyżówka · filtruje wodę", dziob: ["płaski, z blaszkami", "cedzi wodę i muł"], noga: ["palce z błoną pławną", "działają jak wiosła"] },
  bocian: { nazwa: "bocian biały · ptak brodzący", dziob: ["długi, prosty, ostry", "chwyta żaby i ryby"], noga: ["długa, cienka", "do brodzenia w wodzie"] },
};
const LISTA = Object.keys(PTAKI) as Ptak[];

const PW = 262;
const PH = 340;
const CZ = "#24232c"; // czarne upierzenie
const BIEL = "#ecebe4";
const KONTUR = "#3b3f52";
const fx = (v: number) => Math.round(v * 10) / 10;

function Oko({ x, y, r, teczowka }: { x: number; y: number; r: number; teczowka?: string }) {
  return (
    <g>
      {teczowka && <circle cx={x} cy={y} r={r * 1.9} fill={teczowka} stroke={Z.ciemny} strokeWidth={1.2} />}
      <circle cx={x} cy={y} r={r} fill={Z.ciemny} stroke={teczowka ? "none" : "#9a98a8"} strokeWidth={1.2} />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.28} fill="#f2f1f8" />
    </g>
  );
}

/** kontur dzioba: akcent, gdy to o nim mowa */
const dz = (akcent: boolean) => ({ stroke: akcent ? Z.akcent : Z.linia, strokeWidth: akcent ? 3.6 : 1.6, strokeLinejoin: "round" as const });

function GlowaWrobla({ akcent }: { akcent: boolean }) {
  const syl = gladka(
    [
      [94, 146],
      [104, 120],
      [134, 101],
      [178, 97],
      [218, 114],
      [248, 152],
      [290, 210],
      [300, 370],
      [100, 370],
      [88, 300],
      [96, 240],
      [94, 198],
    ],
    true,
  );
  return (
    <g>
      <path d={syl} fill="#cfcabd" />
      <path d="M94,146 Q100,116 134,101 Q178,90 216,112 Q200,126 150,124 Q116,132 100,150 Z" fill="#84848e" />
      <path d="M132,140 Q170,122 216,112 Q250,150 292,212 L300,310 Q250,236 200,176 Q160,150 132,140 Z" fill="#96664a" />
      <path d="M92,190 Q112,182 124,190 Q136,216 152,264 L152,372 L98,372 Q84,300 96,240 Z" fill={CZ} />
      <path d="M97,162 L124,152" stroke={CZ} strokeWidth={9} strokeLinecap="round" />
      <path d={syl} fill="none" stroke={Z.linia} strokeWidth={1.6} />
      <Oko x={126} y={150} r={7} />
      {/* ziarno w dziobie */}
      <g transform="rotate(-18 34 176)">
        <ellipse cx={34} cy={176} rx={11} ry={7} fill="#d9c79a" stroke="#5d5132" strokeWidth={1.4} />
        <path d="M25,176 L43,176 M28,173 L40,173 M28,179 L40,179" stroke="#5d5132" strokeWidth={1} />
      </g>
      <path d="M95,141 Q64,146 40,172 Q68,194 95,199 Z" fill="#6e6876" {...dz(akcent)} />
      <path d="M41,172 L97,170" fill="none" stroke={akcent ? Z.akcent : "#2a2830"} strokeWidth={1.6} />
    </g>
  );
}

function GlowaSikory({ akcent }: { akcent: boolean }) {
  const syl = gladka(
    [
      [100, 150],
      [110, 124],
      [138, 108],
      [180, 104],
      [216, 120],
      [244, 156],
      [286, 214],
      [300, 370],
      [108, 370],
      [98, 300],
      [102, 244],
      [100, 196],
    ],
    true,
  );
  return (
    <g>
      <path d={syl} fill="#d6c458" />
      <path d="M232,140 Q262,170 288,216 L300,372 L236,372 Q232,270 214,196 Z" fill="#7c8a58" />
      <path d="M100,150 Q108,118 138,108 Q180,98 216,120 Q232,132 238,150 Q210,138 166,134 Q130,138 106,158 Z" fill={CZ} />
      <path d="M100,198 L100,170 Q120,180 146,200 Q176,210 206,196 Q232,172 238,150 Q250,158 244,184 Q218,216 180,228 L162,228 L160,372 L124,372 L124,244 Q108,220 100,198 Z" fill={CZ} />
      <path d={gladka([[116, 162], [150, 146], [196, 146], [228, 160], [206, 188], [170, 198], [134, 188]], true)} fill={BIEL} />
      <path d={syl} fill="none" stroke={Z.linia} strokeWidth={1.6} />
      <Oko x={128} y={146} r={6} />
      {/* gąsienica w dziobie */}
      <path d={gladka([[42, 146], [50, 160], [44, 174], [54, 188], [48, 202]])} fill="none" stroke="#9ab85a" strokeWidth={10} strokeLinecap="round" />
      <path d="M44,154 l10,-2 M42,168 l10,2 M46,182 l10,-2 M46,196 l9,2" stroke="#5f7a34" strokeWidth={1.4} />
      <path d="M101,150 Q78,158 58,173 Q80,180 101,186 Z" fill="#55525e" {...dz(akcent)} />
      <path d="M60,173 L102,168" fill="none" stroke={akcent ? Z.akcent : "#2a2830"} strokeWidth={1.4} />
    </g>
  );
}

function GlowaJastrzebia({ akcent }: { akcent: boolean }) {
  const syl = gladka(
    [
      [104, 140],
      [116, 116],
      [146, 102],
      [192, 100],
      [232, 122],
      [256, 160],
      [290, 220],
      [300, 370],
      [112, 370],
      [100, 300],
      [104, 246],
      [104, 200],
    ],
    true,
  );
  return (
    <g>
      <defs>
        <clipPath id="dn-jastrzab">
          <path d={syl} />
        </clipPath>
      </defs>
      <path d={syl} fill="#d6d0c2" />
      <g clipPath="url(#dn-jastrzab)">
        {/* prążkowana pierś */}
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M90,${216 + i * 15} q20,-8 40,0 t40,0 t40,0 t40,0`} fill="none" stroke="#6c6870" strokeWidth={2.6} />
        ))}
        <path d="M104,140 Q112,112 146,102 Q192,94 232,122 Q262,160 292,222 L300,372 L250,372 Q236,280 214,216 Q184,172 140,154 Q118,150 104,156 Z" fill="#6c6870" />
        <path d={gladka([[114, 136], [150, 127], [196, 131], [228, 148]])} fill="none" stroke={BIEL} strokeWidth={7} strokeLinecap="round" />
      </g>
      <path d={syl} fill="none" stroke={Z.linia} strokeWidth={1.6} />
      <Oko x={138} y={156} r={5} teczowka="#dfa23c" />
      <path d="M118,144 Q136,138 154,143" fill="none" stroke={CZ} strokeWidth={4.5} strokeLinecap="round" />
      {/* dziób: żółta woskówka u nasady i hak */}
      <path d="M105,172 L78,178 Q70,190 84,195 L105,197 Z" fill="#4d4a54" {...dz(akcent)} />
      <path d="M90,136 Q60,138 51,166 Q47,186 58,201 Q61,186 74,177 L89,170 Q84,152 90,136 Z" fill="#3d3a44" {...dz(akcent)} />
      <path d="M105,133 L90,136 Q84,152 89,170 L105,172 Z" fill="#d9b84a" {...dz(akcent)} />
      <circle cx={97} cy={149} r={2.4} fill={Z.ciemny} />
    </g>
  );
}

function GlowaKaczki({ akcent }: { akcent: boolean }) {
  const syl = gladka(
    [
      [124, 146],
      [134, 120],
      [160, 104],
      [200, 104],
      [230, 126],
      [238, 170],
      [240, 220],
      [262, 268],
      [300, 370],
      [140, 370],
      [134, 300],
      [136, 240],
      [134, 200],
      [126, 182],
    ],
    true,
  );
  return (
    <g>
      <defs>
        <clipPath id="dn-kaczka">
          <path d={syl} />
        </clipPath>
      </defs>
      {/* woda przed kaczką */}
      <rect x={-10} y={214} width={150} height={140} fill={Z.woda} opacity={0.14} />
      <path d="M-10,214 q12,-6 25,0 t25,0 t25,0 t25,0 t25,0 t25,0" fill="none" stroke={Z.woda} strokeWidth={2.5} />
      <path d={syl} fill="#3d7458" />
      <g clipPath="url(#dn-kaczka)">
        <path d="M120,236 Q186,244 246,222 L310,300 L310,380 L120,380 Z" fill="#7a5648" />
        <path d={gladka([[128, 226], [186, 236], [246, 214]])} fill="none" stroke={BIEL} strokeWidth={10} />
      </g>
      <path d={syl} fill="none" stroke={Z.linia} strokeWidth={1.6} />
      <Oko x={152} y={140} r={6.5} />
      {/* dziób: szeroki, płaski; na brzegach drobne rogowe blaszki (to nie zęby) */}
      <path d="M128,182 Q84,188 42,187 Q32,190 42,194 Q86,197 129,191 Z" fill="#c4a644" {...dz(akcent)} />
      <path d="M126,138 Q86,148 40,158 Q18,162 16,173 Q18,184 40,185 Q86,186 128,181 Z" fill="#d2b44c" {...dz(akcent)} />
      <path d={Array.from({ length: 26 }, (_, i) => `M${40 + i * 3.4},${fx(180.5 + (i > 20 ? (i - 20) * 0.1 : 0))} l0,5.5`).join(" ")} fill="none" stroke={akcent ? Z.akcent : "#5d5132"} strokeWidth={1.3} />
      <ellipse cx={21} cy={173} rx={5} ry={4.5} fill="#5d5132" />
      <ellipse cx={100} cy={153} rx={6} ry={2.4} fill="#5d5132" />
      {/* woda wypływa między blaszkami, pokarm zostaje */}
      <Kropla x={52} y={212} r={4.5} />
      <Kropla x={78} y={224} r={4} opacity={0.8} />
      <Kropla x={100} y={210} r={3.5} opacity={0.7} />
      {[
        [30, 206],
        [66, 202],
        [112, 206],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill={Z.plaz} />
      ))}
    </g>
  );
}

function GlowaBociana({ akcent }: { akcent: boolean }) {
  const syl = gladka(
    [
      [166, 142],
      [176, 116],
      [200, 102],
      [228, 106],
      [246, 130],
      [244, 180],
      [240, 240],
      [252, 300],
      [256, 370],
      [190, 370],
      [192, 300],
      [196, 230],
      [188, 186],
      [170, 176],
    ],
    true,
  );
  return (
    <g>
      <path d={syl} fill="#e8e6df" stroke={Z.linia} strokeWidth={1.6} />
      <path d="M168,150 L188,138" stroke={CZ} strokeWidth={5} strokeLinecap="round" />
      <Oko x={192} y={134} r={5.5} />
      {/* żaba na brzegu */}
      <g opacity={0.95}>
        <path d="M22,232 Q26,214 46,214 Q66,216 68,232 Q60,240 40,240 Q26,240 22,232 Z" fill={Z.plaz} stroke="#3e5236" strokeWidth={1.4} />
        <path d="M60,234 l12,8 l-14,2 M30,236 l-8,8 l12,0" fill="none" stroke={Z.plaz} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={32} cy={218} r={4} fill="#c8b27a" />
        <circle cx={32} cy={218} r={1.8} fill={Z.ciemny} />
      </g>
      <path d="M167,138 Q92,152 12,190 Q94,184 172,178 Z" fill="#c9574c" {...dz(akcent)} />
      <path d="M14,189 Q92,170 168,160" fill="none" stroke={akcent ? Z.akcent : "#6b2a26"} strokeWidth={1.6} />
    </g>
  );
}

/* ───────── nogi ───────── */

/** Palec obejmujący gałąź albo zdobycz: łuk wokół elipsy od kąta `a0` do `a1` (stopnie; 0 = szczyt, dodatnie = w lewo). */
function Palec({ cx, cy, rx, ry, a0, a1, grub, kolor, kontur, pazur, pazurKolor, luski = false }: { cx: number; cy: number; rx: number; ry: number; a0: number; a1: number; grub: number; kolor: string; kontur: string; pazur: number; pazurKolor: string; luski?: boolean }) {
  // kąty liczone od szczytu: dodatnie w lewo (palce przednie), ujemne w prawo (palec tylny)
  const pkt = (a: number): Pt => {
    const r = (a * Math.PI) / 180;
    return [cx - rx * Math.sin(r), cy - ry * Math.cos(r)];
  };
  const pts = Array.from({ length: 15 }, (_, i) => pkt(a0 + ((a1 - a0) * i) / 14));
  const d = "M" + pts.map((p) => `${fx(p[0])},${fx(p[1])}`).join(" L");
  const e = pts[14]!;
  const q = pts[13]!;
  const l = Math.hypot(e[0] - q[0], e[1] - q[1]) || 1;
  const tx = (e[0] - q[0]) / l;
  const ty = (e[1] - q[1]) / l;
  // pazur zagina się do środka (w stronę gałęzi)
  const il = Math.hypot(cx - e[0], cy - e[1]) || 1;
  const ix = (cx - e[0]) / il;
  const iy = (cy - e[1]) / il;
  const pz = `M${fx(e[0] - ix * grub * 0.4)},${fx(e[1] - iy * grub * 0.4)} Q${fx(e[0] + tx * pazur * 0.8 - ix * grub * 0.3)},${fx(e[1] + ty * pazur * 0.8 - iy * grub * 0.3)} ${fx(e[0] + tx * pazur * 0.7 + ix * pazur * 0.7)},${fx(e[1] + ty * pazur * 0.7 + iy * pazur * 0.7)} Q${fx(e[0] + tx * pazur * 0.3 + ix * grub * 0.2)},${fx(e[1] + ty * pazur * 0.3 + iy * grub * 0.2)} ${fx(e[0] + ix * grub * 0.45)},${fx(e[1] + iy * grub * 0.45)} Z`;
  // poprzeczne rogowe tarczki na palcu (co drugi punkt)
  let tarczki = "";
  for (let i = 2; i < 13; i += 2) {
    const a = pts[i - 1]!;
    const b = pts[i + 1]!;
    const m = pts[i]!;
    const tl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / tl;
    const ny = (b[0] - a[0]) / tl;
    tarczki += `M${fx(m[0] - nx * grub * 0.42)},${fx(m[1] - ny * grub * 0.42)} L${fx(m[0] + nx * grub * 0.42)},${fx(m[1] + ny * grub * 0.42)} `;
  }
  return (
    <g>
      <path d={pz} fill={pazurKolor} stroke={pazurKolor === Z.akcent ? Z.akcent : "#9a98a8"} strokeWidth={1.2} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={kontur} strokeWidth={grub + 3} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={kolor} strokeWidth={grub} strokeLinecap="round" strokeLinejoin="round" />
      {luski && <path d={tarczki} fill="none" stroke="#2a2830" strokeOpacity={0.45} strokeWidth={1.3} strokeLinecap="round" />}
    </g>
  );
}

function NogaChwytna({ r, grub, kolor, akcent }: { r: number; grub: number; kolor: string; akcent: boolean }) {
  const cx = 128;
  const cy = 232;
  const o = grub / 2 + 1;
  const kontur = Z.linia;
  const pazur = grub * 1.5;
  const pazurKolor = "#4a4752";
  const top = cy - r - o - grub * 0.3; // miejsce, w którym skok przechodzi w palce
  // skok: lekko zwężający się, z poprzecznymi tarczkami
  const skok = `M${fx(cx + 26 - grub * 0.55)},-12 L${fx(cx + 2 - grub * 0.6)},${fx(top)} L${fx(cx + 2 + grub * 0.6)},${fx(top)} L${fx(cx + 26 + grub * 0.55)},-12 Z`;
  const tarczki = Array.from({ length: 9 }, (_, i) => {
    const t = (i + 1) / 10;
    const x = cx + 26 + (2 - 26) * t;
    const y = -12 + (top + 12) * t;
    return `M${fx(x - grub * 0.5)},${fx(y + 1)} L${fx(x + grub * 0.5)},${fx(y - 1)}`;
  }).join(" ");
  return (
    <g>
      {/* gałąź w przekroju: kora i słoje */}
      <circle cx={cx} cy={cy} r={r} fill="#6f6048" stroke="#4d4231" strokeWidth={4} />
      {[0.7, 0.42, 0.16].map((k) => (
        <circle key={k} cx={cx + 1.5} cy={cy + 1} r={r * k} fill="none" stroke="#a08c6a" strokeOpacity={0.55} strokeWidth={1.4} />
      ))}
      {/* palec tylny – przeciwstawny, obejmuje gałąź od tyłu */}
      <Palec cx={cx} cy={cy} rx={r + o} ry={r + o} a0={-4} a1={-118} grub={grub} kolor={kolor} kontur={akcent ? Z.akcent : kontur} pazur={pazur} pazurKolor={akcent ? Z.akcent : pazurKolor} luski />
      {/* trzy palce przednie: w widoku z boku leżą jeden za drugim, widać trzy końce z pazurami */}
      <Palec cx={cx} cy={cy} rx={r + o + grub * 0.9} ry={r + o + grub * 0.9} a0={6} a1={150} grub={grub * 0.9} kolor={kolor} kontur={kontur} pazur={pazur} pazurKolor={pazurKolor} luski />
      <Palec cx={cx} cy={cy} rx={r + o + grub * 0.45} ry={r + o + grub * 0.45} a0={5} a1={122} grub={grub * 0.95} kolor={kolor} kontur={kontur} pazur={pazur} pazurKolor={pazurKolor} luski />
      <Palec cx={cx} cy={cy} rx={r + o} ry={r + o} a0={4} a1={92} grub={grub} kolor={kolor} kontur={kontur} pazur={pazur} pazurKolor={pazurKolor} luski />
      {/* skok */}
      <path d={skok} fill={kolor} stroke={kontur} strokeWidth={2} strokeLinejoin="round" />
      <path d={tarczki} fill="none" stroke="#2a2830" strokeOpacity={0.45} strokeWidth={1.3} strokeLinecap="round" />
      <ellipse cx={cx + 2} cy={top + 2} rx={grub * 0.85} ry={grub * 0.65} fill={kolor} stroke={kontur} strokeWidth={1.6} />
    </g>
  );
}

function NogaJastrzebia({ akcent }: { akcent: boolean }) {
  const cx = 152;
  const cy = 246;
  const rx = 66;
  const ry = 42;
  const zolty = "#d2b44c";
  const szpon = akcent ? Z.akcent : "#2f2d36";
  return (
    <g>
      {/* zdobycz: mysz */}
      <path d="M222,262 Q262,270 256,300" fill="none" stroke="#a9a6b6" strokeWidth={4} strokeLinecap="round" />
      <path d={gladka([[14, 258], [40, 236], [86, 208], [140, 202], [196, 216], [222, 248], [200, 280], [130, 290], [60, 284], [30, 272]], true)} fill="#8d8a92" stroke={Z.linia} strokeWidth={1.6} />
      <circle cx={52} cy={228} r={11} fill="#a9a6b6" stroke={Z.linia} strokeWidth={1.4} />
      <circle cx={34} cy={250} r={3} fill={Z.ciemny} />
      <Palec cx={cx} cy={cy} rx={rx + 8} ry={ry + 8} a0={-4} a1={-70} grub={15} kolor={zolty} kontur={Z.linia} pazur={34} pazurKolor={szpon} />
      <Palec cx={cx} cy={cy} rx={rx + 26} ry={ry + 26} a0={6} a1={44} grub={15} kolor={zolty} kontur={Z.linia} pazur={32} pazurKolor={szpon} />
      <Palec cx={cx} cy={cy} rx={rx + 17} ry={ry + 17} a0={5} a1={66} grub={15} kolor={zolty} kontur={Z.linia} pazur={32} pazurKolor={szpon} />
      <Palec cx={cx} cy={cy} rx={rx + 8} ry={ry + 8} a0={4} a1={54} grub={15} kolor={zolty} kontur={Z.linia} pazur={32} pazurKolor={szpon} />
      {/* skok i opierzone „spodnie” */}
      <path d={`M150,60 L${cx + 6},${cy - ry - 16}`} fill="none" stroke={Z.linia} strokeWidth={23} strokeLinecap="round" />
      <path d={`M150,60 L${cx + 6},${cy - ry - 16}`} fill="none" stroke={zolty} strokeWidth={20} strokeLinecap="round" />
      <path d="M112,-10 Q104,60 128,100 Q150,116 176,98 Q196,56 190,-10 Z" fill="#d6d0c2" stroke={Z.linia} strokeWidth={1.6} />
      <path d="M118,30 q16,-8 32,0 t32,0 M116,54 q16,-8 32,0 t32,0 M124,78 q14,-7 28,0 t26,0" fill="none" stroke="#6c6870" strokeWidth={2.4} />
    </g>
  );
}

function NogaKaczki({ akcent }: { akcent: boolean }) {
  const a: Pt = [138, 156];
  const t: Pt[] = [
    [34, 270],
    [120, 310],
    [224, 272],
  ];
  const pom = "#d58a4c";
  let blona = `M${a[0]},${a[1]} L${t[0]![0]},${t[0]![1]}`;
  for (let i = 0; i < 2; i++) {
    const p = t[i]!;
    const q = t[i + 1]!;
    const mx = (p[0] + q[0]) / 2;
    const my = (p[1] + q[1]) / 2;
    blona += ` Q${fx(mx + (a[0] - mx) * 0.14)},${fx(my + (a[1] - my) * 0.14)} ${q[0]},${q[1]}`;
  }
  blona += " Z";
  return (
    <g>
      {/* woda */}
      <rect x={-10} y={120} width={PW + 20} height={PH} fill={Z.woda} opacity={0.12} />
      <path d={`M-10,120 q12,-6 25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0`} fill="none" stroke={Z.woda} strokeWidth={2.5} />
      <path d="M150,-12 L138,156" fill="none" stroke={Z.linia} strokeWidth={17} strokeLinecap="round" />
      <path d="M150,-12 L138,156" fill="none" stroke={pom} strokeWidth={14} strokeLinecap="round" />
      {/* krótki palec tylny */}
      <path d="M142,150 L176,176" fill="none" stroke={pom} strokeWidth={8} strokeLinecap="round" />
      <path d={blona} fill={pom} fillOpacity={0.55} stroke={akcent ? Z.akcent : "#8a5226"} strokeWidth={akcent ? 3.4 : 1.8} strokeLinejoin="round" />
      {t.map((p, i) => (
        <g key={i}>
          <line x1={a[0]} y1={a[1]} x2={p[0]} y2={p[1]} stroke={pom} strokeWidth={11} strokeLinecap="round" />
          <circle cx={p[0]} cy={p[1]} r={3.4} fill="#4a4752" />
        </g>
      ))}
    </g>
  );
}

function NogaBociana({ akcent }: { akcent: boolean }) {
  const czerw = "#c9574c";
  const noga = "M150,44 L136,158 L150,292";
  const palce = "M150,292 L62,304 M150,292 L84,322 M150,292 L124,330 M150,292 L184,306";
  return (
    <g>
      {/* płytka woda */}
      <rect x={-10} y={258} width={PW + 20} height={PH} fill={Z.woda} opacity={0.14} />
      <path d={`M-10,258 q12,-6 25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0`} fill="none" stroke={Z.woda} strokeWidth={2.5} />
      <path d={palce} fill="none" stroke={akcent ? Z.akcent : Z.linia} strokeWidth={9.5} strokeLinecap="round" />
      <path d={noga} fill="none" stroke={akcent ? Z.akcent : Z.linia} strokeWidth={12.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={palce} fill="none" stroke={czerw} strokeWidth={6.5} strokeLinecap="round" />
      <path d={noga} fill="none" stroke={czerw} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={136} cy={158} r={8} fill={czerw} stroke={akcent ? Z.akcent : Z.linia} strokeWidth={1.6} />
      {/* opierzona górna część nogi */}
      <path d="M112,-10 Q108,36 134,58 Q152,66 170,54 Q190,30 188,-10 Z" fill="#e8e6df" stroke={Z.linia} strokeWidth={1.6} />
    </g>
  );
}

export default function PtakDziobyINogi() {
  const scene = useScene();
  const ptakIn = useSceneValue<string>("ptak", "wrobel");
  const ptak: Ptak = (LISTA as string[]).includes(ptakIn) ? (ptakIn as Ptak) : "wrobel";
  const wyb = scene.active ?? scene.focus;
  // bez wyboru świecą obie cechy: dziób i to, co wyróżnia nogę
  const aDziob = wyb == null || wyb === "dziob";
  const aNoga = wyb == null || wyb === "noga";
  const opis = PTAKI[ptak];
  const kx = [12, 306] as const;
  const ky = 56;
  const kw = 282;
  const kh = 494;

  return (
    <SvgStage viewBox={`0 0 ${VB.W} ${VB.H}`} role="img" aria-label={`${opis.nazwa}. Dziób: ${opis.dziob.join(", ")}. Noga: ${opis.noga.join(", ")}.`}>
      <defs>
        <clipPath id="dn-pole">
          <rect x={0} y={0} width={PW} height={PH} rx={10} />
        </clipPath>
      </defs>
      <Napis x={16} y={38} size={24} weight={700}>
        {opis.nazwa}
      </Napis>

      <SvgPart id="dziob" anchor={[kx[0] + kw - 26, ky + 22]}>
        <Karta x={kx[0]} y={ky} w={kw} h={kh} tytul="dziób" mocna={wyb === "dziob"} />
        <g transform={`translate(${kx[0] + 10} ${ky + 44})`} clipPath="url(#dn-pole)">
          <rect x={0} y={0} width={PW} height={PH} fill="transparent" />
          {ptak === "wrobel" && <GlowaWrobla akcent={aDziob} />}
          {ptak === "sikora" && <GlowaSikory akcent={aDziob} />}
          {ptak === "jastrzab" && <GlowaJastrzebia akcent={aDziob} />}
          {ptak === "kaczka" && <GlowaKaczki akcent={aDziob} />}
          {ptak === "bocian" && <GlowaBociana akcent={aDziob} />}
        </g>
        <Napis x={kx[0] + kw / 2} y={ky + kh - 52} anchor="middle" size={23} weight={700}>
          {opis.dziob[0]}
        </Napis>
        <Napis x={kx[0] + kw / 2} y={ky + kh - 22} anchor="middle" size={23} color={B.muted}>
          {opis.dziob[1]}
        </Napis>
      </SvgPart>

      <SvgPart id="noga" anchor={[kx[1] + kw - 26, ky + 22]}>
        <Karta x={kx[1]} y={ky} w={kw} h={kh} tytul="noga" mocna={wyb === "noga"} />
        <g transform={`translate(${kx[1] + 10} ${ky + 44})`} clipPath="url(#dn-pole)">
          <rect x={0} y={0} width={PW} height={PH} fill="transparent" />
          {ptak === "wrobel" && <NogaChwytna r={46} grub={18} kolor="#b08a7a" akcent={aNoga} />}
          {ptak === "sikora" && <NogaChwytna r={32} grub={14} kolor="#8a93a6" akcent={aNoga} />}
          {ptak === "jastrzab" && <NogaJastrzebia akcent={aNoga} />}
          {ptak === "kaczka" && <NogaKaczki akcent={aNoga} />}
          {ptak === "bocian" && <NogaBociana akcent={aNoga} />}
        </g>
        <Napis x={kx[1] + kw / 2} y={ky + kh - 52} anchor="middle" size={23} weight={700}>
          {opis.noga[0]}
        </Napis>
        <Napis x={kx[1] + kw / 2} y={ky + kh - 22} anchor="middle" size={23} color={B.muted}>
          {opis.noga[1]}
        </Napis>
      </SvgPart>
    </SvgStage>
  );
}
