// zespół: c3a
/**
 * Prażenie skały gipsowej i wiązanie gipsu palonego – masa próbki a woda krystalizacyjna (SVG, bez three.js) –
 * chemia LO kl. 3 (rozszerzona), lekcja `hydraty-gipsowe-i-nawozy-mineralne`.
 *
 * Próbka z Przykładu 1 z lekcji: 0,200 mol CaSO₄·2H₂O (34,44 g). Suwak `temperatura` (20–300 °C) – prażenie:
 * u góry wykres masy próbki od temperatury z dwoma „schodami” i półkami stałej masy: 120–160 °C odchodzą trzy
 * czwarte wody (zostaje gips palony (CaSO₄)₂·H₂O, 29,02 g), powyżej 200 °C reszta (anhydryt CaSO₄, 27,22 g –
 * jak w Przykładzie 1). Temperatury przejść umowne, w zakresach z lekcji (120–180 °C i ponad 200 °C).
 * Na dole wycinek kryształu: 4 jednostki CaSO₄ i ich woda krystalizacyjna – 8, 2 albo 0 cząsteczek H₂O; woda,
 * która odchodzi, ulatuje jako para. Przełącznik `woda` – próbkę po ostygnięciu zarabia się wodą: gips palony
 * przyłącza wodę z powrotem (2 H₂O na CaSO₄, reakcja egzotermiczna – napis „ciepło”), skała gipsowa nie ma czego
 * przyłączyć, a anhydryt („martwy gips”) wiąże wodę bardzo powoli – w scenie zostaje bez zmian.
 *
 * Elementy (id → YAML `parts`): "wykres", "krysztal", "masa".
 * Stan (`controls` / `state` / `params`):
 *   temperatura (20)  – temperatura prażenia, 20–300 (°C),
 *   woda        (false) – czy próbkę (po ostygnięciu) zarobiono wodą.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Rown } from "./ogniwo-volty-i-daniella-wspolne";
import { Zdanie } from "./skala-ph-i-zobojetnianie-wspolne";
import { Atom, C, FONT, Wiazanie, clamp, fmt, lerp } from "./svg-wspolne";

const W = 480;
const H = 520;

const N = 0.2; // mol CaSO₄
const M_CASO4 = 136.1;
const M_H2O = 18.0;
/** masa próbki przy x cząsteczek wody na jeden CaSO₄ (z wyjątkiem stanu początkowego – 34,44 g jak w lekcji) */
const masa = (x: number) => (x >= 2 ? 34.44 : N * (M_CASO4 + x * M_H2O));

/** liczba cząsteczek wody na CaSO₄ w danej temperaturze (umowne przejścia w zakresach z lekcji) */
function woda(T: number): number {
  if (T <= 120) return 2;
  if (T <= 160) return lerp(2, 0.5, (T - 120) / 40);
  if (T <= 200) return 0.5;
  if (T <= 250) return lerp(0.5, 0, (T - 200) / 50);
  return 0;
}

/* wykres */
const GX0 = 88;
const GX1 = 460;
const GY0 = 238; // oś x (26 g)
const GY1 = 70; // 35 g
const gx = (T: number) => GX0 + ((T - 20) / 280) * (GX1 - GX0);
const gy = (m: number) => GY0 - ((m - 26) / 9) * (GY0 - GY1);

/* kryształ */
const KY = 368;
const JEDN = [100, 190, 280, 370];

function H2O({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <Wiazanie x1={x} y1={y} x2={x - 9} y2={y + 9} width={2} />
      <Wiazanie x1={x} y1={y} x2={x + 9} y2={y + 9} width={2} />
      <Atom x={x - 9} y={y + 9} el="H" r={5} podpis={false} />
      <Atom x={x + 9} y={y + 9} el="H" r={5} podpis={false} />
      <Atom x={x} y={y} el="O" r={9} podpis={false} />
    </g>
  );
}

function Siarczan({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      {[45, 135, 225, 315].map((a) => (
        <Atom key={a} x={x + 13 * Math.cos((a * Math.PI) / 180)} y={y - 13 * Math.sin((a * Math.PI) / 180)} el="O" r={7} podpis={false} />
      ))}
      <Atom x={x} y={y} el="S" r={10} podpis={false} />
    </g>
  );
}

export default function GipsPrazenieIWiazanie() {
  const scene = useScene();
  const T = clamp(Number(useSceneValue<number>("temperatura", 20)) || 20, 20, 300);
  const zarobiona = Boolean(useSceneValue<boolean>("woda", false));
  const xPraz = woda(T);
  // woda przyłączona przy zarabianiu: tylko gips palony (i stany przejściowe z nim) wraca do dihydratu
  const polhydrat = xPraz > 0.3 && xPraz < 1.99;
  const xCel = zarobiona && polhydrat ? 2 : xPraz;
  const [x] = useTween([xCel], 3, scene.motion !== 0) as [number];
  const m = masa(x);
  const cieplo = zarobiona && polhydrat;

  const wzor = x > 1.95 ? "CaSO4·2H2O" : x > 0.45 && x < 0.55 ? "(CaSO4)2·H2O" : x < 0.05 ? "CaSO4" : null;
  const nazwa = x > 1.95 ? (cieplo ? "stwardniały gips" : "skała gipsowa") : x > 0.45 && x < 0.55 ? "gips palony" : x < 0.05 ? "anhydryt" : "odwadnianie";

  /* krzywa prażenia */
  const pts: string[] = [];
  for (let t = 20; t <= 300; t += 4) pts.push(`${gx(t).toFixed(1)},${gy(masa(woda(t))).toFixed(1)}`);

  /* cząsteczki wody w krysztale: 8 miejsc (2 na jednostkę); obecnych jest round(4x) */
  const ile = 4 * x;
  const wody = JEDN.flatMap((jx, j) => [
    { x: jx - 20, y: KY - 46, k: 2 * j },
    { x: jx + 20, y: KY - 46, k: 2 * j + 1 },
  ]);
  // kolejność odchodzenia: najpierw po jednej z każdej jednostki, potem drugie – zostają 2 (jedna na dwie jednostki)
  const KOLEJNOSC = [1, 3, 5, 7, 0, 4, 2, 6];

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wykres masy próbki gipsu od temperatury prażenia i wycinek kryształu z wodą krystalizacyjną.">
      <SvgPart id="masa" anchor={[22, 54]}>
        <rect x={0} y={0} width={W} height={50} fill="transparent" />
        {wzor ? <Zdanie x={16} y={36} czesci={[{ w: wzor }]} size={26} anchor="start" /> : <text x={16} y={36} fontSize={24} fontWeight={600} fill={C.muted} fontFamily={FONT}>…</text>}
        <text x={W - 14} y={36} textAnchor="end" fontSize={26} fontWeight={700} fill={C.accent} fontFamily={FONT} pointerEvents="none">
          {`${fmt(m, 2)} g`}
        </text>
      </SvgPart>

      <SvgPart id="wykres" anchor={[GX1 - 6, GY1 - 6]}>
        <rect x={GX0 - 60} y={GY1 - 10} width={GX1 - GX0 + 70} height={GY0 - GY1 + 52} fill="transparent" />
        {/* osie */}
        <line x1={GX0} y1={GY0} x2={GX1} y2={GY0} stroke={C.dim} strokeWidth={2} />
        <line x1={GX0} y1={GY0} x2={GX0} y2={GY1 - 6} stroke={C.dim} strokeWidth={2} />
        {[34.44, 29.02, 27.22].map((mm) => (
          <g key={mm}>
            <line x1={GX0} y1={gy(mm)} x2={GX1} y2={gy(mm)} stroke={C.line} strokeWidth={1.5} strokeDasharray="3 6" />
            <text x={GX0 - 8} y={gy(mm) + 8} textAnchor="end" fontSize={22} fill={C.muted} fontFamily={FONT}>
              {`${fmt(mm, 1)} g`}
            </text>
          </g>
        ))}
        {[100, 200, 300].map((t) => (
          <text key={t} x={gx(t)} y={GY0 + 26} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
            {`${t}`}
          </text>
        ))}
        <text x={GX0 + 4} y={GY0 + 26} fontSize={22} fill={C.muted} fontFamily={FONT}>
          °C
        </text>
        <polyline points={pts.join(" ")} fill="none" stroke={C.text} strokeOpacity={0.55} strokeWidth={3} strokeLinejoin="round" />
        <line x1={gx(T)} y1={GY1 - 6} x2={gx(T)} y2={GY0} stroke={C.hot} strokeWidth={2} strokeDasharray="4 5" />
        <circle cx={gx(T)} cy={gy(masa(xPraz))} r={8} fill={C.accent} stroke={C.ink} strokeWidth={2} />
        <text x={gx(T) + (T > 230 ? -10 : 10)} y={GY1 + 4} textAnchor={T > 230 ? "end" : "start"} fontSize={22} fontWeight={700} fill={C.hot} fontFamily={FONT}>
          {`${Math.round(T)} °C`}
        </text>
      </SvgPart>

      <SvgPart id="krysztal" anchor={[456, KY - 70]}>
        <rect x={40} y={KY - 90} width={400} height={150} rx={16} fill="rgba(255,255,255,0.03)" stroke={C.line} />
        {JEDN.map((jx) => (
          <g key={jx}>
            <Atom x={jx - 18} y={KY + 14} el="Ca" r={14} ladunek={2} podpis={false} />
            <Siarczan x={jx + 18} y={KY + 14} />
          </g>
        ))}
        {wody.map((w) => {
          const rank = KOLEJNOSC.indexOf(w.k); // 0 – odchodzi pierwsza
          const obecna = clamp(ile - (7 - rank), 0, 1); // ułamek obecności
          const lot = 1 - obecna;
          return <H2O key={w.k} x={w.x + lot * 10} y={w.y - lot * 40} opacity={obecna > 0.02 ? Math.max(obecna, 0.15) : 0} />;
        })}
        {cieplo && (
          <text x={440 - 14} y={KY - 62} textAnchor="end" fontSize={22} fontWeight={700} fill={C.hot} fontFamily={FONT}>
            ciepło (ΔH &lt; 0)
          </text>
        )}
      </SvgPart>
      <Rown x={W / 2} y={KY + 88} s={`${fmt(x, 1)} H_{2}O na jeden CaSO_{4} – ${nazwa}`} size={22} color={C.text} weight={600} />
      <Rown
        x={W / 2}
        y={KY + 120}
        s={zarobiona ? (polhydrat ? "zarobiony wodą: wraca do CaSO_{4}·2H_{2}O" : x > 1.95 ? "nie ma już czego przyłączyć" : "anhydryt prawie nie wiąże wody") : `ubytek masy: ${fmt(34.44 - masa(xPraz), 2)} g wody`}
        size={22}
        color={C.muted}
        weight={500}
      />
    </SvgStage>
  );
}
