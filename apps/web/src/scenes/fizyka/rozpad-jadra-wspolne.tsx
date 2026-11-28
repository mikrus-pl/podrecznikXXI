/**
 * Wspólne elementy scen jądrowych zespołu G3 (SVG, bez three.js – plik pomocniczy, nie scena):
 * `rozpad-jadra`, `przenikliwosc-promieniowania`, `reaktor-jadrowy`, `synteza-jadrowa`.
 *
 * Kod kolorów (ten sam we wszystkich czterech scenach, zgodny z `F` / `EM`):
 *   proton  – różowy (ładunek dodatni), neutron – szary (obojętny), elektron β⁻ – niebieski (ładunek ujemny),
 *   foton γ – żółty (światło, fala elektromagnetyczna), energia – akcent portalu.
 *
 * - `miejsca`, `typyNukleonow`, `zaokraglij` – płaskie ułożenie nukleonów w krążku (każdy nukleon widać i da się
 *   policzyć) oraz „domknięcie” krążka po wyrzuceniu cząstki α (nukleony przesuwają się o jedno miejsce),
 * - `Kulka`, `Malina` – rysunek nukleonu i małego jądra,
 * - `Nuklid`, `Rownanie` – zapis ᴬ_Z X i równanie reakcji z indeksami (szerokości liczone, żeby nic nie nachodziło),
 * - `Guzik` – przycisk w scenie (`<g role="button" aria-label=…>`),
 * - `useRun` – jednorazowa animacja po zmianie stanu (potem scena stoi), `useCzas` – czas płynący na żądanie,
 * - `PIERWIASTKI`, `nuklid` – symbole i nazwy pierwiastków używanych w lekcjach.
 */
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type RefObject } from "react";
import { seeded } from "../kit";
import { F, FONT } from "./svg-wspolne";

export const J = {
  proton: F.plus,
  neutron: "#a9aec8",
  elektron: F.minus,
  gamma: F.light,
  energia: F.accent,
  kontur: "#0d0c18",
} as const;

export interface Pt {
  x: number;
  y: number;
}

/* ───────────────────────── pierwiastki ───────────────────────── */

/** Z → [symbol, nazwa]. Tylko pierwiastki występujące w lekcjach o fizyce jądrowej. */
export const PIERWIASTKI: Record<number, [string, string]> = {
  0: ["n", "neutron"],
  1: ["H", "wodór"],
  2: ["He", "hel"],
  6: ["C", "węgiel"],
  7: ["N", "azot"],
  36: ["Kr", "krypton"],
  53: ["I", "jod"],
  54: ["Xe", "ksenon"],
  55: ["Cs", "cez"],
  56: ["Ba", "bar"],
  82: ["Pb", "ołów"],
  83: ["Bi", "bizmut"],
  84: ["Po", "polon"],
  86: ["Rn", "radon"],
  88: ["Ra", "rad"],
  90: ["Th", "tor"],
  91: ["Pa", "protaktyn"],
  92: ["U", "uran"],
};

export const symbol = (Z: number) => PIERWIASTKI[Z]?.[0] ?? "X";
export const nazwa = (Z: number) => PIERWIASTKI[Z]?.[1] ?? "pierwiastek";

/** „Ra-226” → { Z: 88, A: 226 } (nieznany symbol → null). */
export function nuklid(klucz: string): { Z: number; A: number } | null {
  const m = /^([A-Za-z]{1,2})-(\d{1,3})$/.exec(klucz.trim());
  if (!m) return null;
  const Z = Object.keys(PIERWIASTKI).find((z) => PIERWIASTKI[Number(z)]![0] === m[1]);
  return Z === undefined ? null : { Z: Number(Z), A: Number(m[2]) };
}

/* ───────────────────────── ułożenie nukleonów ───────────────────────── */

const ZLOTY = Math.PI * (3 - Math.sqrt(5));
/** promień spirali na jeden nukleon i promień kulki – w jednostkach odstępu `d` */
export const C_SPIRALI = 0.56;
export const R_KULKI = 0.45;

/** Do tylu nukleonów układamy je w zwarte grono (siatka sześciokątna) – łatwiej je policzyć niż na spirali. */
const GRONO_MAX = 37;

/** Zwarte grono `n` kulek na siatce sześciokątnej (najbliższe środkowi), wyśrodkowane. */
function grono(n: number, d: number): Pt[] {
  const kand: (Pt & { r: number; a: number })[] = [];
  for (let i = -5; i <= 5; i++)
    for (let j = -5; j <= 5; j++) {
      const x = (i + j / 2) * d;
      const y = ((j * Math.sqrt(3)) / 2) * d;
      kand.push({ x, y, r: Math.round(Math.hypot(x, y) * 100) / 100, a: Math.atan2(y, x) });
    }
  kand.sort((p, q) => p.r - q.r || p.a - q.a);
  const wyb = kand.slice(0, n);
  const mx = wyb.reduce((s, p) => s + p.x, 0) / n;
  const my = wyb.reduce((s, p) => s + p.y, 0) / n;
  return wyb.map((p) => ({ x: p.x - mx, y: p.y - my }));
}

/**
 * Miejsca dla `n` nukleonów ułożonych płasko w krążku (spirala słonecznikowa – równomierne wypełnienie koła dla
 * dowolnej liczby punktów). `d` – odstęp sąsiadów. Dla 1–4 nukleonów: punkt, para, trójkąt, kwadrat.
 */
export function miejsca(n: number, d: number, obrot = 0): Pt[] {
  if (n <= 0) return [];
  if (n === 1) return [{ x: 0, y: 0 }];
  if (n === 2)
    return [
      { x: -d / 2, y: 0 },
      { x: d / 2, y: 0 },
    ];
  if (n === 3) {
    const R = d / Math.sqrt(3);
    return [0, 1, 2].map((i) => ({ x: R * Math.sin((i * 2 * Math.PI) / 3), y: -R * Math.cos((i * 2 * Math.PI) / 3) + R * 0.12 }));
  }
  if (n === 4) {
    const h = d / 2;
    return [
      { x: -h, y: -h },
      { x: h, y: -h },
      { x: h, y: h },
      { x: -h, y: h },
    ];
  }
  if (n <= GRONO_MAX) return grono(n, d);
  const c = C_SPIRALI * d;
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const r = c * Math.sqrt(i + 0.5);
    const a = i * ZLOTY + obrot;
    out.push({ x: r * Math.cos(a), y: r * Math.sin(a) });
  }
  return out;
}

/** Promień krążka z `n` nukleonów (do krawędzi kulek). */
export function promienJadra(n: number, d: number): number {
  if (n <= 1) return R_KULKI * d;
  if (n <= 4) return d * (n === 2 ? 0.5 : n === 3 ? 0.58 : 0.71) + R_KULKI * d;
  if (n <= GRONO_MAX) return Math.max(...grono(n, d).map((p) => Math.hypot(p.x, p.y))) + R_KULKI * d;
  return C_SPIRALI * d * Math.sqrt(n) + R_KULKI * d;
}

/** Obrót spirali, przy którym miejsce o numerze `i` leży pod kątem `kat` (radiany, 0 = w prawo). */
export const obrotDla = (i: number, kat: number) => kat - i * ZLOTY;

/**
 * Które miejsca zajmują protony: `Z` protonów wymieszanych z neutronami (powtarzalnie).
 * Dla 2–4 nukleonów układ ręczny: proton pierwszy, w helu protony po przekątnej.
 */
export function typyNukleonow(Z: number, A: number): boolean[] {
  if (A <= 4) {
    const t = new Array<boolean>(A).fill(false);
    if (A === 4 && Z === 2) {
      t[0] = true;
      t[2] = true;
      return t;
    }
    for (let i = 0; i < Math.min(Z, A); i++) t[i] = true;
    return t;
  }
  const t = new Array<boolean>(A).fill(false).map((_, i) => i < Z);
  const rnd = seeded(Z * 1009 + A * 31 + 7);
  for (let i = A - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = t[i]!;
    t[i] = t[j]!;
    t[j] = tmp;
  }
  return t;
}

/**
 * Po usunięciu kilku nukleonów z krążka zostają „dziury”. Krążek ma się domknąć do `n` pierwszych miejsc spirali:
 * dla każdej dziury szukamy najkrótszej ścieżki po sąsiadach do nukleonu stojącego na miejscu spoza krążka
 * i przesuwamy nukleony na ścieżce o jedno miejsce (krótkie ruchy, jak w kropli cieczy).
 * `slot[j]` – numer miejsca nukleonu j (−1 = usunięty). Zwraca nowe numery miejsc.
 */
export function zaokraglij(slot: number[], n: number, pts: Pt[], d: number): number[] {
  const out = [...slot];
  const total = pts.length;
  const kto = new Array<number>(total).fill(-1);
  out.forEach((s, j) => {
    if (s >= 0) kto[s] = j;
  });
  const prog = (C_SPIRALI * d * 2.75) ** 2;
  const sasiedzi: number[][] = pts.map((p, i) => {
    const l: number[] = [];
    for (let k = 0; k < total; k++) {
      if (k === i) continue;
      const q = pts[k]!;
      if ((p.x - q.x) ** 2 + (p.y - q.y) ** 2 < prog) l.push(k);
    }
    return l;
  });
  for (let v = 0; v < n; v++) {
    if (kto[v] !== -1) continue;
    // BFS od dziury `v` po zajętych miejscach do najbliższego zajętego miejsca o numerze ≥ n
    const prev = new Array<number>(total).fill(-2);
    prev[v] = -1;
    const kolejka = [v];
    let cel = -1;
    for (let h = 0; h < kolejka.length && cel < 0; h++) {
      const u = kolejka[h]!;
      for (const w of sasiedzi[u]!) {
        if (prev[w] !== -2 || kto[w] === -1) continue;
        prev[w] = u;
        if (w >= n) {
          cel = w;
          break;
        }
        kolejka.push(w);
      }
    }
    if (cel < 0) {
      // awaryjnie: przenieś dowolny nukleon spoza krążka
      cel = kto.findIndex((j, s) => s >= n && j !== -1);
      if (cel < 0) break;
      const j = kto[cel]!;
      out[j] = v;
      kto[v] = j;
      kto[cel] = -1;
      continue;
    }
    // ścieżka cel → … → v; przesuwamy każdy nukleon o jedno miejsce w stronę dziury
    const sciezka: number[] = [];
    for (let u = cel; u !== -1; u = prev[u]!) sciezka.push(u);
    for (let i = sciezka.length - 1; i > 0; i--) {
      const dokad = sciezka[i]!;
      const skad = sciezka[i - 1]!;
      const j = kto[skad]!;
      out[j] = dokad;
      kto[dokad] = j;
      kto[skad] = -1;
    }
  }
  return out;
}

/* ───────────────────────── rysunki ───────────────────────── */

/** Jeden nukleon: proton (różowy, z plusem, gdy jest dość duży) albo neutron (szary). */
export function Kulka({ x, y, r, p, opacity, ring }: { x: number; y: number; r: number; p: boolean; opacity?: number; ring?: string }) {
  const k = r * 0.46;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={opacity}>
      <circle r={r} fill={p ? J.proton : J.neutron} stroke={ring ?? J.kontur} strokeWidth={ring ? Math.max(1.6, r * 0.22) : Math.max(0.6, r * 0.11)} />
      {p && r >= 6.5 && <path d={`M${-k},0 H${k} M0,${-k} V${k}`} stroke={J.kontur} strokeWidth={Math.max(1.3, r * 0.2)} strokeLinecap="round" fill="none" />}
    </g>
  );
}

/** Nukleon pośredni (neutron zmieniający się w proton w rozpadzie β⁻): barwa między szarą a różową. */
export function mieszaj(a: string, b: string, t: number): string {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = p(a);
  const B = p(b);
  const k = Math.min(1, Math.max(0, t));
  return `rgb(${A.map((v, i) => Math.round(v + (B[i]! - v) * k)).join(",")})`;
}

/** Małe jądro „z lotu ptaka”: kilka kulek różowych i szarych (nie do liczenia – tylko znak „to jest jądro”). */
export function Malina({ x, y, r, n = 7, opacity, ring }: { x: number; y: number; r: number; n?: number; opacity?: number; ring?: string }) {
  const k = n >= 7 ? r / 3 : n >= 4 ? r / 2.4 : r / 2;
  const pts: Pt[] = n >= 7 ? [{ x: 0, y: 0 }, ...[0, 1, 2, 3, 4, 5].map((i) => ({ x: 2 * k * Math.cos((i * Math.PI) / 3), y: 2 * k * Math.sin((i * Math.PI) / 3) }))] : miejsca(n, 2 * k);
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={opacity}>
      {ring && <circle r={r + 3} fill="none" stroke={ring} strokeWidth={2} />}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={k} fill={i % 2 ? J.proton : J.neutron} stroke={J.kontur} strokeWidth={0.7} />
      ))}
    </g>
  );
}

/** Strzałka: odcinek z grotem. */
export function Strzalka({ x1, y1, x2, y2, kolor, w = 2.5, grot = 9, opacity, dash }: { x1: number; y1: number; x2: number; y2: number; kolor: string; w?: number; grot?: number; opacity?: number; dash?: string }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy);
  if (L < 0.5) return null;
  const ux = dx / L;
  const uy = dy / L;
  const g = Math.min(grot, L);
  const bx = x2 - ux * g;
  const by = y2 - uy * g;
  const s = g * 0.5;
  return (
    <g opacity={opacity} pointerEvents="none">
      {L > g && <line x1={x1} y1={y1} x2={bx} y2={by} stroke={kolor} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />}
      <path d={`M${x2},${y2} L${bx - uy * s},${by + ux * s} L${bx + uy * s},${by - ux * s} Z`} fill={kolor} />
    </g>
  );
}

/** Ścieżka falki (foton γ) między dwoma punktami. */
export function falka(x1: number, y1: number, x2: number, y2: number, amp = 4, dl = 12): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy);
  if (L < 1) return "";
  const n = Math.max(2, Math.round(L / (dl / 2)));
  const ux = dx / L;
  const uy = dy / L;
  let d = `M${x1.toFixed(1)},${y1.toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const s0 = (i + 0.5) / n;
    const s1 = (i + 1) / n;
    const a = (i % 2 ? -1 : 1) * amp * 2;
    d += ` Q${(x1 + dx * s0 - uy * a).toFixed(1)},${(y1 + dy * s0 + ux * a).toFixed(1)} ${(x1 + dx * s1).toFixed(1)},${(y1 + dy * s1).toFixed(1)}`;
  }
  return d;
}

/* ───────────────────────── zapis nuklidów i równania ───────────────────────── */

const MINUS = "−";
const zapisLiczby = (v: number | string) => (typeof v === "number" && v < 0 ? `${MINUS}${Math.abs(v)}` : String(v));

function szerTekstu(s: string, fs: number): number {
  let w = 0;
  for (const ch of s) {
    if (ch === " ") w += 0.3;
    else if (ch === "→") w += 1.05;
    else if (ch === "*") w += 0.42;
    else if (/[0-9+=−?·]/.test(ch)) w += 0.64;
    else if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) w += 0.72;
    else w += 0.58;
  }
  return w * fs;
}

const MALA = 0.62;

function szerIndeksow(A: number | string, Z: number | string, fs: number): number {
  return Math.max(zapisLiczby(A).length, zapisLiczby(Z).length) * fs * MALA * 0.64;
}

/** Szerokość zapisu ᴬ_Z X przy wielkości pisma `fs`. */
export function szerNuklidu(A: number | string, Z: number | string, sym: string, fs: number): number {
  return szerIndeksow(A, Z, fs) + fs * 0.08 + szerTekstu(sym, fs);
}

/** Zapis ᴬ_Z X: liczba masowa nad liczbą atomową, po lewej stronie symbolu. `x` – lewa krawędź, `y` – linia bazowa. */
export function Nuklid({ x, y, A, Z, sym, fs, fill = F.text, kolorA, kolorZ }: { x: number; y: number; A: number | string; Z: number | string; sym: string; fs: number; fill?: string; kolorA?: string; kolorZ?: string }) {
  const iw = szerIndeksow(A, Z, fs);
  return (
    <g fontFamily={FONT} fill={fill} style={{ fontVariantNumeric: "tabular-nums" }}>
      <text x={x + iw} y={y - fs * 0.4} textAnchor="end" fontSize={fs * MALA} fontWeight={600} fill={kolorA ?? fill}>
        {zapisLiczby(A)}
      </text>
      <text x={x + iw} y={y + fs * 0.22} textAnchor="end" fontSize={fs * MALA} fontWeight={600} fill={kolorZ ?? fill}>
        {zapisLiczby(Z)}
      </text>
      <text x={x + iw + fs * 0.08} y={y} fontSize={fs} fontWeight={700}>
        {sym}
      </text>
    </g>
  );
}

export type Czlon = { k: "n"; A: number | string; Z: number | string; sym: string; fill?: string; opacity?: number } | { k: "t"; s: string; fill?: string; opacity?: number; waga?: number };

/** Równanie reakcji złożone z nuklidów i znaków („→”, „+”, „γ”), wyśrodkowane w `cx`; pismo zmniejsza się, gdy brakuje miejsca. */
export function Rownanie({ cx, y, fs, czlony, maxW, kolorA, kolorZ }: { cx: number; y: number; fs: number; czlony: Czlon[]; maxW?: number; kolorA?: string; kolorZ?: string }) {
  const odstep = 0.3;
  const szer = (f: number) => czlony.reduce((s, c) => s + (c.k === "n" ? szerNuklidu(c.A, c.Z, c.sym, f) : szerTekstu(c.s, f)), 0) + odstep * f * Math.max(0, czlony.length - 1);
  let f = fs;
  if (maxW && szer(f) > maxW) f = Math.max(fs * 0.6, (fs * maxW) / szer(fs));
  let x = cx - szer(f) / 2;
  return (
    <g>
      {czlony.map((c, i) => {
        const x0 = x;
        const w = c.k === "n" ? szerNuklidu(c.A, c.Z, c.sym, f) : szerTekstu(c.s, f);
        x += w + odstep * f;
        return c.k === "n" ? (
          <g key={i} opacity={c.opacity}>
            <Nuklid x={x0} y={y} A={c.A} Z={c.Z} sym={c.sym} fs={f} fill={c.fill} kolorA={kolorA} kolorZ={kolorZ} />
          </g>
        ) : (
          <text key={i} x={x0 + w / 2} y={y} textAnchor="middle" fontSize={f} fontWeight={c.waga ?? 600} fill={c.fill ?? F.muted} fontFamily={FONT} opacity={c.opacity}>
            {c.s}
          </text>
        );
      })}
    </g>
  );
}

/* ───────────────────────── przycisk w scenie ───────────────────────── */

export const STYL_GUZIKA = `
  .jg-btn { cursor: pointer; outline: none; }
  .jg-btn:hover rect, .jg-btn:focus-visible rect { fill-opacity: .3; }
  .jg-btn[aria-disabled="true"] { cursor: default; }
`;

/** Przycisk w scenie. Kliknięcie nie wybiera elementu sceny (zatrzymujemy zdarzenie). */
export function Guzik({ x, y, w, h, label, opis, onClick, kolor = F.accent, wyl = false, fs = 16 }: { x: number; y: number; w: number; h: number; label: string; opis?: string; onClick: () => void; kolor?: string; wyl?: boolean; fs?: number }) {
  const klik = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    onClick();
  };
  return (
    <g
      className="jg-btn"
      role="button"
      tabIndex={0}
      aria-label={opis ?? label}
      aria-disabled={wyl || undefined}
      onClick={klik}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          klik(e);
        }
      }}
      opacity={wyl ? 0.42 : 1}
    >
      <rect x={x} y={y} width={w} height={h} rx={Math.min(h / 2, 16)} fill={kolor} fillOpacity={0.14} stroke={kolor} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.35} textAnchor="middle" fontSize={fs} fontWeight={650} fill={kolor} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/* ───────────────────────── czas i animacja ───────────────────────── */

/** Czy element jest na ekranie (animacja po wejściu w krok ma ruszyć dopiero wtedy, gdy uczeń ją zobaczy). */
export function useNaEkranie<T extends Element>(ref: RefObject<T | null>): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver((e) => setOn(!!e[0]?.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

/** Odtwarzacz jednorazowej animacji z pauzą – zob. `usePlayer`. */
export interface Player {
  /** bieżący czas w sekundach (0…seconds) */
  t: number;
  /** animacja właśnie biegnie (przycisk powinien proponować „pauza”) */
  running: boolean;
  /** zatrzymana w połowie (przycisk – „dalej”) */
  paused: boolean;
  /** w trakcie – pauza, po pauzie – wznowienie od tego samego miejsca */
  toggle: () => void;
}

/**
 * Jednorazowa animacja: po każdej zmianie `key` czas biegnie od 0 do `seconds` i staje (scena w spoczynku stoi).
 * W trakcie można ją zatrzymać i wznowić (`toggle`). `enabled = false` (ograniczenie ruchu) – od razu stan końcowy.
 * `visible = false` – czekamy z ruchem na ekran.
 */
export function usePlayer(key: string, seconds: number, enabled: boolean, visible = true): Player {
  const [st, setSt] = useState<{ key: string; t: number; phase: "idle" | "run" | "pause" | "done"; id: number }>({ key: "", t: 0, phase: "idle", id: 0 });
  const raf = useRef(0);
  const ruszyla = useRef<string | null>(null);
  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      ruszyla.current = null;
    },
    [],
  );
  // nowy klucz – nowy przebieg od zera (raz, gdy scena jest na ekranie)
  useEffect(() => {
    if (!enabled) {
      cancelAnimationFrame(raf.current);
      ruszyla.current = key;
      setSt((s) => ({ key, t: seconds, phase: "done", id: s.id + 1 }));
      return;
    }
    if (ruszyla.current === key) return;
    cancelAnimationFrame(raf.current);
    if (!visible) return;
    ruszyla.current = key;
    setSt((s) => ({ key, t: 0, phase: "run", id: s.id + 1 }));
  }, [key, seconds, enabled, visible]);
  // bieg czasu – od miejsca startu albo pauzy
  useEffect(() => {
    if (!enabled || st.phase !== "run") return;
    const from = st.t;
    const k = st.key;
    const t0 = performance.now();
    const tick = (now: number) => {
      const s = from + Math.max(0, now - t0) / 1000;
      if (s >= seconds) {
        setSt((p) => (p.key === k ? { ...p, t: seconds, phase: "done" } : p));
        return;
      }
      setSt((p) => (p.key === k ? { ...p, t: s } : p));
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [st.id, st.phase, enabled, seconds]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () =>
    setSt((p) => (p.phase === "run" ? { ...p, phase: "pause" } : p.phase === "pause" ? { ...p, phase: "run", id: p.id + 1 } : p));
  const mine = st.key === key;
  return {
    t: !enabled ? seconds : mine ? Math.min(st.t, seconds) : 0,
    running: enabled && mine && st.phase === "run",
    paused: enabled && mine && st.phase === "pause",
    toggle,
  };
}

/** Jednorazowa animacja bez przycisku pauzy (zmiana suwaka, wejście w krok) – zwraca sam czas. */
export function useRun(key: string, seconds: number, enabled: boolean, visible = true): number {
  return usePlayer(key, seconds, enabled, visible).t;
}

/** Czas (sekundy) płynący tylko wtedy, gdy `active` – do przepływów włączanych przełącznikiem „odtwarzaj”. */
export function useCzas(active: boolean): number {
  const [t, setT] = useState(0);
  const acc = useRef(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      acc.current += Math.min(0.05, (now - last) / 1000);
      last = now;
      setT(acc.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return t;
}

/** Przez `seconds` sekund po zmianie `key` zwraca true (krótkie ożywienie sceny po zmianie stanu). */
export function useOzywienie(key: string, seconds: number, enabled: boolean): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!enabled) {
      setOn(false);
      return;
    }
    setOn(true);
    const id = window.setTimeout(() => setOn(false), seconds * 1000);
    return () => window.clearTimeout(id);
  }, [key, seconds, enabled]);
  return on;
}

/** Odcinek czasu a…b zamieniony na postęp 0…1. */
export const faza = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

/**
 * Stan lokalny sceny (ruchy ucznia), który wraca do wartości początkowej, gdy zmienia się `key`
 * (krok przewodnika, wybrane jądro…). Bez „mignięcia” starym stanem: przy zmianie klucza od razu zwraca `init()`.
 */
export function useStanKroku<T>(key: string, init: () => T): [T, (v: T) => void] {
  const [st, setSt] = useState<{ key: string; v: T }>(() => ({ key, v: init() }));
  const cur = st.key === key ? st.v : init();
  useEffect(() => {
    setSt((s) => (s.key === key ? s : { key, v: cur }));
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return [cur, (v: T) => setSt({ key, v })];
}
