/**
 * Zmiennocieplne i stałocieplne (2D, SVG) – jaszczurka zwinka i sikorka bogatka z lekcji
 * `kregowce-zmienno-i-stalocieplne` przy tej samej temperaturze otoczenia (suwak) – oba zwierzęta ważą ok. 15–20 g.
 *
 * U góry: jaszczurka na kamieniu i sikorka na gałęzi, przy każdej termometr z temperaturą ciała i opis zachowania.
 * U dołu wykres (przełącznik `wykres`):
 *   „temperatura” – temperatura ciała w zależności od temperatury otoczenia (sikorka: pozioma linia, jaszczurka:
 *                   rośnie razem z otoczeniem; na słońcu – wyżej, bo się wygrzewa),
 *   „energia”     – zużycie energii na dobę (jednostki umowne) – „rachunek za ogrzewanie”.
 * Uczeń może też kliknąć na wykres, żeby ustawić temperaturę otoczenia.
 *
 * Model (uproszczony, liczby umowne – kierunki i proporcje jak w lekcji):
 *   jaszczurka: temperatura ciała = temperatura otoczenia; na słońcu wygrzewa się o maks. 18 °C, ale nie powyżej 34 °C;
 *               poniżej 2 °C zimuje w kryjówce pod ziemią (ok. 2 °C, nie zamarza).
 *               Aktywność: < 10 °C ciała – odrętwienie, 10–20 °C – ospała, ≥ 20 °C – aktywna.
 *               Energia: 2,5^((T_ciała − 30)/10) – przy 30 °C ciała = 1 j. (każde 10 °C chłodniej – 2,5 raza mniej).
 *   sikorka:    temperatura ciała stała – 41 °C (lekcja: ptaki i ssaki ok. 36–42 °C).
 *               Energia: 6 j. w cieple (≥ 25 °C – ok. 6 razy więcej niż jaszczurka przy tej samej temperaturze ciała),
 *               poniżej 25 °C rośnie o 6 % na każdy stopień chłodu (przy −10 °C: 18,6 j., ok. 3 razy więcej niż w cieple).
 *
 * Elementy (id → YAML `parts`): "jaszczurka", "sikorka", "slonce", "wykres".
 * Stan (`controls` / `state` / `params`):
 *   otoczenie (4)            – temperatura otoczenia w °C, −10…35,
 *   slonce    (false)        – świeci słońce (jaszczurka może się wygrzewać),
 *   wykres    ("temperatura") – "temperatura" | "energia",
 *   ukryj     (false)        – zakrywa temperatury ciała, zużycie energii i linie wykresu (powtórka: „przypomnij → sprawdź”);
 *                              przycisk w scenie „Pokaż” odsłania.
 */
import { useState, type MouseEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";
import { RYSUNKI } from "./klucz-zwierzat-wspolne";

const JASZ = B.cyan;
const SIK = "#ee9a78";
const TA_MIN = -10;
const TA_MAX = 35;

const TB_SIKORKI = 41;
const kryjowka = (ta: number) => ta < 2;
const tbJaszczurki = (ta: number, slonce: boolean) => (kryjowka(ta) ? 2 : slonce ? ta + clamp(34 - ta, 0, 18) : ta);
const eJaszczurki = (tb: number) => Math.pow(2.5, (tb - 30) / 10);
const eSikorki = (ta: number) => 6 * (1 + 0.06 * Math.max(0, 25 - ta));

const pl = (v: number, d = 0) => v.toFixed(d).replace(".", ",").replace("-", "−");
/** dwie cyfry znaczące */
const okolo = (v: number) => {
  if (v < 10) return pl(Math.round(v));
  const p = Math.pow(10, Math.floor(Math.log10(v)) - 1);
  return pl(Math.round(v / p) * p);
};
const ePl = (v: number) => (v >= 1 ? pl(v, 1) : pl(v, 2));

function T({ x, y, children, size = 22, color = B.text, weight = 400, anchor = "start" }: { x: number; y: number; children: string; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/** Termometr: słupek od −10 do 45 °C. */
function Termometr({ x, t, kolor, ukryj, ruch }: { x: number; t: number; kolor: string; ukryj: boolean; ruch: boolean }) {
  const top = 70;
  const bot = 222;
  const f = ukryj ? 0 : clamp((t + 10) / 55, 0, 1);
  return (
    <g pointerEvents="none">
      <rect x={x - 7} y={top} width={14} height={bot - top + 6} rx={7} fill="rgba(255,255,255,0.05)" stroke={B.line} strokeWidth={2} />
      <rect
        x={x - 4}
        y={top + 3}
        width={8}
        height={bot - top}
        rx={4}
        fill={kolor}
        style={{ transform: `scaleY(${f})`, transformOrigin: `${x}px ${bot + 3}px`, transformBox: "view-box", transition: ruch ? "transform 0.6s ease" : undefined }}
      />
      <circle cx={x} cy={bot + 14} r={12} fill={ukryj ? "rgba(255,255,255,0.08)" : kolor} stroke={B.line} strokeWidth={2} />
      {/* podziałka 0 i 40 °C */}
      {[0, 40].map((v) => {
        const y = bot + 3 - ((v + 10) / 55) * (bot - top);
        return <line key={v} x1={x + 9} x2={x + 16} y1={y} y2={y} stroke={B.dim} strokeWidth={2} />;
      })}
    </g>
  );
}

function Sikorka({ cx, cy, napuszona }: { cx: number; cy: number; napuszona: number }) {
  const s = 1 + 0.18 * napuszona;
  return (
    <g pointerEvents="none">
      {/* ogon, nogi */}
      <path d={`M${cx + 30},${cy + 4} L${cx + 74},${cy + 26} L${cx + 70},${cy + 34} L${cx + 28},${cy + 16} Z`} fill="#6f7a86" />
      <path d={`M${cx - 6},${cy + 30} l-2,18 M${cx + 8},${cy + 30} l2,18`} stroke="#b9b6cc" strokeWidth={3} strokeLinecap="round" />
      {/* ciało – w zimnie napuszone pióra (grubsza warstwa powietrza) */}
      <ellipse cx={cx} cy={cy + 6} rx={38 * s} ry={28 * s} fill="#c9b85e" fillOpacity={0.85} stroke={napuszona > 0.5 ? "#e6dba0" : "none"} strokeWidth={2} strokeDasharray={napuszona > 0.5 ? "3 4" : undefined} />
      <path d={`M${cx - 4},${cy - 6} Q${cx + 24},${cy - 12} ${cx + 40},${cy + 10} Q${cx + 16},${cy + 22} ${cx - 2},${cy + 12} Z`} fill="#6b8a8a" />
      <line x1={cx - 22} y1={cy + 2} x2={cx - 22} y2={cy + 30 * s} stroke="#2a2733" strokeWidth={5} strokeLinecap="round" />
      {/* głowa z czarną czapeczką i białym policzkiem */}
      <circle cx={cx - 34} cy={cy - 20} r={20} fill="#2a2733" />
      <ellipse cx={cx - 36} cy={cy - 15} rx={11} ry={8} fill="#ece8dc" />
      <circle cx={cx - 42} cy={cy - 25} r={2.6} fill="#ece8dc" />
      <path d={`M${cx - 54},${cy - 22} l-10,3 l10,3 Z`} fill="#2a2733" stroke="#b9b6cc" strokeWidth={1} />
    </g>
  );
}

function Slonce({ on }: { on: boolean }) {
  if (on)
    return (
      <g pointerEvents="none">
        <circle cx={300} cy={42} r={15} fill={B.sun} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={300 + Math.cos(a) * 21} y1={42 + Math.sin(a) * 21} x2={300 + Math.cos(a) * 29} y2={42 + Math.sin(a) * 29} stroke={B.sun} strokeWidth={3} strokeLinecap="round" />;
        })}
      </g>
    );
  return (
    <path
      d="M276,52 Q272,38 286,36 Q290,24 304,28 Q316,22 322,36 Q334,38 330,52 Z"
      fill="rgba(255,255,255,0.12)"
      stroke={B.dim}
      strokeWidth={2}
      pointerEvents="none"
    />
  );
}

export default function ZmiennoStalocieplne() {
  const scene = useScene();
  const ta = clamp(Number(useSceneValue("otoczenie", 4)) || 0, TA_MIN, TA_MAX);
  const slonce = !!useSceneValue("slonce", false);
  const wykres = useSceneValue<string>("wykres", "temperatura") === "energia" ? "energia" : "temperatura";
  const ukryjYaml = !!useSceneValue("ukryj", false);
  const ruch = scene.motion > 0;

  // „Pokaż” w powtórce – odsłania do zmiany kroku
  const [odkryte, setOdkryte] = useState<{ klucz: string; on: boolean }>({ klucz: "", on: false });
  const klucz = `${scene.step}|${ukryjYaml}`;
  const ukryj = ukryjYaml && !(odkryte.klucz === klucz && odkryte.on);

  const tbJ = tbJaszczurki(ta, slonce);
  const eJ = eJaszczurki(tbJ);
  const eS = eSikorki(ta);
  const wKryjowce = kryjowka(ta);
  const stanJ = wKryjowce ? "zimuje pod ziemią" : tbJ < 10 ? "odrętwiała" : tbJ < 20 ? "ospała, powolna" : "aktywna – poluje";
  const stanS = ta < 0 ? "je prawie bez przerwy" : ta < 15 ? "napuszona, aktywna" : "aktywna";

  // wykres
  const X0 = 82;
  const X1 = 566;
  const Y0 = 330;
  const Y1 = 540;
  const sx = (t: number) => X0 + ((t - TA_MIN) / (TA_MAX - TA_MIN)) * (X1 - X0);
  const yMin = wykres === "temperatura" ? -10 : 0;
  const yMax = wykres === "temperatura" ? 45 : 20;
  const sy = (v: number) => Y1 - ((clamp(v, yMin, yMax) - yMin) / (yMax - yMin)) * (Y1 - Y0);
  const probki = Array.from({ length: (TA_MAX - TA_MIN) * 2 + 1 }, (_, i) => TA_MIN + i / 2);
  const sciezka = (f: (t: number) => number) => "M" + probki.map((t) => `${sx(t).toFixed(1)},${sy(f(t)).toFixed(1)}`).join(" L");
  const fS = wykres === "temperatura" ? () => TB_SIKORKI : eSikorki;
  const fJ = (s: boolean) => (wykres === "temperatura" ? (t: number) => tbJaszczurki(t, s) : (t: number) => eJaszczurki(tbJaszczurki(t, s)));
  const vS = wykres === "temperatura" ? TB_SIKORKI : eS;
  const vJ = wykres === "temperatura" ? tbJ : eJ;
  const ticksY = wykres === "temperatura" ? [0, 20, 40] : [0, 10, 20];

  const klik = (e: MouseEvent<SVGRectElement>) => {
    e.stopPropagation();
    const svg = e.currentTarget.ownerSVGElement;
    const m = svg?.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const v = Math.round(clamp(TA_MIN + ((p.x - X0) / (X1 - X0)) * (TA_MAX - TA_MIN), TA_MIN, TA_MAX));
    if (v !== ta) scene.setValue("otoczenie", v);
  };

  const opis = ukryj
    ? `Otoczenie ${pl(ta)} °C${slonce ? ", słońce" : ""}. Temperatury ciała zakryte.`
    : `Otoczenie ${pl(ta)} °C${slonce ? ", słońce" : ""}. Jaszczurka: ciało ${pl(tbJ)} °C, ${stanJ}, energia ${ePl(eJ)} j. Sikorka: ciało ${TB_SIKORKI} °C, ${stanS}, energia ${ePl(eS)} j.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {/* otoczenie */}
      <T x={16} y={34} size={24} weight={700}>
        {`Otoczenie: ${pl(ta)} °C`}
      </T>
      <SvgPart id="slonce" anchor={[352, 30]}>
        <rect x={262} y={8} width={76} height={68} fill="transparent" />
        <Slonce on={slonce} />
      </SvgPart>
      {ukryjYaml && (
        <g
          role="button"
          tabIndex={0}
          aria-label={ukryj ? "Pokaż" : "Zakryj"}
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            setOdkryte({ klucz, on: ukryj });
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOdkryte({ klucz, on: ukryj });
            }
          }}
        >
          <rect x={470} y={8} width={120} height={46} rx={23} fill={B.accent} fillOpacity={0.12} stroke={B.accent} strokeWidth={2} />
          <text x={530} y={39} textAnchor="middle" fontSize={22} fontWeight={700} fill={B.accent} fontFamily={FONT} pointerEvents="none">
            {ukryj ? "Pokaż" : "Zakryj"}
          </text>
        </g>
      )}

      {/* jaszczurka */}
      <SvgPart id="jaszczurka" anchor={[276, 132]}>
        <rect x={0} y={60} width={296} height={220} fill="transparent" />
        <Termometr x={30} t={tbJ} kolor={JASZ} ukryj={ukryj} ruch={ruch} />
        {wKryjowce ? (
          <g pointerEvents="none">
            <rect x={56} y={150} width={236} height={98} rx={10} fill="#5a4a36" fillOpacity={0.45} />
            <line x1={56} y1={150} x2={292} y2={150} stroke="#e8eef5" strokeWidth={4} strokeDasharray="10 6" opacity={0.7} />
            <ellipse cx={176} cy={208} rx={72} ry={28} fill="#2b2419" fillOpacity={0.7} />
            <g transform="translate(114 186) scale(0.42)" opacity={0.75}>
              <RYSUNKI.jaszczurka hl={new Set()} k={2} />
            </g>
          </g>
        ) : (
          <g pointerEvents="none">
            <ellipse cx={176} cy={214} rx={104} ry={26} fill="#6d6a78" fillOpacity={0.7} />
            <g transform="translate(100 150) scale(0.5)" opacity={tbJ < 10 ? 0.7 : 1}>
              <RYSUNKI.jaszczurka hl={new Set()} k={1.8} />
            </g>
            {tbJ >= 20 && (
              <path d="M88,170 l-14,-4 M90,182 l-16,0 M88,194 l-14,4" stroke={JASZ} strokeWidth={2.5} strokeLinecap="round" />
            )}
          </g>
        )}
        <T x={56} y={88} size={22} color={JASZ} weight={700}>
          {ukryj ? "ciało: ? °C" : `ciało: ${pl(tbJ)} °C`}
        </T>
        <T x={56} y={116} size={22} color={B.muted}>
          jaszczurka zwinka
        </T>
        <T x={56} y={272} size={22} color={B.text}>
          {ukryj ? "?" : stanJ}
        </T>
      </SvgPart>

      {/* sikorka */}
      <SvgPart id="sikorka" anchor={[574, 124]}>
        <rect x={304} y={60} width={296} height={220} fill="transparent" />
        <Termometr x={330} t={TB_SIKORKI} kolor={SIK} ukryj={ukryj} ruch={ruch} />
        <path d="M372,226 Q470,214 592,222" fill="none" stroke="#7a6248" strokeWidth={8} strokeLinecap="round" pointerEvents="none" />
        <Sikorka cx={480} cy={176} napuszona={clamp((15 - ta) / 15, 0, 1)} />
        <T x={356} y={88} size={22} color={SIK} weight={700}>
          {ukryj ? "ciało: ? °C" : `ciało: ${TB_SIKORKI} °C`}
        </T>
        <T x={356} y={116} size={22} color={B.muted}>
          sikorka bogatka
        </T>
        <T x={356} y={272} size={22} color={B.text}>
          {ukryj ? "?" : stanS}
        </T>
      </SvgPart>

      {/* wykres */}
      <SvgPart id="wykres" anchor={[574, 318]}>
        <rect x={4} y={290} width={592} height={306} rx={16} fill={B.panel} stroke={B.line} />
        <T x={20} y={318} size={22} color={B.muted}>
          {wykres === "temperatura" ? "temperatura ciała [°C]" : "energia na dobę [j. umowne]"}
        </T>
        {/* legenda: linia ciągła – bieżący wariant, przerywana – jaszczurka w drugim wariancie */}
        <g pointerEvents="none">
          <line x1={20} x2={44} y1={583} y2={583} stroke={SIK} strokeWidth={4} />
          <T x={50} y={590} size={21} color={SIK} weight={700}>
            sikorka
          </T>
          <line x1={144} x2={168} y1={583} y2={583} stroke={JASZ} strokeWidth={4} />
          <T x={174} y={590} size={21} color={JASZ} weight={700}>
            jaszczurka
          </T>
        </g>
        {ticksY.map((v) => (
          <g key={v} pointerEvents="none">
            <line x1={X0} x2={X1} y1={sy(v)} y2={sy(v)} stroke={B.line} strokeWidth={1.5} />
            <T x={X0 - 8} y={sy(v) + 7} size={21} color={B.dim} anchor="end">
              {pl(v)}
            </T>
          </g>
        ))}
        {[-10, 0, 10, 20, 30].map((v) => (
          <T key={v} x={sx(v)} y={Y1 + 26} size={21} color={B.dim} anchor="middle">
            {pl(v)}
          </T>
        ))}
        <T x={X1} y={590} size={21} color={B.muted} anchor="end">
          temp. otoczenia [°C]
        </T>
        {!ukryj && (
          <g pointerEvents="none">
            {/* jaszczurka w drugim wariancie (słońce / cień) – blado */}
            <path d={sciezka(fJ(!slonce))} fill="none" stroke={JASZ} strokeWidth={2} strokeDasharray="6 6" opacity={0.45} />
            <path d={sciezka(fJ(slonce))} fill="none" stroke={JASZ} strokeWidth={4} strokeLinejoin="round" />
            <path d={sciezka(fS)} fill="none" stroke={SIK} strokeWidth={4} strokeLinejoin="round" />
            {wykres === "temperatura" && (
              <T x={slonce ? sx(24) : sx(12)} y={slonce ? sy(24) + 26 : sy(30) - 14} size={21} color={JASZ} anchor={slonce ? "middle" : "end"}>
                {slonce ? "jaszczurka w cieniu" : "jaszczurka na słońcu"}
              </T>
            )}
          </g>
        )}
        {/* bieżąca temperatura otoczenia */}
        <line x1={sx(ta)} x2={sx(ta)} y1={Y0 - 4} y2={Y1} stroke={B.accent} strokeWidth={2.5} strokeDasharray="5 5" pointerEvents="none" />
        {!ukryj && (
          <g pointerEvents="none">
            <circle cx={sx(ta)} cy={sy(vS)} r={7} fill={SIK} stroke="#1b1a24" strokeWidth={2} />
            <circle cx={sx(ta)} cy={sy(vJ)} r={7} fill={JASZ} stroke="#1b1a24" strokeWidth={2} />
            {wykres === "energia" && (
              <>
                <T x={sx(ta) + (ta > 20 ? -12 : 12)} y={sy(vS) - 12} size={21} color={SIK} anchor={ta > 20 ? "end" : "start"}>
                  {`${ePl(eS)} j.`}
                </T>
                <T x={sx(ta) + (ta > 20 ? -12 : 12)} y={sy(vJ) - 12} size={21} color={JASZ} anchor={ta > 20 ? "end" : "start"}>
                  {`${ePl(eJ)} j.`}
                </T>
                <T x={X1} y={Y0 + 18} size={21} color={B.text} anchor="end">
                  {`sikorka zużywa ok. ${okolo(eS / eJ)} razy więcej`}
                </T>
              </>
            )}
          </g>
        )}
        {ukryj && (
          <T x={(X0 + X1) / 2} y={(Y0 + Y1) / 2 + 8} size={24} color={B.muted} anchor="middle">
            ?
          </T>
        )}
        <rect x={X0 - 10} y={Y0 - 10} width={X1 - X0 + 20} height={Y1 - Y0 + 20} fill="transparent" style={{ cursor: "pointer" }} onClick={klik} />
      </SvgPart>
    </SvgStage>
  );
}
