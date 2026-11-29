/**
 * Wiązanie metaliczne a jonowe – kowalność i kruchość (2D, SVG).
 *
 * Dwa wycinki kryształów jeden nad drugim: u góry metal (kationy w „morzu” swobodnych elektronów), u dołu kryształ
 * jonowy NaCl (naprzemienne kationy i aniony). Suwak `przesuniecie` (0–100%) przesuwa górną warstwę o jedną pozycję
 * sieci – jak po uderzeniu młotkiem. W metalu elektrony przesuwają się razem z warstwą i dalej ją spajają: zmienia się
 * kształt, wiązanie zostaje. W krysztale jonowym po przesunięciu naprzeciw siebie stają jony tego samego znaku:
 * przyciąganie zamienia się w odpychanie i kryształ pęka (szczelina otwiera się od ok. 55% przesunięcia – umownie).
 *
 * Elementy (id → YAML `parts`): "kationy-metalu", "morze-elektronow", "warstwa", "krysztal-jonowy", "odpychanie".
 * Stan (`controls` / `state` / `params`):
 *   przesuniecie (0)     – przesunięcie górnej warstwy, 0–100 (% odstępu sieci),
 *   widok        ("oba") – "oba" | "metal" | "jonowy".
 */
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp } from "./svg-wspolne";
import { Elektron, FS, Jon, Napis, Strzalka, VB, smooth01 } from "./wiazanie-kowalencyjne-i-dipol-wspolne";

const AX = 62; // odstęp w warstwie
const AY = 58; // odstęp warstw
const X0 = 118;
const KOL = 6;
const M_Y = 92; // górna warstwa metalu
const J_Y = 366; // górna warstwa kryształu jonowego
const R_KAT = 20;

/** Elektrony „morza”: stałe, powtarzalne położenia między kationami; `pasmo` 0 = przy górnej warstwie, 1 = między 1. a 2., 2 = niżej. */
const ELEKTRONY = (() => {
  const rnd = seeded(12);
  const out: { x: number; y: number; pasmo: number }[] = [];
  for (let c = 0; c < KOL - 1; c++) {
    out.push({ x: X0 + (c + 0.5) * AX + (rnd() - 0.5) * 12, y: M_Y + (rnd() - 0.5) * 16, pasmo: 0 });
    out.push({ x: X0 + (c + 0.5) * AX + (rnd() - 0.5) * 18, y: M_Y + AY * 0.5 + (rnd() - 0.5) * 8, pasmo: 1 });
    out.push({ x: X0 + (c + 0.5) * AX + (rnd() - 0.5) * 14, y: M_Y + AY + (rnd() - 0.5) * 16, pasmo: 2 });
    out.push({ x: X0 + (c + 0.5) * AX + (rnd() - 0.5) * 18, y: M_Y + AY * 1.5 + (rnd() - 0.5) * 8, pasmo: 2 });
    out.push({ x: X0 + (c + 0.5) * AX + (rnd() - 0.5) * 14, y: M_Y + AY * 2 + (rnd() - 0.5) * 16, pasmo: 2 });
  }
  return out;
})();

function Kation({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={R_KAT} fill={C.copper} stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} />
      <text x={x} y={y + 8} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.ink} fontFamily={FONT} pointerEvents="none">
        +
      </text>
    </g>
  );
}

export default function WiazanieMetaliczne() {
  const scene = useScene();
  const cel = clamp(Number(useSceneValue("przesuniecie", 0)) || 0, 0, 100);
  const widok = String(useSceneValue("widok", "oba"));
  const [p] = useTween([cel], 5, scene.motion !== 0) as [number];
  const s = p / 100;
  const dx = s * AX;
  const peka = smooth01((s - 0.55) / 0.45);
  const lift = peka * 28;
  const dyM = widok === "metal" ? 130 : 0;
  const dyJ = widok === "jonowy" ? -140 : 0;
  const cols = Array.from({ length: KOL }, (_, c) => c);

  return (
    <SvgStage viewBox={VB}>
      {widok !== "jonowy" && (
        <g transform={`translate(0 ${dyM})`}>
          <Napis x={300} y={38} anchor="middle" color={C.text} size={FS.small} weight={600}>
            metal: kationy w morzu elektronów
          </Napis>
          <SvgPart id="morze-elektronow" anchor={[X0 + (KOL - 1) * AX + 34, M_Y + AY * 2 + 6]}>
            <rect x={X0 - 34 + dx} y={M_Y - 30} width={(KOL - 1) * AX + 68} height={AY + 2} rx={14} fill={C.elektron} fillOpacity={0.13} />
            <rect x={X0 - 34} y={M_Y + AY - 30} width={(KOL - 1) * AX + 68} height={AY + 60} rx={14} fill={C.elektron} fillOpacity={0.13} />
            {ELEKTRONY.map((e, i) => (
              <Elektron key={i} x={e.x + (e.pasmo === 0 ? dx : e.pasmo === 1 ? dx / 2 : 0)} y={e.y} r={4.6} />
            ))}
          </SvgPart>
          <SvgPart id="kationy-metalu" anchor={[X0 - 30, M_Y + AY * 2 - 26]}>
            {[1, 2].map((r) => cols.map((c) => <Kation key={`${r}-${c}`} x={X0 + c * AX} y={M_Y + r * AY} />))}
          </SvgPart>
          <SvgPart id="warstwa" anchor={[X0 + dx - 30, M_Y - 28]}>
            {cols.map((c) => (
              <Kation key={c} x={X0 + c * AX + dx} y={M_Y} />
            ))}
          </SvgPart>
          {s > 0.02 && <Strzalka x1={16} y1={M_Y} x2={16 + 28 + 30 * s} y2={M_Y} color={C.accent} width={5} />}
          <Napis x={300} y={258} anchor="middle" color={C.accent} size={FS.small} weight={600}>
            {s < 0.02 ? "elektrony spajają wszystkie kationy" : "warstwa się przesuwa – elektrony dalej ją spajają"}
          </Napis>
        </g>
      )}

      {widok !== "metal" && (
        <g transform={`translate(0 ${dyJ})`}>
          <Napis x={300} y={308} anchor="middle" color={C.text} size={FS.small} weight={600}>
            kryształ jonowy NaCl: na przemian + i −
          </Napis>
          <SvgPart id="krysztal-jonowy" anchor={[X0 - 30, J_Y + AY * 2 - 26]}>
            {[1, 2].map((r) => cols.map((c) => ((r + c) % 2 === 0 ? <Jon key={`${r}-${c}`} x={X0 + c * AX} y={J_Y + r * AY} wzor="Na" el="Na" r={16} ladunek={1} /> : <Jon key={`${r}-${c}`} x={X0 + c * AX} y={J_Y + r * AY} wzor="Cl" el="Cl" r={22} ladunek={-1} />)))}
            {cols.map((c) => (c % 2 === 0 ? <Jon key={c} x={X0 + c * AX + dx} y={J_Y - lift} wzor="Na" el="Na" r={16} ladunek={1} /> : <Jon key={c} x={X0 + c * AX + dx} y={J_Y - lift} wzor="Cl" el="Cl" r={22} ladunek={-1} />))}
          </SvgPart>
          <SvgPart id="odpychanie" anchor={[X0 + (KOL - 1) * AX + 40, J_Y + AY / 2 - lift / 2]}>
            <rect x={X0 - 20} y={J_Y + AY / 2 - 12} width={(KOL - 1) * AX + 40} height={24} fill="transparent" />
            {peka > 0.05 &&
              cols.slice(0, KOL - 1).map((c) => {
                // jon górnej warstwy (kolumna c) stanął nad jonem tego samego znaku (kolumna c + 1 drugiej warstwy)
                const x = X0 + (c + 1) * AX;
                const yM = J_Y + AY / 2 - lift / 2;
                const kol = c % 2 === 0 ? C.plus : C.minus;
                return (
                  <g key={c} opacity={peka}>
                    <Strzalka x1={x} y1={yM - 2} x2={x} y2={yM - 13 - lift / 2} color={kol} width={3} />
                    <Strzalka x1={x} y1={yM + 2} x2={x} y2={yM + 13 + lift / 2} color={kol} width={3} />
                  </g>
                );
              })}
            {peka > 0.3 && <line x1={X0 - 30} y1={J_Y + AY / 2 - lift / 2} x2={X0 + KOL * AX + 10} y2={J_Y + AY / 2 - lift / 2} stroke={C.text} strokeWidth={1.6} strokeDasharray="2 7" opacity={peka * 0.7} />}
          </SvgPart>
          {s > 0.02 && <Strzalka x1={16} y1={J_Y - lift} x2={16 + 28 + 30 * s} y2={J_Y - lift} color={C.accent} width={5} />}
          <Napis x={300} y={540} anchor="middle" color={peka > 0.5 ? C.plus : C.accent} size={FS.small} weight={600}>
            {s < 0.02 ? "każdy jon ma obok jony przeciwnego znaku" : peka > 0.5 ? "+ nad +, − nad −: odpychanie – kryształ pęka" : "jony jednoimienne zbliżają się do siebie"}
          </Napis>
        </g>
      )}
      <Napis x={300} y={582} anchor="middle" size={FS.small}>
        przesunięcie górnej warstwy: {Math.round(cel)}% odstępu sieci
      </Napis>
    </SvgStage>
  );
}
