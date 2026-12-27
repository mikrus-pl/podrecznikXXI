import { plansza, model, szereg, linia, wezel, bialy, szary, blekit, zloto } from "../kit/Plansza";

export default model(0, 2, (paryWodoru) => {
  return plansza(
    ["Etyn · C₂H₂", "Eten · C₂H₄", "Etan · C₂H₆"][paryWodoru]!,
    ["Wiązanie potrójne", "Wiązanie podwójne", "Wiązanie pojedyncze"][paryWodoru]!,
    <>
      {szereg(3 - paryWodoru, (i) =>
        linia(190, 181 + (i - 1 + paryWodoru / 2) * 14, 330, 181 + (i - 1 + paryWodoru / 2) * 14, zloto, 5),
      )}
      {szereg(2, (i) => {
        const x = 190 + i * 140;
        return (
          <>
            {linia(x, 181, 70 + i * 380, 181, szary, 4)}
            {wezel(70 + i * 380, 181, "H", szary)}
            {szereg(paryWodoru, (j) => (
              <>
                {linia(x, 181, x, 87 + j * 188, blekit, 4)}
                {wezel(x, 87 + j * 188, "H", blekit)}
              </>
            ))}
            {wezel(x, 181, "C", bialy, 33)}
          </>
        );
      })}
    </>,
  );
});
