import { useState } from "react";
import "./basics.css";
import { Select, Try } from "./tools";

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
      if (list.length === 1) return "Kliknij wskaźnik A. Czy możesz zgasić tylko A, żeby uzyskać 01?";
      return "Wspólny bit pozwala uzyskać tylko 00 i 11. Wybierz „Osobne bity” i spróbuj zgasić tylko A.";
    }
    if (list.length === 4) return "Masz wszystkie cztery pary. Wyniki 01 i 10 wykluczają wspólny bit.";
    if (firstOn !== secondOn) return "Świeci tylko jeden wskaźnik. Taki wynik wyklucza wspólny bit. Znajdź pozostałe pary.";
    return "Kliknij jeden wskaźnik i obserwuj drugi. Każdy tryb ma osobną historię.";
  }

  return (
    <div className="bits-demo">
      <div className="bits-lamps" data-shared={shared}>
        {[firstOn, secondOn].map((on, i) => {
          const name = i === 0 ? "A" : "B";
          return (
            <div key={name}>
              <button type="button" aria-label={`Wskaźnik ${name}`} aria-pressed={on} onClick={() => switchLamp(i === 0)}>
                {Number(on)}
              </button>
              <strong>{name}</strong>
            </div>
          );
        })}
      </div>
      <div className="bits-controls">
        <div className="bits-actions">
          <button type="button" aria-pressed={shared} onClick={() => setShared(true)}>Wspólny bit</button>
          <button type="button" aria-pressed={!shared} onClick={() => setShared(false)}>Osobne bity</button>
        </div>
        <output className="bits-output">
          <span>Wynik A <b>{Number(firstOn)}</b></span>
          <span>Wynik B <b>{Number(secondOn)}</b></span>
          <span>Niezależne sygnały <b>{shared ? 1 : 2}</b></span>
        </output>
        <div className="bits-history">
          <span>Historia (A B)</span>
          {[0, 1, 2, 3].map(n => (
            <b key={n} data-seen={list.includes(n)}>
              {n.toString(2).padStart(2, "0")}
              <span className="sr-only">{list.includes(n) ? " widziany" : " brak"}</span>
            </b>
          ))}
        </div>
      </div>
      <p className="tensor-caption" aria-live="polite">{hint()}</p>
    </div>
  );
}

export function TestSignals() {
  const [revealed, setRevealed] = useState(0);
  return <div className="tensor-stack">
    <Select label="Kolejne odczyty" names={["11", "11 → 00", "11 → 00 → 01"]} index={revealed} change={setRevealed}/>
    <div className="tensor-grid tensor-observations">
      <span>Odczyt</span>{["11", "00", "01"].map(code => <span key={code}>{code}</span>)}
      {["Wspólny bit", "Osobne bity"].map((mode, row) => <div key={mode}>
        <span>{mode}</span>
        {[0, 1, 2].map(trial => {
          const possible = row === 1 || trial < 2;
          return <b key={trial} data-hit={trial <= revealed && possible}>
            {trial > revealed ? "—" : possible ? "tak" : "nie"}
          </b>;
        })}
      </div>)}
    </div>
    <p className="tensor-caption">„Tak” oznacza, że dany układ mógł dać taki odczyt. Kreska oznacza próbę, której jeszcze nie wykonano.</p>
    <p aria-live="polite">{revealed === 2 ? "Wystarczył jeden różny odczyt. Wspólny bit wymusza zgodność w każdej próbie." :
      "Odczyty obejmują tylko stany zgodne. Dwa niezależne wskaźniki też mogą dać taki wynik. Która próba rozstrzygnie sprawę?"}</p>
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
            {three && <caption>C = {c}</caption>}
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
        {address.split("").map((v,i) => `${"ABC"[i]} = ${v}`).join(" · ")}<br/>
        T({address.split("").join(", ")}) = {Number(same)}. {same ? "Wszystkie wskaźniki pokazują to samo." : "Taki układ nie wystąpi przy wspólnym bicie."}
      </output>
    </>
  );
}

export function Combine() {
  const [product, setProduct] = useState(false);
  const [second, setSecond] = useState(3);
  const b = Array.from({length:second}, (_, i) => i);
  const labels = product ? [0,1].flatMap(i => b.map(j => `${i}${j}`)) : ["A0","A1",...b.map(j => "B" + j)];
  return (
    <>
      <div className="bits-actions">
        <button type="button" aria-pressed={!product} onClick={() => setProduct(false)}>Jedno z dwóch</button>
        <button type="button" aria-pressed={product} onClick={() => setProduct(true)}>Oba naraz</button>
      </div>
      <Select label="Liczba stanów w B" names={["B ma 2 stany","B ma 3 stany","B ma 4 stany"]} index={second-2} change={i => setSecond(i+2)}/>
      <div className="bits-actions bits-labels">
        {labels.map(label => <span key={label}>{label}</span>)}
      </div>
      <output className="bits-readout">
        {product
          ? `2 × ${second} = ${labels.length}. Pierwsza cyfra pochodzi z A, druga z B. Każda para jest możliwa.`
          : `2 + ${second} = ${labels.length}. Litera mówi, z którego systemu pochodzi cyfra.`}
      </output>
    </>
  );
}

export function BitCount() {
  const [copies, setCopies] = useState(3);
  const count = 2 ** copies;
  return (
    <>
      <label>Liczba niezależnych bitów • {copies}
        <input type="range" min={1} max={5} value={copies} onChange={e => setCopies(e.target.valueAsNumber)} />
      </label>
      <div className="bits-actions bits-labels" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <span key={i}>{i.toString(2).padStart(copies, "0")}</span>)}
      </div>
      <p className="tensor-note">Przeczytaj pierwszą cyfrę. Zaczynając od 0, dostajesz {count/2} możliwości. Zaczynając od 1, kolejne {count/2}. Razem {count/2} + {count/2} = {count}.</p>
      <output className="bits-readout">2<sup>{copies}</sup> = {count} &nbsp; więc &nbsp; log₂ {count} = {copies}</output>
    </>
  );
}

export function WireScale() {
  const [distance, setDistance] = useState(3);
  const [bits, setBits] = useState(1);
  const [saved, save] = useState<number[]>([]);
  return (
    <>
      <label>Odległość między A i B • {distance}
        <input type="range" min={1} max={6} value={distance} onChange={e => setDistance(e.target.valueAsNumber)} />
      </label>
      <label>Liczba niezależnych wspólnych bitów • {bits}
        <input type="range" min={1} max={4} value={bits} onChange={e => setBits(e.target.valueAsNumber)} />
      </label>
      <svg className="bits-wires" viewBox="0 0 340 100" aria-hidden="true">
        {Array.from({ length: bits }, (_, i) => (
          <path key={i} d={`M20 ${61 + 12 * (i - (bits - 1) / 2)} h${distance * 50}`} stroke="var(--cyan)" strokeWidth="2" strokeDasharray="5 3" />
        ))}
        {[0, distance].map((x, i) => (
          <g key={i} transform={`translate(${20 + x * 50} 0)`}>
            <text y="20">{i === 0 ? "A" : "B"}</text>
            <rect x="-5" y="33" width="10" height="56" rx="5" fill="var(--lime)" />
          </g>
        ))}
      </svg>
      <output className="bits-readout">Cena = {distance} × log₂ {2 ** bits} = {distance} × {bits} = {distance * bits}</output>
      <div className="tensor-actions"><button disabled={distance * bits !== 6 || saved.includes(distance)}
        onClick={() => save([...saved,distance])}>Zapisz cenę 6</button>
        <button onClick={() => save([])}>Wyczyść próby</button></div>
      <p className="tensor-note" aria-live="polite">Znalezione pary · {saved.length}/3. {saved.map(d => `${d} × ${6/d}`).join(" · ")}
        {saved.length === 3 && " Iloczyn jest stały. Dwukrotnie większa odległość wymaga o połowę mniej bitów."}</p>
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
    note: "Dwa niezależne wiersze. Znając stan B, zawsze jednoznacznie odtworzysz stan A.",
  },
  {
    id: "swap",
    label: "Zamień 0 ↔ 1 w A",
    rows: [
      { name: "A = 0", values: [0, 1] },
      { name: "A = 1", values: [1, 0] },
    ],
    rank: 2,
    note: "Zmieniliśmy tylko etykiety po stronie A. Z każdego stanu B nadal odczytasz A — nic nie zginęło.",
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
    note: "Tabela urosła, ale trzeci wiersz to kopia pierwszego. Samo dopisywanie wierszy nie tworzy nowego powiązania.",
  },
  {
    id: "merge",
    label: "Zlej stany A",
    rows: [
      { name: "A = ∗", values: [1, 1] },
    ],
    rank: 1,
    note: "Po dodaniu wierszy w A został jeden stan, oznaczony ∗. B może nadal pokazać 0 albo 1, ale A już ich nie rozróżnia — tej straty nie cofniesz.",
  },
  {
    id: "free",
    label: "Osobne bity (dla porównania)",
    rows: [
      { name: "A = 0", values: [1, 1] },
      { name: "A = 1", values: [1, 1], redundant: true },
    ],
    rank: 1,
    note: "Wszystkie cztery układy są dozwolone, więc w tabeli same jedynki. Oba wiersze są identyczne — A niczego nie wymusza na B, stąd rząd wynosi tylko 1.",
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
          <button type="button" key={item.id} aria-pressed={modeId === item.id} onClick={() => setModeId(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="bits-ops-stage">
        <div className="bits-tables"><table>
          <caption>Na początku</caption>
          <thead><tr><th>A ↓ B →</th><th>0</th><th>1</th></tr></thead>
          <tbody>{[0,1].map(a => <tr key={a}><th scope="row">A = {a}</th>{[0,1].map(b =>
            <td key={b}><span className="bits-cell" data-nonzero={a===b}>{Number(a===b)}</span></td>)}</tr>)}</tbody>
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
      {modeId !== "duplicate" && <>
        {modeId !== "merge" && <Select label="Odczyt A" names={["A = 0","A = 1"]} index={read} change={setRead}/>}
        <Try key={modeId + read} question={`Odczyt A = ${modeId === "merge" ? "∗" : read}. Co może pokazać B?`}
          answers={["Tylko 0","Tylko 1","0 lub 1"].map((label,i) => {
            const answer = modeId === "free" || modeId === "merge" ? 2 : modeId === "swap" ? 1-read : read;
            return {label, correct:i === answer, why:answer===2 ? "W tym wierszu są dwie jedynki. Oba odczyty B pasują." : `Jedynka w tym wierszu stoi tylko w kolumnie B = ${answer}.`};
          })}/>
      </>}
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
          <button type="button" aria-pressed={wire === pair} key={pair} onClick={() => setWire(pair)}>Bit {pair}</button>
        ))}
      </div>
      <svg className="bits-wires" viewBox="0 0 330 96" aria-hidden="true">
        <path d="M117 6v84" stroke="var(--pink)" strokeDasharray="5 4" strokeWidth="2" />
        <line x1={65 + 100 * order.indexOf(wire[0]!)} x2={65 + 100 * order.indexOf(wire[1]!)}
          y1="44" y2="44" stroke="var(--cyan)" strokeWidth="3" />
        {order.map((site, i) => (
          <g key={site} transform={`translate(${65 + 100 * i} 44)`}>
            <circle r="19" fill="var(--bg-2)" stroke={wire.includes(site) ? "var(--cyan)" : "var(--dim)"} />
            <text y="6">{site}</text>
          </g>
        ))}
      </svg>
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
        {split ? "Bit łączy obie strony. Wiersz dla 0 i wiersz dla 1 wskazują różne kolumny. Rząd wynosi 2."
          : "Obie kopie bitu są po prawej. Po lewej jest tylko jeden możliwy stan. Rząd wynosi 1."}
      </output>
      <p className="tensor-note">Po przeliczeniu na bity · log₂ {split ? "2 = 1. Potrzebujesz jednego bitu zgodności między stronami." : "1 = 0. Po drugiej stronie podziału nie ma nic do uzgodnienia."}</p>
    </div>
  );
}
