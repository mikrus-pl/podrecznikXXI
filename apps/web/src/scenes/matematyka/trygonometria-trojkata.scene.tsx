/**
 * Trygonometria z podobieństwa trójkątów (SVG) – lekcje LO1 „Sinus, cosinus i tangens kąta ostrego” (t-iv-2).
 *
 * Trójkąt prostokątny ABC (kąt prosty przy C, kąt ostry α przy A, β = 90° − α przy B). Suwak kąta α (15–75°,
 * przyciski 30°, 45°, 60°) i suwak skali k (0,5–2,5): przeciwprostokątna ma długość c = c0 · k (domyślnie c0 = 4).
 * Przy zmianie k wszystkie boki rosną, a ilorazy sin, cos, tg i suma sin² + cos² = 1 stoją – zmieniają się
 * dopiero ze zmianą kąta. Przerywany trójkąt to „wzorzec” k = 1 o tym samym kącie (trójkąty podobne, cecha KK).
 * Nazwy boków („naprzeciw / przy kącie / przeciwprostokątna”) są przypięte do wybranego kąta: po przełączeniu
 * na β przyprostokątne zamieniają się rolami (sin β = cos α). Liczby liczone z geometrii; dla 30°, 45°, 60°
 * obok ułamka dziesiętnego wartość dokładna.
 *
 * Kolory: bok naprzeciw kąta – fiolet (P.y), bok przy kącie – błękit (P.x), przeciwprostokątna – biel,
 * kąt – akcent.
 *
 * Elementy (id → YAML `parts`): "przeciwprostokatna", "naprzeciw", "przy", "kat", "kat-prosty", "wzorzec",
 *   "ilorazy", "jedynka", "gotowe".
 * Stan (`params` / `state` / `controls`):
 *   alfa (15–75, stopnie), k (0,5–2,5), kat ("alfa" | "beta" – od którego kąta nazywamy boki),
 *   wzorzec (bool – trójkąt k = 1), pokaz ("wszystko" | "sin" | "cos" | "tg" – wyróżniony iloraz),
 *   liczby (bool – panel ilorazów), jedynka (bool – wiersz sin² + cos²), c0 (params: przeciwprostokątna przy k = 1),
 *   kmax (params: największe k na suwaku, domyślnie 2,5 – od niego zależy skala rysunku).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Btn, Label, RAD, RightMark, arcPath, stopnie } from "./trygonometria-trojkata-wspolne";


/** Dokładne wartości dla 30°, 45°, 60°: [sin, cos, tg]. */
const DOKLADNE: Record<number, [string, string, string]> = {
  30: ["½", "√3/2", "√3/3"],
  45: ["√2/2", "√2/2", "1"],
  60: ["√3/2", "½", "√3"],
};

const bok = (v: number) => v.toFixed(2).replace(".", ",");
/** „=” gdy wartość ma najwyżej 3 cyfry po przecinku, inaczej „≈”. */
const rowna = (v: number) => (Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? "=" : "≈");

export default function TrygonometriaTrojkata() {
  const scene = useScene();
  const alfaT = Math.min(75, Math.max(15, Number(useSceneValue("alfa", 30)) || 30));
  const kmax = Math.max(1, Number(useSceneValue("kmax", 2.5)) || 2.5);
  const kT = Math.min(kmax, Math.max(0.5, Number(useSceneValue("k", 1)) || 1));
  const beta = String(useSceneValue("kat", "alfa")) === "beta";
  const wzorzec = !!useSceneValue("wzorzec", true);
  const pokaz = String(useSceneValue("pokaz", "wszystko"));
  const liczby = !!useSceneValue("liczby", true);
  const jedynka = !!useSceneValue("jedynka", true);
  const c0 = Math.max(1, Number(useSceneValue("c0", 4)) || 4);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  // telefon: płótno jest prawie kwadratowe – niższy viewBox, żeby napisy miały prawdziwe ~13 px
  const H = size.w && size.w < 440 ? 380 : 440;
  const W = viewWidth(size, H, 330, 900);
  const side = W >= 760;
  const narrow = W < 460;
  const fs = narrow ? 14 : 15;

  const [alfa, k] = useTween([alfaT, kT], 7, scene.motion > 0) as [number, number];

  /* ── długości (w jednostkach) ── */
  const c = c0 * k;
  const a = c * Math.sin(alfa * RAD); // pionowa przyprostokątna (naprzeciw α)
  const b = c * Math.cos(alfa * RAD); // pozioma przyprostokątna (przy α)
  const th = beta ? 90 - alfa : alfa; // kąt, od którego nazywamy boki
  const opp = beta ? b : a;
  const adj = beta ? a : b;
  const L = { opp: beta ? "b" : "a", adj: beta ? "a" : "b" };
  const g = beta ? "β" : "α";
  const thT = Math.round(beta ? 90 - alfaT : alfaT);
  const exact = Math.abs((beta ? 90 - alfaT : alfaT) - thT) < 1e-6 ? DOKLADNE[thT] : undefined;

  /* ── układ ── */
  const pad = narrow ? 5 : 8;
  const panelW = side ? 340 : W - 24;
  const rowH = narrow ? 23 : 27;
  const nRows = liczby ? (jedynka ? 4 : 3) : 0;
  const panelH = nRows ? nRows * rowH + (narrow ? 10 : 16) : 0;
  const panelX = side ? W - panelW - 16 : 12;
  const panelY = side ? H / 2 - panelH / 2 + 20 : H - panelH - (narrow ? 6 : 10);
  const regW = side ? panelX - 12 : W;
  const top = narrow ? 60 : 74;
  const yb = side ? H - 40 : panelY - (nRows ? (narrow ? 28 : 34) : 40);
  const regH = yb - top;

  const hypTxt = "przeciwprostokątna";
  const hypW = hypTxt.length * fs * 0.56;
  const vertW = Math.max(`naprzeciw ${g}`.length, "a = 10,00".length) * fs * 0.58;
  const Lmax = c0 * kmax;
  // największa skala, przy której trójkąt k = kmax z podpisami mieści się dla każdego kąta 15–75°
  let s = regH / (Lmax * Math.sin(75 * RAD));
  const x0For = (sc: number, al: number, cc: number) =>
    Math.max(16, 8 + hypW - (cc * Math.cos(al * RAD) * sc) / 2 + 18 * Math.sin(al * RAD));
  for (let i = 0; i < 60; i++) {
    let ok = true;
    for (let al = 15; al <= 75; al += 5) {
      const bx = Lmax * Math.cos(al * RAD) * s;
      if (x0For(s, al, Lmax) + bx + 12 + vertW > regW - 6) ok = false;
    }
    if (ok) break;
    s *= 0.96;
  }
  const x0 = x0For(s, alfa, c);
  const A: [number, number] = [x0, yb];
  const C: [number, number] = [x0 + b * s, yb];
  const B: [number, number] = [x0 + b * s, yb - a * s];

  /* wyróżnienie ilorazu */
  const uses = (rola: "opp" | "adj" | "hyp") =>
    pokaz === "wszystko" ||
    (pokaz === "sin" && rola !== "adj") ||
    (pokaz === "cos" && rola !== "opp") ||
    (pokaz === "tg" && rola !== "hyp");
  const colOpp = P.y;
  const colAdj = P.x;
  const colHyp = P.text;
  const vertRole = beta ? "adj" : "opp";
  const horRole = beta ? "opp" : "adj";
  const vertCol = beta ? colAdj : colOpp;
  const horCol = beta ? colOpp : colAdj;
  const sw = (rola: "opp" | "adj" | "hyp") => (uses(rola) ? 4.5 : 2.5);
  const so = (rola: "opp" | "adj" | "hyp") => (uses(rola) ? 1 : 0.35);

  /* podpisy boków */
  const hn: [number, number] = [-Math.sin(alfa * RAD), -Math.cos(alfa * RAD)]; // normalna na zewnątrz
  const hOff = 12 + fs * 0.9 * Math.cos(alfa * RAD);
  const hm: [number, number] = [(A[0] + B[0]) / 2 + hn[0] * hOff, (A[1] + B[1]) / 2 + hn[1] * hOff];
  const horTxt = `${horRole === "adj" ? "przy" : "naprzeciw"} ${g} · b = ${bok(b)}`;
  const horW = horTxt.length * fs * 0.56;
  const horX = Math.min(W - horW / 2 - 6, Math.max(horW / 2 + 6, (A[0] + C[0]) / 2));

  /* kąty */
  const rArc = Math.max(16, Math.min(40, 0.42 * Math.min(b, a, c) * s + 10));
  const rArcB = Math.max(16, Math.min(34, 0.42 * Math.min(b, a) * s + 8));
  const gB = 270; // kierunek B → C (w dół)
  const angBA = 180 + alfa; // kierunek B → A: wektor (−b, −a) w układzie „y w górę”

  /* wiersze panelu */
  const sinV = opp / c;
  const cosV = adj / c;
  const tgV = opp / adj;
  const sin2 = Math.round(sinV * sinV * 1000) / 1000;
  const cos2 = Math.round((1 - sin2) * 1000) / 1000;
  const rows: { id: "sin" | "cos" | "tg"; nazwa: string; lic: [string, string, number]; mian: [string, string, number]; v: number; ex?: string }[] = [
    { id: "sin", nazwa: `sin ${g}`, lic: [L.opp, colOpp, opp], mian: ["c", colHyp, c], v: sinV, ex: exact?.[0] },
    { id: "cos", nazwa: `cos ${g}`, lic: [L.adj, colAdj, adj], mian: ["c", colHyp, c], v: cosV, ex: exact?.[1] },
    { id: "tg", nazwa: `tg ${g}`, lic: [L.opp, colOpp, opp], mian: [L.adj, colAdj, adj], v: tgV, ex: exact?.[2] },
  ];

  /* przyciski 30°, 45°, 60° */
  const bw = narrow ? 46 : 58;
  const bgap = narrow ? 6 : 8;
  const bx0 = W - 10 - 3 * bw - 2 * bgap;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Trójkąt prostokątny, kąt ${stopnie(alfaT)}, skala ${liczba(kT, 2)}`}>
      {/* ── nagłówek: kąt i skala ── */}
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={narrow ? 28 : 30} fontSize={narrow ? 16 : 19} fontWeight={700} fill={P.accent}>
          {`${g} = ${stopnie(th, 0)}`}
          <tspan fontSize={narrow ? 14 : 15} fontWeight={500} fill={P.dim}>{`  ${beta ? "α" : "β"} = ${stopnie(90 - th, 0)}`}</tspan>
        </text>
        {narrow ? (
          <text x={14} y={52} fontSize={fs} fill={P.muted}>
            {`k = ${liczba(k, 2)}`}
          </text>
        ) : (
          <text x={14} y={54} fontSize={fs} fill={P.muted}>
            {`k = ${liczba(k, 2)} · c = ${liczba(c0, 2)} · ${liczba(k, 2)} = ${liczba(c, 2)}`}
          </text>
        )}
      </g>

      <SvgPart id="gotowe" anchor={[bx0 - 16, 32]}>
        {[30, 45, 60].map((v, i) => (
          <Btn
            key={v}
            x={bx0 + i * (bw + bgap)}
            y={12}
            w={bw}
            label={`${v}°`}
            aria={`Ustaw kąt ${g} = ${v}°`}
            size={narrow ? 14 : 15}
            on={Math.abs((beta ? 90 - alfaT : alfaT) - v) < 1e-6}
            onClick={() => scene.setValue("alfa", beta ? 90 - v : v)}
          />
        ))}
      </SvgPart>

      {/* ── wzorzec k = 1 ── */}
      {wzorzec && Math.abs(kT - 1) > 0.01 && (
        <SvgPart id="wzorzec" anchor={[x0 + c0 * Math.cos(alfa * RAD) * s + 18, yb - c0 * Math.sin(alfa * RAD) * s - 14]}>
          <path
            d={`M${A[0]},${A[1]} L${x0 + c0 * Math.cos(alfa * RAD) * s},${yb} L${x0 + c0 * Math.cos(alfa * RAD) * s},${yb - c0 * Math.sin(alfa * RAD) * s} Z`}
            fill={P.text}
            fillOpacity={0.04}
            stroke={P.muted}
            strokeWidth={1.6}
            strokeDasharray="6 5"
          />
          <Label x={x0 + c0 * Math.cos(alfa * RAD) * s + 6} y={yb - c0 * Math.sin(alfa * RAD) * s + (kT > 1 ? 14 : -12)} size={13} color={P.muted} anchor="start" weight={500}>
            k = 1
          </Label>
        </SvgPart>
      )}

      {/* ── boki ── */}
      <SvgPart id="przeciwprostokatna" anchor={[hm[0] + hn[0] * 30, hm[1] + hn[1] * 30]}>
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="transparent" strokeWidth={18} />
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={colHyp} strokeOpacity={so("hyp")} strokeWidth={sw("hyp")} strokeLinecap="round" />
        <Label x={hm[0]} y={hm[1] - fs * 0.6} size={fs} anchor="end" color={colHyp} weight={500}>
          {hypTxt}
        </Label>
        <Label x={hm[0]} y={hm[1] + fs * 0.6} size={fs} anchor="end" color={colHyp}>
          {`c = ${bok(c)}`}
        </Label>
      </SvgPart>
      <SvgPart id={vertRole === "opp" ? "naprzeciw" : "przy"} anchor={[B[0] + 14 + vertW, (B[1] + C[1]) / 2 - 24]}>
        <line x1={C[0]} y1={C[1]} x2={B[0]} y2={B[1]} stroke="transparent" strokeWidth={18} />
        <line x1={C[0]} y1={C[1]} x2={B[0]} y2={B[1]} stroke={vertCol} strokeOpacity={so(vertRole)} strokeWidth={sw(vertRole)} strokeLinecap="round" />
        <Label x={B[0] + 12} y={(B[1] + C[1]) / 2 - fs * 0.6} size={fs} anchor="start" color={vertCol} weight={500}>
          {`${vertRole === "opp" ? "naprzeciw" : "przy"} ${g}`}
        </Label>
        <Label x={B[0] + 12} y={(B[1] + C[1]) / 2 + fs * 0.6} size={fs} anchor="start" color={vertCol}>
          {`a = ${bok(a)}`}
        </Label>
      </SvgPart>
      <SvgPart id={horRole === "adj" ? "przy" : "naprzeciw"} anchor={[horX + horW / 2 + 16, yb + 20]}>
        <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke="transparent" strokeWidth={18} />
        <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={horCol} strokeOpacity={so(horRole)} strokeWidth={sw(horRole)} strokeLinecap="round" />
        <Label x={horX} y={yb + 18} size={fs} color={horCol}>
          {horTxt}
        </Label>
      </SvgPart>

      {/* ── kąt prosty ── */}
      <SvgPart id="kat-prosty" anchor={[C[0] - 30, C[1] - 30]}>
        <RightMark x={C[0]} y={C[1]} d1={[-1, 0]} d2={[0, -1]} size={Math.min(14, Math.max(7, Math.min(a, b) * s * 0.3))} />
      </SvgPart>

      {/* ── kąt ostry, od którego nazywamy boki ── */}
      <SvgPart id="kat" anchor={beta ? [B[0] - 26, B[1] + rArcB + 24] : [A[0] + rArc + 26, A[1] - 14]}>
        {!beta ? (
          <>
            <path d={`M${A[0]},${A[1]} L${arcPath(A[0], A[1], rArc, 0, alfa).slice(1)} Z`} fill={P.accent} fillOpacity={0.16} />
            <path d={arcPath(A[0], A[1], rArc, 0, alfa)} fill="none" stroke={P.accent} strokeWidth={2.5} />
            <Label x={A[0] + (rArc + 11) * Math.cos((alfa / 2) * RAD)} y={A[1] - (rArc + 11) * Math.sin((alfa / 2) * RAD)} size={fs + 1} color={P.accent} weight={700} anchor="start">
              α
            </Label>
          </>
        ) : (
          <>
            <path d={`M${B[0]},${B[1]} L${arcPath(B[0], B[1], rArcB, angBA, gB).slice(1)} Z`} fill={P.accent} fillOpacity={0.16} />
            <path d={arcPath(B[0], B[1], rArcB, angBA, gB)} fill="none" stroke={P.accent} strokeWidth={2.5} />
            <Label
              x={B[0] + (rArcB + 11) * Math.cos(((angBA + gB) / 2) * RAD)}
              y={B[1] - (rArcB + 11) * Math.sin(((angBA + gB) / 2) * RAD)}
              size={fs + 1}
              color={P.accent}
              weight={700}
              anchor="end"
            >
              β
            </Label>
          </>
        )}
      </SvgPart>
      {/* ── panel ilorazów ── */}
      {liczby && (
        <g fontFamily={FONT}>
          <rect x={panelX} y={panelY} width={panelW} height={panelH} rx={14} fill={P.panel} stroke={P.faint} pointerEvents="none" />
          <SvgPart id="ilorazy" anchor={[panelX + panelW - 4, panelY + 4]}>
            {rows.map((r, i) => {
              const y = panelY + pad + i * rowH + rowH / 2;
              const on = pokaz === r.id;
              const off = pokaz !== "wszystko" && !on;
              const base = off ? P.dim : P.text;
              return (
                <g key={r.id}>
                  {on && <rect x={panelX + 6} y={y - rowH / 2 + 1} width={panelW - 12} height={rowH - 2} rx={8} fill={P.accent} fillOpacity={0.12} pointerEvents="none" />}
                  <text x={panelX + 14} y={y} dy="0.35em" fontSize={fs} fill={base} fontWeight={on ? 700 : 500} pointerEvents="none">
                    <tspan fill={on ? P.accent : base}>{r.nazwa}</tspan>
                    <tspan>{" = "}</tspan>
                    <tspan fill={off ? P.dim : r.lic[1]} fontWeight={700}>{r.lic[0]}</tspan>
                    <tspan>/</tspan>
                    <tspan fill={off ? P.dim : r.mian[1]} fontWeight={700}>{r.mian[0]}</tspan>
                    <tspan>{" = "}</tspan>
                    <tspan fill={off ? P.dim : r.lic[1]}>{bok(r.lic[2])}</tspan>
                    <tspan>/</tspan>
                    <tspan fill={off ? P.dim : r.mian[1]}>{bok(r.mian[2])}</tspan>
                    <tspan>{` ${rowna(r.v)} `}</tspan>
                    <tspan fill={off ? P.dim : P.accent} fontWeight={700}>{liczba(r.v, 3)}</tspan>
                    {r.ex && r.ex !== liczba(r.v, 3) && <tspan fill={off ? P.dim : P.muted}>{` (${r.ex})`}</tspan>}
                  </text>
                </g>
              );
            })}
          </SvgPart>
          {jedynka && (
            <SvgPart id="jedynka" anchor={[panelX + panelW - 4, panelY + pad + 3 * rowH + rowH / 2]}>
              <line x1={panelX + 12} y1={panelY + pad + 3 * rowH} x2={panelX + panelW - 12} y2={panelY + pad + 3 * rowH} stroke={P.faint} pointerEvents="none" />
              <text x={panelX + 14} y={panelY + pad + 3.5 * rowH} dy="0.35em" fontSize={fs} fill={pokaz === "wszystko" ? P.text : P.dim} fontWeight={500} pointerEvents="none">
                {`sin²${g} + cos²${g} = ${liczba(sin2, 3)} + ${liczba(cos2, 3)} = `}
                <tspan fill={P.accent} fontWeight={700}>1</tspan>
              </text>
            </SvgPart>
          )}
        </g>
      )}
    </SvgStage>
  );
}
