import { useId } from "react";
import { SvgStage, useSceneValue } from "../kit";

const zasady = [
  { nazwa: "amoniak", kb: 1.8e-5, lewo: "H", prawo: "H" },
  { nazwa: "metyloamina", kb: 4.4e-4, lewo: "H₃C", prawo: "H" },
  { nazwa: "dimetyloamina", kb: 5.4e-4, lewo: "H₃C", prawo: "CH₃" },
  { nazwa: "anilina", kb: 4.3e-10, lewo: "C₆H₅", prawo: "H" },
];
const potega = (n: number) => "10⁻" + String(-n).split("").map(d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]).join("");
const skala = (log: number) => 64 + (log + 10) * 60;

export default function ZasadowoscAmin() {
  const uid = useId();
  const i = useSceneValue("zasada", 3);
  const proton = useSceneValue("proton", false);
  const { nazwa, lewo, prawo, kb } = zasady[i]!;
  const wykladnik = Math.floor(Math.log10(kb));
  const zapis = `${(kb / 10 ** wykladnik).toFixed(1).replace(".", ",")} · ${potega(wykladnik)}`;
  const pierscien = i === 3;
  const x = pierscien ? 346 : 280;
  const opis = proton ? "Para elektronów tworzy wiązanie z H⁺"
    : pierscien ? "Wolna para sprzężona z pierścieniem" : "Wolna para przy azocie";
  const para = "#c6ff3d";
  return (
    <SvgStage viewBox="0 0 548 478" textAnchor="middle" fill="#f6f8ff" role="img"
      aria-label={`${nazwa}, ${opis}. Stała zasadowości w wodzie w 25°C wynosi ${zapis}.`}>
      <defs>
        <radialGradient id={uid}>
          <stop stopColor={para} stopOpacity=".45"/><stop offset="1" stopColor={para} stopOpacity="0"/>
        </radialGradient>
      </defs>
      <g transform={`translate(${x} 141)`} fontSize="33" fontWeight="630" strokeWidth="4">
        {pierscien ? (
          <g transform="translate(-162 0)">
            <path d="M-74 0 -37 -64 H37 L74 0 37 64 H-37 Z" stroke="#bec9e4" fill="none"/>
            <circle r="40" stroke="#bec9e4" fill="none"/>
            {!proton && <ellipse cx="73" cy="-26" rx="165" ry="103" transform="rotate(-20 73 -26)" fill={`url(#${uid})`} />}
          </g>
        ) : <text x="-118" y="11">{lewo}</text>}
        <path d={`M-88 0 H-27 M27 0 H${prawo === "H" ? 78 : 90} M0 24 V65`} stroke="#bec9e4" />
        <text x={prawo === "H" ? 98 : 127} y="11">{prawo}</text>
        <text y="103">H</text>
        <text y="14" fontSize="44" fill="#57e3ff">N</text>
        {proton ? <>
          <text y="-78" fill={para}>H</text>
          <path d="M0 -63 V-26" stroke={para} />
          <text x="26" y="-19" fill="#ffbc58" fontSize="30">+</text>
        </> : <>
          <ellipse cy="-45" rx="54" ry="62" fill={`url(#${uid})`}/>
          <circle cx="-9" cy="-45" r="5.6" fill={para} /><circle cx="9" cy="-45" r="5.6" fill={para} />
          {pierscien && <path d="M-26 -49 Q-98 -85 -149 -23" stroke={para} strokeWidth="3" strokeDasharray="5 6" fill="none" />}
        </>}
      </g>
      <text x="274" y="284" fill={para} fontWeight="600" fontSize="23">{opis}</text>
      <path d="M30 308 H518" stroke="#42445c" />
      <text x="274" y="344" fontWeight="640" fontSize="24">{nazwa} · K<tspan fontSize="17" dy="5">b</tspan>
        <tspan dy="-5" fill="#5ae9fd"> = {zapis}</tspan>
      </text>
      <path d="M64 383 H484 l-10 -7 m10 7 -10 7" stroke="#828aa9" strokeWidth="2" fill="none"/>
      {[-10,-9,-8,-7,-6,-5,-4,-3].map(n => <g key={n}>
        <path d={`M${skala(n)} 377 v12`} stroke="#b5bbd5" strokeWidth="2" />
        <text x={skala(n)} y="416" fontSize="21" fill="#dce1f7">{potega(n)}</text>
      </g>)}
      <circle cx={skala(Math.log10(kb))} cy={383} r="13" fill="#5ae9fd" opacity=".23" />
      <circle cx={skala(Math.log10(kb))} cy={383} r="7" fill="#5ae9fd" />
      <text x="274" y="453" fontSize="22" fill="#c6cee5">Woda, 25°C · mocniejsza zasada →</text>
    </SvgStage>
  );
}
