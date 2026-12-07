/**
 * Wykres prędkości od czasu: nachylenie, pole ze znakiem i zawracanie (SVG, bez three.js). zespół: F1a – fizyka LO
 * kl. 1, zakres rozszerzony, lekcja „Kinematyka prostoliniowa: położenie, przemieszczenie, równania ruchu i wykresy”.
 *
 * U góry wózek na torze powietrznym (oś OX wzdłuż toru, w górę pochylenia), pod nim wykres składowej prędkości
 * v_x(t) rysowany na żywo. Pole między wykresem a osią czasu zamalowuje się razem z ruchem: nad osią (ruch zgodny
 * z osią OX) na zielono, pod osią (ruch przeciwny do osi) na fioletowo. Przy każdym kawałku – jego pole ze znakiem,
 * a pod wykresem: przemieszczenie Δx = suma pól ze znakiem i droga s = suma pól bez znaku. Przy wózku strzałka
 * prędkości (niebieska) i przyspieszenia (pomarańczowa): gdy mają przeciwne zwroty, wózek hamuje.
 * Ruch liczony z modelu: v_x(t) jest łamaną przez węzły `wezly`, x(t) = x₀ + całka v_x (wzory ruchu jednostajnie
 * zmiennego w każdym odcinku), więc położenie wózka zgadza się z polami na wykresie.
 *
 * Elementy (id → YAML `parts`): "wozek", "tor", "wykres", "nachylenie", "pole-plus", "pole-minus", "zawracanie",
 *   "bilans", "wektory".
 * Klucze stanu (`params` / `state` / `controls`):
 *   wezly ([[0, 6], [5, -4], [7, 0]]) – węzły łamanej v_x(t): [t w s, v_x w m/s], rosnące t (przykład 3 z lekcji),
 *   x0 (0)            – położenie początkowe, m,
 *   kat (10)          – pochylenie toru na rysunku, stopnie (0 = tor poziomy; tylko wygląd),
 *   pola (true)       – zamalowane pola z wartościami,
 *   przyspieszenie (true) – podpisy nachylenia odcinków: a_x = Δv_x / Δt,
 *   wektory (true)    – strzałki v i a przy wózku,
 *   do (0)            – zatrzymaj ruch w tej chwili, s (0 = do końca),
 *   tempo (1.4)       – ile sekund ruchu mija w sekundzie filmu.
 * Przycisk w scenie: „start” – ruch od początku, w trakcie „pauza”, po pauzie „dalej”. Przy ograniczeniu ruchu
 * scena od razu pokazuje stan końcowy.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt } from "./svg-wspolne";
import { Btn, Strzalka, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { Napisy, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";
import { useStage } from "./wozek-sily-wspolne";

const C_V = F.minus; // prędkość
const C_A = F.hot; // przyspieszenie
const C_PLUS = F.mint; // pole nad osią
const C_MINUS = F.violet; // pole pod osią

const deg = (r: number) => (r * 180) / Math.PI;
const n = (x: number, d = 1) => fmt(Math.abs(x) < 0.5 * 10 ** -d ? 0 : x, d).replace("-", "−");
const zn = (x: number, d = 1) => (x > 0.5 * 10 ** -d ? "+" : "") + n(x, d);

type Wezel = [number, number];

function wczytaj(raw: unknown): Wezel[] {
  const dom: Wezel[] = [
    [0, 6],
    [5, -4],
    [7, 0],
  ];
  if (!Array.isArray(raw)) return dom;
  const out: Wezel[] = [];
  for (const w of raw) {
    if (Array.isArray(w) && w.length >= 2) {
      const t = Number(w[0]);
      const v = Number(w[1]);
      if (Number.isFinite(t) && Number.isFinite(v) && (out.length === 0 || t > out[out.length - 1]![0])) out.push([t, v]);
    }
  }
  return out.length >= 2 ? out : dom;
}

interface Kawalek {
  t0: number;
  t1: number;
  v0: number;
  v1: number;
}

/** kawałki o stałym znaku v_x: węzły łamanej plus miejsca zerowe */
function kawalki(w: Wezel[]): Kawalek[] {
  const out: Kawalek[] = [];
  for (let i = 0; i + 1 < w.length; i++) {
    const [ta, va] = w[i]!;
    const [tb, vb] = w[i + 1]!;
    if (va * vb < 0) {
      const tz = ta + ((tb - ta) * va) / (va - vb);
      out.push({ t0: ta, t1: tz, v0: va, v1: 0 }, { t0: tz, t1: tb, v0: 0, v1: vb });
    } else out.push({ t0: ta, t1: tb, v0: va, v1: vb });
  }
  return out;
}

export default function KinematykaWykresPredkosci() {
  const scene = useScene();
  const { ref, W, H } = useStage(300, 320, 820);
  const motion = scene.motion > 0;

  const rawW = useSceneValue<unknown>("wezly", null);
  const x0 = Number(useSceneValue("x0", 0)) || 0;
  const kat = clamp(Number(useSceneValue("kat", 10)), 0, 25);
  const pola = !!useSceneValue("pola", true);
  const pokazA = !!useSceneValue("przyspieszenie", true);
  const wektory = !!useSceneValue("wektory", true);
  const doT = Math.max(0, Number(useSceneValue("do", 0)) || 0);
  const tempo = clamp(Number(useSceneValue("tempo", 1.4)) || 1.4, 0.2, 10);

  const wezly = wczytaj(rawW);
  const kw = kawalki(wezly);
  const tA = wezly[0]![0];
  const tB = wezly[wezly.length - 1]![0];
  const tEnd = doT > 0 ? Math.min(tB, tA + doT) : tB;
  const dur = Math.max(0.6, (tEnd - tA) / tempo);
  const run = useRun(`${JSON.stringify(wezly)}|${tEnd}|${scene.step}`, dur, motion);
  const btn = runLabel(run, dur, "start");
  const t = tA + Math.min(tEnd - tA, run.t * tempo);

  // ── model ──
  const vOf = (tt: number) => {
    for (const k of kw) if (tt <= k.t1 + 1e-9) return k.v0 + ((k.v1 - k.v0) * (tt - k.t0)) / (k.t1 - k.t0);
    return kw[kw.length - 1]!.v1;
  };
  const aOf = (tt: number) => {
    for (let i = 0; i + 1 < wezly.length; i++) {
      const [ta, va] = wezly[i]!;
      const [tb, vb] = wezly[i + 1]!;
      if (tt <= tb + 1e-9) return (vb - va) / (tb - ta);
    }
    return 0;
  };
  /** pole ze znakiem kawałka k od jego początku do chwili tt */
  const poleDo = (k: Kawalek, tt: number) => {
    const e = clamp(tt, k.t0, k.t1);
    const ve = k.v0 + ((k.v1 - k.v0) * (e - k.t0)) / (k.t1 - k.t0);
    return ((k.v0 + ve) / 2) * (e - k.t0);
  };
  const xOf = (tt: number) => x0 + kw.reduce((sum, k) => sum + (tt > k.t0 ? poleDo(k, tt) : 0), 0);
  const v = vOf(t);
  const a = aOf(Math.min(t + 1e-6, tB));
  const x = xOf(t);
  const polaTeraz = kw.filter((k) => t > k.t0 + 1e-9).map((k) => ({ k, p: poleDo(k, t) }));
  const dx = polaTeraz.reduce((s, q) => s + q.p, 0);
  const droga = polaTeraz.reduce((s, q) => s + Math.abs(q.p), 0);

  // zakres położeń (cały ruch, stała skala)
  let xLo = x0;
  let xHi = x0;
  for (let i = 0; i <= 200; i++) {
    const q = xOf(tA + ((tB - tA) * i) / 200);
    xLo = Math.min(xLo, q);
    xHi = Math.max(xHi, q);
  }
  xLo = Math.floor(xLo) - 1;
  xHi = Math.ceil(xHi) + 1;
  // zakres prędkości
  const vs = wezly.map((w) => w[1]);
  const vLo = Math.min(0, Math.floor(Math.min(...vs) / 2) * 2);
  const vHi = Math.max(0, Math.ceil(Math.max(...vs) / 2) * 2);

  // ── układ ──
  const wide = W >= 480;
  const fs = wide ? 14.5 : 13.5;
  // tor (u góry)
  // na telefonie tor jest krótszy (z prawej jest przycisk) i mniej pochylony, żeby wykres był wyższy
  const rad = ((wide ? kat : Math.min(kat, 6)) * Math.PI) / 180;
  const tx0 = wide ? 40 : 24;
  const tx1 = W - (wide ? 28 : 118);
  const ty0 = wide ? 186 : 118; // wysokość lewego (dolnego) końca toru
  const dl = (tx1 - tx0) / Math.cos(rad) / (xHi - xLo); // px na metr wzdłuż toru
  const T = (xx: number): Pt => ({ x: tx0 + (xx - xLo) * dl * Math.cos(rad), y: ty0 - (xx - xLo) * dl * Math.sin(rad) });
  const ux = Math.cos(rad);
  const uy = -Math.sin(rad);
  const nx = -Math.sin(rad); // normalna do toru skierowana w górę rysunku
  const ny = -Math.cos(rad);
  // wykres
  const gx0 = wide ? 52 : 40;
  const gx1 = W - (wide ? 20 : 12);
  const gy0 = ty0 + (wide ? 56 : 40);
  const gy1 = H - (wide ? 78 : 50);
  const px = (tt: number) => gx0 + ((tt - tA) / (tB - tA)) * (gx1 - gx0);
  const py = (vv: number) => gy1 - ((vv - vLo) / (vHi - vLo)) * (gy1 - gy0);
  const zero = py(0);

  // pola do chwili t
  const wielokat = (k: Kawalek, tt: number) => {
    const e = clamp(tt, k.t0, k.t1);
    const ve = k.v0 + ((k.v1 - k.v0) * (e - k.t0)) / (k.t1 - k.t0);
    return `M${px(k.t0)},${zero} L${px(k.t0)},${py(k.v0)} L${px(e)},${py(ve)} L${px(e)},${zero} Z`;
  };

  // linia v(t) do chwili t i cała (blado)
  const linia = (tt: number) => {
    const pts: string[] = [`M${px(wezly[0]![0])},${py(wezly[0]![1])}`];
    for (const [tw, vw] of wezly.slice(1)) {
      if (tw <= tt) pts.push(`L${px(tw)},${py(vw)}`);
      else {
        pts.push(`L${px(tt)},${py(vOf(tt))}`);
        break;
      }
    }
    return pts.join(" ");
  };
  const calaLinia = wezly.map(([tw, vw], i) => `${i ? "L" : "M"}${px(tw)},${py(vw)}`).join(" ");

  const ticksT: number[] = [];
  for (let tt = Math.ceil(tA); tt <= tB + 1e-9; tt += 1) ticksT.push(tt);
  const ticksV: number[] = [];
  for (let vv = vLo; vv <= vHi + 1e-9; vv += 2) ticksV.push(vv);

  // chwile zawracania (miejsca zerowe ze zmianą znaku)
  const zwroty = kw.filter((k, i) => i > 0 && k.v0 === 0 && kw[i - 1]!.v1 === 0 && Math.sign(kw[i - 1]!.v0) !== Math.sign(k.v1) && k.v1 !== 0).map((k) => k.t0);

  // wózek
  const C = T(x);
  const wozW = wide ? 34 : 26;
  const wozH = wide ? 14 : 11;
  const kv = wide ? 7 : 5; // px na 1 m/s
  const ka = wide ? 12 : 9; // px na 1 m/s²
  const nad = (d: number): Pt => ({ x: C.x + nx * d, y: C.y + ny * d });
  const vFrom = nad(wozH + 14);
  const aFrom = nad(wozH + 30);

  // napisy
  const sumaZnak = polaTeraz.map((q, i) => (i === 0 ? n(q.p, 1) : `${q.p < 0 ? "−" : "+"} ${n(Math.abs(q.p), 1)}`)).join(" ");
  const sumaBez = polaTeraz.map((q) => n(Math.abs(q.p), 1)).join(" + ");
  const bilans: Napis[] = wide
    ? [
        { t: `Δx = ${polaTeraz.length > 1 ? `${sumaZnak} = ` : ""}${zn(dx, 1)} m`, c: F.text, b: true },
        { t: `s = ${polaTeraz.length > 1 ? `${sumaBez} = ` : ""}${n(droga, 1)} m`, c: F.accent, b: true },
      ]
    : [{ t: `Δx = ${zn(dx, 1)} m,   s = ${n(droga, 1)} m`, b: true }];
  const stanTxt: Napis[] = wide
    ? [
        { t: `t = ${n(t - tA, 1)} s,  v_x = ${zn(v, 1)} m/s`, c: F.text, b: true },
        { t: `x = ${n(x, 1)} m,  a_x = ${zn(a, 1)} m/s²`, c: F.muted },
      ]
    : [
        { t: `t = ${n(t - tA, 1)} s`, c: F.text, b: true },
        { t: `v_x = ${zn(v, 1)} m/s`, c: F.text },
      ];
  const hamuje = v * a < -1e-6;
  const status = Math.abs(v) < 1e-6 ? (t > tA && t < tB ? "zawraca" : "stoi") : hamuje ? "hamuje" : Math.abs(a) < 1e-9 ? "jedzie równo" : "przyspiesza";

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wózek na torze i wykres prędkości od czasu z polami pod wykresem">
      {/* ── tor ── */}
      <SvgPart id="tor" anchor={[T(xHi - 0.8).x, T(xHi - 0.8).y + 26]}>
        <g fontFamily={FONT}>
          <line x1={T(xLo).x} y1={T(xLo).y + 4} x2={T(xHi).x} y2={T(xHi).y + 4} stroke={F.metal} strokeWidth={4} strokeLinecap="round" opacity={0.75} />
          {Array.from({ length: Math.round(xHi - xLo) + 1 }, (_, i) => xLo + i).map((xx) => {
            const p = T(xx);
            const etyk = wide || xx % 2 === 0;
            return (
              <g key={xx}>
                <line x1={p.x} y1={p.y + 6} x2={p.x - nx * 7} y2={p.y + 6 - ny * 7} stroke={F.muted} strokeWidth={1} />
                {etyk && (
                  <text x={p.x - nx * 18} y={p.y + 8 - ny * 18} textAnchor="middle" fontSize={13} fill={xx === x0 ? F.text : F.muted} fontWeight={xx === x0 ? 700 : 400}>
                    {n(xx, 0)}
                  </text>
                )}
              </g>
            );
          })}
          {/* zwrot osi OX: w górę toru */}
          <Strzalka from={{ x: T(xHi - 2.4).x - nx * 42, y: T(xHi - 2.4).y - ny * 42 }} to={{ x: T(xHi - 0.4).x - nx * 42, y: T(xHi - 0.4).y - ny * 42 }} color={F.text} width={1.8} />
          <text x={T(xHi - 2.4).x - nx * 42 - 6} y={T(xHi - 2.4).y - ny * 42 + 5} textAnchor="end" fontSize={13} fontWeight={600} fill={F.text}>
            x [m]
          </text>
          {/* start */}
          <circle cx={T(x0).x} cy={T(x0).y} r={4} fill={F.text} />
        </g>
      </SvgPart>

      {/* ── wózek ── */}
      <SvgPart id="wozek" anchor={[C.x + nx * (wozH + 48), C.y + ny * (wozH + 48)]}>
        <g transform={`translate(${C.x.toFixed(1)} ${C.y.toFixed(1)}) rotate(${(-deg(rad)).toFixed(2)})`}>
          <rect x={-wozW / 2} y={-wozH} width={wozW} height={wozH} rx={3} fill={F.accent} />
          <rect x={-wozW / 2 + 4} y={-wozH + 3} width={wozW - 8} height={3} rx={1.5} fill={F.ink} opacity={0.35} />
        </g>
      </SvgPart>
      {wektory && (
        <SvgPart id="wektory">
          {Math.abs(v) * kv >= 5 && (
            <g>
              <Strzalka from={vFrom} to={{ x: vFrom.x + ux * v * kv, y: vFrom.y + uy * v * kv }} color={C_V} width={3.2} />
              <text x={vFrom.x + ux * v * kv + (v > 0 ? 8 : -8)} y={vFrom.y + uy * v * kv + 5} textAnchor={v > 0 ? "start" : "end"} fontSize={14} fontWeight={700} fill={C_V} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
                v
              </text>
            </g>
          )}
          {Math.abs(a) * ka >= 5 && t < tB - 1e-6 && (
            <g>
              <Strzalka from={aFrom} to={{ x: aFrom.x + ux * a * ka, y: aFrom.y + uy * a * ka }} color={C_A} width={3.2} />
              <text x={aFrom.x + ux * a * ka + (a > 0 ? 8 : -8)} y={aFrom.y + uy * a * ka + 5} textAnchor={a > 0 ? "start" : "end"} fontSize={14} fontWeight={700} fill={C_A} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
                a
              </text>
            </g>
          )}
        </SvgPart>
      )}

      {/* ── stan ruchu (lewy górny róg) ── */}
      <g pointerEvents="none">
        <Napisy x={wide ? 16 : 10} y={wide ? 26 : 22} lines={stanTxt} size={fs} gap={wide ? 22 : 19} />
        <text x={wide ? 16 : 10} y={(wide ? 26 : 22) + 2 * (wide ? 22 : 19)} fontSize={fs} fontWeight={700} fill={hamuje ? C_A : F.mint} fontFamily={FONT}>
          {`wózek ${status}`}
        </text>
      </g>

      {/* ── wykres v_x(t) ── */}
      <SvgPart id="wykres" anchor={[gx0 + 16, gy0 - 8]}>
        <g fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {ticksV.map((vv) => (
            <g key={`v${vv}`}>
              <line x1={gx0} x2={gx1} y1={py(vv)} y2={py(vv)} stroke={F.line} />
              <text x={gx0 - 6} y={py(vv) + 4.5} textAnchor="end" fontSize={13} fill={F.muted}>
                {n(vv, 0)}
              </text>
            </g>
          ))}
          {ticksT.map((tt) => (
            <g key={`t${tt}`}>
              <line x1={px(tt)} x2={px(tt)} y1={gy0} y2={gy1} stroke={F.line} />
              {(wide || tt % 2 === 0) && tt !== ticksT[ticksT.length - 1] && (
                <text x={px(tt)} y={gy1 + 17} textAnchor="middle" fontSize={13} fill={F.muted}>
                  {tt}
                </text>
              )}
            </g>
          ))}
          <line x1={gx0} x2={gx1 + 4} y1={zero} y2={zero} stroke={F.muted} strokeWidth={1.5} />
          <line x1={gx0} x2={gx0} y1={gy0 - 6} y2={gy1} stroke={F.muted} strokeWidth={1.5} />
          {/* na telefonie podpis osi z prawej – z lewej nad wykresem są liczby podziałki toru */}
          <Napisy x={wide ? gx0 - 30 : gx1} y={gy0 - 10} lines={[{ t: "v_x [m/s]", b: true }]} size={13.5} anchor={wide ? "start" : "end"} />
          <text x={gx1 + 4} y={gy1 + 17} textAnchor="end" fontSize={13.5} fontWeight={600} fill={F.text}>
            {`${ticksT[ticksT.length - 1]} t [s]`}
          </text>
          <path d={calaLinia} fill="none" stroke={C_V} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.45} />
        </g>
      </SvgPart>

      {pola && (
        <>
          <SvgPart id="pole-plus">
            {polaTeraz.filter((q) => q.k.v0 + q.k.v1 > 0).map((q, i) => (
              <path key={i} d={wielokat(q.k, t)} fill={C_PLUS} fillOpacity={0.28} stroke={C_PLUS} strokeOpacity={0.6} />
            ))}
          </SvgPart>
          <SvgPart id="pole-minus">
            {polaTeraz.filter((q) => q.k.v0 + q.k.v1 < 0).map((q, i) => (
              <path key={i} d={wielokat(q.k, t)} fill={C_MINUS} fillOpacity={0.3} stroke={C_MINUS} strokeOpacity={0.6} />
            ))}
          </SvgPart>
          <g pointerEvents="none" fontFamily={FONT}>
            {polaTeraz.map((q, i) => {
              if (Math.abs(q.p) < 0.05) return null;
              const e = clamp(t, q.k.t0, q.k.t1);
              const ve = q.k.v0 + ((q.k.v1 - q.k.v0) * (e - q.k.t0)) / (q.k.t1 - q.k.t0);
              // środek ciężkości trapezu o pionowych bokach h1 (w t0) i h2 (w e)
              const h1 = Math.abs(q.k.v0);
              const h2 = Math.abs(ve);
              const sh = Math.max(1e-6, h1 + h2);
              const cxp = px(q.k.t0 + ((e - q.k.t0) * (h1 + 2 * h2)) / (3 * sh));
              const hc = (h1 * h1 + h1 * h2 + h2 * h2) / (3 * sh);
              const cyp = py(q.p > 0 ? hc : -hc);
              return (
                <text key={i} x={cxp} y={cyp + 5} textAnchor="middle" fontSize={wide ? 14 : 13} fontWeight={700} fill={q.p > 0 ? C_PLUS : C_MINUS} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
                  {wide ? `${zn(q.p, 1)} m` : zn(q.p, 1)}
                </text>
              );
            })}
          </g>
        </>
      )}

      {/* linia v_x(t) przebyta do chwili t */}
      <path d={linia(t)} fill="none" stroke={C_V} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" pointerEvents="none" />
      <circle cx={px(t)} cy={py(v)} r={5} fill={F.accent} stroke={F.ink} strokeWidth={1.5} pointerEvents="none" />

      {/* nachylenia odcinków */}
      {pokazA && (
        <SvgPart id="nachylenie">
          {wezly.slice(1).map(([tb, vb], i) => {
            const [ta, va] = wezly[i]!;
            const aa = (vb - va) / (tb - ta);
            const tm = (ta + tb) / 2;
            const vm = (va + vb) / 2;
            const ddx = px(tb) - px(ta);
            const ddy = py(vb) - py(va);
            const dd = Math.hypot(ddx, ddy) || 1;
            // normalna w górę rysunku; pod osią (pole nad linią) – w dół
            let nxs = ddy / dd;
            let nys = -ddx / dd;
            if (nys > 0) {
              nxs = -nxs;
              nys = -nys;
            }
            const strona = vm >= 0 ? 1 : -1;
            const off = wide ? 24 : 19;
            const napis = `a = ${zn(aa, 1)} m/s²`;
            const fz = wide ? 14 : 13;
            const tw = napis.length * fz * 0.56 + 10;
            const lx = clamp(px(tm) + nxs * off * strona, gx0 + tw / 2 + 2, gx1 - tw / 2 - 2);
            const ly = py(vm) + nys * off * strona;
            return (
              <g key={i} opacity={t >= tb - 1e-6 || !motion ? 1 : 0.4}>
                <rect x={lx - tw / 2} y={ly - 11} width={tw} height={21} rx={10.5} fill={F.ink} fillOpacity={0.88} stroke={C_A} strokeOpacity={0.5} />
                <text x={lx} y={ly + 4.5} textAnchor="middle" fontSize={fz} fontWeight={700} fill={C_A} fontFamily={FONT}>
                  {napis}
                </text>
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* chwile zawracania */}
      <SvgPart id="zawracanie" anchor={zwroty.length ? [px(zwroty[0]!) + 14, zero + 30] : [gx0, zero]}>
        {zwroty.map((tz) =>
          t >= tz - 1e-6 ? (
            <g key={tz} fontFamily={FONT}>
              <circle cx={px(tz)} cy={zero} r={5} fill={F.ink} stroke={F.text} strokeWidth={2} />
              <text x={px(tz) + 6} y={zero + (vLo < 0 ? -10 : 18)} fontSize={13} fontWeight={700} fill={F.text} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
                {`zawraca: t = ${n(tz - tA, 1)} s`}
              </text>
            </g>
          ) : null,
        )}
      </SvgPart>

      {/* ── bilans pól ── */}
      <SvgPart id="bilans" anchor={[W - 30, H - (wide ? 44 : 20)]}>
        <Napisy x={wide ? 16 : 10} y={wide ? H - 40 : H - 12} lines={bilans} size={fs} gap={22} />
      </SvgPart>

      <Btn x={W - (wide ? 132 : 116)} y={6} w={wide ? 120 : 108} label={btn.label} icon={btn.icon} on={run.toggle} />
    </SvgStage>
  );
}
