/**
 * Wspólne elementy scen matematycznych (plik pomocniczy — bez `.scene`, więc nie jest sceną).
 *
 * - kolory rzędów (jedności, dziesiątki, setki, tysiące) — te same we wszystkich scenach i w tekstach lekcji,
 * - tekstura „kratki” i prostopadłościan z kratką (klocki dziesiątkowe),
 * - podpisy HTML nad modelem 3D,
 * - formatowanie liczb po polsku (grupy po trzy cyfry, zapis słowny).
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Html } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { BoxGeometry, CanvasTexture, RepeatWrapping, SRGBColorSpace, type Texture } from "three";
import type { Vec3 } from "../kit";

/** Kolory rzędów: jedności — żółte, dziesiątki — niebieskie, setki — różowe, tysiące — fioletowe. */
export const RZEDY = [
  { id: "jednosci", nazwa: "jedności", skrot: "J", kolor: "#ffcc33" },
  { id: "dziesiatki", nazwa: "dziesiątki", skrot: "D", kolor: "#38e8ff" },
  { id: "setki", nazwa: "setki", skrot: "S", kolor: "#ff4f8b" },
  { id: "tysiace", nazwa: "tysiące", skrot: "T", kolor: "#b48cff" },
] as const;

export const KOLOR = {
  lime: "#c6ff3d",
  cyan: "#38e8ff",
  violet: "#8b6cff",
  pink: "#ff4f8b",
  sun: "#ffcc33",
  mint: "#2ee59d",
  text: "#f4f2ff",
  muted: "#b3b0d3",
} as const;

export const noRaycast = () => null;

/* ───────────────────────── tekstura kratki ───────────────────────── */

let gridTex: Texture | null = null;

/**
 * Jeden kafelek kratki: jasny kwadrat z ciemniejszą obwódką i lekkim fazowaniem.
 * Powtarzany na ścianach klocka daje wygląd „sklejonego z kostek”. Rysowany lokalnie w <canvas>.
 */
export function gridTexture(): Texture {
  if (gridTex) return gridTex;
  const S = 128;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, S, S);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(1, "#d9d6ea");
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  // fazowanie: jaśniejsza góra i lewa krawędź, ciemniejszy dół i prawa
  g.fillStyle = "rgba(255,255,255,0.55)";
  g.fillRect(0, 0, S, 10);
  g.fillRect(0, 0, 10, S);
  g.fillStyle = "rgba(40,20,70,0.22)";
  g.fillRect(0, S - 10, S, 10);
  g.fillRect(S - 10, 0, 10, S);
  // szczelina między kostkami
  g.strokeStyle = "rgba(25,12,45,0.75)";
  g.lineWidth = 7;
  g.strokeRect(0, 0, S, S);
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  gridTex = t;
  return t;
}

/**
 * Prostopadłościan, na którego ścianach kratka ma bok `cell` (UV liczone z położenia wierzchołków).
 * Dzięki temu słupek 1×10×1 ma na boku dokładnie 10 kratek, a płytka 10×10 — sto.
 */
export function gridBox(w: number, h: number, d: number, cell: number) {
  const g = new BoxGeometry(w, h, d);
  const pos = g.attributes.position!;
  const nor = g.attributes.normal!;
  const uv = g.attributes.uv!;
  for (let i = 0; i < pos.count; i++) {
    const x = (pos.getX(i) + w / 2) / cell;
    const y = (pos.getY(i) + h / 2) / cell;
    const z = (pos.getZ(i) + d / 2) / cell;
    if (Math.abs(nor.getX(i)) > 0.5) uv.setXY(i, z, y);
    else if (Math.abs(nor.getY(i)) > 0.5) uv.setXY(i, x, z);
    else uv.setXY(i, x, y);
  }
  uv.needsUpdate = true;
  return g;
}

export function useGridBox(w: number, h: number, d: number, cell: number) {
  return useMemo(() => gridBox(w, h, d, cell), [w, h, d, cell]);
}

/* ───────────────────────── kadr ───────────────────────── */

/**
 * Skala modelu dopasowana do proporcji płótna: szeroki model zmniejsza się na wąskim ekranie
 * (np. gdy obok sceny jest panel z opisem albo na telefonie), żeby od razu był widoczny w całości.
 * `width` — szerokość modelu, `distance` — odległość kamery od celu w kadrze początkowym.
 */
export function useFitScale(width: number, distance: number, fov = 40, margin = 0.9) {
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  const visible = 2 * distance * Math.tan((fov * Math.PI) / 360) * aspect;
  return Math.min(1, (visible * margin) / width);
}

/* ───────────────────────── podpisy ───────────────────────── */

const labelBase: CSSProperties = {
  pointerEvents: "none",
  userSelect: "none",
  whiteSpace: "nowrap",
  fontFamily: "var(--font-display, 'Unbounded', sans-serif)",
  color: KOLOR.text,
  textAlign: "center",
  lineHeight: 1.05,
  textShadow: "0 2px 14px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)",
  transition: "opacity 0.35s, transform 0.35s",
};

export interface LabelProps {
  position: Vec3;
  children: ReactNode;
  size?: number;
  color?: string;
  opacity?: number;
  style?: CSSProperties;
  /** czcionka tekstu (np. szeryfowa dla cyfr rzymskich) */
  font?: string;
}

/** Podpis nad modelem 3D (zwykły HTML — nie pobiera fontów, zawsze ostry). */
export function Label({ position, children, size = 16, color, opacity = 1, style, font }: LabelProps) {
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div style={{ ...labelBase, fontSize: size, color: color ?? KOLOR.text, opacity, fontFamily: font ?? labelBase.fontFamily, ...style }}>
        {children}
      </div>
    </Html>
  );
}

/* ───────────────────────── liczby po polsku ───────────────────────── */

const NBSP = " ";

/** Zapis z odstępami co trzy cyfry (od pięciu cyfr; czterocyfrowe bez odstępu, jak w polskiej typografii). */
export function fmt(n: number, groupFour = false): string {
  const s = String(Math.trunc(n));
  if (s.length <= 4 && !groupFour) return s;
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/** Cyfry liczby od najwyższego rzędu z numerem rzędu (0 = jedności). */
export function digits(n: number, minLen = 1): { d: number; place: number }[] {
  const s = String(Math.trunc(n)).padStart(minLen, "0");
  return s.split("").map((ch, i) => ({ d: Number(ch), place: s.length - 1 - i }));
}

const JED = ["", "jeden", "dwa", "trzy", "cztery", "pięć", "sześć", "siedem", "osiem", "dziewięć"];
const NAST = ["dziesięć", "jedenaście", "dwanaście", "trzynaście", "czternaście", "piętnaście", "szesnaście", "siedemnaście", "osiemnaście", "dziewiętnaście"];
const DZIES = ["", "", "dwadzieścia", "trzydzieści", "czterdzieści", "pięćdziesiąt", "sześćdziesiąt", "siedemdziesiąt", "osiemdziesiąt", "dziewięćdziesiąt"];
const SETKI = ["", "sto", "dwieście", "trzysta", "czterysta", "pięćset", "sześćset", "siedemset", "osiemset", "dziewięćset"];

function trzy(n: number): string[] {
  const s = Math.floor(n / 100);
  const r = n % 100;
  const out: string[] = [];
  if (s) out.push(SETKI[s]!);
  if (r >= 10 && r < 20) out.push(NAST[r - 10]!);
  else {
    if (r >= 20) out.push(DZIES[Math.floor(r / 10)]!);
    if (r % 10) out.push(JED[r % 10]!);
  }
  return out;
}

/** Odmiana: 1 tysiąc, 2–4 tysiące (ale 12–14 tysięcy), 5+ tysięcy. */
function forma(n: number, [jeden, kilka, wiele]: [string, string, string]) {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? kilka : wiele;
}

/** Liczba słownie, po polsku (0 – 999 999 999). */
export function slownie(n: number): string {
  n = Math.trunc(n);
  if (n === 0) return "zero";
  const mln = Math.floor(n / 1_000_000);
  const tys = Math.floor(n / 1000) % 1000;
  const jed = n % 1000;
  const out: string[] = [];
  if (mln) out.push(...(mln === 1 ? [] : trzy(mln)), forma(mln, ["milion", "miliony", "milionów"]));
  if (tys) out.push(...(tys === 1 ? [] : trzy(tys)), forma(tys, ["tysiąc", "tysiące", "tysięcy"]));
  out.push(...trzy(jed));
  return out.join(" ");
}

/* ───────────────────────── animacja ───────────────────────── */

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const easeInOut = (x: number) => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};
/** Wyskok z lekkim przestrzeleniem (pojawianie się klocka). */
export const backOut = (x: number) => {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
};
/** Odbicie przy upadku (kostka spada na matę). */
export const bounceOut = (x: number) => {
  let t = clamp01(x);
  const n1 = 7.5625;
  const d1 = 2.75;
  if (t < 1 / d1) return n1 * t * t;
  if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
  if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
  return n1 * (t -= 2.625 / d1) * t + 0.984375;
};

/**
 * Płynne przejście liczb w scenach SVG (requestAnimationFrame): zwraca bieżące wartości zmierzające do `target`.
 * `enabled = false` (np. ograniczenie ruchu) — od razu wartości docelowe.
 */
export function useTween(target: number[], rate = 6, enabled = true): number[] {
  const [cur, setCur] = useState(target);
  const ref = useRef(target);
  const tgt = useRef(target);
  tgt.current = target;
  const key = target.join(",");
  useEffect(() => {
    if (!enabled) {
      ref.current = tgt.current;
      setCur(tgt.current);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-rate * dt);
      const next = ref.current.map((v, i) => v + (tgt.current[i]! - v) * k);
      const done = next.every((v, i) => Math.abs(v - tgt.current[i]!) < 1e-3 * Math.max(1, Math.abs(tgt.current[i]!)));
      ref.current = done ? tgt.current : next;
      setCur(ref.current);
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, enabled, rate]);
  return cur;
}

export const smoothstep = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
