// zespół: mlo
/**
 * Prosta prostopadła do płaszczyzny i twierdzenie o trzech prostopadłych (SVG, własny rzut 3D – bez three.js) –
 * lekcja LO 4, zakres rozszerzony, „Prosta prostopadła do płaszczyzny i twierdzenie o trzech prostopadłych”.
 *
 * Bryła jest naprawdę przestrzenna, więc rysunek można obracać wokół osi pionowej (przeciągnięcie tła w bok albo
 * suwak `obrot`); wysokość oka jest stała (rzut równoległy, kamera ok. 25° nad płaszczyzną).
 *
 * Tryb "prosta" (domyślny): płaszczyzna π (z = 0), punkt P nad nią i jego rzut prostokątny P′ (odcinek PP′ ⟂ π,
 *   biały). Prosta k leży w π (akcent, kierunek `kat`). Punkt X jedzie po k (suwak `t` albo przeciąganie; t = 0 to
 *   spodek A prostopadłej z P′ na k). Rzut P′X – błękit, pochyła PX – fiolet. Nad rysunkiem kąty ∠(P′X, k)
 *   i ∠(PX, k) liczone z wektorów: oba są proste dokładnie wtedy, gdy t = 0 (twierdzenie o trzech prostopadłych
 *   i twierdzenie odwrotne). `etap`: 0 – π, P, k; 1 – PP′; 2 – rzut P′X; 3 – pochyła PX i kąty (domyślnie).
 *   `proste` – dwie proste l₁, l₂ w π przez P′, obie prostopadłe do PP′ (kryterium prostopadłości prostej do
 *   płaszczyzny). `sigma` – płaszczyzna σ przez P, P′ i X (pionowa); dla t = 0 prosta k jest do niej prostopadła.
 * Tryb "ostroslup": ostrosłup prawidłowy czworokątny (podstawa `a` × `a`, wysokość `h`), O – środek podstawy,
 *   M – punkt na krawędzi BC (suwak `t`; t = 0 to środek krawędzi). OM – rzut (błękit), SO – wysokość (biel),
 *   SM – fiolet. Dla t = 0: OM ⟂ BC, więc SM ⟂ BC, a kąt SMO jest kątem nachylenia ściany bocznej do podstawy.
 *
 * Elementy (id → YAML `parts`):
 *   prosta:    "plaszczyzna", "punkt-p", "prostopadla", "proste-l", "prosta-k", "rzut", "pochyla", "katy", "sigma";
 *   ostroslup: "podstawa", "wysokosc", "krawedz", "odcinek-om", "wysokosc-sciany", "katy", "kat-sciany".
 * Stan (`params` / `state` / `controls`): tryb, obrot (stopnie, domyślnie 25), t (−3…3), kat (kierunek k w stopniach,
 *   domyślnie 70), etap (0–3), proste (bool), sigma (bool), a (6), h (4). Przeciąganie zmienia `obrot` i `t`
 *   przez setValue – w lekcji najlepiej jako suwaki.
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label } from "./trygonometria-trojkata-wspolne";
import { Uchwyt, clamp, num, useDrag } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

type V3 = [number, number, number];
type Pt = [number, number];
const EPS = 1e-9;
const RAD = Math.PI / 180;
const EL = 25 * RAD; // wysokość oka nad płaszczyzną
const PW = 4.2; // połowa szerokości płaszczyzny π
const PD = 2.9; // połowa głębokości płaszczyzny π

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a: V3) => Math.sqrt(dot(a, a));
const unit = (a: V3): V3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
/** Kąt między prostymi o kierunkach u i v (0°–90°). */
const katProstych = (u: V3, v: V3) => {
  const lu = len(u);
  const lv = len(v);
  if (lu < EPS || lv < EPS) return NaN;
  return Math.acos(clamp(Math.abs(dot(u, v)) / (lu * lv), 0, 1)) / RAD;
};
const stopnie = (v: number) => (Number.isFinite(v) ? `${liczba(Math.round(v * 10) / 10, 1)}°` : "—");

function useRzut(W: number, top: number, bottom: number, zasieg: number, wys: number, obrot: number) {
  const th = obrot * RAD;
  const c = Math.cos(th);
  const sn = Math.sin(th);
  const s = Math.min((W - 30) / (2 * zasieg), (bottom - top) / (wys * Math.cos(EL) + 2 * zasieg * Math.sin(EL)));
  const cx = W / 2;
  // rysunek wyśrodkowany w pionie między `top` a `bottom`
  const cy = (top + bottom) / 2 + (s * wys * Math.cos(EL)) / 2;
  const pr = (p: V3): Pt => {
    const x = p[0] * c - p[1] * sn;
    const y = p[0] * sn + p[1] * c;
    return [cx + s * x, cy - s * (p[2] * Math.cos(EL) + y * Math.sin(EL))];
  };
  return { pr, s };
}

const poly = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + " Z";
const seg = (a: Pt, b: Pt) => ({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] });

/** Znak kąta prostego w przestrzeni: wierzchołek V, kierunki u1, u2 (jednostkowe), bok `r`. */
function Kwadracik({ pr, V, u1, u2, r, kolor }: { pr: (p: V3) => Pt; V: V3; u1: V3; u2: V3; r: number; kolor: string }) {
  const a = pr(add(V, mul(u1, r)));
  const b = pr(add(add(V, mul(u1, r)), mul(u2, r)));
  const c = pr(add(V, mul(u2, r)));
  return <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}`} fill="none" stroke={kolor} strokeWidth={1.8} pointerEvents="none" />;
}

/** Przeciąganie tła w bok obraca rysunek. */
function useObrot(svgRef: { current: SVGSVGElement | null }, obrot: number, ustaw: (v: number) => void) {
  const start = useRef<{ x: number; o: number } | null>(null);
  return {
    onPointerDown: (e: PointerEvent<SVGRectElement>) => {
      const p = svgPoint(svgRef.current, e.clientX, e.clientY);
      if (!p) return;
      start.current = { x: p.x, o: obrot };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<SVGRectElement>) => {
      if (!start.current) return;
      const p = svgPoint(svgRef.current, e.clientX, e.clientY);
      if (!p) return;
      const v = Math.round((start.current.o + (p.x - start.current.x) * 0.5) / 5) * 5;
      ustaw(((((v + 180) % 360) + 360) % 360) - 180);
    },
    onPointerUp: () => {
      start.current = null;
    },
    onPointerCancel: () => {
      start.current = null;
    },
    style: { cursor: "ew-resize", touchAction: "pan-y" } as const,
  };
}

export default function TrzyProstopadle() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "prosta")) === "ostroslup" ? "ostroslup" : "prosta";
  const obrotIn = num(useSceneValue<unknown>("obrot", 25), 25);
  const tIn = clamp(num(useSceneValue<unknown>("t", 0), 0), -3, 3);
  const katIn = num(useSceneValue<unknown>("kat", 70), 70);
  const etap = clamp(Math.round(num(useSceneValue<unknown>("etap", 3), 3)), 0, 3);
  const proste = useSceneValue<unknown>("proste", false) === true;
  const sigma = useSceneValue<unknown>("sigma", false) === true;
  const aIn = clamp(num(useSceneValue<unknown>("a", 6), 6), 2, 10);
  const hIn = clamp(num(useSceneValue<unknown>("h", 4), 4), 1, 10);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? Math.round(clamp(size.h || 420, 380, 440)) : 460;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;

  const [obrot, t] = useTween([obrotIn, tIn], 9, scene.motion > 0) as [number, number];
  const obr = useObrot(svgRef, obrotIn, (v) => scene.setValue("obrot", v));

  const top = narrow ? 64 : 66;
  const bottom = H - (narrow ? 34 : 30);

  /* ═══════════ tryb „prosta” ═══════════ */
  const PX = -1.5;
  const PY = -0.6;
  const PH = 3.2;
  const Pp: V3 = [PX, PY, PH];
  const P0: V3 = [PX, PY, 0];
  const kat = katIn * RAD;
  const d: V3 = [Math.cos(kat), Math.sin(kat), 0];
  const K0: V3 = [1.3, 0.2, 0];
  const A: V3 = add(K0, mul(d, dot(sub(P0, K0), d)));
  const Xp: V3 = add(A, mul(d, t));
  const XpT: V3 = add(A, mul(d, tIn));

  /* ═══════════ tryb „ostrosłup” ═══════════ */
  const a2 = aIn / 2;
  const B: V3 = [a2, -a2, 0];
  const C: V3 = [a2, a2, 0];
  const D: V3 = [-a2, a2, 0];
  const Aq: V3 = [-a2, -a2, 0];
  const O: V3 = [0, 0, 0];
  const S: V3 = [0, 0, hIn];
  const dBC = unit(sub(C, B));
  const mT = clamp(tIn, -a2 + 0.25, a2 - 0.25);
  const M: V3 = add([a2, 0, 0], mul(dBC, clamp(t, -a2 + 0.25, a2 - 0.25)));
  const MT: V3 = add([a2, 0, 0], mul(dBC, mT));

  const zasieg = tryb === "prosta" ? Math.hypot(PW, PD) + 0.1 : Math.max(4, a2 * Math.SQRT2 + 0.6);
  const wys = tryb === "prosta" ? PH + 0.4 : hIn + 0.4;
  const { pr } = useRzut(W, top, bottom, zasieg, wys, obrot);

  /* przeciąganie X (albo M) wzdłuż prostej w rzucie */
  const dragX = useDrag(svgRef, (p) => {
    const base = tryb === "prosta" ? A : ([a2, 0, 0] as V3);
    const dir = tryb === "prosta" ? d : dBC;
    const p0 = pr(base);
    const p1 = pr(add(base, dir));
    const vx = p1[0] - p0[0];
    const vy = p1[1] - p0[1];
    const l2 = vx * vx + vy * vy || 1;
    let nt = ((p.x - p0[0]) * vx + (p.y - p0[1]) * vy) / l2;
    nt = Math.round(nt * 4) / 4;
    if (Math.abs(nt) < 0.2) nt = 0;
    const lim = tryb === "prosta" ? 3 : a2 - 0.25;
    nt = clamp(nt, -lim, lim);
    if (Math.abs(nt - tIn) > EPS) scene.setValue("t", nt);
  });

  /* ── kąty (z wartości docelowych) ── */
  let wiersze: { t: string; c: string }[];
  if (tryb === "prosta") {
    const k1 = katProstych(sub(XpT, P0), d);
    const k2 = katProstych(sub(XpT, Pp), d);
    const prosty = (v: number) => Math.abs(v - 90) < 0.05;
    wiersze =
      etap < 2
        ? [{ t: etap === 0 ? "płaszczyzna π, punkt P i prosta k leżąca w π" : "PP′ ⟂ π: P′ to rzut prostokątny punktu P", c: P.muted }]
        : [
            { t: `kąt między rzutem P′X a k: ${stopnie(k1)}`, c: prosty(k1) ? P.accent : P.x },
            ...(etap >= 3 ? [{ t: `kąt między pochyłą PX a k: ${stopnie(k2)}`, c: prosty(k2) ? P.accent : P.y }] : []),
          ];
  } else {
    const k1 = katProstych(sub(MT, O), dBC);
    const k2 = katProstych(sub(MT, S), dBC);
    const prosty = (v: number) => Math.abs(v - 90) < 0.05;
    const kSc = Math.atan2(hIn, len(sub(MT, O))) / RAD;
    wiersze = [
      { t: `kąt między OM a BC: ${stopnie(k1)}   kąt między SM a BC: ${stopnie(k2)}`, c: prosty(k1) && prosty(k2) ? P.accent : P.muted },
      { t: prosty(k1) ? `kąt nachylenia ściany do podstawy: ∢SMO = ${stopnie(kSc)}` : "M nie jest środkiem BC – kąty nie są proste", c: prosty(k1) ? P.text : P.warn },
    ];
    if (narrow) {
      wiersze = [
        { t: `∢(OM, BC) = ${stopnie(k1)},  ∢(SM, BC) = ${stopnie(k2)}`, c: prosty(k1) && prosty(k2) ? P.accent : P.muted },
        { t: prosty(k1) ? `nachylenie ściany: ∢SMO = ${stopnie(kSc)}` : "M poza środkiem BC – brak kąta prostego", c: prosty(k1) ? P.text : P.warn },
      ];
    }
  }

  const tla = <rect x={0} y={0} width={W} height={H} fill="transparent" {...obr} />;

  if (tryb === "ostroslup") {
    const baza = [Aq, B, C, D].map(pr);
    const sP = pr(S);
    const oP = pr(O);
    const mP = pr(M);
    const prosto = Math.abs(t) < 0.02;
    const dMO = unit(sub(O, M));
    const dMS = unit(sub(S, M));
    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Ostrosłup prawidłowy i twierdzenie o trzech prostopadłych">
        {tla}
        <SvgPart id="katy" anchor={[W - 24, narrow ? 22 : 24]}>
          <g fontFamily={FONT} pointerEvents="none">
            {wiersze.map((w, i) => (
              <text key={i} x={14} y={(narrow ? 22 : 24) + i * (narrow ? 20 : 22)} fontSize={fs} fontWeight={600} fill={w.c}>
                {w.t}
              </text>
            ))}
          </g>
        </SvgPart>
        <SvgPart id="podstawa" anchor={[(baza[0]![0] + baza[3]![0]) / 2 - 10, (baza[0]![1] + baza[3]![1]) / 2]}>
          <path d={poly(baza)} fill={P.x} fillOpacity={0.07} stroke={P.line} strokeWidth={1.6} />
          {[Aq, B, C, D].map((v, i) => (
            <line key={i} {...seg(sP, pr(v))} stroke={P.faint} strokeWidth={1.5} />
          ))}
          {(["A", "B", "C", "D"] as const).map((nm, i) => (
            <Label key={nm} x={baza[i]![0] + (baza[i]![0] > W / 2 ? 12 : -12)} y={baza[i]![1] + 12} size={fs - 1} color={P.muted}>
              {nm}
            </Label>
          ))}
        </SvgPart>
        <SvgPart id="krawedz" anchor={[(pr(B)[0] + pr(C)[0]) / 2 + 20, (pr(B)[1] + pr(C)[1]) / 2 + 20]}>
          <line {...seg(pr(B), pr(C))} stroke={P.accent} strokeWidth={3.2} />
        </SvgPart>
        <SvgPart id="wysokosc" anchor={[sP[0] - 20, (sP[1] + oP[1]) / 2]}>
          <line {...seg(sP, oP)} stroke={P.text} strokeWidth={2.6} />
          <circle cx={oP[0]} cy={oP[1]} r={4} fill={P.text} />
          <Label x={sP[0]} y={sP[1] - 14} size={fs} color={P.text} weight={700}>
            S
          </Label>
          <Label x={oP[0] - 12} y={oP[1] + 4} size={fs} color={P.text} weight={700} anchor="end">
            O
          </Label>
          <Kwadracik pr={pr} V={O} u1={[0, 0, 1]} u2={dMO.map((v) => -v) as V3} r={0.45} kolor={P.muted} />
        </SvgPart>
        <SvgPart id="odcinek-om" anchor={[(oP[0] + mP[0]) / 2, (oP[1] + mP[1]) / 2 + 18]}>
          <line {...seg(oP, mP)} stroke={P.x} strokeWidth={3} />
          {prosto && <Kwadracik pr={pr} V={M} u1={dMO} u2={dBC} r={0.45} kolor={P.accent} />}
        </SvgPart>
        <SvgPart id="wysokosc-sciany" anchor={[(sP[0] + mP[0]) / 2 + 18, (sP[1] + mP[1]) / 2]}>
          <line {...seg(sP, mP)} stroke={P.y} strokeWidth={3} />
          {prosto && <Kwadracik pr={pr} V={M} u1={dMS} u2={mul(dBC, -1)} r={0.45} kolor={P.accent} />}
        </SvgPart>
        <SvgPart id="kat-sciany" anchor={[mP[0] - 24, mP[1] - 10]}>
          {prosto && (
            <path
              d={(() => {
                const pts: Pt[] = [];
                for (let i = 0; i <= 12; i++) {
                  const u = i / 12;
                  const v = unit(add(mul(dMO, 1 - u), mul(dMS, u)));
                  pts.push(pr(add(M, mul(v, 0.8))));
                }
                return pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
              })()}
              fill="none"
              stroke={P.warn}
              strokeWidth={2.2}
            />
          )}
        </SvgPart>
        <g {...dragX}>
          <Uchwyt x={mP[0]} y={mP[1]} kolor={P.accent} r={6.5} />
        </g>
        <Label x={mP[0] + 14} y={mP[1] + 14} size={fs} color={P.accent} weight={700} anchor="start">
          M
        </Label>
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={fs - 2} fill={P.dim} fontFamily={FONT} pointerEvents="none">
          przeciągnij tło w bok – obrót bryły; przeciągnij M po krawędzi
        </text>
      </SvgStage>
    );
  }

  /* ── rysowanie trybu „prosta” ── */
  const R = [
    [-PW, -PD, 0],
    [PW, -PD, 0],
    [PW, PD, 0],
    [-PW, PD, 0],
  ] as V3[];
  const plaszcz = R.map(pr);
  // prosta k przycięta do prostokąta π
  const kOdc = (() => {
    const ts: number[] = [];
    for (const [i, lim] of [
      [0, PW],
      [0, -PW],
      [1, PD],
      [1, -PD],
    ] as [0 | 1, number][]) {
      if (Math.abs(d[i]) < EPS) continue;
      const tt = (lim - K0[i]) / d[i];
      const q = add(K0, mul(d, tt));
      if (Math.abs(q[0]) <= PW + 1e-6 && Math.abs(q[1]) <= PD + 1e-6) ts.push(tt);
    }
    const lo = Math.min(...ts);
    const hi = Math.max(...ts);
    return [pr(add(K0, mul(d, lo))), pr(add(K0, mul(d, hi)))] as [Pt, Pt];
  })();
  const pP = pr(Pp);
  const p0 = pr(P0);
  const pX = pr(Xp);
  const naA = Math.abs(t) < 0.02;
  const uRzut = unit(sub(Xp, P0));
  const uPoch = unit(sub(Xp, Pp));
  // dwie proste l₁, l₂ przez P′ w π
  const l1: V3 = unit([1, 0.35, 0]);
  const l2: V3 = unit([-0.3, 1, 0]);
  const lOdc = (u: V3): [Pt, Pt] => [pr(add(P0, mul(u, -1.6))), pr(add(P0, mul(u, 1.6)))];
  // płaszczyzna σ przez P, P′, X (pionowa)
  const sigmaPts = (() => {
    const v = sub(Xp, P0);
    const l = len(v);
    const u: V3 = l > 0.05 ? unit(v) : [1, 0, 0];
    const a1 = add(P0, mul(u, -1));
    const a2p = add(P0, mul(u, Math.max(l, 0) + 1));
    return [a1, a2p, add(a2p, [0, 0, PH + 0.4]), add(a1, [0, 0, PH + 0.4])].map(pr);
  })();

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Twierdzenie o trzech prostopadłych">
      {tla}
      <SvgPart id="katy" anchor={[W - 24, narrow ? 22 : 24]}>
        <g fontFamily={FONT} pointerEvents="none">
          {wiersze.map((w, i) => (
            <text key={i} x={14} y={(narrow ? 22 : 24) + i * (narrow ? 20 : 22)} fontSize={fs} fontWeight={600} fill={w.c}>
              {w.t}
            </text>
          ))}
        </g>
      </SvgPart>

      <SvgPart id="plaszczyzna" anchor={[plaszcz[3]![0] + 24, plaszcz[3]![1] + 16]}>
        <path d={poly(plaszcz)} fill={P.x} fillOpacity={0.08} stroke={P.x} strokeOpacity={0.45} strokeWidth={1.4} />
        <Label x={plaszcz[0]![0] + 22} y={plaszcz[0]![1] - 14} size={fs + 1} color={P.x} weight={700} italic>
          π
        </Label>
      </SvgPart>

      <SvgPart id="sigma" anchor={[sigmaPts[3]![0] + 18, sigmaPts[3]![1] + 18]}>
        {sigma && etap >= 1 && (
          <g pointerEvents="none">
            <path d={poly(sigmaPts)} fill={P.y} fillOpacity={0.09} stroke={P.y} strokeOpacity={0.45} strokeWidth={1.2} strokeDasharray="5 5" />
            <Label x={sigmaPts[3]![0] + 14} y={sigmaPts[3]![1] + 14} size={fs} color={P.y} weight={700} italic>
              σ
            </Label>
          </g>
        )}
      </SvgPart>

      <SvgPart id="prosta-k" anchor={[kOdc[1][0] - 18, kOdc[1][1] - 18]}>
        <line {...seg(kOdc[0], kOdc[1])} stroke={P.accent} strokeWidth={3} />
        <Label x={kOdc[1][0] + (kOdc[1][0] > W / 2 ? -14 : 14)} y={kOdc[1][1] + 14} size={fs} color={P.accent} weight={700} italic>
          k
        </Label>
      </SvgPart>

      <SvgPart id="proste-l" anchor={[lOdc(l1)[1][0] + 16, lOdc(l1)[1][1]]}>
        {proste && etap >= 1 && (
          <g pointerEvents="none">
            {[l1, l2].map((u, i) => {
              const [a, b] = lOdc(u);
              return (
                <g key={i}>
                  <line {...seg(a, b)} stroke={P.muted} strokeWidth={2} strokeDasharray="7 5" />
                  <Label x={b[0] + 10} y={b[1]} size={fs - 1} color={P.muted} anchor="start">
                    {i ? "l₂" : "l₁"}
                  </Label>
                  <Kwadracik pr={pr} V={P0} u1={[0, 0, 1]} u2={u} r={0.4} kolor={P.muted} />
                </g>
              );
            })}
          </g>
        )}
      </SvgPart>

      <SvgPart id="rzut" anchor={[(p0[0] + pX[0]) / 2, (p0[1] + pX[1]) / 2 + 18]}>
        {etap >= 2 && (
          <g pointerEvents="none">
            <line {...seg(p0, pX)} stroke={P.x} strokeWidth={3} />
            {naA && <Kwadracik pr={pr} V={Xp} u1={mul(uRzut, -1)} u2={d} r={0.42} kolor={P.accent} />}
          </g>
        )}
      </SvgPart>

      <SvgPart id="pochyla" anchor={[(pP[0] + pX[0]) / 2 + 16, (pP[1] + pX[1]) / 2 - 10]}>
        {etap >= 3 && (
          <g pointerEvents="none">
            <line {...seg(pP, pX)} stroke={P.y} strokeWidth={3} />
            {naA && <Kwadracik pr={pr} V={Xp} u1={mul(uPoch, -1)} u2={mul(d, -1)} r={0.42} kolor={P.accent} />}
          </g>
        )}
      </SvgPart>

      <SvgPart id="prostopadla" anchor={[p0[0] - 22, (pP[1] + p0[1]) / 2]}>
        {etap >= 1 && (
          <g pointerEvents="none">
            <line {...seg(pP, p0)} stroke={P.text} strokeWidth={2.8} />
            <circle cx={p0[0]} cy={p0[1]} r={4.5} fill={P.text} />
            <Label x={p0[0] - 12} y={p0[1] + 6} size={fs} color={P.text} weight={700} anchor="end">
              P′
            </Label>
            {!proste && <Kwadracik pr={pr} V={P0} u1={[0, 0, 1]} u2={etap >= 2 && len(sub(Xp, P0)) > 0.1 ? uRzut : l1} r={0.4} kolor={P.muted} />}
          </g>
        )}
      </SvgPart>

      <SvgPart id="punkt-p" anchor={[pP[0] + 22, pP[1] - 6]}>
        <circle cx={pP[0]} cy={pP[1]} r={5.5} fill={P.text} stroke="#0b0a1c" strokeWidth={2} />
        <Label x={pP[0] - 12} y={pP[1] - 6} size={fs} color={P.text} weight={700} anchor="end">
          P
        </Label>
      </SvgPart>

      {etap >= 2 && (
        <>
          <g {...dragX}>
            <Uchwyt x={pX[0]} y={pX[1]} kolor={P.accent} r={6.5} />
          </g>
          <Label x={pX[0] + 14} y={pX[1] + 14} size={fs} color={P.accent} weight={700} anchor="start">
            {naA ? "X = A" : "X"}
          </Label>
        </>
      )}

      <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={fs - 2} fill={P.dim} fontFamily={FONT} pointerEvents="none">
        {etap >= 2 ? "przeciągnij tło w bok – obrót; przeciągnij X po prostej k" : "przeciągnij tło w bok, aby obrócić rysunek"}
      </text>
    </SvgStage>
  );
}
