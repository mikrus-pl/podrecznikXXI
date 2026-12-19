import { SvgStage } from "../kit/Svg";
import { F, FONT, fmt } from "./svg-wspolne";
import { krzywa, Strzalka, useLiczba } from "./rozszerzenie/pomiar";
import { emisja, energiaPoziomu } from "./rozszerzenie/kwanty";

// Osobne, liniowe wycinki widma pozwalają rozdzielić nawet bliskie linie UV.
const serie = [
  { nazwa: "Lymana", od: 91, do: 125, pasmo: "nadfiolet · UV" },
  { nazwa: "Balmera", od: 365, do: 690, pasmo: "światło widzialne" },
  { nazwa: "Paschena", od: 820, do: 2000, pasmo: "podczerwień · IR" },
] as const;
const linie = [
  { symbol: "α", barwa: "czerwień", kolor: "#ff6458" },
  { symbol: "β", barwa: "turkus", kolor: "#51e6e8" },
  { symbol: "γ", barwa: "błękit", kolor: "#769aff" },
  { symbol: "δ", barwa: "fiolet", kolor: "#c397ff" },
] as const;

const y = (n: number) => 58 - 18 * energiaPoziomu(n);
const poziomy = [1, 2, 3, 4, 5, 6, 7];

function Drabina({ start, koniec, kolor }: { start: number; koniec: number; kolor: string }) {
  return (
    <g>
      <path d="M86 58H208" stroke={F.dim} strokeDasharray="5 5"/>
      {poziomy.map(n => {
        const wybrany = n === start || n === koniec;
        const podpis = n > 3 ? 63 : n === 3 ? 100 : y(n);
        return (
          <g key={n} fill={wybrany ? F.text : F.muted}>
            <path d={`M86 ${y(n)}H208`} stroke={wybrany ? kolor : F.dim}
              strokeOpacity={wybrany ? 1 : 0.55} strokeWidth={wybrany ? 3 : 1.5}/>
            {(wybrany || n <= 3) && <>
              <text x={61} y={podpis + 7} textAnchor="end">n = {n}</text>
              <path d={`M66 ${podpis}L86 ${y(n)}`} stroke={wybrany ? kolor : F.dim} strokeWidth={1.5}/>
            </>}
          </g>
        );
      })}
      <Strzalka x={148} y={y(start)} dx={0} dy={y(koniec) - y(start)} kolor={kolor}/>
      <circle cx={148} cy={y(start)} r={4} fill={F.text}/>
    </g>
  );
}

export default function LinieWodoru() {
  const koniec = useLiczba("koniec");
  const numer = useLiczba("linia");
  const seria = serie[koniec - 1];
  const linia = linie[numer - 1];
  if (!seria || !linia) throw new Error("Nieprawidłowy numer serii lub linii wodoru.");

  const start = koniec + numer;
  const { energia, lambda } = emisja(start, koniec);
  const widzialna = koniec === 2; // pierwsze cztery linie każdej z trzech serii
  const kolor = widzialna ? linia.kolor : F.text;
  const opisBarwy = widzialna ? linia.barwa : seria.pasmo;
  const lambdaNm = `${fmt(lambda, 1)} nm`;
  const x = (nm: number) => 24 + 492 * (nm - seria.od) / (seria.do - seria.od);
  const opis = `Seria ${seria.nazwa}, linia ${linia.symbol}. Przejście z poziomu ${start} na ${koniec}. Energia fotonu ${fmt(energia, 3)} eV, długość fali ${lambdaNm}, ${opisBarwy}.`;

  return (
    <SvgStage viewBox="0 0 540 474" role="img" aria-label={opis} fontFamily={FONT} fontSize={20}
      fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
      <g fontSize={24} fontWeight={650}>
        <text x={23} y={33}>n = {start} → {koniec}</text>
        <text x={516} y={33} textAnchor="end">Seria {seria.nazwa} · {linia.symbol}</text>
      </g>
      <Drabina start={start} koniec={koniec} kolor={kolor}/>
      <g textAnchor="middle">
        <text x={376} y={78} fill={F.muted}>Energia fotonu</text>
        <text x={376} y={113} fontSize={23}>E{"₀₁₂₃₄₅₆₇"[start]} − E{"₀₁₂₃"[koniec]} ≈ {fmt(energia, 3)} eV</text>
        <text x={376} y={151} fill={F.muted}>λ = hc / ΔE</text>
        <text x={376} y={191} fontWeight={650} fill={kolor} fontSize={31}>{lambdaNm}</text>
        <path d="M247 237H505" stroke={F.line}/>
        <path d={krzywa(t => 247 + 258 * t, t => 237 - 19 * Math.sin(2 * Math.PI * t * 2000 / lambda), 420)}
          stroke={kolor} strokeWidth={3} fill="none"/>
        <text x={376} y={299} fill={kolor} fontSize={23} fontWeight={600}>{opisBarwy}</text>
      </g>
      <path d="M22 325H518" stroke={F.line} strokeWidth={2}/>
      <text x={24} y={353} fill={F.muted}>Pierwsze cztery linie serii</text>
      <text x={516} y={353} fill={F.muted} textAnchor="end">λ [nm] →</text>
      <rect x={20} y={389} width={500} height={40} fill="#04040c" rx={6} stroke={F.line}/>
      {linie.map((l, i) => {
        const pozycja = x(emisja(koniec + i + 1, koniec).lambda);
        const wybrana = i + 1 === numer;
        const barwa = widzialna ? l.kolor : F.text;
        return (
          <g key={l.symbol} transform={`translate(${pozycja} 0)`}>
            <text y={381} textAnchor="middle" fontWeight={600} fill={wybrana ? barwa : F.muted}>{l.symbol}</text>
            {wybrana && <path d="M0 391V427" strokeWidth={16} stroke={barwa} opacity={0.19}/>}
            <path d="M0 391V427" strokeWidth={wybrana ? 5 : 2} stroke={barwa} opacity={wybrana ? 1 : 0.7}/>
            {wybrana && <path d="M0 432l-7 10h14Z" fill={barwa}/>}
          </g>
        );
      })}
      <text x={24} y={461} fill={F.muted}>{seria.od}</text>
      <text x={516} y={461} textAnchor="end" fill={F.muted}>{seria.do}</text>
    </SvgStage>
  );
}
