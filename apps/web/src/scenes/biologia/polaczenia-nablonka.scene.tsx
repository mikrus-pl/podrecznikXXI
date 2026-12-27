import {
  plansza,
  model,
  szereg,
  linia,
  strzalka,
  prostokat,
  wezel,
  kolo,
  tlo,
  blekit,
  roz,
  zloto,
  mieta,
} from "../kit/Plansza";
export default model(0, 2, (typ, { brak }) => {
  if (typeof brak !== "boolean") throw Error("Brak ustawienia połączenia");
  const odsun = typ === 1 && brak ? 25 : 0;
  const wynik = brak
    ? ["Otwarta droga między komórkami", "Komórki się rozchodzą", "Jon zostaje w pierwszej komórce"]
    : ["Uszczelnienie zatrzymuje drobinę", "Mocowanie przenosi siłę", "Jon przechodzi do drugiej komórki"];
  return plansza(
    ["Połączenie ścisłe", "Desmosom", "Połączenie szczelinowe"][typ]!,
    wynik[typ]!,
    <>
      {szereg(2, (i) => (
        <g transform={i ? "translate(520) scale(-1 1)" : ""}>
          <g transform={"translate(" + -odsun + " 0)"}>
            {prostokat(46, 93, 181, 197, "#1b3853", 22, blekit)}
            {typ === 1 && (
              <>
                {szereg(5, (j) => linia(65, 118 + j * 37, 197, 194, zloto))}
                {prostokat(192, 147, 18, 94, zloto)}
              </>
            )}
          </g>
          {typ === 1 && strzalka(189, 77, 51, 77, roz, 5)}
        </g>
      ))}
      {typ === 0 && (
        <>
          {strzalka(260, 72, 260, brak ? 247 : 105, roz)}
          {kolo(260, brak ? 264 : 119, 12, roz)}
          {!brak && linia(222, 144, 297, 144, mieta, 18)}
        </>
      )}
      {typ === 1 && !brak && szereg(4, (i) => linia(211, 161 + 22 * i, 310, 161 + 22 * i, roz, 7))}
      {typ === 2 && (
        <>
          {!brak && prostokat(201, 163, 118, 62, tlo, 8, mieta)}
          {strzalka(83, 194, brak ? 161 : 362, 194, zloto)}
          {wezel(brak ? 187 : 389, 194, "+", zloto, 21)}
        </>
      )}
    </>,
  );
});
