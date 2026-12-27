import { useMemo, useState, type ReactNode } from "react";
import { MathTex } from "../lesson";
import "./geometry.css";
import { Bars, Gauge, Select } from "./tools";
import { ParticleDiagram } from "./ParticleDiagram";
import type { Strand, Point } from "./particles";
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

function Plot({ label, children, strands }: { label: string; children: ReactNode; strands: Strand[] }) {
  return (
    <ParticleDiagram className="geo-plot" width={320} height={190} label={label} strands={strands}>
      {children}
    </ParticleDiagram>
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
      <Choice options={["Dwa osobne przewody", "Połącz lokalnie w B"]} second={joined} choose={setJoined} />
      <table className="geo-join" aria-label="Układy bitów przed złączeniem przewodów w B i po nim">
        <thead><tr><th>A</th><th>W B (z AB │ z BC)</th><th>C</th></tr></thead>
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
      <p className="tensor-note">
        {joined
          ? "Lokalny filtr w B mnoży niezgodne pary (01 oraz 10) przez 0, a zgodne pary (00 oraz 11) przez 1. Na końcach A i C przetrwały wyłącznie zgodne układy."
          : "Zanim klikniesz połączenie, spójrz na środkową kolumnę. W dwóch wierszach obie końcówki w B pokazują tę samą cyfrę, a w dwóch pozostałych – różne cyfry."}
      </p>
      <p className="geo-result" aria-live="polite">
        {joined
          ? <>Zostają tylko <b>00</b> i <b>11</b> na końcach A oraz C. Bez dokładania połączeń między A i C powstał jeden przewód A–C.</>
          : <>Przewód AB daje pierwszy bit, a przewód BC niezależnie drugi bit. Razem mamy <b>4 układy</b>.</>}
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
    ? "Spacer tylko ulicami: z A do C przez B oraz z B do D przez A. Obie przekątne mają długość 2."
    : tree
      ? "Cztery alejki długości ½ zbiegają się w środkowym rozdrożu O. Odległość między każdą parą rogów wynosi 1."
      : "Płaski kwadrat o boku 1. Obie przekątne AC i BD mają długość równą pierwiastkowi z 2.";
  return (
    <div className="geo-experiment">
      <div className="geo-switch" role="group" aria-label="Wybierz układ dróg między czterema rogami parku">
        {squareModes.map(item => (
          <button type="button" key={item.id} aria-pressed={mode === item.id} onClick={() => setMode(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <Plot label={plotLabel} strands={[
        { color: "gold", points: tree ? [[95, 30], [160, 95], [225, 160]]
          : streets ? [[95, 30], [225, 30], [225, 160]] : [[95, 30], [225, 160]] },
        { color: "rose", points: tree ? [[225, 30], [160, 95], [95, 160]]
          : streets ? [[225, 30], [95, 30], [95, 160]] : [[225, 30], [95, 160]] },
      ]}>
        <rect x="95" y="30" width="130" height="130"
          fill="var(--mint)" fillOpacity=".09"
          stroke="var(--muted)" strokeWidth={tree ? 1.5 : 1} strokeOpacity={streets ? .4 : 1} strokeDasharray={tree ? "5 5" : undefined} />
        {tree ? (
          <>
            <circle cx="160" cy="95" r="5" fill="var(--text)" stroke="var(--bg-2)" strokeWidth="2" />
            <text x="160" y="79" fill="var(--text)">O</text>
            <text x="115" y="68" fill={lime}>½</text><text x="205" y="68" fill={lime}>½</text>
            <text x="205" y="132" fill={pink}>½</text><text x="115" y="132" fill={pink}>½</text>
          </>
        ) : (
          <text x="160" y="100">{streets ? "2" : "√2"}</text>
        )}
        <text x="160" y="18">1</text><text x="241" y="100">1</text>
        <text x="160" y="184">1</text><text x="79" y="100">1</text>
        <Site name="A" x={95} y={30} dx={-19} dy={5} />
        <Site name="B" x={225} y={30} dx={19} dy={5} />
        <Site name="C" x={225} y={160} dx={19} dy={5} />
        <Site name="D" x={95} y={160} dx={-19} dy={5} />
      </Plot>
      <div className="geo-result" aria-live="polite">
        <Bars max={8} rows={[
          { label: "Przekątne²", n: streets ? 8 : tree ? 2 : 4, text: streets ? "8" : tree ? "2" : "4" },
          { label: "Boki²", n: 4, text: "4" },
        ]} />
        {streets ? (
          <>Przejście na ukos jest zamknięte. Trasa z A do C biegnie przez B, a z B do D przez A. Na górnym boku mijają się oba błyski.<br /><b>2² + 2² = 8</b> przekracza limit 4 – test czterech rogów oblany.</>
        ) : tree ? (
          <>Każde dwa rogi łączy droga przez środek O o długości ½ + ½ = 1.<br /><b>1² + 1² = 2</b> mieści się poniżej 4 z dużym zapasem (geometria o niedodatniej krzywiźnie).</>
        ) : (
          <>Każda przekątna na płaskiej kartce ma długość √2.<br /><b>(√2)² + (√2)² = 4</b> – dokładnie na granicy (równość z reguły równoległoboku).</>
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
const b: Point = [ax, base];
const c: Point = [cx, base];

function RightTriangle({ height = ab, mode, children }: {
  height?: number;
  mode: "routes" | "shared" | "independent";
  children?: ReactNode;
}) {
  const independent = mode === "independent";
  const ay = base - height * scale;
  const a: Point = [ax, ay];
  const hypotenuse = number.format(Math.hypot(height, bc));
  return (
    <Plot strands={mode === "routes" ? [
      { points: [a, b, c], color: "gold" },
      { points: [a, c], color: "mint" },
    ] : [
      { points: [a, b], color: independent ? "rose" : "mint" },
      { points: [b, c], color: independent ? "gold" : "mint" },
      { points: [a, c], color: "mint" },
    ]} label={"Trójkąt prostokątny z kątem prostym w B. AB = " + height + ", BC = 4, AC ≈ " + hypotenuse}>
      <polygon points={[ax, ay, ax, base, cx, base].join(" ")} fill={cyan} fillOpacity={independent ? 0 : 0.1} />
      <path d="M80 140 H94 V154" stroke="var(--dim)" fill="none" />
      <text x={ax - 18} y={(base + ay) / 2 + 4} fill={mode === "routes" ? lime : independent ? pink : cyan}>{height}</text>
      <text x={160} y={177} fill={mode === "shared" ? cyan : lime}>{bc}</text>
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
      <RightTriangle mode="routes" height={height} />
      <p className="tensor-caption">Oba błyski ruszają z A z tą samą prędkością. Turkusowy biegnie prosto do C, a bursztynowy skręca w B. Różnica długości dróg{height < 3 ? " po zaokrągleniu" : ""} wynosi {number.format(height + bc - Math.hypot(height, bc))}.</p>
      <Bars max={7} rows={[
        { label: "Prosto AC", n: Math.hypot(height, bc), text: number.format(Math.hypot(height, bc)) },
        { label: "Przez B", n: height + bc, text: String(height + bc) },
      ]} />
      <label>
        Długość boku AB = {height} (bok BC = 4 pozostaje stały)
        <input type="range" min="1" max="3" step="1" value={height} onChange={e => setHeight(e.target.valueAsNumber)} />
      </label>
      <p className="geo-result">
        Docelowa cena przewodu AC na płaskiej kartce: <MathTex tex={`\\sqrt{${height}^2 + 4^2}`} /> {height === 3 ? "=" : "≈"} <b>{number.format(Math.hypot(height, bc))}</b>
      </p>
    </div>
  );
}

export function TriangleLabels() {
  const [independent, setIndependent] = useState(false);
  return (
    <div className="geo-experiment">
      <Choice options={["Jeden wspólny bit (A, B, C)", "Trzy osobne pary (AB, BC, AC)"]} second={independent} choose={setIndependent} />
      <RightTriangle mode={independent ? "independent" : "shared"}>
        {independent
          ? <>
              <text x="96" y="95" fill={pink}>i</text>
              <text x="160" y="141" fill={lime}>j</text>
              <text x="141" y="103" fill={cyan}>k</text>
            </>
          : <text x="127" y="119" fill={cyan}>i</text>}
      </RightTriangle>
      <div className="bits-actions bits-labels" aria-label="Wszystkie dozwolone układy bitów">
        {(independent ? ["000", "001", "010", "011", "100", "101", "110", "111"] : ["000", "111"]).map(code => <span key={code}>{code}</span>)}
      </div>
      <p className="tensor-caption">
        {independent
          ? "Trzy oddzielne pary: kolejne cyfry to wyniki trzech niezależnych monet na bokach AB (i), BC (j) oraz AC (k)."
          : "Jeden wspólny stan dla trzech miejsc naraz: kolejne cyfry to odczyty w A, B i C – wszystkie trzy muszą być identyczne."}
      </p>
      <div className="geo-result" aria-live="polite">
        {independent
          ? <>Trzy niezależne przewody i, j, k. Razem 2 × 2 × 2 = 8 układów.<br />Cena = cały obwód: <b>3 + 4 + 5 = {perimeter}</b></>
          : <>Jeden wspólny bit i spina A, B i C naraz. Tylko 2 układy (000 albo 111).<br />Cena = połowa obwodu: <b>(3 + 4 + 5) / 2 = {perimeter / 2}</b></>}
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
  const perimeterPath = useMemo<Strand[]>(() => {
    const a: Point = [ax, 34];
    return [{ points: outside ? [a, b, c, [dx, dy], a] : [a, b, c, a], color: "gold" }];
  }, [dx, dy, outside]);
  const ad = Math.hypot(bc * t, ab * (1 - t));
  const dc = Math.hypot(bc * (1 - t), ab * t);
  const length = ab + bc + (outside ? ad + dc : ac);
  const { left, right, width } = shadowAt(angle);
  const theta = angle * Math.PI / 180;
  const projected = (4 * t - 2) * Math.cos(theta) - (1.5 - 3 * t) * Math.sin(theta);
  const extended = Math.max(right, projected) - Math.min(left, projected);
  const unit = double ? 2 : 1;
  const position = outside ? "poza trójkątem (za bokiem AC)" : t === 0.5 ? "dokładnie na boku AC" : "wewnątrz trójkąta";
  return (
    <div className="geo-experiment">
      <Plot strands={perimeterPath} label={"Punkt D " + position + ". Obwód otoczki wypukłej ≈ " + number.format(length * unit)}>
        <path d="M80 154 L240 34 M80 34 L240 154" stroke="var(--dim)" strokeDasharray="4 5" fill="none" />
        <polygon points={perimeterPath[0]!.points.flat().join(" ")} fill={lime} fillOpacity=".08" />
        <Site name="A" x={ax} y={34} />
        <Site name="B" x={ax} y={base} dx={-17} dy={16} />
        <Site name="C" x={cx} y={base} dx={17} dy={16} />
        <Site name="D" x={dx} y={dy} color={pink} dx={15} dy={-10} />
      </Plot>
      <label>
        Położenie punktu D · {position}
        <input type="range" min="10" max="100" step="5" value={percent} onChange={e => setPercent(e.target.valueAsNumber)} />
      </label>
      <Gauge label="Kierunek światła (kąt rzutu)" min={0} max={180} value={angle} display={angle + "°"} change={setAngle} />
      <Bars max={5 * unit} rows={[
        { label: "Cień ABC", n: width * unit, text: number.format(width * unit) },
        { label: "Z punktem D", n: extended * unit, text: number.format(extended * unit) },
      ]} />
      <p className="tensor-caption">{outside
        ? "Napięta gumka biegnie teraz z C przez D do A. Jej obwód wzrósł."
        : "Gumka wciąż łączy C bezpośrednio z A. Przesuwanie D wewnątrz trójkąta nie zmienia obwodu."}</p>
      <p className="tensor-note">
        {extended - width > 1e-8
          ? "W tym kierunku punkt D wystaje poza trójkąt i staje się nowym skrajnym punktem – cień wyraźnie się wydłużył."
          : outside
            ? "Punkt D jest już za bokiem AC, ale akurat przy tym kącie światła chowa się w cieniu trójkąta. Ustaw kąt 53°, żeby zobaczyć, jak wydłuża cień."
            : "Dopóki D pozostaje wewnątrz trójkąta lub na jego boku, nie wydłuży cienia przy żadnym kącie światła. Przesuń D za bok AC."}
      </p>
      {double && <Select label="Liczba kolorów" names={["2 kolory", "4 kolory", "8 kolorów"]} index={bits - 1} change={i => setBits(i + 1)} />}
      <div className="geo-result" aria-live="polite">
        Obwód napiętej gumki ({outside ? "ABCD" : "ABC"}) ≈ {number.format(length * unit)}<br />
        Cena wspólnej etykiety ≈ {number.format(length * unit)} ÷ 2 × {bits} = <b>{number.format(length * unit * bits / 2)}</b>
      </div>
    </div>
  );
}

export function MapLimits() {
  const [caseId, setCase] = useState(0);
  return (
    <div className="tensor-stack">
      <Select
        label="Wybierz pytanie o zakres twierdzenia"
        names={["Czy istnieje płaska wycena?", "Czy każda wycena jest taka sama?", "Czy to dowód o fizyce?"]}
        index={caseId}
        change={setCase}
      />
      <p className="tensor-note" aria-live="polite">{[
        "Tak – właśnie tego dotyczy wynik matematyczny w tym rozdziale. Dla dowolnej skończenie wymiarowej przestrzeni euklidesowej (a nawet przestrzeni Hilberta) można skonstruować spójny system cen, który odtwarza zwykłe odległości.",
        "Nie – istnienie jednej płaskiej wyceny nie wymusza, żeby wszystkie punkty widma były płaskie. Już w Rozdziale 2 proste podziały A | BC oraz C | AB dawały tej samej parze AB różne ceny.",
        "Nie – matematyka sama z siebie nie wybiera trzech wymiarów przestrzeni i nie mierzy odległości w kosmosie. Do przejścia w stronę fizyki potrzebny byłby konkretny model zjawisk i sprawdzalne przewidywania doświadczalne.",
      ][caseId]}</p>
    </div>
  );
}
