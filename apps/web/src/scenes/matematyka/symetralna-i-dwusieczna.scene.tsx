/**
 * Symetralna odcinka, dwusieczna kąta i symetrie (SVG). Cztery widoki (`widok`):
 *
 * - "symetralna" – odcinek AB i przeciągany punkt P: długości |PA| i |PB| liczą się na żywo; na symetralnej są równe,
 *   poza nią – różne (P „przykleja się” do symetralnej, gdy jest blisko). `konstrukcja` 1–4 pokazuje konstrukcję
 *   cyrklem: rozwartość r (suwak `r`; gdy r ≤ połowa AB, łuki się nie przetną), łuk z A, łuk z B (punkty C, D),
 *   prosta CD ze środkiem S i kątem prostym,
 * - "dwusieczna" – kąt o wierzchołku O (suwak `kat`) i przeciągany punkt P: odległości od obu ramion (odcinki
 *   prostopadłe) na żywo; na dwusiecznej równe. `konstrukcja` 1–4: łuk z O (punkty P, Q), łuk z P, łuk z Q (punkt R),
 *   półprosta OR,
 * - "symetria" – ta sama figura (litera „L” na kratce) odbita w osi albo obrócona o 180° wokół punktu (0, 0):
 *   `rodzaj` "ox" | "oy" | "srodek" | "oba" (lustro w osi OY i obrót naraz – widać, że to różne obrazy); suwak
 *   `postep` (0–100 %) prowadzi przekształcenie; punkt A przeciąga się po kratkach (tylko po prawej stronie osi OY),
 *   współrzędne A i A′ pod rysunkiem; `ukryj` chowa obraz (pytanie przed odpowiedzią),
 * - "foremny" – wielokąt foremny (plik `symetralna-i-dwusieczna-wspolne.tsx`): `n` boków, `pokaz`:
 *   "katy" (kąt wewnętrzny i zewnętrzny), "trojkaty" (podział przekątnymi z jednego wierzchołka na n − 2 trójkąty),
 *   "promienie" (n przystających trójkątów ze środka; `pole1` – pole jednego, `zaznacz` – ile podświetlić),
 *   "osie" (n osi symetrii; `obrot` 0–180° – obrócona kopia: przy parzystym n nakłada się na siebie; `srodek: false`
 *   nie zdradza, czy jest środek symetrii), "plaster" (`ile` płytek wokół wspólnego wierzchołka: suma kątów a 360°).
 * Kolory: akcent – punkt P / figura wyjściowa; fiolet – symetralna, dwusieczna, obrót; niebieski – oś i obraz w lustrze.
 *
 * Elementy (id → YAML `parts`): "odcinek", "punkt", "odleglosci", "symetralna", "cyrkiel", "ramiona", "dwusieczna",
 * "figura", "obraz", "os-symetrii", "srodek-symetrii", "rachunek"; w widoku foremnym: "wielokat", "kat-wewnetrzny",
 * "kat-zewnetrzny", "przekatne", "osie", "obrocony", "plytki".
 * Stan / params: widok, os (pokaż symetralną / dwusieczną), konstrukcja (0–4), r, ab (długość AB), px, py (punkt P
 * przy symetralnej, cm), kat (stopnie), pd, odchyl (odległość P od O i odchylenie od dwusiecznej w stopniach),
 * rodzaj, postep, ukryj, ax, ay (punkt A figury), n, pokaz, obrot, srodek, pole1, zaznacz, ile, jedn.
 */
import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { BOTTOM, Foremny, H, KatProsty, Kreski, Napis, Opis, add, arcPath, clampInt, len, mul, norm, numOr, path, rad, sub, type V } from "./symetralna-i-dwusieczna-wspolne";

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Obsługa przeciągania: `onMove` dostaje położenie wskaźnika w układzie viewBox. */
function useDrag(svgRef: RefObject<SVGSVGElement | null>, onMove: (pt: { x: number; y: number }) => void) {
  const on = useRef(false);
  const stop = () => {
    on.current = false;
  };
  return {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      on.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (!on.current) return;
      const pt = svgPoint(svgRef.current, e.clientX, e.clientY);
      if (pt) onMove(pt);
    },
    onPointerUp: stop,
    onPointerCancel: stop,
    style: { cursor: "grab" },
  };
}

function Punkt({ at, label, color = P.text, r = 5, dx = 12, dy = -12, size = 16 }: { at: V; label?: string; color?: string; r?: number; dx?: number; dy?: number; size?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={at[0]} cy={at[1]} r={r} fill={color} stroke="#0b0a1c" strokeWidth={1.5} />
      {label && (
        <Napis at={[at[0] + dx, at[1] + dy]} color={color} size={size} anchor={dx < 0 ? "end" : dx > 0 ? "start" : "middle"}>
          {label}
        </Napis>
      )}
    </g>
  );
}

/* ───────────────────────── symetralna odcinka ───────────────────────── */

function Symetralna() {
  const scene = useScene();
  const ab = clamp(numOr(useSceneValue<unknown>("ab", 6), 6), 2, 10);
  const pxIn = numOr(useSceneValue<unknown>("px", 0), 0);
  const pyIn = numOr(useSceneValue<unknown>("py", 3), 3);
  const os = !!useSceneValue("os", true);
  const konstrukcja = clampInt(useSceneValue<unknown>("konstrukcja", 0), 0, 4, 0);
  const r = clamp(numOr(useSceneValue<unknown>("r", 4), 4), 1, 6);
  const jedn = String(useSceneValue("jedn", "cm"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;
  const Hs = H - BOTTOM;
  const fs = narrow ? 15.5 : 15;

  const [p, setP] = useState({ x: pxIn, y: pyIn });
  const key = `${pxIn}|${pyIn}|${scene.step}`;
  useEffect(() => setP({ x: pxIn, y: pyIn }), [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const half = ab / 2;
  const xr = half + 2.2;
  const yr = 4.3;
  const u = Math.min((W - 50) / (2 * xr), (Hs - 26) / (2 * yr));
  const ox = W / 2;
  const oy = Hs / 2 + 6;
  const m = (x: number, y: number): V => [ox + x * u, oy - y * u];
  const A = m(-half, 0);
  const B = m(half, 0);
  const S = m(0, 0);
  const Pp = m(p.x, p.y);

  const drag = useDrag(svgRef, (pt) => {
    let x = r1((pt.x - ox) / u);
    const y = clamp(r1((oy - pt.y) / u), -yr + 0.4, yr - 0.4);
    if (Math.abs(x) < 0.2) x = 0;
    x = clamp(x, -xr + 0.4, xr - 0.4);
    setP((s) => (s.x === x && s.y === y ? s : { x, y }));
  });

  const dA = Math.hypot(p.x + half, p.y);
  const dB = Math.hypot(p.x - half, p.y);
  const rowne = p.x === 0;
  const cm = (v: number) => `${liczba(v, 1)} ${jedn}`;
  const przetna = r > half + 1e-9;
  const hC = przetna ? Math.sqrt(r * r - half * half) : 0;
  const Cc = m(0, hC);
  const Dd = m(0, -hC);
  const pokazOs = konstrukcja === 0 ? os : konstrukcja === 4 && przetna;
  const kol = rowne ? P.accent : P.text;

  let line1 = "";
  let line2 = "";
  let c1: string = P.accent;
  if (konstrukcja === 0) {
    line1 = `|PA| = ${cm(dA)}  ${rowne ? "=" : "≠"}  |PB| = ${cm(dB)}`;
    line2 = rowne ? (p.y === 0 ? "P jest środkiem odcinka AB" : "P leży na symetralnej – równo od A i od B") : `P poza symetralną – bliżej do ${dA < dB ? "A" : "B"}`;
    c1 = rowne ? P.accent : P.text;
  } else if (konstrukcja === 1) {
    if (przetna) {
      line1 = `r = ${cm(r)}  >  ${cm(half)}`;
      line2 = "cyrkiel rozwarty szerzej niż połowa AB";
    } else {
      line1 = `r = ${cm(r)} – za mało`;
      line2 = `połowa odcinka AB ma ${cm(half)}`;
      c1 = P.warn;
    }
  } else if (konstrukcja === 2) {
    line1 = "łuk z punktu A";
    line2 = `promień r = ${cm(r)}`;
  } else if (!przetna) {
    line1 = Math.abs(r - half) < 1e-9 ? "łuki tylko się stykają" : "łuki się nie przecinają";
    line2 = Math.abs(r - half) < 1e-9 ? "jeden punkt nie wyznaczy prostej" : `r = ${cm(r)} to za mało – połowa AB ma ${cm(half)}`;
    c1 = P.warn;
  } else if (konstrukcja === 3) {
    line1 = "łuk z punktu B – ten sam promień";
    line2 = "łuki przecinają się w punktach C i D";
  } else {
    line1 = "prosta CD – symetralna odcinka AB";
    line2 = "|CA| = |CB| = |DA| = |DB| = r";
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`} style={{ touchAction: "none" }}>
      {pokazOs && (
        <SvgPart id="symetralna" anchor={[S[0] + 26, m(0, -yr + 0.9)[1]]}>
          <line x1={S[0]} y1={m(0, yr)[1]} x2={S[0]} y2={m(0, -yr)[1]} stroke={P.y} strokeWidth={3} />
          <line x1={S[0]} y1={m(0, yr)[1]} x2={S[0]} y2={m(0, -yr)[1]} stroke="transparent" strokeWidth={18} />
          <KatProsty f={S} p={B} q={m(0, 1)} color={P.y} />
          <Kreski p={A} q={S} color={P.y} />
          <Kreski p={S} q={B} color={P.y} />
          <Punkt at={S} label="S" color={P.y} dx={-12} dy={16} />
        </SvgPart>
      )}

      <SvgPart id="odcinek" anchor={[(A[0] + S[0]) / 2, A[1] + 30]}>
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={P.line} strokeWidth={4} strokeLinecap="round" />
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="transparent" strokeWidth={18} />
        <Punkt at={A} label="A" dx={-12} dy={16} r={6} />
        <Punkt at={B} label="B" dx={12} dy={16} r={6} />
      </SvgPart>

      {konstrukcja >= 1 && (
        <SvgPart id="cyrkiel" anchor={[A[0] + r * u * Math.cos(rad(50)) + 22, A[1] - r * u * Math.sin(rad(50)) - 14]}>
          {konstrukcja === 1 && (
            <g pointerEvents="none">
              <line x1={A[0]} y1={A[1]} x2={A[0] + r * u * Math.cos(rad(50))} y2={A[1] - r * u * Math.sin(rad(50))} stroke={P.accent} strokeWidth={3} strokeLinecap="round" />
              <Napis at={[A[0] + (r * u * Math.cos(rad(50))) / 2 - 12, A[1] - (r * u * Math.sin(rad(50))) / 2 - 8]} color={P.accent} anchor="end" size={fs + 1}>
                {`r = ${cm(r)}`}
              </Napis>
              <line x1={S[0]} y1={S[1] - 9} x2={S[0]} y2={S[1] + 9} stroke={P.text} strokeWidth={2.5} />
              <Napis at={[(A[0] + S[0]) / 2, A[1] + 24]} color={P.muted} size={fs}>
                {`połowa: ${cm(half)}`}
              </Napis>
            </g>
          )}
          {konstrukcja >= 2 && <path d={arcPath(A, r * u, rad(-62), rad(62))} fill="none" stroke={P.accent} strokeWidth={2.5} strokeDasharray="7 5" />}
          {konstrukcja >= 3 && <path d={arcPath(B, r * u, rad(118), rad(242))} fill="none" stroke={P.accent} strokeWidth={2.5} strokeDasharray="7 5" />}
          {konstrukcja >= 3 && przetna && (
            <>
              <Punkt at={Cc} label="C" color={P.accent} dx={14} dy={-10} r={6} />
              <Punkt at={Dd} label="D" color={P.accent} dx={14} dy={12} r={6} />
            </>
          )}
        </SvgPart>
      )}

      {konstrukcja === 0 && (
        <>
          <SvgPart id="odleglosci" anchor={[(A[0] + Pp[0]) / 2 - 24, (A[1] + Pp[1]) / 2 - 24]}>
            <line x1={A[0]} y1={A[1]} x2={Pp[0]} y2={Pp[1]} stroke={kol} strokeWidth={2.5} strokeDasharray={rowne ? undefined : "6 5"} />
            <line x1={B[0]} y1={B[1]} x2={Pp[0]} y2={Pp[1]} stroke={kol} strokeWidth={2.5} strokeDasharray={rowne ? undefined : "6 5"} />
            {len(sub(Pp, A)) > 46 && (
              <Napis at={add(mul(add(A, Pp), 0.5), mul(norm([-(Pp[1] - A[1]), Pp[0] - A[0]]), p.y >= 0 ? -20 : 20))} color={kol} size={fs + 1}>
                {liczba(dA, 1)}
              </Napis>
            )}
            {len(sub(Pp, B)) > 46 && (
              <Napis at={add(mul(add(B, Pp), 0.5), mul(norm([-(Pp[1] - B[1]), Pp[0] - B[0]]), p.y >= 0 ? 20 : -20))} color={kol} size={fs + 1}>
                {liczba(dB, 1)}
              </Napis>
            )}
            {rowne && p.y !== 0 && (
              <>
                <Kreski p={A} q={Pp} n={2} color={P.accent} />
                <Kreski p={B} q={Pp} n={2} color={P.accent} />
              </>
            )}
          </SvgPart>
          <SvgPart id="punkt" anchor={[Pp[0] + 30, Pp[1] + 26]}>
            <circle cx={Pp[0]} cy={Pp[1]} r={16} fill="none" stroke={P.accent} strokeWidth={1.5} strokeDasharray="3 4" pointerEvents="none" />
            <Punkt at={Pp} label="P" color={P.accent} r={9} dx={p.x < 0 ? -16 : 16} dy={p.y >= 0 ? -16 : 18} size={18} />
            <circle cx={Pp[0]} cy={Pp[1]} r={26} fill="transparent" {...drag} />
          </SvgPart>
        </>
      )}

      <Opis W={W} narrow={narrow} line1={line1} line2={line2} color={c1} />
    </SvgStage>
  );
}

/* ───────────────────────── dwusieczna kąta ───────────────────────── */

function Dwusieczna() {
  const scene = useScene();
  const kat = clamp(numOr(useSceneValue<unknown>("kat", 60), 60), 20, 150);
  const pdIn = numOr(useSceneValue<unknown>("pd", 4.6), 4.6);
  const odIn = numOr(useSceneValue<unknown>("odchyl", 0), 0);
  const os = !!useSceneValue("os", true);
  const konstrukcja = clampInt(useSceneValue<unknown>("konstrukcja", 0), 0, 4, 0);
  const jedn = String(useSceneValue("jedn", "cm"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;
  const Hs = H - BOTTOM;
  const fs = narrow ? 15.5 : 15;

  const [st, setSt] = useState({ d: pdIn, o: odIn });
  const key = `${pdIn}|${odIn}|${scene.step}`;
  useEffect(() => setSt({ d: pdIn, o: odIn }), [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const LR = 7;
  const k = rad(kat);
  const e2: V = [Math.cos(k), Math.sin(k)];
  const xmin = Math.min(0, LR * e2[0]) - 0.6;
  const xmax = LR + 0.5;
  const ymin = -0.8;
  const ymax = (kat >= 90 ? LR : LR * e2[1]) + 0.4;
  const u = Math.min((W - 50) / (xmax - xmin), (Hs - 24) / (ymax - ymin), 52);
  const x0 = (W - (xmax - xmin) * u) / 2;
  const y0 = (Hs + (ymax - ymin) * u) / 2 + 4;
  const m = (p: V): V => [x0 + (p[0] - xmin) * u, y0 - (p[1] - ymin) * u];
  const O = m([0, 0]);
  const E1 = m([LR, 0]);
  const E2 = m(mul(e2, LR));

  const ap = clamp(kat / 2 + st.o, 4, kat - 4);
  const naDwusiecznej = Math.abs(ap - kat / 2) < 1e-9;
  const Pm: V = [st.d * Math.cos(rad(ap)), st.d * Math.sin(rad(ap))];
  const Pp = m(Pm);
  const f1: V = Pm[0] >= 0 ? [Pm[0], 0] : [0, 0];
  const t2 = Pm[0] * e2[0] + Pm[1] * e2[1];
  const f2: V = t2 >= 0 ? mul(e2, t2) : [0, 0];
  const d1 = len(sub(Pm, f1));
  const d2 = len(sub(Pm, f2));
  const F1 = m(f1);
  const F2 = m(f2);

  const drag = useDrag(svgRef, (pt) => {
    const v: V = [(pt.x - O[0]) / u, (O[1] - pt.y) / u];
    const d = clamp(r1(len(v)), 1.5, LR - 0.4);
    let o = Math.round((Math.atan2(v[1], v[0]) * 180) / Math.PI - kat / 2);
    if (Math.abs(o) < 3) o = 0;
    o = clamp(o, 4 - kat / 2, kat / 2 - 4);
    setSt((s) => (s.d === d && s.o === o ? s : { d, o }));
  });

  // konstrukcja cyrklem
  const R1 = 3;
  const Pc: V = [R1, 0];
  const Qc = mul(e2, R1);
  const pq = 2 * R1 * Math.sin(k / 2);
  const R2 = 0.8 * pq;
  const dR = R1 * Math.cos(k / 2) + Math.sqrt(R2 * R2 - (pq / 2) ** 2);
  const Rc: V = [dR * Math.cos(k / 2), dR * Math.sin(k / 2)];
  const aP = Math.atan2(Rc[1] - Pc[1], Rc[0] - Pc[0]);
  const aQ = Math.atan2(Rc[1] - Qc[1], Rc[0] - Qc[0]);
  const pokazOs = konstrukcja === 0 ? os : konstrukcja === 4;
  const kol = naDwusiecznej ? P.accent : P.text;
  const cm = (v: number) => `${liczba(v, 1)} ${jedn}`;
  const st2 = (v: number) => `${liczba(v, 1)}°`;

  const TEKST: [string, string][] = [
    ["", ""],
    ["łuk z wierzchołka O", "przecina ramiona w P i Q, więc |OP| = |OQ|"],
    ["łuk z punktu P", "promień większy od połowy odcinka PQ"],
    ["łuk z punktu Q – ten sam promień", "łuki przecinają się w punkcie R"],
    ["półprosta OR – dwusieczna kąta", `${st2(kat)} : 2 = ${st2(kat / 2)}`],
  ];
  let [line1, line2] = TEKST[konstrukcja]!;
  let c1: string = P.accent;
  if (konstrukcja === 0) {
    line1 = `odległości: ${cm(d1)}  ${naDwusiecznej ? "=" : "≠"}  ${cm(d2)}`;
    line2 = naDwusiecznej ? "P leży na dwusiecznej – równo od obu ramion" : "P poza dwusieczną – bliżej jednego ramienia";
    c1 = naDwusiecznej ? P.accent : P.text;
  }
  const bis = (r: number): V => [O[0] + r * Math.cos(k / 2), O[1] - r * Math.sin(k / 2)];

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`} style={{ touchAction: "none" }}>
      <SvgPart id="ramiona" anchor={[(O[0] + E1[0]) / 2 + 40, O[1] + 26]}>
        <line x1={O[0]} y1={O[1]} x2={E1[0]} y2={E1[1]} stroke={P.line} strokeWidth={4} strokeLinecap="round" />
        <line x1={O[0]} y1={O[1]} x2={E2[0]} y2={E2[1]} stroke={P.line} strokeWidth={4} strokeLinecap="round" />
        <line x1={O[0]} y1={O[1]} x2={E1[0]} y2={E1[1]} stroke="transparent" strokeWidth={18} />
        <line x1={O[0]} y1={O[1]} x2={E2[0]} y2={E2[1]} stroke="transparent" strokeWidth={18} />
        <Punkt at={O} label="O" dx={-12} dy={14} r={6} />
        {!pokazOs && (
          <g pointerEvents="none">
            <path d={arcPath(O, 30, 0, k)} fill="none" stroke={P.text} strokeWidth={2.5} />
            {konstrukcja === 0 && <Napis at={[bis(52)[0], bis(52)[1]]} size={fs + 1}>{st2(kat)}</Napis>}
          </g>
        )}
      </SvgPart>

      {pokazOs && (
        <SvgPart id="dwusieczna" anchor={[bis(LR * u - 30)[0], bis(LR * u - 30)[1] + 26]}>
          <line x1={O[0]} y1={O[1]} x2={bis(LR * u)[0]} y2={bis(LR * u)[1]} stroke={P.y} strokeWidth={3} strokeLinecap="round" />
          <line x1={O[0]} y1={O[1]} x2={bis(LR * u)[0]} y2={bis(LR * u)[1]} stroke="transparent" strokeWidth={18} />
          <g pointerEvents="none">
            <path d={arcPath(O, 36, 0, k / 2)} fill="none" stroke={P.y} strokeWidth={2.5} />
            <path d={arcPath(O, 42, k / 2, k)} fill="none" stroke={P.y} strokeWidth={2.5} />
            {kat >= 40 && (
              <>
                <Napis at={[O[0] + 62 * Math.cos(k / 4), O[1] - 62 * Math.sin(k / 4)]} color={P.y} size={fs}>{st2(kat / 2)}</Napis>
                <Napis at={[O[0] + 66 * Math.cos((3 * k) / 4), O[1] - 66 * Math.sin((3 * k) / 4)]} color={P.y} size={fs}>{st2(kat / 2)}</Napis>
              </>
            )}
          </g>
        </SvgPart>
      )}

      {konstrukcja >= 1 && (
        <SvgPart id="cyrkiel" anchor={[m(Rc)[0] + 30, m(Rc)[1] - 6]}>
          <path d={arcPath(O, R1 * u, rad(-9), k + rad(9))} fill="none" stroke={P.accent} strokeWidth={2.5} strokeDasharray="7 5" />
          <Punkt at={m(Pc)} label="P" color={P.accent} dx={4} dy={18} r={6} />
          <Punkt at={m(Qc)} label="Q" color={P.accent} dx={-14} dy={-10} r={6} />
          {konstrukcja >= 2 && <path d={arcPath(m(Pc), R2 * u, aP - 0.4, aP + 0.4)} fill="none" stroke={P.accent} strokeWidth={2.5} strokeDasharray="7 5" />}
          {konstrukcja >= 3 && (
            <>
              <path d={arcPath(m(Qc), R2 * u, aQ - 0.4, aQ + 0.4)} fill="none" stroke={P.accent} strokeWidth={2.5} strokeDasharray="7 5" />
              <Punkt at={m(Rc)} label="R" color={P.accent} dx={14} dy={10} r={6} />
            </>
          )}
        </SvgPart>
      )}

      {konstrukcja === 0 && (
        <>
          <SvgPart id="odleglosci" anchor={[(F1[0] + Pp[0]) / 2 + 26, (F1[1] + Pp[1]) / 2 + 14]}>
            <line x1={Pp[0]} y1={Pp[1]} x2={F1[0]} y2={F1[1]} stroke={kol} strokeWidth={2.5} strokeDasharray={naDwusiecznej ? undefined : "6 5"} />
            <line x1={Pp[0]} y1={Pp[1]} x2={F2[0]} y2={F2[1]} stroke={kol} strokeWidth={2.5} strokeDasharray={naDwusiecznej ? undefined : "6 5"} />
            {Pm[0] >= 0 && d1 * u > 16 && <KatProsty f={F1} p={Pp} q={O} color={kol} s={9} />}
            {t2 >= 0 && d2 * u > 16 && <KatProsty f={F2} p={Pp} q={O} color={kol} s={9} />}
            {d1 * u > 30 && (
              <Napis at={[(Pp[0] + F1[0]) / 2 + 9, (Pp[1] + F1[1]) / 2]} color={kol} size={fs + 1} anchor="start">
                {liczba(d1, 1)}
              </Napis>
            )}
            {d2 * u > 30 && (
              <Napis at={add(mul(add(Pp, F2), 0.5), mul(norm(sub(F2, O)), 20))} color={kol} size={fs + 1}>
                {liczba(d2, 1)}
              </Napis>
            )}
          </SvgPart>
          <SvgPart id="punkt" anchor={[Pp[0] + 32, Pp[1] - 22]}>
            <circle cx={Pp[0]} cy={Pp[1]} r={16} fill="none" stroke={P.accent} strokeWidth={1.5} strokeDasharray="3 4" pointerEvents="none" />
            <Punkt at={Pp} label="P" color={P.accent} r={9} dx={18} dy={14} size={18} />
            <circle cx={Pp[0]} cy={Pp[1]} r={26} fill="transparent" {...drag} />
          </SvgPart>
        </>
      )}

      <Opis W={W} narrow={narrow} line1={line1} line2={line2} color={c1} />
    </SvgStage>
  );
}

/* ───────────────────────── symetria osiowa i środkowa ───────────────────────── */

const FIG: V[] = [
  [0, 0],
  [2, 0],
  [2, -1],
  [1, -1],
  [1, -3],
  [0, -3],
];
type Rodzaj = "ox" | "oy" | "srodek";
const obraz = (kind: Rodzaj, p: V, t: number): V => {
  if (kind === "ox") return [p[0], p[1] * (1 - 2 * t)];
  if (kind === "oy") return [p[0] * (1 - 2 * t), p[1]];
  const a = Math.PI * t;
  return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
};

function Symetria() {
  const scene = useScene();
  const rodzajIn = String(useSceneValue("rodzaj", "oy"));
  const postep = clamp(numOr(useSceneValue<unknown>("postep", 100), 100), 0, 100);
  const ukryj = !!useSceneValue("ukryj", false);
  const axIn = clampInt(useSceneValue<unknown>("ax", 3), 0, 3, 3);
  const ayIn = clampInt(useSceneValue<unknown>("ay", -2), -2, 5, -2);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;
  const Hs = H - BOTTOM;
  const fs = narrow ? 15.5 : 15;
  const tt = useTween([postep / 100], 5, scene.motion > 0)[0]!;

  const [a, setA] = useState({ x: axIn, y: ayIn });
  const key = `${axIn}|${ayIn}|${scene.step}`;
  useEffect(() => setA({ x: axIn, y: ayIn }), [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const G = 6;
  const u = Math.min((W - 36) / (2 * G + 0.7), (Hs - 20) / (2 * G + 0.7));
  const cx = W / 2;
  const cy = Hs / 2 + 4;
  const m = (p: V): V => [cx + p[0] * u, cy - p[1] * u];
  const drag = useDrag(svgRef, (pt) => {
    // punkt A przeciągamy tylko po prawej stronie osi OY (kratki 0…3 w poziomie, −2…5 w pionie)
    const x = clamp(Math.round((pt.x - cx) / u), 0, 3);
    const y = clamp(Math.round((cy - pt.y) / u), -2, 5);
    setA((s) => (s.x === x && s.y === y ? s : { x, y }));
  });

  const oba = rodzajIn === "oba";
  const rodzaj: Rodzaj = rodzajIn === "ox" || rodzajIn === "srodek" ? rodzajIn : "oy";
  const kinds: { kind: Rodzaj; col: string; prim: string }[] = oba
    ? [
        { kind: "oy", col: P.x, prim: "A′" },
        { kind: "srodek", col: P.y, prim: "A″" },
      ]
    : [{ kind: rodzaj, col: rodzaj === "srodek" ? P.y : P.x, prim: "A′" }];
  const Am: V = [a.x, a.y];
  const fig = FIG.map((o) => add(Am, o));
  const done = tt > 0.995;
  const pt = (p: V) => `(${liczba(Math.round(p[0]))}, ${liczba(Math.round(p[1]))})`;
  const osOX = !oba && rodzaj === "ox";
  const osOY = oba || rodzaj === "oy";
  const zeSrodkiem = oba || rodzaj === "srodek";

  let line1 = "";
  let line2 = "";
  let c1: string = P.accent;
  if (ukryj) {
    line1 = `A${pt(Am)} → A′ = ?`;
    line2 = oba ? "lustro czy obrót – czy wyjdzie to samo?" : rodzaj === "ox" ? "odbijamy względem osi OX" : rodzaj === "oy" ? "odbijamy względem osi OY" : "symetria środkowa względem punktu (0, 0)";
    c1 = P.text;
  } else if (!done) {
    line1 = `A${pt(Am)}`;
    line2 = oba ? "z jednej figury powstają dwa obrazy" : rodzaj === "srodek" ? `obrót o ${Math.round(180 * tt)}° wokół punktu S(0, 0)` : "odbicie w osi – jak w lustrze";
    c1 = P.text;
  } else if (oba) {
    line1 = `lustro: ${pt(obraz("oy", Am, 1))}   obrót: ${pt(obraz("srodek", Am, 1))}`;
    line2 = "lustro i obrót o 180° dają różne obrazy";
  } else {
    line1 = `A${pt(Am)} → A′${pt(obraz(rodzaj, Am, 1))}`;
    line2 = rodzaj === "ox" ? "odbicie względem osi OX: zmienia się znak y" : rodzaj === "oy" ? "odbicie względem osi OY: zmienia się znak x" : "względem (0, 0): zmieniają się oba znaki";
  }

  const ticks: number[] = [];
  for (let v = -G; v <= G; v++) ticks.push(v);
  const Ap = m(Am);
  const O = m([0, 0]);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`} style={{ touchAction: "none" }}>
      <g pointerEvents="none">
        {ticks.map((v) => (
          <g key={v}>
            <line x1={m([v, 0])[0]} x2={m([v, 0])[0]} y1={m([0, G])[1]} y2={m([0, -G])[1]} stroke="rgba(242,241,248,0.1)" strokeWidth={1} />
            <line x1={m([-G, 0])[0]} x2={m([G, 0])[0]} y1={m([0, v])[1]} y2={m([0, v])[1]} stroke="rgba(242,241,248,0.1)" strokeWidth={1} />
            {v !== 0 && v % 2 === 0 && (
              <>
                <text x={m([v, 0])[0]} y={O[1] + 16} textAnchor="middle" fontSize={13} fill={P.dim} fontFamily={FONT}>
                  {liczba(v)}
                </text>
                <text x={O[0] - 6} y={m([0, v])[1] + 5} textAnchor="end" fontSize={13} fill={P.dim} fontFamily={FONT}>
                  {liczba(v)}
                </text>
              </>
            )}
          </g>
        ))}
        <line x1={m([-G, 0])[0] - 4} x2={m([G, 0])[0] + 8} y1={O[1]} y2={O[1]} stroke={P.line} strokeWidth={2} />
        <line x1={O[0]} x2={O[0]} y1={m([0, -G])[1] + 4} y2={m([0, G])[1] - 8} stroke={P.line} strokeWidth={2} />
        <text x={m([G, 0])[0] + 4} y={O[1] - 9} textAnchor="end" fontSize={14} fontWeight={700} fill={P.muted} fontFamily={FONT}>
          X
        </text>
        <text x={O[0] + 9} y={m([0, G])[1] + 6} fontSize={14} fontWeight={700} fill={P.muted} fontFamily={FONT}>
          Y
        </text>
      </g>

      {(osOX || osOY) && (
        <SvgPart id="os-symetrii" anchor={osOX ? [m([-G + 1, 0])[0], O[1] - 24] : [O[0] + 24, m([0, G - 1])[1]]}>
          {osOX ? (
            <>
              <line x1={m([-G, 0])[0]} x2={m([G, 0])[0]} y1={O[1]} y2={O[1]} stroke={P.x} strokeWidth={4} />
              <line x1={m([-G, 0])[0]} x2={m([G, 0])[0]} y1={O[1]} y2={O[1]} stroke="transparent" strokeWidth={18} />
            </>
          ) : (
            <>
              <line x1={O[0]} x2={O[0]} y1={m([0, -G])[1]} y2={m([0, G])[1]} stroke={P.x} strokeWidth={4} />
              <line x1={O[0]} x2={O[0]} y1={m([0, -G])[1]} y2={m([0, G])[1]} stroke="transparent" strokeWidth={18} />
            </>
          )}
        </SvgPart>
      )}

      {!ukryj &&
        kinds.map(({ kind, col, prim }) => {
          const img = fig.map((p) => m(obraz(kind, p, tt)));
          const A1 = m(obraz(kind, Am, tt));
          const koniec = m(obraz(kind, Am, 1));
          const naOsi = len(sub(koniec, Ap)) < 1;
          const mid = mul(add(Ap, koniec), 0.5);
          return (
            <SvgPart key={kind} id="obraz" anchor={[img[2]![0], img[2]![1]]}>
              {kind === "srodek" && tt > 0.005 && !done && (
                <path d={arcPath(O, len(sub(Ap, O)), Math.atan2(Am[1], Am[0]), Math.atan2(Am[1], Am[0]) + Math.PI * tt)} fill="none" stroke={col} strokeWidth={1.5} strokeDasharray="4 5" pointerEvents="none" />
              )}
              <path d={path(img)} fill={col} fillOpacity={done ? 0.2 : 0.1} stroke={col} strokeWidth={2.5} strokeLinejoin="round" />
              {tt > 0.005 && <circle cx={A1[0]} cy={A1[1]} r={6} fill={col} stroke="#0b0a1c" strokeWidth={1.5} pointerEvents="none" />}
              {done && !naOsi && (
                <g pointerEvents="none">
                  <line x1={Ap[0]} y1={Ap[1]} x2={koniec[0]} y2={koniec[1]} stroke={col} strokeWidth={1.8} strokeDasharray="5 5" />
                  <Kreski p={Ap} q={mid} color={col} />
                  <Kreski p={mid} q={koniec} color={col} />
                  {kind !== "srodek" && <KatProsty f={mid} p={koniec} q={kind === "ox" ? [mid[0] + 10, mid[1]] : [mid[0], mid[1] - 10]} color={col} s={9} />}
                  <Napis at={[koniec[0] + (koniec[0] < O[0] ? -10 : 10), koniec[1] + (kind === "oy" ? -13 : 15)]} color={col} anchor={koniec[0] < O[0] ? "end" : "start"} size={fs + 1}>
                    {narrow || oba ? prim : `${prim}${pt(obraz(kind, Am, 1))}`}
                  </Napis>
                </g>
              )}
            </SvgPart>
          );
        })}

      {zeSrodkiem && (
        <SvgPart id="srodek-symetrii" anchor={[O[0] - 26, O[1] + 26]}>
          <circle cx={O[0]} cy={O[1]} r={16} fill="transparent" />
          <Punkt at={O} label="S" color={P.y} r={7} dx={10} dy={15} />
        </SvgPart>
      )}

      <SvgPart id="figura" anchor={[m(fig[4]!)[0] + 20, m(fig[4]!)[1] - 16]}>
        <path d={path(fig.map(m))} fill={P.accent} fillOpacity={0.2} stroke={P.accent} strokeWidth={3} strokeLinejoin="round" />
      </SvgPart>
      <SvgPart id="punkt" anchor={[Ap[0] - 28, Ap[1] - 26]}>
        <circle cx={Ap[0]} cy={Ap[1]} r={15} fill="none" stroke={P.accent} strokeWidth={1.5} strokeDasharray="3 4" pointerEvents="none" />
        <Punkt at={Ap} label={narrow ? "A" : `A${pt(Am)}`} color={P.accent} r={8} dx={12} dy={-14} size={fs + 1} />
        <circle cx={Ap[0]} cy={Ap[1]} r={24} fill="transparent" {...drag} />
      </SvgPart>

      <Opis W={W} narrow={narrow} line1={line1} line2={line2} color={c1} />
    </SvgStage>
  );
}

export default function SymetralnaIDwusieczna() {
  const widok = String(useSceneValue("widok", "symetralna"));
  if (widok === "dwusieczna") return <Dwusieczna />;
  if (widok === "symetria") return <Symetria />;
  if (widok === "foremny") return <Foremny />;
  return <Symetralna />;
}
