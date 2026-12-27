import { useId } from "react";
import { SvgStage } from "../kit/Svg";
import { useScene } from "../kit/context";
import { B, FONT } from "./svg-wspolne";
import { aktyna, miozyna, sarkomer } from "./sarkomer";

const skala = 162;
const gruby = miozyna * skala / 2;
const cienki = aktyna * skala;
const um = (n: number) => n.toFixed(2).replace(".", ",") + " µm";

function Aktyna({ id }: { id: string }) {
  // Dwie nici z przesunięciem o pół obrotu. Liczba i pozycje podjednostek są stałe względem Z.
  return <g>
    {[-1, 1].map(nic => Array.from({ length: 19 }, (_, j) => (
      <circle key={j} cx={5 + j * (cienki - 10) / 18} cy={nic * 3.6 * Math.cos(j * Math.PI / 5)}
        r={4.9} fill={`url(#${id})`} stroke="#14334b" strokeWidth=".6" opacity={nic === 1 ? 1 : .68} />
    )))}
  </g>;
}

function Miozyna({ id }: { id: string }) {
  return <g>
    <rect x={-gruby} y={-7} width={2 * gruby} height="14" rx="7" fill={`url(#${id})`} />
    {[-1, 1].map(strona => (
      <g key={strona} transform={`scale(${strona} 1)`}>
        {Array.from({ length: 7 }, (_, j) => (
          <g key={j} transform={`translate(${22 + j * 15} 0)`}>
            {[-1, 1].map(zwrot => (
              <g key={zwrot} transform={`scale(1 ${zwrot})`}>
                <path d="M0 4 Q10 9 6 16" stroke={B.pink} strokeWidth="3" fill="none" />
                <ellipse cx="4" cy="17" rx="6" ry="3.7" fill="#ff9bb5" transform="rotate(-25 4 17)" />
              </g>
            ))}
          </g>
        ))}
      </g>
    ))}
  </g>;
}

export default function SlizgFilamentow() {
  const { state: { skurcz, pomiar } } = useScene();
  const id = useId();
  if (typeof skurcz !== "number" || typeof pomiar !== "boolean") throw new Error("Brak ustawień sarkomeru.");
  const { dlugosc, i, h, nakladanie } = sarkomer(skurcz);
  const pol = dlugosc * skala / 2;
  const pomiary = [
    { nazwa: "Prążek A", wartosc: miozyna, kolor: B.pink, start: miozyna },
    { nazwa: "Prążek I", wartosc: i, kolor: B.cyan, start: sarkomer(0).i },
    { nazwa: "Strefa H", wartosc: h, kolor: B.sun, start: sarkomer(0).h },
  ];
  const opis = `Odległość między liniami Z wynosi ${um(dlugosc)}. ` +
    (pomiar ? pomiary.map(p => p.nazwa + " " + um(p.wartosc)).join(". ")
      : `Aktyna i miozyna zachodzą na siebie na długości ${um(nakladanie)} z każdej strony.`);

  return (
    <SvgStage viewBox="0 0 540 472" role="img" aria-label={opis} fill={B.text}
      fontFamily={FONT} textAnchor="middle" fontSize="22" style={{ fontVariantNumeric: "tabular-nums" }}>
      <defs>
        <radialGradient id={id + "a"} cx="33%" cy="20%" r="80%">
          <stop stopColor="#e2fcff"/><stop offset=".46" stopColor={B.cyan}/><stop offset="1" stopColor="#1c719e"/>
        </radialGradient>
        <linearGradient id={id + "m"} x2="0%" y2="100%">
          <stop stopColor="#fa9fbd"/><stop offset=".5" stopColor="#db4f88"/><stop offset="1" stopColor="#7f245e"/>
        </linearGradient>
      </defs>
      <text x="270" y="37" fontSize="26" fontWeight="650">Z – Z <tspan fill={B.accent}>{um(dlugosc)}</tspan></text>
      <g transform="translate(270 0)">
        <path d={`M${-pol} 66V51H${pol}V66`} fill="none" stroke={B.accent} strokeWidth="2"/>
        <rect x={-pol} y="93" width={2 * pol} height="169" fill={B.cyan} opacity=".08"/>
        <rect x={-gruby} y="93" width={2 * gruby} height="169" fill={B.pink} opacity=".12"/>
        <rect x={-h * skala / 2} y="93" width={h * skala} height="169" fill={B.sun} opacity={pomiar ? .21 : .05}/>
        <path d="M0 93V262" stroke={B.dim} strokeDasharray="4 4" strokeWidth="2"/>
        {pomiar ? <>
          <path d={`M${-h * skala / 2} 93H${h * skala / 2}`} stroke={B.sun} strokeWidth="4"/>
          <text y="83" fill={B.sun}>{h === 0 ? "H = 0" : "H"}</text>
        </> : <text y="83" fill={B.muted}>M</text>}
        {[-1, 1].map(strona => (
          <g key={strona}>
            <text x={strona * pol} y="83" fill={B.accent} fontWeight="700">Z</text>
            <g transform={`translate(${strona * pol} 0) scale(${-strona} 1)`}>
              <path d="M0 92V262" stroke={B.accent} strokeWidth="7" strokeLinecap="round"/>
              {[114, 178, 242].map(y => <g key={y} transform={`translate(0 ${y})`}><Aktyna id={id+"a"}/></g>)}
              {!pomiar && <path d="M12 281H70m-11 -9 11 9 -11 9" stroke={B.cyan} strokeWidth="3" fill="none"/>}
            </g>
            {pomiar && <>
              <path d={`M${strona * pol} 268H${strona * gruby}`} stroke={B.cyan} strokeWidth="4"/>
              <text x={strona * (pol + gruby) / 2} y="295" fill={B.cyan} fontSize="20">½ I</text>
            </>}
          </g>
        ))}
        {[146, 210].map(y => <g transform={`translate(0 ${y})`} key={y}><Miozyna id={id+"m"}/></g>)}
        {pomiar && <>
          <path d={`M${-gruby} 268H${gruby}`} stroke={B.pink} strokeWidth="4"/>
          <text y="295" fill={B.pink}>A</text>
        </>}
      </g>
      <path d="M25 309H515" stroke={B.line} strokeWidth="2"/>
      {pomiar ? pomiary.map(({ nazwa, wartosc, kolor, start }, j) => (
        <g key={nazwa} transform={`translate(0 ${342 + 46 * j})`}>
          <text x="20" y="8" textAnchor="start">{nazwa}</text>
          <rect x="144" y="-8" width={start * skala} height="16" rx="5" fill={B.panel} stroke={B.dim} strokeDasharray="4 3"/>
          <rect x="144" y="-8" width={wartosc * skala} height="16" rx="5" fill={kolor}/>
          <text x="520" y="8" textAnchor="end" fill={kolor}>{um(wartosc)}</text>
        </g>
      )) : <>
        <g transform="translate(26 344)"><Aktyna id={id+"a"}/></g>
        <g transform="translate(365 344)"><Miozyna id={id+"m"}/></g>
        <text x="107" y="397" fill={B.cyan}>aktyna · 1 µm</text>
        <text x="365" y="397" fill={B.pink}>miozyna · 1,6 µm</text>
        <text x="270" y="446">Wspólny odcinek z każdej strony <tspan fill={B.accent}>{um(nakladanie)}</tspan></text>
      </>}
    </SvgStage>
  );
}
