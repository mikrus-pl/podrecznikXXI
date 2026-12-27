import { plansza, model, tekst, linia, wezel, etykieta, szary, blekit, zloto, mieta, bialy } from "../kit/Plansza";

export default model(0, 2, (kwas, { proba }) => {
  if (typeof proba !== "number") throw new Error("Brak etapu dysocjacji.");
  const limit = kwas === 1 ? 2 : 1,
    liczba = Math.min(limit, proba);
  const reszta = [
    ["HCl", "Cl⁻"],
    ["H₂SO₄", "HSO₄⁻", "SO₄²⁻"],
    ["CH₃COOH", "CH₃COO⁻"],
  ][kwas]![liczba]!;
  const anion =
    kwas === 1 ? ["SO₄", "SO₄⁻", "SO₄²⁻"][liczba]! : kwas === 0 ? (liczba ? "Cl⁻" : "Cl") : liczba ? "COO⁻" : "COO";
  const wynik =
    proba > limit
      ? "Drugi proton nie odłącza się"
      : liczba
        ? reszta + " + " + (liczba === 2 ? "2 " : "") + "H⁺"
        : "Ile protonów może oddać kwas?";
  const H = (x: number, odlaczony: boolean) => (
    <>
      {!odlaczony && linia(260, 145, x, 145, szary, 4)}
      {wezel(x, odlaczony ? 256 : 145, odlaczony ? "H⁺" : "H", odlaczony ? mieta : zloto, 30)}
    </>
  );
  return plansza(
    ["HCl", "H₂SO₄", "CH₃COOH"][kwas]!,
    wynik,
    <>
      {kwas === 2 && (
        <>
          {linia(114, 145, 260, 145, szary, 5)}
          {etykieta(96, 145, 105, "CH₃", blekit)}
        </>
      )}
      {kwas === 1 && H(96, liczba === 2)}
      {H(426, liczba > 0)}
      {etykieta(260, 145, 142, anion, bialy)}
      {tekst(260, 265, "Oddane H⁺ · " + liczba, mieta, 20)}
    </>,
    "Pozostała postać " + reszta + ". Liczba oddanych protonów " + liczba,
  );
});
