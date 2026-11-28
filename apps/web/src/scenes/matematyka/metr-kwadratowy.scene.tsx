/**
 * 1 m² = 10 000 cm² (SVG, kl. IV).
 *
 * Kwadrat 1 m × 1 m (100 cm × 100 cm) wypełniany od dołu paskami 1 cm × 100 cm. Jeden pasek to 100 kwadracików
 * 1 cm² (= 100 cm², tyle co 1 dm²), sto pasków to 10 000 cm². Licznik liczy paski i centymetry kwadratowe.
 * Przełącznik jednostki kratki: siatka centymetrowa (10 000 kratek) albo decymetrowa (100 kratek po 1 dm²).
 * Lupa powiększa lewy dolny róg: widać pojedyncze kwadraciki 1 cm² (opcjonalnie podzielone na 100 mm²).
 *
 * Elementy (id → YAML `parts`): kwadrat-metr, bok, pasek, decymetr, licznik, lupa.
 * Stan: paski (0–100 – ile pasków ułożono), jednostka ("cm" | "dm" – kratka siatki), decymetr (wyróżnij 1 dm²),
 *   lupa (pokaż lupę), mm (w lupie: 1 cm² = 100 mm²).
 */
import { useRef, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { POLE, STYL, TLO, odmiana, tys, useLinear } from "./plot-i-trawnik-wspolne";

const H = 440;
const DM = P.y; // decymetr kwadratowy – fioletowy obrys

const T = (props: { x: number; y: number; children: ReactNode; fs?: number; fill?: string; w?: number; a?: "start" | "middle" | "end" }) => (
  <text x={props.x} y={props.y} fontSize={props.fs ?? 18} fontWeight={props.w ?? 500} fill={props.fill ?? P.text} textAnchor={props.a ?? "start"} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }} pointerEvents="none">
    {props.children}
  </text>
);

const paskow = (n: number) => odmiana(n, ["pasek", "paski", "pasków"]);

export default function MetrKwadratowy() {
  const scene = useScene();
  const paski = Math.min(100, Math.max(0, Math.round(Number(useSceneValue("paski", 0)) || 0)));
  const jednostka = String(useSceneValue("jednostka", "cm"));
  const pokazDm = !!useSceneValue("decymetr", false);
  const lupa = !!useSceneValue("lupa", false);
  const mm = !!useSceneValue("mm", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900, 540);
  const narrow = W < 640;

  // prędkość: każda zmiana trwa ok. 1,6 s (1 pasek – powoli, 99 pasków – szybko)
  const last = useRef({ target: paski, speed: 3 });
  if (last.current.target !== paski) last.current = { target: paski, speed: Math.max(1.2, Math.abs(paski - last.current.target) / 1.6) };
  const pT = useLinear(paski, last.current.speed, scene.motion > 0);
  const nShown = Math.floor(pT + 1e-6);

  const S = narrow ? Math.min(W - 96, H - 160) : H - 104;
  const sx = narrow ? (W - S) / 2 + 12 : 76;
  const sy = narrow ? 22 : 34;
  const u = S / 100; // 1 cm w pikselach
  const fillH = pT * u;

  // siatka
  const cmLines: ReactNode[] = [];
  if (jednostka === "cm")
    for (let i = 1; i < 100; i++) {
      if (i % 10 === 0) continue;
      cmLines.push(<line key={`v${i}`} x1={sx + i * u} x2={sx + i * u} y1={sy} y2={sy + S} />);
      cmLines.push(<line key={`h${i}`} x1={sx} x2={sx + S} y1={sy + i * u} y2={sy + i * u} />);
    }
  const dmLines: ReactNode[] = [];
  for (let i = 1; i < 10; i++) {
    dmLines.push(<line key={`v${i}`} x1={sx + i * 10 * u} x2={sx + i * 10 * u} y1={sy} y2={sy + S} />);
    dmLines.push(<line key={`h${i}`} x1={sx} x2={sx + S} y1={sy + i * 10 * u} y2={sy + i * 10 * u} />);
  }

  // panel
  const tx = narrow ? 24 : sx + S + 40;
  const ty = narrow ? sy + S + 46 : sy + 34;
  const dy = narrow ? 28 : 36;
  const cm2 = nShown * 100;
  const lines: { t: ReactNode; fill?: string; fs?: number; w?: number }[] = [];
  lines.push({ t: nShown === 0 ? "kwadrat 1 m × 1 m" : `${nShown} ${paskow(nShown)} po 100 cm²`, fill: P.muted, fs: narrow ? 16 : 17 });
  lines.push({ t: `${nShown} · 100 = ${tys(cm2)} cm²`, fill: POLE, fs: narrow ? 19 : 22, w: 700 });
  if (jednostka === "dm" && nShown < 100) lines.push({ t: `= ${nShown} dm²`, fill: DM, fs: narrow ? 18 : 20, w: 700 });
  if (nShown >= 100) lines.push({ t: jednostka === "dm" ? "1 m² = 100 dm² = 10 000 cm²" : "1 m² = 10 000 cm²", fs: narrow ? 17 : 19, w: 700 });

  // lupa: powiększony róg 4 × 4 cm
  const LR = narrow ? 78 : 96;
  const lcx = narrow ? sx + S - LR - 6 : sx + S + 40 + LR;
  const lcy = narrow ? sy + LR + 6 : H - LR - 34;
  const zc = (2 * LR) / 2.6; // kratka 1 cm w lupie
  const zx = lcx - zc / 2; // lewy dolny róg kwadratu metrowego – wyróżniona kratka na środku lupy
  const zy = lcy + zc / 2;
  const lupaCells: ReactNode[] = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const on = r < nShown;
      lupaCells.push(<rect key={`${r}-${c}`} x={zx + c * zc + 2} y={zy - (r + 1) * zc + 2} width={zc - 4} height={zc - 4} rx={3} fill={on ? POLE : "#ffffff"} fillOpacity={on ? 0.75 : 0.05} stroke={P.text} strokeOpacity={0.3} />);
    }
  const mmLines: ReactNode[] = [];
  if (mm)
    for (let i = 1; i < 10; i++) {
      mmLines.push(<line key={`v${i}`} x1={zx + (i * zc) / 10} x2={zx + (i * zc) / 10} y1={zy - zc} y2={zy} />);
      mmLines.push(<line key={`h${i}`} x1={zx} x2={zx + zc} y1={zy - (i * zc) / 10} y2={zy - (i * zc) / 10} />);
    }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Kwadrat 1 m na 1 m: ${nShown} ${paskow(nShown)} po 100 cm², razem ${cm2} cm²`}>
      <style>{STYL}</style>
      <defs>
        <clipPath id="mk-lupa">
          <circle cx={lcx} cy={lcy} r={LR - 3} />
        </clipPath>
      </defs>

      <SvgPart id="kwadrat-metr" anchor={[sx + S - 12, sy + 12]}>
        <rect x={sx} y={sy} width={S} height={S} fill="#ffffff" fillOpacity={0.035} />
      </SvgPart>
      {/* wypełnienie paskami od dołu */}
      <rect x={sx} y={sy + S - fillH} width={S} height={fillH} fill={POLE} fillOpacity={0.5} pointerEvents="none" />
      {nShown < 100 && pT > 0.02 && <rect x={sx} y={sy + S - fillH} width={S} height={Math.min(fillH, u)} fill={POLE} fillOpacity={0.5} pointerEvents="none" />}
      <g stroke={P.text} strokeOpacity={0.16} strokeWidth={0.6} pointerEvents="none">
        {cmLines}
      </g>
      <g stroke={jednostka === "dm" ? DM : P.text} strokeOpacity={jednostka === "dm" ? 0.75 : 0.32} strokeWidth={jednostka === "dm" ? 1.6 : 1.1} pointerEvents="none">
        {dmLines}
      </g>
      <rect x={sx} y={sy} width={S} height={S} fill="none" stroke={P.line} strokeWidth={2.5} pointerEvents="none" />

      {/* jeden pasek: 1 cm × 100 cm */}
      <SvgPart id="pasek" anchor={[sx + S + 16, sy + S - u / 2 - 14]}>
        <rect x={sx} y={sy + S - Math.max(u, 6)} width={S} height={Math.max(u, 6)} fill="transparent" />
        {nShown >= 1 && nShown < 100 && (
          <g pointerEvents="none">
            <rect x={sx - 1} y={sy + S - nShown * u - 1} width={S + 2} height={u + 2} fill="none" stroke={P.text} strokeWidth={1.5} />
          </g>
        )}
      </SvgPart>

      {/* 1 dm² = 100 cm² */}
      <SvgPart id="decymetr" anchor={[sx + 10 * u + 12, sy + S - 10 * u - 12]}>
        <rect x={sx} y={sy + S - 10 * u} width={10 * u} height={10 * u} fill="transparent" />
        {(pokazDm || jednostka === "dm") && (
          <g pointerEvents="none">
            <rect x={sx} y={sy + S - 10 * u} width={10 * u} height={10 * u} fill={DM} fillOpacity={0.18} stroke={DM} strokeWidth={3} />
            <rect x={sx + 10 * u + 6} y={sy + S - 10 * u - 2} width={narrow ? 128 : 150} height={26} rx={6} fill={TLO} fillOpacity={0.85} />
            <T x={sx + 10 * u + 12} y={sy + S - 10 * u + 17} fs={narrow ? 15 : 16} w={700} fill={DM}>
              1 dm² = 100 cm²
            </T>
          </g>
        )}
      </SvgPart>

      <SvgPart id="bok" anchor={[sx - 30, sy + 14]}>
        <T x={sx + S / 2} y={sy + S + 26} fs={17} w={700} a="middle">
          {jednostka === "dm" ? "1 m = 10 dm" : "1 m = 100 cm"}
        </T>
        <g transform={`translate(${sx - 14} ${sy + S / 2}) rotate(-90)`}>
          <T x={0} y={0} fs={17} w={700} a="middle">
            {jednostka === "dm" ? "10 dm" : "100 cm"}
          </T>
        </g>
      </SvgPart>

      <SvgPart id="licznik" anchor={[tx + (narrow ? 300 : 250), ty - 22]}>
        {lines.map((l, i) => (
          <T key={i} x={tx} y={ty + i * dy} fs={l.fs ?? 18} w={l.w ?? 500} fill={l.fill ?? P.text}>
            {l.t}
          </T>
        ))}
      </SvgPart>

      {lupa && (
        <SvgPart id="lupa" anchor={[lcx + LR * 0.72, lcy - LR * 0.72]}>
          <rect x={sx} y={sy + S - 3 * u} width={3 * u} height={3 * u} fill="none" stroke={P.text} strokeWidth={1.5} pointerEvents="none" />
          <line x1={sx + 3 * u} y1={sy + S - 3 * u} x2={lcx - LR * 0.7} y2={lcy + LR * 0.7} stroke={P.text} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="4 5" pointerEvents="none" />
          <circle cx={lcx} cy={lcy} r={LR} fill={TLO} stroke={P.text} strokeWidth={3} />
          <g clipPath="url(#mk-lupa)" pointerEvents="none">
            {lupaCells}
            <rect x={zx + 1} y={zy - zc + 1} width={zc - 2} height={zc - 2} rx={3} fill="none" stroke={P.text} strokeWidth={3} />
            <g stroke={TLO} strokeOpacity={0.55} strokeWidth={1}>
              {mmLines}
            </g>
            <path d={`M${zx},${zy - 3 * zc} L${zx},${zy} L${zx + 3 * zc},${zy}`} fill="none" stroke={P.line} strokeWidth={3} />
            <T x={zx + zc / 2} y={zy - zc - 7} fs={14} w={700} a="middle">
              1 cm
            </T>
            <T x={zx + zc / 2} y={zy - zc / 2 + (mm ? 0 : 5)} fs={15} w={800} fill={nShown >= 1 ? TLO : P.text} a="middle">
              1 cm²
            </T>
            {mm && (
              <T x={zx + zc / 2} y={zy - zc / 2 + 17} fs={13} w={800} fill={nShown >= 1 ? TLO : P.text} a="middle">
                100 mm²
              </T>
            )}
          </g>
        </SvgPart>
      )}

      {!narrow && (
        <T x={tx} y={H - 16} fs={16} fill={P.muted}>
          {nShown >= 100 ? "100 pasków po 100 – czyli 100 · 100" : "każdy pasek: 1 cm × 100 cm"}
        </T>
      )}
    </SvgStage>
  );
}
