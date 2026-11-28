/**
 * Skala zwykła a skala logarytmiczna (SVG) – natężenie dźwięku z lekcji o logarytmach.
 *
 * Te same źródła dźwięku (od progu słyszalności 10⁰ do odrzutowca 10¹²) na dwóch osiach:
 * - zwykłej (liniowej): odległość ∝ samej liczbie – wszystko poza odrzutowcem zlewa się przy zerze,
 * - logarytmicznej: każda działka to ×10, więc położenie liczby to jej wykładnik, czyli logarytm.
 * Przejście między osiami jest płynne (punkty przesuwają się). Suwak `w` przesuwa liczbę b = 10^w;
 * pod osią widać, między którymi potęgami dziesiątki leży i ile wynosi log b.
 *
 * Elementy (id → YAML `parts`): os, szept, rozmowa, odrzutowiec, dzialka, liczba-b.
 * Stan: skala ("liniowa" | "logarytmiczna"), w (wykładnik liczby b, 0–12), b (pokaż liczbę b).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, sup, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const MAXE = 12;

const ZRODLA: { id: string; nazwa: string; e: number }[] = [
  { id: "prog", nazwa: "próg słyszalności", e: 0 },
  { id: "szept", nazwa: "szept", e: 2 },
  { id: "rozmowa", nazwa: "rozmowa", e: 6 },
  { id: "ulica", nazwa: "ruchliwa ulica", e: 8 },
  { id: "odrzutowiec", nazwa: "odrzutowiec", e: 12 },
];

/** Liczba słownie-skrótowo: 50 000, 3,2 mln, 4 mld, 1 bln. */
function duza(v: number): string {
  if (v < 1e4) return liczba(v, v < 10 ? 1 : 0);
  if (v < 1e6) return liczba(Math.round(v / 100) * 100, 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  if (v < 1e9) return `${liczba(v / 1e6, 1)} mln`;
  if (v < 1e12) return `${liczba(v / 1e9, 1)} mld`;
  return `${liczba(v / 1e12, 1)} bln`;
}

export default function SkalaLogarytmiczna() {
  const scene = useScene();
  const log = String(useSceneValue("skala", "liniowa")) === "logarytmiczna";
  const w = Math.min(MAXE, Math.max(0, Number(useSceneValue("w", 4.7))));
  const pokazB = !!useSceneValue("b", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 470, 940);
  const narrow = W < 640;
  const sel = scene.active ?? scene.focus;
  const [t] = useTween([log ? 1 : 0], 3.2, scene.motion > 0);
  const tt = t!;

  const L = narrow ? 34 : 56;
  const R = W - (narrow ? 34 : 56);
  const Y0 = 236;
  const Xlin = (e: number) => L + (10 ** e / 10 ** MAXE) * (R - L);
  const Xlog = (e: number) => L + (e / MAXE) * (R - L);
  const X = (e: number) => Xlin(e) + (Xlog(e) - Xlin(e)) * tt;

  // podpisy źródeł: na osi liniowej ułożone w słupek po lewej (wszystkie są przy zerze), na logarytmicznej – nad punktami
  const labels = ZRODLA.map((z, i) => {
    const xl = X(z.e);
    const stackY = 58 + i * 30;
    const spreadY = i % 2 === 0 ? Y0 - 46 : Y0 - 92;
    const y = stackY + (spreadY - stackY) * tt;
    const lx = (z.e === MAXE ? Math.min(xl, R - 6) : Math.max(L + 2, xl)) * tt + (z.e === MAXE ? R - 6 : L + 26) * (1 - tt);
    const anchor: "start" | "end" | "middle" = z.e === MAXE ? "end" : tt > 0.5 && z.e > 0 ? "middle" : "start";
    return { ...z, xl, y, lx, anchor };
  });

  const ticksLog = Array.from({ length: MAXE + 1 }, (_, e) => e);
  const showEvery = narrow ? 2 : 1;
  const bX = X(w);
  const bVal = 10 ** w;
  const lo = Math.floor(w + 1e-9);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Natężenie dźwięku na skali ${log ? "logarytmicznej" : "zwykłej"}`}>
      {/* nagłówek */}
      <text x={W / 2} y={30} textAnchor="middle" fontSize={narrow ? 17 : 19} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        {log ? "skala logarytmiczna: każda działka to ×10" : "zwykła skala: równe działki to równe dodawanie"}
      </text>

      {/* ── oś ── */}
      <SvgPart id="os" anchor={[R + 2, Y0 + 30]}>
        <line x1={L - 10} x2={R + 14} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
        <path d={`M${R + 20},${Y0} l-14,-7 v14 Z`} fill={P.line} />
        <rect x={L} y={Y0 - 12} width={R - L} height={24} fill="transparent" />
      </SvgPart>

      {/* podziałka liniowa (zanika) */}
      <g opacity={1 - tt} pointerEvents="none">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={L + f * (R - L)} x2={L + f * (R - L)} y1={Y0 - 8} y2={Y0 + 8} stroke={P.line} strokeWidth={2} />
            <text x={L + f * (R - L)} y={Y0 + 32} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
              {f === 0 ? "0" : f === 1 ? `10${sup(12)}` : `${liczba(f, 2)}·10${sup(12)}`}
            </text>
          </g>
        ))}
      </g>

      {/* podziałka logarytmiczna (pojawia się) */}
      <g opacity={tt} pointerEvents="none">
        {ticksLog.map((e) => (
          <g key={e}>
            <line x1={Xlog(e)} x2={Xlog(e)} y1={Y0 - 8} y2={Y0 + 8} stroke={P.line} strokeWidth={2} />
            {e % showEvery === 0 && (
              <>
                <text x={Xlog(e)} y={Y0 + 32} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
                  10{sup(e)}
                </text>
                <text x={Xlog(e)} y={Y0 + 58} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.x} fontFamily={FONT}>
                  {e}
                </text>
              </>
            )}
          </g>
        ))}
        <text x={L - (narrow ? 6 : 12)} y={Y0 + 58} textAnchor="end" fontSize={14} fill={P.x} fontFamily={FONT}>
          log
        </text>
      </g>

      {/* działka ×10 */}
      <SvgPart id="dzialka" anchor={[(Xlog(3) + Xlog(4)) / 2, Y0 + 92]}>
        <g opacity={tt}>
          <path d={`M${Xlog(3)},${Y0 + 70} Q${(Xlog(3) + Xlog(4)) / 2},${Y0 + 92} ${Xlog(4)},${Y0 + 70}`} fill="none" stroke={P.accent} strokeWidth={2.5} />
          <text x={(Xlog(3) + Xlog(4)) / 2} y={Y0 + 104} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            ×10
          </text>
          <rect x={Xlog(3)} y={Y0 + 64} width={Xlog(4) - Xlog(3)} height={44} fill="transparent" />
        </g>
      </SvgPart>

      {/* ── źródła dźwięku ── */}
      {labels.map((z) => {
        const content = (
          <g>
            <line x1={z.xl} x2={z.lx + (z.anchor === "start" ? -6 : z.anchor === "end" ? 6 : 0)} y1={Y0 - 6} y2={z.y + 8} stroke={P.faint} strokeWidth={1.5} />
            <circle cx={z.xl} cy={Y0} r={7} fill={z.e === MAXE ? P.accent : P.text} />
            <text x={z.lx} y={z.y} textAnchor={z.anchor} fontSize={narrow ? 14 : 16} fontWeight={600} fill={P.text} fontFamily={FONT}>
              {z.nazwa}
              <tspan fill={P.muted} fontWeight={400}>
                {" "}
                10{sup(z.e)}
              </tspan>
            </text>
          </g>
        );
        return (
          <SvgPart key={z.id} id={z.id} anchor={[z.lx + (z.anchor === "end" ? -20 : 20), z.y - 26]}>
            {content}
          </SvgPart>
        );
      })}

      {/* lupa na osi liniowej: szept i rozmowa w jednej kresce */}
      <g opacity={(1 - tt) * (sel === "szept" || sel === "rozmowa" || scene.focus === "szept" ? 1 : 0.85)} pointerEvents="none">
        <text x={L} y={Y0 + 70} fontSize={15} fill={P.warn} fontFamily={FONT}>
          ↑ tu leży wszystko oprócz odrzutowca
        </text>
        <text x={L} y={Y0 + 92} fontSize={14} fill={P.muted} fontFamily={FONT}>
          rozmowa to dopiero milionowa część drogi do odrzutowca
        </text>
      </g>

      {/* ── liczba b ── */}
      <SvgPart id="liczba-b" anchor={[bX, Y0 - 40]}>
        <g opacity={pokazB ? 1 : 0} style={{ transition: "opacity .35s" }}>
          <line x1={bX} x2={bX} y1={Y0 - 22} y2={Y0 + 22} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
          <circle cx={bX} cy={Y0} r={9} fill={P.accent} stroke="#0b0a17" strokeWidth={3} />
          {tt > 0.5 && lo < MAXE && (
            <rect x={Xlog(lo)} y={Y0 - 5} width={Xlog(lo + 1) - Xlog(lo)} height={10} rx={5} fill={P.accent} fillOpacity={0.25} />
          )}
          <text x={W / 2} y={H - 46} textAnchor="middle" fontSize={narrow ? 17 : 19} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            b ≈ {duza(bVal)}
            <tspan dx={18} fill={P.x}>{`log b ≈ ${liczba(w, 1)}`}</tspan>
          </text>
          <text x={W / 2} y={H - 18} textAnchor="middle" fontSize={narrow ? 15 : 16} fill={P.muted} fontFamily={FONT}>
            {lo < MAXE && Math.abs(w - lo) > 1e-9 ? `między 10${sup(lo)} a 10${sup(lo + 1)}, więc ${lo} < log b < ${lo + 1}` : `b = 10${sup(lo)}, więc log b = ${lo}`}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}
