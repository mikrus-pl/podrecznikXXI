import { plansza, model, szereg, kolo, linia, tlo, blekit, zloto } from "../kit/Plansza";

export default model(0, 4, (etap) => {
  const n = 2 ** etap;
  return plansza(
    "Liczba komórek · " + n,
    etap ? "Jedna komórka · 1/" + n + " objętości" : "Cała objętość w jednej komórce",
    <>
      {kolo(260, 182, 114, "#2c6071", blekit, 3)}
      {etap > 0 &&
        szereg(n, (i) => {
          const a = (2 * Math.PI * i) / n;
          return linia(260, 182, 260 + 114 * Math.cos(a), 182 + 114 * Math.sin(a), tlo, 4);
        })}
      {szereg(n, (i) => {
        const a = (2 * Math.PI * (i + 0.5)) / n;
        return kolo(260 + (etap ? 78 : 0) * Math.cos(a), 182 + (etap ? 78 : 0) * Math.sin(a), etap ? 8 : 17, zloto);
      })}
    </>,
  );
});
