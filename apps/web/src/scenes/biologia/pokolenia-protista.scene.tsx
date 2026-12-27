import { plansza, model, szereg, kolo, linia, strzalka, szary, tlo, blekit, roz } from "../kit/Plansza";

function komorka(x: number, y: number, zestawy: "pierwszy" | "drugi" | "oba") {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      {kolo(0, 0, 31, tlo, szary)}
      {zestawy !== "drugi" && linia(zestawy === "oba" ? -10 : 0, -14, zestawy === "oba" ? -10 : 0, 14, blekit, 8)}
      {zestawy !== "pierwszy" && linia(zestawy === "oba" ? 10 : 0, -14, zestawy === "oba" ? 10 : 0, 14, roz, 8)}
    </g>
  );
}
export default model(0, 2, (etap) => {
  const mejoza = etap === 2;
  return plansza(
    ["Zapłodnienie", "Mitoza", "Mejoza"][etap]!,
    ["n + n → 2n", "Z 2n powstają dwie komórki 2n", "Z 2n powstają cztery komórki n"][etap]!,
    <>
      {etap === 0 ? (
        <>
          {komorka(152, 102, "pierwszy")}
          {komorka(368, 102, "drugi")}
          {strzalka(177, 134, 235, 216)}
          {strzalka(343, 134, 285, 216)}
          {komorka(260, 254, "oba")}
        </>
      ) : (
        <>
          {komorka(260, mejoza ? 84 : 102, "oba")}
          {szereg(2, (i) => {
            const x = 152 + 216 * i,
              zestaw = i === 0 ? "pierwszy" : "drugi";
            return (
              <>
                {strzalka(237 + 46 * i, mejoza ? 110 : 134, x + 24 - 48 * i, mejoza ? 146 : 216)}
                {komorka(x, mejoza ? 171 : 254, mejoza ? zestaw : "oba")}
                {mejoza &&
                  szereg(2, (j) => (
                    <>
                      {strzalka(x - 17 + j * 34, 201, x - 38 + j * 76, 235)}
                      {komorka(x - 54 + j * 108, 268, zestaw)}
                    </>
                  ))}
              </>
            );
          })}
        </>
      )}
    </>,
  );
});
