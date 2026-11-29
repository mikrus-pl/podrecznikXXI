/**
 * Pomocniki sceny `prawa-dzialan-na-potegach` (plik pomocniczy – bez `.scene`, bez three.js).
 *
 * - liczby wymierne (ułamki zwykłe) do dokładnych wartości potęg: 2/3, −1/2, 0,25,
 * - zapis wzorów w SVG z wykładnikami („2^{3 + 4}” → 2 z podniesionym „3 + 4”),
 * - klocek-czynnik: jeden czynnik potęgi (mnożymy przez niego – nad kreską, dzielimy – pod kreską),
 * - odmiana nazw czynników: dwójka / dwójki / dwójek.
 */
import { FONT, P } from "./plansza";
import { fmt } from "./wspolne-2d";

/* ───────────────────────── liczby wymierne ───────────────────────── */

export type Q = { n: number; d: number };

const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

export function q(n: number, d = 1): Q {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
export const qmul = (a: Q, b: Q) => q(a.n * b.n, a.d * b.d);
export const qdiv = (a: Q, b: Q) => q(a.n * b.d, a.d * b.n);
export const qinv = (a: Q) => q(a.d, a.n);
export function qpow(a: Q, k: number): Q {
  let r = q(1);
  const b = k < 0 ? qinv(a) : a;
  for (let i = 0; i < Math.abs(k); i++) r = qmul(r, b);
  return r;
}

/** „2”, „−2”, „2/3”, „−1/2”, „0,25” → ułamek; inaczej (np. „x”) null. */
export function parseQ(s: unknown): Q | null {
  const t = String(s).trim().replace(/−/g, "-").replace(/\s/g, "");
  let m = t.match(/^(-?)(\d+)\/(\d+)$/);
  if (m) return q((m[1] ? -1 : 1) * Number(m[2]), Number(m[3]));
  m = t.match(/^(-?)(\d+)(?:[,.](\d+))?$/);
  if (m) {
    const dec = m[3] ?? "";
    return q((m[1] ? -1 : 1) * Number(`${m[2]}${dec}`), 10 ** dec.length);
  }
  return null;
}

/** Ułamek po polsku: „1/25”, „−8”, „100 000”. */
export function fmtQ(v: Q): string {
  const s = v.n < 0 ? "−" : "";
  const a = Math.abs(v.n);
  return v.d === 1 ? s + fmt(a) : `${s}${fmt(a)}/${fmt(v.d)}`;
}

/** Ułamek niewłaściwy jako liczba mieszana („9/4” → „2 1/4”), gdy się da. */
export function mieszana(v: Q): string | null {
  const a = Math.abs(v.n);
  if (v.d === 1 || a < v.d) return null;
  const c = Math.floor(a / v.d);
  const r = a - c * v.d;
  return r ? `${v.n < 0 ? "−" : ""}${c} ${r}/${v.d}` : null;
}

/** Ładny zapis liczby wejściowej: minus „−”, przecinek dziesiętny. */
export const ladnie = (s: unknown) => String(s).trim().replace(/-/g, "−").replace(".", ",");

/** Czynnik w zapisie iloczynu: ujemne i ułamki w nawiasie. */
export const wNawiasie = (lab: string) => (lab.startsWith("−") || lab.includes("/") ? `(${lab})` : lab);

/** Wykładnik do wzoru: „−3” z prawdziwym minusem. */
export const wyk = (k: number) => (k < 0 ? `−${Math.abs(k)}` : String(k));
/** Składnik sumy wykładników: ujemny w nawiasie („+ (−6)”). */
export const wykN = (k: number) => (k < 0 ? `(−${Math.abs(k)})` : String(k));

/* ───────────────────────── odmiana ───────────────────────── */

const NAZWY: Record<number, [string, string, string]> = {
  2: ["dwójka", "dwójki", "dwójek"],
  3: ["trójka", "trójki", "trójek"],
  4: ["czwórka", "czwórki", "czwórek"],
  5: ["piątka", "piątki", "piątek"],
  6: ["szóstka", "szóstki", "szóstek"],
  7: ["siódemka", "siódemki", "siódemek"],
  8: ["ósemka", "ósemki", "ósemek"],
  9: ["dziewiątka", "dziewiątki", "dziewiątek"],
  10: ["dziesiątka", "dziesiątki", "dziesiątek"],
};

/** 1 → forma[0], 2–4 (bez 12–14) → forma[1], reszta → forma[2]. */
export function forma(n: number, f: [string, string, string]): string {
  const a = Math.abs(n);
  if (a === 1) return f[0];
  const j = a % 10;
  const d = Math.floor(a / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? f[1] : f[2];
}
/** „7 dwójek”, „1 piątka”, „3 czynniki”. */
export const ile = (n: number, base: number) => `${n} ${forma(n, NAZWY[base] ?? ["czynnik", "czynniki", "czynników"])}`;
export const czynnik = (n: number) => `${n} ${forma(n, ["czynnik", "czynniki", "czynników"])}`;
export const zostalo = (n: number) => forma(n, ["została", "zostały", "zostało"]);

/* ───────────────────────── wzory z wykładnikami ───────────────────────── */

type Seg = { t: string; up: boolean };

/** „2^{3 + 4} = 2^{7}” → odcinki zwykłe i podniesione. */
export function segmenty(s: string): Seg[] {
  const out: Seg[] = [];
  let buf = "";
  let i = 0;
  while (i < s.length) {
    if (s[i] === "^" && s[i + 1] === "{") {
      if (buf) out.push({ t: buf, up: false });
      buf = "";
      let depth = 1;
      let j = i + 2;
      let inner = "";
      while (j < s.length) {
        const ch = s[j]!;
        if (ch === "{") depth++;
        if (ch === "}" && --depth === 0) break;
        inner += ch;
        j++;
      }
      out.push({ t: inner, up: true });
      i = j + 1;
    } else {
      buf += s[i];
      i++;
    }
  }
  if (buf) out.push({ t: buf, up: false });
  return out;
}

/** Przybliżona szerokość wzoru (do zmniejszania czcionki, gdy się nie mieści). */
export function szerokosc(s: string, fs: number): number {
  return segmenty(s).reduce((acc, g) => acc + g.t.length * 0.56 * fs * (g.up ? 0.64 : 1), 0);
}
/** Czcionka, przy której wzór zmieści się w `maxW` (nie mniejsza niż `minFs`). */
export const dopasuj = (s: string, fs: number, maxW: number, minFs = 16) => Math.max(minFs, Math.min(fs, (fs * maxW) / Math.max(1, szerokosc(s, fs))));

export function Wzor({
  s,
  x,
  y,
  fs,
  fill = P.text,
  anchor = "middle",
  weight = 700,
  maxW,
}: {
  s: string;
  x: number;
  y: number;
  fs: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  maxW?: number;
}) {
  const f = maxW ? dopasuj(s, fs, maxW) : fs;
  let raised = false;
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={f} fontWeight={weight} fill={fill} fontFamily={FONT}>
      {segmenty(s).map((g, i) => {
        let dy: number | undefined;
        if (g.up && !raised) {
          dy = -0.42 * f;
          raised = true;
        } else if (!g.up && raised) {
          dy = 0.42 * f;
          raised = false;
        }
        return (
          <tspan key={i} dy={dy} fontSize={g.up ? 0.64 * f : undefined}>
            {g.t}
          </tspan>
        );
      })}
    </text>
  );
}

/* ───────────────────────── klocek-czynnik ───────────────────────── */

export type Ton = "razy" | "dziel" | "b" | "duch";

const TON: Record<Ton, { fill: string; text: string; stroke?: string }> = {
  razy: { fill: P.accent, text: "#10101c" },
  dziel: { fill: P.y, text: "#10101c" },
  b: { fill: P.x, text: "#10101c" },
  duch: { fill: "none", text: P.warn, stroke: P.warn },
};

/** Napis w klocku: liczba albo ułamek piętrowy („2/3”, „−1/2”). */
function Napis({ lab, w, h, color }: { lab: string; w: number; h: number; color: string }) {
  if (!lab) return null;
  const frac = lab.match(/^(−?)(\d+)\/(\d+)$/);
  if (frac) {
    const [, minus, a, b] = frac;
    const L = Math.max(a!.length, b!.length);
    const f = Math.min(h * 0.36, (w * 0.8) / (0.62 * L + (minus ? 0.7 : 0)));
    const lineW = L * 0.62 * f + 4;
    const cx = minus ? 0.32 * f : 0;
    return (
      <g pointerEvents="none" fill={color} fontFamily={FONT} fontWeight={700} fontSize={f}>
        {minus && (
          <text x={cx - lineW / 2 - 2} y={0.34 * f} textAnchor="end">
            −
          </text>
        )}
        <text x={cx} y={-0.16 * f} textAnchor="middle">
          {a}
        </text>
        <line x1={cx - lineW / 2} x2={cx + lineW / 2} y1={0.04 * f} y2={0.04 * f} stroke={color} strokeWidth={Math.max(1.5, f * 0.09)} />
        <text x={cx} y={0.86 * f} textAnchor="middle">
          {b}
        </text>
      </g>
    );
  }
  const f = Math.min(h * 0.5, (w * 0.84) / (0.6 * lab.length));
  return (
    <text x={0} y={0.36 * f} textAnchor="middle" fontSize={f} fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none">
      {lab}
    </text>
  );
}

/**
 * Jeden czynnik potęgi. (x, y) – środek. Położenie i przezroczystość zmieniają się płynnie (klasa `pd-a`),
 * więc te same klocki (ten sam `key`) przesuwają się między etapami: sklejanie, skracanie, odwracanie.
 */
export function Klocek({
  x,
  y,
  w,
  h,
  lab,
  ton,
  op = 1,
  skresl = false,
  ramka,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lab: string;
  ton: Ton;
  op?: number;
  skresl?: boolean;
  ramka?: string;
}) {
  const t = TON[ton];
  const r = Math.min(9, h * 0.2);
  return (
    <g className="pd-a" style={{ transform: `translate(${x}px, ${y}px)`, opacity: op }}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={r}
        fill={t.fill}
        fillOpacity={t.fill === "none" ? undefined : 0.88}
        stroke={ramka ?? t.stroke ?? "none"}
        strokeWidth={ramka || t.stroke ? 2.2 : 0}
        strokeDasharray={ton === "duch" ? "5 4" : undefined}
      />
      <Napis lab={lab} w={w} h={h} color={t.text} />
      <line
        className="pd-a"
        x1={w / 2 + 3}
        y1={-h / 2 - 3}
        x2={-w / 2 - 3}
        y2={h / 2 + 3}
        stroke={P.text}
        strokeWidth={3}
        strokeLinecap="round"
        style={{ opacity: skresl ? 1 : 0 }}
      />
    </g>
  );
}

/** Style animacji klocków (płynne przesuwanie; bez ruchu przy ograniczeniu ruchu). */
export const STYL = `
  .pd-a { transition: transform .6s cubic-bezier(.3,.7,.2,1), opacity .45s ease; }
  .pd-still .pd-a { transition: none; }
  @media (prefers-reduced-motion: reduce) { .pd-a { transition: none; } }
`;
