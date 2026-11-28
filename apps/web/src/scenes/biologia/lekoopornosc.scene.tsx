/**
 * Lekooporność bakterii (2D, SVG): kropla z zakażonego gardła i wykres liczby bakterii dzień po dniu.
 * Większość bakterii jest wrażliwa na antybiotyk (stonowany błękit), nieliczne – od początku, przypadkiem –
 * są bardziej oporne (bursztyn): lek zabija je znacznie wolniej. Antybiotyk (fiolet) działa tylko wtedy,
 * gdy pacjent go przyjmuje. Przerwana kuracja zostawia przy życiu właśnie oporne bakterie – one odbudowują
 * populację (nawrót choroby). Pełna kuracja trwa wystarczająco długo, żeby zginęły i one.
 *
 * Elementy (id → YAML `parts`): wrazliwe, oporne, antybiotyk, wykres, objawy.
 * Stan (`state` / `controls`):
 *   dzien       (0)    – dzień od rozpoczęcia leczenia, 0…10,
 *   kuracja     (7)    – przez ile dni pacjent bierze antybiotyk (0 = wcale),
 *   odtwarzaj (false)  – scena sama przesuwa czas.
 * Model: wzrost logistyczny, stałe usuwanie przez układ odpornościowy, zabijanie proporcjonalne do stężenia
 * leku (dla opornych ok. 3 razy słabsze). Przy tych liczbach oporne giną dopiero po ok. 6 dniach leczenia –
 * krótsza kuracja kończy się nawrotem. Liczby i tempo są umowne; kształt przebiegu – zgodny z wiedzą.
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useSceneValue } from "../kit";
import { B, FONT, clamp, useAutoplay, useStageAspect } from "./svg-wspolne";

const DAYS = 10;
const DT = 0.005;
const SAMPLE = 0.05;
/** pałeczek przy pełnej populacji */
const RODS = 220;
const MOLECULES = 64;
const SYMPTOMS = 0.3;
/** poniżej tego poziomu ostatnie bakterie usuwa układ odpornościowy */
const GONE = 2e-4;

const C_SENS = "#7fb4d6";
const C_RES = B.sun;
const C_DRUG = B.violet;

interface Series {
  t: number[];
  s: number[];
  o: number[];
  c: number[];
}

/** Przebieg zakażenia przy kuracji trwającej `course` dni (całkowanie krokiem DT, zapis co SAMPLE). */
function simulate(course: number): Series {
  const r = 2.0; // tempo podziałów (na dobę, umowne)
  const immune = 0.25; // usuwanie przez układ odpornościowy
  const killS = 8;
  const killO = 2.7;
  let s = 0.97;
  let o = 0.03;
  let c = 0;
  const out: Series = { t: [], s: [], o: [], c: [] };
  const steps = Math.round(DAYS / DT);
  const every = Math.round(SAMPLE / DT);
  for (let i = 0; i <= steps; i++) {
    const t = i * DT;
    if (i % every === 0) {
      out.t.push(t);
      out.s.push(s);
      out.o.push(o);
      out.c.push(c);
    }
    // stężenie leku: rośnie przez pierwszą dobę, utrzymuje się, po odstawieniu spada w ciągu doby
    const target = t < course ? 1 : 0;
    c += ((target - c) / (target > c ? 0.5 : 0.35)) * DT;
    const crowd = 1 - (s + o);
    s += s * (r * crowd - immune - killS * c) * DT;
    o += o * (r * crowd - immune - killO * c) * DT;
    if (s < GONE) s = 0;
    if (o < GONE) o = 0;
  }
  return out;
}

function at(series: number[], t: number) {
  const f = clamp(t / SAMPLE, 0, series.length - 1);
  const i = Math.floor(f);
  const k = f - i;
  return (series[i] ?? 0) * (1 - k) + (series[Math.min(i + 1, series.length - 1)] ?? 0) * k;
}

/** ile pałeczek narysować: proporcjonalnie, ale żywa bakteria to zawsze co najmniej jedna pałeczka */
const rodsFor = (v: number) => (v <= 0 ? 0 : Math.max(1, Math.round(v * RODS)));

interface Rod {
  x: number;
  y: number;
  a: number;
  l: number;
  ph: number;
}

function scatter(seed: number, n: number): Rod[] {
  const rnd = seeded(seed);
  return Array.from({ length: n }, () => {
    const rr = Math.sqrt(rnd()) * 0.92;
    const th = rnd() * Math.PI * 2;
    return { x: Math.cos(th) * rr, y: Math.sin(th) * rr, a: rnd() * 180, l: 0.85 + rnd() * 0.35, ph: rnd() * Math.PI * 2 };
  });
}

export default function Lekoopornosc() {
  const uid = useId().replace(/:/g, "");
  const day = clamp(Number(useSceneValue<number>("dzien", 0)), 0, DAYS);
  const course = clamp(Math.round(Number(useSceneValue<number>("kuracja", 7))), 0, DAYS);
  useAutoplay("odtwarzaj", "dzien", day, { min: 0, max: DAYS, inc: 0.1, ms: 90 });
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;

  const sim = useMemo(() => simulate(course), [course]);
  const sensPool = useMemo(() => scatter(11, RODS), []);
  const resPool = useMemo(() => scatter(12, RODS), []);
  const drugPool = useMemo(() => scatter(13, MOLECULES), []);

  const s = at(sim.s, day);
  const o = at(sim.o, day);
  const c = at(sim.c, day);
  const nS = rodsFor(s);
  const nO = rodsFor(o);
  // pałeczki, które zginęły w ostatnich ~0,6 doby – szare, puste
  const deadS = Math.max(0, rodsFor(at(sim.s, day - 0.6)) - nS);
  const deadO = Math.max(0, rodsFor(at(sim.o, day - 0.6)) - nO);
  const nDrug = Math.round(c * MOLECULES);

  const L = wide
    ? { vb: "0 0 960 540", cx: 250, cy: 270, R: 230, gx: 548, gy: 120, gw: 380, gh: 300, rod: 13, f: 19, big: 25 }
    : { vb: "0 0 600 712", cx: 300, cy: 186, R: 168, gx: 66, gy: 500, gw: 500, gh: 150, rod: 10.5, f: 24, big: 28 };

  const X = (t: number) => L.gx + (t / DAYS) * L.gw;
  const Y = (v: number) => L.gy + L.gh - clamp(v, 0, 1.05) * L.gh;
  const areaS = useMemo(() => {
    const top = sim.t.map((t, i) => `${X(t).toFixed(1)},${Y(sim.s[i]!).toFixed(1)}`);
    return `M${X(0)},${Y(0)} L${top.join(" L")} L${X(DAYS)},${Y(0)} Z`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sim, wide]);
  const areaO = useMemo(() => {
    const top = sim.t.map((t, i) => `${X(t).toFixed(1)},${Y(sim.s[i]! + sim.o[i]!).toFixed(1)}`);
    const bottom = sim.t.map((t, i) => `${X(t).toFixed(1)},${Y(sim.s[i]!).toFixed(1)}`).reverse();
    return `M${top.join(" L")} L${bottom.join(" L")} Z`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sim, wide]);
  const drugLine = useMemo(
    () => sim.t.map((t, i) => `${i ? "L" : "M"}${X(t).toFixed(1)},${(L.gy - 30 + (1 - sim.c[i]!) * 18).toFixed(1)}`).join(" "),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sim, wide],
  );

  const px = (r: Rod, drift: number) => {
    // powolny dryf w kropli – zależny od czasu modelu, więc w spoczynku nic się nie przelicza
    const dx = Math.cos(r.ph + day * 0.9) * drift;
    const dy = Math.sin(r.ph * 1.3 + day * 0.7) * drift;
    return [L.cx + (r.x + dx) * L.R, L.cy + (r.y + dy) * L.R] as const;
  };
  const rod = (r: Rod, fill: string, stroke: string, key: string | number, dead = false) => {
    const [x, y] = px(r, 0.012);
    const len = L.rod * 2.1 * r.l;
    return (
      <rect
        key={key}
        x={-len / 2}
        y={-L.rod * 0.42}
        width={len}
        height={L.rod * 0.84}
        rx={L.rod * 0.42}
        transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(r.a + day * 8).toFixed(0)})`}
        fill={dead ? "none" : fill}
        stroke={stroke}
        strokeWidth={dead ? 1.2 : 1}
        strokeDasharray={dead ? "3 3" : undefined}
        opacity={dead ? 0.55 : 1}
      />
    );
  };

  const total = s + o;
  const firstS = sensPool[0]!;
  const firstO = resPool[0]!;
  const pctRes = total > 0 ? Math.round((o / total) * 100) : 0;
  const status = total <= 0 ? "bakterie zwalczone" : total > SYMPTOMS ? "objawy choroby" : "bez objawów";

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={`Dzień ${day.toFixed(1)}. Antybiotyk przez ${course} dni. Bakterii: ${Math.round(total * 100)}% stanu z początku leczenia, z tego opornych ${pctRes}%.`}
    >
      <defs>
        <clipPath id={`${uid}-drop`}>
          <circle cx={L.cx} cy={L.cy} r={L.R} />
        </clipPath>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#1d1a33" />
          <stop offset="1" stopColor="#110f20" />
        </radialGradient>
      </defs>

      {/* kropla z gardła */}
      <circle cx={L.cx} cy={L.cy} r={L.R} fill={`url(#${uid}-bg)`} stroke={B.line} strokeWidth={2} />
      <g clipPath={`url(#${uid}-drop)`}>
        <SvgPart id="antybiotyk" anchor={nDrug ? (px(drugPool[0]!, 0.05) as unknown as [number, number]) : [L.cx - L.R * 0.6, L.cy - L.R * 0.6]}>
          {drugPool.slice(0, nDrug).map((m, i) => {
            const [x, y] = px(m, 0.05);
            return <circle key={i} cx={x} cy={y} r={L.rod * 0.28} fill={C_DRUG} opacity={0.8} />;
          })}
          {/* niewidoczny „uchwyt”, żeby element dało się kliknąć także bez leku */}
          <circle cx={L.cx - L.R * 0.6} cy={L.cy - L.R * 0.6} r={1} fill="transparent" />
        </SvgPart>
        <SvgPart id="wrazliwe" anchor={nS ? [px(firstS, 0.012)[0], px(firstS, 0.012)[1] - 18] : [L.cx - 40, L.cy]}>
          {sensPool.slice(nS, nS + deadS).map((r, i) => rod(r, C_SENS, B.dim, `d${i}`, true))}
          {sensPool.slice(0, nS).map((r, i) => rod(r, C_SENS, "#3e6380", i))}
        </SvgPart>
        <SvgPart id="oporne" anchor={nO ? [px(firstO, 0.012)[0], px(firstO, 0.012)[1] - 18] : [L.cx + 40, L.cy]}>
          {resPool.slice(nO, nO + deadO).map((r, i) => rod(r, C_RES, B.dim, `d${i}`, true))}
          {resPool.slice(0, nO).map((r, i) => rod(r, C_RES, "#8a6a1c", i))}
        </SvgPart>
      </g>
      {nO > 0 && nO <= 3 && (
        // pojedyncze ocalałe bakterie oporne – obwódka, żeby nie zginęły w tłumie
        <g>
          {resPool.slice(0, nO).map((r, i) => {
            const [x, y] = px(r, 0.012);
            return <circle key={i} cx={x} cy={y} r={L.rod * 1.6} fill="none" stroke={C_RES} strokeWidth={2} strokeDasharray="4 4" />;
          })}
        </g>
      )}

      {/* wykres */}
      <SvgPart id="wykres" anchor={[L.gx + L.gw - 14, L.gy + 22]}>
        <rect x={L.gx - (wide ? 52 : 50)} y={L.gy - (wide ? 104 : 78)} width={L.gw + (wide ? 72 : 66)} height={L.gh + (wide ? 200 : 128)} rx={16} fill={B.panel} stroke={B.line} />
        <text x={L.gx - (wide ? 36 : 34)} y={L.gy - (wide ? 70 : 46)} fontSize={L.big} fontWeight={700} fill={B.text} fontFamily={FONT}>
          dzień {day.toLocaleString("pl-PL", { maximumFractionDigits: 1 })}
        </text>
        <text x={L.gx + L.gw} y={L.gy - (wide ? 70 : 46)} textAnchor="end" fontSize={L.f - 2} fill={total > SYMPTOMS ? B.pink : B.muted} fontFamily={FONT}>
          {status}
        </text>
        {/* pasek leku */}
        <rect x={X(0)} y={L.gy - 32} width={X(Math.min(course, DAYS)) - X(0)} height={22} rx={5} fill="rgba(157,140,245,0.12)" />
        <path d={drugLine} fill="none" stroke={C_DRUG} strokeWidth={2} />
        {/* osie */}
        <line x1={X(0)} x2={X(DAYS)} y1={Y(0)} y2={Y(0)} stroke={B.line} strokeWidth={1.5} />
        {Array.from({ length: DAYS + 1 }, (_, d) => (
          <g key={d}>
            <line x1={X(d)} x2={X(d)} y1={Y(0)} y2={Y(0) + 6} stroke={B.line} />
            {(wide || d % 2 === 0) && (
              <text x={X(d)} y={Y(0) + 26} textAnchor="middle" fontSize={L.f - 3} fill={B.muted} fontFamily={FONT}>
                {d}
              </text>
            )}
          </g>
        ))}
        <text x={X(DAYS)} y={Y(0) + 50} textAnchor="end" fontSize={L.f - 4} fill={B.dim} fontFamily={FONT}>
          dni leczenia
        </text>
        <path d={areaS} fill={C_SENS} opacity={0.55} />
        <path d={areaO} fill={C_RES} opacity={0.85} />
        <line x1={X(day)} x2={X(day)} y1={L.gy - 6} y2={Y(0)} stroke={B.text} strokeWidth={1.5} opacity={0.8} />
        <circle cx={X(day)} cy={Y(total)} r={5} fill={B.text} />
        <text x={L.gx - 12} y={Y(1) + 6} textAnchor="end" fontSize={L.f - 4} fill={B.dim} fontFamily={FONT}>
          dużo
        </text>
        <text x={L.gx - 12} y={Y(0) + 2} textAnchor="end" fontSize={L.f - 4} fill={B.dim} fontFamily={FONT}>
          0
        </text>
      </SvgPart>
      <SvgPart id="objawy" anchor={[X(DAYS) - 10, Y(SYMPTOMS) - 18]}>
        <line x1={X(0)} x2={X(DAYS)} y1={Y(SYMPTOMS)} y2={Y(SYMPTOMS)} stroke={B.pink} strokeWidth={1.6} strokeDasharray="6 5" />
        <text x={X(DAYS) - 30} y={Y(SYMPTOMS) - 8} textAnchor="end" fontSize={L.f - 3} fill={B.pink} fontFamily={FONT}>
          próg objawów
        </text>
      </SvgPart>

      {/* legenda */}
      <g fontFamily={FONT} fontSize={L.f - 3} fill={B.muted}>
        {(wide
          ? [
              { x: L.gx - 36, y: L.gy + L.gh + 78, c: C_SENS, t: "wrażliwe" },
              { x: L.gx + 98, y: L.gy + L.gh + 78, c: C_RES, t: "oporne" },
              { x: L.gx + 214, y: L.gy + L.gh + 78, c: C_DRUG, t: "antybiotyk" },
            ]
          : [
              { x: 40, y: 396, c: C_SENS, t: "wrażliwe" },
              { x: 226, y: 396, c: C_RES, t: "oporne" },
              { x: 392, y: 396, c: C_DRUG, t: "antybiotyk" },
            ]
        ).map((l) => (
          <g key={l.t}>
            <rect x={l.x} y={l.y - 12} width={24} height={12} rx={6} fill={l.c} />
            <text x={l.x + 32} y={l.y}>
              {l.t}
            </text>
          </g>
        ))}
      </g>
    </SvgStage>
  );
}
