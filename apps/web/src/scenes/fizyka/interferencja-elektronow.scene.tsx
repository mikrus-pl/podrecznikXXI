import { useMemo } from "react";
import { F, fmt, krzywa, Pomiar, useLiczba } from "./rozszerzenie/pomiar";
import { falaElektronu } from "./rozszerzenie/kwanty";
import { gestosc, trafienia } from "./rozszerzenie/detektor";

export default function InterferencjaElektronow() {
  const U = useLiczba("napiecie"), d = useLiczba("rozstaw");
  const lambda = falaElektronu(U);
  const okres = lambda / d; // L = 1 m, λ w pm, d w μm, wynik w μm
  const n = useLiczba("liczba");
  const model = useLiczba("model") === 1;
  // Jeden kontur zamiast tysięcy elementów DOM. Zwiększanie liczby detekcji zachowuje wcześniejsze ślady.
  const punkty = useMemo(() => trafienia(okres, 3000).map(({ x, y }) =>
    `M${(270 + 1.1 * x).toFixed(1)} ${(170 + 119 * y).toFixed(1)}h.1`), [okres]);
  const tor = useMemo(() => punkty.slice(0, n).join(""), [punkty, n]);
  return (
    <Pomiar opis={`${n} symulowanych detekcji za dwiema szczelinami`}
      wzor="Δx ≈ λL / d" wynik={model ? `Δx ≈ ${fmt(okres)} μm` : `N = ${n}`}
      lewy={`λ ≈ ${fmt(lambda)} pm`} prawy={`d = ${fmt(d, 2)} μm`}>
      {model ? <>
        <path d={krzywa(t => 50 + 440 * t, t => 152 - 54 * gestosc((t - .5) * 400, okres), 480)}
          fill="none" stroke={F.cold} strokeWidth={3}/>
        <path d={`M270 95v-18h${1.1 * okres}v18`} stroke={F.light} strokeWidth={2.5} fill="none"/>
      </> : <text x={270} y={121} fill={F.muted}>Gdzie pojawi się kolejny ślad?</text>}
      <rect x={47} y={163} width={446} height={132} fill="#030615" rx={6} stroke={F.dim}/>
      <path d={tor} stroke={F.accent} strokeLinecap="round" strokeWidth={3.2} opacity={.84}/>
      {[-200, -100, 0, 100, 200].map(v => <text key={v} x={270 + v * 1.1} y={321}>{v}</text>)}
      <text x={270} y={350} fontSize={19} fill={F.muted}>położenie na ekranie [μm]</text>
    </Pomiar>
  );
}
