// zespół: c2a
/**
 * Wykres energetyczny reakcji: energia aktywacji, kompleks aktywny, ΔH i katalizator (SVG, bez three.js) – chemia LO
 * kl. 2 (rozszerzona), lekcja `energetyka-reakcji-entalpia-i-energia-aktywacji`.
 *
 * Oś pozioma – postęp reakcji, pionowa – energia. Krzywa: poziom substratów, bariera z kompleksem aktywnym na szczycie,
 * poziom produktów. Pionowe strzałki: Eₐ (od substratów do szczytu), Eₐ reakcji odwrotnej (od produktów do szczytu)
 * i ΔH (od substratów do produktów). Pod wykresem odczyt liczb z modelu i sprawdzenie ΔH = Eₐ − Eₐ,odwr.
 * Katalizator: druga ścieżka (fiolet) – dwa niższe garby (reakcja wieloetapowa), te same poziomy substratów
 * i produktów; strzałki pokazują wtedy bariery ścieżki z katalizatorem, a odczyt – zmianę „bez → z katalizatorem”.
 *
 * Reakcje (liczby z przykładów w lekcji):
 *   "egzo" – Przykład 1: H_sub = 120, kompleks aktywny 270 (z katalizatorem 210), H_prod = 40 kJ/mol
 *            → Eₐ 150 → 90, Eₐ,odwr 230 → 170, ΔH = −80 kJ/mol;
 *   "endo" – Przykład 3: N₂ + O₂ → 2NO, ΔH = +180 kJ, Eₐ = 315 kJ, katalizator obniża barierę o 45 kJ
 *            (poziom substratów przyjęty jako 0) → Eₐ,odwr 135 → 90 kJ.
 * Kształt krzywej i wysokość „doliny” między garbami ścieżki z katalizatorem – umowne.
 *
 * Elementy (id → YAML `parts`): "substraty", "produkty", "kompleks", "ea", "ea-odwr", "dh", "katalizator", "odczyt".
 * Stan (`params` / `controls` / `state`):
 *   reakcja     – "egzo" | "endo" (domyślnie "egzo"),
 *   katalizator – true: ścieżka z katalizatorem i jej bariery (domyślnie false),
 *   strzalki    – 0 (same poziomy i krzywa) | 1 (+ Eₐ) | 2 (+ Eₐ odwrotnej) | 3 (+ ΔH i sprawdzenie), domyślnie 3,
 *   wyroznij    – "ea" | "odwr" | "dh" | "" – ta strzałka w kolorze akcentu, pozostałe przygaszone (domyślnie "").
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { C, FONT, Wzor } from "./svg-wspolne";
import { Napis, S } from "./rownowaga-wspolne";

const W = 540;
const H = 540;

interface Reakcja {
  hs: number;
  hp: number;
  ka: number;
  kaKat: number;
  emax: number;
  ticks: number[];
  jedn: string;
  /** zapis dla `Wzor` nad wykresem */
  zapis: string;
}
const REAKCJE: Record<string, Reakcja> = {
  egzo: { hs: 120, hp: 40, ka: 270, kaKat: 210, emax: 300, ticks: [0, 100, 200, 300], jedn: "kJ/mol", zapis: "reakcja egzoenergetyczna" },
  endo: { hs: 0, hp: 180, ka: 315, kaKat: 270, emax: 350, ticks: [0, 100, 200, 300], jedn: "kJ", zapis: "N2 + O2 → 2NO" },
};

const GX0 = 70;
const GX1 = 524;
const GY0 = 60;
const GY1 = 400;

const FIOLET = C.violet;

/** Krzywa przez kolejne ekstrema z poziomymi stycznymi (maksima dokładnie w zadanych punktach). */
function krzywa(pts: [number, number][], x0: number, x1: number): string {
  let d = `M${x0},${pts[0]![1]} L${pts[0]![0]},${pts[0]![1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1]!;
    const [bx, by] = pts[i]!;
    const h = (bx - ax) / 2;
    d += ` C${ax + h},${ay} ${bx - h},${by} ${bx},${by}`;
  }
  const last = pts[pts.length - 1]!;
  d += ` L${x1},${last[1]}`;
  return d;
}

/** Pionowa strzałka z grotem na końcu `y2`. */
function StrzalkaPion({ x, y1, y2, kolor, w = 3 }: { x: number; y1: number; y2: number; kolor: string; w?: number }) {
  const dir = Math.sign(y2 - y1) || 1;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2 - dir * 10} stroke={kolor} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x},${y2} l-7,${-dir * 13} l14,0 Z`} fill={kolor} />
    </g>
  );
}

/** „E” z indeksem dolnym: Eₐ albo Eₐ,odwr. */
function Ea({ x, y, odwr = false, color, anchor = "start", size = S.txt }: { x: number; y: number; odwr?: boolean; color: string; anchor?: "start" | "end" | "middle"; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontFamily={FONT} fontWeight={650} textAnchor={anchor}>
      E
      <tspan dy={size * 0.3} fontSize={size * 0.7}>
        {odwr ? "a,odwr" : "a"}
      </tspan>
    </text>
  );
}

/** Wiersz odczytu: etykieta (Eₐ / Eₐ,odwr / ΔH) i reszta tekstu. */
function Wiersz({ y, etykieta, children, color }: { y: number; etykieta: ReactNode; children: string; color: string }) {
  return (
    <g>
      {etykieta}
      <text x={120} y={y} fontSize={S.txt} fill={color} fontFamily={FONT}>
        {children}
      </text>
    </g>
  );
}

export default function KinetykaProfilEnergetyczny() {
  const rIn = String(useSceneValue("reakcja", "egzo"));
  const kat = !!useSceneValue("katalizator", false);
  const strzalki = Math.round(Number(useSceneValue("strzalki", 3)));
  const wyroznij = String(useSceneValue("wyroznij", ""));
  const r = REAKCJE[rIn] ?? REAKCJE.egzo!;

  const y = (e: number) => GY1 - (e / r.emax) * (GY1 - GY0);
  const xS = 168; // koniec poziomu substratów
  const xP = 400; // początek poziomu produktów
  const xK = 275; // kompleks aktywny (bez katalizatora)
  const gora = Math.max(r.hs, r.hp);
  const dolina = gora + 0.4 * (r.kaKat - gora);
  const garb2 = dolina + 0.6 * (r.kaKat - dolina);
  const bez = krzywa(
    [
      [xS, y(r.hs)],
      [xK, y(r.ka)],
      [xP, y(r.hp)],
    ],
    GX0 + 8,
    GX1 - 6,
  );
  const zKat = krzywa(
    [
      [xS, y(r.hs)],
      [236, y(r.kaKat)],
      [284, y(dolina)],
      [330, y(garb2)],
      [xP, y(r.hp)],
    ],
    GX0 + 8,
    GX1 - 6,
  );

  const szczyt = kat ? r.kaKat : r.ka;
  const xSzczytu = kat ? 236 : xK;
  const ea = szczyt - r.hs;
  const eaOdwr = szczyt - r.hp;
  const eaBez = r.ka - r.hs;
  const eaOdwrBez = r.ka - r.hp;
  const dh = r.hp - r.hs;
  const kolorSciezki = kat ? FIOLET : C.text;
  const kol = (id: string) => (wyroznij === "" || wyroznij === id ? C.accent : "rgba(242,241,248,0.45)");
  const zn = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${Math.abs(v)}` : "0");

  const endo = r.hp > r.hs;
  const xEa = 206;
  const xOdwr = endo ? 444 : 470;
  const xDh = endo ? 505 : 116;

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Wykres energetyczny: energia aktywacji ${ea} ${r.jedn}, energia aktywacji reakcji odwrotnej ${eaOdwr} ${r.jedn}, entalpia ${zn(dh)} ${r.jedn}${kat ? ", z katalizatorem" : ""}.`}
    >
      {/* osie */}
      <text x={16} y={34} fontSize={S.small} fill={C.muted} fontFamily={FONT}>
        {`E, ${r.jedn}`}
      </text>
      <Wzor x={W - 16} y={34} s={r.zapis} size={S.small} color={C.muted} anchor="end" weight={500} />
      <line x1={GX0} y1={GY0 - 10} x2={GX0} y2={GY1} stroke={C.muted} strokeWidth={1.4} />
      <line x1={GX0} y1={GY1} x2={GX1} y2={GY1} stroke={C.muted} strokeWidth={1.4} />
      {r.ticks.map((e) => (
        <g key={e}>
          <line x1={GX0 - 5} y1={y(e)} x2={GX0} y2={y(e)} stroke={C.muted} strokeWidth={1.4} />
          <text x={GX0 - 9} y={y(e) + 8} textAnchor="end" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
            {e}
          </text>
        </g>
      ))}
      <text x={GX1} y={GY1 + 30} textAnchor="end" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
        postęp reakcji →
      </text>

      {/* poziomy */}
      <SvgPart id="substraty" anchor={[GX0 + 24, y(r.hs) - 40]}>
        <line x1={GX0 + 8} y1={y(r.hs)} x2={xS} y2={y(r.hs)} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
        <Napis x={GX0 + 4} y={y(r.hs) - 12} size={S.small} color={C.text}>
          substraty
        </Napis>
      </SvgPart>
      <SvgPart id="produkty" anchor={[GX1 - 20, y(r.hp) + 44]}>
        <line x1={xP} y1={y(r.hp)} x2={GX1 - 6} y2={y(r.hp)} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
        <Napis x={endo ? GX1 - 30 : GX1 - 6} y={y(r.hp) + 32} size={S.small} color={C.text} anchor="end">
          produkty
        </Napis>
      </SvgPart>

      {/* ścieżki */}
      <path d={bez} fill="none" stroke={C.text} strokeWidth={3} opacity={kat ? 0.5 : 1} strokeLinejoin="round" />
      <SvgPart id="katalizator" anchor={[300, y(dolina) + 20]}>
        {kat && (
          <g>
            <path d={zKat} fill="none" stroke={FIOLET} strokeWidth={3.4} strokeLinejoin="round" />
            <line x1={GX0} y1={GY1 + 22} x2={GX0 + 30} y2={GY1 + 22} stroke={FIOLET} strokeWidth={3.4} />
            <Napis x={GX0 + 40} y={GY1 + 30} size={S.small} color={FIOLET}>
              z katalizatorem
            </Napis>
          </g>
        )}
      </SvgPart>
      <SvgPart id="kompleks" anchor={[xK + 104, y(r.ka) - 18]}>
        <circle cx={xK} cy={y(r.ka)} r={6} fill={C.text} />
        <Napis x={xK} y={y(r.ka) - 16} size={S.small} color={C.text} anchor="middle">
          kompleks aktywny
        </Napis>
        {kat && <circle cx={236} cy={y(r.kaKat)} r={6} fill={FIOLET} />}
      </SvgPart>

      {/* energia aktywacji reakcji wprost */}
      {strzalki >= 1 && (
        <SvgPart id="ea" anchor={[xEa - 50, (y(r.hs) + y(szczyt)) / 2 + 30]}>
          <line x1={xS} y1={y(r.hs)} x2={xEa + 8} y2={y(r.hs)} stroke={kolorSciezki} strokeWidth={1.4} strokeDasharray="5 5" opacity={0.7} />
          <line x1={xEa - 8} y1={y(szczyt)} x2={xSzczytu} y2={y(szczyt)} stroke={kolorSciezki} strokeWidth={1.4} strokeDasharray="5 5" opacity={0.7} />
          <StrzalkaPion x={xEa} y1={y(r.hs)} y2={y(szczyt)} kolor={kol("ea")} />
          <Ea x={xEa - 10} y={(y(r.hs) + y(szczyt)) / 2 + 8} color={kol("ea")} anchor="end" />
        </SvgPart>
      )}

      {/* energia aktywacji reakcji odwrotnej */}
      {strzalki >= 2 && (
        <SvgPart id="ea-odwr" anchor={[xOdwr + 40, (y(r.hp) + y(szczyt)) / 2 + 34]}>
          <line x1={xSzczytu} y1={y(szczyt)} x2={xOdwr + 8} y2={y(szczyt)} stroke={kolorSciezki} strokeWidth={1.4} strokeDasharray="5 5" opacity={0.7} />
          <StrzalkaPion x={xOdwr} y1={y(r.hp)} y2={y(szczyt)} kolor={kol("odwr")} />
          <Ea x={endo ? xOdwr + 10 : xOdwr - 10} y={(y(r.hp) + y(szczyt)) / 2 + 8} color={kol("odwr")} anchor={endo ? "start" : "end"} odwr />
        </SvgPart>
      )}

      {/* entalpia reakcji */}
      {strzalki >= 3 && (
        <SvgPart id="dh" anchor={[endo ? xDh - 40 : xDh + 40, (y(r.hs) + y(r.hp)) / 2 + 34]}>
          {endo ? (
            <line x1={xS} y1={y(r.hs)} x2={xDh + 8} y2={y(r.hs)} stroke={C.text} strokeWidth={1.4} strokeDasharray="3 6" opacity={0.6} />
          ) : (
            <line x1={xDh - 8} y1={y(r.hp)} x2={xP} y2={y(r.hp)} stroke={C.text} strokeWidth={1.4} strokeDasharray="3 6" opacity={0.6} />
          )}
          <StrzalkaPion x={xDh} y1={y(r.hs)} y2={y(r.hp)} kolor={kol("dh")} />
          <Napis x={endo ? xDh - 10 : xDh + 10} y={(y(r.hs) + y(r.hp)) / 2 + 8} size={S.txt} color={kol("dh")} weight={650} anchor={endo ? "end" : "start"}>
            ΔH
          </Napis>
        </SvgPart>
      )}

      {/* odczyt liczb z modelu */}
      <SvgPart id="odczyt" anchor={[W - 20, 448]}>
        {strzalki >= 1 && (
          <Wiersz y={452} color={kol("ea")} etykieta={<Ea x={16} y={452} color={kol("ea")} />}>
            {kat ? `= ${eaBez} → ${ea} ${r.jedn}` : `= ${ea} ${r.jedn}`}
          </Wiersz>
        )}
        {strzalki >= 2 && (
          <g>
            <Ea x={16} y={486} color={kol("odwr")} odwr />
            <text x={120} y={486} fontSize={S.txt} fill={kol("odwr")} fontFamily={FONT}>
              {kat ? `= ${eaOdwrBez} → ${eaOdwr} ${r.jedn}` : `= ${eaOdwr} ${r.jedn}`}
            </text>
          </g>
        )}
        {strzalki >= 3 && (
          <g>
            <Napis x={16} y={520} size={S.txt} color={kol("dh")} weight={650}>
              ΔH
            </Napis>
            <text x={120} y={520} fontSize={S.txt} fill={kol("dh")} fontFamily={FONT}>
              {`= ${ea} − ${eaOdwr} = ${zn(dh)} ${r.jedn}`}
            </text>
          </g>
        )}
        {strzalki === 0 && (
          <Napis x={16} y={486} size={S.txt} color={C.muted}>
            {`substraty: ${r.hs}, produkty: ${r.hp} ${r.jedn}`}
          </Napis>
        )}
      </SvgPart>
    </SvgStage>
  );
}
