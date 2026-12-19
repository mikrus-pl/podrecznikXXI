import { useState } from "react";
import { Select, number } from "./tools";
import "./matrices.css";

const customers = ["Ola", "Jan"] as const;
const goods = ["Bilet", "Kawa"] as const;
const cinemas = ["Park", "Port"] as const;
const amounts = [[2, 3], [3, 2]] as const;
const prices = [[5, 4], [2, 3]] as const;
const indices = [0, 1] as const;
type Index = (typeof indices)[number];

function bill(i: Index, k: Index) {
  return amounts[i][0] * prices[0][k] + amounts[i][1] * prices[1][k];
}

export function Bills() {
  const [row, setRow] = useState<Index>(0);
  const [column, setColumn] = useState<Index>(0);
  const [item, setItem] = useState(0);
  return (
    <>
      <Select label="Wyróżniony składnik" names={["Bilety", "Kawy"]} index={item} change={setItem}/>
      <div className="matrix-tables">
        <table>
          <caption>A · Ile sztuk?</caption>
          <thead>
            <tr><td />{goods.map(item => <th scope="col" key={item}>{item}</th>)}</tr>
          </thead>
          <tbody>
            {indices.map(i => (
              <tr key={i} data-active={i === row}>
                <th scope="row">{customers[i]}</th>
                {amounts[i].map((count, j) => <td key={j} className={i === row && j === item ? "matrix-factor" : undefined}>{count}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>B · Cena w zł</caption>
          <thead>
            <tr>
              <td />
              {indices.map(k => <th scope="col" key={k} data-active={column === k}>{cinemas[k]}</th>)}
            </tr>
          </thead>
          <tbody>
            {indices.map(j => (
              <tr key={j}>
                <th scope="row">{goods[j]}</th>
                {indices.map(k => <td key={k} data-active={k === column} className={k === column && j === item ? "matrix-factor" : undefined}>{prices[j][k]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>C · Razem w zł</caption>
          <thead>
            <tr><td />{cinemas.map(shop => <th scope="col" key={shop}>{shop}</th>)}</tr>
          </thead>
          <tbody>
            {indices.map(i => (
              <tr key={i}>
                <th scope="row">{customers[i]}</th>
                {indices.map(k => (
                  <td key={k}>
                    <button type="button" aria-pressed={i === row && k === column}
                      aria-label={`${customers[i]}, kino ${cinemas[k]}, ${bill(i, k)} zł`}
                      onClick={() => { setRow(i); setColumn(k); }}>
                      {bill(i, k)}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="matrix-result" aria-live="polite">
        {customers[row]} w kinie „{cinemas[column]}” · {goods[item]}<br/>
        A({row + 1},{item + 1}) × B({item + 1},{column + 1}) daje {amounts[row][item]! * prices[item]![column]} zł do C({row + 1},{column + 1}).
        <div>
          <b>{amounts[row][0]}</b> · <b>{prices[0][column]}</b>
          {" + "}
          <b>{amounts[row][1]}</b> · <b>{prices[1][column]}</b>
          {" = "}<strong>{bill(row, column)} zł</strong>
        </div>
      </div>
    </>
  );
}

export function SharedWork() {
  const [share, setShare] = useState(false);
  const [extra, setExtra] = useState(0);
  return (
    <>
      <div className="matrix-choices">
        <button type="button" aria-pressed={!share} onClick={() => setShare(false)}>Osobno</button>
        <button type="button" aria-pressed={share} onClick={() => setShare(true)}>Wspólny rachunek</button>
      </div>
      <Select label="Zamówienie Jana" names={["3 bilety", "4 bilety"]} index={extra} change={setExtra}/>
      <div className="matrix-work" aria-live="polite">
        <span>Ola</span><span><b>2 · 5</b> + <b>3 · 2</b> = 16</span>
        {share && <><span>Razem</span><span><b>5 · (5 + 2)</b>{extra ? " + 5" : ""} = {35 + 5 * extra}</span></>}
        <span>Jan</span>
        <span>{share ? <>{35 + 5 * extra} − 16</> : <><b>{3 + extra} · 5</b> + <b>2 · 2</b></>} = {19 + 5 * extra}</span>
        <strong>{share ? `3 mnożenia, ${extra + 2} dodawania i 1 odejmowanie` : "4 mnożenia i 2 dodawania"}</strong>
      </div>
      <p className="tensor-note">{extra ? "Teraz razem jest 6 biletów i 5 kaw. Po złożeniu pięciu par pozostaje jeden bilet za 5 zł. Wspólna metoda kosztuje dodatkowe dodawanie." : "W pięciu parach mieści się całe zamówienie. Sprawdź, co zmieni dodatkowy bilet Jana."}</p>
    </>
  );
}

const growth = [
  { name: "Pola wyniku", exponent: "2", power: 2, color: "var(--cyan)" },
  { name: "Granica z pracy", exponent: "9/4", power: 9 / 4, color: "var(--lime)" },
  { name: "Zwykła metoda", exponent: "3", power: 3, color: "var(--pink)" },
];

export function Growth() {
  const [doublings, setDoublings] = useState(4);
  const n = 2 ** doublings;
  return (
    <>
      <label>
        Bok tabeli n = {n}
        <input type="range" min={1} max={8} value={doublings}
          aria-label="Bok tabeli" aria-valuetext={String(n)}
          onChange={event => setDoublings(event.currentTarget.valueAsNumber)} />
      </label>
      <div className="matrix-growth" aria-live="polite">
        {growth.map(({ name, power, exponent, color }) => {
          const value = n ** power;
          return (
            <div key={name}>
              <span>{name} · n<sup>{exponent}</sup></span>
              <b style={{ color }}>
                {Number.isInteger(value) ? "" : "≈ "}{value.toLocaleString("pl-PL", { maximumFractionDigits: 2 })}
              </b>
              <div className="matrix-track"><div style={{ backgroundColor: color, width: `${100 * value / n ** 3}%` }} /></div>
            </div>
          );
        })}
      </div>
      <p className="tensor-note">Przy zmianie boku z {n / 2} na {n} środkowa wartość mnoży się przez 2² · ⁴√2 ≈ {number(2 ** 2.25, 3)}. Ten sam mnożnik dostaniesz w każdym kroku.</p>
      <small>Najdłuższy pasek zawsze oznacza n³. Porównujemy potęgi dla tego samego n.</small>
    </>
  );
}

export function Triangle() {
  const [i, setRow] = useState<Index>(0);
  const [j, setItem] = useState<Index>(0);
  const [k, setCinema] = useState<Index>(0);

  return (
    <>
      <div className="matrix-switches">
        <button type="button" onClick={() => setRow(i === 0 ? 1 : 0)}>i · {customers[i]}<span className="sr-only">, zmień osobę</span></button>
        <button type="button" onClick={() => setItem(j === 0 ? 1 : 0)}>j · {goods[j]}<span className="sr-only">, zmień produkt</span></button>
        <button type="button" onClick={() => setCinema(k === 0 ? 1 : 0)}>k · {cinemas[k]}<span className="sr-only">, zmień kino</span></button>
      </div>
      <svg className="matrix-diagram" viewBox="0 0 308 195" aria-hidden="true">
        <path d="M48 137 L154 38" stroke="var(--cyan)" />
        <path d="M48 137 H260" stroke="var(--lime)" />
        <path d="M154 38 L260 137" stroke="var(--pink)" />
        <text x="67" y="78" fill="var(--cyan)">i = {i + 1}</text>
        <text x="154" y="161" fill="var(--lime)">j = {j + 1}</text>
        <text x="241" y="78" fill="var(--pink)">k = {k + 1}</text>
        <circle cx="48" cy="137" r="24" />
        <circle cx="260" cy="137" r="24" />
        <circle cx="154" cy="38" r="24" />
        <text x="48" y="143">{amounts[i][j]}</text>
        <text x="260" y="143">{prices[j][k]}</text>
        <text x="154" y="44">{amounts[i][j] * prices[j][k]}</text>
        <text x="48" y="185">A({i + 1},{j + 1})</text>
        <text x="260" y="185">B({j + 1},{k + 1})</text>
        <text x="154" y="90">do C({i + 1},{k + 1})</text>
      </svg>
      <div className="matrix-sum" aria-live="polite">
        <span className="sr-only">Adres A({i + 1},{j + 1}), adres B({j + 1},{k + 1}), rachunek C({i + 1},{k + 1}). </span>
        {customers[i]}, kino „{cinemas[k]}” · {goods[j].toLowerCase()}
        <div>
          <strong>{amounts[i][j]} · {prices[j][k]} = {amounts[i][j] * prices[j][k]} zł</strong>
          {" z całych "}{bill(i, k)} zł
          <div>Do tego samego pola C trafia też {goods[1-j]!.toLowerCase()} · {amounts[i][1-j]! * prices[1-j]![k]} zł.</div>
        </div>
      </div>
    </>
  );
}

const lastSymbols = ["B", "D", "F"];
export function Petals() {
  const [third, setThird] = useState("B");
  const rows = [["A", "B", "C"], ["A", "D", "E"], ["A", third, "G"]];
  const partial = third !== "F";
  return (
    <>
      <div className="matrix-petals" aria-hidden="true">
        {rows.map((letters, i) => (
          <div key={i}>
            {letters.map((letter, j) => (
              <span key={j} className={j === 0 ? "core" : partial && letter === third ? "duplicate" : undefined}>
                {letter}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="matrix-choices" role="group" aria-label="Środkowa litera trzeciego zbioru">
        {lastSymbols.map(letter => (
          <button type="button" key={letter} aria-pressed={letter === third}
            onClick={() => setThird(letter)}>{letter}</button>
        ))}
      </div>
      <div className="matrix-sum" aria-live="polite">
        <div>Wspólne litery par · {[[0,1],[0,2],[1,2]].map(([a,b]) => `${a!+1} i ${b!+1} → ${rows[a!]!.filter(x => rows[b!]!.includes(x)).join(", ")}`).join("  ·  ")}</div>
        <span className="sr-only">Zbiory A B C, A D E i A {third} G. </span>
        {partial
          ? `Litera ${third} występuje tylko w dwóch zbiorach. Ta para ma wspólne A i ${third}, pozostałe pary tylko A.`
          : "Jest słonecznik! Każda para ma wspólną dokładnie literę A."}
      </div>
    </>
  );
}
