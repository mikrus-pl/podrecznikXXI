/**
 * Oś liczbowa z przybliżaniem (SVG).
 *
 * Oś liczb naturalnych od 0 do 1000. Przybliżanie działa jak lupa: z widoku „co 100” przechodzimy do „co 10”
 * i „co 1” – kreski kolejnych rzędów płynnie się pojawiają. Skoki od zera pokazują, z ilu setek, dziesiątek
 * i jedności składa się zaznaczona liczba.
 *
 * Elementy (id → YAML `parts`): zero, strzalka, dzialka, punkt.
 * Stan: liczba (0–1000), zoom (1 | 10 | 100 – ile razy przybliżamy), skoki (bool).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { KOLOR, RZEDY, fmt, smoothstep, useTween } from "./wspolne-2d";

const W = 900;
const H = 440;
const X0 = 64;
const X1 = 836;
const Y = 270;
const FONT = "Unbounded, sans-serif";

export default function OsLiczbowa() {
  const scene = useScene();
  const liczba = Math.min(1000, Math.max(0, Math.round(Number(useSceneValue("liczba", 347)) || 0)));
  const zoom = Math.max(1, Number(useSceneValue("zoom", 1)) || 1);
  const skoki = !!useSceneValue("skoki", false);

  // okno widoku: cała oś albo setka / dziesiątka, w której leży liczba (z marginesem)
  const span = 1000 / zoom;
  const base = zoom <= 1 ? 0 : Math.min(1000 - span, Math.floor(liczba / span) * span);
  const lo0 = base - span * 0.06;
  const hi0 = base + span * 1.04;
  const [logSpan, center, point] = useTween([Math.log(hi0 - lo0), (lo0 + hi0) / 2, liczba], 4.5, scene.motion > 0);
  const vspan = Math.exp(logSpan!);
  const lo = center! - vspan / 2;
  const hi = center! + vspan / 2;
  const X = (v: number) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);

  // kreski rzędów 100, 10, 1 – pojawiają się, gdy odstęp między nimi jest dość duży
  const levels = [100, 10, 1].map((L) => {
    const px = (L / (hi - lo)) * (X1 - X0);
    return { L, px, tick: smoothstep((px - 4) / 10), label: smoothstep((px - 44) / 24) };
  });
  const ticks: { v: number; L: number; o: number; lo: number }[] = [];
  levels.forEach(({ L, tick, label }, li) => {
    if (tick < 0.02) return;
    const from = Math.max(0, Math.ceil(lo / L) * L);
    for (let v = from; v <= Math.min(1000, hi); v += L) {
      if (li > 0 && v % levels[li - 1]!.L === 0) continue; // tę kreskę rysuje wyższy rząd
      ticks.push({ v, L, o: tick, lo: label });
    }
  });
  const tickH = (L: number) => (L === 100 ? 40 : L === 10 ? 26 : 15);
  const tickColor = (L: number) => (L === 100 ? RZEDY[2].kolor : L === 10 ? RZEDY[1].kolor : RZEDY[0].kolor);

  // działka: najmniejszy rząd, który ma podpisy
  const unit = [...levels].reverse().find((l) => l.label > 0.6)?.L ?? 100;
  const dz0 = Math.max(0, Math.ceil((lo + (hi - lo) * 0.1) / unit) * unit);
  const xa = X(dz0);
  const xb = X(dz0 + unit);

  // skoki od zera: setki, potem dziesiątki, potem jedności
  const hops: { a: number; b: number; L: number }[] = [];
  if (skoki) {
    let v = 0;
    for (const L of [100, 10, 1]) {
      const n = Math.floor((liczba % (L * 10)) / L) + (L === 100 ? Math.floor(liczba / 1000) * 10 : 0);
      for (let i = 0; i < n; i++) {
        hops.push({ a: v, b: v + L, L });
        v += L;
      }
    }
  }

  const zeroVisible = X(0) >= X0 - 30;
  const px = X(point!);

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Oś liczbowa z zaznaczoną liczbą ${liczba}`}>
      <defs>
        <linearGradient id="ol-axis" x1="0" x2="1">
          <stop offset="0" stopColor="#f4f2ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f4f2ff" />
        </linearGradient>
        <filter id="ol-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="ol-clip">
          <rect x={X0 - 40} y={0} width={X1 - X0 + 80} height={H} />
        </clipPath>
      </defs>

      <g clipPath="url(#ol-clip)">
        {/* skoki od zera */}
        {hops.map((h, i) => {
          const a = X(h.a);
          const b = X(h.b);
          const w = b - a;
          if (w < 1.5 || b < X0 - 40 || a > X1 + 40) return null;
          const hgt = Math.min(70, Math.max(8, w * 0.5));
          return (
            <path
              key={i}
              d={`M${a},${Y - 4} Q${(a + b) / 2},${Y - 4 - hgt * 2} ${b},${Y - 4}`}
              fill="none"
              stroke={tickColor(h.L)}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.85}
            />
          );
        })}

        {/* oś */}
        <line x1={Math.max(X0 - 40, X(0))} x2={X1 + 18} y1={Y} y2={Y} stroke="url(#ol-axis)" strokeWidth={4} />
        {ticks.map(({ v, L, o, lo: lo2 }) => {
          const x = X(v);
          if (x < X0 - 40 || x > X1 + 30) return null;
          const h = tickH(L);
          return (
            <g key={`${L}-${v}`} opacity={o}>
              <line x1={x} x2={x} y1={Y - h / 2} y2={Y + h / 2} stroke={tickColor(L)} strokeWidth={L === 1 ? 1.5 : 2.5} strokeLinecap="round" />
              {lo2 > 0.02 && (
                <text x={x} y={Y + h / 2 + 32} textAnchor="middle" fontSize={L === 100 ? 26 : L === 10 ? 22 : 19} fontWeight={700} fill="#f4f2ff" opacity={lo2} fontFamily={FONT}>
                  {fmt(v)}
                </text>
              )}
            </g>
          );
        })}
      </g>

      <SvgPart id="strzalka" anchor={[X1 + 34, Y - 44]}>
        <path d={`M${X1 + 8},${Y - 13} L${X1 + 36},${Y} L${X1 + 8},${Y + 13} Z`} fill="#f4f2ff" />
        <rect x={X1 - 6} y={Y - 16} width={44} height={32} fill="transparent" />
      </SvgPart>

      <SvgPart id="zero" anchor={zeroVisible ? [X(0), Y + 96] : [X0 - 12, Y + 96]}>
        {zeroVisible ? (
          <>
            <circle cx={X(0)} cy={Y} r={9} fill={KOLOR.lime} />
            <circle cx={X(0)} cy={Y} r={16} fill="transparent" />
          </>
        ) : (
          <text x={X0 - 36} y={Y + 8} fontSize={22} fontWeight={700} fill={KOLOR.lime} fontFamily={FONT}>
            ← 0
          </text>
        )}
      </SvgPart>

      <SvgPart id="dzialka" anchor={[(xa + xb) / 2, Y - 112]}>
        <path
          d={`M${xa},${Y - 36} L${xa},${Y - 50} L${xb},${Y - 50} L${xb},${Y - 36}`}
          fill="none"
          stroke={KOLOR.violet}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <rect x={xa} y={Y - 80} width={Math.max(20, xb - xa)} height={44} fill="transparent" />
        <text x={(xa + xb) / 2} y={Y - 60} textAnchor="middle" fontSize={19} fontWeight={700} fill={KOLOR.violet} fontFamily={FONT}>
          {unit}
        </text>
      </SvgPart>

      <SvgPart id="punkt" anchor={[px + 62, 50]}>
        <line x1={px} x2={px} y1={Y - 8} y2={104} stroke={KOLOR.sun} strokeWidth={2.5} strokeDasharray="5 6" opacity={0.7} />
        <circle cx={px} cy={Y} r={12} fill={KOLOR.sun} filter="url(#ol-glow)" />
        <rect x={px - 58} y={48} width={116} height={54} rx={27} fill="rgba(10,8,30,0.85)" stroke={KOLOR.sun} strokeWidth={2.5} />
        <text x={px} y={85} textAnchor="middle" fontSize={27} fontWeight={700} fill={KOLOR.sun} fontFamily={FONT}>
          {fmt(Math.round(point!))}
        </text>
      </SvgPart>

      <text x={W - 16} y={H - 16} textAnchor="end" fontSize={17} fill={KOLOR.muted} fontFamily="Inter, sans-serif">
        widok: {fmt(Math.max(0, Math.round(lo)))} – {fmt(Math.min(1000, Math.round(hi)))}
      </text>
    </SvgStage>
  );
}
