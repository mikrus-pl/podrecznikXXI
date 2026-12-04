/**
 * Rysunki do sceny `biologia/plaz-przeobrazenie` (SVG, bez three.js – plik pomocniczy, nie scena):
 * skrzek, kijanka i żaba z boku, głowa zawsze po lewej. Narządy wymiany gazowej (skrzela, płuca) rysowane
 * „jak na prześwietleniu” – w obrysie ciała. Kolory z palety `R` zespołu B6c (skrzela czerwone, płuca – gaz – jasne).
 *
 * - `Skrzek`  – kłąb jaj w galaretowatych osłonkach (ramka ok. 300 × 170, środek w 0,0),
 * - `Kijanka` – ramka 0–400 × 30–190; parametry: skrzela zewnętrzne i wewnętrzne, kończyny tylne i przednie, płuca,
 * - `Zaba`    – siedząca żaba, ramka 20–260 × 46–190 (podłoże y = 186); parametr `ogon` – zanikający ogon młodej żabki.
 * Elementy (id): "skrzek", "ogon", "skrzela", "linia-boczna", "konczyny-tylne", "konczyny-przednie", "pluca", "skora".
 * Zespół: B6c.
 */
import type { ReactNode } from "react";
import { R } from "./ryba-przystosowania-wspolne";

export const ZB = {
  cialo: "#7fa06e", // jak żaba w kluczu zwierząt
  ciemne: "#34442d",
  brzuch: "#dfe3c6",
  kontur: R.kontur,
} as const;

export type PlazId = "skrzek" | "ogon" | "skrzela" | "linia-boczna" | "konczyny-tylne" | "konczyny-przednie" | "pluca" | "skora";

interface Wspolne {
  hl?: (id: PlazId) => boolean;
  owin?: (id: PlazId, dzieci: ReactNode, klucz?: string) => ReactNode;
}

function narzedzia({ hl, owin }: Wspolne) {
  const on = (id: PlazId) => !!hl?.(id);
  const w = (id: PlazId, dzieci: ReactNode, klucz?: string) => (owin ? owin(id, dzieci, klucz) : <g key={klucz}>{dzieci}</g>);
  const kontur = (id: PlazId | null, gr = 1.8) => {
    const a = id !== null && on(id);
    return { stroke: a ? R.hl : ZB.kontur, strokeWidth: a ? gr * 1.9 : gr, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  };
  return { on, w, kontur };
}

/* ───────────────────────── skrzek ───────────────────────── */

const JAJA: [number, number, number][] = [
  [-93, -52, 0],
  [-31, -56, 1],
  [31, -52, 0],
  [93, -54, 0],
  [-124, 0, 0],
  [-62, -2, 0],
  [0, 2, 2],
  [62, -2, 0],
  [124, 2, 1],
  [-93, 52, 1],
  [-31, 54, 0],
  [31, 52, 0],
  [93, 54, 0],
];

/** Kłąb skrzeku: każde jajo to ciemny zarodek w przejrzystej galaretowatej osłonce (bez skorupki). */
export function Skrzek(p: Wspolne) {
  const { on, w } = narzedzia(p);
  const a = on("skrzek");
  return w(
    "skrzek",
    <g>
      {JAJA.map(([x, y, typ], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={33} fill="#dff3ff" fillOpacity={0.1} stroke={a ? R.hl : "#dff3ff"} strokeOpacity={a ? 0.95 : 0.45} strokeWidth={a ? 2.4 : 1.6} />
          <path d={`M${x - 20},${y - 20} A30,30 0 0 1 ${x + 4},${y - 29}`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" />
          {typ === 0 && <circle cx={x} cy={y + 2} r={11} fill="#221d1a" />}
          {/* starsze zarodki – wydłużone, z zaczątkiem ogona */}
          {typ === 1 && <path d={`M${x - 12},${y - 2} C${x - 12},${y - 12} ${x + 4},${y - 12} ${x + 6},${y - 2} C${x + 8},${y + 6} ${x + 16},${y + 6} ${x + 15},${y + 12} C${x + 4},${y + 14} ${x - 12},${y + 10} ${x - 12},${y - 2} Z`} fill="#221d1a" />}
          {typ === 2 && <path d={`M${x - 14},${y} C${x - 14},${y - 11} ${x + 2},${y - 12} ${x + 5},${y - 3} C${x + 8},${y + 3} ${x + 18},${y - 2} ${x + 20},${y + 6} C${x + 10},${y + 12} ${x - 14},${y + 12} ${x - 14},${y} Z`} fill="#221d1a" />}
        </g>
      ))}
    </g>,
  );
}

/* ───────────────────────── kijanka ───────────────────────── */

export interface KijankaProps extends Wspolne {
  /** pierzaste skrzela zewnętrzne: wielkość 0–1 */
  skrzelaZewn: number;
  /** skrzela wewnętrzne pod fałdem skóry: widoczność 0–1 */
  skrzelaWewn: number;
  /** kończyny tylne: 0 – brak, 1 – wyrośnięte */
  tylne: number;
  /** kończyny przednie: 0 – brak, 1 – wyrośnięte */
  przednie: number;
  /** płuca: 0 – brak, 1 – rozwinięte */
  pluca: number;
}

const K_CIALO = "M30,106 C28,78 62,56 102,57 C140,58 164,70 178,86 L178,126 C164,142 134,151 100,150 C62,149 32,134 30,106 Z";
const K_PLETWA = "M150,66 C192,44 284,54 394,106 C284,158 208,160 172,136 Z";
const K_MIESIEN = "M168,82 C230,88 320,99 388,106 C320,113 230,126 168,130 Z";
const K_LINIA = "M82,92 C120,84 150,90 178,98 C240,101 320,104 372,106";

function nogaTylna(skala: number, kolor: string, kontur: { stroke: string; strokeWidth: number }) {
  if (skala < 0.04) return null;
  const k = kontur.strokeWidth / skala;
  return (
    <g transform={`translate(174 128) scale(${skala.toFixed(3)})`}>
      {/* udo, podudzie, długa stopa z błoną pławną */}
      <path d="M0,0 L26,22 L4,40 L40,52" fill="none" stroke={kontur.stroke} strokeWidth={15 + k} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40,52 L62,46 L66,56 L58,64 Z" fill={kolor} stroke={kontur.stroke} strokeWidth={k} strokeLinejoin="round" />
      <path d="M0,0 L26,22" fill="none" stroke={kolor} strokeWidth={15} strokeLinecap="round" />
      <path d="M26,22 L4,40" fill="none" stroke={kolor} strokeWidth={11} strokeLinecap="round" />
      <path d="M4,40 L40,52" fill="none" stroke={kolor} strokeWidth={8} strokeLinecap="round" />
      <path d="M40,52 L62,46 M40,52 L66,56 M40,52 L58,64" fill="none" stroke={ZB.ciemne} strokeOpacity={0.55} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

function nogaPrzednia(skala: number, kolor: string, kontur: { stroke: string; strokeWidth: number }) {
  if (skala < 0.04) return null;
  const k = kontur.strokeWidth / skala;
  return (
    <g transform={`translate(88 140) scale(${skala.toFixed(3)})`}>
      <path d="M0,0 L12,18 L0,34" fill="none" stroke={kontur.stroke} strokeWidth={10 + k} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0,34 L-14,36 M0,34 L-11,43 M0,34 L-2,46 M0,34 L8,44" fill="none" stroke={kontur.stroke} strokeWidth={4 + k} strokeLinecap="round" />
      <path d="M0,0 L12,18" fill="none" stroke={kolor} strokeWidth={10} strokeLinecap="round" />
      <path d="M12,18 L0,34" fill="none" stroke={kolor} strokeWidth={8} strokeLinecap="round" />
      <path d="M0,34 L-14,36 M0,34 L-11,43 M0,34 L-2,46 M0,34 L8,44" fill="none" stroke={kolor} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

/** Pierzaste skrzela zewnętrzne: trzy rozgałęzione pęczki z boku głowy. */
function skrzelaZewnetrzne(skala: number, kolor: string) {
  if (skala < 0.04) return null;
  const pek = (kat: number, dl: number) => {
    const galazki = [0.35, 0.55, 0.75, 0.95].flatMap((u, i) => {
      const x = dl * u;
      const g = 9 - i;
      return [`M${x.toFixed(1)},0 l${g},${-g}`, `M${x.toFixed(1)},0 l${g},${g}`];
    });
    return (
      <g key={kat} transform={`rotate(${kat})`}>
        <path d={`M0,0 L${dl},0 ${galazki.join(" ")}`} fill="none" stroke={kolor} strokeWidth={3.4} strokeLinecap="round" />
      </g>
    );
  };
  return <g transform={`translate(90 104) scale(${skala.toFixed(3)})`}>{[pek(-26, 28), pek(8, 32), pek(42, 28)]}</g>;
}

/** Kijanka z boku, głowa po lewej; ogon z płetwą po prawej. */
export function Kijanka(p: KijankaProps) {
  const { on, w, kontur } = narzedzia(p);
  const { skrzelaZewn, skrzelaWewn, tylne, przednie, pluca } = p;
  return (
    <g>
      {/* kończyny z drugiej strony ciała */}
      <g transform="translate(7 -3)" opacity={0.55} pointerEvents="none">
        {nogaTylna(tylne, ZB.ciemne, { stroke: ZB.ciemne, strokeWidth: 0.1 })}
        {nogaPrzednia(przednie, ZB.ciemne, { stroke: ZB.ciemne, strokeWidth: 0.1 })}
      </g>
      {w(
        "ogon",
        <>
          <path d={K_PLETWA} fill={ZB.cialo} fillOpacity={0.3} {...kontur("ogon", 1.5)} />
          <path d={K_MIESIEN} fill={ZB.cialo} fillOpacity={0.85} stroke={ZB.ciemne} strokeOpacity={0.5} strokeWidth={1} />
          {/* mięśnie ogona – ukośne pasma */}
          <path d={Array.from({ length: 9 }, (_, i) => `M${196 + i * 20},${(86 + i * 2.1).toFixed(1)} l8,${(20 - i * 2.1).toFixed(1)} l-8,${(20 - i * 2.1).toFixed(1)}`).join(" ")} fill="none" stroke={ZB.ciemne} strokeOpacity={0.4} strokeWidth={1.3} pointerEvents="none" />
        </>,
      )}
      {/* tułów z głową */}
      <path d={K_CIALO} fill={ZB.cialo} fillOpacity={0.9} {...kontur(null, 2)} />
      <g pointerEvents="none">
        <path d="M44,132 C70,150 130,152 172,132 C150,144 80,146 44,132 Z" fill={ZB.brzuch} opacity={0.35} />
        {/* długie, zwinięte jelito roślinożercy prześwituje przez skórę brzucha */}
        <path d="M128,124 m-16,0 a16,13 0 1 1 32,0 a13,10 0 1 1 -26,0 a9,7 0 1 1 18,0 a5,4 0 1 1 -10,0" fill="none" stroke={ZB.ciemne} strokeOpacity={0.4 * (1 - przednie * 0.6)} strokeWidth={2.2} />
        {[
          [70, 70, 4],
          [96, 66, 3],
          [124, 70, 4],
          [150, 78, 3],
          [84, 80, 2.5],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={ZB.ciemne} opacity={0.45} />
        ))}
      </g>
      {/* płuca „na prześwietleniu” */}
      {pluca > 0.04 &&
        w(
          "pluca",
          <g transform={`translate(134 90) scale(${(0.35 + 0.65 * pluca).toFixed(3)})`} opacity={Math.min(1, pluca * 2)}>
            <ellipse cx={0} cy={0} rx={30} ry={13} fill={R.gaz} fillOpacity={0.55} stroke={on("pluca") ? R.hl : R.gaz} strokeWidth={on("pluca") ? 3 : 1.6} strokeDasharray={on("pluca") ? undefined : "5 4"} />
          </g>,
        )}
      {/* skrzela wewnętrzne pod fałdem skóry */}
      {skrzelaWewn > 0.04 &&
        w(
          "skrzela",
          <g opacity={skrzelaWewn}>
            <path d="M80,96 C100,90 112,100 110,116 C108,128 92,132 80,126 Z" fill="#2a1820" fillOpacity={0.35} stroke={on("skrzela") ? R.hl : ZB.kontur} strokeWidth={on("skrzela") ? 2.6 : 1.2} strokeDasharray={on("skrzela") ? undefined : "4 3"} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${86 + i * 7},${101 + i} C${92 + i * 7},${108} ${92 + i * 7},${116} ${86 + i * 7},${123 - i}`} fill="none" stroke={R.skrzela} strokeWidth={4} strokeDasharray="1.6 1.2" />
            ))}
          </g>,
          "wewn",
        )}
      {w(
        "linia-boczna",
        <>
          <path d={K_LINIA} fill="none" stroke="#000" strokeOpacity={0} strokeWidth={14} />
          <path d={K_LINIA} fill="none" stroke={on("linia-boczna") ? R.hl : ZB.ciemne} strokeOpacity={on("linia-boczna") ? 1 : 0.75} strokeWidth={on("linia-boczna") ? 4 : 2.6} strokeLinecap="round" strokeDasharray="0.1 6.5" />
        </>,
      )}
      <g pointerEvents="none">
        <circle cx={60} cy={88} r={9} fill={R.oko} stroke={ZB.ciemne} strokeWidth={1.2} />
        <circle cx={59} cy={88} r={4.6} fill={R.zrenica} />
        <circle cx={38} cy={94} r={1.6} fill={ZB.ciemne} />
        <ellipse cx={36} cy={115} rx={5.5} ry={2.8} transform="rotate(38 36 115)" fill={ZB.ciemne} opacity={0.85} />
      </g>
      {tylne > 0.04 && w("konczyny-tylne", nogaTylna(tylne, ZB.cialo, kontur("konczyny-tylne", 1.8)))}
      {przednie > 0.04 && w("konczyny-przednie", nogaPrzednia(przednie, ZB.cialo, kontur("konczyny-przednie", 1.8)))}
      {skrzelaZewn > 0.04 &&
        w(
          "skrzela",
          <>
            <circle cx={106} cy={106} r={32 * skrzelaZewn} fill="#000" fillOpacity={0} />
            {on("skrzela") && skrzelaZewnetrzne(skrzelaZewn * 1.06, R.hl)}
            {skrzelaZewnetrzne(skrzelaZewn, R.skrzela)}
          </>,
          "zewn",
        )}
    </g>
  );
}

/* ───────────────────────── żaba ───────────────────────── */

export interface ZabaProps extends Wspolne {
  /** zanikający ogon młodej żabki: 0 – brak, 1 – długi */
  ogon?: number;
  /** płuca „na prześwietleniu” */
  pluca?: boolean;
}

const Z_CIALO =
  "M36,100 C40,86 56,74 70,66 C72,53 93,47 101,61 C126,56 158,56 180,64 C208,74 232,100 242,132 C244,146 236,156 222,160 C180,172 120,170 92,152 C72,142 50,130 42,116 C36,110 34,104 36,100 Z";
const Z_UDO = "M234,114 C212,106 174,126 158,150 C158,162 170,168 186,166 C210,162 234,152 244,134 Z";
const Z_PODUDZIE = "M160,146 C182,150 222,164 246,172 C249,180 242,186 234,184 C206,178 176,168 156,158 Z";
const Z_STOPA = "M246,174 C238,184 220,186 196,184 L150,182 L196,176 C220,174 236,172 246,174 Z";

/** Siedząca żaba z boku, głowa po lewej. Podłoże: y = 186. */
export function Zaba(p: ZabaProps) {
  const { on, w, kontur } = narzedzia(p);
  const ogon = p.ogon ?? 0;
  const L = 150 * ogon;
  return (
    <g>
      {/* zanikający ogon – organizm wchłania jego tkanki */}
      {ogon > 0.03 &&
        w(
          "ogon",
          <>
            <path
              d={`M232,126 C${250 + L * 0.2},${130} ${240 + L * 0.7},${150} ${244 + L},${178} C${238 + L * 0.6},${186} ${240 + L * 0.2},${178} 226,158 Z`}
              fill={ZB.cialo}
              fillOpacity={0.3}
              {...kontur("ogon", 1.5)}
            />
            <path d={`M234,134 C${250 + L * 0.2},${140} ${240 + L * 0.7},${158} ${242 + L},${178} C${236 + L * 0.5},${176} ${240 + L * 0.15},${166} 230,152 Z`} fill={ZB.cialo} fillOpacity={0.85} stroke={ZB.ciemne} strokeOpacity={0.5} strokeWidth={1} />
          </>,
        )}
      {/* kończyny z drugiej strony ciała */}
      <g pointerEvents="none" opacity={0.8}>
        <path d="M84,140 C80,152 76,164 74,178 M74,178 L60,182 M74,178 L66,188 M74,178 L78,188" fill="none" stroke={ZB.ciemne} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M176,160 L132,176 L120,180" fill="none" stroke={ZB.ciemne} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* ciało: naga, wilgotna skóra */}
      {w(
        "skora",
        <>
          <path d={Z_CIALO} fill={ZB.cialo} fillOpacity={0.9} {...kontur("skora", 2)} />
          <g pointerEvents="none">
            <path d="M44,118 C70,146 120,170 222,160 C160,160 90,146 60,118 Z" fill={ZB.brzuch} opacity={0.4} />
            {/* ciemna plama skroniowa żaby trawnej i plamy na grzbiecie */}
            <path d="M98,72 C112,72 126,82 126,96 C116,100 104,96 98,86 Z" fill={ZB.ciemne} opacity={0.5} />
            {[
              [150, 78, 8, 5],
              [184, 92, 9, 5],
              [210, 114, 7, 5],
              [132, 96, 5, 4],
              [166, 110, 6, 4],
            ].map(([x, y, rx, ry], i) => (
              <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={ZB.ciemne} opacity={0.45} />
            ))}
            {/* wilgotna skóra – jasny połysk śluzu wzdłuż grzbietu */}
            <path d="M108,64 C132,60 158,61 178,68 C198,76 214,92 224,108" fill="none" stroke={R.woda} strokeOpacity={0.55} strokeWidth={2.2} strokeLinecap="round" />
          </g>
        </>,
      )}
      {/* płuca „na prześwietleniu” */}
      {p.pluca &&
        w(
          "pluca",
          <ellipse cx={150} cy={112} rx={36} ry={17} transform="rotate(8 150 112)" fill={R.gaz} fillOpacity={0.55} stroke={on("pluca") ? R.hl : R.gaz} strokeWidth={on("pluca") ? 3 : 1.6} strokeDasharray={on("pluca") ? undefined : "5 4"} />,
        )}
      {/* głowa: oko z poziomą źrenicą, błona bębenkowa, szeroki pysk, nozdrze */}
      <g pointerEvents="none">
        <circle cx={86} cy={65} r={12} fill={R.oko} stroke={ZB.ciemne} strokeWidth={1.4} />
        <ellipse cx={85} cy={65} rx={6.5} ry={4.2} fill={R.zrenica} />
        <circle cx={113} cy={86} r={7.5} fill="none" stroke={ZB.ciemne} strokeOpacity={0.7} strokeWidth={1.8} />
        <path d="M38,104 C58,105 84,106 106,109" fill="none" stroke={ZB.ciemne} strokeOpacity={0.8} strokeWidth={2} strokeLinecap="round" />
        <circle cx={47} cy={89} r={1.8} fill={ZB.ciemne} />
      </g>
      {/* kończyna tylna: udo, podudzie i długa stopa z błoną pławną */}
      {w(
        "konczyny-tylne",
        <>
          <path d={Z_STOPA} fill={ZB.cialo} fillOpacity={0.95} {...kontur("konczyny-tylne", 1.6)} />
          <path d="M196,180 L150,174 L138,178 L144,184 L134,188 L150,190 L196,184 Z" fill={ZB.cialo} fillOpacity={0.7} {...kontur("konczyny-tylne", 1.4)} />
          <path d="M196,180 L138,178 M196,182 L134,188" fill="none" stroke={ZB.ciemne} strokeOpacity={0.5} strokeWidth={1.4} pointerEvents="none" />
          <path d={Z_PODUDZIE} fill={ZB.cialo} fillOpacity={0.95} {...kontur("konczyny-tylne", 1.6)} />
          <path d={Z_UDO} fill={ZB.cialo} fillOpacity={0.97} {...kontur("konczyny-tylne", 1.8)} />
          <g pointerEvents="none" opacity={0.45}>
            <path d="M188,128 l10,22 M208,120 l10,24 M190,156 l8,14 M216,164 l6,12" fill="none" stroke={ZB.ciemne} strokeWidth={5} strokeLinecap="round" />
          </g>
        </>,
      )}
      {/* kończyna przednia – cztery palce bez pazurów */}
      {w(
        "konczyny-przednie",
        <>
          <path d="M100,138 C108,150 110,160 104,170 L94,182" fill="none" {...kontur("konczyny-przednie", 14)} strokeWidth={on("konczyny-przednie") ? 16.5 : 14.4} />
          <path d="M94,182 L76,182 M94,182 L80,189 M94,182 L92,191 M94,182 L104,189" fill="none" stroke={on("konczyny-przednie") ? R.hl : ZB.kontur} strokeWidth={on("konczyny-przednie") ? 8 : 6.4} strokeLinecap="round" />
          <path d="M100,138 C108,150 110,160 104,170 L94,182" fill="none" stroke={ZB.cialo} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M94,182 L76,182 M94,182 L80,189 M94,182 L92,191 M94,182 L104,189" fill="none" stroke={ZB.cialo} strokeWidth={4.2} strokeLinecap="round" />
        </>,
      )}
    </g>
  );
}
