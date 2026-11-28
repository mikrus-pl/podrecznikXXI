/**
 * Szyna przecinka (SVG): dodawanie i odejmowanie pisemne ułamków dziesiętnych.
 *
 * Kolumny rzędów: (dziesiątki), jedności, przecinek, części dziesiąte, części setne. Dwie liczby stoją na szynie
 * jedna pod drugą. Ustawienie „przecinek pod przecinkiem” sadza każdą cyfrę w jej kolumnie. Ustawienie „do prawej”
 * (jak przy liczbach naturalnych) przesuwa krótszą liczbę – jej cyfry (pokolorowane według swojego rzędu) lądują
 * w cudzych kolumnach: dziesiąte pod setnymi. Liczbę z mniejszą liczbą cyfr po przecinku można przeciągnąć po szynie.
 * „Dopisz zera” uzupełnia puste miejsca (3,4 = 3,40; 5 = 5,00). Przycisk „Następna kolumna” liczy słupek od prawej:
 * przeniesienie przez przecinek (10 dziesiątych = 1 całość) albo rozmienianie (1 jedność = 10 dziesiątych).
 *
 * Elementy (id → YAML `parts`): przecinek, zero, dziesiate, setne, przeniesienie, wynik.
 * Stan: a, b (liczby, najwyżej dwie cyfry po przecinku, mniejsze od 100), dzialanie ("+" | "−"),
 * ustaw ("przecinek" | "prawo"), zera (bool), krok (ile kolumn już policzono, od prawej).
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { svgPoint, useElementSize, viewWidth } from "./plansza";
import { FONT, FONT_NUM, KD, P, dziesietny } from "./setka-dziesietna-wspolne";

const H = 430;
const Y_HEAD = 34;
const Y_CARRY = 96;
const Y_A = 150;
const Y_B = 214;
const Y_LINE = 240;
const Y_R = 294;

const PLACE_COLOR: Record<number, string> = { 1: KD.dziesiatki, 0: KD.calosc, [-1]: KD.dziesiate, [-2]: KD.setne };
const PLACE_NAME: Record<number, [string, string]> = {
  1: ["dziesiątki", "D"],
  0: ["jedności", "J"],
  [-1]: ["dziesiąte", "0,1"],
  [-2]: ["setne", "0,01"],
};
const PLACE_GEN: Record<number, string> = { 1: "dziesiątek", 0: "jedności", [-1]: "dziesiątych", [-2]: "setnych" };

const decOf = (h: number) => (h % 100 === 0 ? 0 : h % 10 === 0 ? 1 : 2);
/** cyfra liczby (w setnych) w rzędzie `place` (1 = dziesiątki, 0 = jedności, −1, −2) */
const digitAt = (h: number, place: number) => Math.floor(h / 10 ** (place + 2)) % 10;

interface Sim {
  res: Map<number, number>; // cyfry wyniku w policzonych kolumnach
  carry: Map<number, number>; // przeniesienia (dodawanie) nad kolumną
  top: Map<number, number>; // górna liczba po rozmienieniu (odejmowanie)
  msg: string[];
}

function simulate(A: number, B: number, plus: boolean, places: number[], krok: number): Sim {
  const res = new Map<number, number>();
  const carry = new Map<number, number>();
  const top = new Map<number, number>();
  const t = new Map(places.map((p) => [p, digitAt(A, p)]));
  let c = 0;
  let msg: string[] = [];
  const order = [...places].reverse(); // od prawej
  for (let i = 0; i < Math.min(krok, order.length); i++) {
    const p = order[i]!;
    const x = digitAt(A, p);
    const y = digitAt(B, p);
    const name = PLACE_NAME[p]![0];
    if (plus) {
      const s = x + y + c;
      res.set(p, s % 10);
      const cin = c;
      c = Math.floor(s / 10);
      if (c) carry.set(p + 1, c);
      const sum = `${x} + ${y}${cin ? ` + ${cin}` : ""} = ${s}`;
      msg = c
        ? [`${name}: ${sum} → piszemy ${s % 10}`, `1 przenosimy do ${PLACE_GEN[p + 1]}${p === -1 ? ": 10 dziesiątych = 1 całość" : p === -2 ? ": 10 setnych = 1 dziesiąta" : ""}`]
        : [`${name}: ${sum}`];
    } else {
      let cur = t.get(p)!;
      let from: number | null = null;
      if (cur < y) {
        // rozmieniamy: najbliższa niezerowa kolumna z lewej oddaje 1
        let j = places.indexOf(p) - 1;
        while (j >= 0 && t.get(places[j]!)! === 0) j--;
        from = places[j]!;
        t.set(from, t.get(from)! - 1);
        top.set(from, t.get(from)!);
        for (let m = j + 1; m < places.indexOf(p); m++) {
          t.set(places[m]!, 9);
          top.set(places[m]!, 9);
        }
        cur += 10;
        top.set(p, cur);
      }
      res.set(p, cur - y);
      t.set(p, cur - y);
      msg =
        from !== null
          ? [`${name}: ${cur - 10} − ${y} – za mało!`, `rozmieniamy 1 z ${PLACE_GEN[from]}: ${cur} − ${y} = ${cur - y}`]
          : [`${name}: ${cur} − ${y} = ${cur - y}`];
    }
  }
  return { res, carry, top, msg };
}

export default function SzynaPrzecinka() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 900);

  const dz = String(useSceneValue("dzialanie", "+"));
  const plus = dz !== "−" && dz !== "-";
  const krokRaw = Number(useSceneValue("krok", 0));
  let A = Math.round(Math.min(99.99, Math.max(0, Number(useSceneValue("a", 3.4)) || 0)) * 100);
  let Bn = Math.round(Math.min(99.99, Math.max(0, Number(useSceneValue("b", 2.75)) || 0)) * 100);
  if (!plus && Bn > A) [A, Bn] = [Bn, A];
  const R = plus ? A + Bn : A - Bn;
  const zera = !!useSceneValue("zera", false);
  const prawo = String(useSceneValue("ustaw", "przecinek")) === "prawo";

  const decA = decOf(A);
  const decB = decOf(Bn);
  const maxDec = Math.max(decA, decB, 1);
  // która liczba jeździ po szynie: ta z mniejszą liczbą cyfr po przecinku (przy równej – górna)
  const mover: "a" | "b" = decA <= decB ? "a" : "b";
  const shiftMax = Math.abs(decA - decB);
  const shift = prawo ? shiftMax : 0;

  const nInt = Math.max(1, String(Math.floor(Math.max(A, Bn, R) / 100)).length);
  const places = [...Array.from({ length: nInt }, (_, i) => nInt - 1 - i), -1, -2];
  const krokMax = places.length;
  const krok = prawo && shift > 0 ? 0 : Math.min(krokMax, Math.max(0, Math.round(krokRaw || 0)));
  const sim = simulate(A, Bn, plus, places, krok);
  const done = krok >= krokMax;
  const nextPlace = done ? null : [...places].reverse()[krok]!;

  // układ kolumn
  const unitsW = 0.8 + nInt + 0.5 + 2; // znak działania + kolumny całości + przecinek + 2 kolumny ułamkowe
  const cw = Math.min(110, (W - 40) / unitsW);
  const left = (W - unitsW * cw) / 2 + 0.8 * cw;
  const colX = (p: number) => (p >= 0 ? left + (nInt - 1 - p) * cw + cw / 2 : left + nInt * cw + 0.5 * cw + (-p - 1) * cw + cw / 2);
  const commaX = left + nInt * cw + 0.25 * cw;
  const fs = Math.min(46, cw * 0.62);
  const wide = cw >= 100;

  // przeciąganie krótszej liczby po szynie
  const drag = useRef<{ x0: number; s0: number } | null>(null);
  const dragH = {
    onPointerDown: (e: PointerEvent<SVGRectElement>) => {
      if (shiftMax === 0) return;
      e.stopPropagation();
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      const q = svgPoint(svgRef.current, e.clientX, e.clientY);
      if (q) drag.current = { x0: q.x, s0: shift };
    },
    onPointerMove: (e: PointerEvent<SVGRectElement>) => {
      const d = drag.current;
      if (!d) return;
      const q = svgPoint(svgRef.current, e.clientX, e.clientY);
      if (!q) return;
      const s = Math.round(d.s0 + (q.x - d.x0) / cw);
      const want = s >= shiftMax / 2 + 0.01 ? "prawo" : "przecinek";
      if ((want === "prawo") !== prawo) {
        scene.setValue("ustaw", want);
        if (want === "prawo") scene.setValue("krok", 0);
      }
    },
    onPointerUp: () => (drag.current = null),
    onPointerCancel: () => (drag.current = null),
  };

  /** cyfry liczby do narysowania: [rząd, cyfra, czy to dopisane zero] */
  const cells = (h: number, dec: number, showZeros: boolean, computedUpTo: Set<number>) => {
    const out: { place: number; d: number; ghost: boolean }[] = [];
    const ip = String(Math.floor(h / 100));
    for (let i = 0; i < ip.length; i++) out.push({ place: ip.length - 1 - i, d: Number(ip[i]), ghost: false });
    for (let k = 1; k <= 2; k++) {
      const place = -k;
      if (k <= dec) out.push({ place, d: digitAt(h, place), ghost: false });
      else if (k <= Math.max(maxDec, 2) && (showZeros || computedUpTo.has(place))) out.push({ place, d: 0, ghost: true });
    }
    return out;
  };
  const computed = new Set(sim.res.keys());

  const rowNum = (which: "a" | "b") => {
    const h = which === "a" ? A : Bn;
    const dec = which === "a" ? decA : decB;
    const y = which === "a" ? Y_A : Y_B;
    const sh = which === mover ? shift : 0;
    // przesunięcie liczby po szynie: każda cyfra wskakuje o `sh` rzędów w prawo (przez wąską kolumnę przecinka)
    const dxOf = (place: number) => colX(place - sh) - colX(place);
    const commaDx = sh === 0 ? 0 : colX(-sh) + cw / 2 - commaX;
    const list = cells(h, dec, zera && sh === 0, sh === 0 ? new Set([...computed, ...(which === "a" ? sim.top.keys() : [])]) : new Set());
    const hasComma = dec > 0 || list.some((c) => c.place < 0);
    const isMover = which === mover && shiftMax > 0;
    return (
      <g key={which}>
        {list.map(({ place, d, ghost }) => {
          const x = colX(place);
          const top = which === "a" && sim.top.has(place);
          const zeroPart = ghost && which === (decA < decB ? "a" : "b") && place === -2;
          const glyph = (
            <text
              x={x}
              y={y}
              textAnchor="middle"
              fontSize={fs}
              fontWeight={700}
              fill={ghost ? P.accent : PLACE_COLOR[place]}
              fillOpacity={ghost ? 0.9 : 1}
              fontFamily={FONT_NUM}
            >
              {d}
            </text>
          );
          return (
            <g key={place} className="sp-move" style={{ transform: `translateX(${dxOf(place)}px)` }}>
              {zeroPart ? (
                <SvgPart id="zero" anchor={[x + fs * 0.55, y - fs * 0.9]}>
                  {glyph}
                </SvgPart>
              ) : (
                glyph
              )}
              {top && <line x1={x - fs * 0.34} x2={x + fs * 0.34} y1={y - fs * 0.62} y2={y + fs * 0.05} stroke={P.warn} strokeWidth={3} strokeLinecap="round" />}
            </g>
          );
        })}
        <text
          className="sp-move"
          style={{ transform: `translateX(${commaDx}px)` }}
          x={commaX}
          y={y}
          textAnchor="middle"
          fontSize={fs}
          fontWeight={700}
          fill={sh > 0 ? P.warn : P.text}
          fillOpacity={hasComma ? 1 : 0.35}
          fontFamily={FONT_NUM}
        >
          ,
        </text>
        {isMover && (
          <rect
            x={left - 0.2 * cw}
            y={y - fs * 0.95}
            width={(nInt + 2.5) * cw + 0.2 * cw}
            height={fs * 1.25}
            rx={12}
            fill="transparent"
            stroke={P.faint}
            strokeDasharray="5 6"
            style={{ touchAction: "none", cursor: "ew-resize" }}
            {...dragH}
          />
        )}
      </g>
    );
  };

  // wynik
  const resCells = places.filter((p) => sim.res.has(p) && (p <= 0 || Math.floor(R / 100) >= 10 ** p));
  const resComma = krok >= 2;

  // komunikat
  let msg: string[];
  let msgColor: string = P.text;
  if (prawo && shift > 0) {
    const h = mover === "a" ? A : Bn;
    const other = mover === "a" ? Bn : A;
    const moved = Math.floor(h / 10 ** shift);
    const wrong = plus ? moved + other : mover === "a" ? moved - other : other - moved;
    const decM = mover === "a" ? decA : decB;
    const p0 = -decM;
    const last = digitAt(h, p0);
    msg = [
      `Błąd! Cyfra ${last} (${PLACE_NAME[p0]![0]}) stoi w kolumnie ${PLACE_GEN[p0 - shift]}.`,
      wrong >= 0 ? `Wyszłoby ${dziesietny(wrong, 2)}, a to nie jest ${dziesietny(A)} ${plus ? "+" : "−"} ${dziesietny(Bn)}.` : "Odejmujemy wtedy różne rzędy – to nie ma sensu.",
    ];
    msgColor = P.warn;
  } else if (krok === 0) {
    msg = shiftMax > 0 && !zera
      ? ["Przecinek pod przecinkiem: każda cyfra w swojej kolumnie.", `Puste miejsce na końcu możesz wypełnić zerem: ${dziesietny(mover === "a" ? A : Bn)} = ${dziesietny(mover === "a" ? A : Bn, 2)}.`]
      : ["Przecinek pod przecinkiem: każda cyfra w swojej kolumnie.", "Liczymy od prawej – od części setnych."];
  } else if (done) {
    msg = [sim.msg[0]!, `Wynik: ${dziesietny(A)} ${plus ? "+" : "−"} ${dziesietny(Bn)} = ${dziesietny(R, 2)}${R % 10 === 0 ? ` = ${dziesietny(R)}` : ""}`];
  } else {
    msg = sim.msg;
  }

  const btnLabel = done ? "Od nowa ↺" : krok === 0 ? "Licz od prawej ›" : "Następna kolumna ›";
  const showBtn = !(prawo && shift > 0);
  const opX = left - 0.45 * cw;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Działanie pisemne ${dziesietny(A)} ${plus ? "plus" : "minus"} ${dziesietny(Bn)}`}>
      <style>{`
        .sp-move { transition: transform .45s cubic-bezier(.3,.7,.2,1); }
        .sp-pop { animation: sp-pop .45s cubic-bezier(.2,.9,.3,1.2) both; transform-box: fill-box; transform-origin: center; }
        @keyframes sp-pop { from { opacity: 0; transform: translateY(-10px) scale(.6); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .sp-move { transition: none; } .sp-pop { animation: none; } }
      `}</style>

      {/* kolumny rzędów */}
      {places.map((p) => {
        const x = colX(p);
        const isNext = nextPlace === p && !(prawo && shift > 0);
        const clash = prawo && shift > 0 && p < 0;
        const col = (
          <g key={p}>
            <rect x={x - cw / 2 + 3} y={Y_HEAD + 14} width={cw - 6} height={Y_R + 22 - Y_HEAD - 14} rx={10} fill={PLACE_COLOR[p]} fillOpacity={0.06} stroke={isNext ? P.accent : clash ? P.warn : "none"} strokeWidth={isNext ? 2.5 : 2} strokeDasharray={clash ? "6 6" : undefined} />
            <text x={x} y={Y_HEAD} textAnchor="middle" fontSize={wide ? 17 : 18} fontWeight={700} fill={PLACE_COLOR[p]} fontFamily={wide ? FONT : FONT_NUM}>
              {PLACE_NAME[p]![wide ? 0 : 1]}
            </text>
          </g>
        );
        if (p === -1) return <SvgPart key={p} id="dziesiate" anchor={[x, Y_HEAD + 30]}>{col}</SvgPart>;
        if (p === -2) return <SvgPart key={p} id="setne" anchor={[x, Y_HEAD + 30]}>{col}</SvgPart>;
        return col;
      })}
      {/* szyna przecinka */}
      <SvgPart id="przecinek" anchor={[commaX, Y_HEAD + 6]}>
        <rect x={commaX - 0.22 * cw} y={Y_HEAD + 14} width={0.44 * cw} height={Y_R + 22 - Y_HEAD - 14} rx={8} fill={P.text} fillOpacity={0.05} stroke={P.faint} strokeDasharray="3 6" />
        <text x={commaX} y={Y_HEAD} textAnchor="middle" fontSize={22} fontWeight={700} fill={P.text} fontFamily={FONT_NUM}>
          ,
        </text>
      </SvgPart>

      {/* przeniesienia (dodawanie) i rozmienione cyfry (odejmowanie) */}
      <SvgPart id="przeniesienie" anchor={[colX(0) + cw * 0.36, Y_CARRY - 26]}>
        {[...sim.carry.entries()].map(([p, c]) => (
          <g key={`c${p}`} className="sp-pop">
            <text x={colX(p)} y={Y_CARRY} textAnchor="middle" fontSize={fs * 0.58} fontWeight={700} fill={P.accent} fontFamily={FONT_NUM}>
              {c}
            </text>
            <path d={`M${colX(p - 1) - (p === 0 ? 0 : 0)},${Y_CARRY + 6} Q${(colX(p - 1) + colX(p)) / 2},${Y_CARRY - 26} ${colX(p) + 10},${Y_CARRY - 14}`} fill="none" stroke={P.accent} strokeWidth={2} strokeDasharray="3 4" opacity={0.7} />
          </g>
        ))}
        {[...sim.top.entries()].map(([p, v]) => (
          <text key={`t${p}`} className="sp-pop" x={colX(p)} y={Y_CARRY} textAnchor="middle" fontSize={fs * 0.58} fontWeight={700} fill={P.accent} fontFamily={FONT_NUM}>
            {v}
          </text>
        ))}
        <rect x={colX(0) - cw / 2} y={Y_CARRY - 30} width={cw} height={36} fill="transparent" />
      </SvgPart>

      {rowNum("a")}
      {rowNum("b")}
      <text x={opX} y={Y_B} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.muted} fontFamily={FONT_NUM}>
        {plus ? "+" : "−"}
      </text>
      <line x1={opX - 0.3 * cw} x2={colX(-2) + cw / 2} y1={Y_LINE} y2={Y_LINE} stroke={P.line} strokeWidth={3} strokeLinecap="round" />

      <SvgPart id="wynik" anchor={[colX(-2) + cw * 0.62, Y_R - fs * 0.5]}>
        {resCells.map((p) => (
          <text key={`r${p}-${krok}`} className="sp-pop" x={colX(p)} y={Y_R} textAnchor="middle" fontSize={fs} fontWeight={700} fill={PLACE_COLOR[p]} fontFamily={FONT_NUM}>
            {sim.res.get(p)}
          </text>
        ))}
        {resComma && (
          <text className="sp-pop" x={commaX} y={Y_R} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.accent} fontFamily={FONT_NUM}>
            ,
          </text>
        )}
        <rect x={colX(places[0]!) - cw / 2} y={Y_R - fs} width={(nInt + 2.5) * cw} height={fs * 1.2} fill="transparent" />
      </SvgPart>

      {/* komunikat */}
      <text x={W / 2} y={Y_R + 58} textAnchor="middle" fontSize={W < 640 ? 18 : 20} fontWeight={600} fill={msgColor} fontFamily={FONT} pointerEvents="none">
        <tspan x={W / 2}>{msg[0]}</tspan>
        {msg[1] && (
          <tspan x={W / 2} dy={26} fontWeight={500} fill={msgColor === P.warn ? P.warn : P.muted}>
            {msg[1]}
          </tspan>
        )}
      </text>

      {showBtn && (
        <g
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            scene.setValue("krok", done ? 0 : krok + 1);
          }}
        >
          <rect x={W / 2 - 110} y={H - 46} width={220} height={38} rx={19} fill={P.accent} fillOpacity={0.14} stroke={P.accent} strokeWidth={2} />
          <text x={W / 2} y={H - 20} textAnchor="middle" fontSize={19} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            {btnLabel}
          </text>
        </g>
      )}
    </SvgStage>
  );
}
