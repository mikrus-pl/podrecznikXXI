import { plansza, model, szereg, linia, wezel, tekst, bialy, szary, blekit, zloto } from "../kit/Plansza";
export default model(0, 2, (etap, { metanol }) => {
  if (typeof metanol !== "boolean") throw new Error("Brak wyboru alkoholu");
  const wynik =
    etap === 0
      ? "Znajdź węgiel, który wiąże OH"
      : metanol
        ? "Brak sąsiedniego węgla"
        : etap === 1
          ? "H oraz OH na różnych atomach C"
          : "C₂H₆O → C₂H₄ + H₂O";
  const produkt = !metanol && etap === 2;
  return plansza(
    metanol ? "Metanol" : produkt ? "Eten i woda" : "Etanol",
    wynik,
    <>
      {!metanol && linia(164, 145, 356, 145, bialy, 4)}
      {produkt && linia(164, 130, 356, 130, bialy, 4)}
      {szereg(2, (i) => {
        if (metanol && !i)
          return etap > 0 ? (
            <>
              {tekst(150, 145, "brak drugiego", szary)}
              {tekst(150, 172, "atomu węgla", szary)}
            </>
          ) : null;
        const x = 164 + i * 192;
        const c = etap ? zloto : szary;
        return (
          <>
            {!produkt && (
              <>
                {linia(x, 145, x, 258, c, 4)}
                {wezel(x, 258, i ? "OH" : "H", c, 33)}
              </>
            )}
            {wezel(x, 140, metanol ? "CH₃" : "CH₂", blekit, 45)}
          </>
        );
      })}
      {produkt && (
        <>
          {linia(212, 258, 308, 258, zloto, 5)}
          {wezel(212, 258, "H", zloto, 33)}
          {wezel(308, 258, "OH", zloto, 33)}
        </>
      )}
    </>,
  );
});
