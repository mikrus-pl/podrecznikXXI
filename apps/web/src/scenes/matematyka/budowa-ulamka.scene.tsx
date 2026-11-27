/**
 * Budowa ułamka — wzorcowa scena 2D (SVG).
 * Elementy: licznik, kreska, mianownik, calosc. Stan: `n`, `d` (ułamek do pokazania, domyślnie 3/4).
 */
import { SvgPart, SvgStage, useSceneValue } from "../kit";

export default function BudowaUlamka() {
  const n = useSceneValue("n", 3);
  const d = useSceneValue("d", 4);
  const cx = 600;
  const cy = 250;
  const r = 150;
  const slices = Array.from({ length: d }, (_, i) => {
    const a0 = (i / d) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / d) * Math.PI * 2 - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)];
    const p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    return { i, d: `M${cx},${cy} L${p0[0]},${p0[1]} A${r},${r} 0 ${large} 1 ${p1[0]},${p1[1]} Z` };
  });
  return (
    <SvgStage viewBox="0 0 860 500" role="img" aria-label={`Ułamek ${n}/${d} i koło podzielone na ${d} części`}>
      <defs>
        <linearGradient id="bu-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c6ff3d" />
          <stop offset="1" stopColor="#2ee59d" />
        </linearGradient>
      </defs>

      <SvgPart id="licznik" anchor={[300, 95]}>
        <text x={220} y={190} textAnchor="middle" fontSize={130} fontWeight={700} fill="#c6ff3d" fontFamily="Unbounded, sans-serif">
          {n}
        </text>
      </SvgPart>
      <SvgPart id="kreska" anchor={[320, 250]}>
        <rect x={150} y={238} width={140} height={14} rx={7} fill="#f4f2ff" />
      </SvgPart>
      <SvgPart id="mianownik" anchor={[300, 330]}>
        <text x={220} y={400} textAnchor="middle" fontSize={130} fontWeight={700} fill="#38e8ff" fontFamily="Unbounded, sans-serif">
          {d}
        </text>
      </SvgPart>

      <SvgPart id="calosc" anchor={[cx + r + 30, cy - r + 10]}>
        {slices.map((s) => (
          <path
            key={s.i}
            d={s.d}
            fill={s.i < n ? "url(#bu-fill)" : "rgba(255,255,255,0.06)"}
            stroke="#0b0a17"
            strokeWidth={4}
            style={{ transition: "fill 0.4s" }}
          />
        ))}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
      </SvgPart>
    </SvgStage>
  );
}
