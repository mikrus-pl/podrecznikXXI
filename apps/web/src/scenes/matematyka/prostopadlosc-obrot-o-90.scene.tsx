/**
 * Prostopadłość prostych przez obrót o 90° (SVG) – zespół: M3 (matematyka LO kl. III, lekcja „Proste równoległe
 * i prostopadłe”). Dlaczego a₁ · a₂ = −1?
 *
 * Prosta k przechodzi przez O = (0, 0) i wierzchołek (p, q) „schodka”: p kratek w prawo (błękitny), q kratek w górę
 * (fioletowy), więc a₁ = q/p. Suwak `obrot` (albo przycisk w scenie) obraca cały schodek wokół O o 0–90° przeciwnie
 * do ruchu wskazówek zegara. Po obrocie o 90°: krok „w prawo” staje się krokiem „w górę” (+p), a krok „w górę” –
 * krokiem „w lewo” (−q). Obrócona przeciwprostokątna leży na prostej l ⟂ k o nachyleniu a₂ = p/(−q) = −1/a₁,
 * stąd a₁ · a₂ = −1. Wierzchołek (p, q) przeciąga się po kratkach (albo suwakami p, q). Dla q = 0 prosta k jest
 * pozioma, l – pionowa (bez współczynnika kierunkowego), co scena mówi wprost. Liczby i ułamki liczone z p i q.
 *
 * Kolory: błękit (P.x) – krok poziomy p, fiolet (P.y) – krok pionowy q (te same kolory po obrocie), biel – prosta k,
 * akcent – prosta l i wynik a₁ · a₂, przerywany łuk – droga obrotu.
 *
 * Elementy (id → YAML `parts`): "prosta-k", "prosta-l", "trojkat", "obrocony", "luk", "kat-prosty", "punkt", "przycisk".
 * Stan (`params` / `state` / `controls`): p (1–5, domyślnie 3), q (−4…5, domyślnie 2), obrot (0–90, stopnie;
 * w lekcji jako suwak, bo przycisk w scenie go przestawia).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Btn, Label, RAD, RightMark, arcPath } from "./trygonometria-trojkata-wspolne";
import { Siatka, Uchwyt, clamp, num, osie, useDrag } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
/** Ułamek skrócony z minusem z przodu: 2/3, −3/2, 4, −1/4. */
function ulamek(l: number, m: number): string {
  if (m === 0) return "—";
  const g = gcd(Math.abs(l), Math.abs(m)) || 1;
  let a = l / g;
  let b = m / g;
  if (b < 0) {
    a = -a;
    b = -b;
  }
  const s = b === 1 ? String(Math.abs(a)) : `${Math.abs(a)}/${b}`;
  return (a < 0 ? "−" : "") + s;
}
/** Liczba całkowita do zapisu „p/(−q)”: ujemna w nawiasie. */
const wNaw = (v: number) => (v < 0 ? `(−${Math.abs(v)})` : String(v));

export default function ProstopadloscObrotO90() {
  const scene = useScene();
  const pIn = clamp(Math.round(num(useSceneValue<unknown>("p", 3), 3)), 1, 5);
  const qIn = clamp(Math.round(num(useSceneValue<unknown>("q", 2), 2)), -4, 5);
  const obrIn = clamp(num(useSceneValue<unknown>("obrot", 0), 0), 0, 90);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? 380 : 440;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;
  const [p, q, th] = useTween([pIn, qIn, obrIn], 5, scene.motion > 0) as [number, number, number];

  const box = { x: 20, y: narrow ? 82 : 94, w: W - 36, h: 0 };
  box.h = H - 20 - box.y;
  const o = osie(box, -5.6, 5.8, -4.6, 5.8, true);
  const { X, Y } = o;
  const t = th * RAD;
  const rot = (x: number, y: number): [number, number] => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)];
  const R0: [number, number] = rot(p, 0);
  const A0: [number, number] = rot(p, q);
  const pelny = obrIn > 89.999;
  const poziom = qIn === 0;

  /* przeciąganie wierzchołka (p, q) po kratkach */
  const drag = useDrag(svgRef, (pt) => {
    const np = clamp(Math.round(o.odX(pt.x)), 1, 5);
    const nq = clamp(Math.round(o.odY(pt.y)), -4, 5);
    if (np !== pIn) scene.setValue("p", np);
    if (nq !== qIn) scene.setValue("q", nq);
  });

  /* proste przez O: punkt na prostej w kierunku (dx, dy), przycięty do wykresu */
  const linia = (dx: number, dy: number) => {
    const L = Math.hypot(dx, dy) || 1;
    const k = 14 / L;
    return { x1: X(-dx * k), y1: Y(-dy * k), x2: X(dx * k), y2: Y(dy * k) };
  };
  const lk = linia(p, q);
  // podpis prostej l nad obróconym wierzchołkiem, ale w obrębie wykresu
  const lS = Math.min(1.45, (o.y1 - 0.4) / Math.max(0.5, Math.abs(rot(p, q)[1])), (o.x1 - 0.4) / Math.max(0.5, Math.abs(rot(p, q)[0])));
  const ll = linia(A0[0], A0[1]);

  /* nagłówek */
  const a1 = ulamek(qIn, pIn);
  const qp = `${qIn < 0 ? "−" : ""}${Math.abs(qIn)}/${pIn}`;
  const w1 = { t: `k: a₁ = q/p = ${qp}${a1 !== qp ? ` = ${a1}` : ""}`, c: P.text };
  let w2: { t: string; c: string } = { t: obrIn < 0.5 ? "Obróć schodek o 90° wokół punktu O" : `obrót o ${Math.round(obrIn)}°`, c: P.muted };
  let w3: { t: string; c: string } = { t: "", c: P.accent };
  if (pelny) {
    if (poziom) {
      w2 = { t: "l: pionowa (x = 0) – nie ma współczynnika a₂", c: P.warn };
      w3 = { t: "pozioma ⟂ pionowa – wzór a₁ · a₂ = −1 tu nie działa", c: P.warn };
    } else {
      const a2 = ulamek(pIn, -qIn);
      w2 = { t: `l: a₂ = p/(−q) = ${pIn}/${wNaw(-qIn)} = ${a2}`, c: P.accent };
      w3 = { t: `a₁ · a₂ = ${a1} · ${a2.startsWith("−") ? `(${a2})` : a2} = −1`, c: P.accent };
    }
  }

  /* kąt prosty przy O (po pełnym obrocie) */
  const dk: [number, number] = [p / Math.hypot(p, q), -q / Math.hypot(p, q)];
  const dl: [number, number] = [-dk[1], dk[0]];
  const rApex = Math.hypot(p, q);
  const a0 = Math.atan2(q, p) / RAD;

  /* podpisy kroków */
  const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const mPoz = mid([0, 0], R0);
  const mPion = mid(R0, A0);
  const opisPoz = th < 45 ? `${pIn} w prawo` : `${pIn} w górę`;
  const opisPion = th < 45 ? `${Math.abs(qIn)} w ${qIn >= 0 ? "górę" : "dół"}` : `${Math.abs(qIn)} w ${qIn >= 0 ? "lewo" : "prawo"}`;
  const bw = narrow ? 132 : 150;
  const bx = box.x + box.w - bw - 6;
  const by = box.y + box.h - 48;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Prosta k o nachyleniu ${qIn}/${pIn} i jej obrót o ${Math.round(obrIn)} stopni`}>
      <Siatka o={o} krokX={1} krokY={1} fs={fs - 1} liczbyX={!narrow} liczbyY={!narrow} />
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={narrow ? 24 : 27} fontSize={fs + 1} fontWeight={700} fill={w1.c}>
          {w1.t}
        </text>
        <text x={14} y={narrow ? 46 : 51} fontSize={fs} fontWeight={pelny ? 700 : 500} fill={w2.c}>
          {w2.t}
        </text>
        <text x={14} y={narrow ? 68 : 75} fontSize={fs} fontWeight={700} fill={w3.c}>
          {w3.t}
        </text>
      </g>

      {/* prosta k */}
      <SvgPart id="prosta-k" anchor={[X(-p * 1.3) - 4, Y(-q * 1.3) + 22]}>
        <line {...lk} stroke={P.line} strokeWidth={2.4} />
        <Label x={X(-p * 1.25)} y={Y(-q * 1.25) - 14} size={fs} weight={700}>
          k
        </Label>
      </SvgPart>

      {/* prosta l (obrócona) */}
      {th > 0.5 && (
        <SvgPart id="prosta-l" anchor={[X(A0[0] * lS) - 30, Y(A0[1] * lS)]}>
          <line {...ll} stroke={P.accent} strokeWidth={2.4} strokeDasharray={pelny ? undefined : "8 6"} />
          <Label x={X(A0[0] * lS) + 14} y={Y(A0[1] * lS)} size={fs} weight={700} color={P.accent}>
            l
          </Label>
        </SvgPart>
      )}

      {/* łuk obrotu */}
      {th > 0.5 && (
        <SvgPart id="luk" anchor={[X(rApex * Math.cos((a0 + th / 2) * RAD)) + 24, Y(rApex * Math.sin((a0 + th / 2) * RAD)) - 20]}>
          <path d={arcPath(X(0), Y(0), rApex * (X(1) - X(0)), a0, a0 + th)} fill="none" stroke={P.muted} strokeWidth={1.6} strokeDasharray="4 5" />
          <Label x={X(rApex * 1.12 * Math.cos((a0 + th / 2) * RAD))} y={Y(rApex * 1.12 * Math.sin((a0 + th / 2) * RAD))} size={fs - 1} color={P.muted}>
            {`${Math.round(th)}°`}
          </Label>
        </SvgPart>
      )}

      {/* schodek wyjściowy */}
      <SvgPart id="trojkat" anchor={[X(p) + 26, Y(0) + 24]}>
        <path d={`M${X(0)},${Y(0)} L${X(p)},${Y(0)} L${X(p)},${Y(q)} Z`} fill={P.text} fillOpacity={0.05} stroke="none" />
        <line x1={X(0)} y1={Y(0)} x2={X(p)} y2={Y(0)} stroke={P.x} strokeWidth={4} strokeOpacity={th > 0.5 ? 0.45 : 1} strokeLinecap="round" />
        <line x1={X(p)} y1={Y(0)} x2={X(p)} y2={Y(q)} stroke={P.y} strokeWidth={4} strokeOpacity={th > 0.5 ? 0.45 : 1} strokeLinecap="round" />
        {th < 0.5 && (
          <>
            <Label x={X(p / 2)} y={Y(0) + (q >= 0 ? 16 : -14)} size={fs - 1} color={P.x} weight={700}>
              {`${pIn} w prawo`}
            </Label>
            <Label x={X(p) + 10} y={Y(q / 2)} size={fs - 1} color={P.y} anchor="start" weight={700}>
              {`${Math.abs(qIn)} w ${qIn >= 0 ? "górę" : "dół"}`}
            </Label>
          </>
        )}
      </SvgPart>

      {/* schodek obrócony */}
      {th > 0.5 && (
        <SvgPart id="obrocony" anchor={[X(A0[0]) - 28, Y(A0[1]) + 30]}>
          <path d={`M${X(0)},${Y(0)} L${X(R0[0])},${Y(R0[1])} L${X(A0[0])},${Y(A0[1])} Z`} fill={P.accent} fillOpacity={0.08} stroke="none" />
          <line x1={X(0)} y1={Y(0)} x2={X(R0[0])} y2={Y(R0[1])} stroke={P.x} strokeWidth={4} strokeLinecap="round" />
          <line x1={X(R0[0])} y1={Y(R0[1])} x2={X(A0[0])} y2={Y(A0[1])} stroke={P.y} strokeWidth={4} strokeLinecap="round" />
          {pelny && (
            <>
              <Label x={X(mPoz[0]) + 10} y={Y(mPoz[1])} size={fs - 1} color={P.x} anchor="start" weight={700}>
                {opisPoz}
              </Label>
              {!poziom && (
                <Label x={X(mPion[0])} y={Y(mPion[1]) - 14} size={fs - 1} color={P.y} weight={700}>
                  {opisPion}
                </Label>
              )}
            </>
          )}
          <circle cx={X(A0[0])} cy={Y(A0[1])} r={5.5} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
        </SvgPart>
      )}

      {/* kąt prosty między k i l */}
      {pelny && (
        <SvgPart id="kat-prosty" anchor={[X(0) + (dk[0] + dl[0]) * 34, Y(0) + (dk[1] + dl[1]) * 34]}>
          <RightMark x={X(0)} y={Y(0)} d1={dk} d2={dl} size={16} color={P.accent} />
        </SvgPart>
      )}

      {/* wierzchołek (p, q) do przeciągania */}
      <SvgPart id="punkt" anchor={[X(p) + 30, Y(q) - 26]}>
        <g {...drag}>
          <Uchwyt x={X(p)} y={Y(q)} kolor={P.text} r={7} />
        </g>
        <Label x={X(p) + 14} y={Y(q) - 16} size={fs - 1} anchor="start" weight={700}>
          {`(${pIn}, ${qIn < 0 ? "−" : ""}${Math.abs(qIn)})`}
        </Label>
      </SvgPart>

      <SvgPart id="przycisk" anchor={[bx - 16, by + 20]}>
        <Btn
          x={bx}
          y={by}
          w={bw}
          label={obrIn > 45 ? "Cofnij obrót" : "Obróć o 90°"}
          aria={obrIn > 45 ? "Cofnij obrót schodka" : "Obróć schodek o 90 stopni"}
          size={fs - 1}
          on={obrIn > 45}
          onClick={() => scene.setValue("obrot", obrIn > 45 ? 0 : 90)}
        />
      </SvgPart>
    </SvgStage>
  );
}
