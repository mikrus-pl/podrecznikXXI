import { Fragment, useState } from "react";
import { Bars, Gauge, Select } from "./tools";

export function PriceTest() {
  const [input, setInput] = useState(20);
  return <div className="tensor-stack">
    <Gauge label="Cena zasobów na wejściu" min={12} max={36} value={input} change={setInput} />
    <Bars max={36} rows={[{ label: "Wejście", n: input, text: String(input) }, { label: "Cel", n: 24, text: "24" }]} />
    <p className="tensor-note" aria-live="polite">
      {input < 24
        ? `Brakuje ${24 - input}. Cena musiałaby wzrosnąć z ${input} do 24, choć żaden lokalny krok liniowy nie potrafi jej podnieść. Taki układ jest wykluczony bez zaglądania do środka.`
        : input === 24
          ? "Ceny są równe, więc ten test nie zgłasza sprzeciwu. Nadal jednak nie daje gotowego przepisu, jak wykonać przekształcenie."
          : `Zapas ${input - 24} przechodzi ten jeden test. To jednak nie gwarantuje sukcesu – inna dozwolona wycena z widma mogłaby jeszcze zablokować takie przekształcenie.`}
    </p>
  </div>;
}

const odds = [1, 3, 5, 7, 9];
export function ProofScope() {
  const [general, setGeneral] = useState(false);
  const [[a, b], pick] = useState<[number, number]>([3, 5]);
  return <div className="tensor-stack">
    <Select label="Zakres formalnego wzoru" names={["Ta sama liczba (n + n)", "Dwie dowolne liczby (a + b)"]} index={Number(general)} change={(v) => setGeneral(!!v)} />
    <div className="tensor-split">
      <div className="tensor-stack">
        <div className="tensor-grid" style={{ gridTemplateColumns: "28px repeat(5,minmax(0,1fr))" }}>
          <span>+</span>{odds.map((v) => <span key={v}>{v}</span>)}
          {odds.map((row) => <Fragment key={row}><span>{row}</span>{odds.map((col) => (
            <button
              key={col}
              data-hit={general || row === col}
              aria-pressed={row === a && col === b}
              aria-label={`${row} plus ${col} to ${row + col}, ${general || row === col ? "objęte dowodem" : "poza dowodem"}`}
              onClick={() => pick([row, col])}
            >{row + col}</button>
          ))}</Fragment>)}
        </div>
        <p className="tensor-caption">Zielone pola pokazują pary objęte dowodem, a turkusowe pole to wybrana para. W tej próbce rozumowanie obejmuje {general ? 25 : 5} z 25 par.</p>
      </div>
      <div className="tensor-stack">
        <span className="tensor-kicker">Kliknij dowolną parę w tabeli</span>
        <div className="tensor-eq">{general ? "(2k + 1) + (2m + 1)" : "(2k + 1) + (2k + 1)"}<br />
          <strong>{general ? "= 2(k + m + 1)" : "= 2(2k + 1)"}</strong></div>
        <p aria-live="polite" className="tensor-note">{a} + {b} = {a + b}. {general
          ? `Można niezależnie dobrać k = ${(a - 1) / 2} oraz m = ${(b - 1) / 2}. Dowód obejmuje tę parę.`
          : a === b
            ? `W obu składnikach pasuje to samo k = ${(a - 1) / 2}. Sprawdź teraz parę poza przekątną, na przykład 3 + 5.`
            : "Suma faktycznie jest parzysta, ale ten dowód jej nie obejmuje – nie da się wybrać jednego k jednocześnie dla obu różnych składników."}</p>
      </div>
    </div>
    <p>Tabela od razu ujawnia różnicę między poprawnością rachunku a zakresem tezy. Dopiero osobne zmienne k i m obejmują wszystkie pary liczb nieparzystych, ponieważ suma k + m + 1 jest liczbą całkowitą, więc jej dwukrotność jest parzysta.</p>
  </div>;
}
