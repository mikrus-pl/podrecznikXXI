// zespół: c7
/**
 * Reakcja egzotermiczna i endotermiczna (SVG, bez three.js) – chemia kl. VII, lekcja
 * `reakcje-egzotermiczne-i-endotermiczne`.
 *
 * Zlewka z termometrem, strzałki energii (akcent portalu) i wykres poziomów energii substratów i produktów.
 * Reakcje (`reakcja`), wartości jak w lekcji (przykładowy pomiar, ok. 50 cm³ wody):
 *  "wapno" – tlenek wapnia + woda → wodorotlenek wapnia; temperatura 20 °C → ok. 45 °C. Grudki CaO na dnie,
 *            po reakcji biała zawiesina (mleko wapienne). Energia płynie ze zlewki do otoczenia.
 *  "soda"  – roztwór sody oczyszczonej + roztwór kwasu cytrynowego (oba wcześniej wyrównane do temperatury pokoju);
 *            temperatura 21 °C → ok. 16 °C, pęcherzyki tlenku węgla(IV). Energia płynie z otoczenia do zlewki.
 *  Dodane dla LO rozszerzonego (zespół c2a, lekcja `energetyka-reakcji-entalpia-i-energia-aktywacji`, doświadczenia
 *  z lekcji; przykładowy pomiar):
 *  "saletra" – rozpuszczanie 5 g azotanu(V) amonu w 50 cm³ wody: 20 °C → ok. 13 °C (ΔH rozpuszczania ≈ +26 kJ/mol);
 *            kryształki znikają, energia płynie z otoczenia do zlewki.
 *  "magnez"  – wstążka magnezu (ok. 0,1 g) w 30 cm³ kwasu solnego (1 mol/dm³): 20 °C → ok. 35 °C, pęcherzyki wodoru,
 *            wstążka znika; energia płynie ze zlewki do otoczenia.
 * Przycisk „Wsyp” / „Zmieszaj” (start / pauza / dalej / od nowa) uruchamia przebieg (6 s); temperatura dąży do
 * wartości końcowej wykładniczo. Przy ograniczeniu ruchu – od razu stan końcowy.
 * Wykres (`wykres`): poziom energii substratów i produktów (umowny, bez liczb) i strzałka energii oddanej / pobranej.
 *
 * Elementy (id → YAML `parts`): "zlewka", "termometr", "strzalki", "odczyt", "wykres".
 * Stan (`params` / `controls` / `state`): reakcja ("wapno"), wykres (false), gotowe (false – stan po reakcji bez
 *   animacji, zanim uczeń kliknie przycisk).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, Zlewka, clamp, fmt } from "./svg-wspolne";

const W = 600;
const H = 560;
const FS = { big: 26, txt: 23, small: 21 } as const;
const DUR = 6;

type Reakcja = {
  tytul: string;
  schemat: string;
  t0: number;
  dt: number;
  start: string;
  egzo: boolean;
  /** co widać w zlewce: grudki ciała stałego, pęcherzyki gazu, biała zawiesina, wstążka metalu */
  grudki?: boolean;
  babelki?: boolean;
  zawiesina?: boolean;
  wstazka?: boolean;
};
const REAKCJE: Record<string, Reakcja> = {
  wapno: { tytul: "Tlenek wapnia i woda", schemat: "CaO + H₂O → Ca(OH)₂", t0: 20, dt: 25, start: "Wsyp", egzo: true, grudki: true, zawiesina: true },
  soda: { tytul: "Soda i kwas cytrynowy", schemat: "soda + kwas → sól + woda + CO₂", t0: 21, dt: -5, start: "Zmieszaj", egzo: false, babelki: true },
  saletra: { tytul: "Azotan(V) amonu w wodzie", schemat: "NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)", t0: 20, dt: -7, start: "Wsyp", egzo: false, grudki: true },
  magnez: { tytul: "Magnez i kwas solny", schemat: "Mg + 2HCl → MgCl₂ + H₂↑", t0: 20, dt: 15, start: "Wrzuć", egzo: true, babelki: true, wstazka: true },
};

/* zlewka */
const ZX = 46;
const ZY = 170;
const ZW = 176;
const ZH = 230;
const POZIOM = 0.6;
const yCieczy = ZY + ZH - ZH * 0.92 * POZIOM;

/* termometr: 0–60 °C */
const TX = 196;
const T_GORA = 112;
const T_DOL = 370;
const yT = (temp: number) => T_DOL - 22 - ((T_DOL - 22 - T_GORA - 12) * clamp(temp, 0, 60)) / 60;

/** Falista strzałka energii od (x1, y) do (x2, y). */
function Fala({ x1, x2, y, opacity }: { x1: number; x2: number; y: number; opacity: number }) {
  const dir = Math.sign(x2 - x1) || 1;
  const n = 3;
  const dl = (x2 - x1 - dir * 12) / n;
  let d = `M${x1},${y}`;
  for (let i = 0; i < n; i++) d += ` q${dl / 4},-8 ${dl / 2},0 q${dl / 4},8 ${dl / 2},0`;
  return (
    <g opacity={opacity}>
      <path d={d} fill="none" stroke={C.accent} strokeWidth={3} strokeLinecap="round" />
      <path d={`M${x2},${y} l${-dir * 14},-8 l0,16 Z`} fill={C.accent} />
    </g>
  );
}

export default function EgzoIEndo() {
  const scene = useScene();
  const klucz = String(useSceneValue("reakcja", "wapno"));
  const wykres = !!useSceneValue("wykres", false);
  const gotowe = !!useSceneValue("gotowe", false);
  const r = REAKCJE[klucz] ?? REAKCJE.wapno!;
  const play = usePlay(`${klucz}|${scene.step}`, DUR, scene.motion > 0);
  const p = play.faza === "idle" ? (gotowe ? 1 : 0) : play.t / DUR;
  const postep = p <= 0 ? 0 : (1 - Math.exp(-4 * p)) / (1 - Math.exp(-4));
  const temp = r.t0 + r.dt * postep;
  const koniec = p >= 0.999;
  const trwa = p > 0 && !koniec;

  const babelki = useMemo(() => {
    const rnd = seeded(41);
    return Array.from({ length: 16 }, () => ({ x: ZX + 18 + rnd() * (ZW - 60), f: rnd(), r: 3 + rnd() * 4 }));
  }, []);
  const grudki = useMemo(() => {
    const rnd = seeded(43);
    return Array.from({ length: 9 }, (_, i) => ({ x: ZX + 26 + i * 15 + rnd() * 6, r: 6 + rnd() * 5 }));
  }, []);

  const zawiesina = r.zawiesina ? postep : 0;
  const ciecz = r.zawiesina ? `rgba(${Math.round(74 + 150 * zawiesina)},${Math.round(168 + 60 * zawiesina)},255,${0.16 + 0.34 * zawiesina})` : C.woda;
  const sila = r.egzo ? Math.min(1, (temp - r.t0) / 6) : Math.min(1, (r.t0 - temp) / 1.5);
  const strzalki = [
    { y: ZY + 120, lewa: true },
    { y: ZY + 190, lewa: true },
    { y: ZY + 150, lewa: false },
  ];

  // wykres poziomów energii
  const gx0 = 316;
  const gyGora = 296;
  const yWysoko = 360;
  const yNisko = 470;
  const ySub = r.egzo ? yWysoko : yNisko;
  const yProd = r.egzo ? yNisko : yWysoko;
  const tempTxt = `${fmt(Math.round(temp * 10) / 10, 1)} °C`;
  const zmiana = temp - r.t0;

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${r.tytul}: temperatura ${koniec ? `zmieniła się z ${r.t0} do ${r.t0 + r.dt}` : `${r.t0}`} stopni Celsjusza. Reakcja ${r.egzo ? "egzotermiczna" : "endotermiczna"}.`}
    >
      <text x={24} y={44} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {r.tytul}
      </text>
      <text x={24} y={80} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
        {r.schemat}
      </text>

      <SvgPart id="zlewka" anchor={[ZX - 6, ZY + 40]}>
        <Zlewka x={ZX} y={ZY} w={ZW} h={ZH} poziom={POZIOM} ciecz={ciecz} />
        {r.grudki &&
          grudki.map((g, i) => (
            <circle key={i} cx={g.x} cy={ZY + ZH - 4 - g.r} r={g.r * (1 - (r.zawiesina ? 0.85 : 1) * postep)} fill={C.osad} opacity={1 - 0.6 * postep} />
          ))}
        {r.wstazka && postep < 0.999 && (
          <rect x={ZX + 40} y={ZY + ZH - 12} width={(ZW - 80) * (1 - postep)} height={6} rx={3} fill={C.metal} />
        )}
        {r.babelki &&
          trwa &&
          babelki.map((b, i) => {
            const f = (b.f + (p * DUR) / 1.6) % 1;
            const y = ZY + ZH - 8 - f * (ZY + ZH - 8 - yCieczy);
            return <circle key={i} cx={b.x} cy={y} r={b.r} fill="none" stroke="rgba(220,230,255,0.75)" strokeWidth={1.4} opacity={1 - Math.max(0, p - 0.7) / 0.3} />;
          })}
      </SvgPart>

      <SvgPart id="termometr" anchor={[TX + 26, T_GORA + 10]}>
        <rect x={TX - 7} y={T_GORA} width={14} height={T_DOL - T_GORA - 12} rx={7} fill="rgba(220,230,255,0.12)" stroke={C.szklo} strokeWidth={1.8} />
        <circle cx={TX} cy={T_DOL - 6} r={12} fill={C.hot} stroke={C.szklo} strokeWidth={1.8} />
        <rect x={TX - 3.5} y={yT(temp)} width={7} height={T_DOL - 8 - yT(temp)} fill={C.hot} />
        {[0, 20, 40, 60].map((v) => (
          <line key={v} x1={TX + 7} y1={yT(v)} x2={TX + 15} y2={yT(v)} stroke={C.szklo} strokeWidth={1.4} />
        ))}
      </SvgPart>

      <SvgPart id="strzalki" anchor={[ZX + ZW + 52, ZY + 120]}>
        {strzalki.map((s, i) => {
          const brzeg = s.lewa ? ZX - 8 : ZX + ZW + 8;
          const daleko = s.lewa ? 6 : ZX + ZW + 74;
          const [x1, x2] = r.egzo ? [brzeg, daleko] : [daleko, brzeg];
          return <Fala key={i} x1={x1} x2={x2} y={s.y} opacity={clamp(sila, 0, 1) * (trwa || koniec ? 1 : 0)} />;
        })}
      </SvgPart>

      <SvgPart id="odczyt" anchor={[W - 24, 128]}>
        <text x={330} y={140} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          temperatura
        </text>
        <text x={330} y={190} fontSize={46} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {tempTxt}
        </text>
        <text x={330} y={228} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          na początku: {fmt(r.t0, 1)} °C
        </text>
        <text x={330} y={262} fontSize={FS.txt} fontWeight={600} fill={p > 0 ? C.accent : C.muted} fontFamily={FONT}>
          zmiana: {zmiana >= 0 ? "+" : "−"}
          {fmt(Math.abs(Math.round(zmiana * 10) / 10), 1)} °C
        </text>
      </SvgPart>

      {wykres && (
        <SvgPart id="wykres" anchor={[W - 22, gyGora + 12]}>
          <line x1={gx0} y1={516} x2={gx0} y2={gyGora} stroke={C.muted} strokeWidth={1.6} />
          <path d={`M${gx0},${gyGora - 8} l-6,12 l12,0 Z`} fill={C.muted} />
          <text x={gx0 + 10} y={gyGora + 8} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
            energia
          </text>
          <line x1={gx0 + 14} y1={ySub} x2={gx0 + 112} y2={ySub} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
          <text x={gx0 + 14} y={ySub - 12} fontSize={FS.small} fill={C.text} fontFamily={FONT}>
            substraty
          </text>
          <line x1={gx0 + 112} y1={ySub} x2={gx0 + 168} y2={yProd} stroke={C.muted} strokeWidth={1.4} strokeDasharray="5 6" />
          <line x1={gx0 + 168} y1={yProd} x2={W - 20} y2={yProd} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
          <text x={W - 20} y={yProd - 12} textAnchor="end" fontSize={FS.small} fill={C.text} fontFamily={FONT}>
            produkty
          </text>
          <line x1={gx0 + 140} y1={ySub + (r.egzo ? 6 : -6)} x2={gx0 + 140} y2={yProd + (r.egzo ? -16 : 16)} stroke={C.accent} strokeWidth={4} />
          <path d={r.egzo ? `M${gx0 + 140},${yProd - 2} l-10,-18 l20,0 Z` : `M${gx0 + 140},${yProd + 2} l-10,18 l20,0 Z`} fill={C.accent} />
          <text x={gx0 + 14} y={548} fontSize={FS.small} fontWeight={600} fill={C.accent} fontFamily={FONT}>
            {r.egzo ? "oddana do otoczenia" : "pobrana z otoczenia"}
          </text>
        </SvgPart>
      )}

      <Guzik x={30} y={470} w={240} h={60} label={napisGuzika(play.faza, gotowe ? `${r.start} od nowa` : r.start, "Od nowa")} onClick={play.toggle} />
    </SvgStage>
  );
}
