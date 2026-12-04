/**
 * Równowaga termiczna: dwa stykające się ciała wyrównują temperatury (SVG, bez three.js).
 * zespół: F7 – fizyka kl. VII SP, lekcje „Temperatura, równowaga termiczna oraz skale Celsjusza i Kelvina”,
 * „Przewodnictwo cieplne i izolacja” (wybór `przegroda`) i „Powtórka: zjawiska cieplne”.
 *
 * Co widać: dwa jednakowe klocki (ta sama substancja, ta sama masa) dociśnięte do siebie. Kółka to cząsteczki –
 * im wyższa temperatura klocka, tym mocniej drgają i tym cieplejszą mają barwę. Strzałka na styku pokazuje, w którą
 * stronę płynie ciepło (zawsze od cieplejszego do chłodniejszego) i jak szybko – jej grubość rośnie z różnicą
 * temperatur. Gdy temperatury się zrównają, zostają dwie cienkie, jednakowe strzałki w obie strony: cząsteczki nadal
 * wymieniają energię, ale tyle samo w każdą stronę (wypadkowy przepływ = 0). Pod spodem wykres obu temperatur od czasu.
 *
 * Model: klocki są jednakowe, więc temperatura końcowa to średnia temperatur początkowych; różnica temperatur
 * maleje wykładniczo: T(t) = T_k + (T_0 − T_k)·e^(−t/22 s) – najszybciej na początku, gdy różnica jest największa.
 * Otoczenie pomijamy (klocki wymieniają ciepło tylko ze sobą). Czas i tempo umowne, drgania narysowane z przesadą.
 *
 * `przegroda` – warstwa między klockami (lekcja „Przewodnictwo cieplne i izolacja”):
 *   "brak" (domyślnie) – klocki się stykają,
 *   "izolator" – styropian (pęcherzyki z uwięzionym powietrzem): przepływ ciepła 6 razy wolniejszy (stała czasowa 132 s),
 *   "proznia"  – szczelina bez cząsteczek, jak między ściankami termosu: przewodnictwa nie ma, temperatury stoją
 *                (promieniowanie cieplne pomijamy).
 *
 * Elementy (id → YAML `parts`): "cialo-a", "cialo-b", "przeplyw", "przegroda", "wykres".
 * Stan (`params` / `state` / `controls`): tA, tB (temperatury początkowe, 0…100 °C; domyślnie 60 i 20),
 *   czas (0…120 s), odtwarzaj (scena sama przesuwa czas do końca), przegroda,
 *   zagadka (bool, domyślnie false) – przed startem (czas = 0) chowa strzałkę i podpis kierunku przepływu ciepła.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp } from "./svg-wspolne";
import { Napis, useFollow } from "./cisnienie-wspolne";
import { ArrowLine, fm, useAnimTime, useBurst } from "./krzywa-grzania-wspolne";
import { kolorT, useOdtwarzanie, usePlansza } from "./konwekcja-prady-wspolne";

const T_MAX = 120;
const TAU = 22;
const KOLS = 5;
const RZEDY = 4;
/** barwa temperatury: skala rozciągnięta na 10…80 °C, żeby różnice w typowym zakresie były wyraźne */
const barwa = (T: number) => kolorT(clamp((T - 10) / 70, 0, 1));

export default function RownowagaTermiczna() {
  const scene = useScene();
  const { ref, W, H, fs, fsS } = usePlansza(430, 640);
  const tA0 = clamp(Number(useSceneValue("tA", 60)), 0, 100);
  const tB0 = clamp(Number(useSceneValue("tB", 20)), 0, 100);
  const czasIn = clamp(Number(useSceneValue("czas", 0)) || 0, 0, T_MAX);
  const przIn = String(useSceneValue("przegroda", "brak"));
  const prz = przIn === "izolator" || przIn === "proznia" ? przIn : "brak";
  const zagadka = !!useSceneValue("zagadka", false);
  const ruch = scene.motion > 0;
  const gra = useOdtwarzanie("czas", czasIn, { min: 0, max: T_MAX, inc: 2, ms: 80 });
  const { v: czas } = useFollow(czasIn, 12, ruch);
  const burst = useBurst(`${czasIn}|${tA0}|${tB0}|${prz}|${scene.step}`, 3, ruch);
  const t = useAnimTime((gra || burst) && ruch);

  /* ── model ── */
  const tK = (tA0 + tB0) / 2;
  const wolniej = prz === "izolator" ? 6 : 1; // ile razy wolniej płynie ciepło przez warstwę
  const zanik = (c: number) => (prz === "proznia" ? 1 : Math.exp(-c / (TAU * wolniej)));
  const TA = (c: number) => tK + (tA0 - tK) * zanik(c);
  const TB = (c: number) => tK + (tB0 - tK) * zanik(c);
  const a = TA(czas);
  const b = TB(czas);
  const roznica = a - b;
  const rowno = Math.abs(roznica) < 0.5;
  const status = rowno
    ? "równowaga termiczna"
    : prz === "proznia"
      ? "próżnia: brak przewodnictwa"
      : `ciepło płynie z ${roznica > 0 ? "A do B" : "B do A"}${prz === "izolator" ? " – powoli" : ""}`;
  const ukryj = zagadka && czasIn === 0;

  const drg = useMemo(() => {
    const rnd = seeded(17);
    return Array.from({ length: 2 * KOLS * RZEDY }, () => ({ ph: rnd() * Math.PI * 2, ph2: rnd() * Math.PI * 2, w: 0.8 + rnd() * 0.5 }));
  }, []);

  /* ── geometria ── */
  const szp = prz === "brak" ? 0 : 28; // szerokość warstwy między klockami
  const bw = Math.min(170, (W - 40 - szp) / 2);
  const bh = 112;
  const yK = 52;
  const xs = W / 2;
  const klocek = (lewy: boolean, T: number, id: string, nazwa: string) => {
    const x = lewy ? xs - szp / 2 - bw : xs + szp / 2;
    const dx = (bw - 24) / KOLS;
    const dy = (bh - 22) / RZEDY;
    const amp = 0.8 + 5.2 * (T / 100);
    const kol = barwa(T);
    return (
      <SvgPart id={id} anchor={[lewy ? x + 18 : x + bw - 18, yK - 18]}>
        <Napis x={x + bw / 2} y={yK - 14} s={`${nazwa}: ${fm(T, 0)} °C`} fs={fs + 2} c={kol} w={700} a="middle" />
        <rect x={x} y={yK} width={bw} height={bh} rx={10} fill={kol} fillOpacity={0.13} stroke={F.metal} strokeOpacity={0.7} strokeWidth={2} />
        <g pointerEvents="none">
          {Array.from({ length: KOLS * RZEDY }, (_, k) => {
            const i = k % KOLS;
            const j = Math.floor(k / KOLS);
            const d = drg[k + (lewy ? 0 : KOLS * RZEDY)]!;
            const om = (5 + 7 * (T / 100)) * d.w;
            return <circle key={k} cx={x + 12 + dx * (i + 0.5) + amp * Math.sin(om * t + d.ph)} cy={yK + 11 + dy * (j + 0.5) + amp * Math.cos(om * 1.13 * t + d.ph2)} r={Math.min(8, dx * 0.3)} fill={kol} fillOpacity={0.92} stroke={F.ink} strokeWidth={1.5} />;
          })}
        </g>
      </SvgPart>
    );
  };

  /* ── wykres ── */
  const gx0 = 52;
  const gx1 = W - 22;
  const gy0 = 238;
  const gy1 = H - 38;
  const X = (c: number) => gx0 + (c / T_MAX) * (gx1 - gx0);
  const Y = (T: number) => gy1 - (T / 100) * (gy1 - gy0);
  const krzywa = (f: (c: number) => number) => {
    let d = "";
    const n = Math.max(1, Math.ceil(czas / 2));
    for (let k = 0; k <= n; k++) {
      const c = (czas * k) / n;
      d += `${k ? "L" : "M"}${X(c).toFixed(1)},${Y(f(c)).toFixed(1)} `;
    }
    return d;
  };
  const yS = yK + bh / 2;
  const zLewej = X(czas) > gx1 - 34;
  const gr = Math.abs(roznica);
  const kier = roznica > 0 ? 1 : -1;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dwa stykające się ciała: A ${fm(a, 0)} °C, B ${fm(b, 0)} °C. ${status}`}>
      <g fontFamily={FONT}>
        {klocek(true, a, "cialo-a", "A")}
        {klocek(false, b, "cialo-b", "B")}

        {prz !== "brak" && (
          <SvgPart id="przegroda" anchor={[xs, yK + bh - 14]}>
            <Napis x={xs} y={yK - 14} s={prz === "izolator" ? "styropian" : "próżnia"} fs={fsS} c={F.muted} a="middle" />
            <rect x={xs - szp / 2} y={yK + 2} width={szp} height={bh - 4} fill={prz === "izolator" ? F.text : F.ink} fillOpacity={prz === "izolator" ? 0.1 : 0.5} stroke={F.line} />
            {prz === "izolator" &&
              Array.from({ length: 10 }, (_, k) => <circle key={k} cx={xs + (k % 2 ? 6 : -6)} cy={yK + 12 + k * ((bh - 24) / 9)} r={5} fill="none" stroke={F.text} strokeOpacity={0.4} strokeWidth={1.2} pointerEvents="none" />)}
          </SvgPart>
        )}

        <SvgPart id="przeplyw" anchor={[xs, yK + bh + 4]}>
          {ukryj ? null : rowno ? (
            <g>
              <ArrowLine x1={xs - 26} y1={yS - 9} x2={xs + 26} y2={yS - 9} w={3} color={F.text} opacity={0.9} />
              <ArrowLine x1={xs + 26} y1={yS + 9} x2={xs - 26} y2={yS + 9} w={3} color={F.text} opacity={0.9} />
            </g>
          ) : prz === "proznia" ? null : (
            <g>
              <ArrowLine x1={xs - kier * 46} y1={yS} x2={xs + kier * 46} y2={yS} w={3 + (gr * 0.28) / wolniej + 4} color={F.ink} opacity={0.9} />
              <ArrowLine x1={xs - kier * 44} y1={yS} x2={xs + kier * 43} y2={yS} w={3 + (gr * 0.28) / wolniej} color={F.hot} />
            </g>
          )}
          {!ukryj && <Napis x={xs} y={yK + bh + 30} s={status} fs={fs} c={rowno ? F.accent : F.text} w={700} a="middle" />}
        </SvgPart>

        <SvgPart id="wykres" anchor={[gx1 - 14, gy0 + 8]}>
          <rect x={gx0} y={gy0 - 8} width={gx1 - gx0} height={gy1 - gy0 + 8} fill={F.ink} fillOpacity={0} />
          <g pointerEvents="none">
            <Napis x={gx0 - 34} y={gy0 - 16} s="temperatura [°C]" fs={fsS} c={F.muted} />
            {[0, 50, 100].map((v) => (
              <g key={v}>
                <line x1={gx0} y1={Y(v)} x2={gx1} y2={Y(v)} stroke={F.text} strokeOpacity={0.08} />
                <Napis x={gx0 - 8} y={Y(v) + 5} s={`${v}`} fs={fsS} c={F.muted} a="end" />
              </g>
            ))}
            <line x1={gx0} y1={gy0 - 8} x2={gx0} y2={gy1} stroke={F.line} strokeWidth={2} />
            <line x1={gx0} y1={gy1} x2={gx1 + 4} y2={gy1} stroke={F.line} strokeWidth={2} />
            {[0, 30, 60, 90, 120].map((v) => (
              <g key={v}>
                <line x1={X(v)} y1={gy1} x2={X(v)} y2={gy1 + 5} stroke={F.line} strokeWidth={1.5} />
                <Napis x={v === 120 ? gx1 + 8 : X(v)} y={gy1 + 5 + fsS} s={v === 120 ? "120 s" : `${v}`} fs={fsS} c={F.muted} a={v === 120 ? "end" : "middle"} />
              </g>
            ))}
            <path d={krzywa(TA)} fill="none" stroke={F.text} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
            <path d={krzywa(TB)} fill="none" stroke={F.text} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 7" />
            <line x1={X(czas)} y1={gy0 - 4} x2={X(czas)} y2={gy1} stroke={F.text} strokeOpacity={0.25} strokeDasharray="4 4" />
            <circle cx={X(czas)} cy={Y(a)} r={7} fill={barwa(a)} stroke={F.ink} strokeWidth={2} />
            <circle cx={X(czas)} cy={Y(b)} r={7} fill={barwa(b)} stroke={F.ink} strokeWidth={2} />
            <Napis x={X(czas) + (zLewej ? -12 : 12)} y={Y(a) + (a >= b ? -8 : 20)} s="A" fs={fs} w={700} a={zLewej ? "end" : "start"} halo />
            <Napis x={X(czas) + (zLewej ? -12 : 12)} y={Y(b) + (a >= b ? 20 : -8)} s="B" fs={fs} w={700} a={zLewej ? "end" : "start"} halo />
          </g>
        </SvgPart>
      </g>
    </SvgStage>
  );
}
