import { useState } from "react";
import {
  model,
  plansza,
  szereg,
  etykieta,
  tekst,
  krzywa,
  prostokat,
  szary,
  zielen,
  blekit,
  roz,
  zloto,
} from "../kit/Plansza";
import { Proba } from "./Proba";

const tlenki = [
  { wzor: "CaO", kwas: true, zasada: false },
  { wzor: "SiO₂", kwas: false, zasada: true },
  { wzor: "Al₂O₃", kwas: true, zasada: true },
  { wzor: "CO", kwas: false, zasada: false },
];
function Proby({ tlenek }: { tlenek: (typeof tlenki)[number] }) {
  const [proby, zmien] = useState<number[]>([]);
  const { kwas, zasada, wzor } = tlenek;
  const klasyfikacja = kwas ? (zasada ? "amfoteryczny" : "zasadowy") : zasada ? "kwasowy" : "obojętny";
  const wynik =
    proby.length === 2
      ? "Tlenek " + klasyfikacja
      : proby.length === 1
        ? "Sprawdź też drugą próbkę"
        : "Wybierz pierwszą próbę";
  const wyniki = [kwas, zasada].map((ok, i) => (proby.includes(i) ? (ok ? "reakcja" : "brak reakcji") : "?"));
  return (
    <Proba
      pytanie="Pokaż lub ukryj wynik próby"
      opcje={["Z HCl", "Z NaOH"]}
      wybrane={proby}
      wybierz={(i) => zmien(proby.includes(i) ? proby.filter((x) => x !== i) : [...proby, i])}
    >
      {plansza(
        "Dwie osobne próbki · " + wzor,
        wynik,
        <>
          {szereg(2, (i) => {
            const c = i ? blekit : roz,
              znany = proby.includes(i);
            return (
              <g transform={"translate(" + (136 + 248 * i) + " 0)"}>
                {etykieta(0, 91, 178, i ? "NaOH" : "HCl", c)}
                {krzywa("M-64 138V233H64V138", szary, 3)}
                {prostokat(-60, 170, 120, 59, c + "30", 2)}
                {tekst(0, 204, wzor, zloto, 23, 700)}
                {tekst(0, 282, wyniki[i]!, znany && [kwas, zasada][i] ? zielen : szary, 24, 600)}
              </g>
            );
          })}
        </>,
        "Z HCl " + wyniki[0] + ". Z NaOH " + wyniki[1],
      )}
    </Proba>
  );
}
export default model(0, tlenki.length - 1, (indeks) => <Proby key={indeks} tlenek={tlenki[indeks]!} />);
