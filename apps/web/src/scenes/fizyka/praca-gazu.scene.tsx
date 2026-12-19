import type { PointerEvent } from "react";
import { useScene } from "../kit/context";
import { svgPoint, clamp } from "./svg-wspolne";
import { F, fmt, krzywa, Pomiar, Punkt, useLiczba, wykres } from "./rozszerzenie/pomiar";
import { przemiana } from "./rozszerzenie/mechanika";

const { x, y, siatka, slad } = wykres(5, 400);

export default function PracaGazu() {
  const V = useLiczba("objetosc"), n = useLiczba("rodzaj") / 3;
  const { p, pracaGazu, deltaU, cieplo } = przemiana(V, n);
  const linia = (a: number, b: number) =>
    krzywa(t => x(a + (b - a) * t), t => y(przemiana(a + (b - a) * t, n).p));
  const poczatek = n === 0 ? 0 : 2 * 0.5 ** (1 / n);
  const dzule = (e: number) => `${fmt(Math.abs(e) < 0.05 ? 0 : e)} J`;
  const { setValue } = useScene();
  function przesun(e: PointerEvent<SVGGElement>) {
    const point = svgPoint(e.currentTarget.ownerSVGElement, e.clientX, e.clientY);
    if (point) setValue("objetosc", clamp(Math.round(10 * (point.x - x(0)) / (x(1) - x(0))) / 10, 1.5, 5));
  }
  return (
    <Pomiar opis="Praca gazu jako pole pod wykresem ciśnienia" wzor={`W = ${dzule(-pracaGazu)}`} wynik={`Wg = ${dzule(pracaGazu)}`}
      lewy={`ΔU = ${dzule(deltaU)}`} prawy={`Q = ${dzule(cieplo)}`}>
      <g style={{ touchAction: "pan-y", cursor: "ew-resize" }}
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); przesun(e); }}
        onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) przesun(e); }}>
        <rect x={62} y={63} width={446} height={65} fill="transparent"/>
        <rect x={76} y={75} width={x(V) - 76} height={40} fill={F.cold} fillOpacity={.16}/>
        <path d="M502 75H76V115H502" stroke={F.metal} strokeWidth={3} fill="none"/>
        <path d={`M${x(2)} 68V122`} stroke={F.text} strokeDasharray="4 4" strokeWidth={2}/>
        <rect x={x(V) - 10} y={74} width={20} height={42} fill={F.accent} rx={4}/>
        <path d={`M${x(V) - 3} 86v18m6 -18v18`} stroke={F.ink} strokeWidth={2}/>
        <text x={88} y={102} textAnchor="start" fontSize={20}>{fmt(V)} dm³</text>
      </g>
      <g transform="translate(0 68) scale(1 .82)">
      {siatka("V [dm³]", "p [kPa]", [0, 1, 2, 3, 4, 5], [0, 100, 200, 300, 400])}
      <path d={`${linia(2, V)}V314H${x(2)}Z`} fill={pracaGazu < 0 ? F.hot : F.accent} opacity={.22}/>
      <path d={linia(poczatek, 5)} fill="none" stroke={F.muted} strokeWidth={2.5} strokeDasharray="7 6"/>
      <path d={linia(2, V)} fill="none" stroke={F.accent} strokeWidth={5}/>
      <Punkt x={x(2)} y={y(200)} kolor={F.text}/>
      {slad(V, p)}
      </g>
    </Pomiar>
  );
}
