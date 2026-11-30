/**
 * Trygonometria na półokręgu: kąty od 0° do 180° (SVG) – zespół M3, matematyka LO kl. III (zakres podstawowy).
 *
 * Tryb „okrag” (domyślny): wierzchołek kąta w O = (0, 0), ramię początkowe na dodatniej półosi OX, ramię końcowe
 *   obraca się przeciwnie do ruchu wskazówek zegara o α ∈ [0°, 180°]. Punkt P na ramieniu przeciąga się palcem /
 *   myszą po półokręgu (albo suwakiem `alfa`). Dla r = 1 (półokrąg jednostkowy): cos α = x (błękitny odcinek na
 *   osi OX – ujemny, gdy kąt jest rozwarty), sin α = y (fioletowa wysokość – zawsze ≥ 0), tg α = y/x (brak dla
 *   90°, bo x = 0). `r` > 1 – punkt P dalej na tym samym ramieniu (np. P = (−3, 4), r = 5): ilorazy y/r, x/r, y/x
 *   są takie same jak dla punktu na półokręgu jednostkowym (trójkąty podobne). `symetria` – punkt P′ dla kąta
 *   180° − α: ta sama wysokość y, przeciwne x. `prosta` – cała prosta przez O i P: jej współczynnik kierunkowy to
 *   a = y/x = tg α (prosta rosnąca dla kąta ostrego, malejąca dla rozwartego, pionowa dla 90°).
 *   `gotowe` – przyciski kątów w scenie (np. "30;90;150"; tylko na szerszym płótnie).
 * Tryb „pole”: trójkąt o bokach a (na osi OX) i b oraz kącie γ między nimi (wierzchołek C = O). Wierzchołek B
 *   przeciąga się po łuku o promieniu b. Wysokość h opuszczona z B na prostą boku a to h = b · sin γ – dla kąta
 *   rozwartego spodek D leży na przedłużeniu boku a, a w trójkącie BDC kąt przy C to 180° − γ (ten sam sinus).
 *   Pole P = ½ · a · h = ½ · a · b · sin γ. `figura: "rownoleglobok"` – dorysowany drugi taki sam trójkąt:
 *   równoległobok o polu a · b · sin γ.
 *
 * Kolory: akcent – kąt i wynik, błękit (P.x) – współrzędna x / cosinus / bok a na osi, fiolet (P.y) – współrzędna y /
 * sinus / wysokość, biel – ramię (promień) i bok b, różowy (P.warn) – „nie istnieje”.
 *
 * Elementy (id → YAML `parts`):
 *   okrag: "polokrag", "kat", "ramie", "punkt", "cosinus", "sinus", "tangens", "cwiartki", "symetria",
 *          "jednostkowy", "prosta", "gotowe";
 *   pole:  "podstawa", "bok-b", "kat", "wysokosc", "przedluzenie", "kat-przylegly", "pole", "punkt".
 *   Wiersze ramki z rachunkiem należą do tych samych elementów (wiersz sin α do "sinus", cos α do "cosinus",
 *   tg α do "tangens", r do "ramie", h do "wysokosc", P do "pole") – fokus kroku nie przygasza swojego wiersza.
 * Stan (`params` / `state` / `controls`):
 *   tryb ("okrag" | "pole"), alfa (0–180, stopnie; w lekcji jako suwak, bo przeciąganie go przestawia);
 *   okrag: r (odległość P od O, domyślnie 1), symetria, prosta, wartosci (true), tangens (true), cwiartki (true),
 *          gotowe (napis z kątami, domyślnie brak);
 *   pole:  a (4), b (3), nazwa ("γ"), jednostka (""), wysokosc (true), figura ("trojkat" | "rownoleglobok").
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Btn, Label, RAD, RightMark, arcPath, stopnie } from "./trygonometria-trojkata-wspolne";
import { Uchwyt, clamp, krokPodzialki, kwota, num, useDrag } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

/** Wartości dokładne dla kątów z tabeli: [sin, cos, tg] (null – tg nie istnieje). */
const DOKLADNE: Record<number, [string, string, string | null]> = {
  0: ["0", "1", "0"],
  30: ["½", "√3/2", "√3/3"],
  45: ["√2/2", "√2/2", "1"],
  60: ["√3/2", "½", "√3"],
  90: ["1", "0", null],
  120: ["√3/2", "−½", "−√3"],
  135: ["√2/2", "−√2/2", "−1"],
  150: ["½", "−√3/2", "−√3/3"],
  180: ["0", "−1", "0"],
};

/** Liczba do rachunku: całkowita bez przecinka, inna – do 2 miejsc; ujemna w nawiasie, gdy `nawias`. */
function n2(v: number, nawias = false): string {
  const r = Math.abs(v - Math.round(v)) < 0.005 ? Math.round(v) : v;
  const s = liczba(r, 2);
  return nawias && r < 0 ? `(${s})` : s;
}
/** Wartość ilorazu: „=” przy wyniku dokładnym do 3 miejsc, inaczej „≈”. */
function rowne(v: number): string {
  return Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-3 ? "=" : "≈";
}

/** Kąt (0–180) z położenia wskaźnika względem O; pod osią OX – przyciąga do 0° albo 180°. */
function katZ(cx: number, cy: number, x: number, y: number): number {
  let d = Math.atan2(cy - y, x - cx) / RAD;
  if (d < 0) d = x >= cx ? 0 : 180;
  const k15 = Math.round(d / 15) * 15;
  return Math.abs(d - k15) < 2 ? k15 : Math.round(d);
}

export default function TrygonometriaPolokregu() {
  const tryb = String(useSceneValue("tryb", "okrag"));
  return tryb === "pole" ? <Pole /> : <Okrag />;
}

interface Wiersz {
  t: ReactNode;
  c?: string;
  /** element, do którego należy wiersz (fokus na nim nie przygasza tego wiersza) */
  part?: string;
  /** znacznik „Odkrywaj” przy wierszu (gdy element nie ma nic na rysunku) */
  znacznik?: boolean;
}

/** Ramka z rachunkiem; każdy wiersz należy do elementu rysunku (np. wiersz cosinusa do „cosinus”). */
function Panel({ x, y, w, rows, fs, rowH }: { x: number; y: number; w: number; rows: Wiersz[]; fs: number; rowH: number }) {
  const h = rows.length * rowH + 12;
  return (
    <g fontFamily={FONT}>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={P.panel} stroke={P.faint} pointerEvents="none" />
      {rows.map((r, i) => {
        const yy = y + 6 + rowH * (i + 0.5);
        const txt = (
          <text x={x + 12} y={yy} dy="0.35em" fontSize={fs} fontWeight={600} fill={r.c ?? P.text} pointerEvents="none">
            {r.t}
          </text>
        );
        return r.part ? (
          <SvgPart key={i} id={r.part} anchor={r.znacznik ? [x + w - 20, yy] : undefined}>
            <rect x={x + 4} y={yy - rowH / 2} width={w - 8} height={rowH} fill="transparent" />
            {txt}
          </SvgPart>
        ) : (
          <g key={i}>{txt}</g>
        );
      })}
    </g>
  );
}

/* ───────────────────────── półokrąg ───────────────────────── */

function Okrag() {
  const scene = useScene();
  const alfaIn = clamp(num(useSceneValue<unknown>("alfa", 30), 30), 0, 180);
  const rIn = Math.max(0.2, num(useSceneValue<unknown>("r", 1), 1));
  const symetria = !!useSceneValue("symetria", false);
  const prosta = !!useSceneValue("prosta", false);
  const wartosci = useSceneValue<unknown>("wartosci", true) !== false;
  const tangens = useSceneValue<unknown>("tangens", true) !== false;
  const cwiartki = useSceneValue<unknown>("cwiartki", true) !== false;
  const gotowe = String(useSceneValue("gotowe", "") ?? "")
    .split(/[;,]/)
    .map((s) => s.trim())
    .filter((s) => s !== "")
    .map(Number)
    .filter((v) => Number.isFinite(v) && v >= 0 && v <= 180);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? 380 : 440;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;
  const side = W >= 700;
  const [alfa, rr] = useTween([alfaIn, rIn], 9, scene.motion > 0) as [number, number];

  /* liczby (z wartości docelowych, żeby podpisy nie migały w trakcie przejścia) */
  const aR = alfaIn * RAD;
  let cosV = Math.cos(aR);
  let sinV = Math.sin(aR);
  if (Math.abs(cosV) < 1e-12) cosV = 0;
  if (Math.abs(sinV) < 1e-12) sinV = 0;
  const xV = rIn * cosV;
  const yV = rIn * sinV;
  const jednostkowy = Math.abs(rIn - 1) < 1e-9;
  const calk = Number.isInteger(Math.round(alfaIn * 1e6) / 1e6) ? Math.round(alfaIn) : -1;
  const dok = jednostkowy ? DOKLADNE[calk] : undefined;
  const brakTg = Math.abs(cosV) < 1e-9;

  /* wiersze panelu */
  const rows: Wiersz[] = [];
  if (!jednostkowy) {
    const xi = Math.abs(xV - Math.round(xV)) < 0.005;
    const yi = Math.abs(yV - Math.round(yV)) < 0.005;
    rows.push({
      t: xi && yi ? `r = √(${n2(xV, true)}² + ${n2(yV)}²) = √${n2(xV * xV + yV * yV)} = ${n2(rIn)}` : `r = ${n2(rIn)},  P = (${n2(xV)}; ${n2(yV)})`,
      c: P.text,
      part: "ramie",
    });
  }
  const ex = (i: 0 | 1 | 2, v: number) => (dok && dok[i] !== null && dok[i] !== liczba(v, 3) ? `  (${dok[i]})` : "");
  rows.push({
    t: (
      <>
        <tspan fill={P.y}>sin α</tspan>
        <tspan>{jednostkowy ? " = y = " : ` = y/r = ${n2(yV)}/${n2(rIn)} ${rowne(sinV)} `}</tspan>
        <tspan fill={P.accent}>{liczba(sinV, 3)}</tspan>
        <tspan fill={P.muted}>{ex(0, sinV)}</tspan>
      </>
    ),
    part: "sinus",
  });
  rows.push({
    t: (
      <>
        <tspan fill={P.x}>cos α</tspan>
        <tspan>{jednostkowy ? " = x = " : ` = x/r = ${n2(xV)}/${n2(rIn)} ${rowne(cosV)} `}</tspan>
        <tspan fill={P.accent}>{liczba(cosV, 3)}</tspan>
        <tspan fill={P.muted}>{ex(1, cosV)}</tspan>
      </>
    ),
    part: "cosinus",
  });
  if (tangens)
    rows.push(
      brakTg
        ? {
            t: (
              <>
                <tspan>tg α = y/x: </tspan>
                <tspan fill={P.warn}>x = 0 – nie istnieje</tspan>
              </>
            ),
            part: "tangens",
            znacznik: true,
          }
        : {
            t: (
              <>
                <tspan>{`tg α = y/x = ${n2(yV)}/${n2(xV, true)} ${rowne(sinV / cosV)} `}</tspan>
                <tspan fill={P.accent}>{liczba(sinV / cosV, 3)}</tspan>
                <tspan fill={P.muted}>{ex(2, sinV / cosV)}</tspan>
              </>
            ),
            part: "tangens",
            znacznik: true,
          },
    );
  if (symetria) rows.push({ t: `180° − α = ${stopnie(180 - alfaIn)}: to samo y, przeciwne x`, c: P.muted, part: "symetria" });
  if (prosta && !brakTg) rows.push({ t: `prosta y = a·x, a = tg α ${rowne(sinV / cosV)} ${liczba(sinV / cosV, 3)}`, c: P.muted, part: "prosta" });
  if (prosta && brakTg) rows.push({ t: "prosta pionowa x = 0 – nie ma wzoru y = ax", c: P.warn, part: "prosta" });

  /* układ */
  const rowH = narrow ? 22 : 25;
  const showPanel = wartosci;
  const panelW = side ? 330 : W - 24;
  const panelH = showPanel ? rows.length * rowH + 12 : 0;
  const headH = narrow ? 58 : 66;
  const regL = 14;
  const regR = side ? W - panelW - 28 : W - 14;
  const regT = headH + 6;
  const regB = side ? H - 16 : H - 12 - (showPanel ? panelH + 10 : 0);
  const below = prosta ? 1.15 : 0; // ile jednostek pod osią OX
  const labBelow = narrow ? 34 : 40; // miejsce na podpis „x = cos α” pod osią
  const rmax = Math.max(1, rIn);
  const Rw = (regR - regL - 56) / 2; // promień z szerokości (z marginesem na podpisy −1 / 1)
  const Rh = prosta ? (regB - regT - 22) / (1.15 + below) : regB - regT - labBelow - 22;
  const R = Math.max(60, Math.min(Rw, Rh)); // promień w pikselach dla rmax
  const u = R / rmax; // piksele na jednostkę
  const cx = (regL + regR) / 2;
  const cy = prosta ? regT + 18 + 1.15 * R : regT + 18 + R + 4;
  const X = (v: number) => cx + v * u;
  const Y = (v: number) => cy - v * u;

  const setAlfa = (pt: { x: number; y: number }) => {
    const v = katZ(cx, cy, pt.x, pt.y);
    if (Math.abs(v - alfaIn) > 1e-9) scene.setValue("alfa", v);
  };
  const drag = useDrag(svgRef, setAlfa);

  const a = alfa * RAD;
  const px = X(rr * Math.cos(a));
  const py = Y(rr * Math.sin(a));
  const ux = X(Math.cos(a));
  const uy = Y(Math.sin(a));
  const sx = X(-rr * Math.cos(a));
  const fsL = fs - 1;

  /* podziałka */
  const ticks: number[] = [];
  if (rmax <= 1.5) ticks.push(-1, -0.5, 0.5, 1);
  else {
    const kt = krokPodzialki(rmax, narrow ? 3 : 5);
    for (let v = -Math.floor(rmax / kt) * kt; v <= rmax + 1e-9; v += kt) if (Math.abs(v) > 1e-9) ticks.push(Math.round(v * 1e6) / 1e6);
  }

  /* nagłówek */
  const st =
    alfaIn < 1e-9
      ? { t: "α = 0°: ramię na dodatniej półosi OX, y = 0", c: P.muted }
      : Math.abs(alfaIn - 180) < 1e-9
        ? { t: "α = 180°: ramię na ujemnej półosi OX, y = 0", c: P.muted }
        : Math.abs(alfaIn - 90) < 1e-9
          ? { t: "α = 90°: ramię na osi OY, x = 0", c: P.muted }
          : alfaIn < 90
            ? { t: "kąt ostry – I ćwiartka: x > 0, y > 0", c: P.muted }
            : { t: "kąt rozwarty – II ćwiartka: x < 0, y > 0", c: P.muted };
  const pokazGotowe = gotowe.length > 0 && W >= 460;
  const bw = 54;
  const bgap = 6;
  const bxs = side ? W - panelW - 14 : W - 12 - gotowe.length * (bw + bgap) + bgap;
  const btnY = side ? Math.max(headH + 8, (H - panelH) / 2 - 56) : 10;

  /* panel */
  const panX = side ? W - panelW - 14 : 12;
  const panY = side ? Math.max(headH + 60, (H - panelH) / 2) : H - panelH - 10;

  const arcR = Math.max(18, Math.min(46, R * 0.22));
  const mid = (alfa / 2) * RAD;
  /** x podpisu przesunięte tak, żeby napis o danej długości mieścił się w scenie */
  const wpasuj = (x: number, anchor: "start" | "end" | "middle", txt: string, size: number) => {
    const w = txt.length * size * 0.56;
    if (anchor === "start") return clamp(x, 6, W - 6 - w);
    if (anchor === "end") return clamp(x, 6 + w, W - 6);
    return clamp(x, 6 + w / 2, W - 6 - w / 2);
  };
  const sinTxt = jednostkowy ? `y = sin α = ${liczba(sinV, 2)}` : `y = ${n2(yV)}`;
  const sinW = sinTxt.length * fsL * 0.56;
  let sinAnchor: "start" | "end" = cosV >= 0 ? "start" : "end";
  let sinX = px + (cosV >= 0 ? 10 : -10);
  if (sinAnchor === "end" && sinX - sinW < 6) {
    sinAnchor = "start";
    sinX = px + 10;
  } else if (sinAnchor === "start" && sinX + sinW > W - 6) {
    sinAnchor = "end";
    sinX = px - 10;
  }
  const cosTxt = jednostkowy ? `x = cos α = ${liczba(cosV, 2)}` : `x = ${n2(xV)}`;
  const pTxt = jednostkowy ? "P" : `P = (${n2(xV)}; ${n2(yV)})`;
  const sTxt = `P′ (${stopnie(180 - alfaIn)})`;
  const lab = { x: cx + (arcR + 13) * Math.cos(mid), y: cy - (arcR + 13) * Math.sin(mid) };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Kąt ${stopnie(alfaIn)} na półokręgu jednostkowym`}>
      {/* nagłówek */}
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={narrow ? 26 : 30} fontSize={fs + 4} fontWeight={700} fill={P.accent}>
          {`α = ${stopnie(alfaIn)}`}
        </text>
        <text x={14} y={narrow ? 49 : 55} fontSize={fs} fill={st.c}>
          {st.t}
        </text>
      </g>

      {pokazGotowe && (
        <SvgPart id="gotowe" anchor={[bxs - 18, btnY + 20]}>
          {gotowe.map((v, i) => (
            <Btn
              key={v}
              x={side ? bxs + (i % 5) * (bw + bgap) : bxs + i * (bw + bgap)}
              y={side ? btnY + Math.floor(i / 5) * 46 : btnY}
              w={bw}
              label={`${v}°`}
              aria={`Ustaw kąt ${v}°`}
              size={fs - 1}
              on={Math.abs(alfaIn - v) < 1e-9}
              onClick={() => scene.setValue("alfa", v)}
            />
          ))}
        </SvgPart>
      )}

      {/* ćwiartki */}
      {cwiartki && (
        <SvgPart id="cwiartki" anchor={[X(rmax * 0.95), Y(rmax * 0.98) + 34]}>
          {[
            { t: "I", x: X(rmax * 0.95), on: alfaIn > 0 && alfaIn < 90, anchor: "end" as const },
            { t: "II", x: X(-rmax * 0.95), on: alfaIn > 90 && alfaIn < 180, anchor: "start" as const },
          ].map((c) => (
            <text key={c.t} x={c.x} y={Y(rmax * 0.98)} textAnchor={c.anchor} fontSize={fs + 3} fontWeight={700} fill={c.on ? P.text : P.dim} fillOpacity={c.on ? 0.95 : 0.55} fontFamily={FONT} pointerEvents="none">
              {c.t}
            </text>
          ))}
        </SvgPart>
      )}

      {/* osie i półokrąg */}
      <g pointerEvents="none" fontFamily={FONT}>
        {rmax > 1.5 &&
          ticks.map((v) => <line key={`g${v}`} x1={X(v)} y1={Y(prosta ? -rmax * 1.1 : 0)} x2={X(v)} y2={Y(rmax * 1.08)} stroke={P.grid} />)}
        {rmax > 1.5 &&
          ticks
            .filter((v) => v > 0)
            .map((v) => <line key={`h${v}`} x1={X(-rmax * 1.08)} y1={Y(v)} x2={X(rmax * 1.08)} y2={Y(v)} stroke={P.grid} />)}
        <line x1={X(-rmax * 1.12)} y1={cy} x2={X(rmax * 1.12)} y2={cy} stroke={P.line} strokeWidth={1.5} />
        <path d={`M${X(rmax * 1.12) + 9},${cy} l-9,-4.5 v9 Z`} fill={P.line} />
        <line x1={cx} y1={Y(prosta ? -rmax * 1.1 : 0)} x2={cx} y2={Y(rmax * 1.12)} stroke={P.line} strokeWidth={1.5} />
        <path d={`M${cx},${Y(rmax * 1.12) - 9} l-4.5,9 h9 Z`} fill={P.line} />
        <text x={X(rmax * 1.12) + 4} y={cy - 10} textAnchor="end" fontSize={fsL} fill={P.muted} fontStyle="italic">
          x
        </text>
        <text x={cx + 9} y={Y(rmax * 1.12) - 2} fontSize={fsL} fill={P.muted} fontStyle="italic">
          y
        </text>
        {ticks.map((v) => (
          <g key={`t${v}`}>
            <line x1={X(v)} y1={cy - 4} x2={X(v)} y2={cy + 4} stroke={P.line} />
            {(rmax <= 1.5 ? Math.abs(v) === 1 : true) && (
              <text x={X(v)} y={cy + fsL + 4} textAnchor="middle" fontSize={fsL} fill={P.dim}>
                {liczba(v)}
              </text>
            )}
          </g>
        ))}
        {(rmax <= 1.5 ? [1] : ticks.filter((v) => v > 0)).map((v) => (
          <g key={`ty${v}`}>
            <line x1={cx - 4} y1={Y(v)} x2={cx + 4} y2={Y(v)} stroke={P.line} />
            <text x={cx - 7} y={Y(v) - 8} textAnchor="end" fontSize={fsL} fill={P.dim}>
              {liczba(v)}
            </text>
          </g>
        ))}
        <text x={cx - 7} y={cy + fsL + 4} textAnchor="end" fontSize={fsL} fill={P.dim}>
          O
        </text>
      </g>

      <SvgPart id="polokrag" anchor={[X(-0.7071 * rmax) - 22, Y(0.7071 * rmax) - 22]}>
        {!jednostkowy && <path d={arcPath(cx, cy, rIn * u, 0, 180)} fill="none" stroke={P.muted} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="5 6" />}
        <path d={arcPath(cx, cy, u, 0, 180)} fill="none" stroke={P.text} strokeOpacity={jednostkowy ? 0.55 : 0.4} strokeWidth={jednostkowy ? 2 : 1.6} />
        {/* szerokie, niewidoczne pasmo do chwytania łuku */}
        <path d={arcPath(cx, cy, rr * u, 0, 180)} fill="none" stroke="transparent" strokeWidth={30} {...drag} />
      </SvgPart>

      {/* prosta przez O i P */}
      {prosta && (
        <SvgPart id="prosta" anchor={[X(-rr * Math.cos(a) * 0.9) + 20, Y(-rr * Math.sin(a) * 0.9)]}>
          {brakTg ? (
            <line x1={cx} y1={Y(-rmax * 1.1)} x2={cx} y2={Y(rmax * 1.1)} stroke={P.warn} strokeWidth={2.4} strokeDasharray="8 6" />
          ) : (
            (() => {
              const t = (rmax * 1.1) / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)), 0.2);
              const k = Math.min(t, rmax * 1.1 / Math.max(1e-6, Math.abs(Math.sin(a))));
              return <line x1={X(-k * Math.cos(a))} y1={Y(-k * Math.sin(a))} x2={X(k * Math.cos(a))} y2={Y(k * Math.sin(a))} stroke={P.text} strokeOpacity={0.75} strokeWidth={2.2} strokeDasharray="8 6" />;
            })()
          )}
        </SvgPart>
      )}

      {/* symetria 180° − α */}
      {symetria && (
        <SvgPart id="symetria" anchor={[sx + (sx < cx ? -30 : 30), py - 26]}>
          <line x1={cx} y1={cy} x2={sx} y2={py} stroke={P.text} strokeOpacity={0.55} strokeWidth={2.2} strokeDasharray="7 5" />
          <line x1={sx} y1={cy} x2={sx} y2={py} stroke={P.y} strokeOpacity={0.6} strokeWidth={3} strokeDasharray="5 4" />
          <line x1={cx} y1={cy} x2={sx} y2={cy} stroke={P.x} strokeOpacity={0.6} strokeWidth={4} strokeDasharray="5 4" />
          <line x1={Math.min(px, sx)} y1={py} x2={Math.max(px, sx)} y2={py} stroke={P.y} strokeOpacity={0.45} strokeWidth={1.3} strokeDasharray="3 5" />
          <circle cx={sx} cy={py} r={6} fill="#0b0a1c" stroke={P.text} strokeWidth={2.2} />
          <Label x={wpasuj(sx + (sx < cx ? -10 : 10), sx < cx ? "end" : "start", sTxt, fsL)} y={py - 14} size={fsL} anchor={sx < cx ? "end" : "start"} color={P.muted}>
            {sTxt}
          </Label>
        </SvgPart>
      )}

      {/* cos α = x: odcinek na osi OX */}
      <SvgPart id="cosinus" anchor={[(cx + px) / 2, cy + labBelow + 2]}>
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke={P.x} strokeWidth={6} strokeLinecap="round" />
        {Math.abs(px - cx) > 2 && (
          <Label x={wpasuj((cx + px) / 2, "middle", cosTxt, fsL)} y={cy + fsL + (narrow ? 20 : 22)} size={fsL} color={P.x} weight={700}>
            {cosTxt}
          </Label>
        )}
      </SvgPart>

      {/* sin α = y: wysokość */}
      <SvgPart id="sinus" anchor={[px + (cosV >= 0 ? 34 : -34), (cy + py) / 2 + 26]}>
        <line x1={px} y1={cy} x2={px} y2={py} stroke={P.y} strokeWidth={4.5} strokeLinecap="round" />
        {Math.abs(py - cy) > 2 && (
          <Label x={sinX} y={(cy + py) / 2} size={fsL} color={P.y} anchor={sinAnchor} weight={700}>
            {sinTxt}
          </Label>
        )}
      </SvgPart>

      {/* kąt α */}
      <SvgPart id="kat" anchor={[cx + (arcR + 34) * Math.cos(mid), cy - (arcR + 34) * Math.sin(mid) - 6]}>
        {alfa > 0.5 && <path d={`M${cx},${cy} L${arcPath(cx, cy, arcR, 0, alfa).slice(1)} Z`} fill={P.accent} fillOpacity={0.16} />}
        {alfa > 0.5 && <path d={arcPath(cx, cy, arcR, 0, alfa)} fill="none" stroke={P.accent} strokeWidth={2.6} />}
        <Label x={lab.x} y={alfa < 14 ? lab.y - 10 : lab.y} size={fs + 1} color={P.accent} weight={700}>
          α
        </Label>
      </SvgPart>

      {/* ramię końcowe OP */}
      <SvgPart id="ramie" anchor={[(cx + px) / 2 - 22 * Math.sin(a), (cy + py) / 2 - 22 * Math.cos(a)]}>
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={P.text} strokeWidth={3} strokeLinecap="round" />
        {!jednostkowy && (
          <Label x={(cx + px) / 2 - 14 * Math.sin(a) * (cosV >= 0 ? 1 : -1)} y={(cy + py) / 2 - 14 * Math.cos(a) * (cosV >= 0 ? 1 : -1)} size={fsL} weight={700}>
            {`r = ${n2(rIn)}`}
          </Label>
        )}
      </SvgPart>

      {/* punkt na półokręgu jednostkowym, gdy P leży dalej */}
      {!jednostkowy && (
        <SvgPart id="jednostkowy" anchor={[ux + (cosV >= 0 ? -30 : 30), uy - 24]}>
          <circle cx={ux} cy={uy} r={5.5} fill={P.text} stroke="#0b0a1c" strokeWidth={2} />
          <Label x={wpasuj(ux + (cosV >= 0 ? -10 : 10), cosV >= 0 ? "end" : "start", "(cos α; sin α)", fsL - 1)} y={uy - 12} size={fsL - 1} color={P.muted} anchor={cosV >= 0 ? "end" : "start"} weight={500}>
            (cos α; sin α)
          </Label>
        </SvgPart>
      )}

      {/* punkt P */}
      <SvgPart id="punkt" anchor={[px + (cosV >= 0 ? 30 : -30), py - 30]}>
        <g {...drag}>
          <Uchwyt x={px} y={py} />
        </g>
        <Label x={wpasuj(px + (cosV >= 0 ? 15 : -15), cosV >= 0 ? "start" : "end", pTxt, fs)} y={py - 17} size={fs} anchor={cosV >= 0 ? "start" : "end"} weight={700}>
          {pTxt}
        </Label>
      </SvgPart>

      {showPanel && <Panel x={panX} y={panY} w={panelW} rows={rows} fs={fs} rowH={rowH} />}
    </SvgStage>
  );
}

/* ───────────────────────── pole trójkąta ───────────────────────── */

function Pole() {
  const scene = useScene();
  const gIn = clamp(num(useSceneValue<unknown>("alfa", 120), 120), 1, 179);
  const aL = Math.max(0.1, num(useSceneValue<unknown>("a", 4), 4));
  const bL = Math.max(0.1, num(useSceneValue<unknown>("b", 3), 3));
  const nazwa = String(useSceneValue("nazwa", "γ"));
  const jedn = String(useSceneValue("jednostka", ""));
  const wys = useSceneValue<unknown>("wysokosc", true) !== false;
  const rown = String(useSceneValue("figura", "trojkat")) === "rownoleglobok";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? 380 : 440;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;
  const side = W >= 700;
  const [g] = useTween([gIn], 9, scene.motion > 0) as [number];

  const sinG = Math.sin(gIn * RAD);
  const h = bL * sinG;
  const pole = 0.5 * aL * h;
  const jm = jedn ? ` ${jedn}` : "";
  const j2 = jedn ? ` ${jedn}²` : "";
  const ostry = gIn < 90 - 1e-9;
  const prosty = Math.abs(gIn - 90) < 1e-9;
  const rows: Wiersz[] = [
    {
      t: (
        <>
          <tspan fill={P.y}>h</tspan>
          <tspan>{` = b · sin ${nazwa} = ${kwota(bL, 2)} · sin ${stopnie(gIn)} ${rowne(h)} `}</tspan>
          <tspan fill={P.y}>{`${kwota(h, 2)}${jm}`}</tspan>
        </>
      ),
      part: "wysokosc",
    },
    {
      t: (
        <>
          <tspan>{`P = ½ · a · h = ½ · ${kwota(aL, 2)} · ${kwota(h, 2)} ${rowne(pole)} `}</tspan>
          <tspan fill={P.accent}>{`${kwota(pole, 2)}${j2}`}</tspan>
        </>
      ),
      part: "pole",
    },
  ];
  if (rown)
    rows.push({
      t: (
        <>
          <tspan>{`równoległobok: a · b · sin ${nazwa} ${rowne(2 * pole)} `}</tspan>
          <tspan fill={P.accent}>{`${kwota(2 * pole, 2)}${j2}`}</tspan>
        </>
      ),
      part: "pole",
    });
  else rows.push({ t: `P = ½ · a · b · sin ${nazwa}`, c: P.muted, part: "pole" });

  /* układ: skala stała dla wszystkich kątów (B chodzi po łuku o promieniu b) */
  const rowH = narrow ? 22 : 25;
  const panelW = side ? 330 : W - 24;
  const panelH = rows.length * rowH + 12;
  const headH = narrow ? 74 : 84;
  const regL = 18;
  const regR = side ? W - panelW - 30 : W - 18;
  const regT = headH + 26;
  const regB = side ? H - 40 : H - panelH - 22 - 30;
  const xLo = -bL;
  const xHi = Math.max(aL, bL) + (rown ? bL : 0);
  const s = Math.min((regR - regL - 40) / (xHi - xLo), (regB - regT) / bL);
  const cx = regL + 20 + (regR - regL - 40 - (xHi - xLo) * s) / 2 - xLo * s;
  const cy = regB;
  const X = (v: number) => cx + v * s;
  const Y = (v: number) => cy - v * s;
  const gr = g * RAD;
  const Bx = X(bL * Math.cos(gr));
  const By = Y(bL * Math.sin(gr));
  const Ax = X(aL);
  const Dx = Bx;
  const Ex = X(aL + bL * Math.cos(gr));
  const fsL = fs - 1;

  const setG = (pt: { x: number; y: number }) => {
    const v = clamp(katZ(cx, cy, pt.x, pt.y), 1, 179);
    if (Math.abs(v - gIn) > 1e-9) scene.setValue("alfa", v);
  };
  const drag = useDrag(svgRef, setG);

  const arcR = Math.max(18, Math.min(40, Math.min(aL, bL) * s * 0.3));
  const mid = (g / 2) * RAD;
  const status = prosty
    ? `kąt prosty: bok b sam jest wysokością (sin 90° = 1)`
    : ostry
      ? bL * Math.cos(gIn * RAD) > aL
        ? "kąt ostry: wysokość pada za wierzchołek A"
        : "kąt ostry: wysokość pada na bok a"
      : "kąt rozwarty: wysokość pada na przedłużenie boku a";
  const panX = side ? W - panelW - 14 : 12;
  const panY = side ? (H - panelH) / 2 : H - panelH - 10;
  const labA = `a = ${kwota(aL, 2)}${jm}`;
  const labB = `b = ${kwota(bL, 2)}${jm}`;
  const nb = { x: -Math.sin(gr), y: -Math.cos(gr) }; // normalna do CB (na ekranie), na zewnątrz od trójkąta
  const wiersz3 = prosty
    ? "h = b, bo sin 90° = 1"
    : ostry
      ? `trójkąt BDC: h = b · sin ${nazwa}`
      : `trójkąt BDC: kąt przy C = 180° − ${nazwa} = ${stopnie(180 - gIn)}`;
  const zaA = ostry && bL * Math.cos(gIn * RAD) > aL; // spodek wysokości za wierzchołkiem A
  const bL0 = { x: cx + 0.68 * (Bx - cx) + nb.x * 16, y: cy + 0.68 * (By - cy) + nb.y * 16 };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Trójkąt o bokach a i b i kącie ${stopnie(gIn)} między nimi`}>
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={narrow ? 26 : 30} fontSize={fs + 4} fontWeight={700} fill={P.accent}>
          {`${nazwa} = ${stopnie(gIn)}`}
        </text>
        <text x={14} y={narrow ? 49 : 55} fontSize={fs} fill={P.muted}>
          {status}
        </text>
        <text x={14} y={narrow ? 70 : 78} fontSize={fs} fill={P.muted}>
          {wiersz3}
        </text>
      </g>

      {/* łuk, po którym chodzi B */}
      <path d={arcPath(cx, cy, bL * s, 0, 180)} fill="none" stroke={P.muted} strokeOpacity={0.35} strokeWidth={1.3} strokeDasharray="4 6" pointerEvents="none" />
      <path d={arcPath(cx, cy, bL * s, 0, 180)} fill="none" stroke="transparent" strokeWidth={28} {...drag} />

      {/* pole */}
      <SvgPart id="pole" anchor={[(cx + Ax + Bx) / 3, (cy * 2 + By) / 3]}>
        <path d={`M${cx},${cy} L${Ax},${cy} L${Bx},${By} Z`} fill={P.accent} fillOpacity={0.12} stroke="none" />
        {rown && (
          <path d={`M${Ax},${cy} L${Ex},${By} L${Bx},${By} Z`} fill={P.accent} fillOpacity={0.06} stroke={P.accent} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="6 5" />
        )}
        <line x1={Ax} y1={cy} x2={Bx} y2={By} stroke={P.text} strokeOpacity={0.45} strokeWidth={2} />
      </SvgPart>

      {/* przedłużenie boku a */}
      {!ostry && !prosty && (
        <SvgPart id="przedluzenie" anchor={[(cx + Dx) / 2, cy + 30]}>
          <line x1={Dx - 14} y1={cy} x2={cx} y2={cy} stroke={P.muted} strokeWidth={2} strokeDasharray="6 5" />
          {cx - Dx > 96 && (
            <Label x={(cx + Dx) / 2} y={cy + fsL + 8} size={fsL - 1} color={P.muted} weight={500}>
              przedłużenie
            </Label>
          )}
        </SvgPart>
      )}

      {zaA && <line x1={Ax} y1={cy} x2={Dx + 14} y2={cy} stroke={P.muted} strokeWidth={2} strokeDasharray="6 5" pointerEvents="none" />}

      {/* bok a */}
      <SvgPart id="podstawa" anchor={[(cx + Ax) / 2 + 40, cy + 34]}>
        <line x1={cx} y1={cy} x2={Ax} y2={cy} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
        <Label x={Math.max((cx + Ax) / 2, cx + labA.length * fsL * 0.3 + 14)} y={cy + fsL + 8} size={fsL} color={P.x} weight={700}>
          {labA}
        </Label>
        <Label x={Ax + 6} y={cy - 12} size={fsL} anchor="start" color={P.dim}>
          A
        </Label>
        <Label x={cx} y={cy + fsL + 8} size={fsL} color={P.dim}>
          C
        </Label>
      </SvgPart>

      {/* bok b */}
      <SvgPart id="bok-b" anchor={[bL0.x + nb.x * 30, bL0.y + nb.y * 30]}>
        <line x1={cx} y1={cy} x2={Bx} y2={By} stroke={P.text} strokeWidth={3.2} strokeLinecap="round" />
        <Label x={Math.max(bL0.x, 8 + labB.length * fsL * 0.56)} y={bL0.y} size={fsL} weight={700} anchor="end">
          {labB}
        </Label>
      </SvgPart>

      {/* wysokość */}
      {wys && (
        <SvgPart id="wysokosc" anchor={[Dx + (ostry ? 30 : -30), (cy + By) / 2 + 30]}>
          <line x1={Dx} y1={cy} x2={Bx} y2={By} stroke={P.y} strokeWidth={4} strokeLinecap="round" />
          {!prosty && <RightMark x={Dx} y={cy} d1={[ostry ? -1 : 1, 0]} d2={[0, -1]} size={12} color={P.y} />}
          <Label x={Dx + (ostry || prosty ? 10 : -10)} y={(cy + By) / 2} size={fsL} color={P.y} anchor={ostry || prosty ? "start" : "end"} weight={700}>
            h
          </Label>
          {!prosty && (
            <Label x={Dx} y={cy + fsL + 8} size={fsL - 1} color={P.y} weight={500}>
              D
            </Label>
          )}
        </SvgPart>
      )}

      {/* kąt γ i kąt przyległy 180° − γ */}
      <SvgPart id="kat" anchor={[cx + (arcR + 30) * Math.cos(mid), cy - (arcR + 30) * Math.sin(mid) - 8]}>
        <path d={`M${cx},${cy} L${arcPath(cx, cy, arcR, 0, g).slice(1)} Z`} fill={P.accent} fillOpacity={0.16} />
        <path d={arcPath(cx, cy, arcR, 0, g)} fill="none" stroke={P.accent} strokeWidth={2.6} />
        <Label x={cx + (arcR + 12) * Math.cos(mid)} y={cy - (arcR + 12) * Math.sin(mid)} size={fs + 1} color={P.accent} weight={700}>
          {nazwa}
        </Label>
      </SvgPart>
      {!ostry && !prosty && (
        <SvgPart id="kat-przylegly" anchor={[cx - (arcR + 40) * Math.cos(((180 - g) / 2) * RAD), cy - (arcR * 0.7 + 30) * Math.sin(((180 - g) / 2) * RAD) - 10]}>
          <path d={arcPath(cx, cy, arcR * 0.7, g, 180)} fill="none" stroke={P.y} strokeWidth={2.2} strokeDasharray="4 3" />
          <Label
            x={cx - (arcR * 0.7 + 12) * Math.cos(((180 - g) / 2) * RAD)}
            y={cy - (arcR * 0.7 + 12) * Math.sin(((180 - g) / 2) * RAD) - 4}
            size={fsL - 1}
            color={P.y}
            anchor="end"
            weight={600}
          >
            {stopnie(180 - gIn)}
          </Label>
        </SvgPart>
      )}

      {/* wierzchołek B do przeciągania */}
      <SvgPart id="punkt" anchor={[Bx + 30, By - 30]}>
        <g {...drag}>
          <Uchwyt x={Bx} y={By} />
        </g>
        <Label x={Bx + 15} y={By - 16} size={fs} anchor="start" weight={700}>
          B
        </Label>
      </SvgPart>

      <Panel x={panX} y={panY} w={panelW} rows={rows} fs={fs} rowH={rowH} />
    </SvgStage>
  );
}
