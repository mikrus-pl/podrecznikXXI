import { useState } from "react";
import { ParticleDiagram } from "./ParticleDiagram";
import type { Strand } from "./particles";
import { matrixWork } from "./models";
import { Aside } from "../lesson";
import { Select, number } from "./tools";
import "./matrices.css";

const stars = ["G1", "G2"] as const;
const bands = ["Błękit", "Czerwień"] as const;
const filters = ["F1", "F2"] as const;
const spectra = [
  [2, 3],
  [3, 2],
] as const;
const transmission = [
  [5, 4],
  [2, 3],
] as const;
const indices = [0, 1] as const;
type Index = (typeof indices)[number];

function signal(i: Index, k: Index) {
  return spectra[i][0] * transmission[0][k] + spectra[i][1] * transmission[1][k];
}

// Kolejność obiegu wyznacza zewnętrzną stronę każdego boku. Filtr i widmo wskazują to samo pasmo.
const triangle: readonly Strand[] = [
  {
    points: [
      [72, 366],
      [280, 56],
    ],
    color: "mint",
  },
  {
    points: [
      [280, 56],
      [488, 366],
    ],
    color: "rose",
    reverse: true,
  },
  {
    points: [
      [488, 366],
      [72, 366],
    ],
    color: "gold",
  },
];

export function Observations() {
  const [row, setRow] = useState<Index>(0);
  const [column, setColumn] = useState<Index>(0);
  const [item, setItem] = useState(0);
  const productValue = spectra[row][item]! * transmission[item]![column];
  return (
    <>
      <Select label="Wyróżnione pasmo" names={[...bands]} index={item} change={setItem} />
      <div className="matrix-tables">
        <table>
          <caption>A · Widma w dziesiątkach jednostek</caption>
          <thead>
            <tr>
              <td />
              {bands.map((band) => (
                <th scope="col" key={band}>
                  {band}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {indices.map((i) => (
              <tr key={i} data-active={i === row}>
                <th scope="row">{stars[i]}</th>
                {spectra[i].map((count, j) => (
                  <td key={j} className={i === row && j === item ? "matrix-factor" : undefined}>
                    {count}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>B · Ile z 10 przechodzi?</caption>
          <thead>
            <tr>
              <td />
              {indices.map((k) => (
                <th scope="col" key={k} data-active={column === k}>
                  {filters[k]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {indices.map((j) => (
              <tr key={j}>
                <th scope="row">{bands[j]}</th>
                {indices.map((k) => (
                  <td
                    key={k}
                    data-active={k === column}
                    className={k === column && j === item ? "matrix-factor" : undefined}
                  >
                    {transmission[j][k]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>C · Sygnał w jednostkach</caption>
          <thead>
            <tr>
              <td />
              {filters.map((filter) => (
                <th scope="col" key={filter}>
                  {filter}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {indices.map((i) => (
              <tr key={i}>
                <th scope="row">{stars[i]}</th>
                {indices.map((k) => (
                  <td key={k}>
                    <button
                      type="button"
                      aria-pressed={i === row && k === column}
                      aria-label={`${stars[i]}, filtr ${filters[k]}, sygnał ${signal(i, k)}`}
                      onClick={() => {
                        setRow(i);
                        setColumn(k);
                      }}
                    >
                      {signal(i, k)}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="matrix-result" aria-live="polite">
        {stars[row]} przez filtr {filters[column]} · {bands[item]!.toLowerCase()}
        <br />
        Pole A({row + 1},{item + 1}) × pole B({item + 1},{column + 1}) daje {productValue} jednostek w C({row + 1},
        {column + 1}).
        <div>
          <b>{spectra[row][0]}</b> · <b>{transmission[0][column]}</b>
          {" + "}
          <b>{spectra[row][1]}</b> · <b>{transmission[1][column]}</b>
          {" = "}
          <strong>{signal(row, column)}</strong>
        </div>
      </div>
      <p className="tensor-note">
        W każdym z czterech pól oddzielnie liczymy wkład błękitu i czerwieni. W sumie to{" "}
        <strong>4 · 2 = 8 mnożeń</strong>.
      </p>
    </>
  );
}

const count = new Intl.NumberFormat("pl-PL");
export function WorkComparison() {
  const [levels, setLevels] = useState(1);
  const { n, ordinary, strassen } = matrixWork(levels);
  const difference = ordinary.products + ordinary.sums - strassen.products - strassen.sums;
  return (
    <div className="work-comparison">
      <label>
        Rozmiar macierzy{" "}
        <span>
          {n} × {n}
        </span>
        <input
          type="range"
          min={1}
          max={12}
          value={levels}
          aria-valuetext={`${n} na ${n}`}
          onChange={(event) => setLevels(event.currentTarget.valueAsNumber)}
        />
      </label>
      <div className="matrix-choices">
        {[1, 2, 9, 10, 12].map((power) => (
          <button key={power} type="button" aria-pressed={levels === power} onClick={() => setLevels(power)}>
            n = {2 ** power}
          </button>
        ))}
      </div>
      <table>
        <caption>Liczba działań na pojedynczych liczbach</caption>
        <thead>
          <tr>
            <th scope="col">Działania</th>
            <th scope="col">Zwykła metoda</th>
            <th scope="col">Strassen</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Mnożenia</th>
            <td>{count.format(ordinary.products)}</td>
            <td>{count.format(strassen.products)}</td>
          </tr>
          <tr>
            <th scope="row">Dodawania i odejmowania</th>
            <td>{count.format(ordinary.sums)}</td>
            <td>{count.format(strassen.sums)}</td>
          </tr>
          <tr>
            <th scope="row">Razem</th>
            <td>{count.format(ordinary.products + ordinary.sums)}</td>
            <td>{count.format(strassen.products + strassen.sums)}</td>
          </tr>
        </tbody>
      </table>
      <output aria-live="polite">
        Przy boku {n} metoda Strassena wymaga o <strong>{count.format(Math.abs(difference))}</strong> działań{" "}
        {difference > 0 ? "mniej" : "więcej"}.
      </output>
      <p className="tensor-note">
        W każdym podziale powstaje 7 mniejszych mnożeń i 18 sum lub różnic bloków. Na pierwszym poziomie każdy blok
        ma {count.format((n / 2) ** 2)} pól.{" "}
        {levels > 1
          ? "Każde z siedmiu mnożeń dzielimy dalej, aż do pojedynczych liczb."
          : "Bloki są już pojedynczymi liczbami."}
      </p>
    </div>
  );
}

const growth = [
  { name: "Liczba pól wyniku", exponent: "2", power: 2, color: "var(--cyan)" },
  { name: "Wykładnik z preprintu", exponent: "9/4", power: 9 / 4, color: "var(--ok)" },
  { name: "Metoda Strassena", exponent: "log₂ 7", power: Math.log2(7), color: "var(--amber)" },
  { name: "Szkolny sposób", exponent: "3", power: 3, color: "var(--pink)" },
];

export function Growth() {
  const [doublings, setDoublings] = useState(4);
  const n = 2 ** doublings;
  return (
    <>
      <label>
        Rozmiar tabeli: n = {n} (czyli {n} × {n} liczb)
        <input
          type="range"
          min={1}
          max={8}
          value={doublings}
          aria-label="Rozmiar tabeli n"
          aria-valuetext={`${n} na ${n}`}
          onChange={(event) => setDoublings(event.currentTarget.valueAsNumber)}
        />
      </label>
      <div className="matrix-growth" aria-live="polite">
        {growth.map(({ name, power, exponent, color }) => {
          const value = n ** power;
          const rounded = Math.round(value);
          const isExact = Math.abs(value - rounded) < 1e-6;
          return (
            <div key={name}>
              <span>
                {name} · n<sup>{exponent}</sup>
              </span>
              <b style={{ color }}>
                {isExact ? "" : "≈ "}
                {(isExact ? rounded : value).toLocaleString("pl-PL", { maximumFractionDigits: 2 })}
              </b>
              <div className="matrix-track">
                <div style={{ backgroundColor: color, width: `${(100 * value) / n ** 3}%` }} />
              </div>
            </div>
          );
        })}
      </div>
      <p className="tensor-note">
        Po zmianie boku z {n / 2} na {n} liczba mnożeń w zwykłej metodzie rośnie <strong>8×</strong>, u Strassena{" "}
        <strong>7×</strong>, a potęga n<sup>9/4</sup> <strong>2² · ⁴√2 ≈ {number(2 ** 2.25, 3)}×</strong>. Ten sam
        mnożnik działa w każdym kroku.
      </p>
      <small>
        Najdłuższy pasek zawsze odpowiada szkolnemu n³. Zestawiamy same tempa wzrostu (potęgi n) bez stałych
        czynników konkretnego programu.
      </small>
    </>
  );
}

export function Triangle() {
  const [i, setRow] = useState<Index>(0);
  const [j, setItem] = useState<Index>(1);
  const [k, setFilter] = useState<Index>(0);

  const [highlight, setHighlight] = useState<Strand["color"]>();
  const address = 4 * i + 2 * j + k;
  return (
    <>
      <div className="matrix-switches" role="group" aria-label="Wybierz wartości indeksów i, j, k">
        <button
          type="button"
          onClick={() => {
            setRow(i === 0 ? 1 : 0);
            setHighlight("mint");
          }}
        >
          i (gwiazda) · {stars[i]}
          <span className="sr-only">, zmień gwiazdę</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setItem(j === 0 ? 1 : 0);
            setHighlight("gold");
          }}
        >
          j (pasmo) · {bands[j]}
          <span className="sr-only">, zmień pasmo</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setFilter(k === 0 ? 1 : 0);
            setHighlight("rose");
          }}
        >
          k (filtr) · {filters[k]}
          <span className="sr-only">, zmień filtr</span>
        </button>
      </div>
      <ParticleDiagram
        width={560}
        height={503}
        className="matrix-diagram"
        strands={triangle}
        large
        signal={address}
        focus={highlight}
      >
        <text x="280" y="30" data-active={highlight === "mint" || highlight === "rose"}>
          C({i + 1},{k + 1})
        </text>
        <text x="280" y="203" className="matrix-amount">
          +{spectra[i][j] * transmission[j][k]}
        </text>
        <text x="72" y="423" className="matrix-amount">
          {spectra[i][j]} × 10
        </text>
        <text x="488" y="423" className="matrix-amount">
          {transmission[j][k]}/10
        </text>
        <text x="72" y="468" data-active={highlight === "mint" || highlight === "gold"}>
          A({i + 1},{j + 1})
        </text>
        <text x="488" y="468" data-active={highlight === "gold" || highlight === "rose"}>
          B({j + 1},{k + 1})
        </text>
        <text x="90" y="184" fill="var(--cyan)">
          i = {i + 1}
        </text>
        <text x="280" y="325" fill="var(--amber)">
          j = {j + 1}
        </text>
        <text x="470" y="184" fill="var(--pink)">
          k = {k + 1}
        </text>
      </ParticleDiagram>
      <div className="matrix-sum" aria-live="polite">
        <span className="sr-only">
          Adres A({i + 1},{j + 1}), adres B({j + 1},{k + 1}), sygnał C({i + 1},{k + 1}).{" "}
        </span>
        {stars[i]}, filtr {filters[k]} · {bands[j].toLowerCase()}
        <div>
          <strong>
            {spectra[i][j]} · {transmission[j][k]} = {spectra[i][j] * transmission[j][k]}
          </strong>
          {" z łącznego sygnału "}
          {signal(i, k)}
          <div>
            Do tego samego pola C({i + 1},{k + 1}) doliczamy wkład drugiego pasma ({bands[1 - j]!.toLowerCase()})
            równy {spectra[i][1 - j]! * transmission[1 - j]![k]}.
          </div>
        </div>
      </div>
      <p className="tensor-note">
        {highlight === "mint"
          ? "Numer gwiazdy zmienia adresy A i C. Opis filtra w B pozostaje ten sam."
          : highlight === "gold"
            ? "Pasmo zmienia adresy A i B. Wynik dodajemy wciąż do tego samego pola C."
            : highlight === "rose"
              ? "Filtr zmienia adresy B i C. Widmo w A zostaje to samo."
              : "Zmień gwiazdę, pasmo lub filtr. Przyjrzyj się dwóm adresom na końcach wyróżnionego boku."}
      </p>
    </>
  );
}

const lastSymbols = ["B", "D", "F"];
export function Petals() {
  const [third, setThird] = useState("B");
  const rows = [
    ["A", "B", "C"],
    ["A", "D", "E"],
    ["A", third, "G"],
  ];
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
        {lastSymbols.map((letter) => (
          <button type="button" key={letter} aria-pressed={letter === third} onClick={() => setThird(letter)}>
            Litera {letter}
          </button>
        ))}
      </div>
      <div className="matrix-sum" aria-live="polite">
        <div>
          Części wspólne par ·{" "}
          {[
            [0, 1],
            [0, 2],
            [1, 2],
          ]
            .map(
              ([a, b]) => `${a! + 1} i ${b! + 1} → {${rows[a!]!.filter((x) => rows[b!]!.includes(x)).join(", ")}}`,
            )
            .join("  ·  ")}
        </div>
        <span className="sr-only">Zbiory A B C, A D E i A {third} G. </span>
        {partial
          ? `To jeszcze nie słonecznik: litera ${third} powtarza się tylko w dwóch zbiorach, a brakuje jej w trzecim. Tylko jedna z trzech par ma dodatkową wspólną literę.`
          : "Jest słonecznik! Wszystkie trzy pary mają dokładnie ten sam wspólny środek {A}, a ich płatki {B, C}, {D, E} i {F, G} w ogóle się nie pokrywają."}
      </div>
    </>
  );
}

// Kolejność pól jest taka sama jak w trzech tabelach powyżej.
const signals = [
  {
    label: "G1 · F1",
    terms: [1, 4, -5, 7],
    explanation:
      "Gdy h rośnie o 1, iloczyn 1 rośnie o 4, iloczyn 5 o 5, a iloczyn 7 o 1. Piąty odejmujemy. Zmiana wynosi 4 − 5 + 1 = 0. Zmieniliśmy F2, więc właśnie tak powinien zachować się wynik dla F1.",
  },
  {
    label: "G1 · F2",
    terms: [3, 5],
    explanation:
      "Gdy h rośnie o 1, piąty iloczyn rośnie o 5, a trzeci maleje o 2. Razem przybywają 3 jednostki, bo na filtr padają trzy dziesiątki jednostek czerwieni.",
  },
  {
    label: "G2 · F1",
    terms: [2, 4],
    explanation:
      "Ani w drugim, ani w czwartym iloczynie nie występuje h. Tu brak wpływu F2 widać od razu. Porównaj to z wynikiem G1 dla tego samego filtra F1.",
  },
  {
    label: "G2 · F2",
    terms: [1, -2, 3, 6],
    explanation:
      "Gdy h rośnie o 1, pierwszy iloczyn rośnie o 4, a trzeci maleje o 2. Sygnał wzrasta o 2 jednostki. Tyle przewiduje widmo G2, w którym są dwie dziesiątki jednostek czerwieni.",
  },
];

export function Strassen() {
  const [selected, select] = useState(1);
  const [[a, b], [c, d]] = spectra;
  const [[e, f], [g, initial]] = transmission;
  const [h, setRed] = useState<number>(initial);
  const products = [
    { formula: "(a + d) × (e + h)", expression: `(${a} + ${d}) × (${e} + ${h})`, value: (a + d) * (e + h) },
    { formula: "(c + d) × e", expression: `(${c} + ${d}) × ${e}`, value: (c + d) * e },
    { formula: "a × (f − h)", expression: `${a} × (${f} − ${h})`, value: a * (f - h) },
    { formula: "d × (g − e)", expression: `${d} × (${g} − ${e})`, value: d * (g - e) },
    { formula: "(a + b) × h", expression: `(${a} + ${b}) × ${h}`, value: (a + b) * h },
    { formula: "(c − a) × (e + f)", expression: `(${c} − ${a}) × (${e} + ${f})`, value: (c - a) * (e + f) },
    { formula: "(b − d) × (g + h)", expression: `(${b} − ${d}) × (${g} + ${h})`, value: (b - d) * (g + h) },
  ];
  const { terms, label, explanation } = signals[selected]!;
  const values = terms.map((term) => products[Math.abs(term) - 1]!.value);
  const result = values.reduce((sum, value, i) => sum + Math.sign(terms[i]!) * value, 0);
  const sumOf = (items: number[]) =>
    items
      .map((item, i) => (terms[i]! < 0 ? " − " : i ? " + " : "") + (item < 0 ? `(${item})` : String(item)))
      .join("");
  return (
    <div className="tensor-stack">
      <Select label="Gwiazda i filtr" names={signals.map((b) => b.label)} index={selected} change={select} />
      <Aside title="Skąd biorą się liczby w nawiasach?">
        <p>
          W A kolejne wiersze odpowiadają gwiazdom. G1 daje w błękicie i czerwieni <b>a = {a}</b> i <b>b = {b}</b>{" "}
          dziesiątek jednostek światła. Dla G2 odczytujemy <b>c = {c}</b> i <b>d = {d}</b>.
        </p>
        <p>
          W B wiersze odpowiadają pasmom. Z dziesięciu jednostek błękitu filtry F1 i F2 przepuszczają <b>e = {e}</b>{" "}
          oraz <b>f = {f}</b>. Dla czerwieni przepuszczają <b>g = {g}</b> oraz <b>h = {h}</b>.
        </p>
        <p>
          W pierwszym nawiasie sumujemy błękit G1 i czerwień G2. Tej sumy nie zobaczymy w żadnym polu wyniku. Jest
          pośrednim składnikiem, który posłuży do odtworzenia dwóch pól.
        </p>
        <ol className="matrix-products">
          {products.map((product) => (
            <li key={product.formula}>{product.formula}</li>
          ))}
        </ol>
      </Aside>
      <ol className="matrix-products">
        {products.map((product, i) => {
          const add = terms.includes(i + 1);
          const subtract = terms.includes(-i - 1);
          return (
            <li key={product.formula} data-used={add || subtract}>
              <span>
                {product.expression} = {product.value}
              </span>
              <small>{add ? "dodaj" : subtract ? "odejmij" : ""}</small>
            </li>
          );
        })}
      </ol>
      <output aria-live="polite">
        <b>{label}</b> · {sumOf(values)} = <strong>{result}</strong>
      </output>
      <label>
        Filtr F2 przepuszcza {h} z 10 jednostek czerwieni (h = {h})
        <input
          type="range"
          min={initial}
          max={initial + 4}
          value={h}
          aria-valuetext={`${h} z 10`}
          onChange={(event) => setRed(event.currentTarget.valueAsNumber)}
        />
      </label>
      <p className="tensor-note">{explanation}</p>
    </div>
  );
}
