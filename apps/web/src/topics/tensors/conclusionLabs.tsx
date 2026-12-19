
import { Fragment, useState } from "react";
import { Bars, Gauge, Select } from "./tools";

export function PriceTest() {
  const [input, setInput] = useState(20);
  return <div className="tensor-stack">
    <Gauge label="Cena zasobów na wejściu" min={12} max={36} value={input} change={setInput}/>
    <Bars max={36} rows={[{label:"Wejście", n:input, text:String(input)},{label:"Cel",n:24,text:"24"}]}/>
    <p className="tensor-note" aria-live="polite">
      {input < 24 ? `Brakuje ${24-input}. Cena musiałaby wzrosnąć, choć na żadnym kroku nie wolno jej podnieść. Ta metoda jest wykluczona.` :
        input === 24 ? "Równość spełnia warunek. Nadal nie mamy przepisu na wykonanie operacji." :
        `Zapas ${input-24} przechodzi ten jeden test. Inna dozwolona wycena mogłaby jeszcze wykluczyć przekształcenie.`}
    </p>
  </div>;
}

const odds = [1,3,5,7,9];
export function ProofScope() {
  const [general, setGeneral] = useState(false);
  const [[a,b], pick] = useState<[number,number]>([3,5]);
  return <div className="tensor-stack">
    <Select label="Zakres rozumowania" names={["Ta sama liczba","Dwie dowolne liczby"]} index={Number(general)} change={v => setGeneral(!!v)}/>
    <div className="tensor-split">
      <div className="tensor-stack">
        <div className="tensor-grid" style={{gridTemplateColumns:"28px repeat(5,minmax(0,1fr))"}}>
          <span>+</span>{odds.map(v=><span key={v}>{v}</span>)}
          {odds.map(row=><Fragment key={row}><span>{row}</span>{odds.map(col=>
            <button key={col} data-hit={general || row === col} aria-pressed={row === a && col === b}
              aria-label={`${row} plus ${col} to ${row + col}, ${general || row === col ? "objęte dowodem" : "poza dowodem"}`}
              onClick={() => pick([row,col])}>{row + col}</button>)}</Fragment>)}
        </div>
        <p className="tensor-caption">Zielone pola pokazują zakres dowodu. Niebieskie pole to Twój wybór. W próbce rozumowanie obejmuje {general ? 25 : 5} z 25 par.</p>
      </div>
      <div className="tensor-stack">
        <span className="tensor-kicker">Wybierz parę w tabeli</span>
        <div className="tensor-eq">{general ? "(2k + 1) + (2m + 1)" : "(2k + 1) + (2k + 1)"}<br/>
          <strong>{general ? "= 2(k + m + 1)" : "= 2(2k + 1)"}</strong></div>
        <p aria-live="polite" className="tensor-note">{a} + {b} = {a+b}. {general ?
          `Wybieramy niezależnie k = ${(a-1)/2} i m = ${(b-1)/2}. Wzór obejmuje tę parę.` : a === b ?
          `W obu składnikach k = ${(a-1)/2}. Co stanie się poza przekątną?` :
          "Suma jest parzysta, ale to rozumowanie jej nie obejmuje. Nie da się wybrać jednego k dla obu składników."}</p>
      </div>
    </div>
    <p>Tabela pomaga zauważyć lukę. Dowód dla wszystkich par daje rachunek z dowolnymi liczbami całkowitymi k i m. Suma k + m + 1 jest całkowita, więc jej dwukrotność jest parzysta.</p>
  </div>;
}
