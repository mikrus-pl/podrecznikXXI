/**
 * Ciąg rekurencyjny aₙ₊₁ = p·aₙ + d na wykresie pajęczynowym i na osi (SVG) – zespół R3b (matematyka LO kl. III,
 * zakres rozszerzony). Wszystkie wyrazy, punkt stały i opis monotoniczności są liczone z przepisu.
 *
 * Wykres pajęczynowy: prosta y = f(x) = p·x + d (przepis) i przekątna y = x. Od a₁ na osi x idziemy pionowo do
 * wykresu (wartość a₂ = f(a₁)), poziomo do przekątnej (a₂ wraca na oś x), znów pionowo do wykresu… Schodki
 * pokazują kolejne wyrazy. Przecięcie wykresu z przekątną to punkt stały g = p·g + d (g = d/(1 − p)), a odległość
 * od niego mnoży się w każdym kroku przez p: aₙ₊₁ − g = p·(aₙ − g) – stąd monotoniczność i zbieżność
 * (0 < p < 1: zbliża się do g; p > 1: ucieka od g; a₁ = g: ciąg stały). Pod wykresem ta sama oś x jako oś liczbowa:
 * kolejne wyrazy i skoki między nimi (w prawo – ciąg rośnie, w lewo – maleje). Wyrazy poza rysunkiem – strzałka.
 * Przycisk w scenie (lewy górny róg wykresu; na wąskim ekranie ukryty – tam służy suwak `krok`) dokłada kolejny wyraz
 * (na końcu „Od nowa”); a₁ można przeciągać po osi x.
 *
 * Kolory: błękit (P.x) – przepis f, akcent – schodki i wyrazy, fiolet (P.y) – punkt stały g, przerywana – y = x.
 *
 * Elementy (id → YAML `parts`): "wykres-f", "przekatna", "schodki", "punkt-staly", "os", "przycisk".
 * Wiersze nad rysunkiem (przepis, wyrazy, punkt stały, wniosek) nie są elementami.
 * Stan (`params` / `state` / `controls`):
 *   p (współczynnik, domyślnie 2), d (wyraz wolny, domyślnie 1), R (rata: gdy podana, d = −R – model kredytu),
 *   a1 (pierwszy wyraz, domyślnie 0), krok (ile kroków przepisu narysować, 0–12, domyślnie 3), litera ("a"),
 *   od (numer pierwszego wyrazu: 1 albo 0 dla K₀), krokA1 (siatka przeciągania a₁, domyślnie 1), jednostka (""),
 *   dokl (miejsca po przecinku, domyślnie 2), xmin, xmax (zakres na obu osiach, domyślnie −6…8).
 *   Przeciąganie przestawia `a1`, przycisk – `krok` (w lekcji najlepiej jako `controls`).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Btn, Label } from "./trygonometria-trojkata-wspolne";
import {
  Siatka,
  Uchwyt,
  clamp,
  indeks,
  krokPodzialki,
  kwota,
  num,
  osie,
  useClipId,
  useDrag,
} from "./wykladnicza-hiperbola-i-ciagi-wspolne";

const MAXK = 12;
type Pt = [number, number];

/** Współczynnik przy aₙ: „2aₙ”, „0,6aₙ”, „aₙ”, „−aₙ”. */
function wspol(p: number, s: string): string {
  if (Math.abs(p - 1) < 1e-12) return s;
  if (Math.abs(p + 1) < 1e-12) return `−${s}`;
  return `${kwota(p, 4)}${s}`;
}

export default function CiagRekurencyjnyPajeczyna() {
  const scene = useScene();
  const pIn = num(useSceneValue<unknown>("p", 2), 2);
  const RIn = useSceneValue<unknown>("R", null);
  const dRaw = num(useSceneValue<unknown>("d", 1), 1);
  const a1In = num(useSceneValue<unknown>("a1", 0), 0);
  const krok = clamp(
    Math.round(num(useSceneValue<unknown>("krok", 3), 3)),
    0,
    MAXK,
  );
  const L = String(useSceneValue("litera", "a")) || "a";
  const od = Math.round(num(useSceneValue<unknown>("od", 1), 1));
  const krokA1 = Math.max(1e-6, num(useSceneValue<unknown>("krokA1", 1), 1));
  const jedn = String(useSceneValue("jednostka", ""));
  const dokl = clamp(
    Math.round(num(useSceneValue<unknown>("dokl", 2), 2)),
    0,
    4,
  );
  const xmin = num(useSceneValue<unknown>("xmin", -6), -6);
  const xmax = num(useSceneValue<unknown>("xmax", 8), 8);
  const clipId = useClipId("crp");
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? Math.round(clamp(size.h || 420, 340, 420)) : 460;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;

  const kredyt = RIn !== null && RIn !== undefined && RIn !== "";
  const dIn = kredyt ? -num(RIn, 0) : dRaw;
  const [p, d, a1, kT] = useTween(
    [pIn, dIn, a1In, krok],
    6,
    scene.motion > 0,
  ) as [number, number, number, number];

  /* wyrazy – z wartości docelowych (do napisów) i animowanych (do rysunku) */
  const ciag = (pp: number, dd: number, aa: number) => {
    const out = [aa];
    for (let k = 1; k <= MAXK; k++) out.push(pp * out[k - 1]! + dd);
    return out;
  };
  const A = ciag(pIn, dIn, a1In);
  const At = ciag(p, d, a1);
  const fmt = (v: number) => `${kwota(v, dokl)}${jedn ? ` ${jedn}` : ""}`;
  const nz = (k: number) => `${L}${indeks(od + k)}`;

  /* punkt stały i wniosek */
  const p1 = Math.abs(pIn - 1) < 1e-12;
  const g = p1 ? null : dIn / (1 - pIn);
  const dist0 = g === null ? 0 : a1In - g;
  const stalyCiag =
    (g !== null && Math.abs(dist0) < 1e-9) || (p1 && Math.abs(dIn) < 1e-12);
  const kompakt = W < 700; // płótno obok panelu kroków (ok. 530 px) – krótsze wiersze
  let wniosek: string;
  let kolW: string = P.accent;
  const pTxt = kwota(pIn, 4);
  const mech = g === null ? "" : `${L}ₙ₊₁ − g = ${pTxt} · (${L}ₙ − g)`;
  if (stalyCiag)
    wniosek = `${nz(0)} = g, więc wszystkie wyrazy są równe – ciąg stały`;
  else if (p1)
    wniosek = narrow
      ? `ciąg arytmetyczny, ${dIn > 0 ? "rosnący" : "malejący"}`
      : `p = 1: co krok ${dIn > 0 ? "+" : "−"} ${kwota(Math.abs(dIn), dokl)} – ciąg arytmetyczny, ${dIn > 0 ? "rosnący" : "malejący"}`;
  else if (pIn > 0 && pIn < 1)
    wniosek = `${kompakt ? "" : `odległość od g mnoży się przez ${pTxt} i maleje → `}ciąg ${dist0 < 0 ? "rosnący" : "malejący"}, dąży do g`;
  else if (pIn > 1)
    wniosek = `${kompakt ? "" : `odległość od g mnoży się przez ${pTxt} i rośnie → `}ciąg ${dist0 > 0 ? "rosnący" : "malejący"}, ucieka od g`;
  else if (Math.abs(pIn) < 1e-12)
    wniosek = `p = 0: od ${nz(1)} wszystkie wyrazy równe ${fmt(dIn)}`;
  else {
    wniosek = narrow
      ? "p < 0: ciąg niemonotoniczny"
      : `p < 0: wyrazy skaczą raz nad, raz pod g – ciąg niemonotoniczny`;
    kolW = P.warn;
  }

  const przepis = `${L}ₙ₊₁ = ${wspol(pIn, `${L}ₙ`)}${Math.abs(dIn) > 1e-12 ? ` ${dIn < 0 ? "−" : "+"} ${kwota(Math.abs(dIn), dokl)}` : ""}`;
  const lista = A.slice(0, krok + 1).map(
    (v, k) => `${nz(k)} = ${kwota(v, dokl)}`,
  );
  const ileOst = narrow ? 2 : kompakt ? 3 : 4;
  const listaTxt =
    krok + 1 > ileOst + 1
      ? `${narrow ? "" : `${lista[0]} → `}… → ${lista.slice(krok + 1 - ileOst).join(" → ")}`
      : lista.join(" → ");
  const gRown =
    g === null
      ? ""
      : `g = ${wspol(pIn, "g")}${Math.abs(dIn) > 1e-12 ? ` ${dIn < 0 ? "−" : "+"} ${kwota(Math.abs(dIn), dokl)}` : ""} → g = ${kwota(g, dokl)}`;
  const gTxt =
    g === null
      ? narrow
        ? "p = 1: brak punktu stałego"
        : "p = 1: przepis y = x + d nie przecina przekątnej (brak punktu stałego)"
      : narrow
        ? `g = ${kwota(g, dokl)};  ${mech}`
        : kompakt
          ? `${gRown};  ${mech}`
          : `punkt stały: ${gRown};   ${mech}`;
  const wiersze = [
    { t: `${przepis},   ${nz(0)} = ${fmt(a1In)}`, c: P.text, b: true },
    { t: listaTxt, c: P.accent, b: false },
    { t: gTxt, c: P.y, b: false },
    { t: wniosek, c: kolW, b: true },
  ];

  /* układ */
  const rowH = narrow ? 20 : 22;
  const top = (narrow ? 21 : 25) + 4 * rowH;
  const osH = narrow ? 56 : 60;
  const box = { x: narrow ? 12 : 16, y: top, w: 0, h: 0 };
  box.w = W - box.x - (narrow ? 22 : 28);
  box.h = H - top - osH - 12;
  let o = osie(box, xmin, xmax, xmin, xmax, true);
  if (o.x0 > 1e-9 || o.x1 < -1e-9) {
    // zera nie widać (np. kredyt 6000–12 000 zł) – oś y stoi przy lewym brzegu, a jej liczby potrzebują miejsca
    const zapas = narrow ? 40 : 52;
    box.x += zapas;
    box.w -= zapas;
    o = osie(box, xmin, xmax, xmin, xmax, true);
  }
  const { X, Y } = o;
  const krokS = krokPodzialki(o.x1 - o.x0, narrow ? 6 : 12);
  // tolerancja: zakres z `osie` (równe jednostki) bywa przesunięty o ±1e−14
  const yStart = o.y0 <= 1e-9 && o.y1 >= -1e-9 ? 0 : null;

  /* schodki (animowane: kT rośnie do krok) */
  const seg: { x1: number; y1: number; x2: number; y2: number; k: number }[] =
    [];
  for (let j = 0; j < MAXK; j++) {
    const t = clamp(kT - j, 0, 1);
    if (t <= 0) break;
    const a = At[j]!;
    const b = At[j + 1]!;
    const y0 = j === 0 ? (yStart ?? a) : a;
    const tv = clamp(t * 2, 0, 1);
    const th = clamp(t * 2 - 1, 0, 1);
    seg.push({
      x1: X(a),
      y1: Y(y0),
      x2: X(a),
      y2: Y(y0 + (b - y0) * tv),
      k: j,
    });
    if (th > 0)
      seg.push({ x1: X(a), y1: Y(b), x2: X(a + (b - a) * th), y2: Y(b), k: j });
  }
  if (krok === 0 && yStart !== null) seg.length = 0;

  /* prosta f i przekątna */
  const fx0 = o.x0 - 1;
  const fx1 = o.x1 + 1;
  const gIn = g !== null && g > o.x0 && g < o.x1 && g > o.y0 && g < o.y1;
  const gT = Math.abs(p - 1) > 1e-9 ? d / (1 - p) : null;

  /* oś liczbowa pod wykresem */
  const ay = H - osH + 22;
  const wOsi = (v: number) => v >= o.x0 && v <= o.x1;
  const dots = At.slice(0, Math.min(MAXK, Math.floor(kT + 1e-6)) + 1);

  /* przycisk */
  const poza = Math.abs(A[krok]!) > 1e7;
  const koniec = krok >= (narrow ? 8 : 10) || poza;
  // górny lewy obszar wykresu: przy aₙ₊₁ = p·aₙ + d z lekcji schodki tam nie zaglądają (na telefonie – suwak „krok”);
  // na lewo od osi y, gdy jest miejsce, inaczej tuż na prawo od niej
  const bw = 170;
  const osYw = o.x0 <= 1e-9 && o.x1 >= -1e-9;
  const osY = osYw ? X(0) : box.x;
  const bx = osY - box.x >= bw + 24 ? box.x + 8 : osY + (osYw ? 12 : 50);
  const by = box.y + 6;

  /* przeciąganie a₁ po osi x */
  const drag = useDrag(svgRef, (pt) => {
    const v = clamp(Math.round(o.odX(pt.x) / krokA1) * krokA1, xmin, xmax);
    const r = Math.round(v * 1e6) / 1e6;
    if (Math.abs(r - a1In) > 1e-9) scene.setValue("a1", r);
  });
  const hY = yStart !== null ? Y(0) : ay;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Wykres pajęczynowy ciągu ${przepis}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} />
        </clipPath>
      </defs>
      <g fontFamily={FONT} pointerEvents="none">
        {wiersze.map((w, i) => (
          <text
            key={i}
            x={14}
            y={(narrow ? 21 : 25) + i * rowH}
            fontSize={i === 0 ? fs + 1 : fs}
            fontWeight={w.b ? 700 : 500}
            fill={w.c}
          >
            {w.t}
          </text>
        ))}
      </g>
      <Siatka
        o={o}
        krokX={krokS}
        krokY={krokS}
        nazwaX={`${L}ₙ`}
        nazwaY={`${L}ₙ₊₁`}
        fs={fs - 1}
      />

      <g clipPath={`url(#${clipId})`}>
        <SvgPart
          id="przekatna"
          anchor={[
            X(o.x1 - (o.x1 - o.x0) * 0.12) - 26,
            Y(o.x1 - (o.x1 - o.x0) * 0.12),
          ]}
        >
          <line
            x1={X(fx0)}
            y1={Y(fx0)}
            x2={X(fx1)}
            y2={Y(fx1)}
            stroke={P.muted}
            strokeWidth={1.8}
            strokeDasharray="7 6"
          />
          <Label
            x={X(o.x0 + (o.x1 - o.x0) * 0.9) + 8}
            y={Y(o.x0 + (o.x1 - o.x0) * 0.9) + 16}
            size={fs - 1}
            color={P.muted}
            anchor="start"
          >
            y = x
          </Label>
        </SvgPart>
        <SvgPart
          id="wykres-f"
          anchor={[
            X(o.x0 + (o.x1 - o.x0) * 0.25),
            Y(p * (o.x0 + (o.x1 - o.x0) * 0.25) + d) - 22,
          ]}
        >
          <line
            x1={X(fx0)}
            y1={Y(p * fx0 + d)}
            x2={X(fx1)}
            y2={Y(p * fx1 + d)}
            stroke={P.x}
            strokeWidth={2.6}
          />
        </SvgPart>
        <SvgPart
          id="schodki"
          anchor={
            seg[0]
              ? [seg[0].x1 + 18, (seg[0].y1 + seg[0].y2) / 2]
              : [X(a1In) + 18, Y(a1In)]
          }
        >
          {seg.map((s, i) => (
            <line
              key={i}
              x1={s.x1}
              y1={s.y1}
              x2={s.x2}
              y2={s.y2}
              stroke={P.accent}
              strokeWidth={2.4}
              strokeOpacity={0.55 + 0.45 * (s.k === krok - 1 ? 1 : 0)}
              strokeLinecap="round"
            />
          ))}
          {At.slice(1, Math.floor(kT + 1e-6) + 1).map((v, i) =>
            wOsi(v) && v >= o.y0 && v <= o.y1 ? (
              <circle
                key={i}
                cx={X(v)}
                cy={Y(v)}
                r={3.6}
                fill={P.accent}
                stroke="#0b0a1c"
                strokeWidth={1.2}
              />
            ) : null,
          )}
        </SvgPart>
      </g>
      {/* podpis przepisu przy prostej f */}
      {(() => {
        const xs = o.x0 + (o.x1 - o.x0) * 0.08;
        const ys = p * xs + d;
        return ys > o.y0 && ys < o.y1 ? (
          <Label
            x={X(xs) + 6}
            y={Y(ys) - 16}
            size={fs - 1}
            color={P.x}
            anchor="start"
          >
            y = f(x)
          </Label>
        ) : null;
      })()}

      <SvgPart
        id="punkt-staly"
        anchor={
          gIn && gT !== null
            ? [X(gT) + 24, Y(gT) + 22]
            : [box.x + box.w - 30, box.y + box.h - 40]
        }
      >
        {gIn && gT !== null ? (
          <>
            <circle
              cx={X(gT)}
              cy={Y(gT)}
              r={7}
              fill="#0b0a1c"
              stroke={P.y}
              strokeWidth={2.6}
            />
            <Label
              x={X(gT) - 12}
              y={Y(gT) - 14}
              size={fs}
              color={P.y}
              weight={700}
              anchor="end"
            >
              g
            </Label>
          </>
        ) : (
          g !== null && (
            <Label
              x={box.x + box.w - 8}
              y={box.y + box.h - 34}
              size={fs - 1}
              color={P.y}
              anchor="end"
            >
              {`g = ${kwota(g, dokl)} – poza rysunkiem`}
            </Label>
          )
        )}
      </SvgPart>

      <SvgPart id="os" anchor={[box.x + box.w - 12, ay - 22]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <line
            x1={box.x}
            y1={ay}
            x2={box.x + box.w}
            y2={ay}
            stroke={P.line}
            strokeWidth={1.6}
          />
          {gIn && gT !== null && (
            <line
              x1={X(gT)}
              y1={ay - 9}
              x2={X(gT)}
              y2={ay + 9}
              stroke={P.y}
              strokeWidth={2.4}
            />
          )}
          {dots.map((v, k) => {
            if (k === 0) return null;
            const a = dots[k - 1]!;
            if (!wOsi(a) || !wOsi(v)) return null;
            const h = Math.min(16, Math.abs(X(v) - X(a)) * 0.4);
            return (
              <path
                key={k}
                d={`M${X(a)},${ay - 2} Q${(X(a) + X(v)) / 2},${ay - 2 - h * 2} ${X(v)},${ay - 2}`}
                fill="none"
                stroke={P.accent}
                strokeOpacity={0.75}
                strokeWidth={1.4}
              />
            );
          })}
          {dots.map((v, k) => {
            if (!wOsi(v)) {
              const xx = v > o.x1 ? box.x + box.w - 2 : box.x + 2;
              const s = v > o.x1 ? 1 : -1;
              return k === dots.length - 1 ? (
                <path
                  key={k}
                  d={`M${xx},${ay} l${-s * 10},-6 v12 Z`}
                  fill={P.warn}
                />
              ) : null;
            }
            return (
              <circle
                key={k}
                cx={X(v)}
                cy={ay}
                r={k === 0 ? 5.5 : 4.5}
                fill={k === 0 ? P.text : P.accent}
                stroke="#0b0a1c"
                strokeWidth={1.4}
              />
            );
          })}
          <text x={box.x} y={ay + 22} fontSize={fs - 2} fill={P.muted}>
            {`oś: ${dots
              .slice(Math.max(0, dots.length - (narrow ? 3 : 5)))
              .map((_, i, arr) => nz(dots.length - arr.length + i))
              .join(
                ", ",
              )} ${dots.length > 1 ? (A[Math.min(krok, dots.length - 1)]! > A[0]! ? "– skoki w prawo" : A[Math.min(krok, dots.length - 1)]! < A[0]! ? "– skoki w lewo" : "") : ""}`}
          </text>
        </g>
      </SvgPart>

      <g {...drag} aria-label={`Przeciągnij pierwszy wyraz ${nz(0)}`}>
        <Uchwyt x={X(clamp(a1, o.x0, o.x1))} y={hY} kolor={P.text} r={6} />
      </g>

      {!narrow && (
        <SvgPart id="przycisk" anchor={[bx - 14, by + 20]}>
          <Btn
            x={bx}
            y={by}
            w={bw}
            label={koniec ? "Od nowa" : "Następny wyraz"}
            aria={
              koniec ? "Zacznij od pierwszego wyrazu" : "Narysuj następny wyraz"
            }
            size={fs - 1}
            onClick={() => scene.setValue("krok", koniec ? 0 : krok + 1)}
          />
        </SvgPart>
      )}
    </SvgStage>
  );
}
