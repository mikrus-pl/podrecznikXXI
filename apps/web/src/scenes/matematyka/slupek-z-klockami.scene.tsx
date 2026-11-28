/**
 * Dodawanie i odejmowanie pisemne z klockami dziesiątkowymi (SVG).
 *
 * U góry mata z klockami w kolumnach rzędów (kostka = 1, słupek = 10, płytka = 100, sześcian = 1000; kolory rzędów
 * klasy IV), pod nią – w TYCH SAMYCH kolumnach – słupek pisemny. Każde zdarzenie na macie zapisuje się w słupku:
 *   dodawanie:   kolumna po kolumnie od jedności; gdy klocków jest 10 lub więcej, dziesięć łączy się w jeden klocek
 *                wyższego rzędu i leci do kolumny po lewej (mała cyferka nad słupkiem), reszta spada pod kreskę;
 *   odejmowanie: gdy klocków brakuje, jeden klocek z wyższego rzędu rozmienia się na 10 mniejszych (także sztafetą
 *                przez zera: 1 tysiąc → 10 setek → 9 + 10 dziesiątek → 9 + 10 jedności), potem zabieramy odjemnik.
 *
 * Elementy (id → YAML `parts`): klocki, slupek, kolumna, wymiana, wynik.
 * Stan (`params` / `state` / `controls`):
 *   zadanie    – "3687+2548" albo "3002-1457" (dwie liczby do 4 cyfr; znak wybiera działanie),
 *   krok       – ile zdarzeń już wykonano (dodawanie: kolumny; odejmowanie: kolejne rozmienienia i odejmowania),
 *   wyrownanie – "prawo" | "lewo": pułapka z dodawania liczb o różnej liczbie cyfr (klocki drugiej liczby lądują
 *                w złych kolumnach; liczenie jest wtedy zablokowane).
 * Kliknięcie podświetlonej kolumny albo przycisku pod słupkiem wykonuje następne zdarzenie (przestawia suwak `krok`).
 */
import { useEffect, useMemo, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { RZAD, cyfry, ease, lerp, odmiana, seg, useKrok, usePlynnie } from "./slupek-z-klockami-wspolne";

const H = 440;
const C = 6; // bok małej kostki
const BIG = 10 * C;
const ROW = 72; // wysokość jednego rzędu maty (dodawanie: składnik, składnik, suma)
const TOP = 30;
const MAT_H = 3 * ROW;
const GL = 30;
const GR = 34;
const CUBE_S = 52;
const CUBE_D = BIG - CUBE_S;

const Y_MALE = TOP + MAT_H + 22; // małe cyferki nad słupkiem
const Y_A = Y_MALE + 26;
const Y_B = Y_A + 28;
const Y_KRESKA = Y_B + 8;
const Y_W = Y_KRESKA + 26;

type Formy = readonly [string, string, string];
const KLOCEK: Formy[] = [
  ["kostka", "kostki", "kostek"],
  ["słupek", "słupki", "słupków"],
  ["płytka", "płytki", "płytek"],
  ["sześcian", "sześciany", "sześcianów"],
];
const KLOCEK_BIERNIK = ["kostkę", "słupek", "płytkę", "sześcian"];
const RZAD_FORMY: Formy[] = [
  ["jedność", "jedności", "jedności"],
  ["dziesiątka", "dziesiątki", "dziesiątek"],
  ["setka", "setki", "setek"],
  ["tysiąc", "tysiące", "tysięcy"],
  ["dziesiątka tysięcy", "dziesiątki tysięcy", "dziesiątek tysięcy"],
];
const RZAD_BIERNIK = ["jedność", "dziesiątkę", "setkę", "tysiąc", "dziesiątkę tysięcy"];
const wielka = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const nazwa = (i: number) => RZAD[Math.min(i, RZAD.length - 1)]!.nazwa;

/* ───────────────────────── model rachunku ───────────────────────── */

interface Dodawanie {
  op: "+";
  a: number;
  b: number;
  wynik: number;
  n: number;
  la: number;
  lb: number;
  da: number[];
  db: number[];
  cin: number[];
  suma: number[];
  cyfra: number[];
}

interface Zdarzenie {
  typ: "x" | "s"; // x – rozmień 1 z rzędu k na 10 w rzędzie k − 1; s – odejmij w rzędzie k
  k: number;
}
interface KlocekOdj {
  key: string;
  rzad: number;
  slot: number;
  /** numer zdarzenia, w którym klocek powstał z rozmienienia (−1 = był od początku) i który z dziesięciu */
  ur: number;
  dziecko: number;
  /** numer zdarzenia, w którym klocek znika: rozmieniony ("x") albo zabrany ("s") */
  koniec: number;
  jak: "x" | "s" | null;
  kolejnosc: number;
}
interface Odejmowanie {
  op: "−";
  a: number;
  b: number;
  wynik: number;
  n: number;
  la: number;
  lb: number;
  da: number[];
  db: number[];
  cyfra: number[];
  zdarzenia: Zdarzenie[];
  klocki: KlocekOdj[];
  miejsca: number[];
  /** stan posiadania po każdym zdarzeniu: stan[0] – na początku */
  stan: number[][];
}
type Model = Dodawanie | Odejmowanie;

function buduj(zadanie: string): Model {
  const m = /^\s*(\d{1,4})\s*([+\-−–])\s*(\d{1,4})\s*$/.exec(zadanie);
  let a = m ? Number(m[1]) : 3687;
  let b = m ? Number(m[3]) : 2548;
  const plus = !m || m[2] === "+";
  if (plus) {
    const wynik = a + b;
    const n = Math.max(String(a).length, String(b).length, String(wynik).length);
    const pad = (x: number) => {
      const c = cyfry(x);
      while (c.length < n) c.push(0);
      return c;
    };
    const da = pad(a);
    const db = pad(b);
    const cin = [0];
    const suma: number[] = [];
    const cyfra: number[] = [];
    for (let i = 0; i < n; i++) {
      suma[i] = da[i]! + db[i]! + cin[i]!;
      cyfra[i] = suma[i]! % 10;
      cin[i + 1] = Math.floor(suma[i]! / 10);
    }
    return { op: "+", a, b, wynik, n, la: String(a).length, lb: String(b).length, da, db, cin, suma, cyfra };
  }
  if (b > a) [a, b] = [b, a];
  const n = String(a).length;
  const pad = (x: number) => {
    const c = cyfry(x);
    while (c.length < n) c.push(0);
    return c;
  };
  const da = pad(a);
  const db = pad(b);
  const cur = da.slice();
  const zywe: KlocekOdj[][] = da.map((d, rzad) =>
    Array.from({ length: d }, (_, slot) => ({ key: `m${rzad}_${slot}`, rzad, slot, ur: -1, dziecko: 0, koniec: Infinity, jak: null, kolejnosc: 0 })),
  );
  const wszystkie: KlocekOdj[] = zywe.flat();
  const miejsca = da.slice();
  const wolne: number[][] = da.map(() => []); // miejsca po klockach oddanych do rozmienienia – zajmą je nowe klocki
  const zdarzenia: Zdarzenie[] = [];
  const stan: number[][] = [cur.slice()];
  for (let i = 0; i < n; i++) {
    if (cur[i]! < db[i]!) {
      let j = i + 1;
      while (j < n && cur[j] === 0) j++;
      for (let k = j; k > i; k--) {
        const e = zdarzenia.length;
        zdarzenia.push({ typ: "x", k });
        const rodzic = zywe[k]!.pop()!;
        rodzic.koniec = e;
        rodzic.jak = "x";
        wolne[k]!.push(rodzic.slot);
        for (let c = 0; c < 10; c++) {
          let miejsce = wolne[k - 1]!.shift();
          if (miejsce === undefined) {
            miejsce = miejsca[k - 1]!;
            miejsca[k - 1] = miejsca[k - 1]! + 1;
          }
          const bl: KlocekOdj = { key: `x${e}_${c}`, rzad: k - 1, slot: miejsce, ur: e, dziecko: c, koniec: Infinity, jak: null, kolejnosc: 0 };
          zywe[k - 1]!.push(bl);
          wszystkie.push(bl);
        }
        cur[k] = cur[k]! - 1;
        cur[k - 1] = cur[k - 1]! + 10;
        stan.push(cur.slice());
      }
    }
    const e = zdarzenia.length;
    zdarzenia.push({ typ: "s", k: i });
    for (let c = 0; c < db[i]!; c++) {
      const bl = zywe[i]!.pop()!;
      bl.koniec = e;
      bl.jak = "s";
      bl.kolejnosc = c;
    }
    cur[i] = cur[i]! - db[i]!;
    stan.push(cur.slice());
  }
  return { op: "−", a, b, wynik: a - b, n, la: String(a).length, lb: String(b).length, da, db, cyfra: cur.slice(), zdarzenia, klocki: wszystkie, miejsca, stan };
}

/* ───────────────────────── klocki: kształty i miejsca ───────────────────────── */

interface Klocek {
  key: string;
  rzad: number;
  x: number;
  y: number;
  o: number;
  ring?: boolean;
}
interface Strefa {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Lewy górny róg i-tego klocka w strefie, która mieści do `cap` klocków danego rzędu. */
function slot(rzad: number, idx: number, cap: number, z: Strefa): [number, number] {
  if (rzad === 0) {
    const per = 5;
    const pitch = C + 3;
    const rows = Math.max(1, Math.ceil(cap / per));
    const cols = Math.min(per, Math.max(cap, 1));
    const bw = cols * pitch - 3;
    const bh = rows * pitch - 3;
    return [z.x + (z.w - bw) / 2 + (idx % per) * pitch, z.y + (z.h - bh) / 2 + Math.floor(idx / per) * pitch];
  }
  const per = 10;
  const rows = Math.max(1, Math.ceil(cap / per));
  const inRow = Math.min(per, Math.max(cap, 1));
  const bw0 = rzad === 1 ? C : BIG;
  const maxPitch = rzad === 1 ? 10 : 22;
  const pitch = inRow > 1 ? Math.min(maxPitch, (z.w - 8 - bw0) / (inRow - 1)) : 0;
  const bw = bw0 + (inRow - 1) * pitch;
  const rowPitch = BIG + 8;
  const bh = (rows - 1) * rowPitch + BIG;
  // płytki i sześciany leżą w wachlarzu: każdy następny odrobinę wyżej, żeby było widać, ile ich jest
  const schodek = rzad >= 2 && inRow > 1 ? Math.min(1.6, 9 / (inRow - 1)) : 0;
  const k = idx % per;
  return [z.x + (z.w - bw) / 2 + k * pitch, z.y + (z.h - bh) / 2 + Math.floor(idx / per) * rowPitch + ((inRow - 1) / 2 - k) * schodek];
}

/** Gdzie w strefie staje klocek rzędu `rzad` w chwili łączenia/rozmieniania (lewy górny róg). */
function punktWymiany(rzad: number, z: Strefa, y: number): [number, number] {
  return rzad === 1 ? [z.x + 5, y] : [z.x + (z.w - BIG) / 2, y];
}
/** Miejsce j-tego z dziesięciu małych klocków (rzędu `rzad − 1`), gdy razem tworzą klocek rzędu `rzad` w punkcie (x, y). */
function wDuzym(rzad: number, j: number, x: number, y: number): [number, number] {
  if (rzad === 1) return [x, y + (9 - j) * C]; // kostki jedna na drugiej → słupek
  if (rzad === 2) return [x + j * C, y]; // słupki obok siebie → płytka
  return [x - 3.6 + j * 0.8, y + 3.6 - j * 0.8]; // płytki jedna za drugą → sześcian
}

const SIATKA_PLYTKI = (() => {
  let d = "";
  for (let k = 1; k < 10; k++) d += `M${k * C} 0V${BIG}M0 ${k * C}H${BIG}`;
  return d;
})();
const SIATKA_SLUPKA = (() => {
  let d = "";
  for (let k = 1; k < 10; k++) d += `M0 ${k * C}H${C}`;
  return d;
})();
const SIATKA_SZESCIANU = (() => {
  let d = "";
  const c = CUBE_S / 10;
  for (let k = 1; k < 10; k++) d += `M${(k * c).toFixed(1)} ${CUBE_D}V${BIG}M0 ${(CUBE_D + k * c).toFixed(1)}H${CUBE_S}`;
  return d;
})();
const OBWODKA = "rgba(10,9,26,0.82)";
const KRATKA = "rgba(10,9,26,0.24)";

function RysujKlocek({ k }: { k: Klocek }) {
  const kolor = RZAD[Math.min(k.rzad, 3)]!.kolor;
  const w = k.rzad === 0 ? C : k.rzad === 1 ? C : BIG;
  const h = k.rzad === 0 ? C : BIG;
  return (
    <g transform={`translate(${k.x.toFixed(2)} ${k.y.toFixed(2)})`} opacity={k.o} pointerEvents="none">
      {k.rzad === 0 && <rect width={C} height={C} rx={1.3} fill={kolor} stroke={OBWODKA} strokeWidth={0.7} />}
      {k.rzad === 1 && (
        <>
          <rect width={C} height={BIG} rx={1.3} fill={kolor} stroke={OBWODKA} strokeWidth={0.7} />
          <path d={SIATKA_SLUPKA} stroke={KRATKA} strokeWidth={0.6} />
        </>
      )}
      {k.rzad === 2 && (
        <>
          <rect width={BIG} height={BIG} rx={1.6} fill={kolor} stroke={OBWODKA} strokeWidth={1.2} />
          <path d={SIATKA_PLYTKI} stroke={KRATKA} strokeWidth={0.5} />
        </>
      )}
      {k.rzad >= 3 && (
        <>
          <polygon points={`0,${CUBE_D} ${CUBE_D},0 ${BIG},0 ${CUBE_S},${CUBE_D}`} fill={kolor} stroke={OBWODKA} strokeWidth={0.9} />
          <polygon points={`0,${CUBE_D} ${CUBE_D},0 ${BIG},0 ${CUBE_S},${CUBE_D}`} fill="#fff" opacity={0.22} />
          <polygon points={`${CUBE_S},${CUBE_D} ${BIG},0 ${BIG},${CUBE_S} ${CUBE_S},${BIG}`} fill={kolor} stroke={OBWODKA} strokeWidth={0.9} />
          <polygon points={`${CUBE_S},${CUBE_D} ${BIG},0 ${BIG},${CUBE_S} ${CUBE_S},${BIG}`} fill="#0a091a" opacity={0.28} />
          <rect y={CUBE_D} width={CUBE_S} height={CUBE_S} rx={1.4} fill={kolor} stroke={OBWODKA} strokeWidth={1.2} />
          <path d={SIATKA_SZESCIANU} stroke={KRATKA} strokeWidth={0.5} />
        </>
      )}
      {k.ring && <rect x={-2.5} y={-2.5} width={w + 5} height={h + 5} rx={3} fill="none" stroke={P.accent} strokeWidth={1.6} />}
    </g>
  );
}

/* ───────────────────────── stan maty w chwili `t` ───────────────────────── */

interface Geo {
  n: number;
  cw: number;
  x0: number;
  colX(i: number): number;
}

function klockiDodawania(m: Dodawanie, t: number, g: Geo, lewo: number): Klocek[] {
  const out: Klocek[] = [];
  const przesun = (m.la - m.lb) * g.cw * lewo;
  const yWym = TOP + ROW - BIG / 2;
  for (let i = 0; i < Math.min(m.n, 4); i++) {
    const p = Math.min(1, Math.max(0, t - i));
    const cin = m.cin[i]!;
    const A = m.da[i]!;
    const B = m.db[i]!;
    const d = m.cyfra[i]!;
    const wym = m.suma[i]! >= 10;
    const zA: Strefa = { x: g.colX(i), y: TOP, w: g.cw, h: ROW };
    const zB: Strefa = { x: g.colX(i), y: TOP + ROW, w: g.cw, h: ROW };
    const zR: Strefa = { x: g.colX(i), y: TOP + 2 * ROW, w: g.cw, h: ROW };
    const seq: { key: string; home: [number, number]; przeniesiony?: boolean }[] = [];
    // klocek z wymiany staje na końcu górnego rzędu (na wierzchu wachlarza), ale do sumy liczymy go pierwszego
    if (cin) seq.push({ key: `c${i}`, home: slot(i, A, A + cin, zA), przeniesiony: true });
    for (let k = 0; k < A; k++) seq.push({ key: `a${i}_${k}`, home: slot(i, k, A + cin, zA) });
    for (let k = 0; k < B; k++) {
      const [x, y] = slot(i, k, B, zB);
      seq.push({ key: `b${i}_${k}`, home: [x - przesun, y] });
    }
    const [fx, fy] = punktWymiany(i + 1, zA, yWym);
    seq.forEach((it, j) => {
      let [x, y] = it.home;
      let o = 1;
      let ring = false;
      if (it.przeniesiony && t < i) {
        // klocek z wymiany: powstaje w kolumnie po prawej i przylatuje nad tę kolumnę
        const q = t - (i - 1);
        if (q < 0.5) return;
        const zPop: Strefa = { x: g.colX(i - 1), y: TOP, w: g.cw, h: ROW };
        const [sx, sy] = punktWymiany(i, zPop, yWym);
        const lot = ease(seg(q, 0.6, 0.88));
        x = lerp(sx, it.home[0], lot);
        y = lerp(sy, it.home[1], lot);
        o = seg(q, 0.5, 0.6);
        ring = true;
      } else if (wym && j < 10) {
        const [tx, ty] = wDuzym(i + 1, j, fx, fy);
        const ruch = ease(seg(p, 0.12 + j * 0.012, 0.48 + j * 0.012));
        x = lerp(x, tx, ruch);
        y = lerp(y, ty, ruch);
        o = 1 - seg(p, 0.5, 0.6);
        ring = !!it.przeniesiony && p < 0.12;
      } else {
        const r = j - (wym ? 10 : 0);
        const [tx, ty] = slot(i, r, d, zR);
        const ruch = wym ? ease(seg(p, 0.55, 0.95)) : ease(seg(p, 0.2, 0.8));
        x = lerp(x, tx, ruch);
        y = lerp(y, ty, ruch);
        ring = !!it.przeniesiony && p < 0.2;
      }
      if (o > 0.01) out.push({ key: it.key, rzad: i, x, y, o, ring });
    });
  }
  return out;
}

const MAT_ODJ = MAT_H - 34; // wysokość strefy klocków przy odejmowaniu (pod spodem miejsce na zabierane klocki)

function klockiOdejmowania(m: Odejmowanie, t: number, g: Geo): Klocek[] {
  const out: Klocek[] = [];
  const strefa = (rzad: number): Strefa => ({ x: g.colX(rzad), y: TOP, w: g.cw, h: MAT_ODJ });
  const yWym = TOP + (MAT_ODJ - BIG) / 2;
  for (const b of m.klocki) {
    if (b.rzad > 3) continue;
    const z = strefa(b.rzad);
    const home = slot(b.rzad, b.slot, m.miejsca[b.rzad]!, z);
    let [x, y] = home;
    let o = 1;
    let ring = false;
    if (b.ur >= 0) {
      const q = t - b.ur;
      if (q < 0.42) continue;
      // dziesięć nowych klocków wychodzi z miejsca, w którym rozpadł się klocek wyższego rzędu
      const [sx, sy] = punktWymiany(b.rzad + 1, z, yWym);
      const [cx, cy] = wDuzym(b.rzad + 1, b.dziecko, sx, sy);
      const ruch = ease(seg(q, 0.54 + b.dziecko * 0.012, 0.9 + b.dziecko * 0.01));
      x = lerp(cx, home[0], ruch);
      y = lerp(cy, home[1], ruch);
      o = seg(q, 0.42, 0.52);
    }
    if (b.koniec !== Infinity) {
      const q = t - b.koniec;
      if (b.jak === "x") {
        if (q >= 0.52) continue;
        if (q > 0) {
          const [tx, ty] = punktWymiany(b.rzad, strefa(b.rzad - 1), yWym);
          const ruch = ease(seg(q, 0.1, 0.42));
          x = lerp(home[0], tx, ruch);
          y = lerp(home[1], ty, ruch);
          o = 1 - seg(q, 0.42, 0.52);
          ring = true;
        }
      } else if (b.jak === "s") {
        if (q >= 0.9) continue;
        if (q > 0) {
          const ruch = ease(seg(q, 0.25 + b.kolejnosc * 0.02, 0.78 + b.kolejnosc * 0.012));
          y = home[1] + 44 * ruch;
          o = 1 - ruch;
        }
      }
    }
    if (o > 0.01) out.push({ key: b.key, rzad: b.rzad, x, y, o, ring });
  }
  return out;
}

/** Liczba klocków danego rzędu „po rozmienieniu” w chwili `t` (to, co uczeń dopisuje małymi cyframi nad słupkiem). */
function stanOdjemnej(m: Odejmowanie, rzad: number, t: number): number {
  let v = m.da[rzad]!;
  m.zdarzenia.forEach((z, e) => {
    if (z.typ !== "x") return;
    const q = t - e;
    if (z.k === rzad && q >= 0.15) v -= 1;
    if (z.k - 1 === rzad && q >= 0.5) v += 10;
  });
  return v;
}

/* ───────────────────────── scena ───────────────────────── */

export default function SlupekZKlockami() {
  const scene = useScene();
  const zadanie = String(useSceneValue("zadanie", "3687+2548"));
  const krokZadany = Math.max(0, Math.round(Number(useSceneValue("krok", 0)) || 0));
  const lewoWl = String(useSceneValue("wyrownanie", "prawo")) === "lewo";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 620);

  const m = useMemo(() => buduj(zadanie), [zadanie]);
  const pulapka = lewoWl && m.op === "+" && m.la !== m.lb;
  const N = m.op === "+" ? m.n : m.zdarzenia.length;
  const krok = pulapka ? 0 : Math.min(N, krokZadany);
  const ruch = scene.motion > 0;
  const t = useKrok(krok, ruch, zadanie);
  const lewo = usePlynnie(pulapka ? 1 : 0, ruch);

  // nowe zadanie wybrane w trybie odkrywania → liczymy od początku
  const poprzednie = useRef(zadanie);
  const { step, setValue } = scene;
  useEffect(() => {
    if (poprzednie.current === zadanie) return;
    poprzednie.current = zadanie;
    if (step < 0) setValue("krok", 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zadanie]);

  const n = m.n;
  const cw = Math.min(150, (W - GL - GR) / n);
  const x0 = GL + (W - GL - GR - n * cw) / 2;
  const g: Geo = { n, cw, x0, colX: (i) => x0 + (n - 1 - i) * cw };
  const cx = (i: number) => g.colX(i) + cw / 2;

  const klocki = m.op === "+" ? klockiDodawania(m, t, g, lewo) : klockiOdejmowania(m, t, g);
  // wyróżnione klocki (z wymiany, rozmieniane) rysujemy na wierzchu
  klocki.sort((a, b) => Number(!!a.ring) - Number(!!b.ring));

  // które zdarzenie właśnie trwa albo jest następne
  const wTrakcie = t < krok;
  const biezace = Math.min(N - 1, Math.floor(t + 1e-6));
  const koniec = !wTrakcie && krok >= N;
  const kolumna = m.op === "+" ? biezace : m.zdarzenia[biezace]!.k;
  const sel = scene.active;

  /* ── opis: co się właśnie dzieje ── */
  let linia1 = "";
  let linia2 = "";
  let przycisk = "";
  if (pulapka) {
    const top = m.db[m.lb - 1]!;
    linia1 = `Błąd: ${top} ${odmiana(top, RZAD_FORMY[m.lb - 1]!)} ${odmiana(top, ["stoi", "stoją", "stoi"])} w kolumnie ${RZAD_FORMY[m.la - 1]![2]}!`;
    linia2 = "Liczby wyrównujemy do prawej strony.";
  } else if (m.op === "+") {
    const opis = (i: number): [string, string] => {
      const skl = [m.da[i]!, m.db[i]!].filter((_, j) => (j === 0 ? i < m.la : i < m.lb));
      if (m.cin[i]) skl.push(m.cin[i]!);
      const s = m.suma[i]!;
      const l1 = skl.length > 1 ? `${wielka(nazwa(i))}: ${skl.join(" + ")} = ${s}.` : `${wielka(nazwa(i))}: przepisujemy ${s}.`;
      const l2 =
        s >= 10
          ? i < 3
            ? `10 ${KLOCEK[i]![2]} wymieniamy na 1 ${KLOCEK_BIERNIK[i + 1]}. Wpisujemy ${m.cyfra[i]}.`
            : `10 ${RZAD_FORMY[i]![2]} to 1 ${RZAD_FORMY[i + 1]![0]}. Wpisujemy ${m.cyfra[i]}.`
          : skl.length > 1
            ? `Mniej niż 10, bez wymiany. Wpisujemy ${m.cyfra[i]}.`
            : "";
      return [l1, l2];
    };
    if (koniec) {
      linia1 = `${m.a} + ${m.b} = ${m.wynik}`;
      linia2 = "Pod kreską leży to, co zostało po wymianach.";
    } else if (krok === 0 && !wTrakcie) {
      linia1 = "Zaczynamy od prawej strony – od jedności.";
      linia2 = "Dodajemy tylko klocki tego samego rodzaju.";
    } else {
      [linia1, linia2] = opis(wTrakcie ? biezace : krok - 1);
    }
    przycisk = koniec ? "Od nowa" : `Dodaj ${nazwa(krok)}`;
  } else {
    const opis = (e: number): [string, string] => {
      const z = m.zdarzenia[e]!;
      const po = m.stan[e + 1]!;
      const przed = m.stan[e]!;
      if (z.typ === "x") {
        return [
          `Rozmieniamy 1 ${RZAD_BIERNIK[z.k]} na 10 ${RZAD_FORMY[z.k - 1]![2]}.`,
          `Zostaje ${po[z.k]} ${odmiana(po[z.k]!, RZAD_FORMY[z.k]!)}, a ${RZAD_FORMY[z.k - 1]![2]} jest ${po[z.k - 1]}.`,
        ];
      }
      const odj = m.db[z.k]!;
      if (z.k >= m.lb) return [`${wielka(nazwa(z.k))}: nic nie odejmujemy.`, `Przepisujemy ${po[z.k]}.`];
      return [
        `${wielka(nazwa(z.k))}: ${przed[z.k]} − ${odj} = ${po[z.k]}.`,
        z.k < 4 ? `Zabieramy ${odj} ${odmiana(odj, KLOCEK[z.k]!)}, wpisujemy ${po[z.k]}.` : `Wpisujemy ${po[z.k]}.`,
      ];
    };
    if (koniec) {
      linia1 = `${m.a} − ${m.b} = ${m.wynik}`;
      linia2 = `Sprawdzenie: ${m.wynik} + ${m.b} = ${m.a}.`;
    } else if (krok === 0 && !wTrakcie) {
      const z = m.zdarzenia[0]!;
      if (z.typ === "x") {
        linia1 = `Jedności: od ${m.da[0]} nie odejmiemy ${m.db[0]}.`;
        linia2 = "Trzeba rozmienić klocek z wyższego rzędu.";
      } else {
        linia1 = "Zaczynamy od prawej strony – od jedności.";
        linia2 = "Odejmujemy zawsze dolną cyfrę od górnej.";
      }
    } else {
      [linia1, linia2] = opis(wTrakcie ? biezace : krok - 1);
    }
    const nast = m.zdarzenia[Math.min(krok, N - 1)]!;
    przycisk = koniec ? "Od nowa" : nast.typ === "x" ? `Rozmień 1 ${RZAD_BIERNIK[nast.k]}` : `Odejmij ${nazwa(nast.k)}`;
  }

  const dalej = () => setValue("krok", koniec ? 0 : Math.min(N, krok + 1));
  const szerPrzycisku = przycisk.length * 8.4 + 44;
  const prawa = x0 + n * cw;
  const cyfra = (i: number, y: number, tekst: string | number, opts: { o?: number; kolor?: string; dx?: number; rozmiar?: number; waga?: number } = {}) => (
    <text
      key={`${i}-${y}`}
      x={cx(i) + (opts.dx ?? 0)}
      y={y}
      textAnchor="middle"
      fontSize={opts.rozmiar ?? 26}
      fontWeight={opts.waga ?? 600}
      fill={opts.kolor ?? P.text}
      opacity={opts.o ?? 1}
      fontFamily={FONT}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {tekst}
    </text>
  );
  const pokazKolumne = !pulapka && !koniec;
  const przesunB = m.op === "+" ? (m.la - m.lb) * cw * lewo : 0;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${m.op === "+" ? "Dodawanie" : "Odejmowanie"} pisemne ${m.a} ${m.op} ${m.b} na klockach dziesiątkowych, wykonane kroki: ${krok} z ${N}`}
    >
      {/* ── nagłówki kolumn i tło maty ── */}
      {Array.from({ length: n }, (_, i) => (
        <text key={i} x={cx(i)} y={20} textAnchor="middle" fontSize={15} fontWeight={700} fill={RZAD[Math.min(i, 4)]!.kolor} fontFamily={FONT}>
          {cw >= 84 ? nazwa(i) : RZAD[Math.min(i, 4)]!.skrot}
        </text>
      ))}

      {/* ── bieżąca kolumna: podświetlenie od maty po słupek ── */}
      {pokazKolumne && (
        <SvgPart id="kolumna" anchor={[cx(kolumna), 20]}>
          <rect
            x={g.colX(kolumna) + 2}
            y={TOP - 2}
            width={cw - 4}
            height={Y_W + 8 - TOP}
            rx={10}
            fill={P.accent}
            fillOpacity={0.06}
            stroke={P.accent}
            strokeOpacity={wTrakcie ? 0.75 : 0.5}
            strokeWidth={sel === "kolumna" ? 2.4 : 1.4}
            strokeDasharray={wTrakcie ? undefined : "5 5"}
          />
        </SvgPart>
      )}

      <SvgPart id="klocki" anchor={[16, TOP + 40]}>
        <rect x={x0} y={TOP} width={n * cw} height={MAT_H} rx={10} fill="rgba(242,241,248,0.035)" stroke={P.faint} strokeWidth={1} />
        {Array.from({ length: n - 1 }, (_, i) => (
          <line key={i} x1={x0 + (i + 1) * cw} y1={TOP + 6} x2={x0 + (i + 1) * cw} y2={TOP + MAT_H - 6} stroke={P.faint} strokeWidth={1} strokeDasharray="2 5" />
        ))}
        {m.op === "+" && (
          <>
            <line x1={x0 + 6} y1={TOP + 2 * ROW} x2={prawa - 6} y2={TOP + 2 * ROW} stroke={P.line} strokeWidth={1.4} />
            <text x={x0 - 13} y={TOP + ROW * 1.5 + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.muted} fontFamily={FONT}>
              +
            </text>
          </>
        )}
        {klocki.map((k) => (
          <RysujKlocek key={k.key} k={k} />
        ))}
      </SvgPart>

      {/* ── słupek pisemny w tych samych kolumnach ── */}
      <SvgPart id="slupek" anchor={[W - 17, Y_A - 8]}>
        <text x={x0 - 13} y={Y_B} textAnchor="middle" fontSize={24} fontWeight={600} fill={P.text} fontFamily={FONT}>
          {m.op}
        </text>
        {Array.from({ length: m.la }, (_, i) => cyfra(i, Y_A, m.da[i]!))}
        {Array.from({ length: m.lb }, (_, i) => cyfra(i, Y_B, m.db[i]!, { dx: -przesunB, kolor: pulapka ? P.warn : P.text }))}
        {m.op === "−" &&
          Array.from({ length: m.la }, (_, i) =>
            stanOdjemnej(m, i, t) !== m.da[i] ? (
              <line key={i} x1={cx(i) - 10} y1={Y_A + 1} x2={cx(i) + 10} y2={Y_A - 19} stroke={P.accent} strokeWidth={2} strokeLinecap="round" />
            ) : null,
          )}
        <line x1={x0 - 24} y1={Y_KRESKA} x2={prawa} y2={Y_KRESKA} stroke={P.line} strokeWidth={2} strokeLinecap="round" />
      </SvgPart>

      <SvgPart id="wymiana" anchor={[16, Y_MALE - 5]}>
        {m.op === "+"
          ? Array.from({ length: n }, (_, i) => {
              if (i === 0 || !m.cin[i]) return null;
              const o = seg(t - (i - 1), 0.6, 0.72);
              return o > 0 ? cyfra(i, Y_MALE, m.cin[i]!, { o, kolor: P.accent, rozmiar: 16, waga: 700 }) : null;
            })
          : Array.from({ length: m.la }, (_, i) => {
              const v = stanOdjemnej(m, i, t);
              return v !== m.da[i] ? cyfra(i, Y_MALE, v, { kolor: P.accent, rozmiar: 16, waga: 700 }) : null;
            })}
      </SvgPart>

      <SvgPart id="wynik" anchor={[W - 17, Y_W - 8]}>
        {Array.from({ length: n }, (_, i) => {
          let o = 0;
          if (m.op === "+") o = seg(t - i, 0.86, 0.96);
          else {
            const e = m.zdarzenia.findIndex((z) => z.typ === "s" && z.k === i);
            o = seg(t - e, 0.82, 0.92);
            if (i >= String(m.wynik).length) o = 0; // zer wiodących w wyniku nie piszemy
          }
          const swiezy = m.op === "+" ? t - i < 1.001 : t - m.zdarzenia.findIndex((z) => z.typ === "s" && z.k === i) < 1.001;
          return o > 0 ? cyfra(i, Y_W, m.cyfra[i]!, { o, kolor: swiezy && !koniec ? P.accent : P.text, waga: 700 }) : null;
        })}
      </SvgPart>

      {/* klik w podświetloną kolumnę wykonuje następny krok (nad elementami, żeby nie przechwyciły kliknięcia) */}
      {pokazKolumne && !wTrakcie && (
        <rect
          x={g.colX(kolumna) + 2}
          y={TOP - 2}
          width={cw - 4}
          height={Y_W + 8 - TOP}
          fill="transparent"
          cursor="pointer"
          onClick={(e) => {
            e.stopPropagation();
            dalej();
          }}
        />
      )}

      {/* ── opis i przycisk ── */}
      <text x={W / 2} y={Y_W + 28} textAnchor="middle" fontSize={16} fontWeight={700} fill={pulapka ? P.warn : koniec ? P.accent : P.text} fontFamily={FONT}>
        {linia1}
      </text>
      <text x={W / 2} y={Y_W + 47} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
        {linia2}
      </text>
      {!pulapka && (
        <g
          transform={`translate(${W / 2 - szerPrzycisku / 2} ${H - 27})`}
          cursor="pointer"
          opacity={wTrakcie ? 0.45 : 1}
          onClick={(e) => {
            e.stopPropagation();
            if (!wTrakcie) dalej();
          }}
          role="button"
          tabIndex={0}
          aria-label={przycisk}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !wTrakcie) {
              e.preventDefault();
              dalej();
            }
          }}
        >
          <rect width={szerPrzycisku} height={24} rx={12} fill={koniec ? "rgba(242,241,248,0.08)" : P.accent} stroke={koniec ? P.faint : "none"} />
          <text x={szerPrzycisku / 2} y={17} textAnchor="middle" fontSize={15} fontWeight={700} fill={koniec ? P.text : "#12121c"} fontFamily={FONT}>
            {przycisk} {koniec ? "↺" : "▸"}
          </text>
        </g>
      )}
    </SvgStage>
  );
}
