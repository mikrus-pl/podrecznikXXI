import { plansza, model, szereg, kolo, linia, krzywa, szary, blekit, zloto } from "../kit/Plansza";

export default model(0, 2, (etap, { dlugosc }) => {
  if (typeof dlugosc !== "number") throw new Error("Brak liczby reszt glukozy.");
  // Rzut łuku amylozy. Kąty są poglądowe, zaznaczone jednostki pozostają tej samej wielkości.
  const punkty = Array.from({ length: dlugosc }, (_, i) => {
    const s = i - (dlugosc - 1) / 2;
    if (etap === 1) {
      const kat = s * 0.52;
      return { x: 260 + 151 * Math.sin(kat), y: 232 - 151 * (1 - Math.cos(kat)), obrot: (-kat * 180) / Math.PI };
    }
    return { x: 260 + 79 * s, y: 183, obrot: etap === 2 && i % 2 ? 180 : 0 };
  });
  return plansza(
    ["Reszty glukozy", "Amyloza · α-1,4", "Celuloza · β-1,4"][etap]!,
    ["Śledź złoty znacznik", "Kolejne połączenia zakrzywiają tor", "Naprzemienny układ · prosty łańcuch"][etap]!,
    <>
      {etap !== 0 &&
        szereg(dlugosc - 1, (i) => linia(punkty[i]!.x, punkty[i]!.y, punkty[i + 1]!.x, punkty[i + 1]!.y, szary, 5))}
      {punkty.map(({ x, y, obrot }, i) => (
        <g key={i} transform={"translate(" + x + " " + y + ") rotate(" + obrot + ")"}>
          {krzywa("M-31 0L-16 -27H16L31 0L16 27H-16Z", blekit, 3, "#1b3853")}
          {linia(0, -29, 0, -45, zloto, 4)}
          {kolo(0, -46, 7, zloto)}
        </g>
      ))}
    </>,
  );
});
