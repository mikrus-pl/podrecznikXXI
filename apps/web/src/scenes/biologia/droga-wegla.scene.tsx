import { SvgStage } from "../kit/Svg";
import { useScene } from "../kit/context";
import { B, FONT } from "./svg-wspolne";

function Szparka({ otwarta }: { otwarta: boolean }) {
  return (
    <g transform="translate(145 99)">
      <path d="M-119 0H-73 M73 0H369" stroke="#255249" strokeWidth="31" strokeLinecap="round"/>
      <path d="M-119 -13H-73 M73 -13H369" stroke={B.mint} opacity=".6" strokeWidth="3" strokeLinecap="round"/>
      {[-1, 1].map(k => (
        <g key={k} transform={`scale(${k} 1)`}>
          <path d={otwarta ? "M78 -15Q93 2 76 16C58 32 19 29 20 4Q20 -33 78 -15Z" : "M78 -15Q93 2 76 16Q3 32 1 4Q-4 -28 78 -15Z"}
            fill="#28604b" stroke={B.mint} strokeWidth="2.5"/>
          {[38, 52, 67].map((x, i) => <ellipse key={x} cx={x} cy={i === 1 ? 11 : -2} rx="6" ry="4" fill="#9ad065"/>)}
        </g>
      ))}
    </g>
  );
}

function Komorka({ x, szerokosc, nazwa }: { x: number; szerokosc: number; nazwa: string }) {
  return (
    <g transform={`translate(${x} 153)`}>
      <rect width={szerokosc} height="239" rx="39" fill="#102c2e" stroke="#588f76" strokeWidth="5"/>
      <rect x="7" y="7" width={szerokosc - 14} height="225" rx="33" fill="none" stroke="#346658" strokeWidth="2"/>
      <text x={szerokosc / 2} y="216" fontWeight="550" fill={B.mint}>{nazwa}</text>
    </g>
  );
}

function Chloroplast({ pracuje }: { pracuje: boolean }) {
  return (
    <g transform="translate(392 268)" opacity={pracuje ? 1 : .45}>
      <ellipse rx="101" ry="70" fill="#24442e" stroke="#a2d575" strokeWidth="3"/>
      <ellipse rx="94" ry="63" stroke="#689f4a" strokeWidth="1.5" fill="none"/>
      {[-41,0,41].map(x => (
        <g key={x} transform={`translate(${x} 24)`}>
          {[0, 6, 12].map(y => <rect x="-15" key={y} y={y} width="30" height="5" rx="2.5" fill="#88bf55"/>)}
        </g>
      ))}
      <text y="-15" fontWeight="650">cykl</text>
      <text y="10" fontWeight="650">Calvina</text>
    </g>
  );
}

function Strumien({ d, x, y, obrot }: { d: string; x: number; y: number; obrot: number }) {
  return <>
    <path d={d} fill="none" stroke={B.sun} strokeWidth="4" strokeDasharray="7 7" strokeLinecap="round"/>
    <path transform={`translate(${x} ${y}) rotate(${obrot})`} d="M0 0L-17 -9V9Z" fill={B.sun}/>
  </>;
}

export default function DrogaWegla() {
  const { state: { szlak, noc } } = useScene();
  if ((szlak !== "C3" && szlak !== "C4" && szlak !== "CAM") || typeof noc !== "boolean") {
    throw new Error("Nieprawidłowy szlak lub pora doby.");
  }
  const cam = szlak === "CAM";
  const c4 = szlak === "C4";
  const otwarta = cam === noc;
  const opis = noc
    ? cam ? "Węgiel trafia do wakuoli." : "Brak poboru CO₂ do fotosyntezy."
    : cam ? "CO₂ pochodzi z nocnego zapasu." : c4 ? "Węgiel przechodzi do drugiej komórki." : "CO₂ trafia prosto do cyklu Calvina.";
  const nazwa = cam ? "CAM · kaktus" : c4 ? "C₄ · kukurydza" : "C₃ · pszenica";
  return (
    <SvgStage viewBox="0 0 540 472" fontFamily={FONT} fill={B.text} fontSize="21" textAnchor="middle"
      role="img" aria-label={`${nazwa}. ${noc ? "Noc" : "Dzień"}. Szparka ${otwarta ? "otwarta" : "zamknięta"}. ${opis}`}>
      <text x="517" y="37" fontSize="25" textAnchor="end" fontWeight="650">{nazwa}</text>
      <g transform="translate(43 37)">
        {noc
          ? <path d="M6 -18A19 19 0 1 0 17 10Q-6 10 6 -18" fill="#c6caff"/>
          : <><circle r="13" fill={B.sun}/><circle r="20" stroke={B.sun} strokeWidth="6" strokeDasharray="3.1 7.37" fill="none"/></>}
      </g>
      <Szparka otwarta={otwarta}/>
      <text x="386" y="72" fill={B.muted}>szparka {otwarta ? "otwarta" : "zamknięta"}</text>
      <Komorka x={23} szerokosc={c4 ? 243 : 494} nazwa="miękisz"/>
      {c4 && <Komorka x={274} szerokosc={243} nazwa="pochwa wiązki"/>}
      <Chloroplast pracuje={!noc}/>
      {otwarta && <text x="145" y="44" fontSize="27" fontWeight="650" fill={B.sun}>CO₂</text>}
      {!cam && !c4 && !noc && <Strumien d="M145 58V205Q145 268 211 268H274" x={290} y={268} obrot={0}/>}
      {cam && <g>
        <rect x="52" y="222" width="184" height="106" rx="44" fill="#163453" stroke={B.cyan} strokeWidth="2.5"/>
        <text x="144" y="254" fill={B.cyan}>wakuola</text>
        <text x="144" y="286" fontSize="22" fontWeight="600">kwas jabłkowy</text>
        {[-24,-8,8,24].map(dx => <circle cx={144+dx} cy="307" r="5" key={dx} fill={B.sun}/>)}
      </g>}
      {c4 && !noc && <g>
        <rect x="55" y="226" width="175" height="85" rx="32" fill="#3c3724" stroke={B.sun} strokeWidth="2"/>
        <text x="143" y="263">jabłczan</text>
        {[-30,-10,10,30].map(dx => <circle cx={143+dx} cy="288" r="7" key={dx} fill={B.sun}/>)}
      </g>}
      {otwarta && (c4 || cam) && <Strumien d="M145 58V202" x={145} y={220} obrot={90}/>}
      {!noc && (c4 || cam) && <>
        <Strumien d="M240 268H275" x={290} y={268} obrot={0}/>
        <text x="392" y="187" fill={B.sun} fontWeight="650">CO₂</text>
      </>}
      {noc && !cam && <text x="147" y="272" fill={B.muted}>noc</text>}
      <text x="270" y="441" fontSize="23" fontWeight="600" fill={B.sun}>{opis}</text>
    </SvgStage>
  );
}
