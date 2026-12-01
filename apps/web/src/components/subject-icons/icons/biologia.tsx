import { useId } from "react";
import "./biologia.css";

/**
 * Biologia: podwójna helisa DNA – nici i szczeble (pary zasad) przesuwają się wzdłuż osi o jeden okres,
 * więc helisa zdaje się obracać wokół własnej osi. Wzór jest o okres dłuższy niż okno (clipPath).
 */
const OKRES = 20;
const AMPL = 8;
const FAZA = 2.5; // nici krzyżują się w y = 2,5 + k·10, szczeble wypadają w połowie między skrzyżowaniami
const Y0 = 4 - OKRES;
const Y1 = 44;

function nic(znak: 1 | -1) {
  const pkt: string[] = [];
  for (let y = Y0; y <= Y1; y += 1) {
    const x = 24 + znak * AMPL * Math.sin((2 * Math.PI * (y - FAZA)) / OKRES);
    pkt.push(`${x.toFixed(2)} ${y}`);
  }
  return `M${pkt.join("L")}`;
}

const NIC_A = nic(1);
const NIC_B = nic(-1);
/** szczeble tam, gdzie nici są najdalej od siebie */
const SZCZEBLE: number[] = [];
for (let y = FAZA + OKRES / 4 - OKRES; y <= Y1; y += OKRES / 2) SZCZEBLE.push(y);

export default function Biologia() {
  const id = `si-bio-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <>
      <clipPath id={id}>
        <rect x="4" y="5" width="40" height="38" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g className="si-biologia-wzor">
          <path className="si-dim" d={SZCZEBLE.map((y) => `M17 ${y}h14`).join("")} />
          <path className="si-dim" d={NIC_B} />
          <path d={NIC_A} />
          {SZCZEBLE.map((y) => (
            <g key={y}>
              <circle className="si-fill" cx="16" cy={y} r="1.7" />
              <circle className="si-fill" cx="32" cy={y} r="1.7" />
            </g>
          ))}
        </g>
      </g>
    </>
  );
}
