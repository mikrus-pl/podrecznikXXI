/**
 * Przewodnik czy izolator? Tester w obwodzie (SVG, bez three.js).
 * zespół: f8
 *
 * Obwód: bateria 4,5 V, żarówka, amperomierz i dwa zaciski („krokodylki”), między którymi wkładamy badaną próbkę.
 * Ciecze badamy w zlewce z dwiema metalowymi blaszkami (elektrodami) podłączonymi do zacisków.
 *
 * Model (liczony): I = U / (R_wew + R_żarówki + R_próbki), U = 4,5 V, R_wew = 1 Ω, R_żarówki = 15 Ω (stały –
 * w prawdziwej żarówce opór rośnie, gdy żarnik się nagrzewa; dla tej sceny to bez znaczenia). Opory próbek
 * długości ok. 5 cm (rzędy wielkości): metale tysięczne części oma, rysik grafitowy ok. 12 Ω, woda z solą
 * (stężony roztwór, blaszki 2 cm od siebie) ok. 25 Ω, woda z kranu ok. 2 kΩ, woda destylowana ok. 200 kΩ,
 * suche drewno, papier, plastik, guma i szkło – od 10 GΩ wzwyż. Moc żarówki P = I²·R; żarówka zaczyna się
 * żarzyć, gdy dostaje kilka procent pełnej mocy. Amperomierz pokazuje natężenie w mA (dwie cyfry po przecinku);
 * prąd mniejszy niż 0,005 mA pokazuje jako 0,00 mA.
 * Strzałki umownego kierunku prądu na przewodach są tym wyraźniejsze, im większy prąd (skala logarytmiczna).
 *
 * Elementy (id → YAML `parts`): "bateria", "zarowka", "amperomierz", "zaciski", "probka", "przewody".
 * Stan (`controls` / `state` / `params`):
 *   probka      "brak" | "miedz" | "gwozdz" | "folia" | "grafit" | "plastik" | "guma" | "drewno" | "szklo" |
 *               "papier" | "woda" | "woda-sol" | "destylowana"   (domyślnie "brak")
 *   amperomierz bool – amperomierz w obwodzie (false: zamiast niego zwykły przewód), domyślnie true
 */
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { F, FONT, MONO, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const U = 4.5;
const R_WEW = 1;
const R_ZAR = 15;
const P_MAX = (U / (R_WEW + R_ZAR)) ** 2 * R_ZAR;

interface Probka {
  nazwa: string;
  R: number;
  ciecz?: boolean;
}

const PROBKI: Record<string, Probka> = {
  brak: { nazwa: "nic – przerwa w obwodzie", R: Infinity },
  miedz: { nazwa: "drut miedziany", R: 0.002 },
  gwozdz: { nazwa: "gwóźdź (stal)", R: 0.01 },
  folia: { nazwa: "pasek folii aluminiowej", R: 0.005 },
  grafit: { nazwa: "rysik ołówka (grafit)", R: 12 },
  plastik: { nazwa: "plastikowa słomka", R: 1e12 },
  guma: { nazwa: "gumka do mazania", R: 1e12 },
  drewno: { nazwa: "suchy drewniany patyczek", R: 1e10 },
  szklo: { nazwa: "szklany pręcik", R: 1e13 },
  papier: { nazwa: "pasek papieru", R: 1e11 },
  woda: { nazwa: "woda z kranu", R: 2000, ciecz: true },
  "woda-sol": { nazwa: "woda z solą", R: 25, ciecz: true },
  destylowana: { nazwa: "woda destylowana", R: 2e5, ciecz: true },
};

type Pt = { x: number; y: number };

function grot(p: Pt, kier: Pt, kolor: string, op: number) {
  const px = -kier.y;
  const py = kier.x;
  const a = `${p.x + kier.x * 7},${p.y + kier.y * 7}`;
  const b = `${p.x - kier.x * 5 + px * 5.5},${p.y - kier.y * 5 + py * 5.5}`;
  const c = `${p.x - kier.x * 5 - px * 5.5},${p.y - kier.y * 5 - py * 5.5}`;
  return <polygon points={`${a} ${b} ${c}`} fill={kolor} opacity={op} />;
}

/** Odczyt amperomierza po polsku: „250 mA”, „2,2 mA”, „0,02 mA”. */
function odczyt(I: number): string {
  const mA = I * 1000;
  if (mA >= 100) return `${fmt(mA, 0)} mA`;
  if (mA >= 10) return `${fmt(mA, 1)} mA`;
  return `${fmt(mA, 2)} mA`;
}

function Krokodylek({ x, y, s }: { x: number; y: number; s: 1 | -1 }) {
  // s = 1: szczęki skierowane w prawo
  return (
    <g>
      <rect x={s > 0 ? x - 26 : x} y={y - 7} width={26} height={14} rx={3} fill="#c94b4b" />
      <path
        d={`M${x},${y - 7} L${x + s * 16},${y - 4} L${x + s * 16},${y + 4} L${x},${y + 7} Z`}
        fill={F.metal}
        stroke="#7f86ad"
        strokeWidth={1}
      />
    </g>
  );
}

function Probka({ id, x1, x2, y }: { id: string; x1: number; x2: number; y: number }) {
  const w = x2 - x1;
  switch (id) {
    case "miedz":
      return <path d={`M${x1},${y} Q${x1 + w / 2},${y - 10} ${x2},${y}`} fill="none" stroke={F.copper} strokeWidth={4} strokeLinecap="round" />;
    case "gwozdz":
      return (
        <g>
          <rect x={x1} y={y - 4} width={w - 8} height={8} fill="#9ea4bf" />
          <path d={`M${x2 - 8},${y - 4} L${x2 + 4},${y} L${x2 - 8},${y + 4} Z`} fill="#9ea4bf" />
          <rect x={x1 - 4} y={y - 9} width={6} height={18} rx={1} fill="#b5bad3" />
        </g>
      );
    case "folia":
      return <path d={`M${x1},${y} q${w / 8},-6 ${w / 4},0 t${w / 4},0 t${w / 4},0 t${w / 4},0`} fill="none" stroke="#d7dbea" strokeWidth={7} strokeLinecap="round" />;
    case "grafit":
      return <rect x={x1} y={y - 3} width={w} height={6} rx={3} fill="#4a4d5c" stroke="#7b7f93" strokeWidth={1} />;
    case "plastik":
      return <rect x={x1} y={y - 6} width={w} height={12} rx={6} fill="#5cc8e6" fillOpacity={0.75} />;
    case "guma":
      return <rect x={x1 + 6} y={y - 11} width={w - 12} height={22} rx={5} fill="#f08fb0" />;
    case "drewno":
      return <rect x={x1} y={y - 5} width={w} height={10} rx={3} fill="#b8864f" />;
    case "szklo":
      return <rect x={x1} y={y - 5} width={w} height={10} rx={5} fill="rgba(200,225,255,0.35)" stroke="rgba(220,235,255,0.7)" />;
    case "papier":
      return <rect x={x1} y={y - 8} width={w} height={16} rx={1} fill="#eeeae0" />;
    default:
      return null;
  }
}

export default function PrzewodnikCzyIzolator() {
  const id = String(useSceneValue("probka", "brak"));
  const zAmper = useSceneValue<unknown>("amperomierz", true) !== false;
  const probka = PROBKI[id] ?? PROBKI.brak!;
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 820, 720);

  /* ── model ── */
  const I = Number.isFinite(probka.R) ? U / (R_WEW + R_ZAR + probka.R) : 0;
  const P = I * I * R_ZAR;
  const blask = clamp((P / P_MAX - 0.03) / 0.97, 0, 1) ** 0.6;
  const widocznosc = I > 0 ? clamp(Math.log10(I / 1e-6) / 5, 0, 1) : 0;

  /* ── geometria ── */
  const xL = 46;
  const xR = W - 46;
  const yT = 92;
  const yB = 268;
  const xs = W / 2; // środek próbki
  const pol = Math.min(70, (xR - xL) * 0.16); // połowa przerwy na próbkę
  const ciecz = !!probka.ciecz;
  const yZlewka = yB + 28;

  const prad = "#4aa8ff";
  const strz = widocznosc > 0.02;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Obwód z próbką: ${probka.nazwa}`}>
      {/* przewody */}
      <SvgPart id="przewody" anchor={[xL + 40, yT - 20]}>
        <path
          d={`M${xs - pol - 26},${yB} L${xL},${yB} L${xL},${yT} L${xR},${yT} L${xR},${yB} L${xs + pol + 26},${yB}`}
          fill="none"
          stroke="#8e93b8"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {strz && (
          <g>
            {grot({ x: xL + (xs - xL) * 0.4, y: yT }, { x: 1, y: 0 }, prad, widocznosc)}
            {grot({ x: xs + (xR - xs) * 0.6, y: yT }, { x: 1, y: 0 }, prad, widocznosc)}
            {grot({ x: xR, y: yT + 30 }, { x: 0, y: 1 }, prad, widocznosc)}
            {grot({ x: xR - (xR - xs) * 0.35, y: yB }, { x: -1, y: 0 }, prad, widocznosc)}
            {grot({ x: xL + (xs - xL) * 0.35, y: yB }, { x: -1, y: 0 }, prad, widocznosc)}
            {grot({ x: xL, y: yB - 30 }, { x: 0, y: -1 }, prad, widocznosc)}
          </g>
        )}
      </SvgPart>

      {/* bateria */}
      <SvgPart id="bateria" anchor={[xL + 40, (yT + yB) / 2 + 44]}>
        <rect x={xL - 18} y={(yT + yB) / 2 - 38} width={36} height={76} rx={6} fill="#2f3150" stroke="#6f74a0" strokeWidth={1.5} />
        <text x={xL} y={(yT + yB) / 2 - 22} textAnchor="middle" fontSize={16} fontWeight={700} fill={F.plus} fontFamily={FONT}>
          +
        </text>
        <text x={xL} y={(yT + yB) / 2 + 30} textAnchor="middle" fontSize={18} fontWeight={700} fill={F.minus} fontFamily={FONT}>
          −
        </text>
        <text x={xL + 26} y={(yT + yB) / 2 + 5} fontSize={15} fill={F.muted} fontFamily={FONT}>
          4,5 V
        </text>
      </SvgPart>

      {/* żarówka */}
      <SvgPart id="zarowka" anchor={[xs + 40, yT - 44]}>
        {blask > 0 && <circle cx={xs} cy={yT - 22} r={22 + 34 * blask} fill="#ffe2a6" fillOpacity={0.1 + 0.22 * blask} />}
        <circle cx={xs} cy={yT - 22} r={19} fill={blask > 0 ? "#ffe2a6" : "#24233a"} fillOpacity={blask > 0 ? 0.25 + 0.75 * blask : 1} stroke="#c8c6dc" strokeWidth={1.5} />
        <path d={`M${xs - 7},${yT - 20} l4,-8 l3,8 l3,-8 l4,8`} fill="none" stroke={blask > 0 ? "#fff3c9" : "#8a87a3"} strokeWidth={1.6} />
        <rect x={xs - 9} y={yT - 5} width={18} height={10} rx={2} fill="#9ea4bf" />
      </SvgPart>

      {/* amperomierz */}
      <SvgPart id="amperomierz" anchor={[xR - 46, (yT + yB) / 2 - 44]}>
        {zAmper ? (
          <g>
            <circle cx={xR} cy={(yT + yB) / 2} r={22} fill="#1c1b30" stroke={prad} strokeWidth={2.5} />
            <text x={xR} y={(yT + yB) / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={prad} fontFamily={FONT}>
              A
            </text>
            <rect x={xR - 132} y={(yT + yB) / 2 - 17} width={98} height={34} rx={6} fill="#0f1a12" stroke="#3b4a2c" />
            <text
              x={xR - 40}
              y={(yT + yB) / 2 + 6}
              textAnchor="end"
              fontSize={16}
              fontWeight={600}
              fill={F.accent}
              fontFamily={MONO}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {odczyt(I)}
            </text>
          </g>
        ) : (
          <rect x={xR - 2} y={(yT + yB) / 2 - 22} width={4} height={44} fill="none" />
        )}
      </SvgPart>

      {/* zaciski i próbka */}
      <SvgPart id="zaciski" anchor={[xs - pol - 40, yB + 34]}>
        {ciecz ? (
          <g>
            <path d={`M${xs - pol - 26},${yB} L${xs - 24},${yB} L${xs - 24},${yZlewka + 8}`} fill="none" stroke="#8e93b8" strokeWidth={3} />
            <path d={`M${xs + pol + 26},${yB} L${xs + 24},${yB} L${xs + 24},${yZlewka + 8}`} fill="none" stroke="#8e93b8" strokeWidth={3} />
          </g>
        ) : (
          <g>
            <Krokodylek x={xs - pol} y={yB} s={1} />
            <Krokodylek x={xs + pol} y={yB} s={-1} />
          </g>
        )}
      </SvgPart>

      <SvgPart id="probka" anchor={[xs + pol + 10, ciecz ? yZlewka + 40 : yB - 30]}>
        {ciecz ? (
          <g>
            <path
              d={`M${xs - 52},${yZlewka} L${xs - 48},${yZlewka + 92} Q${xs - 48},${yZlewka + 100} ${xs - 40},${yZlewka + 100} L${xs + 40},${yZlewka + 100} Q${xs + 48},${yZlewka + 100} ${xs + 48},${yZlewka + 92} L${xs + 52},${yZlewka}`}
              fill="none"
              stroke="rgba(200,220,255,0.55)"
              strokeWidth={2}
            />
            <rect
              x={xs - 49}
              y={yZlewka + 30}
              width={98}
              height={68}
              rx={6}
              fill={id === "destylowana" ? "rgba(180,220,255,0.12)" : "#4aa8ff"}
              fillOpacity={id === "destylowana" ? 1 : 0.28}
            />
            {id === "woda-sol" &&
              [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={xs - 36 + i * 13} y={yZlewka + 88 - (i % 2) * 4} width={5} height={5} fill="#ffffff" fillOpacity={0.7} />)}
            <rect x={xs - 28} y={yZlewka + 4} width={8} height={84} fill={F.metal} />
            <rect x={xs + 20} y={yZlewka + 4} width={8} height={84} fill={F.metal} />
          </g>
        ) : (
          <Probka id={id} x1={xs - pol + 12} x2={xs + pol - 12} y={yB} />
        )}
      </SvgPart>

      {/* podpis próbki */}
      <text x={xs} y={ciecz ? yZlewka + 124 : yB + 40} textAnchor="middle" fontSize={16} fontWeight={600} fill={F.text} fontFamily={FONT}>
        {probka.nazwa}
      </text>
      {!ciecz && (
        <text x={xs} y={yB + 62} textAnchor="middle" fontSize={14} fill={F.muted} fontFamily={FONT}>
          {id === "brak" ? "zaciski się nie stykają" : "między zaciskami"}
        </text>
      )}
      {!zAmper && (
        <text x={xs} y={yT + 56} textAnchor="middle" fontSize={14} fill={F.dim} fontFamily={FONT}>
          bez amperomierza: tylko żarówka
        </text>
      )}
    </SvgStage>
  );
}
