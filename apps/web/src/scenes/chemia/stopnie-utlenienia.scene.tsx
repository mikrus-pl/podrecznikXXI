import {
  model,
  plansza,
  szereg,
  tekst,
  strzalka,
  wezel,
  prostokat,
  blekit,
  szary,
  zloto,
  bialy,
} from "../kit/Plansza";

export default model(0, 2, (etap, { metal }) => {
  if (metal !== "Cu" && metal !== "Ag") throw new Error("Nieznany metal w próbie aldehydowej");
  const srebro = metal === "Ag";
  const po = etap === 2;
  const przed = srebro ? "Ag(I)" : "Cu(II)";
  const produkt = srebro ? "Ag(0)" : "Cu(I)";
  const barwa = srebro ? szary : po ? "#ff9259" : blekit;
  return plansza(
    po ? "CH₃–COO⁻   ·   C(+III)" : "CH₃–CHO   ·   C(+I)",
    [
      srebro ? "Dwa jony srebra(I)" : "Dwa atomy miedzi(II)",
      "Oddane 2 e⁻ = 2 × 1 e⁻",
      srebro ? "2 Ag · lustro srebrowe" : "Cu₂O · ceglasty osad",
    ][etap]!,
    <>
      {szereg(2, (i) => {
        const x = 153 + i * 214;
        return (
          <>
            {etap === 1 && (
              <>
                {tekst(x, 90, "e⁻", zloto, 26)}
                {strzalka(x, 105, x, 153, zloto)}
              </>
            )}
            {wezel(x, 211, po ? produkt : przed, barwa, 46)}
          </>
        );
      })}
      {etap === 0 && tekst(260, 105, srebro ? "Próba Tollensa" : "Próba Trommera", bialy)}
      {po && (
        <>
          {tekst(260, 103, srebro ? "Ag · +I → 0" : "Cu · +II → +I", barwa)}
          {!srebro && wezel(260, 211, "O", bialy, 34)}
          {prostokat(99, 279, 322, 13, barwa, 5)}
        </>
      )}
    </>,
    srebro
      ? "Każdy z dwóch jonów srebra może przyjąć jeden elektron."
      : "Każdy z dwóch atomów miedzi może przyjąć jeden elektron.",
  );
});
