/**
 * Wspólne elementy scen zespołu J7 (SVG, bez three.js – plik pomocniczy, nie scena):
 * `mechanika-oddechu`, `serce-pompa`, `oddychanie-komorkowe`.
 *
 * - kolory gazów i krwi zgodne ze sceną `transport-we-krwi` (tlen – czerwony, CO₂ – fioletowy,
 *   krew uboga w tlen umownie niebieska) oraz tryb „prawdziwych” barw krwi (jasno- i ciemnoczerwona),
 * - `useGlowica` – „głowica odtwarzania”: wartość suwaka (faza cyklu, etap) płynie sama po naciśnięciu
 *   przycisku w scenie, daje się zatrzymać i wznowić, a suwak pod sceną przesuwa się razem z rysunkiem,
 * - `useRozmiar` – rozmiar płótna w pikselach: na telefonie (płótno ok. 330 px) sceny powiększają napisy,
 *   bo płótno jest prawie kwadratowe i na komputerze, i na telefonie (samo `aspect` tego nie rozróżnia),
 * - `Guzik` – przycisk w scenie (`<g role="button" aria-label=…>`), `Napis` – tekst SVG,
 * - `Droga`, `droga`, `wDrodze` – łamana z długością (ruch cząstek wzdłuż naczyń i dróg oddechowych),
 * - `gladka` – gładka krzywa przez punkty (Catmull–Rom), `ss` – łagodny próg, `pl` – liczba z przecinkiem.
 */
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { smooth, useScene } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";

export const C_O2 = "#e8707a";
export const C_CO2 = B.violet;
export const C_GLUKOZA = B.sun;
export const C_WODA = B.cyan;
/** erytrocyt, który oddał tlen (jak w `transport-we-krwi`) */
export const C_KRWINKA_PUSTA = "#6f3448";
export const TLO = "#0a0a1c";
/** krew odtlenowana w trybie podręcznikowym (jak naczynia w `transport-we-krwi`) */
export const C_DEOX = "#7d93e0";
/** mięsień (jak efektor w `luk-odruchowy`) */
export const C_MIESIEN = "#c9858f";
/** powietrze w drogach oddechowych */
export const C_POWIETRZE = B.cyan;

/** Barwy krwi: „podrecznikowe” (czerwona / niebieska – umowne) albo „prawdziwe” (jasno- i ciemnoczerwona). */
export function kolorKrwi(tryb: string) {
  return tryb === "prawdziwe" ? { bogata: "#f4574c", uboga: "#9c2a40" } : { bogata: C_O2, uboga: C_DEOX };
}

/** Liczba po polsku: przecinek dziesiętny, spacja co trzy cyfry. */
export const pl = (x: number, miejsca = 0) =>
  x.toLocaleString("pl-PL", { minimumFractionDigits: miejsca, maximumFractionDigits: miejsca }).replace(/[\u00a0\u202f]/g, " ");

/**
 * Rozmiar płótna sceny w pikselach. `maly` – telefon (płótno węższe niż ok. 460 px): napisy w viewBox
 * trzeba wtedy powiększyć, żeby na ekranie miały co najmniej ok. 13 px.
 */
export function useRozmiar<T extends Element>() {
  const ref = useRef<T>(null);
  const [r, setR] = useState({ w: 530, h: 480 });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const c = e?.contentRect;
      if (!c || c.width < 10 || c.height < 10) return;
      const w = Math.round(c.width / 10) * 10;
      const h = Math.round(c.height / 10) * 10;
      setR((o) => (o.w === w && o.h === h ? o : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, ...r, maly: r.w < 460 };
}

/* ───── łamane z długością: cząstki płynące wzdłuż naczyń ───── */
export interface Droga {
  pts: Pt[];
  L: number[];
  total: number;
}
export function droga(pts: Pt[]): Droga {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { pts, L, total: L[L.length - 1]! };
}
/** punkt w odległości `s` od początku łamanej (obcięty do jej końców) */
export function wDrodze(p: Droga, s: number): Pt {
  const d = clamp(s, 0, p.total);
  for (let i = 1; i < p.pts.length; i++) {
    if (d <= p.L[i]! || i === p.pts.length - 1) {
      const seg = p.L[i]! - p.L[i - 1]! || 1;
      const u = clamp((d - p.L[i - 1]!) / seg, 0, 1);
      const a = p.pts[i - 1]!;
      const b = p.pts[i]!;
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
  }
  return p.pts[0]!;
}
/** punkty łamanej jako napis dla <polyline points> */
export const punkty = (a: Pt[]) => a.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
/** punkt pośredni między a i b */
export const miedzy = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** łagodny próg: 0 dla x ≤ a, 1 dla x ≥ b */
export const ss = (x: number, a: number, b: number) => smooth(clamp((x - a) / (b - a), 0, 1));

export type Pt = [number, number];

/** Gładka krzywa przez punkty (Catmull–Rom → krzywe Béziera). */
export function gladka(p: Pt[], zamknieta = false): string {
  const n = p.length;
  if (n < 2) return "";
  const at = (i: number) => (zamknieta ? p[((i % n) + n) % n]! : p[clamp(i, 0, n - 1)]!);
  let d = `M${p[0]![0].toFixed(1)},${p[0]![1].toFixed(1)}`;
  const last = zamknieta ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return zamknieta ? `${d} Z` : d;
}

export function Napis({
  x,
  y,
  children,
  anchor = "middle",
  color = B.muted,
  size = 24,
  weight = 400,
  opacity,
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
  color?: string;
  size?: number;
  weight?: number;
  opacity?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none" opacity={opacity}>
      {children}
    </text>
  );
}

/** Przycisk w scenie. `label` – napis, `opis` – stała nazwa dla czytników ekranu. */
export function Guzik({ x, y, w, h, label, opis, onClick, fs = 25 }: { x: number; y: number; w: number; h: number; label: string; opis?: string; onClick: () => void; fs?: number }) {
  const klik = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    onClick();
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={opis ?? label}
      style={{ cursor: "pointer", outline: "none" }}
      onClick={klik}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          klik(e);
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={18} fill={TLO} />
      <rect x={x} y={y} width={w} height={h} rx={18} fill={B.accent} fillOpacity={0.14} stroke={B.accent} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.35} textAnchor="middle" fontSize={fs} fontWeight={650} fill={B.accent} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

export interface Glowica {
  /** bieżąca (płynna) wartość – w trybie pętli zawsze w przedziale [0, max) */
  v: number;
  /** animacja biegnie */
  gra: boolean;
  /** zatrzymana przyciskiem w połowie (przycisk – „dalej”) */
  pauza: boolean;
  /** start / pauza / wznowienie */
  przelacz: () => void;
}

/**
 * Głowica odtwarzania dla wartości `key` (suwak z `controls`).
 * - Przycisk (`przelacz`) uruchamia bieg od bieżącej wartości; ponowne naciśnięcie zatrzymuje go w miejscu.
 *   Pętla (`petla` > 0): wartość krąży 0 → max → 0 i po tylu pełnych obiegach sama staje na zerze.
 *   Bez pętli: bieg kończy się na `max` (start z końca zaczyna od zera).
 * - Zmiana z zewnątrz (suwak, krok przewodnika) przerywa bieg; rysunek dojeżdża do nowej wartości płynnie –
 *   w pętli zawsze „do przodu”, żeby nie pokazywać procesu wstecz.
 * - `scene.motion === 0`: bez animacji – przycisk przeskakuje o `skok`.
 * Uwaga dla autora lekcji: `key` musi być suwakiem w `controls`, inaczej kroki przewodnika nie przestawią
 * wartości po tym, jak scena sama ją zapisała.
 */
export function useGlowica(key: string, ext: number, o: { max: number; sekundy: number; petla?: number; kwant?: number; skok?: number }): Glowica {
  const scene = useScene();
  const anim = scene.motion > 0;
  const { max, petla = 0, kwant = 1 } = o;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const sek = useRef(o.sekundy);
  sek.current = o.sekundy;

  const [v, setV] = useState(ext);
  const vRef = useRef(ext);
  const [gra, setGra] = useState(false);
  const [pauza, setPauza] = useState(false);
  const pisane = useRef(ext);

  const put = (x: number) => {
    vRef.current = x;
    setV(x);
  };
  const zapisz = (x: number) => {
    let q = Math.round(Math.round(x / kwant) * kwant * 1e6) / 1e6;
    if (petla && q >= max) q = 0;
    q = clamp(q, 0, max);
    if (q !== pisane.current) {
      pisane.current = q;
      setValue.current(key, q);
    }
  };

  // zmiana z zewnątrz: suwak albo krok przewodnika
  useEffect(() => {
    if (ext === pisane.current) return;
    pisane.current = ext;
    setGra(false);
    setPauza(false);
    const from = petla ? ((vRef.current % max) + max) % max : vRef.current;
    let to = ext;
    if (petla && to < from - 1e-6) to += max; // w pętli zawsze do przodu
    if (!anim || to < from) {
      put(ext);
      return;
    }
    const czas = 450 + (petla ? 1400 * ((to - from) / max) : 900 * Math.min(1, (to - from) / (max / 4)));
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const u = Math.min(1, Math.max(0, now - t0) / czas);
      put(u >= 1 ? ext : from + (to - from) * smooth(u));
      if (u < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ext, anim]); // eslint-disable-line react-hooks/exhaustive-deps

  // odtwarzanie
  useEffect(() => {
    if (!gra) return;
    let raf = 0;
    let last = performance.now();
    let obiegi = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, now - last) / 1000);
      last = now;
      let x = vRef.current + (dt * max) / Math.max(0.2, sek.current);
      if (x >= max) {
        if (petla && ++obiegi < petla) x -= max;
        else {
          const koniec = petla ? 0 : max;
          put(koniec);
          zapisz(koniec);
          setGra(false);
          return;
        }
      }
      put(x);
      zapisz(x);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [gra]); // eslint-disable-line react-hooks/exhaustive-deps

  // wejście w inny krok przewodnika zatrzymuje bieg
  useEffect(() => {
    setGra(false);
    setPauza(false);
  }, [scene.step]);

  const przelacz = () => {
    if (gra) {
      setGra(false);
      setPauza(true);
      return;
    }
    setPauza(false);
    if (!anim) {
      const skok = o.skok ?? max / 4;
      let nx = vRef.current + skok;
      if (petla) nx = nx >= max - 1e-6 ? 0 : nx;
      else nx = vRef.current >= max - 1e-6 ? 0 : Math.min(max, nx);
      put(nx);
      zapisz(nx);
      return;
    }
    if (!petla && vRef.current >= max - 1e-6) put(0);
    setGra(true);
  };

  return { v: petla ? ((v % max) + max) % max : clamp(v, 0, max), gra, pauza, przelacz };
}

/** Napis na przycisku odtwarzania: nazwa → „Pauza” → „Dalej”. */
export const napisGuzika = (g: Glowica, nazwa: string) => (g.gra ? "❚❚ Pauza" : g.pauza ? "▶ Dalej" : `▶ ${nazwa}`);
