/**
 * Złożenie funkcji jako dwie maszyny jedna za drugą (SVG) – zespół M1c, LO 1 rozszerzony
 * „Symetrie wykresów y = −f(x) i y = f(−x) oraz złożenia funkcji g(f(x))” i powtórka klasy I.
 *
 * Liczba x (pastylka u góry) wjeżdża do pierwszej maszyny, jej wynik od razu do drugiej, na dole wychodzi wynik
 * złożenia. `kolejnosc`: "gf" – g(f(x)), najpierw f; "fg" – f(g(x)), najpierw g. Przy zmianie kolejności maszyny
 * zamieniają się miejscami (krótki przejazd; przy ograniczeniu ruchu – od razu). Każda maszyna ma wypisane, jakie
 * liczby przyjmuje (swoją dziedzinę). Liczba spoza niej zatrzymuje się przy tej maszynie: różowa ramka, „✗”
 * i powód pod taśmą (dzielenie przez zero, pierwiastek z liczby ujemnej). Pod spodem oś x: liczby, które przechodzą
 * przez obie maszyny (dziedzina złożenia, akcent), i te, które zatrzymują się na pierwszej albo drugiej maszynie
 * (róż – odcinki i puste kółka). Kliknięcie albo przeciągnięcie po osi wybiera x.
 * `skrot: true` – z prawej obejście: wzór złożenia po uproszczeniu jako jedna maszyna (przerywana). Widać, że
 *   uproszczony wzór przyjmuje liczbę, której złożenie nie przyjmuje (pułapka dziedziny z uproszczonego wzoru).
 *
 * Przykłady (`przyklad`), wszystkie z lekcji:
 *   "kwadrat" f(x) = x + 3, g(x) = x² (kolejność składania), "pierwiastek" f(x) = 2x − 4, g(x) = √x (przykład 2),
 *   "ulamki" f(x) = 1/(x − 2), g(x) = 1/x (przykład 3), "pierwiastek-kwadrat" f(x) = √x, g(x) = x² (powtórka).
 *
 * Elementy (id → YAML `parts`): "wejscie", "maszyna-f", "maszyna-g", "posredni", "wynik", "rachunek", "skrot",
 *   "dziedzina".
 * Stan (`params` / `state` / `controls`): przyklad, kolejnosc ("gf" | "fg"), x (liczba na wejściu; klik w oś zmienia
 *   ją przez setValue – w lekcji `x` musi być suwakiem `controls`), skrot (bool), os (bool, domyślnie true; false
 *   chowa oś z dziedziną – do pytań w powtórce, żeby oś nie zdradzała odpowiedzi), ukryj (bool – wyniki maszyn
 *   zakryte „?”, bez znaku stopu i bez rachunku; uproszczony wzór nadal widać – pytanie „przejdzie czy nie?”, którego
 *   nie zdradza ani suwak, ani przełącznik kolejności).
 * zespół: M1c
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { ulamekLubPrzyblizenie, useDragSvg } from "./parabola-z-parametrem-viete-wspolne";

const H = 460;
const TLO = "#0b0a17";
const INF = Number.POSITIVE_INFINITY;
const num = (v: unknown, d: number) => {
  const n = Number(v);
  return v === null || v === undefined || v === "" || !Number.isFinite(n) ? d : n;
};

/* ───────────────────────── funkcje i przykłady ───────────────────────── */

type Nazwa = "f" | "g";
interface Fn {
  /** prawa strona wzoru: „x + 3” */
  wzor: string;
  val: (x: number) => number;
  ok: (x: number) => boolean;
  /** jakie liczby maszyna przyjmuje */
  przyjmuje: string;
  /** zapis z liczbą, gdy liczba nie przechodzi: „1/(2 − 2)”, „√(−2)” */
  zapis: (a: string) => string;
  powod: string;
}

const KAZDA: Pick<Fn, "ok" | "przyjmuje" | "zapis" | "powod"> = {
  ok: () => true,
  przyjmuje: "każdą liczbę",
  zapis: (a) => a,
  powod: "",
};
const PIERWIASTEK: Fn = {
  wzor: "√x",
  val: (x) => Math.sqrt(Math.max(0, x)),
  ok: (x) => x >= -1e-12,
  przyjmuje: "x ≥ 0",
  zapis: (a) => `√${a}`,
  powod: "pierwiastek z liczby ujemnej",
};
const KWADRAT: Fn = { wzor: "x²", val: (x) => x * x, ...KAZDA };

type Odcinek = { od: number; do: number; typ: "ok" | "stop1" | "stop2" };
type Punkt = { x: number; typ: "ok" | "stop1" | "stop2" };
interface Kolejnosc {
  /** wzór złożenia (bez upraszczania) */
  wzor: string;
  /** wzór po uproszczeniu (skrót) i gdzie ma sens */
  skrot: {
    wzor: string;
    val: (x: number) => number;
    ok: (x: number) => boolean;
  };
  odcinki: Odcinek[];
  punkty: Punkt[];
  dziedzina: string;
}
interface Przyklad {
  f: Fn;
  g: Fn;
  os: [number, number];
  gf: Kolejnosc;
  fg: Kolejnosc;
}

const PRZYKLADY: Record<string, Przyklad> = {
  kwadrat: {
    f: { wzor: "x + 3", val: (x) => x + 3, ...KAZDA },
    g: KWADRAT,
    os: [-6, 6],
    gf: {
      wzor: "(x + 3)²",
      skrot: { wzor: "x² + 6x + 9", val: (x) => (x + 3) ** 2, ok: () => true },
      odcinki: [{ od: -INF, do: INF, typ: "ok" }],
      punkty: [],
      dziedzina: "ℝ – każda liczba",
    },
    fg: {
      wzor: "x² + 3",
      skrot: { wzor: "x² + 3", val: (x) => x * x + 3, ok: () => true },
      odcinki: [{ od: -INF, do: INF, typ: "ok" }],
      punkty: [],
      dziedzina: "ℝ – każda liczba",
    },
  },
  pierwiastek: {
    f: { wzor: "2x − 4", val: (x) => 2 * x - 4, ...KAZDA },
    g: PIERWIASTEK,
    os: [-3, 8],
    gf: {
      wzor: "√(2x − 4)",
      skrot: {
        wzor: "√(2x − 4)",
        val: (x) => Math.sqrt(Math.max(0, 2 * x - 4)),
        ok: (x) => 2 * x - 4 >= -1e-12,
      },
      odcinki: [
        { od: -INF, do: 2, typ: "stop2" },
        { od: 2, do: INF, typ: "ok" },
      ],
      punkty: [{ x: 2, typ: "ok" }],
      dziedzina: "[2; +∞)",
    },
    fg: {
      wzor: "2√x − 4",
      skrot: {
        wzor: "2√x − 4",
        val: (x) => 2 * Math.sqrt(Math.max(0, x)) - 4,
        ok: (x) => x >= -1e-12,
      },
      odcinki: [
        { od: -INF, do: 0, typ: "stop1" },
        { od: 0, do: INF, typ: "ok" },
      ],
      punkty: [{ x: 0, typ: "ok" }],
      dziedzina: "[0; +∞)",
    },
  },
  ulamki: {
    f: {
      wzor: "1/(x − 2)",
      val: (x) => 1 / (x - 2),
      ok: (x) => Math.abs(x - 2) > 1e-12,
      przyjmuje: "x ≠ 2",
      zapis: (a) => `1/(${a} − 2)`,
      powod: "dzielenie przez zero",
    },
    g: {
      wzor: "1/x",
      val: (x) => 1 / x,
      ok: (x) => Math.abs(x) > 1e-12,
      przyjmuje: "x ≠ 0",
      zapis: (a) => `1/${a}`,
      powod: "dzielenie przez zero",
    },
    os: [-3, 6],
    gf: {
      wzor: "1/(1/(x − 2))",
      skrot: { wzor: "x − 2", val: (x) => x - 2, ok: () => true },
      odcinki: [{ od: -INF, do: INF, typ: "ok" }],
      punkty: [{ x: 2, typ: "stop1" }],
      dziedzina: "ℝ \\ {2}",
    },
    fg: {
      wzor: "1/(1/x − 2)",
      skrot: {
        wzor: "x/(1 − 2x)",
        val: (x) => x / (1 - 2 * x),
        ok: (x) => Math.abs(1 - 2 * x) > 1e-12,
      },
      odcinki: [{ od: -INF, do: INF, typ: "ok" }],
      punkty: [
        { x: 0, typ: "stop1" },
        { x: 0.5, typ: "stop2" },
      ],
      dziedzina: "ℝ \\ {0, 1/2}",
    },
  },
  "pierwiastek-kwadrat": {
    f: PIERWIASTEK,
    g: KWADRAT,
    os: [-6, 6],
    gf: {
      wzor: "(√x)²",
      skrot: { wzor: "x", val: (x) => x, ok: () => true },
      odcinki: [
        { od: -INF, do: 0, typ: "stop1" },
        { od: 0, do: INF, typ: "ok" },
      ],
      punkty: [{ x: 0, typ: "ok" }],
      dziedzina: "[0; +∞)",
    },
    fg: {
      wzor: "√(x²)",
      skrot: { wzor: "|x|", val: (x) => Math.abs(x), ok: () => true },
      odcinki: [{ od: -INF, do: INF, typ: "ok" }],
      punkty: [],
      dziedzina: "ℝ – każda liczba",
    },
  },
};

/** Liczba do pastylki: całkowita, ułamek o małym mianowniku albo przybliżenie. */
function wart(v: number): { t: string; przybl: boolean } {
  const s = ulamekLubPrzyblizenie(v);
  return s.startsWith("≈") ? { t: s.replace("≈ ", ""), przybl: true } : { t: s, przybl: false };
}
/** Argument we wzorze: liczba ujemna w nawiasie. */
const arg = (v: number) => (v < 0 ? `(${wart(v).t})` : wart(v).t);

/* ───────────────────────── scena ───────────────────────── */

export default function ZlozenieFunkcjiMaszyny() {
  const scene = useScene();
  const przykladIn = String(useSceneValue("przyklad", "kwadrat"));
  const kolejnosc = String(useSceneValue("kolejnosc", "gf")) === "fg" ? "fg" : "gf";
  const x = num(useSceneValue("x", 2), 2);
  const skrotIn = useSceneValue<unknown>("skrot", false);
  const osIn = useSceneValue<unknown>("os", true);
  const ukryjIn = useSceneValue<unknown>("ukryj", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const [s] = useTween([kolejnosc === "fg" ? 1 : 0], 4.5, scene.motion > 0) as [number];

  const skrot = skrotIn === true || skrotIn === "true";
  const pokazOs = !(osIn === false || osIn === "false");
  const ukryj = ukryjIn === true || ukryjIn === "true";
  const pr = PRZYKLADY[przykladIn] ?? PRZYKLADY.kwadrat!;
  const ko = pr[kolejnosc];
  const W = viewWidth(size, H, 360, 980);
  // większe litery, gdy płótno jest mniejsze od viewBox (telefon): ok. 13 px na ekranie
  const skala = size.w ? size.w / W : 1;
  const fz = Math.max(1, Math.min(1.5, 0.95 / skala));
  const duze = fz > 1.1;

  /* ── kolejność: pierwsza i druga maszyna ── */
  const n1: Nazwa = kolejnosc === "gf" ? "f" : "g";
  const n2: Nazwa = kolejnosc === "gf" ? "g" : "f";
  const F1 = pr[n1];
  const F2 = pr[n2];
  const kol = (n: Nazwa) => (n === "f" ? P.x : P.y);

  /* ── przejazd liczby ── */
  const pass1 = F1.ok(x);
  const v1 = pass1 ? F1.val(x) : NaN;
  const pass2 = pass1 && F2.ok(v1);
  const v2 = pass2 ? F2.val(v1) : NaN;
  const stopNaRaw: 0 | 1 | 2 = !pass1 ? 1 : !pass2 ? 2 : 0;
  const stopNa: 0 | 1 | 2 = ukryj ? 0 : stopNaRaw; // przy zakrytych wynikach nic się nie „zatrzymuje” na widoku
  const sk = ko.skrot;
  const skOk = sk.ok(x);
  const skV = skOk ? sk.val(x) : NaN;

  /* ── układ: kolumna taśmy (z obejściem – przesunięta w lewo) ── */
  const margin = 14;
  const bw = skrot ? Math.min(220, Math.max(118, W * 0.34)) : 0; // szerokość obejścia
  const mw = skrot ? Math.min(320, W - bw - 3 * margin) : Math.min(360, W - 2 * margin); // szerokość maszyny
  const cx = skrot ? margin + mw / 2 : W / 2;
  const bx = W - margin - bw / 2;
  const tokH = duze ? 34 : 30;
  const mh = duze ? 62 : 58;
  const yIn = duze ? 62 : 68;
  const gap = duze ? 6 : 14;
  const y1 = yIn + tokH / 2 + gap + mh / 2; // środek maszyny 1
  const yMid = y1 + mh / 2 + gap + tokH / 2;
  const y2 = yMid + tokH / 2 + gap + mh / 2; // środek maszyny 2
  const yOut = y2 + mh / 2 + gap + tokH / 2;
  const fsTok = 16 * fz;
  const fsM = 17 * fz;
  const fsS = 13 * fz;

  // położenie maszyn f i g przy zamianie miejsc (łuk w bok, żeby się minęły)
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const luk = Math.sin(Math.PI * s) * Math.min(70, mw * 0.28);
  const poz: Record<Nazwa, { x: number; y: number }> = {
    f: { x: cx - luk, y: lerp(y1, y2, s) },
    g: { x: cx + luk, y: lerp(y2, y1, s) },
  };
  const zmiana = 4 * s * (1 - s); // 0 w spoczynku, 1 w połowie przejazdu
  const wid = 1 - Math.min(1, zmiana * 1.6); // pastylki i strzałki bledną na czas zamiany

  /* ── oś x z dziedziną złożenia ── */
  const yAx = H - 40;
  const ax0 = 26;
  const ax1 = W - 26;
  const [omin, omax] = pr.os;
  const AX = (v: number) => ax0 + ((v - omin) / (omax - omin)) * (ax1 - ax0);
  const fromAX = (px: number) => omin + ((px - ax0) / (ax1 - ax0)) * (omax - omin);
  const ustawX = useDragSvg(svgRef, (pt) => {
    const v = Math.round(Math.max(omin, Math.min(omax, fromAX(pt.x))) * 2) / 2;
    if (v !== x) scene.setValue("x", v);
  });
  const ticks: number[] = [];
  for (let v = Math.ceil(omin); v <= omax; v++) ticks.push(v);
  const pxNaJedn = (ax1 - ax0) / (omax - omin);
  const coIle = pxNaJedn * 1 >= 26 * fz ? 1 : 2;

  /* ── tekst pod taśmą ── */
  const nap1 = (n: Nazwa) => <tspan fill={kol(n)}>{n}</tspan>;
  const wynikTxt = (v: number) => {
    const w = wart(v);
    return `${w.przybl ? "≈" : "="} ${w.t}`;
  };
  // linia 1: rachunek (i powód zatrzymania), linia 2: co z tego wynika; na wąskim płótnie powód idzie do osobnej linii
  let linia1: ReactNode;
  let linia1Txt: string;
  let powod = "";
  let linia2 = "";
  if (stopNa === 0) {
    linia1 = (
      <>
        {nap1(n2)}({nap1(n1)}({wart(x).t})) = {nap1(n2)}({wart(v1).t}) {wynikTxt(v2)}
      </>
    );
    linia1Txt = `${n2}(${n1}(${wart(x).t})) = ${n2}(${wart(v1).t}) ${wynikTxt(v2)}`;
    if (skrot) linia2 = `uproszczony wzór też daje ${skOk ? wart(skV).t : "—"}`;
  } else if (stopNa === 1) {
    linia1 = (
      <>
        {nap1(n1)}({wart(x).t}) = {F1.zapis(arg(x))}
      </>
    );
    linia1Txt = `${n1}(${wart(x).t}) = ${F1.zapis(arg(x))}`;
    powod = F1.powod;
    linia2 = skrot && skOk ? `uproszczony wzór: ${wart(skV).t}, złożenie: brak wyniku` : `${wart(x).t} nie przechodzi przez pierwszą maszynę`;
  } else {
    linia1 = (
      <>
        {nap1(n2)}({wart(v1).t}) = {F2.zapis(arg(v1))}
      </>
    );
    linia1Txt = `${n2}(${wart(v1).t}) = ${F2.zapis(arg(v1))}`;
    powod = F2.powod;
    linia2 = skrot && skOk ? `uproszczony wzór: ${wart(skV).t}, złożenie: brak wyniku` : `${wart(x).t} przechodzi przez ${n1}, ale zatrzymuje się na ${n2}`;
  }
  const fs1 = 16 * fz;
  const dopasuj = (t: string, fs: number, k: number) => Math.min(fs, (W - 24) / Math.max(1, t.length * k));
  const calaLinia = powod ? `${linia1Txt} – ${powod}` : linia1Txt;
  const rozdziel = !!powod && dopasuj(calaLinia, fs1, 0.56) < fs1 * 0.85;
  const krokL = duze ? 22 : 20;
  const yL1 = yOut + tokH / 2 + (duze ? 22 : 24);
  const yPowod = yL1 + krokL;
  const yL2 = yL1 + krokL * (rozdziel ? 2 : 1);

  /* ── rysowanie elementów ── */
  const szer = (t: string) => Math.max(64, t.length * fsTok * 0.56 + 26);
  const pastylka = (px: number, y: number, t: string, c: string, o: { w?: number; dash?: boolean; dim?: boolean } = {}) => {
    const { w, dash, dim } = o;
    const width = w ?? szer(t);
    return (
      <g opacity={dim ? 0.35 : 1} pointerEvents="none">
        <rect
          x={px - width / 2}
          y={y - tokH / 2}
          width={width}
          height={tokH}
          rx={tokH / 2}
          fill={TLO}
          stroke={c}
          strokeWidth={2.2}
          strokeDasharray={dash ? "6 5" : undefined}
        />
        <text
          x={px}
          y={y + fsTok * 0.36}
          textAnchor="middle"
          fontSize={fsTok}
          fontWeight={700}
          fill={c}
          fontFamily={FONT}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {t}
        </text>
      </g>
    );
  };
  const strzalka = (px: number, ya: number, yb: number, op = 1, c: string = P.muted) => (
    <g opacity={op} pointerEvents="none">
      <line x1={px} x2={px} y1={ya} y2={yb - 7} stroke={c} strokeWidth={2} />
      <path d={`M${px},${yb} l-6,-9 h12 Z`} fill={c} />
    </g>
  );

  const maszyna = (n: Nazwa) => {
    const F = pr[n];
    const p = poz[n];
    const ktora = n === n1 ? 1 : 2;
    const zatrzymuje = stopNa === ktora;
    const wylaczona = ktora === 2 && stopNa === 1;
    const c = kol(n);
    const tytul = `${n}(x) = ${F.wzor}`;
    const fsT = Math.min(fsM, (mw - 40) / Math.max(1, tytul.length * 0.56));
    return (
      <SvgPart key={n} id={n === "f" ? "maszyna-f" : "maszyna-g"} anchor={[p.x + mw / 2 - 4, p.y - mh / 2 - 2]}>
        <g opacity={wylaczona ? 0.4 : 1}>
          <rect
            x={p.x - mw / 2}
            y={p.y - mh / 2}
            width={mw}
            height={mh}
            rx={12}
            fill="rgba(20,18,44,0.92)"
            stroke={zatrzymuje ? P.warn : c}
            strokeWidth={zatrzymuje ? 3 : 2.2}
          />
          {/* numer w kolejności: 1 – najpierw, 2 – potem */}
          <circle cx={p.x - mw / 2 + 2} cy={p.y - mh / 2 + 2} r={11 * Math.max(1, fz * 0.9)} fill={TLO} stroke={c} strokeWidth={1.8} />
          <text
            x={p.x - mw / 2 + 2}
            y={p.y - mh / 2 + 2 + 4.6 * Math.max(1, fz * 0.9)}
            textAnchor="middle"
            fontSize={13 * Math.max(1, fz * 0.9)}
            fontWeight={800}
            fill={c}
            fontFamily={FONT}
            pointerEvents="none"
          >
            {ktora}
          </text>
          <text x={p.x} y={p.y - mh / 2 + mh * 0.44} textAnchor="middle" fontSize={fsT} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
            <tspan fill={c}>{n}</tspan>(x) = {F.wzor}
          </text>
          <text
            x={p.x}
            y={p.y - mh / 2 + mh * 0.8}
            textAnchor="middle"
            fontSize={Math.min(fsS, (mw - 18) / Math.max(1, (F.przyjmuje.length + (zatrzymuje ? 17 : 10)) * 0.54))}
            fontWeight={600}
            fill={zatrzymuje ? P.warn : P.muted}
            fontFamily={FONT}
            pointerEvents="none"
          >
            {zatrzymuje ? `✗ przyjmuje tylko ${F.przyjmuje}` : `przyjmuje ${F.przyjmuje}`}
          </text>
        </g>
      </SvgPart>
    );
  };

  /* ── nagłówek: g(f(x)) = … ── */
  const glowa = `${n2}(${n1}(x)) = ${ko.wzor}`;
  const fsGlowa = Math.min(22 * fz, (W - 30) / Math.max(1, glowa.length * 0.6));

  const pierwszaNaWierzchu: Nazwa = s < 0.5 ? n1 : n2;
  const drugaPod: Nazwa = pierwszaNaWierzchu === "f" ? "g" : "f";

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Złożenie funkcji: liczba przechodzi przez dwie maszyny jedna za drugą"
      style={{ touchAction: "pan-y" }}
    >
      <text x={W / 2} y={34} textAnchor="middle" fontSize={fsGlowa} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        <tspan fill={kol(n2)}>{n2}</tspan>(<tspan fill={kol(n1)}>{n1}</tspan>
        (x)) = {ko.wzor}
      </text>

      {/* wejście */}
      <SvgPart id="wejscie" anchor={[cx + 70, yIn - tokH / 2 - 4]}>
        {pastylka(cx, yIn, `x = ${wart(x).t}`, stopNa === 1 ? P.warn : P.text)}
      </SvgPart>
      {strzalka(cx, yIn + tokH / 2 + 2, y1 - mh / 2 - 2, wid)}

      {/* maszyny (ta, która jedzie na wierzch, rysowana jako druga) */}
      {maszyna(drugaPod)}
      {maszyna(pierwszaNaWierzchu)}

      {/* wynik pośredni */}
      <g opacity={wid}>
        {strzalka(cx, y1 + mh / 2 + 2, yMid - tokH / 2 - 2, stopNa === 1 ? 0.35 : 1)}
        <SvgPart id="posredni" anchor={[cx + 86, yMid - tokH / 2 - 4]}>
          {ukryj
            ? pastylka(cx, yMid, `${n1}(${wart(x).t}) = ?`, kol(n1))
            : pass1
              ? pastylka(cx, yMid, `${n1}(${wart(x).t}) ${wynikTxt(v1)}`, stopNa === 2 ? P.warn : kol(n1))
              : pastylka(cx, yMid, "—", P.dim, { dim: true })}
        </SvgPart>
        {strzalka(cx, yMid + tokH / 2 + 2, y2 - mh / 2 - 2, stopNa === 1 ? 0.35 : 1)}
        {strzalka(cx, y2 + mh / 2 + 2, yOut - tokH / 2 - 2, stopNa ? 0.35 : 1)}
        <SvgPart id="wynik" anchor={[cx + 86, yOut - tokH / 2 - 4]}>
          {ukryj
            ? pastylka(cx, yOut, `${n2}(${n1}(${wart(x).t})) = ?`, P.muted)
            : pass2
              ? pastylka(cx, yOut, `${n2}(${wart(v1).t}) ${wynikTxt(v2)}`, P.accent)
              : pastylka(cx, yOut, "✗ brak wyniku", P.warn, { dim: true })}
        </SvgPart>
      </g>

      {/* obejście: wzór po uproszczeniu */}
      {skrot && (
        <SvgPart id="skrot" anchor={[bx + bw / 2 - 6, (y1 + y2) / 2 - mh / 2 - 6]}>
          <g pointerEvents="none">
            <path
              d={`M${cx + szer(`x = ${wart(x).t}`) / 2 + 2},${yIn} H${bx} V${(y1 + y2) / 2 - mh / 2 - 2}`}
              fill="none"
              stroke={P.muted}
              strokeWidth={1.8}
              strokeDasharray="6 5"
            />
            <rect
              x={bx - bw / 2}
              y={(y1 + y2) / 2 - mh / 2}
              width={bw}
              height={mh}
              rx={12}
              fill="rgba(20,18,44,0.6)"
              stroke={P.muted}
              strokeWidth={2}
              strokeDasharray="7 5"
            />
            <text x={bx} y={(y1 + y2) / 2 - mh / 2 + mh * 0.38} textAnchor="middle" fontSize={fsS * 0.92} fontWeight={600} fill={P.muted} fontFamily={FONT}>
              po uproszczeniu
            </text>
            <text
              x={bx}
              y={(y1 + y2) / 2 - mh / 2 + mh * 0.78}
              textAnchor="middle"
              fontSize={Math.min(fsM, (bw - 16) / Math.max(1, (sk.wzor.length + 4) * 0.56))}
              fontWeight={700}
              fill={P.text}
              fontFamily={FONT}
            >
              y = {sk.wzor}
            </text>
            <line x1={bx} x2={bx} y1={(y1 + y2) / 2 + mh / 2 + 2} y2={yOut - tokH / 2 - 9} stroke={P.muted} strokeWidth={1.8} strokeDasharray="6 5" />
            <path d={`M${bx},${yOut - tokH / 2 - 2} l-6,-9 h12 Z`} fill={P.muted} />
          </g>
          {pastylka(bx, yOut, skOk ? `y ${wynikTxt(skV)}` : "—", skOk && stopNa ? P.warn : P.muted, {
            w: Math.min(bw, szer(skOk ? `y ${wynikTxt(skV)}` : "—")),
            dash: true,
          })}
        </SvgPart>
      )}

      {/* rachunek albo powód zatrzymania */}
      {!ukryj && (
        <SvgPart id="rachunek" anchor={[W - 22, yL1 - 18]}>
          <text
            x={W / 2}
            y={yL1}
            textAnchor="middle"
            fontSize={dopasuj(rozdziel ? linia1Txt : calaLinia, fs1, 0.56)}
            fontWeight={700}
            fill={stopNa ? P.warn : P.accent}
            fontFamily={FONT}
            pointerEvents="none"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {linia1}
            {powod && !rozdziel ? ` – ${powod}` : ""}
          </text>
          {rozdziel && (
            <text
              x={W / 2}
              y={yPowod}
              textAnchor="middle"
              fontSize={dopasuj(powod, fs1 * 0.92, 0.55)}
              fontWeight={700}
              fill={P.warn}
              fontFamily={FONT}
              pointerEvents="none"
            >
              {powod}
            </text>
          )}
          {linia2 && (
            <text
              x={W / 2}
              y={yL2}
              textAnchor="middle"
              fontSize={dopasuj(linia2, fsS, 0.53)}
              fontWeight={600}
              fill={P.muted}
              fontFamily={FONT}
              pointerEvents="none"
            >
              {linia2}
            </text>
          )}
        </SvgPart>
      )}

      {/* oś x: które liczby przechodzą przez obie maszyny */}
      {pokazOs && (
        <SvgPart id="dziedzina" anchor={[ax1 - 8, yAx - 40]}>
          <g pointerEvents="none" fontFamily={FONT}>
            <text x={ax0 - 6} y={yAx - 32} fontSize={fsS * 1.05} fontWeight={700} fill={P.accent}>
              dziedzina złożenia: {ko.dziedzina}
            </text>
            <line x1={ax0 - 10} x2={ax1 + 8} y1={yAx} y2={yAx} stroke={P.line} strokeWidth={1.6} />
            <path d={`M${ax1 + 14},${yAx} l-10,-5 v10 Z`} fill={P.line} />
            {ticks.map((v) => (
              <g key={v}>
                <line x1={AX(v)} x2={AX(v)} y1={yAx - 4} y2={yAx + 4} stroke={P.line} strokeWidth={1.2} />
                {(v % coIle === 0 || v === 0) && (
                  <text x={AX(v)} y={yAx + 20 * Math.max(1, fz * 0.9)} textAnchor="middle" fontSize={12.5 * fz} fill={P.muted}>
                    {liczba(v)}
                  </text>
                )}
              </g>
            ))}
            {ko.odcinki.map((o, i) => {
              const a = AX(Math.max(omin, o.od));
              const b = AX(Math.min(omax, o.do));
              if (b - a < 1) return null;
              const stop = o.typ !== "ok";
              const kto = o.typ === "stop1" ? n1 : n2;
              return (
                <g key={i}>
                  <line
                    x1={a}
                    x2={b}
                    y1={yAx}
                    y2={yAx}
                    stroke={stop ? P.warn : P.accent}
                    strokeWidth={stop ? 4 : 7}
                    strokeOpacity={stop ? 0.75 : 0.9}
                    strokeDasharray={stop ? "7 5" : undefined}
                    strokeLinecap="butt"
                  />
                  {stop && (
                    <text
                      x={(a + b) / 2}
                      y={yAx - 10}
                      textAnchor="middle"
                      fontSize={fsS * 0.92}
                      fontWeight={600}
                      fill={P.warn}
                      stroke={TLO}
                      strokeWidth={4}
                      paintOrder="stroke"
                    >
                      nie przechodzą przez {kto}
                    </text>
                  )}
                </g>
              );
            })}
            {ko.punkty.map((p, i) =>
              p.x >= omin && p.x <= omax ? (
                <g key={i}>
                  <circle
                    cx={AX(p.x)}
                    cy={yAx}
                    r={6.5}
                    fill={p.typ === "ok" ? P.accent : TLO}
                    stroke={p.typ === "ok" ? TLO : P.warn}
                    strokeWidth={p.typ === "ok" ? 2 : 2.6}
                  />
                  {p.typ !== "ok" && (
                    <text
                      x={Math.max(ax0 + 40, Math.min(ax1 - 40, AX(p.x)))}
                      y={yAx - 12 - i * 17 * fz}
                      textAnchor="middle"
                      fontSize={fsS * 0.92}
                      fontWeight={600}
                      fill={P.warn}
                      stroke={TLO}
                      strokeWidth={4}
                      paintOrder="stroke"
                    >
                      {wart(p.x).t} nie przechodzi przez {p.typ === "stop1" ? n1 : n2}
                    </text>
                  )}
                </g>
              ) : null,
            )}
          </g>
          {/* bieżące x */}
          {x >= omin && x <= omax && (
            <g pointerEvents="none">
              <path d={`M${AX(x)},${yAx + 5} l-7,11 h14 Z`} fill={stopNa ? P.warn : P.accent} />
            </g>
          )}
        </SvgPart>
      )}
      {pokazOs && (
        <g {...ustawX} role="slider" aria-label="Liczba x – kliknij albo przeciągnij po osi" aria-valuenow={x}>
          <rect x={ax0 - 10} y={yAx - 16} width={ax1 - ax0 + 20} height={40} fill="transparent" />
        </g>
      )}
    </SvgStage>
  );
}
