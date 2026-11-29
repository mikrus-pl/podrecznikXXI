/**
 * Proporcjonalność na podwójnej osi (SVG, kl. IV) – lekcja „Dwa razy więcej sztuk – dwa razy większy koszt”.
 *
 * Tryb „osie”: dwie równoległe osie – u góry sztuki (niebieskie), u dołu złote (akcent, jak wartość w scenach
 * zakupowych) – spięte pionowymi kreskami: 2 bułki ↔ 5 zł, 4 ↔ 10, 6 ↔ 15… Suwak `n` wybiera liczbę sztuk;
 * łuk „× 3” nad górną osią pociąga taki sam łuk pod dolną. Gdy skok nie jest prosty, łuki idą przez jedność
 * (albo przez `przez`, np. 3 gofry). `dodaj` pokazuje dodawanie gotowych kolumn (8 = 2 + 6 → 5 zł + 15 zł).
 * Tryb „nieproporcjonalne”: jajka – 1 jajko 8 minut. Najpierw zgadywanie „3 razy więcej jajek = 3 razy dłużej”
 * (przerywane kreski w równych odstępach), potem prawda: wszystkie kreski trafiają w 8 minut.
 * Tryb „mnozenie”: podwajanie i połowienie – prostokąt z płytek (np. 16 · 25) tnie się na pół, druga połowa
 * staje obok: 8 · 50, potem 4 · 100. Kształt się zmienia, liczba płytek nie.
 * Tryb „dzielenie”: paski pieniędzy pocięte na bilety – 150 : 25 = 300 : 50 = 600 : 100 (obie liczby · 2)
 * albo 360 : 12 = 180 : 6 = 90 : 3 (obie liczby : 2). Pasek rośnie albo maleje, liczba kawałków zostaje.
 *
 * Elementy (id → YAML `parts`):
 *   osie / nieproporcjonalne – "os-sztuk", "os-zlotych", "para", "skok", "kreski", "zgadywanie", "prawda",
 *   mnozenie – "prostokat", "polowa", "wymiary", "lancuch",
 *   dzielenie – "paski", "kawalek", "lancuch".
 * Stan: tryb ("osie" | "nieproporcjonalne" | "mnozenie" | "dzielenie"),
 *   para ("bulki" | "bilety" | "koszulki" | "gofry"), n (liczba sztuk), przez (liczba pośrednia, domyślnie 1), dodaj (bool),
 *   prawda (bool – tryb jajek), przyklad ("16x25" | "14x5" | "12x25" | "18x50" | "150:25" | "360:12"), etap (0–2).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { CiwCss, DARK, ILOSC, type Kawalek, WARTOSC, Wzor, fit } from "./cena-ilosc-wartosc-wspolne";

const H = 440;

interface Para {
  a: number;
  b: number;
  maxN: number;
  gora: string; // nazwa osi sztuk
  dol: string; // nazwa osi wartości
  jb: string; // jednostka dolnej osi
  sztuk: (n: number) => string;
  przez?: number;
}
const odm = (n: number, [jeden, kilka, wiele]: [string, string, string]) => {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? kilka : wiele;
};
const PARY: Record<string, Para> = {
  bulki: { a: 2, b: 5, maxN: 10, gora: "bułki", dol: "koszt (zł)", jb: "zł", sztuk: (n) => `${n} ${odm(n, ["bułka", "bułki", "bułek"])}` },
  bilety: { a: 4, b: 36, maxN: 10, gora: "bilety", dol: "koszt (zł)", jb: "zł", sztuk: (n) => `${n} ${odm(n, ["bilet", "bilety", "biletów"])}` },
  koszulki: { a: 3, b: 45, maxN: 9, gora: "koszulki", dol: "koszt (zł)", jb: "zł", sztuk: (n) => `${n} ${odm(n, ["koszulka", "koszulki", "koszulek"])}` },
  gofry: { a: 6, b: 180, maxN: 15, gora: "gofry", dol: "mąka (g)", jb: "g", sztuk: (n) => `${n} ${odm(n, ["gofr", "gofry", "gofrów"])}`, przez: 3 },
};

export default function TabelaProporcji() {
  const tryb = String(useSceneValue("tryb", "osie"));
  if (tryb === "mnozenie") return <Mnozenie />;
  if (tryb === "dzielenie") return <Dzielenie />;
  return <Osie jajka={tryb === "nieproporcjonalne"} />;
}

/* ───────────────────────── podwójna oś ───────────────────────── */

function Osie({ jajka }: { jajka: boolean }) {
  const scene = useScene();
  const paraIn = String(useSceneValue("para", "bulki"));
  const p: Para = jajka
    ? { a: 1, b: 8, maxN: 4, gora: "jajka w garnku", dol: "czas (min)", jb: "min", sztuk: (n) => `${n} ${odm(n, ["jajko", "jajka", "jajek"])}` }
    : (PARY[paraIn] ?? PARY.bulki!);
  const n = Math.max(1, Math.min(p.maxN, Math.round(Number(useSceneValue("n", p.a * 3)) || 1)));
  const przez = Math.max(1, Math.round(Number(useSceneValue("przez", p.przez ?? 1)) || 1));
  const dodaj = !!useSceneValue("dodaj", false) && !jajka;
  const prawda = !!useSceneValue("prawda", false) && jajka;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 620;
  const sel = scene.active ?? scene.focus;

  const m = 34;
  const L = W - 2 * m;
  const yT = 156;
  const yB = 286;
  const maxB = (p.maxN * p.b) / p.a;
  const xT = (v: number) => m + (v / p.maxN) * L;
  const xB = (v: number) => m + (v / maxB) * L;
  const wart = (k: number) => (k * p.b) / p.a;
  const prawdziwa = (k: number) => (jajka ? (prawda ? p.b : wart(k)) : wart(k));
  const [tn, tv] = useTween([n, prawdziwa(n)], 6, scene.motion > 0);

  /* skoki: jeden prosty albo dwa przez jedność / przez `przez` */
  type Skok = { od: number; do: number; label: string };
  const skoki: Skok[] = [];
  if (!jajka && !dodaj && n !== p.a) {
    if (n % p.a === 0) skoki.push({ od: p.a, do: n, label: `· ${n / p.a}` });
    else if (p.a % n === 0) skoki.push({ od: p.a, do: n, label: `: ${p.a / n}` });
    else {
      const q = p.a % przez === 0 && n % przez === 0 ? przez : 1;
      skoki.push({ od: p.a, do: q, label: `: ${p.a / q}` });
      if (q !== n) skoki.push({ od: q, do: n, label: `· ${n / q}` });
    }
  }
  const luk = (x1: number, x2: number, y: number, dir: 1 | -1, label: string, color: string, key: string) => {
    const h = Math.min(56, 18 + Math.abs(x2 - x1) * 0.28);
    const mx = (x1 + x2) / 2;
    // grot strzałki wzdłuż stycznej do łuku w punkcie końcowym (koniec − punkt kontrolny)
    const tx = x2 - mx;
    const ty = dir * (2 * h - 4);
    const tl = Math.hypot(tx, ty) || 1;
    const ux = tx / tl;
    const uy = ty / tl;
    const rot = (a: number) => [ux * Math.cos(a) - uy * Math.sin(a), ux * Math.sin(a) + uy * Math.cos(a)] as const;
    const [ax, ay] = rot(0.45);
    const [bx, by] = rot(-0.45);
    const ex = x2;
    const ey = y - dir * 4;
    const grot = `M${ex - 11 * ax},${ey - 11 * ay} L${ex},${ey} L${ex - 11 * bx},${ey - 11 * by}`;
    return (
      <g key={key}>
        <path d={`M${x1},${y - dir * 4} Q${mx},${y - dir * (h * 2)} ${x2},${y - dir * 4}`} fill="none" stroke={color} strokeWidth={2.4} />
        <path d={grot} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
        <text x={mx} y={y - dir * (h + 8) + (dir === 1 ? -2 : 16)} textAnchor="middle" fontSize={20} fontWeight={700} fill={color} fontFamily={FONT}>
          {label}
        </text>
      </g>
    );
  };

  const krotnosci = Array.from({ length: Math.floor(p.maxN / p.a) }, (_, i) => (i + 1) * p.a);
  const vN = prawdziwa(n);
  const ilosc = p.sztuk(n);
  const wzor: Kawalek[] = jajka
    ? prawda
      ? [{ s: ilosc, c: ILOSC }, { s: " → " }, { s: `${p.b} min`, c: WARTOSC }, { s: " (razem w garnku)", c: P.muted, b: false }]
      : [{ s: ilosc, c: ILOSC }, { s: " → " }, { s: `${n} · 8 = ${n * 8} min ?`, c: P.warn }]
    : [{ s: ilosc, c: ILOSC }, { s: " → " }, { s: `${liczba(vN)} ${p.jb}`, c: WARTOSC }];
  let dolny = "";
  if (dodaj) dolny = `${n} = ${p.a} + ${n - p.a}  →  ${liczba(wart(p.a))} + ${liczba(wart(n - p.a))} = ${liczba(wart(n))} ${p.jb}`;
  else if (jajka) dolny = prawda ? "kreski się zbiegają – to nie proporcjonalne" : "tak by było, gdyby gotowały się po kolei";
  else if (skoki.length === 1) dolny = `${p.a} ${skoki[0]!.label} = ${n}, więc ${liczba(p.b)} ${skoki[0]!.label} = ${liczba(vN)} ${p.jb}`;
  else if (skoki.length === 2) dolny = `przez ${skoki[0]!.do}: ${liczba(p.b)} ${skoki[0]!.label} = ${liczba(wart(skoki[0]!.do))}, potem ${skoki[1]!.label} = ${liczba(vN)} ${p.jb}`;
  else dolny = `znana para: ${p.sztuk(p.a)} – ${liczba(p.b)} ${p.jb}`;

  const tickLab = (v: number, x: number, y: number, c: string, key: string, bold = false) => (
    <text key={key} x={x} y={y} textAnchor="middle" fontSize={17} fontWeight={bold ? 700 : 500} fill={c} fontFamily={FONT} stroke="#0d0c1e" strokeWidth={5} strokeLinejoin="round" paintOrder="stroke" style={{ fontVariantNumeric: "tabular-nums" }}>
      {liczba(v)}
    </text>
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${ilosc} – ${liczba(vN)} ${p.jb}`}>
      <CiwCss />
      <Wzor parts={wzor} x={W / 2} y={36} fs={26} maxW={W - 30} />

      {/* kreski między osiami */}
      <SvgPart id="kreski" anchor={[xT(krotnosci[krotnosci.length - 1] ?? p.a) + 14, (yT + yB) / 2]}>
        <rect x={m} y={yT + 4} width={L} height={yB - yT - 8} fill="transparent" />
        {krotnosci.map((k) => (
            <line
              key={k}
              x1={xT(k)}
              x2={xB(wart(k))}
              y1={yT}
              y2={yB}
              stroke={jajka ? (prawda ? P.faint : P.warn) : P.faint}
              strokeWidth={1.6}
              strokeDasharray={jajka ? "5 5" : undefined}
              opacity={jajka && prawda ? 0.5 : 1}
            />
        ))}
        {jajka && prawda && krotnosci.map((k) => <line key={`p${k}`} x1={xT(k)} x2={xB(p.b)} y1={yT} y2={yB} stroke={WARTOSC} strokeWidth={2.2} opacity={k === n ? 1 : 0.55} />)}
      </SvgPart>

      {/* osie */}
      <SvgPart id="os-sztuk" anchor={[m - 4, yT - 26]}>
        <line x1={m} x2={W - m + 8} y1={yT} y2={yT} stroke={ILOSC} strokeWidth={2.6} />
        <path d={`M${W - m + 8},${yT} l-9,-5 l0,10 Z`} fill={ILOSC} />
        {Array.from({ length: p.maxN + 1 }, (_, k) => (
          <g key={k}>
            <line x1={xT(k)} x2={xT(k)} y1={yT - 5} y2={yT + 5} stroke={ILOSC} strokeWidth={k % p.a === 0 ? 2 : 1} opacity={k % p.a === 0 ? 1 : 0.5} />
            {(k % p.a === 0 || k === n) && tickLab(k, xT(k), yT + 24, k === n ? ILOSC : P.muted, `t${k}`, k === n)}
          </g>
        ))}
        <text x={m} y={yT + 50} fontSize={17} fill={ILOSC} fontFamily={FONT}>
          {p.gora}
        </text>
      </SvgPart>
      <SvgPart id="os-zlotych" anchor={[m - 4, yB + 26]}>
        <line x1={m} x2={W - m + 8} y1={yB} y2={yB} stroke={WARTOSC} strokeWidth={2.6} />
        <path d={`M${W - m + 8},${yB} l-9,-5 l0,10 Z`} fill={WARTOSC} />
        {[0, ...krotnosci].map((k) => (
          <g key={k}>
            <line x1={xB(wart(k))} x2={xB(wart(k))} y1={yB - 5} y2={yB + 5} stroke={WARTOSC} strokeWidth={2} />
            {(!narrow || krotnosci.length <= 6 || (k / p.a) % 2 === 0 || k === n) && !(jajka && prawda && k !== 0 && k !== p.a) && tickLab(wart(k), xB(wart(k)), yB - 12, !jajka && k === n ? WARTOSC : P.muted, `b${k}`, !jajka && k === n)}
          </g>
        ))}
        {n % p.a !== 0 && !jajka && tickLab(vN, xB(vN), yB - 12, WARTOSC, "bn", true)}
        <text x={m} y={yB - 38} fontSize={17} fill={WARTOSC} fontFamily={FONT}>
          {p.dol}
        </text>
      </SvgPart>

      {/* znana para */}
      <SvgPart id="para" anchor={[xT(p.a) - 16, (yT + yB) / 2 - 30]}>
        <line x1={xT(p.a)} x2={xB(prawdziwa(p.a))} y1={yT} y2={yB} stroke={P.text} strokeWidth={sel === "para" ? 4 : 3} />
        <circle cx={xT(p.a)} cy={yT} r={6} fill={ILOSC} />
        <circle cx={xB(prawdziwa(p.a))} cy={yB} r={6} fill={WARTOSC} />
      </SvgPart>

      {/* bieżąca kreska */}
      {!jajka && n !== p.a && (
        <g>
          <line x1={xT(tn!)} x2={xB(tv!)} y1={yT} y2={yB} stroke={WARTOSC} strokeWidth={3} />
          <circle cx={xT(tn!)} cy={yT} r={6} fill={ILOSC} />
          <circle cx={xB(tv!)} cy={yB} r={6} fill={WARTOSC} />
        </g>
      )}
      {jajka && (
        <SvgPart id={prawda ? "prawda" : "zgadywanie"} anchor={[xT(n) + 14, yT + 30]}>
          <line x1={xT(tn!)} x2={xB(tv!)} y1={yT} y2={yB} stroke={prawda ? WARTOSC : P.warn} strokeWidth={3.4} strokeDasharray={prawda ? undefined : "8 5"} />
          <circle cx={xT(tn!)} cy={yT} r={6} fill={ILOSC} />
          <circle cx={xB(tv!)} cy={yB} r={6} fill={prawda ? WARTOSC : P.warn} />
          {prawda && n > 1 && (
            <text x={xB(wart(n))} y={yB + 30} textAnchor="middle" fontSize={20} fontWeight={700} fill={P.warn} fontFamily={FONT}>
              ✗ {wart(n)} min
            </text>
          )}
        </SvgPart>
      )}

      {/* łuki skoków */}
      <SvgPart id="skok" anchor={[skoki.length ? (xT(skoki[0]!.od) + xT(skoki[0]!.do)) / 2 + 30 : W - m, yT - 70]}>
        {skoki.map((s, i) => luk(xT(s.od), xT(s.do), yT, 1, s.label, ILOSC, `g${i}`))}
        {skoki.map((s, i) => luk(xB(wart(s.od)), xB(wart(s.do)), yB, -1, s.label, WARTOSC, `d${i}`))}
        {dodaj && (
          <g>
            <rect x={xT(0)} y={yT - 9} width={xT(p.a) - xT(0)} height={18} rx={4} fill={ILOSC} fillOpacity={0.35} />
            <rect x={xT(p.a)} y={yT - 9} width={xT(n) - xT(p.a)} height={18} rx={4} fill={ILOSC} fillOpacity={0.7} />
            <rect x={xB(0)} y={yB - 9} width={xB(wart(p.a)) - xB(0)} height={18} rx={4} fill={WARTOSC} fillOpacity={0.35} />
            <rect x={xB(wart(p.a))} y={yB - 9} width={xB(wart(n)) - xB(wart(p.a))} height={18} rx={4} fill={WARTOSC} fillOpacity={0.7} />
          </g>
        )}
      </SvgPart>

      <text x={W / 2} y={H - 22} textAnchor="middle" fontSize={fit(dolny, W - 30, 19)} fontWeight={600} fill={jajka && prawda ? P.warn : P.text} fontFamily={FONT}>
        {dolny}
      </text>
    </SvgStage>
  );
}

/* ───────────────────────── podwajanie i połowienie ───────────────────────── */

const MNOZENIA: Record<string, [number, number]> = { "16x25": [16, 25], "14x5": [14, 5], "12x25": [12, 25], "18x50": [18, 50] };

function Mnozenie() {
  const scene = useScene();
  const [a, b] = MNOZENIA[String(useSceneValue("przyklad", "16x25"))] ?? MNOZENIA["16x25"]!;
  let E = 0;
  while ((a / 2 ** (E + 1)) % 1 === 0 && E < 2) E++;
  const etap = Math.max(0, Math.min(E, Math.round(Number(useSceneValue("etap", 0)) || 0)));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const sel = scene.active ?? scene.focus;

  const m = 20;
  const top = 96;
  const availH = 230;
  const s = Math.min((W - 2 * m) / (b * 2 ** E), availH / a, 22);
  const nb = 2 ** E;
  const r = a / nb; // rzędy w jednym bloku
  const rows = a / 2 ** etap;
  const cols = b * 2 ** etap;
  const pos = (j: number) => {
    let row = j * r;
    let col = 0;
    for (let st = 1; st <= etap; st++) {
      const R = a / 2 ** (st - 1);
      const C = b * 2 ** (st - 1);
      if (row >= R / 2) {
        row -= R / 2;
        col += C;
      }
    }
    return { row, col };
  };
  const ox = (W - cols * s) / 2;
  const oy = top + (availH - rows * s) / 2;
  const siatka = s >= 5;

  const lancuch: Kawalek[] = [];
  for (let e = 0; e <= E; e++) {
    if (e > 0) lancuch.push({ s: " = ", c: e <= etap ? P.text : P.faint });
    lancuch.push({ s: `${a / 2 ** e} · ${b * 2 ** e}`, c: e === etap ? WARTOSC : e < etap ? P.muted : P.faint });
  }
  lancuch.push({ s: ` = ${a * b}`, c: etap === E ? WARTOSC : P.faint });

  const blok = (j: number): ReactNode => {
    const { row, col } = pos(j);
    const w = b * s;
    const h = r * s;
    const pierwsza = j < nb / 2;
    let d = "";
    if (siatka) {
      for (let i = 1; i < b; i++) d += `M${i * s},0 L${i * s},${h} `;
      for (let i = 1; i < r; i++) d += `M0,${i * s} L${w},${i * s} `;
    }
    return (
      <g key={j} className="ciw-mv" style={{ transform: `translate(${col * s}px, ${row * s}px)` }}>
        <rect x={0} y={0} width={w} height={h} fill={pierwsza ? P.y : ILOSC} fillOpacity={j % 2 ? 0.55 : 0.85} />
        {d && <path d={d} stroke={DARK} strokeWidth={Math.min(1.2, s * 0.12)} opacity={0.7} />}
        <rect x={0} y={0} width={w} height={h} fill="none" stroke={DARK} strokeWidth={1.6} />
      </g>
    );
  };

  const opis = `${rows} ${odm(rows, ["rząd", "rzędy", "rzędów"])} po ${cols} płytek = ${a * b} płytek`;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${a} · ${b} = ${rows} · ${cols} = ${a * b}`}>
      <CiwCss />
      <SvgPart id="lancuch" anchor={[W - 26, 30]}>
        <Wzor parts={lancuch} x={W / 2} y={44} fs={28} maxW={W - 60} />
        <text x={W / 2} y={74} textAnchor="middle" fontSize={16} fill={P.muted} fontFamily={FONT}>
          jedną liczbę : 2, drugą · 2 – wynik ten sam
        </text>
      </SvgPart>
      <SvgPart id="prostokat" anchor={[ox - 2, oy - 2]}>
        <g className="ciw-mv" style={{ transform: `translate(${ox}px, ${oy}px)` }}>
          {Array.from({ length: nb }, (_, j) => blok(j))}
        </g>
      </SvgPart>
      <SvgPart id="polowa" anchor={[ox + cols * s - 4, oy + rows * s + 4]}>
        {etap > 0 && (
          <line x1={ox + (cols / 2) * s} x2={ox + (cols / 2) * s} y1={oy - 10} y2={oy + rows * s + 10} stroke={WARTOSC} strokeWidth={2.4} strokeDasharray="6 5" opacity={sel === "polowa" ? 1 : 0.85} />
        )}
        {etap === 0 && E > 0 && (
          <line x1={ox - 10} x2={ox + cols * s + 10} y1={oy + (rows / 2) * s} y2={oy + (rows / 2) * s} stroke={WARTOSC} strokeWidth={2.4} strokeDasharray="6 5" />
        )}
      </SvgPart>
      <SvgPart id="wymiary" anchor={[ox - 16, oy + (rows * s) / 2]}>
        <text x={ox + (cols * s) / 2} y={oy - 14} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {cols}
        </text>
        <text x={ox - 10} y={oy + (rows * s) / 2 + 6} textAnchor="end" fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {rows}
        </text>
        <text x={W / 2} y={H - 22} textAnchor="middle" fontSize={fit(opis, W - 30, 20)} fontWeight={600} fill={WARTOSC} fontFamily={FONT}>
          {opis}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── równoczesne skalowanie w dzieleniu ───────────────────────── */

const DZIELENIA: Record<string, { a: number; b: number; k: number; bilety: boolean }> = {
  "150:25": { a: 150, b: 25, k: 2, bilety: true },
  "360:12": { a: 360, b: 12, k: 0.5, bilety: false },
};

function Dzielenie() {
  const scene = useScene();
  const d = DZIELENIA[String(useSceneValue("przyklad", "150:25"))] ?? DZIELENIA["150:25"]!;
  const etap = Math.max(0, Math.min(2, Math.round(Number(useSceneValue("etap", 0)) || 0)));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const sel = scene.active ?? scene.focus;
  const m = 22;
  const wynik = d.a / d.b;
  const etapy = [0, 1, 2].map((e) => ({ a: d.a * d.k ** e, b: d.b * d.k ** e }));
  const maxA = Math.max(...etapy.map((e) => e.a));
  const u = (W - 2 * m) / maxA;
  const [vis] = useTween([etap], 5, scene.motion > 0);

  const lancuch: Kawalek[] = [];
  etapy.forEach((e, i) => {
    if (i > 0) lancuch.push({ s: " = ", c: i <= etap ? P.text : P.faint });
    lancuch.push({ s: `${e.a} : ${e.b}`, c: i === etap ? WARTOSC : i < etap ? P.muted : P.faint });
  });
  lancuch.push({ s: ` = ${wynik}`, c: etap === 2 ? WARTOSC : P.faint });
  const zasada = d.k > 1 ? "obie liczby · 2 – wynik ten sam" : "obie liczby : 2 – wynik ten sam";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lancuch.map((p) => p.s).join("")}>
      <CiwCss />
      <SvgPart id="lancuch" anchor={[W - 26, 30]}>
        <Wzor parts={lancuch} x={W / 2} y={44} fs={28} maxW={W - 60} />
        <text x={W / 2} y={74} textAnchor="middle" fontSize={16} fill={P.muted} fontFamily={FONT}>
          {zasada}
        </text>
      </SvgPart>
      <SvgPart id="paski" anchor={[m + etapy[0]!.a * u + 12, 132]}>
        {etapy.map((e, i) => {
          const y = 128 + i * 98;
          const op = Math.max(0, Math.min(1, vis! - i + 1));
          const ile = e.a / e.b;
          const pw = e.b * u;
          const opis = d.bilety ? `${e.a} zł : ${e.b} zł = ${ile} biletów` : `${e.a} : ${e.b} = ${ile} części`;
          return (
            <g key={i} opacity={op}>
              <text x={m} y={y - 12} fontSize={fit(opis, W - 2 * m, 19)} fontWeight={600} fill={i === etap ? P.text : P.muted} fontFamily={FONT}>
                {opis}
              </text>
              <rect x={m} y={y} width={e.a * u} height={34} rx={4} fill={WARTOSC} fillOpacity={i === etap ? 0.85 : 0.5} />
              {Array.from({ length: ile - 1 }, (_, k) => (
                <line key={k} x1={m + (k + 1) * pw} x2={m + (k + 1) * pw} y1={y} y2={y + 34} stroke={DARK} strokeWidth={pw >= 8 ? 1.8 : 1} />
              ))}
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="kawalek" anchor={[m + etapy[etap]!.b * u + 10, 128 + etap * 98 + 50]}>
        <rect x={m} y={128 + etap * 98} width={etapy[etap]!.b * u} height={34} rx={4} fill="none" stroke={P.text} strokeWidth={sel === "kawalek" ? 3 : 2} />
        <text x={m} y={128 + etap * 98 + 56} fontSize={16} fill={P.muted} fontFamily={FONT}>
          {d.bilety ? `1 bilet = ${etapy[etap]!.b} zł` : `1 część = ${etapy[etap]!.b}`}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
