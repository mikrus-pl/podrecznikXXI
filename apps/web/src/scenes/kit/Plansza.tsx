import { Fragment, type ReactNode } from "react";
import { Material } from "./Material";
import { SvgStage } from "./Svg";
import { useScene } from "./context";

export const bialy = "#f2f1f8",
  szary = "#b5b4ce",
  tlo = "#111328",
  linie = "#41445d",
  zielen = "#c8f257",
  blekit = "#71d5ed",
  roz = "#ff8bab",
  zloto = "#ffd06a",
  fiolet = "#b6a7ff",
  mieta = "#63e3b2";

// Wszystkie współrzędne w układzie 520 × 384. Podpisy nie zmieniają położenia między krokami.
export function plansza(tytul: string, wynik: string, rysunek: ReactNode, opis?: string) {
  return (
    <SvgStage
      viewBox="0 0 520 384"
      fontFamily="Inter Variable, Inter, system-ui, sans-serif"
      textAnchor="middle"
      fill={bialy}
      role="img"
      aria-label={[tytul, opis?.replace(/\.$/, ""), wynik].filter(Boolean).join(". ")}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {tekst(260, 39, tytul, bialy, 25, 650)}
      {rysunek}
      {linia(28, 319, 492, 319, linie, 1.5)}
      {tekst(260, 359, wynik, zielen, 23, 620)}
    </SvgStage>
  );
}

export function model(
  min: number,
  max: number,
  rysuj: (wartosc: number, warunki: Readonly<Record<string, unknown>>) => ReactNode,
  krok = 1,
) {
  return function Doswiadczenie() {
    const { state } = useScene();
    const { wartosc } = state;
    if (typeof wartosc !== "number" || !Number.isFinite(wartosc) || wartosc < min || wartosc > max)
      throw new Error(`Oczekiwano liczby od ${min} do ${max}.`);
    const indeks = (wartosc - min) / krok;
    if (Math.abs(indeks - Math.round(indeks)) > 1e-8)
      throw new Error(`Wartość ${wartosc} nie odpowiada krokowi ${krok}.`);
    return rysuj(wartosc, state);
  };
}
export function szereg(n: number, rysuj: (indeks: number) => ReactNode) {
  return Array.from({ length: n }, (_, i) => <Fragment key={i}>{rysuj(i)}</Fragment>);
}
export function tekst(x: number, y: number, t: string | number, c = bialy, rozmiar = 22, waga = 520) {
  return (
    <text x={x} y={y} fill={c} fontSize={rozmiar} fontWeight={waga}>
      {t}
    </text>
  );
}
export function kolo(x: number, y: number, r: number, c: string, obrys = "none", grubosc = 2) {
  return <circle cx={x} cy={y} r={r} fill={c} stroke={obrys} strokeWidth={grubosc} />;
}
export function linia(x: number, y: number, x2: number, y2: number, c: string, g = 3, kreski?: string) {
  return (
    <line x1={x} x2={x2} y1={y} y2={y2} stroke={c} strokeWidth={g} strokeLinecap="round" strokeDasharray={kreski} />
  );
}
export function krzywa(d: string, c: string, g = 3, wypelnienie = "none") {
  return <path d={d} stroke={c} strokeWidth={g} strokeLinecap="round" strokeLinejoin="round" fill={wypelnienie} />;
}
export function strzalka(x: number, y: number, x2: number, y2: number, c = zielen, g = 4) {
  const kat = Math.atan2(y2 - y, x2 - x);
  return (
    <g transform={`translate(${x} ${y}) rotate(${(kat * 180) / Math.PI})`}>
      {linia(0, 0, Math.hypot(x2 - x, y2 - y) - 9, 0, c, g)}
      <path transform={`translate(${Math.hypot(x2 - x, y2 - y)} 0)`} d="M0 0L-15 -8V8Z" fill={c} />
    </g>
  );
}
export function prostokat(x: number, y: number, w: number, h: number, c: string, r = 8, obrys = "none") {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={c} stroke={obrys} strokeWidth="2" />;
}
export function wezel(x: number, y: number, nazwa: string, c: string, r = 25) {
  return (
    <>
      {kolo(x, y, r, tlo, c, 3)}
      {tekst(x, y + 7, nazwa, c, 21, 650)}
    </>
  );
}
export function etykieta(x: number, y: number, w: number, nazwa: string, c: string) {
  return (
    <>
      {prostokat(x - w / 2, y - 22, w, 44, tlo, 12, c)}
      {tekst(x, y + 7, nazwa, c, 21, 600)}
    </>
  );
}
export function liczba(n: number) {
  return n.toLocaleString("pl-PL", { maximumFractionDigits: 3 });
}
export function pas(y: number, nazwa: string, udzial: number, c: string, opis: string) {
  return (
    <>
      {tekst(128, y, nazwa, c)}
      {tekst(398, y, opis, bialy, 22, 650)}
      {prostokat(35, y + 14, 450, 20, linie, 7)}
      {prostokat(35, y + 14, 450 * udzial, 20, c, 7)}
    </>
  );
}
export function blona(y: number, x = 30, liczbaPar = 23) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {prostokat(0, -15, 20 * liczbaPar, 30, "#192c43", 6)}
      <Material rodzaj="kula" barwy={["#d2f9fc", blekit, "#2786a8"]}>
        {(glowka) =>
          szereg(liczbaPar, (i) => (
            <g transform={`translate(${10 + i * 20} 0)`}>
              <path
                d="M-4 -9L-4 -5L-6 -2M4 -9V-2M-4 9V2M4 9L4 6L6 2"
                stroke="#70b6cc"
                strokeWidth="2.7"
                strokeLinecap="round"
                fill="none"
              />
              {kolo(0, -15, 7.5, glowka)}
              {kolo(0, 15, 7.5, glowka)}
            </g>
          ))
        }
      </Material>
    </g>
  );
}
