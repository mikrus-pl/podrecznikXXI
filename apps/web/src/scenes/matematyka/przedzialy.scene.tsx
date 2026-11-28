/**
 * Przedziały na osi liczbowej i wartość bezwzględna (SVG).
 *
 * Tryb „przedzial”: odcinek osi od `lewy` do `prawy` (albo do +∞). Kraniec domknięty = pełna kropka i nawias ⟨ ⟩
 * (liczba należy), otwarty = pusta kropka i nawias ( ) (liczba nie należy). Punkt x (suwak albo przeciąganie)
 * sprawdza przynależność: x ∈ … albo x ∉ ….
 * Tryb „modul”: |x| jako odległość od zera – łuk od zera do x i ten sam łuk do −x.
 * Tryb „porownanie”: dwie osie jedna nad drugą – te same liczby graniczne, ale krańce odwrócone
 * (górna: tak jak w `lewyDomkniety`/`prawyDomkniety`, dolna: na odwrót). Ten sam punkt x raz należy, raz nie.
 *
 * Elementy (id → YAML `parts`): przedzial, lewy-kraniec, prawy-kraniec, punkt, odleglosc, calkowite.
 * Stan: tryb ("przedzial" | "modul" | "porownanie"), lewy, prawy (liczby), lewyDomkniety, prawyDomkniety,
 * nieskonczonosc (w prawo do +∞), x.
 * Dodatkowe (domyślnie wyłączone – dotychczasowe osadzenia działają bez zmian):
 *   lewyNieskonczony – przedział biegnie w lewo do −∞ (razem z `nieskonczonosc` = cała oś ℝ),
 *   nierownoscNajpierw – duży napis to nierówność, a pod nią „czyli x ∈ …” (zamiana kierunku tłumaczenia),
 *   calkowite – kropki na liczbach całkowitych należących do przedziału i ich lista z liczbą (zamiast punktu x).
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";

const H = 400;
const MIN = -8;
const MAX = 8;
const TLO = "#0b0a17";

interface Wiersz {
  y: number;
  lD: boolean;
  pD: boolean;
}

export default function Przedzialy() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "przedzial"));
  const tryb = trybRaw === "modul" ? "modul" : trybRaw === "porownanie" ? "porownanie" : "przedzial";
  const lewy = Number(useSceneValue("lewy", -2));
  const prawyRaw = Number(useSceneValue("prawy", 5));
  const prawy = Math.max(prawyRaw, lewy);
  const lDraw = !!useSceneValue("lewyDomkniety", true);
  const pD = !!useSceneValue("prawyDomkniety", false);
  const inf = !!useSceneValue("nieskonczonosc", false);
  const linf = !!useSceneValue("lewyNieskonczony", false);
  const nierNajpierw = !!useSceneValue("nierownoscNajpierw", false);
  const calk = !!useSceneValue("calkowite", false) && tryb !== "modul";
  const x = Math.min(MAX, Math.max(MIN, Number(useSceneValue("x", 3))));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 920);
  const narrow = W < 640;
  const dragging = useRef(false);

  const L = 40;
  const R = W - 40;
  const Y0 = 220;
  const X = (v: number) => L + ((v - MIN) / (MAX - MIN)) * (R - L);
  const every = (R - L) / (MAX - MIN) < 30 ? 2 : 1;
  const porownanie = tryb === "porownanie";

  // Przy −∞ lewy kraniec nie istnieje (lewy „domknięty” nie ma znaczenia).
  const lD = !linf && lDraw;
  const wiersze: Wiersz[] = porownanie
    ? [
        { y: 150, lD, pD },
        { y: 290, lD: !linf && !lD, pD: !pD },
      ]
    : [{ y: Y0, lD, pD }];

  const right = inf ? Infinity : prawy;
  const nalezyW = (w: Wiersz, v: number) =>
    (linf || (w.lD ? v >= lewy : v > lewy)) && (inf || (w.pD ? v <= prawy : v < prawy));
  const zapisW = (w: Wiersz) =>
    `${linf ? "(−∞" : `${w.lD ? "⟨" : "("}${liczba(lewy)}`}; ${inf ? "+∞" : liczba(prawy)}${inf ? ")" : w.pD ? "⟩" : ")"}`;
  const nierW = (w: Wiersz) => {
    if (linf && inf) return "x – dowolna liczba rzeczywista";
    if (linf) return `x ${w.pD ? "≤" : "<"} ${liczba(prawy)}`;
    if (inf) return `x ${w.lD ? "≥" : ">"} ${liczba(lewy)}`;
    return `${liczba(lewy)} ${w.lD ? "≤" : "<"} x ${w.pD ? "≤" : "<"} ${liczba(prawy)}`;
  };
  const w0 = wiersze[0]!;
  const zapis = zapisW(w0);
  const nier = nierW(w0);
  const isIn = nalezyW(w0, x);

  // liczby całkowite w przedziale (widoczne na osi)
  const calkowite = calk ? Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i).filter((v) => nalezyW(w0, v)) : [];
  const bezKonca = linf || inf;
  const listaCalk = (() => {
    if (!calk) return "";
    if (calkowite.length === 0) return "brak liczb całkowitych";
    if (bezKonca) return "nieskończenie wiele liczb całkowitych";
    const t = calkowite.length > 9 ? `${liczba(calkowite[0]!)}, ${liczba(calkowite[1]!)}, …, ${liczba(calkowite[calkowite.length - 1]!)}` : calkowite.map((v) => liczba(v)).join(", ");
    return `${t}  (${calkowite.length})`;
  })();

  const setX = (cx: number, cy: number) => {
    const p = svgPoint(svgRef.current, cx, cy);
    if (!p) return;
    const v = Math.min(MAX, Math.max(MIN, Math.round((MIN + ((p.x - L) / (R - L)) * (MAX - MIN)) * 10) / 10));
    if (v !== x) scene.setValue("x", v);
  };
  const drag = {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setX(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => dragging.current && setX(e.clientX, e.clientY),
    onPointerUp: () => (dragging.current = false),
    onPointerCancel: () => (dragging.current = false),
  };

  const xr = Math.min(R + 20, X(right === Infinity ? MAX + 0.9 : right));
  const xl = linf ? Math.max(L - 20, X(MIN - 0.9)) : X(lewy);
  const fsBig = narrow ? 30 : 36;
  const yTop = wiersze[0]!.y;
  const yBot = wiersze[wiersze.length - 1]!.y;
  const pokazPunkt = !calk;

  const os = (y0: number) => (
    <g pointerEvents="none" key={`os${y0}`}>
      <line x1={L - 16} x2={R + 18} y1={y0} y2={y0} stroke={P.line} strokeWidth={3} />
      <path d={`M${R + 24},${y0} l-14,-7 v14 Z`} fill={P.line} />
      {Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i).map((v) => (
        <g key={v}>
          <line x1={X(v)} x2={X(v)} y1={y0 - (v === 0 ? 10 : 6)} y2={y0 + (v === 0 ? 10 : 6)} stroke={P.line} strokeWidth={v === 0 ? 2.5 : 1.5} />
          {(v % every === 0 || v === 0) && (
            <text x={X(v)} y={y0 + 30} textAnchor="middle" fontSize={15} fill={v === 0 ? P.text : P.muted} fontWeight={v === 0 ? 700 : 400} fontFamily={FONT}>
              {liczba(v)}
            </text>
          )}
        </g>
      ))}
    </g>
  );

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={tryb === "modul" ? `Wartość bezwzględna liczby ${liczba(x)}` : porownanie ? `Przedziały ${zapis} i ${zapisW(wiersze[1]!)}` : `Przedział ${zapis}`}
      style={{ touchAction: "none" }}
    >
      {/* przeciąganie punktu po osi */}
      <rect x={L} y={yTop - 50} width={R - L} height={yBot - yTop + 100} fill="transparent" style={{ cursor: "ew-resize" }} {...drag} />

      {/* oś (w porównaniu – dwie) */}
      {wiersze.map((w) => os(w.y))}

      {tryb !== "modul" ? (
        <>
          <SvgPart id="przedzial" anchor={[(xl + Math.min(xr, R)) / 2, yTop - 44]}>
            {wiersze.map((w) => (
              <g key={w.y}>
                <line x1={xl} x2={xr} y1={w.y} y2={w.y} stroke={P.accent} strokeWidth={9} strokeLinecap={inf || linf ? "butt" : "round"} opacity={0.9} />
                {inf && <path d={`M${R + 26},${w.y} l-16,-10 v20 Z`} fill={P.accent} />}
                {linf && <path d={`M${L - 26},${w.y} l16,-10 v20 Z`} fill={P.accent} />}
              </g>
            ))}
          </SvgPart>
          <SvgPart id="lewy-kraniec" anchor={linf ? [L + 12, yTop - 34] : [X(lewy) - 26, yTop - 34]}>
            {wiersze.map((w) =>
              linf ? (
                <text key={w.y} x={L + 4} y={w.y - 22} textAnchor="middle" fontSize={20} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                  ( −∞
                </text>
              ) : (
                <g key={w.y}>
                  <circle cx={X(lewy)} cy={w.y} r={10} fill={w.lD ? P.accent : TLO} stroke={P.accent} strokeWidth={3.5} />
                  <text x={X(lewy)} y={w.y - 22} textAnchor="middle" fontSize={26} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                    {w.lD ? "⟨" : "("}
                  </text>
                </g>
              ),
            )}
          </SvgPart>
          <SvgPart id="prawy-kraniec" anchor={[inf ? R - 10 : X(prawy) + 26, yTop - 34]}>
            {wiersze.map((w) =>
              inf ? (
                <text key={w.y} x={R - 4} y={w.y - 22} textAnchor="middle" fontSize={20} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                  +∞ )
                </text>
              ) : (
                <g key={w.y}>
                  <circle cx={X(prawy)} cy={w.y} r={10} fill={w.pD ? P.accent : TLO} stroke={P.accent} strokeWidth={3.5} />
                  <text x={X(prawy)} y={w.y - 22} textAnchor="middle" fontSize={26} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                    {w.pD ? "⟩" : ")"}
                  </text>
                </g>
              ),
            )}
          </SvgPart>

          {porownanie ? (
            /* nad każdą osią: czy ten sam x należy do tego przedziału */
            wiersze.map((w) => {
              const tak = nalezyW(w, x);
              return (
                <text key={w.y} x={W / 2} y={w.y - 62} textAnchor="middle" fontSize={narrow ? 23 : 22} fontWeight={700} fill={tak ? P.accent : P.warn} fontFamily={FONT} pointerEvents="none">
                  {liczba(x)} {tak ? "∈" : "∉"} {zapisW(w)}
                  <tspan fontSize={narrow ? 18 : 16} fontWeight={400} fill={P.muted}>
                    {tak ? "  – należy" : "  – nie należy"}
                  </tspan>
                </text>
              );
            })
          ) : (
            <>
              <text x={W / 2} y={58} textAnchor="middle" fontSize={nierNajpierw && linf && inf ? (narrow ? 22 : 28) : fsBig} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
                {nierNajpierw ? nier : `x ∈ ${zapis}`}
              </text>
              <text x={W / 2} y={96} textAnchor="middle" fontSize={narrow ? 18 : 20} fill={P.muted} fontFamily={FONT} pointerEvents="none">
                {nierNajpierw ? `czyli x ∈ ${zapis}` : `czyli ${nier}`}
              </text>
            </>
          )}
        </>
      ) : (
        <>
          <SvgPart id="odleglosc" anchor={[X(x / 2), Y0 - Math.min(90, Math.abs(X(x) - X(0)) * 0.5) - 26]}>
            {x !== 0 && (
              <>
                <path d={`M${X(0)},${Y0 - 6} Q${(X(0) + X(x)) / 2},${Y0 - Math.min(120, Math.abs(X(x) - X(0)) * 0.7)} ${X(x)},${Y0 - 6}`} fill="none" stroke={P.accent} strokeWidth={3} />
                <path d={`M${X(0)},${Y0 + 6} Q${(X(0) + X(-x)) / 2},${Y0 + Math.min(120, Math.abs(X(x) - X(0)) * 0.7)} ${X(-x)},${Y0 + 6}`} fill="none" stroke={P.y} strokeWidth={2.5} strokeDasharray="6 6" />
                <text x={(X(0) + X(x)) / 2} y={Y0 - Math.min(120, Math.abs(X(x) - X(0)) * 0.7) / 2 - 12} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                  {liczba(Math.abs(x))}
                </text>
                <circle cx={X(-x)} cy={Y0} r={7} fill={P.y} />
                <text x={X(-x)} y={Y0 + 56} textAnchor="middle" fontSize={15} fill={P.y} fontFamily={FONT}>
                  {liczba(-x)}
                </text>
              </>
            )}
          </SvgPart>
          <text x={W / 2} y={58} textAnchor="middle" fontSize={fsBig} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
            |{liczba(x)}| = {liczba(Math.abs(x))}
          </text>
          <text x={W / 2} y={96} textAnchor="middle" fontSize={narrow ? 17 : 19} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {`odległość od zera; liczba ${liczba(-x)} jest tak samo daleko`}
          </text>
        </>
      )}

      {/* liczby całkowite w przedziale */}
      {calk && (
        <SvgPart id="calkowite" anchor={[W / 2 + 120, H - 58]}>
          <g pointerEvents="none">
            {calkowite.map((v) => (
              <circle key={v} cx={X(v)} cy={Y0} r={6} fill={P.x} stroke={TLO} strokeWidth={2.5} />
            ))}
            <text x={W / 2} y={H - 30} textAnchor="middle" fontSize={narrow ? 21 : 22} fontWeight={700} fill={calkowite.length ? P.x : P.warn} fontFamily={FONT}>
              {calkowite.length && !bezKonca ? `liczby całkowite: ${listaCalk}` : listaCalk}
            </text>
          </g>
        </SvgPart>
      )}

      {/* punkt x */}
      {pokazPunkt && (
        <SvgPart id="punkt" anchor={[X(x) + 28, yBot + 70]}>
          <line x1={X(x)} x2={X(x)} y1={yTop - 34} y2={yBot + 34} stroke={tryb === "modul" ? P.accent : porownanie ? P.text : isIn ? P.accent : P.warn} strokeOpacity={porownanie ? 0.6 : 1} strokeWidth={2.5} strokeDasharray="5 5" />
          {wiersze.map((w) => (
            <circle key={w.y} cx={X(x)} cy={w.y} r={8} fill={P.text} stroke={TLO} strokeWidth={3} />
          ))}
          <circle cx={X(x)} cy={yTop} r={24} fill="transparent" style={{ cursor: "grab" }} {...drag} />
          <text x={X(x)} y={yBot + 56} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.text} fontFamily={FONT}>
            x = {liczba(x)}
          </text>
        </SvgPart>
      )}

      {tryb === "przedzial" && pokazPunkt && (
        <text x={W / 2} y={H - 30} textAnchor="middle" fontSize={narrow ? 20 : 22} fontWeight={700} fill={isIn ? P.accent : P.warn} fontFamily={FONT} pointerEvents="none">
          {liczba(x)} {isIn ? "∈" : "∉"} {zapis}
          <tspan fontSize={narrow ? 15 : 16} fontWeight={400} fill={P.muted}>
            {isIn ? "  – należy" : "  – nie należy"}
          </tspan>
        </text>
      )}
    </SvgStage>
  );
}
