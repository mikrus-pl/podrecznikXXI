import { useState } from "react";
import { growthModel } from "./models";
import { Gauge, Select, number } from "./tools";

const limit = 100;
const decimal = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 });

// ψ(n) dolicza log p za każdym razem, gdy mijamy p, p², p³, …
function primeSteps() {
  const bases = Array<number>(limit + 1).fill(0);
  const composite = new Set<number>();
  for (let p = 2; p <= limit; p++) {
    if (composite.has(p)) continue;
    for (let m = p * 2; m <= limit; m += p) composite.add(m);
    for (let m = p; m <= limit; m *= p) bases[m] = p;
  }
  let total = 0;
  return bases.map((base, x) => {
    const jump = base ? Math.log(base) : 0;
    total += jump;
    return { x, base, jump, total };
  });
}

const steps = primeSteps();

export function PrimeStairs() {
  const [residual, setResidual] = useState(false);
  const [end, setEnd] = useState(49);
  const current = steps[end]!;
  const X = (x: number) => 34 + 3.1 * x;
  const Y = (x: number, value: number) => residual ? 74 - 12 * (value - x) : 183 - 1.6 * value;
  const path = steps.map(({ x, total }, i) => i === 0
    ? `M${X(x)},${Y(x, total)}`
    : `L${X(x)},${Y(x, steps[i - 1]!.total)} V${Y(x, total)}`).join(" ");
  return (
    <>
      <div className="arith-buttons">
        <button type="button" aria-pressed={!residual} onClick={() => setResidual(false)}>Suma wag</button>
        <button type="button" aria-pressed={residual} onClick={() => setResidual(true)}>Odchylenie</button>
      </div>
      <svg viewBox="0 0 360 214" className="arith-plot" role="img"
        aria-label={residual ? "Po odjęciu trendu widać wahania wokół zera." : "Schody ważonych potęg liczb pierwszych biegną blisko prostej."}>
        {(residual ? [4, 0, -4, -8] : [100, 50, 0]).map(value => (
          <g key={value} transform={`translate(0 ${Y(0, value)})`}>
            <text x="30" y="4" textAnchor="end">{value}</text>
            <path d="M34 0H344" stroke="var(--border-strong)" />
          </g>
        ))}
        {[0, 25, 50, 75, 100].map(x => <text key={x} x={X(x)} y="205" textAnchor="middle">{x}</text>)}
        <path d={`M34 ${Y(0, 0)}L344 ${Y(limit, limit)}`} stroke="var(--cyan)" strokeWidth="1.8" />
        <path d={path} fill="none" stroke="var(--lime)" strokeWidth="1.65" />
        <path d={`M${X(end)} 8V188`} stroke="var(--pink)" strokeDasharray="3 3" />
        <circle cx={X(end)} cy={Y(end, current.total)} r="4" fill="var(--pink)" />
      </svg>
      <Select label="Porównaj trzy kolejne liczby" names={["48", "49 = 7²", "50"]} index={end-48} change={i=>setEnd(i+48)}/>
      <label>Liczymy do {end}
        <input type="range" min={2} max={limit} value={end} onChange={e => setEnd(e.target.valueAsNumber)} />
      </label>
      <p aria-live="polite">
        {current.base ? `Skok o ln ${current.base} ≈ ${decimal.format(current.jump)}. ` : "Tu nie ma skoku. "}
        {current.base === 0 ? "Kilka różnych dzielników pierwszych wyklucza potęgę jednej liczby pierwszej. " :
          current.base === end ? "To liczba pierwsza. " : `To potęga liczby ${current.base}. Liczymy logarytm podstawy. `}
        Suma wag ≈ {decimal.format(current.total)}. Odchylenie od {end} wynosi około <strong>{decimal.format(current.total - end)}</strong>.
      </p>
    </>
  );
}

export function ZeroWave() {
  const [hundredths, setHundredths] = useState(50);
  const beta = hundredths / 100;
  // Wkład pary sprzężonych zer −2 Re(x^ρ / ρ) po podzieleniu przez √x.
  const gamma = 14.134725;
  const radius = Math.hypot(beta, gamma);
  const amplitude = (logX: number) => 2 * Math.exp((beta - 0.5) * logX) / radius;
  const logMax = Math.log(1e6);
  const wave = Array.from({ length: 901 }, (_, i) => {
    const t = logMax * i / 900;
    const y = -amplitude(t) * Math.cos(gamma * t - Math.atan2(gamma, beta));
    return `${26 + 310 * i / 900},${90 - 133 * y}`;
  });
  return (
    <>
      <p className="tensor-caption">{beta === .5 ? "Znana para zer, wysokość w przybliżeniu 14,134725." : "Eksperyment myślowy. Zmieniasz współrzędną w równaniu fali, a nie położenie rzeczywistego zera."} Różowe linie pokazują amplitudę po podzieleniu przez √x.</p>
      <svg viewBox="0 0 360 208" className="arith-plot" role="img" aria-label="Wkład jednej pary zer po podzieleniu przez pierwiastek z x. Każdy odcinek osi poziomej oznacza stukrotny wzrost x.">
        <path d="M26 90H336" stroke="var(--muted)" />
        {[0, 2, 4, 6].map(power => (
          <g key={power} transform={`translate(${26 + 310 * power / 6} 0)`}>
            <path d="M0 8V175" stroke="var(--border-strong)" />
            <text y="196" textAnchor="middle">{["1", "100", "10⁴", "10⁶"][power / 2]}</text>
          </g>
        ))}
        {[-1,1].map(sign => <polyline key={sign} fill="none" stroke="var(--pink)" strokeDasharray="4 3"
          points={Array.from({length:101},(_,i)=>`${26+3.1*i},${90+sign*133*amplitude(logMax*i/100)}`).join(" ")}/>)}
        <polyline points={wave.join(" ")} fill="none" stroke="var(--lime)" strokeWidth="1.55" />
      </svg>
      <label>Pozioma współrzędna zera • {decimal.format(beta)}
        <input type="range" min={50} max={60} value={hundredths} aria-valuetext={decimal.format(beta)} onChange={e => setHundredths(e.target.valueAsNumber)} />
      </label>
      <p aria-live="polite">{beta === 0.5
        ? "Po podzieleniu przez √x fala zachowuje stałą amplitudę."
        : `Eksperyment myślowy. Przy milionie amplituda względem √x jest już ${decimal.format(amplitude(logMax) / amplitude(0))} razy większa niż przy 1.`}</p>
    </>
  );
}

export function ContradictionScale() {
  const [hundredths, setHundredths] = useState(56);
  const [ceiling, setCeiling] = useState(1.45);
  const { valueAt, excess, crossLog } = growthModel(hundredths, ceiling);
  const X = (power: number) => 35 + 300 * (power - 2) / 6;
  const Y = (v: number) => 166 - 35 * v;
  const visible = crossLog !== null && crossLog <= 8;
  const points = Array.from({length:121},(_,i) => {
    const power = 2 + i/20;
    return `${X(power)},${Y(valueAt(power))}`;
  });
  return <div className="tensor-stack">
    <p className="tensor-note"><strong>Ilustracja wzrostu.</strong> Ustalasz umowny próg. Dla łatwego porównania obie próby zaczynają się od wartości 1 przy x = 100. Wykres nie testuje rzeczywistych zer funkcji dzeta.</p>
    <svg className="arith-plot" viewBox="0 0 360 207" role="img" aria-label={`Model wzrostu. Przy stu milionach wartość ${number(valueAt(8),3)}, próg ${number(ceiling)}.`}>
      {[2,4,6,8].map((power,i)=><g key={power}>
        <path d={`M${X(power)} 15V166`} stroke="var(--border-strong)"/>
        <text x={X(power)} y={186} textAnchor="middle">{["10²","10⁴","10⁶","10⁸"][i]}</text>
      </g>)}
      {[0,1,2,3,4].map(v=><g key={v}>
        <path d={`M35 ${Y(v)}H335`} stroke="var(--border-strong)"/>
        <text x={18} y={Y(v)+4} textAnchor="middle">{v}</text>
      </g>)}
      <path d={`M35 ${Y(ceiling)}H335`} stroke="var(--cyan)" strokeWidth={2} strokeDasharray="6 4"/>
      <polyline fill="none" stroke="var(--lime)" strokeWidth={2.6} points={points.join(" ")}/>
      {visible && <circle cx={X(crossLog)} cy={Y(ceiling)} r={5} fill="var(--pink)" stroke="var(--bg)"/>}
      <text x={183} y={205} textAnchor="middle">x · skala logarytmiczna</text>
    </svg>
    <Gauge label="Współrzędna próbna β" value={hundredths} display={number(hundredths/100)} min={50} max={60} change={setHundredths}/>
    <Gauge label="Umowny próg" value={ceiling} min={1.1} max={3.5} step={.05} change={setCeiling}/>
    <div aria-live="polite">
      <p className="tensor-eq">(x/100)<sup>{number(excess)}</sup> · dla 10⁸ ≈ {number(valueAt(8),3)}</p>
      <p>{crossLog === null ? "Wykładnik jest zerowy. Krzywa pozostaje na poziomie 1." :
        <>Dla dodatniego wykładnika każdy stały próg większy od 1 zostanie przekroczony. Przecięcie {visible ? "na wykresie" : "poza kadrem"} wypada w przybliżeniu przy x = 10<sup>{number(crossLog,3)}</sup>.</>}</p>
    </div>
    <p className="tensor-caption">To wyjaśnia, dlaczego różnica tempa wzrostu ma znaczenie. Żeby otrzymać sprzeczność w pracy, trzeba jeszcze uzasadnić oba oszacowania dla tej samej wielkości i tego samego zakresu. <a href="https://math.mit.edu/~drew/erh/">Zakres niezależnej weryfikacji ERH</a>.</p>
  </div>;
}
