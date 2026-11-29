/**
 * Pomocnik sceny `matematyka/kafelek-algebry-nawiasy` (plik bez `.scene` – nie jest sceną; bez three.js).
 *
 * - jednomiany i sumy jako napisy (5x², −x, 3; prawdziwy minus „−”),
 * - kafelek algebry (x², x, 1; dodatni – pełny niebieski, ujemny – różowy z przerywaną ramką),
 * - układanie „bloków” w wiersze z zawijaniem (telefon),
 * - wzory z ułamkami (fizyka, geometria, chemia): parser, wartość liczbowa, rysunek z kreską ułamkową
 *   i indeksami dolnymi (m_s, c_p),
 * - napis z indeksami dolnymi i przyciski w scenie (`<g role="button">`, jak w `waga-rownan`).
 */
import type { ReactNode } from "react";
import { FONT, P, liczba } from "./plansza";

/* ───────────────────────── jednomiany i sumy ───────────────────────── */

export type Rodzaj = "x2" | "x" | "1";
export interface Wyraz {
  /** współczynnik (całkowity, ze znakiem) */
  c: number;
  k: Rodzaj;
}

export const MINUS = "−";
export const KOLOR_DOD = P.x; // kafelek dodatni
export const KOLOR_UJ = P.warn; // kafelek ujemny

/** Część literowa: x², x albo nic (wyraz wolny). */
export const czescLiterowa = (k: Rodzaj, L: string) => (k === "x2" ? `${L}²` : k === "x" ? L : "");

/** Jednomian: „5x²”, „−x”, „3”; gdy nie jest pierwszy w sumie – „ + 5x²” / „ − x”. */
export function wyraz(w: Wyraz, L: string, pierwszy = true): string {
  const a = Math.abs(w.c);
  const lit = czescLiterowa(w.k, L);
  const body = (a === 1 && lit ? "" : String(a)) + lit;
  if (pierwszy) return (w.c < 0 ? MINUS : "") + body;
  return (w.c < 0 ? ` ${MINUS} ` : " + ") + body;
}

/** Suma jednomianów (pomija zera); pusta suma to „0”. */
export function suma(ws: Wyraz[], L: string): string {
  const nz = ws.filter((w) => w.c !== 0);
  return nz.length ? nz.map((w, i) => wyraz(w, L, i === 0)).join("") : "0";
}

/** Czynnik w iloczynie: liczba ujemna w nawiasie – „3x · (−5)”. */
export const czynnik = (w: Wyraz, L: string) => (w.c < 0 ? `(${wyraz(w, L)})` : wyraz(w, L));

/** Iloczyn rodzajów: x · x = x², x · 1 = x, 1 · 1 = 1. */
export function razyRodzaj(a: Rodzaj, b: Rodzaj): Rodzaj {
  if (a === "1") return b;
  if (b === "1") return a;
  return "x2";
}

export const NAZWA_RODZAJU: Record<Rodzaj, (L: string) => string> = {
  x2: (L) => `${L}²`,
  x: (L) => L,
  "1": () => "1",
};

/* ───────────────────────── kafelek ───────────────────────── */

export interface KafelekProps {
  x: number;
  y: number;
  w: number;
  h: number;
  /** +1 dodatni, −1 ujemny */
  znak: number;
  /** podpis w środku kafelka (np. „x²”, „−x”) – tylko gdy się mieści */
  podpis?: string;
  /** płynne przesuwanie (transition) */
  ruch?: boolean;
  /** animacja odwrócenia (przy zmianie znaku) */
  obrot?: boolean;
  wybrany?: boolean;
  /** przezroczystość całego kafelka */
  alfa?: number;
  onClick?: () => void;
}

export function Kafelek({ x, y, w, h, znak, podpis, ruch, obrot, wybrany, alfa = 1, onClick }: KafelekProps) {
  const col = znak < 0 ? KOLOR_UJ : KOLOR_DOD;
  const fs = podpis ? Math.min(16, h * 0.42, (w - 4) / Math.max(1, podpis.length * 0.6)) : 0;
  return (
    <g
      className={ruch ? "ka-mv" : undefined}
      style={{ transform: `translate(${x}px, ${y}px)`, opacity: alfa, cursor: onClick ? "pointer" : undefined }}
      onClick={
        onClick
          ? (e) => {
              e.stopPropagation();
              onClick();
            }
          : undefined
      }
    >
      <g key={znak} className={obrot ? "ka-flip" : undefined}>
        <rect
          width={w}
          height={h}
          rx={Math.min(5, Math.min(w, h) * 0.2)}
          fill={col}
          fillOpacity={znak < 0 ? 0.2 : 0.5}
          stroke={wybrany ? P.accent : col}
          strokeWidth={wybrany ? 2.6 : 1.5}
          strokeDasharray={znak < 0 && !wybrany ? "5 3" : undefined}
        />
        {podpis && fs >= 12 && (
          <text
            x={w / 2}
            y={h / 2}
            dy="0.36em"
            textAnchor="middle"
            fontSize={fs}
            fontWeight={700}
            fontStyle="italic"
            fill={znak < 0 ? KOLOR_UJ : P.text}
            fontFamily={FONT}
            pointerEvents="none"
          >
            {podpis}
          </text>
        )}
      </g>
    </g>
  );
}

/* ───────────────────────── układanie bloków w wiersze ───────────────────────── */

export interface Blok {
  w: number;
  h: number;
}
export interface Ulozenie {
  /** lewy górny róg każdego bloku */
  pos: { x: number; y: number }[];
  w: number;
  h: number;
}

/** Bloki od lewej do prawej, z zawijaniem; każdy wiersz wyśrodkowany, bloki wyśrodkowane w pionie w wierszu. */
export function ulozWiersze(bloki: Blok[], szer: number, odstep: number, odstepWierszy: number): Ulozenie {
  const wiersze: number[][] = [];
  let cur: number[] = [];
  let w = 0;
  bloki.forEach((b, i) => {
    const nw = cur.length ? w + odstep + b.w : b.w;
    if (cur.length && nw > szer) {
      wiersze.push(cur);
      cur = [i];
      w = b.w;
    } else {
      cur.push(i);
      w = nw;
    }
  });
  if (cur.length) wiersze.push(cur);
  const pos: { x: number; y: number }[] = bloki.map(() => ({ x: 0, y: 0 }));
  let y = 0;
  let maxW = 0;
  wiersze.forEach((row, ri) => {
    const rw = row.reduce((s, i) => s + bloki[i]!.w, 0) + odstep * (row.length - 1);
    const rh = Math.max(...row.map((i) => bloki[i]!.h));
    maxW = Math.max(maxW, rw);
    let x = (szer - rw) / 2;
    row.forEach((i) => {
      pos[i] = { x, y: y + (rh - bloki[i]!.h) / 2 };
      x += bloki[i]!.w + odstep;
    });
    y += rh + (ri < wiersze.length - 1 ? odstepWierszy : 0);
  });
  return { pos, w: maxW, h: y };
}

/** Siatka n elementów: ile kolumn i wierszy (najwyżej `maxRz` wierszy, co najwyżej `maxKol` w wierszu, jeśli się da). */
export function siatka(n: number, maxKol: number): { kol: number; rz: number } {
  if (n <= 0) return { kol: 0, rz: 0 };
  const rz = Math.ceil(n / maxKol);
  return { kol: Math.ceil(n / rz), rz };
}

/* ───────────────────────── napis z indeksami dolnymi ───────────────────────── */

/** „m_r” → m z indeksem r; reszta tekstu bez zmian. */
export function Bogaty({ s, fs }: { s: string; fs: number }): ReactNode {
  const parts: ReactNode[] = [];
  const re = /([A-Za-z])_([a-z0-9]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push(<tspan key={k++}>{s.slice(last, m.index)}</tspan>);
    parts.push(<tspan key={k++}>{m[1]}</tspan>);
    parts.push(
      <tspan key={k++} dy={fs * 0.28} fontSize={fs * 0.68}>
        {m[2]}
      </tspan>,
    );
    parts.push(
      <tspan key={k++} dy={-fs * 0.28}>
        {"​"}
      </tspan>,
    );
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push(<tspan key={k++}>{s.slice(last)}</tspan>);
  return <>{parts}</>;
}

/** Szacowana szerokość napisu (z indeksami liczonymi węziej). */
export function szerokoscNapisu(s: string, fs: number) {
  const bezPodkr = s.replace(/_([a-z0-9]+)/g, (_, t: string) => "·".repeat(Math.ceil(t.length * 0.7)));
  return bezPodkr.length * fs * 0.56;
}

/* ───────────────────────── przyciski w scenie ───────────────────────── */

export interface Przycisk {
  key: string;
  label: string;
  on: () => void;
  ton: "akcent" | "blad" | "zwykly";
}

/** Rząd przycisków wyśrodkowany w poziomie (gdy się nie mieści – dwa rzędy). Wysokość przycisku 40. */
export function Przyciski({ W, y, przyciski, narrow }: { W: number; y: number; przyciski: Przycisk[]; narrow: boolean }) {
  const fs = narrow ? 17 : 16;
  const ws = przyciski.map((b) => szerokoscNapisu(b.label, fs) + 26);
  const gap = 10;
  const total = ws.reduce((s, v) => s + v, 0) + gap * Math.max(0, przyciski.length - 1);
  const dwaRzedy = total > W - 16 && przyciski.length > 1;
  const rzedy: number[][] = dwaRzedy ? [przyciski.map((_, i) => i).slice(0, Math.ceil(przyciski.length / 2)), przyciski.map((_, i) => i).slice(Math.ceil(przyciski.length / 2))] : [przyciski.map((_, i) => i)];
  const out: ReactNode[] = [];
  rzedy.forEach((row, ri) => {
    const rw = row.reduce((s, i) => s + ws[i]!, 0) + gap * (row.length - 1);
    let x = (W - rw) / 2;
    const by = y - (rzedy.length - 1 - ri) * 46;
    row.forEach((i) => {
      const b = przyciski[i]!;
      const w = ws[i]!;
      const col = b.ton === "akcent" ? P.accent : b.ton === "blad" ? P.warn : P.muted;
      const bx = x;
      out.push(
        <g
          key={b.key}
          className="ka-btn"
          role="button"
          aria-label={b.label.replace(/_/g, "")}
          onClick={(e) => {
            e.stopPropagation();
            b.on();
          }}
        >
          <rect x={bx} y={by} width={w} height={40} rx={20} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={1.6} />
          <text x={bx + w / 2} y={by + 26} textAnchor="middle" fontSize={fs} fontWeight={600} fill={col} fontFamily={FONT}>
            <Bogaty s={b.label} fs={fs} />
          </text>
        </g>,
      );
      x += w + gap;
    });
  });
  return <>{out}</>;
}

/* ───────────────────────── wzory z ułamkami ───────────────────────── */

export type Wn =
  | { t: "num"; v: number; s: string }
  | { t: "var"; n: string; sub?: string }
  | { t: "bin"; op: "+" | "-" | "*" | "imp"; a: Wn; b: Wn }
  | { t: "frac"; n: Wn; d: Wn }
  | { t: "par"; e: Wn };

/**
 * Prosty parser wzorów: litery (z indeksem `m_s`), liczby (też `100%`), + − * / nawiasy, mnożenie przez
 * zestawienie (`2P`, `ah` → bez kropki; `*` → z kropką). `/` robi kreskę ułamkową: licznik = wszystko
 * od początku iloczynu, mianownik = następny czynnik (np. `(a+b)*h/2`, `2P/(a+b)`).
 */
export function parsuj(src: string): Wn {
  const s = src.replace(/\s+/g, "").replace(/−/g, "-").replace(/·/g, "*");
  let i = 0;
  const peek = () => s[i];
  function expr(): Wn {
    let a = term();
    while (peek() === "+" || peek() === "-") {
      const op = s[i++] as "+" | "-";
      a = { t: "bin", op, a, b: term() };
    }
    return a;
  }
  function term(): Wn {
    let a = factor();
    for (;;) {
      const c = peek();
      if (c === "*") {
        i++;
        a = { t: "bin", op: "*", a, b: factor() };
      } else if (c === "/") {
        i++;
        a = { t: "frac", n: a, d: factor() };
      } else if (c !== undefined && /[A-Za-z0-9(]/.test(c)) {
        a = { t: "bin", op: "imp", a, b: factor() };
      } else return a;
    }
  }
  function factor(): Wn {
    const c = peek() ?? "";
    if (c === "(") {
      i++;
      const e = expr();
      i++; // „)”
      return { t: "par", e };
    }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (/[0-9.]/.test(s[j] ?? "")) j++;
      const num = s.slice(i, j);
      i = j;
      let pct = "";
      if (s[i] === "%") {
        pct = "%";
        i++;
      }
      return { t: "num", v: Number(num), s: num + pct };
    }
    if (/[A-Za-z]/.test(c)) {
      const n = s[i++]!;
      if (s[i] === "_") {
        i++;
        let j = i;
        while (/[a-z0-9]/.test(s[j] ?? "")) j++;
        const sub = s.slice(i, j);
        i = j;
        return { t: "var", n, sub };
      }
      return { t: "var", n };
    }
    throw new Error(`Nie rozumiem wzoru „${src}” (znak ${i}).`);
  }
  return expr();
}

export const nazwaZmiennej = (v: { n: string; sub?: string }) => (v.sub ? `${v.n}_${v.sub}` : v.n);

/** Wartość liczbowa (procent liczymy jak liczbę: 100% → 100, wartość c_p podajemy w procentach). */
export function wartosc(e: Wn, vals: Record<string, number>): number {
  switch (e.t) {
    case "num":
      return e.v;
    case "var":
      return vals[nazwaZmiennej(e)] ?? NaN;
    case "par":
      return wartosc(e.e, vals);
    case "frac":
      return wartosc(e.n, vals) / wartosc(e.d, vals);
    case "bin": {
      const a = wartosc(e.a, vals);
      const b = wartosc(e.b, vals);
      return e.op === "+" ? a + b : e.op === "-" ? a - b : a * b;
    }
  }
}

const bezNawiasu = (e: Wn): Wn => (e.t === "par" ? e.e : e);

/** Ruch wykonany tylko po jednej stronie (albo zapis „przed skróceniem”): L · a, L / a, L − a, L + a. */
export function zastosuj(op: "*" | "/" | "-" | "+", arg: Wn, e: Wn): Wn {
  if (op === "/") return { t: "frac", n: bezNawiasu(e), d: arg };
  if (op === "*") {
    const a = e.t === "bin" && (e.op === "+" || e.op === "-") ? ({ t: "par", e } as Wn) : e;
    return { t: "bin", op: "*", a, b: arg };
  }
  return { t: "bin", op, a: e, b: arg };
}

/* rysowanie: elementy w układzie lokalnym (x od 0, y = linia bazowa 0) */
type Prym =
  | { t: "txt"; x: number; y: number; s: string; fs: number; it: boolean; kol: string; sub?: string }
  | { t: "kreska"; x1: number; x2: number; y: number };
interface Uklad {
  w: number;
  up: number;
  dn: number;
  el: Prym[];
}

const szerZnaku = (ch: string) => {
  if (/[0-9]/.test(ch)) return 0.6;
  if (ch === " ") return 0.28;
  if (ch === "·") return 0.3;
  if (ch === "%") return 0.85;
  if (/[+−=]/.test(ch)) return 0.66;
  if (/[()]/.test(ch)) return 0.36;
  if (/[mMwW]/.test(ch)) return 0.86;
  if (/[A-Z]/.test(ch)) return 0.66;
  return 0.54;
};
const szerTekstu = (s: string, fs: number) => s.split("").reduce((a, ch) => a + szerZnaku(ch) * fs, 0);

function tekst(s: string, fs: number, kol: string, it = false, sub?: string): Uklad {
  const w = szerTekstu(s, fs) + (sub ? szerTekstu(sub, fs * 0.68) + fs * 0.04 : 0);
  return { w, up: fs * 0.74, dn: fs * (sub ? 0.42 : 0.24), el: [{ t: "txt", x: 0, y: 0, s, fs, it, kol, sub }] };
}

function wRzad(czesci: Uklad[]): Uklad {
  let x = 0;
  const el: Prym[] = [];
  let up = 0;
  let dn = 0;
  for (const c of czesci) {
    for (const p of c.el) el.push(p.t === "txt" ? { ...p, x: p.x + x } : { ...p, x1: p.x1 + x, x2: p.x2 + x });
    x += c.w;
    up = Math.max(up, c.up);
    dn = Math.max(dn, c.dn);
  }
  return { w: x, up, dn, el };
}

function przesun(u: Uklad, dx: number, dy: number): Prym[] {
  return u.el.map((p) => (p.t === "txt" ? { ...p, x: p.x + dx, y: p.y + dy } : { ...p, x1: p.x1 + dx, x2: p.x2 + dx, y: p.y + dy }));
}

export interface OpcjeWzoru {
  fs: number;
  /** litera szukana – w kolorze akcentu */
  szukana?: string;
  /** podstawienie liczb za litery (test liczbowy) */
  liczby?: Record<string, number>;
}

function uloz(e: Wn, o: OpcjeWzoru): Uklad {
  const { fs } = o;
  switch (e.t) {
    case "num":
      return tekst(e.s, fs, P.text);
    case "var": {
      const nm = nazwaZmiennej(e);
      if (o.liczby && nm in o.liczby) return tekst(liczba(o.liczby[nm]!), fs, P.text);
      return tekst(e.n, fs, nm === o.szukana ? P.accent : P.text, true, e.sub);
    }
    case "par":
      return wRzad([tekst("(", fs, P.muted), uloz(e.e, o), tekst(")", fs, P.muted)]);
    case "bin": {
      const a = uloz(e.a, o);
      const b = uloz(e.b, o);
      if (e.op === "imp" && !o.liczby) return wRzad([a, b]);
      const sym = e.op === "+" ? " + " : e.op === "-" ? " − " : " · ";
      return wRzad([a, tekst(sym, fs, P.text), b]);
    }
    case "frac": {
      const f2 = { ...o, fs: fs * 0.9 };
      const n = uloz(bezNawiasu(e.n), f2);
      const d = uloz(bezNawiasu(e.d), f2);
      const w = Math.max(n.w, d.w) + fs * 0.3;
      const os = -fs * 0.3; // oś kreski względem linii bazowej
      const gap = fs * 0.14;
      const nb = os - gap - n.dn;
      const db = os + gap + d.up;
      const el: Prym[] = [
        ...przesun(n, (w - n.w) / 2, nb),
        { t: "kreska", x1: fs * 0.06, x2: w - fs * 0.06, y: os },
        ...przesun(d, (w - d.w) / 2, db),
      ];
      return { w: w + fs * 0.08, up: -(nb - n.up), dn: db + d.dn, el };
    }
  }
}

/** Wymiary wzoru (szerokość, wysokość nad i pod linią bazową). */
export function wymiaryWzoru(e: Wn, o: OpcjeWzoru) {
  const u = uloz(e, o);
  return { w: u.w, up: u.up, dn: u.dn };
}

/** Wzór narysowany od (x, y) – x lewa krawędź, y linia bazowa. */
export function Wzor({ e, x, y, ...o }: { e: Wn; x: number; y: number } & OpcjeWzoru) {
  const u = uloz(e, o);
  return (
    <g pointerEvents="none" fontFamily={FONT}>
      {u.el.map((p, i) =>
        p.t === "kreska" ? (
          <line key={i} x1={x + p.x1} x2={x + p.x2} y1={y + p.y} y2={y + p.y} stroke={P.text} strokeWidth={Math.max(1.4, o.fs * 0.07)} />
        ) : (
          <text key={i} x={x + p.x} y={y + p.y} fontSize={p.fs} fill={p.kol} fontStyle={p.it ? "italic" : undefined} fontWeight={600} style={{ whiteSpace: "pre" }}>
            {p.s}
            {p.sub && (
              <tspan dy={p.fs * 0.3} fontSize={p.fs * 0.68}>
                {p.sub}
              </tspan>
            )}
          </text>
        ),
      )}
    </g>
  );
}

/* ───────────────────────── style ───────────────────────── */

export const STYL = `
  .ka-mv { transition: transform .65s cubic-bezier(.3,.7,.2,1), opacity .45s; }
  .ka-flip { animation: ka-flip .6s ease-out both; transform-box: fill-box; transform-origin: center; }
  @keyframes ka-flip { 0% { transform: scaleX(1); } 45% { transform: scaleX(0.05); } 100% { transform: scaleX(1); } }
  .ka-fade { animation: ka-fade .45s ease-out both; }
  @keyframes ka-fade { from { opacity: 0; } to { opacity: 1; } }
  .ka-btn { cursor: pointer; }
  .ka-btn:hover rect { fill-opacity: .28; }
  @media (prefers-reduced-motion: reduce) { .ka-mv { transition: none; } .ka-flip, .ka-fade { animation: none; } }
`;
