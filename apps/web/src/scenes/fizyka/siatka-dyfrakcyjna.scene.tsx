import { F, fmt, Pomiar, Strzalka, useLiczba } from "./rozszerzenie/pomiar";
import { siatkaDyfrakcyjna } from "./rozszerzenie/kwanty";

export default function SiatkaDyfrakcyjna() {
  const lambda = useLiczba("fala"), N = useLiczba("rysy");
  const { rzad, kat } = siatkaDyfrakcyjna(N, lambda);
  const kolor = lambda < 450 ? F.violet : lambda < 490 ? F.minus : lambda < 570 ? F.mint : lambda < 590 ? F.light : lambda < 620 ? F.hot : "#ff6565";
  return (
    <Pomiar opis="Kierunki maksimów za siatką, od −90 do 90 stopni" wzor="d sin θ = nλ"
      wynik={`liczba wiązek = ${2 * rzad + 1}`} lewy={`d = ${fmt(1000 / N, 2)} μm`}
      prawy={`θ₁ = ${fmt(kat(1) * 180 / Math.PI)}°`}>
      <path d="M221 81A130 130 0 0 1 221 341" stroke={F.dim} strokeWidth={2} fill="none"/>
      {[0, 1, 2, 3, 4].map(i => <Strzalka key={i} x={51} y={163 + i * 24} dx={144} dy={0} kolor={kolor}/>)}
      <path d="M216 80V342" stroke={F.metal} strokeWidth={10} strokeDasharray="9 5"/>
      {Array.from({length: 2 * rzad + 1}, (_, i) => {
        const n = i - rzad;
        const c = Math.cos(kat(n)), s = -Math.sin(kat(n));
        return <g key={n}>
          <Strzalka x={221} y={211} dx={c * 127} dy={s * 127} kolor={n === 0 ? F.text : kolor}/>
          <text x={221 + c * 164} y={218 + s * 145} fill={n === 0 ? F.text : kolor}>{n > 0 && "+"}{n}</text>
        </g>;
      })}
      <text x={123} y={124} fill={kolor}>{lambda} nm</text>
      <text x={121} y={308} fill={F.muted}>siatka</text>
      <path d="M166 302H201" stroke={F.muted} strokeWidth={2}/>
      <text x={459} y={215} fill={F.muted}>rząd</text>
    </Pomiar>
  );
}
