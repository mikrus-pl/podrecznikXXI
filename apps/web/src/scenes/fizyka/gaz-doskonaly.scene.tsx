import { F, fmt, krzywa, Pomiar, useLiczba, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka, slad } = wykres(6, 500);
const cisnienie = (V: number, T: number) => .1 * 8.314 * T / V;

export default function GazDoskonaly() {
  const T = useLiczba("temperatura"), V = useLiczba("objetosc");
  const p = cisnienie(V, T);
  return (
    <Pomiar opis="Izotermy dla jednej dziesiątej mola gazu doskonałego" wzor="pV = nRT" wynik={`p = ${fmt(p)} kPa`}
      lewy={`T = ${T} K`} prawy={`pV = ${fmt(p * V)} J`}>
      {siatka("V [dm³]", "p [kPa]", [0, 1, 2, 3, 4, 5, 6], [0, 100, 200, 300, 400, 500])}
      {[200, 300, 400, 500, 600].map(temp => {
        const v = (t: number) => 1 + 5 * t;
        return <path key={temp} d={krzywa(t => x(v(t)), t => y(cisnienie(v(t), temp)))}
          fill="none" stroke={temp === T ? F.accent : F.dim} strokeWidth={temp === T ? 4 : 2}/>;
      })}
      {slad(V, p)}
    </Pomiar>
  );
}
