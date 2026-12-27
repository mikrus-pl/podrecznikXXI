import { plansza, model, szereg, tekst, kolo, szary, blekit, roz } from "../kit/Plansza";

export default model(1, 6, (mnoznik) => {
  const indeks = ["", "", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉", "₁₀", "₁₁", "₁₂"];
  return plansza(
    "C" + indeks[mnoznik] + "H" + indeks[2 * mnoznik] + "O" + indeks[mnoznik] + "  ·  " + 30 * mnoznik + " g/mol",
    "C : H : O = " + mnoznik + " : " + 2 * mnoznik + " : " + mnoznik,
    <>
      {["C", "H", "H", "O"].map((t, j) => (
        <g key={j} transform={"translate(" + (118 + j * 95) + " 0)"}>
          {tekst(0, 85, t)}
          {szereg(mnoznik, (i) => kolo(0, 110 + i * 35, 14, [szary, blekit, blekit, roz][j]!))}
        </g>
      ))}
    </>,
  );
});
