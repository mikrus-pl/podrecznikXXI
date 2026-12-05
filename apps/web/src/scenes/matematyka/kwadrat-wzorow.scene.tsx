/**
 * Kwadrat wzorów skróconego mnożenia (SVG) – wzory jako pola prostokątów.
 *
 * Trzy tryby (`tryb`):
 * - „suma” – kwadrat o boku a + b tnie się na cztery kawałki: a², b² i dwa prostokąty ab.
 *   Etap 0: sam stary kwadrat a² i kontur nowego; etap 1: cztery kawałki. Przełącznik `blad` („(a + b)² = a² + b²”)
 *   wysuwa oba prostokąty ab na bok – w kwadracie zostają dwie dziury, czyli brakujące 2ab.
 * - „roznica” – (a − b)² z kwadratu a²: etap 0 – kwadrat a² z liniami cięcia, 1 – odcinamy prawy pasek a·b,
 *   2 – odcinamy dolny pasek a·b, ale jego róg b² był już wycięty (odjęty drugi raz – przerywany kontur),
 *   3 – oddajemy b² raz; zostaje kwadrat (a − b)², więc (a − b)² = a² − 2ab + b².
 * - „roznica-kwadratow” – a² − b²: etap 0 – kwadrat a² z kwadratem b² w rogu, 1 – wycinamy b² (zostaje „L”),
 *   2 – dolny pasek (a − b)×b obraca się i dosuwa z prawej: prostokąt (a + b)×(a − b).
 * - „srednie” (dopisany przez zespół M1a, LO 1 rozsz. „dowodzenie-nierownosci-algebraicznych”) – ten sam kwadrat
 *   o boku a + b pocięty na dwa sposoby: etap 0 – zwykłe cięcie a² + 2ab + b²; etap 1 – cztery prostokąty a × b
 *   ułożone „wiatraczkiem” (wsuwają się z zewnątrz), w środku kwadratowa dziura o boku |a − b|, więc
 *   (a + b)² = 4ab + (a − b)²; etap 2 – stąd nierówności a² + b² ≥ 2ab oraz (a + b)/2 ≥ √(ab), równość tylko
 *   dla a = b (dziura znika). Działa dla dowolnych a, b ≥ 1 (także b ≥ a).
 * Wszystkie pola liczone z suwaków a i b; kratka jednostkowa w każdym kawałku pozwala je policzyć.
 * Dla trybów z różnicą rysunek wymaga b < a (inaczej scena prosi o zmniejszenie b).
 *
 * Kolory: a² – niebieski, b² – fioletowy, prostokąty ab – akcent (limonka), pułapka/błąd – róż.
 *
 * Elementy (id → YAML `parts`): kwadrat-a, kwadrat-b, prostokaty-ab, boki, wzor, dziury (tryb „suma” z błędem),
 * kwadrat-roznicy (tryb „roznica”; w trybie „srednie” – dziura (a − b)²), pasek (tryb „roznica-kwadratow”), przyciski.
 * Stan: tryb ("suma" | "roznica" | "roznica-kwadratow" | "srednie"), a, b (liczby), etap (0–3), blad (bool).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 480;
const GAP = 0.7; // odstęp (w jednostkach) między kawałkami odsuniętymi na bok

type Tryb = "suma" | "roznica" | "roznica-kwadratow" | "srednie";

/** Kawałek w jednostkach: środek (cx, cy), wymiary (w, h) przed obrotem, obrót (stopnie), widoczność. */
type Slot = { cx: number; cy: number; w: number; h: number; rot: number; op: number };
const slot = (x: number, y: number, w: number, h: number, op = 1, rot = 0): Slot => ({ cx: x + w / 2, cy: y + h / 2, w, h, rot, op });
const HIDDEN: Slot = { cx: 0, cy: 0, w: 0, h: 0, rot: 0, op: 0 };
const N_SLOTS = 4;

const MAX_ETAP: Record<Tryb, number> = { suma: 1, roznica: 3, "roznica-kwadratow": 2, srednie: 2 };
const N_SLOTS_SREDNIE = 9; // 4 kawałki zwykłego cięcia + 4 prostokąty „wiatraczka” + dziura

export default function KwadratWzorow() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "suma"));
  const tryb: Tryb = trybRaw === "roznica" || trybRaw === "roznica-kwadratow" || trybRaw === "srednie" ? trybRaw : "suma";
  const a = Math.max(1, Math.round(Number(useSceneValue("a", 3))));
  const b = Math.max(1, Math.round(Number(useSceneValue("b", 2))));
  const etapRaw = Math.round(Number(useSceneValue("etap", 1)));
  const etap = Math.max(0, Math.min(MAX_ETAP[tryb], etapRaw));
  const blad = !!useSceneValue("blad", false) && tryb === "suma" && etap >= 1;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const narrow = W < 640;
  const niemozliwe = (tryb === "roznica" || tryb === "roznica-kwadratow") && b >= a;
  const nSlots = tryb === "srednie" ? N_SLOTS_SREDNIE : N_SLOTS;

  /* ── obszar rysunku i panel wzorów ── */
  const box = narrow
    ? { x: 18, y: 84, w: W - 36, h: 196 }
    : { x: 24, y: 70, w: W - 24 - 340, h: H - 70 - 34 };
  const panel = narrow ? { x: 14, y: 290, w: W - 28 } : { x: W - 326, y: 70, w: 306 };

  /* ── kawałki w jednostkach (docelowo) ── */
  let ext = { w: 1, h: 1 };
  let slots: Slot[] = [];
  if (tryb === "suma") {
    ext = { w: 2 * a + b + GAP, h: a + b }; // miejsce na wysunięte prostokąty jest zawsze, żeby rysunek nie skakał
    const pelny = etap >= 1;
    slots = [
      slot(0, 0, a, a), // a²
      slot(a, a, b, b, pelny ? 1 : 0), // b²
      blad ? slot(a + b + GAP, 0, b, a) : slot(a, 0, b, a, pelny ? 1 : 0), // prawy pasek ab
      blad ? slot(a + b + GAP, a, a, b) : slot(0, a, a, b, pelny ? 1 : 0), // dolny pasek ab
    ];
  } else if (tryb === "roznica") {
    const d = a - b;
    ext = { w: a + GAP + b, h: a + GAP + b };
    slots = [
      slot(0, 0, d, d), // zostaje (a − b)²
      etap >= 1 ? slot(a + GAP, 0, b, a) : slot(d, 0, b, a), // prawy pasek a·b (z rogiem b²)
      etap >= 2 ? slot(0, a + GAP, d, b) : slot(0, d, d, b), // dolny pasek – część, która naprawdę była
      etap >= 2 ? slot(d, a + GAP, b, b) : slot(d, d, b, b, 0), // róg dolnego paska – już wycięty (odjęty drugi raz)
    ];
  } else if (tryb === "srednie") {
    ext = { w: a + b, h: a + b };
    const zwykle = etap === 0 ? 1 : 0;
    const wiatrak = etap >= 1 ? 1 : 0;
    const g = etap >= 1 ? 0 : 0.5; // prostokąty wsuwają się z zewnątrz
    const lo = Math.min(a, b);
    const d = Math.abs(a - b);
    slots = [
      slot(0, 0, a, a, zwykle), // a²
      slot(a, a, b, b, zwykle), // b²
      slot(a, 0, b, a, zwykle), // prawy pasek ab
      slot(0, a, a, b, zwykle), // dolny pasek ab
      slot(0, -g, a, b, wiatrak), // wiatraczek: góra (a × b)
      slot(a + g, 0, b, a, wiatrak), // prawo (b × a)
      slot(b, a + g, a, b, wiatrak), // dół (a × b)
      slot(-g, b, b, a, wiatrak), // lewo (b × a)
      slot(lo, lo, d, d, wiatrak), // dziura (a − b)²
    ];
  } else {
    const d = a - b;
    ext = { w: a + b, h: a + GAP * 0.5 };
    slots = [
      slot(0, 0, a, d), // górny pasek a×(a − b)
      etap >= 2 ? slot(a + b / 2 - d / 2, d / 2 - b / 2, d, b, 1, 90) : slot(0, d, d, b), // dolny pasek (a − b)×b – obrót
      etap >= 1 ? slot(a + 0.4, d + 0.4, b, b, 0) : slot(d, d, b, b), // kwadrat b² w rogu
      slot(d, d, b, b, etap === 1 ? 1 : 0), // ślad po wyciętym b²
    ];
  }
  if (niemozliwe) slots = slots.map(() => HIDDEN);
  while (slots.length < nSlots) slots.push(HIDDEN);

  const unitT = Math.min(box.w / ext.w, box.h / ext.h, narrow ? 46 : 64);
  const oxT = box.x + (box.w - ext.w * unitT) / 2;
  const oyT = box.y + (box.h - ext.h * unitT) / 2;
  const target = [unitT, oxT, oyT, ...slots.flatMap((s) => [s.cx, s.cy, s.w, s.h, s.rot, s.op])];
  const cur = useTween(target, 5, scene.motion > 0);
  const u = cur[0]!;
  const ox = cur[1]!;
  const oy = cur[2]!;
  const S = Array.from({ length: nSlots }, (_, i) => {
    const o = 3 + i * 6;
    return { cx: cur[o]!, cy: cur[o + 1]!, w: cur[o + 2]!, h: cur[o + 3]!, rot: cur[o + 4]!, op: Math.max(0, Math.min(1, cur[o + 5]!)) };
  });
  const PX = (v: number) => ox + v * u;
  const PY = (v: number) => oy + v * u;

  /* ── rysowanie kawałka: prostokąt z kratką jednostkową i podpisem ── */
  const piece = (
    s: (typeof S)[number],
    color: string,
    opts: { label?: string; value?: string; stroke?: string; ghost?: boolean; strokeW?: number } = {},
  ) => {
    if (s.op < 0.02 || s.w < 0.01) return null;
    const wpx = s.w * u;
    const hpx = s.h * u;
    const nx = Math.round(s.w);
    const ny = Math.round(s.h);
    const grid: string[] = [];
    if (!opts.ghost && u >= 12) {
      for (let i = 1; i < nx; i++) grid.push(`M${-wpx / 2 + i * u},${-hpx / 2}v${hpx}`);
      for (let j = 1; j < ny; j++) grid.push(`M${-wpx / 2},${-hpx / 2 + j * u}h${wpx}`);
    }
    // podpis zawsze poziomo, niezależnie od obrotu kawałka
    const rotOdd = Math.abs(Math.round(s.rot / 90)) % 2 === 1;
    const vw = rotOdd ? hpx : wpx;
    const vh = rotOdd ? wpx : hpx;
    const small = Math.min(vw, vh);
    const fs = Math.max(narrow ? 19 : 14, Math.min(narrow ? 24 : 22, small * 0.34));
    const twoLines = !!opts.value && vh >= fs * 2.6 && vw >= opts.value.length * fs * 0.85 * 0.55 + 6;
    const showLabel = small >= 26 && vw >= (opts.label?.length ?? 1) * fs * 0.55;
    return (
      <g opacity={s.op}>
        <g transform={`translate(${PX(s.cx)} ${PY(s.cy)}) rotate(${s.rot})`}>
          <rect
            x={-wpx / 2}
            y={-hpx / 2}
            width={wpx}
            height={hpx}
            rx={3}
            fill={opts.ghost ? "none" : color}
            fillOpacity={opts.ghost ? 0 : 0.22}
            stroke={opts.stroke ?? color}
            strokeWidth={opts.strokeW ?? 2.2}
            strokeDasharray={opts.ghost ? "7 6" : undefined}
          />
          {grid.length > 0 && <path d={grid.join("")} stroke={color} strokeOpacity={0.28} strokeWidth={1} />}
        </g>
        {showLabel && opts.label && (
          <text
            x={PX(s.cx)}
            y={PY(s.cy) + (twoLines ? -fs * 0.25 : fs * 0.36)}
            textAnchor="middle"
            fontSize={fs}
            fontWeight={700}
            fill={opts.ghost ? opts.stroke ?? color : P.text}
            fontFamily={FONT}
            pointerEvents="none"
          >
            {opts.label}
          </text>
        )}
        {showLabel && twoLines && (
          <text x={PX(s.cx)} y={PY(s.cy) + fs * 1.05} textAnchor="middle" fontSize={fs * 0.85} fontWeight={600} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {opts.value}
          </text>
        )}
      </g>
    );
  };

  /* ── liczby ── */
  const A2 = a * a;
  const B2 = b * b;
  const AB = a * b;
  const n = (v: number) => liczba(v, 0);

  /* ── panel: wiersze wzorów (kolorowane fragmenty) ── */
  type Frag = { t: string; c?: string; w?: number };
  type Row = Frag[];
  const rows: Row[] = [];
  let title = "";
  if (tryb === "suma") {
    title = "(a + b)²";
    rows.push([{ t: `(${n(a)} + ${n(b)})² = ${n(a + b)}² = ${n((a + b) ** 2)}` }]);
    if (etap === 0) {
      rows.push([{ t: "a²", c: P.x }, { t: ` = ${n(a)}² = ${n(A2)}` }]);
      rows.push([{ t: "a reszta nowego kwadratu?", c: P.muted }]);
    } else if (blad) {
      rows.push([{ t: "a²", c: P.x }, { t: " + " }, { t: "b²", c: P.y }, { t: ` = ${n(A2)} + ${n(B2)} = ${n(A2 + B2)}` }]);
      rows.push([{ t: `${n(A2 + B2)} ≠ ${n((a + b) ** 2)} – błąd!`, c: P.warn }]);
      rows.push([{ t: "brakuje ", c: P.muted }, { t: `2ab = 2 · ${n(a)} · ${n(b)} = ${n(2 * AB)}`, c: P.accent }]);
    } else {
      rows.push([{ t: "a²", c: P.x }, { t: " + " }, { t: "2ab", c: P.accent }, { t: " + " }, { t: "b²", c: P.y }]);
      rows.push([{ t: "= " }, { t: n(A2), c: P.x }, { t: " + " }, { t: n(AB), c: P.accent }, { t: " + " }, { t: n(AB), c: P.accent }, { t: " + " }, { t: n(B2), c: P.y }, { t: ` = ${n(A2 + 2 * AB + B2)}` }]);
    }
  } else if (tryb === "roznica") {
    title = "(a − b)²";
    if (niemozliwe) rows.push([{ t: "ustaw b mniejsze od a", c: P.warn }]);
    else {
      rows.push([{ t: `(${n(a)} − ${n(b)})² = ${n(a - b)}² = ${n((a - b) ** 2)}` }]);
      if (etap === 0) rows.push([{ t: "a²", c: P.x }, { t: ` = ${n(a)}² = ${n(A2)}` }]);
      if (etap === 1) rows.push([{ t: "a²", c: P.x }, { t: " − " }, { t: "ab", c: P.accent }, { t: ` = ${n(A2)} − ${n(AB)} = ${n(A2 - AB)}` }]);
      if (etap === 2) {
        rows.push([{ t: "a²", c: P.x }, { t: " − " }, { t: "2ab", c: P.accent }, { t: ` = ${n(A2)} − ${n(2 * AB)} = ${n(A2 - 2 * AB)}` }]);
        rows.push([{ t: `za mało o ${n(B2)}: `, c: P.warn }, { t: "b²", c: P.y }, { t: " odjęte dwa razy", c: P.warn }]);
      }
      if (etap === 3) {
        rows.push([{ t: "a²", c: P.x }, { t: " − " }, { t: "2ab", c: P.accent }, { t: " + " }, { t: "b²", c: P.y }]);
        rows.push([{ t: `= ${n(A2)} − ${n(2 * AB)} + ${n(B2)} = ${n(A2 - 2 * AB + B2)}` }]);
      }
    }
  } else if (tryb === "srednie") {
    title = etap === 0 ? "(a + b)²" : etap === 1 ? "4ab + (a − b)²" : "(a + b)² ≥ 4ab";
    const D2 = (a - b) ** 2;
    const S2 = (a + b) ** 2;
    if (etap <= 1) rows.push([{ t: `(${n(a)} + ${n(b)})² = ${n(a + b)}² = ${n(S2)}` }]);
    if (etap === 0) {
      rows.push([{ t: "a²", c: P.x }, { t: " + " }, { t: "2ab", c: P.accent }, { t: " + " }, { t: "b²", c: P.y }]);
      rows.push([{ t: "= " }, { t: n(A2), c: P.x }, { t: " + " }, { t: n(AB), c: P.accent }, { t: " + " }, { t: n(AB), c: P.accent }, { t: " + " }, { t: n(B2), c: P.y }, { t: ` = ${n(S2)}` }]);
    } else if (etap === 1) {
      rows.push([{ t: "4ab", c: P.accent }, { t: " + " }, { t: "(a − b)²" }]);
      rows.push([{ t: "= " }, { t: `4 · ${n(AB)}`, c: P.accent }, { t: ` + ${n(Math.abs(a - b))}² = ${n(4 * AB)} + ${n(D2)} = ${n(S2)}` }]);
    } else {
      const am = (a + b) / 2;
      const gm = Math.sqrt(AB);
      const gmT = Number.isInteger(gm) ? n(gm) : `√${n(AB)} ≈ ${liczba(gm, 2)}`;
      const rel = a === b ? "=" : ">";
      const og = a === b ? "=" : "≥";
      rows.push([{ t: a === b ? "a = b: dziury nie ma, więc" : `dziura: (a − b)² = ${n(D2)} > 0, więc`, c: P.muted }]);
      rows.push([{ t: `(a + b)² ${og} ` }, { t: "4ab", c: P.accent }, { t: `:  ${n(S2)} ${rel} ${n(4 * AB)}`, c: P.muted }]);
      rows.push([{ t: "a²", c: P.x }, { t: " + " }, { t: "b²", c: P.y }, { t: ` ${og} ` }, { t: "2ab", c: P.accent }, { t: `:  ${n(A2 + B2)} ${rel} ${n(2 * AB)}`, c: P.muted }]);
      rows.push([{ t: `(a + b)/2 ${og} √(ab)` }, { t: `:  ${liczba(am, 1)} ${rel} ${gmT}`, c: P.muted }]);
    }
  } else {
    title = "a² − b²";
    if (niemozliwe) rows.push([{ t: "ustaw b mniejsze od a", c: P.warn }]);
    else {
      if (etap === 0) {
        rows.push([{ t: "a²", c: P.x }, { t: ` = ${n(a)}² = ${n(A2)}` }]);
        rows.push([{ t: "b²", c: P.y }, { t: ` = ${n(b)}² = ${n(B2)}` }, { t: " w rogu", c: P.muted }]);
      }
      if (etap >= 1) rows.push([{ t: "a²", c: P.x }, { t: " − " }, { t: "b²", c: P.y }, { t: ` = ${n(A2)} − ${n(B2)} = ${n(A2 - B2)}` }]);
      if (etap === 1) rows.push([{ t: "zostaje „L” z dwóch pasków", c: P.muted }]);
      if (etap === 2) {
        rows.push([{ t: "(a − b)(a + b)", c: P.accent }]);
        rows.push([{ t: `= ${n(a - b)} · ${n(a + b)} = ${n((a - b) * (a + b))}` }]);
      }
    }
  }

  const fsRow = narrow ? 23 : 19;
  const rowH = narrow ? 29 : 32;
  const rowText = (r: Row) => r.map((f) => f.t).join("");

  /* ── przyciski etapów (w scenie) ── */
  const maxE = MAX_ETAP[tryb];
  const buttons = [
    { key: "wstecz", label: "◀ Wstecz", on: () => scene.setValue("etap", Math.max(0, etap - 1)), off: etap <= 0 },
    { key: "dalej", label: "Dalej ▶", on: () => scene.setValue("etap", Math.min(maxE, etap + 1)), off: etap >= maxE },
  ];
  const bw = narrow ? 150 : 132;
  const bh = narrow ? 48 : 44;
  const btnY = narrow ? H - bh - 6 : panel.y + 40 + Math.max(4, rows.length) * rowH + 20;
  const btnX0 = narrow ? W / 2 - bw - 8 : panel.x;

  /* ── wymiary boków ── */
  const dimFs = narrow ? 20 : 17;
  const dim = (x1: number, x2: number, y: number, text: string, color: string, vertical = false) => {
    const len = Math.abs(x2 - x1);
    if (len < 18) return null;
    const show = len >= text.length * dimFs * 0.5;
    if (vertical) {
      return (
        <g pointerEvents="none">
          <line x1={y} x2={y} y1={x1 + 3} y2={x2 - 3} stroke={color} strokeWidth={2} />
          <line x1={y - 5} x2={y + 5} y1={x1 + 3} y2={x1 + 3} stroke={color} strokeWidth={2} />
          <line x1={y - 5} x2={y + 5} y1={x2 - 3} y2={x2 - 3} stroke={color} strokeWidth={2} />
          {show && (
            <text x={y - 9} y={(x1 + x2) / 2 + dimFs * 0.36} textAnchor="end" fontSize={dimFs} fontWeight={700} fill={color} fontFamily={FONT}>
              {text}
            </text>
          )}
        </g>
      );
    }
    return (
      <g pointerEvents="none">
        <line x1={x1 + 3} x2={x2 - 3} y1={y} y2={y} stroke={color} strokeWidth={2} />
        <line x1={x1 + 3} x2={x1 + 3} y1={y - 5} y2={y + 5} stroke={color} strokeWidth={2} />
        <line x1={x2 - 3} x2={x2 - 3} y1={y - 5} y2={y + 5} stroke={color} strokeWidth={2} />
        {show && (
          <text x={(x1 + x2) / 2} y={y - 9} textAnchor="middle" fontSize={dimFs} fontWeight={700} fill={color} fontFamily={FONT}>
            {text}
          </text>
        )}
      </g>
    );
  };
  const lab = (name: string, v: number) => (u * v >= (name.length + 4) * dimFs * 0.55 ? `${name} = ${n(v)}` : name);

  const [s0, s1, s2, s3] = S as [(typeof S)[0], (typeof S)[0], (typeof S)[0], (typeof S)[0]];
  const top = (s: typeof s0) => PY(s.cy - s.h / 2);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Model geometryczny wzoru ${title} dla a = ${a}, b = ${b}`}>
      <style>{`.kw-btn{cursor:pointer}.kw-btn.is-off{cursor:default;opacity:.35}.kw-btn:not(.is-off):hover rect{fill-opacity:.26}`}</style>

      {/* ── nagłówek ── */}
      <text x={18} y={38} fontSize={24} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {title}
      </text>
      <text x={W - 18} y={38} textAnchor="end" fontSize={narrow ? 19 : 17} fill={P.muted} fontFamily={FONT} pointerEvents="none">
        {narrow ? `etap ${etap + 1}/${maxE + 1}` : `a = ${n(a)} · b = ${n(b)} · etap ${etap + 1}/${maxE + 1}`}
      </text>

      {niemozliwe && (
        <text x={box.x + box.w / 2} y={box.y + box.h / 2} textAnchor="middle" fontSize={20} fontWeight={600} fill={P.warn} fontFamily={FONT}>
          Ten obraz wymaga b &lt; a – zmniejsz b.
        </text>
      )}

      {/* ── tryb „suma” ── */}
      {tryb === "suma" && (
        <>
          {/* kontur nowego kwadratu a + b */}
          <rect x={PX(0)} y={PY(0)} width={(a + b) * u} height={(a + b) * u} rx={3} fill="none" stroke={P.faint} strokeWidth={2} strokeDasharray="6 6" pointerEvents="none" />
          {blad && (
            <SvgPart id="dziury" anchor={[PX(a + b / 2), PY(a / 2)]}>
              <rect x={PX(a)} y={PY(0)} width={b * u} height={a * u} fill={P.warn} fillOpacity={0.08} stroke={P.warn} strokeWidth={2} strokeDasharray="7 6" />
              <rect x={PX(0)} y={PY(a)} width={a * u} height={b * u} fill={P.warn} fillOpacity={0.08} stroke={P.warn} strokeWidth={2} strokeDasharray="7 6" />
              {b * u >= 22 && (
                <>
                  <text x={PX(a + b / 2)} y={PY(a / 2) + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={P.warn} fontFamily={FONT}>?</text>
                  <text x={PX(a / 2)} y={PY(a + b / 2) + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={P.warn} fontFamily={FONT}>?</text>
                </>
              )}
            </SvgPart>
          )}
          <SvgPart id="kwadrat-a" anchor={[PX(a / 2), PY(a / 2) - 34]}>
            {piece(s0, P.x, { label: "a²", value: `${n(a)}·${n(a)} = ${n(A2)}` })}
          </SvgPart>
          <SvgPart id="kwadrat-b" anchor={[PX(a + b) + 4, PY(a + b) + 4]}>
            {piece(s1, P.y, { label: "b²", value: `${n(B2)}` })}
          </SvgPart>
          <SvgPart id="prostokaty-ab" anchor={blad ? [PX(a + b + GAP + b / 2), top(s2) - 4] : [PX(a + b / 2), PY(0) - 4]}>
            {piece(s2, P.accent, { label: "ab", value: `${n(a)}·${n(b)} = ${n(AB)}` })}
            {piece(s3, P.accent, { label: "ab", value: `${n(a)}·${n(b)} = ${n(AB)}` })}
          </SvgPart>
          <SvgPart id="boki" anchor={[PX(0) - 26, PY(0) - 26]}>
            {dim(PX(0), PX(a), PY(0) - 14, lab("a", a), P.x)}
            {etap >= 1 && dim(PX(a), PX(a + b), PY(0) - 14, lab("b", b), P.y)}
            {dim(PY(0), PY(a), PX(0) - 12, n(a), P.x, true)}
            {etap >= 1 && dim(PY(a), PY(a + b), PX(0) - 12, n(b), P.y, true)}
          </SvgPart>
        </>
      )}

      {/* ── tryb „roznica” ── */}
      {tryb === "roznica" && !niemozliwe && (
        <>
          {/* kontur pierwotnego kwadratu a² */}
          {etap >= 1 && <rect x={PX(0)} y={PY(0)} width={a * u} height={a * u} rx={3} fill="none" stroke={P.faint} strokeWidth={2} strokeDasharray="6 6" pointerEvents="none" />}
          <SvgPart id="kwadrat-roznicy" anchor={[PX((a - b) / 2), PY((a - b) / 2) - 30]}>
            {piece(s0, P.x, {
              label: etap === 0 ? "" : "(a − b)²",
              value: `${n(a - b)}·${n(a - b)} = ${n((a - b) ** 2)}`,
              stroke: etap === 3 ? P.text : P.x,
              strokeW: etap === 3 ? 3.5 : 2.2,
            })}
            {etap === 0 && (
              <text x={PX(a / 2)} y={PY(a / 2) + 8} textAnchor="middle" fontSize={24} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
                a²
              </text>
            )}
          </SvgPart>
          <SvgPart id="prostokaty-ab" anchor={[PX(s1.cx) + 4, top(s1) - 20]}>
            {piece(s1, etap >= 1 ? P.accent : P.x, { label: etap >= 1 ? "− ab" : "", value: `${n(a)}·${n(b)} = ${n(AB)}` })}
            {piece(s2, etap >= 2 ? P.accent : P.x, { label: etap >= 2 && (a - b) * u >= 60 ? "− ab" : "" })}
          </SvgPart>
          <SvgPart id="kwadrat-b" anchor={[PX(s3.cx) + 24, PY(s3.cy) + 24]}>
            {etap === 2 && piece(s3, P.warn, { ghost: true, stroke: P.warn, label: "b²?" })}
            {etap === 3 && piece(s3, P.y, { label: "+ b²", value: n(B2) })}
          </SvgPart>
          {etap >= 2 && (a - b) * u < 60 && (
            <text x={PX((a + b) / 2) - (b * u) / 2} y={PY(a + GAP + b) + 24} textAnchor="middle" fontSize={19} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
              − ab
            </text>
          )}
          <SvgPart id="boki" anchor={[PX(0) - 26, PY(0) - 26]}>
            {etap === 0 ? (
              <>
                {dim(PX(0), PX(a), PY(0) - 14, lab("a", a), P.x)}
                {dim(PY(0), PY(a), PX(0) - 12, n(a), P.x, true)}
                <path
                  d={`M${PX(a - b)},${PY(0)}v${a * u}M${PX(0)},${PY(a - b)}h${a * u}`}
                  stroke={P.accent}
                  strokeWidth={2}
                  strokeDasharray="5 6"
                  pointerEvents="none"
                />
              </>
            ) : (
              <>
                {dim(PX(0), PX(a - b), PY(0) - 14, lab("a − b", a - b), P.text)}
                {dim(PY(0), PY(a - b), PX(0) - 12, n(a - b), P.text, true)}
              </>
            )}
            {etap >= 1 && dim(PX(a + GAP), PX(a + GAP + b), PY(0) - 14, lab("b", b), P.y)}
          </SvgPart>
        </>
      )}

      {/* ── tryb „roznica-kwadratow” ── */}
      {tryb === "roznica-kwadratow" && !niemozliwe && (
        <>
          <SvgPart id="kwadrat-a" anchor={[PX(a / 2), PY(0) - 30]}>
            {piece(s0, P.x, { label: a - b >= 1 && (a - b) * u >= 40 ? (etap === 2 ? "" : "a·(a − b)") : "" })}
          </SvgPart>
          <SvgPart id="pasek" anchor={[PX(s1.cx) + 26, PY(s1.cy) + 26]}>
            {piece(s1, P.x, { stroke: P.accent, strokeW: 3, label: etap === 2 ? "" : "(a − b)·b" })}
          </SvgPart>
          <SvgPart id="kwadrat-b" anchor={[PX(a - b / 2) + 22, PY(a - b / 2) + 22]}>
            {piece(s2, P.y, { label: "b²", value: n(B2) })}
            {piece(s3, P.warn, { ghost: true, stroke: P.warn, label: "− b²" })}
          </SvgPart>
          {etap === 2 && (
            <SvgPart id="boki" anchor={[PX(a + b) + 22, PY(0) - 22]}>
              <rect x={PX(0)} y={PY(0)} width={(a + b) * u} height={(a - b) * u} rx={3} fill="none" stroke={P.accent} strokeWidth={3} pointerEvents="none" />
              {dim(PX(0), PX(a + b), PY(0) - 14, lab("a + b", a + b), P.accent)}
              {dim(PY(0), PY(a - b), PX(0) - 12, n(a - b), P.accent, true)}
              {(a - b) * u >= 40 && (
                <text x={PX((a + b) / 2)} y={PY((a - b) / 2) + 8} textAnchor="middle" fontSize={narrow ? 19 : 22} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
                  (a − b)(a + b)
                </text>
              )}
            </SvgPart>
          )}
          {etap < 2 && (
            <SvgPart id="boki" anchor={[PX(0) - 26, PY(0) - 26]}>
              {dim(PX(0), PX(a), PY(0) - 14, lab("a", a), P.x)}
              {dim(PY(0), PY(a), PX(0) - 12, n(a), P.x, true)}
            </SvgPart>
          )}
        </>
      )}

      {/* ── tryb „srednie”: ten sam kwadrat (a + b)² pocięty na dwa sposoby ── */}
      {tryb === "srednie" &&
        (() => {
          const [z0, z1, z2, z3, w0, w1, w2, w3, dz] = S as (typeof S)[0][];
          const lo = Math.min(a, b);
          const d = Math.abs(a - b);
          const abOpts = { label: "ab", value: `${n(a)}·${n(b)} = ${n(AB)}` };
          return (
            <>
              <rect x={PX(0)} y={PY(0)} width={(a + b) * u} height={(a + b) * u} rx={3} fill="none" stroke={P.faint} strokeWidth={2} strokeDasharray="6 6" pointerEvents="none" />
              <SvgPart id="kwadrat-a" anchor={[PX(a / 2), PY(a / 2) - 30]}>
                {piece(z0!, P.x, { label: "a²", value: `${n(a)}·${n(a)} = ${n(A2)}` })}
              </SvgPart>
              <SvgPart id="kwadrat-b" anchor={[PX(a + b) + 4, PY(a + b) + 4]}>
                {piece(z1!, P.y, { label: "b²", value: n(B2) })}
              </SvgPart>
              <SvgPart id="prostokaty-ab" anchor={etap === 0 ? [PX(a + b / 2), PY(0) - 4] : [PX(a / 2), PY(0) - 4]}>
                {piece(z2!, P.accent, abOpts)}
                {piece(z3!, P.accent, abOpts)}
                {piece(w0!, P.accent, abOpts)}
                {piece(w1!, P.accent, abOpts)}
                {piece(w2!, P.accent, abOpts)}
                {piece(w3!, P.accent, abOpts)}
              </SvgPart>
              <SvgPart id="kwadrat-roznicy" anchor={[PX(lo + d / 2) + 22, PY(lo + d / 2) - 22]}>
                {piece(dz!, P.text, { stroke: P.text, strokeW: etap === 2 ? 3.5 : 2.2 })}
                {(() => {
                  // podpis dziury własnym rozmiarem – napis „(a − b)²” bywa szerszy niż mała dziura
                  const bok = dz!.w * u;
                  if (dz!.op < 0.05 || bok < 54) return null;
                  const fs = Math.max(13, Math.min(narrow ? 22 : 20, bok / 5.2));
                  const dwie = bok >= fs * 2.9;
                  const cx = PX(dz!.cx);
                  const cy = PY(dz!.cy);
                  return (
                    <g opacity={dz!.op} pointerEvents="none" fontFamily={FONT} textAnchor="middle">
                      <text x={cx} y={cy + (dwie ? -fs * 0.2 : fs * 0.36)} fontSize={fs} fontWeight={700} fill={P.text}>
                        (a − b)²
                      </text>
                      {dwie && (
                        <text x={cx} y={cy + fs * 1.0} fontSize={fs * 0.85} fontWeight={600} fill={P.muted}>
                          {`= ${n(d * d)}`}
                        </text>
                      )}
                    </g>
                  );
                })()}
              </SvgPart>
              <SvgPart id="boki" anchor={[PX(0) - 26, PY(0) - 26]}>
                {dim(PX(0), PX(a), PY(0) - 14, lab("a", a), P.x)}
                {dim(PX(a), PX(a + b), PY(0) - 14, lab("b", b), P.y)}
                {etap === 0 ? (
                  <>
                    {dim(PY(0), PY(a), PX(0) - 12, n(a), P.x, true)}
                    {dim(PY(a), PY(a + b), PX(0) - 12, n(b), P.y, true)}
                  </>
                ) : (
                  <>
                    {dim(PY(0), PY(b), PX(0) - 12, n(b), P.y, true)}
                    {dim(PY(b), PY(a + b), PX(0) - 12, n(a), P.x, true)}
                  </>
                )}
              </SvgPart>
            </>
          );
        })()}

      {/* ── panel wzorów ── */}
      <SvgPart id="wzor" anchor={narrow ? [W - 30, panel.y + 12] : [panel.x + panel.w - 16, panel.y - 18]}>
        <rect x={panel.x} y={panel.y - 6} width={panel.w} height={Math.max(4, rows.length) * rowH + 30} fill="transparent" />
        {rows.map((r, i) => {
          const len = rowText(r).length;
          const fs = Math.min(fsRow, (panel.w - 12) / Math.max(1, len * 0.56));
          return (
            <text
              key={i}
              x={narrow ? W / 2 : panel.x}
              y={panel.y + 20 + i * rowH}
              textAnchor={narrow ? "middle" : "start"}
              fontSize={fs}
              fontWeight={i === 0 ? 700 : 600}
              fill={P.text}
              fontFamily={FONT}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {r.map((f, j) => (
                <tspan key={j} fill={f.c ?? P.text}>
                  {f.t}
                </tspan>
              ))}
            </text>
          );
        })}
      </SvgPart>

      {/* ── przyciski etapów ── */}
      <SvgPart id="przyciski" anchor={[btnX0 + 2 * bw + 34, btnY + bh / 2]}>
        {buttons.map((bt, i) => {
          const x = btnX0 + i * (bw + 16);
          const col = i === 1 ? P.accent : P.muted;
          return (
            <g
              key={bt.key}
              className={`kw-btn${bt.off ? " is-off" : ""}`}
              role="button"
              aria-label={bt.key === "dalej" ? "Dalej" : "Wstecz"}
              aria-disabled={bt.off}
              onClick={(e) => {
                e.stopPropagation();
                if (!bt.off) bt.on();
              }}
            >
              <rect x={x} y={btnY} width={bw} height={bh} rx={bh / 2} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={1.6} />
              <text x={x + bw / 2} y={btnY + bh / 2 + 7} textAnchor="middle" fontSize={narrow ? 21 : 17} fontWeight={600} fill={col} fontFamily={FONT}>
                {bt.label}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
