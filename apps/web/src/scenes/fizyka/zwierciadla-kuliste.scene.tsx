/**
 * Zwierciadła płaskie, wklęsłe i wypukłe – bieg promieni (SVG, bez three.js).
 * zespół: f8
 *
 * Widok z boku: zwierciadło po prawej, światło biegnie z lewej. Zwierciadła kuliste są wycinkami sfery
 * o promieniu R = 20 cm (ognisko w połowie promienia: f = 10 cm), widać łuk ±22° od osi.
 * Każdy promień odbija się DOKŁADNIE według prawa odbicia od normalnej w punkcie padania (normalna zwierciadła
 * kulistego to prosta przez środek krzywizny C) – nic nie jest rysowane „na oko”. Dlatego promienie dalekie od osi
 * przecinają oś trochę bliżej zwierciadła niż ognisko (wiązka ma najwyżej ±6 cm, więc to tylko kilka milimetrów).
 *
 * Źródła (`zrodlo`):
 *   "rownolegle" – siedem promieni równoległych do osi (np. światło dalekiej latarni, Słońca),
 *   "punkt"      – punkt świecący na osi w odległości `odleglosc` (4–24 cm) przed zwierciadłem; promienie biegną
 *                  w różnych kierunkach i trafiają w różne miejsca zwierciadła. Punkt można przeciągać (4–22 cm).
 * Obraz punktu (znacznik) liczony w przybliżeniu przyosiowym: 1/s + 1/s' = 1/f (f = +10 cm wklęsłe, −10 cm
 * wypukłe, płaskie – obraz tak samo daleko za zwierciadłem). Obraz rzeczywisty: promienie naprawdę się
 * przecinają przed zwierciadłem; pozorny: przecinają się tylko przedłużenia (przerywane) za zwierciadłem.
 * `normalne` – normalne w punktach padania i kąty α, β dla najwyższego promienia.
 *
 * Elementy (id → YAML `parts`): "zwierciadlo", "os", "ognisko", "srodek", "ogniskowa", "promienie",
 *   "przedluzenia", "zrodlo", "obraz".
 * Stan (`controls` / `state` / `params`):
 *   zwierciadlo "plaskie" | "wklesle" | "wypukle" (domyślnie "wklesle")
 *   zrodlo      "rownolegle" | "punkt" (domyślnie "rownolegle")
 *   Widać 24 cm przed zwierciadłem i 12 cm za nim; obraz dalej – napis „(poza rysunkiem)”.
 *   odleglosc   4–22 cm, punkt świecący (domyślnie 15)
 *   normalne    bool (domyślnie false)
 *   oznaczenia  bool – F, C i ogniskowa (domyślnie true)
 */
import { useRef, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Arrowhead, Label, add, angleDeg, arcPath, mul, pts, reflect, sub, unit, vec, type V } from "./prawo-odbicia-wspolne";
import { F, FONT, clamp, fmt, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";

const H = 460;
const R = 20; // cm
const FOK = R / 2;
const TH_MAX = (22 * Math.PI) / 180;
const HM = R * Math.sin(TH_MAX); // pół wysokości zwierciadła [cm]
const LEWO = 24; // cm przed zwierciadłem widoczne na rysunku
const PRAWO = 12; // cm za zwierciadłem
const WIAZKA = [-6, -4, -2, 0, 2, 4, 6];

type Rodzaj = "plaskie" | "wklesle" | "wypukle";

/** Punkt zwierciadła na wysokości h [cm] (układ: x w prawo od wierzchołka, y w górę). */
function punktLustra(r: Rodzaj, h: number): V {
  if (r === "plaskie") return vec(0, h);
  const w = Math.sqrt(R * R - h * h);
  return r === "wklesle" ? vec(-R + w, h) : vec(R - w, h);
}
function srodek(r: Rodzaj): V | null {
  return r === "wklesle" ? vec(-R, 0) : r === "wypukle" ? vec(R, 0) : null;
}
function normalna(r: Rodzaj, p: V): V {
  const c = srodek(r);
  return c ? unit(sub(p, c)) : vec(-1, 0);
}

export default function ZwierciadlaKuliste() {
  const scene = useScene();
  const rIn = String(useSceneValue("zwierciadlo", "wklesle"));
  const rodzaj: Rodzaj = rIn === "plaskie" || rIn === "wypukle" ? rIn : "wklesle";
  const zrodlo = String(useSceneValue("zrodlo", "rownolegle")) === "punkt" ? "punkt" : "rownolegle";
  const s = clamp(Number(useSceneValue("odleglosc", 15)) || 15, 4, 22);
  const normalne = !!useSceneValue("normalne", false);
  const oznaczenia = useSceneValue<unknown>("oznaczenia", true) !== false;

  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 860, 760);
  const k = Math.min(16, (W - 28) / (LEWO + PRAWO)); // px na cm
  const x0 = (W - (LEWO + PRAWO) * k) / 2;
  const xV = x0 + LEWO * k;
  const yA = 236;
  const P = (p: V): V => vec(xV + p.x * k, yA - p.y * k); // cm → ekran
  const daleko = 70; // cm – długość promienia odbitego

  /* ── promienie ── */
  const zrodloPt = vec(-s, 0);
  const promienie = WIAZKA.map((h) => {
    const Hp = punktLustra(rodzaj, h);
    const start = zrodlo === "punkt" ? zrodloPt : vec(-LEWO - 2, h);
    const d = unit(sub(Hp, start));
    // normalna po stronie, z której pada światło (dla wklęsłego – od zwierciadła w stronę środka C)
    const n0 = normalna(rodzaj, Hp);
    const n = rodzaj === "wklesle" ? mul(n0, -1) : n0;
    const r = reflect(d, n);
    return { start, Hp, d, n, r };
  });

  /* ── obraz (przybliżenie przyosiowe) ── */
  const f = rodzaj === "wklesle" ? FOK : rodzaj === "wypukle" ? -FOK : Infinity;
  let obraz: { x: number; rzeczywisty: boolean } | null = null;
  let bezObrazu = false;
  if (zrodlo === "punkt") {
    const odwr = (Number.isFinite(f) ? 1 / f : 0) - 1 / s;
    if (Math.abs(odwr) < 1e-3) bezObrazu = true;
    else {
      const sp = 1 / odwr; // > 0: przed zwierciadłem (rzeczywisty)
      obraz = { x: -sp, rzeczywisty: sp > 0 };
    }
  }
  const pozorne = (zrodlo === "punkt" && obraz !== null && !obraz.rzeczywisty) || (zrodlo === "rownolegle" && rodzaj === "wypukle");
  const obrazWidac = obraz !== null && obraz.x > -LEWO && obraz.x < PRAWO;

  /* ── przeciąganie punktu ── */
  const svgRef = useRef<SVGSVGElement | null>(null);
  const onDown = (e: RPointerEvent<SVGGElement>) => {
    svgRef.current = (e.currentTarget as SVGGElement).ownerSVGElement;
    (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<SVGGElement>) => {
    if (!(e.currentTarget as SVGGElement).hasPointerCapture(e.pointerId)) return;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p) return;
    const v = Math.round(clamp((xV - p.x) / k, 4, 22));
    if (v !== s) scene.setValue("odleglosc", v);
  };

  /* ── zwierciadło ── */
  const luk: V[] = Array.from({ length: 41 }, (_, i) => punktLustra(rodzaj, -HM + (2 * HM * i) / 40)).map(P);
  const kreski = Array.from({ length: 13 }, (_, i) => {
    const h = -HM + (2 * HM * i) / 12;
    const p = P(punktLustra(rodzaj, h));
    return `M${p.x.toFixed(1)},${p.y.toFixed(1)} l10,-7`;
  });
  const C = srodek(rodzaj);

  const nazwa = rodzaj === "plaskie" ? "zwierciadło płaskie" : rodzaj === "wklesle" ? "zwierciadło wklęsłe" : "zwierciadło wypukłe";
  let opis = "";
  if (zrodlo === "rownolegle") {
    opis =
      rodzaj === "wklesle"
        ? "promienie odbite skupiają się w ognisku"
        : rodzaj === "wypukle"
          ? "promienie odbite rozchodzą się"
          : "promienie odbite nadal są równoległe";
  } else if (bezObrazu) opis = "punkt w ognisku: promienie odbite są równoległe";
  else if (obraz) {
    const odl = fmt(Math.abs(obraz.x), 1).replace(",0", "");
    opis = obraz.rzeczywisty ? `obraz rzeczywisty ${odl} cm przed zwierciadłem` : `obraz pozorny ${odl} cm za zwierciadłem`;
  }

  // kąty dla najwyższego promienia
  const gora = promienie[promienie.length - 1]!;
  const alfa = angleDeg(mul(gora.d, -1), gora.n);
  const beta = angleDeg(gora.r, gora.n);
  const Hs = P(gora.Hp);
  const nEkran = vec(gora.n.x, -gora.n.y);
  const dEkran = vec(gora.d.x, -gora.d.y);
  const rEkran = vec(gora.r.x, -gora.r.y);

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${nazwa}: bieg promieni`}>
      {/* oś optyczna */}
      <SvgPart id="os" anchor={[x0 + 30, yA - 22]}>
        <line x1={x0 - 10} y1={yA} x2={W - 6} y2={yA} stroke={F.dim} strokeWidth={1.5} strokeDasharray="10 6" />
      </SvgPart>

      {/* przedłużenia (obraz pozorny) */}
      {pozorne && (
        <SvgPart id="przedluzenia" anchor={[xV + 6 * k, yA - 7 * k]}>
          {promienie.map((q, i) => {
            const a = P(q.Hp);
            const b = P(add(q.Hp, mul(q.r, -40)));
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.light} strokeWidth={1.6} strokeDasharray="6 6" opacity={0.6} />;
          })}
        </SvgPart>
      )}

      {/* promienie */}
      <SvgPart id="promienie" anchor={[x0 + 40, yA - 7 * k - 16]}>
        {promienie.map((q, i) => {
          const a = P(q.start);
          const b = P(q.Hp);
          const c = P(add(q.Hp, mul(q.r, daleko)));
          return (
            <g key={i}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.light} strokeWidth={2.2} />
              <Arrowhead p={vec((a.x + b.x * 2) / 3, (a.y + b.y * 2) / 3)} d={sub(b, a)} size={8} />
              <line x1={b.x} y1={b.y} x2={c.x} y2={c.y} stroke={F.light} strokeWidth={2.2} opacity={0.85} />
              <Arrowhead p={add(b, mul(unit(sub(c, b)), 5 * k))} d={sub(c, b)} size={8} />
            </g>
          );
        })}
      </SvgPart>

      {/* normalne i kąty */}
      {normalne && (
        <g pointerEvents="none">
          {promienie.map((q, i) => {
            const a = P(add(q.Hp, mul(q.n, 4)));
            const b = P(add(q.Hp, mul(q.n, -1.2)));
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.muted} strokeWidth={1.3} strokeDasharray="4 4" />;
          })}
          <path d={arcPath(Hs, 30, mul(dEkran, -1), nEkran)} fill="none" stroke={F.accent} strokeWidth={2} />
          <path d={arcPath(Hs, 40, nEkran, rEkran)} fill="none" stroke={F.mint} strokeWidth={2} />
          <Label x={Hs.x - 58} y={Hs.y - 40} color={F.accent} size={15}>{`α = ${Math.round(alfa)}°`}</Label>
          <Label x={Hs.x - 58} y={Hs.y - 20} color={F.mint} size={15}>{`β = ${Math.round(beta)}°`}</Label>
        </g>
      )}

      {/* zwierciadło */}
      <SvgPart id="zwierciadlo" anchor={[xV + 26, yA - HM * k - 10]}>
        <path d={kreski.join(" ")} stroke={F.muted} strokeWidth={1.4} fill="none" />
        <polyline points={pts(luk)} fill="none" stroke="#dfe6ff" strokeWidth={4} strokeLinecap="round" />
      </SvgPart>

      {/* oznaczenia: ognisko, środek, ogniskowa */}
      {oznaczenia && rodzaj !== "plaskie" && (
        <>
          <SvgPart id="ognisko" anchor={[xV + (rodzaj === "wklesle" ? -FOK : FOK) * k, yA + 30]}>
            <circle cx={xV + (rodzaj === "wklesle" ? -FOK : FOK) * k} cy={yA} r={5.5} fill={F.accent} />
            <Label x={xV + (rodzaj === "wklesle" ? -FOK : FOK) * k} y={yA - 18} color={F.accent} size={16}>
              F
            </Label>
          </SvgPart>
          {C && C.x > -LEWO && C.x < PRAWO && (
            <SvgPart id="srodek" anchor={[xV + C.x * k, yA + 30]}>
              <circle cx={xV + C.x * k} cy={yA} r={4.5} fill={F.muted} />
              <Label x={xV + C.x * k} y={yA - 18} color={F.muted} size={16}>
                C
              </Label>
            </SvgPart>
          )}
          <SvgPart id="ogniskowa" anchor={[xV + (rodzaj === "wklesle" ? -FOK / 2 : FOK / 2) * k, yA + 70]}>
            {(() => {
              const xa = xV;
              const xb = xV + (rodzaj === "wklesle" ? -FOK : FOK) * k;
              const y = yA + HM * k + 26;
              return (
                <g>
                  <path d={`M${xa},${y - 8} L${xa},${y} L${xb},${y} L${xb},${y - 8}`} fill="none" stroke={F.accent} strokeWidth={1.6} />
                  <Label x={(xa + xb) / 2} y={y + 16} color={F.accent} size={15}>
                    {`f = ${FOK} cm`}
                  </Label>
                </g>
              );
            })()}
          </SvgPart>
        </>
      )}

      {/* punkt świecący */}
      {zrodlo === "punkt" && (
        <SvgPart id="zrodlo" anchor={[P(zrodloPt).x, yA + 34]}>
          <g
            role="slider"
            aria-label="Punkt świecący – przeciągnij w lewo albo w prawo"
            aria-valuenow={s}
            style={{ cursor: "grab", touchAction: "none" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={(e) => (e.currentTarget as SVGGElement).releasePointerCapture(e.pointerId)}
          >
            <circle cx={P(zrodloPt).x} cy={yA} r={20} fill="transparent" />
            <circle cx={P(zrodloPt).x} cy={yA} r={8} fill="#fff4c7" stroke={F.light} strokeWidth={2} />
          </g>
          <Label x={P(zrodloPt).x} y={yA - 22} color={F.text} size={15}>
            {`${s} cm`}
          </Label>
        </SvgPart>
      )}

      {/* obraz */}
      {obraz && obrazWidac && (
        <SvgPart id="obraz" anchor={[xV + obraz.x * k, yA - 40]}>
          <circle
            cx={xV + obraz.x * k}
            cy={yA}
            r={8}
            fill={obraz.rzeczywisty ? F.accent : "none"}
            stroke={F.accent}
            strokeWidth={2.5}
            strokeDasharray={obraz.rzeczywisty ? undefined : "4 3"}
          />
          <Label x={xV + obraz.x * k} y={yA + 24} color={F.accent} size={15}>
            obraz
          </Label>
        </SvgPart>
      )}

      {/* opis */}
      <g pointerEvents="none" fontFamily={FONT}>
        <text x={14} y={30} fontSize={18} fontWeight={600} fill={F.text}>
          {nazwa}
        </text>
        <text x={14} y={H - 16} fontSize={16} fill={F.accent}>
          {opis}
        </text>
      </g>
      {zrodlo === "punkt" && obraz && !obrazWidac && (
        <text x={14} y={H - 40} fontSize={15} fill={F.muted} fontFamily={FONT}>
          (poza rysunkiem)
        </text>
      )}
    </SvgStage>
  );
}
