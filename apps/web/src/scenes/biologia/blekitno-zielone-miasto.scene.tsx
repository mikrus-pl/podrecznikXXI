/**
 * Błękitno-zielone miasto (2D, SVG) – ta sama pogoda nad dwiema takimi samymi działkami w przekroju.
 *
 * U góry (A) wszystko jest uszczelnione: dach budynku, kostka, asfaltowy parking. U dołu (B) ta sama działka,
 * ale z wybranymi elementami błękitno-zielonej infrastruktury z lekcji: zielony dach, ogród deszczowy pod rynną,
 * drzewo, łąka kwietna, nawierzchnia ażurowa na parkingu, niecka retencyjna. Wyłączony element = zwykła kostka
 * albo asfalt, więc przy wszystkich wyłączonych oba rysunki są identyczne.
 *
 * Tryb „ulewa”: suwak `deszcz` (1 drobny deszcz … 4 deszcz nawalny) – ten sam opad nad A i B. Woda spływa po
 * działce w stronę studzienki (z lewej na prawo); każdy fragment najpierw wchłania, ile może (wsiąkanie), potem
 * zatrzymuje w zagłębieniu (retencja: niecka, ogród deszczowy; liście drzewa i zielony dach też zatrzymują część),
 * a nadmiar płynie dalej. Kanalizacja przyjmie tylko tyle, ile przewidziano na zwykły deszcz – resztę widać jako
 * podtopienie przy studzience. Pasek pod rysunkiem: gdzie trafiła woda z całej ulewy (spływa / wsiąka / zostaje).
 * Liczby modelu są umowne (bez jednostek, nie pokazujemy ich); zielony dach zatrzymuje połowę opadu (lekcja:
 * ok. 40–60%), dopóki podłoże się nie nasyci. Przycisk „Puść ulewę” pokazuje przebieg (start / pauza / dalej);
 * w spoczynku rysunek pokazuje stan po całej ulewie.
 *
 * Tryb „upał”: ten sam teren w słońcu (lekcja: upał 33 °C). Kolor nawierzchni = jak bardzo się nagrzewa
 * (jakościowo): asfalt i kostka najmocniej (lekcja: nawet 50–60 °C), pod koroną drzewa najchłodniej (lekcja:
 * nawet o 15–20 °C mniej niż na odsłoniętym asfalcie – cień i parowanie wody z liści, transpiracja).
 * Pasek – nagrzanie kolejnych fragmentów działki; obok – siła wyspy ciepła (jakościowo).
 *
 * Elementy (id → YAML `parts`):
 *   wspólne: "deszcz" (chmura i opad nad A; w upale słońce – "slonce"), "plac" (uszczelniona nawierzchnia A),
 *            "kanalizacja" (studzienka i rura w A), "podtopienie" (woda przy studzience w A), "splyw" (strzałki w A),
 *            "wsiakanie" (gleba pod działką B), "bilans" (paski i legenda),
 *   B:       "zielony-dach", "ogrod-deszczowy", "drzewa", "laka-kwietna", "nawierzchnia-azurowa", "niecka",
 *   upał:    "slonce", "transpiracja".
 * Stan (`controls` / `state` / `params`):
 *   tryb   ("ulewa") – "ulewa" | "upal",
 *   deszcz (3)       – 1 drobny deszcz, 2 zwykły deszcz, 3 ulewa, 4 deszcz nawalny,
 *   dach, ogrod, drzewa, laka, azur, niecka (true) – elementy działki B,
 *   tytulA ("Plac zabetonowany"), tytulB ("Ta sama działka z zielenią i retencją") – podpisy działek.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix } from "./svg-wspolne";
import { Guzik, Napis, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";

/* ───────────────────────── model wody (umowny) ───────────────────────── */

/** Opad na jeden fragment działki dla kolejnych natężeń (umowne jednostki). */
const OPAD = [0, 1, 2, 4, 6] as const;
const NAZWA_DESZCZU = ["", "drobny deszcz", "zwykły deszcz", "ulewa", "deszcz nawalny"] as const;
/** Kanalizacja deszczowa: zaprojektowana na zwykły deszcz (6 fragmentów × 2 = 12). */
const KANAL = 12;

type Slot = "ogrod" | "drzewa" | "laka" | "azur" | "niecka";
const SLOTS: Slot[] = ["ogrod", "drzewa", "laka", "azur", "niecka"];

/** wsiąkanie (f) i pojemność zagłębienia (s) fragmentu, gdy element jest włączony; wyłączony – kostka/asfalt */
const CAP: Record<Slot, { f: number; s: number }> = {
  ogrod: { f: 2.5, s: 3 },
  drzewa: { f: 3, s: 0 },
  laka: { f: 4, s: 0 },
  azur: { f: 2.5, s: 0 },
  niecka: { f: 1.5, s: 6 },
};
const USZCZELNIONE = { f: 0.05, s: 0 };

interface El {
  dach: boolean;
  ogrod: boolean;
  drzewa: boolean;
  laka: boolean;
  azur: boolean;
  niecka: boolean;
}
const NIC: El = { dach: false, ogrod: false, drzewa: false, laka: false, azur: false, niecka: false };

interface Bilans {
  opad: number;
  splyw: number; // do kanalizacji + podtopienie
  wsiaka: number;
  zostaje: number;
  powodz: number;
  doKanalu: number;
  dachZatrzymal: number;
  inf: number[]; // wsiąknięte w każdym fragmencie
  sklad: number[]; // zatrzymane w zagłębieniu fragmentu
  odplyw: number[]; // co płynie dalej z fragmentu
}

function bilans(el: El, deszcz: number): Bilans {
  const P = OPAD[clamp(Math.round(deszcz), 0, 4)] ?? 0;
  const opad = P * 6;
  const dachZatrzymal = el.dach ? Math.min(0.5 * P, 2.5) : 0;
  let woda = P - dachZatrzymal; // z rynny na pierwszy fragment
  let wsiaka = 0;
  let zostaje = dachZatrzymal;
  const inf: number[] = [];
  const sklad: number[] = [];
  const odplyw: number[] = [];
  for (const s of SLOTS) {
    const cap = el[s] ? CAP[s] : USZCZELNIONE;
    let wlasny = P;
    if (s === "drzewa" && el.drzewa) {
      const liscie = Math.min(0.25 * P, 0.8); // część kropli zostaje na liściach i wyparuje
      zostaje += liscie;
      wlasny -= liscie;
    }
    const dop = woda + wlasny;
    const i = Math.min(dop, cap.f);
    const z = Math.min(dop - i, cap.s);
    inf.push(i);
    sklad.push(z);
    wsiaka += i;
    zostaje += z;
    woda = dop - i - z;
    odplyw.push(woda);
  }
  const powodz = Math.max(0, woda - KANAL);
  return { opad, splyw: woda, wsiaka, zostaje, powodz, doKanalu: Math.min(woda, KANAL), dachZatrzymal, inf, sklad, odplyw };
}

function ryzyko(b: Bilans): { tekst: string; kolor: string } {
  const r = b.powodz / KANAL;
  if (b.powodz <= 1e-6) return { tekst: "brak", kolor: B.text };
  if (r <= 0.25) return { tekst: "małe", kolor: B.text };
  if (r <= 0.6) return { tekst: "średnie", kolor: B.sun };
  if (r <= 1.2) return { tekst: "duże", kolor: B.pink };
  return { tekst: "bardzo duże", kolor: B.pink };
}

/* ───────────────────────── upał (jakościowo) ───────────────────────── */

/** nagrzanie nawierzchni 0 (chłodno) … 3 (najgoręcej) */
function nagrzanie(el: El): number[] {
  return [
    el.dach ? 1 : 3,
    el.ogrod ? 1 : 3,
    el.drzewa ? 0 : 3,
    el.laka ? 1 : 3,
    el.azur ? 2 : 3,
    el.niecka ? 1 : 3,
  ];
}
const CHLODNO = "#6f9fc8";
const GORACO = "#ee8a6a";
const kolorCiepla = (lvl: number) => mix(CHLODNO, GORACO, lvl / 3);

function wyspa(lv: number[]): { tekst: string; kolor: string } {
  const h = lv.reduce((a, b) => a + b, 0) / (lv.length * 3);
  if (h > 0.8) return { tekst: "silna", kolor: B.pink };
  if (h > 0.5) return { tekst: "umiarkowana", kolor: B.sun };
  return { tekst: "słaba", kolor: B.text };
}

/* ───────────────────────── rysunek ───────────────────────── */

const W = 600;
const HEAD = 72;
const PH = 250; // wysokość jednej działki
const GAP = 6;
const VH = HEAD + 2 * PH + GAP + 30;
const G = 168; // poziom gruntu w działce (od jej góry)
const SOIL = 44;
const X0 = 106; // pierwszy fragment za budynkiem
const SW = 88; // szerokość fragmentu
const SX = (i: number) => X0 + i * SW;
const STUD = 566; // środek studzienki

const C = {
  splyw: B.cyan,
  wsiaka: "#b48c5c",
  zostaje: B.violet,
  kostka: "#77748a",
  asfalt: "#57556a",
  gleba: "#33293a",
  glebaBrzeg: "#4a3d4f",
  zielen: B.mint,
  budynek: "#4b4a63",
  okno: "#2c2b40",
  chmura: "#5d5b72",
};

/** krople: te same pozycje nad oboma działkami („ta sama ulewa”) */
const KROPLE = (() => {
  const r = seeded(29);
  return Array.from({ length: 56 }, () => ({ x: 8 + r() * (W - 16), f: r(), v: 0.8 + 0.4 * r() }));
})();
const LICZBA_KROPEL = [0, 12, 22, 38, 56];

function Krople({ deszcz, t, ruch }: { deszcz: number; t: number; ruch: boolean }) {
  const n = LICZBA_KROPEL[clamp(Math.round(deszcz), 0, 4)] ?? 0;
  const top = 62;
  const H = G - top - 4;
  const dl = 8 + deszcz * 2.5;
  return (
    <g stroke={C.splyw} strokeWidth={2} strokeLinecap="round" opacity={0.7} pointerEvents="none">
      {KROPLE.slice(0, n).map((k, i) => {
        const y = top + ((k.f * H + (ruch ? t * 260 * k.v : 0)) % H);
        return <line key={i} x1={k.x} y1={y} x2={k.x - 3} y2={y + dl} />;
      })}
    </g>
  );
}

function Chmura({ deszcz }: { deszcz: number }) {
  const ciemna = mix("#8a889e", "#3f3d52", (deszcz - 1) / 3);
  return (
    <g fill={ciemna} pointerEvents="none">
      {[60, 150, 250, 350, 450, 545].map((x, i) => (
        <ellipse key={x} cx={x} cy={i % 2 ? 52 : 48} rx={62} ry={i % 2 ? 9 : 11} />
      ))}
    </g>
  );
}

function Slonce() {
  return (
    <g pointerEvents="none">
      <circle cx={548} cy={52} r={17} fill={B.sun} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={548 + Math.cos(a) * 24}
            y1={52 + Math.sin(a) * 24}
            x2={548 + Math.cos(a) * 32}
            y2={52 + Math.sin(a) * 32}
            stroke={B.sun}
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

/** strzałka spływu po powierzchni (w prawo, ku studzience) */
function Strzalka({ x, y, s }: { x: number; y: number; s: number }) {
  const w = 14 + 16 * s;
  return (
    <path
      d={`M ${x - w / 2} ${y} L ${x + w / 2 - 6} ${y} M ${x + w / 2 - 12} ${y - 6} L ${x + w / 2} ${y} L ${x + w / 2 - 12} ${y + 6}`}
      stroke={C.splyw}
      strokeWidth={2 + 2.5 * s}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  );
}

/** fala upału nad nagrzaną nawierzchnią */
function Fala({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M ${x} ${y} q 5 -7 0 -14 q -5 -7 0 -14`}
      stroke={GORACO}
      strokeWidth={2}
      fill="none"
      opacity={0.75}
      strokeLinecap="round"
    />
  );
}

/** para wodna z liści (transpiracja) – w górę */
function Para({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M ${x} ${y} q -5 -6 0 -12 q 5 -6 0 -12 M ${x - 5} ${y - 19} L ${x} ${y - 25} L ${x + 5} ${y - 19}`}
      stroke={B.cyan}
      strokeWidth={2}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Auto({ x }: { x: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M ${x - 30} ${G - 9} L ${x - 30} ${G - 20} Q ${x - 22} ${G - 34} ${x - 4} ${G - 34} L ${x + 12} ${G - 34} Q ${x + 24} ${G - 33} ${x + 30} ${G - 20} L ${x + 30} ${G - 9} Z`} fill="#8b86a8" />
      <rect x={x - 16} y={G - 31} width={24} height={9} rx={3} fill="#2c2b40" />
      <circle cx={x - 18} cy={G - 8} r={6} fill="#22212f" />
      <circle cx={x + 18} cy={G - 8} r={6} fill="#22212f" />
    </g>
  );
}

interface PanelProps {
  y0: number;
  wariant: "A" | "B";
  el: El;
  tryb: "ulewa" | "upal";
  deszcz: number;
  p: number;
  t: number;
  ruch: boolean;
  tytul: string;
}

function Dzialka({ y0, wariant, el, tryb, deszcz, p, t, ruch, tytul }: PanelProps) {
  const A = wariant === "A";
  const b = bilans(el, deszcz);
  const ulewa = tryb === "ulewa";
  const lv = nagrzanie(el);
  const maxF = 4;

  // ── nawierzchnie fragmentów ──
  const fragment = (s: Slot, i: number) => {
    const x = SX(i);
    const on = el[s];
    const id = A ? null : s === "ogrod" ? "ogrod-deszczowy" : s === "laka" ? "laka-kwietna" : s === "azur" ? "nawierzchnia-azurowa" : s;
    let rys: ReactNode;
    if (!on) {
      const asf = s === "azur";
      rys = (
        <g>
          <rect x={x} y={G - 6} width={SW} height={6} fill={asf ? C.asfalt : C.kostka} />
          {!asf &&
            [0, 1, 2, 3].map((k) => <line key={k} x1={x + 11 + k * 22} y1={G - 6} x2={x + 11 + k * 22} y2={G} stroke="#5b596c" strokeWidth={1.5} />)}
          {asf && <Auto x={x + SW / 2} />}
        </g>
      );
    } else if (s === "ogrod") {
      const fill = b.sklad[i]! / CAP.ogrod.s;
      rys = (
        <g>
          <path d={`M ${x} ${G - 2} Q ${x + SW / 2} ${G + 26} ${x + SW} ${G - 2} Z`} fill="#5a4a4a" />
          {ulewa && fill > 0.01 && (
            <path
              d={`M ${x + SW / 2 - 34 * Math.sqrt(fill * p)} ${G + 12 - 14 * fill * p} L ${x + SW / 2 + 34 * Math.sqrt(fill * p)} ${G + 12 - 14 * fill * p} Q ${x + SW / 2} ${G + 26} ${x + SW / 2 - 34 * Math.sqrt(fill * p)} ${G + 12 - 14 * fill * p} Z`}
              fill={C.splyw}
              opacity={0.6}
            />
          )}
          {[16, 32, 56, 72].map((dx, k) => (
            <path key={dx} d={`M ${x + dx} ${G + (k === 0 || k === 3 ? 2 : 8)} l ${k % 2 ? 4 : -4} -30 M ${x + dx} ${G + (k === 0 || k === 3 ? 2 : 8)} l ${k % 2 ? -3 : 5} -24`} stroke={C.zielen} strokeWidth={3} strokeLinecap="round" fill="none" />
          ))}
          {[16, 56].map((dx) => (
            <circle key={dx} cx={x + dx - 3} cy={G - 26} r={4} fill={B.violet} />
          ))}
        </g>
      );
    } else if (s === "drzewa") {
      const cx = x + SW / 2;
      rys = (
        <g>
          <rect x={x} y={G - 4} width={SW} height={4} fill="#4f6b4a" />
          <rect x={cx - 5} y={G - 56} width={10} height={56} fill="#6b5240" />
          <circle cx={cx} cy={G - 74} r={36} fill={C.zielen} opacity={0.85} />
          <circle cx={cx - 18} cy={G - 62} r={20} fill={C.zielen} opacity={0.85} />
          <circle cx={cx + 20} cy={G - 60} r={20} fill={C.zielen} opacity={0.85} />
          <path d={`M ${cx} ${G} l -22 26 M ${cx} ${G} l 20 30 M ${cx} ${G} l 0 34 M ${cx - 10} ${G + 13} l -14 6`} stroke="#8a6a52" strokeWidth={2.5} strokeLinecap="round" fill="none" />
        </g>
      );
    } else if (s === "laka") {
      rys = (
        <g>
          <rect x={x} y={G - 4} width={SW} height={4} fill="#4f6b4a" />
          {Array.from({ length: 9 }, (_, k) => {
            const gx = x + 6 + k * 9.5;
            const h = 22 + ((k * 7) % 3) * 6;
            return (
              <g key={k}>
                <path d={`M ${gx} ${G - 2} q ${k % 2 ? 4 : -4} ${-h / 2} ${k % 2 ? 2 : -2} ${-h}`} stroke={C.zielen} strokeWidth={2.5} fill="none" strokeLinecap="round" />
                {k % 3 === 1 && <circle cx={gx + (k % 2 ? 2 : -2)} cy={G - 2 - h} r={3.5} fill={k % 2 ? "#e9e4f5" : B.violet} />}
                <path d={`M ${gx} ${G} l ${k % 2 ? 2 : -2} ${24 + (k % 3) * 5}`} stroke="#8a6a52" strokeWidth={1.6} fill="none" />
              </g>
            );
          })}
        </g>
      );
    } else if (s === "azur") {
      rys = (
        <g>
          <rect x={x} y={G - 6} width={SW} height={6} fill={C.kostka} />
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <rect key={k} x={x + 3 + k * 12.2} y={G - 5} width={7} height={4} fill={C.zielen} />
          ))}
          <Auto x={x + SW / 2} />
        </g>
      );
    } else {
      // niecka retencyjna – szerokie, płytkie trawiaste obniżenie
      const fill = b.sklad[i]! / CAP.niecka.s;
      const d = 22;
      const lvl = fill * p;
      const hw = (SW / 2 - 2) * Math.sqrt(clamp(lvl, 0, 1));
      const yw = G + d - d * clamp(lvl, 0, 1) * 0.95;
      rys = (
        <g>
          <path d={`M ${x} ${G} Q ${x + SW / 2} ${G + 2 * d} ${x + SW} ${G} Z`} fill={C.gleba} />
          <path d={`M ${x} ${G} Q ${x + SW / 2} ${G + 2 * d} ${x + SW} ${G}`} stroke="#4f6b4a" strokeWidth={4} fill="none" />
          {ulewa && lvl > 0.01 && (
            <path d={`M ${x + SW / 2 - hw} ${yw} L ${x + SW / 2 + hw} ${yw} Q ${x + SW / 2} ${G + d + 2} ${x + SW / 2 - hw} ${yw} Z`} fill={C.splyw} opacity={0.6} />
          )}
        </g>
      );
    }
    return id ? (
      <SvgPart key={s} id={id} anchor={[x + SW / 2, s === "drzewa" ? G - 74 : s === "ogrod" || s === "niecka" ? G + 8 : G - 28]}>
        {rys}
      </SvgPart>
    ) : (
      <g key={s}>{rys}</g>
    );
  };

  // ── gleba (wsiąkanie) ──
  const gleba = (
    <g>
      <rect x={0} y={G} width={W} height={SOIL} fill={C.gleba} />
      <line x1={0} y1={G + SOIL} x2={W} y2={G + SOIL} stroke={C.glebaBrzeg} strokeWidth={1} />
      {ulewa &&
        SLOTS.map((s, i) => {
          const w = clamp(b.inf[i]! / maxF, 0, 1) * p;
          if (w < 0.02) return null;
          const x = SX(i);
          return (
            <g key={s}>
              <rect x={x} y={G} width={SW} height={SOIL} fill={C.splyw} opacity={0.08 + 0.32 * w} />
              {w > 0.15 &&
                [0.3, 0.7].map((fx) => (
                  <path
                    key={fx}
                    d={`M ${x + SW * fx} ${G + 6} l 0 ${10 + 16 * w} m -5 -6 l 5 6 l 5 -6`}
                    stroke={C.splyw}
                    strokeWidth={2}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
            </g>
          );
        })}
    </g>
  );

  // ── budynek z rynną ──
  const dach = el.dach && !A;
  const budynek = (
    <g>
      <rect x={14} y={96} width={86} height={G - 96} fill={C.budynek} />
      {[0, 1].map((r) =>
        [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={24 + c * 26} y={108 + r * 26} width={16} height={16} rx={2} fill={C.okno} />),
      )}
      <rect x={10} y={90} width={94} height={6} fill={tryb === "upal" ? kolorCiepla(lv[0]!) : "#3c3b52"} />
      <path d={`M 104 93 L 108 93 L 108 ${G - 8} L 114 ${G - 4}`} stroke="#9a98b0" strokeWidth={4} fill="none" strokeLinejoin="round" />
    </g>
  );
  const zielonyDach = dach ? (
    <SvgPart id="zielony-dach" anchor={[57, 80]}>
      <rect x={10} y={82} width={94} height={9} rx={2} fill="#4f6b4a" />
      {Array.from({ length: 10 }, (_, k) => (
        <circle key={k} cx={15 + k * 9.3} cy={82} r={4.2} fill={C.zielen} />
      ))}
    </SvgPart>
  ) : null;

  // ── studzienka i kanalizacja ──
  const pelna = clamp(b.doKanalu / KANAL, 0, 1) * (ulewa ? p : 0);
  const studzienka = (
    <g>
      <rect x={X0 + 5 * SW} y={G - 6} width={W - X0 - 5 * SW} height={6} fill={C.kostka} />
      <rect x={STUD - 14} y={G - 4} width={28} height={5} fill="#2a2938" stroke="#9a98b0" strokeWidth={1.5} />
      <rect x={STUD - 8} y={G + 1} width={16} height={22} fill="#2a2938" stroke="#6d6b84" strokeWidth={1.5} />
      <rect x={STUD - 8} y={G + 23} width={W - STUD + 8} height={12} fill="#2a2938" stroke="#6d6b84" strokeWidth={1.5} />
      {pelna > 0 && <rect x={STUD - 6} y={G + 35 - 10 * pelna} width={W - STUD + 6} height={10 * pelna} fill={C.splyw} opacity={0.75} />}
    </g>
  );

  // ── podtopienie przy studzience ──
  const pv = b.powodz * (ulewa ? p : 0);
  const glebokosc = pv > 0 ? Math.min(24, 5 + pv * 0.9) : 0;
  const szer = pv > 0 ? Math.min(W - X0, 70 + pv * 18) : 0;
  const podtopienie =
    pv > 0 ? (
      <g>
        <rect x={W - szer} y={G - 6 - glebokosc} width={szer} height={glebokosc} fill={C.splyw} opacity={0.5} />
        <line x1={W - szer} y1={G - 6 - glebokosc} x2={W} y2={G - 6 - glebokosc} stroke={C.splyw} strokeWidth={2} />
        <path d={`M ${STUD - 10} ${G - 8 - glebokosc} q 10 -18 20 0`} stroke={C.splyw} strokeWidth={2.5} fill="none" />
      </g>
    ) : null;

  // ── strzałki spływu ──
  const strzalki = ulewa
    ? SLOTS.map((s, i) => {
        const o = b.odplyw[i]!;
        if (o < 0.3) return null;
        return <Strzalka key={s} x={SX(i) + SW / 2} y={G - (el[s] && !A && s === "drzewa" ? 12 : s === "azur" && !el.azur ? 44 : 14)} s={clamp(o / 24, 0, 1)} />;
      })
    : null;

  // ── upał: fale nad nagrzanymi, para nad roślinami, cień drzewa ──
  const upal =
    tryb === "upal" ? (
      <g pointerEvents="none">
        {SLOTS.map((s, i) => {
          const l = lv[i + 1]!;
          const x = SX(i);
          return <rect key={s} x={x} y={G - 3} width={SW} height={5} fill={kolorCiepla(l)} />;
        })}
        {SLOTS.map((s, i) => (lv[i + 1]! >= 3 ? <Fala key={s} x={SX(i) + (s === "azur" ? 14 : SW / 2)} y={G - (s === "azur" ? 38 : 10)} /> : null))}
        {lv[0]! >= 3 && <Fala x={57} y={84} />}
        {el.drzewa && !A && <ellipse cx={SX(1) + SW / 2} cy={G - 2} rx={44} ry={5} fill="#000" opacity={0.25} />}
      </g>
    ) : null;
  const para =
    tryb === "upal" && !A && (el.drzewa || el.laka || el.ogrod) ? (
      <SvgPart id="transpiracja" anchor={[SX(1) + SW / 2 - 48, G - 108]}>
        {el.drzewa && [-46, 40].map((dx) => <Para key={dx} x={SX(1) + SW / 2 + dx} y={G - 66} />)}
        {el.laka && [24, 60].map((dx) => <Para key={dx} x={SX(2) + dx} y={G - 32} />)}
        {el.ogrod && <Para x={SX(0) + 44} y={G - 34} />}
        <rect x={SX(1) - 8} y={G - 94} width={16} height={30} fill="transparent" />
      </SvgPart>
    ) : null;

  // etykieta temperatury (liczby z lekcji)
  const goraceB = SLOTS.map((s, i) => (lv[i + 1]! >= 3 ? i : -1)).filter((i) => i >= 0);
  const gdzieGorace = A ? 2 : [4, 3, 2, 0, 1].find((i) => goraceB.includes(i));
  const metka = (x: number, y: number, tekst: string, kolor: string) => {
    const w = tekst.length * 10.6 + 20;
    const xx = clamp(x - w / 2, 4, W - 4 - w);
    return (
      <g pointerEvents="none">
        <rect x={xx} y={y - 20} width={w} height={28} rx={8} fill="#141327" stroke={kolor} strokeWidth={1.5} opacity={0.95} />
        <text x={xx + w / 2} y={y} textAnchor="middle" fontSize={19} fontWeight={700} fill={kolor} fontFamily={FONT}>
          {tekst}
        </text>
      </g>
    );
  };

  return (
    <g transform={`translate(0 ${y0})`}>
      <rect x={0} y={0} width={W} height={PH} rx={12} fill={B.panel} />
      <Napis x={14} y={26} size={22} weight={700} color={B.text}>
        {tytul}
      </Napis>
      {ulewa ? (
        A ? (
          <SvgPart id="deszcz" anchor={[300, 40]}>
            <Chmura deszcz={deszcz} />
            <Krople deszcz={deszcz} t={t} ruch={ruch} />
          </SvgPart>
        ) : (
          <g>
            <Chmura deszcz={deszcz} />
            <Krople deszcz={deszcz} t={t} ruch={ruch} />
          </g>
        )
      ) : A ? (
        <SvgPart id="slonce" anchor={[548, 52]}>
          <Slonce />
        </SvgPart>
      ) : (
        <Slonce />
      )}
      {A ? (
        gleba
      ) : (
        <SvgPart id="wsiakanie" anchor={[SX(2) + SW / 2, G + 30]}>
          {gleba}
        </SvgPart>
      )}
      {budynek}
      {zielonyDach}
      {A ? (
        <SvgPart id="plac" anchor={[SX(1) + SW / 2, G - 18]}>
          {SLOTS.map((s, i) => fragment(s, i))}
        </SvgPart>
      ) : (
        SLOTS.map((s, i) => fragment(s, i))
      )}
      {upal}
      {para}
      {A ? (
        <SvgPart id="kanalizacja" anchor={[STUD, G + 30]}>
          {studzienka}
        </SvgPart>
      ) : (
        studzienka
      )}
      {A ? (
        <SvgPart id="podtopienie" anchor={[W - 40, G - 40]}>
          {podtopienie}
          <rect x={W - 80} y={G - 60} width={80} height={60} fill="transparent" />
        </SvgPart>
      ) : (
        podtopienie
      )}
      {A ? (
        <SvgPart id="splyw" anchor={[SX(3) + SW / 2, G - 62]}>
          {strzalki}
        </SvgPart>
      ) : (
        strzalki
      )}
      {tryb === "upal" && gdzieGorace !== undefined && metka(SX(gdzieGorace) + SW / 2, G - 46, "do 50–60 °C", GORACO)}
      {tryb === "upal" && !A && el.drzewa && metka(404, G - 76, "o 15–20 °C chłodniej", CHLODNO)}
    </g>
  );
}

/** pasek pod działką: bilans wody (ulewa) albo nagrzanie kolejnych fragmentów (upał) */
function Pasek({ y0, el, tryb, deszcz, p }: { y0: number; el: El; tryb: "ulewa" | "upal"; deszcz: number; p: number }) {
  const b = bilans(el, deszcz);
  const lv = nagrzanie(el);
  const r = ryzyko(b);
  const wy = wyspa(lv);
  const BX = 12;
  const BW = 300;
  const by = y0 + G + SOIL + 10;
  if (tryb === "ulewa") {
    const tot = Math.max(1e-6, b.opad);
    const segs = [
      { v: b.splyw, c: C.splyw },
      { v: b.wsiaka, c: C.wsiaka },
      { v: b.zostaje, c: C.zostaje },
    ];
    let x = BX;
    return (
      <g>
        <rect x={BX} y={by} width={BW} height={24} rx={6} fill={B.panel} stroke={B.line} />
        {segs.map((s, i) => {
          const w = (s.v / tot) * BW * p;
          const seg = w > 0.5 ? <rect key={i} x={x} y={by} width={w} height={24} fill={s.c} opacity={0.85} /> : null;
          x += w;
          return seg;
        })}
        <Napis x={W - 12} y={by + 19} anchor="end" size={20} color={B.muted}>
          podtopienie:{" "}
          <tspan fill={r.kolor} fontWeight={700}>
            {r.tekst}
          </tspan>
        </Napis>
      </g>
    );
  }
  return (
    <g>
      {lv.map((l, i) => {
        const w = BW / 6;
        return <rect key={i} x={BX + i * w} y={by} width={w - 2} height={24} rx={4} fill={kolorCiepla(l)} opacity={0.9} />;
      })}
      <Napis x={W - 12} y={by + 19} anchor="end" size={20} color={B.muted}>
        wyspa ciepła:{" "}
        <tspan fill={wy.kolor} fontWeight={700}>
          {wy.tekst}
        </tspan>
      </Napis>
    </g>
  );
}

export default function BlekitnoZieloneMiasto() {
  const scene = useScene();
  const tryb = useSceneValue<string>("tryb", "ulewa") === "upal" ? "upal" : "ulewa";
  const deszcz = clamp(Math.round(Number(useSceneValue<number>("deszcz", 3)) || 3), 1, 4);
  const el: El = {
    dach: !!useSceneValue<boolean>("dach", true),
    ogrod: !!useSceneValue<boolean>("ogrod", true),
    drzewa: !!useSceneValue<boolean>("drzewa", true),
    laka: !!useSceneValue<boolean>("laka", true),
    azur: !!useSceneValue<boolean>("azur", true),
    niecka: !!useSceneValue<boolean>("niecka", true),
  };
  const tytulA = String(useSceneValue<string>("tytulA", "Plac zabetonowany"));
  const tytulB = String(useSceneValue<string>("tytulB", "Ta sama działka z zielenią i retencją"));
  const sig = Object.values(el).map((v) => (v ? 1 : 0)).join("");
  const anim = scene.motion > 0;
  const DUR = 6;
  const play = usePlay(`${tryb}|${deszcz}|${sig}|${scene.step}`, DUR, anim);
  const p = play.faza === "idle" || play.faza === "done" ? 1 : clamp(play.t / DUR, 0, 1);
  const ruch = play.faza === "run";
  const ulewa = tryb === "ulewa";

  const yA = HEAD;
  const yB = HEAD + PH + GAP;
  const opis = ulewa
    ? `Przekrój dwóch działek podczas opadu: ${NAZWA_DESZCZU[deszcz]}. U góry wszystko zabetonowane, u dołu ta sama działka z zielenią. Podtopienie u góry: ${ryzyko(bilans(NIC, deszcz)).tekst}, u dołu: ${ryzyko(bilans(el, deszcz)).tekst}.`
    : `Przekrój dwóch działek w upał. Wyspa ciepła u góry: ${wyspa(nagrzanie(NIC)).tekst}, u dołu: ${wyspa(nagrzanie(el)).tekst}.`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${VH}`} role="img" aria-label={opis}>
      {ulewa ? (
        <>
          <Guzik x={12} y={4} w={226} h={62} label={napisGuzika(play.faza, "Puść ulewę", "Jeszcze raz")} onClick={play.toggle} />
          <Napis x={W - 12} y={30} anchor="end" size={22} color={B.text} weight={700}>
            {NAZWA_DESZCZU[deszcz]}
          </Napis>
          <Napis x={W - 12} y={58} anchor="end" size={20} color={B.muted}>
            taki sam opad u góry i u dołu
          </Napis>
        </>
      ) : (
        <>
          <Napis x={14} y={30} size={22} color={B.text} weight={700}>
            Upał: powietrze 33 °C
          </Napis>
          <Napis x={14} y={58} size={20} color={B.muted}>
            kolor nawierzchni = jak mocno się nagrzewa
          </Napis>
        </>
      )}
      <Dzialka y0={yA} wariant="A" el={NIC} tryb={tryb} deszcz={deszcz} p={p} t={play.t} ruch={ruch} tytul={tytulA} />
      <Dzialka y0={yB} wariant="B" el={el} tryb={tryb} deszcz={deszcz} p={p} t={play.t} ruch={ruch} tytul={tytulB} />
      <SvgPart id="bilans" anchor={[W - 30, VH - 15]}>
        <Pasek y0={yA} el={NIC} tryb={tryb} deszcz={deszcz} p={p} />
        <Pasek y0={yB} el={el} tryb={tryb} deszcz={deszcz} p={p} />
        {ulewa ? (
          <g>
            {[
              { c: C.splyw, t: "spływa", x: 14 },
              { c: C.wsiaka, t: "wsiąka", x: 150 },
              { c: C.zostaje, t: "zostaje na miejscu", x: 286 },
            ].map((l) => (
              <g key={l.t}>
                <rect x={l.x} y={VH - 24} width={18} height={18} rx={4} fill={l.c} opacity={0.85} />
                <Napis x={l.x + 26} y={VH - 9} size={20} color={B.muted}>
                  {l.t}
                </Napis>
              </g>
            ))}
          </g>
        ) : (
          <g>
            <rect x={14} y={VH - 24} width={18} height={18} rx={4} fill={kolorCiepla(0)} />
            <Napis x={40} y={VH - 9} size={20} color={B.muted}>
              chłodniej
            </Napis>
            <rect x={150} y={VH - 24} width={18} height={18} rx={4} fill={kolorCiepla(3)} />
            <Napis x={176} y={VH - 9} size={20} color={B.muted}>
              goręcej (jakościowo)
            </Napis>
          </g>
        )}
        <rect x={0} y={VH - 30} width={W} height={30} fill="transparent" />
      </SvgPart>
    </SvgStage>
  );
}
