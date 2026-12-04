/**
 * Wspólne rzeczy scen zespołu B6c (SVG, bez three.js – plik pomocniczy, nie scena):
 * `biologia/ryba-przystosowania`, `biologia/ryba-skrzela`, `biologia/ryba-rozwoj`, `biologia/plaz-przeobrazenie`.
 *
 * - `R` – kolory znaczeniowe (te same rzeczy = ten sam kolor we wszystkich scenach zespołu: woda, skrzela i krew,
 *   gaz w pęcherzu pławnym i w płucach, ciało zwierzęcia, akcent),
 * - `T` – napis SVG w kroju portalu,
 * - `Okon` – okoń z boku (głowa po lewej) w ramce ok. 510 × 250: dwie płetwy grzbietowe, płetwy piersiowe tuż za pokrywą
 *   skrzelową, brzuszne na spodzie ciała (nieco dalej ku tyłowi), odbytowa między odbytem a płetwą ogonową, linia
 *   boczna, łuski zachodzące dachówkowato ku ogonowi; pęcherz pławny i skrzela „jak na prześwietleniu”,
 * - `OsEtapow`, `Wiersz` – oś etapów rozwoju i wiersze karty („żyje”, „oddycha”…) dla scen o rozwoju ryby i żaby,
 * - `gladka` – gładka krzywa przez punkty (do płetw i ogonów).
 * Zespół: B6c.
 */
import type { ReactNode } from "react";
import { B, FONT } from "./svg-wspolne";

/** Kolory znaczeniowe zespołu B6c. */
export const R = {
  cialo: "#8fa37a", // ciało ryby (jak okoń w kluczu zwierząt)
  cialoCiemne: "#33402c",
  pletwa: "#a9b596",
  kontur: "#b9b6cc",
  hl: B.accent, // element, o którym mowa w kroku
  woda: B.cyan,
  wodaTlo: "rgba(111,205,230,0.09)",
  skrzela: "#e8707a", // skrzela i krew (jak tlen we krwi w innych scenach biologii)
  gaz: "#f3ead0", // gaz: pęcherz pławny, płuca, powietrze
  zoltko: B.sun, // żółtko – zapas pokarmu zarodka i larwy
  dno: "#5d5646",
  roslina: "#4f8f6c",
  oko: "#cdbf86",
  zrenica: "#1e1c28",
} as const;

export function T({
  x,
  y,
  children,
  size = 23,
  color = B.text,
  weight = 400,
  anchor = "start",
  opacity,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

export type P = readonly [number, number];
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();

/** Gładka krzywa (Catmull–Rom → Bézier) przez punkty; `start` = "M" albo "L" (dołączenie do ścieżki). */
export function gladka(pts: readonly P[], start: "M" | "L" = "M"): string {
  if (pts.length < 2) return "";
  let d = `${start}${f1(pts[0]![0])},${f1(pts[0]![1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!;
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f1(c1[0])},${f1(c1[1])} ${f1(c2[0])},${f1(c2[1])} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return d;
}

/* ───────────────────────── okoń ───────────────────────── */

type Seg = readonly [number, number, number, number, number, number, number, number];

/** Grzbiet: od pyska do nasady ogona. */
const GORA: Seg[] = [
  [18, 128, 32, 114, 50, 100, 70, 93],
  [70, 93, 84, 88, 94, 84, 104, 79],
  [104, 79, 124, 68, 150, 59, 178, 59],
  [178, 59, 240, 60, 330, 92, 408, 114],
];
/** Brzuch: od nasady ogona do podgardla. */
const DOL: Seg[] = [
  [408, 150, 366, 158, 326, 172, 292, 180],
  [292, 180, 252, 187, 224, 189, 198, 188],
  [198, 188, 152, 187, 112, 182, 86, 170],
];

function probki(segs: Seg[], n = 20): P[] {
  const out: P[] = [];
  for (const [x0, y0, x1, y1, x2, y2, x3, y3] of segs)
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const a = (1 - t) ** 3;
      const b = 3 * (1 - t) ** 2 * t;
      const c = 3 * (1 - t) * t * t;
      const d = t ** 3;
      out.push([a * x0 + b * x1 + c * x2 + d * x3, a * y0 + b * y1 + c * y2 + d * y3]);
    }
  return out;
}
const GORA_P = probki(GORA);
const DOL_P = probki(DOL).reverse();

function yNa(pts: P[], x: number): number {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]!;
    const b = pts[i + 1]!;
    if (x >= a[0] && x <= b[0] && b[0] > a[0]) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
  }
  return x < pts[0]![0] ? pts[0]![1] : pts[pts.length - 1]![1];
}
/** wysokość grzbietu / brzucha okonia nad punktem x (współrzędne rysunku) */
export const grzbietY = (x: number) => yNa(GORA_P, x);
export const brzuchY = (x: number) => yNa(DOL_P, x);

const seg = (s: Seg) => `C${s[2]},${s[3]} ${s[4]},${s[5]} ${s[6]},${s[7]}`;
/** Sylwetka bez żuchwy (żuchwa jest osobnym kształtem – otwiera się w scenie o skrzelach). */
const CIALO =
  `M18,128 ${GORA.map(seg).join(" ")} Q413,132 408,150 ${DOL.map(seg).join(" ")} ` + `C76,165 68,158 63,149 L58,143 C46,137 32,131 18,128 Z`;
const ZUCHWA = "M63,149 L58,144 C46,139 32,134 19,131 Q12,133 18,138 C38,151 60,163 86,170 C76,165 68,158 63,149 Z";
/** Pokrywa skrzelowa (wieczko): tylna krawędź z kolcem. */
const POKRYWA = "M100,90 C118,90 134,104 138,124 C134,140 122,157 104,167 C96,160 92,140 93,120 C93,108 96,98 100,90 Z";
/** tylna krawędź pokrywy – za nią otwiera się szczelina skrzelowa */
const POKRYWA_TYL = "M106,92 C120,94 134,106 138,124 C134,140 124,155 108,165";
const PECHERZ = "M170,119 C182,104 250,102 304,118 C262,134 196,136 170,119 Z";
export const LINIA_BOCZNA = "M128,101 C168,84 236,84 300,104 C340,117 376,127 408,132";

/** krawędź pokrywy skrzelowej – tu zaczynają się łuski tułowia */
const zaPokrywa = (y: number) => 139 - ((y - 124) * (y - 124)) / 52;

interface Pletwa {
  /** obrys (wypełnienie) */
  d: string;
  /** promienie */
  promienie: string;
}

function pletwaZPromieni(baza: P[], szczyty: P[], wklesle = 0): Pletwa {
  // krawędź błony: między szczytami lekko wklęsła (kolce) albo gładka
  let brzeg = `M${f1(baza[0]![0])},${f1(baza[0]![1])} L${f1(szczyty[0]![0])},${f1(szczyty[0]![1])}`;
  if (wklesle > 0) {
    for (let i = 1; i < szczyty.length; i++) {
      const a = szczyty[i - 1]!;
      const b = szczyty[i]!;
      const mx = (a[0] + b[0]) / 2;
      const my = (a[1] + b[1]) / 2 + wklesle;
      brzeg += ` Q${f1(mx)},${f1(my)} ${f1(b[0])},${f1(b[1])}`;
    }
  } else {
    brzeg += " " + gladka(szczyty, "L").replace(/^L[^ ]+ /, "");
  }
  const powrot = [...baza]
    .reverse()
    .map((p) => `L${f1(p[0])},${f1(p[1])}`)
    .join(" ");
  const promienie = baza.map((p, i) => `M${f1(p[0])},${f1(p[1])} L${f1(szczyty[i]![0])},${f1(szczyty[i]![1])}`).join(" ");
  return { d: `${brzeg} ${powrot} Z`, promienie };
}

/** Pierwsza płetwa grzbietowa – twarde promienie (kolce). */
const GRZBIETOWA_1: Pletwa = (() => {
  const h = [24, 39, 48, 52, 53, 52, 49, 45, 40, 34, 27, 19, 10];
  const baza: P[] = [];
  const szczyty: P[] = [];
  h.forEach((hi, i) => {
    const u = i / (h.length - 1);
    const x = 126 + 124 * u;
    const y = grzbietY(x) + 1.5;
    baza.push([x, y]);
    szczyty.push([x + 7 + 8 * u, y - hi]);
  });
  return pletwaZPromieni(baza, szczyty, 3.5);
})();
/** Druga płetwa grzbietowa – miękkie promienie. */
const GRZBIETOWA_2: Pletwa = (() => {
  const h = [26, 39, 42, 41, 38, 34, 29, 23, 17, 11];
  const baza: P[] = [];
  const szczyty: P[] = [];
  h.forEach((hi, i) => {
    const u = i / (h.length - 1);
    const x = 272 + 74 * u;
    const y = grzbietY(x) + 1.5;
    baza.push([x, y]);
    szczyty.push([x + 9 + 7 * u, y - hi]);
  });
  return pletwaZPromieni(baza, szczyty);
})();
const ODBYTOWA: Pletwa = (() => {
  const h = [30, 40, 39, 35, 29, 23, 16, 10];
  const baza: P[] = [];
  const szczyty: P[] = [];
  h.forEach((hi, i) => {
    const u = i / (h.length - 1);
    const x = 300 + 48 * u;
    const y = brzuchY(x) - 1.5;
    baza.push([x, y]);
    szczyty.push([x + 8 + 8 * u, y + hi]);
  });
  return pletwaZPromieni(baza, szczyty);
})();
const OGONOWA: Pletwa = {
  d: "M406,113 C430,106 462,94 494,80 C486,100 477,118 473,132 C477,146 486,164 494,184 C462,170 430,158 406,151 Q411,132 406,113 Z",
  promienie: [
    [489, 84],
    [483, 100],
    [477, 116],
    [473, 132],
    [477, 148],
    [483, 164],
    [489, 180],
  ]
    .map(([x, y], i) => `M408,${120 + i * 4} L${x},${y}`)
    .join(" "),
};
const PIERSIOWA: Pletwa = {
  d: "M139,138 C158,131 184,138 198,154 C199,164 190,170 176,168 C160,166 147,160 141,153 Z",
  promienie: [
    [196, 156],
    [190, 163],
    [180, 166],
    [168, 165],
    [156, 161],
  ]
    .map(([x, y]) => `M141,146 L${x},${y}`)
    .join(" "),
};
const BRZUSZNA: Pletwa = {
  d: "M152,187 L180,188 C196,202 206,220 206,240 C184,234 162,214 152,187 Z",
  promienie: [
    [203, 236],
    [197, 226],
    [190, 215],
    [183, 203],
    [170, 220],
  ]
    .map(([x, y]) => `M159,189 L${x},${y}`)
    .join(" "),
};

/** Łuski tułowia: łuki wypukłe ku ogonowi (wolny brzeg łuski zwrócony do tyłu). */
const LUSKI: string = (() => {
  let d = "";
  for (let r = 0; r < 12; r++) {
    const y = 70 + r * 10.5;
    for (let c = 0; c < 26; c++) {
      const x = 118 + c * 11.5 + (r % 2) * 5.75;
      if (x < zaPokrywa(y) + 4 || x > 402) continue;
      if (y < grzbietY(x) + 6 || y > brzuchY(x) - 6) continue;
      d += `M${f1(x)},${f1(y - 5)} Q${f1(x + 6)},${f1(y)} ${f1(x)},${f1(y + 5)} `;
    }
  }
  return d;
})();
/** Ciemne pręgi okonia – od grzbietu, zwężają się ku brzuchowi. */
const PREGI: string = [148, 188, 230, 272, 314, 356]
  .map((x, i) => {
    const y0 = grzbietY(x) - 2;
    const dl = (brzuchY(x) - grzbietY(x)) * (0.72 - i * 0.03);
    return `M${x - 10},${f1(y0)} L${x + 10},${f1(y0)} Q${x + 6},${f1(y0 + dl * 0.6)} ${x + 1},${f1(y0 + dl)} Q${x - 6},${f1(y0 + dl * 0.6)} ${x - 10},${f1(y0)} Z`;
  })
  .join(" ");

/** Łuki skrzelowe pod pokrywą (widok „na prześwietleniu”): 4 łuki z listkami zwróconymi ku tyłowi. */
const LUKI: { luk: string; listki: string }[] = [0, 1, 2, 3].map((i) => {
  const dx = i * 6.5;
  return {
    luk: `M${103 + dx * 0.8},${99 + i} C${111 + dx},${113} ${111 + dx},${139} ${103 + dx * 0.8},${158 - i}`,
    listki: `M${106.5 + dx * 0.8},${101 + i} C${114.5 + dx},${114} ${114.5 + dx},${138} ${106.5 + dx * 0.8},${156 - i}`,
  };
});

export type OkonId =
  | "ksztalt-ciala"
  | "luski"
  | "pokrywa-skrzelowa"
  | "skrzela"
  | "pysk"
  | "pecherz-plawny"
  | "linia-boczna"
  | "pletwy-piersiowe"
  | "pletwy-brzuszne"
  | "pletwa-grzbietowa"
  | "pletwa-ogonowa"
  | "pletwa-odbytowa";

/**
 * Kotwice znaczników (współrzędne rysunku okonia): znacznik stoi obok ryby, żeby nie zasłaniał rysunku,
 * a cienka kreska prowadzi od niego do elementu (`cel`).
 */
export const OKON_KOTWICE: Record<OkonId, { znacznik: P; cel: P }> = {
  "ksztalt-ciala": { znacznik: [22, 70], cel: [50, 102] },
  luski: { znacznik: [392, 196], cel: [362, 150] },
  "pokrywa-skrzelowa": { znacznik: [84, 214], cel: [110, 160] },
  skrzela: { znacznik: [84, 214], cel: [110, 150] },
  pysk: { znacznik: [10, 176], cel: [36, 140] },
  "pecherz-plawny": { znacznik: [254, 232], cel: [250, 130] },
  "linia-boczna": { znacznik: [432, 78], cel: [396, 128] },
  "pletwy-piersiowe": { znacznik: [130, 252], cel: [166, 160] },
  "pletwy-brzuszne": { znacznik: [212, 262], cel: [200, 232] },
  "pletwa-grzbietowa": { znacznik: [200, -12], cel: [196, 22] },
  "pletwa-ogonowa": { znacznik: [470, 214], cel: [476, 166] },
  "pletwa-odbytowa": { znacznik: [344, 246], cel: [332, 208] },
};

export interface OkonProps {
  /** czy element świeci (akcent) */
  hl?: (id: OkonId) => boolean;
  /** opakowanie elementu (np. `SvgPart`); `glowny` = egzemplarz ze znacznikiem */
  owin?: (id: OkonId, dzieci: ReactNode, glowny: boolean) => ReactNode;
  /** pęcherz pławny: grubość względem stanu równowagi (1); `null` – nie rysuj */
  pecherz?: number | null;
  /** łuki skrzelowe widoczne przez pokrywę */
  skrzela?: boolean;
  /** otwarcie pyska 0–1 */
  pysk?: number;
  /** uchylenie pokrywy skrzelowej 0–1 */
  pokrywa?: number;
  /** rysuj łuski i pręgi (w małych miniaturach lepiej bez) */
  detale?: boolean;
  /** mnożnik grubości kresek */
  k?: number;
}

/** Okoń z boku, głowa po lewej. Współrzędne: x 12–496, y 14–238. */
export function Okon({ hl, owin, pecherz = null, skrzela = false, pysk = 0, pokrywa = 0, detale = true, k = 1 }: OkonProps) {
  const on = (id: OkonId) => !!hl?.(id);
  const w = (id: OkonId, dzieci: ReactNode, glowny = true) => (owin ? owin(id, dzieci, glowny) : <g>{dzieci}</g>);
  const kontur = (id: OkonId, gr = 1.8) => ({ stroke: on(id) ? R.hl : R.kontur, strokeWidth: (on(id) ? gr * 2 : gr) * k, strokeLinejoin: "round" as const });
  const pletwa = (id: OkonId, p: Pletwa, ciemna = false) => (
    <>
      <path d={p.d} fill={on(id) ? R.hl : ciemna ? R.cialoCiemne : R.pletwa} fillOpacity={on(id) ? (ciemna ? 0.16 : 0.3) : ciemna ? 0.85 : 0.42} {...kontur(id, 1.6)} />
      <path d={p.promienie} fill="none" stroke={on(id) ? R.hl : R.kontur} strokeWidth={0.9 * k} strokeOpacity={on(id) ? 0.7 : 0.45} pointerEvents="none" />
    </>
  );
  const kat = -17 * pysk;
  return (
    <g>
      <defs>
        <clipPath id="b6c-okon-cialo">
          <path d={CIALO} />
        </clipPath>
        {/* grzbiet ciemniejszy, brzuch jasny */}
        <linearGradient id="b6c-okon-brzuch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor="#eef0d8" stopOpacity={0} />
          <stop offset="1" stopColor="#eef0d8" stopOpacity={0.42} />
        </linearGradient>
      </defs>
      {/* płetwa brzuszna z drugiej strony ciała – płetwy brzuszne są parą */}
      {w("pletwy-brzuszne", <g transform="translate(9 1)">{pletwa("pletwy-brzuszne", BRZUSZNA, true)}</g>, false)}
      {w("pletwa-ogonowa", pletwa("pletwa-ogonowa", OGONOWA))}
      {w(
        "pletwa-grzbietowa",
        <>
          {pletwa("pletwa-grzbietowa", GRZBIETOWA_1)}
          {/* ciemna plama na końcu pierwszej płetwy grzbietowej – znak rozpoznawczy okonia */}
          <ellipse cx={243} cy={62} rx={9} ry={5} transform="rotate(8 243 62)" fill={R.cialoCiemne} opacity={0.8} pointerEvents="none" />
        </>,
      )}
      {w("pletwa-grzbietowa", pletwa("pletwa-grzbietowa", GRZBIETOWA_2), false)}
      {w("pletwa-odbytowa", pletwa("pletwa-odbytowa", ODBYTOWA))}

      {/* ciało */}
      {w(
        "ksztalt-ciala",
        <>
          <path d={CIALO} fill={R.cialo} fillOpacity={0.78} {...kontur("ksztalt-ciala", 2)} />
          <g clipPath="url(#b6c-okon-cialo)" pointerEvents="none">
            {/* jaśniejszy brzuch */}
            <rect x={10} y={56} width={410} height={140} fill="url(#b6c-okon-brzuch)" />
            {detale && <path d={PREGI} fill={R.cialoCiemne} opacity={0.42} />}
          </g>
        </>,
      )}
      {detale &&
        w(
          "luski",
          <>
            <path d={LUSKI} fill="none" stroke={on("luski") ? R.hl : "#26301f"} strokeWidth={(on("luski") ? 1.5 : 1.1) * k} strokeOpacity={on("luski") ? 0.95 : 0.55} strokeLinecap="round" />
            {/* pole kliknięcia: tułów za pokrywą skrzelową */}
            <path d="M142,96 C200,62 300,80 404,116 L404,148 C320,176 220,190 150,184 C140,160 150,130 142,96 Z" fill="#000" fillOpacity={0} clipPath="url(#b6c-okon-cialo)" />
          </>,
        )}

      {/* linia boczna: rząd otworków wzdłuż boku */}
      {detale &&
        w(
        "linia-boczna",
        <>
          <path d={LINIA_BOCZNA} fill="none" stroke="#000" strokeOpacity={0} strokeWidth={16} />
          <path
            d={LINIA_BOCZNA}
            fill="none"
            stroke={on("linia-boczna") ? R.hl : "#1f281a"}
            strokeOpacity={on("linia-boczna") ? 1 : 0.8}
            strokeWidth={(on("linia-boczna") ? 4.2 : 2.8) * k}
            strokeLinecap="round"
            strokeDasharray={`0.1 ${on("linia-boczna") ? 7 : 6}`}
          />
        </>,
      )}

      {/* pęcherz pławny – „na prześwietleniu” */}
      {pecherz !== null &&
        w(
          "pecherz-plawny",
          <g transform={`translate(237 119) scale(${f1(0.92 + 0.08 * pecherz)} ${pecherz.toFixed(3)}) translate(-237 -119)`}>
            <path d={PECHERZ} fill={R.gaz} fillOpacity={0.5} stroke={on("pecherz-plawny") ? R.hl : R.gaz} strokeWidth={(on("pecherz-plawny") ? 3.4 : 1.8) * k} strokeDasharray={on("pecherz-plawny") ? undefined : "5 4"} />
          </g>,
        )}

      {/* głowa: skrzela pod pokrywą, pokrywa skrzelowa, oko, pysk */}
      {skrzela &&
        w(
          "skrzela",
          <g>
            {LUKI.map((l, i) => (
              <g key={i}>
                <path d={l.listki} fill="none" stroke={R.skrzela} strokeWidth={5.5} strokeOpacity={on("skrzela") ? 1 : 0.85} strokeDasharray="1.6 1.3" />
                <path d={l.luk} fill="none" stroke={on("skrzela") ? R.hl : "#f0d9d0"} strokeWidth={1.8} strokeLinecap="round" />
              </g>
            ))}
          </g>,
        )}
      {w(
        "pokrywa-skrzelowa",
        <>
          {/* szczelina skrzelowa – widać ją, gdy pokrywa jest uchylona */}
          {pokrywa > 0.01 && (
            <path d={POKRYWA_TYL} transform={`translate(${f1(2.5 * pokrywa + 4.5 * pokrywa)} 0)`} fill="none" stroke="#2a1820" strokeWidth={f1(9 * pokrywa)} strokeLinecap="round" pointerEvents="none" />
          )}
          <path d={POKRYWA} transform={`translate(${f1(2.5 * pokrywa)} 0)`} fill={R.cialo} fillOpacity={skrzela ? 0.3 : 0.5} {...kontur("pokrywa-skrzelowa", 1.8)} />
          <path d="M84,100 C79,118 80,140 86,158" fill="none" stroke={R.kontur} strokeWidth={1.2 * k} strokeOpacity={0.55} pointerEvents="none" />
        </>,
      )}
      <g pointerEvents="none">
        <circle cx={70} cy={111} r={11} fill={R.oko} stroke={R.cialoCiemne} strokeWidth={1.2} />
        <circle cx={69} cy={111} r={5.6} fill={R.zrenica} />
        <circle cx={34} cy={119} r={1.6} fill={R.cialoCiemne} opacity={0.7} />
      </g>
      {w(
        "pysk",
        <>
          {pysk > 0.01 && (
            <path
              d={`M63,149 L58,143 C46,137 32,131 18,128 L${f1(63 + (19 - 63) * Math.cos((kat * Math.PI) / 180) - (131 - 149) * Math.sin((kat * Math.PI) / 180))},${f1(149 + (19 - 63) * Math.sin((kat * Math.PI) / 180) + (131 - 149) * Math.cos((kat * Math.PI) / 180))} Z`}
              fill="#2a1820"
            />
          )}
          <path d={ZUCHWA} transform={`rotate(${f1(kat)} 63 149)`} fill={R.cialo} fillOpacity={0.78} {...kontur("pysk", 1.8)} />
          {/* górna warga */}
          <path d="M18,128 C32,131 46,137 58,143" fill="none" {...kontur("pysk", 1.8)} strokeLinecap="round" />
        </>,
      )}

      {w("pletwy-piersiowe", pletwa("pletwy-piersiowe", PIERSIOWA))}
      {w("pletwy-brzuszne", pletwa("pletwy-brzuszne", BRZUSZNA))}
    </g>
  );
}

/* ───────────────────────── oś etapów i karta ───────────────────────── */

/**
 * Oś etapów rozwoju: ponumerowane kółka połączone linią; bieżący etap akcentem. Kliknięcie kółka wybiera etap.
 * Zwraca też miejsce na nazwę etapu pod osią (rysuje ją scena).
 */
export function OsEtapow({ n, etap, x0, x1, y, onPick, nazwy }: { n: number; etap: number; x0: number; x1: number; y: number; onPick: (i: number) => void; nazwy: readonly string[] }) {
  const xi = (i: number) => x0 + ((x1 - x0) * i) / (n - 1);
  return (
    <g>
      <line x1={x0} x2={x1} y1={y} y2={y} stroke={B.line} strokeWidth={3} />
      <line x1={x0} x2={xi(etap)} y1={y} y2={y} stroke={B.accent} strokeWidth={3} strokeOpacity={0.7} />
      {Array.from({ length: n }, (_, i) => {
        const cur = i === etap;
        const past = i < etap;
        return (
          <g
            key={i}
            role="button"
            tabIndex={0}
            aria-label={`Etap ${i + 1}: ${nazwy[i] ?? ""}`}
            aria-pressed={cur}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              onPick(i);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onPick(i);
              }
            }}
          >
            {/* pole dotyku większe niż kółko */}
            <rect x={xi(i) - 38} y={y - 38} width={76} height={76} fill="#000" fillOpacity={0} />
            <circle cx={xi(i)} cy={y} r={cur ? 25 : 21} fill={cur ? B.accent : "#1d1b2a"} stroke={cur || past ? B.accent : B.dim} strokeWidth={2.5} />
            <text x={xi(i)} y={y + 8} textAnchor="middle" fontSize={23} fontWeight={700} fill={cur ? "#16210a" : past ? B.accent : B.muted} fontFamily={FONT} pointerEvents="none">
              {i + 1}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Wiersz karty: etykieta (przygaszona) i wartość, z kolorową kropką znaczenia. */
export function Wiersz({ x, y, etykieta, wartosc, kolor, szer = 150, size = 23 }: { x: number; y: number; etykieta: string; wartosc: string; kolor: string; szer?: number; size?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x + 9} cy={y - 8} r={7} fill={kolor} />
      <T x={x + 26} y={y} size={size} color={B.muted}>
        {etykieta}
      </T>
      <T x={x + szer} y={y} size={size} color={B.text} weight={700}>
        {wartosc}
      </T>
    </g>
  );
}
