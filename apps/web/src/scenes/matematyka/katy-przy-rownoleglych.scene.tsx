/**
 * Kąty przy prostych równoległych przeciętych sieczną (SVG, kl. VI).
 *
 * Dwie proste a i b przecięte sieczną c (albo – `skrzyzowania: 1` – same dwie przecinające się proste a i c).
 * Sieczną obraca się za kropkę na jej końcu (albo suwakiem `kat`). Kąty liczone z modelu: przy górnym skrzyżowaniu
 * kąt „prawy górny” ma tyle, ile wynosi `kat`; przy dolnym – tyle samo, gdy proste są równoległe, a o 15° mniej,
 * gdy przełącznik `rownolegle` jest wyłączony (dolna prosta się odchyla).
 * Numeracja kątów: górne skrzyżowanie 1 – prawy górny, 2 – lewy górny, 3 – lewy dolny, 4 – prawy dolny; dolne
 * skrzyżowanie 5–8 w tej samej kolejności. Kąty 3, 4, 5, 6 leżą między prostymi (wewnętrzne).
 *
 * `para` podświetla wybrany kąt (`wybrany`, klik w kąt też go wybiera) i jego partnera:
 *   "przylegle"       – dwa kąty obok (suma 180°; działa zawsze, także przy prostych nierównoległych),
 *   "wierzcholkowe"   – kąt naprzeciwko (równy; też zawsze),
 *   "odpowiadajace"   – to samo miejsce na drugim skrzyżowaniu, litera F (równe tylko przy prostych równoległych),
 *   "naprzemianlegle" – drugie skrzyżowanie, przeciwna strona siecznej: wewnętrzne (litera Z) albo zewnętrzne
 *                       (równe tylko przy a ∥ b).
 * `zagadka`: znany jest tylko kąt `znany`, reszta to „?”; `odkryj` (0–3) odsłania po kolei: wierzchołkowy,
 * przyległe, całe drugie skrzyżowanie (tylko przy a ∥ b). Klik w „?” odsłania pojedynczy kąt (lokalnie, do zmiany kroku).
 *
 * Kolory: kąty ostre – błękit (K.a), rozwarte – fiolet (K.b), wybrana para – akcent, para nierówna – róż (P.warn).
 *
 * Elementy (id → YAML `parts`): "prosta-a", "prosta-b", "sieczna", "katy", "litera", "odczyt".
 * Stan (`controls` / `state` / `params`):
 *   kat (30–150, stopnie: kąt 1 przy górnym skrzyżowaniu), rownolegle (bool, domyślnie true),
 *   skrzyzowania (1 | 2, domyślnie 2), para ("wszystkie" | "przylegle" | "wierzcholkowe" | "odpowiadajace" |
 *   "naprzemianlegle"), wybrany (1–8), litery (bool – α, β, γ, δ przy jednym skrzyżowaniu; domyślnie true),
 *   zagadka (bool), znany (1–8), odkryj (0–3).
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { K, arcPath, clamp, dirDeg, lineHit, polar, rad, sectorPath, useSmooth, useSvgDrag, type Pt } from "./katy-wspolne";

const H = 420;
const TILT = 15; // o tyle stopni odchyla się prosta b, gdy proste nie są równoległe
const PARY = ["wszystkie", "przylegle", "wierzcholkowe", "odpowiadajace", "naprzemianlegle"] as const;
type Para = (typeof PARY)[number];
const GREK = ["α", "β", "γ", "δ"];

interface Kat {
  n: number; // 1–8
  i: number; // 0–3: pg, lg, ld, pd
  dol: boolean; // dolne skrzyżowanie
  c: Pt;
  a0: number;
  a1: number;
  val: number;
}

export default function KatyPrzyRownoleglych() {
  const scene = useScene();
  const motion = scene.motion !== 0;
  const dwa = Number(useSceneValue("skrzyzowania", 2)) !== 1;
  const katRaw = Number(useSceneValue("kat", 65));
  const katN = Math.round(clamp(Number.isFinite(katRaw) ? katRaw : 65, 30, 150));
  const rownolegle = useSceneValue<boolean>("rownolegle", true) !== false || !dwa;
  const paraRaw = String(useSceneValue("para", "wszystkie"));
  let para: Para = (PARY as readonly string[]).includes(paraRaw) ? (paraRaw as Para) : "wszystkie";
  if (!dwa && (para === "odpowiadajace" || para === "naprzemianlegle")) para = "wszystkie";
  const maxN = dwa ? 8 : 4;
  const wybrany = Math.round(clamp(Number(useSceneValue("wybrany", 1)) || 1, 1, maxN));
  const litery = useSceneValue<boolean>("litery", true) !== false && !dwa;
  const zagadka = !!useSceneValue("zagadka", false);
  const znany = Math.round(clamp(Number(useSceneValue("znany", 1)) || 1, 1, maxN));
  const odkryj = Math.round(clamp(Number(useSceneValue("odkryj", 0)) || 0, 0, 3));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 580;
  const fs = narrow ? 17 : 15.5;

  const kat = useSmooth(katN, 12, motion);
  const tiltN = rownolegle ? 0 : TILT;
  const tilt = useSmooth(tiltN, 6, motion);

  // odsłonięte klikiem „?” (zagadka) – wracają do zera przy zmianie kroku albo ustawień
  const [klik, setKlik] = useState<number[]>([]);
  useEffect(() => setKlik([]), [scene.step, znany, odkryj, katN, rownolegle, zagadka]);

  /* ── geometria ── */
  const yA = dwa ? 112 : 178;
  const yB = 258;
  const M: Pt = dwa ? { x: W / 2, y: (yA + yB) / 2 } : { x: W / 2, y: yA };
  const dir: Pt = { x: Math.cos(rad(kat)), y: -Math.sin(rad(kat)) };
  const Pa = dwa ? (lineHit(M, dir, { x: 0, y: yA }, { x: 1, y: 0 }) ?? { x: M.x, y: yA }) : M;
  const bDir: Pt = { x: Math.cos(rad(tilt)), y: -Math.sin(rad(tilt)) };
  const Pb = lineHit(M, dir, { x: W / 2, y: yB }, bDir) ?? { x: M.x, y: yB };
  const half = W / 2 - 20;
  const ext = dwa ? 64 : Math.min(150, half - 10);
  const top = { x: Pa.x + dir.x * ext, y: Pa.y + dir.y * ext };
  const bot = dwa ? { x: Pb.x - dir.x * ext, y: Pb.y - dir.y * ext } : { x: Pa.x - dir.x * ext, y: Pa.y - dir.y * ext };
  const r = dwa ? (narrow ? 30 : 34) : 52;
  const rl = r + (dwa ? (narrow ? 25 : 24) : 32);

  const drag = useSvgDrag(svgRef, (p) => {
    const a = dirDeg(M, p);
    let k = Math.round(clamp(a > 180 ? a - 180 : a, 30, 150));
    const five = Math.round(k / 5) * 5;
    if (Math.abs(k - five) <= 1) k = five; // lekki „magnes” na pełne piątki
    if (k !== katN) scene.setValue("kat", k);
  });

  /* ── osiem (albo cztery) kątów: wartości z liczb docelowych, rysunek z płynnych ── */
  const cztery = (c: Pt, base: number, baseN: number, dol: boolean): Kat[] => {
    const v = katN - baseN;
    return [
      { i: 0, a0: base, a1: kat, val: v },
      { i: 1, a0: kat, a1: base + 180, val: 180 - v },
      { i: 2, a0: base + 180, a1: kat + 180, val: v },
      { i: 3, a0: kat + 180, a1: base + 360, val: 180 - v },
    ].map((s) => ({ ...s, n: s.i + 1 + (dol ? 4 : 0), dol, c }));
  };
  const katy: Kat[] = [...cztery(Pa, 0, 0, false), ...(dwa ? cztery(Pb, tilt, tiltN, true) : [])];
  const byN = (n: number) => katy[n - 1]!;

  /* ── para do podświetlenia ── */
  const base = byN(wybrany);
  const inny = (i: number, dol: boolean) => byN(i + 1 + (dol ? 4 : 0));
  let partnerzy: Kat[] = [];
  if (!zagadka) {
    if (para === "przylegle") partnerzy = [inny((base.i + 1) % 4, base.dol), inny((base.i + 3) % 4, base.dol)];
    else if (para === "wierzcholkowe") partnerzy = [inny((base.i + 2) % 4, base.dol)];
    else if (para === "odpowiadajace") partnerzy = [inny(base.i, !base.dol)];
    else if (para === "naprzemianlegle") partnerzy = [inny((base.i + 2) % 4, !base.dol)];
  }
  const podswietl = !zagadka && para !== "wszystkie";
  const p0 = partnerzy[0];
  const rowne = p0 ? (para === "przylegle" ? base.val + p0.val === 180 : base.val === p0.val) : true;
  const wewn = (k: Kat) => (k.dol ? k.i <= 1 : k.i >= 2);

  /* ── zagadka: które kąty są widoczne ── */
  const znanyK = byN(znany);
  const widoczny = (k: Kat) => {
    if (!zagadka) return true;
    if (k.n === znany || klik.includes(k.n)) return true;
    const ten = k.dol === znanyK.dol;
    if (odkryj >= 1 && ten && k.i === (znanyK.i + 2) % 4) return true;
    if (odkryj >= 2 && ten) return true;
    if (odkryj >= 3 && rownolegle) return true;
    return false;
  };

  const wybierz = (k: Kat) => {
    if (zagadka) {
      if (!widoczny(k)) setKlik((s) => [...s, k.n]);
      return;
    }
    if (k.n !== wybrany) scene.setValue("wybrany", k.n);
  };

  const kolor = (k: Kat) => {
    if (zagadka) return k.n === znany ? P.accent : widoczny(k) ? (k.val < 90 ? K.a : k.val > 90 ? K.b : P.text) : P.dim;
    if (podswietl && (k.n === wybrany || partnerzy.includes(k))) return k.n === wybrany || rowne ? P.accent : P.warn;
    return k.val < 90 ? K.a : k.val > 90 ? K.b : P.text;
  };
  const aktywny = (k: Kat) => !podswietl || k.n === wybrany || partnerzy.includes(k);

  /* ── rysowanie jednego kąta ── */
  const rysujKat = (k: Kat) => {
    const mid = (k.a0 + k.a1) / 2;
    const span = k.a1 - k.a0;
    // dla wąskich kątów podpis odsuwa się dalej od wierzchołka
    const lr = rl + (span < 45 ? (45 - span) * 0.55 : 0);
    const lp = polar(k.c, lr, mid);
    const col = kolor(k);
    const on = aktywny(k);
    const vis = widoczny(k);
    const greek = litery ? `${GREK[k.i]} = ` : "";
    const txt = vis ? `${greek}${k.val}°` : litery ? `${GREK[k.i]} = ?` : "?";
    return (
      <g key={k.n} opacity={on ? 1 : 0.16} style={{ transition: "opacity .35s" }}>
        <path d={sectorPath(k.c, r, k.a0, k.a1)} fill={col} opacity={vis ? 0.3 : 0.12} pointerEvents="none" />
        <path d={arcPath(k.c, r, k.a0, k.a1)} fill="none" stroke={col} strokeWidth={2.6} pointerEvents="none" />
        {/* większe pole kliknięcia niż sam łuk */}
        <path
          d={sectorPath(k.c, rl + 16, k.a0, k.a1)}
          fill="transparent"
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            wybierz(k);
          }}
        />
        {(on || !narrow) && (
          <text x={lp.x} y={lp.y} textAnchor="middle" dy="0.35em" fontSize={dwa ? fs : fs + 2} fontWeight={700} fill={col} pointerEvents="none">
            {txt}
          </text>
        )}
      </g>
    );
  };

  /* ── litera F / Z (tylko dwa skrzyżowania) ── */
  let litera: string | null = null;
  if (dwa && podswietl && p0 && (para === "odpowiadajace" || (para === "naprzemianlegle" && wewn(base)))) {
    const len = Math.min(110, half * 0.45);
    const g = base.dol ? p0 : base; // kąt przy górnym skrzyżowaniu
    const d = base.dol ? base : p0; // kąt przy dolnym
    const promien = (k: Kat) => (k.i === 0 || k.i === 3 ? (k.dol ? bDir : { x: 1, y: 0 }) : k.dol ? { x: -bDir.x, y: -bDir.y } : { x: -1, y: 0 });
    const ra = promien(g);
    const rb = promien(d);
    if (para === "odpowiadajace") {
      const wGore = g.i <= 1;
      const s0 = wGore ? { x: Pa.x + dir.x * ext * 0.8, y: Pa.y + dir.y * ext * 0.8 } : Pa;
      const s1 = wGore ? Pb : { x: Pb.x - dir.x * ext * 0.8, y: Pb.y - dir.y * ext * 0.8 };
      litera = `M ${s0.x} ${s0.y} L ${s1.x} ${s1.y} M ${Pa.x} ${Pa.y} L ${Pa.x + ra.x * len} ${Pa.y + ra.y * len} M ${Pb.x} ${Pb.y} L ${Pb.x + rb.x * len} ${Pb.y + rb.y * len}`;
    } else {
      litera = `M ${Pa.x + ra.x * len} ${Pa.y + ra.y * len} L ${Pa.x} ${Pa.y} L ${Pb.x} ${Pb.y} L ${Pb.x + rb.x * len} ${Pb.y + rb.y * len}`;
    }
  }

  /* ── odczyt pod rysunkiem ── */
  let l1 = "";
  let l2 = "";
  let c1: string = P.text;
  const v1 = katN;
  const v2 = 180 - katN;
  const ostry = Math.min(v1, v2);
  const rozw = Math.max(v1, v2);
  if (zagadka) {
    const z = znanyK.val;
    const dop = 180 - z;
    if (odkryj === 0) {
      l1 = `znamy jeden kąt: ${z}°`;
      l2 = "ile mają pozostałe? kliknij „?”";
      c1 = P.accent;
    } else if (odkryj === 1) {
      l1 = `wierzchołkowy: też ${z}°`;
      l2 = "kąt naprzeciwko ma tę samą miarę";
    } else if (odkryj === 2) {
      l1 = `przyległe: 180° − ${z}° = ${dop}°`;
      l2 = dwa ? "pierwsze skrzyżowanie gotowe" : "wszystkie cztery kąty gotowe";
    } else if (!dwa) {
      l1 = `${z}° + ${dop}° + ${z}° + ${dop}° = 360°`;
      l2 = "pełny obrót wokół skrzyżowania się zgadza";
    } else if (rownolegle) {
      l1 = `drugie skrzyżowanie: ${Math.max(z, dop)}° i ${Math.min(z, dop)}°`;
      l2 = "proste równoległe – dolne skrzyżowanie to kopia";
      c1 = P.accent;
    } else {
      l1 = "drugiego skrzyżowania nie odczytamy";
      l2 = "proste nie są równoległe – kąty na dole są inne";
      c1 = P.warn;
    }
  } else if (para === "wszystkie") {
    if (!dwa) {
      l1 = `${v1}° + ${v2}° + ${v1}° + ${v2}° = 360°`;
      l2 = "dwie proste – cztery kąty, tylko dwie miary";
    } else if (rownolegle) {
      l1 = `osiem kątów, dwie miary: ${ostry}° i ${rozw}°`;
      l2 = `proste równoległe · ostry + rozwarty = ${ostry}° + ${rozw}° = 180°`;
    } else {
      l1 = "osiem kątów, cztery różne miary";
      l2 = "proste a i b nie są równoległe";
      c1 = P.warn;
    }
  } else if (p0) {
    const nazwa =
      para === "przylegle"
        ? "kąty przyległe"
        : para === "wierzcholkowe"
          ? "kąty wierzchołkowe"
          : para === "odpowiadajace"
            ? "kąty odpowiadające"
            : wewn(base)
              ? "naprzemianległe wewnętrzne"
              : "naprzemianległe zewnętrzne";
    l1 = para === "przylegle" ? `${base.val}° + ${p0.val}° = 180°` : `${base.val}° ${rowne ? "=" : "≠"} ${p0.val}°`;
    c1 = rowne ? P.accent : P.warn;
    if (!rownolegle && (para === "przylegle" || para === "wierzcholkowe")) l2 = `${nazwa} – działa i bez równoległości`;
    else if (para === "przylegle") l2 = `${nazwa} – razem kąt półpełny`;
    else if (para === "wierzcholkowe") l2 = `${nazwa} – naprzeciwko siebie`;
    else if (!rowne) l2 = `${nazwa} – równe tylko przy równoległych`;
    else if (para === "odpowiadajace") l2 = `${nazwa} – litera F`;
    else l2 = wewn(base) ? `${nazwa} – litera Z` : `${nazwa} – poza prostymi`;
  }

  const strzalka = (c: Pt, d: Pt) => {
    // znak równoległości „>” na prostej
    const n = { x: -d.y, y: d.x };
    const s = 7;
    return `M ${c.x - d.x * s + n.x * s} ${c.y - d.y * s + n.y * s} L ${c.x + d.x * s * 0.4} ${c.y + d.y * s * 0.4} L ${c.x - d.x * s - n.x * s} ${c.y - d.y * s - n.y * s}`;
  };
  const aL = { x: W / 2 - half, y: yA };
  const aR = { x: W / 2 + half, y: yA };
  const bL = { x: W / 2 - bDir.x * half, y: yB - bDir.y * half };
  const bR = { x: W / 2 + bDir.x * half, y: yB + bDir.y * half };
  const yOdczyt = dwa ? 364 : 352;
  // napisy dopasowane do szerokości (Inter: ok. 0,56 em na znak pogrubiony, 0,5 em zwykły)
  const fs1 = Math.max(16, Math.min(narrow ? 22 : 23, (W - 24) / (l1.length * 0.56)));
  const fs2 = Math.max(14, Math.min(16, (W - 20) / (l2.length * 0.5)));
  // znaki równoległości po stronie bez skrzyżowania
  const xStrA = Pa.x > W / 2 ? aL.x + 54 : aR.x - 64;
  const xStrB = Pb.x < W / 2 ? W / 2 + half - 64 : W / 2 - half + 54;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${l1}. ${l2}`} style={{ touchAction: "none" }} fontFamily={FONT}>
      <SvgPart id="prosta-a" anchor={[aL.x + 24, yA - 24]}>
        <line x1={aL.x} y1={aL.y} x2={aR.x} y2={aR.y} stroke={P.line} strokeWidth={3.5} strokeLinecap="round" />
        <text x={aR.x - 4} y={yA - 12} textAnchor="end" fontSize={fs + 1} fill={P.muted} fontStyle="italic">
          a
        </text>
        {dwa && rownolegle && <path d={strzalka({ x: xStrA, y: yA }, { x: 1, y: 0 })} fill="none" stroke={P.muted} strokeWidth={2} />}
      </SvgPart>
      {dwa && (
        <SvgPart id="prosta-b" anchor={[bL.x + 24, bL.y + 24]}>
          <line x1={bL.x} y1={bL.y} x2={bR.x} y2={bR.y} stroke={rownolegle ? P.line : P.warn} strokeWidth={3.5} strokeLinecap="round" style={{ transition: "stroke .4s" }} />
          <text x={bR.x - 4} y={bR.y - 12} textAnchor="end" fontSize={fs + 1} fill={P.muted} fontStyle="italic">
            b
          </text>
          {rownolegle && <path d={strzalka({ x: xStrB, y: yB }, { x: 1, y: 0 })} fill="none" stroke={P.muted} strokeWidth={2} />}
        </SvgPart>
      )}

      {litera && (
        <SvgPart id="litera" anchor={[Pb.x + (Pa.x > Pb.x ? -30 : 30), (Pa.y + Pb.y) / 2]}>
          <path d={litera} fill="none" stroke={rowne ? P.accent : P.warn} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.4} pointerEvents="none" />
        </SvgPart>
      )}

      <SvgPart id="katy" anchor={[Pa.x + rl + 18, Pa.y - rl + 6]}>
        {katy.map(rysujKat)}
      </SvgPart>

      <SvgPart id="sieczna" anchor={[(Pa.x + Pb.x) / 2 + (dwa ? 24 : 0), dwa ? (Pa.y + Pb.y) / 2 : Pa.y + 60]}>
        <line x1={bot.x} y1={bot.y} x2={top.x} y2={top.y} stroke={P.text} strokeWidth={3.5} strokeLinecap="round" pointerEvents="none" />
        <text x={bot.x + (kat < 90 ? 14 : -14)} y={bot.y + 4} textAnchor={kat < 90 ? "start" : "end"} fontSize={fs + 1} fill={P.muted} fontStyle="italic" pointerEvents="none">
          c
        </text>
        <g {...drag} role="button" aria-label="Obróć prostą c">
          <circle cx={top.x} cy={top.y} r={24} fill="transparent" />
          <circle cx={top.x} cy={top.y} r={10} fill={P.accent} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
        </g>
      </SvgPart>
      <circle cx={Pa.x} cy={Pa.y} r={4} fill={P.text} pointerEvents="none" />
      {dwa && <circle cx={Pb.x} cy={Pb.y} r={4} fill={P.text} pointerEvents="none" />}

      <SvgPart id="odczyt" anchor={[W / 2 - 150, yOdczyt - 6]}>
        <text x={W / 2} y={yOdczyt} textAnchor="middle" fontSize={fs1} fontWeight={700} fill={c1} pointerEvents="none">
          {l1}
        </text>
        <text x={W / 2} y={yOdczyt + 30} textAnchor="middle" fontSize={fs2} fill={P.muted} pointerEvents="none">
          {l2}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
