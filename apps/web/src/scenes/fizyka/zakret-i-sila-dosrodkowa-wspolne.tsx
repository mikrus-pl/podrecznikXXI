/**
 * Wspólne kawałki scen SVG mechaniki liceum (zakręt i siła dośrodkowa, autobus – układ nieinercjalny,
 * zderzenia i odrzut rakiety, prawa Keplera / winda) – BEZ three.js. zespół: F2
 *
 *  - `Wektor` – strzałka z podpisem przy grocie,
 *  - `Wybor` – widoczny przełącznik wariantu wprost na rysunku (przyciski 40 px),
 *  - `Pasek` – poziomy słupek wartości z podpisem (bilans sił, pędu, energii),
 *  - `zIndeksem`, `Napisy` – napisy z indeksem dolnym zapisanym jako `F_d` albo `F_{od}`.
 */
import type { ReactNode } from "react";
import { F, FONT } from "./svg-wspolne";
import { Strzalka, type Pt } from "./dzialo-newtona-wspolne";

export function Wektor({
  from,
  to,
  color,
  label,
  width = 3.5,
  size = 15,
  dx = 0,
  dy = 0,
  opacity = 1,
}: {
  from: Pt;
  to: Pt;
  color: string;
  label?: string;
  width?: number;
  size?: number;
  dx?: number;
  dy?: number;
  opacity?: number;
}) {
  const len = Math.hypot(to.x - from.x, to.y - from.y);
  if (len < 5) return null;
  const d = { x: (to.x - from.x) / len, y: (to.y - from.y) / len };
  const anchor = d.x > 0.4 ? "start" : d.x < -0.4 ? "end" : "middle";
  return (
    <g opacity={opacity}>
      <Strzalka from={from} to={to} color={color} width={width} />
      {label && (
        <text
          x={to.x + d.x * 9 + dx}
          y={to.y + d.y * 14 + 5 + dy}
          textAnchor={anchor}
          fontSize={size}
          fontWeight={700}
          fill={color}
          fontFamily={FONT}
          stroke={F.ink}
          strokeWidth={3}
          paintOrder="stroke"
        >
          {zIndeksem(label)}
        </text>
      )}
    </g>
  );
}

/** Napis z indeksami dolnymi: `F_d`, `v_1`, `F_{od}` → litera z obniżonym, mniejszym indeksem. */
export function zIndeksem(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /_\{([^}]*)\}|_([A-Za-z0-9])/g;
  let last = 0;
  let k = 0;
  let poIndeksie = false;
  let m: RegExpExecArray | null;
  const zwykly = (t: string) => {
    if (!t) return;
    out.push(poIndeksie ? <tspan key={k++} dy="-0.216em">{t}</tspan> : t);
    poIndeksie = false;
  };
  while ((m = re.exec(s))) {
    zwykly(s.slice(last, m.index));
    // dwa indeksy pod rząd: drugi zostaje na tej samej wysokości
    out.push(
      <tspan key={k++} dy={poIndeksie ? 0 : "0.3em"} fontSize="0.72em">
        {m[1] ?? m[2]}
      </tspan>,
    );
    poIndeksie = true;
    last = m.index + m[0].length;
  }
  zwykly(s.slice(last));
  return out;
}

export interface Napis {
  t: string;
  c?: string;
  b?: boolean;
}

/** Kilka linii tekstu (z indeksami dolnymi). */
export function Napisy({ x, y, lines, anchor = "start", size = 15.5, gap }: { x: number; y: number; lines: Napis[]; anchor?: "start" | "end" | "middle"; size?: number; gap?: number }) {
  const g = gap ?? Math.round(size * 1.42);
  return (
    <>
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + i * g} textAnchor={anchor} fontSize={size} fontWeight={l.b ? 700 : 500} fill={l.c ?? F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {zIndeksem(l.t)}
        </text>
      ))}
    </>
  );
}

/** Przełącznik wariantu na rysunku: kilka przycisków obok siebie, wybrany wypełniony. */
export function Wybor<T extends string>({
  x,
  y,
  w,
  options,
  value,
  on,
  label,
}: {
  x: number;
  y: number;
  w: number;
  options: { v: T; label: string }[];
  value: T;
  on: (v: T) => void;
  label: string;
}) {
  const bw = w / options.length;
  return (
    <g role="group" aria-label={label}>
      <rect x={x} y={y} width={w} height={40} rx={20} fill="rgba(255,255,255,0.05)" stroke={F.line} strokeWidth={1.2} />
      {options.map((o, i) => {
        const sel = o.v === value;
        return (
          <g
            key={o.v}
            role="button"
            aria-label={o.label}
            aria-pressed={sel}
            tabIndex={0}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              if (!sel) on(o.v);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (!sel) on(o.v);
              }
            }}
          >
            <rect x={x + i * bw + 3} y={y + 3} width={bw - 6} height={34} rx={17} fill={sel ? F.accent : "transparent"} />
            <text x={x + i * bw + bw / 2} y={y + 25} textAnchor="middle" fontSize={14.5} fontWeight={600} fill={sel ? F.ink : F.text} fontFamily={FONT}>
              {o.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/**
 * Poziomy słupek: wartość `v` w skali `max` (pełna szerokość `w`). Ujemna wartość rośnie w lewo od osi zera
 * (gdy `signed`). Podpis nad słupkiem z lewej, liczba z prawej.
 */
export function Pasek({
  x,
  y,
  w,
  v,
  max,
  color,
  label,
  value,
  signed = false,
  h = 12,
}: {
  x: number;
  y: number;
  w: number;
  v: number;
  max: number;
  color: string;
  label: string;
  value: string;
  signed?: boolean;
  h?: number;
}) {
  const f = Math.max(-1, Math.min(1, max > 0 ? v / max : 0));
  const x0 = signed ? x + w / 2 : x;
  const len = signed ? (f * w) / 2 : Math.max(0, f) * w;
  return (
    <g>
      <text x={x} y={y - 6} fontSize={14} fontWeight={500} fill={F.muted} fontFamily={FONT}>
        {label}
      </text>
      <text x={x + w} y={y - 6} textAnchor="end" fontSize={14.5} fontWeight={700} fill={color} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        {value}
      </text>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="rgba(255,255,255,0.07)" />
      {Math.abs(len) > 0.5 && <rect x={Math.min(x0, x0 + len)} y={y} width={Math.abs(len)} height={h} rx={Math.min(h / 2, Math.abs(len) / 2)} fill={color} />}
      {signed && <line x1={x0} y1={y - 3} x2={x0} y2={y + h + 3} stroke={F.text} strokeWidth={1.5} />}
    </g>
  );
}
