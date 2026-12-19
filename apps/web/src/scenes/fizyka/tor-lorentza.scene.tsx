import { F, fmt, krzywa, Pomiar, Punkt, Strzalka, useLiczba } from "./rozszerzenie/pomiar";
import { tor } from "./rozszerzenie/pola";

export default function TorLorentza() {
  const B = useLiczba("pole"), v = useLiczba("predkosc");
  const { promien, okres, zwrot } = tor(B / 1000, v * 1e6, useLiczba("znak"));
  const r = promien * 2050;
  const kat = useLiczba("kat");
  const a = kat * Math.PI / 180;
  const czastka = zwrot > 0 ? "Pozyton skręca w górę" : "Elektron skręca w dół";
  const x = (u: number) => 205 + r * Math.sin(u);
  const y = (u: number, znak: number) => 212 + znak * r * (Math.cos(u) - 1);
  const X = x(a), Y = y(a, zwrot);
  return (
    <Pomiar opis={`Pole w głąb ekranu. ${czastka} na starcie. Przebyty kąt ${kat}°. Szary tor dla przeciwnego ładunku`}
      wzor="r = mv / (|q|B)" wynik={`r = ${fmt(promien * 1e3, 2)} mm`}
      lewy={`t = ${fmt(okres * 1e9 * kat / 360, 1)} ns`} prawy={`T = ${fmt(okres * 1e9, 1)} ns`}>
      <g stroke={F.violet} opacity={.42} strokeWidth={2}>
        {Array.from({length: 30}, (_, i) => <path key={i} d={`M${44 + i % 6 * 61} ${97 + Math.floor(i / 6) * 54}l12 12m0 -12l-12 12`}/>)}
      </g>
      {[-1, 1].map(z => <circle key={z} cx={205} cy={212 - z * r} r={r} fill="none" stroke={F.dim} strokeDasharray="4 6"/>)}
      <path d={krzywa(t => x(a * t), t => y(a * t, -zwrot))}
        fill="none" stroke={F.muted} strokeWidth={3} strokeDasharray="5 5"/>
      <path d={krzywa(t => x(a * t), t => y(a * t, zwrot))} fill="none" stroke={F.accent} strokeWidth={4}/>
      <path d={`M205 ${212 - zwrot * r}L${X} ${Y}`} stroke={F.muted} strokeDasharray="5 4" strokeWidth={2}/>
      <circle cx={205} cy={212 - zwrot * r} r={3} fill={F.text}/>
      <path d="M66 212H200" stroke={F.cold} strokeDasharray="5 4"/>
      <text x={88} y={200} fill={F.cold}>wlot →</text>
      <Strzalka x={X} y={Y} dx={8 * v * Math.cos(a)} dy={-zwrot * 8 * v * Math.sin(a)} kolor={F.cold}/>
      <Strzalka x={X} y={Y} dx={-4.8 * v * B * Math.sin(a)} dy={-zwrot * 4.8 * v * B * Math.cos(a)} kolor={F.light}/>
      <Punkt x={X} y={Y}/>
      <g textAnchor="start">
        <text x={385} y={113} fill={F.violet}>⊗ B</text>
        <text x={385} y={161} fill={F.cold}>→ v</text>
        <text x={385} y={202} fill={F.light}>→ F</text>
        <text x={385} y={265} fill={F.accent}>━━ {zwrot > 0 ? "e⁺" : "e⁻"}</text>
        <text x={385} y={306} fill={F.muted}>┄┄ {zwrot > 0 ? "e⁻" : "e⁺"}</text>
      </g>
    </Pomiar>
  );
}
