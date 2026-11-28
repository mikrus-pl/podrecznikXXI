/**
 * Wspólne drobiazgi scen zespołu H5a (plik pomocniczy – bez `.scene`, więc nie jest sceną; BEZ three.js):
 * `fizyka/wykres-z-punktow` i `fizyka/trojkat-przyrostow`.
 *
 * - stan lokalny zerowany przy zmianie kroku przewodnika (`useStepLocal`),
 * - przycisk w scenie (`SvgButton`, min. 40 px wysokości) i podpis w ramce (`Pill`),
 * - symbol wielkości z indeksem dolnym (`Sym`: T_A → T z małym „A”),
 * - odczyt liczb i przełączników ze stanu (`num`, `bool`),
 * - liczby po polsku bez zbędnych zer (`pl`) i zapis tempa z co najmniej jedną cyfrą po przecinku (`plRate`).
 *
 * Kolory (te same w obu scenach i zgodne ze sceną 3D `fizyka/stygniecie`):
 *   F.cold  – pierwsza seria pomiarów (kubek A / otwarty, sprężyna, rower),
 *   F.plus  – druga seria (kubek B / przykryty) – jak różowy kubek B w scenie 3D,
 *   F.accent – to, na co teraz patrzymy (wybrany wiersz i punkt, linia trendu, tempo),
 *   F.light – zmiana czasu Δt (oś pozioma), F.violet – zmiana wartości (oś pionowa),
 *   F.hot   – pułapka (zepsuta skala).
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useScene } from "../kit";
import { F, FONT } from "./svg-wspolne";

export const num = (v: unknown, d: number) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : d;
};
export const bool = (v: unknown) => v === true || v === "true" || v === 1 || v === "1";

/** Liczba po polsku: przecinek dziesiętny, prawdziwy minus, bez zbędnych zer. */
export function pl(v: number, maxDigits = 2): string {
  if (!Number.isFinite(v)) return "—";
  const r = Math.round(v * 10 ** maxDigits) / 10 ** maxDigits;
  let s = Math.abs(r).toFixed(maxDigits);
  if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
  s = s.replace(".", ",");
  return (r < 0 && s !== "0" ? "−" : "") + s;
}

/** Tempo zmiany: zawsze co najmniej jedna cyfra po przecinku (2,0; 1,25). */
export function plRate(v: number): string {
  const s = pl(v, 2);
  return s.includes(",") ? s : `${s},0`;
}

/** Stan lokalny, który wraca do `initial`, gdy zmienia się krok przewodnika albo `key`. */
export function useStepLocal<T>(initial: T, key: string): [T, (v: T) => void] {
  const scene = useScene();
  const [v, setV] = useState(initial);
  const sig = `${scene.step}|${key}`;
  const last = useRef(sig);
  useEffect(() => {
    if (last.current !== sig) {
      last.current = sig;
      setV(initial);
    }
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return [v, setV];
}

/** Szerokość napisu (przybliżona – Inter). */
export const textW = (s: string, size: number) => s.length * size * 0.56;

/** Podpis w zaokrąglonej ramce (czytelny na każdym tle). */
export function Pill({
  x,
  y,
  text,
  color = F.text,
  size = 14,
  anchor = "middle",
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  const w = textW(text, size) + size * 0.9;
  const h = size * 1.6;
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  return (
    <g pointerEvents="none">
      <rect x={x0} y={y - h / 2} width={w} height={h} rx={h / 2} fill="rgba(13,12,24,0.92)" stroke={color} strokeOpacity={0.6} strokeWidth={1.2} />
      <text x={x0 + w / 2} y={y} dy="0.36em" textAnchor="middle" fontSize={size} fontWeight={700} fill={color} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
}

/** Przycisk w scenie (role="button", wysokość 40). */
export function SvgButton({
  x,
  y,
  w,
  label,
  onPress,
  color = F.accent,
  size = 14,
  disabled = false,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  onPress: () => void;
  color?: string;
  size?: number;
  disabled?: boolean;
}) {
  return (
    <g
      role="button"
      aria-label={label}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : 0}
      style={{ cursor: disabled ? "default" : "pointer" }}
      opacity={disabled ? 0.4 : 1}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onPress();
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onPress();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={40} rx={20} fill={color} fillOpacity={0.13} stroke={color} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 20} dy="0.36em" textAnchor="middle" fontSize={size} fontWeight={600} fill={color} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/** Symbol z indeksem dolnym do użycia wewnątrz <text>: „T_A” → T z małym A. */
export function Sym({ s }: { s: string }): ReactNode {
  const i = s.indexOf("_");
  if (i < 0) return <>{s}</>;
  const base = s.slice(0, i);
  const rest = s.slice(i + 1);
  const m = /^(\S+)(.*)$/.exec(rest);
  const sub = m ? m[1]! : rest;
  const tail = m ? m[2]! : "";
  return (
    <>
      {base}
      <tspan baselineShift="sub" fontSize="72%">
        {sub}
      </tspan>
      {tail}
    </>
  );
}

/** Krzyżyk pomiarowy „×”. */
export function Cross({ x, y, r = 6, color, width = 2.4 }: { x: number; y: number; r?: number; color: string; width?: number }) {
  return (
    <path d={`M${x - r},${y - r} L${x + r},${y + r} M${x - r},${y + r} L${x + r},${y - r}`} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" />
  );
}
