/**
 * Izomeria cis–trans: dlaczego wokół wiązania C=C nie ma swobodnego obrotu (SVG, bez three.js).
 * Zespół: C3b (chemia LO kl. III, zakres rozszerzony) – lekcje `izomeria-geometryczna-i-optyczna-projekcja-fischera`
 * i `powtorka-i-sprawdzian-chemia-rozszerzona-lo3`.
 *
 * Dwa widoki tej samej cząsteczki alkenu:
 *  - z lewej „rysunek płaski” – płaszczyzna cząsteczki leży w płaszczyźnie ekranu (jak wzór strukturalny): C1 z lewej,
 *    C2 z prawej, kąty ok. 120°;
 *  - z prawej „wzdłuż osi C=C” – patrzymy wzdłuż wiązania od strony C1: C1 z przodu (mała kulka), C2 z tyłu (pierścień),
 *    płaszczyzna cząsteczki poziomo, niezhybrydyzowane orbitale p (fioletowe płaty) nad nią i pod nią. Podstawniki są
 *    tu kropkami w kolorach z lewego rysunku (z przodu większe, z tyłu mniejsze).
 * Suwak `obrot` (0–180°) obraca prawą połowę (C2 z podstawnikami i jego orbitalem p) wokół osi C=C. Nakładanie
 * orbitali p liczone z modelu jako |cos θ|: przy 90° orbitale są prostopadłe – wiązanie π jest zerwane; przy 180° znów
 * się nakładają, ale podstawniki przy C2 zamieniły strony. Z izomeru cis powstaje trans – o ile przy każdym atomie C
 * wiązania podwójnego są dwa różne podstawniki; inaczej obrót o 180° daje tę samą cząsteczkę.
 * Związki (`zwiazek`) z tabeli lekcji: "but-2-en", "but-1-en", "2-metylopropen", "kwas" (kwas but-2-enodiowy:
 * maleinowy / fumarowy), "dichloroeten" (1,2-dichloroeten; żółte strzałki przesunięcia gęstości w wiązaniach C–Cl
 * i ich suma – limonkowa strzałka albo „suma = 0”).
 * Dane z lekcji: but-2-en t. top. cis −139 °C, trans −106 °C; 1,2-dichloroeten t. wrz. cis 60 °C, trans 48 °C;
 * kwas maleinowy t. top. 135 °C, fumarowy 287 °C.
 * Umowność: grupy CH₃, C₂H₅, COOH narysowane jako jeden „klocek”; długości wiązań nie w skali.
 *
 * Elementy (`parts`): "podstawniki", "wiazanie-pi", "orbitale-p", "nazwa", "nakladanie".
 * Klucze stanu (`controls` / `state` / `params`):
 *   zwiazek ("but-2-en"), obrot (0 – stopnie, 0–180),
 *   nazwy (true – false zakrywa nazwę izomeru i dane fizyczne: pytanie w kroku przewodnika).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Wzor, ciemnyTekst, clamp, kolorPierwiastka } from "./svg-wspolne";

const VB = "0 0 600 560";
const KOL_C = kolorPierwiastka("C");
const PI_KOL = "#a08bff";
const DIPOL = "#f2c14e";

type G = "H" | "CH3" | "C2H5" | "COOH" | "Cl";
const GRUPA: Record<G, { kol: string; kropka: string }> = {
  H: { kol: kolorPierwiastka("H"), kropka: kolorPierwiastka("H") },
  CH3: { kol: "#5c6075", kropka: "#9a9eb6" },
  C2H5: { kol: "#5c6075", kropka: "#9a9eb6" },
  COOH: { kol: "#9a3f3a", kropka: kolorPierwiastka("O") },
  Cl: { kol: kolorPierwiastka("Cl"), kropka: kolorPierwiastka("Cl") },
};

interface Zw {
  /** podstawniki C1 i C2: [górny, dolny] na rysunku płaskim */
  c1: [G, G];
  c2: [G, G];
  nazwa: string;
  cis?: string;
  trans?: string;
  /** dane fizyczne izomeru cis i trans */
  dane?: [string, string];
  /** opis, dlaczego brak izomerii */
  brak?: string;
}

const ZW: Record<string, Zw> = {
  "but-2-en": { c1: ["CH3", "H"], c2: ["CH3", "H"], nazwa: "but-2-en", cis: "cis-but-2-en", trans: "trans-but-2-en", dane: ["t. top. −139 °C", "t. top. −106 °C"] },
  "but-1-en": { c1: ["H", "H"], c2: ["C2H5", "H"], nazwa: "but-1-en", brak: "przy C1 dwa jednakowe atomy H" },
  "2-metylopropen": { c1: ["H", "H"], c2: ["CH3", "CH3"], nazwa: "2-metylopropen", brak: "przy C1 dwa H, przy C2 dwie grupy CH₃" },
  kwas: { c1: ["COOH", "H"], c2: ["COOH", "H"], nazwa: "kwas but-2-enodiowy", cis: "kwas maleinowy (cis)", trans: "kwas fumarowy (trans)", dane: ["t. top. 135 °C", "t. top. 287 °C"] },
  dichloroeten: { c1: ["Cl", "H"], c2: ["Cl", "H"], nazwa: "1,2-dichloroeten", cis: "cis-1,2-dichloroeten", trans: "trans-1,2-dichloroeten", dane: ["t. wrz. 60 °C, cząsteczka polarna", "t. wrz. 48 °C, cząsteczka niepolarna"] },
};

/* rysunek płaski */
const C1X = 112;
const C2X = 206;
const CY = 238;
const L = 64;
/* widok wzdłuż osi */
const EX = 452;
const EY = 246;

function szerChipa(g: G): number {
  const n = g.replace(/\d/g, "").length + (g.match(/\d/g)?.length ?? 0) * 0.6;
  return g === "H" ? 34 : 22 + n * 15;
}

/** Podstawnik na rysunku płaskim: kulka H albo „klocek” grupy z napisem. */
function Chip({ x, y, g, s = 1, op = 1 }: { x: number; y: number; g: G; s?: number; op?: number }) {
  const kol = GRUPA[g].kol;
  const txt = ciemnyTekst(kol) ? C.ink : C.text;
  if (g === "H")
    return (
      <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
        <circle r={17} fill={kol} stroke="rgba(255,255,255,0.4)" strokeWidth={1.2} />
        <text y={8} textAnchor="middle" fontSize={23} fontWeight={700} fill={C.ink} fontFamily={FONT}>
          H
        </text>
      </g>
    );
  const w = szerChipa(g);
  return (
    <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-18} width={w} height={36} rx={18} fill={kol} stroke="rgba(255,255,255,0.4)" strokeWidth={1.2} />
      <Wzor x={0} y={8} s={g} size={23} anchor="middle" color={txt} weight={700} />
    </g>
  );
}

function Strzalka({ x1, y1, x2, y2, kol, w = 3 }: { x1: number; y1: number; x2: number; y2: number; kol: string; w?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy) || 1;
  const ux = dx / d;
  const uy = dy / d;
  const g = 11;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - ux * g} y2={y2 - uy * g} stroke={kol} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${x2 - ux * g - uy * 6},${y2 - uy * g + ux * 6} L${x2 - ux * g + uy * 6},${y2 - uy * g - ux * 6} Z`} fill={kol} />
    </g>
  );
}

/** płat orbitalu p: elipsa od środka w kierunku kąta `a` (radiany, od osi x w górę) */
function Plat({ a, dl, sz, fill, op, stroke }: { a: number; dl: number; sz: number; fill: string; op: number; stroke?: string }) {
  const deg = (-a * 180) / Math.PI;
  return (
    <g transform={`translate(${EX} ${EY}) rotate(${deg})`} opacity={op}>
      <ellipse cx={dl / 2 + 4} cy={0} rx={dl / 2} ry={sz} fill={fill} stroke={stroke} strokeWidth={stroke ? 1.6 : 0} />
      <ellipse cx={-(dl / 2 + 4)} cy={0} rx={dl / 2} ry={sz} fill={fill} stroke={stroke} strokeWidth={stroke ? 1.6 : 0} />
    </g>
  );
}

export default function IzomeriaCisTrans() {
  const scene = useScene();
  const klucz = String(useSceneValue("zwiazek", "but-2-en"));
  const obrotIn = Number(useSceneValue("obrot", 0));
  const nazwy = useSceneValue<unknown>("nazwy", true) !== false;
  const [thDeg = 0] = useTween([clamp(Number.isFinite(obrotIn) ? obrotIn : 0, 0, 180)], 7, scene.motion > 0);

  const z = ZW[klucz] ?? ZW["but-2-en"]!;
  const th = (thDeg * Math.PI) / 180;
  const cs = Math.cos(th);
  const sn = Math.sin(th);
  const nak = Math.abs(cs);
  const brakIzomerii = z.c1[0] === z.c1[1] || z.c2[0] === z.c2[1];
  const plaska = sn < 0.05;
  const poObrocie = cs < 0;

  /* ── rysunek płaski: podstawniki C1 (stałe) i C2 (obrócone wokół osi) ── */
  // odległość środka „klocka” od końca wiązania: szerszy klocek dalej, gdy wiązanie biegnie w poziomie
  const odst = (g: G, ux: number) => 18 + Math.abs(ux) * Math.max(0, szerChipa(g) / 2 - 17);
  const lewe = z.c1.map((g, i) => {
    const w = i === 0 ? 0.866 : -0.866;
    const ex = C1X - 0.5 * L;
    const ey = CY - w * L;
    const k = Math.hypot(0.5, w);
    const d = odst(g, 0.5 / k);
    return { g, x: ex - (0.5 / k) * d, y: ey - (w / k) * d, bx: ex, by: ey };
  });
  const prawe = z.c2.map((g, i) => {
    const znak = i === 0 ? 1 : -1;
    const w = znak * 0.866 * cs; // składowa w płaszczyźnie ekranu
    const glab = znak * sn; // > 0 – do patrzącego
    const ex = C2X + 0.5 * L;
    const ey = CY - w * L;
    const k = Math.hypot(0.5, w);
    const d = odst(g, 0.5 / k);
    return { g, x: ex + (0.5 / k) * d, y: ey - (w / k) * d, bx: ex, by: ey, glab };
  });
  const prawePorz = [...prawe].sort((a, b) => a.glab - b.glab);

  /* ── nazwa i stan ── */
  let tytul: string;
  let tytulKol: string = C.accent;
  if (!nazwy) {
    tytul = "jaki to izomer?";
    tytulKol = C.muted;
  } else if (brakIzomerii) tytul = z.nazwa;
  else if (plaska) tytul = poObrocie ? z.trans! : z.cis!;
  else {
    tytul = `${z.nazwa} – skręcony`;
    tytulKol = C.plus;
  }

  let stan: string;
  if (thDeg < 3) stan = "wiązanie π całe – cząsteczka płaska";
  else if (thDeg < 80) stan = "orbitale p rozchodzą się – π słabnie";
  else if (thDeg <= 100) stan = "wiązanie π zerwane";
  else if (thDeg < 177) stan = "orbitale p znów się zbliżają";
  else stan = "wiązanie π znów całe";

  const linie: { t: string; kol: string }[] = [];
  if (plaska && nazwy) {
    if (brakIzomerii) {
      if (poObrocie) {
        linie.push({ t: "ta sama cząsteczka: brak cis–trans", kol: C.accent });
        linie.push({ t: z.brak ?? "", kol: C.text });
      } else linie.push({ t: "czy obrót o 180° da inną cząsteczkę?", kol: C.muted });
    } else if (z.dane) {
      linie.push({ t: poObrocie ? z.dane[1] : z.dane[0], kol: C.text });
      linie.push({ t: poObrocie ? "inny związek niż izomer cis" : "obróć prawą połowę o 180°", kol: C.muted });
    }
  } else if (!plaska) {
    linie.push({ t: "do skręcenia trzeba zerwać wiązanie π", kol: C.muted });
  }

  const dipol = klucz === "dichloroeten" && plaska;

  /* ── widok wzdłuż osi ── */
  const R_PRZOD = 62;
  const R_TYL = 104;
  const tyl = z.c2.map((g, i) => {
    const a = th + (i === 0 ? 0 : Math.PI);
    return { g, x: EX + Math.cos(a) * R_TYL, y: EY - Math.sin(a) * R_TYL, x0: EX + Math.cos(a) * 26, y0: EY - Math.sin(a) * 26 };
  });
  const przod = z.c1.map((g, i) => ({ g, x: EX + (i === 0 ? R_PRZOD : -R_PRZOD), y: EY }));

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${z.nazwa}: prawa połowa obrócona o ${Math.round(thDeg)}°. Nakładanie orbitali p ${Math.round(nak * 100)} %. ${stan}.`}>
      {/* nazwa */}
      <SvgPart id="nazwa" anchor={[578, 78]}>
        <text x={300} y={46} textAnchor="middle" fontSize={30} fontWeight={750} fill={tytulKol} fontFamily={FONT}>
          {tytul}
        </text>
      </SvgPart>
      <text x={300} y={80} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
        obrót prawej połowy wokół osi C=C: {Math.round(thDeg)}°
      </text>

      {/* podpisy widoków */}
      <text x={158} y={124} textAnchor="middle" fontSize={21} fill={C.dim} fontFamily={FONT}>
        rysunek płaski
      </text>
      <text x={EX} y={124} textAnchor="middle" fontSize={21} fill={C.dim} fontFamily={FONT}>
        wzdłuż osi C=C
      </text>
      <line x1={326} y1={110} x2={326} y2={372} stroke={C.line} strokeWidth={1.5} />

      {/* ── rysunek płaski ── */}
      {/* wiązania do podstawników */}
      {lewe.map((p, i) => (
        <line key={`l${i}`} x1={C1X} y1={CY} x2={p.bx} y2={p.by} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
      ))}
      {prawePorz.map((p, i) => (
        <line key={`r${i}`} x1={C2X} y1={CY} x2={p.bx} y2={p.by} stroke="rgba(255,255,255,0.6)" strokeWidth={3} opacity={0.55 + 0.45 * (p.glab + 1) / 2} />
      ))}
      {/* σ */}
      <line x1={C1X} y1={CY + 5} x2={C2X} y2={CY + 5} stroke="rgba(255,255,255,0.7)" strokeWidth={3.2} />
      <SvgPart id="wiazanie-pi" anchor={[(C1X + C2X) / 2, CY - 36]}>
        <line
          x1={C1X}
          y1={CY - 6}
          x2={C2X}
          y2={CY - 6}
          stroke={PI_KOL}
          strokeWidth={3.2}
          opacity={0.25 + 0.75 * nak}
          strokeDasharray={nak < 0.2 ? "5 6" : undefined}
        />
      </SvgPart>
      {[C1X, C2X].map((x, i) => (
        <g key={`c${i}`}>
          <circle cx={x} cy={CY} r={21} fill={KOL_C} stroke="rgba(255,255,255,0.45)" strokeWidth={1.4} />
          <text x={x} y={CY + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.text} fontFamily={FONT}>
            C
          </text>
          <text x={x + (i === 0 ? 4 : -4)} y={CY + 50} textAnchor="middle" fontSize={20} fill={C.dim} fontFamily={FONT}>
            C{i + 1}
          </text>
        </g>
      ))}
      <SvgPart id="podstawniki" anchor={[294, 196]}>
        {lewe.map((p, i) => (
          <Chip key={`gl${i}`} x={p.x} y={p.y} g={p.g} />
        ))}
        {prawePorz.map((p, i) => (
          <Chip key={`gr${i}`} x={p.x} y={p.y} g={p.g} s={1 + 0.12 * p.glab} op={0.5 + 0.5 * (p.glab + 1) / 2} />
        ))}
      </SvgPart>
      {dipol && (
        <g>
          {[...lewe, ...prawe]
            .filter((p) => p.g === "Cl")
            .map((p, i) => {
              const cx = p.bx < 160 ? C1X : C2X;
              const dx = p.bx - cx;
              const dy = p.by - CY;
              const d = Math.hypot(dx, dy) || 1;
              const nx = -dy / d;
              const ny = dx / d;
              const o = 13;
              return <Strzalka key={`d${i}`} x1={cx + (dx / d) * 18 + nx * o} y1={CY + (dy / d) * 18 + ny * o} x2={cx + (dx / d) * 52 + nx * o} y2={CY + (dy / d) * 52 + ny * o} kol={DIPOL} w={2.6} />;
            })}
          {/* suma przesunięć: w cis obie strzałki mają składową „w górę” (ku atomom Cl) – suma w górę */}
          {poObrocie ? (
            <text x={(C1X + C2X) / 2} y={CY - 44} textAnchor="middle" fontSize={21} fontWeight={650} fill={C.accent} fontFamily={FONT}>
              suma = 0
            </text>
          ) : (
            <Strzalka x1={(C1X + C2X) / 2} y1={CY - 20} x2={(C1X + C2X) / 2} y2={CY - 84} kol={C.accent} w={3.4} />
          )}
        </g>
      )}

      {/* ── widok wzdłuż osi C=C ── */}
      <line x1={334} y1={EY} x2={590} y2={EY} stroke={C.line} strokeWidth={1.4} strokeDasharray="4 6" />
      <SvgPart id="orbitale-p" anchor={[578, 340]}>
        {/* orbital p atomu C2 (z tyłu) – obraca się razem z jego podstawnikami */}
        <Plat a={th + Math.PI / 2} dl={84} sz={25} fill={PI_KOL} op={0.3} stroke={PI_KOL} />
      </SvgPart>
      <circle cx={EX} cy={EY} r={26} fill="#1c1b2c" stroke="#8a8da3" strokeWidth={2} />
      {tyl.map((p, i) => (
        <g key={`t${i}`}>
          <line x1={p.x0} y1={p.y0} x2={p.x} y2={p.y} stroke="rgba(255,255,255,0.4)" strokeWidth={2.6} />
          <circle cx={p.x} cy={p.y} r={p.g === "H" ? 9 : 12} fill={GRUPA[p.g].kropka} stroke="rgba(255,255,255,0.4)" strokeWidth={1.2} opacity={0.75} />
        </g>
      ))}
      {przod.map((p, i) => (
        <g key={`p${i}`}>
          <line x1={EX} y1={EY} x2={p.x} y2={p.y} stroke="rgba(255,255,255,0.75)" strokeWidth={3.4} />
          <circle cx={p.x} cy={p.y} r={p.g === "H" ? 12 : 15} fill={GRUPA[p.g].kropka} stroke="rgba(255,255,255,0.5)" strokeWidth={1.4} />
        </g>
      ))}
      {/* orbital p atomu C1 (z przodu) – nieruchomy, prostopadły do płaszczyzny */}
      <Plat a={Math.PI / 2} dl={72} sz={17} fill={PI_KOL} op={0.82} />
      <circle cx={EX} cy={EY} r={14} fill={KOL_C} stroke="rgba(255,255,255,0.5)" strokeWidth={1.4} />

      {/* ── nakładanie orbitali p ── */}
      <SvgPart id="nakladanie" anchor={[580, 413]}>
        <text x={30} y={420} fontSize={23} fill={C.muted} fontFamily={FONT}>
          nakładanie orbitali p
        </text>
        <rect x={300} y={402} width={170} height={24} rx={12} fill="rgba(255,255,255,0.06)" stroke={C.line} />
        <rect x={300} y={402} width={Math.max(0, 170 * nak)} height={24} rx={12} fill={PI_KOL} opacity={0.85} />
        <text x={552} y={421} textAnchor="end" fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {Math.round(nak * 100)} %
        </text>
      </SvgPart>
      <text x={30} y={466} fontSize={25} fontWeight={700} fill={nak < 0.2 ? C.plus : C.text} fontFamily={FONT}>
        {stan}
      </text>
      {linie.map((l, i) => (
        <text key={i} x={30} y={506 + i * 34} fontSize={23} fontWeight={i === 1 && l.kol === C.accent ? 650 : 500} fill={l.kol} fontFamily={FONT}>
          {l.t}
        </text>
      ))}
    </SvgStage>
  );
}
