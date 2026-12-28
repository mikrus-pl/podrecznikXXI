import { Naczynie } from "./Naczynie";
import { plansza, model, szereg, linia, wezel, bialy, zloto } from "../kit/Plansza";

export default model(1, 6, (reszty) => {
  const x = (i: number) => 260 + (i - (reszty - 1) / 2) * 76;
  return plansza(
    "Liczba wiązań peptydowych · " + (reszty - 1),
    reszty >= 3 ? "Wynik dodatni · fiolet" : "Brak fioletowego zabarwienia",
    <>
      {szereg(reszty - 1, (i) => linia(x(i), 117, x(i + 1), 117, zloto, 7))}
      {szereg(reszty, (i) => wezel(x(i), 117, String(i + 1), bialy, 22))}
      <Naczynie
        x={260}
        y={189}
        szerokosc={204}
        ciecz={reszty >= 3 ? ["#672298", "#a455dc", "#e7a3ff"] : ["#145299", "#248bcc", "#80d9ff"]}
      />
    </>,
  );
});
