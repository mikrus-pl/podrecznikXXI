/**
 * Waga szalkowa dla równań (SVG).
 *
 * Na szalkach stoją pudełka x (nieznana masa) i odważniki-jedynki (1 dag), ułożone w wieżyczki po 5.
 * Tryb „równanie”: uczeń wykonuje ruch przyciskiem pod wagą – ten sam na obu szalkach naraz (zdejmij b, podziel
 * na a równych części) albo, dla próby, tylko na lewej szalce: wtedy waga się przechyla, a zapis pokazuje „≠”.
 * Zapis równania pod wagą zmienia się razem z szalkami. „Zajrzyj do pudełek” pokazuje zawartość pudełek
 * (sprawdzenie L = P).
 * Tryb „wyrażenie”: woreczek/pudełko o nieznanej zawartości – wartość wyrażenia a·x + b dla x z suwaka;
 * po „zajrzyj” prawa szalka dostaje tyle jedynek, ile waży lewa, i waga staje w równowadze.
 *
 * Elementy (id → YAML `parts`): "lewa", "prawa", "belka", "pudelko", "odwaznik", "zapis", "ruchy".
 * Stan: tryb ("rownanie" | "wyrazenie"), rownanie ("x+7=15" | "2x+5=17" | "3x=24"), krok (ile ruchów wykonano
 * na obu szalkach, od 0), blad (bool – następny ruch wykonany tylko na lewej szalce), zajrzyj (bool),
 * x (tryb „wyrażenie”, 0–10), a, b (params trybu „wyrażenie”: a·x + b, domyślnie 2x + 5).
 * Ruchy z przycisków sceny są lokalne i wracają do ustawień kroku przy zmianie kroku lub równania.
 */
import { useEffect, useMemo, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;

const ROWNANIA: Record<string, { a: number; b: number; c: number }> = {
  "x+7=15": { a: 1, b: 7, c: 15 },
  "2x+5=17": { a: 2, b: 5, c: 17 },
  "3x=24": { a: 3, b: 0, c: 24 },
};

type Op = { kind: "minus" | "dziel"; v: number };

/** Lewa strona zapisu: 2x + 5, x, 3x. */
const lewa = (a: number, b: number) => `${a === 1 ? "x" : `${a}x`}${b ? ` + ${b}` : ""}`;

/** Stan szalek po kolejnych ruchach. */
function stan(a: number, b: number, c: number, ops: Op[], k: number) {
  let A = a;
  let B = b;
  let C = c;
  for (let i = 0; i < k; i++) {
    const o = ops[i]!;
    if (o.kind === "minus") {
      B -= o.v;
      C -= o.v;
    } else {
      A /= o.v;
      C /= o.v;
    }
  }
  return { A, B, C };
}

interface Item {
  key: string;
  kind: "box" | "unit";
  x: number;
  y: number;
  gone: boolean;
  group: number;
}

export default function WagaRownan() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "rownanie"));
  const klucz = String(useSceneValue("rownanie", "2x+5=17"));
  const krokIn = Math.max(0, Math.round(Number(useSceneValue("krok", 0)) || 0));
  const bladIn = !!useSceneValue("blad", false);
  const zajrzyj = !!useSceneValue("zajrzyj", false);
  const xVal = Math.max(0, Math.min(10, Math.round(Number(useSceneValue("x", 3)) || 0)));
  const pa = Math.max(1, Math.min(3, Math.round(Number(useSceneValue("a", 2)) || 2)));
  const pb = Math.max(0, Math.min(9, Math.round(Number(useSceneValue("b", 5)) || 0)));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 620;
  const sc = narrow ? 0.84 : 1;

  const wyr = tryb === "wyrazenie";
  const eq = ROWNANIA[klucz] ?? ROWNANIA["2x+5=17"]!;
  const a = wyr ? pa : eq.a;
  const b = wyr ? pb : eq.b;
  const c = wyr ? pa * xVal + pb : eq.c;
  const s = wyr ? xVal : (eq.c - eq.b) / eq.a; // ile naprawdę waży jedno pudełko
  const ops: Op[] = useMemo(() => {
    const o: Op[] = [];
    if (!wyr && b > 0) o.push({ kind: "minus", v: b });
    if (!wyr && a > 1) o.push({ kind: "dziel", v: a });
    return o;
  }, [wyr, a, b]);

  // ruchy ucznia (lokalnie) – wracają do ustawień kroku przy zmianie kroku / równania
  const [k, setK] = useState(Math.min(krokIn, ops.length));
  const [blad, setBlad] = useState(bladIn);
  const resetKey = `${tryb}|${klucz}|${krokIn}|${bladIn}|${scene.step}`;
  useEffect(() => {
    setK(Math.min(krokIn, ops.length));
    setBlad(bladIn && krokIn < ops.length);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const kk = Math.min(k, ops.length);
  const next = ops[kk] ?? null;
  const cur = stan(a, b, c, ops, kk);
  // co leży na szalkach (z próbą „tylko z lewej”)
  let LA = cur.A;
  let LB = cur.B;
  const RC = wyr ? (zajrzyj ? c : 0) : cur.C;
  if (blad && next) {
    if (next.kind === "minus") LB -= next.v;
    else LA /= next.v;
  }
  const masaL = LA * s + LB;
  const masaR = RC;

  /* ── geometria ── */
  const u = 16 * sc; // bok odważnika-jedynki
  const ug = 2.5 * sc;
  const bw = 34 * sc;
  const bh = 44 * sc;
  const PW = 196 * sc;
  const cx = W / 2;
  const HB = Math.min(252, W / 2 - PW / 2 - 10);
  const pivotY = 78;
  const SL = 150;
  const baseY = 290;

  const theta = Math.max(-11, Math.min(11, (masaR - masaL) * 1.6)) * (Math.PI / 180);
  const [th] = useTween([theta], 5, scene.motion > 0);
  const lx = cx - HB * Math.cos(th!);
  const ly = pivotY - HB * Math.sin(th!);
  const rx = cx + HB * Math.cos(th!);
  const ry = pivotY + HB * Math.sin(th!);
  const lpy = ly + SL;
  const rpy = ry + SL;

  /* ── rozmieszczenie na szalkach ── */
  const tower = (n: number, x0: number, out: { x: number; y: number }[]) => {
    for (let i = 0; i < n; i++) out.push({ x: x0 + Math.floor(i / 5) * (u + ug), y: -((i % 5) + 1) * (u + ug) });
    return Math.ceil(n / 5) * (u + ug) - (n ? ug : 0);
  };

  // grupowanie na „równe części” – gdy po lewej zostały same pudełka (np. 2x = 12)
  const grupy = !wyr && cur.A > 1 && cur.B === 0 && !blad;
  const showGroups = grupy || (!wyr && next?.kind === "dziel" && blad);
  const GG = 14 * sc;

  // lewa: pudełka, potem jedynki
  const leftItems: Item[] = [];
  {
    const presentBoxes = Math.round(LA);
    const presentUnits = Math.max(0, LB);
    const boxPos: { x: number; y: number }[] = [];
    let x = 0;
    for (let i = 0; i < presentBoxes; i++) {
      boxPos.push({ x, y: -bh });
      x += bw + (showGroups ? GG : 6 * sc);
    }
    if (presentBoxes) x += (showGroups ? -GG : -6 * sc) + (presentUnits ? 10 * sc : 0);
    const unitPos: { x: number; y: number }[] = [];
    const tw = tower(presentUnits, x, unitPos);
    const total = x + tw;
    const off = -total / 2;
    for (let i = 0; i < a; i++) {
      const p = boxPos[i];
      leftItems.push(p ? { key: `b${i}`, kind: "box", x: p.x + off, y: p.y, gone: false, group: i } : { key: `b${i}`, kind: "box", x: (boxPos[0]?.x ?? 0) + off + i * (bw + 6), y: -bh, gone: true, group: i });
    }
    for (let i = 0; i < b; i++) {
      const p = unitPos[i];
      leftItems.push(p ? { key: `u${i}`, kind: "unit", x: p.x + off, y: p.y, gone: false, group: 0 } : { key: `u${i}`, kind: "unit", x: off + total - u - Math.floor((b - 1 - i) / 5) * (u + ug), y: -(((b - 1 - i) % 5) + 1) * (u + ug), gone: true, group: 0 });
    }
  }
  // prawa: jedynki (w grupach, gdy dzielimy)
  const rightItems: Item[] = [];
  {
    const n = Math.max(0, Math.round(RC));
    const g = showGroups ? Math.round(cur.A) : 1;
    const per = g > 1 ? Math.round(n / g) : n;
    const pos: { x: number; y: number; group: number }[] = [];
    let x = 0;
    for (let gi = 0; gi < g; gi++) {
      const tmp: { x: number; y: number }[] = [];
      const tw = tower(gi === g - 1 ? n - per * (g - 1) : per, x, tmp);
      tmp.forEach((p) => pos.push({ ...p, group: gi }));
      x += tw + (gi < g - 1 ? GG : 0);
    }
    const off = -x / 2;
    const maxN = wyr ? Math.max(n, 0) : c;
    for (let i = 0; i < maxN; i++) {
      const p = pos[i];
      rightItems.push(p ? { key: `r${i}`, kind: "unit", x: p.x + off, y: p.y, gone: false, group: p.group } : { key: `r${i}`, kind: "unit", x: off + x - u - Math.floor((maxN - 1 - i) / 5) * (u + ug), y: -(((maxN - 1 - i) % 5) + 1) * (u + ug), gone: true, group: 0 });
    }
  }
  // granice grup (przerywane kreski między „równymi częściami”)
  const dividers = (items: Item[]) => {
    if (!showGroups) return [];
    const xs: number[] = [];
    const gN = Math.round(cur.A);
    for (let gi = 0; gi < gN - 1; gi++) {
      const r = Math.max(...items.filter((i) => !i.gone && i.group === gi).map((i) => i.x + (i.kind === "box" ? bw : u)));
      const l = Math.min(...items.filter((i) => !i.gone && i.group === gi + 1).map((i) => i.x));
      if (Number.isFinite(r) && Number.isFinite(l)) xs.push((r + l) / 2);
    }
    return xs;
  };

  const sel = scene.active ?? scene.focus;

  const drawItem = (it: Item, side: "l" | "r") => {
    const t = `translate(${it.x}px, ${it.y + (it.gone ? -70 : 0)}px)`;
    if (it.kind === "unit")
      return (
        <rect
          key={side + it.key}
          className="wr-mv"
          x={0}
          y={0}
          width={u}
          height={u}
          rx={3 * sc}
          fill={P.y}
          fillOpacity={0.85}
          stroke="#0b0a1c"
          strokeWidth={1}
          style={{ transform: t, opacity: it.gone ? 0 : 1 }}
        />
      );
    const showIn = zajrzyj && s >= 0 && s <= 10 && Number.isInteger(s);
    const mini = 6 * sc;
    return (
      <g key={side + it.key} className="wr-mv" style={{ transform: t, opacity: it.gone ? 0 : 1 }}>
        <rect x={0} y={0} width={bw} height={bh} rx={5 * sc} fill={P.x} fillOpacity={showIn ? 0.16 : 0.85} stroke={P.x} strokeWidth={2} />
        {showIn ? (
          Array.from({ length: s }, (_, i) => (
            <rect
              key={i}
              x={bw / 2 - mini - 1 + (i % 2) * (mini + 2)}
              y={bh - 4 * sc - (Math.floor(i / 2) + 1) * (mini + 2)}
              width={mini}
              height={mini}
              rx={1.5}
              fill={P.y}
            />
          ))
        ) : (
          <text x={bw / 2} y={bh / 2 + 8 * sc} textAnchor="middle" fontSize={24 * sc} fontWeight={700} fontStyle="italic" fill="#0b0a1c" fontFamily={FONT}>
            x
          </text>
        )}
      </g>
    );
  };

  const pan = (px: number, py: number, items: Item[], side: "l" | "r", topX: number, topY: number) => (
    <>
      {/* linki */}
      <path d={`M${topX},${topY} L${px - PW / 2 + 8},${py} M${topX},${topY} L${px + PW / 2 - 8},${py}`} stroke={P.faint} strokeWidth={1.6} fill="none" />
      <g style={{ transform: `translate(${px}px, ${py}px)` }}>
        {items.map((it) => drawItem(it, side))}
        {dividers(items).map((dx, i) => (
          <line key={`d${i}`} x1={dx} x2={dx} y1={-bh - 18 * sc} y2={4} stroke={P.accent} strokeWidth={2} strokeDasharray="5 5" />
        ))}
        <path d={`M${-PW / 2},0 L${PW / 2},0 L${PW / 2 - 16},14 L${-PW / 2 + 16},14 Z`} fill="rgba(242,241,248,0.14)" stroke={P.line} strokeWidth={2} strokeLinejoin="round" />
      </g>
    </>
  );

  /* ── zapis ── */
  let prev = "";
  let main = "";
  let mainColor: string = P.text;
  let note = "";
  if (wyr) {
    const expr = lewa(a, b);
    if (zajrzyj) {
      prev = `${expr} dla x = ${xVal}`;
      main = `${a === 1 ? `${xVal}` : `${a} · ${xVal}`}${b ? ` + ${b}` : ""} = ${a * xVal + b}`;
      mainColor = P.accent;
      note = "prawa szalka: tyle jedynek, ile waży lewa";
    } else {
      prev = "w pudełku: nie wiadomo ile jedynek";
      main = `${expr} = ?`;
      note = "zajrzyj do pudełek, żeby obliczyć wartość";
    }
  } else if (zajrzyj && kk === 0 && !blad) {
    prev = `sprawdzenie dla x = ${s}`;
    main = `L = ${a === 1 ? s : `${a} · ${s}`}${b ? ` + ${b}` : ""} = ${a * s + b} = P`;
    mainColor = P.accent;
    note = "lewa strona równa prawej – rozwiązanie dobre";
  } else {
    const st = kk > 0 ? stan(a, b, c, ops, kk - 1) : null;
    const op = kk > 0 ? ops[kk - 1]! : null;
    if (st && op) prev = `${lewa(st.A, st.B)} = ${st.C}   | ${op.kind === "minus" ? `− ${op.v}` : `: ${op.v}`}`;
    if (blad && next) {
      main = `${lewa(LA, Math.max(0, LB))} ≠ ${cur.C}`;
      mainColor = P.warn;
      prev = `${lewa(cur.A, cur.B)} = ${cur.C}   | ${next.kind === "minus" ? `− ${next.v}` : `: ${next.v}`} tylko z lewej`;
      note = "zmiana tylko po jednej stronie – waga się przechyla";
    } else {
      main = `${lewa(cur.A, cur.B)} = ${cur.C}`;
      if (!next) {
        mainColor = P.accent;
        note = `jedno pudełko waży ${cur.C} dag`;
      } else note = next.kind === "minus" ? `zdejmij ${next.v} z obu szalek naraz` : `podziel obie szalki na ${next.v} równe części`;
    }
  }

  /* ── przyciski ── */
  const buttons: { key: string; label: string; on: () => void; tone: "accent" | "warn" | "muted" }[] = [];
  if (!wyr) {
    if (blad) buttons.push({ key: "cofnij", label: "↶ cofnij", on: () => setBlad(false), tone: "muted" });
    else if (next) {
      const lbl = next.kind === "minus" ? `− ${next.v}` : `: ${next.v}`;
      buttons.push({ key: "obie", label: `${lbl} z obu stron`, on: () => setK(kk + 1), tone: "accent" });
      buttons.push({ key: "lewa", label: `${lbl} tylko z lewej`, on: () => setBlad(true), tone: "warn" });
    }
    if (kk > 0 || blad)
      buttons.push({
        key: "reset",
        label: "↺ od nowa",
        on: () => {
          setK(0);
          setBlad(false);
        },
        tone: "muted",
      });
  }
  const bfs = narrow ? 17 : 16;
  const bws = buttons.map((bt) => bt.label.length * bfs * 0.56 + 24);
  const gapB = 10;
  const totalB = bws.reduce((p, q) => p + q, 0) + gapB * Math.max(0, buttons.length - 1);
  let bx = (W - totalB) / 2;
  const by = 376;

  const L0 = leftItems.find((i) => i.kind === "box" && !i.gone);
  const U0 = [...leftItems, ...rightItems].find((i) => i.kind === "unit" && !i.gone);
  const U0side = U0 && leftItems.includes(U0) ? "l" : "r";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Waga szalkowa: ${main}`}>
      <style>{`
        .wr-mv { transition: transform .6s cubic-bezier(.3,.7,.2,1), opacity .5s; }
        .wr-btn { cursor: pointer; }
        .wr-btn:hover rect { fill-opacity: .28; }
        @media (prefers-reduced-motion: reduce) { .wr-mv { transition: none; } }
      `}</style>

      {/* statyw */}
      <path d={`M${cx},${pivotY} L${cx},${baseY}`} stroke={P.line} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${cx - 54},${baseY + 6} Q${cx},${baseY - 14} ${cx + 54},${baseY + 6} Z`} fill="rgba(242,241,248,0.16)" stroke={P.line} strokeWidth={2} />

      {pan(lx, lpy, leftItems, "l", lx, ly)}
      {pan(rx, rpy, rightItems, "r", rx, ry)}

      {/* belka i wskazówka */}
      <SvgPart id="belka" anchor={[cx + 40, pivotY - 34]}>
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={P.text} strokeWidth={7} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="transparent" strokeWidth={24} />
        <path d={`M${cx - 30},${pivotY + 52} A 60 60 0 0 1 ${cx + 30},${pivotY + 52}`} fill="none" stroke={P.faint} strokeWidth={2} />
        <line x1={cx} y1={pivotY + 44} x2={cx} y2={pivotY + 56} stroke={P.muted} strokeWidth={2} />
        <line
          x1={cx}
          y1={pivotY}
          x2={cx - 56 * Math.sin(th!)}
          y2={pivotY + 56 * Math.cos(th!)}
          stroke={Math.abs(theta) < 1e-6 ? P.accent : P.warn}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <circle cx={cx} cy={pivotY} r={8} fill="#0b0a1c" stroke={P.text} strokeWidth={3} />
      </SvgPart>

      {/* niewidoczne obszary szalek do odkrywania */}
      <SvgPart id="lewa" anchor={[lx - PW / 2 + 14, lpy + 40]}>
        <rect x={lx - PW / 2} y={lpy - 110 * sc} width={PW} height={110 * sc + 16} fill="transparent" stroke={sel === "lewa" ? P.accent : "none"} strokeWidth={2} strokeDasharray="6 6" rx={10} />
      </SvgPart>
      <SvgPart id="prawa" anchor={[rx + PW / 2 - 14, rpy + 40]}>
        <rect x={rx - PW / 2} y={rpy - 110 * sc} width={PW} height={110 * sc + 16} fill="transparent" stroke={sel === "prawa" ? P.accent : "none"} strokeWidth={2} strokeDasharray="6 6" rx={10} />
      </SvgPart>
      {L0 && (
        <SvgPart id="pudelko" anchor={[lx + L0.x + bw / 2, lpy + L0.y - 22]}>
          <rect x={lx + L0.x - 4} y={lpy + L0.y - 4} width={bw + 8} height={bh + 8} rx={8} fill="transparent" stroke={sel === "pudelko" ? P.accent : "none"} strokeWidth={2.5} />
        </SvgPart>
      )}
      {U0 && (
        <SvgPart id="odwaznik" anchor={[(U0side === "l" ? lx : rx) + U0.x + u / 2, (U0side === "l" ? lpy : rpy) + 34]}>
          <rect
            x={(U0side === "l" ? lx : rx) + U0.x - 3}
            y={(U0side === "l" ? lpy : rpy) + U0.y - 3}
            width={u + 6}
            height={u + 6}
            rx={5}
            fill="transparent"
            stroke={sel === "odwaznik" ? P.accent : "none"}
            strokeWidth={2.5}
          />
        </SvgPart>
      )}

      {/* zapis pod wagą */}
      <SvgPart id="zapis" anchor={[W / 2 + Math.min(W / 2 - 26, 190), 344]}>
        <rect x={W / 2 - 170} y={306} width={340} height={70} fill="transparent" />
        {prev && (
          <text x={W / 2} y={320} textAnchor="middle" fontSize={narrow ? 17 : 16} fill={P.muted} fontFamily={FONT}>
            {prev}
          </text>
        )}
        <text x={W / 2} y={354} textAnchor="middle" fontSize={narrow ? 29 : 30} fontWeight={700} fill={mainColor} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {main}
        </text>
        {(wyr || buttons.length === 0) && note && (
          <text x={W / 2} y={392} textAnchor="middle" fontSize={narrow ? 16 : 16} fill={P.muted} fontFamily={FONT}>
            {note}
          </text>
        )}
      </SvgPart>

      {buttons.length > 0 && (
        <SvgPart id="ruchy" anchor={[Math.min(W - 24, bx + totalB + 22), by + 20]}>
          {buttons.map((bt, i) => {
            const w = bws[i]!;
            const x = bx;
            bx += w + gapB;
            const col = bt.tone === "accent" ? P.accent : bt.tone === "warn" ? P.warn : P.muted;
            return (
              <g
                key={bt.key}
                className="wr-btn"
                role="button"
                aria-label={bt.label}
                onClick={(e) => {
                  e.stopPropagation();
                  bt.on();
                }}
              >
                <rect x={x} y={by} width={w} height={40} rx={20} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={1.6} />
                <text x={x + w / 2} y={by + 26} textAnchor="middle" fontSize={bfs} fontWeight={600} fill={col} fontFamily={FONT}>
                  {bt.label}
                </text>
              </g>
            );
          })}
          {note && (
            <text x={W / 2} y={by + 56} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={P.muted} fontFamily={FONT}>
              {note}
            </text>
          )}
        </SvgPart>
      )}
    </SvgStage>
  );
}
