// zespół: c7
/**
 * Rdzewienie żelaza (SVG, bez three.js) – chemia kl. VII, lekcje `korozja-zelaza` i `powietrze-mieszanina-gazow`.
 *
 * Dwa widoki (`widok`), suwak `dni` (0–7) przewija czas doświadczenia:
 *  "gwozdzie" – pięć probówek w statywie, w każdej żelazny gwóźdź:
 *     1 „suche”     – suche powietrze: na dnie chlorek wapnia (pochłania wilgoć), wata, korek; rdzy brak,
 *     2 „bez-tlenu” – przegotowana woda (bez rozpuszczonego tlenu) pod warstwą oleju, korek; rdzy brak,
 *     3 „woda”      – woda z kranu i powietrze, gwóźdź zanurzony do połowy; rdza rośnie, najwięcej przy powierzchni wody,
 *     4 „sol”       – woda z solą i powietrze; rdza rośnie najszybciej, woda brązowieje, na dnie osad rdzy,
 *     5 „ocynk”     – gwóźdź ocynkowany w wodzie z kranu; rdzy brak (cynk osłania żelazo).
 *     Ilość rdzy (umowna): woda – liniowo do 60% w 7 dni, sól – do 100% w 4 dni.
 *  "cylinder" – wilgotna wata stalowa u góry cylindra odwróconego dnem do góry nad wodą w krystalizatorze.
 *     Żelazo rdzewieje i zużywa tlen, woda wchodzi w miejsce tlenu. Objętość powietrza: 100 cm³ → 79 cm³
 *     (ubywa 21 cm³ · (1 − e^(−dni/1,1)), praktycznie koniec po 4–5 dniach); wata zmienia barwę na rdzawą.
 * Proporcje i barwy są umowne; liczby w cylindrze – z udziału tlenu w powietrzu (21%).
 *
 * Elementy (id → YAML `parts`): "suche", "bez-tlenu", "woda", "sol", "ocynk", "rdza" (gwoździe);
 *   "cylinder", "wata", "krystalizator", "poziom", "odczyt" (cylinder).
 * Stan (`params` / `controls` / `state`): widok ("gwozdzie"), dni (0, 0–7).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp, fmt, lerp, mieszajKolor } from "./svg-wspolne";

const W = 600;
const H = 560;
const FS = { big: 26, txt: 23, small: 21 } as const;
const RDZA = "#b8562c";
const STAL = "#a9b0c6";

/* ───────────────────────── widok: gwoździe ───────────────────────── */

type Probowka = { id: string; nr: number; opis: [string, string]; woda: number | null; olej: boolean; korek: boolean; sucha: boolean; sol: boolean; ocynk: boolean; rdza: (d: number) => number };
const PROBOWKI: Probowka[] = [
  { id: "suche", nr: 1, opis: ["suche", "powietrze"], woda: null, olej: false, korek: true, sucha: true, sol: false, ocynk: false, rdza: () => 0 },
  { id: "bez-tlenu", nr: 2, opis: ["woda", "bez tlenu"], woda: 190, olej: true, korek: true, sucha: false, sol: false, ocynk: false, rdza: () => 0 },
  { id: "woda", nr: 3, opis: ["woda", "i powietrze"], woda: 300, olej: false, korek: false, sucha: false, sol: false, ocynk: false, rdza: (d) => 0.6 * clamp(d / 7, 0, 1) },
  { id: "sol", nr: 4, opis: ["woda", "z solą"], woda: 300, olej: false, korek: false, sucha: false, sol: true, ocynk: false, rdza: (d) => clamp(d / 4, 0, 1) },
  { id: "ocynk", nr: 5, opis: ["gwóźdź", "ocynkowany"], woda: 300, olej: false, korek: false, sucha: false, sol: false, ocynk: true, rdza: () => 0 },
];
const P_GORA = 126;
const P_DOL = 432;
const P_W = 50;

function Gwozdz({ cx, y1, y2, kolor, plamy, poziomWody, r }: { cx: number; y1: number; y2: number; kolor: string; plamy: { y: number; u: number; dx: number; s: number }[]; poziomWody: number | null; r: number }) {
  return (
    <>
      <rect x={cx - 11} y={y1} width={22} height={6} rx={2} fill={kolor} />
      <path d={`M${cx - 3.5},${y1 + 6} L${cx + 3.5},${y1 + 6} L${cx + 3.5},${y2 - 14} L${cx},${y2} L${cx - 3.5},${y2 - 14} Z`} fill={kolor} />
      {r > 0 &&
        plamy.map((p, i) => {
          const y = lerp(y1 + 4, y2 - 6, p.y);
          // najwięcej rdzy przy powierzchni wody, mniej pod wodą, najmniej nad nią
          const waga = poziomWody === null ? 0 : Math.abs(y - poziomWody) < 26 ? 1 : y > poziomWody ? 0.7 : 0.25;
          if (p.u >= r * waga) return null;
          return <ellipse key={i} cx={cx + p.dx} cy={y} rx={p.s} ry={p.s * 1.4} fill={RDZA} opacity={0.9} />;
        })}
    </>
  );
}

function Gwozdzie({ dni, anim }: { dni: number; anim: boolean }) {
  const [d] = useTween([dni], 3, anim) as [number];
  const plamy = useMemo(
    () =>
      PROBOWKI.map((_, k) => {
        const rnd = seeded(61 + k);
        return Array.from({ length: 46 }, () => ({ y: rnd(), u: rnd(), dx: (rnd() - 0.5) * 7, s: 2.6 + rnd() * 2.8 }));
      }),
    [],
  );
  const krok = W / 5;
  const dzien = Math.round(dni);
  return (
    <>
      <text x={24} y={44} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        Dzień {dzien} z 7
      </text>
      <text x={24} y={80} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
        {dzien === 0 ? "pięć gwoździ w różnych warunkach" : "gdzie pojawia się rdza?"}
      </text>
      {/* statyw */}
      <rect x={8} y={236} width={W - 16} height={14} rx={5} fill={C.metal} opacity={0.35} />
      <rect x={8} y={440} width={W - 16} height={14} rx={5} fill={C.metal} opacity={0.35} />
      {PROBOWKI.map((p, k) => {
        const cx = krok * k + krok / 2;
        const x0 = cx - P_W / 2;
        const x1 = cx + P_W / 2;
        const r = p.rdza(d);
        const ksztalt = `M${x0},${P_GORA} L${x0},${P_DOL - 22} Q${x0},${P_DOL} ${cx},${P_DOL} Q${x1},${P_DOL} ${x1},${P_DOL - 22} L${x1},${P_GORA}`;
        const wodaKol = p.sol ? mieszajKolor("#4aa8ff", "#b8562c", r * 0.7) : "#4aa8ff";
        const nail = p.sucha ? { y1: 196, y2: 352 } : p.woda === 190 ? { y1: 226, y2: 404 } : { y1: 200, y2: 404 };
        return (
          <SvgPart key={p.id} id={p.id} anchor={[cx + 30, P_GORA + 34]}>
            {p.woda !== null && (
              <path d={`M${x0},${p.woda} L${x0},${P_DOL - 22} Q${x0},${P_DOL} ${cx},${P_DOL} Q${x1},${P_DOL} ${x1},${P_DOL - 22} L${x1},${p.woda} Z`} fill={wodaKol} fillOpacity={0.22 + (p.sol ? 0.2 * r : 0)} />
            )}
            {p.woda !== null && <line x1={x0} y1={p.woda} x2={x1} y2={p.woda} stroke={C.wodaBrzeg} strokeWidth={1.8} />}
            {p.olej && <rect x={x0} y={(p.woda ?? 0) - 22} width={P_W} height={22} fill="#f2c14e" fillOpacity={0.4} />}
            {p.sucha && (
              <>
                {Array.from({ length: 14 }, (_, i) => (
                  <circle key={i} cx={x0 + 8 + (i % 5) * 8.5} cy={P_DOL - 10 - Math.floor(i / 5) * 9} r={4.2} fill={C.osad} />
                ))}
                <ellipse cx={cx} cy={366} rx={P_W / 2 - 2} ry={10} fill="#eef0f6" opacity={0.85} />
              </>
            )}
            {p.sol && r > 0.3 && <ellipse cx={cx} cy={P_DOL - 6} rx={14 * r} ry={4 * r} fill={RDZA} opacity={0.8} />}
            <Gwozdz cx={cx} y1={nail.y1} y2={nail.y2} kolor={p.ocynk ? "#d6deee" : STAL} plamy={plamy[k]!} poziomWody={p.woda} r={r} />
            <path d={ksztalt} fill="none" stroke={C.szklo} strokeWidth={2.2} strokeLinejoin="round" />
            {p.korek && <rect x={x0 - 4} y={P_GORA - 16} width={P_W + 8} height={24} rx={5} fill="#5b5e6e" />}
            <text x={cx} y={486} textAnchor="middle" fontSize={FS.small} fontWeight={700} fill={C.text} fontFamily={FONT}>
              {p.nr}. {p.opis[0]}
            </text>
            <text x={cx} y={512} textAnchor="middle" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
              {p.opis[1]}
            </text>
          </SvgPart>
        );
      })}
      {/* legenda rdzy – element do odkrywania */}
      <SvgPart id="rdza" anchor={[W - 30, 534]}>
        <ellipse cx={W - 160} cy={540} rx={5} ry={7} fill={RDZA} />
        <text x={W - 148} y={547} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          rdza
        </text>
      </SvgPart>
    </>
  );
}

/* ───────────────────────── widok: cylinder z watą ───────────────────────── */

const CX = 250;
const C_W = 64;
const C_GORA = 112; // zamknięte dno cylindra (u góry)
const K = 2.9; // jednostek rysunku na 1 cm³
const yObj = (v: number) => C_GORA + 8 + v * K;

function Cylinder({ dni, anim }: { dni: number; anim: boolean }) {
  const [d] = useTween([dni], 3, anim) as [number];
  const f = (x: number) => (1 - Math.exp(-x / 1.1)) / (1 - Math.exp(-7 / 1.1));
  const ubyloDok = 21 * f(d);
  const ubylo = Math.round(21 * f(dni));
  const powietrze = 100 - ubylo;
  const yPoz = yObj(100 - ubyloDok);
  const x0 = CX - C_W / 2;
  const x1 = CX + C_W / 2;
  const yWanna = yObj(100) + 6; // poziom wody w krystalizatorze
  const yDolCyl = yWanna + 52;
  const kolWaty = mieszajKolor(STAL, RDZA, clamp(ubyloDok / 21, 0, 1));
  const pasma = useMemo(() => {
    const rnd = seeded(73);
    return Array.from({ length: 18 }, () => {
      const xa = x0 + 6 + rnd() * (C_W - 12);
      const ya = C_GORA + 12 + rnd() * 44;
      return `M${xa},${ya} q${(rnd() - 0.5) * 30},${(rnd() - 0.5) * 20} ${(rnd() - 0.5) * 36},${(rnd() - 0.5) * 24}`;
    });
  }, [x0]);
  return (
    <>
      <text x={24} y={44} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        Dzień {Math.round(dni)} z 7
      </text>
      <text x={24} y={80} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
        wilgotna wata stalowa w cylindrze nad wodą
      </text>
      {/* krystalizator z wodą */}
      <SvgPart id="krystalizator" anchor={[CX - 150, yWanna + 30]}>
        <rect x={CX - 170} y={yWanna} width={340} height={yDolCyl + 14 - yWanna} fill="rgba(74,168,255,0.2)" />
        <line x1={CX - 170} y1={yWanna} x2={CX + 170} y2={yWanna} stroke={C.wodaBrzeg} strokeWidth={1.8} />
        <path d={`M${CX - 176},${yWanna - 30} L${CX - 170},${yDolCyl + 14} L${CX + 170},${yDolCyl + 14} L${CX + 176},${yWanna - 30}`} fill="none" stroke={C.szklo} strokeWidth={2.4} strokeLinejoin="round" />
      </SvgPart>
      {/* woda w cylindrze */}
      <SvgPart id="poziom" anchor={[x0 - 20, yPoz + 24]}>
        <rect x={x0} y={yPoz} width={C_W} height={yDolCyl - yPoz} fill="rgba(74,168,255,0.28)" />
        <line x1={x0} y1={yPoz} x2={x1} y2={yPoz} stroke={C.wodaBrzeg} strokeWidth={2.4} />
      </SvgPart>
      <SvgPart id="wata" anchor={[x1 + 20, C_GORA + 30]}>
        {pasma.map((p, i) => (
          <path key={i} d={p} fill="none" stroke={kolWaty} strokeWidth={2.2} strokeLinecap="round" />
        ))}
      </SvgPart>
      <SvgPart id="cylinder" anchor={[x1 + 20, yObj(60)]}>
        <path d={`M${x0},${yDolCyl} L${x0},${C_GORA + 8} Q${x0},${C_GORA} ${x0 + 8},${C_GORA} L${x1 - 8},${C_GORA} Q${x1},${C_GORA} ${x1},${C_GORA + 8} L${x1},${yDolCyl}`} fill="none" stroke={C.szklo} strokeWidth={2.4} />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <line x1={x1 - (i % 2 === 0 ? 16 : 9)} y1={yObj(i * 10)} x2={x1} y2={yObj(i * 10)} stroke={C.szklo} strokeWidth={1.3} />
            {i % 2 === 0 && i > 0 && (
              <text x={x0 - 8} y={yObj(i * 10) + 7} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
                {i * 10}
              </text>
            )}
          </g>
        ))}
      </SvgPart>
      <SvgPart id="odczyt" anchor={[W - 24, 150]}>
        <text x={360} y={160} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          powietrze w cylindrze
        </text>
        <text x={360} y={204} fontSize={40} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {fmt(powietrze, 0)} cm³
        </text>
        <text x={360} y={244} fontSize={FS.txt} fill={ubylo > 0 ? C.accent : C.muted} fontFamily={FONT}>
          ubyło: {fmt(ubylo, 0)} cm³
        </text>
        <text x={360} y={278} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          na początku: 100 cm³
        </text>
      </SvgPart>
    </>
  );
}

export default function RdzewienieZelaza() {
  const scene = useScene();
  const widok = String(useSceneValue("widok", "gwozdzie")) === "cylinder" ? "cylinder" : "gwozdzie";
  const dniIn = Number(useSceneValue("dni", 0));
  const dni = clamp(Number.isFinite(dniIn) ? dniIn : 0, 0, 7);
  const anim = scene.motion > 0;
  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        widok === "cylinder"
          ? `Wata stalowa w cylindrze nad wodą, dzień ${Math.round(dni)}: woda podniosła się, ubyło tlenu z powietrza.`
          : `Pięć gwoździ w probówkach, dzień ${Math.round(dni)}. Rdza pojawia się tam, gdzie żelazo ma dostęp do wody i tlenu.`
      }
    >
      {widok === "cylinder" ? <Cylinder dni={dni} anim={anim} /> : <Gwozdzie dni={dni} anim={anim} />}
    </SvgStage>
  );
}
