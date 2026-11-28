/**
 * Skuteczność metod regulacji urodzeń (2D, SVG) – dane wyłącznie z tabeli lekcji t-vi-3.
 * Pole 100 kółek = 100 par stosujących metodę przez rok; żółte kółka = pary, u których doszło do ciąży
 * (100 − skuteczność w %). Gdy lekcja podaje przedział (np. 91–93%), dolna granica jest pełna, a górna
 * – przerywanym obrysem; „> 99%” = mniej niż 1 para na 100 (jedno kółko obrysowane). Dla stosunku
 * przerywanego lekcja podaje tylko użycie typowe (ok. 20 na 100). Antykoncepcji awaryjnej nie ma w polu –
 * lekcja nie podaje dla niej liczby na rok. Pod polem / obok – zestawienie wszystkich metod (klik = wybór)
 * i informacja, czy metoda chroni też przed zakażeniami przenoszonymi drogą płciową (STI).
 *
 * Elementy (id → YAML `parts`): pole, wynik, sti, tabela.
 * Stan (`state` / `controls`):
 *   metoda  ("prezerwatywa") – prezerwatywa | tabletki | implant | wkladka | objawowo | przerywany,
 *   uzycie  ("typowe")       – "typowe" | "idealne".
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";
import { useStageFrame } from "./cykl-menstruacyjny-wspolne";

type Range = { lo: number; hi: number; lt1?: boolean } | null;
interface Method {
  id: string;
  name: string;
  short: string;
  ideal: Range;
  typical: Range;
  sti: boolean;
}
const LT1: Range = { lo: 0, hi: 1, lt1: true };
export const METHODS: Method[] = [
  { id: "prezerwatywa", name: "prezerwatywa", short: "prezerwatywa", ideal: { lo: 2, hi: 2 }, typical: { lo: 13, hi: 13 }, sti: true },
  { id: "tabletki", name: "tabletki, plastry, krążki", short: "tabletki/plastry/krążki", ideal: LT1, typical: { lo: 7, hi: 9 }, sti: false },
  { id: "implant", name: "implant podskórny", short: "implant podskórny", ideal: LT1, typical: LT1, sti: false },
  { id: "wkladka", name: "wkładka wewnątrzmaciczna", short: "wkładka (IUD)", ideal: LT1, typical: LT1, sti: false },
  { id: "objawowo", name: "metoda objawowo-termiczna", short: "objawowo-termiczna", ideal: { lo: 1, hi: 5 }, typical: { lo: 12, hi: 24 }, sti: false },
  { id: "przerywany", name: "stosunek przerywany", short: "stosunek przerywany", ideal: null, typical: { lo: 20, hi: 20 }, sti: false },
];

const C_PREG = B.sun;
const C_YES = B.mint;
const C_NO = B.pink;
const BG = "#16151f";
const tw = (s: string, fs: number) => s.length * fs * 0.54;

const fmtRange = (r: Range) => (!r ? "brak danych" : r.lt1 ? "< 1" : r.lo === r.hi ? `${r.lo}` : `${r.lo}–${r.hi}`);
const fmtEff = (r: Range) => (!r ? "" : r.lt1 ? "> 99%" : r.lo === r.hi ? `ok. ${100 - r.lo}%` : `${100 - r.hi}–${100 - r.lo}%`);

export default function SkutecznoscMetod() {
  const scene = useScene();
  const metodaId = useSceneValue<string>("metoda", "prezerwatywa");
  const m = METHODS.find((x) => x.id === metodaId) ?? METHODS[0]!;
  const usage = useSceneValue<string>("uzycie", "typowe") === "idealne" ? "idealne" : "typowe";
  const r = usage === "idealne" ? m.ideal : m.typical;
  const anim = scene.motion > 0;

  const { ref, aspect, W, wide } = useStageFrame<SVGSVGElement>();
  const mid = !wide && W >= 680;
  const oneLine = !wide; // wiersze zestawienia w jednej linii (nazwa – pasek – liczba – STI)
  const nameCol = mid ? 280 : 256;
  const H = Math.round(clamp(W / aspect, wide ? 520 : 560, wide ? 760 : 900));
  const fs = wide ? 19 : 22;
  const big = wide ? 24 : 25;
  const x0 = 20;

  /* kolejność „losowa”, ale stała: te same pary zachodzą w ciążę przy idealnym i typowym użyciu */
  const order = useMemo(() => {
    const rnd = seeded(7);
    const a = Array.from({ length: 100 }, (_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j]!, a[i]!];
    }
    const rank = new Array<number>(100);
    a.forEach((cell, k) => (rank[cell] = k));
    return rank;
  }, []);

  /* układ */
  const yHead = 12 + big;
  const gridTop = yHead + 20;
  const gridW = wide ? Math.min(340, H - gridTop - 24) : mid ? 260 : 250;
  const cell = gridW / 10;
  const infoX = x0 + gridW + 22;
  const infoW = wide ? 600 - infoX : W - 20 - infoX;
  const tabX = wide ? 620 : x0;
  const tabW = wide ? W - 20 - tabX : W - 40;

  const solid = r ? r.lo : 0;
  const upper = r ? r.hi : 0;

  const cells = Array.from({ length: 100 }, (_, i) => {
    const k = order[i]!;
    const cx = x0 + (i % 10) * cell + cell / 2;
    const cy = gridTop + Math.floor(i / 10) * cell + cell / 2;
    const preg = k < solid;
    const maybe = !preg && k < upper;
    const style = anim ? { transition: "fill 0.45s ease, stroke 0.45s ease" } : undefined;
    return (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r={cell * 0.36}
        fill={preg ? C_PREG : r ? "rgba(255,255,255,0.13)" : "rgba(255,255,255,0.06)"}
        stroke={maybe ? C_PREG : "none"}
        strokeWidth={maybe ? 2.2 : 0}
        strokeDasharray={maybe ? "4 3" : undefined}
        style={style}
      />
    );
  });

  /* opis wyniku */
  const nameLines = (() => {
    const words = m.name.split(" ");
    const out: string[] = [];
    let cur = "";
    for (const w of words) {
      const nx = cur ? `${cur} ${w}` : w;
      if (tw(nx, fs) > infoW && cur) {
        out.push(cur);
        cur = w;
      } else cur = nx;
    }
    if (cur) out.push(cur);
    return out;
  })();
  const bigNum = r ? (r.lt1 ? "< 1" : fmtRange(r)) : "–";
  const numFs = wide ? 46 : 44;
  let iy = gridTop + fs;
  const nameY = iy;
  iy += (nameLines.length - 1) * fs * 1.25 + 12 + numFs;
  const numY = iy;
  iy += 8;
  const subLines = r ? ["na 100 par zachodzi", "w ciążę w ciągu roku"] : ["lekcja nie podaje", "tej liczby"];
  const subY = iy + fs;
  iy = subY + subLines.length * fs * 1.25;
  const effY = iy + 6;
  const stiY = effY + (r ? fs * 1.25 + 16 : 10);
  const stiLines = [m.sti ? "chroni też przed STI" : "nie chroni przed STI"];
  const stiH = fs + 20;
  const tabTop = wide ? gridTop : Math.max(gridTop + gridW + 30, stiY + stiH + 20);
  const rowH = oneLine ? Math.min(46, (H - tabTop - fs - 22) / 6) : Math.min(wide ? 64 : 62, (H - tabTop - fs - 22) / 6);

  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${m.name}, użycie ${usage}: ${r ? `${fmtRange(r)} na 100 par w ciągu roku zachodzi w ciążę` : "lekcja nie podaje liczby"}. ${m.sti ? "Chroni" : "Nie chroni"} przed zakażeniami przenoszonymi drogą płciową.`}
    >
      <text x={x0} y={yHead} fontSize={big} fontWeight={700} fill={B.text} fontFamily={FONT}>
        100 par stosuje metodę przez rok
      </text>

      <SvgPart id="pole" anchor={[x0 + 18, gridTop + 18]}>
        <rect x={x0 - 6} y={gridTop - 6} width={gridW + 12} height={gridW + 12} rx={12} fill={B.panel} stroke={B.line} />
        {cells}
      </SvgPart>

      <SvgPart id="wynik" anchor={[infoX + infoW - 18, gridTop + 10]}>
        <text x={infoX} y={nameY} fontSize={fs} fontWeight={700} fill={B.text} fontFamily={FONT}>
          {nameLines.map((l, i) => (
            <tspan key={i} x={infoX} dy={i ? fs * 1.25 : 0}>
              {l}
            </tspan>
          ))}
        </text>
        <text x={infoX} y={numY} fontSize={numFs} fontWeight={800} fill={r ? C_PREG : B.dim} fontFamily={FONT}>
          {bigNum}
        </text>
        <text x={infoX} y={subY} fontSize={fs - 1} fill={B.muted} fontFamily={FONT}>
          {subLines.map((l, i) => (
            <tspan key={i} x={infoX} dy={i ? fs * 1.25 : 0}>
              {l}
            </tspan>
          ))}
        </text>
        {r && (
          <text x={infoX} y={effY + fs} fontSize={fs - 1} fill={B.text} fontFamily={FONT}>
            skuteczność {fmtEff(r)}
          </text>
        )}
      </SvgPart>

      <SvgPart id="sti" anchor={[infoX + infoW - 18, stiY + 10]}>
        <rect x={infoX} y={stiY} width={Math.min(infoW, Math.max(...stiLines.map((l) => tw(l, fs - 1))) + 50)} height={stiH} rx={10} fill={m.sti ? C_YES : C_NO} fillOpacity={0.14} stroke={m.sti ? C_YES : C_NO} strokeWidth={1.5} />
        <text x={infoX + 12} y={stiY + fs + 5} fontSize={fs + 1} fontWeight={800} fill={m.sti ? C_YES : C_NO} fontFamily={FONT}>
          {m.sti ? "✓" : "✗"}
        </text>
        <text x={infoX + 38} y={stiY + fs + 4} fontSize={fs - 1} fill={B.text} fontFamily={FONT}>
          {stiLines.map((l, i) => (
            <tspan key={i} x={infoX + 38} dy={i ? fs * 1.2 : 0}>
              {l}
            </tspan>
          ))}
        </text>
      </SvgPart>

      <SvgPart id="tabela" anchor={[tabX + tabW - 18, tabTop - 4]}>
        <text x={tabX} y={tabTop + fs - 6} fontSize={fs - 1} fill={B.muted} fontFamily={FONT}>
          ciąże na 100 par w roku – użycie {usage}
        </text>
        {METHODS.map((x, i) => {
          const y = tabTop + fs + 4 + i * rowH;
          const rr = usage === "idealne" ? x.ideal : x.typical;
          const sel = x.id === m.id;
          const barX = oneLine ? tabX + nameCol : tabX + 12;
          const barMax = oneLine ? tabW - nameCol - (mid ? 180 : 150) : tabW - 12 - (wide ? 110 : 120);
          const unit = barMax / 25;
          const yb = oneLine ? y + rowH / 2 - 6 : y + rowH - 20;
          const nameY = oneLine ? y + rowH / 2 + fs * 0.32 : y + fs + 4;
          return (
            <g
              key={x.id}
              role="button"
              aria-label={x.name}
              aria-pressed={sel}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                if (!sel) scene.setValue("metoda", x.id);
              }}
            >
              <rect x={tabX} y={y + 2} width={tabW} height={rowH - 6} rx={10} fill={sel ? "rgba(200,242,87,0.1)" : "rgba(255,255,255,0.03)"} stroke={sel ? B.accent : B.line} strokeWidth={sel ? 2 : 1} />
              <text x={tabX + 12} y={nameY} fontSize={fs - 1} fontWeight={sel ? 700 : 400} fill={sel ? B.text : B.muted} fontFamily={FONT}>
                {wide ? x.name : x.short}
              </text>
              <text x={tabX + tabW - 12} y={nameY} textAnchor="end" fontSize={fs - 1} fontWeight={700} fill={x.sti ? C_YES : C_NO} fontFamily={FONT}>
                {x.sti ? "✓ STI" : "✗ STI"}
              </text>
              {/* pasek: ciąże na 100 par (skala 0–25) */}
              <rect x={barX} y={yb} width={barMax} height={8} rx={4} fill="rgba(255,255,255,0.07)" />
              {rr && !rr.lt1 && <rect x={barX} y={yb} width={Math.max(3, rr.lo * unit)} height={8} rx={4} fill={C_PREG} />}
              {rr && !rr.lt1 && rr.hi > rr.lo && (
                <rect x={barX + rr.lo * unit} y={yb} width={(rr.hi - rr.lo) * unit} height={8} rx={4} fill="none" stroke={C_PREG} strokeWidth={1.5} strokeDasharray="4 3" />
              )}
              {rr?.lt1 && <rect x={barX} y={yb} width={Math.max(3, 1 * unit)} height={8} rx={4} fill="none" stroke={C_PREG} strokeWidth={1.5} strokeDasharray="3 2" />}
              <text x={barX + barMax + 10} y={yb + 8} fontSize={fs - 2} fill={rr ? B.text : B.dim} fontFamily={FONT}>
                {rr ? fmtRange(rr) : "–"}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
