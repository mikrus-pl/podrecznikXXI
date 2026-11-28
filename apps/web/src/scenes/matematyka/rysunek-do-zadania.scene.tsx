/**
 * Rysunek paskowy do zadania tekstowego (SVG, kl. IV i V) – budowany krok po kroku.
 *
 * Trzy rodzaje rysunku, wybierane parametrem `zadanie`:
 *
 * 1. Łańcuch pasków (kl. IV: "bieg", "regal") – cztery kroki „detektywa matematycznego”:
 *    etap 1 – dane z treści jako karteczki (klik pokazuje, czy dana jest potrzebna; dana zbędna zostaje skreślona
 *             i nie trafia na rysunek) oraz pytanie,
 *    etap 2 – rysunek: paski równo od lewej; kawałek „o … więcej” w kolorze akcentu, kawałek „o … mniej” jako
 *             przerywany obrys, kopie innych pasków jaśniejsze; nieznane liczby to „?”, klamra z boku to pytanie,
 *    etap 3 – plan: podpisane działania liczone po kolei (`policz`), wyniki trafiają na paski,
 *    etap 4 – sprawdzenie: szacowanie i odpowiedź; przełącznik `blad` wstawia w rysunek typową pomyłkę
 *             (dodawanie zamiast odejmowania) – pasek, który miał być krótszy, wychodzi najdłuższy.
 * 2. Ułamek z reszty (kl. V: "trasa") – pasek całości i pod nim pasek reszty w tej samej skali:
 *    etap 1 – cała trasa, 2 – pierwszy ułamek całości i reszta, 3 – reszta dzielona na nowo, 4 – ułamek reszty
 *    i to, co zostało, 5 – jaką częścią CAŁOŚCI jest to, co zostało. Przełącznik `naiwnie` liczy drugi ułamek
 *    od całej trasy – kawałki wychodzą poza pasek (więcej niż całość).
 * 3. Zadanie „od końca” (kl. V: "zbiornik") – pasek o nieznanej długości podzielony na równe części:
 *    etap 1 – podział, 2 – części odlane, 3 – części, które zostały, i ich znana wielkość, 4 – jedna część,
 *    5 – cały zbiornik.
 *
 * Elementy (id → YAML `parts`):
 *   łańcuch: dane, pytanie, paski, klamra, plan, sprawdzenie;
 *   ułamki: calosc, pierwsza, reszta, druga, zostalo, zapis.
 * Stan (`params` / `state` / `controls`): zadanie ("bieg" | "regal" | "trasa" | "zbiornik"), etap,
 *   policz (łańcuch, etap 3: ile działań planu już policzono), blad (łańcuch, etap 4), naiwnie (ułamek z reszty).
 */
import { useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, type SceneState } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 470;
const X0 = 22;
const INK = "#0b0a1c";
const NB = " ";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const fit = (text: string, maxW: number, fs: number, k = 0.56) => Math.min(fs, maxW / Math.max(1, text.length * k));
const num = (scene: SceneState, key: string, d: number) => {
  const raw = scene.state[key];
  const v = Number(raw);
  return raw === undefined || raw === null || !Number.isFinite(v) ? d : v;
};

/* ───────────────────────── dane zadań ───────────────────────── */

type Kind = "pelny" | "kopia" | "plus" | "brak" | "blad";
interface Seg {
  len: number;
  kind: Kind;
  /** kopia: numer paska, z którego pochodzi (kolor) */
  ref?: number;
  lab?: string;
}
interface Dzialanie {
  co: string;
  dz: string;
  w: string;
}
interface Wiersz {
  nazwa: string;
  wart: number;
  seg: Seg[];
  plan?: Dzialanie;
}
interface Lancuch {
  typ: "lancuch";
  dane: { t: string; opis: string; zbedna?: boolean }[];
  pytanie: string;
  wiersze: Wiersz[];
  suma: Dzialanie & { wart: number; szac: string; odp: string };
  blad?: { wiersz: number; seg: Seg[]; wart: number; plan: Dzialanie; suma: Dzialanie & { wart: number }; opis: [string, string] };
}
interface ZReszty {
  typ: "reszta";
  calosc: number;
  jedn: string;
  co: string;
  n1: number;
  d1: number;
  n2: number;
  d2: number;
  lab: [string, string, string];
  /** linie zapisu dla etapów 1–5 */
  linie: string[][];
  naiwnie: string[];
}
interface OdKonca {
  typ: "odkonca";
  d: number;
  n: number;
  zostalo: number;
  jedn: string;
  co: string;
  lab: [string, string];
  linie: string[][];
}

const ZADANIA: Record<string, Lancuch | ZReszty | OdKonca> = {
  bieg: {
    typ: "lancuch",
    dane: [
      { t: "I–III: 245", opis: "245 – potrzebna: tylu uczniów z klas I–III" },
      { t: "IV–VI: o 68 więcej", opis: "o 68 więcej – potrzebna: porównanie z I–III" },
      { t: "dorośli: o 95 mniej", opis: "o 95 mniej – potrzebna: porównanie z IV–VI" },
      { t: "dystans: 2 km", opis: "2 km – dana zbędna: nic nie mówi o liczbie osób", zbedna: true },
    ],
    pytanie: "Pytanie: ilu uczestników pobiegło łącznie?",
    wiersze: [
      { nazwa: "klasy I–III", wart: 245, seg: [{ len: 245, kind: "pelny" }] },
      {
        nazwa: "klasy IV–VI",
        wart: 313,
        seg: [
          { len: 245, kind: "kopia", ref: 0, lab: "tyle, co I–III" },
          { len: 68, kind: "plus", lab: "+ 68" },
        ],
        plan: { co: "klasy IV–VI", dz: "245 + 68", w: "313" },
      },
      {
        nazwa: "dorośli",
        wart: 218,
        seg: [
          { len: 218, kind: "pelny" },
          { len: 95, kind: "brak", lab: "− 95" },
        ],
        plan: { co: "dorośli", dz: "313 − 95", w: "218" },
      },
    ],
    suma: {
      co: "razem",
      dz: "245 + 313 + 218",
      w: "776",
      wart: 776,
      szac: "szacowanie: 250 + 300 + 220 = 770 ✓",
      odp: "Odpowiedź: 776 uczestników.",
    },
    blad: {
      wiersz: 2,
      seg: [
        { len: 313, kind: "kopia", ref: 1, lab: "tyle, co IV–VI" },
        { len: 95, kind: "blad", lab: "+ 95" },
      ],
      wart: 408,
      plan: { co: "dorośli", dz: "313 + 95", w: "408" },
      suma: { co: "razem", dz: "245 + 313 + 408", w: "966", wart: 966 },
      opis: ["Miało być o 95 MNIEJ niż w klasach IV–VI,", "a pasek dorosłych wyszedł najdłuższy!"],
    },
  },
  regal: {
    typ: "lancuch",
    dane: [
      { t: "górna: 86", opis: "86 – potrzebna: tyle książek na górnej półce" },
      { t: "środkowa: o 19 mniej", opis: "o 19 mniej – potrzebna: porównanie z górną" },
      { t: "dolna: górna + środkowa", opis: "potrzebna: dolna to dwie półki razem" },
    ],
    pytanie: "Pytanie: ile książek na trzech półkach?",
    wiersze: [
      { nazwa: "górna półka", wart: 86, seg: [{ len: 86, kind: "pelny" }] },
      {
        nazwa: "środkowa półka",
        wart: 67,
        seg: [
          { len: 67, kind: "pelny" },
          { len: 19, kind: "brak", lab: "− 19" },
        ],
        plan: { co: "środkowa", dz: "86 − 19", w: "67" },
      },
      {
        nazwa: "dolna półka",
        wart: 153,
        seg: [
          { len: 86, kind: "kopia", ref: 0, lab: "górna" },
          { len: 67, kind: "kopia", ref: 1, lab: "środkowa" },
        ],
        plan: { co: "dolna", dz: "86 + 67", w: "153" },
      },
    ],
    suma: { co: "razem", dz: "86 + 67 + 153", w: "306", wart: 306, szac: "szacowanie: 90 + 70 + 160 = 320 ✓", odp: "Odpowiedź: 306 książek." },
  },
  trasa: {
    typ: "reszta",
    calosc: 36,
    jedn: "km",
    co: "cała trasa",
    n1: 1,
    d1: 3,
    n2: 3,
    d2: 4,
    lab: ["przed przerwą", "po przerwie", "do mety"],
    linie: [
      ["Jeden pasek to cała trasa: 36 km."],
      ["36 km : 3 = 12 km – przed przerwą", "zostaje 36 − 12 = 24 km"],
      ["Pozostałą drogę dzielimy na nowo:", "24 km : 4 = 6 km"],
      ["po przerwie: 3 · 6 = 18 km", "do mety: 24 − 18 = 6 km"],
      ["6 km to 2 z 12 równych części trasy"],
    ],
    naiwnie: ["12 km + 27 km = 39 km", "To więcej niż cała trasa (36 km)!"],
  },
  zbiornik: {
    typ: "odkonca",
    d: 7,
    n: 3,
    zostalo: 28,
    // „l” w kroju bezszeryfowym wygląda jak jedynka („28 l” czyta się jak 281), dlatego jednostka słownie
    jedn: "litrów",
    co: "cały zbiornik",
    lab: ["odlano", "zostało"],
    linie: [
      ["Pełny zbiornik dzielimy na 7 równych części."],
      ["Odlano 3 z 7 części."],
      ["Zostały 4 części – to 28 litrów.", "Ile litrów ma jedna część?"],
      ["jedna część: 28 : 4 = 7 litrów"],
      ["jedna część: 28 : 4 = 7 litrów", "cały zbiornik: 7 · 7 = 49 litrów"],
    ],
  },
};

/* ───────────────────────── wspólne klocki rysunku ───────────────────────── */

function Frac({ x, y, n, d, fs = 16, fill = P.text }: { x: number; y: number; n: number | string; d: number | string; fs?: number; fill?: string }) {
  const w = Math.max(String(n).length, String(d).length) * fs * 0.62 + 5;
  return (
    <g pointerEvents="none">
      <text x={x} y={y - 4} textAnchor="middle" fontSize={fs} fontWeight={800} fill={fill} fontFamily={FONT}>
        {n}
      </text>
      <line x1={x - w / 2} x2={x + w / 2} y1={y + 1} y2={y + 1} stroke={fill} strokeWidth={1.8} />
      <text x={x} y={y + fs * 0.86 + 3} textAnchor="middle" fontSize={fs} fontWeight={800} fill={fill} fontFamily={FONT}>
        {d}
      </text>
    </g>
  );
}

/** Klamra pozioma: `dir = 1` – pod czymś (ramiona w górę), `dir = -1` – nad czymś (ramiona w dół). */
const klamra = (xa: number, xb: number, y: number, dir: 1 | -1) => `M ${xa} ${y - 8 * dir} V ${y} H ${xb} V ${y - 8 * dir}`;

function Linie({ lines, y, W, fill, bold = 0 }: { lines: string[]; y: number; W: number; fill: string; bold?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <text
          key={i}
          x={W / 2}
          y={y + i * 31}
          textAnchor="middle"
          fontSize={fit(l, W - 30, i === bold ? 20 : 18)}
          fontWeight={i === bold ? 800 : 600}
          fill={i === bold ? fill : P.text}
          fontFamily={FONT}
        >
          {l}
        </text>
      ))}
    </>
  );
}

/* ───────────────────────── 1. łańcuch pasków ───────────────────────── */

const ROWC = [P.y, P.x, "#cdc9e2"] as const;

function RysunekLancuch({ z }: { z: Lancuch }) {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const motion = scene.motion > 0;
  const X1 = W - 22;
  const n = z.wiersze.length;
  const etap = clamp(Math.round(num(scene, "etap", 4)), 1, 4);
  const policz = etap >= 4 ? n : etap === 3 ? clamp(Math.round(num(scene, "policz", 0)), 0, n) : 0;
  const blad = etap >= 4 && !!scene.state.blad && z.blad ? z.blad : null;
  const [wyb, setWyb] = useState<number | null>(null);
  const [odl, setOdl] = useState<ReadonlySet<number>>(new Set());

  /* karteczki z danymi – układ w rzędach */
  const fsChip = 16;
  const chipW = (t: string) => t.length * fsChip * 0.57 + 26;
  const rows: { i: number; x: number; w: number }[][] = [[]];
  let cx = 0;
  z.dane.forEach((dn, i) => {
    const w = chipW(dn.t);
    if (cx > 0 && cx + w > X1 - X0) {
      rows.push([]);
      cx = 0;
    }
    rows[rows.length - 1]!.push({ i, x: cx, w });
    cx += w + 8;
  });
  const yQ = 16 + rows.length * 38 + 14;
  const yB = yQ + 14;
  const rowH = 56;
  const T = 26;
  const yP = yB + n * rowH + 20;

  const segs = (i: number) => (blad && blad.wiersz === i ? blad.seg : z.wiersze[i]!.seg);
  const total = (i: number) => segs(i).reduce((s, g) => s + g.len, 0);
  const maxLen = Math.max(...z.wiersze.map((_, i) => total(i)));
  const XB1 = X1 - 58;
  const [sp, grow] = useTween([(XB1 - X0) / maxLen, etap >= 2 ? 1 : 0], 6, motion) as [number, number];
  const znana = (i: number) => i === 0 || policz >= i;
  const wart = (i: number) => (blad && blad.wiersz === i ? blad.wart : z.wiersze[i]!.wart);
  const sumaZnana = policz >= n;
  const sumaTxt = sumaZnana ? liczba(blad ? blad.suma.wart : z.suma.wart) : "?";

  const klik = (i: number) => {
    if (etap !== 1) return;
    setWyb(i);
    if (z.dane[i]!.zbedna) setOdl((s) => (s.has(i) ? s : new Set([...s, i])));
  };
  const maZbedne = z.dane.some((d) => d.zbedna);
  const hint =
    wyb !== null ? z.dane[wyb]!.opis : maZbedne ? "Kliknij daną, która nie jest potrzebna." : "Wszystkie dane są potrzebne – kliknij i sprawdź.";

  const planLine = (k: number): { t: string; c: string; b: boolean } => {
    // k = 1 … n: paski 1 … n−1, potem suma
    const src = k < n ? (blad && blad.wiersz === k ? blad.plan : z.wiersze[k]!.plan!) : blad ? blad.suma : z.suma;
    const done = policz >= k;
    const zle = !!blad && (k === blad.wiersz || k === n);
    return {
      t: done ? `${k}. ${src.co}: ${src.dz} = ${src.w}` : `${k}. ${src.co}: ?`,
      c: zle ? P.warn : !done ? P.muted : etap === 3 && k === policz ? P.accent : P.text,
      b: done,
    };
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${z.pytanie} Etap ${etap} z 4.`}>
      {/* dane z treści */}
      <SvgPart id="dane" anchor={[X1 - 6, 30]}>
        {rows.map((row, ri) => {
          const rw = row.reduce((s, c) => s + c.w, 0) + (row.length - 1) * 8;
          const off = X0 + (X1 - X0 - rw) / 2;
          return row.map((c) => {
            const dn = z.dane[c.i]!;
            const skresl = !!dn.zbedna && (etap >= 2 || odl.has(c.i));
            const x = off + c.x;
            const y = 16 + ri * 38;
            return (
              <g
                key={c.i}
                role="button"
                aria-label={dn.t}
                onClick={(e) => {
                  if (etap !== 1) return;
                  e.stopPropagation();
                  klik(c.i);
                }}
                style={{ cursor: etap === 1 ? "pointer" : "default" }}
                opacity={skresl ? 0.55 : 1}
              >
                <rect
                  x={x}
                  y={y}
                  width={c.w}
                  height={30}
                  rx={15}
                  fill={P.panel}
                  stroke={skresl ? P.warn : wyb === c.i && etap === 1 ? P.accent : P.faint}
                  strokeWidth={1.6}
                />
                <text
                  x={x + c.w / 2}
                  y={y + 20}
                  textAnchor="middle"
                  fontSize={fsChip}
                  fontWeight={600}
                  fill={skresl ? P.warn : P.text}
                  fontFamily={FONT}
                  textDecoration={skresl ? "line-through" : undefined}
                >
                  {dn.t}
                </text>
              </g>
            );
          });
        })}
      </SvgPart>

      <SvgPart id="pytanie" anchor={[X0 + 8, yQ - 6]}>
        <text x={W / 2} y={yQ} textAnchor="middle" fontSize={fit(z.pytanie, W - 40, 17)} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {z.pytanie}
        </text>
      </SvgPart>

      {etap === 1 && (
        <g>
          <text
            x={W / 2}
            y={yB + 30}
            textAnchor="middle"
            fontSize={fit(hint, W - 30, 18)}
            fontWeight={700}
            fill={wyb !== null && z.dane[wyb]!.zbedna ? P.warn : P.text}
            fontFamily={FONT}
          >
            {hint}
          </text>
          {/* zapowiedź kroku 2: puste miejsca na paski */}
          <g pointerEvents="none">
            {z.wiersze.map((wr, i) => (
              <g key={i}>
                <text x={X0} y={yB + 78 + i * rowH - 8} fontSize={15} fill={P.dim} fontFamily={FONT}>
                  {wr.nazwa}
                </text>
                <rect
                  x={X0 + 1}
                  y={yB + 78 + i * rowH}
                  width={XB1 - X0 - 2}
                  height={T}
                  rx={5}
                  fill="none"
                  stroke={P.faint}
                  strokeWidth={1.4}
                  strokeDasharray="6 6"
                />
              </g>
            ))}
            <text x={(X0 + XB1) / 2} y={yB + 78 + rowH + T / 2 + 5} textAnchor="middle" fontSize={15} fill={P.dim} fontFamily={FONT}>
              tu w kroku 2 powstanie rysunek
            </text>
          </g>
        </g>
      )}

      {/* paski */}
      <SvgPart id="paski" anchor={[X0 + 12, yB + 36]}>
        {grow > 0.01 &&
          z.wiersze.map((wr, i) => {
            const y = yB + i * rowH + 24;
            let x = X0;
            const zle = !!blad && blad.wiersz === i;
            return (
              <g key={i} opacity={Math.min(1, grow * 1.4)}>
                <text x={X0} y={y - 8} fontSize={16} fontFamily={FONT}>
                  <tspan fill={zle ? P.warn : P.muted} fontWeight={600}>
                    {wr.nazwa}
                  </tspan>
                  <tspan dx={10} fill={zle ? P.warn : znana(i) ? P.text : P.accent} fontWeight={800}>
                    {znana(i) ? liczba(wart(i)) : "?"}
                  </tspan>
                </text>
                {segs(i).map((g, j) => {
                  const w = g.len * sp * grow;
                  const x0 = x;
                  x += w;
                  const col =
                    g.kind === "kopia"
                      ? ROWC[g.ref ?? 0]!
                      : g.kind === "plus" || g.kind === "brak"
                        ? P.accent
                        : g.kind === "blad"
                          ? P.warn
                          : ROWC[i]!;
                  const labFs = 15;
                  const showLab = !!g.lab && w >= g.lab.length * labFs * 0.56 + 8;
                  return (
                    <g key={j}>
                      <rect
                        x={x0 + 0.8}
                        y={y}
                        width={Math.max(0.5, w - 1.6)}
                        height={T}
                        rx={4}
                        fill={g.kind === "brak" ? "none" : col}
                        fillOpacity={g.kind === "kopia" ? 0.42 : 0.92}
                        stroke={g.kind === "brak" || g.kind === "kopia" ? col : "none"}
                        strokeWidth={1.6}
                        strokeDasharray={g.kind === "brak" ? "5 4" : undefined}
                      />
                      {showLab && (
                        <text
                          x={x0 + w / 2}
                          y={y + T / 2 + 5}
                          textAnchor="middle"
                          fontSize={labFs}
                          fontWeight={700}
                          fill={g.kind === "brak" ? P.accent : g.kind === "kopia" ? P.text : INK}
                          fontFamily={FONT}
                        >
                          {g.lab}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
      </SvgPart>

      {/* klamra z pytaniem */}
      <SvgPart id="klamra" anchor={[X1 - 8, yB + 8]}>
        {grow > 0.5 && (
          <g opacity={(grow - 0.5) * 2}>
            <path
              d={`M ${XB1 + 8} ${yB + 24} h 9 V ${yB + (n - 1) * rowH + 24 + T} h -9`}
              fill="none"
              stroke={blad ? P.warn : P.accent}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <text
              x={XB1 + 24}
              y={yB + ((n - 1) * rowH + T) / 2 + 24 + 7}
              fontSize={sumaTxt.length > 3 ? 16 : 19}
              fontWeight={800}
              fill={blad ? P.warn : P.accent}
              fontFamily={FONT}
            >
              {sumaTxt}
            </text>
          </g>
        )}
      </SvgPart>

      {/* plan: podpisane działania */}
      <SvgPart id="plan" anchor={[X1 - 8, yP + 6]}>
        {etap >= 3 &&
          Array.from({ length: n }, (_, j) => {
            const ln = planLine(j + 1);
            return (
              <text key={j} x={X0 + 4} y={yP + j * 25} fontSize={fit(ln.t, W - 60, 17)} fontWeight={ln.b ? 700 : 500} fill={ln.c} fontFamily={FONT}>
                {ln.t}
              </text>
            );
          })}
      </SvgPart>

      {/* sprawdzenie i odpowiedź */}
      <SvgPart id="sprawdzenie" anchor={[X1 - 8, yP + n * 25 + 10]}>
        {etap >= 4 &&
          (blad ? blad.opis : [z.suma.szac, z.suma.odp]).map((l, i) => (
            <text
              key={i}
              x={X0 + 4}
              y={yP + n * 25 + 12 + i * 25}
              fontSize={fit(l, W - 40, 17)}
              fontWeight={i === 0 || blad ? 800 : 600}
              fill={blad ? P.warn : i === 0 ? P.accent : P.text}
              fontFamily={FONT}
            >
              {l}
            </text>
          ))}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── 2. ułamek z reszty ───────────────────────── */

const nwd = (a: number, b: number): number => (b === 0 ? a : nwd(b, a % b));

function RysunekReszty({ z }: { z: ZReszty }) {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 370, 900);
  const motion = scene.motion > 0;
  const X1 = W - 22;
  const etap = clamp(Math.round(num(scene, "etap", 5)), 1, 5);
  const naiwnie = !!scene.state.naiwnie && etap >= 2;
  const j = NB + z.jedn;

  const cz1 = (z.calosc * z.n1) / z.d1;
  const reszta = z.calosc - cz1;
  const kaw = reszta / z.d2;
  const cz2 = kaw * z.n2;
  const zost = reszta - cz2;
  const naiw = (z.calosc * z.n2) / z.d2;
  const maxU = naiwnie ? Math.max(z.calosc, cz1 + naiw) : z.calosc;
  const [sp, e3, e4, e5] = useTween(
    [(X1 - X0) / maxU, etap >= 3 && !naiwnie ? 1 : 0, etap >= 4 && !naiwnie ? 1 : 0, etap >= 5 && !naiwnie ? 1 : 0],
    6,
    motion,
  ) as [number, number, number, number];
  const x = (u: number) => X0 + u * sp;

  const T = 46;
  const y1 = 68;
  const y2 = 204;
  const cells = z.d1 * z.d2;
  const zostN = (z.d1 - z.n1) * (z.d2 - z.n2);
  const g = nwd(zostN, cells);
  const lines = naiwnie ? z.naiwnie : z.linie[etap - 1]!;
  const lab2 = `${z.lab[1]}: ${liczba(cz2)}${j}`;
  const lab3 = `${z.lab[2]}: ${liczba(zost)}${j}`;
  const calTxt = `${z.co}: ${liczba(z.calosc)}${j}`;
  const resztaTxt = `pozostała droga: ${liczba(reszta)}${j}`;
  const yL = naiwnie ? 236 : 348;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${calTxt}. ${lines.join(" ")}`}>
      {/* cała trasa */}
      <SvgPart id="calosc" anchor={[X0 + 14, y1 - 26]}>
        <path d={klamra(x(0), x(z.calosc), y1 - 14, -1)} fill="none" stroke={P.line} strokeWidth={1.8} />
        <text x={(x(0) + x(z.calosc)) / 2} y={y1 - 24} textAnchor="middle" fontSize={17} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {calTxt}
        </text>
        <rect x={x(0)} y={y1} width={x(z.calosc) - x(0)} height={T} rx={5} fill={P.grid} stroke={P.line} strokeWidth={1.8} />
        {etap >= 2 &&
          Array.from({ length: z.d1 - 1 }, (_, k) => (
            <line
              key={k}
              x1={x(((k + 1) * z.calosc) / z.d1)}
              x2={x(((k + 1) * z.calosc) / z.d1)}
              y1={y1}
              y2={y1 + T}
              stroke={P.line}
              strokeWidth={1.5}
              opacity={1 - 0.6 * e5}
            />
          ))}
      </SvgPart>

      {/* pierwszy ułamek całości */}
      <SvgPart id="pierwsza" anchor={[x(cz1 / 2) + 34, y1 + T + 26]}>
        {etap >= 2 && (
          <g>
            <rect x={x(0) + 1} y={y1 + 1} width={x(cz1) - x(0) - 2} height={T - 2} rx={4} fill={P.y} fillOpacity={0.92} />
            <Frac x={x(cz1 / 2)} y={y1 + T / 2 - 3} n={z.n1} d={z.d1} fs={15} fill={INK} />
            <text x={x(cz1 / 2)} y={y1 + T + 22} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.y} fontFamily={FONT}>
              {liczba(cz1)}
              {j}
            </text>
          </g>
        )}
      </SvgPart>

      {/* reszta: klamra pod paskiem i drugi pasek w tej samej skali */}
      <SvgPart id="reszta" anchor={[x(cz1) + 16, y2 - 22]}>
        {etap >= 2 && !naiwnie && (
          <g>
            <path d={klamra(x(cz1), x(z.calosc), y1 + T + 14, 1)} fill="none" stroke={P.muted} strokeWidth={1.8} opacity={1 - 0.55 * e5} />
            <text
              x={Math.max(x((cz1 + z.calosc) / 2), x(cz1) + resztaTxt.length * 4.6)}
              y={y1 + T + 38}
              textAnchor="middle"
              fontSize={fit(resztaTxt, x(z.calosc) - x(cz1) + 60, 16)}
              fontWeight={700}
              fill={P.muted}
              fontFamily={FONT}
              opacity={1 - 0.55 * e5}
            >
              {resztaTxt}
            </text>
          </g>
        )}
        {e3 > 0.02 && (
          <g opacity={e3}>
            <line x1={x(cz1)} x2={x(cz1)} y1={y1 + T + 44} y2={y2} stroke={P.faint} strokeWidth={1.5} strokeDasharray="4 5" />
            <line x1={x(z.calosc)} x2={x(z.calosc)} y1={y1 + T + 14} y2={y2} stroke={P.faint} strokeWidth={1.5} strokeDasharray="4 5" />
            <rect x={x(cz1)} y={y2} width={x(z.calosc) - x(cz1)} height={T} rx={5} fill={P.grid} stroke={P.line} strokeWidth={1.8} />
            {Array.from({ length: z.d2 }, (_, k) => {
              const xa = x(cz1 + k * kaw);
              const xb = x(cz1 + (k + 1) * kaw);
              const wypelnij = e4 > 0.02;
              const kol = k < z.n2 ? P.x : P.accent;
              const txt = xb - xa >= 54 ? `${liczba(kaw)}${j}` : liczba(kaw);
              return (
                <g key={k}>
                  {wypelnij && <rect x={xa + 1} y={y2 + 1} width={xb - xa - 2} height={T - 2} rx={4} fill={kol} fillOpacity={0.92 * e4} />}
                  {k > 0 && <line x1={xa} x2={xa} y1={y2} y2={y2 + T} stroke={P.line} strokeWidth={1.5} />}
                  <text
                    x={(xa + xb) / 2}
                    y={y2 + T / 2 + 6}
                    textAnchor="middle"
                    fontSize={16}
                    fontWeight={700}
                    fill={e4 > 0.5 ? INK : P.text}
                    fontFamily={FONT}
                  >
                    {txt}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </SvgPart>

      {/* ułamek reszty */}
      <SvgPart id="druga" anchor={[x(cz1 + cz2 / 2) - 40, y2 + T + 24]}>
        {e4 > 0.02 && (
          <g opacity={e4}>
            <path d={klamra(x(cz1), x(cz1 + cz2), y2 + T + 12, 1)} fill="none" stroke={P.x} strokeWidth={1.8} />
            <text
              x={x(cz1 + cz2 / 2)}
              y={y2 + T + 34}
              textAnchor="middle"
              fontSize={fit(lab2, x(cz1 + cz2) - x(cz1) + 40, 16)}
              fontWeight={700}
              fill={P.x}
              fontFamily={FONT}
            >
              {lab2}
            </text>
          </g>
        )}
        {e5 > 0.02 && (
          <rect
            x={x(cz1) + 1}
            y={y1 + 1}
            width={x(cz1 + cz2) - x(cz1) - 2}
            height={T - 2}
            rx={4}
            fill={P.x}
            fillOpacity={0.85 * e5}
            pointerEvents="none"
          />
        )}
        {naiwnie && (
          <g>
            <rect x={x(cz1) + 1} y={y1 + 1} width={x(z.calosc) - x(cz1) - 2} height={T - 2} rx={4} fill={P.warn} fillOpacity={0.55} />
            <rect
              x={x(z.calosc)}
              y={y1 + 1}
              width={x(cz1 + naiw) - x(z.calosc)}
              height={T - 2}
              rx={4}
              fill={P.warn}
              fillOpacity={0.9}
              stroke={P.warn}
              strokeWidth={1.6}
              strokeDasharray="5 4"
            />
            <line x1={x(z.calosc)} x2={x(z.calosc)} y1={y1 - 8} y2={y1 + T + 8} stroke={P.text} strokeWidth={2.4} />
            <Frac x={x(cz1 + naiw / 2)} y={y1 + T / 2 - 3} n={z.n2} d={z.d2} fs={15} fill={INK} />
            <path d={klamra(x(cz1), x(cz1 + naiw), y1 + T + 14, 1)} fill="none" stroke={P.warn} strokeWidth={1.8} />
            <text x={x(cz1 + naiw / 2)} y={y1 + T + 38} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.warn} fontFamily={FONT}>
              {`${liczba(naiw)}${j} – aż za metę!`}
            </text>
          </g>
        )}
      </SvgPart>

      {/* to, co zostało – i jaka to część całości */}
      <SvgPart id="zostalo" anchor={[X1 - 14, y2 + T + 52]}>
        {e4 > 0.02 && (
          <text x={X1} y={y2 + T + 60} textAnchor="end" fontSize={17} fontWeight={800} fill={P.accent} fontFamily={FONT} opacity={e4}>
            {lab3}
          </text>
        )}
        {e5 > 0.02 && (
          <g opacity={e5}>
            <rect
              x={x(z.calosc - zost) + 1}
              y={y1 + 1}
              width={x(z.calosc) - x(z.calosc - zost) - 2}
              height={T - 2}
              rx={4}
              fill={P.accent}
              fillOpacity={0.94}
            />
            <Frac x={x(z.calosc - zost / 2)} y={y1 + T / 2 - 3} n={zostN / g} d={cells / g} fs={15} fill={INK} />
          </g>
        )}
      </SvgPart>

      {/* drobna podziałka całości (etap 5) – na wierzchu wypełnień */}
      {e5 > 0.02 && (
        <g pointerEvents="none" opacity={e5}>
          {Array.from({ length: cells - 1 }, (_, k) => (
            <line
              key={k}
              x1={x(((k + 1) * z.calosc) / cells)}
              x2={x(((k + 1) * z.calosc) / cells)}
              y1={y1 + 1}
              y2={y1 + T - 1}
              stroke={INK}
              strokeWidth={1.2}
              opacity={0.55}
            />
          ))}
        </g>
      )}

      {/* zapis */}
      <SvgPart id="zapis" anchor={[X1 - 8, yL - 8]}>
        <Linie lines={lines} y={yL} W={W} fill={naiwnie ? P.warn : P.accent} />
        {naiwnie && (
          <g>
            <Frac x={X0 + 22} y={yL + 76} n={z.n2} d={z.d2} fs={15} fill={P.muted} />
            <text
              x={X0 + 42}
              y={yL + 82}
              fontSize={fit("dotyczy pozostałej drogi, nie całej trasy", W - 90, 16)}
              fontWeight={600}
              fill={P.muted}
              fontFamily={FONT}
            >
              dotyczy pozostałej drogi, nie całej trasy
            </text>
          </g>
        )}
        {etap >= 5 && !naiwnie && (
          <g opacity={e5}>
            <Frac x={W / 2 - 92} y={yL + 44} n={zostN} d={cells} fs={17} fill={P.accent} />
            <text x={W / 2 - 66} y={yL + 51} fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT}>
              =
            </text>
            <Frac x={W / 2 - 34} y={yL + 44} n={zostN / g} d={cells / g} fs={17} fill={P.accent} />
            <text x={W / 2 - 14} y={yL + 51} fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT}>
              {z.co === "cała trasa" ? "całej trasy" : "całości"}
            </text>
          </g>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── 3. zadanie „od końca” ───────────────────────── */

const HK = 370; // rysunek „od końca” jest niższy – jeden pasek

function RysunekOdKonca({ z }: { z: OdKonca }) {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, HK, 370, 900);
  const motion = scene.motion > 0;
  const X1 = W - 22;
  const etap = clamp(Math.round(num(scene, "etap", 5)), 1, 5);
  const j = NB + z.jedn;
  const czesc = z.zostalo / (z.d - z.n);
  const calosc = czesc * z.d;
  const [e2, e3, e4, e5] = useTween([etap >= 2 ? 1 : 0, etap >= 3 ? 1 : 0, etap >= 4 ? 1 : 0, etap >= 5 ? 1 : 0], 6, motion) as [
    number,
    number,
    number,
    number,
  ];
  const pw = (X1 - X0) / z.d;
  const x = (k: number) => X0 + k * pw;
  const T = 56;
  const y1 = 86;
  const calTxt = etap >= 5 ? `${z.co}: ${liczba(calosc)}${j}` : `${z.co}: ?`;
  const lines = z.linie[etap - 1]!;
  const odlTxt = z.lab[0];
  const zosTxt = `${z.lab[1]}: ${liczba(z.zostalo)}${j}`;

  const kawalki: ReactNode[] = [];
  for (let k = 0; k < z.d; k++) {
    const odlany = k < z.n;
    kawalki.push(
      <g key={k}>
        {!odlany && e3 > 0.02 && <rect x={x(k) + 1} y={y1 + 1} width={pw - 2} height={T - 2} rx={4} fill={P.x} fillOpacity={0.9 * e3} />}
        {odlany && e2 > 0.02 && (
          <g opacity={e2}>
            <rect x={x(k) + 1} y={y1 + 1} width={pw - 2} height={T - 2} rx={4} fill={P.muted} fillOpacity={0.16} />
            <line x1={x(k) + 7} x2={x(k) + pw - 7} y1={y1 + T - 8} y2={y1 + 8} stroke={P.muted} strokeWidth={2} opacity={1 - 0.65 * e4} />
          </g>
        )}
        {k > 0 && <line x1={x(k)} x2={x(k)} y1={y1} y2={y1 + T} stroke={P.line} strokeWidth={1.5} />}
        {e4 > 0.02 && (
          <text
            x={x(k) + pw / 2}
            y={y1 + T / 2 + 6}
            textAnchor="middle"
            fontSize={17}
            fontWeight={800}
            fill={odlany ? P.text : INK}
            fontFamily={FONT}
            opacity={e4}
          >
            {liczba(czesc)}
          </text>
        )}
      </g>,
    );
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${HK}`} role="img" aria-label={`${calTxt}. ${lines.join(" ")}`}>
      <SvgPart id="calosc" anchor={[X0 + 14, y1 - 40]}>
        <path d={klamra(x(0), x(z.d), y1 - 14, -1)} fill="none" stroke={e5 > 0.5 ? P.accent : P.line} strokeWidth={1.8} />
        <text x={(X0 + X1) / 2} y={y1 - 26} textAnchor="middle" fontSize={18} fontWeight={800} fill={e5 > 0.5 ? P.accent : P.text} fontFamily={FONT}>
          {calTxt}
        </text>
        <rect x={X0} y={y1} width={X1 - X0} height={T} rx={5} fill={P.grid} stroke={P.line} strokeWidth={1.8} />
      </SvgPart>

      <SvgPart id="pierwsza" anchor={[x(z.n / 2) + 44, y1 + T + 30]}>
        {kawalki.slice(0, z.n)}
        {e2 > 0.02 && (
          <g opacity={e2} pointerEvents="none">
            <path d={klamra(x(0), x(z.n), y1 + T + 14, 1)} fill="none" stroke={P.muted} strokeWidth={1.8} />
            <text x={x(z.n / 2) - 12} y={y1 + T + 46} textAnchor="end" fontSize={16} fontWeight={700} fill={P.muted} fontFamily={FONT}>
              {odlTxt}
            </text>
            <Frac x={x(z.n / 2) + 6} y={y1 + T + 40} n={z.n} d={z.d} fs={15} fill={P.muted} />
          </g>
        )}
      </SvgPart>

      <SvgPart id="reszta" anchor={[X1 - 14, y1 + T + 30]}>
        {kawalki.slice(z.n)}
        {e3 > 0.02 && (
          <g opacity={e3} pointerEvents="none">
            <path d={klamra(x(z.n), x(z.d), y1 + T + 14, 1)} fill="none" stroke={P.x} strokeWidth={1.8} />
            <text x={x((z.n + z.d) / 2)} y={y1 + T + 40} textAnchor="middle" fontSize={17} fontWeight={800} fill={P.x} fontFamily={FONT}>
              {zosTxt}
            </text>
          </g>
        )}
      </SvgPart>

      <SvgPart id="zapis" anchor={[X1 - 8, 266]}>
        <Linie lines={lines} y={278} W={W} fill={P.accent} bold={lines.length - 1} />
      </SvgPart>
    </SvgStage>
  );
}

export default function RysunekDoZadania() {
  const scene = useScene();
  const id = String(scene.state.zadanie ?? "bieg");
  const z = ZADANIA[id] ?? ZADANIA.bieg!;
  if (z.typ === "lancuch") return <RysunekLancuch key={id} z={z} />;
  if (z.typ === "reszta") return <RysunekReszty key={id} z={z} />;
  return <RysunekOdKonca key={id} z={z} />;
}
