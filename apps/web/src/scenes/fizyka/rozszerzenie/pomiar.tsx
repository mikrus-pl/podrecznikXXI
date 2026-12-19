import type { ReactNode } from "react";
import { SvgStage } from "../../kit/Svg";
import { useScene } from "../../kit/context";
import { F, FONT, fmt } from "../svg-wspolne";

export { F, fmt };

/** Parametry pochodzą z kontrolek sceny. Brak powiązania to błąd konfiguracji lekcji. */
export function useLiczba(id: string) {
  const value = useScene().state[id];
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(`Nieprawidłowy parametr sceny: ${id}`);
  return value;
}

interface PomiarProps {
  opis: string;
  wzor: string;
  wynik: string;
  lewy: string;
  prawy: string;
  children: ReactNode;
}

/** Obszar na doświadczenie od y = 62 do y = 356. Wyniki dostępne również bez odczytywania wykresu. */
export function Pomiar({ opis, wzor, wynik, lewy, prawy, children }: PomiarProps) {
  return (
    <SvgStage viewBox="0 0 540 424" role="img" aria-label={[opis, wzor, wynik, lewy, prawy].join(". ")}
      fill={F.text} fontFamily={FONT} fontSize={22} textAnchor="middle" style={{ fontVariantNumeric: "tabular-nums" }}>
      <g fontSize={25} fontWeight={600}>
        <text x={22} y={39} textAnchor="start">{wzor}</text>
        <text x={518} y={39} textAnchor="end" fill={F.accent}>{wynik}</text>
      </g>
      <path d="M22 60H518 M22 363H518 M270 378V407" stroke={F.line} strokeWidth={2}/>
      {children}
      <g fontSize={23} fontWeight={550}>
        <text x={137} y={399} fill={F.cold}>{lewy}</text>
        <text x={403} y={399} fill={F.light}>{prawy}</text>
      </g>
    </SvgStage>
  );
}

export function Strzalka({ x, y, dx, dy, kolor }: { x: number; y: number; dx: number; dy: number; kolor: string }) {
  const length = Math.hypot(dx, dy);
  if (length < 0.01) return null;
  const tip = Math.min(14, length * 0.65);
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})`} fill={kolor}>
      <path d={`M0 0H${length - tip / 2}`} stroke={kolor} strokeWidth={4}/>
      <path d={`M${length} 0l-${tip} -${tip * 0.55}v${tip * 1.1}Z`}/>
    </g>
  );
}

export function Punkt({ x, y, kolor = F.accent }: {x: number; y: number; kolor?: string}) {
  return <g fill={kolor}>
    <circle cx={x} cy={y} r={16} opacity={0.16}/>
    <circle cx={x} cy={y} r={7} stroke={F.ink} strokeWidth={2}/>
  </g>;
}

export function krzywa(x: (t: number) => number, y: (t: number) => number, n = 100) {
  return Array.from({ length: n + 1 }, (_, i) =>
    `${i ? "L" : "M"}${x(i / n).toFixed(2)} ${y(i / n).toFixed(2)}`
  ).join("");
}

/** Współrzędne wykresu w jednostkach fizycznych, początek w lewym dolnym rogu. */
export function wykres(maxX: number, maxY: number, minX = 0, minY = 0) {
  const x = (v: number) => 76 + 416 * (v - minX) / (maxX - minX);
  const y = (v: number) => 314 - 202 * (v - minY) / (maxY - minY);
  return {
    x, y,
    siatka(poziom: string, pion: string, xs: number[], ys: number[]) {
      return (
        <g fontSize={20} fill={F.muted}>
          <text x={76} y={91} textAnchor="start">{pion}</text>
          <text x={498} y={91} textAnchor="end">{poziom} →</text>
          {xs.map(v => <g key={v}>
            <path d={`M${x(v)} 112V314`} stroke={F.line}/>
            <text x={x(v)} y={345}>{String(v).replace(".", ",")}</text>
          </g>)}
          {ys.map(v => <g key={v}>
            <path d={`M76 ${y(v)}H492`} stroke={F.line}/>
            <text x={62} y={y(v) + 7} textAnchor="end">{String(v).replace(".", ",")}</text>
          </g>)}
          <path d="M76 112V314H492" fill="none" stroke={F.dim} strokeWidth={2}/>
        </g>
      );
    },
    slad(a: number, b: number, kolor: string = F.accent) {
      return <g>
        <path d={`M76 ${y(b)}H${x(a)}V314`} fill="none" stroke={kolor} strokeWidth={2} strokeDasharray="5 5" />
        <Punkt x={x(a)} y={y(b)} kolor={kolor}/>
      </g>;
    },
  };
}
