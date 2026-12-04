/**
 * Wiosenna wędrówka ropuch przez drogę (2D, SVG, widok z góry) – lekcja `czlowiek-a-roznorodnosc-kregowcow`
 * (zagrożenie: ruchliwa droga przecina trasę wędrówki na gody; ochrona: płotek naprowadzający i tunel pod jezdnią).
 *
 * U góry las (zimowisko), w środku dwupasmowa droga, na dole staw. Dziesięć ropuch szarych idzie wiosną do stawu.
 * Przełącznik `ochrona`:
 *   brak         – ropuchy idą prosto przez jezdnię; ropucha porusza się powoli, więc długo jest na pasie ruchu,
 *   plotek-tunel – niski płotek wzdłuż drogi zatrzymuje ropuchy; idą wzdłuż niego do najbliższego z dwóch tuneli
 *                  (przepustów) pod jezdnią i wychodzą po drugiej stronie.
 * Przycisk „Odtwórz” uruchamia wędrówkę (ok. 16 s, „Pauza” zatrzymuje), potem scena staje; `motion === 0` – od razu
 * stan końcowy. Liczniki pod rysunkiem liczy model: ropucha ginie, gdy na pasie ruchu znajdzie się pod samochodem
 * (deterministyczna symulacja, krok 0,02 s). Liczby i prędkości są umowne – pokazują kierunek, nie prawdziwe dane.
 *
 * Elementy (id → YAML `parts`): "zimowisko", "droga", "samochody", "plotek", "tunel", "staw", "ropuchy", "licznik".
 * Stan (`controls` / `state` / `params`):
 *   ochrona ("brak") – "brak" | "plotek-tunel",
 *   chwila  (0)      – sekunda wędrówki (0…16) pokazywana w spoczynku, np. 16 = koniec; „Odtwórz” zaczyna od 0.
 * Zespół: B6c.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B } from "./svg-wspolne";
import type { P2 } from "./blona-plynna-mozaika-i-plazmoliza-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { R, T } from "./ryba-przystosowania-wspolne";

const W = 600;
const H = 600;
const SEK = 16;
const DT = 0.02;
const V = 45; // prędkość ropuchy (j./s)
const Y_START = 148;
const Y_PLOT = 184;
const DROGA = { y0: 196, y1: 304 };
const PASY = [
  { y: 223, v: 170, odst: 450, off: 40 }, // w prawo
  { y: 277, v: -150, odst: 600, off: 210 }, // w lewo
];
const AUTO = { dl: 78, sz: 36 };
const TUNELE = [150, 450];
const Y_STAW = 436;
const Y_CEL = 422; // ropuchy w stawie – nad podpisem
const N = 10;

const ROPUCHA = "#a8935f";
const ROPUCHA_C = "#6d5d3a";
const PLOT = B.accent;

/** Start, cel i opóźnienie każdej ropuchy (rozłożone równo – bez losowania). */
const ROPUCHY = Array.from({ length: N }, (_, i) => {
  const x = 52 + i * 55 + ((i * 37) % 17);
  return { x, d: ((i * 7) % N) * 0.42, xk: 120 + i * 40 };
});

function trasa(i: number, chroniona: boolean): P2[] {
  const r = ROPUCHY[i]!;
  if (!chroniona) return [[r.x, Y_START], [r.x + (r.xk - r.x) * 0.25, DROGA.y0 - 4], [r.x + (r.xk - r.x) * 0.55, DROGA.y1 + 4], [r.xk, Y_CEL]];
  const t = r.x < 300 ? TUNELE[0]! : TUNELE[1]!;
  return [[r.x, Y_START], [r.x, Y_PLOT - 12], [t, Y_PLOT - 12], [t, DROGA.y0 - 2], [t, DROGA.y1 + 2], [t, DROGA.y1 + 30], [r.xk, Y_CEL]];
}

function dlugosc(p: P2[]) {
  let s = 0;
  for (let k = 1; k < p.length; k++) s += Math.hypot(p[k]![0] - p[k - 1]![0], p[k]![1] - p[k - 1]![1]);
  return s;
}

/** Punkt na łamanej w odległości `s` od początku (rzeczywista długość odcinków). */
function wOdl(p: P2[], s: number): { pt: P2; kat: number } {
  let rest = Math.max(0, s);
  for (let k = 1; k < p.length; k++) {
    const a = p[k - 1]!;
    const b = p[k]!;
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (rest <= l || k === p.length - 1) {
      const f = l > 0 ? Math.min(1, rest / l) : 1;
      return { pt: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], kat: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI };
    }
    rest -= l;
  }
  return { pt: p[p.length - 1]!, kat: 90 };
}

/** Środek samochodu `k` na pasie `pas` w chwili t. */
function autoX(pas: number, k: number, t: number) {
  const p = PASY[pas]!;
  const okres = p.odst * 3;
  const x = (((p.off + k * p.odst + p.v * t) % okres) + okres) % okres;
  return x - p.odst + 0; // od −odst do 2·odst – wjeżdża zza krawędzi
}

/** Symulacja: kiedy (i czy) każda ropucha ginie na jezdni. */
function symuluj(chroniona: boolean): (number | null)[] {
  return ROPUCHY.map((r, i) => {
    if (chroniona) return null; // w tunelu pod jezdnią samochody nie zagrażają
    const p = trasa(i, false);
    const L = dlugosc(p);
    for (let t = r.d; t <= SEK; t += DT) {
      const s = (t - r.d) * V;
      if (s >= L) return null;
      const { pt } = wOdl(p, s);
      for (let pas = 0; pas < PASY.length; pas++) {
        if (Math.abs(pt[1] - PASY[pas]!.y) > AUTO.sz / 2 + 4) continue;
        for (let k = 0; k < 3; k++) if (Math.abs(pt[0] - autoX(pas, k, t)) < AUTO.dl / 2 + 4) return t;
      }
    }
    return null;
  });
}

function Ropucha({ x, y, kat, zgin, hl }: { x: number; y: number; kat: number; zgin: boolean; hl: boolean }) {
  if (zgin)
    return (
      <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
        <ellipse rx={13} ry={9} fill="#6f6b78" />
        <path d="M-6,-6 l12,12 m0,-12 l-12,12" stroke="#e8707a" strokeWidth={2.6} strokeLinecap="round" />
      </g>
    );
  // widok z góry, głowa w kierunku ruchu (kąt 0 = w prawo): krępe ciało, zgięte tylne nogi, gruczoły za oczami
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${kat.toFixed(0)}) scale(1.3)`}>
      <path d="M-7,-8 L-1,-15 L-13,-15 M-7,8 L-1,15 L-13,15 M8,-8 L11,-13 M8,8 L11,13" fill="none" stroke={ROPUCHA_C} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-13,-15 l-5,-3 m5,3 l-6,1 m6,-1 l-4,4 M-13,15 l-5,3 m5,-3 l-6,-1 m6,1 l-4,-4" fill="none" stroke={ROPUCHA_C} strokeWidth={2} strokeLinecap="round" />
      <path d="M-13,0 C-13,-12 -2,-13 6,-11 C13,-9 16,-5 16,0 C16,5 13,9 6,11 C-2,13 -13,12 -13,0 Z" fill={ROPUCHA} stroke={hl ? R.hl : ROPUCHA_C} strokeWidth={hl ? 2.4 : 1.2} />
      <ellipse cx={5} cy={-6} rx={3.4} ry={2} fill={ROPUCHA_C} opacity={0.7} />
      <ellipse cx={5} cy={6} rx={3.4} ry={2} fill={ROPUCHA_C} opacity={0.7} />
      <circle cx={11} cy={-4.5} r={2.2} fill={R.oko} />
      <circle cx={11} cy={4.5} r={2.2} fill={R.oko} />
    </g>
  );
}

function Auto({ x, y, w }: { x: number; y: number; w: boolean }) {
  // w – jedzie w prawo
  const sz = w ? 1 : -1;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y}) scale(${sz} 1)`}>
      <rect x={-AUTO.dl / 2} y={-AUTO.sz / 2} width={AUTO.dl} height={AUTO.sz} rx={10} fill="#8a90a8" />
      <rect x={6} y={-AUTO.sz / 2 + 5} width={14} height={AUTO.sz - 10} rx={4} fill="#2b2d3a" />
      <rect x={-28} y={-AUTO.sz / 2 + 6} width={12} height={AUTO.sz - 12} rx={4} fill="#2b2d3a" />
    </g>
  );
}

export default function PlazPrzejscie() {
  const scene = useScene();
  const chroniona = useSceneValue<string>("ochrona", "brak") === "plotek-tunel";
  const play = usePlay(`${chroniona ? "p" : "b"}-${scene.step}`, SEK, scene.motion > 0);
  const chwila = Math.min(SEK, Math.max(0, Number(useSceneValue<number>("chwila", 0)) || 0));
  const t = play.faza === "idle" ? chwila : play.t; // w spoczynku – chwila z kroku (domyślnie początek wędrówki)
  const hl = (id: string) => scene.active === id || scene.focus === id;
  const smierc = useMemo(() => symuluj(chroniona), [chroniona]);
  const trasy = useMemo(() => ROPUCHY.map((_, i) => trasa(i, chroniona)), [chroniona]);

  let dotarly = 0;
  let zginely = 0;
  const ropuchy = ROPUCHY.map((r, i) => {
    const p = trasy[i]!;
    const L = dlugosc(p);
    const ts = smierc[i];
    const zgin = ts !== null && ts !== undefined && t >= ts;
    const tt = zgin ? ts! : t;
    const s = Math.max(0, (tt - r.d) * V);
    if (zgin) zginely++;
    else if (s >= L) dotarly++;
    const { pt, kat } = wOdl(p, s);
    // w tunelu ropuchy nie widać z góry
    const wTunelu = chroniona && pt[1] > DROGA.y0 + 2 && pt[1] < DROGA.y1 - 2;
    return { pt, kat: s <= 0 ? 90 : kat, zgin, wTunelu };
  });

  const opis = `Wędrówka ropuch do stawu, ${chroniona ? "płotek i tunel pod drogą" : "bez ochrony"}: dotarły ${dotarly} z ${N}, zginęły ${zginely}.`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {/* las – zimowisko */}
      <SvgPart id="zimowisko" anchor={[30, 30]}>
        <rect x={8} y={8} width={584} height={124} rx={14} fill="#2f6b55" fillOpacity={0.22} />
        {Array.from({ length: 13 }, (_, k) => (
          <circle key={k} cx={34 + k * 44 + ((k * 13) % 11)} cy={52 + ((k * 29) % 3) * 22} r={20 + ((k * 7) % 3) * 3} fill="#2f6b55" fillOpacity={0.75} />
        ))}
        <T x={22} y={40} size={24} color={B.text} weight={700}>
          las – zimowisko ropuch
        </T>
      </SvgPart>

      {/* droga */}
      <SvgPart id="droga" anchor={[30, DROGA.y0 + 54]}>
        <rect x={0} y={DROGA.y0} width={W} height={DROGA.y1 - DROGA.y0} fill="#3b3a44" stroke={hl("droga") ? R.hl : "none"} strokeWidth={3} />
        <line x1={0} x2={W} y1={(DROGA.y0 + DROGA.y1) / 2} y2={(DROGA.y0 + DROGA.y1) / 2} stroke="#d8d6e2" strokeOpacity={0.6} strokeWidth={3} strokeDasharray="22 18" />
      </SvgPart>

      {/* tunele pod jezdnią (przerywany zarys – są pod asfaltem) */}
      {chroniona && (
        <SvgPart id="tunel" anchor={[TUNELE[1]! + 44, DROGA.y1 + 24]}>
          {TUNELE.map((x) => (
            <g key={x}>
              <rect x={x - 17} y={DROGA.y0 - 6} width={34} height={DROGA.y1 - DROGA.y0 + 12} rx={6} fill="#1d1b2a" fillOpacity={0.55} stroke={hl("tunel") ? R.hl : "#d8d6e2"} strokeWidth={hl("tunel") ? 3 : 2} strokeDasharray="7 5" />
              <rect x={x - 19} y={DROGA.y1 + 2} width={38} height={14} rx={4} fill="#55526a" />
            </g>
          ))}
        </SvgPart>
      )}

      {/* samochody */}
      <SvgPart id="samochody" anchor={[W - 30, DROGA.y0 + 54]}>
        {PASY.map((p, pas) =>
          [0, 1, 2].map((k) => {
            const x = autoX(pas, k, t);
            return x > -60 && x < W + 60 ? <Auto key={`${pas}-${k}`} x={x} y={p.y} w={p.v > 0} /> : null;
          }),
        )}
      </SvgPart>

      {/* płotek naprowadzający */}
      {chroniona && (
        <SvgPart id="plotek" anchor={[300, Y_PLOT - 26]}>
          <path
            d={`M8,${Y_PLOT} L${TUNELE[0]! - 18},${Y_PLOT} M${TUNELE[0]! + 18},${Y_PLOT} L${TUNELE[1]! - 18},${Y_PLOT} M${TUNELE[1]! + 18},${Y_PLOT} L592,${Y_PLOT}`}
            stroke={PLOT}
            strokeWidth={hl("plotek") ? 6 : 4}
            strokeLinecap="round"
            fill="none"
          />
          {Array.from({ length: 28 }, (_, k) => {
            const x = 14 + k * 21;
            return Math.abs(x - TUNELE[0]!) < 22 || Math.abs(x - TUNELE[1]!) < 22 ? null : <line key={k} x1={x} x2={x} y1={Y_PLOT - 6} y2={Y_PLOT + 4} stroke={PLOT} strokeWidth={2} />;
          })}
        </SvgPart>
      )}

      {/* łąka i staw */}
      <SvgPart id="staw" anchor={[560, Y_STAW]}>
        <path d={`M40,${Y_STAW} C40,${Y_STAW - 38} 160,${Y_STAW - 46} 300,${Y_STAW - 44} C440,${Y_STAW - 46} 560,${Y_STAW - 38} 560,${Y_STAW} C560,${Y_STAW + 38} 440,${Y_STAW + 46} 300,${Y_STAW + 44} C160,${Y_STAW + 46} 40,${Y_STAW + 38} 40,${Y_STAW} Z`} fill={R.woda} fillOpacity={0.2} stroke={hl("staw") ? R.hl : R.woda} strokeWidth={hl("staw") ? 3 : 2} />
        <T x={300} y={Y_STAW + 34} size={22} color={R.woda} anchor="middle">
          staw – miejsce godów
        </T>
      </SvgPart>

      {/* ropuchy */}
      <SvgPart id="ropuchy" anchor={[30, Y_START - 34]}>
        {ropuchy.map((r, i) => (r.wTunelu ? null : <Ropucha key={i} x={r.pt[0]} y={r.pt[1]} kat={r.kat} zgin={r.zgin} hl={hl("ropuchy")} />))}
      </SvgPart>

      <Guzik x={W - 196} y={14} w={182} h={58} label={napisGuzika(play.faza, "Odtwórz", "Jeszcze raz")} onClick={play.toggle} />

      {/* liczniki */}
      <SvgPart id="licznik">
        <rect x={10} y={496} width={580} height={96} rx={14} fill={B.panel} stroke={B.line} />
        <T x={26} y={534} size={25}>
          dotarły do stawu:
        </T>
        <T x={580} y={534} size={25} weight={700} anchor="end">
          {`${dotarly} z ${N}`}
        </T>
        <T x={26} y={574} size={25}>
          zginęły na jezdni:
        </T>
        <T x={580} y={574} size={25} weight={700} anchor="end" color={zginely > 0 ? "#e8707a" : B.text}>
          {String(zginely)}
        </T>
      </SvgPart>
    </SvgStage>
  );
}
