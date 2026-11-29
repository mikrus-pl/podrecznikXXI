/**
 * Serce – podwójna pompa (2D, SVG). Przekrój serca widzianego od przodu – jak u osoby stojącej naprzeciwko,
 * więc PRAWA połowa serca (PP, PK) jest po LEWEJ stronie rysunku (tak samo jak w scenie `transport-we-krwi`).
 * Cztery jamy, przegroda, cztery zastawki w jednej płaszczyźnie (przedsionkowo-komorowe: prawa i lewa;
 * tętnicze: pnia płucnego i aorty) i naczynia: żyły główne → PP, PK → tętnica płucna „do płuc”,
 * żyły płucne „z płuc” → LP, LK → aorta „do ciała”.
 *
 * Cykl pracy serca (start w chwili 0 = początek skurczu przedsionków):
 *   skurcz przedsionków (0,1 s przy 75 /min) → skurcz komór (0,3 s; na początku zatrzaskują się zastawki
 *   przedsionkowo-komorowe – „łub”, po chwili otwierają się tętnicze) → rozkurcz (0,4 s; zamykają się zastawki
 *   tętnicze – „dub”, po chwili otwierają się przedsionkowo-komorowe i komory napełniają się krwią).
 *   Czasy skalowane jak √(okres) – przy szybkim tętnie skraca się głównie rozkurcz.
 * Objętości (jedna komora): 120 ml przed skurczem, 70 ml wyrzutu (5 l/min : 75/min ≈ 70 ml), 50 ml zostaje.
 * Komory napełniają się w ok. 3/4 biernie w rozkurczu i w 1/4 skurczem przedsionków. Krwinki płyną odcinkami:
 * żyła → przedsionek (gdy zastawki są zamknięte – przedsionki się napełniają), przedsionek → komora (zastawki
 * przedsionkowo-komorowe otwarte), komora → tętnica (zastawki tętnicze otwarte). Każda krwinka przesuwa się
 * w jednym cyklu o tyle samo – ruch jest okresowy i daje się przewijać suwakiem.
 * Odtwarzanie zwolnione 5 razy (przycisk w scenie; 8 uderzeń, potem stop; w trakcie – pauza, po pauzie – dalej).
 *
 * Elementy (id → YAML `parts`): "prawy-przedsionek", "prawa-komora", "lewy-przedsionek", "lewa-komora",
 *   "przegroda", "miesien-sercowy", "zastawki-przedsionkowo-komorowe", "zastawki-tetnicze", "zyly-glowne",
 *   "tetnica-plucna", "zyly-plucne", "aorta", "fazy", "odczyty".
 * Stan (`controls` / `state` / `params`):
 *   tetno  (75)              – uderzenia na minutę (50–180),
 *   faza   (0)               – chwila cyklu w % (0–100); suwak w `controls` – przycisk w scenie przesuwa go sam,
 *   kolory ("podrecznikowe") – "podrecznikowe" (krew uboga w tlen niebieska – umownie) | "prawdziwe"
 *                              (jasno- i ciemnoczerwona),
 *   obieg  ("oba")           – "oba" | "maly" | "duzy": wyróżnia naczynia jednego obiegu.
 */
import { useId, useMemo, type ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useSceneValue } from "../kit";
import { B, clamp, mix } from "./svg-wspolne";
import {
  C_MIESIEN,
  Guzik,
  Napis,
  type Droga,
  type Pt,
  droga,
  gladka,
  kolorKrwi,
  miedzy,
  napisGuzika,
  pl,
  punkty,
  ss,
  useGlowica,
  useRozmiar,
  wDrodze,
} from "./mechanika-oddechu-wspolne";

/* ───── model cyklu ───── */
const SV = 70; // ml – objętość wyrzutowa
const EDV = 120; // ml – komora przed skurczem
const ZWOLNIENIE = 5;

export function cyklSerca(hr: number) {
  const T = 60 / hr;
  const s = Math.sqrt(T / 0.8);
  const tA = 0.1 * s;
  const tV = 0.3 * s;
  const iso1 = 0.04 * s; // skurcz komór przy zamkniętych wszystkich zastawkach
  const iso2 = 0.06 * s; // rozkurcz komór przy zamkniętych wszystkich zastawkach
  return {
    T,
    tA,
    tV,
    tD: T - tA - tV,
    A: tA / T,
    B: (tA + iso1) / T,
    C: (tA + tV) / T,
    D: (tA + tV + iso2) / T,
    dz: (0.03 * s) / T, // czas ruchu płatka zastawki
  };
}
type Cykl = ReturnType<typeof cyklSerca>;

/** przepływy narastające w cyklu (ułamek objętości wyrzutowej, 0 → 1) */
function przeplywy(c: Cykl, f: number) {
  const vein = f < c.A ? 0 : (f - c.A) / (1 - c.A);
  const av = f < c.A ? 0.25 * smooth(f / c.A) : f < c.D ? 0.25 : 0.25 + 0.75 * (1 - (1 - (f - c.D) / (1 - c.D)) ** 3);
  const out = f < c.B ? 0 : f < c.C ? 1 - (1 - (f - c.B) / (c.C - c.B)) ** 2 : 1;
  return { vein, av, out };
}

/* ───── geometria (viewBox 760 × 770) ───── */
const lerpP = (a: Pt[], b: Pt[], t: number): Pt[] => a.map((p, i) => miedzy(p, b[i]!, t));
const skala = (pts: Pt[], o: Pt, k: number): Pt[] => pts.map((p) => [o[0] + (p[0] - o[0]) * k, o[1] + (p[1] - o[1]) * k]);

const PP_PTS: Pt[] = [
  [172, 206],
  [242, 198],
  [312, 206],
  [318, 262],
  [314, 322],
  [242, 326],
  [170, 322],
  [166, 262],
];
const LP_PTS: Pt[] = PP_PTS.map(([x, y]) => [760 - x, y]);
const PK_LUZ: Pt[] = [
  [180, 346],
  [272, 344],
  [362, 346],
  [364, 420],
  [356, 478],
  [326, 536],
  [256, 514],
  [200, 462],
  [180, 402],
];
const PK_SKURCZ: Pt[] = [
  [198, 346],
  [274, 344],
  [362, 346],
  [362, 404],
  [352, 446],
  [328, 486],
  [270, 470],
  [222, 436],
  [200, 394],
];
const LK_LUZ: Pt[] = [
  [398, 346],
  [486, 344],
  [570, 346],
  [572, 410],
  [556, 484],
  [516, 550],
  [460, 592],
  [420, 546],
  [402, 470],
  [398, 402],
];
const LK_SKURCZ: Pt[] = [
  [400, 346],
  [480, 344],
  [550, 346],
  [552, 398],
  [538, 446],
  [508, 494],
  [468, 524],
  [436, 500],
  [412, 454],
  [402, 400],
];
const OBRYS_LUZ: Pt[] = [
  [150, 214],
  [186, 184],
  [380, 186],
  [574, 184],
  [610, 214],
  [614, 340],
  [600, 460],
  [540, 566],
  [440, 640],
  [322, 590],
  [206, 500],
  [154, 400],
  [148, 300],
];
const OBRYS_SKURCZ: Pt[] = OBRYS_LUZ.map(([x, y]) => (y > 340 ? [380 + (x - 380) * 0.97, 336 + (y - 336) * 0.95] : [x, y]));
const PRZEGRODA: Pt[] = [
  [364, 346],
  [398, 346],
  [402, 470],
  [420, 548],
  [380, 560],
  [356, 478],
  [364, 420],
];

// zastawki: środek, połowa szerokości, kierunek otwierania (1 – w dół do komory, −1 – w górę do tętnicy)
const Z_TROJ = { x: 242, y: 336, hw: 36, dir: 1 };
const Z_DWU = { x: 518, y: 336, hw: 36, dir: 1 };
const Z_PLUC = { x: 343, y: 336, hw: 16, dir: -1 };
const Z_AORT = { x: 417, y: 336, hw: 16, dir: -1 };

// naczynia
const PIEN: Pt[] = [
  [343, 336],
  [343, 178],
  [334, 158],
  [312, 150],
  [176, 150],
];
const AORTA: Pt[] = [
  [417, 336],
  [417, 168],
  [428, 146],
  [452, 136],
  [584, 136],
];
const ZG_G: Pt[] = [
  [6, 226],
  [176, 226],
];
const ZG_D: Pt[] = [
  [6, 300],
  [176, 300],
];
const ZP_G: Pt[] = [
  [754, 226],
  [584, 226],
];
const ZP_D: Pt[] = [
  [754, 300],
  [584, 300],
];

/* drogi krwinek: [luźne, skurczone] – punkty wewnątrz komór przesuwają się ze skurczem */
const DR = {
  r1a: droga([[6, 226], [168, 226], [226, 254]]),
  r1b: droga([[6, 300], [168, 300], [226, 278]]),
  l1a: droga([[754, 226], [592, 226], [534, 254]]),
  l1b: droga([[754, 300], [592, 300], [534, 278]]),
};
const R2: [Pt[], Pt[]] = [
  [[236, 262], [242, 336], [252, 420], [286, 494]],
  [[236, 262], [242, 336], [262, 404], [292, 452]],
];
const L2: [Pt[], Pt[]] = [
  [[524, 262], [518, 336], [508, 430], [474, 530]],
  [[524, 262], [518, 336], [500, 414], [468, 486]],
];
const R3: [Pt[], Pt[]] = [
  [[300, 506], [343, 440], ...PIEN],
  [[306, 464], [343, 414], ...PIEN],
];
const L3: [Pt[], Pt[]] = [
  [[458, 560], [417, 450], ...AORTA],
  [[452, 508], [417, 424], ...AORTA],
];
const LEN0 = {
  r2: droga(R2[0]).total,
  l2: droga(L2[0]).total,
  r3: droga(R3[0]).total,
  l3: droga(L3[0]).total,
};

const SP = 30; // odstęp krwinek
const PRZESUW = 4 * SP; // o tyle przesuwa się każda krwinka w jednym cyklu

export default function SercePompa() {
  const hr = clamp(Number(useSceneValue<number>("tetno", 75)) || 75, 40, 200);
  const ext = clamp(Number(useSceneValue<number>("faza", 0)) || 0, 0, 100);
  const kolory = useSceneValue<string>("kolory", "podrecznikowe");
  const obieg = useSceneValue<string>("obieg", "oba");
  const c = useMemo(() => cyklSerca(hr), [hr]);
  const g = useGlowica("faza", ext, { max: 100, sekundy: ZWOLNIENIE * c.T, petla: 8, kwant: 1, skok: 12.5 });
  const { ref, maly } = useRozmiar<SVGSVGElement>();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const krew = kolorKrwi(kolory);

  const f = (g.v / 100) % 1;
  const q = przeplywy(c, f);

  // objętości i skurcz jam
  const Vv = EDV - 0.25 * SV + SV * q.av - SV * q.out;
  const sV = clamp((Vv - (EDV - SV)) / SV, 0, 1); // 1 – komora pełna
  const cV = 1 - sV;
  const zakresA = useMemo(() => {
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i <= 200; i++) {
      const p = przeplywy(c, i / 200);
      const v = p.vein - p.av;
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    }
    return [lo, hi] as const;
  }, [c]);
  const sA = clamp((q.vein - q.av - zakresA[0]) / (zakresA[1] - zakresA[0] || 1), 0, 1);
  const kA = 0.84 + 0.16 * sA; // skala przedsionka
  const aktA = ss(f, 0, 0.02) * (1 - ss(f, c.A, c.A + 0.04));
  const aktV = ss(f, c.A, c.A + 0.03) * (1 - ss(f, c.C, c.C + 0.05));

  // zastawki
  const oAV = f < c.A ? 1 : f < c.A + c.dz ? 1 - smooth((f - c.A) / c.dz) : f < c.D ? 0 : smooth((f - c.D) / c.dz);
  const oArt = f < c.B ? 0 : f < c.B + c.dz ? smooth((f - c.B) / c.dz) : f < c.C ? 1 : f < c.C + c.dz ? 1 - smooth((f - c.C) / c.dz) : 0;
  const lub = f >= c.A && f < c.A + 0.13;
  const dub = f >= c.C && f < c.C + 0.13;
  const fazaNazwa = f < c.A ? "Skurcz przedsionków" : f < c.C ? "Skurcz komór" : "Rozkurcz";

  const fs = maly ? 30 : 23;
  const fsS = maly ? 28 : 20;
  const fsB = maly ? 34 : 28;

  // kształty w bieżącej chwili
  const PP = skala(PP_PTS, [242, 300], kA);
  const LP = skala(LP_PTS, [518, 300], kA);
  const PK = lerpP(PK_LUZ, PK_SKURCZ, cV);
  const LK = lerpP(LK_LUZ, LK_SKURCZ, cV);
  const OBRYS = lerpP(OBRYS_LUZ, OBRYS_SKURCZ, cV);

  const jasnosc = (a: number) => 0.2 + 0.32 * a;

  /* ───── krwinki ───── */
  const dimMaly = obieg === "maly";
  const dimDuzy = obieg === "duzy";
  const krwinki = (p: Droga, len0: number, Q: number, kolor: string, op: number, klucz: string) => {
    const n = Math.max(1, Math.floor(len0 / SP));
    const shift = PRZESUW * Q;
    const out: ReactElement[] = [];
    for (let i = 0; i < n; i++) {
      const s0 = (((i * SP + shift) % (n * SP)) + n * SP) % (n * SP);
      const s = (s0 / len0) * p.total;
      const fade = clamp(Math.min(s, p.total - s) / 16, 0, 1);
      if (fade < 0.03) continue;
      const [x, y] = wDrodze(p, s);
      out.push(<ellipse key={`${klucz}${i}`} cx={x} cy={y} rx={9} ry={6} fill={kolor} stroke="rgba(0,0,0,0.4)" strokeWidth={1} opacity={fade * op} />);
    }
    return out;
  };
  const dR2 = droga(lerpP(R2[0], R2[1], cV));
  const dL2 = droga(lerpP(L2[0], L2[1], cV));
  const dR3 = droga(lerpP(R3[0], R3[1], cV));
  const dL3 = droga(lerpP(L3[0], L3[1], cV));

  /* ───── rysowanie ───── */
  const rura = (pts: Pt[], kolor: string, w: number) => (
    <g>
      <polyline points={punkty(pts)} fill="none" stroke={kolor} strokeOpacity={0.24} strokeWidth={w} strokeLinejoin="round" />
      <polyline points={punkty(pts)} fill="none" stroke={kolor} strokeOpacity={0.55} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
  const grot = (q0: Pt, kat: number, kolor: string, op = 1) => (
    <path d="M-9,-11 L5,0 L-9,11" transform={`translate(${q0[0]} ${q0[1]}) rotate(${kat})`} fill="none" stroke={kolor} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={op} />
  );
  const zastawka = (z: { x: number; y: number; hw: number; dir: number }, otw: number, blysk: number) => {
    const a = ((z.dir * 72 * otw) * Math.PI) / 180;
    const L = z.hw * 1.02;
    const l: Pt = [z.x - z.hw + L * Math.cos(a), z.y + L * Math.sin(a)];
    const r: Pt = [z.x + z.hw - L * Math.cos(a), z.y + L * Math.sin(a)];
    const kol = mix("#d8d2ea", "#ffffff", blysk);
    return (
      <g>
        <rect x={z.x - z.hw} y={z.y - 8} width={2 * z.hw} height={16} fill="#0b0b1d" />
        <line x1={z.x - z.hw} y1={z.y} x2={l[0]} y2={l[1]} stroke={kol} strokeWidth={6 + 2 * blysk} strokeLinecap="round" />
        <line x1={z.x + z.hw} y1={z.y} x2={r[0]} y2={r[1]} stroke={kol} strokeWidth={6 + 2 * blysk} strokeLinecap="round" />
      </g>
    );
  };
  const blyskAV = ss(f, c.A, c.A + c.dz) * (1 - ss(f, c.A + 0.08, c.A + 0.14));
  const blyskArt = ss(f, c.C, c.C + c.dz) * (1 - ss(f, c.C + 0.08, c.C + 0.14));

  const clipG = `sg-${uid}`;
  const clipD = `sd-${uid}`;
  const obrysD = gladka(OBRYS, true);
  const opM = dimDuzy ? 0.25 : 1; // naczynia obiegu małego
  const opD = dimMaly ? 0.25 : 1; // naczynia obiegu dużego
  const wyrMaly = obieg === "maly" ? B.accent : B.muted;
  const wyrDuzy = obieg === "duzy" ? B.accent : B.muted;

  // pasek faz
  const bx = 20;
  const bw = 720;
  const by = 706;
  const odc = [
    { a: 0, b: c.A, kol: mix(C_MIESIEN, "#ffffff", 0.15), t: c.tA },
    { a: c.A, b: c.C, kol: C_MIESIEN, t: c.tV },
    { a: c.C, b: 1, kol: "#4a4560", t: c.tD },
  ];

  return (
    <SvgStage
      ref={ref}
      viewBox="0 0 760 770"
      role="img"
      aria-label={`Przekrój serca od przodu. ${fazaNazwa}. Tętno ${Math.round(hr)} na minutę: około ${pl((hr * SV) / 1000, 1)} litra krwi na minutę z jednej komory.`}
    >
      <defs>
        <clipPath id={clipG}>
          <rect x={0} y={0} width={760} height={333} />
        </clipPath>
        <clipPath id={clipD}>
          <rect x={0} y={333} width={760} height={437} />
        </clipPath>
      </defs>

      {/* ───── naczynia doprowadzające (pod sercem) ───── */}
      <SvgPart id="zyly-glowne" anchor={[92, 263]}>
        <g opacity={opD}>
          {rura(ZG_G, krew.uboga, 30)}
          {rura(ZG_D, krew.uboga, 30)}
          {grot([70, 226], 0, krew.uboga)}
          {grot([70, 300], 0, krew.uboga)}
        </g>
        <Napis x={8} y={196} anchor="start" color={wyrDuzy} size={fsS} weight={650} opacity={dimMaly ? 0.4 : 1}>
          z ciała
        </Napis>
      </SvgPart>
      <SvgPart id="zyly-plucne" anchor={[668, 263]}>
        <g opacity={opM}>
          {rura(ZP_G, krew.bogata, 30)}
          {rura(ZP_D, krew.bogata, 30)}
          {grot([690, 226], 180, krew.bogata)}
          {grot([690, 300], 180, krew.bogata)}
        </g>
        <Napis x={752} y={196} anchor="end" color={wyrMaly} size={fsS} weight={650} opacity={dimDuzy ? 0.4 : 1}>
          z płuc
        </Napis>
      </SvgPart>

      {/* ───── mięsień sercowy ───── */}
      <SvgPart id="miesien-sercowy" anchor={[616, 410]}>
        <path d={obrysD} fill={C_MIESIEN} fillOpacity={jasnosc(aktA)} clipPath={`url(#${clipG})`} />
        <path d={obrysD} fill={C_MIESIEN} fillOpacity={jasnosc(aktV)} clipPath={`url(#${clipD})`} />
        <path d={obrysD} fill="none" stroke={C_MIESIEN} strokeOpacity={0.8} strokeWidth={3} />
        <rect x={160} y={328} width={450} height={16} fill="#3b3048" opacity={0.9} />
      </SvgPart>
      <SvgPart id="przegroda" anchor={[381, 600]}>
        <path d={gladka(PRZEGRODA, true)} fill={C_MIESIEN} fillOpacity={0.12 + 0.3 * aktV} stroke={C_MIESIEN} strokeOpacity={0.35} strokeWidth={1.5} />
        <line x1={381} y1={196} x2={381} y2={326} stroke={C_MIESIEN} strokeOpacity={0.5} strokeWidth={4} />
      </SvgPart>

      {/* ───── jamy serca ───── */}
      <SvgPart id="prawy-przedsionek" anchor={[176, 196]}>
        <path d={gladka(PP, true)} fill={krew.uboga} fillOpacity={0.3} stroke={krew.uboga} strokeOpacity={0.5} strokeWidth={1.5} />
        <Napis x={238} y={268 + fs * 0.35} color={B.text} size={fs + 2} weight={750}>
          PP
        </Napis>
      </SvgPart>
      <SvgPart id="lewy-przedsionek" anchor={[584, 196]}>
        <path d={gladka(LP, true)} fill={krew.bogata} fillOpacity={0.3} stroke={krew.bogata} strokeOpacity={0.5} strokeWidth={1.5} />
        <Napis x={522} y={268 + fs * 0.35} color={B.text} size={fs + 2} weight={750}>
          LP
        </Napis>
      </SvgPart>
      <SvgPart id="prawa-komora" anchor={[196, 470]}>
        <path d={gladka(PK, true)} fill={krew.uboga} fillOpacity={0.3} stroke={krew.uboga} strokeOpacity={0.5} strokeWidth={1.5} />
        <Napis x={214} y={420 + fs * 0.35} color={B.text} size={fs + 2} weight={750}>
          PK
        </Napis>
      </SvgPart>
      <SvgPart id="lewa-komora" anchor={[514, 526]}>
        <path d={gladka(LK, true)} fill={krew.bogata} fillOpacity={0.3} stroke={krew.bogata} strokeOpacity={0.5} strokeWidth={1.5} />
        <Napis x={540} y={420 + fs * 0.35} color={B.text} size={fs + 2} weight={750}>
          LK
        </Napis>
      </SvgPart>

      {/* ───── naczynia odprowadzające (nad sercem) ───── */}
      <SvgPart id="tetnica-plucna" anchor={[292, 120]}>
        <g opacity={opM}>
          {rura(PIEN, krew.uboga, 30)}
          {grot([186, 150], 180, krew.uboga)}
        </g>
        <Napis x={164} y={158} anchor="end" color={wyrMaly} size={fsS} weight={650} opacity={dimDuzy ? 0.4 : 1}>
          do płuc
        </Napis>
      </SvgPart>
      <SvgPart id="aorta" anchor={[474, 106]}>
        <g opacity={opD}>
          {rura(AORTA, krew.bogata, 32)}
          {grot([574, 136], 0, krew.bogata)}
        </g>
        <Napis x={598} y={146} anchor="start" color={wyrDuzy} size={fsS} weight={650} opacity={dimMaly ? 0.4 : 1}>
          do ciała
        </Napis>
      </SvgPart>

      {/* ───── zastawki ───── */}
      <SvgPart id="zastawki-przedsionkowo-komorowe" anchor={[160, 336]}>
        {zastawka(Z_TROJ, oAV, blyskAV)}
        {zastawka(Z_DWU, oAV, blyskAV)}
      </SvgPart>
      <SvgPart id="zastawki-tetnicze" anchor={[380, 296]}>
        {zastawka(Z_PLUC, oArt, blyskArt)}
        {zastawka(Z_AORT, oArt, blyskArt)}
      </SvgPart>

      {/* ───── krwinki ───── */}
      <g pointerEvents="none">
        {krwinki(DR.r1a, DR.r1a.total, q.vein, krew.uboga, opD, "a")}
        {krwinki(DR.r1b, DR.r1b.total, q.vein, krew.uboga, opD, "b")}
        {krwinki(DR.l1a, DR.l1a.total, q.vein, krew.bogata, opM, "c")}
        {krwinki(DR.l1b, DR.l1b.total, q.vein, krew.bogata, opM, "d")}
        {krwinki(dR2, LEN0.r2, q.av, krew.uboga, 1, "e")}
        {krwinki(dL2, LEN0.l2, q.av, krew.bogata, 1, "f")}
        {krwinki(dR3, LEN0.r3, q.out, krew.uboga, opM, "g")}
        {krwinki(dL3, LEN0.l3, q.out, krew.bogata, opD, "h")}
      </g>

      {/* ───── faza i dźwięk ───── */}
      <SvgPart id="fazy" anchor={[380, by - 30]}>
        <Napis x={750} y={52} anchor="end" color={B.text} size={fsB} weight={750}>
          {fazaNazwa}
        </Napis>
        {(lub || dub) && (
          <Napis x={750} y={52 + fsB * 1.25} anchor="end" color={B.accent} size={fs} weight={700}>
            {lub ? "„łub”" : "„dub”"}
          </Napis>
        )}
        {odc.map((o, i) => (
          <g key={i}>
            <rect x={bx + bw * o.a + (i ? 2 : 0)} y={by} width={Math.max(2, bw * (o.b - o.a) - (i ? 2 : 0))} height={16} rx={6} fill={o.kol} opacity={0.85} />
            <Napis x={bx + bw * ((o.a + o.b) / 2)} y={by + 16 + fsS * 1.2} size={fsS} color={B.muted}>
              {`${pl(o.t, 2)} s`}
            </Napis>
          </g>
        ))}
        <line x1={bx + bw * f} x2={bx + bw * f} y1={by - 10} y2={by + 26} stroke={B.text} strokeWidth={4} strokeLinecap="round" />
      </SvgPart>

      {/* ───── odczyty ───── */}
      <SvgPart id="odczyty" anchor={[40, 590]}>
        <Napis x={12} y={634} anchor="start" color={B.text} size={fsB} weight={750}>
          {`≈ ${pl((hr * SV) / 1000, 1)} l`}
        </Napis>
        <Napis x={12} y={634 + fsS * 1.2} anchor="start" color={B.muted} size={fsS}>
          krwi na minutę
        </Napis>
        <Napis x={750} y={634} anchor="end" color={B.text} size={fsB} weight={750}>
          {`${pl(Math.round((hr * 1440) / 1000))} tys.`}
        </Napis>
        <Napis x={750} y={634 + fsS * 1.2} anchor="end" color={B.muted} size={fsS}>
          uderzeń na dobę
        </Napis>
      </SvgPart>

      <Guzik x={10} y={10} w={250} h={maly ? 90 : 64} fs={fsS} label={napisGuzika(g, "Uruchom serce")} opis="Uruchom serce – start, pauza, dalej" onClick={g.przelacz} />
    </SvgStage>
  );
}
