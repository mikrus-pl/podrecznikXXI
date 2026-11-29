/**
 * Pomocniki zespołu K9 dla scen SVG `biologia/mozgowie` i `biologia/rytm-dobowy` (bez three.js):
 * kolory układu nerwowego zgodne ze scenami `luk-odruchowy` i `synapsa`, krzywe gładkie przez punkty,
 * ścieżki impulsów, krótki przebieg animacji z pauzą (`useRun`) i przycisk rysowany w scenie (`Btn`).
 *
 * Plansza obu scen ma stałe wymiary 640 × 660 (prawie kwadrat, jak płótno na telefonie i obok panelu kroków):
 * napis 24 j. ≈ 13 px na telefonie (płótno ok. 345 px), przycisk 66 j. ≈ 36 px.
 */
import { useEffect, useState, type ReactNode } from "react";
import { B, FONT, clamp } from "./svg-wspolne";

export type Pt = [number, number];

export const BOX = { w: 640, h: 660 } as const;

/** Kolory układu nerwowego – te same rzeczy wyglądają tak samo we wszystkich scenach biologii. */
export const N = {
  /** neuron / nerw czuciowy (jak w `luk-odruchowy`) */
  sens: "#9fb4ec",
  /** neuron / nerw ruchowy */
  mot: "#b9a6ee",
  /** impuls nerwowy – bursztynowa kropka */
  spike: "#ecc35a",
  /** ośrodkowy układ nerwowy w schemacie całego ciała, rdzeń kręgowy */
  cns: "#e9dfc9",
  /** nerwy obwodowe w spoczynku */
  nerve: "#8f8aa8",
  /** nerwy autonomiczne (narządy wewnętrzne) */
  auto: B.pink,
  bone: "#cbbf9f",
  csf: B.cyan,
  men: B.pink,
  skin: "#2f2d42",
  skinEdge: "#5a5774",
  ink: "#1a1726",
  lobe: {
    czolowy: "#d39a9c",
    ciemieniowy: "#dcb3a0",
    skroniowy: "#b98ea8",
    potyliczny: "#cfa9be",
  },
  mozdzek: "#a59fca",
  pien: "#c9ad8c",
} as const;

export { B, FONT, clamp };

/* ───── krzywe ───── */

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();

/** Polecenia „C …” krzywej Catmulla–Roma przez punkty (pióro stoi już w pts[0]). */
export function curveTo(pts: Pt[]): string {
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f1(c1[0])},${f1(c1[1])} ${f1(c2[0])},${f1(c2[1])} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return d;
}

/** Otwarta gładka krzywa przez punkty. */
export const smoothPath = (pts: Pt[]) => `M${f1(pts[0]![0])},${f1(pts[0]![1])}${curveTo(pts)}`;

/**
 * Zamknięty kształt złożony z odcinków gładkich krzywych (każdy odcinek osobno – w miejscach styku są narożniki).
 * Kolejny odcinek zaczyna się tam, gdzie kończy się poprzedni; dzięki temu sąsiednie płaty mają wspólną granicę.
 */
export function shape(...segs: Pt[][]): string {
  const first = segs[0]![0]!;
  return `M${f1(first[0])},${f1(first[1])}${segs.map(curveTo).join("")} Z`;
}
export const rev = (pts: Pt[]) => [...pts].reverse();

/* ───── ścieżki impulsów (łamane) ───── */

export interface Path {
  pts: Pt[];
  L: number[];
  total: number;
}
export function path(pts: Pt[]): Path {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { pts, L, total: L[L.length - 1]! || 1 };
}
export function at(p: Path, f: number): Pt {
  const d = clamp(f, 0, 1) * p.total;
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
/** kierunek ścieżki (wektor jednostkowy) w ułamku f */
export function dirAt(p: Path, f: number): Pt {
  const a = at(p, clamp(f - 0.01, 0, 1));
  const b = at(p, clamp(f + 0.01, 0, 1));
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
}
/** fragment ścieżki od ułamka f0 do f1 jako „points” dla <polyline> */
export function sub(p: Path, f0 = 0, f1v = 1): string {
  if (f1v <= f0) return "";
  const out: Pt[] = [at(p, f0)];
  for (let i = 1; i < p.pts.length - 1; i++) {
    const f = p.L[i]! / p.total;
    if (f > f0 && f < f1v) out.push(p.pts[i]!);
  }
  out.push(at(p, f1v));
  return out.map((q) => `${f1(q[0])},${f1(q[1])}`).join(" ");
}
export const mirror = (pts: Pt[], cx: number): Pt[] => pts.map(([x, y]) => [2 * cx - x, y]);

/** grot strzałki w ułamku f ścieżki (trójkąt skierowany wzdłuż ścieżki) */
export function arrowHead(p: Path, f: number, size = 11): string {
  const [x, y] = at(p, f);
  const [dx, dy] = dirAt(p, f);
  const nx = -dy;
  const ny = dx;
  const bx = x - dx * size;
  const by = y - dy * size;
  return `M${f1(x + dx * size * 0.6)},${f1(y + dy * size * 0.6)} L${f1(bx + nx * size * 0.7)},${f1(by + ny * size * 0.7)} L${f1(bx - nx * size * 0.7)},${f1(by - ny * size * 0.7)} Z`;
}

/* ───── przebieg animacji ───── */

export interface Run {
  /** czas przebiegu w sekundach (0…dur) */
  t: number;
  playing: boolean;
  /** start / pauza / dalej / od nowa */
  toggle(): void;
}

/**
 * Krótki przebieg animacji: rusza od zera przy każdej zmianie `key` (gdy `auto`), sam staje na końcu,
 * da się go zatrzymać i wznowić. Przy ograniczeniu ruchu (`motion` = false) od razu stan końcowy.
 */
export function useRun(key: string, dur: number, motion: boolean, auto = true): Run {
  const [st, setSt] = useState({ key, t: motion && auto ? 0 : dur, playing: motion && auto, id: 0 });
  if (st.key !== key) setSt({ key, t: motion && auto ? 0 : dur, playing: motion && auto, id: st.id + 1 });
  const from = st.t;
  useEffect(() => {
    if (!motion) {
      setSt((s) => (s.t === dur && !s.playing ? s : { ...s, t: dur, playing: false }));
      return;
    }
    if (!st.playing) return;
    let raf = 0;
    let t0 = -1;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const e = from + Math.max(0, now - t0) / 1000;
      if (e >= dur) {
        setSt((s) => ({ ...s, t: dur, playing: false }));
        return;
      }
      setSt((s) => ({ ...s, t: e }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `from` czytamy tylko przy starcie przebiegu albo wznowieniu (zmiana id / playing)
  }, [st.id, st.playing, motion, dur]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () =>
    setSt((s) => {
      if (!motion) return { ...s, t: dur, playing: false };
      if (s.playing) return { ...s, playing: false };
      if (s.t >= dur) return { ...s, t: 0, playing: true, id: s.id + 1 };
      return { ...s, playing: true, id: s.id + 1 };
    });
  return { t: st.t, playing: st.playing, toggle };
}

/* ───── rysowanie ───── */

/** Napis bez reakcji na kliknięcia (klik przechodzi do elementu pod spodem). */
export function Label({
  x,
  y,
  children,
  size = 24,
  color = B.muted,
  anchor = "middle",
  weight,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/** Przycisk w scenie (`<g role="button">`) – akcent portalu, obsługa myszy i klawiatury. */
export function Btn({
  x,
  y,
  w,
  h = 66,
  label,
  onPress,
  icon,
  size = 26,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  onPress(): void;
  icon?: "play" | "pause" | "next";
  size?: number;
}) {
  const ix = x + 28;
  const iy = y + h / 2;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onPress();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onPress();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={B.accent} fillOpacity={0.14} stroke={B.accent} strokeWidth={2} />
      {icon === "play" && <path d={`M${ix - 7},${iy - 10} L${ix + 9},${iy} L${ix - 7},${iy + 10} Z`} fill={B.accent} />}
      {icon === "next" && <path d={`M${ix - 8},${iy - 10} L${ix + 4},${iy} L${ix - 8},${iy + 10} Z M${ix + 5},${iy - 10} h4 v20 h-4 Z`} fill={B.accent} />}
      {icon === "pause" && (
        <>
          <rect x={ix - 8} y={iy - 10} width={6} height={20} rx={1.5} fill={B.accent} />
          <rect x={ix + 2} y={iy - 10} width={6} height={20} rx={1.5} fill={B.accent} />
        </>
      )}
      <text
        x={icon ? x + 50 + (w - 66) / 2 : x + w / 2}
        y={y + h / 2 + size * 0.36}
        textAnchor="middle"
        fontSize={size}
        fontWeight={700}
        fill={B.accent}
        fontFamily={FONT}
        pointerEvents="none"
      >
        {label}
      </text>
    </g>
  );
}

/** Kropka impulsu nerwowego (bursztynowa, z delikatną obwódką – bez poświaty). */
export function Spike({ p, r = 8 }: { p: Pt; r?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={p[0]} cy={p[1]} r={r + 5} fill={N.spike} opacity={0.22} />
      <circle cx={p[0]} cy={p[1]} r={r} fill={N.spike} stroke={N.ink} strokeWidth={1.5} />
    </g>
  );
}
