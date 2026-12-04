/**
 * Rysunki do sceny `biologia/stawonogi-plan-budowy` (SVG, bez three.js – plik pomocniczy, nie scena). zespół: B6b
 *
 * Trzy stawonogi widziane z góry, głowa po lewej: rak szlachetny (skorupiak), krzyżak ogrodowy (pajęczak) i pszczoła
 * miodna (owad). Każdy rysunek powstaje z modelu (`ZWIERZETA`): lista odcinków ciała, odnóży krocznych, czułków
 * i skrzydeł JEDNEJ strony ciała – druga strona to lustrzane odbicie. Scena liczy z tych samych list liczby
 * w licznikach, więc rysunek i liczby zawsze się zgadzają.
 *
 * Współrzędne lokalne: oś ciała to y = 0, głowa po stronie ujemnych x; rysujemy górną połowę (y < 0) i jej odbicie.
 * Odnóża są członowane: każdy człon to osobny, zwężający się odcinek, a w miejscu zachodzenia członów widać staw.
 * Narządy oddechowe rysujemy „jak na prześwietleniu” – przerywanym konturem w obrysie ciała.
 * Kolory umowne i przygaszone; limonka = element, o którym mowa. Proporcje ciała zbliżone do prawdziwych.
 */
import type { ReactElement, ReactNode } from "react";
import { B, mix } from "./svg-wspolne";

export type Pt = [number, number];
export type ZwierzeId = "rak" | "pajak" | "owad";

export const HL = B.accent;
export const LINIA = "#b9b6cc";
/** Kolory ciał (takie same jak w `klucz-zwierzat`) i narządów. */
export const ST = {
  rak: "#a07a66",
  pajak: "#9a8a72",
  pszczola: "#c9a75a",
  pasy: "#5d4a2a",
  skrzydlo: "#d2e1ff",
  oko: "#1e1c28",
  /** narządy oddechowe i droga powietrza */
  oddech: B.cyan,
} as const;

const f = (v: number) => Math.round(v * 10) / 10;
/** Kolor ciała przyciemniony w stronę tła – kryjący, żeby odnóża nie prześwitywały przez tułów. */
const TLO = "#15131f";
const kryj = (kolor: string, ile: number) => mix(kolor, TLO, ile);

/** Gładka krzywa przez punkty (Catmull–Rom → Bézier). Punkt podany dwa razy z rzędu daje ostry narożnik. */
export function gladka(pts: Pt[], zamknieta = false): string {
  const n = pts.length;
  if (n < 2) return "";
  const p = (i: number): Pt => (zamknieta ? pts[((i % n) + n) % n]! : pts[Math.min(n - 1, Math.max(0, i))]!);
  let d = `M${f(pts[0]![0])},${f(pts[0]![1])}`;
  const m = zamknieta ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const p0 = p(i - 1);
    const p1 = p(i);
    const p2 = p(i + 1);
    const p3 = p(i + 2);
    if (p1[0] === p2[0] && p1[1] === p2[1]) continue;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return zamknieta ? d + " Z" : d;
}

/** Zamknięty kontur symetryczny względem osi ciała: podajemy górną połowę od przodu (na osi) do tyłu (na osi). */
export function symetria(gora: Pt[]): Pt[] {
  const dol = gora
    .slice(1, -1)
    .reverse()
    .filter(([, y]) => y !== 0)
    .map(([x, y]) => [x, -y] as Pt);
  return [...gora, ...dol];
}

/** Połowa szerokości konturu (górna połowa jako łamana) w miejscu x. */
export function polSzer(gora: Pt[], x: number): number {
  for (let i = 0; i < gora.length - 1; i++) {
    const a = gora[i]!;
    const b = gora[i + 1]!;
    if (x >= a[0] && x <= b[0] && b[0] > a[0]) return -(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]));
  }
  return 0;
}

interface Kreska {
  fill: string;
  fillOpacity?: number;
  stroke: string;
  strokeWidth: number;
}

/**
 * Odnóże (albo czułek) z członów: kolejne odcinki między punktami `pts`, o grubościach `w` w tych punktach.
 * Końce członów są zaokrąglone i zachodzą na siebie – w tym miejscu widać staw.
 */
export function Czlony({ pts, w, styl }: { pts: Pt[]; w: number[]; styl: Kreska }) {
  const out: ReactElement[] = [];
  for (let i = pts.length - 2; i >= 0; i--) {
    const a = pts[i]!;
    const b = pts[i + 1]!;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L;
    const uy = dy / L;
    const nx = -uy;
    const ny = ux;
    const ra = Math.max(0.6, (w[i] ?? 4) / 2);
    const rb = Math.max(0.6, (w[i + 1] ?? w[i] ?? 4) / 2);
    // środki zaokrągleń cofnięte do wnętrza członu – sąsiednie człony zachodzą na siebie tylko trochę
    const ax = a[0] + ux * ra * 0.55;
    const ay = a[1] + uy * ra * 0.55;
    const bx = b[0] - ux * rb * 0.55;
    const by = b[1] - uy * rb * 0.55;
    const d =
      `M${f(ax + nx * ra)},${f(ay + ny * ra)} L${f(bx + nx * rb)},${f(by + ny * rb)} ` +
      `A${f(rb)},${f(rb)} 0 0 0 ${f(bx - nx * rb)},${f(by - ny * rb)} L${f(ax - nx * ra)},${f(ay - ny * ra)} ` +
      `A${f(ra)},${f(ra)} 0 0 0 ${f(ax + nx * ra)},${f(ay + ny * ra)} Z`;
    out.push(<path key={i} d={d} {...styl} strokeLinejoin="round" />);
  }
  return <g>{out}</g>;
}

/** Niewidoczny, szeroki tor wzdłuż cienkiego elementu – żeby dało się w niego trafić palcem. */
export function Trafienie({ pts, w = 20 }: { pts: Pt[]; w?: number }) {
  return <path d={"M" + pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" L")} fill="none" stroke="transparent" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}

/** Obie strony ciała: górna połowa i jej lustrzane odbicie. */
export function Para({ children }: { children: ReactNode }) {
  return (
    <>
      <g>{children}</g>
      <g transform="scale(1 -1)">{children}</g>
    </>
  );
}

export interface RysProps {
  /** czy element o tym id jest wyróżniony (limonka) */
  on: (id: string) => boolean;
  /** opakowanie elementu budowy – scena podaje tu `SvgPart` */
  czesc: (id: string, dzieci: ReactNode) => ReactElement;
  /** mnożnik grubości kresek (odwrotność skali rysunku) */
  k: number;
}

export interface Model {
  id: ZwierzeId;
  nazwa: string;
  grupa: string;
  /** prostokąt rysunku w jednostkach lokalnych: x0, y0, x1, y1 */
  ramka: [number, number, number, number];
  /** odcinki ciała wzdłuż osi, od głowy */
  czesci: { nazwa: string; x0: number; x1: number }[];
  /** odnóża kroczne jednej strony ciała (punkty stawów od nasady do końca) */
  odnoza: Pt[][];
  /** czułki jednej strony ciała (punkty od nasady do końca) */
  czulki: Pt[][];
  /** skrzydła jednej strony ciała: nasada, kąt i długość */
  skrzydla: { nasada: Pt; kat: number; dl: number }[];
  /** gdzie postawić numer pary (jednostki lokalne, górna strona) */
  numery: { odnoza: Pt[]; czulki: Pt[]; skrzydla: Pt[] };
  Rys: (p: RysProps) => ReactElement;
}

function narzedzia({ on, k }: RysProps) {
  /** kontur z wypełnieniem */
  const ksztalt = (id: string | null, kolor: string, op = 1): Kreska & { strokeLinejoin: "round" } => {
    const a = id !== null && on(id);
    return { fill: kolor, fillOpacity: op, stroke: a ? HL : LINIA, strokeWidth: (a ? 3 : 1.5) * k, strokeLinejoin: "round" };
  };
  /** sama kreska */
  const kreska = (id: string | null, w = 2, kolor: string = LINIA) => {
    const a = id !== null && on(id);
    return { fill: "none", stroke: a ? HL : kolor, strokeWidth: (a ? w * 1.5 : w) * k, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  };
  /** narząd wewnętrzny „na prześwietleniu” */
  const rentgen = (id: string) => {
    const a = on(id);
    return {
      fill: a ? HL : ST.oddech,
      fillOpacity: a ? 0.22 : 0.06,
      stroke: a ? HL : ST.oddech,
      strokeOpacity: a ? 1 : 0.5,
      strokeWidth: (a ? 2.4 : 1.5) * k,
      strokeDasharray: `${5 * k} ${4 * k}`,
      strokeLinejoin: "round" as const,
    };
  };
  /** kreski wewnątrz narządu „na prześwietleniu” */
  const blaszki = (id: string) => ({ ...kreska(id, 1.3, ST.oddech), strokeOpacity: on(id) ? 1 : 0.5 });
  return { ksztalt, kreska, rentgen, blaszki };
}

/* ───────────── rak szlachetny (skorupiak) ───────────── */

// prettier-ignore
const RAK_PANCERZ: Pt[] = [[-178, 0], [-178, 0], [-164, -6], [-154, -12], [-148, -19], [-136, -29], [-112, -38], [-80, -44], [-46, -45], [-20, -42], [-9, -34], [-6, -16], [-6, 0]];
/** człony odwłoka: x początku i połowa szerokości */
// prettier-ignore
const RAK_ODWLOK: [number, number][] = [[-8, 38], [12, 37.5], [32, 36.5], [52, 35], [72, 33], [92, 30], [112, 26]];
/** odnóża kroczne jednej strony: 1. para (szczypce) – ramię do nadgarstka i koniec kleszczy; pary 2–5 – cztery człony */
// prettier-ignore
const RAK_NOGI: Pt[][] = [
  [[-110, -36], [-152, -80], [-175, -90], [-276, -86]],
  [[-92, -40], [-100, -82], [-118, -116], [-136, -142]],
  [[-70, -43], [-70, -90], [-80, -128], [-93, -153]],
  [[-48, -44], [-40, -92], [-24, -130], [-7, -153]],
  [[-28, -42], [-8, -84], [18, -116], [43, -135]],
];
/** czułki jednej strony: długi (2. para) i krótki (1. para) */
// prettier-ignore
const RAK_CZULKI: Pt[][] = [
  [[-154, -14], [-164, -19], [-174, -22], [-215, -30], [-262, -36], [-300, -46], [-330, -64]],
  [[-160, -6], [-172, -8], [-192, -9], [-210, -15]],
];

function Rak(p: RysProps) {
  const { ksztalt, kreska, rentgen, blaszki } = narzedzia(p);
  const { czesc, k } = p;
  const noga = ksztalt("odnoza", kryj(ST.rak, 0.12));
  return (
    <g>
      {czesc(
        "czulki",
        <Para>
          <Czlony pts={RAK_CZULKI[0]!.slice(0, 3)} w={[7, 6, 5]} styl={ksztalt("czulki", kryj(ST.rak, 0.15))} />
          <path d={gladka(RAK_CZULKI[0]!.slice(2))} {...kreska("czulki", 2.4)} />
          <Czlony pts={RAK_CZULKI[1]!.slice(0, 2)} w={[5, 4]} styl={ksztalt("czulki", kryj(ST.rak, 0.15))} />
          <path d={gladka(RAK_CZULKI[1]!.slice(1))} {...kreska("czulki", 2)} />
          <Trafienie pts={RAK_CZULKI[0]!} />
          <Trafienie pts={RAK_CZULKI[1]!} w={12} />
        </Para>,
      )}
      {czesc(
        "odnoza",
        <Para>
          {RAK_NOGI.slice(1).map((n, i) => (
            <g key={i}>
              <Czlony pts={n} w={[11, 9.5, 7, 2.4]} styl={noga} />
              <Trafienie pts={n} />
            </g>
          ))}
          {/* 1. para: ramię z dwóch członów i kleszcze (palec nieruchomy + ruchomy) */}
          <Czlony pts={RAK_NOGI[0]!.slice(0, 3)} w={[14, 15, 15]} styl={noga} />
          <g transform="translate(-175 -90) rotate(178)">
            <path d="M0,8 C6,21 28,26 50,22 C70,19 90,12 103,4 L101,1 C88,5 68,6 54,2 L50,-5 C46,-16 30,-20 14,-15 C6,-12 2,-9 0,-7 Z" {...noga} />
            <path d="M47,-16 C60,-23 86,-15 103,-2 L100,1 C88,-3 70,-4 54,-1 C50,-5 48,-10 47,-16 Z" transform="rotate(-11 50 -8)" {...noga} />
          </g>
        </Para>,
      )}
      {czesc(
        "pletwa-ogonowa",
        <g>
          <Para>
            <ellipse cx={137} cy={-45} rx={29} ry={12.5} transform="rotate(-42 137 -45)" {...ksztalt("pletwa-ogonowa", kryj(ST.rak, 0.42))} />
            <ellipse cx={146} cy={-25} rx={30} ry={13} transform="rotate(-20 146 -25)" {...ksztalt("pletwa-ogonowa", kryj(ST.rak, 0.34))} />
          </Para>
          <ellipse cx={146} cy={0} rx={29} ry={15} {...ksztalt("pletwa-ogonowa", kryj(ST.rak, 0.26))} />
        </g>,
      )}
      {czesc(
        "cialo",
        <g>
          {/* odwłok: człony od ostatniego do pierwszego – każdy zachodzi tylnym brzegiem na następny */}
          {RAK_ODWLOK.slice(0, -1)
            .map(([x0, w0], i) => {
              const [x1, w1] = RAK_ODWLOK[i + 1]!;
              const d = `M${x0},${-w0} C${x0 + 7},${-w0 - 2} ${x1 - 5},${-w1 - 2} ${x1 + 1},${-w1 + 4} Q${x1 + 7},0 ${x1 + 1},${w1 - 4} C${x1 - 5},${w1 + 2} ${x0 + 7},${w0 + 2} ${x0},${w0} Z`;
              return <path key={i} d={d} {...ksztalt("cialo", kryj(ST.rak, 0.3))} />;
            })
            .reverse()}
          {/* oczy na krótkich słupkach */}
          <Para>
            <path d="M-144,-15 L-148,-22" {...kreska(null, 4.5, kryj(ST.rak, 0.1))} />
            <circle cx={-149} cy={-24} r={5} fill="#0c0a12" stroke={LINIA} strokeWidth={1.3 * k} />
            <circle cx={-150.5} cy={-25.5} r={1.3} fill="#e8e4f0" />
          </Para>
          {/* głowotułów pod jednym pancerzem */}
          <path d={gladka(symetria(RAK_PANCERZ), true)} {...ksztalt("cialo", kryj(ST.rak, 0.12))} />
          <path d="M-104,-38 Q-78,0 -104,38" {...kreska(null, 1.4, "rgba(30,20,16,0.6)")} />
          <path d="M-84,-8 Q-50,-5 -8,-8 M-84,8 Q-50,5 -8,8" {...kreska(null, 1.1, "rgba(30,20,16,0.42)")} />
        </g>,
      )}
      {czesc(
        "oddychanie",
        <Para>
          {/* skrzela pod bocznymi osłonami pancerza */}
          <path d="M-96,-37 C-72,-42 -42,-43 -16,-39 L-16,-19 C-42,-15 -72,-15 -96,-21 Z" {...rentgen("oddychanie")} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = -86 + i * 13;
            return <path key={i} d={`M${x},-19 Q${x + 5},-29 ${x - 1},-39 M${x + 6},-19 Q${x + 10},-28 ${x + 6},-38`} {...blaszki("oddychanie")} />;
          })}
        </Para>,
      )}
    </g>
  );
}

/* ───────────── pająk krzyżak (pajęczak) ───────────── */

// prettier-ignore
const PAJAK_GLOWOTULOW: Pt[] = [[-84, 0], [-82, -10], [-72, -17], [-60, -22], [-46, -28], [-30, -28], [-18, -22], [-11, -10], [-9, 0]];
// prettier-ignore
const PAJAK_ODWLOK: Pt[] = [[-16, 0], [-12, -22], [2, -42], [26, -52], [52, -49], [78, -38], [96, -22], [105, -8], [106, 0]];
// prettier-ignore
const PAJAK_NOGI: Pt[][] = [
  [[-62, -20], [-92, -70], [-140, -108], [-190, -112], [-222, -96]],
  [[-50, -25], [-66, -84], [-100, -132], [-140, -152], [-168, -148]],
  [[-38, -27], [-32, -72], [-22, -106], [-10, -128], [-2, -142]],
  [[-26, -24], [4, -72], [48, -114], [96, -136], [126, -132]],
];
// prettier-ignore
const PAJAK_NOGOGLASZCZEK: Pt[] = [[-76, -13], [-93, -21], [-108, -20], [-119, -14]];

function Pajak(p: RysProps) {
  const { ksztalt, kreska, rentgen, blaszki } = narzedzia(p);
  const { czesc, on } = p;
  return (
    <g>
      {czesc(
        "odnoza",
        <Para>
          {PAJAK_NOGI.map((n, i) => (
            <g key={i}>
              <Czlony pts={n} w={[9.5, 8.5, 7, 5.5, 2.2]} styl={ksztalt("odnoza", kryj(ST.pajak, 0.14))} />
              <Trafienie pts={n} />
            </g>
          ))}
        </Para>,
      )}
      {czesc(
        "nogoglaszczki",
        <Para>
          <Czlony pts={PAJAK_NOGOGLASZCZEK} w={[7, 6.5, 6, 6.5]} styl={ksztalt("nogoglaszczki", kryj(ST.pajak, 0.14))} />
          <Trafienie pts={PAJAK_NOGOGLASZCZEK} w={16} />
        </Para>,
      )}
      {czesc(
        "szczekoczulki",
        <Para>
          <ellipse cx={-88} cy={-5.5} rx={9} ry={5.2} {...ksztalt("szczekoczulki", kryj(ST.pajak, 0.3))} />
          <path d="M-95,-6 Q-101,-4 -99,-1" {...kreska("szczekoczulki", 2.2, "#0c0a12")} />
        </Para>,
      )}
      {czesc(
        "kadziolki",
        <g>
          <Para>
            <ellipse cx={106} cy={-5.5} rx={6.5} ry={3.4} transform="rotate(-18 106 -5.5)" {...ksztalt("kadziolki", kryj(ST.pajak, 0.1))} />
          </Para>
          <ellipse cx={109} cy={0} rx={7} ry={3.4} {...ksztalt("kadziolki", kryj(ST.pajak, 0.1))} />
          {/* nić pajęcza – tylko gdy mowa o kądziołkach */}
          {on("kadziolki") && <path d="M115,0 C128,-3 136,3 142,-1" {...kreska("kadziolki", 1.2)} />}
        </g>,
      )}
      {czesc(
        "cialo",
        <g>
          <path d={gladka(symetria(PAJAK_ODWLOK), true)} {...ksztalt("cialo", kryj(ST.pajak, 0.24))} />
          {/* krzyż z jasnych plamek – znak rozpoznawczy krzyżaka */}
          {[8, 22, 36, 52, 68].map((x) => (
            <ellipse key={x} cx={x} cy={0} rx={5} ry={3} fill="#efe6d2" opacity={0.7} />
          ))}
          {[11, 22].map((y) => (
            <Para key={y}>
              <ellipse cx={30} cy={-y} rx={3.4} ry={4.4} fill="#efe6d2" opacity={0.7} />
            </Para>
          ))}
          <path d={gladka(symetria(PAJAK_GLOWOTULOW), true)} {...ksztalt("cialo", kryj(ST.pajak, 0.42))} />
          <path d="M-66,-15 Q-50,-9 -36,0 Q-50,9 -66,15" {...kreska(null, 1.1, "rgba(20,16,10,0.5)")} />
          {/* osiem oczu prostych */}
          <Para>
            {(
              [
                [-77, -4],
                [-70, -4.6],
                [-74, -11.5],
                [-70.5, -14.5],
              ] as Pt[]
            ).map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={2} fill="#0c0a12" />
            ))}
          </Para>
        </g>,
      )}
      {czesc(
        "oddychanie",
        <Para>
          {/* płucotchawki: blaszki jak kartki książki, w przedniej części odwłoka (od spodu) */}
          <rect x={-6} y={-33} width={26} height={22} rx={6} {...rentgen("oddychanie")} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${-1 + i * 5.4},-29 L${-1 + i * 5.4},-15`} {...blaszki("oddychanie")} />
          ))}
        </Para>,
      )}
    </g>
  );
}

/* ───────────── pszczoła miodna (owad) ───────────── */

// prettier-ignore
export const PSZ_GLOWA: Pt[] = [[-119, 0], [-117, -12], [-109, -21], [-97, -24], [-88, -17], [-84, 0]];
// prettier-ignore
export const PSZ_TULOW: Pt[] = [[-85, 0], [-81, -16], [-69, -27], [-53, -30], [-37, -27], [-26, -16], [-22, 0]];
// prettier-ignore
export const PSZ_ODWLOK: Pt[] = [[-25, 0], [-21, -12], [-8, -25], [14, -31], [40, -30], [64, -24], [86, -12], [100, 0], [100, 0]];
// prettier-ignore
const PSZ_NOGI: Pt[][] = [
  [[-71, -24], [-84, -44], [-100, -58], [-110, -75]],
  [[-55, -28], [-62, -56], [-70, -82], [-70, -103]],
  [[-39, -26], [-30, -56], [-14, -88], [-6, -113]],
];
// prettier-ignore
const PSZ_CZULEK: Pt[] = [[-112, -7], [-125, -15], [-137, -19], [-147, -29], [-152, -43]];
const PSZ_SKRZYDLA: Model["skrzydla"] = [
  { nasada: [-58, -22], kat: -44, dl: 150 },
  { nasada: [-44, -22], kat: -19, dl: 104 },
];
/** kontur skrzydła w układzie własnym: u wzdłuż skrzydła (0…1), v w poprzek (ujemne = krawędź przednia) */
// prettier-ignore
const SKRZYDLO_PRZEDNIE: Pt[] = [[0, 0], [0.22, -0.055], [0.52, -0.09], [0.8, -0.085], [0.97, -0.03], [1, 0.03], [0.92, 0.1], [0.72, 0.165], [0.46, 0.165], [0.22, 0.1], [0.06, 0.04]];
// prettier-ignore
const SKRZYDLO_TYLNE: Pt[] = [[0, 0], [0.28, -0.05], [0.6, -0.075], [0.88, -0.04], [1, 0.04], [0.9, 0.15], [0.64, 0.2], [0.34, 0.16], [0.1, 0.07]];
/** przetchlinki na bokach tułowia i odwłoka (jedna strona) */
export const PSZ_PRZETCHLINKI: Pt[] = [[-72, -22], [-40, -24], ...[-4, 14, 32, 50, 67, 82].map((x) => [x, -(polSzer(PSZ_ODWLOK, x) - 5)] as Pt)];

function Pszczola(p: RysProps) {
  const { ksztalt, kreska } = narzedzia(p);
  const { czesc, on, k } = p;
  const pasy = [-2, 19, 40, 60, 78];
  const oddech = on("oddychanie");
  return (
    <g>
      {czesc(
        "skrzydla",
        <Para>
          {PSZ_SKRZYDLA.map((s, i) => {
            const kontur = (i === 0 ? SKRZYDLO_PRZEDNIE : SKRZYDLO_TYLNE).map(([u, v]) => [u * s.dl, v * s.dl] as Pt);
            return (
              <g key={i} transform={`translate(${s.nasada[0]} ${s.nasada[1]}) rotate(${s.kat})`}>
                <path d={gladka(kontur, true)} {...ksztalt("skrzydla", ST.skrzydlo, 0.13)} />
                {/* żyłki */}
                <path
                  d={`M0,0 L${f(s.dl * 0.74)},${f(-s.dl * 0.045)} M${f(s.dl * 0.1)},${f(s.dl * 0.01)} Q${f(s.dl * 0.45)},${f(s.dl * 0.05)} ${f(s.dl * 0.82)},${f(s.dl * 0.07)} M${f(s.dl * 0.42)},${f(-s.dl * 0.03)} L${f(s.dl * 0.5)},${f(s.dl * 0.13)}`}
                  {...kreska("skrzydla", 0.9, "rgba(210,225,255,0.4)")}
                />
              </g>
            );
          })}
        </Para>,
      )}
      {czesc(
        "czulki",
        <Para>
          {/* czułek kolankowaty: trzonek i biczyk – cienki, bez grubych członów (to nie odnóże) */}
          <path d={gladka(PSZ_CZULEK.slice(0, 2))} {...kreska("czulki", 2.6, kryj(ST.pszczola, 0.25))} />
          <path d={gladka(PSZ_CZULEK.slice(1))} {...kreska("czulki", 3.6, kryj(ST.pasy, 0.1))} />
          <Trafienie pts={PSZ_CZULEK} w={16} />
        </Para>,
      )}
      {czesc(
        "odnoza",
        <Para>
          {PSZ_NOGI.map((n, i) => (
            <g key={i}>
              <Czlony pts={n} w={i === 2 ? [7, 8.5, 6, 2.2] : [6, 5.6, 4.6, 2]} styl={ksztalt("odnoza", kryj(ST.pasy, 0.05))} />
              <Trafienie pts={n} />
            </g>
          ))}
        </Para>,
      )}
      {czesc(
        "cialo",
        <g>
          <path d={gladka(symetria(PSZ_ODWLOK), true)} {...ksztalt("cialo", kryj(ST.pszczola, 0.2))} />
          {/* ciemne pasy odwłoka */}
          {pasy.map((x, i) => {
            const x1 = x + 9;
            const w0 = polSzer(PSZ_ODWLOK, x) - 1.5;
            const w1 = polSzer(PSZ_ODWLOK, x1) - 1.5;
            return <path key={i} d={`M${x},${f(-w0)} Q${x + 5},0 ${x},${f(w0)} L${x1},${f(w1)} Q${x1 + 5},0 ${x1},${f(-w1)} Z`} fill={ST.pasy} opacity={0.75} />;
          })}
          <path d={gladka(symetria(PSZ_TULOW), true)} {...ksztalt("cialo", kryj(ST.pszczola, 0.36))} />
          {/* włoski na tułowiu */}
          <Para>
            {[-76, -66, -55, -44, -33].map((x, i) => (
              <path key={i} d={`M${x},${-14 - (i % 2) * 5} l-4,-5 M${x + 5},${-6 - (i % 2) * 4} l-4,-5`} {...kreska(null, 1, "rgba(240,225,180,0.4)")} />
            ))}
          </Para>
          <path d={gladka(symetria(PSZ_GLOWA), true)} {...ksztalt("cialo", kryj(ST.pszczola, 0.48))} />
        </g>,
      )}
      {czesc(
        "oczy",
        <Para>
          <path d="M-115,-10 C-114,-22 -104,-28 -94,-26 C-88,-24 -85,-19 -86,-13 C-94,-16 -106,-13 -115,-10 Z" {...ksztalt("oczy", "#2c2230")} />
        </Para>,
      )}
      {czesc(
        "oddychanie",
        <Para>
          {PSZ_PRZETCHLINKI.map(([x, y], i) => (
            <g key={i}>
              {/* od przetchlinki w głąb ciała biegnie tchawka */}
              {oddech && <path d={`M${x},${f(y)} Q${x + 3},${f(y * 0.6)} ${x + 1},${f(y * 0.25)} M${x + 2},${f(y * 0.62)} L${x + 8},${f(y * 0.4)}`} {...kreska("oddychanie", 1.2, ST.oddech)} />}
              <circle cx={x} cy={y} r={oddech ? 2.8 : 2} fill={oddech ? HL : "#0c0a12"} stroke={oddech ? HL : ST.oddech} strokeOpacity={oddech ? 1 : 0.6} strokeWidth={1.1 * k} />
            </g>
          ))}
        </Para>,
      )}
    </g>
  );
}

const koniec = (pts: Pt[], odl: number): Pt => {
  const a = pts[pts.length - 2]!;
  const b = pts[pts.length - 1]!;
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [b[0] + ((b[0] - a[0]) / L) * odl, b[1] + ((b[1] - a[1]) / L) * odl];
};

export const ZWIERZETA: Record<ZwierzeId, Model> = {
  rak: {
    id: "rak",
    nazwa: "rak szlachetny",
    grupa: "skorupiak",
    ramka: [-336, -166, 178, 166],
    czesci: [
      { nazwa: "głowotułów", x0: -178, x1: -7 },
      { nazwa: "odwłok", x0: -7, x1: 175 },
    ],
    odnoza: RAK_NOGI,
    czulki: RAK_CZULKI,
    skrzydla: [],
    numery: {
      odnoza: [[-226, -126], ...RAK_NOGI.slice(1).map((n) => koniec(n, 12))],
      czulki: [
        [-318, -80],
        [-224, -3],
      ],
      skrzydla: [],
    },
    Rys: Rak,
  },
  pajak: {
    id: "pajak",
    nazwa: "krzyżak ogrodowy",
    grupa: "pajęczak",
    ramka: [-240, -166, 146, 166],
    czesci: [
      { nazwa: "głowotułów", x0: -86, x1: -13 },
      { nazwa: "odwłok", x0: -13, x1: 108 },
    ],
    odnoza: PAJAK_NOGI,
    czulki: [],
    skrzydla: [],
    numery: { odnoza: PAJAK_NOGI.map((n) => koniec(n, 12)), czulki: [], skrzydla: [] },
    Rys: Pajak,
  },
  owad: {
    id: "owad",
    nazwa: "pszczoła miodna",
    grupa: "owad",
    ramka: [-166, -134, 108, 134],
    czesci: [
      { nazwa: "głowa", x0: -119, x1: -84.5 },
      { nazwa: "tułów", x0: -84.5, x1: -23.5 },
      { nazwa: "odwłok", x0: -23.5, x1: 100 },
    ],
    odnoza: PSZ_NOGI,
    czulki: [PSZ_CZULEK],
    skrzydla: PSZ_SKRZYDLA,
    numery: {
      odnoza: PSZ_NOGI.map((n) => koniec(n, 10)),
      czulki: [koniec(PSZ_CZULEK, 10)],
      skrzydla: [
        [62, -124],
        [66, -58],
      ],
    },
    Rys: Pszczola,
  },
};
