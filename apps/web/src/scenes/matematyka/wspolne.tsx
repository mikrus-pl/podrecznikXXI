/**
 * Wspólne elementy scen matematycznych 3D (plik pomocniczy – bez `.scene`, więc nie jest sceną).
 *
 * - tekstura „kratki” i prostopadłościan z kratką (klocki dziesiątkowe),
 * - podpisy HTML nad modelem 3D,
 * - oraz wszystko z `./wspolne-2d` (kolory rzędów, liczby po polsku, wygładzanie) – eksportowane dalej.
 *
 * Sceny SVG importują wyłącznie z `./wspolne-2d`: ten plik ciągnie three.js i drei.
 */
import { useMemo, type CSSProperties, type ReactNode } from "react";
import { Html } from "@react-three/drei";
import { BoxGeometry, CanvasTexture, RepeatWrapping, SRGBColorSpace, type Texture } from "three";
import type { Vec3 } from "../kit";
import { KOLOR } from "./wspolne-2d";

export * from "./wspolne-2d";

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
 * Dzięki temu słupek 1×10×1 ma na boku dokładnie 10 kratek, a płytka 10×10 – sto.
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

/** Podpis nad modelem 3D (zwykły HTML – nie pobiera fontów, zawsze ostry). */
export function Label({ position, children, size = 16, color, opacity = 1, style, font }: LabelProps) {
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div style={{ ...labelBase, fontSize: size, color: color ?? KOLOR.text, opacity, fontFamily: font ?? labelBase.fontFamily, ...style }}>
        {children}
      </div>
    </Html>
  );
}
