// zespół: b78
/**
 * Pomiar ciśnienia tętniczego i miażdżyca (2D, SVG) – biologia kl. VII, lekcja „Ciśnienie krwi i zdrowe serce”.
 * Dwa widoki (`widok`):
 *
 *  "pomiar"  – ramię z mankietem ciśnieniomierza i tętnicą ramienną pod nim, wyświetlacz aparatu i wykres.
 *              Mankiet ściska tętnicę: gdy ciśnienie w mankiecie jest wyższe od skurczowego, tętnica jest zamknięta
 *              i krew nie płynie; między skurczowym a rozkurczowym krew przeciska się tylko w szczycie każdego
 *              skurczu serca (pulsowanie – to wyczuwa aparat albo słychać w stetoskopie); poniżej rozkurczowego
 *              tętnica jest otwarta cały czas i przepływ jest ciągły (cicho). Suwak `mankiet` ustawia ciśnienie
 *              w mankiecie ręcznie. Przycisk „Zmierz” (start / pauza / dalej / od nowa, ok. 14 s) robi to, co aparat
 *              automatyczny: pompuje mankiet do 180 mmHg i powoli wypuszcza powietrze do 50 mmHg; pierwsze
 *              pulsowanie wyznacza ciśnienie skurczowe, ostatnie – rozkurczowe. Wykres: ciśnienie krwi w tętnicy
 *              (fala, róż) i ciśnienie w mankiecie (opadająca prosta, limonka); kreski – wyczute uderzenia.
 *  "tetnica" – tętnica wieńcowa w przekroju podłużnym i mięsień sercowy, który zaopatruje; `etap` 0…3:
 *              0 zdrowa ściana, 1 złogi tłuszczu (cholesterolu) w ścianie, 2 blaszka miażdżycowa zwęża światło,
 *              3 blaszka pęka, zakrzep zamyka naczynie – fragment mięśnia sercowego bez tlenu obumiera (zawał).
 *
 * Wartości: ciśnienie skurczowe/rozkurczowe i tętno z parametrów (domyślnie 120/80 mmHg, 72 uderzenia na minutę).
 * Kształt fali tętna i tempo wypuszczania powietrza są umowne; zasada odczytu – zgodna z pomiarem.
 *
 * Elementy (id → YAML `parts`):
 *   pomiar:  "mankiet", "tetnica-ramienna", "aparat", "wykres", "skurczowe", "rozkurczowe";
 *   tetnica: "sciana", "zlogi", "blaszka", "zakrzep", "miesien-sercowy".
 * Wybranie elementu z drugiego widoku samo przełącza widok; złogi, blaszka i zakrzep – także etap, na którym już są.
 * Stan (`state` / `controls` / `params`):
 *   widok        ("pomiar") – "pomiar" | "tetnica",
 *   mankiet        (180)    – ciśnienie w mankiecie ustawiane ręcznie, 0…200 mmHg,
 *   skurczowe      (120), rozkurczowe (80) – ciśnienie krwi badanej osoby, mmHg,
 *   tetno           (72)    – uderzenia serca na minutę,
 *   wynik        (false)    – czy od razu pokazać odczyt i kreski skurczowego/rozkurczowego (bez pomiaru przyciskiem),
 *   etap             (0)    – widok „tetnica”, 0…3.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useSyncOnSelect } from "./bariery-ochronne-wspolne";
import { Guzik, Napis, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { B, clamp, lerp } from "./svg-wspolne";

const W = 600;
const H = 600;
const FT = 23; // zwykły napis: na telefonie ok. 13 px
const C_BLOOD = "#e8707a"; // krew utlenowana – jak w `transport-we-krwi`
const C_CUFF = B.accent;
const C_PULSE = B.sun;

const POMIAR_PARTS = new Set(["mankiet", "tetnica-ramienna", "aparat", "wykres", "skurczowe", "rozkurczowe"]);
const TETNICA_PARTS = new Set(["sciana", "zlogi", "blaszka", "zakrzep", "miesien-sercowy"]);

/* ───── model pomiaru ───── */
const P_TOP = 180; // do tylu mmHg aparat pompuje mankiet
const P_END = 50; // do tylu wypuszcza powietrze
const T_INF = 1.2; // s – pompowanie
const T_DEF = 12; // s – wypuszczanie powietrza (oś wykresu)
const T_ALL = T_INF + T_DEF + 0.4;

/** Ciśnienie w mankiecie w chwili t (0 … T_DEF) wypuszczania powietrza. */
const cuffAt = (t: number) => P_TOP - ((P_TOP - P_END) * clamp(t, 0, T_DEF)) / T_DEF;
/** Odwrotnie: chwila, w której ciśnienie w mankiecie ma wartość p. */
const timeOf = (p: number) => clamp(((P_TOP - p) / (P_TOP - P_END)) * T_DEF, 0, T_DEF);

/** Kształt jednego uderzenia: szybki wzrost do szczytu (1) i opadanie do 0 przed kolejnym skurczem. */
function beatShape(ph: number) {
  if (ph < 0.15) return Math.sin(((ph / 0.15) * Math.PI) / 2);
  const k = 3.2;
  return (Math.exp(-k * (ph - 0.15)) - Math.exp(-k * 0.85)) / (1 - Math.exp(-k * 0.85));
}

/* ───── wykres ───── */
const GX0 = 78;
const GX1 = 580;
const GY0 = 560; // dół wykresu
const GY1 = 392; // góra wykresu
const PMIN = 40;
const PMAX = 190;
const gx = (t: number) => GX0 + ((GX1 - GX0) * t) / T_DEF;
const gy = (p: number) => GY0 - ((GY0 - GY1) * (p - PMIN)) / (PMAX - PMIN);

type Stan = "zamknieta" | "pulsuje" | "otwarta";

function Pomiar({ sys, dia, hr, manual, pokazWynik }: { sys: number; dia: number; hr: number; manual: number; pokazWynik: boolean }) {
  const scene = useScene();
  const step = scene.step ?? -1;
  const play = usePlay(`${sys}|${dia}|${hr}|${manual}|${step}`, T_ALL, scene.motion !== 0);
  const running = play.faza !== "idle";

  // ciśnienie w mankiecie i chwila na osi wykresu
  let pc: number;
  let tCur: number;
  if (running) {
    if (play.t < T_INF) {
      pc = P_TOP * (play.t / T_INF);
      tCur = 0;
    } else {
      tCur = Math.min(T_DEF, play.t - T_INF);
      pc = cuffAt(tCur);
    }
  } else {
    pc = clamp(manual, 0, 200);
    tCur = timeOf(pc);
  }
  const period = 60 / Math.max(30, hr);
  const art = (t: number) => dia + (sys - dia) * beatShape(((t % period) + period) % period / period);

  const stan: Stan = pc >= sys ? "zamknieta" : pc > dia ? "pulsuje" : "otwarta";
  const deflating = running && play.t >= T_INF;
  const done = play.faza === "done";
  const showResult = done || pokazWynik;
  const selId = scene.active ?? scene.focus;
  const showSys = showResult || selId === "skurczowe";
  const showDia = showResult || selId === "rozkurczowe";

  // uderzenia wyczute podczas wypuszczania powietrza (szczyt każdego skurczu)
  const beats: { t: number; p: number }[] = [];
  for (let k = 0; k * period < T_DEF; k++) {
    const t = k * period + 0.15 * period;
    if (t > T_DEF) break;
    const p = cuffAt(t);
    if (p < sys && p > dia) beats.push({ t, p });
  }
  const visibleBeats = beats.filter((b) => (running ? b.t <= tCur : showResult));
  // czy właśnie teraz krew przeciska się pod mankietem (do błysku przy pulsowaniu w czasie pomiaru)
  const ph = running ? ((((play.t - T_INF) % period) + period) % period) / period : 0.1;
  const flashing = deflating && stan === "pulsuje" && ph < 0.3;

  // fala ciśnienia w tętnicy (pełna), linia mankietu do bieżącej chwili
  const wave: string[] = [];
  for (let t = 0; t <= T_DEF + 1e-6; t += 0.02) wave.push(`${gx(t).toFixed(1)},${gy(art(t)).toFixed(1)}`);
  const cuffEnd = running ? tCur : T_DEF;

  // ramię, mankiet, tętnica
  const AY = 196; // oś tętnicy
  const CX0 = 92;
  const CX1 = 222;
  const open = stan === "otwarta" ? 1 : stan === "pulsuje" ? (flashing ? 0.55 : 0.18) : 0.04;
  const stanTxt = stan === "zamknieta" ? "tętnica zamknięta – krew nie płynie" : stan === "pulsuje" ? "krew przeciska się przy każdym skurczu" : "tętnica otwarta – przepływ ciągły";
  const stanCol = stan === "pulsuje" ? C_PULSE : stan === "zamknieta" ? B.pink : B.muted;

  return (
    <>
      <Napis x={20} y={40} size={FT + 2} weight={700} color={B.text}>
        {`Mankiet: ${Math.round(pc)} mmHg`}
      </Napis>
      <Napis x={20} y={72} size={FT - 1} color={stanCol}>
        {stanTxt}
      </Napis>

      {/* ramię */}
      <rect x={14} y={142} width={326} height={108} rx={54} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" strokeWidth={2} />
      <Napis x={334} y={276} size={FT - 2} color={B.dim} anchor="end">
        łokieć →
      </Napis>

      <SvgPart id="tetnica-ramienna" anchor={[52, AY - 34]}>
        {/* przed mankietem – pełna */}
        <line x1={20} y1={AY} x2={CX0} y2={AY} stroke={C_BLOOD} strokeWidth={16} strokeLinecap="round" />
        {/* pod mankietem – ściśnięta */}
        <rect x={CX0} y={AY - 8 * open} width={CX1 - CX0} height={Math.max(2, 16 * open)} fill={C_BLOOD} />
        {/* za mankietem */}
        <line x1={CX1} y1={AY} x2={334} y2={AY} stroke={C_BLOOD} strokeOpacity={stan === "zamknieta" ? 0.35 : 1} strokeWidth={16} strokeLinecap="round" />
        {/* przepływ za mankietem */}
        {stan === "otwarta" && [0, 1, 2].map((i) => <path key={i} d={`M${244 + i * 30} ${AY - 5} l8 5 l-8 5`} fill="none" stroke="#3a1820" strokeWidth={2.4} strokeLinecap="round" />)}
        {stan === "pulsuje" && <path d={`M244 ${AY - 5} l8 5 l-8 5`} fill="none" stroke="#3a1820" strokeWidth={2.4} strokeLinecap="round" opacity={flashing || !running ? 1 : 0.35} />}
      </SvgPart>

      <SvgPart id="mankiet" anchor={[CX1 + 4, 126]}>
        <rect x={CX0} y={128} width={CX1 - CX0} height={136} rx={16} fill={C_CUFF} fillOpacity={0.1 + 0.12 * clamp(pc / 180, 0, 1)} stroke={C_CUFF} strokeWidth={2.5} />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={CX0 + 18 + i * 31} y1={136} x2={CX0 + 18 + i * 31} y2={256} stroke={C_CUFF} strokeOpacity={0.25} strokeWidth={2} />
        ))}
        {/* wężyk do aparatu */}
        <path d={`M${(CX0 + CX1) / 2} 128 C ${(CX0 + CX1) / 2} 96, 300 104, 368 120`} fill="none" stroke={C_CUFF} strokeOpacity={0.7} strokeWidth={4} />
      </SvgPart>

      {/* sygnał pulsowania */}
      {stan === "pulsuje" && (
        <g pointerEvents="none" opacity={!running || flashing ? 1 : 0.3}>
          <path d="M268 160 q8 -10 0 -20 M280 166 q14 -16 0 -32" fill="none" stroke={C_PULSE} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}

      {/* aparat */}
      <SvgPart id="aparat" anchor={[586, 108]}>
        <rect x={370} y={92} width={212} height={166} rx={18} fill="#17161f" stroke={B.line} strokeWidth={2} />
        <rect x={384} y={104} width={184} height={92} rx={10} fill="#1f2a22" stroke="rgba(200,242,87,0.25)" />
        {showResult ? (
          <g fontFamily="Inter Variable, Inter, system-ui, sans-serif" pointerEvents="none">
            <text x={398} y={136} fontSize={FT} fill={B.muted}>SYS</text>
            <text x={556} y={136} fontSize={FT + 6} fontWeight={700} fill={B.text} textAnchor="end">{sys}</text>
            <text x={398} y={164} fontSize={FT} fill={B.muted}>DIA</text>
            <text x={556} y={164} fontSize={FT + 6} fontWeight={700} fill={B.text} textAnchor="end">{dia}</text>
            <text x={398} y={190} fontSize={FT - 2} fill={B.muted}>tętno</text>
            <text x={556} y={190} fontSize={FT - 2} fill={B.text} textAnchor="end">{`${hr}/min`}</text>
          </g>
        ) : (
          <g fontFamily="Inter Variable, Inter, system-ui, sans-serif" pointerEvents="none">
            <text x={556} y={160} fontSize={46} fontWeight={700} fill={B.text} textAnchor="end">{Math.round(pc)}</text>
            <text x={398} y={186} fontSize={FT - 2} fill={B.muted}>mmHg</text>
          </g>
        )}
      </SvgPart>
      <Guzik x={384} y={202} w={184} h={46} fs={FT - 1} label={napisGuzika(play.faza, "Zmierz", "Zmierz jeszcze raz")} onClick={play.toggle} />

      {/* wykres */}
      <SvgPart id="wykres" anchor={[GX0 + 20, GY1 - 30]}>
        <rect x={GX0} y={GY1} width={GX1 - GX0} height={GY0 - GY1} fill="rgba(255,255,255,0.025)" stroke={B.line} />
        {[50, 100, 150].map((p) => (
          <g key={p}>
            <line x1={GX0} y1={gy(p)} x2={GX1} y2={gy(p)} stroke={B.line} strokeDasharray="3 6" />
            <Napis x={GX0 - 8} y={gy(p) + 8} size={FT - 3} anchor="end" color={B.dim}>
              {String(p)}
            </Napis>
          </g>
        ))}
        <Napis x={GX0} y={GY1 - 12} size={FT - 3} color={B.dim}>
          mmHg
        </Napis>
        <Napis x={GX1} y={GY0 + 30} size={FT - 3} anchor="end" color={B.dim}>
          czas wypuszczania powietrza →
        </Napis>
        <polyline points={wave.join(" ")} fill="none" stroke={C_BLOOD} strokeWidth={2.2} strokeOpacity={0.9} />
        <line x1={gx(0)} y1={gy(cuffAt(0))} x2={gx(cuffEnd)} y2={gy(cuffAt(cuffEnd))} stroke={C_CUFF} strokeWidth={3} />
        {visibleBeats.map((b, i) => (
          <line key={i} x1={gx(b.t)} y1={gy(b.p) - 12} x2={gx(b.t)} y2={gy(b.p) + 12} stroke={C_PULSE} strokeWidth={3} strokeLinecap="round" />
        ))}
        {/* bieżąca chwila */}
        <line x1={gx(tCur)} y1={GY1} x2={gx(tCur)} y2={GY0} stroke={B.text} strokeOpacity={0.35} strokeWidth={1.5} />
        <circle cx={gx(tCur)} cy={gy(pc)} r={6} fill={C_CUFF} />
      </SvgPart>

      <SvgPart id="skurczowe" anchor={[GX1 - 18, gy(sys) - 22]}>
        {showSys && (
          <>
            <line x1={GX0} y1={gy(sys)} x2={GX1} y2={gy(sys)} stroke={C_PULSE} strokeWidth={1.6} strokeDasharray="8 6" />
            <Napis x={GX0 + 8} y={gy(sys) - 10} size={FT - 3} color={C_PULSE}>
              {`skurczowe ${sys}`}
            </Napis>
          </>
        )}
      </SvgPart>
      <SvgPart id="rozkurczowe" anchor={[GX1 - 18, gy(dia) + 24]}>
        {showDia && (
          <>
            <line x1={GX0} y1={gy(dia)} x2={GX1} y2={gy(dia)} stroke={C_PULSE} strokeWidth={1.6} strokeDasharray="8 6" />
            <Napis x={GX0 + 8} y={gy(dia) + 26} size={FT - 3} color={C_PULSE}>
              {`rozkurczowe ${dia}`}
            </Napis>
          </>
        )}
      </SvgPart>

      {/* legenda */}
      <g pointerEvents="none">
        <line x1={20} y1={318} x2={46} y2={318} stroke={C_BLOOD} strokeWidth={3} />
        <Napis x={54} y={326} size={FT - 3}>
          ciśnienie krwi w tętnicy
        </Napis>
        <line x1={20} y1={350} x2={46} y2={350} stroke={C_CUFF} strokeWidth={3} />
        <Napis x={54} y={358} size={FT - 3}>
          ciśnienie w mankiecie
        </Napis>
        <line x1={330} y1={340} x2={330} y2={362} stroke={C_PULSE} strokeWidth={3} />
        <Napis x={342} y={358} size={FT - 3}>
          wyczute uderzenie
        </Napis>
      </g>
    </>
  );
}

/* ───────────────────────── widok „tetnica” ───────────────────────── */

const ETAPY = ["Zdrowa tętnica", "Złogi tłuszczu w ścianie", "Blaszka zwęża tętnicę", "Zakrzep zamyka tętnicę"];
const PRZEPLYW = ["przepływ krwi: pełny", "przepływ krwi: pełny", "przepływ krwi: wyraźnie mniejszy", "przepływ krwi: zatrzymany"];

function Tetnica({ etap }: { etap: number }) {
  const cy = 250;
  const R = 92; // promień zewnętrzny
  const wall = 24;
  const r = R - wall; // światło
  const x0 = 30;
  const x1 = 570;
  const bx = 300; // środek blaszki
  const plaque = etap >= 2 ? 52 : 0; // ile blaszka wchodzi w światło
  const tip = cy + r - plaque;
  // dolna krawędź światła z wybrzuszeniem blaszki
  const lumenBottom = `M${x0} ${cy + r} L${bx - 120} ${cy + r} C${bx - 60} ${cy + r}, ${bx - 50} ${tip}, ${bx} ${tip} C${bx + 50} ${tip}, ${bx + 60} ${cy + r}, ${bx + 120} ${cy + r} L${x1} ${cy + r}`;
  const flowL = etap === 3 ? 0.4 : 1;
  const flowR = etap === 3 ? 0 : etap === 2 ? 0.45 : 1;
  const dots = (xa: number, xb: number, dens: number, key: string) => {
    const out: ReactNode[] = [];
    const n = Math.round(10 * dens);
    for (let i = 0; i < n; i++) {
      const x = lerp(xa, xb, (i + 0.5) / n);
      const y = cy + Math.sin(i * 2.3) * (r - 24);
      out.push(<ellipse key={`${key}${i}`} cx={x} cy={y} rx={9} ry={6} fill={C_BLOOD} opacity={0.85} />);
    }
    return out;
  };

  return (
    <>
      <Napis x={20} y={40} size={FT + 2} weight={700} color={B.text}>
        {`${etap + 1}. ${ETAPY[etap]}`}
      </Napis>
      <Napis x={20} y={72} size={FT - 1} color={etap === 3 ? B.pink : etap === 2 ? C_PULSE : B.muted}>
        {PRZEPLYW[etap]}
      </Napis>

      <SvgPart id="sciana" anchor={[70, cy - R - 4]}>
        <rect x={x0} y={cy - R} width={x1 - x0} height={wall} fill="#c9858f" fillOpacity={0.55} />
        <rect x={x0} y={cy + r} width={x1 - x0} height={wall} fill="#c9858f" fillOpacity={0.55} />
        <line x1={x0} y1={cy - r} x2={x1} y2={cy - r} stroke="#f0c3ca" strokeWidth={2} />
        {etap < 2 && <line x1={x0} y1={cy + r} x2={x1} y2={cy + r} stroke="#f0c3ca" strokeWidth={2} />}
      </SvgPart>

      {/* światło tętnicy i krew */}
      <g pointerEvents="none">
        {etap >= 2 && <path d={lumenBottom} fill="none" stroke="#f0c3ca" strokeWidth={2} />}
        {dots(x0 + 20, bx - 70, flowL, "l")}
        {etap < 2 && dots(bx - 40, bx + 40, 0.4, "m")}
        {dots(bx + 70, x1 - 20, flowR, "r")}
        {[x0 + 30, bx + 150].map((x, i) => (i === 1 && etap === 3 ? null : <path key={i} d={`M${x} ${cy - 8} l14 8 l-14 8`} fill="none" stroke={B.text} strokeOpacity={0.6} strokeWidth={2.5} strokeLinecap="round" />))}
      </g>

      <SvgPart id="zlogi" anchor={[bx - 100, cy + r + wall + 26]}>
        {etap >= 1 &&
          [-70, -40, -10, 20, 50, 80].map((dx, i) => <ellipse key={i} cx={bx + dx} cy={cy + r + 9 - (etap >= 2 ? 6 : 0)} rx={13} ry={6} fill={B.sun} fillOpacity={0.85} />)}
      </SvgPart>

      <SvgPart id="blaszka" anchor={[bx + 36, tip - 24]}>
        {etap >= 2 && <path d={`M${bx - 120} ${cy + r} C${bx - 60} ${cy + r}, ${bx - 50} ${tip}, ${bx} ${tip} C${bx + 50} ${tip}, ${bx + 60} ${cy + r}, ${bx + 120} ${cy + r} Z`} fill={B.sun} fillOpacity={0.55} stroke={B.sun} strokeWidth={2} />}
      </SvgPart>

      <SvgPart id="zakrzep" anchor={[bx, cy - r + 30]}>
        {etap === 3 && <path d={`M${bx - 34} ${cy - r} C${bx - 50} ${cy - 10}, ${bx - 40} ${tip}, ${bx - 10} ${tip} L${bx + 26} ${tip} C${bx + 44} ${tip - 20}, ${bx + 46} ${cy - r + 10}, ${bx + 30} ${cy - r} Z`} fill="#7a2838" stroke="#b2485e" strokeWidth={2} />}
      </SvgPart>

      {/* mięsień sercowy zasilany przez tę tętnicę */}
      <SvgPart id="miesien-sercowy" anchor={[x1 - 40, 432]}>
        <rect x={x0} y={400} width={x1 - x0} height={70} rx={20} fill="#c9858f" fillOpacity={0.35} stroke="#c9858f" strokeOpacity={0.6} />
        {etap === 3 && <rect x={bx + 20} y={400} width={x1 - bx - 20} height={70} rx={20} fill="#6b6575" fillOpacity={0.85} />}
        <path d={`M${x0 + 40} ${cy + R} L${x0 + 40} 400 M${bx + 160} ${cy + R} L${bx + 160} 400`} stroke={C_BLOOD} strokeOpacity={etap === 3 ? 0.25 : 0.6} strokeWidth={6} />
        <Napis x={x0 + 18} y={500} size={FT - 2}>
          {etap === 3 ? "bez tlenu ta część mięśnia obumiera – zawał" : "mięsień sercowy dostaje tlen z tej tętnicy"}
        </Napis>
      </SvgPart>

      <Napis x={20} y={560} size={FT - 3} color={B.dim}>
        przekrój podłużny tętnicy wieńcowej (schemat)
      </Napis>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function PomiarCisnienia() {
  const scene = useScene();
  const widok = String(useSceneValue("widok", "pomiar"));
  const manual = Number(useSceneValue<number>("mankiet", 180));
  const sysIn = Number(useSceneValue<number>("skurczowe", 120));
  const diaIn = Number(useSceneValue<number>("rozkurczowe", 80));
  const hrIn = Number(useSceneValue<number>("tetno", 72));
  const wynik = !!useSceneValue("wynik", false);
  const etapIn = Number(useSceneValue<number>("etap", 0));

  const etapNow = clamp(Math.round(Number.isFinite(etapIn) ? etapIn : 0), 0, 3);
  // element z drugiego widoku przełącza widok; złogi, blaszka i zakrzep – także etap, na którym już są
  const potrzebnyEtap: Record<string, number> = { zlogi: 1, blaszka: 2, zakrzep: 3 };
  useSyncOnSelect((id) => {
    if (POMIAR_PARTS.has(id)) return { widok: "pomiar" };
    if (!TETNICA_PARTS.has(id)) return null;
    const e = potrzebnyEtap[id];
    return e !== undefined && etapNow < e ? { widok: "tetnica", etap: e } : { widok: "tetnica" };
  });
  const sel = scene.active ?? scene.focus;
  const tetnica = sel && TETNICA_PARTS.has(sel) ? true : sel && POMIAR_PARTS.has(sel) ? false : widok === "tetnica";

  const sys = clamp(Math.round(Number.isFinite(sysIn) ? sysIn : 120), 70, 175);
  const dia = clamp(Math.round(Number.isFinite(diaIn) ? diaIn : 80), 45, sys - 10);
  const hr = clamp(Math.round(Number.isFinite(hrIn) ? hrIn : 72), 40, 160);
  const etap = clamp(Math.round(Number.isFinite(etapIn) ? etapIn : 0), 0, 3);

  const opis = tetnica
    ? `Tętnica wieńcowa w przekroju. Etap ${etap + 1}: ${ETAPY[etap]}; ${PRZEPLYW[etap]}.`
    : `Pomiar ciśnienia tętniczego mankietem na ramieniu. Ciśnienie badanej osoby: ${sys}/${dia} mmHg, tętno ${hr} na minutę.`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {tetnica ? <Tetnica etap={etap} /> : <Pomiar sys={sys} dia={dia} hr={hr} manual={Number.isFinite(manual) ? manual : 180} pokazWynik={wynik} />}
    </SvgStage>
  );
}
