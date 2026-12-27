import { plansza, model, tekst, krzywa, wezel, szereg, linia, blekit, szary, linie, zloto } from "../kit/Plansza";

function przeciwciala(n: number) {
  return n === 0
    ? tekst(0, 57, "brak", szary)
    : szereg(n, (i) => (
        <g
          transform={
            "translate(" +
            (n === 1 ? 0 : ((i % 3) - 1) * 53) +
            " " +
            (n === 1 ? 52 : 32 + 48 * Math.floor(i / 3)) +
            ")"
          }
        >
          {krzywa("M-13 -16L0 0L13 -16M0 0V16", zloto, 6)}
        </g>
      ));
}

export default model(0, 3, (etap) => {
  const bierna = [6, 3, 0, 0][etap]!,
    czynna = [0, 3, 1, 6][etap]!;
  return plansza(
    "Przeciwciała (Y) i pamięć (M)",
    [
      "Gotowe przeciwciała działają od razu",
      "Tyle samo Y, różna pamięć",
      "Ochrona bierna wygasa",
      "Z pamięcią odpowiedź rusza szybciej",
    ][etap]!,
    <>
      {linia(260, 69, 260, 297, linie, 2)}
      {[bierna, czynna].map((n, i) => (
        <g key={i} transform={"translate(" + (136 + i * 248) + " 94)"}>
          {tekst(0, 0, i ? "czynna" : "bierna")}
          {przeciwciala(n)}
          {linia(-87, 118, 87, 118, linie, 2)}
          {i && etap > 0
            ? szereg(3, (j) => wezel((j - 1) * 57, 166, "M", blekit, 22))
            : tekst(0, 173, "brak pamięci", szary)}
        </g>
      ))}
    </>,
    "Liczba symboli przeciwciał przy ochronie biernej wynosi " + bierna + ", przy czynnej " + czynna + ".",
  );
});
