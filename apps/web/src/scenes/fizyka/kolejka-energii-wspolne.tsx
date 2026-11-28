/**
 * Część wspólna scen `fizyka/kolejka-energii` i `fizyka/praca-i-moc` (plik pomocniczy, BEZ three.js):
 *
 * 1. Model kolejki górskiej: kształt toru, ruch wagonika z tarciem (`symuluj`) i odczyt stanu w dowolnej chwili.
 *    Tor to cztery łuki cosinusowe między węzłami (grzbiet 22 m → dolina 0 m → wzniesienie 12 m → dolina 4 m →
 *    grzbiet 22 m). Długość pierwszego zjazdu jest dobrana tak, żeby droga po torze z wysokości 20 m do dna
 *    doliny wynosiła dokładnie 38 m – wtedy przy oporach równych 10% ciężaru wagonik 500 kg traci na zjeździe
 *    0,1 · 5000 N · 38 m = 19 kJ i ma na dole 18 m/s (liczby z zadania w lekcji t-ii-2).
 *
 *    Fizyka: punkt materialny na torze, g = 10 m/s² (jak w lekcji). Opory ruchu to stała siła styczna
 *    F = f · m · g skierowana przeciwnie do prędkości (model oporu toczenia; f = „tarcie” w ułamku ciężaru).
 *    Równanie ruchu wzdłuż toru: dv/dt = −g · sin α − f · g · sgn v (masa się skraca – ruch nie zależy od masy).
 *    Położenie całkujemy numerycznie (metoda punktu środkowego, krok 1/240 s), a wartość prędkości bierzemy
 *    z bilansu energii: v² = 2g · (h₀ − y − f · d), gdzie d to przebyta droga. Dzięki temu
 *    E_p + E_k + E_rozpr = const co do zaokrąglenia, a liczby zgadzają się ze wzorami z lekcji.
 *
 * 2. `usePlayhead` – „głowica” czasu: odtwarzanie od zera do końca (albo do postoju), pauza, wznowienie, powrót.
 * 3. Drobne elementy SVG: przycisk odtwarzania, kinematyka odwrotna dwóch kości (ręce i nogi ludzika).
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { F, FONT } from "./svg-wspolne";

/* ───────────────────────── tor ───────────────────────── */

/** przyspieszenie ziemskie przyjęte w lekcji [m/s²] */
export const G = 10;
/** największa wysokość startu [m] */
export const H_MAX = 20;
export const H_MIN = 5;
/** grzbiety na końcach toru – ponad najwyższym startem, żeby w punkcie startu tor był już pochyły [m] */
const Y_GRZBIET = 22;
/** wysokość środkowego wzniesienia i drugiej doliny [m] */
export const Y_SZCZYT = 12;
export const Y_DOLINA2 = 4;
/** droga po torze z wysokości 20 m do dna pierwszej doliny [m] */
export const DROGA_ZJAZDU = 38;

const cosArc = (ya: number, yb: number, u: number) => ya + ((yb - ya) * (1 - Math.cos(Math.PI * u))) / 2;

/** Długość łuku pierwszego zjazdu od wysokości 20 m do dna, gdy zjazd ma w poziomie L metrów. */
function drogaZjazdu(L: number) {
  const u0 = Math.acos((2 * H_MAX) / Y_GRZBIET - 1) / Math.PI;
  const n = 2000;
  let s = 0;
  let px = u0 * L;
  let py = H_MAX;
  for (let i = 1; i <= n; i++) {
    const u = u0 + ((1 - u0) * i) / n;
    const x = u * L;
    const y = cosArc(Y_GRZBIET, 0, u);
    s += Math.hypot(x - px, y - py);
    px = x;
    py = y;
  }
  return s;
}

/** Pozioma długość pierwszego zjazdu dobrana (bisekcją) tak, żeby droga z 20 m na dół miała 38 m. */
const L1 = (() => {
  let a = 20;
  let b = 50;
  for (let i = 0; i < 50; i++) {
    const m = (a + b) / 2;
    if (drogaZjazdu(m) < DROGA_ZJAZDU) a = m;
    else b = m;
  }
  return (a + b) / 2;
})();

/** węzły toru [x, y] w metrach – między nimi łuki cosinusowe (w węzłach tor jest poziomy) */
const WEZLY: [number, number][] = [
  [0, Y_GRZBIET],
  [L1, 0],
  [L1 + 16, Y_SZCZYT],
  [L1 + 28, Y_DOLINA2],
  [L1 + 50, Y_GRZBIET],
];
/** szerokość toru w poziomie [m] */
export const TOR_X = WEZLY[4]![0];
export const X_DOLINA = WEZLY[1]![0];
export const X_SZCZYT = WEZLY[2]![0];
export const X_DOLINA2 = WEZLY[3]![0];

/** wysokość toru nad dnem pierwszej doliny w punkcie x [m] */
export function wysokoscToru(x: number) {
  const xx = Math.min(TOR_X, Math.max(0, x));
  for (let i = 0; i < WEZLY.length - 1; i++) {
    const [xa, ya] = WEZLY[i]!;
    const [xb, yb] = WEZLY[i + 1]!;
    if (xx <= xb) return cosArc(ya, yb, (xx - xa) / (xb - xa));
  }
  return Y_GRZBIET;
}

/** x punktu na łuku nr `i`, w którym tor ma wysokość y */
function xNaLuku(i: number, y: number) {
  const [xa, ya] = WEZLY[i]!;
  const [xb, yb] = WEZLY[i + 1]!;
  const c = Math.min(1, Math.max(-1, 1 - (2 * (y - ya)) / (yb - ya)));
  return xa + ((xb - xa) * Math.acos(c)) / Math.PI;
}

// tablica: gęste próbki w x → droga po torze; potem próbki równo co DS metrów drogi
const NX = 8000;
const DX = TOR_X / NX;
const S_OD_X = new Float64Array(NX + 1);
for (let i = 1; i <= NX; i++) S_OD_X[i] = S_OD_X[i - 1]! + Math.hypot(DX, wysokoscToru(i * DX) - wysokoscToru((i - 1) * DX));
/** długość całego toru [m] */
export const TOR_S = S_OD_X[NX]!;

const DS = 0.02;
const NS = Math.ceil(TOR_S / DS);
const TX = new Float64Array(NS + 2);
const TY = new Float64Array(NS + 2);
{
  let j = 0;
  for (let i = 0; i <= NS + 1; i++) {
    const s = Math.min(TOR_S, i * DS);
    while (j < NX - 1 && S_OD_X[j + 1]! < s) j++;
    const u = (s - S_OD_X[j]!) / (S_OD_X[j + 1]! - S_OD_X[j]! || 1);
    TX[i] = (j + u) * DX;
    TY[i] = wysokoscToru(TX[i]!);
  }
}

/** droga po torze (od lewego końca) dla punktu o współrzędnej x */
export function sOdX(x: number) {
  const q = Math.min(NX, Math.max(0, x / DX));
  const i = Math.min(NX - 1, Math.floor(q));
  return S_OD_X[i]! + (S_OD_X[i + 1]! - S_OD_X[i]!) * (q - i);
}

export interface PunktToru {
  x: number;
  y: number;
  /** sinus i cosinus kąta nachylenia toru (dy/ds, dx/ds) */
  sin: number;
  cos: number;
}

/** punkt toru odległy o s metrów (po torze) od lewego końca */
export function punktToru(s: number): PunktToru {
  const q = Math.min(NS - 1e-9, Math.max(0, s / DS));
  const i = Math.floor(q);
  const u = q - i;
  const dx = TX[i + 1]! - TX[i]!;
  const dy = TY[i + 1]! - TY[i]!;
  const L = Math.hypot(dx, dy) || 1;
  return { x: TX[i]! + dx * u, y: TY[i]! + dy * u, sin: dy / L, cos: dx / L };
}

const sinToru = (s: number) => {
  // nachylenie z różnicy centralnej – gładkie także w węzłach
  const q = Math.min(NS - 1, Math.max(1, s / DS));
  const i = Math.floor(q);
  const u = q - i;
  const a = (TY[i + 1]! - TY[i - 1]!) / (2 * DS);
  const b = (TY[Math.min(NS + 1, i + 2)]! - TY[i]!) / (2 * DS);
  return a + (b - a) * u;
};

/** miejsce startu: punkt pierwszego zjazdu na wysokości h */
export const sStartu = (h: number) => sOdX(xNaLuku(0, Math.min(H_MAX, Math.max(H_MIN, h))));
export const S_DOLINA = sOdX(X_DOLINA);
export const S_SZCZYT = sOdX(X_SZCZYT);
export const S_DOLINA2 = sOdX(X_DOLINA2);

/** x punktu po prawej stronie pierwszej doliny, do którego dojeżdża wagonik bez tarcia (ta sama wysokość co start) */
export function xPowrotu(h: number) {
  if (h <= Y_SZCZYT) return xNaLuku(1, h);
  return xNaLuku(3, h);
}

/* ───────────────────────── ruch ───────────────────────── */

const DT = 1 / 240;
/** po tylu sekundach nagranie kończy się przy najbliższym punkcie zwrotnym (małe tarcie = bardzo długie wahania) */
const T_DOSC = 60;
const T_MAX = 90;

export type Postoj = "dolina" | "szczyt" | "dolina2" | "zwrot" | "koniec";

export interface Przejazd {
  /** położenie na torze i przebyta droga, próbki co DT */
  s: Float64Array;
  d: Float64Array;
  n: number;
  /** czas końca nagrania [s] */
  tKoniec: number;
  /** wagonik zatrzymał się na dobre (tarcie) albo stanął „na styk” na grzbiecie */
  stoi: boolean;
  /** chwile pierwszego przejazdu przez charakterystyczne punkty */
  chwile: Partial<Record<Exclude<Postoj, "koniec">, number>>;
  /** punkty zwrotne (chwilowe zatrzymania): czas i miejsce */
  zwroty: { t: number; s: number }[];
  s0: number;
  h: number;
  /** opory jako ułamek ciężaru */
  f: number;
}

/**
 * Cały przejazd wagonika puszczonego bez prędkości z wysokości h przy oporach f (ułamek ciężaru).
 * Koniec nagrania: wagonik staje na dobre; bez tarcia – wraca do punktu startu (jeden pełny cykl);
 * przy małym tarciu – pierwszy punkt zwrotny po T_DOSC sekundach (dalej wahałby się coraz niżej).
 */
export function symuluj(h: number, f: number): Przejazd {
  const s0 = sStartu(h);
  const nMax = Math.ceil(T_MAX / DT) + 2;
  const S = new Float64Array(nMax);
  const D = new Float64Array(nMax);
  const chwile: Przejazd["chwile"] = {};
  const zwroty: Przejazd["zwroty"] = [];
  const progi: [Exclude<Postoj, "koniec" | "zwrot">, number][] = [
    ["dolina", S_DOLINA],
    ["szczyt", S_SZCZYT],
    ["dolina2", S_DOLINA2],
  ];
  let s = s0;
  let v = 0;
  let d = 0;
  let t = 0;
  let n = 0;
  let stoi = false;
  for (; n < nMax - 1; n++) {
    S[n] = s;
    D[n] = d;
    const gs = -G * sinToru(s); // przyspieszenie styczne od grawitacji
    let kier = Math.sign(v);
    if (kier === 0) {
      // ruszy tylko wtedy, gdy składowa ciężaru wzdłuż toru jest większa od oporów
      if (Math.abs(gs) <= f * G + 1e-6) {
        stoi = true;
        break;
      }
      kier = Math.sign(gs);
    } else if (Math.abs(v) < 0.03 && Math.abs(gs) < f * G + 0.02) {
      // prawie bez prędkości na prawie poziomym torze (np. „na styk” na grzbiecie) – uznajemy, że stoi
      stoi = true;
      break;
    }
    const a1 = gs - f * G * kier;
    const vm = v + (a1 * DT) / 2;
    const a2 = -G * sinToru(s + (v * DT) / 2) - f * G * kier;
    let vn = v + a2 * DT;
    let sn = s + vm * DT;
    if (kier * vn <= 0) {
      // prędkość zmieniła znak w trakcie kroku – punkt zwrotny
      const u = Math.abs(v) / (Math.abs(v) + Math.abs(vn) || 1);
      sn = s + (v * u * DT) / 2;
      vn = 0;
    }
    sn = Math.min(TOR_S, Math.max(0, sn));
    d += Math.abs(sn - s);
    if (vn !== 0) {
      // wartość prędkości z bilansu energii (nie narasta błąd całkowania)
      const v2 = 2 * G * (h - punktToru(sn).y - f * d);
      vn = v2 > 0 ? kier * Math.sqrt(v2) : 0;
    }
    for (const [nazwa, prog] of progi) {
      if (chwile[nazwa] === undefined && s < prog && sn >= prog) chwile[nazwa] = t + (DT * (prog - s)) / (sn - s || 1);
    }
    s = sn;
    v = vn;
    t += DT;
    if (vn === 0) {
      zwroty.push({ t, s });
      if (chwile.zwrot === undefined) chwile.zwrot = t;
      if ((f === 0 && zwroty.length >= 2) || t >= T_DOSC) {
        n++;
        break;
      }
    }
  }
  S[n] = s;
  D[n] = d;
  return { s: S, d: D, n, tKoniec: n * DT, stoi, chwile, zwroty, s0, h, f };
}

export interface StanWagonika extends PunktToru {
  s: number;
  /** przebyta droga [m] */
  d: number;
  /** wartość prędkości [m/s] i zwrot ruchu wzdłuż toru (+1 w prawo, −1 w lewo, 0 – stoi) */
  v: number;
  kier: number;
}

/** stan wagonika w chwili t (interpolacja między próbkami) */
export function stanWChwili(p: Przejazd, t: number): StanWagonika {
  const q = Math.min(p.n, Math.max(0, t / DT));
  const i = Math.min(p.n - 1, Math.floor(q));
  const u = p.n > 0 ? q - i : 0;
  const a = p.s[Math.max(0, i)]!;
  const b = p.s[Math.min(p.n, i + 1)]!;
  const s = a + (b - a) * u;
  const d = p.d[Math.max(0, i)]! + (p.d[Math.min(p.n, i + 1)]! - p.d[Math.max(0, i)]!) * u;
  const pt = punktToru(s);
  const v2 = 2 * G * (p.h - pt.y - p.f * d);
  // poniżej 5 cm/s uznajemy, że wagonik stoi (koniec nagrania łapie go tuż przed pełnym zatrzymaniem)
  const v = v2 > 2.5e-3 ? Math.sqrt(v2) : 0;
  return { ...pt, s, d, v, kier: v > 0 ? Math.sign(b - a) : 0 };
}

/** Ile razy wagonik przejechał do chwili t przez każdy z `n` równych odcinków toru. */
export function przejazdyOdcinkow(p: Przejazd, t: number, sTeraz: number, n: number): Float32Array {
  const out = new Float32Array(n);
  const L = TOR_S / n;
  const dodaj = (a: number, b: number) => {
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const j0 = Math.max(0, Math.ceil(lo / L - 0.5));
    const j1 = Math.min(n - 1, Math.floor(hi / L - 0.5));
    for (let j = j0; j <= j1; j++) out[j]! += 1;
  };
  let od = p.s0;
  for (const z of p.zwroty) {
    if (z.t > t) break;
    dodaj(od, z.s);
    od = z.s;
  }
  dodaj(od, sTeraz);
  return out;
}

/* ───────────────────────── odtwarzanie ───────────────────────── */

export interface Playhead {
  /** bieżący czas modelu [s] */
  t: number;
  naPoczatku: boolean;
  naKoncu: boolean;
  /** wróć na początek (bez odtwarzania) */
  reset(): void;
}

/**
 * Czas modelu sterowany przełącznikiem `playing` (kontrolka w YAML-u, np. „jazda”).
 * - `resetKey` się zmienia → wracamy do zera (nowe ustawienia, nowy krok przewodnika),
 * - `playing` → czas płynie z prędkością `rate` do `stop` (pierwszy postój) albo do `end`; po dojściu wołamy `onDone`
 *   (scena wyłącza wtedy przełącznik). Ponowne włączenie po postoju jedzie dalej do końca, a na końcu – zaczyna od zera,
 * - `motion === 0` (ograniczenie ruchu) → od razu stan docelowy, bez animacji,
 * - `odRazu` → po każdej zmianie `resetKey` czas staje od razu na postoju (krok przewodnika pokazuje gotowy stan).
 */
export function usePlayhead(o: { playing: boolean; resetKey: string; end: number; stop?: number; rate?: number; motion: number; odRazu?: boolean; onDone(): void }): Playhead {
  const { playing, resetKey, end, motion } = o;
  const stop = Math.min(end, o.stop ?? end);
  const pocz = o.odRazu ? stop : 0;
  const rate = o.rate ?? 1;
  // czas pamiętamy razem z kluczem ustawień: w renderze tuż po zmianie ustawień stary czas już nie obowiązuje
  const [stan, setStan] = useState({ t: 0, key: resetKey });
  const tRef = useRef(0);
  const keyRef = useRef(resetKey);
  const minalPostoj = useRef(false);
  const done = useRef(o.onDone);
  done.current = o.onDone;
  const setT = useCallback((v: number) => setStan({ t: v, key: keyRef.current }), []);
  const t = stan.key === resetKey ? stan.t : pocz;

  useEffect(() => {
    keyRef.current = resetKey;
    tRef.current = pocz;
    minalPostoj.current = pocz > 0;
    setT(pocz);
    // `pocz` celowo poza zależnościami: liczy się jego wartość w chwili zmiany ustawień
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, setT]);

  const keyGrany = useRef<string | null>(null);
  useEffect(() => {
    const swiezy = keyGrany.current !== resetKey; // ustawienia zmieniły się w tym samym renderze
    keyGrany.current = resetKey;
    if (!playing) return;
    if (swiezy && pocz > 0) {
      // krok „od razu”: pokazujemy gotowy stan. Przełącznik bywa jeszcze włączony po poprzednim kroku
      // (widżet wyłącza go chwilę później) – nie zaczynamy wtedy filmu od nowa.
      done.current();
      return;
    }
    if (tRef.current >= end - 1e-6) {
      tRef.current = 0;
      minalPostoj.current = false;
    }
    const doPostoju = !minalPostoj.current && stop < end - 1e-6 && tRef.current < stop - 1e-6;
    const limit = doPostoju ? stop : end;
    const koniec = () => {
      if (doPostoju) minalPostoj.current = true;
      done.current();
    };
    if (motion === 0) {
      tRef.current = limit;
      setT(limit);
      koniec();
      return;
    }
    setT(tRef.current);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const nt = Math.min(limit, tRef.current + dt * rate);
      tRef.current = nt;
      setT(nt);
      if (nt >= limit - 1e-9) koniec();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `pocz` celowo poza zależnościami (jak wyżej)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, resetKey, end, stop, rate, motion, setT]);

  const reset = useCallback(() => {
    tRef.current = 0;
    minalPostoj.current = false;
    setT(0);
  }, [setT]);

  return { t: Math.min(t, end), naPoczatku: t <= 1e-6, naKoncu: t >= end - 1e-6, reset };
}

/* ───────────────────────── drobne elementy SVG ───────────────────────── */

/** Okrągły przycisk w scenie (średnica 50 jednostek ≈ 40 px na telefonie): odtwarzaj / pauza / od początku. */
export function PlayButton({ cx, cy, stan, label, onPress, color = F.accent }: { cx: number; cy: number; stan: "start" | "pauza" | "powrot"; label: string; onPress(): void; color?: string }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer", outline: "none" }}
      onClick={(e) => {
        e.stopPropagation();
        onPress();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPress();
        }
      }}
    >
      <circle cx={cx} cy={cy} r={25} fill={color} fillOpacity={stan === "start" ? 0.92 : 0.14} stroke={color} strokeWidth={1.8} />
      {stan === "start" && <path d={`M${cx - 6.5},${cy - 10} L${cx + 11},${cy} L${cx - 6.5},${cy + 10} Z`} fill={F.ink} />}
      {stan === "pauza" && (
        <g fill={color}>
          <rect x={cx - 9} y={cy - 10} width={6.5} height={20} rx={1.5} />
          <rect x={cx + 2.5} y={cy - 10} width={6.5} height={20} rx={1.5} />
        </g>
      )}
      {stan === "powrot" && (
        <g fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${cx - 7.8},${cy - 6.6} A10.2,10.2 0 1 1 ${cx - 9.6},${cy + 3.6}`} />
          <path d={`M${cx - 9.4},${cy - 13.2} L${cx - 7.8},${cy - 6.4} L${cx - 14.6},${cy - 5}`} />
        </g>
      )}
    </g>
  );
}

/** Napis SVG krojem portalu. */
export function Txt({
  x,
  y,
  fs,
  c = F.text,
  w = 600,
  a = "start",
  halo,
  italic,
  children,
}: {
  x: number;
  y: number;
  fs: number;
  c?: string;
  w?: number;
  a?: "start" | "middle" | "end";
  /** ciemna obwódka – napis leżący na liniach rysunku pozostaje czytelny */
  halo?: boolean;
  italic?: boolean;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={fs}
      fill={c}
      fontWeight={w}
      textAnchor={a}
      fontFamily={FONT}
      fontStyle={italic ? "italic" : undefined}
      style={{ fontVariantNumeric: "tabular-nums", pointerEvents: "none" }}
      {...(halo ? { stroke: "#08081a", strokeWidth: 5, strokeLinejoin: "round" as const, paintOrder: "stroke" } : {})}
    >
      {children}
    </text>
  );
}

/** Rozmiar pisma, przy którym napis o `n` znakach mieści się w szerokości `maxW` (szacunek dla kroju Inter). */
export const fitFs = (n: number, maxW: number, fs: number, min = 13) => Math.max(min, Math.min(fs, maxW / (n * 0.56)));

/**
 * Kinematyka odwrotna dwóch kości: staw (łokieć, kolano) między punktami a i b przy długościach l1, l2.
 * `bend` = ±1 wybiera stronę zgięcia.
 */
export function staw(ax: number, ay: number, bx: number, by: number, l1: number, l2: number, bend: number): [number, number] {
  const dx = bx - ax;
  const dy = by - ay;
  const d = Math.min(l1 + l2 - 1e-4, Math.max(Math.abs(l1 - l2) + 1e-4, Math.hypot(dx, dy) || 1e-4));
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const hh = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / (Math.hypot(dx, dy) || 1);
  const uy = dy / (Math.hypot(dx, dy) || 1);
  return [ax + ux * a - uy * hh * bend, ay + uy * a + ux * hh * bend];
}
