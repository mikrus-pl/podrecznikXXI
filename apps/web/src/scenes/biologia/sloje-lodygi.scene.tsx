import { plansza, model, szereg, tekst, kolo, linia, zloto, mieta } from "../kit/Plansza";

// Te same punkty na obwodzie każdego roku. Starsze słoje zachowują kształt i pozycję.
function punkt(r: number, kat: number, kora = false) {
  const falowanie = 0.027 * Math.sin(3 * kat) + 0.018 * Math.sin(7 * kat) + 0.01 * Math.sin(11 * kat);
  const odleglosc = r * (1 + falowanie) + (kora ? 1.7 * Math.sin(31 * kat) : 0);
  return [odleglosc * Math.cos(kat), odleglosc * Math.sin(kat)] as const;
}

function obwod(r: number, kora = false) {
  return (
    Array.from({ length: 160 }, (_, i) => {
      const [x, y] = punkt(r, (i * Math.PI) / 80, kora);
      return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }).join("") + "Z"
  );
}

export default model(1, 6, (lata) => {
  const r = 19 + lata * 15;
  return plansza(
    "Przekrój łodygi",
    "Liczba słojów drewna · " + lata,
    <>
      <g transform="translate(184 180)">
        <path d={obwod(r + 14, true)} fill="#764232" stroke="#b37b5e" strokeWidth="1.5" />
        {szereg(50, (i) => {
          const kat = (i * Math.PI) / 25;
          const [x, y] = punkt(r + 6 + (i % 3), kat);
          const [x2, y2] = punkt(r + 13, kat + 0.025);
          return linia(x, y, x2, y2, "#45273a", 3);
        })}
        {szereg(lata, (i) => {
          const promien = r - i * 15;
          return (
            <>
              <path d={obwod(promien)} fill={i ? "#a96637" : "#c48928"} stroke="#63391f" strokeWidth="2" />
              <path d={obwod(promien - 4)} fill={i ? "#dfab70" : zloto} />
            </>
          );
        })}
        <g opacity=".32">
          {szereg(31, (i) => {
            const kat = (i * Math.PI * 2) / 31;
            const [x, y] = punkt(r - 2, kat);
            return linia(0, 0, x, y, "#fff3ce", 1.4);
          })}
        </g>
        {kolo(0, 0, 18, "#ffdfb1", "#94552c")}
        <path d={obwod(r)} fill="none" stroke={mieta} strokeWidth="4" />
        {linia(r, 0, 195, -76, mieta)}
        {kolo(r, 0, 4, mieta)}
        {linia(r - 9, 6, 199, 51, "#53342a", 5)}
        {linia(r - 9, 6, 199, 51, zloto, 3)}
        {kolo(r - 9, 6, 4.5, zloto, "#53342a")}
      </g>
      {tekst(405, 91, "kambium", mieta)}
      {tekst(401, 257, "nowy słój", zloto)}
    </>,
  );
});
