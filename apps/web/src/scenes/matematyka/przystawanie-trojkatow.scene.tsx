/**
 * Cechy przystawania trójkątów (SVG): składanie trójkąta z trzech danych i dowód z lekcji krok po kroku.
 *
 * `cecha`:
 * - "bbb" – trzy boki: odkładamy bok, cyrklem kreślimy dwa łuki, łuki przecinają się w trzecim wierzchołku,
 * - "bkb" – dwa boki i kąt między nimi: bok, ramię kąta, na ramieniu odmierzamy drugi bok,
 * - "kbk" – bok i dwa kąty przy nim: bok, ramię pierwszego kąta, ramię drugiego kąta – przecinają się w wierzchołku,
 * - "kkk" – same kąty (pułapka): długość boku trzeba wybrać samemu (suwak `bok`), więc wychodzi trójkąt podobny,
 *   ale innej wielkości – obok wzorca widać, że nie jest przystający,
 * - "dowod" – trójkąt równoramienny ABC z dwusieczną CD: trzy równości (bok, kąt, bok), cecha BKB, złożenie
 *   wzdłuż CD i wniosek |AD| = |BD| (kolejne kroki: `krok` 0–6).
 * Wzorzec ABC jest niebieski, budowany trójkąt DEF – w kolorze akcentu. Zbudowany trójkąt można obrócić (`obrot`),
 * odbić (`odbij`) i nałożyć na wzorzec (`naloz`) – zawsze pokrywa się dokładnie.
 *
 * Elementy (id → YAML `parts`): "wzorzec", "zbudowany", "konstrukcja", "rachunek" (składanie);
 * "trojkat-lewy", "trojkat-prawy", "ramiona", "katy", "wspolny-bok", "podstawa" (dowód).
 * Stan / params: cecha, etap (0–3), obrot (stopnie), odbij, naloz, bok, bokmax (kkk), a, b, c (boki BC, AC, AB),
 * alfa, beta (kąty przy A i B, stopnie), jedn ("cm"), krok (0–6, dowód), kat (kąt przy C w dowodzie, stopnie).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

type V = [number, number];
type Cecha = "bbb" | "bkb" | "kbk" | "kkk";
const H = 440;
const BOTTOM = 74;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const mul = (a: V, k: number): V => [a[0] * k, a[1] * k];
const len = (a: V) => Math.hypot(a[0], a[1]);
const norm = (a: V): V => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l];
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clampInt = (v: unknown, lo: number, hi: number, d: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d;
};
const numOr = (v: unknown, d: number) => {
  const n = Number(v);
  return v === null || v === undefined || !Number.isFinite(n) ? d : n;
};
const path = (ps: V[], close = true) => ps.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + (close ? " Z" : "");

/** Domyślne dane (inne niż w ćwiczeniach lekcji). */
const DANE: Record<Cecha, { a: number; b: number; c: number; alfa: number; beta: number }> = {
  bbb: { a: 4, b: 5, c: 6, alfa: 0, beta: 0 },
  bkb: { a: 0, b: 5, c: 6, alfa: 70, beta: 0 },
  kbk: { a: 0, b: 0, c: 6, alfa: 45, beta: 60 },
  kkk: { a: 0, b: 0, c: 3, alfa: 60, beta: 60 },
};

/* ───────────── podpisy na rysunku (współrzędne w pikselach) ───────────── */

function SideLabel({ p, q, o, text, color, size }: { p: V; q: V; o: V; text: string; color: string; size: number }) {
  const m = mul(add(p, q), 0.5);
  const n = norm(sub(m, o));
  const pos = add(m, mul(n, 16));
  return (
    <text x={pos[0]} y={pos[1] + 5} textAnchor="middle" fontSize={size} fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none" stroke="#0b0a1c" strokeWidth={4} paintOrder="stroke">
      {text}
    </text>
  );
}

function AngleMark({ v, p, q, text, color, size, outside, r = 22, bold }: { v: V; p: V; q: V; text?: string; color: string; size: number; outside?: boolean; r?: number; bold?: boolean }) {
  const d1 = norm(sub(p, v));
  const d2 = norm(sub(q, v));
  const s = add(v, mul(d1, r));
  const e = add(v, mul(d2, r));
  const sweep = d1[0] * d2[1] - d1[1] * d2[0] > 0 ? 1 : 0;
  const bis = norm(add(d1, d2));
  const pos = outside ? add(v, mul(bis, -17)) : add(v, mul(bis, r + 16));
  return (
    <g pointerEvents="none">
      <path d={`M${s[0].toFixed(1)},${s[1].toFixed(1)} A${r},${r} 0 0 ${sweep} ${e[0].toFixed(1)},${e[1].toFixed(1)}`} fill="none" stroke={color} strokeWidth={bold ? 4 : 2.5} />
      {text && (
        <text x={pos[0]} y={pos[1] + 5} textAnchor="middle" fontSize={size} fontWeight={700} fill={color} fontFamily={FONT} stroke="#0b0a1c" strokeWidth={4} paintOrder="stroke">
          {text}
        </text>
      )}
    </g>
  );
}

function VertexLabel({ v, o, text, color, size }: { v: V; o: V; text: string; color: string; size: number }) {
  const pos = add(v, mul(norm(sub(v, o)), 17));
  return (
    <text x={pos[0]} y={pos[1] + 6} textAnchor="middle" fontSize={size + 2} fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none">
      {text}
    </text>
  );
}

function Opis({ W, narrow, line1, line2, color }: { W: number; narrow: boolean; line1: string; line2: string; color: string }) {
  return (
    <SvgPart id="rachunek" anchor={[narrow ? 26 : W / 2 - 240, H - 42]}>
      <rect x={10} y={H - 66} width={W - 20} height={60} fill="transparent" />
      <g pointerEvents="none">
        <text x={W / 2} y={H - 38} textAnchor="middle" fontSize={narrow ? 19 : 24} fontWeight={700} fill={color} fontFamily={FONT}>
          {line1}
        </text>
        <text x={W / 2} y={H - 13} textAnchor="middle" fontSize={narrow ? 15.5 : 16} fill={P.muted} fontFamily={FONT}>
          {line2}
        </text>
      </g>
    </SvgPart>
  );
}

/* ───────────────────────── składanie trójkąta ───────────────────────── */

function Skladanie({ cecha }: { cecha: Cecha }) {
  const scene = useScene();
  const D0 = DANE[cecha];
  const etap = clampInt(useSceneValue<unknown>("etap", 3), 0, 3, 3);
  const obrot = numOr(useSceneValue<unknown>("obrot", 0), 0);
  const odbij = !!useSceneValue("odbij", false);
  const nalozIn = !!useSceneValue("naloz", false);
  const jedn = String(useSceneValue("jedn", "cm"));
  const pa = numOr(useSceneValue<unknown>("a", null), D0.a) || D0.a;
  const pb = numOr(useSceneValue<unknown>("b", null), D0.b) || D0.b;
  const c = numOr(useSceneValue<unknown>("c", null), D0.c) || D0.c;
  const palfa = numOr(useSceneValue<unknown>("alfa", null), D0.alfa) || D0.alfa;
  const pbeta = numOr(useSceneValue<unknown>("beta", null), D0.beta) || D0.beta;
  const bok = Math.max(1, numOr(useSceneValue<unknown>("bok", 6), 6));
  const bokmax = Math.max(bok, numOr(useSceneValue<unknown>("bokmax", 10), 10));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;
  const kkk = cecha === "kkk";
  const naloz = nalozIn && !kkk && etap === 3;
  const t = useTween([naloz ? 1 : 0], 5, scene.motion > 0)[0]!;

  /* ── wzorzec ABC (cm, oś y w górę) ── */
  let alfa: number;
  let b: number;
  if (cecha === "bbb") {
    b = pb;
    alfa = Math.acos(Math.max(-1, Math.min(1, (pb * pb + c * c - pa * pa) / (2 * pb * c))));
  } else if (cecha === "bkb") {
    b = pb;
    alfa = rad(palfa);
  } else {
    alfa = rad(palfa);
    const gammaR = Math.PI - alfa - rad(pbeta);
    b = (c * Math.sin(rad(pbeta))) / Math.sin(gammaR);
  }
  const A: V = [0, 0];
  const B: V = [c, 0];
  const C: V = [b * Math.cos(alfa), b * Math.sin(alfa)];
  const a = len(sub(B, C));
  const beta = Math.acos(Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c))));
  const gamma = Math.PI - alfa - beta;
  const G: V = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const R = Math.max(len(sub(A, G)), len(sub(B, G)), len(sub(C, G)));
  const minx = Math.min(0, C[0]);
  const maxx = Math.max(c, C[0]);
  const refW = maxx - minx;
  const refH = C[1];
  const k = kkk ? bok / c : 1; // skala budowanego trójkąta (tylko KKK)
  const Hs = H - BOTTOM;

  /* ── układ: wzorzec i miejsce budowy ── */
  let u: number;
  let refBL: V; // lewy dolny róg obwiedni wzorca (px)
  let conC: V; // środek ciężkości budowanego (px) albo lewy dolny róg obwiedni (KKK)
  if (kkk) {
    const conW = (bokmax / c) * refW;
    const conH = (bokmax / c) * refH;
    u = Math.min((W - (narrow ? 140 : 180)) / (refW + conW), (Hs - 90) / conH, 46);
    const gap = narrow ? 44 : 80;
    const x0 = (W - (refW * u + gap + conW * u)) / 2;
    const yb = Math.min(Hs - 34, (Hs + conH * u) / 2 + 6);
    refBL = [x0, yb];
    conC = [x0 + refW * u + gap + (conW * u - k * refW * u) / 2, yb];
  } else if (!narrow) {
    u = Math.min((W - 150) / (refW + 2 * R), (Hs - 70) / (2 * R), (Hs - 90) / refH, 46);
    const total = refW * u + 70 + 2 * R * u;
    const x0 = (W - total) / 2;
    refBL = [x0, Hs / 2 + 8 + (refH * u) / 2];
    conC = [x0 + refW * u + 70 + R * u, Hs / 2 + 8];
  } else {
    u = Math.min((W - 90) / Math.max(refW, 2 * R), (Hs - 86) / (refH + 2 * R), 46);
    const top = 28;
    refBL = [(W - refW * u) / 2, top + refH * u];
    conC = [W / 2, top + refH * u + 44 + R * u];
  }
  const mapRef = (p: V): V => [refBL[0] + (p[0] - minx) * u, refBL[1] - p[1] * u];
  const Gref = mapRef(G);
  const phi = rad(obrot) * (1 - t);
  const mir = lerp(odbij ? -1 : 1, 1, t);
  const cen: V = [lerp(conC[0], Gref[0], t), lerp(conC[1], Gref[1], t)];
  /** punkt budowanego trójkąta (cm, we własnym układzie: D = (0,0), E na osi x) → piksele */
  const mapCon = (p: V): V => {
    if (kkk) return [conC[0] + (p[0] - k * minx) * u, conC[1] - p[1] * u];
    const q = sub(p, G);
    const x = mir * q[0];
    const xr = x * Math.cos(phi) - q[1] * Math.sin(phi);
    const yr = x * Math.sin(phi) + q[1] * Math.cos(phi);
    return [cen[0] + xr * u, cen[1] - yr * u];
  };

  const rA = mapRef(A);
  const rB = mapRef(B);
  const rC = mapRef(C);
  const Dm: V = [0, 0];
  const Em: V = [k * c, 0];
  const Fm: V = mul(C, k);
  const cD = mapCon(Dm);
  const cE = mapCon(Em);
  const cF = mapCon(Fm);
  const fs = narrow ? 15.5 : 15;
  const cm = (v: number) => `${liczba(v, 1)} ${jedn}`;
  const st = (r: number) => `${liczba(deg(r), 0)}°`;
  const inr = (2 * ((c * C[1]) / 2)) / (a + b + c); // promień okręgu wpisanego (cm)
  const compactRef = inr * u < 30;
  const compactCon = inr * k * u < 30;

  const given = {
    sideC: !kkk,
    sideB: cecha === "bbb" || cecha === "bkb",
    sideA: cecha === "bbb",
    angA: cecha !== "bbb",
    angB: cecha === "kbk" || kkk,
    angC: kkk,
  };

  /* ── linie pomocnicze budowy ── */
  const arc = (cen0: V, r: number, mid: number, spread = 0.42): V[] => {
    const out: V[] = [];
    for (let i = 0; i <= 16; i++) {
      const an = mid - spread + (2 * spread * i) / 16;
      out.push(mapCon([cen0[0] + r * Math.cos(an), cen0[1] + r * Math.sin(an)]));
    }
    return out;
  };
  const rayLen = Math.max(k * b, k * a) + 12 / u;
  const rayD = mapCon([rayLen * Math.cos(alfa), rayLen * Math.sin(alfa)]);
  const rayE = mapCon([k * c - rayLen * Math.cos(beta), rayLen * Math.sin(beta)]);
  const helper = t < 0.5;
  const konstrukcja: ReactNode[] = [];
  if (etap >= 2 && helper) {
    if (cecha === "bbb") {
      konstrukcja.push(
        <path key="l1" d={path(arc(Dm, b, alfa), false)} fill="none" stroke={P.y} strokeWidth={2.5} strokeDasharray="6 5" />,
        <path key="l2" d={path(arc(Em, a, Math.PI - beta), false)} fill="none" stroke={P.y} strokeWidth={2.5} strokeDasharray="6 5" />,
      );
    } else {
      konstrukcja.push(<line key="r1" x1={cD[0]} y1={cD[1]} x2={rayD[0]} y2={rayD[1]} stroke={P.y} strokeWidth={2.5} strokeDasharray="6 5" />);
      if (etap >= 3 && cecha !== "bkb") konstrukcja.push(<line key="r2" x1={cE[0]} y1={cE[1]} x2={rayE[0]} y2={rayE[1]} stroke={P.y} strokeWidth={2.5} strokeDasharray="6 5" />);
    }
  }

  /* ── teksty ── */
  const nazwa = cecha.toUpperCase();
  let line1 = "";
  let line2 = "";
  let c1: string = P.accent;
  if (etap === 0) {
    line1 = kkk ? "KKK: znamy tylko trzy kąty" : cecha === "bbb" ? "BBB: znamy trzy boki" : cecha === "bkb" ? "BKB: dwa boki i kąt między nimi" : "KBK: bok i dwa kąty przy nim";
    line2 = kkk
      ? `${st(alfa)}, ${st(beta)}, ${st(gamma)} – i żadnego boku`
      : cecha === "bbb"
        ? `${cm(c)}, ${cm(b)}, ${cm(a)}`
        : cecha === "bkb"
          ? `${cm(c)}, ${st(alfa)}, ${cm(b)}`
          : `${st(alfa)}, ${cm(c)}, ${st(beta)}`;
    c1 = P.text;
  } else if (etap === 1) {
    line1 = kkk ? `bok trzeba wybrać: ${cm(bok)}` : `odkładamy bok ${cm(c)}`;
    line2 = kkk ? "kąty nie mówią, jak długi ma być" : "to odcinek DE";
    if (kkk) c1 = P.warn;
  } else if (etap === 2) {
    if (cecha === "bbb") {
      line1 = `cyrkiel: łuki ${cm(b)} i ${cm(a)}`;
      line2 = "z punktu D i z punktu E";
    } else {
      line1 = `kąt ${st(alfa)} przy wierzchołku D`;
      line2 = "rysujemy ramię kąta";
    }
  } else if (kkk) {
    line1 = `kąty te same, boki ${cm(bok)} i ${cm(c)}`;
    line2 = Math.abs(bok - c) < 1e-6 ? "tym razem taki sam – ale to przypadek" : "ten sam kształt, ale inna wielkość";
    c1 = Math.abs(bok - c) < 1e-6 ? P.text : P.warn;
  } else if (t > 0.98) {
    line1 = "pokrywa się dokładnie";
    line2 = `△ABC ≅ △DEF – cecha ${nazwa}`;
  } else if (cecha === "bbb") {
    line1 = "łuki przecinają się w punkcie F";
    line2 = "trzeci wierzchołek nie ma innego miejsca";
  } else if (cecha === "bkb") {
    line1 = `na ramieniu odmierzamy ${cm(b)}`;
    line2 = "trzeci bok EF zamyka się sam";
  } else {
    line1 = `kąt ${st(beta)} przy wierzchołku E`;
    line2 = "ramiona przecinają się w jednym punkcie F";
  }

  const refCol = P.x;
  const conCol = P.accent;
  const done = etap >= 3;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`}>
      <SvgPart id="wzorzec" anchor={[rA[0] - 6, rA[1] - refH * u - 14]}>
        <path d={path([rA, rB, rC])} fill={refCol} fillOpacity={0.1} stroke={refCol} strokeWidth={3} strokeLinejoin="round" />
        {given.angA && <AngleMark v={rA} p={rB} q={rC} text={st(alfa)} color={refCol} size={fs} outside={compactRef} />}
        {given.angB && <AngleMark v={rB} p={rA} q={rC} text={st(beta)} color={refCol} size={fs} outside={compactRef} />}
        {given.angC && <AngleMark v={rC} p={rA} q={rB} text={st(gamma)} color={refCol} size={fs} outside={compactRef} />}
        {(given.sideC || kkk) && <SideLabel p={rA} q={rB} o={rC} text={cm(c)} color={kkk ? P.muted : refCol} size={fs} />}
        {given.sideB && <SideLabel p={rA} q={rC} o={rB} text={cm(b)} color={refCol} size={fs} />}
        {given.sideA && <SideLabel p={rB} q={rC} o={rA} text={cm(a)} color={refCol} size={fs} />}
        {!compactRef && (
          <>
            <VertexLabel v={rA} o={Gref} text="A" color={refCol} size={fs} />
            <VertexLabel v={rB} o={Gref} text="B" color={refCol} size={fs} />
            <VertexLabel v={rC} o={Gref} text="C" color={refCol} size={fs} />
          </>
        )}
      </SvgPart>

      {konstrukcja.length > 0 && (
        <SvgPart id="konstrukcja" anchor={[(cD[0] + cF[0]) / 2, (cD[1] + cF[1]) / 2]}>
          {konstrukcja}
        </SvgPart>
      )}

      {etap >= 1 && (
        <SvgPart id="zbudowany" anchor={[(cD[0] + cE[0] + cF[0]) / 3, (cD[1] + cE[1] + cF[1]) / 3]}>
          {done ? (
            <path d={path([cD, cE, cF])} fill={conCol} fillOpacity={0.14} stroke={conCol} strokeWidth={3} strokeLinejoin="round" />
          ) : (
            <line x1={cD[0]} y1={cD[1]} x2={cE[0]} y2={cE[1]} stroke={conCol} strokeWidth={3} strokeLinecap="round" />
          )}
          {t < 0.6 && (
            <g opacity={1 - t / 0.6}>
              <SideLabel p={cD} q={cE} o={cF} text={cm(k * c)} color={conCol} size={fs} />
              {given.angA && etap >= 2 && <AngleMark v={cD} p={cE} q={done ? cF : rayD} text={st(alfa)} color={conCol} size={fs} outside={compactCon} />}
              {given.angB && done && <AngleMark v={cE} p={cD} q={cF} text={st(beta)} color={conCol} size={fs} outside={compactCon} />}
              {given.angC && done && <AngleMark v={cF} p={cD} q={cE} text={st(gamma)} color={conCol} size={fs} outside={compactCon} />}
              {given.sideB && done && <SideLabel p={cD} q={cF} o={cE} text={cm(b)} color={conCol} size={fs} />}
              {given.sideA && done && <SideLabel p={cE} q={cF} o={cD} text={cm(a)} color={conCol} size={fs} />}
              {!compactCon && (
                <>
                  <VertexLabel v={cD} o={done ? mul(add(add(cD, cE), cF), 1 / 3) : cE} text="D" color={conCol} size={fs} />
                  <VertexLabel v={cE} o={done ? mul(add(add(cD, cE), cF), 1 / 3) : cD} text="E" color={conCol} size={fs} />
                  {done && <VertexLabel v={cF} o={mul(add(add(cD, cE), cF), 1 / 3)} text="F" color={conCol} size={fs} />}
                </>
              )}
            </g>
          )}
          {[cD, cE, ...(done ? [cF] : [])].map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r={4.5} fill={conCol} pointerEvents="none" />
          ))}
        </SvgPart>
      )}

      {!narrow && !kkk && t < 0.05 && etap === 0 && (
        <text x={conC[0]} y={conC[1] + 5} textAnchor="middle" fontSize={15} fill={P.dim} fontFamily={FONT} pointerEvents="none">
          tu powstanie trójkąt DEF
        </text>
      )}

      <Opis W={W} narrow={narrow} line1={line1} line2={line2} color={c1} />
    </SvgStage>
  );
}

/* ───────────────────────── dowód: dwusieczna w trójkącie równoramiennym ───────────────────────── */

function Dowod() {
  const scene = useScene();
  const krok = clampInt(useSceneValue<unknown>("krok", 0), 0, 6, 0);
  const kat = Math.max(30, Math.min(130, numOr(useSceneValue<unknown>("kat", 50), 50)));
  const jedn = String(useSceneValue("jedn", "cm"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;
  const fold = useTween([krok === 5 ? 1 : 0], 3, scene.motion > 0)[0]!;
  const Hs = H - BOTTOM;
  const RAMIE = 5;
  const half = rad(kat / 2);
  const bw = RAMIE * Math.sin(half);
  const bh = RAMIE * Math.cos(half);
  const u = Math.min((W - 130) / (2 * bw), (Hs - 84) / bh, 64);
  const ox = W / 2;
  const oy = (Hs + bh * u) / 2 + 4;
  const m = (p: V): V => [ox + p[0] * u, oy - p[1] * u];
  const A = m([-bw, 0]);
  const B = m([bw, 0]);
  const C = m([0, bh]);
  const D = m([0, 0]);
  const fs = narrow ? 15.5 : 15;
  const lewy = P.x;
  const prawy = P.y;

  /** dwie kreseczki równości w połowie odcinka */
  const tick = (p: V, q: V, n: number, color: string, key: string) => {
    const mid = mul(add(p, q), 0.5);
    const d = norm(sub(q, p));
    const nrm: V = [-d[1], d[0]];
    return Array.from({ length: n }, (_, i) => {
      const c0 = add(mid, mul(d, (i - (n - 1) / 2) * 6));
      const s = add(c0, mul(nrm, 8));
      const e = add(c0, mul(nrm, -8));
      return <line key={`${key}${i}`} x1={s[0]} y1={s[1]} x2={e[0]} y2={e[1]} stroke={color} strokeWidth={2.5} pointerEvents="none" />;
    });
  };

  const TEKST: [string, string][] = [
    ["Czy D jest środkiem podstawy AB?", "CD to dwusieczna kąta przy wierzchołku C"],
    ["Porównujemy △ACD i △BCD", "dwusieczna dzieli trójkąt na dwie części"],
    ["1. |AC| = |BC|", "bok – ramiona trójkąta równoramiennego"],
    [`2. ∢ACD = ∢BCD = ${liczba(kat / 2, 1)}°`, "kąt – bo CD jest dwusieczną"],
    ["3. |CD| = |CD|", "bok – wspólny dla obu trójkątów"],
    ["Cecha BKB: △ACD ≅ △BCD", "po złożeniu wzdłuż CD jeden przykrywa drugi"],
    [`|AD| = |BD| = ${liczba(bw, 1)} ${jedn}`, "D jest środkiem podstawy AB"],
  ];
  const [line1, line2] = TEKST[krok]!;
  // odbicie △ACD względem CD (składanie kartki): x → x·(1 − 2·fold)
  const Af = m([-bw * (1 - 2 * fold), 0]);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`}>
      <SvgPart id="trojkat-lewy" anchor={[(A[0] + C[0] + D[0]) / 3, (A[1] + C[1] + D[1]) / 3]}>
        <path d={path([A, D, C])} fill={lewy} fillOpacity={krok >= 1 ? 0.2 : 0.06} stroke="none" />
      </SvgPart>
      <SvgPart id="trojkat-prawy" anchor={[(B[0] + C[0] + D[0]) / 3, (B[1] + C[1] + D[1]) / 3]}>
        <path d={path([B, D, C])} fill={prawy} fillOpacity={krok >= 1 ? 0.2 : 0.06} stroke="none" />
      </SvgPart>

      <SvgPart id="podstawa" anchor={[D[0], D[1] + 44]}>
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={krok === 6 ? P.accent : P.line} strokeWidth={krok === 6 ? 5 : 3} strokeLinecap="round" />
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="transparent" strokeWidth={18} />
        {krok >= 6 && tick(A, D, 2, P.accent, "ad")}
        {krok >= 6 && tick(D, B, 2, P.accent, "db")}
      </SvgPart>

      <SvgPart id="ramiona" anchor={[(A[0] + C[0]) / 2 - 26, (A[1] + C[1]) / 2 - 10]}>
        <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={krok === 2 ? P.accent : P.line} strokeWidth={krok === 2 ? 5 : 3} strokeLinecap="round" />
        <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={krok === 2 ? P.accent : P.line} strokeWidth={krok === 2 ? 5 : 3} strokeLinecap="round" />
        <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke="transparent" strokeWidth={18} />
        <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke="transparent" strokeWidth={18} />
        {tick(A, C, 1, krok === 2 ? P.accent : P.text, "ac")}
        {tick(B, C, 1, krok === 2 ? P.accent : P.text, "bc")}
      </SvgPart>

      <SvgPart id="wspolny-bok" anchor={[D[0] + 26, (C[1] + D[1]) / 2 + 30]}>
        <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke={krok === 4 ? P.accent : P.line} strokeWidth={krok === 4 ? 5 : 2.5} strokeDasharray={krok >= 4 ? undefined : "7 6"} strokeLinecap="round" />
        <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke="transparent" strokeWidth={18} />
      </SvgPart>

      <SvgPart id="katy" anchor={[C[0] + 34, C[1] + 20]}>
        <circle cx={C[0]} cy={C[1] + 20} r={24} fill="transparent" />
        <AngleMark v={C} p={A} q={D} color={krok === 3 ? P.accent : lewy} size={fs} r={34} bold={krok === 3} />
        <AngleMark v={C} p={B} q={D} color={krok === 3 ? P.accent : prawy} size={fs} r={40} bold={krok === 3} />
      </SvgPart>

      {/* złożenie wzdłuż CD */}
      {krok === 5 && (
        <path d={path([Af, D, C])} fill={lewy} fillOpacity={0.3} stroke={lewy} strokeWidth={2.5} strokeLinejoin="round" pointerEvents="none" />
      )}

      <g pointerEvents="none" fontFamily={FONT} fontWeight={700} fontSize={fs + 3}>
        <text x={A[0] - 14} y={A[1] + 8} textAnchor="end" fill={P.text}>
          A
        </text>
        <text x={B[0] + 14} y={B[1] + 8} textAnchor="start" fill={P.text}>
          B
        </text>
        <text x={C[0]} y={C[1] - 12} textAnchor="middle" fill={P.text}>
          C
        </text>
        <text x={D[0]} y={D[1] + 24} textAnchor="middle" fill={krok === 6 ? P.accent : P.text}>
          {krok === 0 ? "D = ?" : "D"}
        </text>
        <circle cx={D[0]} cy={D[1]} r={5} fill={krok === 6 ? P.accent : P.text} />
      </g>

      <Opis W={W} narrow={narrow} line1={line1} line2={line2} color={krok === 0 ? P.text : P.accent} />
    </SvgStage>
  );
}

export default function PrzystawanieTrojkatow() {
  const cecha = String(useSceneValue("cecha", "bbb"));
  if (cecha === "dowod") return <Dowod />;
  const c: Cecha = cecha === "bkb" || cecha === "kbk" || cecha === "kkk" ? cecha : "bbb";
  return <Skladanie key={c} cecha={c} />;
}
