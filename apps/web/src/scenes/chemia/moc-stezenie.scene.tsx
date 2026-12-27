import { model, plansza, szereg, tekst, prostokat, liczba, blekit, zloto, szary, linie } from "../kit/Plansza";

// Jednoprotowy kwas w rozcieńczonym roztworze. Pomijamy autodysocjację wody.
// Wspólna jednostka stężenia dla obu próbek. K = x² / (c − x), gdzie x oznacza [H₃O⁺].
function jony(c: number, K: number) {
  return (Math.sqrt(K * K + 4 * K * c) - K) / 2;
}

export default model(5, 50, (stezenieB) => {
  const a = jony(10, 0.5),
    b = jony(stezenieB, 1 / 9);
  const znak = Math.round(a * 100) === Math.round(b * 100) ? "=" : a > b ? ">" : "<";
  return plansza(
    "Dwa kwasy · ta sama objętość",
    "H₃O⁺ w A  " + znak + "  H₃O⁺ w B",
    <>
      {szereg(2, (i) => {
        const c = i ? stezenieB : 10,
          x = i ? b : a;
        return (
          <g transform={"translate(" + (i ? 378 : 142) + " 0)"}>
            {tekst(0, 89, i ? "B · słabszy" : "A · mocniejszy", szary, 21)}
            {tekst(0, 133, "kwas · " + c, blekit)}
            {prostokat(-100, 150, 200, 18, linie)}
            {prostokat(-100, 150, 4 * c, 18, blekit)}
            {tekst(0, 213, "H₃O⁺ · " + liczba(Math.round(x * 100) / 100), zloto)}
            {prostokat(-100, 230, 200, 18, linie)}
            {prostokat(-100, 230, x * 80, 18, zloto)}
            {tekst(0, 295, "α ≈ " + liczba(Math.round((1000 * x) / c) / 10) + "%", szary)}
          </g>
        );
      })}
    </>,
    "Stężenie kwasu A wynosi 10, kwasu B " +
      stezenieB +
      ". Stężenia jonów hydroniowych odpowiednio " +
      liczba(a) +
      " i " +
      liczba(b) +
      ".",
  );
});
