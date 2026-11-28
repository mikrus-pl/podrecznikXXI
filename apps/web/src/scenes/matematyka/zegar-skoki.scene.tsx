/**
 * Skoki po zegarze (SVG): tarcza zegara, oś czasu i rozkład jazdy.
 *
 * Tryb „czas” – oś czasu z pełnymi godzinami. Od startu do końca skaczemy: do pełnej godziny, potem pełne
 * godziny, potem ogonek minut (14:40 → 15:00 → 16:00 → 16:15 = 20 min + 1 h + 15 min). Zegar obok pokazuje,
 * gdzie właśnie jesteśmy (wskazówki obracają się razem ze skokami). Start i koniec można przeciągać po osi.
 * `wstecz` – skaczemy od końca w lewo (cofanie czasu: 18:10 − 35 min). Przejście przez północ: 22:45 → 2:15.
 * Tryb „zegar” – duża tarcza z przeciąganymi wskazówkami, zapis 24- i 12-godzinny (15:20 = 3:20 po południu).
 * Tryb „rozklad” – pociągi na wspólnej osi: odjazd, przyjazd i czas przejazdu (skoki do pełnej godziny).
 *
 * Elementy (id → YAML `parts`):
 *   czas:    zegar, start, koniec, skok-do-pelnej, pelne-godziny, ogonek, wynik,
 *   zegar:   zegar, wskazowka-godzinowa, wskazowka-minutowa, doba, wynik,
 *   rozklad: pociag, os, termin, wynik.
 * Stan (`params` / `state` / `controls`):
 *   tryb ("czas" | "zegar" | "rozklad"), przyklad (film | trening | mecz | nocny | autobus – gotowe od/do),
 *   od, do ("14:40"; nadpisują przykład), wstecz (bool), etap (ile skoków już widać; 3 = wszystkie i suma),
 *   doba24 (pokaż na tarczy godziny 13–24), czas ("15:20" – tryb zegar),
 *   pociag (smok | wisla | tatry | lajkonik), termin ("11:00" – pionowa kreska „najpóźniej”).
 */
import { useMemo, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Pill, godzina, minuty, trwanie, useDrag, useStepLocal } from "./zegar-skoki-wspolne";

const H = 440;

const PRZYKLADY: Record<string, { od: string; do: string; wstecz?: boolean }> = {
  film: { od: "14:40", do: "16:15" },
  trening: { od: "16:35", do: "18:20" },
  mecz: { od: "17:35", do: "18:10", wstecz: true },
  nocny: { od: "22:45", do: "2:15" },
  autobus: { od: "15:35", do: "15:53" },
};

const POCIAGI = [
  { id: "smok", nazwa: "IC „Smok”", od: "8:15", do: "10:45" },
  { id: "wisla", nazwa: "Regio „Wisła”", od: "8:40", do: "12:15" },
  { id: "tatry", nazwa: "Ekspres „Tatry”", od: "10:25", do: "12:50" },
  { id: "lajkonik", nazwa: "IC „Lajkonik”", od: "13:50", do: "16:25" },
];

interface Seg {
  a: number;
  b: number;
  h: boolean; // pełne godziny?
}

/** Skoki od `od` do `do`: do pełnej godziny, pełne godziny, ogonek minut. */
function skoki(od: number, dok: number): Seg[] {
  const A = Math.ceil(od / 60) * 60;
  const B = Math.floor(dok / 60) * 60;
  if (A > dok || (A === od && B === od)) return dok > od ? [{ a: od, b: dok, h: false }] : [];
  const s: Seg[] = [];
  if (od < A) s.push({ a: od, b: A, h: false });
  if (B > A) s.push({ a: A, b: B, h: true });
  if (dok > B) s.push({ a: Math.max(B, A), b: dok, h: false });
  return s;
}

/** Rozkład jazdy jak w lekcji: gdy minuty przyjazdu ≥ minuty odjazdu – najpierw pełne godziny od odjazdu
 *  (10:25 → 12:25), potem minuty; w przeciwnym razie skok do pełnej godziny. */
function skokiRozklad(od: number, dok: number): Seg[] {
  const godz = Math.floor((dok - od) / 60);
  if (dok % 60 >= od % 60 && godz >= 1) {
    const s: Seg[] = [{ a: od, b: od + godz * 60, h: true }];
    if (dok > od + godz * 60) s.push({ a: od + godz * 60, b: dok, h: false });
    return s;
  }
  return skoki(od, dok);
}

/** „3:20 po południu” – zapis 12-godzinny z porą dnia. */
function dwunasto(t: number): string {
  const tt = ((Math.round(t) % 1440) + 1440) % 1440;
  const h = Math.floor(tt / 60);
  const m = String(tt % 60).padStart(2, "0");
  if (tt === 0) return "12:00 – północ";
  if (tt === 720) return "12:00 – południe";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const pora = h < 5 ? "w nocy" : h < 12 ? "rano" : h < 18 ? "po południu" : h < 22 ? "wieczorem" : "w nocy";
  return `${h12}:${m} ${pora}`;
}

function suma(segs: Seg[]): string {
  const godz = segs.filter((s) => s.h).reduce((a, s) => a + (s.b - s.a) / 60, 0);
  const mins = segs.filter((s) => !s.h).map((s) => s.b - s.a);
  const total = segs.reduce((a, s) => a + s.b - s.a, 0);
  const parts: string[] = [];
  if (godz) parts.push(`${godz} h`);
  if (mins.length === 1) parts.push(`${mins[0]} min`);
  if (mins.length === 2) parts.push(godz ? `(${mins[0]} min + ${mins[1]} min)` : `${mins[0]} min + ${mins[1]} min`);
  const mSum = mins.reduce((a, b) => a + b, 0);
  let out = parts.length > 1 ? `${parts.join(" + ")} = ` : "";
  if (mSum >= 60 && godz) out += `${godz} h ${mSum} min = `;
  return out + trwanie(total);
}

/* ───────────────────────── tarcza zegara ───────────────────────── */

function Tarcza({
  cx,
  cy,
  R,
  t,
  doba24,
  sel,
  drag,
}: {
  cx: number;
  cy: number;
  R: number;
  t: number;
  doba24: boolean;
  sel: string | null;
  drag?: { godz: Record<string, unknown>; min: Record<string, unknown> };
}) {
  const tt = ((t % 1440) + 1440) % 1440;
  const aMin = ((tt % 60) / 60) * 360 - 90;
  const aH = (((tt / 60) % 12) / 12) * 360 - 90;
  const p = (r: number, deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)] as const;
  const fs = Math.max(13, R * 0.15);
  const [mx, my] = p(R * 0.8, aMin);
  const [hx, hy] = p(R * 0.5, aH);
  const popo = tt >= 720;
  return (
    <g fontFamily={FONT}>
      <SvgPart id="zegar" anchor={[cx - R * 0.8, cy - R * 0.8]}>
        <circle cx={cx} cy={cy} r={R} fill="rgba(255,255,255,0.04)" stroke={P.line} strokeWidth={2.5} />
        {Array.from({ length: 60 }, (_, i) => {
          const [x0, y0] = p(R * (i % 5 ? 0.94 : 0.89), i * 6 - 90);
          const [x1, y1] = p(R * 0.985, i * 6 - 90);
          return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i % 5 ? P.faint : P.muted} strokeWidth={i % 5 ? 1 : 2} pointerEvents="none" />;
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const n = i + 1;
          const [x, y] = p(R * 0.75, n * 30 - 90);
          return (
            <text key={n} x={x} y={y} dy="0.36em" textAnchor="middle" fontSize={fs} fontWeight={600} fill={doba24 && popo ? P.muted : P.text} pointerEvents="none">
              {n}
            </text>
          );
        })}
      </SvgPart>
      <SvgPart id="doba" anchor={[cx + R * 0.82, cy - R * 0.82]}>
        {doba24 &&
          Array.from({ length: 12 }, (_, i) => {
            const n = i + 13;
            const [x, y] = p(R * 0.53, (i + 1) * 30 - 90);
            return (
              <text key={n} x={x} y={y} dy="0.36em" textAnchor="middle" fontSize={Math.max(12, fs * 0.66)} fontWeight={popo ? 700 : 500} fill={P.y} opacity={popo ? 1 : 0.6} pointerEvents="none">
                {n === 24 ? "0" : n}
              </text>
            );
          })}
      </SvgPart>
      <SvgPart id="wskazowka-godzinowa" anchor={[hx + 12, hy - 12]}>
        <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={P.y} strokeWidth={sel === "wskazowka-godzinowa" ? 9 : 7} strokeLinecap="round" pointerEvents="none" />
        {drag && <circle cx={hx} cy={hy} r={18} fill="transparent" {...drag.godz} />}
      </SvgPart>
      <SvgPart id="wskazowka-minutowa" anchor={[mx + 12, my - 12]}>
        <line x1={cx} y1={cy} x2={mx} y2={my} stroke={P.x} strokeWidth={sel === "wskazowka-minutowa" ? 6 : 4} strokeLinecap="round" pointerEvents="none" />
        {drag && <circle cx={mx} cy={my} r={20} fill="transparent" {...drag.min} />}
        {drag && <circle cx={mx} cy={my} r={6} fill={P.x} pointerEvents="none" />}
      </SvgPart>
      <circle cx={cx} cy={cy} r={6} fill={P.text} pointerEvents="none" />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function ZegarSkoki() {
  const tryb = String(useSceneValue("tryb", "czas"));
  if (tryb === "zegar") return <TrybZegar />;
  if (tryb === "rozklad") return <TrybRozklad />;
  return <TrybCzas />;
}

function TrybCzas() {
  const scene = useScene();
  const sel = scene.active ?? scene.focus;
  const klucz = String(useSceneValue("przyklad", "film"));
  const pr = PRZYKLADY[klucz] ?? PRZYKLADY.film!;
  const odP = minuty(useSceneValue("od", pr.od), 880);
  let doP = minuty(useSceneValue("do", pr.do), 975);
  if (doP <= odP) doP += 1440; // przez północ
  const wstecz = !!useSceneValue("wstecz", pr.wstecz ?? false);
  const etapRaw = Math.max(0, Math.round(Number(useSceneValue("etap", 3)) || 0));
  const doba24 = !!useSceneValue("doba24", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  const [czasy, setCzasy] = useStepLocal<[number, number]>([odP, doP], `${odP}|${doP}`);
  const [od, dok] = czasy;
  const segs = useMemo(() => skoki(od, dok), [od, dok]);
  const order = wstecz ? [...segs].reverse() : segs;
  const etap = Math.min(etapRaw, order.length);
  const all = etap >= order.length;
  const shown = order.slice(0, etap);
  const head = etap === 0 ? (wstecz ? dok : od) : wstecz ? order[etap - 1]!.a : order[etap - 1]!.b;
  const tAnim = useTween([head], 3.2, scene.motion > 0)[0] ?? head;

  /* oś – zakres zamrożony na czas przeciągania */
  const range = useRef<[number, number] | null>(null);
  const dragging = useRef(false);
  const calc: [number, number] = [Math.floor(Math.min(odP, od) / 60), Math.max(Math.ceil(Math.max(doP, dok) / 60), Math.floor(odP / 60) + 2)];
  if (!dragging.current || !range.current) range.current = calc;
  const [h0, h1] = range.current;
  const x0 = narrow ? 30 : 56;
  const x1 = W - (narrow ? 30 : 56);
  const axisY = narrow ? 318 : 322;
  const X = (t: number) => x0 + ((t - h0 * 60) / ((h1 - h0) * 60)) * (x1 - x0);
  const fromX = (x: number) => h0 * 60 + ((x - x0) / (x1 - x0)) * (h1 - h0) * 60;

  const dragOd = useDrag(
    svgRef,
    (p) => {
      dragging.current = true;
      const t = Math.round(fromX(p.x) / 5) * 5;
      setCzasy([Math.max(h0 * 60, Math.min(dok - 5, t)), dok]);
    },
    () => (dragging.current = false),
  );
  const dragDo = useDrag(
    svgRef,
    (p) => {
      dragging.current = true;
      const t = Math.round(fromX(p.x) / 5) * 5;
      setCzasy([od, Math.min(h1 * 60, Math.max(od + 5, t))]);
    },
    () => (dragging.current = false),
  );

  /* zegar i odczyt */
  const R = narrow ? 84 : 104;
  const ccx = narrow ? R + 16 : 56 + R;
  const ccy = narrow ? R + 22 : R + 34;
  const rx = narrow ? ccx + R + 22 : ccx + R + 44;
  const opis = etap === 0 ? (wstecz ? "koniec" : "start") : all ? (wstecz ? "wynik" : "koniec") : `po ${etap}. skoku`;

  const ids = order.map((s, i) => (s.h ? "pelne-godziny" : i === 0 ? "skok-do-pelnej" : "ogonek"));
  const total = dok - od;

  const hours: number[] = [];
  for (let h = h0; h <= h1; h++) hours.push(h);
  const hourStep = (x1 - x0) / (h1 - h0);

  const wynik = wstecz
    ? `${godzina(dok)} − ${trwanie(total)} = ${godzina(od)}`
    : narrow
      ? suma(segs)
      : `${godzina(od)} → ${godzina(dok)}:  ${suma(segs)}`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Od ${godzina(od)} do ${godzina(dok)}: ${trwanie(total)}`}>
      <Tarcza cx={ccx} cy={ccy} R={R} t={tAnim} doba24={doba24} sel={sel} />

      {/* odczyt obok zegara */}
      <g fontFamily={FONT} pointerEvents="none">
        <text x={rx} y={ccy - R * 0.5} fontSize={narrow ? 14 : 16} fill={P.muted}>
          {opis}
        </text>
        <text x={rx} y={ccy + (narrow ? 8 : 12)} fontSize={narrow ? 40 : 52} fontWeight={700} fill={all ? P.accent : P.text} style={{ fontVariantNumeric: "tabular-nums" }}>
          {godzina(head)}
        </text>
        <text x={rx} y={ccy + R * 0.5 + 6} fontSize={narrow ? 14 : 16} fill={P.muted}>
          {dwunasto(head)}
        </text>
      </g>

      {/* ── oś czasu ── */}
      <g fontFamily={FONT}>
        <line x1={x0 - 10} y1={axisY} x2={x1 + 10} y2={axisY} stroke={P.line} strokeWidth={2} />
        {hours.map((h) => (
          <g key={h} pointerEvents="none">
            <line x1={X(h * 60)} y1={axisY - 9} x2={X(h * 60)} y2={axisY + 9} stroke={P.text} strokeWidth={2} />
            {[15, 30, 45].map((m) =>
              h < h1 ? <line key={m} x1={X(h * 60 + m)} y1={axisY - 4} x2={X(h * 60 + m)} y2={axisY + 4} stroke={P.faint} strokeWidth={1.5} /> : null,
            )}
            <text x={X(h * 60)} y={axisY + 27} textAnchor="middle" fontSize={hourStep < 70 ? 13 : 15} fill={P.muted}>
              {hourStep < 56 ? String(h % 24) : godzina(h * 60)}
            </text>
          </g>
        ))}
        {h0 * 60 < 1440 && h1 * 60 > 1440 && (
          <text x={X(1440)} y={axisY + 44} textAnchor="middle" fontSize={13} fill={P.y} pointerEvents="none">
            północ
          </text>
        )}
      </g>

      {/* skoki */}
      {order.map((s, i) => {
        const vis = i < etap;
        const xa = X(s.a);
        const xb = X(s.b);
        const hgt = Math.min(narrow ? 62 : 78, Math.max(narrow ? 30 : 36, (xb - xa) * 0.5));
        const mid = (xa + xb) / 2;
        const col = s.h ? P.y : P.x;
        const lab = trwanie(s.b - s.a);
        const id = ids[i]!;
        return (
          <SvgPart key={`${s.a}-${s.b}`} id={id} anchor={[mid + 18, axisY - hgt - 34]}>
            <g opacity={vis ? 1 : 0} style={{ transition: "opacity .4s" }} pointerEvents="none">
              <path
                d={`M${xa},${axisY - 3} C${xa},${axisY - hgt * 1.3} ${xb},${axisY - hgt * 1.3} ${xb},${axisY - 3}`}
                fill={col}
                fillOpacity={0.08}
                stroke={col}
                strokeWidth={sel === id ? 4 : 2.6}
              />
              <path d={`M${wstecz ? xa : xb},${axisY - 3} l${wstecz ? 8 : -8},-9 M${wstecz ? xa : xb},${axisY - 3} l${wstecz ? 1 : -1},-12`} stroke={col} strokeWidth={2.6} strokeLinecap="round" />
              <Pill x={mid} y={axisY - hgt - 12} text={lab} color={col} size={narrow ? 13 : 15} />
            </g>
          </SvgPart>
        );
      })}

      {/* uchwyty: start i koniec */}
      <SvgPart id="start" anchor={[X(od) - 22, axisY + 68]}>
        <g>
          <path d={`M${X(od)},${axisY + 2} l-8,14 h16 z`} fill={P.accent} pointerEvents="none" />
          <Pill x={X(od)} y={axisY + 62} text={godzina(od)} color={P.accent} size={narrow ? 14 : 16} />
          <rect x={X(od) - 30} y={axisY - 14} width={60} height={92} fill="transparent" {...dragOd.handlers} />
        </g>
      </SvgPart>
      <SvgPart id="koniec" anchor={[X(dok) + 22, axisY + 68]}>
        <g>
          <path d={`M${X(dok)},${axisY + 2} l-8,14 h16 z`} fill={P.accent} pointerEvents="none" />
          <Pill x={X(dok)} y={axisY + 62} text={godzina(dok)} color={P.accent} size={narrow ? 14 : 16} />
          <rect x={X(dok) - 30} y={axisY - 14} width={60} height={92} fill="transparent" {...dragDo.handlers} />
        </g>
      </SvgPart>

      {/* wynik */}
      <SvgPart id="wynik" anchor={[W - 24, H - 40]}>
        <text x={W / 2} y={H - 16} textAnchor="middle" fontSize={narrow ? 15 : 19} fontWeight={700} fill={all ? P.accent : P.muted} fontFamily={FONT} pointerEvents="none">
          {all ? wynik : wstecz ? `cofamy ${trwanie(total)} od ${godzina(dok)}` : `${godzina(od)} → ${godzina(dok)}: ile to razem?`}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb: sam zegar ───────────────────────── */

function TrybZegar() {
  const scene = useScene();
  const sel = scene.active ?? scene.focus;
  const czasP = minuty(useSceneValue("czas", "15:20"), 920);
  const doba24 = !!useSceneValue("doba24", true);
  const [t, setT] = useStepLocal(czasP, String(czasP));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;
  const R = narrow ? 140 : 168;
  const cx = narrow ? W / 2 : 40 + R;
  const cy = narrow ? R + 14 : H / 2;
  const tRef = useRef(t);
  tRef.current = t;
  const angle = (p: { x: number; y: number }) => ((Math.atan2(p.y - cy, p.x - cx) * 180) / Math.PI + 90 + 360) % 360;
  const dragMin = useDrag(svgRef, (p) => {
    const m = Math.round(angle(p) / 6 / 5) * 5 % 60;
    const cur = tRef.current;
    const oldM = cur % 60;
    let h = Math.floor(cur / 60);
    if (oldM >= 45 && m < 15) h += 1;
    if (oldM < 15 && m >= 45) h -= 1;
    setT((((h * 60 + m) % 1440) + 1440) % 1440);
  });
  const dragGodz = useDrag(svgRef, (p) => {
    const h12 = Math.round(angle(p) / 30) % 12;
    const cur = tRef.current;
    const pol = cur >= 720 ? 12 : 0;
    setT((h12 + pol) * 60 + (cur % 60));
  });
  const tAnim = useTween([t], 8, scene.motion > 0)[0] ?? t;
  const h = Math.floor(t / 60);
  const popo = h >= 13;
  const rx = narrow ? W / 2 : cx + R + (W - cx - R) / 2;
  const ry = narrow ? 2 * R + 40 : cy - 70;
  const anchor = "middle";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Zegar: ${godzina(t)}, czyli ${dwunasto(t)}`}>
      <Tarcza cx={cx} cy={cy} R={R} t={tAnim} doba24={doba24} sel={sel} drag={{ godz: dragGodz.handlers, min: dragMin.handlers }} />
      <SvgPart id="wynik" anchor={narrow ? [W - 26, ry - 10] : [rx + 110, ry - 40]}>
        <g fontFamily={FONT} pointerEvents="none">
          {!narrow && (
            <text x={rx} y={ry - 44} textAnchor={anchor} fontSize={15} fill={P.muted}>
              zapis 24-godzinny
            </text>
          )}
          <text x={rx} y={ry + (narrow ? 4 : 10)} textAnchor={anchor} fontSize={narrow ? 36 : 60} fontWeight={700} fill={P.accent} style={{ fontVariantNumeric: "tabular-nums" }}>
            {godzina(t)}
          </text>
          <text x={rx} y={ry + (narrow ? 30 : 52)} textAnchor={anchor} fontSize={narrow ? 16 : 20} fill={P.text}>
            {dwunasto(t)}
          </text>
          <text x={rx} y={ry + (narrow ? 54 : 88)} textAnchor={anchor} fontSize={narrow ? 14 : 16} fill={popo ? P.y : P.muted}>
            {popo ? `${h - 12} + 12 = ${h}` : h === 12 ? "12 – południe" : "przed południem: bez zmian"}
          </text>
          {!narrow && (
            <text x={rx} y={ry + 150} textAnchor={anchor} fontSize={14} fill={P.dim}>
              przeciągnij wskazówki
            </text>
          )}
        </g>
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb: rozkład jazdy ───────────────────────── */

function TrybRozklad() {
  const pociagP = String(useSceneValue("pociag", "tatry"));
  const terminRaw = useSceneValue<unknown>("termin", null);
  const termin = terminRaw ? minuty(terminRaw, 0) : null;
  const [wybor, setWybor] = useStepLocal(pociagP, pociagP);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  const h0 = 8;
  const h1 = 17;
  const x0 = narrow ? 22 : 168;
  const x1 = W - (narrow ? 22 : 34);
  const X = (t: number) => x0 + ((t - h0 * 60) / ((h1 - h0) * 60)) * (x1 - x0);
  const top = 56;
  const rowH = narrow ? 64 : 62;
  const trwania = POCIAGI.map((p) => minuty(p.do) - minuty(p.od));
  const najkrotszy = trwania.indexOf(Math.min(...trwania));
  const wi = Math.max(0, POCIAGI.findIndex((p) => p.id === wybor));
  const w = POCIAGI[wi]!;
  const segs = skokiRozklad(minuty(w.od), minuty(w.do));
  const barH = 18;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Rozkład pociągów, wybrany ${w.nazwa}: ${w.od} – ${w.do}`}>
      {/* oś godzin */}
      <SvgPart id="os" anchor={[x0 + 14, top - 34]}>
        <g fontFamily={FONT} pointerEvents="none">
          {Array.from({ length: h1 - h0 + 1 }, (_, i) => {
            const h = h0 + i;
            return (
              <g key={h}>
                <line x1={X(h * 60)} y1={top - 10} x2={X(h * 60)} y2={top + rowH * 4} stroke={P.grid.replace("0.07", "0.12")} strokeWidth={1} />
                <text x={X(h * 60)} y={top - 18} textAnchor="middle" fontSize={13} fill={P.muted}>
                  {narrow ? h : `${h}:00`}
                </text>
              </g>
            );
          })}
        </g>
      </SvgPart>

      {/* termin („najpóźniej o …”) */}
      {termin !== null && (
        <SvgPart id="termin" anchor={[X(termin) + 16, top + rowH * 4 + 8]}>
          <line x1={X(termin)} y1={top - 8} x2={X(termin)} y2={top + rowH * 4} stroke={P.warn} strokeWidth={2.2} strokeDasharray="6 5" pointerEvents="none" />
          <Pill x={X(termin)} y={top + rowH * 4 + 10} text={`najpóźniej ${godzina(termin)}`} color={P.warn} size={13} />
        </SvgPart>
      )}

      {/* pociągi */}
      <SvgPart id="pociag" anchor={[X(minuty(w.od)) - 16, top + wi * rowH + (narrow ? 10 : 22)]}>
        {POCIAGI.map((p, i) => {
          const a = minuty(p.od);
          const b = minuty(p.do);
          const on = i === wi;
          const yBar = top + i * rowH + (narrow ? 26 : 22);
          const col = on ? P.accent : P.x;
          return (
            <g
              key={p.id}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setWybor(p.id);
              }}
              fontFamily={FONT}
            >
              <rect x={0} y={top + i * rowH} width={W} height={rowH} fill="transparent" />
              <text x={narrow ? x0 : 14} y={narrow ? yBar - 14 : yBar + barH / 2} dy={narrow ? 0 : "0.36em"} fontSize={narrow ? 13 : 15} fontWeight={on ? 700 : 500} fill={on ? P.accent : P.text} pointerEvents="none">
                {p.nazwa}
                {narrow ? `  ${p.od}–${p.do}` : ""}
              </text>
              <rect x={X(a)} y={yBar} width={X(b) - X(a)} height={barH} rx={barH / 2} fill={col} fillOpacity={on ? 0.85 : 0.35} pointerEvents="none" />
              {!narrow && (
                <>
                  <text x={X(a) - 6} y={yBar + barH / 2} dy="0.36em" textAnchor="end" fontSize={13} fill={P.muted} pointerEvents="none">
                    {p.od}
                  </text>
                  <text x={X(b) + 6} y={yBar + barH / 2} dy="0.36em" fontSize={13} fill={P.muted} pointerEvents="none">
                    {p.do}
                  </text>
                </>
              )}
              <text
                x={(X(a) + X(b)) / 2}
                y={yBar + barH / 2}
                dy="0.36em"
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={700}
                fill={on ? "#0b0a1c" : P.text}
                pointerEvents="none"
              >
                {trwanie(b - a)}
              </text>
              {i === najkrotszy && (
                <text x={narrow ? x1 : X(b) + 52} y={narrow ? yBar - 14 : yBar + barH / 2} dy={narrow ? 0 : "0.36em"} textAnchor={narrow ? "end" : "start"} fontSize={12.5} fill={P.accent} pointerEvents="none">
                  najszybszy
                </text>
              )}
              {on &&
                segs.map((s) => {
                  const xa = X(s.a);
                  const xb = X(s.b);
                  const c = s.h ? P.y : P.x;
                  return (
                    <path
                      key={s.a}
                      d={`M${xa + 1},${yBar - 2} Q${(xa + xb) / 2},${yBar - 14 - Math.min(10, (xb - xa) * 0.15)} ${xb - 1},${yBar - 2}`}
                      fill="none"
                      stroke={c}
                      strokeWidth={2.4}
                      pointerEvents="none"
                      opacity={narrow ? 0 : 1}
                    />
                  );
                })}
            </g>
          );
        })}
      </SvgPart>

      {/* wynik: skoki dla wybranego pociągu */}
      <SvgPart id="wynik" anchor={[W - 24, H - 52]}>
        <g fontFamily={FONT} pointerEvents="none">
          <text x={W / 2} y={H - (narrow ? 62 : 52)} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={P.muted}>
            {narrow
              ? `skoki: ${segs.map((s) => trwanie(s.b - s.a)).join(" + ")}`
              : segs.map((s) => `${godzina(s.a)}→${godzina(s.b)} (${trwanie(s.b - s.a)})`).join(" + ")}
          </text>
          <text x={W / 2} y={H - (narrow ? 30 : 18)} textAnchor="middle" fontSize={narrow ? 17 : 20} fontWeight={700} fill={P.accent}>
            {`${w.nazwa}: ${w.od} → ${w.do} = ${trwanie(trwania[wi]!)}`}
          </text>
          {narrow && (
            <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={13} fill={P.dim}>
              kliknij pociąg
            </text>
          )}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
