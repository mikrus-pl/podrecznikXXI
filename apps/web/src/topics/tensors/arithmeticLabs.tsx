import { useState } from "react";
import "./arithmetic.css";
import { ParticleDiagram } from "./ParticleDiagram";
import { Gauge, number, Select } from "./tools";

/** Powtarzające się czynniki są istotne zarówno dla odległości, jak i dla radykału. */
function factorsOf(n: number): number[] {
  const factors: number[] = [];
  for (let p = 2; p * p <= n; p++) {
    while (n % p === 0) {
      factors.push(p);
      n /= p;
    }
  }
  if (n > 1) factors.push(n);
  return factors;
}

const divisors = [2, 4, 8, 16, 32, 64];

export function TwoDistances() {
  const [x, setX] = useState(9);
  const difference = x - 1;
  const twos = factorsOf(difference).filter((p) => p === 2).length;
  const divisor = 2 ** twos;
  // Zgodność reszt kończy się przy pierwszej potędze dwójki, która nie dzieli różnicy.
  const split = 34 + twos * 36;
  const distance = divisor === 1 ? "1" : `1/${divisor}`;

  return (
    <>
      <label>Porównaj 1 z liczbą {x}
        <input type="range" min={2} max={65} value={x} onChange={(e) => setX(e.target.valueAsNumber)} />
      </label>
      <div className="tensor-choices" role="group" aria-label="Przykłady odległości od jedynki">
        {[2, 9, 65].map(value => (
          <button key={value} type="button" aria-pressed={x === value} onClick={() => setX(value)}>1 i {value}</button>
        ))}
      </div>
      <svg className="arith-plot" viewBox="0 0 328 140" aria-hidden="true">
        {[
          { title: "Na osi liczbowej", value: difference, ratio: difference / 64, color: "var(--cyan)" },
          { title: "W mierze 2-adycznej", value: distance, ratio: 1 / divisor, color: "var(--amber)" },
        ].map(({ title, value, ratio, color }, i) => (
          <g key={title} transform={`translate(12 ${24 + 70 * i})`}>
            <text>{title}</text>
            <text x="304" textAnchor="end" fill={color}>{value}</text>
            <path d="M0 18H304" stroke="var(--border-strong)" strokeWidth="2" />
            <path d={`M0 18h${304 * ratio}`} stroke={color} strokeWidth="3" />
            <circle cy="18" cx={304 * ratio} r="6" fill={color} />
            <g fontSize="12" fill="var(--muted)" transform="translate(0 40)">
              <text>0</text><text x="304" textAnchor="end">{i === 0 ? "64" : "1"}</text>
            </g>
          </g>
        ))}
      </svg>
      <ParticleDiagram className="arith-plot" width={328} height={118}
        label={`Przy dzieleniu przez ${2 * divisor} liczby 1 i ${x} po raz pierwszy dają różne reszty.`}
        strands={[
          { points: [[6, 48], [split, 48], [split + 34, 17], [294, 17]], color: "mint" },
          { points: [[6, 48], [split, 48], [split + 34, 79], [294, 79]], color: "rose" },
        ]}>
        {[...divisors, 128].map((n, i) => <g key={n} transform={`translate(${34 + 36 * i} 0)`}>
          <line y1="8" y2="94" stroke={n === 2 * divisor ? "var(--amber)" : "var(--topic-rule)"} strokeDasharray="2 4" />
          <text y="110" textAnchor="middle" fill={n === 2 * divisor ? "var(--amber)" : "var(--muted)"}>{n}</text>
        </g>)}
        <text x="322" y="22" textAnchor="end" fill="var(--cyan)">1</text>
        <text x="322" y="84" textAnchor="end" fill="var(--pink)">{x}</text>
        <circle cx={split} cy="48" r="3" fill="var(--amber)" />
      </ParticleDiagram>
      <p className="tensor-caption">Pod rysunkiem są kolejne dzielniki. Drogi rozchodzą się przy <strong>{2 * divisor}</strong>. To pierwszy dzielnik na tej liście, dla którego reszty są różne. Jedynka daje resztę 1, a {x} daje resztę {x % (2 * divisor)}.</p>
      <div className="tensor-grid arith-residues">
        <span>Dzielnik</span>{divisors.map((n) => <span key={n}>{n}</span>)}
        {[1, x].map((v) => <div key={v} style={{ display: "contents" }}><span>{v}</span>
          {divisors.map((n) => <b key={n} data-hit={x % n === 1}>{v % n}</b>)}</div>)}
      </div>
      <p className="tensor-caption">W każdej kolumnie widać reszty z dzielenia liczb 1 oraz {x}. Zielone pola oznaczają zgodność reszt. {divisor > 1 ? `Największa potęga dwójki, przy której reszty są zgodne, to ${divisor}.` : "Reszty różnią się już przy dzieleniu przez 2."}</p>
      <p aria-live="polite">
        Na zwykłej osi odległość wynosi {x} − 1 = {difference}. {twos === 0
          ? "Różnica jest nieparzysta, więc nie dzieli się przez 2."
          : <>Największa potęga dwójki dzieląca tę różnicę to 2<sup>{twos}</sup> = {divisor}.</>}
        {" "}W mierze 2-adycznej odległość wynosi <strong>{distance}</strong>.
      </p>
    </>
  );
}

export function SplitError() {
  const [q, setQ] = useState(3);
  const multiple = 2 ** q;
  return (
    <>
      <label>Potęga dwójki w pierwszym składniku błędu: q = {q} (czyli 2<sup>{q}</sup> = {multiple})
        <input type="range" min={1} max={6} value={q} onChange={(e) => setQ(e.target.valueAsNumber)} />
      </label>
      <p className="arith-equation">({multiple + 1} + 1/64) − 1 = <strong>{multiple} + 1/64</strong></p>
      <table className="arith-split-table" aria-label="Rozmiar obu składników błędu w dwóch miarach">
        <thead>
          <tr>
            <th>Składnik błędu</th>
            <th scope="col">Na zwykłej osi</th>
            <th scope="col">W mierze 2-adycznej</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Pierwszy: {multiple} = 2<sup>{q}</sup></th>
            <td data-size="big">{multiple} (duży)</td>
            <td data-size="small">1/{multiple} (mały)</td>
          </tr>
          <tr>
            <th scope="row">Drugi: 1/64 = 1/2<sup>6</sup></th>
            <td data-size="small">1/64 (mały)</td>
            <td data-size="big">64 (duży)</td>
          </tr>
        </tbody>
      </table>
      <p className="tensor-note">Zysk w jednej kolumnie (zielony) wymusza stratę w drugiej (różowy). Gdy zwiększamy q o 1, rozmiar 2-adyczny pierwszego składnika maleje o połowę, ale jego wartość na zwykłej osi się podwaja: {multiple} · (1/{multiple}) = 1.</p>
      <p aria-live="polite">Po połączeniu obu składników w jeden ułamek wychodzi {multiple * 64 + 1}/64. Licznik jest nieparzysty, więc mianownik 64 nie skraca się z żadną dwójką – łączny rozmiar 2-adyczny błędu nadal wynosi aż <strong>64</strong>.</p>
    </>
  );
}

const sums = [
  { a: 1, b: 8 },
  { a: 4, b: 5 },
  { a: 1, b: 80 },
  { a: 32, b: 49 },
] as const;

export function Radical() {
  const [pair, setPair] = useState<(typeof sums)[number]>(sums[0]);
  const { a, b } = pair;
  const [epsilon, setEpsilon] = useState(.1);
  const c = a + b;
  const primes = [...new Set(factorsOf(a * b * c))];
  const radical = primes.reduce((product, p) => product * p, 1);

  return (
    <>
      <div className="arith-buttons">
        {sums.map((item) => (
          <button type="button" key={item.a + "+" + item.b} aria-pressed={pair === item} onClick={() => setPair(item)}>
            {item.a} + {item.b}
          </button>
        ))}
      </div>
      <div className="arith-factors">
        {[a, b, c].map((n) => (
          <div key={n}>
            <span>{n}</span>
            {n === 1 ? <span>bez czynników pierwszych</span> : (
              <span>
                {factorsOf(n).map((p, i, factors) => (
                  <span key={i}>
                    {i > 0 && " · "}
                    {factors[i - 1] === p ? <s>{p}</s> : <b>{p}</b>}
                  </span>
                ))}
              </span>
            )}
          </div>
        ))}
      </div>
      <p aria-live="polite">
        {a} + {b} = <strong>{c}</strong>. Po skreśleniu powtórek (różowe przekreślenia) zostają różne czynniki pierwsze:
        {" "}{primes.join(" · ")} = <strong>{radical}</strong>.
        {" "}Suma c jest {c > radical ? "większa" : "mniejsza"} od radykału.
      </p>
      <Gauge label="Dodatkowy zapas w wykładniku: ε" min={.01} max={.5} step={.01} value={epsilon} change={setEpsilon} />
      <p className="tensor-note" aria-live="polite">Dla tej trójki iloraz c / rad(abc)<sup>1+ε</sup> wynosi około <strong>{number(c / radical ** (1 + epsilon), 4)}</strong>. Porównaj różne trójki przy ustalonym ε – hipoteza abc mówi, że jedna wspólna stała K ogranicza ten iloraz dla wszystkich nieskończenie wielu trójek naraz.</p>
    </>
  );
}

export function EulerProduct() {
  const [two, setTwo] = useState(4);
  const [three, setThree] = useState(3);
  const [five, setFive] = useState(1);
  const n = two * three * five;
  return (
    <>
      {[
        { prime: 2, powers: [1, 2, 4, 8, 16], selected: two, select: setTwo },
        { prime: 3, powers: [1, 3, 9, 27], selected: three, select: setThree },
        { prime: 5, powers: [1, 5, 25], selected: five, select: setFive },
      ].map(({ prime, powers, selected, select }) => (
        <div key={prime} className="arith-choice">
          Nawias dla liczby pierwszej {prime} (wybierz jedną potęgę)
          <div className="arith-buttons">
            {powers.map((power) => (
              <button type="button" key={power} aria-pressed={selected === power}
                aria-label={`Wybierz ${power} z potęg liczby ${prime}`} onClick={() => select(power)}>
                {power}
              </button>
            ))}
          </div>
        </div>
      ))}
      <p className="arith-equation" aria-live="polite">
        1/{two}² · 1/{three}² · 1/{five}² = <strong>1/{n}²</strong>
      </p>
      <p>Otrzymany wyraz sumy to 1/{n}². {n === 10
        ? "Świetnie: 10 = 2 · 5, więc z nawiasu trójek wystarczyło wybrać 1."
        : n === 18
          ? "Mamy 18 = 2 · 9. Spróbuj teraz zbudować 10 – co trzeba wybrać w wierszu dla trójki?"
          : "Spróbuj najpierw zbudować 18, a potem 10. Wybór 1 oznacza pominięcie danego czynnika pierwszego."}</p>
    </>
  );
}

// Pierwsze pięć dodatnich części urojonych, zaokrąglone do 3 miejsc (LMFDB).
const ordinates = [14.135, 21.022, 25.011, 30.425, 32.935];

export function CriticalLine() {
  const [tenths, setTenths] = useState(5);
  const [index, setIndex] = useState(0);
  const x = tenths / 10;
  const decimal = x.toLocaleString("pl");
  return (
    <>
      <svg className="arith-plot" viewBox="0 0 312 194" role="img"
        aria-label="Pas krytyczny między 0 a 1 oraz pierwsze pięć znanych zer funkcji dzeta Riemanna leżących na prostej o części rzeczywistej 1/2.">
        <rect x="56" y="8" width="200" height="158" fill="var(--surface-2)" />
        {[0, 10, 20, 30].map((y) => (
          <g transform={`translate(0 ${166 - 4.4 * y})`} key={y}>
            <text x="45" y="4" textAnchor="end">{y}</text>
            <path d="M56 0H256" stroke="var(--border)" />
          </g>
        ))}
        {[0, 0.5, 1].map((tick) => (
          <g key={tick} transform={`translate(${56 + 200 * tick} 0)`}>
            <path d="M0 8V166" stroke={tick === 0.5 ? "var(--ok)" : "var(--border-strong)"} strokeWidth={tick === 0.5 ? 2 : 1} />
            <text textAnchor="middle" y="186">{tick.toLocaleString("pl")}</text>
          </g>
        ))}
        {ordinates.map((y, i) => (
          <circle
            key={y}
            cx="156"
            cy={166 - 4.4 * y}
            r={i === index ? 6 : 4}
            stroke={i === index ? "var(--text)" : "none"}
            strokeWidth={i === index ? 1.5 : 0}
            fill="var(--ok)"
          />
        ))}
        <g transform={`translate(${56 + 200 * x} 118)`} stroke="var(--pink)" strokeWidth="3">
          <path d="M-6 -6L6 6M6 -6L-6 6" />
        </g>
      </svg>
      <Select label="Podświetl znane zero na zielonej prostej krytycznej" names={["1", "2", "3", "4", "5"]} index={index} change={setIndex} />
      <p className="tensor-note">Znane zero nr {index + 1}: ½ + {number(ordinates[index]!, 3)}i. Różowy krzyżyk × to niezależny punkt próbny – przesuwanie go nie zmienia położenia prawdziwych zer.</p>
      <label>Poziome położenie punktu próbnego ×: Re(s) = {decimal}
        <input type="range" min={1} max={9} value={tenths} onChange={(e) => setTenths(e.target.valueAsNumber)} />
      </label>
      <p aria-live="polite">
        {tenths === 5
          ? "Punkt próbny leży dokładnie na prostej krytycznej Re(s) = 0,5. Według hipotezy Riemanna każde nietrywialne zero leży na tej prostej."
          : "Gdyby w tym miejscu naprawdę znajdowało się zero funkcji dzeta, obaliłoby to hipotezę Riemanna. Na razie przesuwamy tylko próbny znacznik."}
      </p>
    </>
  );
}

export function ProductRule() {
  const [index, setIndex] = useState(0);
  const n = [12, 18, 45, 60][index]!;
  const factors = factorsOf(n);
  const denominators = [2, 3, 5].map((p) => p ** factors.filter((v) => v === p).length);
  return <div className="tensor-stack">
    <Select label="Wybierz liczbę" names={["12", "18", "45", "60"]} index={index} change={setIndex} />
    <p className="tensor-eq">{n} = {factors.join(" · ")}</p>
    <div className="tensor-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
      {[2, 3, 5].map((p) => <span key={p}>miara {p}-adyczna</span>)}
      {denominators.map((d, i) => <b key={i} data-hit={d > 1}>{d === 1 ? 1 : "1/" + d}</b>)}
    </div>
    <p className="tensor-note">Iloczyn wszystkich miar: {n} · {denominators.map((d) => (d === 1 ? "1" : `1/${d}`)).join(" · ")} · 1 · … = <strong>1</strong>. Każdy czynnik pierwszy w liczniku ma swój dokładny odpowiednik w mianowniku, a pozostałe liczby pierwsze wnoszą jedynki.</p>
  </div>;
}

export function Relation() {
  const [index, setIndex] = useState(0);
  return <div className="tensor-stack">
    <Select label="Wybierz drugą liczbę y" names={["5 − π", "π²", "e"]} index={index} change={setIndex} />
    <p className="tensor-eq">x = π &nbsp;·&nbsp; y = {["5 − π", "π²", "e"][index]}</p>
    <p className="tensor-note" aria-live="polite">{[
      "Wielomian x + y − 5 = π + (5 − π) − 5 = 0. Mimo że obie liczby z osobna są przestępne, łączy je proste równanie.",
      "Wielomian y − x² = π² − π² = 0. Wystarczy znaleźć jeden niezerowy wielomian o całkowitych współczynnikach, by wykazać zależność algebraiczną.",
      "Żaden z tych prostych testów nie rozstrzyga losu pary (π, e). Niezależność algebraiczna wymaga wykluczenia wszystkich nieskończenie wielu niezerowych wielomianów – samych przybliżeń dziesiętnych nigdy tu nie wystarczy.",
    ][index]}</p>
  </div>;
}

export function Powers() {
  const [index, setIndex] = useState(0);
  return <div className="tensor-stack">
    <Select label="Porównaj trzy równania" names={["Przed skróceniem", "Po podzieleniu przez 27", "Trójkąt 3, 4, 5"]} index={index} change={setIndex} />
    <p className="tensor-eq">{["3³ + 6³ = 3⁵", "1³ + 2³ = 3²", "3² + 4² = 5²"][index]}</p>
    <p className="tensor-note" aria-live="polite">{[
      "Wszystkie trzy wykładniki (3, 3 i 5) są co najmniej równe 3. Zgodnie z hipotezą Beala podstawy mają wspólny dzielnik pierwszy – każda dzieli się przez 3.",
      "Po skróceniu obu stron przez 3³ = 27 znika wspólny czynnik, ale prawy wykładnik spada z 5 do 2. Niespełniony warunek wykładników wyklucza to równanie z hipotezy Beala.",
      "Podstawy 3, 4 i 5 nie mają wspólnego dzielnika większego od 1, ale wszystkie wykładniki są równe 2. To trójka pitagorejska, a nie kontrprzykład dla hipotezy Beala.",
    ][index]}</p>
  </div>;
}
