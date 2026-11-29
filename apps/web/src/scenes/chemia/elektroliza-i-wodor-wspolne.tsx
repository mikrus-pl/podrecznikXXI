/**
 * Pomocniki sceny `chemia/elektroliza-i-wodor` – BEZ three.js (scena SVG).
 *
 * - `Dwuatom` – cząsteczka dwuatomowa (H₂, O₂, N₂): dwie zachodzące na siebie kulki w kolorze pierwiastka
 *   (te same kolory co `Atom` z `svg-wspolne`), `Woda` – cząsteczka H₂O (kątowa),
 * - ikony ogniw łańcucha energii (ok. 56 × 56 wokół środka): `IkonaOze`, `IkonaGaz`, `IkonaElektrolizer`,
 *   `IkonaReforming`, `IkonaZbiornik`, `IkonaOgniwo`, `IkonaKolo`, `IkonaSiec`, `IkonaAkumulator`,
 * - `PiktogramPalny` – uproszczony romb GHS „łatwopalne” (rysunek własny), `Kropla`, `Blysk` (krótki błysk
 *   „szczeknięcia”), `Luczywko` – drewniane łuczywko z płomykiem,
 * - `pasStraty` – ścieżka paska strat, który odchodzi w prawo od pionowego pasa energii (wykres Sankeya).
 */
import { C, kolorPierwiastka } from "./svg-wspolne";

const OBRYS = "rgba(255,255,255,0.35)";

/** Cząsteczka dwuatomowa – środek (x, y), promień atomu r, obrót w stopniach. */
export function Dwuatom({ x, y, el, r = 7, kat = 0, opacity = 1 }: { x: number; y: number; el: string; r?: number; kat?: number; opacity?: number }) {
  const d = r * 0.62;
  const a = (kat * Math.PI) / 180;
  const dx = Math.cos(a) * d;
  const dy = Math.sin(a) * d;
  const fill = kolorPierwiastka(el);
  return (
    <g opacity={opacity} pointerEvents="none">
      <circle cx={x - dx} cy={y - dy} r={r} fill={fill} stroke={OBRYS} strokeWidth={1.1} />
      <circle cx={x + dx} cy={y + dy} r={r} fill={fill} stroke={OBRYS} strokeWidth={1.1} />
    </g>
  );
}

/** Cząsteczka wody: atom tlenu i dwa atomy wodoru pod kątem ok. 105°. */
export function Woda({ x, y, r = 7, opacity = 1 }: { x: number; y: number; r?: number; opacity?: number }) {
  const rh = r * 0.72;
  const d = r * 0.95;
  const a = (52 * Math.PI) / 180;
  return (
    <g opacity={opacity} pointerEvents="none">
      <circle cx={x - Math.sin(a) * d} cy={y + Math.cos(a) * d} r={rh} fill={kolorPierwiastka("H")} stroke={OBRYS} strokeWidth={1} />
      <circle cx={x + Math.sin(a) * d} cy={y + Math.cos(a) * d} r={rh} fill={kolorPierwiastka("H")} stroke={OBRYS} strokeWidth={1} />
      <circle cx={x} cy={y} r={r} fill={kolorPierwiastka("O")} stroke={OBRYS} strokeWidth={1.1} />
    </g>
  );
}

/* ───────────────────────── ikony łańcucha ───────────────────────── */

/** Turbina wiatrowa i słońce; `kat` – obrót łopat w stopniach. */
export function IkonaOze({ x, y, kat = 0 }: { x: number; y: number; kat?: number }) {
  const hx = x - 8;
  const hy = y - 8;
  return (
    <g pointerEvents="none">
      <circle cx={x + 15} cy={y - 16} r={7} fill={C.light} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1={x + 15 + Math.cos(a) * 10} y1={y - 16 + Math.sin(a) * 10} x2={x + 15 + Math.cos(a) * 14} y2={y - 16 + Math.sin(a) * 14} stroke={C.light} strokeWidth={2} strokeLinecap="round" />;
      })}
      <line x1={hx} y1={hy} x2={hx} y2={y + 27} stroke={C.metal} strokeWidth={3} strokeLinecap="round" />
      {[0, 120, 240].map((b) => {
        const a = ((kat + b - 90) * Math.PI) / 180;
        return <line key={b} x1={hx} y1={hy} x2={hx + Math.cos(a) * 21} y2={hy + Math.sin(a) * 21} stroke={C.metal} strokeWidth={4} strokeLinecap="round" />;
      })}
      <circle cx={hx} cy={hy} r={3.5} fill={C.ink} stroke={C.metal} strokeWidth={2} />
    </g>
  );
}

/** Płomień gazu ziemnego (paliwo kopalne). */
export function IkonaGaz({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y - 26} C${x + 18},${y - 6} ${x + 16},${y + 16} ${x},${y + 22} C${x - 16},${y + 16} ${x - 18},${y - 6} ${x},${y - 26} Z`} fill="rgba(185,192,230,0.18)" stroke={C.metal} strokeWidth={2.4} />
      <path d={`M${x},${y - 4} C${x + 8},${y + 6} ${x + 7},${y + 14} ${x},${y + 17} C${x - 7},${y + 14} ${x - 8},${y + 6} ${x},${y - 4} Z`} fill={C.metal} opacity={0.7} />
    </g>
  );
}

/** Elektrolizer: naczynie z wodą, dwie elektrody i pęcherzyki. */
export function IkonaElektrolizer({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 25} y={y - 14} width={50} height={38} rx={5} fill={C.woda} stroke={C.szklo} strokeWidth={2} />
      <line x1={x - 11} y1={y - 26} x2={x - 11} y2={y + 14} stroke={C.metal} strokeWidth={4} strokeLinecap="round" />
      <line x1={x + 11} y1={y - 26} x2={x + 11} y2={y + 14} stroke={C.metal} strokeWidth={4} strokeLinecap="round" />
      {[
        [-17, 4],
        [-5, -4],
        [-17, -6],
        [17, 0],
      ].map(([dx, dy], i) => (
        <circle key={i} cx={x + dx!} cy={y + dy!} r={2.6} fill="none" stroke="rgba(233,233,242,0.85)" strokeWidth={1.2} />
      ))}
    </g>
  );
}

/** Reforming parowy: reaktor z gorącą parą. */
export function IkonaReforming({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 24} y={y - 8} width={48} height={32} rx={5} fill={C.ink} stroke={C.metal} strokeWidth={2.2} />
      {[-12, 0, 12].map((dx) => (
        <path key={dx} d={`M${x + dx},${y - 12} q5,-5 0,-10 q-5,-5 0,-10`} fill="none" stroke={C.cold} strokeWidth={2} strokeLinecap="round" />
      ))}
      <line x1={x - 14} y1={y + 8} x2={x + 14} y2={y + 8} stroke={C.hot} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

/** Zbiornik ciśnieniowy na wodór. */
export function IkonaZbiornik({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 27} y={y - 12} width={54} height={30} rx={15} fill="rgba(233,233,242,0.10)" stroke={C.metal} strokeWidth={2.4} />
      <line x1={x + 12} y1={y - 12} x2={x + 12} y2={y - 18} stroke={C.metal} strokeWidth={2.4} />
      <circle cx={x + 12} cy={y - 23} r={6} fill={C.ink} stroke={C.metal} strokeWidth={2} />
      <line x1={x + 12} y1={y - 23} x2={x + 15} y2={y - 27} stroke={C.accent} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

/** Ogniwo paliwowe: strona wodoru | membrana | strona tlenu. */
export function IkonaOgniwo({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 25} y={y - 20} width={20} height={40} fill="rgba(233,233,242,0.22)" />
      <rect x={x + 5} y={y - 20} width={20} height={40} fill="rgba(240,100,90,0.22)" />
      <rect x={x - 5} y={y - 20} width={10} height={40} fill={C.dim} />
      <rect x={x - 25} y={y - 20} width={50} height={40} rx={4} fill="none" stroke={C.metal} strokeWidth={2.2} />
      <path d={`M${x + 3},${y - 30} L${x - 4},${y - 22} L${x + 1},${y - 22} L${x - 3},${y - 15}`} fill="none" stroke={C.accent} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
}

/** Koło auta z silnikiem; `kat` – obrót w stopniach. */
export function IkonaKolo({ x, y, kat = 0 }: { x: number; y: number; kat?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={21} fill="none" stroke={C.metal} strokeWidth={6} />
      {[0, 60, 120].map((b) => {
        const a = ((kat + b) * Math.PI) / 180;
        return <line key={b} x1={x - Math.cos(a) * 15} y1={y - Math.sin(a) * 15} x2={x + Math.cos(a) * 15} y2={y + Math.sin(a) * 15} stroke={C.metal} strokeWidth={2.2} />;
      })}
      <circle cx={x} cy={y} r={5} fill={C.ink} stroke={C.metal} strokeWidth={2} />
    </g>
  );
}

/** Słup linii przesyłowej (sieć i ładowarka). */
export function IkonaSiec({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none" stroke={C.metal} strokeWidth={2.2} strokeLinecap="round" fill="none">
      <path d={`M${x - 14},${y + 26} L${x},${y - 26} L${x + 14},${y + 26}`} />
      <line x1={x - 22} y1={y - 14} x2={x + 22} y2={y - 14} />
      <line x1={x - 16} y1={y - 2} x2={x + 16} y2={y - 2} />
      <path d={`M${x - 9},${y + 6} L${x + 11},${y + 18} M${x + 9},${y + 6} L${x - 11},${y + 18}`} />
    </g>
  );
}

/** Akumulator auta (naładowany do ułamka `poziom`). */
export function IkonaAkumulator({ x, y, poziom = 0.75 }: { x: number; y: number; poziom?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 25} y={y - 15} width={44} height={30} rx={4} fill="none" stroke={C.metal} strokeWidth={2.4} />
      <rect x={x + 19} y={y - 6} width={6} height={12} rx={1.5} fill={C.metal} />
      <rect x={x - 21} y={y - 11} width={36 * Math.max(0, Math.min(1, poziom))} height={22} rx={2} fill={C.accent} opacity={0.75} />
    </g>
  );
}

/* ───────────────────────── laboratorium ───────────────────────── */

/** Uproszczony piktogram GHS „łatwopalne”: biały romb, czerwona ramka, czarny płomień (rysunek własny). */
export function PiktogramPalny({ x, y, s = 22 }: { x: number; y: number; s?: number }) {
  const k = s / 22;
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y - s} L${x + s},${y} L${x},${y + s} L${x - s},${y} Z`} fill="#ffffff" stroke="#e0302f" strokeWidth={3.2 * k} strokeLinejoin="round" />
      <path
        d={`M${x},${y - 11 * k} C${x + 7 * k},${y - 3 * k} ${x + 7 * k},${y + 4 * k} ${x + 1 * k},${y + 7 * k} C${x + 3 * k},${y + 2 * k} ${x},${y} ${x - 1 * k},${y - 2 * k} C${x - 3 * k},${y + 2 * k} ${x - 5 * k},${y + 4 * k} ${x - 3 * k},${y + 7 * k} C${x - 8 * k},${y + 4 * k} ${x - 6 * k},${y - 4 * k} ${x},${y - 11 * k} Z`}
        fill="#111111"
      />
      <line x1={x - 7 * k} y1={y + 10 * k} x2={x + 7 * k} y2={y + 10 * k} stroke="#111111" strokeWidth={2 * k} />
    </g>
  );
}

export function Kropla({ x, y, r = 3.5, opacity = 1 }: { x: number; y: number; r?: number; opacity?: number }) {
  return <circle cx={x} cy={y} r={r} fill="rgba(74,168,255,0.5)" stroke="rgba(150,200,255,0.9)" strokeWidth={1} opacity={opacity} pointerEvents="none" />;
}

/** Krótki błysk spalenia mieszaniny wodoru z powietrzem. */
export function Blysk({ x, y, r = 28, opacity = 1 }: { x: number; y: number; r?: number; opacity?: number }) {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8 - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.48;
    pts.push(`${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`);
  }
  return <polygon points={pts.join(" ")} fill={C.light} fillOpacity={0.35} stroke={C.hot} strokeWidth={2} opacity={opacity} pointerEvents="none" />;
}

/** Łuczywko: patyczek w prawo od punktu (x, y) – tam płonie płomyk skierowany w górę. */
export function Luczywko({ x, y, dl = 110, plonie = true }: { x: number; y: number; dl?: number; plonie?: boolean }) {
  return (
    <g pointerEvents="none">
      <line x1={x} y1={y} x2={x + dl} y2={y + dl * 0.18} stroke="#b08a5a" strokeWidth={6} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + 8} y2={y + 1.5} stroke="#3a2c22" strokeWidth={6} strokeLinecap="round" />
      {plonie && (
        <>
          <path d={`M${x},${y - 30} C${x + 10},${y - 17} ${x + 9},${y - 4} ${x},${y} C${x - 9},${y - 4} ${x - 10},${y - 17} ${x},${y - 30} Z`} fill={C.hot} />
          <path d={`M${x},${y - 18} C${x + 5},${y - 11} ${x + 4},${y - 4} ${x},${y - 2} C${x - 4},${y - 4} ${x - 5},${y - 11} ${x},${y - 18} Z`} fill={C.light} />
        </>
      )}
    </g>
  );
}

/* ───────────────────────── wykres przepływu energii ───────────────────────── */

/**
 * Pasek strat odchodzący od pionowego pasa energii: zajmuje na górze odcinek [xa, xb] (szerokość = strata),
 * skręca łukiem w prawo (promień wewnętrzny r) i kończy się grotem przy xEnd.
 */
export function pasStraty(xa: number, xb: number, y1: number, r: number, xEnd: number): string {
  const L = Math.max(0.6, xb - xa);
  const cx = xb + r;
  const yi = y1 + r;
  const yo = y1 + r + L;
  const g = Math.min(6, 2 + L * 0.3);
  return [
    `M${xa},${y1}`,
    `L${xb},${y1}`,
    `A${r},${r} 0 0 0 ${cx},${yi}`,
    `L${xEnd},${yi}`,
    `L${xEnd},${yi - g}`,
    `L${xEnd + 10 + L * 0.3},${(yi + yo) / 2}`,
    `L${xEnd},${yo + g}`,
    `L${xEnd},${yo}`,
    `L${cx},${yo}`,
    `A${r + L},${r + L} 0 0 1 ${xa},${y1}`,
    "Z",
  ].join(" ");
}
