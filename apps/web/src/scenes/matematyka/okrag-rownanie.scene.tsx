// zespół: mlo
/**
 * Równanie okręgu (x − a)² + (y − b)² = r² w układzie współrzędnych (SVG) – lekcja LO 3, zakres podstawowy,
 * „Równanie okręgu”.
 *
 * Okrąg o środku S = (a, b) i promieniu r (te same jednostki na obu osiach). Punkt P = (px, py) przeciąga się po
 * kratkach (albo suwaki `px`, `py`). Trójkąt prostokątny o przyprostokątnych |px − a| (poziomo, błękit) i |py − b|
 * (pionowo, fiolet) i przeciwprostokątnej SP pokazuje, skąd bierze się równanie: z twierdzenia Pitagorasa
 * |SP|² = (px − a)² + (py − b)². Nad rysunkiem: równanie okręgu, rachunek dla P i porównanie z r²:
 * równe – P leży na okręgu, mniejsze – wewnątrz koła, większe – na zewnątrz.
 * `osie` – punkty wspólne okręgu z osiami układu (z równania: y = 0 → (x − a)² = r² − b², x = 0 → (y − b)² = r² − a²).
 *
 * Elementy (id → YAML `parts`): "rownanie", "srodek", "promien", "okrag", "punkt", "trojkat", "rachunek", "przeciecia".
 * Stan (`params` / `state` / `controls`):
 *   a, b – środek; r – promień (albo `r2` – kwadrat promienia, np. 8 dla r = 2√2; `r2` ma pierwszeństwo),
 *   px, py – punkt P (przeciąganie zmienia je przez setValue – w lekcji najlepiej jako suwaki),
 *   trojkat (bool, domyślnie true), punkt (bool – czy pokazać P, domyślnie true), osie (bool, domyślnie false),
 *   krok – dokładność przeciągania (domyślnie 1),
 *   xmin, xmax, ymin, ymax – widok (params; domyślnie −6…8 i −6…6, krótsza oś się wydłuża).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label, RightMark } from "./trygonometria-trojkata-wspolne";
import { Siatka, Uchwyt, clamp, krokPodzialki, num, osie, useClipId, useDrag } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

const EPS = 1e-9;

/** D = s²·t, t bez kwadratów (D całkowite ≥ 0). */
function rozklad(D: number): [number, number] {
  let s = 1;
  let t = D;
  for (let k = 2; k * k <= t; k++) {
    while (t % (k * k) === 0) {
      t /= k * k;
      s *= k;
    }
  }
  return [s, t];
}
/** √D dokładnie, gdy D jest całkowite: 5, 2√2, √13; inaczej przybliżenie. */
function pierw(D: number): string {
  if (D < 0) return "—";
  if (Number.isInteger(D)) {
    const [s, t] = rozklad(D);
    if (t === 1) return String(s);
    return `${s === 1 ? "" : s}√${t}`;
  }
  return liczba(Math.sqrt(D), 2);
}
/** „(x − 2)²”, „(y + 1)²”, „x²”. */
function nawias(v: string, a: number): string {
  if (Math.abs(a) < EPS) return `${v}²`;
  return `(${v} ${a > 0 ? "−" : "+"} ${liczba(Math.abs(a), 2)})²`;
}
/** „(5 − 2)²”, „(3 + 1)²”, „(−4 − 2)²” – podstawienie liczby za zmienną. */
function podst(x: number, a: number): string {
  const xs = liczba(x, 2);
  if (Math.abs(a) < EPS) return x < 0 ? `(${xs})²` : `${xs}²`;
  return `(${xs} ${a > 0 ? "−" : "+"} ${liczba(Math.abs(a), 2)})²`;
}
const pt = (x: number, y: number) => {
  const c = Number.isInteger(x) && Number.isInteger(y);
  return `(${liczba(x, 2)}${c ? ", " : "; "}${liczba(y, 2)})`;
};

export default function OkragRownanie() {
  const scene = useScene();
  const aT = num(useSceneValue<unknown>("a", 2), 2);
  const bT = num(useSceneValue<unknown>("b", -1), -1);
  const rIn = Math.max(0.5, num(useSceneValue<unknown>("r", 5), 5));
  const r2In = useSceneValue<unknown>("r2", null);
  const r2T = r2In == null || r2In === "" ? rIn * rIn : Math.max(0.25, num(r2In, rIn * rIn));
  const rT = Math.sqrt(r2T);
  const pxIn = num(useSceneValue<unknown>("px", 5), 5);
  const pyIn = num(useSceneValue<unknown>("py", 3), 3);
  const trojkat = useSceneValue<unknown>("trojkat", true) !== false;
  const pokazP = useSceneValue<unknown>("punkt", true) !== false;
  const osieW = useSceneValue<unknown>("osie", false) === true;
  const krok = Math.max(0.25, num(useSceneValue<unknown>("krok", 1), 1));
  const xmin = num(useSceneValue<unknown>("xmin", -6), -6);
  const xmax = num(useSceneValue<unknown>("xmax", 8), 8);
  const ymin = num(useSceneValue<unknown>("ymin", -6), -6);
  const ymax = num(useSceneValue<unknown>("ymax", 6), 6);
  const clipId = useClipId("okr");

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? Math.round(clamp(size.h || 420, 360, 440)) : 470;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;

  const [a, b, r, px, py] = useTween([aT, bT, rT, pxIn, pyIn], 8, scene.motion > 0) as [number, number, number, number, number];

  /* ── rachunek dla P (wartości docelowe – dokładne) ── */
  const dx = pxIn - aT;
  const dy = pyIn - bT;
  const suma = dx * dx + dy * dy;
  const rowne = Math.abs(suma - r2T) < 1e-7;
  const wynik = rowne ? "na" : suma < r2T ? "wew" : "zew";
  const r2t = liczba(r2T, 2);
  const rownanie = `${nawias("x", aT)} + ${nawias("y", bT)} = ${r2t}`;
  const opisS = `S = ${pt(aT, bT)}, r = ${pierw(r2T)}`;
  const podstawienie = `${podst(pxIn, aT)} + ${podst(pyIn, bT)} = ${liczba(dx * dx, 2)} + ${liczba(dy * dy, 2)} = ${liczba(suma, 2)}`;
  const werdykt =
    wynik === "na"
      ? { t: `${liczba(suma, 2)} = ${r2t} – P leży na okręgu`, c: P.accent }
      : wynik === "wew"
        ? { t: `${liczba(suma, 2)} < ${r2t} – P leży wewnątrz koła`, c: P.x }
        : { t: `${liczba(suma, 2)} > ${r2t} – P leży na zewnątrz koła`, c: P.warn };

  const wiersze: { t: string; c: string; b?: boolean; id?: string }[] = [
    { t: rownanie, c: P.text, b: true, id: "rownanie" },
    ...(narrow ? [{ t: opisS, c: P.muted, id: "rownanie" }] : []),
    ...(pokazP
      ? narrow
        ? [
            { t: `P = ${pt(pxIn, pyIn)}: ${podstawienie.split(" = ").slice(0, 1)[0]}`, c: P.muted, id: "rachunek" },
            { t: `= ${podstawienie.split(" = ").slice(1).join(" = ")}`, c: P.muted, id: "rachunek" },
            { t: werdykt.t, c: werdykt.c, b: true, id: "rachunek" },
          ]
        : [
            { t: `P = ${pt(pxIn, pyIn)}: ${podstawienie}`, c: P.muted, id: "rachunek" },
            { t: werdykt.t, c: werdykt.c, b: true, id: "rachunek" },
          ]
      : []),
  ];
  const rowH = narrow ? 19 : 22;
  const top0 = narrow ? 6 : 8;
  const top = top0 + wiersze.length * rowH + 8;

  /* ── układ ── */
  const box = { x: narrow ? 12 : 16, y: top + 4, w: 0, h: 0 };
  box.w = W - box.x - (narrow ? 22 : 28);
  box.h = H - box.y - 18;
  const o = osie(box, xmin, xmax, ymin, ymax, true);
  const { X, Y } = o;
  const u = (X(1) - X(0)) || 1;
  const krokP = krokPodzialki(Math.max(o.x1 - o.x0, o.y1 - o.y0), narrow ? 9 : 16);

  const drag = useDrag(svgRef, (p) => {
    const nx = clamp(Math.round(o.odX(p.x) / krok) * krok, Math.ceil(o.x0), Math.floor(o.x1));
    const ny = clamp(Math.round(o.odY(p.y) / krok) * krok, Math.ceil(o.y0), Math.floor(o.y1));
    if (Math.abs(nx - pxIn) > EPS) scene.setValue("px", nx);
    if (Math.abs(ny - pyIn) > EPS) scene.setValue("py", ny);
  });

  /* przecięcia z osiami (wartości docelowe) */
  const przec: { x: number; y: number; t: string }[] = [];
  if (osieW) {
    const dX = r2T - bT * bT; // y = 0
    if (dX > EPS) {
      const s = Math.sqrt(dX);
      const ex = Number.isInteger(dX) && Number.isInteger(Math.sqrt(dX));
      przec.push({ x: aT - s, y: 0, t: ex ? pt(aT - s, 0) : `(${liczba(aT, 2)} − ${pierw(dX)}, 0)` });
      przec.push({ x: aT + s, y: 0, t: ex ? pt(aT + s, 0) : `(${liczba(aT, 2)} + ${pierw(dX)}, 0)` });
    } else if (Math.abs(dX) <= EPS) przec.push({ x: aT, y: 0, t: pt(aT, 0) });
    const dY = r2T - aT * aT; // x = 0
    if (dY > EPS) {
      const s = Math.sqrt(dY);
      const ex = Number.isInteger(dY) && Number.isInteger(Math.sqrt(dY));
      przec.push({ x: 0, y: bT - s, t: ex ? pt(0, bT - s) : `(0, ${liczba(bT, 2)} − ${pierw(dY)})` });
      przec.push({ x: 0, y: bT + s, t: ex ? pt(0, bT + s) : `(0, ${liczba(bT, 2)} + ${pierw(dY)})` });
    } else if (Math.abs(dY) <= EPS) przec.push({ x: 0, y: bT, t: pt(0, bT) });
  }

  /* promień – rysowany w stronę przeciwną do P, żeby nie nakładał się na trójkąt */
  const katP = Math.atan2(py - b, px - a);
  const katR = Number.isFinite(katP) && (Math.abs(px - a) > EPS || Math.abs(py - b) > EPS) ? katP + Math.PI : Math.PI * 0.75;
  const Rk = { x: a + r * Math.cos(katR), y: b + r * Math.sin(katR) };
  const kolSP = wynik === "na" ? P.accent : wynik === "wew" ? P.x : P.warn;
  // podpis pionowej przyprostokątnej: po stronie, po której jest miejsce w kadrze
  const prawoMiejsce = px >= a ? X(px) + 100 < box.x + box.w : X(px) - 100 < box.x;
  const dlSP = Math.hypot(dx, dy);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Okrąg ${rownanie}. ${pokazP ? werdykt.t : ""}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} />
        </clipPath>
      </defs>

      {/* ── wiersze nad rysunkiem ── */}
      {(["rownanie", "rachunek"] as const).map((id) => {
        const idx = wiersze.map((w, i) => (w.id === id ? i : -1)).filter((i) => i >= 0);
        if (!idx.length) return null;
        return (
          <SvgPart key={id} id={id} anchor={[W - 24, top0 + idx[0]! * rowH + rowH / 2 + 2]}>
            <g fontFamily={FONT} pointerEvents="none">
              {idx.map((i) => (
                <text key={i} x={14} y={top0 + (i + 1) * rowH - 4} fontSize={i === 0 ? fs + 2 : fs} fontWeight={wiersze[i]!.b ? 700 : 500} fill={wiersze[i]!.c}>
                  {wiersze[i]!.t}
                  {i === 0 && !narrow && <tspan fill={P.muted} fontWeight={500} fontSize={fs}>{`     ${opisS}`}</tspan>}
                </text>
              ))}
            </g>
          </SvgPart>
        );
      })}

      <Siatka o={o} krokX={krokP} krokY={krokP} fs={fs - 1} />

      <g clipPath={`url(#${clipId})`}>
        <SvgPart id="okrag" anchor={[X(a - r * 0.71) - 10, Y(b + r * 0.71) - 10]}>
          <circle cx={X(a)} cy={Y(b)} r={r * u} fill={P.y} fillOpacity={0.06} stroke={P.y} strokeWidth={2.8} />
        </SvgPart>
        <SvgPart id="promien" anchor={[X((a + Rk.x) / 2) - 18, Y((b + Rk.y) / 2) - 18]}>
          <line x1={X(a)} y1={Y(b)} x2={X(Rk.x)} y2={Y(Rk.y)} stroke={P.y} strokeWidth={2} strokeDasharray="6 5" />
          <Label x={X((a + Rk.x) / 2) + 4} y={Y((b + Rk.y) / 2) + 14} size={fs} color={P.y} weight={700}>
            {`r = ${pierw(r2T)}`}
          </Label>
        </SvgPart>

        {pokazP && (
          <SvgPart id="trojkat" anchor={[X((a + px) / 2), Y(b) + (py >= b ? 24 : -24)]}>
            {trojkat && (Math.abs(dx) > EPS || Math.abs(dy) > EPS) && (
              <g pointerEvents="none">
                <line x1={X(a)} y1={Y(b)} x2={X(px)} y2={Y(b)} stroke={P.x} strokeWidth={3.2} />
                <line x1={X(px)} y1={Y(b)} x2={X(px)} y2={Y(py)} stroke={P.y} strokeWidth={3.2} />
                {Math.abs(dx) > EPS && Math.abs(dy) > EPS && (
                  <RightMark x={X(px)} y={Y(b)} d1={[px > a ? -1 : 1, 0]} d2={[0, py > b ? -1 : 1]} size={11} color={P.muted} />
                )}
                {Math.abs(dx) > EPS && (
                  <Label x={X((a + px) / 2)} y={Y(b) + (py >= b ? 15 : -15)} size={fs - 1} color={P.x} weight={700}>
                    {`|x − a| = ${liczba(Math.abs(dx), 2)}`}
                  </Label>
                )}
                {Math.abs(dy) > EPS && (
                  <Label
                    x={X(px) + (prawoMiejsce ? 8 : -8)}
                    y={Y((b + py) / 2)}
                    size={fs - 1}
                    color={P.y}
                    weight={700}
                    anchor={prawoMiejsce ? "start" : "end"}
                  >
                    {`|y − b| = ${liczba(Math.abs(dy), 2)}`}
                  </Label>
                )}
              </g>
            )}
            <line x1={X(a)} y1={Y(b)} x2={X(px)} y2={Y(py)} stroke={kolSP} strokeWidth={2.4} />
            {dlSP > EPS && (
              <Label x={X((a + px) / 2) + (py >= b ? -10 : 10)} y={Y((b + py) / 2) + (px >= a ? -12 : 12)} size={fs - 1} color={kolSP} weight={700} anchor={py >= b ? "end" : "start"}>
                {`|SP| = ${pierw(suma)}`}
              </Label>
            )}
          </SvgPart>
        )}

        <SvgPart id="srodek" anchor={[X(a) - 20, Y(b) + 22]}>
          <circle cx={X(a)} cy={Y(b)} r={5.5} fill={P.text} stroke="#0b0a1c" strokeWidth={2} />
          <Label x={X(a) - 8} y={Y(b) - 14} size={fs} color={P.text} anchor="end" weight={700}>
            {`S${pt(aT, bT)}`}
          </Label>
        </SvgPart>

        <SvgPart id="przeciecia" anchor={przec[0] ? [X(przec[0].x) - 18, Y(przec[0].y) - 22] : [box.x + 30, box.y + 30]}>
          {przec.map((q, i) => (
            <g key={i} pointerEvents="none">
              <circle cx={X(q.x)} cy={Y(q.y)} r={5.5} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
              <Label x={X(q.x) + (q.y === 0 ? 0 : 8)} y={Y(q.y) + (q.y === 0 ? (i % 2 ? 18 : -16) : 0)} size={fs - 2} color={P.accent} anchor={q.y === 0 ? "middle" : "start"}>
                {q.t}
              </Label>
            </g>
          ))}
        </SvgPart>
      </g>

      {pokazP && (
        <SvgPart id="punkt" anchor={[clamp(X(px) + 26, box.x + 20, W - 24), clamp(Y(py) - 24, box.y + 16, H - 20)]}>
          <g {...drag}>
            <Uchwyt x={X(px)} y={Y(py)} kolor={P.accent} r={7} />
          </g>
          <Label x={X(px) + (px >= a ? 14 : -14)} y={Y(py) - 18} size={fs} color={P.accent} anchor={px >= a ? "start" : "end"} weight={700}>
            P
          </Label>
        </SvgPart>
      )}
    </SvgStage>
  );
}
