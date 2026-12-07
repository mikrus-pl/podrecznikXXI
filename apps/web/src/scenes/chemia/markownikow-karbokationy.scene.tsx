/**
 * Reguła Markownikowa: dwie drogi addycji elektrofilowej HX do propenu (SVG, bez three.js).
 * Zespół: C3b (chemia LO kl. III, zakres rozszerzony) – lekcja `alkeny-regula-markownikowa-alkiny-i-polimeryzacja`.
 *
 * U góry przebieg reakcji dla wybranej drogi (`droga`), na dole wykres energii obu dróg naraz.
 *   "c1" – H⁺ przyłącza się do C1 (atomu C wiązania podwójnego związanego z większą liczbą atomów H): powstaje
 *          karbokation II-rzędowy CH₃–C⁺H–CH₃ (ładunek przy atomie C związanym z dwiema grupami alkilowymi),
 *   "c2" – H⁺ przyłącza się do C2: powstaje karbokation I-rzędowy ⁺CH₂–CH₂–CH₃ (jedna grupa alkilowa).
 * Strzałki przy karbokationie: grupy alkilowe przesuwają gęstość elektronową w stronę atomu C⁺ (efekt +I)
 * i rozpraszają ładunek – im więcej grup, tym trwalszy karbokation i tym niższa bariera (Eₐ) pierwszego etapu.
 * Suwak `postep` (0–1) przesuwa kropkę po krzywej energii wybranej drogi i zmienia etap rysunku:
 *   < 0,35 – substraty (przerywana strzałka: dokąd idzie H⁺), 0,35–0,72 – karbokation i anion X⁻ (albo H₂O),
 *   ≥ 0,72 – produkt. Wykres jest jakościowy (umowna skala energii): karbokation leży wyżej niż substraty, bariera
 *   drogi I-rzędowej jest wyraźnie wyższa, produkty mają zbliżoną energię.
 * Odczynnik (`odczynnik`): "HBr" (lekcja: 2-bromopropan / 1-bromopropan), "HCl" (2-chloropropan / 1-chloropropan),
 *   "H2O" (uwodnienie wobec H⁺: propan-2-ol / propan-1-ol; H⁺ wraca do roztworu).
 *
 * Elementy (`parts`): "alken", "elektrofil", "karbokation", "wykres-energii", "produkt".
 * Klucze stanu (`controls` / `state` / `params`): droga ("c1"), postep (0), odczynnik ("HBr").
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp } from "./svg-wspolne";
import { Tx, szer } from "./wieza-destylacyjna-i-spalanie-wspolne";

const VB = "0 0 600 620";
const FS = 34;

/* ── wykres energii ── */
const WX0 = 70;
const WX1 = 570;
const WY0 = 546; // E = 0
const WH = 222;
const KLUCZE = [0, 0.3, 0.5, 0.65, 1];
const E_GLOWNA = [0.5, 0.74, 0.56, 0.6, 0.12];
const E_UBOCZNA = [0.5, 0.97, 0.85, 0.88, 0.17];

function energia(e: number[], s: number): number {
  const x = clamp(s, 0, 1);
  for (let i = 0; i < KLUCZE.length - 1; i++) {
    const a = KLUCZE[i]!;
    const b = KLUCZE[i + 1]!;
    if (x <= b) {
      const t = (x - a) / (b - a);
      const k = (1 - Math.cos(Math.PI * t)) / 2;
      return e[i]! + (e[i + 1]! - e[i]!) * k;
    }
  }
  return e[e.length - 1]!;
}
const px = (s: number) => WX0 + (WX1 - WX0) * s;
const py = (E: number) => WY0 - E * WH;
function sciezka(e: number[]): string {
  let d = "";
  for (let i = 0; i <= 100; i++) {
    const s = i / 100;
    d += `${i ? "L" : "M"}${px(s).toFixed(1)},${py(energia(e, s)).toFixed(1)} `;
  }
  return d;
}

interface Odcz {
  hx: string; // napis cząsteczki
  x: string; // nukleofil w produkcie (podstawnik)
  anion: string;
  glowny: string;
  uboczny: string;
}
const ODCZ: Record<string, Odcz> = {
  HBr: { hx: "H–Br", x: "Br", anion: "Br^{−}", glowny: "2-bromopropan", uboczny: "1-bromopropan" },
  HCl: { hx: "H–Cl", x: "Cl", anion: "Cl^{−}", glowny: "2-chloropropan", uboczny: "1-chloropropan" },
  H2O: { hx: "H_{2}O (H^{+})", x: "OH", anion: "H_{2}O", glowny: "propan-2-ol", uboczny: "propan-1-ol" },
};

/** szerokość napisu z indeksami – wielkie litery są szersze niż średnia (`szer` je zaniża) */
function szerWzoru(s: string, size: number): number {
  const czysty = s.replace(/[_^]\{([^}]*)\}/g, (_, x: string) => "\u0001".repeat(x.length));
  let w = 0;
  for (const ch of czysty) w += ch === "\u0001" ? 0.45 : /[A-Z]/.test(ch) ? 0.72 : /[=–]/.test(ch) ? 0.62 : 0.56;
  return w * size;
}

/** układa napisy w rząd wyśrodkowany na `cx`; zwraca środki kolejnych kawałków */
function rzad(t: string[], cx: number, size: number): { x: number[]; w: number[]; x0: number } {
  const gap = size * 0.16;
  const w = t.map((s) => szerWzoru(s, size));
  const tot = w.reduce((a, b) => a + b, 0) + gap * (t.length - 1);
  let x = cx - tot / 2;
  const xs: number[] = [];
  for (const wi of w) {
    xs.push(x + wi / 2);
    x += wi + gap;
  }
  return { x: xs, w, x0: cx - tot / 2 };
}

function Strz({ x1, y1, x2, y2, kol, w = 2.6, dash }: { x1: number; y1: number; x2: number; y2: number; kol: string; w?: number; dash?: string }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy) || 1;
  const ux = dx / d;
  const uy = dy / d;
  const g = 10;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - ux * g} y2={y2 - uy * g} stroke={kol} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M${x2},${y2} L${x2 - ux * g - uy * 5.5},${y2 - uy * g + ux * 5.5} L${x2 - ux * g + uy * 5.5},${y2 - uy * g - ux * 5.5} Z`} fill={kol} />
    </g>
  );
}

function Plus({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} fill={C.ink} stroke={C.plus} strokeWidth={2} />
      <text x={x} y={y + 7} textAnchor="middle" fontSize={21} fontWeight={800} fill={C.plus} fontFamily={FONT}>
        +
      </text>
    </g>
  );
}

export default function MarkownikowKarbokationy() {
  const scene = useScene();
  const droga = String(useSceneValue("droga", "c1")) === "c2" ? "c2" : "c1";
  const postepIn = Number(useSceneValue("postep", 0));
  const klucz = String(useSceneValue("odczynnik", "HBr"));
  const [s = 0] = useTween([clamp(Number.isFinite(postepIn) ? postepIn : 0, 0, 1)], 5, scene.motion > 0);
  const o = ODCZ[klucz] ?? ODCZ.HBr!;
  const glowna = droga === "c1";
  const etap = s < 0.35 ? 0 : s < 0.72 ? 1 : 2;
  const E = glowna ? E_GLOWNA : E_UBOCZNA;
  const kol = glowna ? C.accent : C.plus;

  /* ── rysunek przebiegu ── */
  const Y = 176;
  let tokeny: string[];
  if (etap === 0) tokeny = ["CH_{2}", "=", "CH", "–", "CH_{3}"];
  else if (glowna) tokeny = ["CH_{3}", "–", "CH", "–", "CH_{3}"];
  else tokeny = ["CH_{2}", "–", "CH_{2}", "–", "CH_{3}"];
  const cxRys = etap === 0 ? 206 : etap === 1 ? 236 : 300;
  const r = rzad(tokeny, cxRys, FS);
  const xC1 = r.x[0]!;
  const xC2 = r.x[2]!;
  const xC3 = r.x[4]!;
  const xPlus = glowna ? xC2 : xC1;

  const rys: ReactElement[] = tokeny.map((t, i) => (
    <Tx key={i} x={r.x[i]!} y={Y} s={t} size={FS} anchor="middle" weight={650} color={i % 2 ? C.muted : C.text} />
  ));

  // HX / anion
  const xHX = 470;
  const elektrofil: ReactElement[] = [];
  if (etap === 0) {
    elektrofil.push(<Tx key="hx" x={xHX} y={Y} s={o.hx} size={klucz === "H2O" ? 28 : FS} anchor="middle" weight={650} />);
    if (klucz !== "H2O") {
      const wH = szer("H", FS);
      const x0 = xHX - szer(o.hx, FS) / 2;
      elektrofil.push(
        <text key="d1" x={x0 + wH / 2} y={Y - 36} textAnchor="middle" fontSize={21} fill={C.plus} fontFamily={FONT}>
          δ+
        </text>,
        <text key="d2" x={xHX + szer(o.hx, FS) / 2 - szer(o.x, FS) / 2} y={Y - 36} textAnchor="middle" fontSize={21} fill={C.minus} fontFamily={FONT}>
          δ−
        </text>,
      );
    }
    // dokąd idzie H⁺
    const cel = glowna ? xC1 : xC2;
    const xs = xHX - szer(o.hx, klucz === "H2O" ? 28 : FS) / 2 + 8;
    elektrofil.push(
      <path key="luk" d={`M${xs},${Y + 16} Q${(xs + cel) / 2},${Y + 92} ${cel + 4},${Y + 22}`} fill="none" stroke={kol} strokeWidth={2.6} strokeDasharray="7 6" />,
      <Strz key="grot" x1={cel + 16} y1={Y + 44} x2={cel + 3} y2={Y + 22} kol={kol} />,
      <text key="hp" x={(xs + cel) / 2} y={Y + 92} textAnchor="middle" fontSize={23} fontWeight={700} fill={kol} fontFamily={FONT}>
        H⁺ → C{glowna ? 1 : 2}
      </text>,
    );
  } else if (etap === 1) {
    elektrofil.push(<Tx key="an" x={xHX + 34} y={Y} s={o.anion} size={FS} anchor="middle" weight={650} color={klucz === "H2O" ? C.text : C.minus} />);
  }

  const karbokation: ReactElement[] = [];
  if (etap === 1) {
    karbokation.push(<Plus key="p" x={xPlus + 2} y={Y - 44} />);
    const yA = Y + 26;
    if (glowna) {
      karbokation.push(
        <Strz key="a1" x1={xC1 - 8} y1={yA} x2={xC2 - 22} y2={yA} kol={C.light} />,
        <Strz key="a2" x1={xC3 + 8} y1={yA} x2={xC2 + 22} y2={yA} kol={C.light} />,
      );
    } else {
      karbokation.push(<Strz key="a1" x1={xC3 + 8} y1={yA} x2={xC1 + 26} y2={yA} kol={C.light} />);
    }
    karbokation.push(
      <text key="opis" x={300} y={Y + 72} textAnchor="middle" fontSize={23} fontWeight={650} fill={kol} fontFamily={FONT}>
        {glowna ? "karbokation II-rzędowy: 2 grupy CH₃ przy C⁺" : "karbokation I-rzędowy: 1 grupa alkilowa"}
      </text>,
    );
  }

  let podstawnik: ReactElement | null = null;
  if (etap === 2) {
    const xs = glowna ? xC2 : xC1;
    podstawnik = (
      <g>
        <line x1={xs} y1={Y - 30} x2={xs} y2={Y - 52} stroke={C.muted} strokeWidth={2.6} />
        <Tx x={xs} y={Y - 60} s={o.x} size={FS} anchor="middle" weight={700} color={kol} />
      </g>
    );
  }

  /* ── locanty ── */
  // lokanty nad wzorem (pod wzorem biegnie strzałka H⁺)
  const lok =
    etap === 0
      ? [
          [xC1, "C1"],
          [xC2, "C2"],
          [xC3, "C3"],
        ]
      : [];

  /* ── wykres ── */
  const kx = px(s);
  const ky = py(energia(E, s));
  const tsG = { x: px(0.3), y: py(E_GLOWNA[1]!) };
  const tsU = { x: px(0.3), y: py(E_UBOCZNA[1]!) };
  const ySub = py(E_GLOWNA[0]!);
  const ts = glowna ? tsG : tsU;

  let wynik: { t: string; kol: string };
  if (etap === 2) wynik = glowna ? { t: `produkt główny: ${o.glowny}`, kol: C.accent } : { t: `produkt uboczny: ${o.uboczny} (śladowo)`, kol: C.plus };
  else wynik = { t: "trwałość karbokationów: 3° > 2° > 1°", kol: C.muted };

  return (
    <SvgStage
      viewBox={VB}
      role="img"
      aria-label={`Addycja ${klucz} do propenu, droga przez karbokation ${glowna ? "II" : "I"}-rzędowy. ${wynik.t}.`}
    >
      <text x={300} y={40} textAnchor="middle" fontSize={25} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {glowna ? "droga 1: H⁺ do C1 (więcej atomów H)" : "droga 2: H⁺ do C2 (mniej atomów H)"}
      </text>

      <SvgPart id="alken" anchor={[r.x0 - 26, Y - 12]}>
        {rys}
        {podstawnik}
        {lok.map(([x, t]) => (
          <text key={String(t)} x={Number(x)} y={Y - 42} textAnchor="middle" fontSize={20} fill={C.dim} fontFamily={FONT}>
            {String(t)}
          </text>
        ))}
      </SvgPart>
      <SvgPart id="elektrofil" anchor={[xHX + 70, Y - 50]}>{elektrofil}</SvgPart>
      <SvgPart id="karbokation" anchor={[xPlus + 34, Y - 64]}>{karbokation}</SvgPart>

      {/* wykres energii */}
      <SvgPart id="wykres-energii" anchor={[WX0 - 30, WY0 - WH - 6]}>
        <line x1={WX0} y1={WY0} x2={WX0} y2={WY0 - WH - 18} stroke={C.dim} strokeWidth={2} />
        <line x1={WX0} y1={WY0} x2={WX1} y2={WY0} stroke={C.dim} strokeWidth={2} />
        <text x={WX0 - 12} y={WY0 - WH - 24} fontSize={21} fill={C.muted} fontFamily={FONT}>
          energia
        </text>
        <text x={WX1} y={WY0 + 30} textAnchor="end" fontSize={21} fill={C.muted} fontFamily={FONT}>
          przebieg reakcji →
        </text>
        <path d={sciezka(E_UBOCZNA)} fill="none" stroke={C.plus} strokeWidth={glowna ? 2.2 : 4} opacity={glowna ? 0.5 : 1} strokeLinejoin="round" />
        <path d={sciezka(E_GLOWNA)} fill="none" stroke={C.accent} strokeWidth={glowna ? 4 : 2.2} opacity={glowna ? 1 : 0.5} strokeLinejoin="round" />
        <text x={px(0.5)} y={py(E_UBOCZNA[2]!) - 30} textAnchor="middle" fontSize={21} fill={C.plus} fontFamily={FONT}>
          karbokation I-rz.
        </text>
        <text x={px(0.5)} y={py(E_GLOWNA[2]!) + 32} textAnchor="middle" fontSize={21} fill={C.accent} fontFamily={FONT}>
          karbokation II-rz.
        </text>
        {/* bariera pierwszego etapu */}
        <line x1={px(0.02)} y1={ySub} x2={ts.x + 6} y2={ySub} stroke={C.dim} strokeWidth={1.6} strokeDasharray="5 5" />
        <Strz x1={ts.x - 40} y1={ySub} x2={ts.x - 40} y2={ts.y + 3} kol={kol} w={2.2} />
        <text x={ts.x - 50} y={(ySub + ts.y) / 2 + 8} textAnchor="end" fontSize={22} fontWeight={700} fill={kol} fontFamily={FONT}>
          Eₐ
        </text>
        <text x={px(0.02)} y={ySub + 30} fontSize={20} fill={C.dim} fontFamily={FONT}>
          substraty
        </text>
        <text x={px(0.98)} y={py(E_GLOWNA[4]!) + 30} textAnchor="end" fontSize={20} fill={C.dim} fontFamily={FONT}>
          produkty
        </text>
        <circle cx={kx} cy={ky} r={10} fill={kol} stroke={C.ink} strokeWidth={2.5} />
      </SvgPart>

      <SvgPart id="produkt" anchor={[575, 596]}>
        <text x={30} y={604} fontSize={25} fontWeight={700} fill={wynik.kol} fontFamily={FONT}>
          {wynik.t}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
