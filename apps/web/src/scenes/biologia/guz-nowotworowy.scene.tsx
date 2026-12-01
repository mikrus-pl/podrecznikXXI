// zespół: b78
/**
 * Nowotwór – skutek niekontrolowanych podziałów (2D, SVG) – biologia kl. VIII, lekcja „Nowotwory”.
 * Przekrój fragmentu nabłonka: rząd komórek na błonie podstawnej, pod nią tkanka łączna z naczyniem krwionośnym.
 * Etapy (`etap` 0…4):
 *   0 zdrowa tkanka – komórki dzielą się tylko wtedy, gdy trzeba zastąpić komórkę, która obumarła (jedna komórka
 *     w trakcie podziału),
 *   1 mutacja – w jednej komórce uszkodzony zostaje gen, który kontroluje podziały (różowe jądro, błysk),
 *   2 podziały bez kontroli – zmieniona komórka dzieli się raz po raz: 1 → 2 → 4 → 8 (licznik podwojeń), komórki
 *     piętrzą się nad nabłonkiem, mają różną wielkość i duże jądra,
 *   3 guz – skupisko komórek przerywa błonę podstawną i wrasta w tkankę łączną; do guza wrastają nowe naczynia,
 *   4 przerzut – komórka guza odrywa się, wnika do naczynia i z krwią płynie do innych narządów.
 * Kolory: zdrowe komórki – stonowany błękit, zmienione (nowotworowe) – róż, uszkodzenie DNA – żółty błysk,
 * krew – czerwień jak w `transport-we-krwi`. Rozmiary, liczby komórek i tempo są umowne.
 *
 * Elementy (id → YAML `parts`): "zdrowe", "zmieniona", "guz", "blona-podstawna", "naczynie", "przerzut".
 * Wybranie elementu, którego na bieżącym etapie jeszcze nie ma (komórka z mutacją, guz, przerzut), przestawia etap.
 * Stan (`state` / `controls` / `params`):
 *   etap (0) – 0…4.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { useSyncOnSelect } from "./bariery-ochronne-wspolne";
import { Napis } from "./kosc-laboratorium-wspolne";
import { B, clamp } from "./svg-wspolne";

const W = 600;
const H = 600;
const FT = 23;
const C_OK = B.cyan;
const C_BAD = B.pink;
const C_BLOOD = "#e8707a";
const C_MEMB = B.sun;

const NCELL = 10;
const CW = 52;
const CX0 = 40;
const CY0 = 262; // góra komórek nabłonka
const CH = 70;
const MEMB_Y = CY0 + CH + 4; // błona podstawna
const VESSEL_Y = 486;
const BAD_I = 4; // komórka, w której zachodzi mutacja
const cellX = (i: number) => CX0 + i * CW;

const TYTUL = ["Zdrowa tkanka", "Mutacja w jednej komórce", "Podziały bez kontroli", "Guz wrasta w tkankę", "Przerzut"];
const OPIS = [
  "komórki dzielą się tylko wtedy, gdy trzeba",
  "uszkodzony gen kontrolujący podziały",
  "zmieniona komórka dzieli się bez przerwy",
  "guz niszczy błonę i pobiera krew z naczyń",
  "komórki guza płyną z krwią do innych narządów",
];

/** Punkty skupiska: spirala „złotego kąta” w elipsie (rx, ry) wokół (cx, cy). */
function skupisko(n: number, cx: number, cy: number, rx: number, ry: number): [number, number][] {
  const out: [number, number][] = [];
  for (let k = 0; k < n; k++) {
    const r = Math.sqrt((k + 0.5) / n);
    const a = k * 2.39996;
    out.push([cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry]);
  }
  return out;
}

/** Komórka nowotworowa: nieregularny kształt, duże jądro. */
function KomorkaGuza({ x, y, s, k }: { x: number; y: number; s: number; k: number }) {
  const w = 1 + ((k * 37) % 7) / 20; // różna wielkość
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s * w).toFixed(2)}) rotate(${(k * 53) % 360})`}>
      <path d="M-19 -3 C-20 -15 -6 -20 4 -18 C15 -19 21 -8 19 2 C21 13 9 20 -2 18 C-13 20 -21 9 -19 -3 Z" fill="rgba(236,122,162,0.16)" stroke={C_BAD} strokeWidth={2} />
      <circle cx={1} cy={0} r={9} fill={C_BAD} opacity={0.6} />
    </g>
  );
}

function KomorkaZdrowa({ i, dzieli, zmieniona, iskra }: { i: number; dzieli?: boolean; zmieniona?: boolean; iskra?: boolean }) {
  const x = cellX(i);
  const c = zmieniona ? C_BAD : C_OK;
  return (
    <g>
      <rect x={x + 2} y={CY0} width={CW - 4} height={CH} rx={10} fill={zmieniona ? "rgba(236,122,162,0.12)" : "rgba(111,205,230,0.08)"} stroke={c} strokeOpacity={0.75} strokeWidth={2} />
      {dzieli ? (
        <>
          <line x1={x + 4} y1={CY0 + CH / 2} x2={x + CW - 4} y2={CY0 + CH / 2} stroke={C_OK} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="4 4" />
          <circle cx={x + CW / 2} cy={CY0 + 18} r={8} fill={C_OK} opacity={0.5} />
          <circle cx={x + CW / 2} cy={CY0 + CH - 18} r={8} fill={C_OK} opacity={0.5} />
        </>
      ) : (
        <circle cx={x + CW / 2} cy={CY0 + CH / 2 + 4} r={11} fill={c} opacity={zmieniona ? 0.65 : 0.45} />
      )}
      {iskra && <path d={`M${x + CW / 2 + 4} ${CY0 - 34} l-10 16 h9 l-7 16`} fill="none" stroke={B.sun} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  );
}

export default function GuzNowotworowy() {
  const etapIn = Number(useSceneValue<number>("etap", 0));
  const etap = clamp(Math.round(Number.isFinite(etapIn) ? etapIn : 0), 0, 4);
  // wybranie elementu, którego na tym etapie jeszcze nie ma, przestawia etap tak, żeby go było widać
  useSyncOnSelect((id) => (id === "zmieniona" && etap === 0 ? { etap: 1 } : id === "guz" && etap < 3 ? { etap: 3 } : id === "przerzut" && etap < 4 ? { etap: 4 } : null));

  const zmienionaCx = cellX(BAD_I) + CW / 2;
  // komórki guza nad nabłonkiem (etap 2) albo duże skupisko wrastające pod błonę (etap 3–4)
  const guz: [number, number][] =
    etap === 2 ? skupisko(7, zmienionaCx + 4, CY0 - 30, 52, 30) : etap >= 3 ? skupisko(30, 300, CY0 + 34, 126, 112) : [];
  // które komórki nabłonka zostały zastąpione przez guz
  const zajete = (i: number) => (etap >= 3 ? i >= 2 && i <= 7 : etap === 2 ? i === BAD_I : false);

  const nodes: ReactNode[] = [];
  for (let i = 0; i < NCELL; i++) {
    // komórkę, w której zajdzie mutacja, rysuje element „zmieniona” (etapy 0–2)
    if (zajete(i) || (etap <= 2 && i === BAD_I)) continue;
    nodes.push(<KomorkaZdrowa key={i} i={i} dzieli={etap === 0 && i === 7} />);
  }

  const membranaPrzerwana = etap >= 3;
  const licznik = etap === 2 ? "1 → 2 → 4 → 8 komórek" : etap >= 3 ? "w guzie wielkości 1 cm – ok. miliarda komórek" : "";

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Nowotwór, etap ${etap + 1}: ${TYTUL[etap]} – ${OPIS[etap]}.`}>
      <Napis x={20} y={40} size={FT + 2} weight={700} color={B.text}>
        {`${etap + 1}. ${TYTUL[etap]}`}
      </Napis>
      <Napis x={20} y={70} size={FT - 2} color={etap >= 1 ? C_BAD : B.muted}>
        {OPIS[etap]}
      </Napis>
      {licznik && (
        <Napis x={20} y={100} size={FT - 2} color={B.muted}>
          {licznik}
        </Napis>
      )}

      {/* tkanka łączna */}
      <rect x={0} y={MEMB_Y} width={W} height={H - MEMB_Y - 40} fill="rgba(255,255,255,0.025)" pointerEvents="none" />

      <SvgPart id="zdrowe" anchor={[cellX(0) + CW / 2, CY0 - 24]}>
        {nodes}
      </SvgPart>

      <SvgPart id="blona-podstawna" anchor={[W - 26, MEMB_Y + 22]}>
        {membranaPrzerwana ? (
          <>
            <line x1={0} y1={MEMB_Y} x2={160} y2={MEMB_Y} stroke={C_MEMB} strokeWidth={3} />
            <line x1={440} y1={MEMB_Y} x2={W} y2={MEMB_Y} stroke={C_MEMB} strokeWidth={3} />
            <path d={`M160 ${MEMB_Y} l10 8 M440 ${MEMB_Y} l-10 8`} stroke={C_MEMB} strokeWidth={3} strokeLinecap="round" />
          </>
        ) : (
          <line x1={0} y1={MEMB_Y} x2={W} y2={MEMB_Y} stroke={C_MEMB} strokeWidth={3} />
        )}
      </SvgPart>

      <SvgPart id="naczynie" anchor={[34, VESSEL_Y - 40]}>
        <rect x={0} y={VESSEL_Y - 20} width={W} height={40} fill={C_BLOOD} fillOpacity={0.22} stroke={C_BLOOD} strokeOpacity={0.7} strokeWidth={2} />
        {[60, 150, 240, 330, 420, 510].map((x) => (
          <ellipse key={x} cx={x} cy={VESSEL_Y} rx={11} ry={7} fill={C_BLOOD} opacity={0.75} />
        ))}
        {/* nowe naczynia wrastające do guza */}
        {etap >= 3 &&
          [230, 300, 372].map((x, k) => (
            <path key={x} d={`M${x} ${VESSEL_Y - 20} C${x + (k - 1) * 14} ${VESSEL_Y - 60}, ${x - (k - 1) * 10} ${MEMB_Y + 40}, ${x + (k - 1) * 8} ${MEMB_Y + 14}`} fill="none" stroke={C_BLOOD} strokeOpacity={0.8} strokeWidth={5} strokeLinecap="round" />
          ))}
        <Napis x={W - 16} y={VESSEL_Y + 52} size={FT - 3} anchor="end" color={B.dim}>
          naczynie krwionośne →
        </Napis>
      </SvgPart>

      <SvgPart id="zmieniona" anchor={etap <= 1 ? [zmienionaCx, CY0 - 62] : [zmienionaCx + 150, CY0 - 86]}>
        {etap <= 1 && <KomorkaZdrowa i={BAD_I} zmieniona={etap === 1} iskra={etap === 1} />}
        {etap === 2 && (
          <>
            <KomorkaZdrowa i={BAD_I} zmieniona />
            {guz.map(([x, y], k) => (
              <KomorkaGuza key={k} x={x} y={y} s={0.9} k={k} />
            ))}
          </>
        )}
      </SvgPart>

      <SvgPart id="guz" anchor={[150, CY0 - 70]}>
        {etap >= 3 && guz.map(([x, y], k) => <KomorkaGuza key={k} x={x} y={y} s={1} k={k} />)}
      </SvgPart>

      <SvgPart id="przerzut" anchor={[W - 70, VESSEL_Y - 44]}>
        {etap === 4 && (
          <>
            <KomorkaGuza x={470} y={VESSEL_Y} s={0.8} k={3} />
            <path d={`M500 ${VESSEL_Y - 2} h44 l-8 -7 m8 7 l-8 7`} fill="none" stroke={C_BAD} strokeWidth={2.5} strokeLinecap="round" />
            <KomorkaGuza x={372} y={MEMB_Y + 52} s={0.8} k={8} />
          </>
        )}
      </SvgPart>

      {/* legenda */}
      <g pointerEvents="none">
        <rect x={20} y={H - 34} width={22} height={18} rx={5} fill="rgba(111,205,230,0.08)" stroke={C_OK} strokeWidth={2} />
        <Napis x={50} y={H - 18} size={FT - 3}>
          komórka zdrowa
        </Napis>
        <rect x={250} y={H - 34} width={22} height={18} rx={8} fill="rgba(236,122,162,0.16)" stroke={C_BAD} strokeWidth={2} />
        <Napis x={280} y={H - 18} size={FT - 3}>
          komórka nowotworowa
        </Napis>
      </g>
    </SvgStage>
  );
}
