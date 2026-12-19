import { fmt, Pomiar, useLiczba } from "./rozszerzenie/pomiar";
import { pomiarRamki } from "./rozszerzenie/pola";
import { Ramka } from "./rozszerzenie/ramka";

export default function RamkaWPolu() {
  const x = useLiczba("polozenie");
  const { zwrot, mWb } = pomiarRamki(x);
  const prad = zwrot === 0 ? "I = 0" : zwrot === 1 ? "I  ↺" : "I  ↻";
  return (
    <Pomiar opis="Ramka przesuwa się w prawo, pole skierowane w głąb ekranu. Prąd zależy od nachylenia wykresu modułu strumienia"
      wzor={`t = ${fmt(x / 50, 2)} s`} wynik={`|Φ| = ${fmt(mWb)} mWb`}
      lewy={zwrot === null ? "granica pola" : `|ℰ| = ${80 * Math.abs(zwrot)} mV`}
      prawy={zwrot === null ? "zmiana etapu" : prad}>
      <Ramka x={x}/>
    </Pomiar>
  );
}
