import { useState } from "react";

const gamety = ["D", "d"];
export default function DziedziczenieSiersci() {
  const [pole, wybierz] = useState(3);
  return (
    <div className="punnett" role="group" aria-label="Dziedziczenie długości sierści. Wybierz wynik krzyżówki.">
      <span>×</span>
      {gamety.map(g => <strong key={g} className={pole % 2 === gamety.indexOf(g) ? "chosen" : ""}>{g}</strong>)}
      {gamety.map((a, i) => (
        <div key={a} className="punnett-row">
          <strong className={Math.floor(pole / 2) === i ? "chosen" : ""}>{a}</strong>
          {gamety.map((b, j) => {
            const n = 2 * i + j;
            const genotyp = i === 1 && j === 0 ? "Dd" : a + b;
            return (
              <button key={b} type="button" aria-pressed={pole === n} onClick={() => wybierz(n)}
                aria-label={`Gamety ${a} i ${b}, genotyp ${genotyp}, sierść ${n === 3 ? "długa" : "krótka"}`}>
                {genotyp}<small>{n === 3 ? "długa" : "krótka"}</small>
              </button>
            );
          })}
        </div>
      ))}
      <output>Gamety {gamety[Math.floor(pole / 2)]} i {gamety[pole % 2]} · szansa na to pole 25%</output>
    </div>
  );
}
