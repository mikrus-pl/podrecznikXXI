import { SvgStage, useSceneValue } from "../kit";
import { pomiar } from "./pomiar-predkosci";

const mono = "var(--font-mono)";
const turkus = "#54e3ff";
const limonka = "#c6ff3d";
const zolty = "#ffcc66";
const opis = "#c4cee9";

export default function CyfryZnaczace() {
  const zmiana = useSceneValue("zmiana", 0.2);
  const cyfry = useSceneValue("cyfry", 2);
  const dokladniej = useSceneValue("dokladniej", false);
  const wozek = useSceneValue("wozek", false);
  const p = pomiar(wozek, dokladniej, zmiana, cyfry);
  const trafione = cyfry === p.cel;
  const kolor = trafione ? limonka : zolty;
  const komunikat = trafione ? "Zgodnie z dokładnością danych" : cyfry < p.cel ? "Tracisz część informacji" : "Zbyt wiele cyfr w wyniku";
  const kat = zmiana * 360;
  const granica = 243 + 24 * cyfry;
  return (
    <SvgStage viewBox="0 0 560 478" fill="#f5f8ff" textAnchor="middle" role="img"
      aria-label={`${p.droga} m podzielone przez ${p.czas} s daje ${p.iloraz} m/s. Po zmianie czasu na ${p.czasProby} s wychodzi ${p.ilorazProby} m/s. Pierwszy pomiar po zaokrągleniu: ${p.wynik} m/s. ${komunikat}.`}>
      <g transform="translate(119 131)">
        <path d="M-12 -98 h24 M0 -98 v12 M65 -65 l10 -10" stroke="#8896b7" strokeWidth="9" strokeLinecap="round" />
        <circle r="86" fill="#111932" stroke="#8795b8" strokeWidth="3"/>
        {Array.from({ length: 100 }, (_, i) =>
          <path key={i} d={i % 5 ? "M0 -78v5" : "M0 -78v12"} transform={`rotate(${i * 3.6})`}
            stroke={i === 0 ? turkus : "#9faecb"} strokeWidth={i % 5 ? 1.6 : 3}/>)}
        <path d="M0 -63 V0" stroke={turkus} strokeWidth="3" strokeDasharray="4 4"/>
        <g transform={`rotate(${kat})`}>
          <path d="M0 11 V-60" stroke={zolty} strokeWidth="5" strokeLinecap="round" />
          <circle r="7" fill={zolty} />
        </g>
        <text y="45" fontSize="23" fill={zolty} fontWeight="700">{zmiana > 0 && "+"}{zmiana.toFixed(1).replace(".", ",")} s</text>
      </g>
      {[
        { y: 53, czas: p.czas, wynik: p.iloraz, barwa: turkus },
        { y: 166, czas: p.czasProby, wynik: p.ilorazProby, barwa: zolty },
      ].map(({ y, czas, wynik, barwa }) => (
        <g key={y} transform={`translate(373 ${y})`}>
          <text fontSize="23" fill={barwa}>{p.droga} m ÷ {czas} s</text>
          <text y="42" fontFamily={mono} fontSize="32" fontWeight="650">
            {[...wynik].map((c, i) => <tspan key={i} fill={c !== p.iloraz[i] ? zolty : "#f6f8ff"}>{c}</tspan>)}
          </text>
          <text y="69" fontSize="22" fill={opis}>m/s</text>
        </g>
      ))}
      <path d="M34 255 H526" stroke="#414b6b" />
      <text x="280" y="292" fill={turkus} fontSize="24" fontWeight="600">Zaokrąglij pierwszy wynik</text>
      <g transform="translate(-60 0)">
        {[...p.iloraz].map((c, i) => (
          <text key={i} x={231 + 24 * i} y="349" fontFamily={mono} fontSize="37" fontWeight="650"
            fill={i <= cyfry ? "#f5f8ff" : i === cyfry + 1 ? zolty : "#8898bb"}>{c}</text>
        ))}
        <path d={`M${granica} 312 v47`} stroke={turkus} strokeWidth="2.5" />
      </g>
      <text x="280" y="407" fontSize="39" fill={kolor} fontWeight="730">{p.wynik} m/s</text>
      <text x="280" y="447" fontSize="23" fill={kolor}>{komunikat}</text>
    </SvgStage>
  );
}
