import type { ReactNode } from "react";
import { F, FONT, fmt } from "../svg-wspolne";

export function Plansza({ children, wysokosc = 260 }: { children: ReactNode; wysokosc?: number }) {
  return (
    <svg viewBox={`0 0 540 ${wysokosc}`} fontFamily={FONT} fill={F.text} fontSize={21}
      textAnchor="middle" aria-hidden="true" style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </svg>
  );
}

export function Wybor({ opcje, wybor, zmien }: { opcje: string[]; wybor: number; zmien: (n: number) => void }) {
  return (
    <div className="figure-buttons">
      {opcje.map((nazwa, i) => <button key={nazwa} type="button" aria-pressed={wybor === i}
        onClick={() => zmien(i)}>{nazwa}</button>)}
    </div>
  );
}

export function Suwak({ opis, min, max, krok, wartosc, zmien, jednostka, cyfry = 1 }: {
  opis: string; min: number; max: number; krok: number; wartosc: number; zmien: (n: number) => void;
  jednostka: string; cyfry?: number;
}) {
  return (
    <label className="figure-adjust">
      {opis}
      <input type="range" min={min} max={max} step={krok} value={wartosc} onChange={e => zmien(e.target.valueAsNumber)}/>
      <output>{fmt(wartosc, cyfry)} {jednostka}</output>
    </label>
  );
}
