/**
 * Pomocniki scen `chemia/ogniwo-volty-i-daniella` i `chemia/szereg-metali-i-kwas` – BEZ three.js.
 *
 * - `Rown` – równanie reakcji w jednej linii SVG z wieloma indeksami: `s="Zn → Zn^{2+} + 2e^{-}"`, `"H_{2}↑"`
 *   (wspólny `Wzor` obsługuje tylko jeden indeks górny na końcu napisu),
 * - `Elektron` – elektron jak w fizyce (niebieska kulka ze znakiem −),
 * - `Jon` – mała drobina jonu z ładunkiem w środku (do tłumu jonów w elektrolicie, gdzie `Atom` byłby za duży),
 * - `Babelek` – pęcherzyk gazu,
 * - `ulamek` – część ułamkowa (do cyklicznego ruchu drobin), `naOdcinkach` – punkt na łamanej.
 */
import type { ReactElement } from "react";
import { C, FONT, clamp, lerp } from "./svg-wspolne";

/** Napisy w planszy 600 × 600 (na telefonie ok. 340 px szerokości → 21 j. ≈ 12–13 px). */
export const FS = { big: 26, txt: 23, small: 21 } as const;

export const ulamek = (x: number) => x - Math.floor(x);

/** Równanie z indeksami `^{…}` i `_{…}`; minus w indeksie zamieniany na „−”. */
export function Rown({
  x,
  y,
  s,
  size = FS.small,
  color = C.text,
  weight = 600,
  anchor = "middle",
  opacity,
}: {
  x: number;
  y: number;
  s: string;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
}) {
  const kawalki = s.split(/(\^\{[^}]*\}|_\{[^}]*\})/).filter((k) => k.length > 0);
  const nodes: ReactElement[] = [];
  let shift = 0;
  kawalki.forEach((k, i) => {
    const gorny = k.startsWith("^{");
    const dolny = k.startsWith("_{");
    const t = gorny || dolny ? k.slice(2, -1).replace(/-/g, "−") : k;
    const target = dolny ? 0.3 : gorny ? -0.45 : 0;
    const dy = target - shift;
    shift = target;
    nodes.push(
      <tspan key={i} dy={dy ? `${dy}em` : undefined} fontSize={gorny || dolny ? "0.7em" : undefined}>
        {t}
      </tspan>,
    );
  });
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} textAnchor={anchor} opacity={opacity} pointerEvents="none" style={{ whiteSpace: "pre" }}>
      {nodes}
    </text>
  );
}

/** Elektron – ten sam niebieski co w scenach fizyki. */
export function Elektron({ x, y, r = 7, opacity = 1 }: { x: number; y: number; r?: number; opacity?: number }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={C.elektron} stroke={C.ink} strokeWidth={1.2} />
      <line x1={x - r * 0.5} y1={y} x2={x + r * 0.5} y2={y} stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

/** Mały jon: kółko w kolorze drobiny, ładunek jako obwódka (różowa +, niebieska −) i podpis obok. */
export function Jon({ x, y, kolor, znak, r = 10, opacity = 1 }: { x: number; y: number; kolor: string; znak: "+" | "-"; r?: number; opacity?: number }) {
  const k = znak === "+" ? C.plus : C.minus;
  return (
    <g opacity={opacity} pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={kolor} stroke={k} strokeWidth={2.4} />
      <text x={x} y={y + r * 0.42} textAnchor="middle" fontSize={r * 1.35} fontWeight={800} fill={C.ink} fontFamily={FONT}>
        {znak === "+" ? "+" : "−"}
      </text>
    </g>
  );
}

export function Babelek({ x, y, r = 5, opacity = 1 }: { x: number; y: number; r?: number; opacity?: number }) {
  return <circle cx={x} cy={y} r={r} fill="rgba(233,233,242,0.18)" stroke="rgba(233,233,242,0.85)" strokeWidth={1.4} opacity={opacity} pointerEvents="none" />;
}

/** Punkt na łamanej `pts` w ułamku `u` (0–1) jej długości. */
export function naOdcinkach(pts: [number, number][], u: number): [number, number] {
  const dl: number[] = [];
  let suma = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]);
    dl.push(d);
    suma += d;
  }
  let s = clamp(u, 0, 1) * suma;
  for (let i = 0; i < dl.length; i++) {
    if (s <= dl[i]! || i === dl.length - 1) {
      const t = dl[i]! > 0 ? clamp(s / dl[i]!, 0, 1) : 0;
      return [lerp(pts[i]![0], pts[i + 1]![0], t), lerp(pts[i]![1], pts[i + 1]![1], t)];
    }
    s -= dl[i]!;
  }
  return pts[pts.length - 1]!;
}

/** Podpis SVG bez przechwytywania kliknięć. */
export function Napis({
  x,
  y,
  children,
  anchor = "start",
  color = C.muted,
  size = FS.small,
  weight = 500,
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
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}
