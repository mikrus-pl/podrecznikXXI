/**
 * Ułamki na osi liczbowej (SVG): czekolada nad osią.
 *
 * Nad odcinkiem od 0 do 1 leży tabliczka czekolady podzielona na `d` równych kawałków. Cięcia czekolady
 * „spadają” na oś i zostawiają kreski. Od zera robimy `n` skoków po jednym kawałku – lądujemy w punkcie n/d.
 * Gdy n > d, sięgamy po drugą tabliczkę (od 1 do 2).
 *
 * Elementy (id → YAML `parts`): czekolada, zero, jeden, dzialka, punkt.
 * Stan: d (1–10), n (0–2d), pasek (czekolada nad osią, domyślnie tak).
 */
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { KOLOR } from "./wspolne-2d";

const W = 900;
const H = 390;
const X0 = 80;
const UNIT = 370;
const Y = 262;
const BAR_Y = 26;
const BAR_H = 84;
const FONT = "Unbounded, sans-serif";
const HOP = 0.32; // s na jeden skok

const css = `
.uo-piece { animation: uo-pop .5s cubic-bezier(.34,1.56,.64,1) both; transform-box: fill-box; transform-origin: center bottom; }
@keyframes uo-pop { from { opacity: 0; transform: scaleY(.2) translateY(-30px); } to { opacity: 1; transform: none; } }
.uo-drop { animation: uo-drop .6s ease-out both; }
@keyframes uo-drop { from { opacity: 0; stroke-dashoffset: 40; } to { opacity: .55; stroke-dashoffset: 0; } }
.uo-hop { stroke-dasharray: 1; stroke-dashoffset: 1; animation: uo-hop ${HOP}s ease-in-out forwards; }
@keyframes uo-hop { to { stroke-dashoffset: 0; } }
.uo-point { animation: uo-in .4s cubic-bezier(.34,1.56,.64,1) both; transform-box: fill-box; transform-origin: center; }
@keyframes uo-in { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .uo-piece, .uo-drop, .uo-hop, .uo-point { animation-duration: .01s !important; animation-delay: 0s !important; } }
`;

export default function UlamkiNaOsi() {
  const d = Math.min(10, Math.max(1, Math.round(Number(useSceneValue("d", 4)) || 1)));
  const n = Math.min(2 * d, Math.max(0, Math.round(Number(useSceneValue("n", 3)) || 0)));
  const pasek = useSceneValue<boolean>("pasek", true) !== false;
  const X = (v: number) => X0 + v * UNIT;
  const ticks = Array.from({ length: 2 * d + 1 }, (_, k) => k);
  const bars = n > d ? 2 : 1;
  const px = X(n / d);
  const key = `${d}-${n}`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Oś liczbowa od 0 do 2, zaznaczony ułamek ${n}/${d}`}>
      <style>{css}</style>
      <defs>
        <linearGradient id="uo-choc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a3c" />
          <stop offset="1" stopColor="#5a3522" />
        </linearGradient>
        <linearGradient id="uo-on" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c6ff3d" />
          <stop offset="1" stopColor="#2ee59d" />
        </linearGradient>
      </defs>

      {/* czekolada: tabliczka od 0 do 1 (i druga od 1 do 2, gdy n > d) */}
      {pasek && (
        <SvgPart id="czekolada" anchor={[X(1) + 26, BAR_Y - 8]}>
          {Array.from({ length: bars * d }, (_, k) => {
            const x = X(k / d) + 3;
            const w = UNIT / d - 6;
            return (
              <g key={`${d}-${k}`} className="uo-piece" style={{ animationDelay: `${k * 0.04}s` }}>
                <rect x={x} y={BAR_Y} width={w} height={BAR_H} rx={6} fill={k < n ? "url(#uo-on)" : "url(#uo-choc)"} />
                <rect x={x + 5} y={BAR_Y + 6} width={Math.max(2, w - 10)} height={BAR_H - 12} rx={4} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={2} />
              </g>
            );
          })}
          {/* cięcia spadają na oś */}
          {ticks.slice(0, bars * d + 1).map((k) => (
            <line
              key={`c${d}-${k}`}
              className="uo-drop"
              style={{ animationDelay: `${0.25 + k * 0.03}s`, strokeDasharray: "5 7" }}
              x1={X(k / d)}
              x2={X(k / d)}
              y1={BAR_Y + BAR_H + 4}
              y2={Y - 14}
              stroke="#f4f2ff"
              strokeWidth={1.5}
            />
          ))}
        </SvgPart>
      )}

      {/* oś */}
      <line x1={X(0)} x2={X(2) + 40} y1={Y} y2={Y} stroke="#f4f2ff" strokeWidth={3} />
      <path d={`M${X(2) + 30},${Y - 9} L${X(2) + 50},${Y} L${X(2) + 30},${Y + 9} Z`} fill="#f4f2ff" />
      {ticks.map((k) => {
        const whole = k % d === 0;
        const x = X(k / d);
        return (
          <g key={`t${d}-${k}`}>
            <line x1={x} x2={x} y1={Y - (whole ? 16 : 10)} y2={Y + (whole ? 16 : 10)} stroke={whole ? "#f4f2ff" : KOLOR.cyan} strokeWidth={whole ? 3 : 2} strokeLinecap="round" />
            {!whole && d <= 8 && (
              <g opacity={0.8}>
                <text x={x} y={Y + 40} textAnchor="middle" fontSize={17} fontWeight={700} fill={KOLOR.lime} fontFamily={FONT}>
                  {k}
                </text>
                <line x1={x - 10} x2={x + 10} y1={Y + 47} y2={Y + 47} stroke="#f4f2ff" strokeWidth={2} />
                <text x={x} y={Y + 66} textAnchor="middle" fontSize={17} fontWeight={700} fill={KOLOR.cyan} fontFamily={FONT}>
                  {d}
                </text>
              </g>
            )}
          </g>
        );
      })}

      <SvgPart id="zero" anchor={[X(0) - 4, Y + 84]}>
        <text x={X(0)} y={Y + 56} textAnchor="middle" fontSize={34} fontWeight={700} fill="#f4f2ff" fontFamily={FONT}>
          0
        </text>
        <circle cx={X(0)} cy={Y} r={18} fill="transparent" />
      </SvgPart>
      <SvgPart id="jeden" anchor={[X(1) + 4, Y + 88]}>
        <text x={X(1)} y={Y + 56} textAnchor="middle" fontSize={34} fontWeight={700} fill="#f4f2ff" fontFamily={FONT}>
          1
        </text>
        <circle cx={X(1)} cy={Y} r={18} fill="transparent" />
      </SvgPart>
      <text x={X(2)} y={Y + 56} textAnchor="middle" fontSize={34} fontWeight={700} fill="#f4f2ff" fontFamily={FONT}>
        2
      </text>

      {/* działka: jeden kawałek = 1/d */}
      <SvgPart id="dzialka" anchor={[X(1 / d / 2), Y + 112]}>
        <path d={`M${X(0)},${Y + 78} L${X(0)},${Y + 88} L${X(1 / d)},${Y + 88} L${X(1 / d)},${Y + 78}`} fill="none" stroke={KOLOR.violet} strokeWidth={4} strokeLinejoin="round" />
        <rect x={X(0)} y={Y + 72} width={UNIT / d} height={26} fill="transparent" />
      </SvgPart>

      {/* skoki od zera */}
      {Array.from({ length: n }, (_, i) => {
        const a = X(i / d);
        const b = X((i + 1) / d);
        const h = Math.min(52, (b - a) * 0.6 + 12);
        return (
          <path
            key={`${key}-h${i}`}
            className="uo-hop"
            pathLength={1}
            style={{ animationDelay: `${0.5 + i * HOP}s` }}
            d={`M${a},${Y - 6} Q${(a + b) / 2},${Y - 6 - h * 2} ${b},${Y - 6}`}
            fill="none"
            stroke={KOLOR.lime}
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      })}

      <SvgPart id="punkt" anchor={[px + 46, Y - 72]}>
        <g key={key} className="uo-point" style={{ animationDelay: `${0.5 + n * HOP}s` }}>
          <circle cx={px} cy={Y} r={13} fill={KOLOR.sun} stroke="#0b0a17" strokeWidth={3} />
          <rect x={px - 34} y={Y - 136} width={68} height={92} rx={16} fill="rgba(10,8,30,0.88)" stroke={KOLOR.sun} strokeWidth={2.5} />
          <text x={px} y={Y - 101} textAnchor="middle" fontSize={30} fontWeight={700} fill={KOLOR.lime} fontFamily={FONT}>
            {n}
          </text>
          <line x1={px - 18} x2={px + 18} y1={Y - 91} y2={Y - 91} stroke="#f4f2ff" strokeWidth={3.5} strokeLinecap="round" />
          <text x={px} y={Y - 56} textAnchor="middle" fontSize={30} fontWeight={700} fill={KOLOR.cyan} fontFamily={FONT}>
            {d}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}
