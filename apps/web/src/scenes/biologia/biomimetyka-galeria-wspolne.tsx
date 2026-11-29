/**
 * Rysunki do sceny `biologia/biomimetyka-galeria` (SVG, bez three.js – plik pomocniczy, nie scena).
 *
 * Każdy rysunek ma środek w (0, 0) i mieści się w prostokącie ok. 290 × 196 (x ±145, y ±98) – tyle ma panel
 * „natura” albo „technika” w scenie. Dla każdej z pięciu par z lekcji są cztery rysunki:
 * natura / technika × widok ogólny / zasada w powiększeniu (`lupa`).
 *
 * Kod kolorów: element, który niesie zasadę (haczyki, klinowaty dziób i nos pociągu, wypustki z woskiem, ząbki
 * i mikrożebra, kominy wentylacyjne), jest w akcencie portalu – tak samo w naturze i w technice. Woda – błękit,
 * chłodne powietrze – błękit, ciepłe – ciepły pomarańcz, brud – brąz.
 */
import type { ReactNode } from "react";
import { B, FONT, mix } from "./svg-wspolne";
import { ArrowLine, BG } from "./gamety-wspolne";

export type Para = "lopian" | "zimorodek" | "lotos" | "rekin" | "termity";

export const AKCENT = B.accent;
export const WODA = B.cyan;
export const CHLODNE = B.cyan;
export const CIEPLE = "#ee9a78";
export const BRUD = "#8a6a45";
const SZARY = "#a7a6ba";

function T({ x, y, children, color = B.muted, anchor = "middle", fs = 24 }: { x: number; y: number; children: ReactNode; color?: string; anchor?: "start" | "middle" | "end"; fs?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fill={color} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/* ═════════════ łopian → rzep ═════════════ */

function Haczyk({ x, y0, y1, color }: { x: number; y0: number; y1: number; color: string }) {
  // łodyżka w górę i zagięty koniec (haczyk)
  return <path d={`M${x} ${y0} L${x} ${y1} Q${x} ${y1 - 34} ${x + 20} ${y1 - 32} Q${x + 36} ${y1 - 28} ${x + 28} ${y1 - 6}`} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" />;
}

function HaczykiIPetelki({ base }: { base: string }) {
  const xs = [-92, -12, 68];
  return (
    <g>
      <rect x={-140} y={60} width={280} height={26} rx={8} fill={base} />
      {xs.map((x) => (
        <Haczyk key={x} x={x} y0={62} y1={-4} color={AKCENT} />
      ))}
      {/* pętelki włókien zahaczone o haczyki */}
      {xs.map((x) => (
        <ellipse key={`p${x}`} cx={x + 22} cy={-56} rx={26} ry={34} fill="none" stroke={SZARY} strokeWidth={3.5} />
      ))}
      <rect x={-140} y={-96} width={280} height={14} rx={6} fill={SZARY} fillOpacity={0.35} />
    </g>
  );
}

export function LopianNatura({ lupa }: { lupa: boolean }) {
  if (lupa)
    return (
      <g pointerEvents="none">
        <HaczykiIPetelki base={mix(BRUD, BG, 0.2)} />
        <T x={0} y={112} color={B.muted}>
          haczyki owocu
        </T>
      </g>
    );
  const kolce = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2;
    const r0 = 34;
    const r1 = 60;
    const x0 = Math.cos(a) * r0;
    const y0 = Math.sin(a) * r0;
    const x1 = Math.cos(a) * r1;
    const y1 = Math.sin(a) * r1;
    // haczyk na końcu: krótkie zagięcie w bok
    const hx = x1 + Math.cos(a + 2.2) * 9;
    const hy = y1 + Math.sin(a + 2.2) * 9;
    return <path key={i} d={`M${x0} ${y0} L${x1} ${y1} L${hx} ${hy}`} fill="none" stroke={AKCENT} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />;
  });
  return (
    <g pointerEvents="none">
      {[-70, -40, -10, 20, 50].map((y, i) => (
        <path key={i} d={`M-145 ${y + 40} Q-60 ${y + 10} 0 ${y + 50} T145 ${y + 30}`} fill="none" stroke={SZARY} strokeOpacity={0.45} strokeWidth={2.5} />
      ))}
      {kolce}
      <circle r={34} fill={BRUD} stroke={mix(BRUD, "#ffffff", 0.25)} strokeWidth={2} />
    </g>
  );
}

export function LopianTechnika({ lupa }: { lupa: boolean }) {
  if (lupa)
    return (
      <g pointerEvents="none">
        <HaczykiIPetelki base={B.violet} />
        <T x={0} y={112} color={B.muted}>
          haczyki taśmy
        </T>
      </g>
    );
  return (
    <g pointerEvents="none">
      {/* górna taśma z pętelkami */}
      <rect x={-130} y={-74} width={260} height={30} rx={8} fill={SZARY} fillOpacity={0.4} />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${-120 + i * 20} -44 q10 22 20 0`} fill="none" stroke={SZARY} strokeWidth={2.5} />
      ))}
      <T x={0} y={-84} color={B.muted}>
        pętelki
      </T>
      {/* dolna taśma z haczykami */}
      <rect x={-130} y={44} width={260} height={30} rx={8} fill={B.violet} fillOpacity={0.55} />
      {Array.from({ length: 13 }, (_, i) => {
        const x = -120 + i * 20;
        return <path key={i} d={`M${x} 44 L${x} 22 q0 -10 8 -8 q6 2 3 8`} fill="none" stroke={AKCENT} strokeWidth={2.4} strokeLinecap="round" />;
      })}
      <T x={0} y={100} color={B.muted}>
        haczyki
      </T>
    </g>
  );
}

/* ═════════════ zimorodek → Shinkansen ═════════════ */

/** smukły klin: dziób zimorodka i nos pociągu (ten sam kształt, w akcencie) */
const KLIN = "M-120 -26 Q-10 -24 128 0 Q-10 24 -120 26 Z";

export function ZimorodekNatura({ lupa }: { lupa: boolean }) {
  if (lupa)
    return (
      <g pointerEvents="none">
        {[-44, -64, 44, 64].map((y, i) => (
          <path key={i} d={`M140 0 Q40 ${y * 0.4} -40 ${y} L-145 ${y * 1.05}`} fill="none" stroke={WODA} strokeOpacity={0.55} strokeWidth={2.5} />
        ))}
        <path d={KLIN} fill={AKCENT} fillOpacity={0.18} stroke={AKCENT} strokeWidth={3} />
        <T x={-10} y={-80} color={B.muted}>
          klinowaty dziób
        </T>
        <T x={0} y={108} color={WODA}>
          łagodny opływ
        </T>
      </g>
    );
  return (
    <g pointerEvents="none">
      {/* woda */}
      <rect x={-145} y={46} width={290} height={52} fill={WODA} fillOpacity={0.18} />
      <line x1={-145} y1={46} x2={145} y2={46} stroke={WODA} strokeWidth={2.5} />
      {[14, 28].map((r) => (
        <ellipse key={r} cx={38} cy={46} rx={r * 1.6} ry={r * 0.3} fill="none" stroke={WODA} strokeOpacity={0.6} strokeWidth={1.8} />
      ))}
      {/* zimorodek nurkuje w dół w prawo */}
      <g transform="translate(-6 -10) rotate(48)">
        <ellipse cx={-34} cy={0} rx={38} ry={17} fill="#3a8fc0" />
        <ellipse cx={-30} cy={8} rx={26} ry={8} fill="#e8955a" />
        <path d="M-60 -8 L-92 -22 L-86 4 Z" fill="#2f78a6" />
        <circle cx={6} cy={-2} r={14} fill="#3a8fc0" />
        <circle cx={10} cy={-6} r={3} fill="#111" />
        <path d="M14 -6 L64 2 L14 6 Z" fill={AKCENT} fillOpacity={0.85} stroke={AKCENT} strokeWidth={1.5} />
      </g>
    </g>
  );
}

export function ZimorodekTechnika({ lupa }: { lupa: boolean }) {
  if (lupa)
    return (
      <g pointerEvents="none">
        {/* dawny, tępy przód – przerywany */}
        <path d="M-120 -40 L40 -40 Q92 -40 92 0 Q92 40 40 40 L-120 40 Z" fill="none" stroke={B.dim} strokeWidth={2.5} strokeDasharray="7 7" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${106 + i * 14} -30 Q${118 + i * 14} 0 ${106 + i * 14} 30`} fill="none" stroke={B.pink} strokeOpacity={0.8 - i * 0.2} strokeWidth={2.5} />
        ))}
        <path d={KLIN} fill={AKCENT} fillOpacity={0.18} stroke={AKCENT} strokeWidth={3} />
        <T x={-128} y={-56} anchor="start" color={B.dim}>
          dawny przód
        </T>
        <T x={0} y={84} color={AKCENT}>
          nowy przód – jak dziób
        </T>
      </g>
    );
  return (
    <g pointerEvents="none">
      {/* tunel */}
      <path d="M-145 70 L-145 -40 Q-145 -86 -100 -86 Q-55 -86 -55 -40 L-55 70 Z" fill="#0d0c14" stroke={SZARY} strokeOpacity={0.5} strokeWidth={2} />
      <rect x={-145} y={70} width={290} height={8} fill={SZARY} fillOpacity={0.5} />
      {/* pociąg wyjeżdża z tunelu w prawo */}
      <g transform="translate(18 34) scale(0.86 0.9)">
        <rect x={-190} y={-26} width={124} height={52} fill="#e8e6f0" />
        <path d={KLIN} transform="translate(0 0)" fill="#e8e6f0" />
        <path d={KLIN} fill="none" stroke={AKCENT} strokeWidth={2.5} />
        <rect x={-190} y={6} width={250} height={7} fill="#3a6fc0" />
        {[-170, -140, -110].map((x) => (
          <rect key={x} x={x} y={-16} width={20} height={12} rx={3} fill="#2a3550" />
        ))}
        <path d="M-40 -16 L10 -12 L10 -4 L-40 -4 Z" fill="#2a3550" />
      </g>
    </g>
  );
}

/* ═════════════ liść lotosu → powłoka samooczyszczająca ═════════════ */

function Wypustki({ base, brud }: { base: string; brud: boolean }) {
  const bumps = Array.from({ length: 10 }, (_, i) => -135 + i * 30);
  return (
    <g>
      <rect x={-145} y={52} width={290} height={34} fill={base} />
      {bumps.map((x) => (
        <path key={x} d={`M${x - 11} 54 Q${x - 11} 36 ${x} 36 Q${x + 11} 36 ${x + 11} 54`} fill={mix(AKCENT, BG, 0.55)} stroke={AKCENT} strokeWidth={2.5} />
      ))}
      {/* kropla prawie kulista – styka się tylko z czubkami wypustek */}
      <circle cx={-6} cy={-16} r={52} fill={WODA} fillOpacity={0.3} stroke={WODA} strokeWidth={2.5} />
      <ellipse cx={-24} cy={-38} rx={12} ry={7} fill="#ffffff" fillOpacity={0.5} />
      {brud &&
        [
          [-48, 4],
          [-30, 26],
          [6, 32],
          [30, 18],
        ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill={BRUD} />)}
      <ArrowLine from={[56, -64]} to={[108, -64]} color={WODA} width={3} />
    </g>
  );
}

export function LotosNatura({ lupa }: { lupa: boolean }) {
  if (lupa)
    return (
      <g pointerEvents="none">
        <Wypustki base="#3f7a44" brud />
        <T x={0} y={112} color={B.muted}>
          wypustki z woskiem
        </T>
      </g>
    );
  return (
    <g pointerEvents="none">
      <ellipse cx={0} cy={18} rx={140} ry={58} fill="#4f8a4a" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <line key={i} x1={0} y1={18} x2={Math.cos(a) * 130} y2={18 + Math.sin(a) * 52} stroke="#6fa865" strokeWidth={2} />;
      })}
      {[
        [-60, 0, 13],
        [30, 34, 10],
        [70, -6, 8],
        [-10, 48, 7],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={WODA} fillOpacity={0.55} stroke={WODA} strokeWidth={1.5} />
          <circle cx={x! - r! * 0.35} cy={y! - r! * 0.35} r={r! * 0.3} fill="#ffffff" fillOpacity={0.6} />
        </g>
      ))}
      <circle cx={-52} cy={6} r={2.5} fill={BRUD} />
      <circle cx={-66} cy={8} r={2.5} fill={BRUD} />
    </g>
  );
}

export function LotosTechnika({ lupa }: { lupa: boolean }) {
  if (lupa)
    return (
      <g pointerEvents="none">
        <Wypustki base="#4b5068" brud />
        <T x={0} y={112} color={B.muted}>
          mikrowypustki
        </T>
      </g>
    );
  // panel fotowoltaiczny z kroplami spływającymi w kulkach
  return (
    <g pointerEvents="none">
      <path d="M-120 70 L-80 -70 L120 -70 L90 70 Z" fill="#26324f" stroke={SZARY} strokeOpacity={0.6} strokeWidth={2} />
      {[1, 2, 3].map((i) => {
        const t = i / 4;
        return <line key={`h${i}`} x1={-120 + 40 * t} y1={70 - 140 * t} x2={90 + 30 * t} y2={70 - 140 * t} stroke="#3c4a70" strokeWidth={2} />;
      })}
      {[1, 2, 3, 4].map((i) => {
        const t = i / 5;
        return <line key={`v${i}`} x1={-120 + 210 * t} y1={70} x2={-80 + 200 * t} y2={-70} stroke="#3c4a70" strokeWidth={2} />;
      })}
      {[
        [-20, -30, 10],
        [40, 10, 8],
        [-50, 30, 9],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <path d={`M${x} ${y! - r! - 30} L${x} ${y! - r!}`} stroke={WODA} strokeOpacity={0.35} strokeWidth={r! * 1.2} strokeLinecap="round" />
          <circle cx={x} cy={y} r={r} fill={WODA} fillOpacity={0.6} stroke={WODA} strokeWidth={1.5} />
        </g>
      ))}
    </g>
  );
}

/* ═════════════ skóra rekina → folia z mikrożebrami ═════════════ */

function Przeplyw({ y0, n, gap }: { y0: number; n: number; gap: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <ArrowLine key={i} from={[-140, y0 - i * gap]} to={[140, y0 - i * gap]} color={WODA} width={2.2} head={10} opacity={0.6} />
      ))}
    </g>
  );
}

export function RekinNatura({ lupa }: { lupa: boolean }) {
  if (lupa)
    return (
      <g pointerEvents="none">
        <Przeplyw y0={-6} n={3} gap={28} />
        <rect x={-145} y={52} width={290} height={34} fill="#6e7d92" />
        {[-110, -55, 0, 55, 110].map((x) => (
          <g key={x}>
            <path d={`M${x - 26} 54 Q${x - 22} 18 ${x + 6} 14 Q${x + 30} 18 ${x + 26} 54 Z`} fill={mix(AKCENT, BG, 0.6)} stroke={AKCENT} strokeWidth={2.5} />
            {[-10, 0, 10].map((d) => (
              <line key={d} x1={x + d} y1={22} x2={x + d * 1.3} y2={50} stroke={AKCENT} strokeWidth={1.6} />
            ))}
          </g>
        ))}
        <T x={0} y={112} color={B.muted}>
          ząbki z rowkami
        </T>
      </g>
    );
  return (
    <g pointerEvents="none">
      <Przeplyw y0={-70} n={1} gap={0} />
      <Przeplyw y0={84} n={1} gap={0} />
      <path d="M-130 10 Q-60 -36 40 -22 Q100 -14 136 8 Q100 28 40 32 Q-60 40 -130 10 Z" fill="#8a9bb0" />
      <path d="M-20 -24 L6 -66 L30 -20 Z" fill="#7a8ba0" />
      <path d="M-128 10 L-150 -24 L-140 12 L-150 40 Z" fill="#7a8ba0" />
      <path d="M10 30 L-6 58 L36 30 Z" fill="#7a8ba0" />
      <circle cx={104} cy={0} r={3.5} fill="#111" />
      <path d="M-40 0 Q30 -6 120 4" fill="none" stroke={AKCENT} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 5" />
    </g>
  );
}

export function RekinTechnika({ lupa }: { lupa: boolean }) {
  if (lupa)
    return (
      <g pointerEvents="none">
        <Przeplyw y0={-6} n={3} gap={28} />
        <rect x={-145} y={60} width={290} height={26} fill="#4b5068" />
        <path
          d={`M-145 60 ${Array.from({ length: 15 }, (_, i) => `L${-145 + i * 20 + 10} 28 L${-145 + (i + 1) * 20} 60`).join(" ")}`}
          fill={mix(AKCENT, BG, 0.6)}
          stroke={AKCENT}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <T x={0} y={112} color={B.muted}>
          folia z mikrożebrami
        </T>
      </g>
    );
  // samolot z góry
  return (
    <g pointerEvents="none">
      <Przeplyw y0={-74} n={1} gap={0} />
      <path d="M-130 0 Q-130 -14 -100 -14 L110 -12 Q140 -8 146 0 Q140 8 110 12 L-100 14 Q-130 14 -130 0 Z" fill="#cfd3e0" />
      <path d="M10 -12 L-40 -86 L-14 -86 L50 -12 Z M10 12 L-40 86 L-14 86 L50 12 Z" fill="#b8bdcc" />
      <path d="M-100 -12 L-126 -44 L-110 -44 L-80 -12 Z M-100 12 L-126 44 L-110 44 L-80 12 Z" fill="#b8bdcc" />
      <path d="M-100 0 L120 0" stroke={AKCENT} strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="3 5" />
    </g>
  );
}

/* ═════════════ kopiec termitów → budynek bez klimatyzacji ═════════════ */

function ObiegPowietrza({ komin, dolL, dolP }: { komin: [number, number, number]; dolL: number; dolP: number }) {
  // komin: [x, y dołu, y góry]
  const [kx, ky0, ky1] = komin;
  return (
    <g>
      <ArrowLine from={[-140, dolL]} to={[-60, dolL]} color={CHLODNE} width={3.5} />
      <ArrowLine from={[140, dolP]} to={[60, dolP]} color={CHLODNE} width={3.5} />
      <ArrowLine from={[kx, ky0]} to={[kx, ky1]} color={CIEPLE} width={3.5} />
      <ArrowLine from={[kx, ky1 + 4]} to={[kx + 30, ky1 - 22]} color={CIEPLE} width={3} />
    </g>
  );
}

export function TermityNatura({ lupa }: { lupa: boolean }) {
  const kopiec = "M-110 76 Q-90 30 -60 0 Q-40 -50 -20 -80 Q0 -96 20 -80 Q40 -50 60 0 Q90 30 110 76 Z";
  if (lupa)
    return (
      <g pointerEvents="none">
        <path d={kopiec} fill={mix("#a0785a", BG, 0.6)} stroke="#a0785a" strokeWidth={2.5} />
        <rect x={-8} y={-84} width={16} height={150} rx={6} fill={mix(AKCENT, BG, 0.75)} stroke={AKCENT} strokeWidth={2} />
        <path d="M-60 60 Q-30 40 -8 30 M60 60 Q30 40 8 30" fill="none" stroke={AKCENT} strokeWidth={2} />
        <ObiegPowietrza komin={[0, 40, -78]} dolL={62} dolP={62} />
        <T x={-140} y={96} anchor="start" color={CHLODNE}>
          chłodne
        </T>
        <T x={140} y={-70} anchor="end" color={CIEPLE}>
          ciepłe
        </T>
      </g>
    );
  return (
    <g pointerEvents="none">
      <circle cx={-110} cy={-64} r={18} fill={B.sun} fillOpacity={0.85} />
      <T x={140} y={-70} anchor="end" color={B.sun}>
        ponad 40 °C
      </T>
      <path d={kopiec} fill="#a0785a" />
      {[
        [-16, -70],
        [14, -62],
        [-2, -88],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={4} ry={6} fill={mix(AKCENT, "#3a2a1c", 0.4)} />
      ))}
      <rect x={-145} y={76} width={290} height={10} fill="#6f5a3f" />
    </g>
  );
}

export function TermityTechnika({ lupa }: { lupa: boolean }) {
  const okna = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) okna.push(<rect key={`${r}${c}`} x={-104 + c * 36} y={-34 + r * 26} width={22} height={14} rx={2} fill="#2a3550" />);
  if (lupa)
    return (
      <g pointerEvents="none">
        <rect x={-120} y={-50} width={240} height={126} fill={mix(SZARY, BG, 0.75)} stroke={SZARY} strokeWidth={2} />
        {[-24, 2, 28, 54].map((y) => (
          <line key={y} x1={-120} y1={y} x2={120} y2={y} stroke={SZARY} strokeOpacity={0.4} strokeWidth={1.5} />
        ))}
        <rect x={-10} y={-84} width={20} height={150} rx={4} fill={mix(AKCENT, BG, 0.75)} stroke={AKCENT} strokeWidth={2} />
        <ObiegPowietrza komin={[0, 40, -80]} dolL={62} dolP={62} />
        <T x={-140} y={96} anchor="start" color={CHLODNE}>
          chłodne
        </T>
        <T x={140} y={-70} anchor="end" color={CIEPLE}>
          ciepłe
        </T>
      </g>
    );
  return (
    <g pointerEvents="none">
      <circle cx={-118} cy={-70} r={16} fill={B.sun} fillOpacity={0.85} />
      <rect x={-120} y={-50} width={240} height={126} fill="#b8b2a2" />
      {okna}
      {[-90, -54, -18, 18, 54, 90].map((x) => (
        <rect key={x} x={x - 7} y={-76} width={14} height={26} rx={2} fill={mix(AKCENT, "#7d7868", 0.5)} />
      ))}
      <rect x={-145} y={76} width={290} height={10} fill="#5f5a50" />
    </g>
  );
}

export const RYSUNKI: Record<Para, { natura: (p: { lupa: boolean }) => ReactNode; technika: (p: { lupa: boolean }) => ReactNode }> = {
  lopian: { natura: LopianNatura, technika: LopianTechnika },
  zimorodek: { natura: ZimorodekNatura, technika: ZimorodekTechnika },
  lotos: { natura: LotosNatura, technika: LotosTechnika },
  rekin: { natura: RekinNatura, technika: RekinTechnika },
  termity: { natura: TermityNatura, technika: TermityTechnika },
};
