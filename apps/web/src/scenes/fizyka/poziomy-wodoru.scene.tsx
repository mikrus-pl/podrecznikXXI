import { useScene } from "../kit/context";
import { F, fmt, krzywa, Pomiar, Punkt, Strzalka, useLiczba } from "./rozszerzenie/pomiar";
import { emisja, falaElektronu } from "./rozszerzenie/kwanty";

const y = (n: number) => 74 + 246 / n ** 2;

export default function PoziomyWodoru() {
  const pokazFaleElektronu = useScene().state.falaElektronu !== false;
  const n = useLiczba("poczatek"), k = useLiczba("koniec");
  const { energia, lambda } = emisja(n, k);
  const kinetyczna = energia - 4.55;
  const prawy = kinetyczna > 0
    ? (pokazFaleElektronu ? `λₑ ≈ ${fmt(falaElektronu(kinetyczna), 0)} pm` : `Eₖ,ₘₐₓ = ${fmt(kinetyczna, 2)} eV`)
    : "brak emisji e⁻";
  return (
    <Pomiar opis="Przejście w atomie wodoru i foton padający na wolfram" wzor={`H   ·   n = ${n} → ${k}`}
      wynik={`λ = ${fmt(lambda)} nm`} lewy={`hf = ${fmt(energia, 2)} eV`}
      prawy={prawy}>
      {[1, 2, 3, 4].map(i => <g key={i}>
        <path d={`M78 ${y(i)}H236`} stroke={i === n || i === k ? F.cold : F.dim} strokeWidth={4}/>
        <path d={`M65 ${y(i) + (i === 4 ? -12 : 3)}L78 ${y(i)}`} stroke={F.dim} strokeWidth={1.5}/>
        <text x={50} y={y(i) + (i === 4 ? -6 : 10)} fill={F.muted}>{i}</text>
      </g>)}
      <Strzalka x={155} y={y(n)} dx={0} dy={y(k) - y(n)} kolor={F.cold}/>
      <Punkt x={155} y={y(n)} kolor={F.cold}/>
      <path d={krzywa(t => 203 + t * 152, t => 201 + 11 * Math.sin(8 * Math.PI * t))}
        stroke={F.light} fill="none" strokeWidth={3}/>
      <Strzalka x={355} y={201} dx={26} dy={0} kolor={F.light}/>
      <rect x={382} y={103} width={28} height={199} rx={5} fill={F.metal}/>
      <text x={395} y={338}>W = 4,55 eV</text>
      <text x={280} y={177} fill={F.light}>foton</text>
      {kinetyczna > 0 && <>
        <Strzalka x={383} y={201} dx={-65} dy={-90} kolor={F.minus}/>
        <text x={301} y={101} fill={F.minus}>e⁻</text>
        <text x={466} y={194} fill={F.accent}>{fmt(kinetyczna, 2)}</text>
        <text x={466} y={222}>eV</text>
      </>}
    </Pomiar>
  );
}
