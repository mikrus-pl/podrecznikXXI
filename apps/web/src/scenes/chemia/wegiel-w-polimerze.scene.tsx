import { SvgStage } from "../kit/Svg";
import { useScene } from "../kit/context";
import { C, FONT, Wiazanie, Wzor } from "./svg-wspolne";

interface OgniwoProps {
  propen: boolean;
  lancuch: boolean;
  wybrane: boolean;
}

function Ogniwo({ propen, lancuch, wybrane }: OgniwoProps) {
  const kolor = wybrane ? C.accent : C.metal;
  return (
    <g>
      {wybrane && <rect x="-74" y="-51" width="148" height={propen ? 189 : 102} rx="22"
        fill={C.accent} fillOpacity=".06" stroke={kolor} strokeDasharray="5 5" strokeWidth="2"/>}
      <Wiazanie x1={-35} y1={0} x2={35} y2={0} krotnosc={lancuch ? 1 : 2} width={4} color={kolor}/>
      {propen && <>
        <Wiazanie x1={35} y1={0} x2={35} y2={100} color={C.light} width={3}/>
        <rect x="3" y="73" width="64" height="51" rx="14" fill="#3b2e20" stroke={C.light} strokeWidth="2"/>
        <Wzor x={35} y={105} s="CH3" color={C.light} size={24} anchor="middle"/>
      </>}
      {[-35,35].map(x => (
        <g key={x}>
          <rect x={x-26} y="-27" width="52" height="54" rx="13" fill="#161827" stroke={kolor} strokeWidth="2"/>
          <Wzor x={x} y={7} s={propen && x > 0 ? "CH" : "CH2"} color={kolor} size={22} anchor="middle"/>
        </g>
      ))}
    </g>
  );
}

export default function WegielWPolimerze() {
  const { state: { monomer, etap } } = useScene();
  if ((monomer !== "eten" && monomer !== "propen") || (etap !== 1 && etap !== 2 && etap !== 3)) throw new Error("Nieprawidłowe ustawienia łańcucha.");
  const lancuch = etap === 3;
  const pojedynczy = etap === 1;
  const propen = monomer === "propen";
  const nazwa = lancuch ? (propen ? "polipropylen" : "polietylen") : monomer;
  const opis = lancuch
    ? "Każda para wnosi dwa atomy węgla do szkieletu."
    : "W każdej cząsteczce dwa atomy węgla łączy wiązanie podwójne.";
  const pozycje = pojedynczy ? [270] : [102, 270, 438];
  return (
    <SvgStage viewBox="0 0 540 430" fontFamily={FONT} textAnchor="middle" fill={C.text} fontSize="22"
      role="img" aria-label={`${nazwa}. Wyróżniona para w środku. ${opis} ${propen ? "Grupa CH₃ pozostaje z boku." : ""}`}>
      <text x="270" y="41" fontSize="28" fontWeight="650">{pojedynczy ? "Jedna cząsteczka" : lancuch ? "Fragment łańcucha" : "Trzy cząsteczki"} · {nazwa}</text>
      <g transform={`translate(0 ${propen ? (pojedynczy ? 122 : 153) : 188})`}>
        {lancuch && <>
          <path d="M12 0H67 M473 0H528" strokeWidth="3" stroke={C.metal} strokeDasharray="6 5"/>
          {[186,354].map(x => <Wiazanie key={x} x1={x-49} y1={0} x2={x+49} y2={0} width={5} color={C.cold}/>)}
        </>}
        {pozycje.map(x => (
          <g key={x} transform={`translate(${x} 0) scale(${pojedynczy ? (propen ? 1.23 : 1.75) : 1})`}>
            {x === 270 && !pojedynczy && <text y="-66" fill={C.accent} fontWeight="650">{lancuch ? "mer" : "monomer"}</text>}
            <Ogniwo wybrane={x === 270} propen={propen} lancuch={lancuch}/>
          </g>
        ))}
      </g>
      <path d="M22 310H518" stroke={C.line} strokeWidth="2"/>
      <text x="270" y="354" fontWeight="650" fontSize="25" fill={C.accent}>
        {pojedynczy ? "Dwa atomy C tworzą wiązanie C=C" : lancuch ? "3 pary → 6 atomów C w szkielecie" : "3 pary atomów C w wiązaniach C=C"}
      </text>
      <text x="270" y="400" fill={propen ? C.light : C.text}>
        {pojedynczy
          ? (propen ? "Trzeci atom C należy do grupy CH₃" : "Przy każdym węglu są dwa wodory")
          : (propen ? "Dodatkowe 3 atomy C w grupach CH₃" : "W sumie 6 atomów C i 12 atomów H")}
      </text>
    </SvgStage>
  );
}
