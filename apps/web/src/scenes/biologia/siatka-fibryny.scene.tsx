import { Material } from "../kit/Material";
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
      <Material rodzaj="pion" barwy={["#481931", "#732342", "#42152c"]}>
        {(krew) => prostokat(36, 96, 448, 148, krew, 4)}
      </Material>
      {linia(37, 94, 483, 94, roz, 14)}
      {szereg(2, (i) => linia(37 + 280 * i, 244, 203 + 280 * i, 244, roz, 14))}
      <Material rodzaj="kula" barwy={["#f56882", "#bc2e59", "#701034"]}>
        {(krwinka) =>
          szereg(5, (i) => (
            <g transform={`translate(${89 + i * 85} ${141 + 30 * (i % 2)}) rotate(${[8, -15, 17, -8, 4][i]})`}>
              <ellipse rx="29" ry="17" fill={krwinka} stroke={roz} strokeWidth="2.5" />
              <ellipse rx="14" ry="6.8" fill="#9c254b" />
              <path d="M-14 1Q0 14 14 1" stroke="#f87d94" strokeWidth="2.6" fill="none" />
            </g>
          ))
        }
      </Material>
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
