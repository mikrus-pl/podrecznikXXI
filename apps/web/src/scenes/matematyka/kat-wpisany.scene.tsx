/**
 * Ruchomy okrąg: kąt wpisany i środkowy, styczna, łuk i wycinek koła (SVG) – lekcja LO1 „Okrąg: kąty wpisane,
 * styczne, łuki i wycinki koła” (t-iv-4).
 *
 * Tryb „katy”: punkty A, B, C przeciągane po okręgu (co 2°). Kąt wpisany ACB (fiolet) i kąt środkowy AOB (błękit)
 * oparte na tym samym łuku AB – tym, na którym nie leży C (akcent). Obie miary liczone z geometrii; środkowy jest
 * zawsze dwa razy większy. Gdy AB jest średnicą (przycisk albo przeciągnięcie – punkt „przykleja się”),
 * kąt wpisany ma 90° i pojawia się znak kąta prostego.
 * Tryb „styczna”: styczna w punkcie A (przeciągany) jest prostopadła do promienia OA. Z `p: true` – punkt P
 * w odległości d od środka (r = 5) i dwie styczne: |PA| = |PB| = √(d² − r²) (dla d = 13: 12).
 * Tryb „wycinek”: wycinek koła o kącie α i promieniu r – ułamek α/360°, długość łuku i pole wycinka (z π
 * i w przybliżeniu). Gdy 360° dzieli się przez α, przerywane linie dzielą koło na równe kawałki („pizza”).
 *
 * Kolory: kąt wpisany / cięciwy / odcinki stycznych – fiolet (P.y), kąt środkowy / promienie – błękit (P.x),
 * łuk i wycinek – akcent.
 *
 * Elementy (id → YAML `parts`):
 *   katy: "okrag", "srodek", "kat-wpisany", "kat-srodkowy", "luk", "srednica", "punkty";
 *   styczna: "styczna", "promien", "kat-prosty", "punkt-p", "odcinki-stycznych";
 *   wycinek: "wycinek", "luk-wycinka", "ulamek", "dlugosc-luku", "pole-wycinka".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("katy" | "styczna" | "wycinek"), a, b, c (stopnie: położenie A, B, C na okręgu), srodkowy (bool),
 *   p (bool – punkt P i dwie styczne), d (odległość |OP|, 6–15), alfa (wycinek, 5–360), r (promień 1–20),
 *   jednostka (napis jednostki, domyślnie „cm”).
 * Przeciągnięcia są lokalne i wracają do ustawień kroku przy zmianie kroku.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { useDrag, useStepLocal } from "./zegar-skoki-wspolne";
import { Btn, Label, RAD, RightMark, angleOf, arcPath, ccw, polar, sectorPath, stopnie } from "./trygonometria-trojkata-wspolne";
import type { RefObject } from "react";

const snap2 = (deg: number) => ((Math.round(deg / 2) * 2) % 360 + 360) % 360;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

/* ───────────────────────── punkt do przeciągania ───────────────────────── */

function Uchwyt({
  svg,
  cx,
  cy,
  R,
  deg,
  name,
  color,
  onDeg,
  labelOut = 22,
  fs,
}: {
  svg: RefObject<SVGSVGElement | null>;
  cx: number;
  cy: number;
  R: number;
  deg: number;
  name: string;
  color: string;
  onDeg: (d: number) => void;
  labelOut?: number;
  fs: number;
}) {
  const { handlers, dragging } = useDrag(svg, (p) => onDeg(angleOf(cx, cy, p.x, p.y)));
  const [x, y] = polar(cx, cy, R, deg);
  const [lx, ly] = polar(cx, cy, R + labelOut, deg);
  return (
    <g {...handlers} role="slider" aria-label={`Punkt ${name}`} aria-valuenow={Math.round(deg)}>
      <circle cx={x} cy={y} r={22} fill="transparent" />
      <circle cx={x} cy={y} r={dragging ? 10 : 8} fill={color} stroke="#0b0a1c" strokeWidth={2} />
      <Label x={lx} y={ly} size={fs + 2} color={color} weight={700}>
        {name}
      </Label>
    </g>
  );
}

/* ───────────────────────── kąty ───────────────────────── */

function Katy({ W, H, narrow, svg }: { W: number; H: number; narrow: boolean; svg: RefObject<SVGSVGElement | null> }) {
  const aIn = snap2(Number(useSceneValue("a", 210)) || 0);
  const bIn = snap2(Number(useSceneValue("b", 330)) || 0);
  const cIn = snap2(Number(useSceneValue("c", 100)) || 0);
  const srodkowy = !!useSceneValue("srodkowy", true);
  const [pos, setPos] = useStepLocal<[number, number, number]>([aIn, bIn, cIn], `${aIn},${bIn},${cIn}`);
  const [a, b, c] = pos;
  const fs = narrow ? 14 : 15;

  const top = narrow ? 64 : 74;
  const R = Math.min((H - top - 26) / 2 - 22, (W - 40) / 2 - 26);
  const cx = W / 2;
  const cy = top + 22 + R;

  const near = (x: number, y: number, tol: number) => ccw(x, y) < tol || ccw(y, x) < tol;
  const move = (i: 0 | 1 | 2) => (deg: number) => {
    let d = snap2(deg);
    const others = [a, b, c].filter((_, j) => j !== i);
    // A i B „przyklejają się” do końców średnicy
    if (i < 2) {
      const partner = i === 0 ? b : a;
      if (near(d, (partner + 180) % 360, 5)) d = (partner + 180) % 360;
    }
    if (others.some((o) => near(d, o, 7))) return;
    const n: [number, number, number] = [...pos];
    n[i] = d;
    if (n[0] !== pos[0] || n[1] !== pos[1] || n[2] !== pos[2]) setPos(n);
  };

  /* łuk AB bez punktu C */
  const cOnAB = ccw(a, c) < ccw(a, b);
  const [l0, l1] = cOnAB ? [b, a] : [a, b]; // łuk od l0 do l1 przeciwnie do ruchu wskazówek
  const central = ccw(l0, l1);
  const A = polar(cx, cy, R, a);
  const B = polar(cx, cy, R, b);
  const C = polar(cx, cy, R, c);
  // kąt wpisany z wektorów CA i CB
  const v1 = [A[0] - C[0], A[1] - C[1]];
  const v2 = [B[0] - C[0], B[1] - C[1]];
  const insc = Math.acos(Math.max(-1, Math.min(1, (v1[0]! * v2[0]! + v1[1]! * v2[1]!) / (Math.hypot(v1[0]!, v1[1]!) * Math.hypot(v2[0]!, v2[1]!))))) / RAD;
  const inscR = Math.round(insc * 10) / 10; // = central / 2 (pokazujemy z geometrii)
  const diam = Math.abs(central - 180) < 1e-6;

  // łuk kąta wpisanego przy C: od kierunku CA do CB (krótszy)
  const angCA = angleOf(C[0], C[1], A[0], A[1]);
  const angCB = angleOf(C[0], C[1], B[0], B[1]);
  const [i0, i1] = ccw(angCA, angCB) <= 180 ? [angCA, angCB] : [angCB, angCA];
  const rIn = Math.min(34, R * 0.28);
  const rCen = Math.min(30, R * 0.22);
  const midIn = i0 + ccw(i0, i1) / 2;
  const midCen = l0 + central / 2;
  const [tIx, tIy] = polar(C[0], C[1], rIn + 16, midIn);
  const [tCx, tCy] = polar(cx, cy, rCen + 18, midCen);
  const [lmx, lmy] = polar(cx, cy, R, midCen);

  return (
    <>
      {/* ── odczyt ── */}
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={narrow ? 24 : 28} fontSize={narrow ? 15 : 17} fontWeight={700} fill={P.y}>
          {`∠ACB = ${stopnie(inscR)}`}
          {diam && <tspan fill={P.accent}>{"  (AB – średnica)"}</tspan>}
        </text>
        {srodkowy && (
          <text x={14} y={narrow ? 48 : 54} fontSize={narrow ? 15 : 17} fontWeight={700} fill={P.x}>
            {`∠AOB = ${stopnie(central)} = 2 · ${stopnie(inscR)}`}
          </text>
        )}
      </g>
      <Btn
        x={W - (narrow ? 118 : 150) - 10}
        y={10}
        w={narrow ? 118 : 150}
        label={narrow ? "AB średnicą" : "AB = średnica"}
        aria="Ustaw AB jako średnicę"
        size={narrow ? 13.5 : 15}
        on={diam}
        onClick={() => {
          const nb = (a + 180) % 360;
          const nc = ccw(a, c) < 180 ? (a + 90) % 360 : (a + 270) % 360;
          setPos([a, nb, near(c, a, 7) || near(c, nb, 7) ? nc : c]);
        }}
      />

      {/* ── okrąg i środek ── */}
      <SvgPart id="okrag" anchor={polar(cx, cy, R + 4, 135)}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} />
      </SvgPart>

      {/* ── łuk AB ── */}
      <SvgPart id="luk" anchor={polar(cx, cy, R + 30, midCen)}>
        <path d={arcPath(cx, cy, R, l0, l1)} fill="none" stroke={P.accent} strokeWidth={6} strokeLinecap="round" strokeOpacity={0.85} />
        {!narrow && (
          <Label x={lmx + (lmx - cx) * 0.1} y={lmy + (lmy - cy) * 0.1 + ((lmy > cy ? 1 : -1) * 8)} size={13} color={P.accent} weight={500}>
            łuk AB
          </Label>
        )}
      </SvgPart>

      {/* ── kąt środkowy ── */}
      {srodkowy && (
        <SvgPart id="kat-srodkowy" anchor={polar(cx, cy, rCen + 44, midCen + 180)}>
          <path d={`M${cx},${cy} L${arcPath(cx, cy, rCen, l0, l1).slice(1)} Z`} fill={P.x} fillOpacity={0.2} />
          <path d={arcPath(cx, cy, rCen, l0, l1)} fill="none" stroke={P.x} strokeWidth={2.2} />
          <line x1={cx} y1={cy} x2={A[0]} y2={A[1]} stroke={P.x} strokeWidth={2.4} />
          <line x1={cx} y1={cy} x2={B[0]} y2={B[1]} stroke={P.x} strokeWidth={2.4} />
          <Label x={tCx} y={tCy} size={fs} color={P.x}>
            {stopnie(central)}
          </Label>
        </SvgPart>
      )}

      {/* ── średnica ── */}
      {diam && (
        <SvgPart id="srednica" anchor={polar(cx, cy, R * 0.55, a + 90)}>
          <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={P.accent} strokeWidth={2} strokeDasharray="8 6" />
        </SvgPart>
      )}

      {/* ── kąt wpisany ── */}
      <SvgPart id="kat-wpisany" anchor={polar(C[0], C[1], rIn + 46, midIn)}>
        <line x1={C[0]} y1={C[1]} x2={A[0]} y2={A[1]} stroke={P.y} strokeWidth={2.6} />
        <line x1={C[0]} y1={C[1]} x2={B[0]} y2={B[1]} stroke={P.y} strokeWidth={2.6} />
        {diam ? (
          <RightMark
            x={C[0]}
            y={C[1]}
            d1={[Math.cos(i0 * RAD), -Math.sin(i0 * RAD)]}
            d2={[Math.cos(i1 * RAD), -Math.sin(i1 * RAD)]}
            size={16}
            color={P.y}
          />
        ) : (
          <>
            <path d={`M${C[0]},${C[1]} L${arcPath(C[0], C[1], rIn, i0, i1).slice(1)} Z`} fill={P.y} fillOpacity={0.2} />
            <path d={arcPath(C[0], C[1], rIn, i0, i1)} fill="none" stroke={P.y} strokeWidth={2.2} />
          </>
        )}
        <Label x={tIx} y={tIy} size={fs} color={P.y}>
          {stopnie(inscR)}
        </Label>
      </SvgPart>

      <SvgPart id="srodek" anchor={[cx - 24, cy + 22]}>
        <circle cx={cx} cy={cy} r={4.5} fill={P.text} />
        <Label x={cx} y={cy + (Math.sin(midCen * RAD) > 0 ? 16 : -16)} size={fs} color={P.text}>
          O
        </Label>
      </SvgPart>

      {/* ── punkty ── */}
      <SvgPart id="punkty" anchor={polar(cx, cy, R + 50, c)}>
        <Uchwyt svg={svg} cx={cx} cy={cy} R={R} deg={a} name="A" color={P.text} onDeg={move(0)} fs={fs} />
        <Uchwyt svg={svg} cx={cx} cy={cy} R={R} deg={b} name="B" color={P.text} onDeg={move(1)} fs={fs} />
        <Uchwyt svg={svg} cx={cx} cy={cy} R={R} deg={c} name="C" color={P.y} onDeg={move(2)} fs={fs} />
      </SvgPart>
    </>
  );
}

/* ───────────────────────── styczna ───────────────────────── */

function Styczna({ W, H, narrow, svg }: { W: number; H: number; narrow: boolean; svg: RefObject<SVGSVGElement | null> }) {
  const aIn = snap2(Number(useSceneValue("a", 60)) || 0);
  const [a, setA] = useStepLocal(aIn, String(aIn));
  const pMode = !!useSceneValue("p", false);
  const d = Math.max(6, Math.min(15, Number(useSceneValue("d", 13)) || 13));
  const r = 5;
  const fs = narrow ? 14 : 15;
  const top = narrow ? 58 : 70;

  /* skala: z punktem P potrzeba r + d_max + zapas w poziomie */
  const unitsW = pMode ? r + 15 + 2.2 : 2 * r + 6;
  const unitsH = 2 * r + (pMode ? 1.4 : 4);
  const s = Math.min((W - 30) / unitsW, (H - top - 16) / unitsH);
  const R = r * s;
  const cx = pMode ? 18 + (r + 0.6) * s : W / 2;
  const cy = top + (H - top - 8) / 2;

  const { handlers } = useDrag(svg, (pt) => {
    const v = snap2(angleOf(cx, cy, pt.x, pt.y));
    if (v !== a) setA(v);
  });

  if (!pMode) {
    const A = polar(cx, cy, R, a);
    const t: [number, number] = [-Math.sin(a * RAD), -Math.cos(a * RAD)]; // kierunek stycznej (ekran)
    const L = Math.max(W, H);
    const n: [number, number] = [(cx - A[0]) / R, (cy - A[1]) / R]; // do środka
    const [ox, oy] = polar(cx, cy, R / 2, a);
    return (
      <>
        <text x={14} y={narrow ? 26 : 30} fontSize={narrow ? 15 : 17} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
          promień OA ⊥ styczna: kąt 90°
        </text>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} pointerEvents="none" />
        <SvgPart id="styczna" anchor={[A[0] + t[0] * R * 0.8, A[1] + t[1] * R * 0.8 - 16]}>
          <line x1={A[0] - t[0] * L} y1={A[1] - t[1] * L} x2={A[0] + t[0] * L} y2={A[1] + t[1] * L} stroke={P.accent} strokeWidth={2.6} />
        </SvgPart>
        <SvgPart id="promien" anchor={[ox + n[1] * 22, oy - n[0] * 22]}>
          <line x1={cx} y1={cy} x2={A[0]} y2={A[1]} stroke={P.x} strokeWidth={2.6} />
          <circle cx={cx} cy={cy} r={4.5} fill={P.text} />
          <Label x={cx + (A[0] > cx ? -14 : 14)} y={cy + 4} size={fs} color={P.text}>
            O
          </Label>
          <Label x={ox - n[1] * 14} y={oy + n[0] * 14} size={fs} color={P.x}>
            r
          </Label>
        </SvgPart>
        <SvgPart id="kat-prosty" anchor={[A[0] + n[0] * 40 + t[0] * 40, A[1] + n[1] * 40 + t[1] * 40]}>
          <RightMark x={A[0]} y={A[1]} d1={n} d2={t} size={16} color={P.accent} />
        </SvgPart>
        <g {...handlers} role="slider" aria-label="Punkt styczności A" aria-valuenow={a}>
          <circle cx={A[0]} cy={A[1]} r={22} fill="transparent" />
          <circle cx={A[0]} cy={A[1]} r={8} fill={P.text} stroke="#0b0a1c" strokeWidth={2} />
          <Label x={A[0] - n[0] * 22 - t[0] * 16} y={A[1] - n[1] * 22 - t[1] * 16} size={fs + 2} color={P.text} weight={700}>
            A
          </Label>
        </g>
      </>
    );
  }

  /* dwie styczne z punktu P */
  const Px = cx + d * s;
  const phi = Math.acos(r / d) / RAD; // kąt między OP a OA
  const T1 = polar(cx, cy, R, phi);
  const T2 = polar(cx, cy, R, -phi);
  const len = Math.sqrt(d * d - r * r);
  const lenTxt = Math.abs(len - Math.round(len)) < 1e-9 ? liczba(len) : `≈ ${liczba(len, 2)}`;
  const eq = lenTxt.startsWith("≈") ? " " : " = ";
  return (
    <>
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={narrow ? 24 : 28} fontSize={narrow ? 14.5 : 17} fontWeight={700} fill={P.y}>
          {`|PA| = |PB|${eq}${lenTxt}`}
        </text>
        <text x={14} y={narrow ? 46 : 54} fontSize={fs} fill={P.muted}>
          {`r = ${r}, |OP| = ${liczba(d)} → √(${liczba(d)}² − ${r}²)`}
        </text>
      </g>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} pointerEvents="none" />
      <line x1={cx} y1={cy} x2={Px} y2={cy} stroke={P.muted} strokeWidth={1.6} strokeDasharray="6 5" pointerEvents="none" />
      <Label x={(cx + Px) / 2 + R / 2} y={cy + 14} size={fs - 1} color={P.muted} weight={500}>
        {`|OP| = ${liczba(d)}`}
      </Label>
      <SvgPart id="promien" anchor={[cx - 26, cy - R * 0.5]}>
        <line x1={cx} y1={cy} x2={T1[0]} y2={T1[1]} stroke={P.x} strokeWidth={2.4} />
        <line x1={cx} y1={cy} x2={T2[0]} y2={T2[1]} stroke={P.x} strokeWidth={2.4} />
        <circle cx={cx} cy={cy} r={4.5} fill={P.text} />
        <Label x={cx - 14} y={cy} size={fs} color={P.text}>
          O
        </Label>
        <Label x={(cx + T1[0]) / 2 - 10} y={(cy + T1[1]) / 2 - 4} size={fs} color={P.x}>
          {`r = ${r}`}
        </Label>
      </SvgPart>
      <SvgPart id="kat-prosty" anchor={[T2[0] + 4, T2[1] + 34]}>
        {[T1, T2].map((T, i) => {
          const n: [number, number] = [(cx - T[0]) / R, (cy - T[1]) / R];
          const v: [number, number] = [Px - T[0], cy - T[1]];
          const lv = Math.hypot(v[0], v[1]);
          return <RightMark key={i} x={T[0]} y={T[1]} d1={n} d2={[v[0] / lv, v[1] / lv]} size={12} color={P.accent} />;
        })}
      </SvgPart>
      <SvgPart id="odcinki-stycznych" anchor={[(T1[0] + Px) / 2, (T1[1] + cy) / 2 - 28]}>
        <line x1={T1[0]} y1={T1[1]} x2={Px} y2={cy} stroke={P.y} strokeWidth={2.8} />
        <line x1={T2[0]} y1={T2[1]} x2={Px} y2={cy} stroke={P.y} strokeWidth={2.8} />
        <Label x={(T1[0] + Px) / 2} y={(T1[1] + cy) / 2 - 12} size={fs} color={P.y}>
          {lenTxt.replace("≈ ", "≈")}
        </Label>
        <Label x={(T2[0] + Px) / 2} y={(T2[1] + cy) / 2 + 14} size={fs} color={P.y}>
          {lenTxt.replace("≈ ", "≈")}
        </Label>
        <circle cx={T1[0]} cy={T1[1]} r={5} fill={P.text} />
        <circle cx={T2[0]} cy={T2[1]} r={5} fill={P.text} />
        <Label x={T1[0] - 4} y={T1[1] - 16} size={fs + 1} color={P.text} weight={700}>
          A
        </Label>
        <Label x={T2[0] - 4} y={T2[1] + 16} size={fs + 1} color={P.text} weight={700}>
          B
        </Label>
      </SvgPart>
      <SvgPart id="punkt-p" anchor={[Px - 6, cy - 30]}>
        <circle cx={Px} cy={cy} r={6} fill={P.accent} />
        <Label x={Px + 4} y={cy + 18} size={fs + 1} color={P.accent} weight={700} anchor="end">
          P
        </Label>
      </SvgPart>
    </>
  );
}

/* ───────────────────────── wycinek ───────────────────────── */

function Wycinek({ W, H, narrow }: { W: number; H: number; narrow: boolean }) {
  const scene = useScene();
  const alfaT = Math.max(5, Math.min(360, Number(useSceneValue("alfa", 60)) || 60));
  const r = Math.max(1, Math.min(20, Number(useSceneValue("r", 6)) || 6));
  const jedn = String(useSceneValue("jednostka", "cm"));
  const alfa = useTween([alfaT], 7, scene.motion > 0)[0] ?? alfaT;
  const fs = narrow ? 14 : 15;

  const side = W >= 640;
  const rowH = narrow ? 23 : 28;
  const panelH = 3 * rowH + 12;
  const panelW = side ? Math.min(360, W * 0.5) : W - 24;
  const R = side ? Math.min((H - 50) / 2, (W - panelW - 60) / 2) : Math.min((H - panelH - 44) / 2, (W - 40) / 2);
  const cx = side ? 20 + R + 10 : W / 2;
  const cy = side ? H / 2 : 14 + R + 6;
  const panelX = side ? W - panelW - 14 : 12;
  const panelY = side ? H / 2 - panelH / 2 : H - panelH - 8;

  /* ułamek α/360 */
  const ai = Math.round(alfaT);
  const g = gcd(ai, 360);
  const num = ai / g;
  const den = 360 / g;
  const ul = den === 1 ? `${num}` : `${num}/${den}`;
  const lCoef = (alfaT / 360) * 2 * r; // l = lCoef · π
  const pCoef = (alfaT / 360) * r * r; // P = pCoef · π
  const pi = (c: number) => (Math.abs(c - 1) < 1e-9 ? "π" : `${liczba(c, 2)}π`);
  const ex = (c: number) => (Math.abs(c * 100 - Math.round(c * 100)) < 1e-6 ? "=" : "≈");
  const parts = Number.isInteger(360 / ai) && 360 / ai <= 24 && ai < 360 ? 360 / ai : 0;
  const start = 90; // wycinek zaczyna się u góry i rośnie przeciwnie do ruchu wskazówek
  const [mx, my] = polar(cx, cy, R * 0.55, start + alfa / 2);
  const [rx, ry] = polar(cx, cy, R * 0.5, start);

  const rows = [
    { id: "ulamek", t: `α/360° = ${ai}/360${g === 1 ? "" : ` = ${ul}`}` },
    { id: "dlugosc-luku", t: `łuk l = ${ul} · 2π · ${liczba(r)} ${ex(lCoef)} ${pi(lCoef)} ≈ ${liczba(lCoef * Math.PI, 2)} ${jedn}` },
    { id: "pole-wycinka", t: `pole = ${ul} · π · ${liczba(r)}² ${ex(pCoef)} ${pi(pCoef)} ≈ ${liczba(pCoef * Math.PI, 2)} ${jedn}²` },
  ];

  return (
    <>
      <circle cx={cx} cy={cy} r={R} fill={P.text} fillOpacity={0.03} stroke={P.line} strokeWidth={1.6} pointerEvents="none" />
      {parts > 0 &&
        Array.from({ length: parts }, (_, i) => {
          const [x, y] = polar(cx, cy, R, start + (i * 360) / parts);
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={P.text} strokeOpacity={0.25} strokeDasharray="4 5" pointerEvents="none" />;
        })}
      <SvgPart id="wycinek" anchor={[mx, my]}>
        <path d={sectorPath(cx, cy, R, start, start + alfa)} fill={P.accent} fillOpacity={0.2} stroke={P.x} strokeWidth={2.2} strokeLinejoin="round" />
        <Label x={polar(cx, cy, Math.min(46, R * 0.3), start + alfa / 2)[0]} y={polar(cx, cy, Math.min(46, R * 0.3), start + alfa / 2)[1]} size={fs} color={P.accent} weight={700}>
          {stopnie(alfa, 0)}
        </Label>
        <line x1={cx} y1={cy} x2={polar(cx, cy, R, start)[0]} y2={polar(cx, cy, R, start)[1]} stroke={P.x} strokeWidth={2.2} />
        <Label x={rx + 12} y={ry} size={fs} color={P.x} anchor="start">
          {`r = ${liczba(r)}`}
        </Label>
      </SvgPart>
      <SvgPart id="luk-wycinka" anchor={polar(cx, cy, R + 22, start + alfa / 2)}>
        <path d={arcPath(cx, cy, R, start, start + alfa)} fill="none" stroke={P.accent} strokeWidth={6} strokeLinecap="round" />
      </SvgPart>
      <circle cx={cx} cy={cy} r={4} fill={P.text} pointerEvents="none" />

      <rect x={panelX} y={panelY} width={panelW} height={panelH} rx={14} fill={P.panel} stroke={P.faint} pointerEvents="none" />
      {rows.map((row, i) => (
        <SvgPart key={row.id} id={row.id} anchor={[panelX + panelW - 6, panelY + 6 + i * rowH + rowH / 2]}>
          <text x={panelX + 12} y={panelY + 6 + i * rowH + rowH / 2} dy="0.35em" fontSize={fs} fontFamily={FONT} fill={i === 0 ? P.accent : P.text} fontWeight={i === 0 ? 700 : 500} pointerEvents="none">
            {row.t}
          </text>
        </SvgPart>
      ))}
    </>
  );
}

export default function KatWpisany() {
  const tryb = String(useSceneValue("tryb", "katy"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const H = size.w && size.w < 440 ? 380 : 440;
  const W = viewWidth(size, H, 330, 900);
  const narrow = W < 460;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Okrąg: kąty, styczna, wycinek">
      {tryb === "styczna" ? (
        <Styczna W={W} H={H} narrow={narrow} svg={svgRef} />
      ) : tryb === "wycinek" ? (
        <Wycinek W={W} H={H} narrow={narrow} />
      ) : (
        <Katy W={W} H={H} narrow={narrow} svg={svgRef} />
      )}
    </SvgStage>
  );
}
