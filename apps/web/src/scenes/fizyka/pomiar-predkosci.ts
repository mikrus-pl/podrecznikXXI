// W danych lekcji odległość wyrażamy w dm, czas w dziesiątych częściach sekundy.
// Iloraz ma dokładnie jedną cyfrę przed przecinkiem w całym zakresie suwaka.
export function pomiar(wozek: boolean, dokladniej: boolean, zmiana: number, cyfry: number) {
  const droga = wozek ? 125 : 250;
  const czas = wozek ? 42 : 190;
  const miejsca = Number(wozek) + Number(dokladniej);
  const zapis = (wartosc: number) => (wartosc / 10).toFixed(miejsca).replace(".", ",");
  const proba = czas + Math.round(zmiana * 10);
  const rozwiniecie = (t: number) => {
    const mnoznik = 10_000_000;
    const liczba = Math.floor(droga * mnoznik / t).toString();
    return liczba[0] + "," + liczba.slice(1) + (droga * mnoznik % t === 0 ? "" : "…");
  };
  const zaokraglone = Math.round(droga * 10 ** (cyfry - 1) / czas).toString();
  return {
    droga: zapis(droga), czas: zapis(czas), czasProby: (proba / 10).toFixed(1).replace(".", ","),
    iloraz: rozwiniecie(czas), ilorazProby: rozwiniecie(proba),
    wynik: cyfry === 1 ? zaokraglone : zaokraglone[0] + "," + zaokraglone.slice(1),
    cel: dokladniej ? 3 : 2,
  };
}
