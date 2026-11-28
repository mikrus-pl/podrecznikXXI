/**
 * Koło i okrąg: sznurek, detektor punktu, cięciwa i cyrkiel (SVG, kl. IV).
 *
 * Tryby (`tryb`):
 *   "sznurek" – środek S i napięty sznurek długości r; kreda obchodzi środek (`obrot` 0–360, suwak albo przeciąganie
 *               kredy) i rysuje okrąg. `promienie`: kilka sznurków naraz – wszystkie tej samej długości. `kolo`: zamalowane
 *               wnętrze razem z brzegiem – koło.
 *   "punkt"   – detektor: przeciągany punkt (litera `litera`) i jego odległość od S porównana z promieniem:
 *               mniejsza – wnętrze koła, równa – okrąg (i koło), większa – na zewnątrz. Położenie startowe: `odl` (cm),
 *               `kier` (stopnie); przeciąganie nie zapisuje się w stanie (każdy krok zaczyna od swojego punktu).
 *   "cieciwa" – cięciwa AB w odległości `h` od środka (suwak albo przeciąganie): im bliżej środka, tym dłuższa;
 *               przy h = 0 to średnica d = 2 · r (dwa promienie w jednej linii). Przerywana średnica dla porównania.
 *   "cyrkiel" – cyrkiel z góry: rozwartość (`rozwartosc`, cm) odmierzona na linijce to promień; `obrot` rysuje okrąg.
 *               `srednica` (param): zadanie „narysuj okrąg o średnicy d” – rozwartość d : 2 jest dobra, d – pułapka.
 *
 * Elementy (id → YAML `parts`): srodek, promien, okrag, kolo, punkt, odleglosc, cieciwa, srednica, cyrkiel, linijka, odczyt.
 * Stan: tryb, r (promień, domyślnie 4), jedn ("cm" | "m"), obrot (0–360), kolo, okrag, promienie,
 *   odl, kier, litera (punkt), h (cieciwa), rozwartosc, srednica (cyrkiel).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { Heading, Pill, arcPath, clamp, dirDeg, dist, polar, useSmooth, useStepLocal, useSvgDrag, type Pt } from "./kat-obrot-wspolne";

const H = 440;

export default function KoloIOkrag() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "punkt"));
  const tryb = (["sznurek", "punkt", "cieciwa", "cyrkiel"] as const).find((t) => t === trybRaw) ?? "punkt";
  const r = clamp(Number(useSceneValue("r", tryb === "sznurek" ? 2 : 4)) || 4, 0.5, 8);
  const jedn = String(useSceneValue("jedn", tryb === "sznurek" ? "m" : "cm"));
  const obrotTarget = clamp(Number(useSceneValue("obrot", 360)), 0, 360);
  const kolo = Boolean(useSceneValue("kolo", tryb === "punkt"));
  const okrag = Boolean(useSceneValue("okrag", true));
  const promienie = Boolean(useSceneValue("promienie", false));
  const odl0 = Number(useSceneValue("odl", 2));
  const kier0 = Number(useSceneValue("kier", 30));
  const litera = String(useSceneValue("litera", "X"));
  const hTarget = clamp(Number(useSceneValue("h", 2.4)), 0, r);
  const rozwTarget = clamp(Number(useSceneValue("rozwartosc", 3)), 0.5, 10);
  const srednica = Number(useSceneValue("srednica", 0));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 560;
  const top = narrow ? 112 : 100;
  const bottom = tryb === "cyrkiel" ? 14 : 16;

  // skala: tyle pikseli na jednostkę, żeby największe koło trybu mieściło się w kadrze
  const rFit = tryb === "cyrkiel" ? Math.max(4.6, rozwTarget * 1.06) : tryb === "punkt" ? r * 1.32 : r * 1.1;
  const avail = Math.min((H - top - bottom) / 2, W / 2 - 18);
  // skala zmienia się płynnie (cyrkiel: duża rozwartość oddala widok, żeby cały okrąg zmieścił się w kadrze)
  const s = useSmooth(avail / rFit, 5, scene.motion > 0);
  const S: Pt = { x: W / 2, y: top + (H - top - bottom) / 2 };
  const rp = r * s;
  const u = (v: number) => `${liczba(v, 1)} ${jedn}`;

  /* ── obrót kredy / cyrkla (przeciąganie) ── */
  const dragObrot = useSvgDrag(svgRef, (p) => {
    const raw = dirDeg(S, p);
    const cands = [raw, raw + 360, raw - 360].filter((c) => c >= -0.5 && c <= 360.5);
    let best = cands.reduce((a, c) => (Math.abs(c - obrotTarget) < Math.abs(a - obrotTarget) ? c : a), cands[0] ?? raw);
    if (obrotTarget > 300 && best < 60) best = 360;
    if (obrotTarget < 60 && best > 300) best = 0;
    const v = clamp(Math.round(best / 5) * 5, 0, 360);
    if (v !== obrotTarget) scene.setValue("obrot", v);
  });
  const obrot = useSmooth(obrotTarget, 2.2, scene.motion > 0 && !dragObrot.dragging);

  /* ── detektor punktu (stan lokalny – wraca do ustawień kroku) ── */
  const start = polar(S, odl0 * s, kier0);
  const [pt, setPt] = useStepLocal<Pt | null>(null, `${odl0}|${kier0}|${W}`);
  const X = pt ?? start;
  const dragPunkt = useSvgDrag(svgRef, (p) => {
    let d = dist(S, p) / s;
    d = Math.round(d * 10) / 10;
    if (Math.abs(d - r) < 0.15) d = r;
    if (d < 0.15) d = 0;
    d = Math.min(d, rFit * 1.2);
    const a = dirDeg(S, p);
    setPt(polar(S, d * s, a));
  });
  const dX = Math.round((dist(S, X) / s) * 10) / 10;

  /* ── cięciwa ── */
  const dragCieciwa = useSvgDrag(svgRef, (p) => {
    let h = (S.y - p.y) / s;
    h = clamp(Math.round(h * 5) / 5, 0, Math.round((r - 0.2) * 5) / 5);
    if (h !== hTarget) scene.setValue("h", h);
  });
  const h = useSmooth(hTarget, 6, scene.motion > 0 && !dragCieciwa.dragging);
  const half = Math.sqrt(Math.max(0, r * r - h * h));
  const cA: Pt = { x: S.x - half * s, y: S.y - h * s };
  const cB: Pt = { x: S.x + half * s, y: S.y - h * s };
  const cLen = 2 * half;
  const jestSrednica = Math.abs(h) < 0.02;

  /* ── cyrkiel ── */
  const rozw = useSmooth(rozwTarget, 6, scene.motion > 0);
  const rc = rozw * s;

  /* ── napisy u góry ── */
  const lines: { t: string; c?: string }[] = [];
  if (tryb === "sznurek") {
    lines.push({ t: kolo ? "koło – okrąg razem z wnętrzem" : obrotTarget >= 360 ? "okrąg o promieniu " + u(r) : "kreda na napiętym sznurku…", c: kolo ? P.y : P.text });
    lines.push({ t: `każdy punkt linii jest ${u(r)} od środka S`, c: P.x });
  } else if (tryb === "punkt") {
    const cmp = dX < r ? "<" : dX > r ? ">" : "=";
    lines.push({ t: `|S${litera === "S" ? "" : litera}| = ${u(dX)}  ${cmp}  r = ${u(r)}`, c: P.accent });
    if (dX === 0) lines.push({ t: "to sam środek: należy do koła, nie do okręgu", c: P.y });
    else if (dX < r) lines.push({ t: "wewnątrz: należy do koła, nie do okręgu", c: P.y });
    else if (dX === r) lines.push({ t: "na okręgu: należy do okręgu i do koła", c: P.y });
    else lines.push({ t: "na zewnątrz: ani do koła, ani do okręgu", c: P.warn });
  } else if (tryb === "cieciwa") {
    if (jestSrednica) {
      lines.push({ t: `średnica AB = ${u(2 * r)}`, c: P.accent });
      lines.push({ t: `d = r + r = 2 · ${liczba(r, 1)} = ${liczba(2 * r, 1)} – najdłuższa cięciwa`, c: P.x });
    } else {
      lines.push({ t: `cięciwa AB ≈ ${u(cLen)}`, c: P.accent });
      lines.push({ t: `krótsza niż średnica d = ${u(2 * r)}`, c: P.muted });
    }
  } else {
    const target = srednica > 0 ? srednica / 2 : 0;
    const rr = Math.round(rozwTarget * 10) / 10;
    if (srednica > 0) lines.push({ t: `narysuj okrąg o średnicy ${u(srednica)}`, c: P.text });
    else lines.push({ t: `rozwartość cyrkla = promień = ${u(rr)}`, c: P.text });
    if (srednica > 0 && Math.abs(rr - target) < 0.01) lines.push({ t: `rozwartość ${u(rr)} = ${liczba(srednica, 1)} : 2 – dobrze!`, c: P.accent });
    else if (srednica > 0 && Math.abs(rr - srednica) < 0.01) lines.push({ t: `to promień ${u(rr)} – średnica wyjdzie ${u(2 * rr)}!`, c: P.warn });
    else lines.push({ t: `promień ${u(rr)} → średnica ${u(2 * rr)}`, c: P.x });
  }

  const showCircle = tryb === "punkt" || tryb === "cieciwa";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lines.map((l) => l.t).join(". ")} style={{ touchAction: "none" }}>
      <defs>
        <clipPath id="ko-clip">
          <rect x={0} y={top - 10} width={W} height={H - top + 10} />
        </clipPath>
      </defs>

      {/* tło do przeciągania */}
      {(tryb === "sznurek" || tryb === "cyrkiel") && (
        <rect x={0} y={top - 10} width={W} height={H - top + 10} fill="transparent" {...dragObrot.handlers} style={{ cursor: "crosshair", touchAction: "none" }} />
      )}
      {tryb === "punkt" && <rect x={0} y={top - 10} width={W} height={H - top + 10} fill="transparent" {...dragPunkt.handlers} style={{ cursor: "crosshair", touchAction: "none" }} />}
      {tryb === "cieciwa" && <rect x={0} y={top - 10} width={W} height={H - top + 10} fill="transparent" {...dragCieciwa.handlers} style={{ cursor: "ns-resize", touchAction: "none" }} />}

      <g clipPath="url(#ko-clip)">
        {/* ── koło (wnętrze) ── */}
        {(showCircle || tryb === "sznurek") && (
          <SvgPart id="kolo" anchor={[S.x - rp * 0.5, S.y + rp * 0.55]}>
            <circle cx={S.x} cy={S.y} r={rp} fill={P.y} fillOpacity={kolo ? 0.2 : 0} style={{ transition: "fill-opacity .5s" }} pointerEvents="none" />
          </SvgPart>
        )}

        {/* ── okrąg ── */}
        {showCircle && okrag && (
          <SvgPart id="okrag" anchor={[polar(S, rp + 20, 135).x, polar(S, rp + 20, 135).y]}>
            <circle cx={S.x} cy={S.y} r={rp} fill="none" stroke={P.y} strokeWidth={4} pointerEvents="none" />
          </SvgPart>
        )}
        {tryb === "sznurek" && (
          <SvgPart id="okrag" anchor={[polar(S, rp + 22, 135).x, polar(S, rp + 22, 135).y]}>
            <path d={arcPath(S, rp, 0, obrot)} fill="none" stroke={P.y} strokeWidth={5} strokeLinecap="round" />
          </SvgPart>
        )}

        {/* ── sznurek: promienie ── */}
        {tryb === "sznurek" && (
          <SvgPart id="promien" anchor={[polar(S, rp * 0.5, obrot + 20).x, polar(S, rp * 0.5, obrot + 20).y]}>
            {promienie &&
              Array.from({ length: 8 }, (_, i) => i * 45)
                .filter((a) => a <= obrot + 0.5)
                .map((a) => {
                  const e = polar(S, rp, a);
                  return <line key={a} x1={S.x} y1={S.y} x2={e.x} y2={e.y} stroke={P.x} strokeOpacity={0.45} strokeWidth={2} strokeDasharray="6 6" pointerEvents="none" />;
                })}
            {(() => {
              const e = polar(S, rp, obrot);
              return (
                <>
                  <line x1={S.x} y1={S.y} x2={e.x} y2={e.y} stroke={P.x} strokeWidth={3} />
                  <Pill x={polar(S, rp * 0.52, obrot).x + polar({ x: 0, y: 0 }, 22, obrot + 90).x} y={polar(S, rp * 0.52, obrot).y + polar({ x: 0, y: 0 }, 22, obrot + 90).y} text={u(r)} color={P.x} size={15} />
                  {/* kreda */}
                  <rect x={e.x - 7} y={e.y - 7} width={14} height={14} rx={3} fill={P.text} transform={`rotate(${-obrot} ${e.x} ${e.y})`} />
                  <circle cx={e.x} cy={e.y} r={26} fill="transparent" {...dragObrot.handlers} />
                </>
              );
            })()}
          </SvgPart>
        )}

        {/* ── detektor punktu ── */}
        {tryb === "punkt" && (
          <>
            <SvgPart id="odleglosc" anchor={[(S.x + X.x) / 2 + 18, (S.y + X.y) / 2 + 20]}>
              {dX > 0 && <line x1={S.x} y1={S.y} x2={X.x} y2={X.y} stroke={P.accent} strokeWidth={3} strokeDasharray="8 6" pointerEvents="none" />}
              {dX > 0.6 && (
                <Pill
                  x={(S.x + X.x) / 2 + polar({ x: 0, y: 0 }, 20, dirDeg(S, X) + 90).x}
                  y={(S.y + X.y) / 2 + polar({ x: 0, y: 0 }, 20, dirDeg(S, X) + 90).y}
                  text={u(dX)}
                  color={P.accent}
                  size={15}
                />
              )}
            </SvgPart>
            {promienie && (
              <SvgPart id="promien" anchor={[polar(S, rp * 0.5, 210).x, polar(S, rp * 0.5, 210).y + 20]}>
                <line x1={S.x} y1={S.y} x2={polar(S, rp, 210).x} y2={polar(S, rp, 210).y} stroke={P.x} strokeWidth={3} />
                <Pill x={polar(S, rp * 0.55, 210).x - 6} y={polar(S, rp * 0.55, 210).y + 22} text={`r = ${u(r)}`} color={P.x} size={14} />
              </SvgPart>
            )}
            <SvgPart id="punkt" anchor={[X.x + 26, X.y - 26]}>
              <circle cx={X.x} cy={X.y} r={dX === r ? 10 : 9} fill={P.accent} stroke="#0b0a17" strokeWidth={2.5} pointerEvents="none" />
              {litera !== "S" && (
                <text x={X.x + 14} y={X.y - 12} fontSize={19} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
                  {litera}
                </text>
              )}
              <circle cx={X.x} cy={X.y} r={28} fill="transparent" {...dragPunkt.handlers} />
            </SvgPart>
          </>
        )}

        {/* ── cięciwa ── */}
        {tryb === "cieciwa" && (
          <>
            {!jestSrednica && (
              <SvgPart id="srednica" anchor={[S.x + rp * 0.55, S.y + 24]}>
                <line x1={S.x - rp} y1={S.y} x2={S.x + rp} y2={S.y} stroke={P.text} strokeOpacity={0.4} strokeWidth={2.5} strokeDasharray="9 7" pointerEvents="none" />
                <line x1={cA.x} y1={cA.y} x2={cA.x} y2={S.y} stroke={P.faint} strokeWidth={1.5} strokeDasharray="3 5" pointerEvents="none" />
                <line x1={cB.x} y1={cB.y} x2={cB.x} y2={S.y} stroke={P.faint} strokeWidth={1.5} strokeDasharray="3 5" pointerEvents="none" />
              </SvgPart>
            )}
            {(promienie || jestSrednica) && (
              <SvgPart id="promien" anchor={[(S.x + cA.x) / 2, (S.y + cA.y) / 2 + (jestSrednica ? 26 : -20)]}>
                <line x1={S.x} y1={S.y} x2={cA.x} y2={cA.y} stroke={P.x} strokeWidth={jestSrednica ? 7 : 3} strokeLinecap="round" opacity={jestSrednica ? 0.75 : 1} />
                <line x1={S.x} y1={S.y} x2={cB.x} y2={cB.y} stroke={P.x} strokeWidth={jestSrednica ? 7 : 3} strokeLinecap="round" opacity={jestSrednica ? 0.75 : 1} />
                {jestSrednica && (
                  <>
                    <Pill x={(S.x + cA.x) / 2} y={S.y + 28} text={`r = ${u(r)}`} color={P.x} size={14} />
                    <Pill x={(S.x + cB.x) / 2} y={S.y + 28} text={`r = ${u(r)}`} color={P.x} size={14} />
                  </>
                )}
              </SvgPart>
            )}
            <SvgPart id="cieciwa" anchor={[S.x, cA.y - 26]}>
              <line x1={cA.x} y1={cA.y} x2={cB.x} y2={cB.y} stroke={P.accent} strokeWidth={4.5} strokeLinecap="round" />
              <line x1={cA.x} y1={cA.y} x2={cB.x} y2={cB.y} stroke="transparent" strokeWidth={30} {...dragCieciwa.handlers} style={{ cursor: "ns-resize", touchAction: "none" }} />
              {[
                [cA, "A", "end"],
                [cB, "B", "start"],
              ].map(([p, t, a]) => (
                <g key={t as string} pointerEvents="none">
                  <circle cx={(p as Pt).x} cy={(p as Pt).y} r={6.5} fill={P.accent} />
                  <text
                    x={(p as Pt).x + (a === "end" ? -12 : 12)}
                    y={(p as Pt).y - 10}
                    textAnchor={a as "end" | "start"}
                    fontSize={19}
                    fontWeight={700}
                    fill={P.accent}
                    fontFamily={FONT}
                  >
                    {t as string}
                  </text>
                </g>
              ))}
              {!jestSrednica && cLen > 1.2 && <Pill x={S.x} y={cA.y - 24} text={`≈ ${u(cLen)}`} color={P.accent} size={15} />}
            </SvgPart>
          </>
        )}

        {/* ── cyrkiel ── */}
        {tryb === "cyrkiel" && (
          <>
            {srednica > 0 && Math.abs(rozwTarget - srednica / 2) > 0.01 && (
              <g pointerEvents="none">
                <circle cx={S.x} cy={S.y} r={(srednica / 2) * s} fill="none" stroke={P.text} strokeOpacity={0.45} strokeWidth={2} strokeDasharray="6 7" />
                <text x={S.x} y={S.y - (srednica / 2) * s - 8} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT}>
                  średnica {liczba(srednica, 1)} {jedn}
                </text>
              </g>
            )}
            <SvgPart id="okrag" anchor={[polar(S, rc + 20, 135).x, polar(S, rc + 20, 135).y]}>
              <path d={arcPath(S, rc, 0, obrot)} fill="none" stroke={srednica > 0 && Math.abs(rozwTarget - srednica) < 0.01 ? P.warn : P.y} strokeWidth={4} strokeLinecap="round" />
            </SvgPart>
            {/* linijka pod promieniem: igła przy zerze */}
            <SvgPart id="linijka" anchor={[S.x + rc + 26, S.y + 30]}>
              <g opacity={obrot < 1 ? 1 : 0.25} style={{ transition: "opacity .4s" }} pointerEvents="none">
                <rect x={S.x - 10} y={S.y + 6} width={Math.max(7, Math.ceil(rozwTarget) + 1) * s + 20} height={34} rx={4} fill="rgba(111,205,230,0.1)" stroke={P.x} strokeWidth={1.5} />
                {Array.from({ length: (Math.max(7, Math.ceil(rozwTarget) + 1)) * 2 + 1 }, (_, i) => {
                  const x = S.x + (i / 2) * s;
                  const big = i % 2 === 0;
                  return (
                    <g key={i}>
                      <line x1={x} x2={x} y1={S.y + 6} y2={S.y + 6 + (big ? 13 : 7)} stroke={P.x} strokeWidth={big ? 1.6 : 1} />
                      {big && (
                        <text x={x} y={S.y + 35} textAnchor="middle" fontSize={12.5} fill={P.x} fontFamily={FONT}>
                          {i / 2}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </SvgPart>
            <SvgPart id="cyrkiel" anchor={[polar(S, rc * 0.5, obrot + 40).x, polar(S, rc * 0.5, obrot + 40).y]}>
              {(() => {
                const pen = polar(S, rc, obrot);
                const mid = polar(S, rc / 2, obrot);
                const hinge = polar(mid, Math.min(46, 14 + rc * 0.22), obrot + 90);
                const head = polar(hinge, 12, obrot + 90);
                return (
                  <g>
                    <line x1={S.x} y1={S.y} x2={pen.x} y2={pen.y} stroke={P.x} strokeWidth={2} strokeDasharray="4 5" pointerEvents="none" />
                    <line x1={S.x} y1={S.y} x2={hinge.x} y2={hinge.y} stroke="#c9c7da" strokeWidth={5} strokeLinecap="round" />
                    <line x1={pen.x} y1={pen.y} x2={hinge.x} y2={hinge.y} stroke="#c9c7da" strokeWidth={5} strokeLinecap="round" />
                    <line x1={hinge.x} y1={hinge.y} x2={head.x} y2={head.y} stroke="#c9c7da" strokeWidth={4} strokeLinecap="round" />
                    <circle cx={hinge.x} cy={hinge.y} r={6} fill="#5b567f" stroke={P.text} strokeWidth={2} />
                    <circle cx={pen.x} cy={pen.y} r={5.5} fill={P.y} stroke="#0b0a17" strokeWidth={1.5} />
                    <circle cx={pen.x} cy={pen.y} r={26} fill="transparent" {...dragObrot.handlers} />
                  </g>
                );
              })()}
            </SvgPart>
          </>
        )}
      </g>

      {/* ── środek ── */}
      <SvgPart id="srodek" anchor={[S.x - 26, S.y - 26]}>
        <circle cx={S.x} cy={S.y} r={tryb === "punkt" && dX === 0 ? 9 : 6} fill={tryb === "punkt" && dX === 0 ? P.accent : P.text} pointerEvents="none" />
        <text x={S.x - 10} y={S.y + (tryb === "cieciwa" && jestSrednica ? -12 : 22)} textAnchor="end" fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
          S
        </text>
      </SvgPart>

      {/* ── odczyt ── */}
      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <Heading x={18} y={34} lines={lines} size={narrow ? 19 : 21} />
      </SvgPart>
    </SvgStage>
  );
}
