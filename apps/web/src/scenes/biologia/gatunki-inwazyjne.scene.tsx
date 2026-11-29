/**
 * Gatunki obce w ekosystemie, droga plastiku i zarastanie łąki (2D, SVG) – trzy widoki jednej sceny (`widok`):
 *
 * 1. "inwazja" – fragment ekosystemu jako siatka 10 × 5 kęp/osobników. Zielone = gatunki rodzime, żółte =
 *    gatunek obcy. Gatunek wchodzi z jednego miejsca (ogród, pobocze, ujście rzeki) i co roku zajmuje kolejne
 *    pola – nie ma tu naturalnych wrogów, więc nic go nie zatrzymuje. Przykłady z lekcji (`gatunek`):
 *    nawłoć kanadyjska i barszcz Sosnowskiego na łące (wypierają rośliny rodzime), rak pręgowany w rzece
 *    (przenosi dżumę raczą – choroba idzie przed nim i zabija raka szlachetnego, sam jest odporny) oraz
 *    kasztanowiec – gatunek obcy, ale nie inwazyjny: rośnie tylko tam, gdzie go posadzono. Wykres pod siatką
 *    liczy pola z rysunku (liczby umowne, tempo nie w skali – pokazujemy kierunek zmian, nie prawdziwe dane).
 * 2. "plastik" – droga plastiku z lekcji (`etap` 0–4): makroplastik w wodzie (zwierzęta się plączą, mylą folię
 *    z pokarmem) → rozpad w słońcu i falach → mikroplastik (< 5 mm; także ze ścierania opon i prania tkanin
 *    syntetycznych) → połyka go plankton → dalej małże i ryby, ptaki i człowiek. Kropki plastiku są umowne;
 *    scena nie twierdzi, że w wyższych ogniwach jest go więcej.
 * 3. "sukcesja" – podmokła łąka z lekcji o formach ochrony: bez koszenia (ochrona bierna) od skraju lasu wchodzą
 *    krzewy i młode drzewa, cień wypiera światłolubne storczyki, a ptaki łąkowe tracą otwartą przestrzeń.
 *    `koszenie` (ochrona czynna: raz w roku, po okresie lęgowym) usuwa siewki krzewów i łąka zostaje otwarta.
 *
 * Elementy (id → YAML `parts`):
 *   inwazja:  "rodzime", "obcy", "wejscie", "wykres"
 *   plastik:  "makroplastik", "rozpad", "mikroplastik", "opony", "pranie", "plankton", "ryby-malze", "ptaki", "czlowiek"
 *   sukcesja: "laka", "krzewy", "storczyki", "ptaki-lakowe", "las" (skraj lasu – rząd świerków u góry), "wykres"
 * Stan (`controls` / `state` / `params`):
 *   widok     ("inwazja") – "inwazja" | "plastik" | "sukcesja",
 *   gatunek   ("nawloc")  – "nawloc" | "barszcz" | "rak" | "kasztanowiec",
 *   lata      (0)         – lata od pojawienia się gatunku / od zaprzestania koszenia (0–20),
 *   odtwarzaj (false)     – scena sama przesuwa `lata` (albo `etap`); przycisk w scenie włącza i zatrzymuje,
 *   koszenie  (false)     – łąka koszona raz w roku (widok sukcesja),
 *   etap      (0)         – etap drogi plastiku 0–4 (widok plastik).
 */
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, clamp, useAutoplay } from "./svg-wspolne";
import { Guzik, Napis } from "./kosc-laboratorium-wspolne";

const W = 600;
const H = 600;
const COLS = 10;
const ROWS = 5;
const CELL = 56;
const GX = 20;
const GY = 82;
const MAX_LAT = 20;
const RODZ = B.mint;
const OBCY = B.sun;

/* ───────────────────────── wspólne: przycisk odtwarzania ───────────────────────── */

function usePlayback(key: string, value: number, max: number, inc: number, ms: number) {
  const scene = useScene();
  const playing = useAutoplay("odtwarzaj", key, value, { min: 0, max, inc, ms });
  const { motion, setValue } = scene;
  // ograniczenie ruchu: zamiast odtwarzania od razu stan końcowy
  useEffect(() => {
    if (playing && motion === 0) {
      setValue(key, max);
      setValue("odtwarzaj", false);
    }
  }, [playing, motion, setValue, key, max]);
  // „Dalej” tylko wtedy, gdy uczeń zatrzymał odtwarzanie w tym miejscu
  const [pauza, setPauza] = useState<number | null>(null);
  const label = playing ? "Pauza" : value >= max - 1e-9 ? "Od nowa" : pauza === value ? "Dalej" : "Odtwarzaj";
  const toggle = () => {
    setPauza(playing ? value : null);
    setValue("odtwarzaj", !playing);
  };
  return { playing, label, toggle };
}

/* ───────────────────────── ikony ───────────────────────── */

function Rodzima({ x, y, k }: { x: number; y: number; k: number }) {
  // cztery umowne gatunki łąkowe: kwiat, trawa, koniczyna, dzwonek – jeden kolor (rodzime)
  const s = RODZ;
  if (k === 0)
    return (
      <g>
        <path d={`M ${x} ${y + 18} L ${x} ${y - 2}`} stroke={s} strokeWidth={2.5} />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return <circle key={i} cx={x + Math.cos(a) * 6} cy={y - 8 + Math.sin(a) * 6} r={4} fill={s} />;
        })}
        <circle cx={x} cy={y - 8} r={3} fill="#f2f1f8" />
      </g>
    );
  if (k === 1)
    return (
      <path d={`M ${x - 9} ${y + 18} q 2 -16 -4 -26 M ${x} ${y + 18} l 0 -30 M ${x + 9} ${y + 18} q -2 -16 4 -26`} stroke={s} strokeWidth={2.5} fill="none" strokeLinecap="round" />
    );
  if (k === 2)
    return (
      <g>
        <path d={`M ${x} ${y + 18} L ${x} ${y}`} stroke={s} strokeWidth={2.5} />
        <circle cx={x - 5} cy={y - 3} r={5.5} fill={s} />
        <circle cx={x + 5} cy={y - 3} r={5.5} fill={s} />
        <circle cx={x} cy={y - 11} r={5.5} fill={s} />
      </g>
    );
  return (
    <g>
      <path d={`M ${x} ${y + 18} L ${x} ${y - 10} q 6 0 8 6`} stroke={s} strokeWidth={2.5} fill="none" />
      <path d={`M ${x + 4} ${y - 4} l 8 0 l -2 9 l -4 0 Z`} fill="#b9b0f0" />
      <path d={`M ${x - 7} ${y + 6} q -4 -8 0 -14`} stroke={s} strokeWidth={2} fill="none" />
    </g>
  );
}

function Nawloc({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={OBCY} strokeLinecap="round" fill="none">
      <path d={`M ${x} ${y + 20} L ${x} ${y - 14}`} strokeWidth={2.5} />
      <path d={`M ${x} ${y - 14} q 8 -6 14 -2 M ${x} ${y - 8} q 9 -5 15 0 M ${x} ${y - 2} q 8 -4 13 2 M ${x} ${y - 14} q -6 -6 -10 -3`} strokeWidth={4} />
    </g>
  );
}

function Barszcz({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M ${x} ${y + 20} L ${x} ${y - 10}`} stroke={OBCY} strokeWidth={3.5} />
      <path d={`M ${x - 15} ${y - 14} Q ${x} ${y - 26} ${x + 15} ${y - 14}`} stroke={OBCY} strokeWidth={2.5} fill="none" />
      {[-14, -7, 0, 7, 14].map((dx) => (
        <circle key={dx} cx={x + dx} cy={y - 16 - (dx === 0 ? 4 : Math.abs(dx) < 10 ? 2 : -2)} r={3.2} fill={OBCY} />
      ))}
      <path d={`M ${x} ${y + 6} l -12 -4 M ${x} ${y + 12} l 11 -5`} stroke={OBCY} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

function Rak({ x, y, kolor, martwy = false }: { x: number; y: number; kolor: string; martwy?: boolean }) {
  return (
    <g opacity={martwy ? 0.45 : 1} stroke={kolor} fill={martwy ? "none" : kolor} strokeDasharray={martwy ? "3 3" : undefined} strokeWidth={martwy ? 1.6 : 1}>
      <ellipse cx={x} cy={y + 2} rx={6} ry={10} />
      <path d={`M ${x - 5} ${y + 12} L ${x} ${y + 20} L ${x + 5} ${y + 12} Z`} />
      <path d={`M ${x - 4} ${y - 6} q -10 -4 -10 -14 M ${x + 4} ${y - 6} q 10 -4 10 -14`} fill="none" strokeWidth={2.5} />
      <ellipse cx={x - 13} cy={y - 19} rx={4.5} ry={6} />
      <ellipse cx={x + 13} cy={y - 19} rx={4.5} ry={6} />
    </g>
  );
}

function Drzewo({ x, y, kolor, r = 16, obrys = false }: { x: number; y: number; kolor: string; r?: number; obrys?: boolean }) {
  return (
    <g>
      <rect x={x - 3} y={y} width={6} height={18} fill="#6b5240" />
      <circle cx={x} cy={y - r * 0.4} r={r} fill={obrys ? "rgba(236,195,90,0.18)" : kolor} stroke={obrys ? kolor : "none"} strokeWidth={3} />
    </g>
  );
}

function Krzew({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#3f8a6c">
      <circle cx={x - 9} cy={y + 6} r={10} />
      <circle cx={x + 9} cy={y + 6} r={10} />
      <circle cx={x} cy={y - 4} r={12} />
    </g>
  );
}

function Storczyk({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M ${x} ${y + 18} L ${x} ${y - 14}`} stroke={RODZ} strokeWidth={2.5} />
      <path d={`M ${x} ${y + 14} q -9 -4 -10 -14 M ${x} ${y + 10} q 9 -4 9 -13`} stroke={RODZ} strokeWidth={2.5} fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={x + (i % 2 ? 3 : -3)} cy={y - 14 + i * 6} r={3.6} fill={B.violet} />
      ))}
    </g>
  );
}

/* ───────────────────────── wykres ───────────────────────── */

const CH = { x: 64, y: 392, w: 516, h: 132 };

function Wykres({ serie, lata, ymax, legenda }: { serie: { pts: number[]; kolor: string; dash?: string }[]; lata: number; ymax: number; legenda: ReactNode }) {
  const X = (t: number) => CH.x + (t / MAX_LAT) * CH.w;
  const Y = (v: number) => CH.y + CH.h - (v / ymax) * CH.h;
  const kroki = serie[0]?.pts.length ?? 1;
  const dt = MAX_LAT / (kroki - 1);
  return (
    <SvgPart id="wykres" anchor={[CH.x + 26, CH.y + 16]}>
      <rect x={CH.x} y={CH.y} width={CH.w} height={CH.h} fill={B.panel} />
      {[0, 5, 10, 15, 20].map((t) => (
        <g key={t}>
          <line x1={X(t)} y1={CH.y} x2={X(t)} y2={CH.y + CH.h} stroke={B.line} />
          <Napis x={X(t)} y={CH.y + CH.h + 22} anchor={t === MAX_LAT ? "end" : "middle"} size={19} color={B.dim}>
            {t === MAX_LAT ? `${t} lat` : String(t)}
          </Napis>
        </g>
      ))}
      {serie.map((s, i) => {
        const n = Math.max(1, Math.floor(lata / dt + 1e-9) + 1);
        const d = s.pts
          .slice(0, n)
          .map((v, k) => `${k ? "L" : "M"} ${X(k * dt).toFixed(1)} ${Y(v).toFixed(1)}`)
          .join(" ");
        return <path key={i} d={d} stroke={s.kolor} strokeWidth={3.5} fill="none" strokeDasharray={s.dash} strokeLinejoin="round" />;
      })}
      <line x1={X(lata)} y1={CH.y - 4} x2={X(lata)} y2={CH.y + CH.h} stroke={B.text} strokeWidth={1.5} strokeDasharray="4 4" />
      {legenda}
    </SvgPart>
  );
}

/* ───────────────────────── widok 1: inwazja ───────────────────────── */

type Gat = "nawloc" | "barszcz" | "rak" | "kasztanowiec";
const GAT: Record<Gat, { v: number; start: number; wejscie: [number, number]; nazwa: string; rodzime: string; opis: [string, string] }> = {
  nawloc: {
    v: 0.62,
    start: 1,
    wejscie: [0, 1],
    nazwa: "nawłoć kanadyjska",
    rodzime: "rośliny łąkowe",
    opis: ["z Ameryki Płn. · tysiące lekkich nasion,", "do gleby wydziela związki hamujące wzrost innych"],
  },
  barszcz: {
    v: 0.52,
    start: 1,
    wejscie: [0, 4],
    nazwa: "barszcz Sosnowskiego",
    rodzime: "rośliny łąkowe",
    opis: ["z Kaukazu · gęste łany do 3–4 m zagłuszają łąkę;", "sok w słońcu parzy skórę – nie dotykać!"],
  },
  rak: {
    v: 0.5,
    start: 1,
    wejscie: [0, 2],
    nazwa: "rak pręgowany",
    rodzime: "rak szlachetny",
    opis: ["z Ameryki Płn. · przenosi dżumę raczą: sam jest", "odporny, a rodzimego raka szlachetnego zabija"],
  },
  kasztanowiec: {
    v: 0,
    start: 0,
    wejscie: [8, 0],
    nazwa: "kasztanowiec",
    rodzime: "rośliny łąkowe",
    opis: ["z Półwyspu Bałkańskiego · gatunek obcy, ale nie", "inwazyjny: rośnie tam, gdzie go posadzono"],
  },
};
const PARK: [number, number][] = [
  [8, 0],
  [9, 0],
];

interface Pole {
  c: number;
  r: number;
  k: number; // który gatunek rodzimy
  przybycie: number; // rok wejścia gatunku obcego (Infinity – nigdy)
  choroba: number; // rok dotarcia dżumy raczej (tylko rak)
}

function polaInwazji(g: Gat): Pole[] {
  const rnd = seeded(g === "nawloc" ? 11 : g === "barszcz" ? 23 : g === "rak" ? 37 : 5);
  const cfg = GAT[g];
  const pola: Pole[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const d = Math.hypot(c - cfg.wejscie[0], r - cfg.wejscie[1]);
      const jit = rnd() * 1.6;
      const park = PARK.some(([pc, pr]) => pc === c && pr === r);
      let przybycie = Infinity;
      if (g === "kasztanowiec") przybycie = park ? 0 : Infinity;
      else przybycie = cfg.start + d / cfg.v + jit;
      const choroba = g === "rak" ? 0.5 + d / 1.1 + rnd() * 0.8 : Infinity;
      pola.push({ c, r, k: (c * 3 + r * 5 + Math.floor(rnd() * 4)) % 4, przybycie, choroba });
    }
  return pola;
}

function liczInwazje(pola: Pole[], g: Gat, t: number) {
  let rodz = 0;
  let obce = 0;
  for (const p of pola) {
    if (p.przybycie <= t) obce++;
    else if (g === "kasztanowiec" && PARK.some(([c, r]) => c === p.c && r === p.r)) continue;
    else if (p.choroba <= t) continue;
    else rodz++;
  }
  return { rodz, obce };
}

function Inwazja({ lata }: { lata: number }) {
  const raw = useSceneValue<string>("gatunek", "nawloc");
  const g: Gat = raw === "barszcz" || raw === "rak" || raw === "kasztanowiec" ? raw : "nawloc";
  const cfg = GAT[g];
  const pola = useMemo(() => polaInwazji(g), [g]);
  const pb = usePlayback("lata", lata, MAX_LAT, 0.5, 160);
  const woda = g === "rak";
  const serie = useMemo(() => {
    const r: number[] = [];
    const o: number[] = [];
    for (let k = 0; k <= 40; k++) {
      const c = liczInwazje(pola, g, k * 0.5);
      r.push(c.rodz);
      o.push(c.obce);
    }
    return { r, o };
  }, [pola, g]);
  const teraz = liczInwazje(pola, g, lata);
  const cx = (c: number) => GX + c * CELL + CELL / 2;
  const cy = (r: number) => GY + r * CELL + CELL / 2;

  const rodzime: ReactNode[] = [];
  const obce: ReactNode[] = [];
  for (const p of pola) {
    const x = cx(p.c);
    const y = cy(p.r);
    const park = g === "kasztanowiec" && PARK.some(([c, r]) => c === p.c && r === p.r);
    if (p.przybycie <= lata) {
      obce.push(
        <g key={`${p.c}-${p.r}`}>
          {g === "nawloc" && <Nawloc x={x} y={y} />}
          {g === "barszcz" && <Barszcz x={x} y={y} />}
          {g === "rak" && <Rak x={x} y={y} kolor={OBCY} />}
          {g === "kasztanowiec" && <Drzewo x={x} y={y - 4} kolor={OBCY} r={17} obrys />}
        </g>,
      );
    } else if (park) {
      continue;
    } else if (p.choroba <= lata) {
      rodzime.push(<Rak key={`${p.c}-${p.r}`} x={x} y={y} kolor={B.dim} martwy />);
    } else {
      rodzime.push(woda ? <Rak key={`${p.c}-${p.r}`} x={x} y={y} kolor={RODZ} /> : <Rodzima key={`${p.c}-${p.r}`} x={x} y={y} k={p.k} />);
    }
  }
  const er = cfg.wejscie[1];
  const ex = g === "kasztanowiec" ? GX + 8.5 * CELL + CELL / 2 : GX + 2;
  const ey = cy(er);
  const opisWejscia = g === "nawloc" ? "odpady z ogrodu" : g === "barszcz" ? "dawna uprawa" : g === "rak" ? "wsiedlone raki" : "park";

  return (
    <>
      <Guzik x={12} y={4} w={210} h={62} label={pb.label} onClick={pb.toggle} />
      <Napis x={W - 14} y={32} anchor="end" size={26} weight={700} color={B.text}>
        {`rok ${String(Math.floor(lata + 1e-9))}`}
      </Napis>
      <Napis x={W - 14} y={58} anchor="end" size={19} color={B.muted}>
        {g === "kasztanowiec" ? "od posadzenia" : "od pojawienia się gatunku"}
      </Napis>
      <rect x={GX - 6} y={GY - 6} width={COLS * CELL + 12} height={ROWS * CELL + 12} rx={12} fill={woda ? "rgba(111,205,230,0.13)" : "rgba(95,211,163,0.06)"} />
      {woda &&
        [1, 2, 3, 4].map((r) => (
          <path key={r} d={`M ${GX} ${GY + r * CELL} q 30 -6 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 20 0`} stroke="rgba(111,205,230,0.25)" fill="none" />
        ))}
      {g === "kasztanowiec" && <rect x={GX + 8 * CELL - 2} y={GY - 2} width={2 * CELL + 4} height={CELL + 4} rx={8} fill="none" stroke={B.dim} strokeDasharray="5 5" />}
      <SvgPart id="rodzime" anchor={[cx(5), cy(3) - 8]}>
        {rodzime}
        <rect x={GX} y={GY} width={COLS * CELL} height={ROWS * CELL} fill="transparent" />
      </SvgPart>
      <SvgPart id="obcy" anchor={[cx(Math.min(2, COLS - 1)) + (g === "kasztanowiec" ? 6 * CELL : 0), cy(g === "kasztanowiec" ? 0 : er) - 24]}>
        {obce}
      </SvgPart>
      <SvgPart id="wejscie" anchor={[g === "kasztanowiec" ? ex : 36, ey + (g === "kasztanowiec" ? 40 : 0)]}>
        {g !== "kasztanowiec" && (
          <g>
            <path d={`M ${ex - 14} ${ey} l 18 0 m -7 -7 l 7 7 l -7 7`} stroke={OBCY} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        <Napis x={g === "kasztanowiec" ? ex : GX + 4} y={g === "kasztanowiec" ? GY + CELL + 26 : GY + ROWS * CELL + 26} anchor={g === "kasztanowiec" ? "middle" : "start"} size={19} color={B.muted}>
          {g === "kasztanowiec" ? "park" : `wejście: ${opisWejscia}`}
        </Napis>
      </SvgPart>
      <Wykres
        serie={[
          { pts: serie.r, kolor: RODZ },
          { pts: serie.o, kolor: OBCY },
        ]}
        lata={lata}
        ymax={COLS * ROWS}
        legenda={
          <g>
            <Napis x={CH.x + 12} y={CH.y + 24} size={19} color={RODZ} weight={700}>
              {`${cfg.rodzime}: ${teraz.rodz}`}
            </Napis>
            <Napis x={CH.x + CH.w - 12} y={CH.y + 24} anchor="end" size={19} color={OBCY} weight={700}>
              {`${cfg.nazwa}: ${teraz.obce}`}
            </Napis>
          </g>
        }
      />
      <Napis x={14} y={H - 30} size={19} color={B.muted}>
        {cfg.opis[0]}
      </Napis>
      <Napis x={14} y={H - 8} size={19} color={g === "barszcz" ? B.pink : B.muted}>
        {cfg.opis[1]}
      </Napis>
    </>
  );
}

/* ───────────────────────── widok 3: sukcesja ───────────────────────── */

interface PoleS {
  c: number;
  r: number;
  krzew: number; // rok wejścia krzewów (bez koszenia)
  storczyk: boolean;
}
const LAS_Y = GY + 4; // skraj lasu – nad pierwszym rzędem

function polaSukcesji(): PoleS[] {
  const rnd = seeded(71);
  const out: PoleS[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      out.push({ c, r, krzew: 1.5 + r * 2.6 + rnd() * 4, storczyk: (c * 7 + r * 3) % 4 === 1 });
    }
  return out;
}

const SASIEDZI: [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
/** ile sąsiednich pól zarosło (cień dla storczyka) */
function ileCienia(zaj: Set<string>, c: number, r: number) {
  let n = 0;
  for (const [dc, dr] of SASIEDZI) if (zaj.has(`${c + dc},${r + dr}`)) n++;
  return n;
}

function stanSukcesji(pola: PoleS[], koszenie: boolean, t: number) {
  const zaj = new Set<string>();
  if (!koszenie) for (const p of pola) if (p.krzew <= t) zaj.add(`${p.c},${p.r}`);
  let storczyki = 0;
  for (const p of pola) {
    if (!p.storczyk || zaj.has(`${p.c},${p.r}`)) continue;
    // cień: zarośnięte co najmniej dwa sąsiednie pola
    const cien = ileCienia(zaj, p.c, p.r);
    if (cien < 2) storczyki++;
  }
  const otwarte = 1 - zaj.size / pola.length;
  const ptaki = Math.round(6 * clamp((otwarte - 0.35) / 0.55, 0, 1));
  return { zaj, storczyki, ptaki, otwarte };
}

function Sukcesja({ lata }: { lata: number }) {
  const koszenie = !!useSceneValue<boolean>("koszenie", false);
  const pola = useMemo(() => polaSukcesji(), []);
  const pb = usePlayback("lata", lata, MAX_LAT, 0.5, 160);
  const s = stanSukcesji(pola, koszenie, lata);
  const serie = useMemo(() => {
    const st: number[] = [];
    const pt: number[] = [];
    for (let k = 0; k <= 40; k++) {
      const x = stanSukcesji(pola, koszenie, k * 0.5);
      st.push(x.storczyki);
      pt.push(x.ptaki);
    }
    return { st, pt };
  }, [pola, koszenie]);
  const nStorcz = pola.filter((p) => p.storczyk).length;
  const cx = (c: number) => GX + c * CELL + CELL / 2;
  const cy = (r: number) => GY + r * CELL + CELL / 2;
  const krzewy: ReactNode[] = [];
  const laka: ReactNode[] = [];
  const storcz: ReactNode[] = [];
  for (const p of pola) {
    const x = cx(p.c);
    const y = cy(p.r);
    const k = `${p.c}-${p.r}`;
    if (s.zaj.has(`${p.c},${p.r}`)) {
      // po ok. 6 latach krzewy przechodzą w młode drzewa (wierzby)
      krzewy.push(lata - p.krzew > 6 ? <Drzewo key={k} x={x} y={y - 4} kolor="#3f8a6c" r={18} /> : <Krzew key={k} x={x} y={y} />);
    } else if (p.storczyk) {
      const cien = ileCienia(s.zaj, p.c, p.r);
      if (cien < 2) storcz.push(<Storczyk key={k} x={x} y={y} />);
      else laka.push(<Rodzima key={k} x={x} y={y} k={1} />);
    } else {
      laka.push(<Rodzima key={k} x={x} y={y} k={1} />);
    }
  }
  // ptaki łąkowe: tyle par, ile pozwala otwarta przestrzeń (umownie)
  const wolne = pola.filter((p) => !s.zaj.has(`${p.c},${p.r}`) && !p.storczyk && p.r >= 1);
  const ptaki = wolne.filter((_, i) => i % 3 === 1).slice(0, s.ptaki);

  return (
    <>
      <Guzik x={12} y={4} w={210} h={62} label={pb.label} onClick={pb.toggle} />
      <Napis x={W - 14} y={32} anchor="end" size={26} weight={700} color={B.text}>
        {`rok ${String(Math.floor(lata + 1e-9))}`}
      </Napis>
      <Napis x={W - 14} y={58} anchor="end" size={19} color={koszenie ? B.accent : B.muted} weight={koszenie ? 700 : 400}>
        {koszenie ? "koszenie raz w roku, po lęgach" : "nikt nie kosi łąki"}
      </Napis>
      <SvgPart id="las" anchor={[GX + COLS * CELL - 30, LAS_Y - 6]}>
        <rect x={GX - 6} y={GY - 6} width={COLS * CELL + 12} height={6} rx={3} fill="#2f6b55" />
        {Array.from({ length: 20 }, (_, i) => {
          const x = GX + 6 + i * 28.6;
          return <path key={i} d={`M ${x - 9} ${GY - 4} L ${x} ${GY - 20} L ${x + 9} ${GY - 4} Z`} fill="#2f6b55" />;
        })}
      </SvgPart>
      <rect x={GX - 6} y={GY} width={COLS * CELL + 12} height={ROWS * CELL + 6} rx={10} fill="rgba(95,211,163,0.06)" />
      <SvgPart id="laka" anchor={[cx(8), cy(4) - 6]}>
        {laka}
        <rect x={GX} y={GY} width={COLS * CELL} height={ROWS * CELL} fill="transparent" />
      </SvgPart>
      <SvgPart id="storczyki" anchor={[cx(1), cy(4) - 10]}>
        {storcz}
      </SvgPart>
      <SvgPart id="krzewy" anchor={[cx(4), cy(0)]}>
        {krzewy}
      </SvgPart>
      <SvgPart id="ptaki-lakowe" anchor={[cx(6), cy(2) - 8]}>
        {ptaki.map((p) => {
          const x = cx(p.c) + 14;
          const y = cy(p.r) + 8;
          return (
            <g key={`${p.c}-${p.r}`}>
              <ellipse cx={x} cy={y} rx={10} ry={6} fill={B.cyan} />
              <circle cx={x + 9} cy={y - 5} r={4.5} fill={B.cyan} />
              <path d={`M ${x + 13} ${y - 5} l 6 1`} stroke={B.cyan} strokeWidth={2} />
            </g>
          );
        })}
      </SvgPart>
      <Wykres
        serie={[
          { pts: serie.st, kolor: B.violet },
          { pts: serie.pt.map((v) => v * 2), kolor: B.cyan, dash: "8 5" },
        ]}
        lata={lata}
        ymax={nStorcz}
        legenda={
          <g>
            <Napis x={CH.x + 12} y={CH.y + 24} size={19} color={B.violet} weight={700}>
              {`storczyki: ${s.storczyki} z ${nStorcz}`}
            </Napis>
            <Napis x={CH.x + CH.w - 12} y={CH.y + 24} anchor="end" size={19} color={B.cyan} weight={700}>
              {`pary ptaków łąkowych: ${s.ptaki}`}
            </Napis>
          </g>
        }
      />
      <Napis x={14} y={H - 30} size={19} color={B.muted}>
        {koszenie ? "ochrona czynna: koszenie utrzymuje otwarte siedlisko" : "ochrona bierna: łąka sama zarasta (sukcesja)"}
      </Napis>
      <Napis x={14} y={H - 8} size={19} color={B.dim}>
        liczby i tempo umowne
      </Napis>
    </>
  );
}

/* ───────────────────────── widok 2: droga plastiku ───────────────────────── */

const ETAPY = [
  "1. makroplastik: odpady w wodzie",
  "2. rozpad: słońce, fale, ścieranie",
  "3. mikroplastik – drobinki < 5 mm",
  "4. połyka go plankton",
  "5. dalej w sieci pokarmowej",
] as const;

const WODA_Y = 210; // powierzchnia wody

const DROBINY = (() => {
  const r = seeded(91);
  return Array.from({ length: 46 }, () => ({ x: 30 + r() * 450, y: WODA_Y + 18 + r() * 170 }));
})();

function Kropki({ x, y, n, r = 2.6 }: { x: number; y: number; n: number; r?: number }) {
  return (
    <g fill={B.pink}>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={x + ((i * 7) % 13) - 6} cy={y + ((i * 5) % 9) - 4} r={r} />
      ))}
    </g>
  );
}

function Plastik() {
  const etap = clamp(Math.round(Number(useSceneValue<number>("etap", 0))), 0, 4);
  const pb = usePlayback("etap", etap, 4, 1, 1500);
  const mikro = etap >= 2;
  const ile = etap >= 2 ? DROBINY.length : 0;
  return (
    <>
      <Guzik x={12} y={4} w={210} h={62} label={pb.label} onClick={pb.toggle} />
      <Napis x={W - 14} y={32} anchor="end" size={20} weight={700} color={B.text}>
        {ETAPY[etap]}
      </Napis>
      <Napis x={W - 14} y={58} anchor="end" size={19} color={B.muted}>
        różowe kropki = plastik (umownie)
      </Napis>

      {/* ląd, woda, dno */}
      <rect x={0} y={WODA_Y} width={W} height={H - WODA_Y - 64} fill="rgba(111,205,230,0.12)" />
      <path d={`M 0 ${WODA_Y} q 25 -8 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0`} stroke={B.cyan} strokeWidth={2} fill="none" opacity={0.6} />
      <rect x={0} y={H - 64} width={W} height={10} fill="#4a3d4f" />
      <path d={`M 488 ${H - 54} L 522 ${WODA_Y} L ${W} ${WODA_Y} L ${W} ${H - 54} Z`} fill="#33293a" />

      {/* źródła mikroplastiku */}
      <SvgPart id="opony" anchor={[362, 100]}>
        <g opacity={mikro ? 1 : 0.35}>
          <circle cx={330} cy={150} r={22} fill="#2a2938" stroke="#8a87a3" strokeWidth={6} />
          <circle cx={330} cy={150} r={7} fill="#8a87a3" />
          <line x1={300} y1={175} x2={370} y2={175} stroke="#57556a" strokeWidth={5} />
          {mikro && <Kropki x={360} y={186} n={5} r={2.2} />}
          {mikro && <path d={`M 350 192 L 350 ${WODA_Y - 4}`} stroke={B.pink} strokeWidth={2} strokeDasharray="4 4" />}
          <Napis x={330} y={116} anchor="middle" size={19} color={B.muted}>
            opony
          </Napis>
        </g>
      </SvgPart>
      <SvgPart id="pranie" anchor={[480, 100]}>
        <g opacity={mikro ? 1 : 0.35}>
          <rect x={430} y={128} width={50} height={56} rx={8} fill="#4b4a63" />
          <circle cx={455} cy={160} r={15} fill="#2c2b40" stroke="#9a98b0" strokeWidth={3} />
          {mikro && <Kropki x={470} y={196} n={6} r={2.2} />}
          <Napis x={480} y={116} anchor="middle" size={19} color={B.muted}>
            pranie syntetyków
          </Napis>
        </g>
      </SvgPart>

      {/* makroplastik: butelka i folia; żółw myli folię z pokarmem */}
      <SvgPart id="makroplastik" anchor={[70, WODA_Y + 40]}>
        {etap <= 1 ? (
          <g>
            <rect x={40} y={WODA_Y - 14} width={52} height={22} rx={8} fill="none" stroke={B.pink} strokeWidth={3} />
            <rect x={92} y={WODA_Y - 8} width={10} height={10} rx={2} fill={B.pink} />
            <path d={`M 118 ${WODA_Y + 40} q 14 -20 30 0 q -6 18 -4 34 M 126 ${WODA_Y + 44} q 2 16 -4 28 M 140 ${WODA_Y + 44} q 4 14 2 26`} stroke={B.pink} strokeWidth={2.5} fill="none" opacity={0.8} />
            <g transform={`translate(196 ${WODA_Y + 64})`}>
              <ellipse cx={0} cy={0} rx={24} ry={15} fill="#5f9f74" />
              <circle cx={-28} cy={-4} r={8} fill="#5f9f74" />
              <path d="M -10 12 l -10 10 M 12 12 l 10 10 M -10 -12 l -10 -10 M 12 -12 l 10 -10" stroke="#5f9f74" strokeWidth={5} strokeLinecap="round" />
            </g>
          </g>
        ) : (
          <g opacity={0.5}>
            <path d={`M 50 ${WODA_Y - 6} l 18 0 l -4 10 Z M 76 ${WODA_Y - 4} l 12 2 l -6 8 Z`} fill={B.pink} />
          </g>
        )}
        <Napis x={14} y={WODA_Y - 26} size={19} color={B.muted}>
          butelka, folia
        </Napis>
      </SvgPart>

      <SvgPart id="rozpad" anchor={[150, 146]}>
        <g opacity={etap >= 1 ? 1 : 0.3}>
          <circle cx={56} cy={108} r={16} fill={B.sun} opacity={0.9} />
          {etap >= 1 && etap <= 2 && (
            <g fill={B.pink}>
              <path d={`M 120 ${WODA_Y - 4} l 12 -3 l -2 9 Z`} />
              <path d={`M 140 ${WODA_Y - 2} l 8 1 l -3 6 Z`} />
              <path d={`M 156 ${WODA_Y - 3} l 6 0 l -2 5 Z`} />
              <circle cx={172} cy={WODA_Y - 1} r={2.4} />
              <circle cx={182} cy={WODA_Y} r={2} />
            </g>
          )}
          <Napis x={82} y={115} size={19} color={B.muted}>
            słońce i fale
          </Napis>
        </g>
      </SvgPart>

      <SvgPart id="mikroplastik" anchor={[300, WODA_Y + 120]}>
        <g fill={B.pink}>
          {DROBINY.slice(0, ile).map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={2.4} opacity={0.85} />
          ))}
        </g>
        <rect x={20} y={WODA_Y + 10} width={560} height={60} fill="transparent" />
      </SvgPart>

      {/* sieć pokarmowa */}
      <SvgPart id="plankton" anchor={[120, H - 150]}>
        {[60, 100, 140, 180].map((x, i) => (
          <g key={x} opacity={etap >= 3 ? 1 : 0.55}>
            <circle cx={x} cy={H - 120 + (i % 2) * 14} r={10} fill="none" stroke={B.mint} strokeWidth={2.5} />
            <path d={`M ${x - 10} ${H - 120 + (i % 2) * 14} l -6 -5 M ${x + 10} ${H - 120 + (i % 2) * 14} l 6 -5`} stroke={B.mint} strokeWidth={2} />
            {etap >= 3 && <circle cx={x} cy={H - 120 + (i % 2) * 14} r={3} fill={B.pink} />}
          </g>
        ))}
        <Napis x={120} y={H - 78} anchor="middle" size={19} color={B.muted}>
          plankton
        </Napis>
      </SvgPart>
      <SvgPart id="ryby-malze" anchor={[300, H - 160]}>
        <g opacity={etap >= 4 ? 1 : 0.55}>
          <path d={`M 262 ${H - 128} q 26 -22 52 0 q -26 22 -52 0 Z M 314 ${H - 128} l 16 -10 l 0 20 Z`} fill="#7da3b8" />
          <circle cx={274} cy={H - 132} r={2.5} fill="#141327" />
          {etap >= 4 && <Kropki x={290} y={H - 128} n={4} r={2.4} />}
          <path d={`M 392 ${H - 56} q 18 -26 36 0 Z`} fill="#8b86a8" />
          {etap >= 4 && <Kropki x={410} y={H - 62} n={3} r={2.2} />}
        </g>
        <Napis x={318} y={H - 78} anchor="middle" size={19} color={B.muted}>
          ryby, małże
        </Napis>
      </SvgPart>
      <SvgPart id="ptaki" anchor={[240, WODA_Y - 66]}>
        <g opacity={etap >= 4 ? 1 : 0.55}>
          <path d={`M 200 ${WODA_Y - 40} q 20 -18 40 0 q 20 -18 40 0`} stroke="#c9c6dc" strokeWidth={4} fill="none" strokeLinecap="round" />
          {etap >= 4 && <Kropki x={240} y={WODA_Y - 30} n={3} r={2.2} />}
        </g>
      </SvgPart>
      <SvgPart id="czlowiek" anchor={[588, WODA_Y - 50]}>
        <g opacity={etap >= 4 ? 1 : 0.55}>
          <circle cx={560} cy={WODA_Y - 64} r={12} fill="#c9c6dc" />
          <path d={`M 560 ${WODA_Y - 50} L 560 ${WODA_Y - 18} M 545 ${WODA_Y - 40} L 575 ${WODA_Y - 40} M 560 ${WODA_Y - 18} l -10 18 M 560 ${WODA_Y - 18} l 10 18`} stroke="#c9c6dc" strokeWidth={5} strokeLinecap="round" />
          {etap >= 4 && <Kropki x={560} y={WODA_Y - 34} n={3} r={2.2} />}
        </g>
        <Napis x={560} y={WODA_Y + 30} anchor="middle" size={19} color={B.muted}>
          człowiek
        </Napis>
      </SvgPart>
      {etap >= 3 && (
        <g stroke={B.text} strokeWidth={2} fill="none" opacity={0.7} pointerEvents="none">
          <path d={`M 196 ${H - 118} L 250 ${H - 126} m -8 -6 l 8 6 l -8 6`} />
          {etap >= 4 && <path d={`M 340 ${H - 134} Q 470 ${H - 200} 548 ${WODA_Y + 4} m -10 -2 l 10 2 l 0 -10`} />}
          {etap >= 4 && <path d={`M 290 ${H - 150} Q 250 ${WODA_Y + 60} 244 ${WODA_Y - 22} m -6 8 l 6 -8 l 6 8`} />}
        </g>
      )}
      <Napis x={14} y={H - 14} size={19} color={B.dim}>
        także w glebie: szkodzi dżdżownicom i drobnoustrojom
      </Napis>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function GatunkiInwazyjne() {
  const widok = String(useSceneValue<string>("widok", "inwazja"));
  const lata = clamp(Number(useSceneValue<number>("lata", 0)) || 0, 0, MAX_LAT);
  const opis =
    widok === "plastik"
      ? "Droga plastiku: od odpadów w wodzie, przez mikroplastik, do sieci pokarmowej."
      : widok === "sukcesja"
        ? `Łąka po ${Math.floor(lata)} latach.`
        : `Gatunek obcy w ekosystemie po ${Math.floor(lata)} latach.`;
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {widok === "plastik" ? <Plastik /> : widok === "sukcesja" ? <Sukcesja lata={lata} /> : <Inwazja lata={lata} />}
    </SvgStage>
  );
}
