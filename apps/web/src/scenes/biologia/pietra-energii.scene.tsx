import { plansza, model, tekst, prostokat, liczba, bialy, szary, linie, roz, zloto, mieta } from "../kit/Plansza";

export default model(5, 25, (procent, { powiekszenie }) => {
  if (typeof powiekszenie !== "boolean") throw Error("Brak ustawienia skali");
  const udzial = procent / 100;
  const energia = [10000, 10000 * udzial, 10000 * udzial * udzial];
  return plansza(
    powiekszenie ? "Każdy pasek · 100% poprzednika" : "Każdy pasek · 10 000 kJ",
    "Po dwóch przejściach · " + liczba(energia[2]!) + " kJ",
    <>
      {energia.map((n, i) => {
        const skala = powiekszenie && i > 0 ? energia[i - 1]! : energia[0]!;
        const c = [mieta, zloto, roz][i]!;
        return (
          <g key={i} transform={"translate(0 " + (92 + i * 82) + ")"}>
            {tekst(139, 0, ["producenci", "konsumenci I", "konsumenci II"][i]!, bialy, 20)}
            {tekst(388, 0, liczba(n) + " kJ", szary, 21)}
            {prostokat(35, 13, 450, 18, linie, 2)}
            {prostokat(35, 13, (450 * n) / skala, 18, c, 1)}
            {i > 0 && powiekszenie && tekst(392, 29, procent + "%", bialy, 18)}
          </g>
        );
      })}
    </>,
    "Producenci 10 000 kJ. Konsumenci I rzędu " + liczba(energia[1]!) + " kJ.",
  );
});
