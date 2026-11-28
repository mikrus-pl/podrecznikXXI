/**
 * Kątomierz i pary kątów (SVG).
 *
 * Tryb „pomiar”: kąt o przeciąganym ramieniu i półokrągły kątomierz z DWIEMA skalami. Podświetlona jest ta skala,
 *   która przy nieruchomym ramieniu ma 0 – z niej czytamy miarę. Przełącznik strony pokazuje, że po obróceniu kąta
 *   właściwa staje się druga skala. Bez kątomierza scena pokazuje tylko wzorzec kąta prostego („oceń na oko”).
 *   Opcja kąta wklęsłego: reszta pełnego obrotu, 360° − miara.
 * Tryb „przylegle”: prosta i wspólne ramię – dwa kąty, razem zawsze 180°.
 * Tryb „wierzcholkowe”: dwie przecinające się proste – kąty naprzeciwko równe, sąsiednie dają 180°, razem 360°.
 * Tryb „rownolegle”: dwie proste i sieczna – kąty odpowiadające i naprzemianległe (litera Z); przełącznik
 *   „proste równoległe” pokazuje, że równość zachodzi tylko dla prostych równoległych.
 *
 * Elementy (id → YAML `parts`): wierzcholek, ramie-nieruchome, ramie-ruchome, skala-wlasciwa, skala-druga, odczyt,
 *   kat-alfa, kat-beta, kat-gamma, kat-delta, wspolne-ramie, proste-rownolegle, sieczna, para-katow.
 * Stan (`controls`/`state`/`params`):
 *   tryb       – "pomiar" | "przylegle" | "wierzcholkowe" | "rownolegle"
 *   kat        – miara w stopniach (pomiar 0–180; przyległe 5–175; wierzchołkowe 10–170; równoległe 30–150)
 *   strona     – "prawo" | "lewo": w którą stronę leży nieruchome ramię (pomiar)
 *   katomierz  – czy kątomierz jest przyłożony (pomiar; domyślnie true)
 *   skala      – "obie" | "wlasciwa": czy właściwa skala jest już wybrana (pomiar; domyślnie wlasciwa)
 *   wklesly    – pokaż kąt wklęsły, czyli resztę pełnego obrotu (pomiar; domyślnie false)
 *   podswietl  – "wszystkie" | "alfa-gamma" | "beta-gamma" | "alfa-beta" (wierzchołkowe: kroki dowodu)
 *   para       – "wszystkie" | "odpowiadajace" | "naprzemianlegle" (równoległe)
 *   rownolegle – czy proste są równoległe (równoległe; domyślnie true)
 *   zsun       – 0–100: kopia górnego skrzyżowania zjeżdża wzdłuż siecznej na dolne (równoległe)
 */
import { useEffect, useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, useElementSize, viewWidth } from "./plansza";
import { K, arcPath, clamp, dirDeg, lineHit, polar, rad, rodzajKata, sectorPath, useSmooth, useSvgDrag, type Pt } from "./katy-wspolne";

const H = 420;
const TILT = 14; // o tyle stopni odchyla się dolna prosta, gdy proste nie są równoległe

const st = (v: unknown, allowed: string[], fallback: string) => (allowed.includes(String(v)) ? String(v) : fallback);

export default function Katomierz() {
  const scene = useScene();
  const tryb = st(useSceneValue("tryb", "pomiar"), ["pomiar", "przylegle", "wierzcholkowe", "rownolegle"], "pomiar");
  const katRaw = Number(useSceneValue("kat", 60));
  const strona = st(useSceneValue("strona", "prawo"), ["prawo", "lewo"], "prawo");
  const katomierz = !!useSceneValue("katomierz", true);
  const skala = st(useSceneValue("skala", "wlasciwa"), ["obie", "wlasciwa"], "wlasciwa");
  const wklesly = !!useSceneValue("wklesly", false);
  const podswietl = st(useSceneValue("podswietl", "wszystkie"), ["wszystkie", "alfa-gamma", "beta-gamma", "alfa-beta"], "wszystkie");
  const para = st(useSceneValue("para", "wszystkie"), ["wszystkie", "odpowiadajace", "naprzemianlegle"], "wszystkie");
  const rownolegle = !!useSceneValue("rownolegle", true);
  const zsun = clamp(Number(useSceneValue("zsun", 0)), 0, 100);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 580;
  const motion = scene.motion !== 0;

  // kliknięcie elementu na liście „Odkrywaj” przełącza na rysunek, na którym go widać
  const { active, setValue } = scene;
  useEffect(() => {
    if ((active === "kat-gamma" || active === "kat-delta") && tryb === "przylegle") setValue("tryb", "wierzcholkowe");
    if (active === "wspolne-ramie" && tryb === "wierzcholkowe") setValue("tryb", "przylegle");
    if ((active === "skala-wlasciwa" || active === "skala-druga") && tryb === "pomiar" && !katomierz) setValue("katomierz", true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const [lo, hi] = tryb === "pomiar" ? [0, 180] : tryb === "przylegle" ? [5, 175] : tryb === "wierzcholkowe" ? [10, 170] : [30, 150];
  const katN = Math.round(clamp(Number.isFinite(katRaw) ? katRaw : 60, lo, hi));
  const kat = useSmooth(katN, 14, motion);
  const setKat = (v: number) => {
    let k = Math.round(clamp(v, lo, hi));
    const five = Math.round(k / 5) * 5;
    if (Math.abs(k - five) <= 1) k = five; // lekki „magnes” na pełne piątki
    if (k !== katN) scene.setValue("kat", k);
  };

  const dense = size.w >= 470; // na szerszym płótnie liczby co 10°, na telefonie co 30°
  const fsS = dense ? 12.5 : 15; // liczby na skalach
  const fs = narrow ? 17 : 15; // podpisy
  const fsBig = narrow ? 30 : 34;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Kąty i kątomierz" style={{ touchAction: "none" }}>
      {tryb === "pomiar" && (
        <Pomiar W={W} narrow={narrow} kat={kat} katN={katN} setKat={setKat} strona={strona} katomierz={katomierz} skala={skala} wklesly={wklesly} svgRef={svgRef} fsS={fsS} fs={fs} fsBig={fsBig} dense={dense} />
      )}
      {tryb === "przylegle" && <Przylegle W={W} narrow={narrow} kat={kat} katN={katN} setKat={setKat} svgRef={svgRef} fs={fs} fsBig={fsBig} />}
      {tryb === "wierzcholkowe" && <Wierzcholkowe W={W} narrow={narrow} kat={kat} katN={katN} setKat={setKat} svgRef={svgRef} fs={fs} podswietl={podswietl} />}
      {tryb === "rownolegle" && <Rownolegle W={W} narrow={narrow} kat={kat} katN={katN} setKat={setKat} svgRef={svgRef} fs={fs} para={para} rownolegle={rownolegle} zsun={zsun} motion={motion} />}
    </SvgStage>
  );
}

interface Common {
  W: number;
  narrow: boolean;
  kat: number;
  katN: number;
  setKat(v: number): void;
  svgRef: { current: SVGSVGElement | null };
  fs: number;
}

/* ───────────────────────── pomiar kątomierzem ───────────────────────── */

function Pomiar({ W, narrow, kat, katN, setKat, strona, katomierz, skala, wklesly, svgRef, fsS, fs, fsBig, dense }: Common & { strona: string; katomierz: boolean; skala: string; wklesly: boolean; fsS: number; fsBig: number; dense: boolean }) {
  const O: Pt = { x: W / 2, y: 292 };
  const R = Math.min(W / 2 - 34, 232);
  const right = strona === "prawo";
  // kąt matematyczny ruchomego ramienia (0 = w prawo)
  const theta = right ? kat : 180 - kat;
  const fixedDir = right ? 0 : 180;
  const armLen = R + 24;
  const tip = polar(O, armLen, theta);
  const fixedEnd = polar(O, armLen, fixedDir);
  const chosen = skala === "wlasciwa";
  const kA = katomierz ? 1 : 0;

  const drag = useSvgDrag(svgRef, (p) => {
    let a = dirDeg(O, p);
    if (a > 180) a = a > 270 ? 0 : 180;
    setKat(right ? a : 180 - a);
  });

  const marks = useMemo(() => {
    const out: { a: number; len: number; label: boolean }[] = [];
    const every = dense ? 10 : 30;
    for (let a = 0; a <= 180; a += 5) out.push({ a, len: a % 10 === 0 ? 13 : 7, label: a % every === 0 });
    return out;
  }, [dense]);

  // skala „zewnętrzna”: liczba = kąt matematyczny (0 po prawej); „wewnętrzna”: 180 − kąt (0 po lewej)
  const outerRight = right; // właściwa jest ta, która ma 0 przy nieruchomym ramieniu
  const colOuter = !chosen ? P.text : outerRight ? P.accent : P.dim;
  const colInner = !chosen ? P.text : outerRight ? P.dim : P.accent;
  const rOut = R - 27;
  const rIn = R - 54;
  const readWrong = 180 - katN;
  const a0 = Math.min(fixedDir, theta);
  const a1 = Math.max(fixedDir, theta);
  const rodzaj = rodzajKata(katN);
  // liczby przy 0 i 180 stoją tuż nad linią zerową; liczby zasłonięte ramieniem przygasają (zastępują je plakietki)
  const edge = (a: number) => (a === 0 || a === 180 ? fsS * 0.85 : 0);
  // plakietki z odczytem obu skal: obok ramienia, po stronie przeciwnej do kąta (chyba że brakuje miejsca)
  const sideSign = (right ? 1 : -1) * (katN > 158 ? -1 : 1);
  const near = (a: number) => {
    if (!katomierz || katN <= 0 || katN >= 180) return 1;
    const d = (a - theta) * sideSign;
    return d > -7 && d < (dense ? 24 : 30) ? 0.1 : 1;
  };
  const pill = (radius: number) => polar(O, radius, theta + sideSign * (26 / radius) * (180 / Math.PI));
  const pOut = pill(rOut);
  const pIn = pill(rIn);
  const valOut = right ? katN : 180 - katN; // skala zewnętrzna pokazuje kąt od prawej strony
  const valIn = 180 - valOut;

  return (
    <g fontFamily={FONT}>
      {/* kątomierz */}
      <g opacity={kA} style={{ transition: "opacity .45s" }} pointerEvents="none">
        <path d={`M ${O.x - R} ${O.y} A ${R} ${R} 0 0 1 ${O.x + R} ${O.y} Z`} fill="rgba(242,241,248,0.055)" stroke={P.faint} strokeWidth={1.5} />
        <path d={`M ${O.x - (R - 78)} ${O.y} A ${R - 78} ${R - 78} 0 0 1 ${O.x + R - 78} ${O.y}`} fill="none" stroke={P.grid} strokeWidth={1.5} />
        {marks.map((m) => {
          const p0 = polar(O, R, m.a);
          const p1 = polar(O, R - m.len, m.a);
          return <line key={m.a} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={P.muted} strokeWidth={m.a % 10 === 0 ? 1.4 : 1} opacity={0.8} />;
        })}
        <SvgPart id={outerRight ? "skala-wlasciwa" : "skala-druga"} anchor={[polar(O, rOut, theta > 90 ? 60 : 120).x, polar(O, rOut, theta > 90 ? 60 : 120).y]}>
          {marks
            .filter((m) => m.label)
            .map((m) => {
              const p = polar(O, rOut, m.a);
              return (
                <text key={m.a} x={p.x} y={p.y - edge(m.a)} textAnchor="middle" dy="0.35em" fontSize={fsS} fontWeight={chosen && outerRight ? 700 : 500} fill={colOuter} opacity={near(m.a)} style={{ transition: "fill .4s" }}>
                  {m.a}
                </text>
              );
            })}
        </SvgPart>
        <SvgPart id={outerRight ? "skala-druga" : "skala-wlasciwa"} anchor={[polar(O, rIn, theta > 90 ? 35 : 145).x, polar(O, rIn, theta > 90 ? 35 : 145).y]}>
          {marks
            .filter((m) => m.label)
            .map((m) => {
              const p = polar(O, rIn, m.a);
              return (
                <text key={m.a} x={p.x} y={p.y - edge(m.a)} textAnchor="middle" dy="0.35em" fontSize={fsS} fontWeight={chosen && !outerRight ? 700 : 500} fill={colInner} opacity={near(m.a)} style={{ transition: "fill .4s" }}>
                  {180 - m.a}
                </text>
              );
            })}
        </SvgPart>
        {/* zero właściwej skali – przy nieruchomym ramieniu */}
        {chosen && <circle cx={polar(O, outerRight ? rOut : rIn, fixedDir).x} cy={O.y - fsS * 0.85 - 1} r={fsS * 0.95} fill="none" stroke={P.accent} strokeWidth={2} />}
      </g>

      {/* wzorzec kąta prostego – gdy oceniamy na oko */}
      <g opacity={katomierz ? 0 : 1} style={{ transition: "opacity .45s" }} pointerEvents="none">
        <line x1={O.x} y1={O.y} x2={O.x} y2={O.y - armLen * 0.86} stroke={P.muted} strokeWidth={1.5} strokeDasharray="5 6" />
        <path d={`M ${O.x + (right ? 20 : -20)} ${O.y} v -20 h ${right ? -20 : 20}`} fill="none" stroke={P.muted} strokeWidth={1.5} />
        <text x={O.x + (right ? -10 : 10)} y={O.y - armLen * 0.86 + 4} textAnchor={right ? "end" : "start"} fontSize={fs - 1} fill={P.muted}>
          kąt prosty (90°)
        </text>
      </g>

      {/* kąt wklęsły: reszta pełnego obrotu */}
      {wklesly && katN > 0 && katN < 180 && (
        <g pointerEvents="none">
          <path d={arcPath(O, 38, a1, a0 + 360)} fill="none" stroke={K.b} strokeWidth={3} strokeLinecap="round" />
          <text x={O.x} y={O.y + 62} textAnchor="middle" fontSize={fs} fontWeight={600} fill={K.b}>
            {`kąt wklęsły: 360° − ${katN}° = ${360 - katN}°`}
          </text>
        </g>
      )}

      {/* wycinek kąta */}
      <path d={sectorPath(O, 58, a0, a1)} fill={P.accent} opacity={0.2} pointerEvents="none" />
      <path d={arcPath(O, 58, a0, a1)} fill="none" stroke={P.accent} strokeWidth={2.5} pointerEvents="none" />

      {/* ramiona */}
      <SvgPart id="ramie-nieruchome" anchor={[polar(O, armLen * 0.55, fixedDir).x, O.y + 26]}>
        <line x1={O.x} y1={O.y} x2={fixedEnd.x} y2={fixedEnd.y} stroke={P.line} strokeWidth={4} strokeLinecap="round" />
      </SvgPart>
      <SvgPart id="ramie-ruchome" anchor={[polar(O, armLen * 0.62, theta + (right ? 9 : -9)).x, polar(O, armLen * 0.62, theta + (right ? 9 : -9)).y]}>
        <line x1={O.x} y1={O.y} x2={tip.x} y2={tip.y} stroke={P.text} strokeWidth={4} strokeLinecap="round" />
        <g {...drag}>
          <circle cx={tip.x} cy={tip.y} r={26} fill="transparent" />
          <circle cx={tip.x} cy={tip.y} r={11} fill={P.accent} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
        </g>
      </SvgPart>
      <SvgPart id="wierzcholek" anchor={[O.x, O.y + 30]}>
        <circle cx={O.x} cy={O.y} r={6.5} fill={P.text} stroke="rgba(10,9,26,0.9)" strokeWidth={2} />
      </SvgPart>

      {/* odczyt przy kresce: dwie liczby na dwóch skalach */}
      {katomierz && katN > 0 && katN < 180 && (
        <g pointerEvents="none">
          {[
            { p: pOut, v: valOut, good: outerRight },
            { p: pIn, v: valIn, good: !outerRight },
          ].map((b, i) => {
            const col = !chosen ? P.text : b.good ? P.accent : P.dim;
            const w = fsS * 2.5;
            return (
              <g key={i} transform={`translate(${b.p.x} ${b.p.y})`}>
                <rect x={-w / 2} y={-fsS * 0.85} width={w} height={fsS * 1.7} rx={fsS * 0.5} fill="rgba(10,9,26,0.92)" stroke={col} strokeWidth={chosen && b.good ? 2 : 1.2} />
                <text textAnchor="middle" dy="0.36em" fontSize={fsS + 1} fontWeight={700} fill={col} textDecoration={chosen && !b.good ? "line-through" : undefined}>
                  {b.v}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* wynik */}
      <SvgPart id="odczyt" anchor={[(narrow ? 18 : O.x - R - 8) + (narrow ? 132 : 150), (wklesly ? 388 : 372) - 12]}>
        <g transform={`translate(${narrow ? 18 : O.x - R - 8} ${wklesly ? 388 : 372})`}>
          {katomierz ? (
            <>
              <text fontSize={fsBig} fontWeight={700} fill={chosen ? P.accent : P.text} fontFamily={FONT_DISPLAY}>
                {chosen ? `${katN}°` : `${Math.min(katN, readWrong)}° czy ${Math.max(katN, readWrong)}°?`}
              </text>
              <text y={26} fontSize={fs} fill={P.muted}>
                {chosen ? `${rodzaj}${katN !== 90 && katN !== 0 && katN !== 180 ? ` · druga skala pokazuje ${readWrong}°` : ""}` : "przy tej samej kresce stoją dwie liczby"}
              </text>
            </>
          ) : (
            <>
              <text fontSize={fsBig - 6} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
                {katN === 90 ? "kąt prosty" : katN < 90 ? "mniej niż 90°" : "więcej niż 90°"}
              </text>
              <text y={26} fontSize={fs} fill={P.muted}>
                {`na oko: ${rodzaj}`}
              </text>
            </>
          )}
        </g>
      </SvgPart>
      <text x={W / 2} y={24} textAnchor="middle" fontSize={fs - 2} fill={P.dim} pointerEvents="none">
        złap kropkę na końcu ramienia i obracaj
      </text>
    </g>
  );
}

/* ───────────────────────── kąty przyległe ───────────────────────── */

function Przylegle({ W, narrow, kat, katN, setKat, svgRef, fs, fsBig }: Common & { fsBig: number }) {
  const O: Pt = { x: W / 2, y: 286 };
  const L = Math.min(W / 2 - 30, 300);
  const arm = Math.min(L, 230);
  const tip = polar(O, arm, kat);
  const drag = useSvgDrag(svgRef, (p) => {
    let a = dirDeg(O, p);
    if (a > 180) a = a > 270 ? 0 : 180;
    setKat(a);
  });
  const beta = 180 - katN;
  const la = polar(O, narrow ? 92 : 100, kat / 2);
  const lb = polar(O, narrow ? 92 : 100, kat + (180 - kat) / 2);
  return (
    <g fontFamily={FONT}>
      <SvgPart id="kat-alfa" anchor={[polar(O, 46, kat / 2).x, polar(O, 46, kat / 2).y]}>
        <path d={sectorPath(O, 70, 0, kat)} fill={K.a} opacity={0.28} />
        <path d={arcPath(O, 70, 0, kat)} fill="none" stroke={K.a} strokeWidth={2.5} />
        <text x={la.x} y={la.y} textAnchor="middle" dy="0.35em" fontSize={fs + 2} fontWeight={700} fill={K.a}>{`${katN}°`}</text>
      </SvgPart>
      <SvgPart id="kat-beta" anchor={[polar(O, 46, kat + (180 - kat) / 2).x, polar(O, 46, kat + (180 - kat) / 2).y]}>
        <path d={sectorPath(O, 56, kat, 180)} fill={K.b} opacity={0.3} />
        <path d={arcPath(O, 56, kat, 180)} fill="none" stroke={K.b} strokeWidth={2.5} />
        <text x={lb.x} y={lb.y} textAnchor="middle" dy="0.35em" fontSize={fs + 2} fontWeight={700} fill={K.b}>{`${beta}°`}</text>
      </SvgPart>
      {/* prosta: dwa pozostałe ramiona tworzą jedną linię */}
      <line x1={O.x - L} y1={O.y} x2={O.x + L} y2={O.y} stroke={P.line} strokeWidth={4} strokeLinecap="round" />
      <SvgPart id="wspolne-ramie" anchor={[polar(O, arm * 0.6, kat + 10).x, polar(O, arm * 0.6, kat + 10).y]}>
        <line x1={O.x} y1={O.y} x2={tip.x} y2={tip.y} stroke={P.text} strokeWidth={4} strokeLinecap="round" />
        <g {...drag}>
          <circle cx={tip.x} cy={tip.y} r={26} fill="transparent" />
          <circle cx={tip.x} cy={tip.y} r={11} fill={P.accent} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
        </g>
      </SvgPart>
      <circle cx={O.x} cy={O.y} r={6.5} fill={P.text} stroke="rgba(10,9,26,0.9)" strokeWidth={2} />
      <text x={W / 2} y={354} textAnchor="middle" fontSize={fsBig - 6} fontWeight={700} fontFamily={FONT_DISPLAY}>
        <tspan fill={K.a}>{`${katN}°`}</tspan>
        <tspan fill={P.muted}>{" + "}</tspan>
        <tspan fill={K.b}>{`${beta}°`}</tspan>
        <tspan fill={P.text}>{" = 180°"}</tspan>
      </text>
      <text x={W / 2} y={384} textAnchor="middle" fontSize={fs} fill={P.muted}>
        kąty przyległe razem tworzą kąt półpełny
      </text>
    </g>
  );
}

/* ───────────────────────── kąty wierzchołkowe ───────────────────────── */

function Wierzcholkowe({ W, narrow, kat, katN, setKat, svgRef, fs, podswietl }: Common & { podswietl: string }) {
  const O: Pt = { x: W / 2, y: 178 };
  const L = Math.min(W / 2 - 26, 250);
  const h = kat / 2;
  const ends = [h, 180 - h, 180 + h, 360 - h].map((a) => polar(O, L, a));
  const drag = useSvgDrag(svgRef, (p) => {
    // uchwyt na prawym górnym końcu: kąt od poziomu = połowa kąta α
    const a = dirDeg(O, p);
    const up = a > 180 ? 360 - a : a;
    setKat(2 * clamp(up > 90 ? 180 - up : up, 5, 85));
  });
  const gamma = 180 - katN;
  const on = (ids: string) => podswietl === "wszystkie" || ids.split(" ").includes(podswietl);
  // α – lewy, β – prawy, γ – górny, δ – dolny (jak w lekcji)
  const rA = narrow ? 50 : 60;
  const sect = [
    { id: "kat-alfa", name: "α", val: katN, col: K.a, a0: 180 - h, a1: 180 + h, show: on("alfa-gamma alfa-beta") },
    { id: "kat-beta", name: "β", val: katN, col: K.a, a0: -h, a1: h, show: on("beta-gamma alfa-beta") },
    { id: "kat-gamma", name: "γ", val: gamma, col: K.b, a0: h, a1: 180 - h, show: on("alfa-gamma beta-gamma") },
    { id: "kat-delta", name: "δ", val: gamma, col: K.b, a0: 180 + h, a1: 360 - h, show: podswietl === "wszystkie" },
  ];
  const line =
    podswietl === "alfa-gamma"
      ? { t: "α + γ = 180°", s: `${katN}° + ${gamma}° = 180° – leżą wzdłuż jednej prostej` }
      : podswietl === "beta-gamma"
        ? { t: "β + γ = 180°", s: `${katN}° + ${gamma}° = 180° – też są przyległe` }
        : podswietl === "alfa-beta"
          ? { t: "α = β", s: `oba dopełniają ten sam kąt γ do 180°, więc α = β = ${katN}°` }
          : { t: `${katN}° + ${gamma}° + ${katN}° + ${gamma}° = 360°`, s: "naprzeciwko – równe, obok siebie – razem 180°" };
  return (
    <g fontFamily={FONT}>
      {sect.map((s) => {
        const mid = (s.a0 + s.a1) / 2;
        const lp = polar(O, rA + (narrow ? 34 : 40), mid);
        return (
          <SvgPart key={s.id} id={s.id} anchor={[polar(O, rA * 0.6, mid).x, polar(O, rA * 0.6, mid).y]}>
            <g opacity={s.show ? 1 : 0.16} style={{ transition: "opacity .4s" }}>
              <path d={sectorPath(O, rA, s.a0, s.a1)} fill={s.col} opacity={0.3} />
              <path d={arcPath(O, rA, s.a0, s.a1)} fill="none" stroke={s.col} strokeWidth={2.5} />
              <text x={lp.x} y={lp.y} textAnchor="middle" dy="0.35em" fontSize={fs + 1} fontWeight={700} fill={s.col}>
                {`${s.name} = ${s.val}°`}
              </text>
            </g>
          </SvgPart>
        );
      })}
      <line x1={ends[1]!.x} y1={ends[1]!.y} x2={ends[3]!.x} y2={ends[3]!.y} stroke={P.line} strokeWidth={4} strokeLinecap="round" />
      <line x1={ends[0]!.x} y1={ends[0]!.y} x2={ends[2]!.x} y2={ends[2]!.y} stroke={P.text} strokeWidth={4} strokeLinecap="round" />
      <g {...drag}>
        <circle cx={ends[0]!.x} cy={ends[0]!.y} r={26} fill="transparent" />
        <circle cx={ends[0]!.x} cy={ends[0]!.y} r={11} fill={P.accent} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
      </g>
      <circle cx={O.x} cy={O.y} r={6} fill={P.text} stroke="rgba(10,9,26,0.9)" strokeWidth={2} />
      <text x={W / 2} y={366} textAnchor="middle" fontSize={narrow ? 21 : 24} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
        {line.t}
      </text>
      <text x={W / 2} y={394} textAnchor="middle" fontSize={fs - (narrow ? 1 : 0)} fill={P.muted}>
        {line.s}
      </text>
    </g>
  );
}

/* ───────────────────────── proste równoległe i sieczna ───────────────────────── */

function Rownolegle({ W, narrow, kat, katN, setKat, svgRef, fs, para, rownolegle, zsun, motion }: Common & { para: string; rownolegle: boolean; zsun: number; motion: boolean }) {
  const tilt = useSmooth(rownolegle ? 0 : TILT, 6, motion);
  const zs = useSmooth(zsun / 100, 5, motion);
  const tiltN = rownolegle ? 0 : TILT;
  const yA = 118;
  const yB = 268;
  const M: Pt = { x: W / 2, y: (yA + yB) / 2 };
  const dir: Pt = { x: Math.cos(rad(kat)), y: -Math.sin(rad(kat)) };
  const Pa = lineHit(M, dir, { x: 0, y: yA }, { x: 1, y: 0 }) ?? { x: M.x, y: yA };
  // dolna prosta obraca się wokół punktu pod środkiem
  const bDir: Pt = { x: Math.cos(rad(tilt)), y: -Math.sin(rad(tilt)) };
  const Pb = lineHit(M, dir, { x: W / 2, y: yB }, bDir) ?? { x: M.x, y: yB };
  const ext = 62;
  const top = { x: Pa.x + dir.x * ext, y: Pa.y + dir.y * ext };
  const bot = { x: Pb.x - dir.x * ext, y: Pb.y - dir.y * ext };
  const half = W / 2 - 22;
  const drag = useSvgDrag(svgRef, (p) => {
    const a = dirDeg(M, p);
    setKat(a > 180 ? a - 180 : a);
  });
  const r = narrow ? 34 : 40;
  // cztery kąty przy skrzyżowaniu: prawy górny, lewy górny, lewy dolny, prawy dolny
  const corners = (c: Pt, base: number, k: number) => [
    { key: "pg", a0: base, a1: k, val: Math.round(k - base) },
    { key: "lg", a0: k, a1: base + 180, val: Math.round(base + 180 - k) },
    { key: "ld", a0: base + 180, a1: k + 180, val: Math.round(k - base) },
    { key: "pd", a0: k + 180, a1: base + 360, val: Math.round(base + 180 - k) },
  ].map((s) => ({ ...s, c }));
  const up = corners(Pa, 0, kat).map((s) => ({ ...s, val: s.key === "pg" || s.key === "ld" ? katN : 180 - katN }));
  const dn = corners(Pb, tilt, kat).map((s) => ({ ...s, val: s.key === "pg" || s.key === "ld" ? katN - tiltN : 180 - katN + tiltN }));
  const pick = para === "odpowiadajace" ? { u: "pg", d: "pg" } : para === "naprzemianlegle" ? { u: "ld", d: "pg" } : null;
  const colOf = (key: string) => (key === "pg" || key === "ld" ? K.a : K.b);
  const equal = tiltN === 0;
  const uVal = katN;
  const dVal = katN - tiltN;
  const draw = (s: (typeof up)[number], which: "u" | "d") => {
    const active = !pick || pick[which] === s.key;
    const mid = (s.a0 + s.a1) / 2;
    const lp = polar(s.c, r + (narrow ? 22 : 26), mid);
    const col = pick ? (equal ? P.accent : P.warn) : colOf(s.key);
    return (
      <g key={which + s.key} opacity={active ? 1 : 0.13} style={{ transition: "opacity .4s" }}>
        <path d={sectorPath(s.c, r, s.a0, s.a1)} fill={col} opacity={0.3} />
        <path d={arcPath(s.c, r, s.a0, s.a1)} fill="none" stroke={col} strokeWidth={2.5} />
        {(active || !pick) && (!narrow || pick || s.key === "pg" || s.key === "lg") && (
          <text x={lp.x} y={lp.y} textAnchor="middle" dy="0.35em" fontSize={fs} fontWeight={700} fill={col}>{`${s.val}°`}</text>
        )}
      </g>
    );
  };
  const title =
    para === "odpowiadajace"
      ? `kąty odpowiadające: ${uVal}° ${equal ? "=" : "≠"} ${dVal}°`
      : para === "naprzemianlegle"
        ? `kąty naprzemianległe: ${uVal}° ${equal ? "=" : "≠"} ${dVal}°`
        : equal
          ? `osiem kątów, tylko dwie miary: ${Math.min(katN, 180 - katN)}° i ${Math.max(katN, 180 - katN)}°`
          : "proste nie są równoległe – miary się rozjechały";
  const sub =
    para === "odpowiadajace"
      ? equal
        ? "ten sam narożnik na obu skrzyżowaniach"
        : "równe są tylko wtedy, gdy proste są równoległe"
      : para === "naprzemianlegle"
        ? equal
          ? "po przeciwnych stronach siecznej – jak w literze Z"
          : "równe są tylko wtedy, gdy proste są równoległe"
        : equal
          ? "obróć sieczną i sprawdź, czy tak jest zawsze"
          : "włącz z powrotem „proste równoległe”";
  // litera Z dla naprzemianległych: kawałek górnej prostej w lewo, sieczna, kawałek dolnej w prawo
  const zLen = Math.min(120, half * 0.5);
  return (
    <g fontFamily={FONT}>
      <SvgPart id="proste-rownolegle" anchor={[W / 2 - half + 26, yA - 22]}>
        <line x1={W / 2 - half} y1={yA} x2={W / 2 + half} y2={yA} stroke={P.line} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={W / 2 - bDir.x * half} y1={yB - bDir.y * half} x2={W / 2 + bDir.x * half} y2={yB + bDir.y * half} stroke={P.line} strokeWidth={3.5} strokeLinecap="round" />
        <text x={W / 2 + half - 4} y={yA - 12} textAnchor="end" fontSize={fs} fill={P.muted} fontStyle="italic">a</text>
        <text x={W / 2 + bDir.x * half - 4} y={yB + bDir.y * half - 12} textAnchor="end" fontSize={fs} fill={P.muted} fontStyle="italic">b</text>
      </SvgPart>
      <SvgPart id="para-katow" anchor={[Pa.x + r + 30, Pa.y - r - 14]}>
        {up.map((s) => draw(s, "u"))}
        {dn.map((s) => draw(s, "d"))}
      </SvgPart>
      {para === "naprzemianlegle" && (
        <path d={`M ${Pa.x - zLen} ${Pa.y} L ${Pa.x} ${Pa.y} L ${Pb.x} ${Pb.y} L ${Pb.x + bDir.x * zLen} ${Pb.y + bDir.y * zLen}`} fill="none" stroke={equal ? P.accent : P.warn} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} pointerEvents="none" />
      )}
      {/* kopia górnego skrzyżowania zjeżdża po siecznej na dolne: przy prostych równoległych pokrywa je dokładnie */}
      {zs > 0.01 && (
        <g transform={`translate(${(Pb.x - Pa.x) * zs} ${(Pb.y - Pa.y) * zs})`} pointerEvents="none">
          <line x1={W / 2 - half} y1={yA} x2={W / 2 + half} y2={yA} stroke={P.accent} strokeWidth={2.5} strokeDasharray="9 7" />
          {up.map((s) => (
            <path key={s.key} d={arcPath(s.c, r + 5, s.a0, s.a1)} fill="none" stroke={P.accent} strokeWidth={2.5} strokeDasharray="3 4" />
          ))}
        </g>
      )}
      <SvgPart id="sieczna" anchor={[M.x + 26, M.y]}>
        <line x1={bot.x} y1={bot.y} x2={top.x} y2={top.y} stroke={P.text} strokeWidth={3.5} strokeLinecap="round" />
        <text x={bot.x + 14} y={bot.y + 4} fontSize={fs} fill={P.muted} fontStyle="italic">c</text>
        <g {...drag}>
          <circle cx={top.x} cy={top.y} r={26} fill="transparent" />
          <circle cx={top.x} cy={top.y} r={11} fill={P.accent} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
        </g>
      </SvgPart>
      <text x={W / 2} y={372} textAnchor="middle" fontSize={narrow ? 19 : 23} fontWeight={700} fill={pick && !equal ? P.warn : P.text} fontFamily={FONT_DISPLAY}>
        {title}
      </text>
      <text x={W / 2} y={399} textAnchor="middle" fontSize={fs - (narrow ? 1 : 0)} fill={P.muted}>
        {sub}
      </text>
    </g>
  );
}
