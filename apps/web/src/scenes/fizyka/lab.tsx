/**
 * Wspólne elementy scen fizyki (plik pomocniczy – nie jest sceną).
 * Odczyty przyrządów (Html), tekstury rysowane w CanvasTexture (skale, podziałki, ekrany),
 * stół laboratoryjny i miękka „podłoga” sceny. Bez zewnętrznych fontów, tekstur i modeli.
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import { CanvasTexture, ClampToEdgeWrapping, Object3D, RepeatWrapping, SRGBColorSpace, type InstancedMesh } from "three";
import { seeded, useScene, useSceneClock, type Vec3 } from "../kit";

/** Dekoracje nie przechwytują kliknięć. */
export const noRaycast = () => null;

/** Kolory portalu + kolor fizyki. */
export const C = {
  lime: "#c6ff3d",
  cyan: "#38e8ff",
  violet: "#8b6cff",
  pink: "#ff4f8b",
  sun: "#ffcc33",
  mint: "#2ee59d",
  blue: "#5b8cff",
  orange: "#ff8a3d",
  ink: "#0b0a17",
  paper: "#f4f2ff",
};

/** Liczba po polsku: przecinek dziesiętny, stała liczba miejsc po przecinku. */
export function fmt(n: number, digits = 1): string {
  return n.toLocaleString("pl-PL", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Fonty: najpierw te, które portal ma lokalnie, potem systemowe. */
export const FONT = `"Inter Variable", "Inter", system-ui, sans-serif`;
export const MONO = `"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace`;

const readoutBase: CSSProperties = {
  pointerEvents: "none",
  userSelect: "none",
  whiteSpace: "nowrap",
  fontFamily: MONO,
  color: "#f4f2ff",
  background: "rgba(9, 8, 26, 0.72)",
  backdropFilter: "blur(6px)",
  borderRadius: 10,
  padding: "5px 10px 6px",
  lineHeight: 1.2,
  textAlign: "center",
  boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
};

export interface ReadoutProps {
  position: Vec3;
  /** mały podpis nad wartością (np. „okres”) */
  label?: string;
  /** wartość (np. „2,01 s”) */
  value: ReactNode;
  color?: string;
  /** mniejsza wersja (np. podpis osi) */
  small?: boolean;
  /** przygaszony (np. wartość wzorcowa) */
  dim?: boolean;
}

/**
 * true dopiero po dwóch klatkach od zamontowania. Obejście: w trybie deweloperskim (StrictMode) element <Html>
 * z drei, który powstaje razem z płótnem, bywa pusty – tworzymy go więc chwilę później.
 */
function useSettled() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setOk(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return ok;
}

/**
 * Gdy scena startuje w trybie odkrywania (znaczniki <Part> widoczne od razu), rysuje model dopiero po dwóch klatkach –
 * to samo obejście co wyżej, tylko dla znaczników z zestawu. W trybie przewodnika rysuje od razu, żeby kamera
 * mogła od pierwszego kroku polecieć do elementu (`focus`).
 */
export function Settled({ children }: { children: ReactNode }) {
  const scene = useScene();
  const [immediate] = useState(() => !scene.showMarkers);
  const settled = useSettled();
  return immediate || settled ? <>{children}</> : null;
}

/** Odczyt przyrządu przypięty do punktu sceny (HTML nad płótnem). */
export function Readout({ position, label, value, color = C.lime, small, dim }: ReadoutProps) {
  const settled = useSettled();
  if (!settled) return null;
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          ...readoutBase,
          border: `1px solid ${color}66`,
          opacity: dim ? 0.6 : 1,
          fontSize: small ? 12 : 14,
          padding: small ? "3px 8px 4px" : readoutBase.padding,
        }}
      >
        {label && (
          <div style={{ fontSize: small ? 10.5 : 11.5, letterSpacing: "0.06em", textTransform: "uppercase", color: `${color}`, opacity: 0.9 }}>
            {label}
          </div>
        )}
        <div style={{ fontWeight: 600, fontSize: small ? 14 : 18, color: dim ? "#cfd0ff" : "#ffffff" }}>{value}</div>
      </div>
    </Html>
  );
}

/**
 * Odczyt zmieniający się w każdej klatce (stoper, licznik). Tekst ustawiamy bezpośrednio w DOM,
 * bez ponownego renderowania Reacta: `get` wywołujemy w useFrame.
 */
export function LiveReadout({ get, ...rest }: Omit<ReadoutProps, "value"> & { get(): string }) {
  const span = useRef<HTMLSpanElement>(null);
  useFrame(() => {
    const el = span.current;
    if (!el) return;
    const s = get();
    if (el.textContent !== s) el.textContent = s;
  });
  return <Readout {...rest} value={<span ref={span}>{get()}</span>} />;
}

/** Tekstura rysowana na płótnie 2D (podziałki, tarcze, ekrany przyrządów). */
export function useCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  deps: unknown[],
  repeat = false,
) {
  const tex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (ctx) draw(ctx, width, height);
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    t.wrapS = t.wrapT = repeat ? RepeatWrapping : ClampToEdgeWrapping;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

export interface ScaleSpec {
  /** wartość na dole / z lewej */
  min: number;
  /** wartość na górze / z prawej */
  max: number;
  /** co ile mała kreska (działka elementarna) */
  minor: number;
  /** co ile średnia kreska (0 = brak) */
  mid?: number;
  /** co ile liczba */
  label: number;
  /** jednostka dopisana do ostatniej liczby (np. „ml”) */
  unit?: string;
  color?: string;
  /** pionowa (dół → góra) albo pozioma (lewo → prawo) */
  vertical?: boolean;
  /** po której stronie liczby: „start” = po lewej/u góry, „end” = po prawej/u dołu */
  labelSide?: "start" | "end";
  /** margines na końcach (ułamek długości) */
  pad?: number;
  /** podświetl jedną działkę (wartość jej dolnego końca) */
  highlight?: number | null;
  font?: number;
}

/**
 * Rysuje podziałkę (linijka, menzurka, termometr, siłomierz) na przezroczystym tle.
 * Zwraca funkcję rysującą dla useCanvasTexture.
 */
export function drawScale(spec: ScaleSpec) {
  return (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const { min, max, minor, mid = 0, label, unit, color = "#f4f2ff", vertical = true, labelSide = "end", pad = 0.04 } = spec;
    ctx.clearRect(0, 0, w, h);
    const L = vertical ? h : w;
    const S = vertical ? w : h;
    const p0 = L * pad;
    const p1 = L * (1 - pad);
    const pos = (v: number) => {
      const t = (v - min) / (max - min);
      return vertical ? p1 - t * (p1 - p0) : p0 + t * (p1 - p0);
    };
    const n = Math.round((max - min) / minor);
    const eps = minor * 1e-3;
    const isMult = (v: number, step: number) => step > 0 && Math.abs(v / step - Math.round(v / step)) < eps / step;
    const font = spec.font ?? Math.round(S * 0.26);
    ctx.font = `600 ${font}px ${FONT}`;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    if (spec.highlight !== undefined && spec.highlight !== null) {
      const a = pos(spec.highlight);
      const b = pos(spec.highlight + minor);
      ctx.save();
      ctx.fillStyle = "rgba(255, 204, 51, 0.55)";
      if (vertical) ctx.fillRect(0, Math.min(a, b), S * 0.62, Math.abs(b - a));
      else ctx.fillRect(Math.min(a, b), 0, Math.abs(b - a), S * 0.62);
      ctx.restore();
    }
    for (let i = 0; i <= n; i++) {
      const v = min + i * minor;
      const big = isMult(v - min, label) || isMult(v, label);
      const med = !big && isMult(v, mid);
      const len = S * (big ? 0.5 : med ? 0.36 : 0.22);
      ctx.lineWidth = big ? Math.max(2, S * 0.035) : Math.max(1.2, S * 0.022);
      const q = pos(v);
      ctx.beginPath();
      if (vertical) {
        const x0 = labelSide === "end" ? 0 : S;
        ctx.moveTo(x0, q);
        ctx.lineTo(labelSide === "end" ? len : S - len, q);
      } else {
        const y0 = labelSide === "end" ? 0 : S;
        ctx.moveTo(q, y0);
        ctx.lineTo(q, labelSide === "end" ? len : S - len);
      }
      ctx.stroke();
      if (big) {
        const txt = `${Number(v.toFixed(6)).toLocaleString("pl-PL")}${unit && i === n ? ` ${unit}` : ""}`;
        if (vertical) {
          ctx.textBaseline = "middle";
          ctx.textAlign = labelSide === "end" ? "left" : "right";
          ctx.fillText(txt, labelSide === "end" ? len + S * 0.06 : S - len - S * 0.06, q);
        } else {
          ctx.textAlign = "center";
          ctx.textBaseline = labelSide === "end" ? "top" : "bottom";
          ctx.fillText(txt, q, labelSide === "end" ? len + S * 0.04 : S - len - S * 0.04);
        }
      }
    }
  };
}

/** Delikatna, świecąca podłoga sceny: koło z miękką krawędzią i siatką. */
export function GlowFloor({ radius = 6, y = 0, color = C.blue, grid = true }: { radius?: number; y?: number; color?: string; grid?: boolean }) {
  const tex = useCanvasTexture(
    512,
    512,
    (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, `${color}55`);
      g.addColorStop(0.55, `${color}1c`);
      g.addColorStop(1, `${color}00`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      if (grid) {
        ctx.globalCompositeOperation = "source-atop";
        ctx.strokeStyle = "rgba(255,255,255,0.16)";
        ctx.lineWidth = 1;
        for (let i = 0; i <= 16; i++) {
          const q = (i / 16) * w;
          ctx.beginPath();
          ctx.moveTo(q, 0);
          ctx.lineTo(q, h);
          ctx.moveTo(0, q);
          ctx.lineTo(w, q);
          ctx.stroke();
        }
      }
    },
    [color, grid],
  );
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, y, 0]} raycast={noRaycast}>
      <circleGeometry args={[radius, 64]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}

/** Blat stołu laboratoryjnego (ciemny, z delikatną siatką i jasną krawędzią). */
export function LabBench({ size = [6, 0.16, 3], position = [0, -0.08, 0] as Vec3 }: { size?: Vec3; position?: Vec3 }) {
  const tex = useCanvasTexture(
    1024,
    512,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#232046");
      g.addColorStop(1, "#171531");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(160,180,255,0.07)";
      ctx.lineWidth = 2;
      for (let x = 0; x <= w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    },
    [],
  );
  return (
    <group position={position}>
      <RoundedBox args={size} radius={0.05} smoothness={4} raycast={noRaycast}>
        <meshStandardMaterial color="#ffffff" map={tex} roughness={0.75} metalness={0.05} />
      </RoundedBox>
      {/* jasna krawędź blatu */}
      <mesh position={[0, size[1] / 2 + 0.002, size[2] / 2 - 0.02]} raycast={noRaycast}>
        <boxGeometry args={[size[0] - 0.08, 0.006, 0.01]} />
        <meshBasicMaterial color={C.blue} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

/** Wartość z `controls`/`state` jako liczba (suwaki zwracają liczby, ale YAML bywa różny). */
export function num(v: unknown, fallback: number): number {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : fallback;
}

/** Wartość logiczna z `controls`/`state`. */
export function bool(v: unknown): boolean {
  return v === true || v === "true" || v === 1;
}

/** Przyspieszenie ziemskie [m/s²] – wartość używana we wszystkich scenach. */
export const G = 9.81;

/**
 * Okres wahadła matematycznego (bez oporu powietrza) dla dowolnego wychylenia – wzór dokładny
 * ze średnią arytmetyczno-geometryczną: T = 2π√(L/g) / AGM(1, cos(θ₀/2)).
 */
export function pendulumPeriod(length: number, amplitudeRad: number): number {
  let a = 1;
  let b = Math.cos(amplitudeRad / 2);
  for (let i = 0; i < 12; i++) {
    const an = (a + b) / 2;
    b = Math.sqrt(a * b);
    a = an;
  }
  return (2 * Math.PI * Math.sqrt(length / G)) / a;
}

/** Proste, powtarzalne liczby o rozkładzie normalnym (Box–Muller) z generatora `rnd`. */
export function gaussians(rnd: () => number, n: number): number[] {
  const out: number[] = [];
  while (out.length < n) {
    const u = Math.max(1e-9, rnd());
    const v = rnd();
    const r = Math.sqrt(-2 * Math.log(u));
    out.push(r * Math.cos(2 * Math.PI * v), r * Math.sin(2 * Math.PI * v));
  }
  return out.slice(0, n);
}

/** Miękka „chmurka” (tekstura z gradientem) – do pary, dymu, poświaty. */
export function usePuffTexture() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,0.9)");
    g.addColorStop(0.45, "rgba(235,245,255,0.35)");
    g.addColorStop(1, "rgba(235,245,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

export interface SteamProps {
  /** ile pary (0–1) – wywoływane w każdej klatce */
  rate(): number;
  /** wysokość powierzchni cieczy (para startuje tuż nad nią) */
  level: number;
  /** promień obszaru, z którego unosi się para */
  radius?: number;
  /** jak wysoko para się unosi */
  rise?: number;
  count?: number;
  size?: number;
  seed?: number;
}

/** Para unosząca się znad gorącej cieczy: płaskie „chmurki” zwrócone do kamery. Dekoracja (bez klikania). */
export function Steam({ rate, level, radius = 0.16, rise = 1, count = 40, size = 1, seed = 31 }: SteamProps) {
  const ref = useRef<InstancedMesh>(null);
  const clock = useSceneClock();
  const puff = usePuffTexture();
  const seeds = useMemo(() => {
    const rnd = seeded(seed);
    return Array.from({ length: count }, () => ({ a: rnd() * Math.PI * 2, r: rnd() * radius, p: rnd(), s: 0.6 + rnd() * 0.8, w: rnd() * 6 }));
  }, [count, radius, seed]);
  const o = useMemo(() => new Object3D(), []);
  useFrame(({ camera }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const r = Math.max(0, Math.min(1, rate()));
    seeds.forEach((s, i) => {
      const u = (clock.current * 0.2 * s.s + s.p) % 1;
      const on = i / count < r;
      o.position.set(Math.cos(s.a) * s.r + 0.1 * rise * Math.sin(u * 5 + s.w) * u, level + 0.04 + u * rise, Math.sin(s.a) * s.r);
      o.quaternion.copy(camera.quaternion);
      o.scale.setScalar(on ? size * Math.sin(Math.PI * Math.min(1, u * 1.3)) * (0.12 + 0.3 * u) * rise : 0);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false} raycast={noRaycast}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={puff} transparent opacity={0.45} depthWrite={false} />
    </instancedMesh>
  );
}
