import { useState } from "react";
import "./arithmetic.css";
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

export function TwoDistances() {
  const [x, setX] = useState(9);
  const difference = x - 1;
  const twos = factorsOf(difference).filter((p) => p === 2).length;
  const divisor = 2 ** twos;
  const distance = divisor === 1 ? "1" : `1/${divisor}`;

  return (
    <>
      <label>Porównaj 1 z liczbą {x}
        <input type="range" min={2} max={17} value={x} onChange={(e) => setX(e.target.valueAsNumber)} />
      </label>
      <svg className="arith-plot" viewBox="0 0 328 140" aria-hidden="true">
        {[
          { title: "Na osi liczbowej", value: difference, ratio: difference / 16, color: "var(--cyan)" },
          { title: "W mierze 2-adycznej", value: distance, ratio: 1 / divisor, color: "var(--lime)" },
        ].map(({ title, value, ratio, color }, i) => (
          <g key={title} transform={`translate(12 ${24 + 70 * i})`}>
            <text>{title}</text>
            <text x="304" textAnchor="end" fill={color}>{value}</text>
            <path d="M0 18H304" stroke="var(--border-strong)" strokeWidth="2" />
            <path d={`M0 18h${304 * ratio}`} stroke={color} strokeWidth="3" />
            <circle cy="18" cx={304 * ratio} r="6" fill={color} />
            <g fontSize="12" fill="var(--muted)" transform="translate(0 40)">
              <text>0</text><text x="304" textAnchor="end">{i === 0 ? "16" : "1"}</text>
            </g>
          </g>
        ))}
      </svg>
      <div className="tensor-grid" style={{gridTemplateColumns:"1fr repeat(5, minmax(0,1fr))"}}>
        <span>Dzielnik</span>{[2,4,8,16,32].map(n=><span key={n}>{n}</span>)}
        {[1,x].map(v => <div key={v} style={{display:"contents"}}><span>{v}</span>
          {[2,4,8,16,32].map(n=><b key={n} data-hit={x % n === 1}>{v % n}</b>)}</div>)}
      </div>
      <p className="tensor-caption">W każdej kolumnie odczytaj dwie reszty z dzielenia. Zielone pola oznaczają zgodność. {divisor > 1 ? `Ostatni taki dzielnik to ${divisor}.` : "Reszty różnią się już dla 2."}</p>
      <p aria-live="polite">
        Zwykła odległość to {x} − 1 = {difference}. {twos === 0
          ? "Różnica jest nieparzysta. Nie da się jej podzielić przez 2 bez reszty."
          : <>Największa potęga dwójki, która dzieli tę różnicę, to 2<sup>{twos}</sup> = {divisor}.</>}
        {" "}Odległość 2-adyczna wynosi <strong>{distance}</strong>.
      </p>
    </>
  );
}

export function SplitError() {
  const [q, setQ] = useState(3);
  const multiple = 2 ** q;
  return (
    <>
      <label>Wykładnik q = {q}
        <input type="range" min={1} max={6} value={q} onChange={(e) => setQ(e.target.valueAsNumber)} />
      </label>
      <p className="arith-equation">{multiple + 1} + 1/64 − 1 = <strong>{multiple} + 1/64</strong></p>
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
            <th scope="row">Drugi: 1/64</th>
            <td data-size="small">1/64 (mały)</td>
            <td data-size="big">64 (duży)</td>
          </tr>
        </tbody>
      </table>
      <p className="tensor-note">Ten sam pierwszy składnik ma na osi wartość {multiple}, a w drugiej mierze 1/{multiple}. Gdy dodajesz do wykładnika 1, jedna wartość się podwaja, druga maleje o połowę.</p>
      <p aria-live="polite">W mierze 2-adycznej sama suma błędów ma rozmiar 64. Po sprowadzeniu do wspólnego mianownika dostajesz {multiple * 64 + 1}/64, a licznik jest nieparzysty.</p>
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
        {a} + {b} = <strong>{c}</strong>. Po pominięciu powtórzeń w iloczynie dostajesz
        {" "}{primes.join(" · ")} = <strong>{radical}</strong>.
        {" "}Suma jest {c > radical ? "większa" : "mniejsza"} od radykału.
      </p>
      <Gauge label="Dodatkowy wykładnik ε" min={.01} max={.5} step={.01} value={epsilon} change={setEpsilon}/>
      <p className="tensor-note" aria-live="polite">Dla tej trójki iloraz c / rad(abc)<sup>1+ε</sup> wynosi około {number(c / radical ** (1+epsilon),4)}. Porównaj trójki przy stałym ε. W hipotezie jedna stała K ma ograniczyć wszystkie takie ilorazy, także poza tą próbką.</p>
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
          Potęgi liczby {prime}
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
      <p>Numer wyrazu · {n}. {n === 10 ? "Udało się. Potrzebna była piątka, a z listy trójek wybrano 1." : n === 18 ? "Masz 18 = 2 · 9. Ustaw teraz 10. Co trzeba wybrać z listy trójek?" : "Zbuduj najpierw 18, potem 10. Wybór 1 oznacza pominięcie danego czynnika."}</p>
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
        aria-label="Pierwszych pięć zer zety Riemanna powyżej osi rzeczywistej. Każde ma część rzeczywistą równą jednej drugiej.">
        <rect x="56" y="8" width="200" height="158" fill="var(--surface-2)" />
        {[0, 10, 20, 30].map((y) => (
          <g transform={`translate(0 ${166 - 4.4 * y})`} key={y}>
            <text x="45" y="4" textAnchor="end">{y}</text>
            <path d="M56 0H256" stroke="var(--border)" />
          </g>
        ))}
        {[0, 0.5, 1].map((tick) => (
          <g key={tick} transform={`translate(${56 + 200 * tick} 0)`}>
            <path d="M0 8V166" stroke={tick === 0.5 ? "var(--lime)" : "var(--border-strong)"} />
            <text textAnchor="middle" y="186">{tick.toLocaleString("pl")}</text>
          </g>
        ))}
        {ordinates.map((y,i) => <circle key={y} cx="156" cy={166 - 4.4 * y} r={i === index ? 6 : 4} stroke={i === index ? "white" : "none"} fill="var(--lime)" />)}
        <g transform={`translate(${56 + 200 * x} 118)`} stroke="var(--pink)" strokeWidth="3">
          <path d="M-6 -6L6 6M6 -6L-6 6" />
        </g>
      </svg>
      <Select label="Zaznacz znane zero" names={["1","2","3","4","5"]} index={index} change={setIndex}/>
      <p className="tensor-note">Znane zero nr {index+1} · ½ + {number(ordinates[index]!,3)}i. Różowy krzyżyk to niezależny punkt próbny. Zmiana jego położenia nie przesuwa zer.</p>
      <label>Poziome położenie znacznika × wynosi {decimal}
        <input type="range" min={1} max={9} value={tenths} onChange={(e) => setTenths(e.target.valueAsNumber)} />
      </label>
      <p aria-live="polite">
        {tenths === 5
          ? "Znacznik leży na prostej. Hipoteza dopuszcza tu zero, ale go nie wymaga."
          : "Gdyby w miejscu znacznika było zero, obaliłoby hipotezę. Przesuwasz tylko znacznik, nie prawdziwe zero."}
      </p>
    </>
  );
}

export function ProductRule() {
  const [index, setIndex] = useState(0);
  const n = [12,18,45,60][index]!;
  const factors = factorsOf(n);
  const denominators = [2,3,5].map(p=>p ** factors.filter(v=>v===p).length);
  return <div className="tensor-stack">
    <Select label="Liczba" names={["12","18","45","60"]} index={index} change={setIndex}/>
    <p className="tensor-eq">{n} = {factors.join(" · ")}</p>
    <div className="tensor-grid" style={{gridTemplateColumns:"repeat(3, 1fr)"}}>
      {[2,3,5].map(p=><span key={p}>p = {p}</span>)}
      {denominators.map((d,i)=><b key={i} data-hit={d>1}>{d===1 ? 1 : "1/"+d}</b>)}
    </div>
    <p className="tensor-note">Pomnóż miary · {n} ÷ {denominators.join(" ÷ ")} = 1. Każdy czynnik u góry ma odpowiednik w mianowniku. Pozostałe liczby pierwsze wnoszą same jedynki.</p>
  </div>;
}

export function Relation() {
  const [index, setIndex] = useState(0);
  return <div className="tensor-stack">
    <Select label="Druga liczba" names={["5 − π","π²","e"]} index={index} change={setIndex}/>
    <p className="tensor-eq">x = π &nbsp; y = {["5 − π","π²","e"][index]}</p>
    <p className="tensor-note" aria-live="polite">{[
      "x + y − 5 = π + (5 − π) − 5 = 0. Zależność widać po usunięciu nawiasu.",
      "y − x² = π² − π² = 0. Znalezienie jednego niezerowego wielomianu wystarczy do wykazania zależności.",
      "Te dwa testy nie rozstrzygają niezależności π i e. Trzeba wykluczyć wszystkie niezerowe wielomiany o współczynnikach całkowitych. Przybliżenia dziesiętne tego nie dowodzą.",
    ][index]}</p>
  </div>;
}

export function Powers() {
  const [index, setIndex] = useState(0);
  return <div className="tensor-stack">
    <Select label="Porównaj równania" names={["Przed skróceniem","Podziel przez 27","Trójkąt 3, 4, 5"]} index={index} change={setIndex}/>
    <p className="tensor-eq">{["3³ + 6³ = 3⁵","1³ + 2³ = 3²","3² + 4² = 5²"][index]}</p>
    <p className="tensor-note" aria-live="polite">{[
      "Wykładniki 3, 3 i 5 spełniają warunek. Każda podstawa ma czynnik 3.",
      "Po podzieleniu 3⁵ przez 3³ zostaje 3². Zniknął wspólny czynnik, ale wykładnik 2 wyklucza ten przypadek z hipotezy.",
      "Podstawy nie mają wspólnego dzielnika większego niż 1. Żaden wykładnik nie osiąga 3. To nie jest kontrprzykład.",
    ][index]}</p>
  </div>;
}
