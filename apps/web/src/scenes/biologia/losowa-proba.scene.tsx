import "./dryf.css";
import { useState } from "react";
import { useScene } from "../kit/context";
import { plansza, szereg, kolo, tekst, linia, blekit, zloto, szary, linie, tlo, bialy } from "../kit/Plansza";
import { probki } from "./dryf";

const wielkosci = [4, 20, 100] as const;
const limit = 20;
export default function LosowaProba() {
  const {
    state: { wartosc },
  } = useScene();
  const [serie, ustawSerie] = useState<number[][]>(() => wielkosci.map(() => []));
  if (wartosc !== 0 && wartosc !== 1 && wartosc !== 2) throw Error("Nieznany rozmiar próby");
  const n = wielkosci[wartosc],
    wyniki = serie[wartosc]!;
  const ostatni = wyniki.at(-1);
  function losuj(ile: number) {
    const nowe = probki(n, ile, Math.random);
    ustawSerie((stare) => stare.map((s, i) => (i === wartosc ? [...s, ...nowe].slice(-limit) : s)));
  }
  const kolumny = Math.min(n, 20),
    odstep = Math.min(58, 420 / kolumny);
  return (
    <div className="dryf">
      <div className="dryf-wynik" aria-live="polite">
        {plansza(
          n === 4 ? "Próba · 4 kopie" : "Próba · " + n + " kopii",
          ostatni === undefined
            ? "Ile złotych kopii wypadnie?"
            : "Ostatnio · " + ostatni + " z " + n + " = " + (100 * ostatni) / n + "%",
          <>
            {szereg(n, (i) =>
              kolo(
                260 + ((i % kolumny) - (kolumny - 1) / 2) * odstep,
                109 + (Math.floor(i / kolumny) - (n / kolumny - 1) / 2) * 19,
                n === 4 ? 20 : 8,
                ostatni === undefined ? tlo : i < ostatni ? zloto : blekit,
                linie,
                1.5,
              ),
            )}
            {linia(285, 172, 285, 273, szary, 2, "4 6")}
            {serie.map((historia, i) => {
              const y = 188 + 36 * i;
              return (
                <g key={i}>
                  {tekst(43, y + 6, wielkosci[i]!, i === wartosc ? zloto : szary, 19)}
                  {linia(90, y, 480, y, linie, 2)}
                  {historia.map((ile, j) => (
                    <circle
                      key={j}
                      cx={90 + (390 * ile) / wielkosci[i]!}
                      cy={y + ((j % 3) - 1) * 6}
                      r={5}
                      fill={j === historia.length - 1 ? bialy : zloto}
                      opacity={j === historia.length - 1 ? 1 : 0.75}
                    />
                  ))}
                </g>
              );
            })}
            {szereg(3, (i) => tekst(90 + 195 * i, 303, i * 50 + "%", szary, 19))}
          </>,
          wyniki.length
            ? "Najmniejszy udział " +
                (100 * Math.min(...wyniki)) / n +
                "%, największy " +
                (100 * Math.max(...wyniki)) / n +
                "%."
            : "W puli wyjściowej oba kolory występują równie często.",
        )}
      </div>
      <div className="dryf-przyciski">
        <button className="btn btn-sm" type="button" onClick={() => losuj(1)}>
          Losuj raz
        </button>
        <button className="btn btn-sm" type="button" onClick={() => losuj(20)}>
          Losuj 20 razy
        </button>
      </div>
    </div>
  );
}
