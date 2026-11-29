/**
 * Twierdzenie Pitagorasa – układanka, kwadraty na bokach, twierdzenie odwrotne, kratki i zastosowania (SVG).
 *
 * Tryby (`tryb`):
 * - "ukladanka": duży kwadrat o boku a + b i cztery jednakowe trójkąty prostokątne. Suwak `przesun` (0–100) płynnie
 *   przesuwa trzy trójkąty (samo przesunięcie, bez obracania) z układu „cztery narożniki” (puste pole = kwadrat c²)
 *   do układu „dwa prostokąty” (puste pola = a² i b²). Puste pole liczone jest cały czas: (a + b)² − 4 · ½ab.
 * - "kwadraty": trójkąt prostokątny o przyprostokątnych a, b i kwadraty zbudowane na trzech bokach (z kratkami
 *   jednostkowymi, gdy bok jest liczbą całkowitą); rachunek a² + b² = c².
 * - "odwrotne": trzy dowolne boki a, b, c – scena sama bierze najdłuższy jako kandydata na przeciwprostokątną,
 *   buduje trójkąt i porównuje sumę kwadratów dwóch krótszych z kwadratem najdłuższego (kąt prosty / ostry / rozwarty).
 * - "kratki": układ współrzędnych, punkty A i B (do przeciągania), ruch poziomy Δx, pionowy Δy i długość odcinka.
 * - "praktyka": `obiekt` = "drabina" | "dach" | "ekran" – sytuacja z życia z ukrytym trójkątem prostokątnym.
 * - "figura": `figura` = "rownoramienny" | "romb" | "trapez" – ukryty trójkąt prostokątny w figurze.
 *
 * Elementy (id → YAML `parts`):
 *   układanka: "duzy-kwadrat", "trojkaty", "puste-c", "puste-ab", "rachunek";
 *   kwadraty/odwrotne: "trojkat", "kwadrat-a", "kwadrat-b", "kwadrat-c", "rachunek";
 *   kratki: "osie", "punkty", "odcinek", "poziomo", "pionowo", "rachunek";
 *   praktyka/figura: "figura", "kat-prosty", "przyprostokatne", "przeciwprostokatna", "rachunek".
 * Stan (`controls`/`state`/`params`):
 *   tryb; a, b (1–12), c (tryb odwrotne); przesun (0–100); katy (bool: kąty α, β w układance);
 *   pokaz – etap odsłaniania: układanka 0 = same klocki, 1 = podpisy pustych pól, 2 = rachunek (domyślnie 2);
 *     kwadraty/odwrotne 0 = sam trójkąt, 1 = kwadraty, 2 = rachunek (domyślnie 2);
 *     kratki 0 = odcinek, 1 = Δx, 2 = Δy, 3 = długość (domyślnie 3);
 *     praktyka/figura 0 = sytuacja, 1 = trójkąt i „?”, 2 = rachunek (domyślnie 2);
 *   kratki: ax, ay, bx, by, nazwy (np. "AB"), wielokat (np. "1,1;5,1;4,5" – obrys w tle), xmin, xmax, ymin, ymax;
 *   praktyka: obiekt; drabina: dlugosc (m), odl (m); dach: szer, wys (m); ekran: szer, wys (cm) albo
 *     dane = "przekatna" i cale (przekątna w calach, proporcje 16 : 9), wneka (cm, 0 = brak);
 *   figura: figura; równoramienny: podstawa, ramie; romb: d1, d2; trapez: a, b, c (podstawy i ramię).
 */
import type { RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { easeInOut, useTween } from "./wspolne-2d";
import { useSmooth, useSvgDrag } from "./katy-wspolne";
import {
  KP,
  KatProsty,
  LukKata,
  PodpisBoku,
  RysunekModelu,
  Wiersze,
  calk,
  clamp,
  dopasuj,
  kwadratNa,
  modelDach,
  modelDrabina,
  modelEkran,
  modelRomb,
  modelRownoramienny,
  modelTrapez,
  num,
  pierw,
  sciezka,
  srodek,
  wNawiasie,
  type Model,
  type Pt,
} from "./pitagoras-ukladanka-wspolne";

const H = 440;
const KLOCEK = "#3b3958";

interface Widok {
  W: number;
  narrow: boolean;
}

/* ───────────────────────── układanka: (a + b)² na dwa sposoby ───────────────────────── */

function Ukladanka({ W, narrow }: Widok) {
  const scene = useScene();
  const motion = scene.motion !== 0;
  const aT = clamp(Math.round(num(useSceneValue("a", 3), 3)), 1, 12);
  const bT = clamp(Math.round(num(useSceneValue("b", 4), 4)), 1, 12);
  const [a = aT, b = bT] = useTween([aT, bT], 8, motion);
  const p = useSmooth(clamp(num(useSceneValue("przesun", 0), 0), 0, 100) / 100, 4, motion);
  const pokaz = num(useSceneValue("pokaz", 2), 2);
  const katy = !!useSceneValue("katy", false);
  const fs = narrow ? 16 : 15;
  const s = a + b;
  const { u, m } = dopasuj([{ x: 0, y: 0 }, { x: s, y: s }], { x0: 40, y0: 16, x1: W - 40, y1: H - 106 });
  const t3 = easeInOut(clamp(p * 3, 0, 1));
  const t2 = easeInOut(clamp(p * 3 - 1, 0, 1));
  const t4 = easeInOut(clamp(p * 3 - 2, 0, 1));
  const tr = (pts: [number, number][], dx: number, dy: number) => pts.map(([x, y]) => m({ x: x + dx, y: y + dy }));
  // [wierzchołek kąta prostego, koniec, koniec] – przeciwprostokątna to odcinek między dwoma ostatnimi punktami
  const T = [
    tr([[0, 0], [a, 0], [0, b]], 0, 0),
    tr([[s, 0], [a, 0], [s, a]], 0, b * t2),
    tr([[s, s], [s, a], [b, s]], -b * t3, -a * t3),
    tr([[0, s], [b, s], [0, b]], a * t4, 0),
  ];
  const start = p < 0.02;
  const koniec = p > 0.98;
  const dziuraC = [m({ x: a, y: 0 }), m({ x: s, y: a }), m({ x: b, y: s }), m({ x: 0, y: b })];
  const dziuraA = [m({ x: 0, y: b }), m({ x: a, y: b }), m({ x: a, y: s }), m({ x: 0, y: s })];
  const dziuraB = [m({ x: a, y: 0 }), m({ x: s, y: 0 }), m({ x: s, y: b }), m({ x: a, y: b })];
  const a2 = aT * aT;
  const b2 = bT * bT;
  const c2 = a2 + b2;
  const opis = (side: number, litera: string, wartosc: number) => (side * u >= 62 ? `${litera}² = ${liczba(wartosc)}` : side * u >= 30 ? `${litera}²` : "");
  const O = m({ x: 0, y: 0 });
  const S = m({ x: s, y: s });
  const cA = srodek(dziuraA);
  const cB = srodek(dziuraB);
  const cC = srodek(dziuraC);
  const kat = m({ x: a, y: 0 });
  const wiersze =
    pokaz >= 2
      ? [
          `puste pole = ${liczba((aT + bT) ** 2)} − 4 · ${liczba((aT * bT) / 2)} = ${liczba(c2)}`,
          start ? `jeden kwadrat o boku c:  c² = ${liczba(c2)}` : koniec ? `dwa kwadraty:  a² + b² = ${liczba(a2)} + ${liczba(b2)} = ${liczba(c2)}` : "przesuwamy trójkąty – puste pole bez zmian",
        ]
      : [];
  return (
    <g fontFamily={FONT}>
      <SvgPart id="duzy-kwadrat" anchor={[S.x + 4, S.y - 4]}>
        <rect x={O.x} y={S.y} width={S.x - O.x} height={O.y - S.y} fill="rgba(10,9,26,0.55)" stroke={P.line} strokeWidth={2} />
        <text x={(O.x + kat.x) / 2} y={O.y + 22} textAnchor="middle" fontSize={fs} fontWeight={700} fill={KP.a}>a</text>
        <text x={(kat.x + S.x) / 2} y={O.y + 22} textAnchor="middle" fontSize={fs} fontWeight={700} fill={KP.b}>b</text>
        <text x={O.x - 16} y={(O.y + m({ x: 0, y: b }).y) / 2} textAnchor="middle" dy="0.35em" fontSize={fs} fontWeight={700} fill={KP.b}>b</text>
        <text x={O.x - 16} y={(m({ x: 0, y: b }).y + S.y) / 2} textAnchor="middle" dy="0.35em" fontSize={fs} fontWeight={700} fill={KP.a}>a</text>
      </SvgPart>
      <SvgPart id="puste-c" anchor={[cC.x, cC.y - 30]}>
        <g opacity={clamp(1 - p * 8, 0, 1)}>
          <path d={sciezka(dziuraC)} fill={KP.c} fillOpacity={0.2} />
          {pokaz >= 1 && (
            <text x={cC.x} y={cC.y} textAnchor="middle" dy="0.35em" fontSize={narrow ? 19 : 20} fontWeight={700} fill={KP.c}>
              {`c² = ${liczba(c2)}`}
            </text>
          )}
        </g>
      </SvgPart>
      <SvgPart id="puste-ab" anchor={[cB.x, cB.y - 26]}>
        <g opacity={clamp((p - 0.9) / 0.1, 0, 1)}>
          <path d={sciezka(dziuraA)} fill={KP.a} fillOpacity={0.22} />
          <path d={sciezka(dziuraB)} fill={KP.b} fillOpacity={0.26} />
          {pokaz >= 1 && (
            <>
              <text x={cA.x} y={cA.y} textAnchor="middle" dy="0.35em" fontSize={narrow ? 17 : 18} fontWeight={700} fill={KP.a}>{opis(a, "a", a2)}</text>
              <text x={cB.x} y={cB.y} textAnchor="middle" dy="0.35em" fontSize={narrow ? 17 : 18} fontWeight={700} fill={KP.b}>{opis(b, "b", b2)}</text>
            </>
          )}
        </g>
      </SvgPart>
      <SvgPart id="trojkaty" anchor={[T[0]![0]!.x + 24, T[0]![0]!.y - 24]}>
        {T.map((t, i) => (
          <g key={i}>
            <path d={sciezka(t)} fill={KLOCEK} stroke={P.line} strokeWidth={1.6} strokeLinejoin="round" />
            <line x1={t[1]!.x} y1={t[1]!.y} x2={t[2]!.x} y2={t[2]!.y} stroke={KP.c} strokeWidth={3} strokeLinecap="round" />
            <KatProsty v={t[0]!} p={t[1]!} q={t[2]!} r={Math.min(11, u * Math.min(a, b) * 0.3)} kolor={P.muted} />
          </g>
        ))}
        {Math.min(a, b) * u > 40 && <PodpisBoku a={T[0]![1]!} b={T[0]![2]!} tekst="c" kolor={KP.c} strona={-1} fs={fs} />}
      </SvgPart>
      {katy && start && Math.min(a, b) * u > 44 && (
        <g>
          <LukKata v={kat} p={T[0]![0]!} q={T[0]![2]!} r={24} kolor={P.text} tekst="α" fs={fs} odsun={11} />
          <LukKata v={kat} p={T[1]![0]!} q={T[1]![2]!} r={24} kolor={P.text} tekst="β" fs={fs} odsun={11} />
          <KatProsty v={kat} p={T[0]![2]!} q={T[1]![2]!} r={16} kolor={KP.c} />
        </g>
      )}
      {wiersze.length > 0 && (
        <SvgPart id="rachunek" anchor={[narrow ? 24 : W / 2 - 220, H - 52]}>
          <Wiersze wiersze={wiersze} x={W / 2} y={H - 46} fs={narrow ? 16 : 17} krok={28} />
        </SvgPart>
      )}
    </g>
  );
}

/* ───────────────────────── kwadraty na bokach / twierdzenie odwrotne ───────────────────────── */

function Kwadraty({ W, narrow, odwrotne }: Widok & { odwrotne: boolean }) {
  const scene = useScene();
  const motion = scene.motion !== 0;
  const zakres = (v: unknown, d: number) => clamp(Math.round(num(v, d) * 10) / 10, 1, 30);
  const aT = zakres(useSceneValue("a", 3), 3);
  const bT = zakres(useSceneValue("b", 4), 4);
  const cRaw = zakres(useSceneValue("c", 5), 5);
  const pokaz = num(useSceneValue("pokaz", 2), 2);
  const fs = narrow ? 16 : 15;

  // p, q – boki przy badanym kącie; L – bok naprzeciw (w trybie odwrotnym: najdłuższy z trzech)
  let pT = aT;
  let qT = bT;
  let LT = Math.hypot(aT, bT);
  if (odwrotne) {
    const all = [aT, bT, cRaw];
    let iL = 2;
    all.forEach((v, i) => {
      if (v > all[iL]!) iL = i;
    });
    LT = all[iL]!;
    [pT = aT, qT = bT] = all.filter((_, i) => i !== iL);
  }
  const [p = pT, q = qT, L = LT] = useTween([pT, qT, LT], 8, motion);
  const jest = LT < pT + qT - 1e-9;
  const wSpoczynku = Math.abs(p - pT) + Math.abs(q - qT) + Math.abs(L - LT) < 0.03;

  const sumaT = pT * pT + qT * qT;
  const L2 = LT * LT;
  const rowne = Math.abs(sumaT - L2) < 1e-9;
  const gammaT = (Math.acos(clamp((sumaT - L2) / (2 * pT * qT), -1, 1)) * 180) / Math.PI;
  const katTekst = Math.round(gammaT) === 90 && !rowne ? liczba(gammaT, 1) : String(Math.round(gammaT));

  const n = (v: number) => liczba(v);
  const wiersze: string[] = [];
  const kolory: (string | undefined)[] = [];
  if (pokaz >= 2 && jest) {
    if (odwrotne) {
      wiersze.push(`${n(pT)}² + ${n(qT)}² = ${n(pT * pT)} + ${n(qT * qT)} = ${n(sumaT)},   ${n(LT)}² = ${n(L2)}`);
      kolory.push(P.text);
      if (rowne) {
        wiersze.push(`${n(sumaT)} = ${n(L2)} – trójkąt jest prostokątny`);
        kolory.push(P.accent);
      } else {
        wiersze.push(`${n(sumaT)} ${sumaT > L2 ? ">" : "<"} ${n(L2)} – trójkąt nie jest prostokątny`, `kąt naprzeciw boku ${n(LT)}: ok. ${katTekst}° (${sumaT > L2 ? "ostry" : "rozwarty"})`);
        kolory.push(P.warn, P.muted);
      }
    } else {
      wiersze.push(`a² + b² = ${n(pT * pT)} + ${n(qT * qT)} = ${n(sumaT)}`, `c² = ${n(sumaT)},  więc c = ${pierw(sumaT)}`);
    }
  }

  if (!jest) {
    return (
      <g fontFamily={FONT}>
        <text x={W / 2} y={H / 2 - 14} textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={P.warn}>{`Z odcinków ${n(pT)}, ${n(qT)} i ${n(LT)} nie zbudujesz trójkąta.`}</text>
        <text x={W / 2} y={H / 2 + 14} textAnchor="middle" fontSize={fs} fill={P.muted}>{`Najdłuższy jest za długi: ${n(pT)} + ${n(qT)} ${pT + qT === LT ? "=" : "<"} ${n(LT)}.`}</text>
      </g>
    );
  }

  const cosG = clamp((p * p + q * q - L * L) / (2 * p * q), -1, 1);
  const sinG = Math.sqrt(1 - cosG * cosG);
  const C: Pt = { x: 0, y: 0 };
  const B: Pt = { x: p, y: 0 };
  const A: Pt = { x: q * cosG, y: q * sinG };
  const kw = { a: kwadratNa(C, B, A), b: kwadratNa(C, A, B), c: kwadratNa(A, B, C) };
  const dol = odwrotne ? 112 : 92;
  const { u, m } = dopasuj([...kw.a, ...kw.b, ...kw.c], { x0: 14, y0: 12, x1: W - 14, y1: H - dol });
  const [Cs, Bs, As] = [C, B, A].map(m) as [Pt, Pt, Pt];

  const kwadrat = (id: "kwadrat-a" | "kwadrat-b" | "kwadrat-c", pts: Pt[], kolor: string, bok: number, bokT: number, litera: string) => {
    const s = pts.map(m);
    const c = srodek(s);
    const px = bok * u;
    const kratki = wSpoczynku && calk(bokT) && bokT <= 14 && px / bokT >= 6 ? Math.round(bokT) : 0;
    const nazwa = odwrotne ? `${n(bokT)}²` : `${litera}²`;
    const wart = n(bokT * bokT);
    // w trybie „kwadraty” pole kwadratu na przeciwprostokątnej jest wynikiem – odsłania je dopiero rachunek
    const zakryte = !odwrotne && id === "kwadrat-c" && pokaz < 2;
    const tekst = zakryte ? (px >= 26 ? nazwa : "") : px >= 70 ? `${nazwa} = ${wart}` : px >= 26 ? wart : "";
    const linie: string[] = [];
    for (let i = 1; i < kratki; i++) {
      const t = i / kratki;
      const l = (a: Pt, b: Pt) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      linie.push(sciezka([l(s[0]!, s[1]!), l(s[3]!, s[2]!)], false), sciezka([l(s[0]!, s[3]!), l(s[1]!, s[2]!)], false));
    }
    return (
      <SvgPart id={id} anchor={[c.x, c.y - Math.min(px / 2 - 4, 30)]}>
        <g opacity={pokaz >= 1 ? 1 : 0} style={{ transition: "opacity .4s" }}>
          <path d={sciezka(s)} fill={kolor} fillOpacity={0.16} stroke={kolor} strokeWidth={2} strokeLinejoin="round" />
          <path d={linie.join(" ")} stroke={kolor} strokeWidth={1} opacity={0.4} fill="none" />
          <text x={c.x} y={c.y} textAnchor="middle" dy="0.35em" fontSize={clamp(px * 0.26, 13, narrow ? 19 : 21)} fontWeight={700} fill={kolor} stroke="rgba(10,9,26,0.8)" strokeWidth={3} paintOrder="stroke">
            {tekst}
          </text>
        </g>
      </SvgPart>
    );
  };

  const sr = srodek([Cs, Bs, As]);
  const lukR = Math.min(20, Math.min(p, q) * u * 0.3);
  return (
    <g fontFamily={FONT}>
      {kwadrat("kwadrat-a", kw.a, KP.a, p, pT, "a")}
      {kwadrat("kwadrat-b", kw.b, KP.b, q, qT, "b")}
      {kwadrat("kwadrat-c", kw.c, KP.c, L, LT, "c")}
      <SvgPart id="trojkat" anchor={[sr.x, sr.y]}>
        <path d={sciezka([Cs, Bs, As])} fill="rgba(242,241,248,0.14)" stroke={P.text} strokeWidth={2.5} strokeLinejoin="round" />
        {odwrotne && pokaz < 2 ? null : rowne || !odwrotne ? (
          <KatProsty v={Cs} p={Bs} q={As} r={Math.min(13, Math.min(p, q) * u * 0.3)} />
        ) : (
          wSpoczynku && <LukKata v={Cs} p={Bs} q={As} r={lukR} kolor={P.warn} tekst={`${katTekst}°`} fs={fs - 1} odsun={Math.min(p, q) * u > 70 ? 17 : -(lukR + 26)} />
        )}
        {pokaz < 1 && (
          <>
            <PodpisBoku a={Cs} b={Bs} tekst={odwrotne ? n(pT) : `a = ${n(pT)}`} kolor={KP.a} strona={1} fs={fs + 1} />
            <PodpisBoku a={As} b={Cs} tekst={odwrotne ? n(qT) : `b = ${n(qT)}`} kolor={KP.b} strona={1} fs={fs + 1} />
            <PodpisBoku a={Bs} b={As} tekst={odwrotne ? n(LT) : "c"} kolor={KP.c} strona={1} fs={fs + 1} />
          </>
        )}
      </SvgPart>
      {wiersze.length > 0 && (
        <SvgPart id="rachunek" anchor={[narrow ? 24 : W / 2 - 230, H - dol + 30]}>
          <Wiersze wiersze={wiersze} x={W / 2} y={H - 16 - (wiersze.length - 1) * 26} fs={narrow ? 15.5 : 17} krok={26} kolory={kolory.length ? kolory : undefined} />
        </SvgPart>
      )}
    </g>
  );
}

/* ───────────────────────── kratki: długość ukośnego odcinka ───────────────────────── */

function Kratki({ W, narrow, svgRef }: Widok & { svgRef: RefObject<SVGSVGElement | null> }) {
  const scene = useScene();
  const int = (v: unknown, d: number) => Math.round(num(v, d));
  const xmin = int(useSceneValue("xmin", -4), -4);
  const xmax = Math.max(xmin + 2, int(useSceneValue("xmax", 7), 7));
  const ymin = int(useSceneValue("ymin", -1), -1);
  const ymax = Math.max(ymin + 2, int(useSceneValue("ymax", 10), 10));
  const ax = clamp(int(useSceneValue("ax", -2), -2), xmin, xmax);
  const ay = clamp(int(useSceneValue("ay", 1), 1), ymin, ymax);
  const bx = clamp(int(useSceneValue("bx", 4), 4), xmin, xmax);
  const by = clamp(int(useSceneValue("by", 9), 9), ymin, ymax);
  const pokaz = num(useSceneValue("pokaz", 3), 3);
  const nazwy = String(useSceneValue("nazwy", "AB"));
  const wielokat = String(useSceneValue("wielokat", ""));
  const nA = nazwy[0] ?? "A";
  const nB = nazwy[1] ?? "B";
  const fs = narrow ? 16 : 15;

  const box = { x0: 8, y0: 8, x1: W - 8, y1: H - 92 };
  const u = Math.min((box.x1 - box.x0) / (xmax - xmin + 1), (box.y1 - box.y0) / (ymax - ymin + 1), 46);
  const ox = (box.x0 + box.x1) / 2 - ((xmin + xmax) / 2) * u;
  const oy = (box.y0 + box.y1) / 2 + ((ymin + ymax) / 2) * u;
  const m = (x: number, y: number): Pt => ({ x: ox + x * u, y: oy - y * u });
  const odwrotnie = (pt: Pt) => ({ x: clamp(Math.round((pt.x - ox) / u), xmin, xmax), y: clamp(Math.round((oy - pt.y) / u), ymin, ymax) });

  const { setValue } = scene;
  const dragA = useSvgDrag(svgRef, (pt) => {
    const g = odwrotnie(pt);
    if (g.x !== ax) setValue("ax", g.x);
    if (g.y !== ay) setValue("ay", g.y);
  });
  const dragB = useSvgDrag(svgRef, (pt) => {
    const g = odwrotnie(pt);
    if (g.x !== bx) setValue("bx", g.x);
    if (g.y !== by) setValue("by", g.y);
  });

  const A = m(ax, ay);
  const B = m(bx, by);
  const K = m(bx, ay);
  const dx = bx - ax;
  const dy = by - ay;
  const s2 = dx * dx + dy * dy;
  const skosny = dx !== 0 && dy !== 0;

  const gx: number[] = [];
  for (let x = xmin; x <= xmax; x++) gx.push(x);
  const gy: number[] = [];
  for (let y = ymin; y <= ymax; y++) gy.push(y);
  const coIle = u >= 26 ? 1 : 2;
  const osX = clamp(0, ymin, ymax);
  const osY = clamp(0, xmin, xmax);

  const obrys = wielokat
    .split(";")
    .map((para) => para.split(",").map((v) => Number(v.trim())))
    .filter((para) => para.length === 2 && para.every(Number.isFinite))
    .map(([x, y]) => m(x!, y!));

  const wiersze: string[] = [];
  if (pokaz >= 1 && s2 > 0) {
    const lx = `Δx = ${liczba(bx)} − ${wNawiasie(ax)} = ${liczba(dx)}`;
    const ly = `Δy = ${liczba(by)} − ${wNawiasie(ay)} = ${liczba(dy)}`;
    wiersze.push(pokaz >= 2 ? `${lx},   ${ly}` : lx);
  }
  if (pokaz >= 3) {
    if (s2 === 0) wiersze.push("to ten sam punkt – długość 0");
    else if (!skosny) wiersze.push(`odcinek ${dy === 0 ? "poziomy" : "pionowy"} – wystarczy policzyć kratki`, `|${nA}${nB}| = ${Math.abs(dx + dy)}`);
    else wiersze.push(`|${nA}${nB}|² = ${wNawiasie(dx)}² + ${wNawiasie(dy)}² = ${dx * dx} + ${dy * dy} = ${s2}`, `|${nA}${nB}| = ${pierw(s2)}`);
  }

  // podpis punktu odsuwamy dalej, gdy tuż obok stoi podpis „Δx” (krótki ruch poziomy)
  const podpisPunktu = (pt: Pt, nazwa: string, x: number, y: number, nizej: boolean, dalej = false) => (
    <text x={clamp(pt.x, 52, W - 52)} y={pt.y + (nizej ? 26 : -15) + (dalej ? (nizej ? 20 : -20) : 0)} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.text} stroke="rgba(10,9,26,0.85)" strokeWidth={3.5} paintOrder="stroke" pointerEvents="none">
      {`${nazwa} = (${liczba(x)}, ${liczba(y)})`}
    </text>
  );
  const aNizej = ay <= by;
  const nx = B.y - A.y;
  const ny = -(B.x - A.x);
  const nl = Math.hypot(nx, ny) || 1;
  // podpis długości odsuwamy na stronę przeciwną niż wierzchołek kąta prostego
  const znak = (K.x - A.x) * nx + (K.y - A.y) * ny > 0 ? -1 : 1;

  return (
    <g fontFamily={FONT}>
      <SvgPart id="osie">
        {gx.map((x) => (
          <line key={`x${x}`} x1={m(x, 0).x} y1={m(0, ymin - 0.5).y} x2={m(x, 0).x} y2={m(0, ymax + 0.5).y} stroke={P.grid} strokeWidth={1} />
        ))}
        {gy.map((y) => (
          <line key={`y${y}`} x1={m(xmin - 0.5, 0).x} y1={m(0, y).y} x2={m(xmax + 0.5, 0).x} y2={m(0, y).y} stroke={P.grid} strokeWidth={1} />
        ))}
        <line x1={m(xmin - 0.5, 0).x} y1={m(0, osX).y} x2={m(xmax + 0.5, 0).x} y2={m(0, osX).y} stroke={P.faint} strokeWidth={1.6} />
        <line x1={m(osY, 0).x} y1={m(0, ymin - 0.5).y} x2={m(osY, 0).x} y2={m(0, ymax + 0.5).y} stroke={P.faint} strokeWidth={1.6} />
        {gx
          .filter((x) => x !== 0 && x % coIle === 0)
          .map((x) => (
            <text key={`tx${x}`} x={m(x, 0).x} y={m(0, osX).y + 15} textAnchor="middle" fontSize={12.5} fill={P.dim} pointerEvents="none">{liczba(x)}</text>
          ))}
        {gy
          .filter((y) => y !== 0 && y % coIle === 0)
          .map((y) => (
            <text key={`ty${y}`} x={m(osY, 0).x - 7} y={m(0, y).y} textAnchor="end" dy="0.35em" fontSize={12.5} fill={P.dim} pointerEvents="none">{liczba(y)}</text>
          ))}
        <text x={m(xmax + 0.5, 0).x - 2} y={m(0, osX).y - 7} textAnchor="end" fontSize={13} fill={P.muted} pointerEvents="none">x</text>
        <text x={m(osY, 0).x + 8} y={m(0, ymax + 0.5).y + 11} fontSize={13} fill={P.muted} pointerEvents="none">y</text>
      </SvgPart>

      {obrys.length >= 3 && <path d={sciezka(obrys)} fill="rgba(242,241,248,0.06)" stroke={P.faint} strokeWidth={2} strokeLinejoin="round" pointerEvents="none" />}

      {pokaz >= 1 && dx !== 0 && (
        <SvgPart id="poziomo" anchor={[(A.x + K.x) / 2, A.y + (aNizej ? 44 : -44)]}>
          <line x1={A.x} y1={A.y} x2={K.x} y2={K.y} stroke={KP.a} strokeWidth={4} strokeLinecap="round" />
          <text x={(A.x + K.x) / 2} y={A.y + (aNizej ? 22 : -11)} textAnchor="middle" fontSize={fs} fontWeight={700} fill={KP.a} stroke="rgba(10,9,26,0.85)" strokeWidth={3.5} paintOrder="stroke" pointerEvents="none">
            {`Δx = ${liczba(dx)}`}
          </text>
        </SvgPart>
      )}
      {pokaz >= 2 && dy !== 0 && (
        <SvgPart id="pionowo" anchor={[K.x + (dx >= 0 ? 60 : -60), (K.y + B.y) / 2 + 26]}>
          <line x1={K.x} y1={K.y} x2={B.x} y2={B.y} stroke={KP.b} strokeWidth={4} strokeLinecap="round" />
          <text x={K.x + (dx >= 0 ? 10 : -10)} y={(K.y + B.y) / 2} textAnchor={dx >= 0 ? "start" : "end"} dy="0.35em" fontSize={fs} fontWeight={700} fill={KP.b} stroke="rgba(10,9,26,0.85)" strokeWidth={3.5} paintOrder="stroke" pointerEvents="none">
            {`Δy = ${liczba(dy)}`}
          </text>
          {skosny && <KatProsty v={K} p={A} q={B} r={Math.min(12, u * 0.4)} />}
        </SvgPart>
      )}
      <SvgPart id="odcinek" anchor={[(A.x + B.x) / 2 + (nx / nl) * znak * 44, (A.y + B.y) / 2 + (ny / nl) * znak * 44]}>
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={KP.c} strokeWidth={4} strokeLinecap="round" />
        {s2 > 0 && (
          <text x={(A.x + B.x) / 2 + (nx / nl) * znak * 18} y={(A.y + B.y) / 2 + (ny / nl) * znak * 18} textAnchor="middle" dy="0.35em" fontSize={fs + 1} fontWeight={700} fill={KP.c} stroke="rgba(10,9,26,0.85)" strokeWidth={3.5} paintOrder="stroke" pointerEvents="none">
            {pokaz >= 3 ? (calk(Math.sqrt(s2)) ? String(Math.round(Math.sqrt(s2))) : `√${s2}`) : "?"}
          </text>
        )}
      </SvgPart>
      <SvgPart id="punkty">
        <g {...dragA}>
          <circle cx={A.x} cy={A.y} r={22} fill="transparent" />
          <circle cx={A.x} cy={A.y} r={7.5} fill={P.text} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
        </g>
        <g {...dragB}>
          <circle cx={B.x} cy={B.y} r={22} fill="transparent" />
          <circle cx={B.x} cy={B.y} r={7.5} fill={P.text} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
        </g>
        {podpisPunktu(A, nA, ax, ay, aNizej, pokaz >= 1 && dx !== 0 && Math.abs(clamp(A.x, 52, W - 52) - (A.x + K.x) / 2) < 100)}
        {podpisPunktu(B, nB, bx, by, !aNizej)}
      </SvgPart>
      {wiersze.length > 0 && (
        <SvgPart id="rachunek" anchor={[narrow ? 22 : W / 2 - 230, H - 70]}>
          <Wiersze wiersze={wiersze} x={W / 2} y={H - 14 - (wiersze.length - 1) * 25} fs={narrow ? 15.5 : 16.5} krok={25} kolory={wiersze.length === 1 ? [P.text] : undefined} />
        </SvgPart>
      )}
    </g>
  );
}

/* ───────────────────────── praktyka i figury: ukryty trójkąt prostokątny ───────────────────────── */

function Zastosowania({ W, narrow, figury }: Widok & { figury: boolean }) {
  const scene = useScene();
  const motion = scene.motion !== 0;
  const obiekt = String(useSceneValue(figury ? "figura" : "obiekt", figury ? "rownoramienny" : "drabina"));
  const pokaz = num(useSceneValue("pokaz", 2), 2);
  const v = (klucz: string, d: number) => num(scene.state[klucz], d);
  const zPrzekatnej = String(useSceneValue("dane", "boki")) === "przekatna";
  // trzy liczby opisujące model – płynnie przechodzą do nowych wartości
  const cel: [number, number, number] =
    obiekt === "drabina"
      ? [v("dlugosc", 5), v("odl", 1.4), 0]
      : obiekt === "dach"
        ? [v("szer", 12), v("wys", 2.5), 0]
        : obiekt === "ekran"
          ? [v("szer", 48), v("wys", 36), zPrzekatnej ? v("cale", 55) : 0]
          : obiekt === "romb"
            ? [v("d1", 16), v("d2", 12), 0]
            : obiekt === "trapez"
              ? [v("a", 20), v("b", 10), v("c", 13)]
              : [v("podstawa", 12), v("ramie", 10), 0];
  const [x = cel[0], y = cel[1], z = cel[2]] = useTween(cel, 8, motion);
  const blisko = Math.abs(x - cel[0]) + Math.abs(y - cel[1]) + Math.abs(z - cel[2]) < 0.02;
  // w spoczynku liczymy z dokładnych wartości (bez resztek po animacji)
  const [X, Y, Z] = blisko ? cel : [x, y, z];
  const model: Model =
    obiekt === "drabina"
      ? modelDrabina(X, Y)
      : obiekt === "dach"
        ? modelDach(X, Y)
        : obiekt === "ekran"
          ? modelEkran(X, Y, zPrzekatnej ? Z : 0, v("wneka", 0))
          : obiekt === "romb"
            ? modelRomb(X, Y)
            : obiekt === "trapez"
              ? modelTrapez(X, Y, Z)
              : modelRownoramienny(X, Y);
  return <RysunekModelu model={model} pokaz={pokaz} W={W} H={H} narrow={narrow} />;
}

export default function PitagorasUkladanka() {
  const tryb = String(useSceneValue("tryb", "ukladanka"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 860);
  const narrow = W < 560;
  const widok = { W, narrow };
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Twierdzenie Pitagorasa" style={{ touchAction: tryb === "kratki" ? "none" : undefined }}>
      {tryb === "kwadraty" ? (
        <Kwadraty {...widok} odwrotne={false} />
      ) : tryb === "odwrotne" ? (
        <Kwadraty {...widok} odwrotne />
      ) : tryb === "kratki" ? (
        <Kratki {...widok} svgRef={svgRef} />
      ) : tryb === "praktyka" ? (
        <Zastosowania {...widok} figury={false} />
      ) : tryb === "figura" ? (
        <Zastosowania {...widok} figury />
      ) : (
        <Ukladanka {...widok} />
      )}
    </SvgStage>
  );
}
