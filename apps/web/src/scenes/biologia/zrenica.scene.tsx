import { plansza, model, szereg, kolo, linia, strzalka, blekit, zloto, mieta, szary } from "../kit/Plansza";
export default model(0, 10, (przewaga) => {
  const promien = 52 + (przewaga - 5) * 6;
  const naZewnatrz = przewaga > 5;
  return plansza(
    "Mięśnie tęczówki",
    przewaga === 5 ? "Położenie wyjściowe" : naZewnatrz ? "Rozwieracz poszerza źrenicę" : "Zwieracz zwęża źrenicę",
    <>
      {kolo(260, 182, 117, "#174552", blekit)}
      {szereg(30, (i) => (
        <g transform={"rotate(" + i * 12 + " 260 182)"}>
          {linia(260, 75, 260, 182 - promien - 9, naZewnatrz ? zloto : blekit, 4)}
        </g>
      ))}
      {kolo(260, 182, promien, "#030511", przewaga < 5 ? zloto : mieta, 9)}
      <circle cx="260" cy="182" r="52" stroke={szary} strokeDasharray="5 6" strokeWidth="2" fill="none" />
      {przewaga !== 5 &&
        szereg(2, (i) => (
          <g transform={"rotate(" + i * 180 + " 260 182)"}>
            {strzalka(naZewnatrz ? 394 : 466, 182, naZewnatrz ? 466 : 394, 182, zloto, 6)}
          </g>
        ))}
    </>,
    "Strzałki pokazują kierunek zmiany względem położenia wyjściowego.",
  );
});
