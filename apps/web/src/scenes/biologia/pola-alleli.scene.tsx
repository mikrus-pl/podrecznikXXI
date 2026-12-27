import {
  plansza,
  model,
  szereg,
  tekst,
  kolo,
  prostokat,
  liczba,
  bialy,
  tlo,
  blekit,
  roz,
  zloto,
} from "../kit/Plansza";

export default model(0, 100, (procent) => {
  const q = procent / 100,
    p = 1 - q;
  return plansza(
    "p = " + liczba(p) + "     q = " + liczba(q),
    "Aa · 2pq = " + liczba(200 * p * q) + "%",
    <>
      {szereg(4, (i) => {
        const x = i % 2,
          y = Math.floor(i / 2);
        return prostokat(
          39 + x * p * 220,
          78 + y * p * 220,
          220 * (x ? q : p),
          220 * (y ? q : p),
          [blekit, zloto, roz][x + y]!,
          0,
          tlo,
        );
      })}
      {[p * p, 2 * p * q, q * q].map((w, i) => (
        <g key={i}>
          {kolo(305, 116 + i * 68, 9, [blekit, zloto, roz][i]!)}
          {tekst(403, 124 + i * 68, ["AA", "Aa", "aa"][i] + "  " + liczba(100 * w) + "%", bialy, 21)}
        </g>
      ))}
    </>,
  );
});
