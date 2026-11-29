/**
 * Wspólne rzeczy scen o odżywianiu (kl. VII): `biologia/podroz-kesa` i `biologia/talerz-skladnikow`.
 * Bez three.js – tylko SVG i React.
 *
 * Kod kolorów składników (ten sam w obu scenach i zgodny z `biologia/transport-we-krwi`):
 *   węglowodany / skrobia / glukoza – żółte sześciokąty, białka / aminokwasy – różowe koraliki,
 *   tłuszcze / kropelki / kwasy tłuszczowe i glicerol – kremowe, błonnik – fioletowe włókno,
 *   woda, sole mineralne i witaminy (małe cząsteczki) – błękitne kropki,
 *   enzymy („nożyczki”) i soki z enzymami – limonkowe (akcent), żółć (bez enzymów) – oliwkowa,
 *   krew – czerwona, limfa – miętowa.
 */
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { B, FONT } from "./svg-wspolne";

export const K = {
  wegle: B.sun,
  bialka: B.pink,
  tluszcze: "#f3e7c4",
  blonnik: B.violet,
  woda: B.cyan,
  enzym: B.accent,
  zolc: "#93b25a",
  krew: "#e8707a",
  limfa: B.mint,
  bakterie: "#9fb4ec",
  kes: "#c9a27e",
  sciana: "#c9858f",
  narzad: "rgba(255,255,255,0.06)",
} as const;

export type Pt = [number, number];

/* ───────────── ścieżki (łamane z parametrem długości) ───────────── */

export interface Path {
  pts: Pt[];
  L: number[];
  total: number;
}

export function path(pts: Pt[]): Path {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { pts, L, total: L[L.length - 1]! };
}

/** punkt w odległości d (jednostki rysunku) od początku ścieżki */
export function atDist(p: Path, d: number): Pt {
  const dd = Math.min(p.total, Math.max(0, d));
  for (let i = 1; i < p.pts.length; i++) {
    if (dd <= p.L[i]! || i === p.pts.length - 1) {
      const seg = p.L[i]! - p.L[i - 1]! || 1;
      const u = Math.min(1, Math.max(0, (dd - p.L[i - 1]!) / seg));
      const a = p.pts[i - 1]!;
      const b = p.pts[i]!;
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
  }
  return p.pts[0]!;
}

/** kierunek ścieżki (wektor jednostkowy) w odległości d */
export function dirAt(p: Path, d: number): Pt {
  const a = atDist(p, d - 3);
  const b = atDist(p, d + 3);
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
}

/** fragment ścieżki między odległościami d0 i d1 jako napis dla <polyline points> */
export function subPts(p: Path, d0: number, d1: number): string {
  if (d1 <= d0) return "";
  const out: Pt[] = [atDist(p, d0)];
  for (let i = 1; i < p.pts.length - 1; i++) if (p.L[i]! > d0 && p.L[i]! < d1) out.push(p.pts[i]!);
  out.push(atDist(p, d1));
  return out.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
}

export const ptsStr = (a: Pt[]) => a.map((q) => q.join(",")).join(" ");

/* ───────────── czas i animacja ───────────── */

/**
 * Czas (s) od ostatniej zmiany `key`, do `seconds` – potem staje (scena w spoczynku nie liczy klatek).
 * Zwraca też poprzednią wartość klucza (skąd przyszła zmiana). Bez ruchu (`enabled = false`) od razu stan końcowy.
 */
export function useSince<T>(key: T, seconds: number, enabled: boolean): { t: number; from: T } {
  const prev = useRef(key);
  const from = useRef(key);
  const [t, setT] = useState(seconds);
  useEffect(() => {
    if (Object.is(prev.current, key)) return;
    from.current = prev.current;
    prev.current = key;
    if (!enabled) {
      setT(seconds);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    setT(0);
    const tick = (now: number) => {
      const s = Math.max(0, now - t0) / 1000;
      if (s >= seconds) {
        setT(seconds);
        return;
      }
      setT(s);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, seconds, enabled]);
  return { t: enabled ? t : seconds, from: from.current };
}

/** Zegar (s), który płynie tylko wtedy, gdy `running`; zatrzymany pamięta, gdzie stanął. */
export function useClock(running: boolean): number {
  const [t, setT] = useState(0);
  const acc = useRef(0);
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    let lastDraw = 0;
    const tick = (now: number) => {
      acc.current += Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      if (now - lastDraw > 30) {
        lastDraw = now;
        setT(acc.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setT(acc.current);
    };
  }, [running]);
  return t;
}

/* ───────────── elementy rysunku ───────────── */

/** Przycisk w scenie (≥ 40 px na telefonie przy wysokości h ≈ 72 jednostek w kadrze 640). */
export function SvgButton({ x, y, w, h, label, onClick, fs, color = B.accent, filled = true }: { x: number; y: number; w: number; h: number; label: string; onClick: () => void; fs: number; color?: string; filled?: boolean }) {
  const press = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    onClick();
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={press}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          press(e);
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={color} fillOpacity={filled ? 0.16 : 0.06} stroke={color} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/** Napis bez przechwytywania kliknięć. */
export function Txt({ x, y, s, size, color = B.muted, anchor = "start", weight = 400, opacity }: { x: number; y: number; s: string; size: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number; opacity?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none" opacity={opacity}>
      {s}
    </text>
  );
}

/** Sześciokąt – cząsteczka glukozy (jednostka skrobi). */
export function Hex({ x, y, r, color = K.wegle, opacity = 1 }: { x: number; y: number; r: number; color?: string; opacity?: number }) {
  const d = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return <polygon points={d} fill={color} fillOpacity={0.85 * opacity} stroke="rgba(0,0,0,0.35)" strokeWidth={1} opacity={opacity} />;
}

/** Koralik – aminokwas (jednostka białka). */
export function Bead({ x, y, r, color = K.bialka, opacity = 1 }: { x: number; y: number; r: number; color?: string; opacity?: number }) {
  return <rect x={x - r} y={y - r} width={2 * r} height={2 * r} rx={r * 0.45} fill={color} fillOpacity={0.85} stroke="rgba(0,0,0,0.35)" strokeWidth={1} opacity={opacity} />;
}

/** Kropla tłuszczu. */
export function Drop({ x, y, r, color = K.tluszcze, opacity = 1 }: { x: number; y: number; r: number; color?: string; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={r} fill={color} fillOpacity={0.8} stroke="rgba(0,0,0,0.3)" strokeWidth={1} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#fff" opacity={0.35} />
    </g>
  );
}

/** Nożyczki (enzym). `open` 0…1 – rozwarcie ostrzy. */
export function Scissors({ x, y, size, color = K.enzym, open = 0.6, opacity = 1 }: { x: number; y: number; size: number; color?: string; open?: number; opacity?: number }) {
  const a = 8 + 22 * open;
  const s = size;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity} pointerEvents="none">
      {[-1, 1].map((k) => (
        <g key={k} transform={`rotate(${k * a})`}>
          <line x1={0} y1={0} x2={0} y2={-s} stroke={color} strokeWidth={Math.max(2, s * 0.14)} strokeLinecap="round" />
          <circle cx={k * s * 0.18} cy={s * 0.42} r={s * 0.22} fill="none" stroke={color} strokeWidth={Math.max(2, s * 0.12)} />
        </g>
      ))}
      <circle cx={0} cy={0} r={Math.max(1.5, s * 0.07)} fill={color} />
    </g>
  );
}

/** Pałeczka bakterii. */
export function Bacterium({ x, y, len, rot, color = K.bakterie, opacity = 1 }: { x: number; y: number; len: number; rot: number; color?: string; opacity?: number }) {
  return (
    <rect
      x={x - len / 2}
      y={y - len * 0.22}
      width={len}
      height={len * 0.44}
      rx={len * 0.22}
      transform={`rotate(${rot} ${x} ${y})`}
      fill={color}
      fillOpacity={0.55}
      stroke={color}
      strokeWidth={1.5}
      opacity={opacity}
    />
  );
}
