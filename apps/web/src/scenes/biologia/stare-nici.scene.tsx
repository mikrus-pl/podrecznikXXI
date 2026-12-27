import { plansza, model, szereg, tekst, linia, szary, blekit, zloto } from "../kit/Plansza";

export default model(0, 3, (runda) => {
  const n = 2 ** runda;
  return plansza(
    "Replikacja semikonserwatywna",
    runda === 0 ? "Obie nici w jednej cząsteczce" : "Pierwotna nić w 2 z " + n + " cząsteczek",
    <>
      {szereg(n, (i) => (
        <g transform={"translate(" + (260 + (i - (n - 1) / 2) * 60) + " 0)"}>
          {szereg(10, (j) => linia(-10, 91 + j * 16, 10, 91 + j * 16, szary, 3))}
          {linia(-11, 80, -11, 247, i < 2 ? zloto : blekit, 7)}
          {linia(11, 80, 11, 247, !runda ? zloto : blekit, 7)}
        </g>
      ))}
      {tekst(260, 296, "złote nici pochodzą z początku", zloto)}
    </>,
  );
});
