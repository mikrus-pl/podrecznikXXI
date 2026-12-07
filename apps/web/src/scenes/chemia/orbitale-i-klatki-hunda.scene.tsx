/**
 * Klatki orbitali od 1s do 5s: konfiguracje elektronowe atomów i jonów do Z = 38 (SVG, bez three.js) –
 * chemia LO, zakres rozszerzony (zespół: C1a). Lekcje: `liczby-kwantowe-orbitale-i-konfiguracje`,
 * `konfiguracje-elektronowe-do-z38-i-bloki-spd`.
 *
 * Co widać:
 * - po lewej drabina podpowłok ułożonych według energii (od dołu 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s – kolejność
 *   z reguły n + l, odstępy umowne); każda klatka to jeden orbital (n, l, m), strzałka to elektron (↑ mₛ = +½,
 *   ↓ mₛ = −½). Klatki podpowłoki zapełniamy według reguły Hunda: najpierw po jednej strzałce ↑ w każdej klatce
 *   (umownie od lewej, m = −l … +l), potem dopiero ↓ – w jednej klatce najwyżej dwie przeciwne strzałki (zakaz Pauliego);
 * - u góry zapis pełny (w kolejności zapełniania) i skrócony (rdzeń gazu szlachetnego, podpowłoki według n),
 *   liczba elektronów niesparowanych oraz blok, okres i grupa – wszystko liczone z klatek;
 * - po prawej liczby kwantowe (n, l, m, mₛ) wybranego elektronu (domyślnie ostatniego; kliknięcie klatki wybiera jej
 *   elektron), przycisk „zapełniaj po kolei” (animacja elektron po elektronie z pauzą) i mały układ okresowy
 *   do Z = 38 w kolorach bloków s, p, d (kliknięcie pola wybiera pierwiastek).
 * Wyjątki: Cr (Z = 24) i Cu (Z = 29) – przy `promocja: true` (stan podstawowy) jeden elektron przechodzi z 4s na 3d
 * (strzałka „promocja”); przy `promocja: false` scena pokazuje zapis z samej reguły n + l.
 * Jony: `ladunek` > 0 – elektrony odchodzą z podpowłoki o największym n (przy tym samym n – o większym l), więc
 * z Fe najpierw znikają oba elektrony 4s; oddane elektrony zostają jako przerywane strzałki. `ladunek` < 0 – elektrony
 * dochodzą według reguły n + l.
 *
 * Elementy (`parts`): "konfiguracja" (zapisy u góry), "klatki" (drabina podpowłok), "liczby-kwantowe" (panel
 *   wybranego elektronu), "uklad-mini" (mały układ okresowy), "promocja" (strzałka przeskoku 4s → 3d, tylko Cr i Cu),
 *   "oddane" (elektrony oddane przez kation – przerywane strzałki).
 * Klucze stanu (`controls` / `state` / `params`):
 *   z         – liczba atomowa 1–38 (domyślnie 8); kliknięcie pola układu woła `setValue("z")`, więc `z` musi być
 *               w `controls` (suwak „Liczba atomowa Z”)
 *   ladunek   – ładunek jonu, −3 … +3 (domyślnie 0)
 *   promocja  – true: stan podstawowy Cr i Cu (3d⁵ 4s¹, 3d¹⁰ 4s¹); false: zapis z samej reguły n + l (domyślnie true)
 *   nl        – true: przy każdej podpowłoce suma n + l (domyślnie false)
 *   wybrany   – numer elektronu w kolejności zapełniania (1…), 0 = ostatni (domyślnie 0)
 *   graj      – true: po wejściu w krok klatki zapełniają się same, elektron po elektronie (domyślnie false)
 */
import { useMemo, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Guzik, STYL_GUZIKA, useNaEkranie, usePlayer, useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
import { C, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";

/** wysokość viewBox: płótno obok panelu kroków (ok. 530 × 460) i telefon (ok. 290 × 300 – niższy kadr, większe napisy) */
const H_SZEROKO = 460;
const H_TELEFON = 416;

/* ───────────────────────── model ───────────────────────── */

interface Pod {
  n: number;
  l: number;
}
/** podpowłoki w kolejności zapełniania (reguła n + l, przy równej sumie – mniejsze n) */
const POD: Pod[] = [
  { n: 1, l: 0 },
  { n: 2, l: 0 },
  { n: 2, l: 1 },
  { n: 3, l: 0 },
  { n: 3, l: 1 },
  { n: 4, l: 0 },
  { n: 3, l: 2 },
  { n: 4, l: 1 },
  { n: 5, l: 0 },
];
const LIT = ["s", "p", "d", "f"];
const nazwaPod = (p: Pod) => `${p.n}${LIT[p.l]}`;
const pojemnosc = (p: Pod) => 2 * (2 * p.l + 1);
const MAX_E = POD.reduce((s, p) => s + pojemnosc(p), 0); // 38

const PIERW: [string, string][] = [
  ["H", "wodór"], ["He", "hel"], ["Li", "lit"], ["Be", "beryl"], ["B", "bor"], ["C", "węgiel"], ["N", "azot"], ["O", "tlen"],
  ["F", "fluor"], ["Ne", "neon"], ["Na", "sód"], ["Mg", "magnez"], ["Al", "glin"], ["Si", "krzem"], ["P", "fosfor"],
  ["S", "siarka"], ["Cl", "chlor"], ["Ar", "argon"], ["K", "potas"], ["Ca", "wapń"], ["Sc", "skand"], ["Ti", "tytan"],
  ["V", "wanad"], ["Cr", "chrom"], ["Mn", "mangan"], ["Fe", "żelazo"], ["Co", "kobalt"], ["Ni", "nikiel"], ["Cu", "miedź"],
  ["Zn", "cynk"], ["Ga", "gal"], ["Ge", "german"], ["As", "arsen"], ["Se", "selen"], ["Br", "brom"], ["Kr", "krypton"],
  ["Rb", "rubid"], ["Sr", "stront"],
];
const GAZY: [number, string][] = [
  [36, "Kr"],
  [18, "Ar"],
  [10, "Ne"],
  [2, "He"],
];

/** obsadzenie podpowłok (liczba elektronów na każdej z POD) */
type Obs = number[];

function regulaNL(N: number): Obs {
  const o = POD.map(() => 0);
  let zost = N;
  POD.forEach((p, i) => {
    const k = Math.min(pojemnosc(p), zost);
    o[i] = k;
    zost -= k;
  });
  return o;
}
const I4S = 5;
const I3D = 6;

/** stan podstawowy obojętnego atomu: reguła n + l z wyjątkami Cr i Cu (promocja jednego elektronu 4s → 3d) */
function atom(Z: number, promocja: boolean): Obs {
  const o = regulaNL(Z);
  if (promocja && (Z === 24 || Z === 29)) {
    o[I4S] = 1;
    o[I3D] = (o[I3D] ?? 0) + 1;
  }
  return o;
}

/** kation: elektrony odchodzą z największego n, przy równym n – z większego l; anion: dochodzą według n + l */
function jon(neutral: Obs, q: number): Obs {
  const o = [...neutral];
  if (q > 0) {
    const kolej = POD.map((p, i) => ({ p, i })).sort((a, b) => b.p.n - a.p.n || b.p.l - a.p.l);
    let zost = q;
    for (const { i } of kolej) {
      const k = Math.min(o[i]!, zost);
      o[i] = o[i]! - k;
      zost -= k;
      if (!zost) break;
    }
  } else if (q < 0) {
    let zost = -q;
    POD.forEach((p, i) => {
      const k = Math.min(pojemnosc(p) - o[i]!, zost);
      o[i] = o[i]! + k;
      zost -= k;
    });
  }
  return o;
}

interface El {
  /** indeks podpowłoki w POD */
  pi: number;
  /** numer klatki 0…2l (m = klatka − l) */
  box: number;
  /** +1 = ↑, −1 = ↓ */
  spin: 1 | -1;
  /** kolejność zapełniania w obrębie podpowłoki (Hund) */
  k: number;
}
const klucz = (e: El) => `${e.pi}-${e.box}-${e.spin}`;

/** elektrony podpowłoki o `ile` elektronach: najpierw ↑ w każdej klatce, potem ↓ (reguła Hunda, zakaz Pauliego) */
function elektronyPod(pi: number, ile: number): El[] {
  const nb = 2 * POD[pi]!.l + 1;
  const out: El[] = [];
  for (let k = 0; k < ile; k++) out.push({ pi, box: k % nb, spin: k < nb ? 1 : -1, k });
  return out;
}
function elektrony(o: Obs): El[] {
  return o.flatMap((ile, pi) => elektronyPod(pi, ile));
}

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻" };
const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const sup = (s: string | number) => String(s).split("").map((c) => SUP[c] ?? c).join("");
const sub = (s: string | number) => String(s).split("").map((c) => SUB[c] ?? c).join("");
const ladTekst = (q: number) => (q === 0 ? "" : sup(`${Math.abs(q) > 1 ? Math.abs(q) : ""}${q > 0 ? "+" : "-"}`));

/** zapis pełny w kolejności zapełniania */
function zapisPelny(o: Obs): string {
  const s = POD.map((p, i) => (o[i]! > 0 ? `${nazwaPod(p)}${sup(o[i]!)}` : "")).filter(Boolean);
  return s.length ? s.join(" ") : "brak elektronów";
}
/** zapis skrócony: rdzeń gazu szlachetnego + reszta według rosnącego n (jak w tabelach lekcji: [Ar] 3d⁶ 4s²) */
function zapisSkrocony(o: Obs): string {
  const N = o.reduce((a, b) => a + b, 0);
  for (const [zg, sym] of GAZY) {
    if (N < zg) continue;
    const rdzen = regulaNL(zg);
    if (!rdzen.every((v, i) => v === 0 || o[i] === v)) continue;
    const reszta = POD.map((p, i) => ({ p, i, ile: o[i]! - rdzen[i]! }))
      .filter((r) => r.ile > 0)
      .sort((a, b) => a.p.n - b.p.n || a.p.l - b.p.l)
      .map((r) => `${nazwaPod(r.p)}${sup(r.ile)}`);
    return [`[${sym}]`, ...reszta].join(" ");
  }
  return zapisPelny(o);
}

/** położenie w układzie okresowym (do Z = 38) */
function polozenie(Z: number): { okres: number; grupa: number } {
  if (Z <= 2) return { okres: 1, grupa: Z === 1 ? 1 : 18 };
  if (Z <= 18) {
    const r = (Z - 3) % 8;
    return { okres: Z <= 10 ? 2 : 3, grupa: r < 2 ? r + 1 : r + 11 };
  }
  if (Z <= 36) return { okres: 4, grupa: Z - 18 };
  return { okres: 5, grupa: Z - 36 };
}
/** blok = typ podpowłoki zapełnianej jako ostatnia według n + l (hel: blok s) */
function blok(Z: number): "s" | "p" | "d" {
  if (Z === 2) return "s";
  const o = regulaNL(Z);
  let last = 0;
  o.forEach((v, i) => {
    if (v > 0) last = i;
  });
  return LIT[POD[last]!.l] as "s" | "p" | "d";
}

const KOLOR_BLOKU = { s: C.cold, p: C.violet, d: C.light } as const;
const kolorL = (l: number) => KOLOR_BLOKU[(LIT[l] ?? "s") as "s" | "p" | "d"] ?? C.muted;

/* ───────────────────────── rysunek ───────────────────────── */

const STYL = `
  ${STYL_GUZIKA}
  .kh-box { cursor: pointer; }
  .kh-box:hover rect.kh-r { fill: rgba(255,255,255,0.09); }
  .kh-nowy { animation: kh-wpad .38s cubic-bezier(.2,.8,.3,1) both; }
  @keyframes kh-wpad { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) { .kh-nowy { animation: none; } }
  .kh-pole { cursor: pointer; }
  .kh-pole:hover rect { stroke: #fff; }
`;

function Strzalka({ x, y, b, spin, kolor, w = 2.4, dash, cls }: { x: number; y: number; b: number; spin: 1 | -1; kolor: string; w?: number; dash?: string; cls?: string }) {
  const top = y + b * 0.18;
  const bot = y + b * 0.82;
  const g = b * 0.17;
  const d =
    spin === 1
      ? `M${x},${bot} L${x},${top + 1} M${x - g},${top + g} L${x},${top} L${x + g},${top + g}`
      : `M${x},${top} L${x},${bot - 1} M${x - g},${bot - g} L${x},${bot} L${x + g},${bot - g}`;
  return <path className={cls} d={d} fill="none" stroke={kolor} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />;
}

export default function OrbitaleIKlatkiHunda() {
  const scene = useScene();
  const zIn = Math.round(Number(useSceneValue("z", 8)) || 8);
  const qIn = Math.round(Number(useSceneValue("ladunek", 0)) || 0);
  const promocja = useSceneValue<unknown>("promocja", true) !== false;
  const nl = !!useSceneValue("nl", false);
  const wybranyIn = Math.max(0, Math.round(Number(useSceneValue("wybrany", 0)) || 0));
  const graj = !!useSceneValue("graj", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const naEkranie = useNaEkranie(svgRef);
  const compact = viewWidth(size, H_SZEROKO, 400, 720) < 470;
  const H = compact ? H_TELEFON : H_SZEROKO;
  const W = viewWidth(size, H, 400, 720);

  const Z = clamp(zIn, 1, 38);
  const neutral = useMemo(() => atom(Z, promocja), [Z, promocja]);
  const Nn = Z;
  const q = clamp(qIn, Math.max(-3, Nn - MAX_E), Math.min(3, Nn));
  const obs = useMemo(() => jon(neutral, q), [neutral, q]);
  const N = Nn - q;
  const wszystkie = useMemo(() => elektrony(obs), [obs]);
  const oddane = useMemo(() => {
    if (q <= 0) return [];
    const mam = new Set(wszystkie.map(klucz));
    return elektrony(neutral).filter((e) => !mam.has(klucz(e)));
  }, [neutral, wszystkie, q]);
  const wyjatek = Z === 24 || Z === 29;

  /* ── odtwarzanie: zapełnianie po kolei ── */
  const dt = N > 20 ? 0.22 : 0.32;
  const sekundy = N * dt + 0.3;
  const [run, setRun] = useStanKroku<number>(`${Z}|${q}|${promocja}|${scene.step}`, () => (graj ? 1 : 0));
  const player = usePlayer(`${Z}|${q}|${promocja}|${run}|${scene.step}`, sekundy, scene.motion !== 0 && run > 0, naEkranie);
  const gra = player.running || player.paused;
  const widac = gra ? clamp(Math.floor(player.t / dt), 0, N) : N;
  const widoczne = wszystkie.slice(0, widac);
  const obsWid = useMemo(() => {
    const o = POD.map(() => 0);
    for (const e of widoczne) o[e.pi] = o[e.pi]! + 1;
    return o;
  }, [widoczne]);

  /* ── wybrany elektron ── */
  const [wybLok, setWybLok] = useStanKroku<string | null>(`${Z}|${q}|${promocja}|${wybranyIn}|${scene.step}`, () => null);
  const domyslny = widoczne.length ? widoczne[Math.min(widoczne.length, wybranyIn || widoczne.length) - 1]! : null;
  const wyb = gra ? (widoczne[widoczne.length - 1] ?? null) : (widoczne.find((e) => klucz(e) === wybLok) ?? domyslny);
  const nrWyb = wyb ? wszystkie.indexOf(wyb) + 1 : 0;

  /* ── promocja Cr / Cu: przeskok elektronu 4s → 3d ── */
  const [pr] = useTween([promocja ? 1 : 0], 3.2, scene.motion !== 0) as [number];
  const przeskok = wyjatek && promocja && q === 0 && !gra;
  const elPrzeskoku = wyjatek ? (elektronyPod(I3D, obs[I3D]!).at(-1) ?? null) : null;

  const niesp = useMemo(() => {
    let n = 0;
    POD.forEach((p, pi) => {
      const nb = 2 * p.l + 1;
      for (let b = 0; b < nb; b++) if (widoczne.filter((e) => e.pi === pi && e.box === b).length === 1) n++;
    });
    return n;
  }, [widoczne]);

  const [sym, nazwa] = PIERW[Z - 1]!;
  const { okres, grupa } = polozenie(Z);
  const bl = blok(Z);

  /* ── układ: „compact” = telefon (viewBox ok. 400 × 460), inaczej płótno obok panelu kroków (ok. 530 × 460) ── */
  const ox = compact ? 0 : Math.max(0, (W - 530) / 2);
  const b = compact ? 24 : 26; // bok klatki
  const krok = compact ? 28 : 31; // odstęp wierszy drabiny
  const y1s = compact ? 312 : 402; // środek wiersza 1s
  const lx = compact ? 24 : 32; // podpis podpowłoki (środek)
  const bx0 = compact ? 50 : 60; // lewa krawędź pierwszej klatki
  const fs = compact ? 18 : 16.5;
  const fsBig = compact ? 22 : 23;
  const rowY = (pi: number) => y1s - pi * krok;
  const boxX = (box: number) => bx0 + box * (b + 2);
  const arrowX = (e: El) => boxX(e.box) + (e.spin === 1 ? b * 0.34 : b * 0.66);
  // panel liczb kwantowych i przycisk (po prawej)
  const px = compact ? W - 142 : 300;
  const pw = compact ? 138 : 224;
  const py = compact ? 98 : 278;
  const lh = compact ? 25 : 24;

  const kolorEl = (e: El, idx: number) => {
    if (wyb && klucz(e) === klucz(wyb)) return C.accent;
    if (gra && idx === widoczne.length - 1) return C.accent;
    return C.text;
  };
  // nowo zamontowana strzałka wpada do klatki (animacja CSS przy montowaniu; istniejące strzałki stoją)
  const wpad = scene.motion !== 0 ? "kh-nowy" : undefined;

  // klik w klatkę wybiera jej ostatni elektron; drugi klik w tę samą klatkę – drugi elektron pary
  const kliknijKlatke = (pi: number, box: number) => {
    const w = widoczne.filter((e) => e.pi === pi && e.box === box);
    if (!w.length) return;
    const i = wyb ? w.findIndex((e) => klucz(e) === klucz(wyb)) : -1;
    const nast = i >= 0 ? w[(i + w.length - 1) % w.length]! : w[w.length - 1]!;
    setWybLok(klucz(nast));
  };

  /* ── drabina podpowłok ── */
  const drabina: ReactElement[] = [];
  POD.forEach((p, pi) => {
    const y = rowY(pi) - b / 2;
    const nb = 2 * p.l + 1;
    const kol = kolorL(p.l);
    const elPod = widoczne.filter((e) => e.pi === pi);
    drabina.push(
      <g key={pi}>
        <text x={lx} y={y + b * 0.74} textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={kol} fontFamily={FONT}>
          {nazwaPod(p)}
        </text>
        {Array.from({ length: nb }, (_, box) => {
          const ma = elPod.filter((e) => e.box === box);
          const zazn = !!wyb && wyb.pi === pi && wyb.box === box;
          return (
            <g
              key={box}
              className="kh-box"
              role="button"
              tabIndex={-1}
              aria-label={`orbital ${nazwaPod(p)}, m = ${box - p.l}`}
              onClick={(ev) => {
                ev.stopPropagation();
                kliknijKlatke(pi, box);
              }}
            >
              <rect className="kh-r" x={boxX(box)} y={y} width={b} height={b} rx={3} fill="rgba(255,255,255,0.035)" stroke={zazn ? C.accent : kol} strokeOpacity={zazn ? 1 : 0.75} strokeWidth={zazn ? 2.4 : 1.4} />
              {ma.map((e) =>
                przeskok && elPrzeskoku && klucz(e) === klucz(elPrzeskoku) && pr < 0.98 ? null : (
                  <g key={klucz(e)} className={wpad}>
                    <Strzalka x={arrowX(e)} y={y} b={b} spin={e.spin} kolor={kolorEl(e, widoczne.indexOf(e))} />
                  </g>
                ),
              )}
            </g>
          );
        })}
        {nl && (
          <text x={boxX(nb) + 6} y={y + b * 0.72} fontSize={compact ? 16 : 14.5} fill={C.muted} fontFamily={FONT}>
            {compact ? `n+l=${p.n + p.l}` : `n + l = ${p.n + p.l}`}
          </text>
        )}
      </g>,
    );
  });

  /* duchy: elektrony oddane przez kation (przerywane) z podpisem przy wierszu, z którego odeszły najpierw */
  const duchy = oddane.map((e) => <Strzalka key={klucz(e)} x={arrowX(e)} y={rowY(e.pi) - b / 2} b={b} spin={e.spin} kolor={C.plus} w={1.8} dash="3 3.2" />);
  const pierwszyOdszedl = [...oddane].sort((a2, b2) => POD[b2.pi]!.n - POD[a2.pi]!.n || POD[b2.pi]!.l - POD[a2.pi]!.l)[0];
  const podpisDucha = pierwszyOdszedl ? { x: boxX(2 * POD[pierwszyOdszedl.pi]!.l + 1) + 8, y: rowY(pierwszyOdszedl.pi) + 5 } : null;

  /* strzałka promocji (Cr, Cu): elektron 4s przeskakuje do ostatniej klatki 3d */
  let promocjaRys: ReactElement | null = null;
  if (przeskok && elPrzeskoku) {
    const sx = boxX(0) + b * 0.66;
    const sy = rowY(I4S);
    const tx = arrowX(elPrzeskoku);
    const ty = rowY(I3D);
    const cx = tx + 62;
    const cy = (sy + ty) / 2 + 4;
    const t = clamp(pr, 0, 1);
    const qx = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * tx;
    const qy = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ty;
    const ex = tx + b * 0.42;
    const ey = ty + 2;
    promocjaRys = (
      <SvgPart id="promocja" anchor={[compact ? sx + 70 : tx + 70, sy + 4]}>
        <path d={`M${sx + 7},${sy - 2} Q${cx},${cy} ${ex},${ey}`} fill="none" stroke={C.accent} strokeWidth={2} strokeDasharray="5 4" opacity={0.9} />
        <path d={`M${ex + 8},${ey - 3} L${ex},${ey} L${ex + 3},${ey + 8}`} fill="none" stroke={C.accent} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Strzalka x={sx} y={sy - b / 2} b={b} spin={-1} kolor={C.dim} w={1.6} dash="3 3" />
        {pr < 0.98 && <Strzalka x={qx} y={qy - b / 2} b={b} spin={elPrzeskoku.spin} kolor={C.accent} />}
        {!compact && (
          <text x={tx + 48} y={sy + 22} fontSize={fs - 1} fontWeight={650} fill={C.accent} fontFamily={FONT}>
            promocja 4s → 3d
          </text>
        )}
      </SvgPart>
    );
  }

  /* ── nagłówek ── */
  const qT = ladTekst(q);
  const tag = wyjatek && q === 0 && !gra ? (promocja ? (compact ? "  (promocja)" : "  (stan podstawowy)") : "  (sama reguła n + l)") : "";
  const naglowek = (
    <SvgPart id="konfiguracja" anchor={[compact ? W - 22 : 508, 26]}>
      <text x={14} y={compact ? 27 : 34} fontSize={fsBig} fontWeight={700} fill={C.text} fontFamily={FONT}>
        <tspan fontSize={fsBig * 0.6} fill={C.muted}>
          {sub(Z)}
        </tspan>
        {sym}
        {qT && <tspan fill={q > 0 ? C.plus : C.minus}>{qT}</tspan>}
        <tspan dx={10} fontSize={fs} fontWeight={500} fill={C.muted}>
          {q === 0 ? `${nazwa} · ${N} e⁻` : `${nazwa} · ${Z} ${q > 0 ? "−" : "+"} ${Math.abs(q)} = ${N} e⁻`}
        </tspan>
      </text>
      {!compact && (
        <text x={14} y={64} fontSize={fs} fill={C.text} fontFamily={FONT}>
          {zapisPelny(obsWid)}
        </text>
      )}
      <text x={14} y={compact ? 54 : 92} fontSize={fs} fill={C.text} fontFamily={FONT}>
        {!compact && <tspan fill={C.muted}>skrócony: </tspan>}
        {zapisSkrocony(obsWid)}
        {tag && (
          <tspan fill={promocja ? C.accent : C.muted} fontSize={fs - 2}>
            {tag}
          </tspan>
        )}
      </text>
      {compact ? (
        <text x={W - 8} y={54} textAnchor="end" fontSize={fs} fill={C.muted} fontFamily={FONT}>
          {`niesparowane: ${niesp}`}
        </text>
      ) : (
        <text x={14} y={118} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          {`niesparowane: ${niesp}`}
          <tspan dx={14}>{`blok ${bl} · okres ${okres} · grupa ${grupa}`}</tspan>
        </text>
      )}
    </SvgPart>
  );

  /* ── liczby kwantowe wybranego elektronu ── */
  const qn = wyb ? { n: POD[wyb.pi]!.n, l: POD[wyb.pi]!.l, m: wyb.box - POD[wyb.pi]!.l, ms: wyb.spin } : null;
  const zn = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");
  const panel = (
    <SvgPart id="liczby-kwantowe" anchor={[px + pw - 24, py - 26]}>
      <rect x={px - 10} y={py - 25} width={pw} height={lh * (compact ? 5 : 4) + 16} rx={12} fill={C.panel} stroke={C.line} />
      {qn ? (
        <>
          <text x={px} y={py} fontSize={fs - 1} fill={C.muted} fontFamily={FONT}>
            {gra && !compact ? `wchodzi elektron nr ${nrWyb}` : `elektron nr ${nrWyb}`}
            {!compact && !gra && <tspan>{` (${nazwaPod(POD[wyb!.pi]!)})`}</tspan>}
          </text>
          {compact ? (
            <>
              <text x={px} y={py + lh} fontSize={fs} fontWeight={650} fill={C.text} fontFamily={FONT}>
                {`n = ${qn.n}, l = ${qn.l}`}
              </text>
              <text x={px} y={py + 2 * lh} fontSize={fs} fontWeight={650} fill={C.text} fontFamily={FONT}>
                {`m = ${zn(qn.m)}`}
              </text>
              <text x={px} y={py + 3 * lh} fontSize={fs} fontWeight={650} fill={C.accent} fontFamily={FONT}>
                {`mₛ = ${qn.ms > 0 ? "+½" : "−½"}`}
              </text>
              <text x={px} y={py + 4 * lh} fontSize={fs} fill={C.muted} fontFamily={FONT}>
                {`klatka ${wyb!.box + 1} z ${2 * qn.l + 1}`}
              </text>
            </>
          ) : (
            <>
              <text x={px} y={py + lh} fontSize={fs + 1} fontWeight={650} fill={C.text} fontFamily={FONT}>
                {`n = ${qn.n}`}
                <tspan dx={14}>{`l = ${qn.l} (${LIT[qn.l]})`}</tspan>
              </text>
              <text x={px} y={py + 2 * lh} fontSize={fs + 1} fontWeight={650} fill={C.text} fontFamily={FONT}>
                {`m = ${zn(qn.m)}`}
                <tspan dx={14} fill={C.accent}>{`mₛ = ${qn.ms > 0 ? "+½" : "−½"}`}</tspan>
              </text>
              <text x={px} y={py + 3 * lh} fontSize={fs - 1} fill={C.muted} fontFamily={FONT}>
                {`klatka ${wyb!.box + 1} z ${2 * qn.l + 1} · strzałka ${qn.ms > 0 ? "↑" : "↓"}`}
              </text>
            </>
          )}
        </>
      ) : (
        <text x={px} y={py + lh} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          brak elektronów
        </text>
      )}
    </SvgPart>
  );

  /* ── przycisk zapełniania (odtwarzacz z pauzą) ── */
  const gy = compact ? 224 : 382;
  const gh = compact ? 56 : 42;
  const przycisk = (
    <Guzik
      x={px - 10}
      y={gy}
      w={pw}
      h={gh}
      fs={compact ? 18 : 16}
      label={player.running ? "❚❚ pauza" : player.paused ? "▶ dalej" : compact ? "▶ zapełniaj" : "▶ zapełniaj po kolei"}
      opis={player.running ? "Zatrzymaj zapełnianie" : player.paused ? "Wznów zapełnianie" : "Zapełniaj klatki elektron po elektronie"}
      onClick={() => {
        if (player.running || player.paused) player.toggle();
        else setRun(run + 1);
      }}
    />
  );

  /* ── mały układ okresowy do Z = 38 (kolory bloków; kliknięcie pola wybiera pierwiastek) ── */
  const cw = compact ? (W - 22) / 18 : 12.4;
  const ch = compact ? 13 : 15;
  const tx0 = compact ? 11 : 300;
  const ty0 = compact ? 346 : 146;
  const pola: ReactElement[] = [];
  for (let z = 1; z <= 38; z++) {
    const { okres: o, grupa: g } = polozenie(z);
    const x = tx0 + (g - 1) * cw;
    const y = ty0 + (o - 1) * ch;
    const on = z === Z;
    pola.push(
      <g
        key={z}
        className="kh-pole"
        role="button"
        tabIndex={-1}
        aria-label={`${PIERW[z - 1]![1]} (Z = ${z})`}
        onClick={(ev) => {
          ev.stopPropagation();
          if (z !== Z) scene.setValue("z", z);
        }}
      >
        <rect x={x + 0.8} y={y + 0.8} width={cw - 1.6} height={ch - 1.6} rx={2} fill={KOLOR_BLOKU[blok(z)]} fillOpacity={on ? 0.95 : 0.3} stroke={on ? C.accent : "transparent"} strokeWidth={on ? 2.4 : 0} />
      </g>,
    );
  }
  const uklad = (
    <SvgPart id="uklad-mini" anchor={compact ? [W - 18, ty0 - 20] : [tx0 + 18 * cw - 6, ty0 - 16]}>
      {compact ? (
        <text x={W - 8} y={ty0 - 8} textAnchor="end" fontSize={fs - 1} fill={C.muted} fontFamily={FONT}>
          {`blok ${bl} · okres ${okres} · grupa ${grupa}`}
        </text>
      ) : (
        <text x={tx0} y={ty0 - 10} fontSize={14} fill={C.muted} fontFamily={FONT}>
          układ okresowy do Z = 38
        </text>
      )}
      {pola}
      {!compact &&
        (["s", "p", "d"] as const).map((bk, i) => (
          <g key={bk}>
            <rect x={tx0 + i * 62} y={ty0 + 5 * ch + 8} width={12} height={12} rx={2} fill={KOLOR_BLOKU[bk]} fillOpacity={0.7} />
            <text x={tx0 + i * 62 + 17} y={ty0 + 5 * ch + 19} fontSize={14} fill={C.muted} fontFamily={FONT}>
              {`blok ${bk}`}
            </text>
          </g>
        ))}
    </SvgPart>
  );

  /* oś energii (odstępy między wierszami umowne) */
  const osX = compact ? 6 : 10;
  const gora = rowY(8) - b / 2 - 6;
  const os = (
    <g pointerEvents="none">
      <line x1={osX} y1={rowY(0) + b / 2} x2={osX} y2={gora} stroke={C.dim} strokeWidth={1.4} />
      <path d={`M${osX - 4},${gora + 7} L${osX},${gora - 2} L${osX + 4},${gora + 7}`} fill={C.dim} />
      {!compact && (
        <text x={osX + 6} y={gora + 4} fontSize={13} fill={C.dim} fontFamily={FONT}>
          energia
        </text>
      )}
    </g>
  );

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${nazwa}${q ? `, jon o ładunku ${q}` : ""}: ${zapisPelny(obs)}; elektronów niesparowanych: ${niesp}.`}
    >
      <style>{STYL}</style>
      <g transform={`translate(${ox} 0)`}>
        {naglowek}
        {os}
        <SvgPart id="klatki" anchor={[boxX(5) + 16, rowY(7)]}>
          {drabina}
        </SvgPart>
        {duchy.length > 0 && podpisDucha && (
          <SvgPart id="oddane" anchor={[podpisDucha.x + (compact ? 50 : 64), podpisDucha.y - 5]}>
            {duchy}
            <text x={podpisDucha.x} y={podpisDucha.y} fontSize={fs - 1} fill={C.plus} fontFamily={FONT}>
              {`− ${duchy.length} e⁻`}
            </text>
          </SvgPart>
        )}
        {promocjaRys}
        {panel}
        {przycisk}
        {uklad}
      </g>
    </SvgStage>
  );
}
