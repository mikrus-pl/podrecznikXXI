/**
 * Odpowiedź immunologiczna dzień po dniu (2D, SVG): wspólna oś 60 dni, a na niej dwa wykresy – ilość patogenu
 * w organizmie (z progiem objawów) i stężenie przeciwciał we krwi. Nad wykresami podgląd „kropli krwi”:
 * patogeny, przeciwciała i komórki pamięci w liczbie odpowiadającej wykresom.
 *
 * Trzy scenariusze (to samo ciało, ten sam patogen, inne przygotowanie):
 *   zakazenie   – dzień 0: pierwsze zakażenie (odpowiedź pierwotna), dzień `kontakt`: ponowny kontakt (odpowiedź wtórna),
 *   szczepionka – dzień 0: szczepionka (antygen, który się nie namnaża), dzień `kontakt`: prawdziwy patogen,
 *   surowica    – dzień 0: gotowe przeciwciała (odporność bierna), dzień `kontakt`: prawdziwy patogen.
 * Wykres rysuje się tylko do bieżącego dnia – przyszłość jest zakryta, żeby dało się ją przewidywać.
 *
 * Elementy (id → YAML `parts`): "krew", "patogen", "przeciwciala", "pamiec", "prog", "preparat", "kontakt".
 * Stan (`state` / `controls` / `params`):
 *   scenariusz ("zakazenie") – "zakazenie" | "szczepionka" | "surowica",
 *   kontakt      (40)   – dzień (ponownego) kontaktu z patogenem, 1…50,
 *   dzien         (0)   – bieżący dzień, 0…60,
 *   odtwarzaj  (false)  – scena sama przesuwa czas,
 *   uklad      ("auto") – "waski" | "szeroki" wymusza szerokość rysunku (domyślnie zależy od proporcji płótna).
 *
 * Model (równania całkowane krokiem 0,01 doby; jednostki umowne, kształt przebiegów zgodny z wiedzą):
 *   patogen P rośnie logistycznie i jest niszczony proporcjonalnie do stężenia przeciwciał;
 *   antygen (patogen albo szczepionka) pobudza swoiste limfocyty – klon E rośnie wykładniczo od garstki
 *   komórek naiwnych (stąd kilkudniowe opóźnienie) i wytwarza przeciwciała; gdy antygen znika, klon się kurczy,
 *   a część komórek zostaje jako komórki pamięci M. Przy następnym kontakcie klon startuje z M (dużo więcej
 *   komórek, szybsze podziały), więc przeciwciała pojawiają się w 1–2 doby i jest ich kilka razy więcej.
 *   Przeciwciała z surowicy tylko się rozkładają (okres półtrwania ok. 6 dni); dopóki jest ich dużo, niszczą
 *   patogen, zanim pobudzi limfocyty – więc nie zostaje po nich pamięć.
 * Przy tych liczbach: pierwsze zakażenie = objawy od 3. do 10. dnia, szczyt przeciwciał ok. 16. dnia; odpowiedź
 * wtórna – po 2 dobach więcej przeciwciał niż w szczycie pierwotnej, szczyt ok. 4 razy wyższy; surowica chroni
 * ok. 13 dni; szczepionka chroni od ok. 5. dnia.
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Antibody, C_AB, C_CELL, C_GERM, C_PREP, Germ, H, usePlayback, useSceneWidth, useSyncOnSelect } from "./bariery-ochronne-wspolne";
import { B, FONT, clamp } from "./svg-wspolne";

const DAYS = 60;
const DT = 0.01;
const SAMPLE = 0.25;
/** powyżej tej ilości patogenu pojawiają się objawy (ta sama wartość co w scenie lekooporności) */
const SYMPTOMS = 0.3;
const P_TOP = 1.05;
const A_TOP = 1.1;

const C_PAT = C_GERM;
const C_MEM = C_CELL;

type Scenario = "zakazenie" | "szczepionka" | "surowica";

interface Series {
  /** patogen (0…1) */
  P: number[];
  /** przeciwciała własne */
  Ao: number[];
  /** przeciwciała podane w surowicy */
  Ap: number[];
  /** komórki pamięci (0…1) */
  M: number[];
  /** antygen ze szczepionki */
  V: number[];
}

/** Parametry modelu (doby, jednostki umowne). */
const Q = {
  r: 0.95, // tempo namnażania patogenu
  dose: 0.02, // porcja patogenu przy kontakcie
  protect: 0.05, // stężenie przeciwciał, przy którym patogen przestaje przybywać
  gone: 1e-3, // poniżej tej ilości patogen jest usunięty
  present: 60, // jak szybko antygen pobudza limfocyty
  memSense: 20, // komórki pamięci rozpoznają antygen dużo szybciej
  tauG: 1.5, // jak długo pobudzenie trwa po zniknięciu antygenu
  grow: 1.4, // tempo podziałów pobudzonych limfocytów
  memGrow: 1, // komórki pamięci dzielą się szybciej
  naive: 1e-4, // garstka limfocytów naiwnych pasujących do antygenu
  memPool: 0.05, // tyle komórek startuje przy pełnej pamięci
  cap1: 0.2, // największy klon przy odpowiedzi pierwotnej
  cap2: 1, // … i przy wtórnej
  tauE: 2, // czas życia komórek wytwarzających przeciwciała
  make: 0.4, // wytwarzanie przeciwciał
  keep: 0.0032, // niewielkie stałe wytwarzanie po chorobie
  tauOwn: 14,
  tauSerum: 9,
  serum: 0.45, // dawka gotowych przeciwciał
  memMake: 4,
  tauM: 4,
  vaccine: 0.3, // dawka antygenu w szczepionce
  tauV: 6,
} as const;

function simulate(sc: Scenario, contact: number): Series {
  let P = sc === "zakazenie" ? Q.dose : 0;
  let V = sc === "szczepionka" ? Q.vaccine : 0;
  let Ap = sc === "surowica" ? Q.serum : 0;
  let G = 0; // pobudzenie limfocytów przez antygen (0…1)
  let E = 0; // klon komórek wytwarzających przeciwciała
  let Ao = 0;
  let Mn = 0; // komórki pamięci w trakcie powstawania
  let M = 0; // komórki pamięci gotowe do działania
  const out: Series = { P: [], Ao: [], Ap: [], M: [], V: [] };
  const steps = Math.round(DAYS / DT);
  const every = Math.round(SAMPLE / DT);
  const contactStep = Math.round(contact / DT);
  const kill = Q.r / Q.protect;
  for (let i = 0; i <= steps; i++) {
    if (i === contactStep && contact > 0) P += Q.dose;
    if (i % every === 0) {
      out.P.push(P);
      out.Ao.push(Ao);
      out.Ap.push(Ap);
      out.M.push(M);
      out.V.push(V);
    }
    const A = Ao + Ap;
    const dP = Q.r * P * (1 - P * P) - kill * A * P;
    const dV = -V / Q.tauV - 0.5 * kill * A * V;
    // gotowe przeciwciała z surowicy neutralizują antygen, zanim pobudzi limfocyty naiwne (dlatego surowica nie zostawia pamięci)
    const free = Math.max(0, 1 - Ap / Q.protect);
    const dG = Q.present * (free + Q.memSense * M) * (P + V) * (1 - G) - G / Q.tauG;
    const cap = Q.cap1 + (Q.cap2 - Q.cap1) * M;
    const dE = Q.grow * (1 + Q.memGrow * M) * G * (E + Q.naive + Q.memPool * M) * Math.max(0, 1 - E / cap) - E / Q.tauE;
    const dAo = Q.make * E + Q.keep * M - Ao / Q.tauOwn;
    const dMn = Q.memMake * E * (1 - Mn);
    // komórki pamięci dojrzewają dopiero, gdy pobudzenie wygasa
    const dM = (Math.max(0, 1 - G / 0.25) * (Mn - M)) / Q.tauM;
    P += dP * DT;
    V += dV * DT;
    G = clamp(G + dG * DT, 0, 1);
    E += dE * DT;
    Ao += dAo * DT;
    Ap += (-Ap / Q.tauSerum) * DT;
    Mn += dMn * DT;
    M += dM * DT;
    if (P < Q.gone) P = 0;
    if (V < 1e-4) V = 0;
  }
  return out;
}

function at(series: number[], t: number) {
  const f = clamp(t / SAMPLE, 0, series.length - 1);
  const i = Math.floor(f);
  const k = f - i;
  return (series[i] ?? 0) * (1 - k) + (series[Math.min(i + 1, series.length - 1)] ?? 0) * k;
}

/** Próbki szeregu od dnia 0 do `day` (z dokładnym punktem końcowym). */
function upTo(series: number[], day: number): [number, number][] {
  const n = Math.floor(day / SAMPLE + 1e-9);
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) pts.push([i * SAMPLE, series[i] ?? 0]);
  if (day > n * SAMPLE + 1e-9) pts.push([day, at(series, day)]);
  return pts;
}

interface Spot {
  x: number;
  y: number;
  ph: number;
  rot: number;
}

/** Miejsca na cząstki w podglądzie krwi: potasowane pola siatki z lekkim rozrzutem (cząstki na siebie nie nachodzą). */
function makeSpots(cols: number, rows: number, seed: number): Spot[] {
  const rnd = seeded(seed);
  const spots: Spot[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      spots.push({ x: (c + 0.5 + (rnd() - 0.5) * 0.36) / cols, y: (r + 0.5 + (rnd() - 0.5) * 0.3) / rows, ph: rnd() * Math.PI * 2, rot: (rnd() - 0.5) * 70 });
  for (let i = spots.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [spots[i], spots[j]] = [spots[j]!, spots[i]!];
  }
  return spots;
}

/** zakresy puli miejsc dla poszczególnych rodzajów cząstek */
const N_PAT = 28;
const N_AB = 46;
const N_VAC = 8;
const N_MEM = 5;

function MemoryCell({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}>
      <circle r={11.5} fill="rgba(111,205,230,0.2)" stroke={C_MEM} strokeWidth={2.2} />
      <circle r={5.2} fill={C_MEM} />
    </g>
  );
}

const pl = (v: number) => v.toLocaleString("pl-PL", { maximumFractionDigits: 1 });

export default function OdpowiedzImmunologiczna() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const scRaw = String(useSceneValue("scenariusz", "zakazenie"));
  const scSet: Scenario = scRaw === "szczepionka" || scRaw === "surowica" ? scRaw : "zakazenie";
  // „szczepionka albo surowica” wybrana w trybie „Odkrywaj” przy scenariuszu bez zastrzyku – pokaż szczepionkę
  useSyncOnSelect((id) => (id === "preparat" && scSet === "zakazenie" ? { scenariusz: "szczepionka" } : null));
  const sc: Scenario = (scene.active ?? scene.focus) === "preparat" && scSet === "zakazenie" ? "szczepionka" : scSet;
  const contact = clamp(Math.round(Number(useSceneValue<number>("kontakt", 40)) || 0), 0, 55);
  const day = clamp(Number(useSceneValue<number>("dzien", 0)) || 0, 0, DAYS);
  usePlayback("odtwarzaj", "dzien", day, { min: 0, max: DAYS, inc: 0.5, ms: 100 });
  // jedna kolumna o stałej wysokości; szerokość rysunku dopasowuje się do proporcji płótna (telefon ≈ kwadrat)
  const { ref, W } = useSceneWidth<SVGSVGElement>();

  const sim = useMemo(() => simulate(sc, contact), [sc, contact]);

  const L = {
    dayX: 20, headY: 36, statusX: W - 20, fBig: 28, f: 23,
    sx: 16, sy: 48, sw: W - 32, sh: 120, cols: Math.round((W - 32) / 31.5), rows: 5, ps: 0.95,
    memX: 20, memY: 198,
    legX: 20, legY: 578,
    gx: 28, gw: W - 56,
    pTitle: 232, py: 240, ph: 76,
    aTitle: 362, ay: 370, ah: 136,
    tickY: 534,
  };

  const spots = useMemo(() => makeSpots(L.cols, L.rows, 23), [L.cols, L.rows]);

  /* ── wartości w bieżącym dniu ── */
  const P = at(sim.P, day);
  const Ao = at(sim.Ao, day);
  const Ap = at(sim.Ap, day);
  const M = at(sim.M, day);
  const V = at(sim.V, day);
  const ill = P > SYMPTOMS;
  const nPat = P <= 0 ? 0 : Math.max(1, Math.round(P * N_PAT));
  const nPas = Ap < 0.008 ? 0 : Math.min(N_AB, Math.max(1, Math.round(Ap * N_AB)));
  const nOwn = Ao < 0.008 ? 0 : Math.min(N_AB - nPas, Math.max(1, Math.round(Ao * N_AB)));
  const nVac = V <= 0 ? 0 : Math.max(1, Math.round((V / Q.vaccine) * N_VAC));
  const nMem = Math.round(M * N_MEM);
  const memText = nMem === 0 ? "brak" : M < 0.6 ? "powstają" : "są";

  /* ── osie ── */
  const X = (t: number) => L.gx + (t / DAYS) * L.gw;
  const YP = (v: number) => L.py + L.ph - (clamp(v, 0, P_TOP) / P_TOP) * L.ph;
  const YA = (v: number) => L.ay + L.ah - (clamp(v, 0, A_TOP) / A_TOP) * L.ah;
  const pt = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;

  const paths = useMemo(() => {
    const p = upTo(sim.P, day);
    const ao = upTo(sim.Ao, day);
    const ap = upTo(sim.Ap, day);
    const pTop = p.map(([t, v]) => pt(X(t), YP(v)));
    const pArea = `M${pt(X(0), YP(0))} L${pTop.join(" L")} L${pt(X(day), YP(0))} Z`;
    const pLine = `M${pTop.join(" L")}`;
    const hasSerum = ap.some(([, v]) => v > 0.004);
    const sTop = ap.map(([t, v]) => pt(X(t), YA(v)));
    const sArea = hasSerum ? `M${pt(X(0), YA(0))} L${sTop.join(" L")} L${pt(X(day), YA(0))} Z` : "";
    const sLine = hasSerum ? `M${sTop.join(" L")}` : "";
    // własne przeciwciała – pasmo nad przeciwciałami z surowicy, od chwili gdy się pojawią
    const first = ao.findIndex(([, v]) => v > 0.004);
    let oArea = "";
    let oLine = "";
    if (first >= 0) {
      const from = Math.max(0, first - 1);
      const top = ao.slice(from).map(([t, v], i) => pt(X(t), YA(v + (ap[from + i]?.[1] ?? 0))));
      const bottom = ap
        .slice(from)
        .map(([t, v]) => pt(X(t), YA(v)))
        .reverse();
      oArea = `M${top.join(" L")} L${bottom.join(" L")} Z`;
      oLine = `M${top.join(" L")}`;
    }
    return { pArea, pLine, sArea, sLine, oArea, oLine };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sim, day, W]);

  /* ── cząstki w podglądzie krwi ── */
  const cell = Math.min(L.sw / L.cols, L.sh / L.rows);
  const spot = (i: number) => {
    const s = spots[i % spots.length]!;
    // powolny dryf zależny od dnia – w spoczynku nic się nie rusza
    const dx = Math.cos(s.ph + day * 0.55) * cell * 0.1;
    const dy = Math.sin(s.ph * 1.3 + day * 0.4) * cell * 0.1;
    // margines: cząstki przy krawędzi nie są przycinane ramką podglądu
    return { x: L.sx + 12 + s.x * (L.sw - 24) + dx, y: L.sy + 9 + s.y * (L.sh - 18) + dy, rot: s.rot + Math.sin(s.ph + day * 0.3) * 14 };
  };
  const iPat = 0;
  const iAb = N_PAT;
  const iVac = N_PAT + N_AB;
  const iMem = iVac + N_VAC;
  const firstPat = spot(iPat);
  const firstAb = spot(nOwn > 0 ? iAb : iAb + N_AB - 1);
  const firstMem = spot(iMem);

  // napis „próg objawów” stoi po tej stronie wykresu, po której nie zasłoni go fala patogenu
  const labelLeft = useMemo(() => {
    const peak = (from: number, to: number) => Math.max(...sim.P.slice(Math.round(from / SAMPLE), Math.round(to / SAMPLE) + 1));
    return peak(38, DAYS) > 0.15 && peak(0, 22) < 0.15;
  }, [sim]);

  const day0 = sc === "zakazenie" ? "zakażenie" : sc;
  const contactOn = contact > 0;
  const glyphY = L.py + L.ph + 12;
  const tri = (x: number, y: number, r: number) => `M${x} ${y - r} L${x + r} ${y + r * 0.8} L${x - r} ${y + r * 0.8} Z`;
  const diamond = (x: number, y: number, r: number) => `M${x} ${y - r} L${x + r} ${y} L${x} ${y + r} L${x - r} ${y} Z`;
  const gr = 8;

  const abTitle =
    sc === "surowica" ? (
      <>
        <tspan fill={B.text}>przeciwciała: </tspan>
        <tspan fill={C_PREP}>z surowicy</tspan>
        <tspan fill={B.muted}> i </tspan>
        <tspan fill={C_AB}>własne</tspan>
      </>
    ) : (
      <tspan fill={C_AB}>przeciwciała we krwi</tspan>
    );

  const legend: { glyph: "tri" | "diamond"; color: string; text: string; id: "preparat" | "kontakt" }[] =
    sc === "zakazenie"
      ? [{ glyph: "tri", color: C_PAT, text: contactOn ? `kontakt z patogenem: dzień 0 i ${contact}` : "kontakt z patogenem: dzień 0", id: "kontakt" }]
      : [
          { glyph: "diamond", color: C_PREP, text: sc, id: "preparat" },
          ...(contactOn ? [{ glyph: "tri" as const, color: C_PAT, text: `kontakt z patogenem`, id: "kontakt" as const }] : []),
        ];

  const describe = `Dzień ${pl(day)}. Scenariusz: ${day0} w dniu 0${contactOn ? `, kontakt z patogenem w dniu ${contact}` : ""}. Patogen: ${Math.round(P * 100)}% (próg objawów 30%), ${ill ? "objawy choroby" : "bez objawów choroby"}. Przeciwciała: ${Math.round(((Ao + Ap) / A_TOP) * 100)}% skali. Komórki pamięci: ${memText}.`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describe}>
      <defs>
        <clipPath id={`${uid}-strip`}>
          <rect x={L.sx} y={L.sy} width={L.sw} height={L.sh} rx={16} />
        </clipPath>
        <linearGradient id={`${uid}-bg`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1d1a33" />
          <stop offset="1" stopColor="#131124" />
        </linearGradient>
      </defs>

      {/* nagłówek: dzień i samopoczucie */}
      <text x={L.dayX} y={L.headY} fontSize={L.fBig} fontWeight={700} fill={B.text} fontFamily={FONT}>
        dzień {pl(day)}
      </text>
      <text x={L.statusX} y={L.headY} textAnchor="end" fontSize={L.f} fontWeight={ill ? 700 : 400} fill={ill ? C_PAT : B.muted} fontFamily={FONT}>
        {ill ? "objawy choroby" : "bez objawów choroby"}
      </text>

      {/* podgląd krwi */}
      <SvgPart id="krew" anchor={[L.sx + L.sw - 26, L.sy + 26]}>
        <rect x={L.sx} y={L.sy} width={L.sw} height={L.sh} rx={16} fill={`url(#${uid}-bg)`} stroke={B.line} strokeWidth={1.5} />
      </SvgPart>
      <g clipPath={`url(#${uid}-strip)`}>
        <SvgPart id="preparat">
          {Array.from({ length: nVac }, (_, i) => {
            const s = spot(iVac + i);
            return <Germ key={i} x={s.x} y={s.y} s={L.ps * 0.9} variant="atrapa" />;
          })}
        </SvgPart>
        <SvgPart id="patogen" anchor={[firstPat.x, firstPat.y]}>
          {Array.from({ length: nPat }, (_, i) => {
            const s = spot(iPat + i);
            return <Germ key={i} x={s.x} y={s.y} s={L.ps} />;
          })}
          <circle cx={firstPat.x} cy={firstPat.y} r={1} fill="transparent" />
        </SvgPart>
        <SvgPart id="przeciwciala" anchor={[firstAb.x, firstAb.y]}>
          {Array.from({ length: nOwn }, (_, i) => {
            const s = spot(iAb + i);
            return <Antibody key={`o${i}`} x={s.x} y={s.y} s={L.ps} rot={s.rot} color={C_AB} />;
          })}
          {Array.from({ length: nPas }, (_, i) => {
            const s = spot(iAb + N_AB - 1 - i);
            return <Antibody key={`p${i}`} x={s.x} y={s.y} s={L.ps} rot={s.rot} color={C_PREP} />;
          })}
          <circle cx={firstAb.x} cy={firstAb.y} r={1} fill="transparent" />
        </SvgPart>
        <SvgPart id="pamiec" anchor={[firstMem.x, firstMem.y]}>
          {Array.from({ length: nMem }, (_, i) => {
            const s = spot(iMem + i);
            return <MemoryCell key={i} x={s.x} y={s.y} s={L.ps} />;
          })}
          <circle cx={firstMem.x} cy={firstMem.y} r={1} fill="transparent" />
        </SvgPart>
      </g>

      {/* komórki pamięci – stan słownie */}
      <SvgPart id="pamiec">
        <g opacity={nMem ? 1 : 0.45}>
          <MemoryCell x={L.memX + 12} y={L.memY - 8} s={0.95} />
        </g>
        <text x={L.memX + 32} y={L.memY} fontSize={L.f} fill={B.muted} fontFamily={FONT}>
          komórki pamięci:{" "}
          <tspan fill={nMem ? C_MEM : B.muted} fontWeight={nMem ? 700 : 400}>
            {memText}
          </tspan>
        </text>
      </SvgPart>

      {/* linie zdarzeń przez oba wykresy */}
      <g stroke={B.line} strokeWidth={1.5} strokeDasharray="4 5">
        {contactOn && <line x1={X(contact)} x2={X(contact)} y1={L.py} y2={L.ay + L.ah} stroke="rgba(236,122,162,0.45)" />}
      </g>

      {/* wykres 1: patogen */}
      <SvgPart id="patogen">
        <text x={L.gx} y={L.pTitle} fontSize={L.f} fontWeight={700} fill={C_PAT} fontFamily={FONT}>
          patogen w organizmie
        </text>
        <rect x={L.gx} y={L.py} width={L.gw} height={L.ph} rx={6} fill="rgba(255,255,255,0.03)" />
        <path d={paths.pArea} fill={C_PAT} fillOpacity={0.5} />
        <path d={paths.pLine} fill="none" stroke={C_PAT} strokeWidth={2.4} strokeLinejoin="round" />
        <line x1={L.gx} x2={L.gx + L.gw} y1={YP(0)} y2={YP(0)} stroke={B.line} strokeWidth={1.5} />
      </SvgPart>
      <SvgPart id="prog" anchor={[labelLeft ? L.gx + 190 : L.gx + L.gw - 190, YP(SYMPTOMS) - 4]}>
        <line x1={L.gx} x2={L.gx + L.gw} y1={YP(SYMPTOMS)} y2={YP(SYMPTOMS)} stroke={C_PAT} strokeWidth={1.8} strokeDasharray="7 6" />
        <text
          x={labelLeft ? L.gx + 6 : L.gx + L.gw - 6}
          y={YP(SYMPTOMS) - 8}
          textAnchor={labelLeft ? "start" : "end"}
          fontSize={L.f - 1}
          fill={C_PAT}
          fontFamily={FONT}
          stroke="#121021"
          strokeWidth={5}
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          próg objawów
        </text>
      </SvgPart>

      {/* zdarzenia na osi: zastrzyk w dniu 0 i kontakty z patogenem */}
      {sc !== "zakazenie" && (
        <SvgPart id="preparat" anchor={[X(0) + 30, glyphY]}>
          <path d={diamond(X(0) + gr, glyphY, gr)} fill={C_PREP} />
        </SvgPart>
      )}
      <SvgPart id="kontakt" anchor={[X(contactOn ? contact : 0), glyphY]}>
        {sc === "zakazenie" && <path d={tri(X(0) + gr, glyphY, gr)} fill={C_PAT} />}
        {contactOn && <path d={tri(X(contact), glyphY, gr)} fill={C_PAT} />}
        <circle cx={X(contactOn ? contact : 0)} cy={glyphY} r={1} fill="transparent" />
      </SvgPart>

      {/* wykres 2: przeciwciała */}
      <SvgPart id="przeciwciala">
        <text x={L.gx} y={L.aTitle} fontSize={L.f} fontWeight={700} fontFamily={FONT}>
          {abTitle}
        </text>
        <rect x={L.gx} y={L.ay} width={L.gw} height={L.ah} rx={6} fill="rgba(255,255,255,0.03)" />
        {paths.sArea && <path d={paths.sArea} fill={C_PREP} fillOpacity={0.3} />}
        {paths.sLine && <path d={paths.sLine} fill="none" stroke={C_PREP} strokeWidth={2.4} strokeLinejoin="round" />}
        {paths.oArea && <path d={paths.oArea} fill={C_AB} fillOpacity={0.22} />}
        {paths.oLine && <path d={paths.oLine} fill="none" stroke={C_AB} strokeWidth={2.8} strokeLinejoin="round" />}
        <line x1={L.gx} x2={L.gx + L.gw} y1={YA(0)} y2={YA(0)} stroke={B.line} strokeWidth={1.5} />
      </SvgPart>

      {/* oś dni */}
      <g fontFamily={FONT} fontSize={L.f - 1} fill={B.muted}>
        {Array.from({ length: 7 }, (_, i) => {
          const d = i * 10;
          return (
            <g key={d}>
              <line x1={X(d)} x2={X(d)} y1={YA(0)} y2={YA(0) + 7} stroke={B.line} strokeWidth={1.5} />
              <text x={X(d)} y={L.tickY} textAnchor={i === 0 ? "start" : i === 6 ? "end" : "middle"}>
                {i === 6 ? "60 dni" : d}
              </text>
            </g>
          );
        })}
      </g>

      {/* wskaźnik bieżącego dnia */}
      <g pointerEvents="none">
        <line x1={X(day)} x2={X(day)} y1={L.py} y2={L.ay + L.ah} stroke={B.text} strokeWidth={1.5} opacity={0.75} />
        <circle cx={X(day)} cy={YP(P)} r={5} fill={C_PAT} stroke={B.text} strokeWidth={1.5} />
        <circle cx={X(day)} cy={YA(Ao + Ap)} r={5} fill={Ao > Ap ? C_AB : Ap > 0.004 ? C_PREP : C_AB} stroke={B.text} strokeWidth={1.5} />
      </g>

      {/* legenda zdarzeń */}
      <g fontFamily={FONT} fontSize={L.f - 1} fill={B.muted}>
        {(() => {
          let x = L.legX;
          return legend.map((item, i) => {
            const x0 = x;
            const y = L.legY;
            // szerokość napisu szacowana z liczby znaków – wystarcza do ustawienia dwóch pozycji obok siebie
            x += 30 + item.text.length * (L.f - 1) * 0.54 + 26;
            return (
              <SvgPart key={item.id + i} id={item.id}>
                <path d={item.glyph === "tri" ? tri(x0 + gr, y - 7, gr) : diamond(x0 + gr, y - 7, gr)} fill={item.color} />
                <text x={x0 + 26} y={y}>
                  {item.text}
                </text>
              </SvgPart>
            );
          });
        })()}
      </g>
    </SvgStage>
  );
}
