import { useState } from "react";
import "./basics.css";
import { ParticleDiagram } from "./ParticleDiagram";
import { Select } from "./tools";

export function Lamps() {
  const [shared, setShared] = useState(true);
  const [observations, setObservations] = useState([[3], [3]]);
  const list = observations[Number(shared)]!;
  const current = list[list.length - 1]!;
  const firstOn = !!(current & 2), secondOn = !!(current & 1);

  function switchLamp(first: boolean) {
    const next = current ^ (shared ? 3 : first ? 2 : 1);
    setObservations(all => all.map((history, i) =>
      i === Number(shared) ? [...history.filter(v => v !== next), next] : history));
  }

  function hint() {
    if (shared) {
      if (list.length === 1) return "Kliknij lampkę A i obserwuj lampkę B. Czy da się zgasić wyłącznie A, żeby otrzymać 01?";
      return "Przewód wymusza zgodność: możliwe są tylko pary 00 oraz 11. Przełącz tryb na „Niezależne” i spróbuj zgasić tylko A.";
    }
    if (list.length === 4) return "W historii widać wszystkie cztery pary. Wyniki 01 oraz 10 dowodzą, że lampki nie dzielą wspólnego przewodu.";
    if (firstOn !== secondOn) return "Świeci dokładnie jedna lampka – taki wynik wyklucza wspólny przewód. Każdą lampkę można teraz zmieniać osobno.";
    return "Kliknij lampkę A albo B i obserwuj drugą. W tym trybie każda lampka ma własny przełącznik.";
  }

  return (
    <div className="bits-demo">
      <div className="bits-lamps" data-shared={shared}>
        {[firstOn, secondOn].map((on, i) => {
          const name = i === 0 ? "A" : "B";
          return (
            <div key={name}>
              <button type="button" aria-label={`Lampka ${name}`} aria-pressed={on} onClick={() => switchLamp(i === 0)}>
                {Number(on)}
              </button>
              <strong>{name}</strong>
            </div>
          );
        })}
      </div>
      <div className="bits-controls">
        <div className="bits-actions">
          <button type="button" aria-pressed={shared} onClick={() => setShared(true)}>Połączone przewodem</button>
          <button type="button" aria-pressed={!shared} onClick={() => setShared(false)}>Niezależne</button>
        </div>
        <output className="bits-output">
          <span>Stan lampki A <b>{Number(firstOn)}</b></span>
          <span>Stan lampki B <b>{Number(secondOn)}</b></span>
          <span>Niezależne przełączniki <b>{shared ? 1 : 2}</b></span>
        </output>
        <div className="bits-history">
          <span>Historia (A B)</span>
          {[0, 1, 2, 3].map(n => (
            <b key={n} data-seen={list.includes(n)}>
              {n.toString(2).padStart(2, "0")}
              <span className="sr-only">{list.includes(n) ? " odkryta" : " nieodkryta"}</span>
            </b>
          ))}
        </div>
      </div>
      <p className="tensor-caption" aria-live="polite">
        <strong>Widmo · {firstOn ? "czerwień" : "błękit"}. Filtr · {secondOn ? "czerwień" : "błękit"}.</strong>{" "}
        {firstOn === secondOn ? "To samo pasmo po obu stronach." : "To dwa różne pasma."} {hint()}
      </p>
    </div>
  );
}

export function TestSignals() {
  const [revealed, setRevealed] = useState(0);
  return <div className="tensor-stack">
    <Select label="Kolejne odczyty" names={["1. próba: 11", "2. próba: 11 → 00", "3. próba: 11 → 00 → 01"]} index={revealed} change={setRevealed}/>
    <div className="tensor-grid tensor-observations">
      <span>Odczyt</span>{["11", "00", "01"].map(code => <span key={code}>{code}</span>)}
      {["Wspólny bit", "Osobne bity"].map((mode, row) => <div key={mode}>
        <span>{mode}</span>
        {[0, 1, 2].map(trial => {
          const possible = row === 1 || trial < 2;
          return <b key={trial} data-hit={trial <= revealed && possible}>
            {trial > revealed ? "–" : possible ? "tak" : "nie"}
          </b>;
        })}
      </div>)}
    </div>
    <p className="tensor-caption">„Tak” oznacza, że dany układ dopuszcza taki odczyt. Kreska „–” oznacza próbę jeszcze nieodkrytą.</p>
    <p aria-live="polite">{revealed === 2
      ? "Wystarczył jeden niezgodny odczyt (01). Wspólny przewód wymusza identyczny stan w każdej próbie, więc ta hipoteza odpada."
      : revealed === 1
        ? "Oba dotychczasowe odczyty (11 i 00) są zgodne, ale dwie niezależne lampki też mogą je dać. Dopiero przy trzecim odczycie pojawia się różnica."
        : "Jeden odczyt (11) pasuje do obu hipotez. Taki sam widok dają też osobne włączniki, gdy oba są włączone."}</p>
  </div>;
}

export function AddressBook() {
  const [address, setAddress] = useState("01");
  const [three, setThree] = useState(false);
  const same = address === "0".repeat(address.length) || address === "1".repeat(address.length);
  return (
    <>
      <div className="bits-actions">
        {[false, true].map(more => (
          <button type="button" key={String(more)} aria-pressed={three === more} onClick={() => {
            setThree(more);
            setAddress(more ? address.padEnd(3, "0") : address.slice(0, 2));
          }}>{more ? "Trzy wskaźniki" : "Dwa wskaźniki"}</button>
        ))}
      </div>
      <div className="bits-actions bits-tables">
        {(three ? ["0", "1"] : [""]).map(c => (
          <table key={c}>
            {three && <caption>Warstwa C = {c}</caption>}
            <thead><tr><th>A ↓ B →</th><th scope="col">0</th><th scope="col">1</th></tr></thead>
            <tbody>
              {["0", "1"].map(a => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  {["0", "1"].map(b => {
                    const entry = Number(a === b && (!three || b === c));
                    const key = a + b + c;
                    return (
                      <td key={b}>
                        <button type="button" aria-pressed={address === key}
                          aria-label={`Adres ${key.split("").join(", ")}, wartość ${entry}`} onClick={() => setAddress(key)}>
                          {entry}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
      <output className="bits-readout">
        {address.split("").map((v, i) => `${"ABC"[i]} = ${v}`).join(" · ")}<br/>
        T({address.split("").join(", ")}) = {Number(same)}. {same
          ? (three ? "Dozwolone: wszystkie trzy lampki pokazują ten sam stan." : "Dozwolone: obie lampki pokazują ten sam stan.")
          : (three ? "Zakazane: przy wspólnym bicie wszystkie trzy lampki muszą być zgodne." : "Zakazane: przy wspólnym przewodzie A i B nie mogą się różnić.")}
      </output>
    </>
  );
}

export function Combine() {
  const [product, setProduct] = useState(false);
  const [second, setSecond] = useState(3);
  const y = Array.from({ length: second }, (_, i) => i);
  const labels = product ? [0, 1].flatMap(i => y.map(j => `${i}${j}`)) : ["X0", "X1", ...y.map(j => "Y" + j)];
  return (
    <>
      <div className="bits-actions">
        <button type="button" aria-pressed={!product} onClick={() => setProduct(false)}>Jedno z dwóch (X ⊕ Y)</button>
        <button type="button" aria-pressed={product} onClick={() => setProduct(true)}>Oba naraz (X ⊗ Y)</button>
      </div>
      <Select label="Liczba stanów w systemie Y" names={["Y ma 2 stany", "Y ma 3 stany", "Y ma 4 stany"]} index={second - 2} change={i => setSecond(i + 2)}/>
      <div className="bits-actions bits-labels">
        {labels.map(label => <span key={label}>{label}</span>)}
      </div>
      <output className="bits-readout">
        {product
          ? `Iloczyn tensorowy (X ⊗ Y): 2 × ${second} = ${labels.length} par. Pierwsza cyfra pochodzi z X, druga z Y – każda kombinacja jest możliwa.`
          : `Suma prosta (X ⊕ Y): 2 + ${second} = ${labels.length} stanów. Litera wskazuje, który system działa w danej chwili.`}
      </output>
    </>
  );
}

export function BitCount() {
  const [copies, setCopies] = useState(3);
  const count = 2 ** copies;
  return (
    <>
      <label>Liczba niezależnych bitów · {copies}
        <input type="range" min={1} max={5} value={copies} onChange={e => setCopies(e.target.valueAsNumber)} />
      </label>
      <div className="bits-actions bits-labels" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <span key={i}>{i.toString(2).padStart(copies, "0")}</span>)}
      </div>
      <p className="tensor-note">Spójrz na pierwszą cyfrę: od 0 zaczyna się {count / 2} ciągów, a od 1 kolejne {count / 2}. Razem {count / 2} + {count / 2} = {count}.</p>
      <output className="bits-readout">2<sup>{copies}</sup> = {count} &nbsp; czyli &nbsp; log₂ {count} = {copies}</output>
    </>
  );
}

export function WireScale() {
  const [distance, setDistance] = useState(3);
  const [bits, setBits] = useState(1);
  return (
    <>
      <label>Skala (odległość między A i B) · {distance}
        <input type="range" min={1} max={6} value={distance} onChange={e => setDistance(e.target.valueAsNumber)} />
      </label>
      <label>Liczba niezależnych przewodów (bitów) · {bits}
        <input type="range" min={1} max={4} value={bits} onChange={e => setBits(e.target.valueAsNumber)} />
      </label>
      <ParticleDiagram className="bits-wires" width={340} height={100}
        strands={Array.from({ length: bits }, (_, i) => {
          const y = 61 + 12 * (i - (bits - 1) / 2);
          return { color: "mint", points: [[20, y], [20 + distance * 50, y]] };
        })}>
        {[0, distance].map((x, i) => (
          <g key={i} transform={`translate(${20 + x * 50} 0)`}>
            <text y="20">{i === 0 ? "A" : "B"}</text>
            <rect x="-5" y="33" width="10" height="56" rx="5" fill="var(--lime)" />
          </g>
        ))}
      </ParticleDiagram>
      <output className="bits-readout">Cena = {distance} × log₂ {2 ** bits} = {distance} × {bits} = {distance * bits}</output>
      <p className="tensor-note">Przy tej samej skali drugi taki zestaw podwoiłby cenę do {2 * distance * bits}. Sama zmiana skali zmienia jednostkę, w której mierzymy oba zestawy.</p>
    </>
  );
}

const localModes = [
  {
    id: "shared",
    label: "Wspólny bit",
    rows: [
      { name: "A = 0", values: [1, 0] },
      { name: "A = 1", values: [0, 1] },
    ],
    rank: 2,
    note: "Dwa niezależne wiersze: każdy stan B jednoznacznie wskazuje stan A.",
  },
  {
    id: "swap",
    label: "Zamień 0 ↔ 1 w A",
    rows: [
      { name: "A = 0", values: [0, 1] },
      { name: "A = 1", values: [1, 0] },
    ],
    rank: 2,
    note: "Zmieniono wyłącznie etykiety po stronie A. Z każdego stanu B nadal da się jednoznacznie odczytać A – żadna informacja nie zginęła.",
  },
  {
    id: "duplicate",
    label: "Powiel wiersz",
    rows: [
      { name: "A = 0", values: [1, 0] },
      { name: "A = 1", values: [0, 1] },
      { name: "kopia 0", values: [1, 0], redundant: true },
    ],
    rank: 2,
    note: "Tabela urosła, ale trzeci wiersz jest kopią pierwszego. Samo dopisywanie kopii nie tworzy nowego połączenia.",
  },
  {
    id: "merge",
    label: "Zlej stany A",
    rows: [
      { name: "A = ∗", values: [1, 1] },
    ],
    rank: 1,
    note: "Po dodaniu wierszy w A został tylko jeden stan, oznaczony ∗. B może nadal pokazać 0 albo 1, ale A już ich nie rozróżnia – tej straty nie da się cofnąć.",
  },
  {
    id: "free",
    label: "Osobne bity (dla porównania)",
    rows: [
      { name: "A = 0", values: [1, 1] },
      { name: "A = 1", values: [1, 1], redundant: true },
    ],
    rank: 1,
    note: "Wszystkie cztery układy są dozwolone, więc w tabeli stoją same jedynki. Oba wiersze są identyczne – A niczego nie wymusza na B, stąd rząd wynosi tylko 1.",
  },
] as const;

export function LocalOps() {
  const [modeId, setModeId] = useState<(typeof localModes)[number]["id"]>("shared");
  const [read, setRead] = useState(0);
  const mode = localModes.find(item => item.id === modeId)!;
  return (
    <div className="bits-ops">
      <div className="bits-actions" role="group" aria-label="Wybierz zmianę po stronie A">
        {localModes.map(item => (
          <button type="button" key={item.id} aria-pressed={modeId === item.id} onClick={() => { setRead(0); setModeId(item.id); }}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="bits-ops-stage">
        <div className="bits-tables"><table>
          <caption>Na początku</caption>
          <thead><tr><th>A ↓ B →</th><th>0</th><th>1</th></tr></thead>
          <tbody>{[0, 1].map(a => <tr key={a}><th scope="row">A = {a}</th>{[0, 1].map(b =>
            <td key={b}><span className="bits-cell" data-nonzero={a === b}>{Number(a === b)}</span></td>)}</tr>)}</tbody>
        </table></div>
        <div className="bits-tables">
          <table>
            <caption>{mode.label}</caption>
            <thead><tr><th>A ↓ B →</th><th scope="col">0</th><th scope="col">1</th></tr></thead>
            <tbody>
              {mode.rows.map(row => (
                <tr key={row.name} data-redundant={"redundant" in row && row.redundant ? "true" : undefined}>
                  <th scope="row">{row.name}</th>
                  {row.values.map((value, col) => (
                    <td key={col}><span className="bits-cell" data-nonzero={value !== 0}>{value}</span></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bits-rank" data-rank={mode.rank}>
          Rząd macierzy = <strong>{mode.rank}</strong>
        </div>
      </div>
      <Select label="Odczyt A" names={mode.rows.map(row => row.name)}
        index={read} change={setRead} />
      <p className="tensor-note" aria-live="polite">
        Wiersz „{mode.rows[read]!.name}” dopuszcza {mode.rows[read]!.values.map((entry, i) => entry ? `B = ${i}` : "").filter(Boolean).join(" oraz ")}.
        Każda jedynka wskazuje jedną możliwość.
      </p>
      <output className="bits-readout" aria-live="polite">{mode.note}</output>
    </div>
  );
}

/** Rząd macierzy wspólnego bitu po zgrupowaniu indeksów po dwóch stronach cięcia. */
export function Cut() {
  const [alone, setAlone] = useState("A");
  const [wire, setWire] = useState("AB");
  const split = wire.includes(alone);
  const sites = ["A", "B", "C"];
  const others = sites.filter(site => site !== alone);
  // Gdy przewód przecina linię, jego drugi koniec rysujemy najbliżej niej.
  const order = [alone, ...others.filter(site => wire.includes(site)), ...others.filter(site => !wire.includes(site))];
  const partner = others.find(site => wire.includes(site));
  const idle = others.find(site => !wire.includes(site));
  return (
    <div className="bits-cut">
      <div className="bits-actions">
        {["AB", "AC", "BC"].map(pair => (
          <button type="button" aria-pressed={wire === pair} key={pair} onClick={() => setWire(pair)}>Przewód {pair}</button>
        ))}
      </div>
      <ParticleDiagram className="bits-wires" width={330} height={96}
        strands={[{ color: "mint", points: [
          [65 + 100 * order.indexOf(wire[0]!), 44],
          [65 + 100 * order.indexOf(wire[1]!), 44],
        ] }]}>
        <path d="M117 6v84" stroke="var(--pink)" strokeDasharray="5 4" strokeWidth="2" />
        {order.map((site, i) => (
          <g key={site} transform={`translate(${65 + 100 * i} 44)`}>
            <circle r="19" fill="var(--bg-2)" stroke={wire.includes(site) ? "var(--cyan)" : "var(--dim)"} />
            <text y="6">{site}</text>
          </g>
        ))}
      </ParticleDiagram>
      <div className="bits-actions">
        {sites.map(site => (
          <button type="button" key={site} aria-pressed={alone === site} onClick={() => setAlone(site)}>Oddziel {site}</button>
        ))}
      </div>
      <div className="bits-cut-table-wrap">
        <table className="bits-cut-table" aria-label="Spłaszczona tabela dla wybranego podziału">
          {split ? (
            <>
              <thead>
                <tr>
                  <th>{alone} ↓</th>
                  <th scope="col">{partner}=0, {idle}=0</th>
                  <th scope="col">{partner}=1, {idle}=0</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{alone}=0</th>
                  <td><span className="bits-cell" data-nonzero="true">1</span></td>
                  <td><span className="bits-cell" data-nonzero="false">0</span></td>
                </tr>
                <tr>
                  <th scope="row">{alone}=1</th>
                  <td><span className="bits-cell" data-nonzero="false">0</span></td>
                  <td><span className="bits-cell" data-nonzero="true">1</span></td>
                </tr>
              </tbody>
            </>
          ) : (
            <>
              <thead>
                <tr>
                  <th>{alone} ↓ &nbsp; {others[0]}{others[1]} →</th>
                  {["00", "01", "10", "11"].map(pair => <th scope="col" key={pair}>{pair}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{alone}=0</th>
                  {[1, 0, 0, 1].map((value, col) => (
                    <td key={col}><span className="bits-cell" data-nonzero={value !== 0}>{value}</span></td>
                  ))}
                </tr>
              </tbody>
            </>
          )}
        </table>
      </div>
      <output>
        {split
          ? "Przewód przecina linię podziału: wiersze dla 0 i 1 wskazują różne kolumny, więc wycena (rząd) wynosi 2."
          : "Oba końce przewodu leżą po prawej stronie podziału: po lewej zostaje tylko jeden stały stan, więc wycena (rząd) wynosi 1."}
      </output>
      <p className="tensor-note">
        {split
          ? "W skali bitowej (którą wprowadzimy w kolejnym kroku): log₂ 2 = 1 bit zgodności przez podział."
          : "W skali bitowej (którą wprowadzimy w kolejnym kroku): log₂ 1 = 0 bitów zgodności przez podział."}
      </p>
    </div>
  );
}
