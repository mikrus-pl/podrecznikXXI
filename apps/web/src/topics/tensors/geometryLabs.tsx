import { useState, type ReactNode } from "react";
import { MathTex } from "../lesson";
import "./geometry.css";
import { Bars, Gauge, Select } from "./tools";
import { shadowAt } from "./models";

const number = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 });
const lime = "var(--lime)";
const cyan = "var(--cyan)";
const pink = "var(--pink)";

function Choice({ options, second, choose }: {
  options: [string, string];
  second: boolean;
  choose: (second: boolean) => void;
}) {
  return (
    <div className="geo-switch">
      {options.map((label, i) => (
        <button type="button" key={label} aria-pressed={second === (i === 1)} onClick={() => choose(i === 1)}>
          {label}
        </button>
      ))}
    </div>
  );
}

function Plot({ label, children, height = 190 }: { label: string; children: ReactNode; height?: number }) {
  return (
    <svg className="geo-plot" viewBox={"0 0 320 " + height} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function Site({ x, y, name, color = "var(--text)", dx = 0, dy = -15 }: {
  x: number; y: number; name: string; color?: string; dx?: number; dy?: number;
}) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <circle r={7} fill={color} stroke="var(--bg-2)" strokeWidth={2} />
      <text x={dx} y={dy} fill={color}>{name}</text>
    </g>
  );
}

export function JoinWires() {
  const [joined, setJoined] = useState(false);
  return (
    <div className="geo-experiment">
      <Choice options={["Dwa osobne bity", "Połącz w B"]} second={joined} choose={setJoined} />
      <table className="geo-join" aria-label="Układy bitów przed połączeniem i po nim">
        <thead><tr><th>A</th><th>B ma oba końce</th><th>C</th></tr></thead>
        <tbody>
          {[[0, 0], [0, 1], [1, 0], [1, 1]].map(([left, right]) => {
            const removed = joined && left !== right;
            return (
              <tr key={String(left) + right} data-removed={removed || undefined}>
                <td>{left}</td>
                <td><span>{left}</span> {joined ? (removed ? "≠" : "=") : "│"} <span>{right}</span></td>
                <td>{right}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="tensor-note">{joined ? "Dla A = 0 i C = 1 para w B to 01. Mnożymy jej wkład przez 0. Dla A = 0 i C = 0 para 00 ma współczynnik 1." : "Wybierz połączenie. Zanim klikniesz, sprawdź w środkowej kolumnie, które wiersze mają dwie różne cyfry."}</p>
      <p className="geo-result" aria-live="polite">
        {joined ? <>Zostają tylko <b>00</b> i <b>11</b> na końcach A i C. Oba końce mają ten sam bit.</>
          : <>A i B mają wspólny pierwszy bit. B i C mają wspólny drugi bit. Razem są <b>4 układy</b>.</>}
      </p>
    </div>
  );
}

const squareModes = [
  { id: "flat", label: "Przez park (płasko)" },
  { id: "tree", label: "Przez jedno rozdroże" },
  { id: "streets", label: "Tylko ulicami" },
] as const;

export function SquareTest() {
  const [mode, setMode] = useState<(typeof squareModes)[number]["id"]>("flat");
  const streets = mode === "streets";
  const tree = mode === "tree";
  const plotLabel = streets
    ? "Z A do C przez B i z B do D przez A. Obie drogi mają długość 2."
    : tree
      ? "Cztery alejki długości ½ zbiegają się w środkowym rozdrożu O. Odległość między każdą parą rogów wynosi 1."
      : "Kwadrat o boku 1. Obie przekątne mają długość równą pierwiastkowi z 2.";
  return (
    <div className="geo-experiment">
      <div className="geo-switch" role="group" aria-label="Wybierz układ dróg w parku">
        {squareModes.map(item => (
          <button type="button" key={item.id} aria-pressed={mode === item.id} onClick={() => setMode(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <Plot label={plotLabel}>
        <rect x="95" y="30" width="130" height="130"
          fill="var(--mint)" fillOpacity=".09"
          stroke="var(--muted)" strokeWidth={tree ? 1.5 : 2} strokeDasharray={tree ? "5 5" : undefined} />
        {tree ? (
          <>
            <path d="M95 30 L160 95 M225 30 L160 95" stroke={lime} fill="none" strokeWidth="3" />
            <path d="M225 160 L160 95 M95 160 L160 95" stroke={pink} fill="none" strokeWidth="3" />
            <circle cx="160" cy="95" r="5" fill="var(--text)" stroke="var(--bg-2)" strokeWidth="2" />
            <text x="160" y="79" fill="var(--text)">O</text>
            <text x="115" y="68" fill={lime}>½</text><text x="205" y="68" fill={lime}>½</text>
            <text x="205" y="132" fill={pink}>½</text><text x="115" y="132" fill={pink}>½</text>
          </>
        ) : (
          <>
            <path d={streets ? "M95 30 H225 V160" : "M95 30 L225 160"} stroke={lime} fill="none" strokeWidth="3" />
            <path d={streets ? "M225 30 H95 V160" : "M225 30 L95 160"} stroke={pink} fill="none" strokeDasharray="6 5" strokeWidth="3" />
            <text x="160" y="100">{streets ? "2" : "√2"}</text>
          </>
        )}
        <text x="160" y="18">1</text><text x="241" y="100">1</text>
        <text x="160" y="184">1</text><text x="79" y="100">1</text>
        <Site name="A" x={95} y={30} dx={-19} dy={5} />
        <Site name="B" x={225} y={30} dx={19} dy={5} />
        <Site name="C" x={225} y={160} dx={19} dy={5} />
        <Site name="D" x={95} y={160} dx={-19} dy={5} />
      </Plot>
      <div className="geo-result" aria-live="polite">
        <Bars max={8} rows={[{ label:"Przekątne²", n:streets ? 8 : tree ? 2 : 4, text: streets ? "8" : tree ? "2" : "4" },
          {label:"Boki²", n:4, text:"4"}]}/>
        {streets ? (
          <>Każda droga na ukos wymaga dwóch boków.<br /><b>2² + 2² = 8</b> przekracza 4.</>
        ) : tree ? (
          <>Każde dwa rogi łączy droga przez środek o długości ½ + ½ = 1.<br /><b>1² + 1² = 2</b> mieści się z zapasem (geometria o niedodatniej krzywiźnie).</>
        ) : (
          <>Każda przekątna ma długość √2.<br /><b>(√2)² + (√2)² = 4</b> — dokładnie na granicy (prawo równoległoboku na płaskiej kartce).</>
        )}
      </div>
    </div>
  );
}

// A=(0,3), B=(0,0), C=(4,0). Every diagram uses the same right angle at B.
const ab = 3;
const bc = 4;
const ac = Math.hypot(ab, bc);
const perimeter = ab + bc + ac;
const scale = 40;
const ax = 80;
const base = 154;
const cx = ax + scale * bc;

function RightTriangle({ height = ab, independent = false, children }: {
  height?: number;
  independent?: boolean;
  children?: ReactNode;
}) {
  const ay = base - height * scale;
  const hypotenuse = number.format(Math.hypot(height, bc));
  return (
    <Plot label={"Trójkąt prostokątny. AB = " + height + ", BC = 4, AC ≈ " + hypotenuse}>
      <polygon points={[ax, ay, ax, base, cx, base].join(" ")} fill={cyan} fillOpacity={independent ? 0 : 0.1} />
      <path d="M80 140 H94 V154" stroke="var(--dim)" fill="none" />
      <line x1={ax} y1={ay} x2={ax} y2={base} stroke={independent ? pink : cyan} strokeWidth={3} />
      <line x1={ax} y1={base} x2={cx} y2={base} stroke={independent ? lime : cyan} strokeWidth={3} />
      <line x1={cx} y1={base} x2={ax} y2={ay} stroke={cyan} strokeWidth={3} />
      <text x={ax - 18} y={(base + ay) / 2 + 4} fill={independent ? pink : cyan}>{height}</text>
      <text x={160} y={177} fill={independent ? lime : cyan}>{bc}</text>
      <text x="182" y={(base + ay) / 2 - 10} fill={cyan}>{hypotenuse}</text>
      <Site name="A" x={ax} y={ay} />
      <Site name="B" x={ax} y={base} dx={-17} dy={16} />
      <Site name="C" x={cx} y={base} dx={17} dy={16} />
      {children}
    </Plot>
  );
}

export function EuclideanWire() {
  const [height, setHeight] = useState(ab);
  return (
    <div className="geo-experiment">
      <RightTriangle height={height} />
      <Bars max={7} rows={[
        {label:"Przez B", n:height+bc, text: String(height+bc)},
        {label:"Prosto", n: Math.hypot(height,bc), text: number.format(Math.hypot(height,bc))},
      ]}/>
      <label>
        Wysokość AB = {height}
        <input type="range" min="1" max="3" step="1" value={height} onChange={e => setHeight(e.target.valueAsNumber)} />
      </label>
      <p className="geo-result">
        Cena bitu AC = <MathTex tex={`\\sqrt{${height}^2 + 4^2}`} /> {height === 3 ? "=" : "≈"} <b>{number.format(Math.hypot(height, bc))}</b>
      </p>
    </div>
  );
}

export function TriangleLabels() {
  const [independent, setIndependent] = useState(false);
  return (
    <div className="geo-experiment">
      <Choice options={["Jeden wspólny bit", "Osobny bit na boku"]} second={independent} choose={setIndependent} />
      <RightTriangle independent={independent}>
        {independent
          ? <>
              <text x="96" y="95" fill={pink}>i</text>
              <text x="160" y="141" fill={lime}>j</text>
              <text x="141" y="103" fill={cyan}>k</text>
            </>
          : <text x="127" y="119" fill={cyan}>i</text>}
      </RightTriangle>
      <div className="bits-actions bits-labels" aria-label="Wszystkie możliwe wyniki">
        {(independent ? ["000","001","010","011","100","101","110","111"] : ["000","111"]).map(code => <span key={code}>{code}</span>)}
      </div>
      <p className="tensor-caption">{independent ? "Kolejne cyfry opisują boki AB, BC, AC. Mogą różnić się od siebie." : "Kolejne cyfry opisują odczyty w A, B, C. Muszą być identyczne."}</p>
      <div className="geo-result" aria-live="polite">
        {independent
          ? <>Trzy bity i, j, k. Każde miejsce widzi dwa bity. Razem 2 × 2 × 2 = 8 układów.<br /><b>3 + 4 + 5 = {perimeter}</b></>
          : <>Jeden bit i. Wszystkie miejsca widzą 0 albo wszystkie widzą 1. Razem 2 układy.<br /><b>(3 + 4 + 5) / 2 = {perimeter / 2}</b></>}
      </div>
    </div>
  );
}

export function Hull({ double = false }: { double?: boolean }) {
  const [angle, setAngle] = useState(53);
  const [bits, setBits] = useState(double ? 2 : 1);
  const [percent, setPercent] = useState(30);
  // D moves from B toward the fourth vertex of the 3-by-4 rectangle.
  const t = percent / 100;
  const dx = ax + bc * t * scale;
  const dy = base - ab * t * scale;
  const outside = t > 0.5;
  const boundary = outside ? [ax, 34, ax, base, cx, base, dx, dy] : [ax, 34, ax, base, cx, base];
  const ad = Math.hypot(bc * t, ab * (1 - t));
  const dc = Math.hypot(bc * (1 - t), ab * t);
  const length = ab + bc + (outside ? ad + dc : ac);
  const { left, right, width } = shadowAt(angle);
  const theta = angle * Math.PI / 180;
  const projected = (4*t - 2) * Math.cos(theta) - (1.5 - 3*t) * Math.sin(theta);
  const extended = Math.max(right, projected) - Math.min(left, projected);
  const unit = double ? 2 : 1;
  const position = outside ? "za bokiem AC" : t === 0.5 ? "na boku AC" : "w trójkącie";
  return (
    <div className="geo-experiment">
      <Plot label={"Punkt D " + position + ". Obwód otoczki ≈ " + number.format(length * unit)}>
        <path d="M80 154 L240 34 M80 34 L240 154" stroke="var(--dim)" strokeDasharray="4 5" fill="none" />
        <polygon points={boundary.join(" ")} fill={lime} fillOpacity=".08" stroke={lime} strokeWidth={3} />
        <Site name="A" x={ax} y={34} />
        <Site name="B" x={ax} y={base} dx={-17} dy={16} />
        <Site name="C" x={cx} y={base} dx={17} dy={16} />
        <Site name="D" x={dx} y={dy} color={pink} dx={15} dy={-10} />
      </Plot>
      <label>
        Położenie D · {position}
        <input type="range" min="10" max="100" step="5" value={percent} onChange={e => setPercent(e.target.valueAsNumber)} />
      </label>
      <Gauge label="Kąt rzutu" min={0} max={180} value={angle} display={angle+"°"} change={setAngle}/>
      <Bars max={5 * unit} rows={[
        {label:"Cień ABC", n:width*unit, text:number.format(width*unit)},
        {label:"Z punktem D", n:extended*unit, text:number.format(extended*unit)},
      ]}/>
      <p className="tensor-note">{extended - width > 1e-8 ? "W tym kierunku D jest nowym skrajnym punktem. Cień się wydłużył." : outside ?
        "D jest na zewnątrz, lecz ten cień nie urósł. Ustaw kąt 53° i porównaj." :
        "D nie może wydłużyć cienia w żadnym kierunku. Przesuń go za bok AC."}</p>
      {double && <Select label="Liczba kolorów" names={["2 kolory","4 kolory","8 kolorów"]} index={bits-1} change={i=>setBits(i+1)}/>}
      <div className="geo-result" aria-live="polite">
        Obwód {outside ? "ABCD" : "ABC"} ≈ {number.format(length * unit)}<br/>
        Cena ≈ {number.format(length * unit)} ÷ 2 × {bits} = <b>{number.format(length * unit * bits / 2)}</b>
      </div>
    </div>
  );
}

export function MapLimits() {
  const [caseId, setCase] = useState(0);
  return <div className="tensor-stack">
    <Select label="Wybierz wniosek" names={["Czy istnieje taka wycena?", "Czy każda jest taka?", "Czy tak działa przyroda?"]} index={caseId} change={setCase}/>
    <p className="tensor-note" aria-live="polite">{[
      "Wystarczy skonstruować jeden zgodny przepis, który odtwarza odległości na płaszczyźnie. Takiego wyniku dotyczy ten rozdział.",
      "Istnienie jednego przepisu nie ustala wszystkich. Wróć do podziału A | BC i C | AB. Już te dwie wyceny inaczej mierzą połączenie AB.",
      "Potrzebny byłby model wiążący punkty i ceny z mierzalnymi zjawiskami. Dopiero wtedy można zaprojektować test fizyczny.",
    ][caseId]}</p>
  </div>;
}
