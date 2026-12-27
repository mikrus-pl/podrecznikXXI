import { SvgStage } from "../kit/Svg";
import { useScene } from "../kit/context";
import { C, FONT, losowe, Zlewka } from "./svg-wspolne";
import { miejsca, przeplyw, type Jon, type Probka } from "./sorpcja";

function Drobina({ jon, x, y, r }: { jon: Jon; x: number; y: number; r: number }) {
  const dodatni = jon === "potas";
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 2} fill={C.ink}/>
      <circle r={r} fill={dodatni ? C.plus : C.cold}/>
      <path d={dodatni ? "M-6 0H6 M0 -6V6" : "M-6 0H6"} transform={`scale(${r / 12})`}
        strokeWidth="2.6" strokeLinecap="round" stroke={C.ink}/>
    </g>
  );
}

function Zblizenie({ jon, procent }: { jon: Jon; procent: number }) {
  const zatrzymany = jon === "potas" && procent >= 50;
  const t = (jon === "potas" ? Math.min(procent, 50) : procent) / 100;
  const x = 301 - (jon === "potas" ? 83 : -68) * Math.sin(Math.PI * t);
  const y = 93 + t * 280;
  const wynik = jon === "potas" ? "K⁺ może zająć miejsce innego kationu." : "NO₃⁻ płynie dalej z wodą.";
  return (
    <>
      <text x="270" y="39" fontWeight="650" fontSize="26">{jon === "potas" ? "Kation potasu · K⁺" : "Anion azotanowy · NO₃⁻"}</text>
      <path d="M259 69Q208 136 208 234T260 402H443Q497 270 445 69Z" fill={C.woda}/>
      {[300, 385, 430].map((cx,i) => (
        <path key={cx} d={`M${cx} 72 q${i===0?-97:65} 150 0 307 l-12 -13 m12 13 10 -16`}
          fill="none" stroke={C.cold} strokeWidth="2.5" opacity=".44" strokeDasharray="7 6"/>
      ))}
      <path d="M33 176Q69 127 119 146T196 214Q208 264 174 303T63 311Q14 280 33 176Z"
        fill="#543a33" stroke="#cf9964" strokeWidth="3"/>
      <text x="100" y="224" fill="#ffdbad">cząstka</text>
      <text x="100" y="252" fill="#ffdbad">gleby</text>
      {([[148,187], [171,243], [158,299]] as const).map(([cx,cy]) => (
        <text key={cy} x={cx} y={cy} fontSize="36" fontWeight="700">−</text>
      ))}
      <Drobina x={x} y={y} r={25} jon={jon}/>
      <text x="270" y="448" fontWeight="600" fontSize="23" fill={zatrzymany ? C.accent : C.text}>{wynik}</text>
    </>
  );
}

// Rysunek podłoża pozostaje identyczny przy każdym uruchomieniu doświadczenia.
function podloze(probka: Probka) {
  const piasek = probka === "piasek";
  const rnd = losowe(piasek ? 746 : 217);
  return (
    <g>
      <rect x="4" y="136" width="226" height="173" rx="8" fill={piasek ? "#66492c" : "#39252a"}/>
      {Array.from({ length: piasek ? 180 : 350 }, (_, i) => {
        const r = 2 + rnd() * (piasek ? 8 : 4);
        const x = 15 + rnd() * 204;
        const y = 146 + rnd() * 153;
        return <ellipse key={i} cx={x} cy={y} rx={r} ry={r*.72} transform={`rotate(${rnd()*150} ${x} ${y})`}
          fill={piasek ? "#f8ca86" : "#c8926a"} opacity={.15 + rnd() * .52} />;
      })}
      {miejsca[probka].map((n, i) => (
        <g key={i} transform={`translate(${49+i*55} 0)`}>
          <path d="M0 128V317" stroke="#082a4e" opacity=".56" strokeWidth="23"/>
          <path d="M0 125V326" stroke={C.cold} opacity=".72" strokeDasharray="7 6" strokeWidth="2"/>
          {Array.from({length: n}, (_, j) => (
            <g key={j} transform={`translate(-26 ${191 + j * 79})`}>
              <rect x="-16" y="-17" width="32" height="48" rx="13" fill="#4a2d24" stroke="#ffc98a" strokeWidth="2"/>
              <path d="M-6 22H6" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

const przekroj = { piasek: podloze("piasek"), prochnica: podloze("prochnica") };
type Bilans = ReturnType<typeof przeplyw>;

function Kolumna({ probka, jon, bilans }: { probka: Probka; jon: Jon; bilans: Bilans }) {
  return (
    <g transform={`translate(${probka === "piasek" ? 17 : 289} 0)`}>
      <text x="117" y="34" fontWeight="650" fontSize="23">{probka === "piasek" ? "Gleba piaszczysta" : "Dużo próchnicy"}</text>
      <Zlewka x={2} y={43} w={230} h={274} poziom={1} podzialka={false}/>
      {przekroj[probka]}
      <path d="M16 317H218" stroke="#0a1125" strokeWidth="5" strokeDasharray="7 5"/>
      <Zlewka x={2} y={330} w={230} h={87} poziom={1} podzialka={false}/>
      {bilans.jony.map(({x,y}, i) => <Drobina key={i} x={x} y={y} r={12} jon={jon}/>)}
      <text x="117" y="448" fill={C.accent} fontWeight="650">Związane · {bilans.zostalo}</text>
      <text x="117" y="478" fill={C.cold} fontWeight="600">Odpływ · {bilans.odplynelo}</text>
    </g>
  );
}

export default function SorpcjaGleby() {
  const { state: { jon, przeplyw: procent, porownaj } } = useScene();
  if ((jon !== "potas" && jon !== "azotan") || typeof procent !== "number" || typeof porownaj !== "boolean") {
    throw new Error("Nieprawidłowe ustawienia doświadczenia z glebą.");
  }
  const piasek = przeplyw("piasek", jon, procent);
  const prochnica = przeplyw("prochnica", jon, procent);
  const wynik = (b: Bilans) => `związane ${b.zostalo}, w drodze ${b.wDrodze}, w odpływie ${b.odplynelo}`;
  const opis = porownaj
    ? `Gleba piaszczysta: ${wynik(piasek)}. Gleba próchniczna: ${wynik(prochnica)}.`
    : jon === "potas" ? "Ujemna powierzchnia przyciąga kation." : "Anion mija ujemną powierzchnię.";
  return (
    <SvgStage viewBox="0 0 540 500" fontFamily={FONT} fontSize="22" textAnchor="middle" fill={C.text}
      aria-label={`${jon === "potas" ? "Kation potasu" : "Anion azotanowy"}. ${opis}`} role="img">
      {porownaj ? <>
        <Kolumna probka="piasek" jon={jon} bilans={piasek}/>
        <Kolumna probka="prochnica" jon={jon} bilans={prochnica}/>
      </> : <Zblizenie jon={jon} procent={procent}/>}
    </SvgStage>
  );
}
