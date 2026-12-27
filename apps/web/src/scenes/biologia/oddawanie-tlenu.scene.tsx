import { useId } from "react";
import { SvgStage } from "../kit/Svg";
import { useScene } from "../kit/context";
import { B, FONT } from "./svg-wspolne";
import { bilansTlenu, p50, wysycenie } from "./hemoglobina";

const x = (p: number) => 68 + 4.25 * p;
const y = (procent: number) => 268 - 2.1 * procent;
function krzywa(polowa: number) {
  return Array.from({ length: 101 }, (_, p) => `${x(p)},${y(wysycenie(p, polowa))}`).join(" ");
}

const zwykla = krzywa(p50.zwykle);
const przesunieta = krzywa(p50.przesuniete);
const miejsca = Array.from({ length: 100 }, (_, i) => i);

export default function OddawanieTlenu() {
  const { state: { cisnienie, zakwaszenie, wykres } } = useScene();
  const id = useId();
  if (typeof cisnienie !== "number" || typeof zakwaszenie !== "boolean" || typeof wykres !== "boolean") throw new Error("Brak ustawień krzywej Hb.");
  const { wPlucach, pozostalo, oddane } = bilansTlenu(cisnienie, zakwaszenie);
  const wysokosc = y(wysycenie(cisnienie, zakwaszenie ? p50.przesuniete : p50.zwykle));
  const kolor = zakwaszenie ? B.sun : B.cyan;
  const opis = `Ciśnienie tlenu wynosi ${cisnienie} mmHg, pH jest ${zakwaszenie ? "niższe" : "zwykłe"}. ` +
    `Liczba zajętych miejsc na sto wynosiła w płucach ${wPlucach}, teraz wynosi ${pozostalo}. ` +
    `Liczba uwolnionych cząsteczek tlenu wynosi ${oddane}.`;
  return (
    <SvgStage viewBox="0 0 540 512" aria-label={opis} role="img" fontFamily={FONT} fill={B.text}
      fontSize="21" style={{fontVariantNumeric:"tabular-nums"}}>
      {wykres ? <>
        <defs>
          <linearGradient id={id} x2="0%" y2="100%">
            <stop stopColor={kolor} stopOpacity=".24"/><stop offset="1" stopColor={kolor} stopOpacity=".015"/>
          </linearGradient>
        </defs>
        <text x="26" y="35" fontWeight="600">Wysycenie Hb</text>
        <text x="510" y="37" textAnchor="end" fontSize="30" fill={kolor} fontWeight="700">{pozostalo}%</text>
        {[0, 25, 50, 75, 100].map(n => (
          <g key={n}>
            <path d={`M68 ${y(n)}H493`} stroke={B.line}/>
            <text x="56" y={y(n) + 7} textAnchor="end" fill={B.muted}>{n}</text>
          </g>
        ))}
        {[0, 20, 40, 60, 80, 100].map(p => (
          <g key={p}>
            <path d={`M${x(p)} 58V268`} stroke={B.line}/>
            <text x={x(p)} y="295" textAnchor="middle" fill={B.muted}>{p}</text>
          </g>
        ))}
        <polygon points={`68,268 ${zakwaszenie ? przesunieta : zwykla} 493,268`} fill={`url(#${id})`}/>
        <polyline points={zwykla} fill="none" stroke={B.cyan} strokeWidth={zakwaszenie ? 2.8 : 4}
          strokeDasharray={zakwaszenie ? "7 6" : undefined}/>
        {zakwaszenie && <polyline points={przesunieta} stroke={B.sun} strokeWidth="4" fill="none"/>}
        <path d={`M68 ${wysokosc}H${x(cisnienie)}V268`} fill="none" stroke={kolor} strokeDasharray="5 5" strokeWidth="2"/>
        <circle cx={x(cisnienie)} cy={wysokosc} r="15" fill={kolor} opacity=".2"/>
        <circle cx={x(cisnienie)} cy={wysokosc} r="7" fill={kolor} stroke="#0c1022" strokeWidth="2"/>
        <text x="310" y="35" textAnchor="middle" fill={kolor}>{zakwaszenie ? "niższe pH" : "zwykłe pH"}</text>
        <text x="270" y="326" textAnchor="middle">Ciśnienie tlenu [mmHg]</text>
        <path d="M24 344H516" stroke={B.line} strokeWidth="2"/>
      </> : <>
        <text x="270" y="40" fontWeight="650" fontSize="26" textAnchor="middle">100 miejsc na tlen</text>
        <text x="270" y="81" fontSize="22" textAnchor="middle" fill={kolor}>pO₂ = {cisnienie} mmHg · {zakwaszenie ? "niższe pH" : "zwykłe pH"}</text>
      </>}
      <g transform={wykres ? "translate(38 361)" : "translate(158 118) scale(1.78)"}>
        {miejsca.map(i => (
          <circle key={i} cx={(i % 10)*14} cy={Math.floor(i/10)*14} r="5.1"
            fill={i < pozostalo ? kolor : i < wPlucach ? B.pink : "none"}
            stroke={i < wPlucach ? "none" : B.dim} strokeWidth="1.5"/>
        ))}
      </g>
      <g fontSize="23" transform={wykres ? "translate(202 0)" : "translate(270 15)"} textAnchor={wykres ? "start" : "middle"}>
        <text y="382">W płucach <tspan fontWeight="650">{wPlucach} ze 100</tspan></text>
        <text y="429" fill={kolor}>Wciąż związane <tspan fontWeight="650">{pozostalo}</tspan></text>
        <text y="479" fill={B.pink} fontWeight="650">Oddane O₂ · {wPlucach} − {pozostalo} = {oddane}</text>
      </g>
    </SvgStage>
  );
}
