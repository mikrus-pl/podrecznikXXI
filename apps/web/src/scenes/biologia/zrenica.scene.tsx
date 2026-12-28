import { plansza, model, szereg, kolo, linia, strzalka, blekit, zloto, mieta } from "../kit/Plansza";
import { Material } from "../kit/Material";

export default model(0, 10, (przewaga) => {
  const promien = 52 + (przewaga - 5) * 6;
  const naZewnatrz = przewaga > 5;
  return plansza(
    "Mięśnie tęczówki",
    przewaga === 5 ? "Położenie wyjściowe" : naZewnatrz ? "Rozwieracz poszerza źrenicę" : "Zwieracz zwęża źrenicę",
    <>
      <Material rodzaj="kula" barwy={["#226b72", "#135064", "#0a192e"]}>
        {(teczowka) => kolo(260, 182, 117, teczowka, "#397388", 3)}
      </Material>
      <g transform="translate(260 182)">
        {szereg(30, (i) => (
          <g transform={`rotate(${i * 12})`}>
            <path
              d={`M-8 -110 Q-2 -90 -6 ${-promien - 4} M6 -107 L4 ${-promien - 8}`}
              fill="none"
              stroke="#90ded0"
              strokeOpacity=".31"
              strokeWidth="2"
            />
            {linia(0, -107 + (i % 3) * 2, 0, -promien - 9, naZewnatrz ? zloto : blekit, 4)}
          </g>
        ))}
        {kolo(0, 0, promien, "#030511", przewaga < 5 ? zloto : mieta, 9)}
        {przewaga !== 5 && (
          <>
            {kolo(0, 0, 52, "none", "#0b172b", 5)}
            <circle r="52" stroke="#f1f0fa" strokeDasharray="5 6" strokeWidth="2.5" fill="none" />
          </>
        )}
        {przewaga !== 5 &&
          szereg(2, (i) => (
            <g transform={`rotate(${i * 180})`}>
              {strzalka(naZewnatrz ? 134 : 206, 0, naZewnatrz ? 206 : 134, 0, zloto, 6)}
            </g>
          ))}
      </g>
    </>,
    przewaga === 5
      ? "Źrenica w położeniu wyjściowym."
      : "Przerywany okrąg pokazuje wyjściową wielkość źrenicy. Strzałki pokazują kierunek zmiany.",
  );
});
