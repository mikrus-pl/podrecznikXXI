import { plansza, model, szereg, tekst, linia, prostokat, blekit, roz, zloto } from "../kit/Plansza";

export default model(0, 2, (etap, { pomin }) => {
  if (typeof pomin !== "boolean") throw Error("Nie wybrano wariantu składania RNA");
  const wariant = pomin ? "E1 i E3" : "E1, E2 i E3";
  return plansza(
    etap === 0 ? "To samo pre-mRNA" : etap === 1 ? "Odłączone fragmenty u góry" : "Dojrzałe mRNA",
    etap === 0
      ? "Trzy eksony i dwa introny"
      : etap === 1
        ? pomin
          ? "Odłączony także E2"
          : "Odłączone oba introny"
        : "Połączone eksony · " + wariant,
    <>
      {szereg(3, (i) => {
        const srodkowy = i === 1;
        const odrzucony = pomin && srodkowy;
        if (etap === 2 && odrzucony) return null;
        const x = 260 + (i - 1) * (etap === 2 ? (pomin ? 45 : 90) : 173);
        const y = etap === 1 && odrzucony ? 103 : 186;
        const c = srodkowy ? zloto : blekit;
        return (
          <g transform={"translate(" + x + " 0)"}>
            {prostokat(-45, y - 26, 90, 52, "#204e57", 5, c)}
            {tekst(0, y + 8, "E" + (i + 1), c)}
            {i < 2 && etap !== 2 && (
              <g transform={"translate(0 " + (etap === 0 ? 186 : 103) + ")"}>
                {linia(47, 0, 126, 0, roz, 10)}
                {tekst(86, -23, "I" + (i + 1), roz)}
              </g>
            )}
          </g>
        );
      })}
      {tekst(136, 283, "E · ekson", blekit)}
      {tekst(386, 283, "I · intron", roz)}
    </>,
  );
});
