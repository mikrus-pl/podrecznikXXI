import { zloto } from "./Plansza";

export function Kropla({ x, y, r, farba }: { x: number; y: number; r: number; farba: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={farba} stroke={zloto} strokeWidth="1.5" />
      <path
        d="M-31 -16Q-26 -28 -13 -32"
        transform={`scale(${r / 48})`}
        stroke="#fff2b0"
        fill="none"
        strokeLinecap="round"
        strokeWidth="4"
      />
    </g>
  );
}
