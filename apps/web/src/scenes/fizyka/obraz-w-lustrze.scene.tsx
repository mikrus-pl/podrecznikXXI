/**
 * Obraz w zwierciadle płaskim (SVG, bez three.js). Widok z boku: pionowe lustro, przed nim przedmiot i oko.
 *
 * Tryb `tryb`:
 * - "swieczka" – świeczka w odległości `d` (10–40 cm, suwak albo przeciąganie świeczki) przed lustrem, oko stoi
 *   30 cm przed lustrem na wysokości 46 cm. Z czubka płomienia A biegną dwa promienie do lustra, odbijają się
 *   (β = α względem normalnej) i wpadają do oka (oko narysowane w powiększeniu). Ich przedłużenia (przerywane)
 *   spotykają się w A′ – dokładnie d za lustrem. Wszystko liczone z geometrii (punkt odbicia = przecięcie
 *   prostej A′–oko z lustrem, co jest równoważne prawu odbicia).
 *   `pokaz` (1–5) odsłania konstrukcję: 1 promienie padające, 2 normalne i promienie odbite, 3 przedłużenia,
 *   4 obraz A′ i odległości, 5 cały obraz (także podstawa świeczki B → B′). `wiecej` – pęk pięciu promieni z A.
 * - "sylwetka" – osoba o wzroście `wzrost` (cm, oczy 10 cm niżej) w odległości `d` (50–200 cm) od lustra.
 *   Promień z czubka głowy i promień ze stóp odbijają się w połowie wysokości między nimi a oczami;
 *   potrzebny kawałek lustra ma wysokość wzrost : 2, niezależnie od `d`. `pokaz` (1–4): 1 promień od głowy,
 *   2 promień od stóp, 3 potrzebny kawałek lustra, 4 obraz osoby za lustrem.
 *
 * Elementy (`parts`): "lustro", "swieczka", "oko", "promienie", "normalne", "przedluzenia", "obraz", "odleglosci"
 * (świeczka); "lustro", "postac", "oko", "promien-glowa", "promien-stopy", "potrzebne-lustro", "obraz" (sylwetka).
 * Stan: tryb, d, pokaz, wiecej, wzrost.
 */
import { useRef, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, clamp, fmt, liczba, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";
import { Label, Mirror, RAY_CSS, Ray, add, arcPath, mul, sub, unit, vec, type V } from "./prawo-odbicia-wspolne";

const H = 440;
/** skala trybu „świeczka” (px na cm): 45 cm w lewo i w prawo od lustra, lustro wysokie na 62 cm */
const swScale = (W: number) => Math.min(5.1, (W - 40) / 95);

/** Przecięcie prostej P–Q z pionową prostą x = X. */
const atX = (P: V, Q: V, X: number): V => {
  const t = (X - P.x) / (Q.x - P.x);
  return vec(X, P.y + (Q.y - P.y) * t);
};

/** Oko widziane z boku, patrzy w stronę `look` (wektor). */
function Oko({ p, look }: { p: V; look: V }) {
  const ang = (Math.atan2(look.y, look.x) * 180) / Math.PI;
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${ang})`}>
      <path d="M-20,0 Q0,-17 18,0 Q0,17 -20,0 Z" fill="#1d1c30" stroke={F.text} strokeWidth={2} />
      <circle cx={6} cy={0} r={7} fill={F.cold} />
      <circle cx={8} cy={0} r={3.4} fill={F.ink} />
    </g>
  );
}

function Swieczka({ base, s, ghost = false }: { base: V; s: number; ghost?: boolean }) {
  const w = Math.max(9, 3.2 * s);
  const hw = 12 * s; // wosk 12 cm
  const fl = 4 * s; // płomień 4 cm
  return (
    <g opacity={ghost ? 0.55 : 1}>
      <rect
        x={base.x - w / 2}
        y={base.y - hw}
        width={w}
        height={hw}
        rx={2}
        fill={ghost ? "none" : "#e9e4d2"}
        stroke={ghost ? F.text : "none"}
        strokeWidth={1.6}
        strokeDasharray={ghost ? "4 4" : undefined}
      />
      <line x1={base.x} y1={base.y - hw} x2={base.x} y2={base.y - hw - 3} stroke={F.dim} strokeWidth={1.5} />
      <path
        d={`M${base.x},${base.y - hw - fl} Q${base.x + w * 0.55},${base.y - hw - fl * 0.35} ${base.x},${base.y - hw} Q${base.x - w * 0.55},${base.y - hw - fl * 0.35} ${base.x},${base.y - hw - fl} Z`}
        fill={ghost ? "none" : F.hot}
        stroke={ghost ? F.hot : "none"}
        strokeWidth={1.6}
        strokeDasharray={ghost ? "3 3" : undefined}
      />
    </g>
  );
}

/* ───────────── świeczka przed lustrem ───────────── */

function TrybSwieczka({ W, d, pokaz, wiecej, dragStart }: { W: number; d: number; pokaz: number; wiecej: boolean; dragStart: (e: RPointerEvent) => void }) {
  const s = swScale(W);
  const Mx = W / 2;
  const baseY = 350;
  const P = (x: number, y: number) => vec(Mx + x * s, baseY - y * s); // cm → ekran
  const D = Math.round(d);
  const A = P(-d, 16);
  const A2 = P(d, 16);
  const B = P(-d, 0.6);
  const B2 = P(d, 0.6);
  const E = P(-30, 46);
  const look = unit(sub(P(0, 24), E));
  const T1 = add(E, vec(0, -13));
  const T2 = add(E, vec(0, 13));
  const M1 = atX(A2, T1, Mx);
  const M2 = atX(A2, T2, Mx);
  const N1 = atX(B2, T1, Mx);
  const N2 = atX(B2, T2, Mx);
  const mirTop = P(0, 62);
  const fan = wiecej ? [6, 18, 30, 42, 54].map((y) => P(0, y)) : [];
  const leftEdge = 10;
  const fanOut = (M: V) => {
    // promień odbity od M leci w kierunku od A′ przez M – przedłużamy go do lewego brzegu (albo blatu)
    const dir = unit(sub(M, A2));
    let t = (M.x - leftEdge) / -dir.x;
    if (dir.y > 0) t = Math.min(t, (baseY - M.y) / dir.y);
    if (dir.y < 0) t = Math.min(t, (M.y - 96) / -dir.y);
    return add(M, mul(dir, t));
  };
  const arcs = pokaz >= 2;
  const fs = 16;

  return (
    <>
      {/* blat i jego obraz */}
      <line x1={0} y1={baseY} x2={Mx} y2={baseY} stroke={F.dim} strokeWidth={2} />
      <line x1={Mx} y1={baseY} x2={W} y2={baseY} stroke={F.dim} strokeWidth={1.5} strokeDasharray="5 6" opacity={0.6} />

      <SvgPart id="lustro" anchor={[Mx + 24, mirTop.y + 16]}>
        <rect x={Mx - 6} y={mirTop.y} width={22} height={baseY - mirTop.y} fill="transparent" />
        <Mirror a={mirTop} b={vec(Mx, baseY)} back={vec(1, 0)} />
      </SvgPart>

      <SvgPart id="swieczka" anchor={[B.x - 26, B.y - 20]}>
        <Swieczka base={vec(B.x, baseY)} s={s} />
        <Label x={A.x - 10} y={A.y - 6} anchor="end" color={F.text} size={fs}>
          A
        </Label>
        {pokaz >= 5 && (
          <Label x={B.x - 10} y={baseY - 12} anchor="end" color={F.text} size={14}>
            B
          </Label>
        )}
        <rect
          x={B.x - 26}
          y={A.y - 16}
          width={52}
          height={baseY - A.y + 20}
          fill="transparent"
          stroke={F.muted}
          strokeWidth={1.2}
          strokeDasharray="3 5"
          rx={10}
          style={{ cursor: "ew-resize", touchAction: "none" }}
          onPointerDown={dragStart}
        />
      </SvgPart>

      <SvgPart id="oko" anchor={[E.x - 30, E.y - 24]}>
        <Oko p={E} look={look} />
      </SvgPart>

      <SvgPart id="promienie" anchor={[(A.x + M1.x) / 2, (A.y + M1.y) / 2 - 22]}>
        {fan.map((M, i) => (
          <g key={`f${i}`}>
            <Ray p={[A, M, fanOut(M)]} width={1.6} opacity={0.55} arrows={pokaz >= 2} />
          </g>
        ))}
        <Ray p={pokaz >= 2 ? [A, M1, T1] : [A, M1]} anim arrowAt={0.5} />
        <Ray p={pokaz >= 2 ? [A, M2, T2] : [A, M2]} anim delay={0.15} arrowAt={0.5} />
        {pokaz >= 5 && (
          <>
            <Ray p={[B, N1, T1]} width={2} opacity={0.8} anim arrowAt={0.5} />
            <Ray p={[B, N2, T2]} width={2} opacity={0.8} anim delay={0.15} arrowAt={0.5} />
          </>
        )}
      </SvgPart>

      {arcs && (
        <SvgPart id="normalne" anchor={[Mx - 52, M2.y + 26]}>
          {[M1, M2].map((M, i) => (
            <line key={i} x1={M.x} y1={M.y} x2={M.x - 46} y2={M.y} stroke={F.text} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.8} />
          ))}
          <path d={arcPath(M1, 40, vec(-1, 0), sub(A, M1))} fill="none" stroke={F.accent} strokeWidth={2.4} />
          <path d={arcPath(M1, 40, vec(-1, 0), sub(T1, M1))} fill="none" stroke={F.accent} strokeWidth={2.4} />
          <path d={arcPath(M2, 28, vec(-1, 0), sub(A, M2))} fill="none" stroke={F.accent} strokeWidth={2} opacity={0.7} />
          <path d={arcPath(M2, 28, vec(-1, 0), sub(T2, M2))} fill="none" stroke={F.accent} strokeWidth={2} opacity={0.7} />
        </SvgPart>
      )}

      {pokaz >= 3 && (
        <SvgPart id="przedluzenia" anchor={[(M1.x + A2.x) / 2, (M1.y + A2.y) / 2 - 24]}>
          <Ray p={[M1, A2]} dashed width={2} color={F.light} opacity={0.8} />
          <Ray p={[M2, A2]} dashed width={2} color={F.light} opacity={0.8} />
          {fan.map((M, i) => (
            <Ray key={i} p={[M, A2]} dashed width={1.4} opacity={0.45} />
          ))}
          {pokaz >= 5 && (
            <>
              <Ray p={[N1, B2]} dashed width={1.6} opacity={0.7} />
              <Ray p={[N2, B2]} dashed width={1.6} opacity={0.7} />
            </>
          )}
        </SvgPart>
      )}

      {pokaz >= 4 && (
        <SvgPart id="obraz" anchor={[A2.x + 28, A2.y + 18]}>
          {pokaz >= 5 && <Swieczka base={vec(B2.x, baseY)} s={s} ghost />}
          <circle cx={A2.x} cy={A2.y} r={5} fill={F.accent} />
          <Label x={A2.x + 10} y={A2.y - 8} anchor="start" color={F.accent} size={fs}>
            A′
          </Label>
          {pokaz >= 5 && (
            <Label x={B2.x + 10} y={baseY - 12} anchor="start" color={F.accent} size={14}>
              B′
            </Label>
          )}
        </SvgPart>
      )}

      {pokaz >= 4 && (
        <SvgPart id="odleglosci" anchor={[Mx - 14, baseY + 46]}>
          {[
            [B.x, Mx],
            [Mx, B2.x],
          ].map(([x1, x2], i) => (
            <g key={i}>
              <path d={`M${x1},${baseY + 16} L${x1},${baseY + 28} M${x1},${baseY + 22} L${x2},${baseY + 22} M${x2},${baseY + 16} L${x2},${baseY + 28}`} stroke={F.muted} strokeWidth={1.6} fill="none" />
              <Label x={(x1! + x2!) / 2} y={baseY + 42} size={15} color={F.text}>
                {`${D} cm`}
              </Label>
            </g>
          ))}
        </SvgPart>
      )}

      {/* odczyt */}
      <Label x={16} y={26} anchor="start" color={F.text} size={15}>
        {`świeczka: ${D} cm przed lustrem`}
      </Label>
      {pokaz >= 4 ? (
        <>
          <Label x={16} y={50} anchor="start" color={F.accent} size={15}>{`obraz: ${D} cm za lustrem`}</Label>
          <Label x={16} y={74} anchor="start" color={F.muted} size={15} weight={500}>{`świeczka – obraz: 2 · ${D} = ${2 * D} cm`}</Label>
        </>
      ) : pokaz >= 3 ? (
        <Label x={16} y={50} anchor="start" color={F.light} size={15} weight={500}>
          przerywane: tu światło nie biegnie
        </Label>
      ) : null}
    </>
  );
}

/* ───────────── zagadka: lustro na całą sylwetkę ───────────── */

function Postac({ x, y0, h, s, ghost = false }: { x: number; y0: number; h: number; s: number; ghost?: boolean }) {
  // proporcje umowne: głowa ok. 1/7,5 wzrostu
  const hh = (h / 7.5) * s;
  const top = y0 - h * s;
  const st = ghost ? { fill: "none", stroke: F.text, strokeDasharray: "5 4", opacity: 0.55 } : { fill: "rgba(174,172,196,0.22)", stroke: F.muted };
  const bw = hh * 0.95;
  return (
    <g strokeWidth={1.8} {...st}>
      <ellipse cx={x} cy={top + hh / 2} rx={hh * 0.38} ry={hh / 2} />
      <rect x={x - bw / 2} y={top + hh * 1.05} width={bw} height={(h * s - hh * 1.05) * 0.5} rx={bw * 0.3} />
      <rect x={x - bw * 0.42} y={top + hh * 1.05 + (h * s - hh * 1.05) * 0.47} width={bw * 0.84} height={(h * s - hh * 1.05) * 0.53} rx={bw * 0.2} />
    </g>
  );
}

function TrybSylwetka({ W, d, h, pokaz }: { W: number; d: number; h: number; pokaz: number }) {
  const s = Math.min(1.45, (W - 50) / 450);
  const Mx = W / 2;
  const baseY = 392;
  const P = (x: number, y: number) => vec(Mx + x * s, baseY - y * s);
  const e = h - 10;
  const top = P(-d, h);
  const foot = P(-d, 0);
  const E = P(-d, e);
  const look = vec(1, 0);
  const Mh = P(0, (h + e) / 2);
  const Mf = P(0, e / 2);
  const top2 = P(d, h);
  const foot2 = P(d, 0);
  const wall = P(0, 200);
  const hr = Math.round(h);
  const lo = (hr - 10) / 2;
  const hi = (2 * hr - 10) / 2;

  return (
    <>
      <line x1={0} y1={baseY} x2={Mx} y2={baseY} stroke={F.dim} strokeWidth={2} />
      <line x1={Mx} y1={baseY} x2={W} y2={baseY} stroke={F.dim} strokeWidth={1.5} strokeDasharray="5 6" opacity={0.6} />

      <SvgPart id="lustro" anchor={[Mx + 22, wall.y + 18]}>
        <rect x={Mx - 6} y={wall.y} width={22} height={baseY - wall.y} fill="transparent" />
        <Mirror a={wall} b={vec(Mx, baseY)} back={vec(1, 0)} />
      </SvgPart>
      {pokaz >= 3 && (
        <SvgPart id="potrzebne-lustro" anchor={[Mx - 22, (Mh.y + Mf.y) / 2]}>
          <line x1={Mx} y1={Mh.y} x2={Mx} y2={Mf.y} stroke={F.accent} strokeWidth={7} strokeLinecap="round" />
          <Label x={Mx + 12} y={Mh.y} anchor="start" size={14} color={F.accent}>{`${liczba(hi, 1)} cm`}</Label>
          <Label x={Mx + 12} y={Mf.y} anchor="start" size={14} color={F.accent}>{`${liczba(lo, 1)} cm`}</Label>
        </SvgPart>
      )}

      <SvgPart id="postac" anchor={[foot.x - 30, foot.y - 40]}>
        <Postac x={foot.x} y0={baseY} h={h} s={s} />
      </SvgPart>
      <SvgPart id="oko" anchor={[E.x - 26, E.y - 20]}>
        <Oko p={E} look={look} />
      </SvgPart>

      <SvgPart id="promien-glowa" anchor={[(top.x + Mh.x) / 2, (top.y + Mh.y) / 2 - 20]}>
        <Ray p={[top, Mh, E]} anim />
        {pokaz >= 4 && <Ray p={[Mh, top2]} dashed width={2} opacity={0.75} />}
      </SvgPart>
      {pokaz >= 2 && (
        <SvgPart id="promien-stopy" anchor={[(foot.x + Mf.x) / 2, (foot.y + Mf.y) / 2 + 22]}>
          <Ray p={[foot, Mf, E]} anim />
          {pokaz >= 4 && <Ray p={[Mf, foot2]} dashed width={2} opacity={0.75} />}
        </SvgPart>
      )}

      {pokaz >= 4 && (
        <SvgPart id="obraz" anchor={[foot2.x + 30, foot2.y - 40]}>
          <Postac x={foot2.x} y0={baseY} h={h} s={s} ghost />
        </SvgPart>
      )}

      {/* odczyt */}
      <Label x={16} y={24} anchor="start" color={F.text} size={15}>{`wzrost ${hr} cm, oczy na ${hr - 10} cm`}</Label>
      <Label x={16} y={47} anchor="start" color={F.muted} size={15} weight={500}>{`od lustra: ${fmt(d / 100, 2)} m`}</Label>
      {pokaz >= 3 && (
        <Label x={16} y={70} anchor="start" color={F.accent} size={15}>{`lustro: ${liczba(hi, 1)} − ${liczba(lo, 1)} = ${liczba(hi - lo, 1)} cm = ${hr} : 2`}</Label>
      )}
    </>
  );
}

/* ───────────── scena ───────────── */

export default function ObrazWLustrze() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "swieczka"));
  const syl = tryb === "sylwetka";
  const dRaw = Number(useSceneValue("d", syl ? 120 : 30)) || 0;
  const dIn = syl ? clamp(dRaw, 50, 200) : clamp(dRaw, 10, 40);
  const pokaz = clamp(Math.round(Number(useSceneValue("pokaz", syl ? 4 : 5)) || 1), 1, 5);
  const wiecej = !!useSceneValue("wiecej", false);
  const wzrost = clamp(Number(useSceneValue("wzrost", 170)) || 170, 120, 190);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 370, 920);
  const dragging = useRef<number | null>(null);
  const [d, h] = useTween([dIn, wzrost], 9, scene.motion > 0 && dragging.current === null);

  const onMove = (e: RPointerEvent) => {
    if (dragging.current !== e.pointerId) return;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p) return;
    const v = Math.round(clamp((W / 2 - p.x) / swScale(W), 10, 40));
    if (v !== Math.round(dIn)) scene.setValue("d", v);
  };
  const dragStart = (e: RPointerEvent) => {
    e.stopPropagation();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    dragging.current = e.pointerId;
  };
  const stop = () => {
    dragging.current = null;
  };

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        syl
          ? `Osoba o wzroście ${Math.round(wzrost)} cm przed lustrem – potrzebne lustro ma ${Math.round(wzrost / 2)} cm`
          : `Świeczka ${Math.round(dIn)} cm przed lustrem i jej obraz ${Math.round(dIn)} cm za lustrem`
      }
      className={scene.motion > 0 ? undefined : "odb-still"}
      onPointerMove={onMove}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <style>{RAY_CSS}</style>
      <g key={`${tryb}|${scene.step}|${pokaz}`}>
        {syl ? (
          <TrybSylwetka W={W} d={d!} h={h!} pokaz={Math.min(pokaz, 4)} />
        ) : (
          <TrybSwieczka W={W} d={d!} pokaz={pokaz} wiecej={wiecej} dragStart={dragStart} />
        )}
      </g>
    </SvgStage>
  );
}
