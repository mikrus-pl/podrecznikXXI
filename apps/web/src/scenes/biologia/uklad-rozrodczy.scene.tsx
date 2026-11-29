/**
 * Układ rozrodczy (2D, SVG) – schematyczne, podręcznikowe przekroje (`uklad`):
 *
 *  "zenski" – przekrój od przodu: jajniki (z pęcherzykami), jajowody ze strzępkami, macica (gruba ściana mięśniowa,
 *             od środka błona śluzowa), pochwa. `etap` 1–7 – droga komórki jajowej i zarodka (jak w lekcji
 *             „Od zapłodnienia do narodzin”): 1 owulacja, 2 zapłodnienie w jajowodzie (plemniki płyną z pochwy
 *             przez macicę), 3 – 2 komórki (ok. 30 godz.), 4 – 4 komórki (ok. 2. doby), 5 – 8 komórek (ok. 3. doby),
 *             6 – 16 i więcej komórek, zarodek w macicy (ok. 4. doby), 7 – zagnieżdżenie w błonie śluzowej
 *             (ok. 6.–7. doby). Komórka jajowa i zarodek mają ok. 0,1 mm – na przekroju to tylko kropka, dlatego
 *             ich wygląd pokazuje lupa w lewym dolnym rogu.
 *  "meski"  – przekrój z boku (przód ciała po lewej): jądro w mosznie, najądrze, nasieniowód (w górę, nad pęcherzem
 *             moczowym, za nim w dół), pęcherzyk nasienny, prostata, cewka moczowa w prąciu, pęcherz moczowy.
 *             `temperatura` – zimno: mięśnie moszny przyciągają jądra do ciała, ciepło: jądra oddalają się
 *             (temperatura jąder ok. 34–35 °C, wnętrza ciała ok. 36,6 °C – liczby z lekcji).
 *             `droga` 1–5 – droga plemników: jądro → najądrze → nasieniowód → pęcherzyki i prostata → cewka moczowa.
 *  `hormony` – podpisy hormonów płciowych przy jajniku (estrogeny, progesteron) albo przy jądrze (testosteron).
 * Proporcje narządów są umowne (schemat).
 *
 * Elementy (id → YAML `parts`):
 *   zenski: "jajnik", "jajowod", "strzepki", "macica", "blona-sluzowa", "pochwa", "komorka" (kropka + lupa)
 *   meski:  "jadro", "moszna", "najadrze", "nasieniowod", "pecherzyk-nasienny", "prostata", "cewka-moczowa",
 *           "pracie", "pecherz-moczowy"
 * Stan (`params` / `state` / `controls`):
 *   uklad ("zenski") – "zenski" | "meski", hormony (false),
 *   etap (0) – 0…7, odtwarzaj (false) – scena sama przechodzi etapy (co ok. 1,8 s) i staje na ostatnim,
 *   temperatura ("zwykle") – "zimno" | "zwykle" | "cieplo", droga (0) – 0…5.
 */
import { useEffect, useMemo, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix, useAutoplay } from "./svg-wspolne";
import {
  BG,
  BLOOD,
  C_MAT,
  C_NUC,
  C_PAT,
  H,
  Head,
  Label,
  TISSUE,
  W,
  poly,
  polyAt,
  polySub,
  ptsAttr,
  smoothPts,
  useTween,
  type Pt,
} from "./gamety-wspolne";

const C_E = B.mint; // estrogeny, pęcherzyki (jak w `cykl-menstruacyjny`)
const C_P = B.sun; // progesteron
const C_T = B.cyan; // testosteron
const WALL = mix(TISSUE, BG, 0.45);
const WALL_D = mix(TISSUE, BG, 0.62);
const ENDO = mix(BLOOD, TISSUE, 0.45);
const URINE = "#a9b3c9"; // układ moczowy – neutralny

const mirror = (p: Pt): Pt => [W - p[0], p[1]];

/* ════════════════════════════ żeński ════════════════════════════ */

const TUBE_L: Pt[] = [
  [216, 190],
  [180, 172],
  [140, 160],
  [104, 160],
  [78, 176],
  [66, 204],
  [70, 232],
];
const OVARY_L: Pt = [118, 292];
const FIMB_END: Pt = [70, 232];

/** droga komórki jajowej / zarodka; ETAP_IDX – indeks punktu dla etapu 1…7 */
const EGG_PATH: Pt[] = [
  [116, 280],
  [100, 258],
  [76, 238],
  [64, 208],
  [72, 180],
  [92, 165],
  [128, 158],
  [160, 165],
  [196, 180],
  [224, 193],
  [254, 198],
  [280, 208],
  [300, 222],
  [306, 193],
];
const ETAP_IDX = [0, 1, 5, 6, 7, 8, 12, 13];
const SPERM_PATH: Pt[] = [
  [330, 600],
  [330, 470],
  [330, 410],
  [330, 300],
  [300, 228],
  [256, 198],
  [222, 191],
  [182, 174],
  [140, 162],
  [110, 162],
];
const LUPA_F = { x: 120, y: 538, r: 92 };

const ETAPY: { title: string; sub: string }[] = [
  { title: "Żeński układ rozrodczy", sub: "przekrój od przodu (schemat)" },
  { title: "1. Owulacja", sub: "komórka jajowa opuszcza jajnik" },
  { title: "2. Zapłodnienie w jajowodzie", sub: "w ciągu ok. doby po owulacji · 23 + 23 = 46" },
  { title: "3. Zygota się dzieli", sub: "2 komórki · ok. 30 godzin po zapłodnieniu" },
  { title: "4. Cztery komórki", sub: "ok. 2. doby po zapłodnieniu" },
  { title: "5. Osiem komórek", sub: "ok. 3. doby · zarodek płynie jajowodem" },
  { title: "6. Zarodek w macicy", sub: "16 i więcej komórek · ok. 4. doby" },
  { title: "7. Zagnieżdżenie", sub: "ok. 6.–7. doby – początek ciąży" },
];

/** komórki w lupie: układ kół (x, y, r) dla 1, 2, 4, 8, 16 komórek */
function cellLayout(n: number): [number, number, number][] {
  if (n === 2)
    return [
      [-25, 0, 25],
      [25, 0, 25],
    ];
  if (n === 4)
    return [
      [-20, -20, 20],
      [20, -20, 20],
      [-20, 20, 20],
      [20, 20, 20],
    ];
  if (n === 8) return [[0, 0, 14] as [number, number, number], ...Array.from({ length: 7 }, (_, i) => [Math.cos((i / 7) * 6.283) * 30, Math.sin((i / 7) * 6.283) * 30, 15] as [number, number, number])];
  if (n >= 16)
    return [
      [0, 0, 10] as [number, number, number],
      ...Array.from({ length: 5 }, (_, i) => [Math.cos((i / 5) * 6.283 + 0.4) * 19, Math.sin((i / 5) * 6.283 + 0.4) * 19, 10] as [number, number, number]),
      ...Array.from({ length: 10 }, (_, i) => [Math.cos((i / 10) * 6.283) * 38, Math.sin((i / 10) * 6.283) * 38, 11] as [number, number, number]),
    ];
  return [[0, 0, 46]];
}

function Lupa({ etap }: { etap: number }) {
  const { x, y, r } = LUPA_F;
  const nCells = etap <= 2 ? 1 : etap === 3 ? 2 : etap === 4 ? 4 : etap === 5 ? 8 : 16;
  const zona = etap >= 1 && etap <= 6;
  const cy = etap === 7 ? y - 8 : y;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={BG} stroke={B.muted} strokeWidth={3} />
      {etap === 7 && (
        <g>
          {/* błona śluzowa macicy w lupie: dolna połowa */}
          <path d={`M${x - r + 3} ${y + 10} Q${x} ${y - 2} ${x + r - 3} ${y + 10} A${r - 3} ${r - 3} 0 0 1 ${x - r + 3} ${y + 10} Z`} fill={ENDO} fillOpacity={0.55} />
          {[-50, -20, 18, 48].map((dx) => (
            <path key={dx} d={`M${x + dx} ${y + 70} q8 -18 0 -36 q-8 -12 2 -22`} fill="none" stroke={BLOOD} strokeWidth={2.5} opacity={0.8} />
          ))}
        </g>
      )}
      {zona && <circle cx={x} cy={cy} r={58} fill="none" stroke={B.text} strokeOpacity={0.45} strokeWidth={7} />}
      {cellLayout(nCells).map(([dx, dy, rr], i) => (
        <g key={i}>
          <circle cx={x + dx} cy={cy + dy} r={rr} fill={mix(C_MAT, BG, 0.75)} stroke={B.text} strokeOpacity={0.7} strokeWidth={1.6} />
          {nCells > 1 && <circle cx={x + dx} cy={cy + dy} r={Math.max(3, rr * 0.36)} fill={C_NUC} fillOpacity={0.8} />}
        </g>
      ))}
      {nCells === 1 && etap < 2 && <circle cx={x - 10} cy={cy - 8} r={14} fill={C_NUC} fillOpacity={0.5} stroke={C_MAT} strokeWidth={2} />}
      {etap === 2 && (
        <g>
          {/* dwa jądra tuż przed połączeniem: od matki i od ojca */}
          <circle cx={x - 12} cy={cy - 4} r={13} fill={C_NUC} fillOpacity={0.45} stroke={C_MAT} strokeWidth={2.5} />
          <circle cx={x + 12} cy={cy + 6} r={11} fill={C_NUC} fillOpacity={0.45} stroke={C_PAT} strokeWidth={2.5} />
          {/* plemniki przy osłonce – do środka wniknął jeden */}
          {[200, 250, 300, 340, 30].map((deg, i) => {
            const a = (deg * Math.PI) / 180;
            const hx = x + Math.cos(a) * 68;
            const hy = cy + Math.sin(a) * 68;
            const tx = x + Math.cos(a) * 96;
            const ty = cy + Math.sin(a) * 96;
            return (
              <g key={i}>
                <line x1={hx} y1={hy} x2={tx} y2={ty} stroke={C_PAT} strokeWidth={2} />
                <ellipse cx={hx} cy={hy} rx={6} ry={3.6} transform={`rotate(${deg} ${hx} ${hy})`} fill={C_PAT} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
}

function Zenski({ etap, hormony }: { etap: number; hormony: boolean }) {
  const scene = useScene();
  const anim = scene.motion > 0;
  const tubeL = useMemo(() => smoothPts(TUBE_L, 8), []);
  const tubeR = useMemo(() => tubeL.map(mirror), [tubeL]);
  const eggPoly = useMemo(() => poly(EGG_PATH), []);
  const spermPoly = useMemo(() => poly(SPERM_PATH), []);
  const fracOf = (e: number) => eggPoly.L[ETAP_IDX[clamp(e, 0, 7)]!]! / eggPoly.total;
  const f = useTween(fracOf(Math.max(1, etap)), 1100, anim);
  const sp = useTween(etap === 2 ? 1 : 0, 1600, anim);
  const pos = polyAt(eggPoly, f);
  const split = Math.round(tubeL.length * 0.38);

  const tube = (pts: Pt[], key: string) => (
    <g key={key}>
      <polyline points={ptsAttr(pts.slice(0, split + 1))} fill="none" stroke={WALL} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={ptsAttr(pts.slice(split))} fill="none" stroke={WALL} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={ptsAttr(pts)} fill="none" stroke={BG} strokeOpacity={0.75} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  const fimbriae = (end: Pt, dir: 1 | -1, key: string) => (
    <g key={key} stroke={WALL} strokeWidth={6} strokeLinecap="round">
      {[25, 50, 75, 100, 125, 150].map((deg) => {
        const a = (deg * Math.PI) / 180;
        const c = Math.cos(a) * dir;
        const s = Math.sin(a);
        return <line key={deg} x1={end[0] + c * 8} y1={end[1] + s * 8} x2={end[0] + c * 26} y2={end[1] + s * 26} />;
      })}
    </g>
  );
  const ovary = (c: Pt, rot: number, key: string) => (
    <g key={key}>
      <ellipse cx={c[0]} cy={c[1]} rx={46} ry={27} transform={`rotate(${rot} ${c[0]} ${c[1]})`} fill={WALL_D} stroke={TISSUE} strokeWidth={2.5} />
      {[
        [-20, -2, 7],
        [4, 6, 9],
        [24, -4, 6],
        [-4, -12, 5],
      ].map(([dx, dy, r], i) => (
        <circle key={i} cx={c[0] + dx!} cy={c[1] + dy!} r={r} fill={C_E} fillOpacity={0.2} stroke={C_E} strokeWidth={1.6} />
      ))}
    </g>
  );

  const head = ETAPY[clamp(etap, 0, 7)]!;
  return (
    <>
      <Head title={head.title} sub={head.sub} subColor={etap ? B.text : B.muted} />

      {/* pochwa */}
      <SvgPart id="pochwa" anchor={[410, 600]}>
        <path d="M268 404 C268 470 286 540 290 614 L370 614 C374 540 392 470 392 404 Z" fill={WALL_D} stroke={TISSUE} strokeWidth={2.5} />
        <path d="M294 430 C304 480 312 560 314 614 L346 614 C348 560 356 480 366 430 Q330 450 294 430 Z" fill={BG} fillOpacity={0.85} />
        <Label x={402} y={566}>
          pochwa
        </Label>
      </SvgPart>

      {/* macica: gruba ściana mięśniowa */}
      <SvgPart id="macica" anchor={[236, 312]}>
        <path
          d="M216 196 C206 150 262 132 330 132 C398 132 454 150 444 196 C436 262 404 326 386 368 L380 432 Q330 446 280 432 L274 368 C256 326 224 262 216 196 Z"
          fill={WALL}
          stroke={TISSUE}
          strokeWidth={2.5}
        />
        <line x1={330} y1={352} x2={330} y2={438} stroke={BG} strokeOpacity={0.85} strokeWidth={5} strokeLinecap="round" />
        <g pointerEvents="none">
          <line x1={242} y1={396} x2={274} y2={376} stroke={B.muted} strokeWidth={1.5} />
          <Label x={238} y={410} anchor="end">
            macica
          </Label>
        </g>
      </SvgPart>

      {/* błona śluzowa (endometrium) i jama macicy */}
      <SvgPart id="blona-sluzowa" anchor={[402, 226]}>
        <path d="M252 192 Q330 178 408 192 Q372 282 336 352 L324 352 Q288 282 252 192 Z" fill={ENDO} stroke={BLOOD} strokeOpacity={0.6} strokeWidth={1.5} />
        <path d="M268 203 Q330 192 392 203 Q362 276 333 338 L327 338 Q298 276 268 203 Z" fill={BG} fillOpacity={0.9} />
        <g pointerEvents="none">
          <line x1={330} y1={124} x2={330} y2={182} stroke={B.muted} strokeWidth={1.5} />
          <Label x={330} y={116} anchor="middle" backing="błona śluzowa">
            błona śluzowa
          </Label>
        </g>
      </SvgPart>

      {/* jajowody */}
      <SvgPart id="jajowod" anchor={[512, 186]}>
        {tube(tubeL, "l")}
        {tube(tubeR, "r")}
        <polyline points={ptsAttr(tubeL)} fill="none" stroke="transparent" strokeWidth={26} />
        <polyline points={ptsAttr(tubeR)} fill="none" stroke="transparent" strokeWidth={26} />
        <Label x={552} y={130} anchor="middle">
          jajowód
        </Label>
      </SvgPart>

      {/* strzępki */}
      <SvgPart id="strzepki" anchor={[40, 262]}>
        {fimbriae(FIMB_END, 1, "l")}
        {fimbriae(mirror(FIMB_END), -1, "r")}
      </SvgPart>

      {/* jajniki */}
      <SvgPart id="jajnik" anchor={[OVARY_L[0] - 52, OVARY_L[1] + 10]}>
        <g stroke={WALL} strokeWidth={4} strokeLinecap="round" opacity={0.8}>
          <line x1={160} y1={280} x2={226} y2={240} />
          <line x1={W - 160} y1={280} x2={W - 226} y2={240} />
        </g>
        {ovary(OVARY_L, -18, "l")}
        {ovary(mirror(OVARY_L), 18, "r")}
        <Label x={OVARY_L[0]} y={354} anchor="middle">
          jajnik
        </Label>
      </SvgPart>

      {/* hormony jajnika */}
      {hormony && (
        <g pointerEvents="none">
          <rect x={466} y={334} width={152} height={34} rx={17} fill={C_E} fillOpacity={0.16} stroke={C_E} strokeWidth={1.5} />
          <Label x={542} y={359} anchor="middle" color={C_E} weight={700}>
            estrogeny
          </Label>
          <rect x={456} y={376} width={172} height={34} rx={17} fill={C_P} fillOpacity={0.16} stroke={C_P} strokeWidth={1.5} />
          <Label x={542} y={401} anchor="middle" color={C_P} weight={700}>
            progesteron
          </Label>
          <Label x={542} y={442} anchor="middle" color={B.muted}>
            → do krwi
          </Label>
        </g>
      )}

      {/* plemniki płyną z pochwy do jajowodu */}
      {etap === 2 && (
        <g pointerEvents="none">
          <polyline points={polySub(spermPoly, 0, Math.max(0.001, sp))} fill="none" stroke={C_PAT} strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" />
          {[0.15, 0.4, 0.65, 0.9].map((k) => {
            const q = polyAt(spermPoly, Math.min(sp, 1) * k);
            return <circle key={k} cx={q[0]} cy={q[1]} r={4} fill={C_PAT} />;
          })}
          <Label x={402} y={500} color={C_PAT} weight={700}>
            plemniki
          </Label>
        </g>
      )}

      {/* komórka jajowa / zarodek: kropka na przekroju i lupa */}
      {etap > 0 && (
        <SvgPart id="komorka" anchor={[LUPA_F.x + LUPA_F.r - 6, LUPA_F.y - LUPA_F.r + 10]}>
          <line x1={pos[0]} y1={pos[1]} x2={LUPA_F.x + 30} y2={LUPA_F.y - LUPA_F.r + 4} stroke={B.muted} strokeWidth={1.5} strokeDasharray="5 5" pointerEvents="none" />
          <Lupa etap={etap} />
          <circle cx={pos[0]} cy={pos[1]} r={11} fill={B.accent} fillOpacity={0.25} />
          <circle cx={pos[0]} cy={pos[1]} r={6} fill={B.text} stroke={BG} strokeWidth={1.5} />
        </SvgPart>
      )}
    </>
  );
}

/* ════════════════════════════ męski ════════════════════════════ */

const BLADDER = { x: 270, y: 210, rx: 86, ry: 74 };
const PROSTATE = { x: 288, y: 320, rx: 46, ry: 34 };
const SV = { x: 392, y: 258, rx: 20, ry: 50 };
/** nasieniowód: punkty w mosznie (indeksy 0–4) przesuwają się z jądrem */
const VAS: Pt[] = [
  [352, 580],
  [384, 576],
  [402, 540],
  [398, 486],
  [372, 454],
  [330, 432],
  [262, 412],
  [200, 384],
  [160, 338],
  [146, 270],
  [156, 180],
  [196, 124],
  [256, 96],
  [318, 96],
  [362, 124],
  [372, 176],
  [366, 228],
  [352, 272],
  [326, 300],
  [298, 318],
];
const URETHRA: Pt[] = [
  [279, 286],
  [282, 352],
  [270, 384],
  [238, 404],
  [205, 422],
  [178, 470],
  [162, 540],
  [158, 562],
];
const PENIS: Pt[] = [
  [216, 404],
  [190, 440],
  [176, 480],
  [164, 540],
];
const DROGA: { title: string; sub: string }[] = [
  { title: "Męski układ rozrodczy", sub: "przekrój z boku (schemat)" },
  { title: "Droga plemników: 1 z 5", sub: "jądro – tu powstają plemniki" },
  { title: "Droga plemników: 2 z 5", sub: "najądrze – plemniki dojrzewają i czekają" },
  { title: "Droga plemników: 3 z 5", sub: "nasieniowód – w górę do jamy miednicy" },
  { title: "Droga plemników: 4 z 5", sub: "pęcherzyki i prostata dodają płyn nasienny" },
  { title: "Droga plemników: 5 z 5", sub: "cewka moczowa w prąciu – na zewnątrz" },
];

function Meski({ droga, hormony }: { droga: number; hormony: boolean }) {
  const scene = useScene();
  const anim = scene.motion > 0;
  const tRaw = useSceneValue<string>("temperatura", "zwykle");
  const dTarget = tRaw === "zimno" ? -26 : tRaw === "cieplo" ? 16 : 0;
  const d = useTween(dTarget, 900, anim);

  /* trasa plemników: jądro → najądrze → nasieniowód → prostata → cewka moczowa */
  const route = useMemo(() => {
    const scrot = (p: Pt, k = 1): Pt => [p[0], p[1] + d * k];
    const epid: Pt[] = [
      [330, 518],
      [356, 470],
      [382, 494],
      [384, 530],
      [370, 562],
      [352, 580],
    ].map((p) => scrot(p as Pt));
    const vas = VAS.slice(1).map((p, i) => (i < 4 ? scrot(p, i < 3 ? 1 : 0.5) : p));
    const ure = URETHRA.slice(2);
    const pts: Pt[] = [...epid, ...vas, [284, 340], ...ure];
    // 0 jądro, 1 najądrze (głowa), 2 ogon najądrza, 3 nasieniowód za pęcherzem, 4 prostata, 5 koniec cewki
    const marks = [0, 1, epid.length - 1, epid.length + 16, epid.length + vas.length, pts.length - 1];
    return { poly: poly(pts), marks };
  }, [d]);
  const fOf = (k: number) => route.poly.L[route.marks[clamp(k, 0, 5)]!]! / route.poly.total;
  const fTarget = droga <= 0 ? 0 : droga === 1 ? 0 : fOf(droga);
  const f = useTween(fTarget, 1200, anim);
  const dot = polyAt(route.poly, f);

  const vasPts = VAS.map((p, i): Pt => (i < 4 ? [p[0], p[1] + d] : i === 4 ? [p[0], p[1] + d * 0.5] : p));
  const vasSmooth = smoothPts(vasPts, 6);
  const urethra = smoothPts(URETHRA, 6);
  const penis = smoothPts(PENIS, 6);
  const lit = (k: number) => droga === k;
  const head = droga > 0 ? DROGA[clamp(droga, 0, 5)]! : DROGA[0]!;
  const tempSub = tRaw === "zimno" ? "zimno: mięśnie moszny przyciągają jądra" : tRaw === "cieplo" ? "ciepło: mięśnie się rozluźniają, jądra niżej" : head.sub;
  const scrotum = `M268 440 C250 482 254 ${560 + d} 300 ${592 + d} C332 ${608 + d} 382 ${602 + d} 402 ${572 + d} C420 ${532 + d} 416 470 400 440 Z`;
  const T: Pt = [330, 518 + d];

  return (
    <>
      <Head title={head.title} sub={droga > 0 ? head.sub : tempSub} subColor={droga > 0 || tRaw !== "zwykle" ? B.text : B.muted} />

      {/* wnętrze ciała */}
      <g pointerEvents="none">
        <path d="M90 100 L90 330 C90 372 118 396 168 402 L236 412 C252 420 262 432 270 438 L400 444 L640 444 L640 100" fill={B.text} fillOpacity={0.035} stroke={B.text} strokeOpacity={0.18} strokeWidth={2} strokeDasharray="7 7" />
        <Label x={466} y={400} color={B.muted}>
          wnętrze ciała
        </Label>
        <Label x={466} y={432} color={B.text} weight={700}>
          ok. 36,6 °C
        </Label>
      </g>

      {/* pęcherz moczowy */}
      <SvgPart id="pecherz-moczowy" anchor={[BLADDER.x - 70, BLADDER.y - 50]}>
        <ellipse cx={BLADDER.x} cy={BLADDER.y} rx={BLADDER.rx} ry={BLADDER.ry} fill={mix(URINE, BG, 0.82)} stroke={URINE} strokeOpacity={0.7} strokeWidth={2.5} />
        <rect x={266} y={280} width={26} height={8} rx={4} fill={URINE} opacity={0.8} />
        <Label x={BLADDER.x - 6} y={204} anchor="middle" color={B.muted}>
          pęcherz
        </Label>
        <Label x={BLADDER.x - 6} y={236} anchor="middle" color={B.muted}>
          moczowy
        </Label>
      </SvgPart>

      {/* pęcherzyk nasienny */}
      <SvgPart id="pecherzyk-nasienny" anchor={[SV.x + 26, SV.y - 66]}>
        <ellipse cx={SV.x} cy={SV.y} rx={SV.rx} ry={SV.ry} transform={`rotate(-20 ${SV.x} ${SV.y})`} fill={WALL_D} stroke={lit(4) ? B.accent : TISSUE} strokeWidth={lit(4) ? 4 : 2.5} />
        <path d={`M${SV.x - 14} ${SV.y + 44} Q350 300 326 304`} fill="none" stroke={WALL} strokeWidth={5} strokeLinecap="round" />
        <Label x={424} y={246}>
          pęcherzyk
        </Label>
        <Label x={424} y={278}>
          nasienny
        </Label>
      </SvgPart>

      {/* prostata */}
      <SvgPart id="prostata" anchor={[PROSTATE.x - 60, PROSTATE.y + 26]}>
        <ellipse cx={PROSTATE.x} cy={PROSTATE.y} rx={PROSTATE.rx} ry={PROSTATE.ry} fill={WALL_D} stroke={lit(4) ? B.accent : TISSUE} strokeWidth={lit(4) ? 4 : 2.5} />
        <line x1={346} y1={346} x2={330} y2={334} stroke={B.muted} strokeWidth={1.5} pointerEvents="none" />
        <Label x={350} y={360}>
          prostata
        </Label>
      </SvgPart>

      {/* nasieniowód */}
      <SvgPart id="nasieniowod" anchor={[452, 152]}>
        <polyline points={ptsAttr(vasSmooth)} fill="none" stroke={WALL} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={ptsAttr(vasSmooth)} fill="none" stroke="transparent" strokeWidth={20} />
        <line x1={402} y1={112} x2={368} y2={128} stroke={B.muted} strokeWidth={1.5} pointerEvents="none" />
        <Label x={406} y={120}>
          nasieniowód
        </Label>
      </SvgPart>

      {/* moszna (z mięśniami w ścianie) */}
      <SvgPart id="moszna" anchor={[262, 586 + d]}>
        <path d={scrotum} fill={mix(TISSUE, BG, 0.72)} stroke={TISSUE} strokeWidth={2.5} />
        <line x1={428} y1={588} x2={406} y2={566 + d} stroke={B.muted} strokeWidth={1.5} pointerEvents="none" />
        <Label x={432} y={598}>
          moszna
        </Label>
      </SvgPart>

      {/* jądro */}
      <SvgPart id="jadro" anchor={[T[0] - 46, T[1] - 46]}>
        <ellipse cx={T[0]} cy={T[1]} rx={40} ry={52} transform={`rotate(-12 ${T[0]} ${T[1]})`} fill={WALL} stroke={lit(1) ? B.accent : TISSUE} strokeWidth={lit(1) ? 4 : 2.5} />
        <g stroke={TISSUE} strokeOpacity={0.45} strokeWidth={1.5} fill="none" pointerEvents="none">
          <path d={`M${T[0] - 26} ${T[1] - 20} Q${T[0]} ${T[1] - 6} ${T[0] + 22} ${T[1] - 30}`} />
          <path d={`M${T[0] - 32} ${T[1] + 6} Q${T[0]} ${T[1] + 18} ${T[0] + 30} ${T[1] - 2}`} />
          <path d={`M${T[0] - 24} ${T[1] + 32} Q${T[0]} ${T[1] + 40} ${T[0] + 24} ${T[1] + 26}`} />
        </g>
        <line x1={428} y1={514} x2={364} y2={T[1] + 4} stroke={B.muted} strokeWidth={1.5} pointerEvents="none" />
        <Label x={432} y={524}>
          jądro
        </Label>
      </SvgPart>

      {/* najądrze */}
      <SvgPart id="najadrze" anchor={[404, 456 + d]}>
        <path
          d={`M352 ${468 + d} C380 ${462 + d} 394 ${494 + d} 386 ${530 + d} C380 ${556 + d} 368 ${572 + d} 352 ${580 + d}`}
          fill="none"
          stroke={lit(2) ? B.accent : mix(TISSUE, BG, 0.25)}
          strokeWidth={15}
          strokeLinecap="round"
        />
        <circle cx={360} cy={470 + d} r={13} fill={mix(TISSUE, BG, 0.25)} stroke={lit(2) ? B.accent : "none"} strokeWidth={3} />
        <line x1={428} y1={470} x2={392} y2={490 + d} stroke={B.muted} strokeWidth={1.5} pointerEvents="none" />
        <Label x={432} y={478}>
          najądrze
        </Label>
      </SvgPart>

      {/* prącie */}
      <SvgPart id="pracie" anchor={[108, 432]}>
        <polyline points={ptsAttr(penis)} fill="none" stroke={TISSUE} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={ptsAttr(penis)} fill="none" stroke={mix(TISSUE, BG, 0.55)} strokeWidth={45} strokeLinecap="round" strokeLinejoin="round" />
        <Label x={138} y={492} anchor="end">
          prącie
        </Label>
      </SvgPart>

      {/* cewka moczowa */}
      <SvgPart id="cewka-moczowa" anchor={[64, 538]}>
        <polyline points={ptsAttr(urethra)} fill="none" stroke={URINE} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={ptsAttr(urethra)} fill="none" stroke="transparent" strokeWidth={18} />
        <line x1={120} y1={574} x2={154} y2={552} stroke={B.muted} strokeWidth={1.5} pointerEvents="none" />
        <Label x={24} y={580}>
          cewka
        </Label>
        <Label x={24} y={612}>
          moczowa
        </Label>
      </SvgPart>

      {/* droga plemników: podświetlona trasa i kropka */}
      {droga >= 2 && (
        <g pointerEvents="none">
          <polyline points={polySub(route.poly, fOf(1), Math.max(fOf(1) + 0.001, f))} fill="none" stroke={B.accent} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
        </g>
      )}
      {droga >= 1 && (
        <g pointerEvents="none">
          <circle cx={droga === 1 ? T[0] : dot[0]} cy={droga === 1 ? T[1] : dot[1]} r={12} fill={B.accent} fillOpacity={0.3} />
          <circle cx={droga === 1 ? T[0] : dot[0]} cy={droga === 1 ? T[1] : dot[1]} r={6} fill={B.accent} />
        </g>
      )}

      {/* temperatura w mosznie i hormon */}
      <g pointerEvents="none">
        <Label x={432} y={634} color={B.text} weight={700}>
          ok. 34–35 °C
        </Label>
        {hormony && (
          <>
            <rect x={428} y={533} width={164} height={34} rx={17} fill={C_T} fillOpacity={0.16} stroke={C_T} strokeWidth={1.5} />
            <Label x={510} y={558} anchor="middle" color={C_T} weight={700}>
              testosteron
            </Label>
          </>
        )}
      </g>
    </>
  );
}

/* ════════════════════════════ scena ════════════════════════════ */

export default function UkladRozrodczy() {
  const scene = useScene();
  const uklad = useSceneValue<string>("uklad", "zenski") === "meski" ? "meski" : "zenski";
  const hormony = !!useSceneValue("hormony", false);
  const etap = clamp(Math.round(Number(useSceneValue<number>("etap", 0))), 0, 7);
  const droga = clamp(Math.round(Number(useSceneValue<number>("droga", 0))), 0, 5);
  const playing = useAutoplay("odtwarzaj", "etap", etap, { min: 1, max: 7, inc: 1, ms: 1800 });

  // zmiana kroku przewodnika zatrzymuje odtwarzanie
  const playRef = useRef(playing);
  playRef.current = playing;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  useEffect(() => {
    if (playRef.current) setValue.current("odtwarzaj", false);
  }, [scene.step]);

  const label =
    uklad === "zenski"
      ? `Żeński układ rozrodczy, przekrój od przodu: jajniki, jajowody ze strzępkami, macica z błoną śluzową, pochwa.${etap ? ` ${ETAPY[etap]!.title}: ${ETAPY[etap]!.sub}.` : ""}`
      : `Męski układ rozrodczy, przekrój z boku: jądro w mosznie, najądrze, nasieniowód, pęcherzyk nasienny, prostata, cewka moczowa w prąciu, pęcherz moczowy.${droga ? ` ${DROGA[droga]!.sub}.` : ""}`;
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ fontFamily: FONT }}>
      {uklad === "zenski" ? <Zenski etap={etap} hormony={hormony} /> : <Meski droga={droga} hormony={hormony} />}
    </SvgStage>
  );
}

