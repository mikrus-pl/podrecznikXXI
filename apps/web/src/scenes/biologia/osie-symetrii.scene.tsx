import {
  plansza,
  model,
  szereg,
  kolo,
  linia,
  krzywa,
  prostokat,
  tekst,
  bialy,
  blekit,
  zloto,
  fiolet,
  mieta,
} from "../kit/Plansza";

function Zwierze({ motyl, kontur }: { motyl: boolean; kontur: boolean }) {
  const brzeg = kontur ? zloto : blekit;
  const srodek = kontur ? "none" : "#285167";
  if (!motyl)
    return (
      <>
        {kolo(0, 0, 96, srodek, brzeg)}
        {szereg(8, (i) => (
          <g transform={"rotate(" + i * 45 + ")"}>{kolo(0, 67, 22, kontur ? "none" : fiolet, brzeg)}</g>
        ))}
      </>
    );
  return (
    <>
      {szereg(2, (i) => (
        <g transform={"scale(" + (i ? -1 : 1) + " 1)"}>
          {krzywa("M0 0C141 -177 128 35 64 12C144 103 41 125 0 0", brzeg, 2, srodek)}
          {kolo(69, -34, 17, kontur ? "none" : fiolet, brzeg)}
          {linia(0, -71, 24, -107, brzeg)}
        </g>
      ))}
      {prostokat(-13, -70, 26, 163, kontur ? "none" : mieta, 13, brzeg)}
      {kolo(0, -70, 21, kontur ? "none" : mieta, brzeg)}
    </>
  );
}
export default model(
  0,
  90,
  (kat, { odbicie }) => {
    if (typeof odbicie !== "boolean") throw Error("Brak ustawienia odbicia");
    const pasuje =
      kat === 0 ? "Oba odbicia pasują" : kat % 45 === 0 ? "Pasuje tylko meduza" : "Żadne odbicie nie pasuje";
    return plansza(
      "Oś obrócona o " + kat + "°",
      odbicie ? pasuje : "Przewidź, gdzie trafi głowa motyla",
      <>
        {szereg(2, (i) => (
          <g transform={"translate(" + (136 + i * 248) + " 163)"}>
            <Zwierze motyl={i === 1} kontur={false} />
            {odbicie && (
              <g transform={"rotate(" + 2 * kat + ") scale(-1 1)"}>
                <Zwierze motyl={i === 1} kontur />
              </g>
            )}
            <g transform={"rotate(" + kat + ")"}>{linia(0, -112, 0, 112, bialy, 3, "6 6")}</g>
            {tekst(0, 139, i ? "motyl" : "meduza", blekit)}
          </g>
        ))}
      </>,
    );
  },
  15,
);
