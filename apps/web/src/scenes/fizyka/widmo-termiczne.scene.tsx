import { useId } from "react";
import { useScene } from "../kit/context";
import { SvgStage } from "../kit/Svg";
import { F, FONT, fmt } from "./svg-wspolne";
import { krzywa, useLiczba } from "./rozszerzenie/pomiar";
import { temperaturaOdniesienia, widmoPlancka } from "./rozszerzenie/kwanty";

const odniesienie = widmoPlancka(temperaturaOdniesienia);
const zakres = 2000;
const x = (nm: number) => 66 + 440 * nm / zakres;
const iloraz = (v: number) => fmt(v, Number.isInteger(v) ? 0 : 2);

/** Pole kwadratu jest proporcjonalne do mocy. Jedna kratka odpowiada 3000 K. */
function Moc({ temperatura, moc, wysokosc }: { temperatura: number; moc: number; wysokosc: number }) {
  const kratka = 16;
  const bok = kratka * Math.sqrt(moc);
  const szerokosc = kratka * 9;
  return (
    <g transform="translate(25 314)">
      <rect width={szerokosc} height={szerokosc} fill={F.panel}/>
      <rect y={szerokosc - bok} width={bok} height={bok} fill={F.light}/>
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${i * kratka} 0v${szerokosc} M0 ${i * kratka}h${szerokosc}`}
          stroke={F.dim} strokeOpacity={0.65} strokeWidth={1.25}/>
      ))}
      <g transform="translate(172 0)">
        <text y={21} fontSize={21} fontWeight={600}>Moc z 1 m² · wszystkie fale</text>
        <text y={65} fill={F.light} fontSize={30} fontWeight={650}>
          ({temperatura} / {temperaturaOdniesienia})⁴ {Number.isInteger(moc) ? "=" : "≈"} {iloraz(moc)}
        </text>
        <text y={103} fill={F.muted}>1 kratka = moc przy 3000 K</text>
        <text y={137} fill={F.accent}>Wysokość szczytu × {iloraz(wysokosc)}</text>
      </g>
    </g>
  );
}

export default function WidmoTermiczne() {
  const pasmo = useId();
  const temperatura = useLiczba("temperatura");
  const ksztalty = useScene().state.ksztalty;
  if (typeof ksztalty !== "boolean") throw new Error("Brak wyboru skali widma.");
  const widmo = widmoPlancka(temperatura);
  const maksimum = ksztalty ? 1 : Math.max(1, widmo.wysokosc);
  const y = (v: number) => 250 - 164 * v / maksimum;
  const szczyt = ksztalty ? 1 : widmo.wysokosc;
  const przebieg = (model: typeof widmo) => krzywa(
    t => x(t * zakres),
    t => y(model.gestosc(t * zakres) / (ksztalty ? model.wysokosc : 1)),
    240,
  );
  const opis = `${temperatura} K. Maksimum przy ${fmt(widmo.szczyt, 0)} nm. Względem 3000 K wysokość maksimum wynosi ${iloraz(widmo.wysokosc)} razy tyle, a moc z metra kwadratowego ${iloraz(widmo.moc)} razy tyle.`;

  return (
    <SvgStage viewBox="0 0 540 480" role="img" aria-label={opis} fill={F.text} fontFamily={FONT} fontSize={20}
      style={{ fontVariantNumeric: "tabular-nums" }}>
      <defs>
        <linearGradient id={pasmo}>
          {["#8230db", "#505cff", "#00bde8", "#4fdf72", "#f9df3f", "#ff772e", "#f43837"].map((c, i) =>
            <stop key={c} offset={i / 6} stopColor={c}/>)}
        </linearGradient>
      </defs>
      <g fontWeight={600}>
        <path d="M21 24h33" stroke={F.accent} strokeWidth={4}/>
        <text x={62} y={32} fill={F.accent}>{temperatura} K</text>
        <path d="M165 24h33" stroke={F.cold} strokeWidth={3} strokeDasharray="7 4"/>
        <text x={205} y={32} fill={F.cold}>3000 K</text>
        <text x={518} y={32} textAnchor="end" fontSize={23}>λₘₐₓ ≈ {fmt(widmo.szczyt, 0)} nm</text>
      </g>
      <g fill={F.muted} fontSize={19}>
        <text x={66} y={66}>{ksztalty ? "Każdy szczyt = 1" : "1 = szczyt przy 3000 K"}</text>
        <text x={506} y={66} textAnchor="end">λ [nm] →</text>
        {[0, 500, 1000, 1500, 2000].map(v => <g key={v}>
          <path d={`M${x(v)} 86V250`} stroke={F.line}/>
          <text x={x(v)} y={278} textAnchor="middle">{v}</text>
        </g>)}
        {[0, maksimum / 2, maksimum].map(v => <g key={v}>
          <path d={`M66 ${y(v)}H506`} stroke={F.line}/>
          <text x={57} y={y(v) + 6} textAnchor="end" fontSize={17}>{fmt(v, Number.isInteger(v) ? 0 : v >= 10 ? 1 : 2)}</text>
        </g>)}
      </g>
      <rect x={x(380)} y={86} width={x(750) - x(380)} height={164} fill={`url(#${pasmo})`} opacity={0.33}/>
      <path d="M66 86V250H506" fill="none" stroke={F.dim} strokeWidth={1.5}/>
      <path d={przebieg(widmo)} fill="none" stroke={F.accent} strokeWidth={4}/>
      <path d={przebieg(odniesienie)} fill="none" stroke={F.cold} strokeWidth={2.5} strokeDasharray="8 5"/>
      <path d={`M${x(widmo.szczyt)} ${y(szczyt)}V250`} stroke={F.accent} strokeDasharray="5 4" strokeWidth={2}/>
      <circle cx={x(widmo.szczyt)} cy={y(szczyt)} r={6} fill={F.accent} stroke={F.ink} strokeWidth={2}/>
      <path d="M22 296H518" stroke={F.line} strokeWidth={2}/>
      <Moc temperatura={temperatura} moc={widmo.moc} wysokosc={widmo.wysokosc}/>
    </SvgStage>
  );
}
