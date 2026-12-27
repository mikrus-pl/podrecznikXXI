import { useScene } from "../kit/context";
import { plansza, szereg, kolo, linia, strzalka, prostokat, tlo, blekit, roz, zloto, szary } from "../kit/Plansza";
export default function SiatkaFibryny() {
  const {
    state: { wartosc, nacisk },
  } = useScene();
  if ((wartosc !== 0 && wartosc !== 1 && wartosc !== 2) || typeof nacisk !== "boolean")
    throw new Error("Niepoprawny stan czopu.");
  const luzny = wartosc === 1 && nacisk;
  const wniosek =
    wartosc === 0
      ? "Przerwa w ścianie"
      : luzny
        ? "Część płytek się przesuwa"
        : wartosc === 1
          ? "Wstępny czop z płytek"
          : "Sieć stabilizuje czop";
  return plansza(
    "Uszkodzenie naczynia",
    wniosek,
    <>
      {prostokat(36, 96, 448, 148, "#421a33", 4)}
      {linia(37, 94, 483, 94, roz, 14)}
      {szereg(2, (i) => linia(37 + 280 * i, 244, 203 + 280 * i, 244, roz, 14))}
      {szereg(5, (i) => (
        <ellipse
          cx={89 + i * 85}
          cy={141 + 30 * (i % 2)}
          rx="28"
          ry="15"
          fill="#d94269"
          stroke={roz}
          strokeWidth="4"
        />
      ))}
      {strzalka(50, 67, nacisk ? 465 : 203, 67, szary, nacisk ? 7 : 4)}
      {wartosc === 0
        ? strzalka(260, 198, 260, 291, roz, nacisk ? 10 : 4)
        : szereg(15, (i) => {
            const j = i % 5;
            const rzad = Math.floor(i / 5);
            const przesuniecie = luzny ? 21 * (2 - rzad) : 0;
            return kolo(191 + j * 34 + przesuniecie, 214 + rzad * 27, 13, zloto, tlo);
          })}
      {wartosc === 2 &&
        szereg(6, (i) => (
          <>
            {linia(170 + i * 25, 195, 220 + i * 25, 284, blekit, 3)}
            {linia(220 + i * 25, 195, 170 + i * 25, 284, blekit, 3)}
          </>
        ))}
    </>,
    nacisk ? "Silniejszy przepływ krwi." : "Zwykły przepływ krwi.",
  );
}
