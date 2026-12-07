/**
 * Substrat w niedomiarze: porcje reakcji 2Al + 3Cl₂ → 2AlCl₃ (2D, SVG, bez three.js).
 * Zespół: C1b (chemia LO kl. I, zakres rozszerzony) – lekcja `stechiometria-reakcji-niedomiar-nadmiar-i-wydajnosc`
 * (przykład 1: 16,2 g glinu i 53,25 g chloru → 0,60 mol Al i 0,75 mol Cl₂).
 *
 * Model: jedna drobina na rysunku = 0,05 mol (umownie). Trzy etapy (`etap`):
 *   0 „przed” – dwa stosy: atomy Al i cząsteczki Cl₂; w rachunku masy przeliczone na mole (n = m/M),
 *   1 „porcje” – drobiny ustawiają się w kolumny: jedna porcja reakcji = 2 atomy Al + 3 cząsteczki Cl₂
 *     (współczynniki równania). Liczba porcji, którą da każdy substrat, to q = n/ν. Tam, gdzie partnera brakuje,
 *     stoją przerywane puste miejsca – widać, który substrat kończy się pierwszy (niedomiar),
 *   2 „po reakcji” – pełne kolumny zamieniają się w 2 AlCl₃, reszta substratu w nadmiarze zostaje (obwódka akcentu);
 *     rachunek: produkt z substratu w niedomiarze, nadmiar n_pocz − n_przereag, bilans masy.
 * Przejścia między etapami – krótkie (useTween), potem scena stoi; przy ograniczeniu ruchu od razu stan końcowy.
 * Suwaki: n(Al) 0,10–0,80 mol co 0,10 (cała liczba porcji), n(Cl₂) 0,15–0,90 mol co 0,15.
 * Masy molowe z lekcji: Al 27, Cl₂ 71, AlCl₃ 133,5 g/mol.
 *
 * Elementy (id → YAML `parts`): "glin", "chlor", "porcje", "produkt", "rachunek".
 * Stan (`controls` / `state` / `params`):
 *   etap  (0)    – 0 | 1 | 2,
 *   nAl   (0.6)  – mol glinu,
 *   nCl2  (0.75) – mol chloru.
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, clamp, fmt, kolorPierwiastka, lerp } from "./svg-wspolne";
import { Rownanie } from "./stracanie-osadow-wspolne";

const VB = "0 0 600 600";
const DROBINA = 0.05; // mol na jedną drobinę rysunku
const M_AL = 27;
const M_CL2 = 71;
const M_ALCL3 = 133.5;
const KOL_CL = kolorPierwiastka("Cl");

// kolumny porcji
const COL_X0 = 20;
const COL_W = 70;
const colX = (k: number) => COL_X0 + COL_W * k + COL_W / 2;
const AL_Y = [132, 172];
const CL_Y = [224, 266, 308];
const PR_Y = [166, 270];

/** 1 porcja, 2–4 porcje, 5 porcji */
function porcji(n: number): string {
  if (n === 1) return "porcja";
  const d = n % 10;
  const s = n % 100;
  return d >= 2 && d <= 4 && (s < 12 || s > 14) ? "porcje" : "porcji";
}

function Cl2({ x, y, opacity = 1, wyroznij = false, puste = false }: { x: number; y: number; opacity?: number; wyroznij?: boolean; puste?: boolean }) {
  if (puste)
    return (
      <g opacity={opacity} fill="none" stroke={C.dim} strokeWidth={1.8} strokeDasharray="4 4">
        <circle cx={x - 9} cy={y} r={11} />
        <circle cx={x + 9} cy={y} r={11} />
      </g>
    );
  return (
    <g opacity={opacity}>
      <circle cx={x - 9} cy={y} r={11} fill={KOL_CL} stroke={wyroznij ? C.accent : "rgba(255,255,255,0.4)"} strokeWidth={wyroznij ? 3 : 1.2} />
      <circle cx={x + 9} cy={y} r={11} fill={KOL_CL} stroke={wyroznij ? C.accent : "rgba(255,255,255,0.4)"} strokeWidth={wyroznij ? 3 : 1.2} />
    </g>
  );
}

function AlCl3({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  const kat = [-90, 30, 150].map((d) => (d * Math.PI) / 180);
  return (
    <g opacity={opacity}>
      {kat.map((a, i) => (
        <line key={`l${i}`} x1={x} y1={y} x2={x + Math.cos(a) * 19} y2={y + Math.sin(a) * 19} stroke="rgba(255,255,255,0.55)" strokeWidth={2.5} />
      ))}
      {kat.map((a, i) => (
        <circle key={`c${i}`} cx={x + Math.cos(a) * 19} cy={y + Math.sin(a) * 19} r={9.5} fill={KOL_CL} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
      ))}
      <Atom x={x} y={y} el="Al" r={13} />
    </g>
  );
}

export default function StechiometriaNiedomiar() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue<number>("etap", 0))), 0, 2);
  const nAlIn = Number(useSceneValue<number>("nAl", 0.6));
  const nClIn = Number(useSceneValue<number>("nCl2", 0.75));
  const [t = etap] = useTween([etap], 3, scene.motion > 0);

  // drobiny i porcje (całe porcje: Al co 2 drobiny, Cl₂ co 3)
  const pAl = clamp(Math.round(nAlIn / (2 * DROBINA)), 1, 8);
  const pCl = clamp(Math.round(nClIn / (3 * DROBINA)), 1, 6);
  const nA = pAl * 2;
  const nC = pCl * 3;
  const nAl = nA * DROBINA;
  const nCl2 = nC * DROBINA;
  const qAl = nAl / 2;
  const qCl = nCl2 / 3;
  const pMin = Math.min(pAl, pCl);
  const pMax = Math.max(pAl, pCl);
  const lim: "Al" | "Cl2" | null = pAl < pCl ? "Al" : pCl < pAl ? "Cl2" : null;

  const a = clamp(t, 0, 1); // stosy → kolumny
  const g = clamp(t - 1, 0, 1); // kolumny → produkty

  // stosy (etap 0): prosta kratka z drobnym przesunięciem, powtarzalna
  const stosAl = (i: number): [number, number] => [52 + (i % 4) * 58 + ((i * 37) % 11) - 5, 150 + Math.floor(i / 4) * 56 + ((i * 53) % 13) - 6];
  const stosCl = (j: number): [number, number] => [360 + (j % 3) * 84 + ((j * 29) % 13) - 6, 144 + Math.floor(j / 3) * 42 + ((j * 41) % 9) - 4];

  const al: ReactElement[] = [];
  for (let i = 0; i < nA; i++) {
    const col = Math.floor(i / 2);
    const [hx, hy] = stosAl(i);
    const x = lerp(hx, colX(col), a);
    const y = lerp(hy, AL_Y[i % 2]!, a);
    const zuzyty = col < pMin;
    const op = zuzyty ? 1 - g : 1;
    if (op > 0.01) al.push(<Atom key={i} x={x} y={y} el="Al" r={16} opacity={op} wyroznij={!zuzyty && g > 0.5} />);
  }
  const cl: ReactElement[] = [];
  for (let j = 0; j < nC; j++) {
    const col = Math.floor(j / 3);
    const [hx, hy] = stosCl(j);
    const x = lerp(hx, colX(col), a);
    const y = lerp(hy, CL_Y[j % 3]!, a);
    const zuzyty = col < pMin;
    const op = zuzyty ? 1 - g : 1;
    if (op > 0.01) cl.push(<Cl2 key={j} x={x} y={y} opacity={op} wyroznij={!zuzyty && g > 0.5} />);
  }
  // puste miejsca – brakujący partner w niepełnych porcjach
  const puste: ReactElement[] = [];
  const opPuste = a * (1 - g);
  if (opPuste > 0.01)
    for (let k = pMin; k < pMax; k++) {
      if (k < pAl) CL_Y.forEach((y, r) => puste.push(<Cl2 key={`p${k}-${r}`} x={colX(k)} y={y} puste opacity={opPuste} />));
      else AL_Y.forEach((y, r) => puste.push(<circle key={`p${k}-${r}`} cx={colX(k)} cy={y} r={16} fill="none" stroke={C.dim} strokeWidth={1.8} strokeDasharray="4 4" opacity={opPuste} />));
    }

  const f2 = (v: number) => fmt(v, 2);
  const nProd = 2 * Math.min(qAl, qCl);
  const mPrzed = nAl * M_AL + nCl2 * M_CL2;
  const zostAl = nAl - 2 * Math.min(qAl, qCl);
  const zostCl = nCl2 - 3 * Math.min(qAl, qCl);

  let linie: { t: string[]; kol?: string; w?: number; s?: number }[];
  if (etap === 0)
    linie = [
      { t: ["Al:", "n", "=", `${f2(nAl * M_AL)}`, "g", " :", "27", "g/mol", "=", f2(nAl), "mol"] },
      { t: ["Cl2:", "n", "=", `${f2(nCl2 * M_CL2)}`, "g", " :", "71", "g/mol", "=", f2(nCl2), "mol"] },
      { t: ["Który", "substrat", "skończy", "się", "pierwszy?"], kol: C.muted, w: 500 },
    ];
  else if (etap === 1)
    linie = [
      { t: ["Al:", "q", "=", f2(nAl), " :", "2", "=", f2(qAl), "mol", "→", `${pAl}`, porcji(pAl)] },
      { t: ["Cl2:", "q", "=", f2(nCl2), " :", "3", "=", f2(qCl), "mol", "→", `${pCl}`, porcji(pCl)] },
      lim
        ? { t: ["w", "niedomiarze:", lim, "–", "mniejsze", "q"], kol: C.accent, w: 700, s: 28 }
        : { t: ["stosunek", "stechiometryczny", "–", "nic", "nie", "zostanie"], kol: C.accent, w: 700, s: 28 },
    ];
  else
    linie = [
      { t: ["AlCl3:", "n", "=", "2", "·", f2(Math.min(qAl, qCl)), "=", f2(nProd), "mol", "=", f2(nProd * M_ALCL3), "g"] },
      lim === "Cl2"
        ? { t: ["zostaje", "Al:", f2(nAl), "−", f2(nAl - zostAl), "=", f2(zostAl), "mol", "=", f2(zostAl * M_AL), "g"] }
        : lim === "Al"
          ? { t: ["zostaje", "Cl2:", f2(nCl2), "−", f2(nCl2 - zostCl), "=", f2(zostCl), "mol", "=", f2(zostCl * M_CL2), "g"] }
          : { t: ["nadmiaru", "brak", "–", "oba", "substraty", "przereagowały"] },
      { t: ["masa:", `${f2(mPrzed)}`, "g", "przed", "=", `${f2(nProd * M_ALCL3 + zostAl * M_AL + zostCl * M_CL2)}`, "g", "po"], kol: C.accent, w: 700, s: 28 },
    ];

  return (
    <SvgStage
      viewBox={VB}
      role="img"
      aria-label={`Reakcja 2Al + 3Cl₂ → 2AlCl₃: ${f2(nAl)} mol glinu i ${f2(nCl2)} mol chloru. Glin daje ${pAl} ${porcji(pAl)}, chlor ${pCl} ${porcji(pCl)}. ${lim ? `W niedomiarze ${lim === "Al" ? "glin" : "chlor"}.` : "Stosunek stechiometryczny."}`}
    >
      <Rownanie x={300} y={44} t={["2Al", "+", "3Cl2", "→", "2AlCl3"]} anchor="middle" size={32} weight={700} kolory={{ 2: KOL_CL }} />
      <text x={300} y={80} textAnchor="middle" fontSize={24} fill={C.muted} fontFamily={FONT}>
        1 drobina na rysunku = 0,05 mol (umownie)
      </text>

      <SvgPart id="porcje" anchor={[COL_X0 + 6, 352]}>
        {Array.from({ length: pMax }, (_, k) => {
          const pelna = k < pMin;
          return (
            <g key={k} opacity={a}>
              <rect x={COL_X0 + COL_W * k + 4} y={104} width={COL_W - 8} height={226} rx={12} fill={pelna ? "rgba(255,255,255,0.05)" : "none"} stroke={pelna ? C.line : C.dim} strokeWidth={1.4} strokeDasharray={pelna ? undefined : "6 5"} />
              <text x={colX(k)} y={358} textAnchor="middle" fontSize={25} fontWeight={700} fill={pelna ? C.text : C.dim} fontFamily={FONT}>
                {k + 1}
              </text>
            </g>
          );
        })}
        {puste}
      </SvgPart>

      <SvgPart id="produkt" anchor={[COL_X0 + COL_W * Math.max(1, pMin) - 10, 118]}>
        {g > 0.01 &&
          Array.from({ length: pMin * 2 }, (_, i) => <AlCl3 key={i} x={colX(Math.floor(i / 2))} y={PR_Y[i % 2]!} opacity={g} />)}
      </SvgPart>

      <SvgPart id="glin" anchor={[34, 112]}>
        <text x={140} y={118} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.muted} fontFamily={FONT} opacity={1 - a}>
          Al
        </text>
        {al}
      </SvgPart>
      <SvgPart id="chlor" anchor={[566, 112]}>
        <text x={444} y={118} textAnchor="middle" fontSize={24} fontWeight={700} fill={KOL_CL} fontFamily={FONT} opacity={1 - a}>
          Cl₂
        </text>
        {cl}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[578, 398]}>
        <rect x={8} y={380} width={584} height={216} rx={14} fill={C.panel} stroke={C.line} />
        {linie.map((l, i) => (
          <Rownanie key={`${etap}-${i}`} x={22} y={424 + i * 48 + (i === 2 ? 10 : 0)} t={l.t} size={l.s ?? 27} weight={l.w ?? 500} color={l.kol ?? C.text} />
        ))}
      </SvgPart>
    </SvgStage>
  );
}
