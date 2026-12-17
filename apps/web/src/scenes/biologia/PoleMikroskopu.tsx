import { useMemo } from "react";
import {
  FIELD, VIEW_R, TILE, circ, krewKafel, platelet,
  type Drawing, type Layer, type Obj, type Paleta,
} from "./mikroskop-tkanek-wspolne";

function fillOf(l: Layer, pal: Paleta, uid: string) {
  if (!l.fill) return "none";
  if (l.fill === "pat-prazki") return `url(#${uid}-prazki)`;
  if (l.fill === "pat-prazki-serce") return `url(#${uid}-prazki-serce)`;
  if (l.fill === "pat-krew") return `url(#${uid}-krew)`;
  return pal[l.fill];
}

/** rozmaz krwi: kafel z krwinkami czerwonymi (z jaśniejszym środkiem) i płytkami – jako wzór SVG */
function useKrewKafel(on: boolean) {
  return useMemo(() => {
    if (!on) return null;
    const k = krewKafel();
    const body: string[] = [];
    const pale: string[] = [];
    const plt: string[] = [];
    const copies = (x: number, y: number, r: number, f: (x: number, y: number) => void) => {
      for (const dx of [-TILE, 0, TILE])
        for (const dy of [-TILE, 0, TILE]) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx + r < 0 || xx - r > TILE || yy + r < 0 || yy - r > TILE) continue;
          f(xx, yy);
        }
    };
    for (const q of k.rbc)
      copies(q.x, q.y, q.r, (x, y) => {
        body.push(circ(x, y, q.r));
        pale.push(circ(x, y, q.r * 0.42));
      });
    for (const q of k.plt) copies(q.x, q.y, q.r + 0.5, (x, y) => plt.push(platelet(x, y, q.r, q.a)));
    return { body: body.join(""), pale: pale.join(""), plt: plt.join("") };
  }, [on]);
}

interface PoleProps {
  uid: string;
  drawing: Drawing;
  pal: Paleta;
  cx: number;
  cy: number;
  obj: Obj;
  blur: number;
  krew: boolean;
}

/** Wspólne pole widzenia wirtualnego mikroskopu, bez podpisów i interakcji. */
export function PoleMikroskopu({ uid, drawing, pal, cx, cy, obj, blur, krew }: PoleProps) {
  const R = VIEW_R;
  const tr = `translate(${cx} ${cy}) scale(${R / FIELD[obj]})`;
  const kafel = useKrewKafel(krew);
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-light`} cx="50%" cy="48%" r="55%">
          <stop offset="0" stopColor={pal.bg0} />
          <stop offset="0.75" stopColor={pal.bg1} />
          <stop offset="1" stopColor={pal.bg2} />
        </radialGradient>
        <clipPath id={`${uid}-clip`}>
          <circle cx={cx} cy={cy} r={R} />
        </clipPath>
        <filter id={`${uid}-blur`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
        <pattern id={`${uid}-prazki`} patternUnits="userSpaceOnUse" width={2.5} height={20} patternTransform={`rotate(${(drawing.theta * 180) / Math.PI})`}>
          <rect width={1.5} height={20} fill={pal.band} fillOpacity={0.5} />
        </pattern>
        <pattern id={`${uid}-prazki-serce`} patternUnits="userSpaceOnUse" width={2} height={20} patternTransform={`rotate(${(drawing.theta * 180) / Math.PI})`}>
          <rect width={1.1} height={20} fill={pal.band} fillOpacity={0.3} />
        </pattern>
        {kafel && (
          <pattern id={`${uid}-krew`} patternUnits="userSpaceOnUse" x={-TILE / 2} y={-TILE / 2} width={TILE} height={TILE}>
            <path d={kafel.body} fill={pal.rbc} stroke={pal.edge} strokeWidth={0.35} strokeOpacity={0.6} />
            <path d={kafel.pale} fill={pal.rbcPale} />
            <path d={kafel.plt} fill={pal.plt} />
          </pattern>
        )}
      </defs>

      {/* pole widzenia – jasne koło światła */}
      <circle cx={cx} cy={cy} r={R + 10} fill="#02020a" />
      <circle cx={cx} cy={cy} r={R} fill={`url(#${uid}-light)`} />

      {/* preparat */}
      <g clipPath={`url(#${uid}-clip)`} pointerEvents="none">
        <g filter={blur > 0.05 ? `url(#${uid}-blur)` : undefined}>
          <g transform={tr}>
            {drawing.layers.map((l, i) =>
              l.d ? (
                <path
                  key={i}
                  d={l.d}
                  fill={fillOf(l, pal, uid)}
                  stroke={l.stroke ? pal[l.stroke] : "none"}
                  strokeWidth={l.sw ?? 1}
                  vectorEffect={l.um ? undefined : "non-scaling-stroke"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fillRule={l.rule}
                  opacity={l.op}
                />
              ) : null,
            )}
          </g>
        </g>
      </g>
    </>
  );
}
