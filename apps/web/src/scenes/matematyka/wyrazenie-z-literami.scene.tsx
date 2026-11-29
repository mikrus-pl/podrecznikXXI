/**
 * Wyrażenie z literami – litera jako „pudełko na liczbę” (SVG, kl. VI).
 *
 * Trzy tryby (`tryb`):
 * - "maszyna" (domyślny): wyrażenie to łańcuch działań wykonywanych po kolei na liczbie z pudełka, np. 3x + 5:
 *   [x] → · 3 → [3x] → + 5 → [3x + 5]. Z zamkniętym pudełkiem (`litera: true`) kolejne okienka pokazują, jak
 *   z treści rośnie zapis algebraiczny; z liczbą w pudełku (`x`) okienka liczą wartość działanie po działaniu
 *   (`etap` – ile działań już policzono; przycisk w scenie liczy następne). Pod łańcuchem zapis: podstawienie
 *   z przywróconą kropką mnożenia i nawiasem przy liczbie ujemnej, kolejne rachunki i wynik (odejmowanie liczby
 *   ujemnej zamienia się na dodawanie przeciwnej). `pulapka`: "sklej" – obok błędne sklejenie cyfr (3x dla x = 4
 *   to nie 34), "nawias" – rachunek ze zgubionym minusem (10 − a dla a = −3 to nie 10 − 3).
 *   `obrazek: "bulki"` – nad łańcuchem zakupy ze sklepiku (x bułek po … zł i sok za … zł), `cennik` – wiersze
 *   rachunków dla kilku liczb bułek (zmienia się tylko liczba w kolorze pudełka).
 * - "rownanie": ten sam łańcuch z danym wynikiem `prawa` – równanie. Działania zdejmujemy od końca działaniami
 *   odwrotnymi (łuki pod łańcuchem, w dzienniku ruchów „| − 7”), aż w pudełku zostaje liczba; ostatni etap to
 *   sprawdzenie L = P. `blad` (tylko dla łańcucha „· a, ± b”) pokazuje dzielenie przed odjęciem i nieudane sprawdzenie.
 * - "pudelka": rysunek do zadania tekstowego z pudełkami x narysowanymi w skali (`zadanie`): dane → niewiadoma →
 *   wyrażenia → równanie (pudełka z dwóch rzędów łączą się w jeden: x + 2x = 3x) → rozwiązanie → sprawdzenie w treści.
 *   Zadania z lekcji: "zeszyty" (4x + 26 = 54), "kasztany" (x + 2x = 42), "dzialka" (x + (x + 3) = 17, półobwód),
 *   "zagadka" (3x + 8 = 29).
 *
 * Łańcuch (`dzialania`): napis „[nazwa=][litera|]działanie działanie …” – działania rozdzielone spacją:
 *   „+7”, „-1,5”, „*3”, „*3/4”, „:4”, „10-” (czyli 10 − □), na końcu opcjonalnie „=19” (prawa strona równania). Np. "*3 +5" (3x + 5), "T=h|*6 14-" (T = 14 − 6h),
 *   "a|*2 +6 :3" ((2a + 6)/3), "-1 *3" (3(x − 1)), "n|-4" (n − 4).
 * Kolory: pudełko i liczba z pudełka – niebieski (jak pudełko x na wadze), stałe w rysunku zadania – fioletowy
 *   (jak odważniki), to, co właśnie wychodzi i działania odwrotne – akcent, pułapka – róż.
 *
 * Elementy (id → YAML `parts`):
 *   maszyna / rownanie: "pudelko", "dzialania", "wynik", "zapis", "przyciski", "obrazek" (gdy obrazek),
 *   "pulapka" (gdy pułapka), "cofanie" (równanie po pierwszym ruchu), "sprawdzenie" (równanie, ostatni etap);
 *   pudelka: "pudelka", "stale", "klamra", "zapis", "sprawdzenie", "przyciski".
 * Stan (`params` / `controls` / `state`):
 *   tryb ("maszyna" | "rownanie" | "pudelka"), dzialania (łańcuch), x (liczba w pudełku), litera (bool – pudełko
 *   zamknięte, widać literę), kropka (bool – 3 · x zamiast 3x), etap, pulapka ("" | "sklej" | "nawias"),
 *   obrazek ("" | "bulki"), cennik ("1,2" – wiersze rachunków), jedn (jednostka wyniku, np. "zł", "°C"),
 *   prawa (prawa strona równania; można też dopisać ją do łańcucha: "*2 +7 =19"), podpis (podpis pod okienkiem wyniku),
 *   przepis (bool, domyślnie true – wiersz „wyrażenie dla x = …” nad rachunkiem), blad (bool), zadanie ("zeszyty" | "kasztany" | "dzialka" | "zagadka").
 * Etap z przycisków sceny jest lokalny i wraca do ustawienia kroku przy zmianie kroku albo danych.
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";

const H = 460;
const MIN = "−";
const CIEMNY = "#0b0a1c";
const STYL = `
  .wl-mv { transition: transform .6s cubic-bezier(.3,.7,.2,1), opacity .5s; }
  .wl-btn { cursor: pointer; }
  .wl-btn:hover rect { fill-opacity: .28; }
  .wl-static .wl-mv { transition: none; }
  @media (prefers-reduced-motion: reduce) { .wl-mv { transition: none; } }
`;

const clampInt = (v: unknown, lo: number, hi: number, def: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : def;
};
const r9 = (v: number) => Math.round(v * 1e9) / 1e9;
const num = (s: string) => Number(s.replace(",", "."));

/* ───────────────────────── łańcuch działań ───────────────────────── */

type OpK = "+" | "-" | "*" | ":" | "od";
interface Op {
  k: OpK;
  v: number;
  /** mnożnik ułamkowy n/d (np. 3/4) */
  n?: number;
  d?: number;
}
interface Lancuch {
  nazwa: string;
  lit: string;
  ops: Op[];
  /** prawa strona równania, gdy łańcuch kończy się „=19” */
  prawa?: number;
}

const LB = "(\\d+(?:[.,]\\d+)?)";
const RE = {
  plus: new RegExp(`^\\+${LB}$`),
  minus: new RegExp(`^-${LB}$`),
  razyU: /^\*(\d+)\/(\d+)$/,
  razy: new RegExp(`^\\*${LB}$`),
  dziel: new RegExp(`^:${LB}$`),
  od: new RegExp(`^${LB}-$`),
  prawa: /^=(-?\d+(?:[.,]\d+)?)$/,
};
const NAZWA = /^([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+)\s*=(?!\s*-?\d)\s*(.*)$/;

function parsujLancuch(src: string): Lancuch {
  const zapas: Lancuch = { nazwa: "", lit: "x", ops: [{ k: "*", v: 3 }, { k: "+", v: 5 }] };
  let s = String(src ?? "")
    .trim()
    .replace(/[−–]/g, "-")
    .replace(/[·×]/g, "*");
  let nazwa = "";
  let lit = "x";
  const bar = s.indexOf("|");
  if (bar >= 0) {
    const head = s.slice(0, bar).trim();
    s = s.slice(bar + 1);
    const eq = head.indexOf("=");
    if (eq >= 0) {
      nazwa = head.slice(0, eq).trim();
      lit = head.slice(eq + 1).trim() || "x";
    } else lit = head || "x";
  } else {
    const m = s.match(NAZWA);
    if (m) {
      nazwa = m[1]!;
      s = m[2]!;
    }
  }
  const ops: Op[] = [];
  let prawa: number | undefined;
  for (const t of s.split(/[\s;]+/).filter(Boolean)) {
    let m: RegExpMatchArray | null;
    if ((m = t.match(RE.plus))) ops.push({ k: "+", v: num(m[1]!) });
    else if ((m = t.match(RE.minus))) ops.push({ k: "-", v: num(m[1]!) });
    else if ((m = t.match(RE.razyU))) ops.push({ k: "*", v: Number(m[1]) / Number(m[2]), n: Number(m[1]), d: Number(m[2]) });
    else if ((m = t.match(RE.razy))) ops.push({ k: "*", v: num(m[1]!) });
    else if ((m = t.match(RE.dziel))) ops.push({ k: ":", v: num(m[1]!) });
    else if ((m = t.match(RE.od))) ops.push({ k: "od", v: num(m[1]!) });
    else if ((m = t.match(RE.prawa))) prawa = num(m[1]!);
    else return zapas;
  }
  if (!ops.length || ops.some((o) => !Number.isFinite(o.v) || ((o.k === ":" || o.k === "*") && o.v === 0))) return zapas;
  return { nazwa, lit, ops, prawa };
}

const zrob = (o: Op, v: number) => (o.k === "+" ? v + o.v : o.k === "-" ? v - o.v : o.k === "*" ? v * o.v : o.k === ":" ? v / o.v : o.v - v);
const cofnij = (o: Op, c: number) => (o.k === "+" ? c - o.v : o.k === "-" ? c + o.v : o.k === "*" ? c / o.v : o.k === ":" ? c * o.v : o.v - c);
function wartosci(L: Lancuch, x: number) {
  const out = [x];
  for (const o of L.ops) out.push(r9(zrob(o, out[out.length - 1]!)));
  return out;
}
const etykieta = (o: Op) =>
  o.k === "+" ? `+ ${liczba(o.v)}` : o.k === "-" ? `${MIN} ${liczba(o.v)}` : o.k === "*" ? `· ${o.n ? `${o.n}/${o.d}` : liczba(o.v)}` : o.k === ":" ? `: ${liczba(o.v)}` : `${liczba(o.v)} ${MIN} □`;
const odwrotna = (o: Op) =>
  o.k === "+" ? `${MIN} ${liczba(o.v)}` : o.k === "-" ? `+ ${liczba(o.v)}` : o.k === "*" ? (o.n ? `· ${o.d}/${o.n}` : `: ${liczba(o.v)}`) : o.k === ":" ? `· ${liczba(o.v)}` : `${liczba(o.v)} ${MIN} □`;

/* ───────────────────────── zapis: napisy i ułamki piętrowe ───────────────────────── */

type TokS = { t: "s"; s: string; c?: string; b?: boolean; i?: boolean };
type Tok = TokS | { t: "f"; n: Tok[]; d: Tok[] };
const S = (s: string, c?: string, b?: boolean, i?: boolean): Tok => ({ t: "s", s, c, b, i });
const F = (n: Tok[], d: Tok[]): Tok => ({ t: "f", n, d });

/** Szerokość znaku w ułamkach wielkości czcionki (przybliżenie dla Inter / system-ui). */
function cw(ch: string) {
  if (/[0-9]/.test(ch)) return 0.62;
  if (ch === " ") return 0.28;
  if ("·,.;|".includes(ch)) return 0.3;
  if ("():".includes(ch)) return 0.34;
  if ("+−=≠<>".includes(ch)) return 0.64;
  if ("✓✗".includes(ch)) return 0.78;
  if (ch === "□") return 0.7;
  if (ch === "°" || ch === "–") return 0.5;
  if (/[A-ZĄĆĘŁŃÓŚŹŻ]/.test(ch)) return 0.68;
  if ("mwM".includes(ch)) return 0.84;
  if ("iljł".includes(ch)) return 0.28;
  if ("ftrś".includes(ch)) return 0.38;
  return 0.56;
}
const szer = (s: string, fs: number, bold = false) => {
  let w = 0;
  for (const ch of s) w += cw(ch);
  return w * fs * (bold ? 1.05 : 1);
};

interface Lay {
  w: number;
  up: number;
  dn: number;
  draw: (x: number, y: number) => ReactNode;
}

/** Układa zapis w jednym wierszu: ciągi tekstu jako <text>, ułamki piętrowo (licznik nad kreską). */
function uloz(toks: Tok[], fs: number, kolor: string, bold: boolean): Lay {
  type Seg = { kind: "t"; toks: TokS[]; w: number } | { kind: "f"; n: Lay; d: Lay; w: number };
  const segs: Seg[] = [];
  for (const t of toks) {
    if (t.t === "s") {
      if (!t.s) continue;
      const w = szer(t.s, fs, t.b ?? bold);
      const last = segs[segs.length - 1];
      if (last && last.kind === "t") {
        last.toks.push(t);
        last.w += w;
      } else segs.push({ kind: "t", toks: [t], w });
    } else {
      const n = uloz(t.n, fs * 0.82, kolor, bold);
      const d = uloz(t.d, fs * 0.82, kolor, bold);
      segs.push({ kind: "f", n, d, w: Math.max(n.w, d.w) + fs * 0.4 });
    }
  }
  const os = fs * 0.3;
  let up = fs * 0.76;
  let dn = fs * 0.24;
  for (const s of segs)
    if (s.kind === "f") {
      up = Math.max(up, os + 3 + s.n.dn + s.n.up);
      dn = Math.max(dn, -os + 3 + s.d.up + s.d.dn);
    }
  const w = segs.reduce((a, s) => a + s.w, 0);
  return {
    w,
    up,
    dn,
    draw: (x0, y) => {
      let x = x0;
      return (
        <>
          {segs.map((s, i) => {
            const xs = x;
            x += s.w;
            if (s.kind === "t")
              return (
                <text key={i} x={xs} y={y} fontSize={fs} fill={kolor} fontWeight={bold ? 700 : 500} fontFamily={FONT} style={{ whiteSpace: "pre", fontVariantNumeric: "tabular-nums" }}>
                  {s.toks.map((t, j) => (
                    <tspan key={j} fill={t.c} fontWeight={t.b === undefined ? undefined : t.b ? 700 : 500} fontStyle={t.i ? "italic" : undefined}>
                      {t.s}
                    </tspan>
                  ))}
                </text>
              );
            const kreska = y - os;
            const cx = xs + s.w / 2;
            return (
              <g key={i}>
                {s.n.draw(cx - s.n.w / 2, kreska - 3 - s.n.dn)}
                <line x1={xs + fs * 0.12} x2={xs + s.w - fs * 0.12} y1={kreska} y2={kreska} stroke={kolor} strokeWidth={Math.max(1.5, fs * 0.075)} strokeLinecap="round" />
                {s.d.draw(cx - s.d.w / 2, kreska + 3 + s.d.up)}
              </g>
            );
          })}
        </>
      );
    },
  };
}

/* ───────────────────────── wyrażenie z łańcucha (z podstawieniem i zwijaniem) ───────────────────────── */

const SUMA = 1;
const ILOCZYN = 2;
const ATOM = 3;
interface Zapis {
  toks: Tok[];
  prec: number;
  neg: boolean;
}
interface Opcje {
  /** liczba w pudełku (null = litera) */
  x: number | null;
  /** węzły o numerze ≤ zwin są już policzone (pokazujemy wartość) */
  zwin: number;
  kropka: boolean;
  /** zamiennik całego węzła (np. „10 + 3” zamiast „10 − (−3)”) */
  spec?: { node: number; toks: Tok[] };
  kolorLit?: string;
}

/** Zapis węzła i (0 = litera, i = po i-tym działaniu) z nawiasami tam, gdzie są potrzebne. */
function zapisz(L: Lancuch, i: number, o: Opcje, vals: number[]): Zapis {
  if (o.spec && o.spec.node === i) return { toks: o.spec.toks, prec: SUMA, neg: false };
  const kl = o.kolorLit ?? P.x;
  if (i === 0) {
    if (o.x === null) return { toks: [S(L.lit, kl, true, true)], prec: ATOM, neg: false };
    return { toks: [S(liczba(o.x), kl, true)], prec: ATOM, neg: o.x < 0 };
  }
  if (o.x !== null && i <= o.zwin) {
    const v = vals[i] ?? 0;
    return { toks: [S(liczba(v))], prec: ATOM, neg: v < 0 };
  }
  const op = L.ops[i - 1]!;
  const c = zapisz(L, i - 1, o, vals);
  const nawias = (r: Zapis) => [S("("), ...r.toks, S(")")];
  if (op.k === "+" || op.k === "-") return { toks: [...c.toks, S(` ${op.k === "+" ? "+" : MIN} ${liczba(op.v)}`)], prec: SUMA, neg: false };
  if (op.k === "od") return { toks: [S(`${liczba(op.v)} ${MIN} `), ...(c.prec === SUMA || c.neg ? nawias(c) : c.toks)], prec: SUMA, neg: false };
  if (op.k === ":") return { toks: [F(c.toks, [S(liczba(op.v))])], prec: ATOM, neg: false };
  // mnożenie: współczynnik z przodu – 3x, 3(x − 1), 3 · 4, 3 · (−4)
  const wsp: Tok[] = op.n ? [F([S(String(op.n))], [S(String(op.d))])] : [S(liczba(op.v))];
  const zLitera = i === 1 && o.x === null;
  if (zLitera && !o.kropka) return { toks: op.v === 1 ? c.toks : [...wsp, ...c.toks], prec: ILOCZYN, neg: false };
  if (c.prec === SUMA) return { toks: [...wsp, S(o.x !== null || o.kropka ? " · (" : "("), ...c.toks, S(")")], prec: ILOCZYN, neg: false };
  return { toks: [...wsp, S(" · "), ...(c.neg ? nawias(c) : c.toks)], prec: ILOCZYN, neg: false };
}

/** Kolejne postacie rachunku: podstawienie, (zamiana odejmowania ujemnej), po każdym działaniu. k = numer działania. */
function etapyLiczenia(L: Lancuch, x: number, kolorLit?: string): { toks: Tok[]; k: number }[] {
  const vals = wartosci(L, x);
  const n = L.ops.length;
  const out = [{ toks: zapisz(L, n, { x, zwin: 0, kropka: true, kolorLit }, vals).toks, k: 0 }];
  for (let k = 1; k <= n; k++) {
    const op = L.ops[k - 1]!;
    const pod = vals[k - 1]!;
    if (op.k === "od" && pod < 0)
      out.push({ toks: zapisz(L, n, { x, zwin: k - 1, kropka: true, kolorLit, spec: { node: k, toks: [S(`${liczba(op.v)} + `), S(liczba(-pod))] } }, vals).toks, k });
    out.push({ toks: zapisz(L, n, { x, zwin: k, kropka: true, kolorLit }, vals).toks, k });
  }
  return out;
}
const zlacz = (st: Tok[][]) => st.flatMap((t, i) => (i ? [S(" = "), ...t] : t));

/** Napis „4x + 26 = 54” → tokeny z literą x w kolorze pudełka. */
const alg = (s: string, kol?: string): Tok[] =>
  s
    .split(/(x)/)
    .filter(Boolean)
    .map((p) => (p === "x" ? S("x", P.x, true, true) : S(p, kol)));

/* ───────────────────────── wspólne kawałki rysunku ───────────────────────── */

interface Btn {
  key: string;
  label: string;
  on: () => void;
  tone?: "accent" | "muted" | "warn";
}

function Przyciski({ buttons, cx, y, fs, h = 42 }: { buttons: Btn[]; cx: number; y: number; fs: number; h?: number }) {
  if (!buttons.length) return null;
  const ws = buttons.map((b) => Math.max(92, szer(b.label, fs, true) + 34));
  const gap = 12;
  const total = ws.reduce((a, b) => a + b, 0) + gap * (buttons.length - 1);
  let x = cx - total / 2;
  return (
    <SvgPart id="przyciski" anchor={[Math.min(cx * 2 - 20, cx + total / 2 + 18), y + h / 2]}>
      {buttons.map((b, i) => {
        const w = ws[i]!;
        const bx = x;
        x += w + gap;
        const col = b.tone === "muted" ? P.muted : b.tone === "warn" ? P.warn : P.accent;
        return (
          <g
            key={b.key}
            className="wl-btn"
            role="button"
            aria-label={b.label}
            onClick={(e) => {
              e.stopPropagation();
              b.on();
            }}
          >
            <rect x={bx} y={y} width={w} height={h} rx={h / 2} fill={col} fillOpacity={0.13} stroke={col} strokeWidth={1.6} />
            <text x={bx + w / 2} y={y + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={600} fill={col} fontFamily={FONT}>
              {b.label}
            </text>
          </g>
        );
      })}
    </SvgPart>
  );
}

/** Łuk ze strzałką od (xa, y) do (xb, y), wygięty w górę (kier = −1) albo w dół (kier = 1). */
function Luk({ xa, xb, y, kier, kolor }: { xa: number; xb: number; y: number; kier: -1 | 1; kolor: string }) {
  const mx = (xa + xb) / 2;
  const my = y + kier * 30;
  const tx = xb - mx;
  const ty = y - my;
  const len = Math.hypot(tx, ty) || 1;
  const ux = tx / len;
  const uy = ty / len;
  const a = 9;
  const p1 = `${xb - ux * a - uy * a * 0.55},${y - uy * a + ux * a * 0.55}`;
  const p2 = `${xb - ux * a + uy * a * 0.55},${y - uy * a - ux * a * 0.55}`;
  return (
    <g>
      <path d={`M${xa},${y} Q${mx},${my} ${xb - ux * 4},${y - uy * 4}`} fill="none" stroke={kolor} strokeWidth={2} strokeLinecap="round" />
      <path d={`M${xb},${y} L${p1} L${p2} Z`} fill={kolor} />
    </g>
  );
}

const bulek = (n: number) => {
  if (n === 1) return "bułka";
  const j = n % 10;
  const d = n % 100;
  return j >= 2 && j <= 4 && !(d >= 12 && d <= 14) ? "bułki" : "bułek";
};

/** Zakupy w sklepiku: x bułek po `cena` zł i sok za `sok` zł (albo zamknięte pudełko x). */
function Bulki({ W, ile, zakryta, lit, cena, sok, f }: { W: number; ile: number; zakryta: boolean; lit: string; cena: number; sok: number; f: number }) {
  const n = Math.max(0, Math.min(10, Math.round(ile)));
  const cols = Math.max(1, Math.min(5, n));
  const rows = n > 5 ? 2 : 1;
  const dx = 34;
  const podpisL = zakryta ? `${lit} bułek po ${liczba(cena)} zł` : `${n} ${bulek(n)} po ${liczba(cena)} zł`;
  const rysW = zakryta ? 56 : cols * dx;
  const blokW = Math.max(rysW, szer(podpisL, 15 * f) + 12);
  const sokW = 30;
  const plusW = 40;
  const total = blokW + plusW + sokW;
  const x0 = W / 2 - total / 2;
  const xr = x0 + (blokW - rysW) / 2; // początek rysunku bułek (wyśrodkowany w bloku)
  const cy = 50;
  const podpisY = 104;
  const bx = x0 + blokW / 2;
  return (
    <SvgPart id="obrazek" anchor={[Math.min(W - 22, x0 + total + 26), 24]}>
      {zakryta ? (
        <g>
          <rect x={xr} y={cy - 24} width={56} height={48} rx={8} fill={P.x} fillOpacity={0.85} stroke={P.x} strokeWidth={2} />
          <text x={xr + 28} y={cy + 9} textAnchor="middle" fontSize={26} fontWeight={700} fontStyle="italic" fill={CIEMNY} fontFamily={FONT}>
            {lit}
          </text>
        </g>
      ) : (
        <g>
          {Array.from({ length: n }, (_, i) => {
            const c = i % 5;
            const r = Math.floor(i / 5);
            const x = xr + c * dx + dx / 2;
            const y = rows === 2 ? cy - 13 + r * 26 : cy;
            return (
              <g key={i} className="wl-mv">
                <ellipse cx={x} cy={y} rx={14} ry={9.5} fill="rgba(242,241,248,0.12)" stroke={P.muted} strokeWidth={1.6} />
                <path d={`M${x - 6},${y - 3} q3,-3 6,0 M${x + 1},${y - 3} q3,-3 6,0`} fill="none" stroke={P.muted} strokeWidth={1.3} />
              </g>
            );
          })}
        </g>
      )}
      <text x={x0 + blokW + plusW / 2} y={cy + 9} textAnchor="middle" fontSize={26} fill={P.muted} fontFamily={FONT}>
        +
      </text>
      <g>
        <path
          d={`M${x0 + blokW + plusW},${cy - 12} l${sokW / 2},-10 l${sokW / 2},10 v32 h${-sokW} Z`}
          fill="rgba(242,241,248,0.10)"
          stroke={P.muted}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <text x={x0 + blokW + plusW + sokW / 2} y={cy + 12} textAnchor="middle" fontSize={11} fill={P.muted} fontFamily={FONT}>
          sok
        </text>
      </g>
      <text x={bx} y={podpisY} textAnchor="middle" fontSize={15 * f} fill={P.muted} fontFamily={FONT}>
        {zakryta ? (
          <>
            <tspan fill={P.x} fontWeight={700} fontStyle="italic">
              {lit}
            </tspan>
            {` bułek po ${liczba(cena)} zł`}
          </>
        ) : (
          <>
            <tspan fill={P.x} fontWeight={700}>
              {n}
            </tspan>
            {` ${bulek(n)} po ${liczba(cena)} zł`}
          </>
        )}
      </text>
      <text x={x0 + blokW + plusW + sokW / 2} y={podpisY} textAnchor="middle" fontSize={15 * f} fill={P.muted} fontFamily={FONT}>
        {`${liczba(sok)} zł`}
      </text>
    </SvgPart>
  );
}

/* ───────────────────────── tryby „maszyna” i „równanie” ───────────────────────── */

type Rodzaj = "lit" | "pud" | "val" | "alg" | "q";
interface Okienko {
  toks: Tok[];
  rodzaj: Rodzaj;
  ton: string;
}
/** Wiersz zapisu pod łańcuchem; `eq` – wiersz dziennika wyrównany do znaku „=”. */
interface Wiersz {
  lay: Lay;
  id?: "zapis" | "pulapka" | "sprawdzenie";
  gap?: number;
  eq?: { l: Lay; r: Lay; lw: number; rw: number };
}

function Maszyna({ rownanie }: { rownanie: boolean }) {
  const scene = useScene();
  const src = String(useSceneValue("dzialania", "*3 +5"));
  const L = parsujLancuch(src);
  const n = L.ops.length;
  const xIn = num(String(useSceneValue("x", 4)));
  const x = Number.isFinite(xIn) ? r9(xIn) : 4;
  const zakrytaIn = !!useSceneValue("litera", false);
  const zakryta = !rownanie && zakrytaIn;
  const kropka = !!useSceneValue("kropka", false);
  const pulapka = String(useSceneValue("pulapka", ""));
  const obrazekIn = String(useSceneValue("obrazek", ""));
  const obrazek = !rownanie && obrazekIn === "bulki";
  const cennik = String(useSceneValue("cennik", ""))
    .split(/[,;\s]+/)
    .filter(Boolean)
    .map(num)
    .filter((v) => Number.isFinite(v));
  const jedn = String(useSceneValue("jedn", ""));
  const podpis = String(useSceneValue("podpis", ""));
  const przepis = useSceneValue<unknown>("przepis", true) !== false;
  const prawaIn = num(String(useSceneValue("prawa", "")));
  const bladIn = !!useSceneValue("blad", false);
  const op0 = L.ops[0]!;
  const op1 = L.ops[1];
  const blad = rownanie && bladIn && n === 2 && op0.k === "*" && !op0.n && !!op1 && (op1.k === "+" || op1.k === "-");
  const eMax = blad ? 3 : rownanie ? n + 1 : n;
  const eDom = rownanie ? 0 : n;
  const eIn = clampInt(useSceneValue("etap", eDom), 0, eMax, eDom);
  const [etap, setEtap] = useState(eIn);
  const resetKey = `${rownanie}|${src}|${eIn}|${scene.step}|${prawaIn}|${blad}`;
  useEffect(() => {
    setEtap(eIn);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const e = Math.min(etap, eMax);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 600;
  // telefon: rysunek jest mocno pomniejszony, więc napisy i przyciski rysujemy większe
  const f = size.w > 0 && size.w < 440 ? 1.2 : 1;

  /* ── liczby ── */
  const vals = wartosci(L, x);
  const c = L.prawa ?? (Number.isFinite(prawaIn) ? prawaIn : vals[n]!);
  const rv: number[] = new Array<number>(n + 1).fill(0);
  rv[n] = c;
  for (let i = n - 1; i >= 0; i--) rv[i] = r9(cofnij(L.ops[i]!, rv[i + 1]!));
  const sol = rv[0]!;
  const fv = wartosci(L, sol);
  // pułapka w równaniu: dzielenie przed odjęciem – a·x ± b = c → (źle) x ± b = c : a
  const bA = op0.v;
  const bB = op1?.v ?? 0;
  const bPlus = op1?.k === "+";
  const xBlad = r9(c / bA - (bPlus ? bB : -bB));
  const fvBlad = wartosci(L, xBlad);

  /* ── okienka łańcucha ── */
  const litera = (): Okienko => ({ toks: [S(L.lit, CIEMNY, true, true)], rodzaj: "lit", ton: P.x });
  const algebra = (i: number, ton: string): Okienko => ({ toks: zapisz(L, i, { x: null, zwin: -1, kropka: !rownanie && kropka }, vals).toks, rodzaj: "alg", ton });
  const liczbaW = (v: number, ton: string, dopisek = ""): Okienko => ({ toks: [S(liczba(v) + dopisek)], rodzaj: "val", ton });
  const wPudelku = (v: number, ton: string): Okienko => ({ toks: [S(liczba(v), ton, true)], rodzaj: "pud", ton });
  const okienko = (i: number): Okienko => {
    if (!rownanie) {
      if (zakryta) return i === 0 ? litera() : algebra(i, i === n ? P.accent : P.text);
      if (i === 0) return wPudelku(x, P.x);
      if (i <= e) return liczbaW(vals[i]!, i === n ? P.accent : P.text, i === n && jedn ? ` ${jedn}` : "");
      return { toks: [S("?")], rodzaj: "q", ton: P.dim };
    }
    if (blad) {
      if (i === 0) return e >= 2 ? wPudelku(xBlad, P.warn) : litera();
      if (e >= 3) return liczbaW(fvBlad[i]!, P.warn);
      return i === n ? liczbaW(c, P.text) : algebra(i, P.muted);
    }
    if (e > n) return i === 0 ? wPudelku(sol, P.x) : liczbaW(fv[i]!, i === n ? P.accent : P.text);
    const zn = n - e; // od tego węzła w górę wartości są już znane
    if (i === n) return liczbaW(c, P.text);
    if (i >= zn) return i === 0 ? wPudelku(rv[0]!, P.x) : liczbaW(rv[i]!, i === zn ? P.accent : P.text);
    return i === 0 ? litera() : algebra(i, P.muted);
  };
  const fsB = (narrow ? 19 : 21) * f;
  const boxes = Array.from({ length: n + 1 }, (_, i) => {
    const o = okienko(i);
    return { ...o, lay: uloz(o.toks, fsB, o.ton, true) };
  });
  const bh = Math.max(54 * f, ...boxes.map((b) => b.lay.up + b.lay.dn + 22));
  const bws = boxes.map((b, i) => Math.max((i === 0 ? 60 : 56) * f, b.lay.w + 26));
  const fsL = (narrow ? 17 : 18) * f;
  const pokazCofanie = rownanie && !blad && e >= 1;
  const gaps = L.ops.map((o) => Math.max(54 * f, szer(etykieta(o), fsL, true) + 24, rownanie ? szer(odwrotna(o), fsL, true) + 24 : 0));
  const bx: number[] = [];
  {
    let acc = 0;
    for (let i = 0; i <= n; i++) {
      bx.push(acc);
      acc += bws[i]! + (gaps[i] ?? 0);
    }
  }
  const total = bx[n]! + bws[n]!;
  const sc = Math.min(1, (W - 24) / total);
  const x0 = (W - total * sc) / 2;
  const cy = rownanie ? 100 : obrazek ? 192 : 106;

  /* ── zapis pod łańcuchem ── */
  const maxW = W - 30;
  const fit = (toks: Tok[], fs: number, kol: string, bold: boolean, minFs = 14 * f) => {
    const lay = uloz(toks, fs, kol, bold);
    return lay.w > maxW ? uloz(toks, Math.max(minFs, (fs * maxW) / lay.w), kol, bold) : lay;
  };
  /** Rachunek „a = b = c” w jednym wierszu, a gdy się nie mieści – w dwóch. */
  const rachunek = (st: Tok[][], pre: Tok[], suf: Tok[], fs: number, kol: string, bold: boolean): Lay[] => {
    const caly = [...pre, ...zlacz(st), ...suf];
    if (uloz(caly, fs, kol, bold).w <= maxW) return [uloz(caly, fs, kol, bold)];
    const f2 = fs * 0.86;
    if (uloz(caly, f2, kol, bold).w <= maxW || st.length < 2) return [fit(caly, f2, kol, bold)];
    const half = Math.ceil(st.length / 2);
    return [fit([...pre, ...zlacz(st.slice(0, half)), S(" =")], f2, kol, bold), fit([S("= "), ...zlacz(st.slice(half)), ...suf], f2, kol, bold)];
  };

  const wiersze: Wiersz[] = [];
  const pre: Tok[] = L.nazwa ? [S(L.nazwa, undefined, undefined, L.nazwa.length === 1), S(" = ")] : [];
  const unit: Tok[] = jedn ? [S(` ${jedn}`)] : [];
  const fsZ = (narrow ? 22 : 24) * f;

  if (!rownanie) {
    if (obrazek && cennik.length)
      for (const v of cennik) {
        const st = etapyLiczenia(L, v).map((s) => s.toks);
        wiersze.push({ lay: fit([...pre, ...zlacz([st[0]!, st[st.length - 1]!]), ...unit], (narrow ? 18 : 19) * f, P.muted, false), id: "zapis", gap: 8 });
      }
    if (zakryta) {
      wiersze.push({ lay: fit([...pre, ...zapisz(L, n, { x: null, zwin: -1, kropka }, vals).toks], (narrow ? 29 : 31) * f, P.accent, true), id: "zapis" });
    } else {
      if (!obrazek && przepis)
        wiersze.push({
          lay: fit([...pre, ...zapisz(L, n, { x: null, zwin: -1, kropka: false }, vals).toks, S("   dla   "), S(L.lit, P.x, true, true), S(` = ${liczba(x)}`)], (narrow ? 17 : 18) * f, P.muted, false),
          gap: 14,
        });
      // pułapki: sklejone cyfry albo zgubiony minus
      const sklejOk = pulapka === "sklej" && op0.k === "*" && !op0.n && Number.isInteger(op0.v) && Number.isInteger(x) && x >= 0 && x <= 9;
      const nawiasOk = pulapka === "nawias" && x < 0;
      if (sklejOk) {
        const zle = Number(`${liczba(op0.v)}${liczba(x)}`);
        const zv = [x, zle];
        for (let k = 1; k < n; k++) zv.push(r9(zrob(L.ops[k]!, zv[zv.length - 1]!)));
        const st: Tok[][] = [zapisz(L, n, { x, zwin: 0, kropka: true, spec: { node: 1, toks: [S(String(zle))] } }, zv).toks];
        for (let k = 2; k <= n; k++) st.push(zapisz(L, n, { x, zwin: k, kropka: true }, zv).toks);
        for (const lay of rachunek(st, pre, [...unit, S("   ✗")], (narrow ? 20 : 22) * f, P.warn, true)) wiersze.push({ lay, id: "pulapka", gap: 8 });
      }
      if (nawiasOk) {
        const st = etapyLiczenia(L, Math.abs(x), P.warn).map((s) => s.toks);
        for (const lay of rachunek(st, pre, [...unit, S("   ✗")], (narrow ? 20 : 22) * f, P.warn, true)) wiersze.push({ lay, id: "pulapka", gap: 8 });
      }
      // dobry rachunek – do etapu e
      const st = etapyLiczenia(L, x)
        .filter((s) => s.k <= e)
        .map((s) => s.toks);
      if (e >= n) st[st.length - 1] = [S(liczba(vals[n]!), P.accent, true)];
      else st.push([S("?", P.dim)]);
      const suf: Tok[] = [...(e >= n ? unit : []), ...(sklejOk || nawiasOk ? [S("   ✓", P.accent)] : [])];
      for (const lay of rachunek(st, pre, suf, fsZ, P.text, true)) wiersze.push({ lay, id: "zapis", gap: 8 });
    }
  } else {
    // dziennik ruchów: wiersze wyrównane do znaku „=”
    const rowsJ: { l: Tok[]; r: Tok[]; kol: string; bold: boolean }[] = [];
    if (blad) {
      const kb = bPlus ? "+" : MIN;
      rowsJ.push({ l: zapisz(L, 2, { x: null, zwin: -1, kropka: false }, vals).toks, r: [S(` = ${liczba(c)}`), ...(e >= 1 ? [S(`    | : ${liczba(bA)}`, P.warn)] : [])], kol: P.text, bold: e === 0 });
      if (e >= 1)
        rowsJ.push({
          l: [S(L.lit, P.x, true, true), S(` ${kb} ${liczba(bB)}`)],
          r: [S(` = ${liczba(r9(c / bA))}`), ...(e >= 2 ? [S(`    | ${bPlus ? MIN : "+"} ${liczba(bB)}`, P.warn)] : [])],
          kol: P.warn,
          bold: e === 1,
        });
      if (e >= 2) rowsJ.push({ l: [S(L.lit, P.x, true, true)], r: [S(` = ${liczba(xBlad)}`)], kol: P.warn, bold: true });
    } else {
      for (let j = 0; j <= Math.min(e, n); j++) {
        if (e > n && j > 0 && j < n) continue; // przy sprawdzeniu: tylko równanie i wynik
        const node = n - j;
        const r: Tok[] = [S(" = "), S(liczba(rv[node]!), j === n ? P.accent : undefined)];
        if (j < e && j < n && e <= n) r.push(S(`    | ${odwrotna(L.ops[node - 1]!)}`, P.accent));
        rowsJ.push({ l: zapisz(L, node, { x: null, zwin: -1, kropka: false }, vals).toks, r, kol: j === n ? P.accent : P.text, bold: j === Math.min(e, n) });
      }
    }
    // wspólna wielkość czcionki, tak żeby najszerszy wiersz się zmieścił
    const mierz = (f: number) => {
      const ls = rowsJ.map((w) => uloz(w.l, f, w.kol, w.bold));
      const rs = rowsJ.map((w) => uloz(w.r, f, w.kol, w.bold));
      return { ls, rs, lw: Math.max(0, ...ls.map((l) => l.w)), rw: Math.max(0, ...rs.map((r) => r.w)) };
    };
    const fsJ = (narrow ? 21 : 23) * f;
    let mm = mierz(fsJ);
    if (mm.lw + mm.rw > maxW) mm = mierz(Math.max(14 * f, (fsJ * maxW) / (mm.lw + mm.rw)));
    rowsJ.forEach((_, i) => {
      const l = mm.ls[i]!;
      const r = mm.rs[i]!;
      wiersze.push({ lay: { w: mm.lw + mm.rw, up: Math.max(l.up, r.up), dn: Math.max(l.dn, r.dn), draw: () => null }, id: "zapis", gap: 10, eq: { l, r, lw: mm.lw, rw: mm.rw } });
    });
    if (blad && e >= 3) {
      const st = etapyLiczenia(L, xBlad, P.warn).map((s) => s.toks);
      for (const lay of rachunek(st, [S("L = ")], [S(` ≠ ${liczba(c)}`), S("   ✗")], (narrow ? 19 : 21) * f, P.warn, true)) wiersze.push({ lay, id: "sprawdzenie", gap: 8 });
    }
    if (!blad && e > n) {
      const st = etapyLiczenia(L, sol).map((s) => s.toks);
      st[st.length - 1] = [S(liczba(fv[n]!), P.accent, true)];
      for (const lay of rachunek(st, [S("L = ")], [S(" = P"), S("   ✓", P.accent)], (narrow ? 19 : 21) * f, P.text, true)) wiersze.push({ lay, id: "sprawdzenie", gap: 8 });
    }
  }

  /* ── przyciski ── */
  const buttons: Btn[] = [];
  if (!rownanie) {
    if (!zakryta && e < n) buttons.push({ key: "dalej", label: `policz ${etykieta(L.ops[e]!)}`, on: () => setEtap(e + 1) });
    if (!zakryta && eIn < n && e > 0) buttons.push({ key: "reset", label: "↺ od nowa", on: () => setEtap(0), tone: "muted" });
  } else if (blad) {
    if (e === 0) buttons.push({ key: "dalej", label: `: ${liczba(bA)} najpierw`, on: () => setEtap(1), tone: "warn" });
    if (e === 1) buttons.push({ key: "dalej", label: `${bPlus ? MIN : "+"} ${liczba(bB)} z obu stron`, on: () => setEtap(2), tone: "warn" });
    if (e === 2) buttons.push({ key: "dalej", label: "✓ sprawdź", on: () => setEtap(3) });
    if (e > 0) buttons.push({ key: "reset", label: "↺ od nowa", on: () => setEtap(0), tone: "muted" });
  } else {
    if (e < n) buttons.push({ key: "dalej", label: `${odwrotna(L.ops[n - e - 1]!)} z obu stron`, on: () => setEtap(e + 1) });
    else if (e === n) buttons.push({ key: "dalej", label: "✓ sprawdź", on: () => setEtap(n + 1) });
    if (e > 0) buttons.push({ key: "reset", label: "↺ od nowa", on: () => setEtap(0), tone: "muted" });
  }
  const hBtn = 42 * f;
  const byBtn = H - hBtn - 12;

  /* ── rozmieszczenie wierszy w pionie ── */
  const yStart = rownanie ? cy + (bh / 2 + 40 + fsL) * sc + 12 : cy + (bh / 2 + 30 + 14 * f) * sc + 4;
  const yMax = buttons.length ? byBtn - 10 : H - 14;
  let yy = yStart;
  const bazy = wiersze.map((w) => {
    const base = yy + w.lay.up;
    yy = base + w.lay.dn + (w.gap ?? 10);
    return base;
  });
  const dol = yy - w0gap(wiersze);
  const nadmiar = dol - yMax;
  if (nadmiar > 0 && bazy.length > 1) bazy.forEach((_, i) => (bazy[i] = bazy[i]! - (nadmiar * i) / (bazy.length - 1)));
  // cały rysunek (bez przycisków) wyśrodkowany w pionie w wolnym miejscu
  const gora = obrazek ? 14 : cy - (bh / 2 + 48) * sc;
  const offY = Math.max(0, Math.min(60, (yMax - Math.max(dol, cy + (bh / 2 + 30) * sc) - (gora - 12)) / 2));

  const prawyBrzeg = (w: Wiersz) => (w.eq ? (W + w.eq.lw + w.eq.rw) / 2 : (W + w.lay.w) / 2);
  const rysujWiersz = (w: Wiersz, i: number) => {
    const base = bazy[i]!;
    if (w.eq) {
      const eqX = (W - (w.eq.lw + w.eq.rw)) / 2 + w.eq.lw;
      return (
        <g key={i}>
          {w.eq.l.draw(eqX - w.eq.l.w, base)}
          {w.eq.r.draw(eqX, base)}
        </g>
      );
    }
    return <g key={i}>{w.lay.draw((W - w.lay.w) / 2, base)}</g>;
  };
  const grupa = (id: "zapis" | "pulapka" | "sprawdzenie") => {
    const ws = wiersze.map((w, i) => ({ w, i })).filter(({ w }) => w.id === id);
    const last = ws[ws.length - 1];
    if (!last) return null;
    return (
      <SvgPart id={id} anchor={[Math.min(W - 22, prawyBrzeg(last.w) + 20), bazy[last.i]! - 8]}>
        {ws.map(({ w, i }) => rysujWiersz(w, i))}
      </SvgPart>
    );
  };

  /* ── okienka ── */
  const opisDol = (i: number) => (i === 0 ? `pudełko ${L.lit}` : i === n ? podpis || L.nazwa || (zakryta ? "wyrażenie" : "wynik") : "");
  const pudloRys = (i: number) => {
    const b = boxes[i]!;
    const xb = bx[i]!;
    const w = bws[i]!;
    const lit = b.rodzaj === "lit";
    const pud = b.rodzaj === "pud";
    const stroke = lit || pud ? (b.ton === P.warn ? P.warn : P.x) : b.ton === P.accent ? P.accent : b.ton === P.warn ? P.warn : b.rodzaj === "q" ? P.faint : "rgba(242,241,248,0.42)";
    return (
      <g>
        <rect
          x={xb}
          y={-bh / 2}
          width={w}
          height={bh}
          rx={10}
          fill={lit || pud ? P.x : "rgba(242,241,248,0.05)"}
          fillOpacity={lit ? 0.85 : pud ? 0.16 : 1}
          stroke={stroke}
          strokeWidth={2}
          strokeDasharray={b.rodzaj === "q" ? "5 5" : undefined}
        />
        {b.lay.draw(xb + (w - b.lay.w) / 2, (b.lay.up - b.lay.dn) / 2)}
        {!rownanie && opisDol(i) && (
          <text x={xb + w / 2} y={bh / 2 + 22 * f} textAnchor="middle" fontSize={14 * f} fill={P.muted} fontFamily={FONT}>
            {opisDol(i)}
          </text>
        )}
      </g>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} className={scene.motion > 0 ? undefined : "wl-static"} role="img" aria-label={`Wyrażenie z literą ${L.lit}`}>
      <style>{STYL}</style>
      <g transform={`translate(0 ${offY})`}>
      {obrazek && <Bulki W={W} ile={x} zakryta={zakryta} lit={L.lit} cena={op0.v} sok={op1?.v ?? 0} f={f} />}

      <g transform={`translate(${x0} ${cy}) scale(${sc})`}>
        <SvgPart id="dzialania" anchor={[bx[0]! + bws[0]! + (gaps[0] ?? 0) / 2 + 30, -bh / 2 - 34]}>
          {L.ops.map((o, i) => {
            const xa = bx[i]! + bws[i]! - 6;
            const xb = bx[i + 1]! + 6;
            return (
              <g key={i}>
                <Luk xa={xa} xb={xb} y={-bh / 2} kier={-1} kolor={rownanie ? P.muted : P.line} />
                <text x={(xa + xb) / 2} y={-bh / 2 - 24} textAnchor="middle" fontSize={fsL} fontWeight={700} fill={P.text} fontFamily={FONT}>
                  {etykieta(o)}
                </text>
              </g>
            );
          })}
          {boxes.map((_, i) => (i > 0 && i < n ? <g key={i}>{pudloRys(i)}</g> : null))}
        </SvgPart>
        {pokazCofanie && (
          <SvgPart id="cofanie" anchor={[bx[n]! - (gaps[n - 1] ?? 0) / 2 + 34, bh / 2 + 44]}>
            {L.ops.map((o, i) => {
              if (i < n - Math.min(e, n)) return null;
              const xa = bx[i + 1]! + 6;
              const xb = bx[i]! + bws[i]! - 6;
              return (
                <g key={i}>
                  <Luk xa={xa} xb={xb} y={bh / 2} kier={1} kolor={P.accent} />
                  <text x={(xa + xb) / 2} y={bh / 2 + 24 + fsL * 0.8} textAnchor="middle" fontSize={fsL} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                    {odwrotna(o)}
                  </text>
                </g>
              );
            })}
          </SvgPart>
        )}
        <SvgPart id="pudelko" anchor={[bx[0]! + 6, -bh / 2 - 6]}>
          {pudloRys(0)}
        </SvgPart>
        <SvgPart id="wynik" anchor={[bx[n]! + bws[n]! + 4, -bh / 2 - 6]}>
          {pudloRys(n)}
        </SvgPart>
      </g>

      {grupa("pulapka")}
      {grupa("zapis")}
      {grupa("sprawdzenie")}
      {wiersze.map((w, i) => (w.id ? null : rysujWiersz(w, i)))}
      </g>

      <Przyciski buttons={buttons} cx={W / 2} y={byBtn} fs={(narrow ? 17 : 16) * f} h={hBtn} />
    </SvgStage>
  );
}

/** Odstęp pod ostatnim wierszem (nie liczy się do wysokości bloku). */
const w0gap = (ws: Wiersz[]) => ws[ws.length - 1]?.gap ?? 10;

/* ───────────────────────── tryb „pudełka”: rysunek do zadania tekstowego ───────────────────────── */

interface Rzad {
  nazwa: string;
  boxes: number;
  stala?: number;
  stalaNazwa?: string;
}
interface Zadanie {
  x: number;
  jedn: string;
  rzedy: Rzad[];
  sumaNazwa: string;
  razem?: string;
  niewiadoma: string;
  odpowiedz: string;
}

const ZADANIA: Record<string, Zadanie> = {
  zeszyty: {
    x: 7,
    jedn: "zł",
    rzedy: [{ nazwa: "4 zeszyty i piórnik", boxes: 4, stala: 26, stalaNazwa: "piórnik" }],
    sumaNazwa: "zapłacił",
    niewiadoma: "x – cena jednego zeszytu (zł)",
    odpowiedz: "Jeden zeszyt kosztował 7 zł.",
  },
  kasztany: {
    x: 14,
    jedn: "",
    rzedy: [
      { nazwa: "Antek", boxes: 1 },
      { nazwa: "Zuzia – 2 razy więcej", boxes: 2 },
    ],
    sumaNazwa: "razem",
    razem: "Antek i Zuzia razem",
    niewiadoma: "x – liczba kasztanów Antka",
    odpowiedz: "Antek zebrał 14, a Zuzia 28 kasztanów.",
  },
  dzialka: {
    x: 7,
    jedn: "m",
    rzedy: [
      { nazwa: "krótszy bok", boxes: 1 },
      { nazwa: "dłuższy bok (o 3 m)", boxes: 1, stala: 3 },
    ],
    sumaNazwa: "półobwód 34 : 2 =",
    razem: "krótszy i dłuższy bok",
    niewiadoma: "x – długość krótszego boku (m)",
    odpowiedz: "Działka ma wymiary 7 m na 10 m.",
  },
  zagadka: {
    x: 7,
    jedn: "",
    rzedy: [{ nazwa: "liczba razy 3, potem + 8", boxes: 3, stala: 8 }],
    sumaNazwa: "wynik",
    niewiadoma: "x – pomyślana liczba",
    odpowiedz: "Pomyślana liczba to 7.",
  },
};

const wyrRzedu = (k: number, c: number) => `${k === 1 ? "x" : `${k}x`}${c ? ` + ${liczba(c)}` : ""}`;

function Pudelka() {
  const scene = useScene();
  const klucz = String(useSceneValue("zadanie", "zeszyty"));
  const Z = ZADANIA[klucz] ?? ZADANIA.zeszyty!;
  const K = Z.rzedy.reduce((a, r) => a + r.boxes, 0);
  const C = Z.rzedy.reduce((a, r) => a + (r.stala ?? 0), 0);
  const SUM = K * Z.x + C;
  const multi = Z.rzedy.length > 1;
  const eM = C > 0 ? 4 : -1;
  const eD = K > 1 ? 4 + (C > 0 ? 1 : 0) : -1;
  const eS = 4 + (C > 0 ? 1 : 0) + (K > 1 ? 1 : 0);
  const eIn = clampInt(useSceneValue("etap", 0), 0, eS, 0);
  const [etap, setEtap] = useState(eIn);
  const resetKey = `${klucz}|${eIn}|${scene.step}`;
  useEffect(() => {
    setEtap(eIn);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const e = Math.min(etap, eS);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 600;
  const f = size.w > 0 && size.w < 440 ? 1.2 : 1;
  const jd = Z.jedn ? ` ${Z.jedn}` : "";

  const m = narrow ? 22 : 48;
  const u = (W - 2 * m) / SUM;
  const bh = 46 * Math.min(f, 1.1);
  const sprawdz = e >= eS;
  const scalone = multi && e >= 3 && !sprawdz;
  const znane = sprawdz || (K > 1 ? e >= eD : C > 0 && e >= eM);
  const usunieta = C > 0 && e >= eM && !sprawdz;
  const top0 = 64;
  const rowTop = (r: number) => top0 + (scalone ? 0 : r) * 100;

  /* ── kawałki: pudełka x i stałe ── */
  type Kawalek = { key: string; kind: "x" | "c"; w: number; row: number; first: boolean; v: number; nazwa?: string };
  const kawalki: Kawalek[] = [];
  Z.rzedy.forEach((r, ri) => {
    for (let j = 0; j < r.boxes; j++) kawalki.push({ key: `b${ri}-${j}`, kind: "x", w: Z.x * u, row: ri, first: ri === 0 && j === 0, v: Z.x });
    if (r.stala) kawalki.push({ key: `c${ri}`, kind: "c", w: r.stala * u, row: ri, first: false, v: r.stala, nazwa: r.stalaNazwa });
  });
  const pos = new Map<string, number>();
  {
    const acc = Z.rzedy.map(() => m);
    let all = m;
    for (const k of kawalki) {
      if (scalone) {
        pos.set(k.key, all);
        all += k.w;
      } else {
        pos.set(k.key, acc[k.row]!);
        acc[k.row]! += k.w;
      }
    }
  }

  const fsBox = (narrow ? 18 : 20) * f;
  const kawalekRys = (k: Kawalek) => {
    const X = pos.get(k.key)!;
    const Y = rowTop(scalone ? 0 : k.row);
    if (k.kind === "c") {
      const pelna = k.nazwa ? `${k.nazwa} ${liczba(k.v)}${jd}` : `${liczba(k.v)}${jd}`;
      const fsC = 15 * f;
      const tekst = szer(pelna, fsC, true) + 10 < k.w ? pelna : szer(`${liczba(k.v)}${jd}`, fsC, true) + 8 < k.w ? `${liczba(k.v)}${jd}` : liczba(k.v);
      return (
        <g key={k.key} className="wl-mv" style={{ transform: `translate(${X}px, ${Y + (usunieta ? 34 : 0)}px)`, opacity: usunieta ? 0.28 : 1 }}>
          <rect x={1.5} y={0} width={Math.max(4, k.w - 3)} height={bh} rx={7} fill={P.y} fillOpacity={0.28} stroke={P.y} strokeWidth={2} />
          <text x={k.w / 2} y={bh / 2 + fsC * 0.36} textAnchor="middle" fontSize={fsC} fontWeight={700} fill={P.text} fontFamily={FONT}>
            {tekst}
          </text>
          {usunieta && <line x1={4} x2={k.w - 4} y1={bh / 2} y2={bh / 2} stroke={P.warn} strokeWidth={2.2} />}
        </g>
      );
    }
    const stan = znane ? "val" : e >= 2 || (e >= 1 && k.first) ? "x" : "q";
    return (
      <g key={k.key} className="wl-mv" style={{ transform: `translate(${X}px, ${Y}px)` }}>
        <rect
          x={1.5}
          y={0}
          width={Math.max(4, k.w - 3)}
          height={bh}
          rx={7}
          fill={stan === "q" ? "transparent" : P.x}
          fillOpacity={stan === "x" ? 0.85 : 0.16}
          stroke={P.x}
          strokeWidth={2}
          strokeDasharray={stan === "q" ? "5 5" : undefined}
        />
        <text
          x={k.w / 2}
          y={bh / 2 + fsBox * 0.36}
          textAnchor="middle"
          fontSize={stan === "val" ? fsBox : fsBox + 2}
          fontWeight={700}
          fontStyle={stan === "x" ? "italic" : undefined}
          fill={stan === "x" ? CIEMNY : stan === "val" ? P.x : P.muted}
          fontFamily={FONT}
        >
          {stan === "q" ? "?" : stan === "x" ? "x" : liczba(k.v)}
        </text>
      </g>
    );
  };

  /* ── podpisy rzędów ── */
  const fsP = (narrow ? 15 : 16) * f;
  const podpisy: { key: string; x: number; y: number; toks: Tok[] }[] = [];
  const wartRzedu = (r: Rzad) => r.boxes * Z.x + (r.stala ?? 0);
  if (scalone) {
    podpisy.push({ key: "p0", x: m, y: rowTop(0) - 12, toks: [S(`${Z.razem ?? ""}: `), ...alg(Z.rzedy.map((r) => wyrRzedu(r.boxes, r.stala ?? 0)).join(" + ")), ...(multi && C === 0 ? [S(" = "), ...alg(wyrRzedu(K, 0))] : [])] });
  } else
    Z.rzedy.forEach((r, ri) => {
      const toks: Tok[] = [S(r.nazwa)];
      if (sprawdz) {
        const term = r.stala ? (r.boxes === 1 ? `${liczba(Z.x)} + ${liczba(r.stala)}` : `${r.boxes} · ${liczba(Z.x)} + ${liczba(r.stala)}`) : r.boxes === 1 ? "" : `${r.boxes} · ${liczba(Z.x)}`;
        toks.push(S(": "), S(term ? `${term} = ` : ""), S(`${liczba(wartRzedu(r))}${jd}`, P.accent, true));
      } else if (e >= 2) toks.push(S(": "), ...alg(wyrRzedu(r.boxes, r.stala ?? 0)));
      podpisy.push({ key: `p${ri}`, x: m, y: rowTop(ri) - 12, toks });
    });

  /* ── klamra (suma) ── */
  const klamraX1 = m;
  const klamraX2 = m + (usunieta ? K * Z.x * u : SUM * u);
  const klamraY = rowTop(0) + bh + 10;
  const pokazKlamre = !multi || scalone;
  const sumaTekst: Tok[] = usunieta ? [S(`${liczba(SUM)} ${MIN} ${liczba(C)} = ${liczba(SUM - C)}${jd}`)] : [S(`${Z.sumaNazwa} `), S(`${liczba(SUM)}${jd}`, undefined, true)];

  const laySuma = uloz(sumaTekst, (narrow ? 17 : 18) * f, usunieta ? P.accent : P.text, false);

  /* ── dziennik równań ── */
  type RowJ = { l: Tok[]; r: Tok[]; od: number; suf?: { s: string; od: number }; kol?: string };
  const rowsJ: RowJ[] = [];
  if (multi) rowsJ.push({ l: alg(Z.rzedy.map((r) => (r.stala ? `(${wyrRzedu(r.boxes, r.stala)})` : wyrRzedu(r.boxes, 0))).join(" + ")), r: [S(` = ${liczba(SUM)}`)], od: 3 });
  rowsJ.push({ l: alg(wyrRzedu(K, C)), r: [S(` = ${liczba(SUM)}`)], od: 3, suf: C > 0 ? { s: `| ${MIN} ${liczba(C)}`, od: eM } : K > 1 ? { s: `| : ${K}`, od: eD } : undefined });
  if (C > 0) rowsJ.push({ l: alg(wyrRzedu(K, 0)), r: [S(` = ${liczba(SUM - C)}`)], od: eM, suf: K > 1 ? { s: `| : ${K}`, od: eD } : undefined });
  if (K > 1) rowsJ.push({ l: alg("x"), r: [S(" = "), S(liczba(Z.x), P.accent, true)], od: eD, kol: P.accent });

  const fsJ = (narrow ? 20 : 22) * f;
  const widoczne = sprawdz ? rowsJ.slice(-1) : rowsJ.filter((r) => e >= r.od);
  const ostatni = widoczne[widoczne.length - 1];
  const jl = widoczne.map((r) => uloz(r.l, fsJ, r.kol ?? P.text, r === ostatni));
  const jr = widoczne.map((r) => uloz([...r.r, ...(r.suf && e >= r.suf.od && !sprawdz ? [S(`    ${r.suf.s}`, P.accent)] : [])], fsJ, r.kol ?? P.text, r === ostatni));
  const lw = Math.max(0, ...jl.map((l) => l.w));
  const rw = Math.max(0, ...jr.map((r) => r.w));
  const jsc = lw + rw > W - 30 ? (W - 30) / (lw + rw) : 1;
  const eqX = (W - (lw + rw) * jsc) / 2 + lw * jsc;
  const yJ = multi && !scalone ? top0 + 100 + bh + 40 : top0 + bh + 84;

  // sprawdzenie w treści (liczone z danych)
  const sprawdzenie: Tok[] = (() => {
    if (!multi) {
      const r = Z.rzedy[0]!;
      const kx = r.boxes * Z.x;
      return r.stala
        ? [S(`${r.boxes} · `), S(liczba(Z.x), P.x, true), S(` + ${liczba(r.stala)} = ${liczba(kx)} + ${liczba(r.stala)} = ${liczba(SUM)}${jd}`), S("   ✓", P.accent)]
        : [S(`${r.boxes} · `), S(liczba(Z.x), P.x, true), S(` = ${liczba(SUM)}${jd}`), S("   ✓", P.accent)];
    }
    const out: Tok[] = [];
    Z.rzedy.forEach((r, i) => {
      if (i) out.push(S(" + "));
      if (r.stala) out.push(S("("), ...(r.boxes > 1 ? [S(`${r.boxes} · `)] : []), S(liczba(Z.x), P.x, true), S(` + ${liczba(r.stala)})`));
      else out.push(...(r.boxes > 1 ? [S(`${r.boxes} · `)] : []), S(liczba(Z.x), P.x, true));
    });
    out.push(S(` = ${Z.rzedy.map((r) => liczba(wartRzedu(r))).join(" + ")} = ${liczba(SUM)}${jd}`), S("   ✓", P.accent));
    return out;
  })();
  const fsS = (narrow ? 18 : 20) * f;
  const laySpr = (() => {
    const l = uloz(sprawdzenie, fsS, P.text, true);
    return l.w > W - 30 ? uloz(sprawdzenie, Math.max(13, (fsS * (W - 30)) / l.w), P.text, true) : l;
  })();
  const layOdp = (() => {
    const t = [S(Z.odpowiedz)];
    const l = uloz(t, fsS, P.accent, true);
    return l.w > W - 30 ? uloz(t, Math.max(13, (fsS * (W - 30)) / l.w), P.accent, true) : l;
  })();
  const layNiew = uloz(alg(Z.niewiadoma), (narrow ? 18 : 19) * f, P.text, false);

  /* ── przyciski ── */
  const buttons: Btn[] = [];
  if (e < eS) buttons.push({ key: "dalej", label: "Dalej ▸", on: () => setEtap(e + 1) });
  if (e > 0) buttons.push({ key: "reset", label: "↺ od nowa", on: () => setEtap(0), tone: "muted" });
  const hBtn = 42 * f;
  const byBtn = H - hBtn - 12;

  const xBox = kawalki.find((k) => k.first)!;
  const stala = kawalki.find((k) => k.kind === "c");
  let yRow = yJ;
  const rowsOut: ReactNode[] = [];
  widoczne.forEach((_, i) => {
    const l = jl[i]!;
    const r = jr[i]!;
    const base = yRow + Math.max(l.up, r.up) * jsc;
    rowsOut.push(
      <g key={i} transform={`translate(${eqX} ${base}) scale(${jsc}) translate(${-eqX} ${-base})`}>
        {l.draw(eqX - l.w, base)}
        {r.draw(eqX, base)}
      </g>,
    );
    yRow = base + Math.max(l.dn, r.dn) * jsc + 10;
  });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} className={scene.motion > 0 ? undefined : "wl-static"} role="img" aria-label={`Rysunek do zadania: ${Z.odpowiedz}`}>
      <style>{STYL}</style>

      {podpisy.map((p) => {
        // długi podpis (np. przy sprawdzeniu na telefonie) zmniejszamy, żeby nie wyszedł poza scenę
        const wolne = multi && !scalone && p.key === "p0" ? W - 2 * m - szer(`${Z.sumaNazwa} ${liczba(SUM)}${jd}  ✓`, fsP) - 16 : W - 2 * m;
        const l0 = uloz(p.toks, fsP, P.muted, false);
        const l = l0.w > wolne ? uloz(p.toks, Math.max(12, (fsP * wolne) / l0.w), P.muted, false) : l0;
        return <g key={p.key}>{l.draw(p.x, p.y)}</g>;
      })}
      {multi && !scalone && (
        <text x={W - m} y={rowTop(0) - 12} textAnchor="end" fontSize={fsP} fill={P.muted} fontFamily={FONT}>
          {`${Z.sumaNazwa}${Z.sumaNazwa.endsWith("=") ? " " : ": "}`}
          <tspan fontWeight={700} fill={P.text}>{`${liczba(SUM)}${jd}`}</tspan>
          {sprawdz ? <tspan fill={P.accent}>{"  ✓"}</tspan> : null}
        </text>
      )}

      <SvgPart id="pudelka" anchor={[pos.get(xBox.key)! + 10, rowTop(0) - 2]}>
        {kawalki.filter((k) => k.kind === "x").map(kawalekRys)}
      </SvgPart>
      {stala && (
        <SvgPart id="stale" anchor={[Math.min(W - 20, pos.get(stala.key)! + stala.w - 6), rowTop(scalone ? 0 : stala.row) + bh + (usunieta ? 34 : 0) + 4]}>
          {kawalki.filter((k) => k.kind === "c").map(kawalekRys)}
        </SvgPart>
      )}
      {pokazKlamre && (
        <SvgPart id="klamra" anchor={[Math.min(W - 20, klamraX2 + 6), klamraY + 30]}>
          <path
            className="wl-mv"
            d={`M${klamraX1},${klamraY} q0,9 9,9 H${(klamraX1 + klamraX2) / 2 - 9} q9,0 9,9 q0,-9 9,-9 H${klamraX2 - 9} q9,0 9,-9`}
            fill="none"
            stroke={usunieta ? P.accent : P.line}
            strokeWidth={2}
          />
          <g>{laySuma.draw(Math.max(6, Math.min(W - 6 - laySuma.w, (klamraX1 + klamraX2) / 2 - laySuma.w / 2)), klamraY + 22 + laySuma.up)}</g>
        </SvgPart>
      )}

      {(e === 1 || e === 2) && <g>{layNiew.draw((W - layNiew.w) / 2, yJ + layNiew.up)}</g>}
      {widoczne.length > 0 && e >= 3 && (
        <SvgPart id="zapis" anchor={[Math.min(W - 22, eqX + rw * jsc + 18), yJ + 10]}>
          {rowsOut}
        </SvgPart>
      )}
      {sprawdz && (
        <SvgPart id="sprawdzenie" anchor={[Math.min(W - 22, (W + laySpr.w) / 2 + 18), yRow + laySpr.up - 8]}>
          {laySpr.draw((W - laySpr.w) / 2, yRow + laySpr.up)}
          {layOdp.draw((W - layOdp.w) / 2, yRow + laySpr.up + laySpr.dn + 14 + layOdp.up)}
        </SvgPart>
      )}

      <Przyciski buttons={buttons} cx={W / 2} y={byBtn} fs={(narrow ? 17 : 16) * f} h={hBtn} />
    </SvgStage>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function WyrazenieZLiterami() {
  const tryb = String(useSceneValue("tryb", "maszyna"));
  if (tryb === "pudelka") return <Pudelka />;
  return <Maszyna rownanie={tryb === "rownanie"} />;
}
