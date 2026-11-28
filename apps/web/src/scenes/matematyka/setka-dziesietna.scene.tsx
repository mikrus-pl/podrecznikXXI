/**
 * Tabliczka 10 × 10 dla ułamków dziesiętnych (SVG).
 *
 * Całość to kwadrat ze 100 kostek. Pionowy pasek (10 kostek) to jedna dziesiąta (0,1), jedna kostka to jedna setna
 * (0,01). Suwaki „dziesiąte” i „setne” (albo przeciąganie po tabliczce) zamalowują paski i kostki, a pod tabliczką
 * zmieniają się razem: zapis dziesiętny, ułamek zwykły (3/10, 25/100) i słowa („2 paski i 5 kostek = 25 kostek”).
 * Przełącznik „licz w setnych” dopisuje zero (0,3 → 0,30) i pokazuje paski jako kostki: trzy paski to 30 kostek.
 * Tryb porównania stawia obok drugą tabliczkę i znak <, >, =. Tryb pieniędzy: całość = 1 zł, pasek = 10 gr,
 * kostka = 1 gr. Całości (0–4) leżą obok tabliczki jako żółte kwadraty.
 *
 * Elementy (id → YAML `parts`): calosc, pasek, kostka, zapis, ulamek, druga.
 * Stan: dziesiate (0–10), setne (0–9), calosci (0–4), zero (bool – licz w setnych / dopisz zero; zero2 – to samo
 * dla drugiej tabliczki, domyślnie jak zero),
 * porownaj (bool), dziesiate2, setne2, calosci2 (druga tabliczka), pieniadze (bool),
 * wskaz ("" | "pasek" | "kostka" – obrysowuje jeden pasek albo jedną kostkę).
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { svgPoint, useElementSize, viewWidth } from "./plansza";
import { FONT, FONT_NUM, Frac, KD, P, dziesietny, fracW, odm, textW } from "./setka-dziesietna-wspolne";

const H = 460;
const TOP = 46;

const int = (v: unknown, lo: number, hi: number, d: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d;
};

interface Tab {
  sfx: "" | "2";
  zero: boolean; // licz w setnych (dopisz zero)
  n: number; // zamalowane setne części (0–100)
  c: number; // całości
}

function slowa(n: number, zero: boolean, zl: boolean): string[] {
  const d = Math.floor(n / 10);
  const s = n % 10;
  if (n === 0) return [zl ? "0 gr" : "nic nie zamalowano"];
  if (zl) {
    if (n === 100) return ["10 × 10 gr = 100 gr", "= 1 zł"];
    if (zero || d === 0) return [`${n} × 1 gr`, `= ${n} gr`];
    if (s === 0) return [`${d} × 10 gr`, `= ${n} gr`];
    return [`${d} × 10 gr i ${s} × 1 gr`, `= ${n} gr`];
  }
  const kostek = (k: number) => `${k} ${odm(k, ["kostka", "kostki", "kostek"])}`;
  const paskow = (k: number) => `${k} ${odm(k, ["pasek", "paski", "pasków"])}`;
  if (n === 100) return [`${paskow(10)} = 100 kostek`, "= 1 całość"];
  if (zero || d === 0) return [kostek(n), `= ${n} ${odm(n, ["setna", "setne", "setnych"])}`];
  if (s === 0) return [paskow(d), `= ${kostek(n)}`];
  return [`${paskow(d)} i ${kostek(s)}`, `= ${kostek(n)}`];
}

export default function SetkaDziesietna() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 960);

  const porownaj = !!useSceneValue("porownaj", false);
  const zero = !!useSceneValue("zero", false);
  const zero2 = !!useSceneValue("zero2", zero);
  const zl = !!useSceneValue("pieniadze", false);
  const wskaz = String(useSceneValue("wskaz", "") ?? "");
  const d1 = int(useSceneValue("dziesiate", 3), 0, 10, 3);
  const s1 = int(useSceneValue("setne", 0), 0, 9, 0);
  const c1 = int(useSceneValue("calosci", 0), 0, 4, 0);
  const d2 = int(useSceneValue("dziesiate2", 2), 0, 10, 2);
  const s2 = int(useSceneValue("setne2", 5), 0, 9, 5);
  const c2 = int(useSceneValue("calosci2", 0), 0, 4, 0);

  const tabs: Tab[] = [{ sfx: "", zero, n: Math.min(100, d1 * 10 + s1), c: c1 }];
  if (porownaj) tabs.push({ sfx: "2", zero: zero2, n: Math.min(100, d2 * 10 + s2), c: c2 });
  const anyC = tabs.some((t) => t.c > 0);
  const k = anyC ? 0.27 : 0; // miejsce na całości (żółte kwadraty) z lewej strony tabliczki

  // układ: jedna tabliczka na środku albo dwie obok siebie ze znakiem porównania
  const GAP = porownaj ? (W < 560 ? 46 : 64) : 0;
  const slot = porownaj ? (W - 40 - GAP) / 2 : W - 40;
  const B = Math.min(porownaj ? 250 : 270, slot / (1 + k), H - TOP - 150);
  const cell = B / 10;
  const groupW = B * (1 + k);
  const slotX = (i: number) => (porownaj ? 20 + i * (slot + GAP) : 20);
  const boardX = (i: number) => slotX(i) + (slot - groupW) / 2 + B * k;
  const fs = Math.max(24, Math.min(36, B * 0.14));

  // przeciąganie po tabliczce: kostka pod palcem = ostatnia zamalowana (pierwsze dotknięcie ostatniej – cofa o 1)
  const drag = useRef<{ sfx: string; n0: number; moved: boolean } | null>(null);
  const nAt = (i: number, clientX: number, clientY: number) => {
    const p = svgPoint(svgRef.current, clientX, clientY);
    if (!p) return null;
    const col = Math.floor((p.x - boardX(i)) / cell);
    const row = Math.floor((p.y - TOP) / cell);
    if (col < 0 || col > 9) return col < 0 ? 0 : 100;
    return col * 10 + Math.min(9, Math.max(0, row)) + 1;
  };
  const put = (sfx: string, n: number) => {
    scene.setValue(`dziesiate${sfx}`, Math.floor(n / 10));
    scene.setValue(`setne${sfx}`, n % 10);
  };
  const handlers = (i: number, t: Tab) => ({
    onPointerDown: (e: PointerEvent<SVGRectElement>) => {
      e.stopPropagation();
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      const n = nAt(i, e.clientX, e.clientY);
      if (n === null) return;
      drag.current = { sfx: t.sfx, n0: n, moved: false };
      put(t.sfx, n === t.n ? n - 1 : n);
    },
    onPointerMove: (e: PointerEvent<SVGRectElement>) => {
      const dr = drag.current;
      if (!dr || dr.sfx !== t.sfx) return;
      const n = nAt(i, e.clientX, e.clientY);
      if (n === null || (n === dr.n0 && !dr.moved)) return;
      dr.moved = true;
      if (n !== t.n) put(t.sfx, n);
    },
    onPointerUp: () => (drag.current = null),
    onPointerCancel: () => (drag.current = null),
  });

  const sign = porownaj ? (tabs[0]!.c * 100 + tabs[0]!.n > tabs[1]!.c * 100 + tabs[1]!.n ? ">" : tabs[0]!.c * 100 + tabs[0]!.n < tabs[1]!.c * 100 + tabs[1]!.n ? "<" : "=") : "";
  const unit = zl ? " zł" : "";

  const legend = zl
    ? [["całość = 1 zł", ""], ["pasek = 10 gr", "pasek"], ["kostka = 1 gr", "kostka"]]
    : [["całość = 1", ""], ["pasek = 0,1", "pasek"], ["kostka = 0,01", "kostka"]];
  const lit = (id: string) => wskaz === id || scene.active === id;

  const renderTab = (t: Tab, i: number) => {
    const zero = t.zero;
    const bx = boardX(i);
    const by = TOP;
    const full = Math.floor(t.n / 10);
    const chipS = B * 0.2;
    const chipX = bx - B * k + B * 0.02;
    const total = t.c * 100 + t.n;
    const cyfry = zero || zl ? 2 : undefined;
    const dec = dziesietny(total, cyfry) + unit;

    // ułamek zwykły: n/10 albo n/100 (z całościami – liczba mieszana)
    const tenths = t.n % 10 === 0 && !zero && !zl;
    const fr: { num: number; den: number }[] = [];
    if (t.n > 0 && t.n < 100) {
      fr.push(tenths ? { num: t.n / 10, den: 10 } : { num: t.n, den: 100 });
      if (tenths) fr.push({ num: t.n, den: 100 });
    }
    const whole = t.c > 0 ? t.c : undefined;
    const rowTop = by + B + 16;
    const eqW = fs * 1.15;
    const decW = textW(dec, fs, true);
    const frW = fr.map((f) => fracW(f.num, f.den, fs * 0.72, whole) + fs * 0.6 * unit.length);
    let shown = fr.length;
    while (shown > 0 && decW + frW.slice(0, shown).reduce((a, b) => a + b + eqW, 0) > slot - 8) shown--;
    const inline = shown > 0 || fr.length === 0;
    const stack = !inline && fr.length > 0;
    const rowW = decW + frW.slice(0, shown).reduce((a, b) => a + b + eqW, 0);
    const cx = bx + B / 2;
    const decY = rowTop + fs * 1.0;
    const words = slowa(t.n, zero, zl);
    const wordsFs = Math.max(18, Math.min(21, B * 0.08));
    const oneLine = textW(words.join(" "), wordsFs) < slot - 10;
    const wordsY = (stack ? decY + fs * 2.3 : decY + fs * 1.25) + wordsFs * 0.4;

    return (
      <g key={t.sfx}>
        {/* całości: żółte kwadraty obok tabliczki */}
        {Array.from({ length: t.c }, (_, j) => (
          <g key={`c${j}`} pointerEvents="none">
            <rect x={chipX} y={by + j * B * 0.25} width={chipS} height={chipS} rx={5} fill={KD.calosc} fillOpacity={0.9} />
            <text x={chipX + chipS / 2} y={by + j * B * 0.25 + chipS / 2 + 7} textAnchor="middle" fontSize={Math.min(20, chipS * (zl && chipS >= 46 ? 0.34 : 0.5))} fontWeight={700} fill="#1b1606" fontFamily={FONT_NUM}>
              {zl && chipS >= 46 ? "1 zł" : "1"}
            </text>
          </g>
        ))}

        <SvgPart id={i === 0 ? "calosc" : "druga"} anchor={[bx + B + 4, by - 4]}>
          {/* kostki */}
          {Array.from({ length: 100 }, (_, q) => {
            const col = Math.floor(q / 10);
            const row = q % 10;
            const on = q < t.n;
            const asStrip = on && col < full && !zero;
            return (
              <rect
                key={q}
                className="sd-cell"
                x={bx + col * cell + 1}
                y={by + row * cell + 1}
                width={cell - 2}
                height={cell - 2}
                rx={2}
                fill={on ? (asStrip ? KD.dziesiate : KD.setne) : "#ffffff"}
                fillOpacity={on ? 0.92 : 0.045}
                stroke={on ? "rgba(10,9,26,0.35)" : P.faint}
                strokeOpacity={asStrip ? 0.35 : 0.8}
                strokeWidth={1}
              />
            );
          })}
          {/* granice pasków (pionowe) i obwód całości */}
          {Array.from({ length: 9 }, (_, j) => (
            <line key={j} x1={bx + (j + 1) * cell} x2={bx + (j + 1) * cell} y1={by} y2={by + B} stroke={P.line} strokeOpacity={0.45} strokeWidth={1.6} pointerEvents="none" />
          ))}
          <rect x={bx} y={by} width={B} height={B} rx={4} fill="none" stroke={KD.calosc} strokeWidth={3} />
        </SvgPart>

        {/* obrys jednego paska / jednej kostki */}
        {i === 0 && (
          <>
            <SvgPart id="pasek" anchor={[bx + cell / 2, by + B + 2]}>
              <rect x={bx - 1} y={by - 1} width={cell + 2} height={B + 2} rx={4} fill="transparent" stroke={P.accent} strokeWidth={lit("pasek") ? 3.5 : 0} />
            </SvgPart>
            <SvgPart id="kostka" anchor={[bx - 4, by + cell / 2]}>
              <rect x={bx - 1} y={by - 1} width={cell + 2} height={cell + 2} rx={3} fill="transparent" stroke={P.accent} strokeWidth={lit("kostka") ? 3.5 : 0} />
            </SvgPart>
          </>
        )}

        {/* przechwytuje przeciąganie po tabliczce */}
        <rect x={bx} y={by} width={B} height={B} fill="transparent" style={{ touchAction: "none", cursor: "pointer" }} {...handlers(i, t)} />

        {/* zapis dziesiętny = ułamek zwykły */}
        <SvgPart id={i === 0 ? "zapis" : "zapis-2"} anchor={[cx - rowW / 2 - 18, decY - fs * 0.4]}>
          <text x={inline ? cx - rowW / 2 : cx} y={decY} textAnchor={inline ? "start" : "middle"} fontSize={fs} fontWeight={700} fill={P.text} fontFamily={FONT_NUM}>
            {dec}
          </text>
        </SvgPart>
        <SvgPart id={i === 0 ? "ulamek" : "ulamek-2"} anchor={[cx + rowW / 2 + 16, decY - fs * 0.9]}>
          {(stack ? fr.slice(0, 1) : fr.slice(0, shown)).map((f, j) => {
            const left = stack
              ? cx - frW[0]! / 2
              : cx - rowW / 2 + decW + frW.slice(0, j).reduce((a, b) => a + b + eqW, 0) + eqW;
            const y = stack ? decY + fs * 1.15 : decY - fs * 0.34;
            return (
              <g key={j}>
                <text x={left - eqW / 2} y={stack ? y + fs * 0.32 : decY} textAnchor="middle" fontSize={fs * 0.9} fill={P.muted} fontFamily={FONT_NUM}>
                  {stack ? "" : "="}
                </text>
                <Frac x={left} y={y} num={f.num} den={f.den} whole={whole} fs={fs * 0.72} anchor="start" color={f.den === 10 ? KD.dziesiate : KD.setne} />
                {zl && (
                  <text x={left + fracW(f.num, f.den, fs * 0.72, whole) + 6} y={y + fs * 0.3} fontSize={fs * 0.7} fontWeight={700} fill={P.text} fontFamily={FONT_NUM}>
                    zł
                  </text>
                )}
              </g>
            );
          })}
        </SvgPart>

        {/* słowami */}
        <text x={cx} y={wordsY} textAnchor="middle" fontSize={wordsFs} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          {oneLine ? (
            words.join(" ")
          ) : (
            <>
              <tspan x={cx}>{words[0]}</tspan>
              {words[1] && (
                <tspan x={cx} dy={wordsFs * 1.25}>
                  {words[1]}
                </tspan>
              )}
            </>
          )}
        </text>
      </g>
    );
  };

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Tabliczka sto kostek: ${tabs.map((t) => dziesietny(t.c * 100 + t.n, t.zero ? 2 : undefined)).join(sign ? ` ${sign} ` : "")}`}
    >
      <style>{`
        .sd-cell { transition: fill .25s, fill-opacity .25s; }
        @media (prefers-reduced-motion: reduce) { .sd-cell { transition: none; } }
      `}</style>

      {/* legenda: co oznacza całość, pasek i kostka */}
      <text x={W / 2} y={28} textAnchor="middle" fontSize={19} fontFamily={FONT} fill={P.muted} pointerEvents="none">
        {legend.map(([t, id], j) => (
          <tspan key={j} fill={id && lit(id) ? P.accent : j === 0 ? KD.calosc : id === "pasek" ? KD.dziesiate : KD.setne} fontWeight={id && lit(id) ? 700 : 600}>
            {j > 0 ? "  ·  " : ""}
            {t}
          </tspan>
        ))}
      </text>

      {tabs.map(renderTab)}

      {porownaj && (
        <text x={W / 2} y={TOP + B / 2 + 22} textAnchor="middle" fontSize={58} fontWeight={700} fill={P.accent} fontFamily={FONT_NUM} pointerEvents="none">
          {sign}
        </text>
      )}
    </SvgStage>
  );
}
