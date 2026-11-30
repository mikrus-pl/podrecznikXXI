/**
 * Okrąg jednostkowy i sinusoida (SVG) – zespół R3a, matematyka LO kl. III, zakres rozszerzony:
 * „Radiany i funkcje dowolnego kąta”, „Wykresy, okresowość i wzory redukcyjne”, „Równania trygonometryczne”.
 *
 * Tryby (`tryb`):
 *  „radian”   – sznurek długości `luk` promieni nawija się na okrąg (po zmianie `luk` prosty koniec sznurka kładzie się
 *               na łuku). Miara łukowa α = l / r; podziałka co jeden promień; `r` zmienia tylko podpisy i (umownie)
 *               wielkość koła – kąt zostaje. `cieciwa` – cięciwa długości r (kąt 60°) do porównania z 1 rad ≈ 57,3°.
 *  „kat”      – kąt skierowany α (domyślnie od −360° do 720°): punkt P = (cos α, sin α) przeciąga się po okręgu, także
 *               poza pełny obrót i w stronę ujemną. Odcinek x = cos α (błękit), y = sin α (fiolet), znaki w ćwiartkach.
 *  „redukcja” – punkt P (kąt α) i jego obraz P′ dla kąta `wzor` (−α, π ± α, 2π − α, π/2 ± α, 3π/2 ± α): odbicie albo
 *               obrót. Przyprostokątne trójkąta P′ mają kolory długości, którym są równe (|cos α| – błękit,
 *               |sin α| – fiolet): przy osi OX zostają na miejscu, przy osi OY zamieniają się miejscami.
 *  „wykres”   – po lewej punkt P dla kąta x, po prawej (na telefonie pod spodem) wykres sin / cos / tg rysowany
 *               do bieżącego x; przycisk odtwarza obrót z pauzą. Wysokość punktu na wykresie sinusa = wysokość P
 *               (ta sama skala). `okres` – punkty x + kT o tej samej wartości; `przeciwny` – kąt −x.
 *  „rownanie” – równanie sin x = c (prosta pozioma y = c) albo cos x = c (prosta pionowa x = c): dwa punkty
 *               przecięcia z okręgiem = dwie serie rozwiązań; na wykresie w przedziale [−2π, 4π] każda seria
 *               powtarza się co 2π (`k` wyróżnia rozwiązania x₀ + 2kπ). |c| > 1 – prosta mija okrąg.
 *
 * Wszystkie liczby liczone z modelu; dla kątów z tabeli (wielokrotności 30° i 45°) obok przybliżenia wartość dokładna
 * i miara łukowa jako ułamek π.
 *
 * Elementy (id → YAML `parts`):
 *   radian:   "okrag", "promien", "luk", "kat", "cieciwa";
 *   kat:      "okrag", "kat", "ramie", "cosinus", "sinus", "tangens", "cwiartki";
 *   redukcja: "okrag", "kat", "punkt", "obraz", "przeksztalcenie", "wzor-sin", "wzor-cos";
 *   wykres:   "okrag", "kat", "sinus", "cosinus", "wykres", "lacznik", "okres", "przeciwny";
 *   rownanie: "okrag", "prosta", "seria-1", "seria-2", "wykres", "okres".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("kat" | "radian" | "redukcja" | "wykres" | "rownanie");
 *   radian:   luk (0–6,5 promienia), r (długość promienia do podpisów, domyślnie 5), rmin, rmax (zakres suwaka r –
 *             od niego zależy umowna wielkość koła; domyślnie 5 i 20), jedn ("cm"), cieciwa (bool);
 *   kat:      alfa (stopnie), amin, amax (zakres, domyślnie −360 i 720), znaki (bool, true), wartosci (bool, true);
 *   redukcja: alfa (stopnie), wzor ("-a" | "pi-a" | "pi+a" | "2pi-a" | "pol+a" | "pol-a" | "3pol-a" | "3pol+a");
 *   wykres:   alfa (stopnie – argument x), funkcja ("sin" | "cos" | "obie" | "tg"), od, do (zakres osi w stopniach,
 *             domyślnie 0 i 360), calosc (bool – blady cały wykres, true), okres (bool), przeciwny (bool);
 *   rownanie: funkcja ("sin" | "cos"), c (−1,5 do 1,5), k (−1, 0, 1), pokaz (1 – pierwszy punkt, 2 – oba punkty,
 *             3 – serie na wykresie; domyślnie 3).
 */
import { useEffect, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { FONT, P, liczba } from "./plansza";
import { useTween } from "./wspolne-2d";
import { useDrag } from "./zegar-skoki-wspolne";
import { Btn, Label, RAD, angleOf, arcPath, stopnie } from "./trygonometria-trojkata-wspolne";
import {
  Naglowek,
  Osie,
  Panel,
  Uchwyt,
  clamp,
  dokladna,
  num,
  odwin,
  radiany,
  sinCos,
  spirala,
  ukladZRamka,
  ulamekPi,
  useKadr,
  wybor,
  wysPanelu,
  zTabeli,
  type Wiersz,
} from "./okrag-jednostkowy-i-sinusoida-wspolne";

const TRYBY = ["kat", "radian", "redukcja", "wykres", "rownanie"] as const;
const CW = ["I", "II", "III", "IV"];
const BG = "#0b0a1c";

/** „=” gdy wartość ma najwyżej 3 cyfry po przecinku, inaczej „≈”. */
const rowne = (v: number) => (Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? "=" : "≈");
const norm360 = (d: number) => ((d % 360) + 360) % 360;
/** Miara kąta do nagłówka: „240° = 4π/3” albo „37° ≈ 0,65 rad”. */
const katTxt = (deg: number) => (ulamekPi(deg) !== null ? `${stopnie(deg)} = ${ulamekPi(deg)}` : `${stopnie(deg)} ≈ ${liczba(deg * RAD, 2)} rad`);

/** Wartość z przybliżeniem i (dla kątów z tabeli) postacią dokładną. */
function Wart({ fn, deg, v }: { fn: "sin" | "cos" | "tg"; deg: number; v: number }) {
  const d = dokladna(fn, deg);
  return (
    <>
      <tspan fill={P.accent}>{liczba(v, 3)}</tspan>
      {d !== null && d !== liczba(v, 3) && <tspan fill={P.muted}>{`  (${d})`}</tspan>}
    </>
  );
}

export default function OkragJednostkowyISinusoida() {
  const tryb = wybor(useSceneValue<unknown>("tryb", "kat"), TRYBY, "kat");
  if (tryb === "radian") return <Radian />;
  if (tryb === "redukcja") return <Redukcja />;
  if (tryb === "wykres") return <Wykres />;
  if (tryb === "rownanie") return <Rownanie />;
  return <Kat />;
}

/* ───────────────────────── kąt skierowany, znaki w ćwiartkach ───────────────────────── */

function Kat() {
  const scene = useScene();
  const amin = num(useSceneValue<unknown>("amin", -360), -360);
  const amax = Math.max(amin + 90, num(useSceneValue<unknown>("amax", 720), 720));
  const alfaIn = clamp(num(useSceneValue<unknown>("alfa", 60), 60), amin, amax);
  const znaki = useSceneValue<unknown>("znaki", true) !== false;
  const wartosci = useSceneValue<unknown>("wartosci", true) !== false;
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const [alfa] = useTween([alfaIn], 10, scene.motion > 0) as [number];

  const [s, c] = sinCos(alfaIn);
  const n = norm360(alfaIn);
  const os = Math.abs(n % 90) < 1e-9;
  const cw = Math.floor(n / 90) % 4;
  const obroty = Math.round((alfaIn - n) / 360);

  const rows: Wiersz[] = [];
  if (obroty !== 0)
    rows.push({
      t: `${stopnie(alfaIn)} = ${stopnie(n)} ${obroty > 0 ? "+" : "−"} ${Math.abs(obroty) === 1 ? "" : `${Math.abs(obroty)} · `}360°: to samo ramię`,
      c: P.muted,
      part: "kat",
    });
  if (wartosci) {
    rows.push({
      t: (
        <>
          <tspan fill={P.y}>sin α</tspan>
          <tspan>{` = y ${rowne(s)} `}</tspan>
          <Wart fn="sin" deg={alfaIn} v={s} />
        </>
      ),
      part: "sinus",
    });
    rows.push({
      t: (
        <>
          <tspan fill={P.x}>cos α</tspan>
          <tspan>{` = x ${rowne(c)} `}</tspan>
          <Wart fn="cos" deg={alfaIn} v={c} />
        </>
      ),
      part: "cosinus",
    });
    rows.push(
      c === 0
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
                <tspan>{`tg α = y/x ${rowne(s / c)} `}</tspan>
                <Wart fn="tg" deg={alfaIn} v={s / c} />
              </>
            ),
            part: "tangens",
            znacznik: true,
          },
    );
  }
  if (znaki && !os) {
    const zn = (v: number) => (v > 0 ? "+" : "−");
    rows.push({ t: `znaki w ${CW[cw]} ćwiartce: sin ${zn(s)}, cos ${zn(c)}, tg ${zn(s * c)}`, c: P.muted, part: "cwiartki" });
  }

  const rowH = 24;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(rows.length, rowH);
  const u = ukladZRamka(W, H, tel, headH, panelH);
  const { cx, cy, R } = u;

  const drag = useDrag(ref, (pt) => {
    const v = odwin(angleOf(cx, cy, pt.x, pt.y), alfaIn, amin, amax);
    if (v !== alfaIn) scene.setValue("alfa", v);
  });

  const a = alfa * RAD;
  const px = cx + R * Math.cos(a);
  const py = cy - R * Math.sin(a);
  const arcR = clamp(R * 0.2, 16, 30);
  const l2 = os
    ? ["ramię na dodatniej półosi OX: P = (1, 0)", "ramię na dodatniej półosi OY: P = (0, 1)", "ramię na ujemnej półosi OX: P = (−1, 0)", "ramię na ujemnej półosi OY: P = (0, −1)"][cw]
    : `${CW[cw]} ćwiartka: x ${c > 0 ? ">" : "<"} 0, y ${s > 0 ? ">" : "<"} 0`;
  const dodatnie = ["wszystkie +", "sin +", "tg +", "cos +"];
  const sinStrona = Math.cos(a) >= 0 ? 1 : -1;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Kąt skierowany ${stopnie(alfaIn)} na okręgu jednostkowym`}>
      <Naglowek l1={`α = ${katTxt(alfaIn)}`} l2={l2} fs={fs} tel={tel} />
      <Osie cx={cx} cy={cy} R={R} fs={fs} zapas={0.22} />
      {znaki && (
        <SvgPart id="cwiartki">
          <g fontFamily={FONT} textAnchor="middle" pointerEvents="none">
            {[0, 1, 2, 3].map((q) => {
              const sx = q === 0 || q === 3 ? 1 : -1;
              const sy = q < 2 ? -1 : 1;
              const on = !os && cw === q;
              const yy = cy + sy * R * 0.98 + (sy > 0 ? 4 : -12);
              return (
                <g key={q} fill={on ? P.accent : P.dim} fontWeight={on ? 700 : 500}>
                  <text x={cx + sx * R * 0.9} y={yy} fontSize={fs - 1}>
                    {CW[q]}
                  </text>
                  <text x={cx + sx * R * 0.9} y={yy + 15} fontSize={fs - 2}>
                    {dodatnie[q]}
                  </text>
                </g>
              );
            })}
          </g>
        </SvgPart>
      )}
      <SvgPart id="okrag" anchor={[cx + R * Math.cos(200 * RAD), cy - R * Math.sin(200 * RAD)]}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} />
      </SvgPart>
      <SvgPart id="kat">
        <path d={spirala(cx, cy, arcR, alfa)} fill="none" stroke={P.accent} strokeWidth={2.4} />
        <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={P.line} strokeWidth={2.4} />
      </SvgPart>
      <SvgPart id="cosinus">
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
        {Math.abs(c) > 0.18 && (
          <Label x={(cx + px) / 2} y={cy + (Math.sin(a) >= 0 ? 15 : -15)} color={P.x} size={fs - 1}>
            cos α
          </Label>
        )}
      </SvgPart>
      <SvgPart id="sinus">
        <line x1={px} y1={cy} x2={px} y2={py} stroke={P.y} strokeWidth={5} strokeLinecap="round" />
        {Math.abs(s) > 0.18 && (
          <Label x={px + sinStrona * 8} y={(cy + py) / 2} color={P.y} size={fs - 1} anchor={sinStrona > 0 ? "start" : "end"}>
            sin α
          </Label>
        )}
      </SvgPart>
      <SvgPart id="ramie">
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={P.text} strokeWidth={2.6} strokeLinecap="round" />
      </SvgPart>
      <circle cx={cx} cy={cy} r={3.5} fill={P.text} pointerEvents="none" />
      <Label x={px + 26 * Math.cos(a)} y={py - 26 * Math.sin(a)} color={P.accent} size={fs}>
        P
      </Label>
      <Uchwyt x={px} y={py} handlers={drag.handlers} aria="Punkt P – przeciągnij po okręgu" />
      <Panel x={u.px} y={u.py} w={u.pw} rows={rows} fs={fs - 1} rowH={rowH} />
    </SvgStage>
  );
}

/* ───────────────────────── miara łukowa: sznurek nawijany na okrąg ───────────────────────── */

const LUKI: [number, string, number][] = [
  [Math.PI / 2, "π/2", 90],
  [Math.PI, "π", 180],
  [(3 * Math.PI) / 2, "3π/2", 270],
  [2 * Math.PI, "2π", 360],
];

function Radian() {
  const scene = useScene();
  const lukRaw = clamp(num(useSceneValue<unknown>("luk", 1), 1), 0, 6.5);
  const rIn = Math.max(0.1, num(useSceneValue<unknown>("r", 5), 5));
  const rmin = num(useSceneValue<unknown>("rmin", 5), 5);
  const rmax = Math.max(rmin + 1e-6, num(useSceneValue<unknown>("rmax", 20), 20));
  const jedn = String(useSceneValue("jedn", "cm"));
  const cieciwa = !!useSceneValue("cieciwa", false);
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const znany = LUKI.find(([v]) => Math.abs(lukRaw - v) < 0.006);
  const luk = znany ? znany[0] : lukRaw;
  const [w] = useTween([luk], 2.4, scene.motion > 0) as [number];
  const deg = znany ? znany[2] : luk / RAD;
  const l = luk * rIn;
  const lukTxt = znany ? znany[1] : liczba(luk, 2);
  const j = jedn ? ` ${jedn}` : "";

  const rows: Wiersz[] = [
    { t: `promień r = ${liczba(rIn, 1)}${j}`, part: "promien" },
    {
      t: (
        <>
          <tspan fill={P.accent}>{`łuk l ${znany ? "≈" : "="} ${liczba(l, 2)}${j}`}</tspan>
          <tspan fill={P.muted}>{`  (${lukTxt} · r)`}</tspan>
        </>
      ),
      part: "luk",
    },
    {
      t: `α = l : r = ${lukTxt} rad ${znany || Math.abs(deg - Math.round(deg)) < 1e-6 ? "=" : "≈"} ${stopnie(deg, 1)}`,
      part: "kat",
      znacznik: true,
    },
    { t: "cały okrąg: l = 2πr, czyli 2π ≈ 6,28 promienia", c: P.muted },
  ];
  if (cieciwa) rows.push({ t: "cięciwa długości r: trójkąt równoboczny, 60°", c: P.muted, part: "cieciwa" });

  const rowH = 24;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(rows.length, rowH);
  const u = ukladZRamka(W, H, tel, headH, panelH);
  const { cx, cy } = u;
  const R = u.R * (0.74 + 0.26 * clamp((rIn - rmin) / (rmax - rmin), 0, 1));

  const wDeg = w / RAD;
  const ex = cx + R * Math.cos(w);
  const ey = cy - R * Math.sin(w);
  const reszta = Math.max(0, luk - w);
  const fx = cx + R * (Math.cos(w) - reszta * Math.sin(w));
  const fy = cy - R * (Math.sin(w) + reszta * Math.cos(w));
  const calych = Math.floor(w + 1e-6);
  const arcR = clamp(R * 0.24, 16, 30);
  const mid = w / 2;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Łuk długości ${lukTxt} promienia: kąt ${lukTxt} rad`}>
      <Naglowek
        l1={`α = ${lukTxt} rad ${znany || Math.abs(deg - Math.round(deg)) < 1e-6 ? "=" : "≈"} ${stopnie(deg, 1)}`}
        l2={`łuk ${liczba(l, 2)}${j} na okręgu o promieniu ${liczba(rIn, 1)}${j}`}
        fs={fs}
        tel={tel}
      />
      <SvgPart id="okrag" anchor={[cx + R * Math.cos(215 * RAD), cy - R * Math.sin(215 * RAD)]}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.faint} strokeWidth={2} />
      </SvgPart>
      {cieciwa && (
        <SvgPart id="cieciwa">
          <line x1={cx + R} y1={cy} x2={cx + R * 0.5} y2={cy - R * Math.sin(60 * RAD)} stroke={P.x} strokeWidth={2} strokeDasharray="6 5" />
          <line x1={cx} y1={cy} x2={cx + R * 0.5} y2={cy - R * Math.sin(60 * RAD)} stroke={P.x} strokeWidth={1.4} strokeDasharray="3 5" strokeOpacity={0.7} />
          <Label x={cx + (R + 38) * 0.5} y={cy - (R + 38) * Math.sin(60 * RAD)} color={P.x} size={fs - 2}>
            60°
          </Label>
        </SvgPart>
      )}
      <SvgPart id="promien">
        <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={P.text} strokeWidth={2.6} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={P.text} strokeWidth={2.6} strokeLinecap="round" />
        <Label x={cx + R / 2} y={cy + 14} size={fs - 1} italic>
          r
        </Label>
      </SvgPart>
      <SvgPart id="kat">
        <path d={spirala(cx, cy, arcR, wDeg, 0)} fill="none" stroke={P.accent} strokeWidth={2} />
        {w > 0.45 && (
          <Label x={cx + (arcR + 13) * Math.cos(mid)} y={cy - (arcR + 13) * Math.sin(mid)} color={P.accent} size={fs - 1}>
            α
          </Label>
        )}
      </SvgPart>
      <SvgPart id="luk">
        <path d={spirala(cx, cy, R, wDeg, 0)} fill="none" stroke={P.accent} strokeWidth={5} strokeLinecap="round" />
        {reszta > 0.004 && <line x1={ex} y1={ey} x2={fx} y2={fy} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />}
        {Array.from({ length: calych }, (_, i) => i + 1).map((i) => (
          <g key={i} pointerEvents="none">
            <line x1={cx + (R - 8) * Math.cos(i)} y1={cy - (R - 8) * Math.sin(i)} x2={cx + (R + 8) * Math.cos(i)} y2={cy - (R + 8) * Math.sin(i)} stroke={BG} strokeWidth={4} />
            <line x1={cx + (R - 8) * Math.cos(i)} y1={cy - (R - 8) * Math.sin(i)} x2={cx + (R + 8) * Math.cos(i)} y2={cy - (R + 8) * Math.sin(i)} stroke={P.text} strokeWidth={1.6} />
            <Label x={cx + (R + 20) * Math.cos(i)} y={cy - (R + 20) * Math.sin(i)} size={fs - 2} color={P.muted}>
              {i}
            </Label>
          </g>
        ))}
      </SvgPart>
      <circle cx={cx} cy={cy} r={3.5} fill={P.text} pointerEvents="none" />
      <Panel x={u.px} y={u.py} w={u.pw} rows={rows} fs={fs - 1} rowH={rowH} />
    </SvgStage>
  );
}

/* ───────────────────────── wzory redukcyjne: symetrie punktu P ───────────────────────── */

const WZORY = {
  "-a": { k: 0, z: -1, zapis: "−α", jak: "odbicie w osi OX: y zmienia znak" },
  "pi-a": { k: 2, z: -1, zapis: "π − α", jak: "odbicie w osi OY: x zmienia znak" },
  "pi+a": { k: 2, z: 1, zapis: "π + α", jak: "symetria względem O: oba znaki się zmieniają" },
  "2pi-a": { k: 4, z: -1, zapis: "2π − α", jak: "odbicie w osi OX: y zmienia znak" },
  "pol+a": { k: 1, z: 1, zapis: "π/2 + α", jak: "obrót o 90°: (x, y) → (−y, x)" },
  "pol-a": { k: 1, z: -1, zapis: "π/2 − α", jak: "odbicie w prostej y = x: (x, y) → (y, x)" },
  "3pol-a": { k: 3, z: -1, zapis: "3π/2 − α", jak: "odbicie w prostej y = −x: (x, y) → (−y, −x)" },
  "3pol+a": { k: 3, z: 1, zapis: "3π/2 + α", jak: "obrót o 270°: (x, y) → (y, −x)" },
} as const;
type Wzor = keyof typeof WZORY;

function Redukcja() {
  const scene = useScene();
  const amin = num(useSceneValue<unknown>("amin", 0), 0);
  const amax = Math.max(amin + 30, num(useSceneValue<unknown>("amax", 360), 360));
  const alfaIn = clamp(num(useSceneValue<unknown>("alfa", 30), 30), amin, amax);
  const wz = wybor(useSceneValue<unknown>("wzor", "pi-a"), Object.keys(WZORY) as Wzor[], "pi-a");
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const [alfa] = useTween([alfaIn], 10, scene.motion > 0) as [number];
  const def = WZORY[wz];
  const obrazIn = def.k * 90 + def.z * alfaIn;
  const [s, c] = sinCos(alfaIn);
  const [s2, c2] = sinCos(obrazIn);
  const zamiana = def.k % 2 === 1;
  // znak i nazwa wynikowej funkcji: sprawdzone liczbowo dla pomocniczego kąta ostrego 30°
  const [sp, cp] = sinCos(def.k * 90 + def.z * 30);
  const wzor = (fn: "sin" | "cos") => {
    const znak = (fn === "sin" ? sp : cp) < 0 ? "−" : "";
    const nazwa = zamiana ? (fn === "sin" ? "cos" : "sin") : fn;
    return { znak, nazwa };
  };
  const wS = wzor("sin");
  const wC = wzor("cos");
  const para = (x: number, y: number) => `(${liczba(x, 3)}; ${liczba(y, 3)})`;

  const rows: Wiersz[] = [
    { t: `P = (cos α; sin α) ${rowne(s) === "=" && rowne(c) === "=" ? "=" : "≈"} ${para(c, s)}`, part: "punkt" },
    { t: `P′ ${rowne(s2) === "=" && rowne(c2) === "=" ? "=" : "≈"} ${para(c2, s2)}`, c: P.accent, part: "obraz" },
    { t: def.jak, c: P.muted, part: "przeksztalcenie" },
    {
      t: (
        <>
          <tspan>{`sin(${def.zapis}) = ${wS.znak}`}</tspan>
          <tspan fill={wS.nazwa === "sin" ? P.y : P.x}>{`${wS.nazwa} α`}</tspan>
          <tspan>{` ${rowne(s2)} `}</tspan>
          <tspan fill={P.accent}>{liczba(s2, 3)}</tspan>
        </>
      ),
      part: "wzor-sin",
      znacznik: true,
    },
    {
      t: (
        <>
          <tspan>{`cos(${def.zapis}) = ${wC.znak}`}</tspan>
          <tspan fill={wC.nazwa === "sin" ? P.y : P.x}>{`${wC.nazwa} α`}</tspan>
          <tspan>{` ${rowne(c2)} `}</tspan>
          <tspan fill={P.accent}>{liczba(c2, 3)}</tspan>
        </>
      ),
      part: "wzor-cos",
      znacznik: true,
    },
  ];

  const rowH = 24;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(rows.length, rowH);
  const u = ukladZRamka(W, H, tel, headH, panelH);
  const { cx, cy, R } = u;

  const drag = useDrag(ref, (pt) => {
    const v = odwin(angleOf(cx, cy, pt.x, pt.y), alfaIn, amin, amax);
    if (v !== alfaIn) scene.setValue("alfa", v);
  });

  const a = alfa * RAD;
  const b = (def.k * 90 + def.z * alfa) * RAD;
  const px = cx + R * Math.cos(a);
  const py = cy - R * Math.sin(a);
  const qx = cx + R * Math.cos(b);
  const qy = cy - R * Math.sin(b);
  const kolX = zamiana ? P.y : P.x; // pozioma przyprostokątna trójkąta P′
  const kolY = zamiana ? P.x : P.y;
  const L = R * 1.18;
  const d45 = L * Math.SQRT1_2;
  const cwO = Math.floor(norm360(obrazIn) / 90) % 4;
  const osO = Math.abs(norm360(obrazIn) % 90) < 1e-9;

  let znakPrzeksztalcenia: ReactNode = null;
  if (wz === "-a" || wz === "2pi-a") znakPrzeksztalcenia = <line x1={cx - L} y1={cy} x2={cx + L} y2={cy} stroke={P.accent} strokeWidth={2} strokeDasharray="7 6" />;
  else if (wz === "pi-a") znakPrzeksztalcenia = <line x1={cx} y1={cy - L} x2={cx} y2={cy + L} stroke={P.accent} strokeWidth={2} strokeDasharray="7 6" />;
  else if (wz === "pi+a") znakPrzeksztalcenia = <line x1={px} y1={py} x2={qx} y2={qy} stroke={P.accent} strokeWidth={1.6} strokeDasharray="4 6" />;
  else if (wz === "pol-a") znakPrzeksztalcenia = <line x1={cx - d45} y1={cy + d45} x2={cx + d45} y2={cy - d45} stroke={P.accent} strokeWidth={2} strokeDasharray="7 6" />;
  else if (wz === "3pol-a") znakPrzeksztalcenia = <line x1={cx - d45} y1={cy - d45} x2={cx + d45} y2={cy + d45} stroke={P.accent} strokeWidth={2} strokeDasharray="7 6" />;
  else {
    // obrót o 90° albo 270°: łuk ze strzałką od P do P′ tuż poza okręgiem
    const kat1 = alfa + def.k * 90;
    const [hx, hy] = [cx + (R + 12) * Math.cos(kat1 * RAD), cy - (R + 12) * Math.sin(kat1 * RAD)];
    const t = [-Math.sin(kat1 * RAD), -Math.cos(kat1 * RAD)]; // kierunek ruchu (ekran)
    const nrm = [Math.cos(kat1 * RAD), -Math.sin(kat1 * RAD)];
    znakPrzeksztalcenia = (
      <g>
        <path d={arcPath(cx, cy, R + 12, alfa, kat1)} fill="none" stroke={P.accent} strokeWidth={2} strokeDasharray="7 6" />
        <path
          d={`M${hx - t[0]! * 9 + nrm[0]! * 5},${hy - t[1]! * 9 + nrm[1]! * 5} L${hx},${hy} L${hx - t[0]! * 9 - nrm[0]! * 5},${hy - t[1]! * 9 - nrm[1]! * 5}`}
          fill="none"
          stroke={P.accent}
          strokeWidth={2}
        />
      </g>
    );
  }

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wzory redukcyjne: kąt ${def.zapis} dla α = ${stopnie(alfaIn)}`}>
      <Naglowek
        l1={`α = ${stopnie(alfaIn)},  ${def.zapis} = ${stopnie(obrazIn)}`}
        l2={osO ? `kąt ${def.zapis}: ramię leży na osi` : `kąt ${def.zapis} w ${CW[cwO]} ćwiartce: sin ${s2 > 0 ? "+" : "−"}, cos ${c2 > 0 ? "+" : "−"}`}
        fs={fs}
        tel={tel}
      />
      <Osie cx={cx} cy={cy} R={R} fs={fs} zapas={0.22} />
      <SvgPart id="okrag" anchor={[cx + R * Math.cos(250 * RAD), cy - R * Math.sin(250 * RAD)]}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} />
      </SvgPart>
      <SvgPart id="przeksztalcenie">{znakPrzeksztalcenia}</SvgPart>
      <SvgPart id="kat">
        <path d={spirala(cx, cy, clamp(R * 0.2, 14, 26), alfa, 0)} fill="none" stroke={P.accent} strokeWidth={2.2} />
        <path d={spirala(cx, cy, clamp(R * 0.3, 22, 40), def.k * 90 + def.z * alfa, 0)} fill="none" stroke={P.muted} strokeWidth={1.6} />
      </SvgPart>
      <SvgPart id="punkt">
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
        <line x1={px} y1={cy} x2={px} y2={py} stroke={P.y} strokeWidth={5} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={P.text} strokeWidth={2.4} strokeLinecap="round" />
      </SvgPart>
      <SvgPart id="obraz">
        <line x1={cx} y1={cy} x2={qx} y2={cy} stroke={kolX} strokeWidth={5} strokeLinecap="round" strokeOpacity={0.9} />
        <line x1={qx} y1={cy} x2={qx} y2={qy} stroke={kolY} strokeWidth={5} strokeLinecap="round" strokeOpacity={0.9} />
        <line x1={cx} y1={cy} x2={qx} y2={qy} stroke={P.text} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="2 6" />
        <circle cx={qx} cy={qy} r={7} fill={BG} stroke={P.accent} strokeWidth={2.6} />
        <Label x={qx + 20 * Math.cos(b)} y={qy - 20 * Math.sin(b)} color={P.accent} size={fs}>
          P′
        </Label>
      </SvgPart>
      <circle cx={cx} cy={cy} r={3.5} fill={P.text} pointerEvents="none" />
      <Label x={px + 26 * Math.cos(a)} y={py - 26 * Math.sin(a)} color={P.accent} size={fs}>
        P
      </Label>
      <Uchwyt x={px} y={py} handlers={drag.handlers} aria="Punkt P – przeciągnij po okręgu" />
      <Panel x={u.px} y={u.py} w={u.pw} rows={rows} fs={fs - 1} rowH={rowH} />
    </SvgStage>
  );
}

/* ───────────────────────── wykres: wspólne ───────────────────────── */

type Fn = "sin" | "cos" | "tg";
const wartosc = (fn: Fn, deg: number) => {
  const [s, c] = sinCos(deg);
  return fn === "sin" ? s : fn === "cos" ? c : c === 0 ? NaN : s / c;
};
const KOLOR: Record<Fn, string> = { sin: P.y, cos: P.x, tg: P.accent };

/** Ścieżka wykresu funkcji na [a0, a1] (stopnie); tangens przerywany przy asymptotach i poza kadrem. */
function sciezka(fn: Fn, a0: number, a1: number, X: (d: number) => number, Y: (v: number) => number, ymax: number): string {
  if (a1 - a0 < 1e-6) return "";
  const krok = 2;
  let d = "";
  let pen = false;
  const n = Math.ceil((a1 - a0) / krok);
  for (let i = 0; i <= n; i++) {
    const t = Math.min(a1, a0 + i * krok);
    const v = wartosc(fn, t);
    if (!Number.isFinite(v) || Math.abs(v) > ymax) {
      pen = false;
      continue;
    }
    // tangens: nie łączymy punktów po dwóch stronach asymptoty
    if (fn === "tg" && pen && Math.abs(v - wartosc(fn, t - krok)) > ymax) pen = false;
    d += `${pen ? "L" : "M"}${X(t).toFixed(2)},${Y(v).toFixed(2)}`;
    pen = true;
  }
  return d;
}

/** Osie wykresu: podziałka co π/2, podpisy co π (albo rzadziej, gdy ciasno), poziomy ±1. */
function OsieWykresu({
  X,
  Y,
  od,
  dol,
  ymax,
  fs,
  tg,
}: {
  X: (d: number) => number;
  Y: (v: number) => number;
  od: number;
  dol: number;
  ymax: number;
  fs: number;
  tg: boolean;
}) {
  const pxNaPi = X(180) - X(0);
  const coIle = pxNaPi >= 44 ? 180 : 360;
  const ticks: number[] = [];
  for (let t = Math.ceil(od / 90) * 90; t <= dol + 1e-9; t += 90) ticks.push(t);
  const x0 = X(clamp(0, od, dol));
  return (
    <g pointerEvents="none" fontFamily={FONT}>
      {[1, -1].map((v) => (
        <line key={v} x1={X(od)} y1={Y(v)} x2={X(dol)} y2={Y(v)} stroke={P.grid} strokeWidth={1.2} />
      ))}
      <line x1={X(od) - 4} y1={Y(0)} x2={X(dol) + 10} y2={Y(0)} stroke={P.faint} strokeWidth={1.4} />
      <line x1={x0} y1={Y(-ymax)} x2={x0} y2={Y(ymax)} stroke={P.faint} strokeWidth={1.4} />
      {tg &&
        ticks
          .filter((t) => norm360(t) % 180 === 90)
          .map((t) => <line key={`as${t}`} x1={X(t)} y1={Y(-ymax)} x2={X(t)} y2={Y(ymax)} stroke={P.warn} strokeOpacity={0.6} strokeWidth={1.2} strokeDasharray="5 5" />)}
      {ticks.map((t) => (
        <g key={t}>
          <line x1={X(t)} y1={Y(0) - 3} x2={X(t)} y2={Y(0) + 3} stroke={P.dim} strokeWidth={1.3} />
          {t % coIle === 0 && t !== 0 && (
            <text x={X(t)} y={Y(-ymax) + fs + 1} textAnchor="middle" fontSize={fs - 2} fill={P.muted}>
              {ulamekPi(t)}
            </text>
          )}
        </g>
      ))}
      {od <= 0 && dol >= 0 && (
        <text x={x0 - 5} y={Y(-ymax) + fs + 1} textAnchor="middle" fontSize={fs - 2} fill={P.muted}>
          0
        </text>
      )}
      <text x={x0 - 6} y={Y(1) + 4} textAnchor="end" fontSize={fs - 2} fill={P.dim}>
        1
      </text>
      <text x={x0 - 6} y={Y(-1) + 4} textAnchor="end" fontSize={fs - 2} fill={P.dim}>
        −1
      </text>
    </g>
  );
}

/* ───────────────────────── punkt na okręgu i wykres rysowany sprzężonym ruchem ───────────────────────── */

function Wykres() {
  const scene = useScene();
  const funkcja = wybor(useSceneValue<unknown>("funkcja", "sin"), ["sin", "cos", "obie", "tg"] as const, "sin");
  const od = num(useSceneValue<unknown>("od", 0), 0);
  const dol = Math.max(od + 180, num(useSceneValue<unknown>("do", 360), 360));
  const alfaIn = clamp(num(useSceneValue<unknown>("alfa", 60), 60), od, dol);
  const okres = !!useSceneValue("okres", false);
  const przeciwny = !!useSceneValue("przeciwny", false);
  const calosc = useSceneValue<unknown>("calosc", true) !== false;
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const motion = scene.motion > 0;

  const dur = clamp(((dol - od) / 360) * 7, 5, 16);
  const play = usePlay(`${scene.step}|${funkcja}|${od}|${dol}`, dur, motion);
  const grany = play.faza !== "idle";
  // zmiana suwaka (albo przeciągnięcie) w trakcie odtwarzania – wracamy do sterowania ręcznego
  useEffect(() => {
    play.reset();
  }, [alfaIn]); // eslint-disable-line react-hooks/exhaustive-deps
  const [alfaT] = useTween([alfaIn], 10, motion) as [number];
  const alfa = grany ? od + ((dol - od) * play.t) / dur : alfaT;
  const alfaL = grany ? (play.faza === "done" ? dol : Math.round(alfa)) : alfaIn;

  const fns: Fn[] = funkcja === "obie" ? ["sin", "cos"] : [funkcja];
  const glowna: Fn = fns[0]!;
  const tg = funkcja === "tg";
  const T = tg ? 180 : 360;
  const [sL, cL] = sinCos(alfaL);

  const rows: Wiersz[] = [];
  if (okres)
    rows.push({
      t: tg ? "tg(x + π) = tg x: ta sama prosta OP" : `${fns.map((f) => `${f}(x + 2π) = ${f} x`).join(", ")}: pełny obrót`,
      c: P.muted,
      part: "okres",
    });
  if (przeciwny) {
    if (fns.includes("cos")) rows.push({ t: `cos(−x) = cos x ${rowne(cL)} ${liczba(cL, 3)}  (to samo x)`, c: P.x, part: "przeciwny" });
    if (fns.includes("sin")) rows.push({ t: `sin(−x) = −sin x ${rowne(sL)} ${liczba(-sL, 3)}  (przeciwne y)`, c: P.y, part: "przeciwny" });
    if (tg && cL !== 0) rows.push({ t: `tg(−x) = −tg x ${rowne(sL / cL)} ${liczba(-sL / cL, 3)}`, c: P.accent, part: "przeciwny" });
  }

  /* układ: koło po lewej, wykres po prawej w tej samej skali; na telefonie wykres pod kołem */
  const rowH = 24;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(rows.length, rowH);
  const ymax = tg ? 2.6 : 1.25;
  let R: number, cx: number, cy: number, gL: number, gR: number, y0: number, unit: number, panX: number, panW: number;
  if (tel) {
    const kU = tg ? 0.45 : 1; // jednostka wykresu jako część R
    R = clamp(Math.min((W - 130) / 2, (H - headH - panelH - 96) / (2 + 2 * ymax * kU)), 40, 120);
    cx = W / 2;
    cy = headH + 22 + R;
    unit = R * kU;
    y0 = cy + R + 26 + ymax * unit;
    gL = 34;
    gR = W - 22;
    panX = 12;
    panW = W - 24;
  } else {
    const bw = clamp(W * 0.54, 300, 560);
    const availW = W - bw - 30;
    R = clamp(Math.min((availW - 84) / 2, (H - headH - panelH - 52) / (2 * 1.25)), 56, 150);
    cx = 16 + availW / 2;
    cy = headH + 10 + 1.25 * R;
    unit = tg ? R / 2.1 : R;
    y0 = cy;
    gL = W - bw + 14;
    gR = W - 24;
    panX = W - bw - 14;
    panW = bw;
  }
  const X = (d: number) => gL + ((d - od) / (dol - od)) * (gR - gL);
  const Y = (v: number) => y0 - v * unit;
  const panY = H - panelH - 8;

  const ustaw = (v: number) => {
    const w = clamp(v, od, dol);
    if (grany) play.reset();
    if (w !== alfaIn) scene.setValue("alfa", w);
  };
  const dragP = useDrag(ref, (pt) => ustaw(odwin(angleOf(cx, cy, pt.x, pt.y), alfaL, od, dol)));
  const dragG = useDrag(ref, (pt) => {
    const d = od + ((pt.x - gL) / (gR - gL)) * (dol - od);
    const k15 = Math.round(d / 15) * 15;
    ustaw(Math.abs(d - k15) < (dol - od) / 90 ? k15 : Math.round(d));
  });

  const a = alfa * RAD;
  const px = cx + R * Math.cos(a);
  const py = cy - R * Math.sin(a);
  const gx = X(alfa);
  const vG = wartosc(glowna, alfa);
  const widac = Number.isFinite(vG) && Math.abs(vG) <= ymax;
  const powtorki: number[] = [];
  if (okres) for (let t = alfa - Math.floor((alfa - od) / T) * T; t <= dol + 1e-6; t += T) if (Math.abs(t - alfa) > 1) powtorki.push(t);
  const sasiad = alfa + T <= dol + 1e-6 ? alfa + T : alfa - T >= od - 1e-6 ? alfa - T : null;
  const yKl = Y(-ymax) - 5;

  const brakTg = tg && cL === 0;
  const l2 = (
    <>
      {fns.map((f, i) => (
        <tspan key={f} dx={i ? 14 : 0}>
          <tspan fill={KOLOR[f]}>{`${f} x`}</tspan>
          {f === "tg" && brakTg ? (
            <tspan fill={P.warn}> nie istnieje (x = 0 na okręgu)</tspan>
          ) : (
            <>
              <tspan fill={P.muted}>{` ${rowne(wartosc(f, alfaL))} `}</tspan>
              {tel && fns.length > 1 ? <tspan fill={P.accent}>{liczba(wartosc(f, alfaL), 2)}</tspan> : <Wart fn={f} deg={alfaL} v={wartosc(f, alfaL)} />}
            </>
          )}
        </tspan>
      ))}
    </>
  );
  const bw = 124;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Punkt na okręgu jednostkowym i wykres funkcji ${fns.join(" i ")} dla x = ${stopnie(alfaL)}`}>
      <Naglowek l1={`x = ${radiany(alfaL)}${ulamekPi(alfaL) !== null ? `  (${stopnie(alfaL)})` : ` rad  (${stopnie(alfaL)})`}`} l2={l2} fs={fs} tel={tel} />
      <Btn x={W - bw - 12} y={8} w={bw} label={napisGuzika(play.faza, "Odtwarzaj", "Od nowa")} aria="Odtwarzaj obrót punktu i rysowanie wykresu" on={play.faza === "run"} onClick={play.toggle} size={fs - 1} />

      <Osie cx={cx} cy={cy} R={R} fs={fs} zapas={0.2} />
      <SvgPart id="okrag" anchor={[cx + R * Math.cos(225 * RAD), cy - R * Math.sin(225 * RAD)]}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} />
      </SvgPart>

      {/* wykres */}
      <OsieWykresu X={X} Y={Y} od={od} dol={dol} ymax={ymax} fs={fs} tg={tg} />
      <SvgPart id="wykres">
        {fns.map((f) => (
          <g key={f}>
            {calosc && <path d={sciezka(f, od, dol, X, Y, ymax)} fill="none" stroke={KOLOR[f]} strokeOpacity={0.3} strokeWidth={1.6} />}
            <path d={sciezka(f, od, alfa, X, Y, ymax)} fill="none" stroke={KOLOR[f]} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <text x={gR} y={Y(ymax) + 4} textAnchor="end" fontSize={fs - 1} fontWeight={600} fontFamily={FONT} pointerEvents="none">
          {fns.map((f, i) => (
            <tspan key={f} fill={KOLOR[f]} dx={i ? 10 : 0}>{`y = ${f} x`}</tspan>
          ))}
        </text>
      </SvgPart>

      {/* okresowość */}
      {okres && (
        <SvgPart id="okres">
          {widac &&
            powtorki.map((t) => (
              <g key={t.toFixed(1)}>
                <line x1={X(t)} y1={Y(0)} x2={X(t)} y2={Y(vG)} stroke={KOLOR[glowna]} strokeWidth={2} strokeDasharray="3 4" />
                <circle cx={X(t)} cy={Y(vG)} r={5.5} fill={BG} stroke={P.accent} strokeWidth={2.2} />
              </g>
            ))}
          {sasiad !== null && (
            <g pointerEvents="none">
              <line x1={X(alfa)} y1={yKl} x2={X(sasiad)} y2={yKl} stroke={P.accent} strokeWidth={1.8} />
              <line x1={X(alfa)} y1={yKl - 5} x2={X(alfa)} y2={yKl + 5} stroke={P.accent} strokeWidth={1.8} />
              <line x1={X(sasiad)} y1={yKl - 5} x2={X(sasiad)} y2={yKl + 5} stroke={P.accent} strokeWidth={1.8} />
              <Label x={(X(alfa) + X(sasiad)) / 2} y={yKl - 11} color={P.accent} size={fs - 2}>
                {tg ? "T = π" : "T = 2π"}
              </Label>
            </g>
          )}
          {tg && (
            <g pointerEvents="none">
              <line x1={cx - R * 1.15 * Math.cos(a)} y1={cy + R * 1.15 * Math.sin(a)} x2={cx + R * 1.15 * Math.cos(a)} y2={cy - R * 1.15 * Math.sin(a)} stroke={P.accent} strokeWidth={1.6} strokeDasharray="6 5" />
              <circle cx={cx - R * Math.cos(a)} cy={cy + R * Math.sin(a)} r={5.5} fill={BG} stroke={P.accent} strokeWidth={2.2} />
            </g>
          )}
        </SvgPart>
      )}

      {/* kąt przeciwny */}
      {przeciwny && (
        <SvgPart id="przeciwny">
          <line x1={px} y1={cy} x2={px} y2={2 * cy - py} stroke={P.y} strokeWidth={3} strokeDasharray="4 5" strokeOpacity={0.9} />
          <line x1={cx} y1={cy} x2={px} y2={2 * cy - py} stroke={P.muted} strokeWidth={1.8} strokeDasharray="2 6" />
          <circle cx={px} cy={2 * cy - py} r={6} fill={BG} stroke={P.warn} strokeWidth={2.4} />
          <Label x={px + 22 * Math.cos(a)} y={2 * cy - py + 22 * Math.sin(a)} color={P.warn} size={fs - 1}>
            −x
          </Label>
          {-alfa >= od - 1e-6 &&
            -alfa <= dol + 1e-6 &&
            fns.map((f) => {
              const v = wartosc(f, -alfa);
              return Number.isFinite(v) && Math.abs(v) <= ymax ? (
                <g key={f}>
                  <line x1={X(-alfa)} y1={Y(0)} x2={X(-alfa)} y2={Y(v)} stroke={KOLOR[f]} strokeWidth={3} strokeDasharray="4 5" />
                  <circle cx={X(-alfa)} cy={Y(v)} r={5.5} fill={BG} stroke={P.warn} strokeWidth={2.2} />
                </g>
              ) : null;
            })}
        </SvgPart>
      )}

      {/* punkt P i jego współrzędne */}
      <SvgPart id="kat">
        <path d={spirala(cx, cy, clamp(R * 0.2, 13, 26), alfa, 3)} fill="none" stroke={P.accent} strokeWidth={2.2} />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={P.text} strokeWidth={2.4} strokeLinecap="round" />
      </SvgPart>
      {(fns.includes("cos") || tg) && (
        <SvgPart id="cosinus">
          <line x1={cx} y1={cy} x2={px} y2={cy} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
          {fns.includes("cos") && Number.isFinite(wartosc("cos", alfa)) && <line x1={gx} y1={Y(0)} x2={gx} y2={Y(wartosc("cos", alfa))} stroke={P.x} strokeWidth={4} strokeLinecap="round" />}
        </SvgPart>
      )}
      {(fns.includes("sin") || tg) && (
        <SvgPart id="sinus">
          <line x1={px} y1={cy} x2={px} y2={py} stroke={P.y} strokeWidth={5} strokeLinecap="round" />
          {fns.includes("sin") && <line x1={gx + (fns.length > 1 ? 3 : 0)} y1={Y(0)} x2={gx + (fns.length > 1 ? 3 : 0)} y2={Y(wartosc("sin", alfa))} stroke={P.y} strokeWidth={4} strokeLinecap="round" />}
        </SvgPart>
      )}
      {!tel && glowna === "sin" && (
        <SvgPart id="lacznik">
          <line x1={px} y1={py} x2={gx} y2={py} stroke={P.y} strokeWidth={1.6} strokeDasharray="5 5" strokeOpacity={0.85} />
        </SvgPart>
      )}
      <circle cx={cx} cy={cy} r={3.5} fill={P.text} pointerEvents="none" />

      {/* uchwyty: punkt na wykresie (przesuwa x) i punkt P na okręgu */}
      {fns.slice(1).map((f) => {
        const v = wartosc(f, alfa);
        return Number.isFinite(v) && Math.abs(v) <= ymax ? <circle key={f} cx={gx} cy={Y(v)} r={6} fill={P.accent} stroke={BG} strokeWidth={2} pointerEvents="none" /> : null;
      })}
      <Uchwyt x={gx} y={widac ? Y(vG) : Y(0)} handlers={dragG.handlers} aria="Punkt wykresu – przeciągnij w bok, żeby zmienić x" r={7} />
      <Label x={px + 26 * Math.cos(a)} y={py - 26 * Math.sin(a)} color={P.accent} size={fs}>
        P
      </Label>
      <Uchwyt x={px} y={py} handlers={dragP.handlers} aria="Punkt P – przeciągnij po okręgu" />
      <Panel x={panX} y={panY} w={panW} rows={rows} fs={fs - 1} rowH={rowH} />
    </SvgStage>
  );
}

/* ───────────────────────── równanie sin x = c / cos x = c ───────────────────────── */

function Rownanie() {
  const scene = useScene();
  const fn = wybor(useSceneValue<unknown>("funkcja", "sin"), ["sin", "cos"] as const, "sin");
  const cRaw = clamp(num(useSceneValue<unknown>("c", 0.5), 0.5), -1.5, 1.5);
  const kIn = clamp(Math.round(num(useSceneValue<unknown>("k", 0), 0)), -1, 1);
  const pokaz = clamp(Math.round(num(useSceneValue<unknown>("pokaz", 3), 3)), 1, 3);
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const tab = zTabeli(cRaw);
  const cIn = tab ? tab.v : cRaw;
  const cTxt = tab ? tab.nazwa : liczba(cIn, 2);
  const [c] = useTween([cIn], 9, scene.motion > 0) as [number];
  const od = -360;
  const dol = 720;

  /* rozwiązania bazowe (stopnie): sin – x₀ i π − x₀, cos – x₀ i −x₀ */
  const brak = Math.abs(cIn) > 1 + 1e-9;
  const styczna = !brak && Math.abs(Math.abs(cIn) - 1) < 1e-9;
  const stopien = (v: number) => {
    const d = v / RAD;
    return Math.abs(d - Math.round(d / 15) * 15) < 1e-6 ? Math.round(d / 15) * 15 : d;
  };
  const x1 = brak ? 0 : stopien(fn === "sin" ? Math.asin(clamp(cIn, -1, 1)) : Math.acos(clamp(cIn, -1, 1)));
  const x2 = fn === "sin" ? 180 - x1 : -x1;
  const dwie = !brak && !styczna;
  const zapis = (d: number) => (ulamekPi(d) !== null ? ulamekPi(d)! : liczba(d * RAD, 2));
  const seria = (d: number) => (d === 0 ? "2kπ" : `${zapis(d)} + 2kπ`);
  const widac2 = dwie && pokaz >= 2;

  /* na małym płótnie (telefon) ramka jest zwarta: równanie stoi już w nagłówku, obie serie w jednym wierszu */
  const zwarty = tel && H < 470;
  const rows: Wiersz[] = zwarty
    ? []
    : [
        {
          t: (
            <>
              <tspan fill={KOLOR[fn]}>{`${fn} x`}</tspan>
              <tspan>{` = ${cTxt}`}</tspan>
              <tspan fill={P.muted}>{fn === "sin" ? "   prosta y = c" : "   prosta x = c"}</tspan>
            </>
          ),
          part: "prosta",
        },
      ];
  if (brak) {
    if (zwarty) rows.push({ t: "prosta mija okrąg – brak rozwiązań", c: P.warn });
    else rows.push({ t: `prosta mija okrąg: ${fn} x nie wychodzi poza [−1, 1]`, c: P.warn }, { t: "brak rozwiązań", c: P.warn });
  } else {
    if (zwarty)
      rows.push({
        t: (
          <>
            <tspan fill={P.accent}>{`x = ${seria(x1)}`}</tspan>
            {widac2 && <tspan fill={P.warn}>{`  lub  x = ${seria(x2)}`}</tspan>}
            {!widac2 && styczna && <tspan fill={P.muted}>{"  (styczna: jedna seria)"}</tspan>}
          </>
        ),
        part: "seria-1",
      });
    else {
      rows.push({ t: `x = ${seria(x1)}`, c: P.accent, part: "seria-1" });
      if (widac2) rows.push({ t: `lub  x = ${seria(x2)}`, c: P.warn, part: "seria-2" });
      else if (styczna) rows.push({ t: "prosta styczna do okręgu: jedna seria", c: P.muted });
    }
    if (pokaz >= 3)
      rows.push({
        t: `k = ${liczba(kIn)}:  x = ${zapis(x1 + 360 * kIn)}${dwie ? `  lub  x = ${zapis(x2 + 360 * kIn)}` : ""}`,
        c: P.text,
        part: "okres",
      });
  }

  /* układ */
  const rowH = 23;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(zwarty ? 2 : 4, rowH);
  const ymax = 1.6;
  let R: number, cx: number, cy: number, gL: number, gR: number, y0: number, unit: number, panX: number, panW: number;
  if (tel) {
    const wolne = H - headH - panelH - 36;
    unit = clamp(wolne * 0.12, 30, 60);
    R = clamp(Math.min((W - 130) / 2, (wolne - 2 * ymax * unit) / 2.6), 36, 110);
    cx = W / 2;
    cy = headH + 4 + 1.3 * R;
    y0 = cy + 1.3 * R + 4 + ymax * unit;
    gL = 30;
    gR = W - 20;
    panX = 12;
    panW = W - 24;
  } else {
    const bw = clamp(W * 0.58, 320, 600);
    const availW = W - bw - 30;
    R = clamp(Math.min((availW - 70) / 2, (H - headH - panelH - 52) / (2 * ymax)), 50, 150);
    cx = 16 + availW / 2;
    cy = headH + 8 + ymax * R;
    unit = R;
    y0 = cy;
    gL = W - bw + 14;
    gR = W - 22;
    panX = W - bw - 14;
    panW = bw;
  }
  const X = (d: number) => gL + ((d - od) / (dol - od)) * (gR - gL);
  const Y = (v: number) => y0 - v * unit;
  const panY = H - panelH - 8;

  const pkt = (d: number): [number, number] => [cx + R * Math.cos(d * RAD), cy - R * Math.sin(d * RAD)];
  const [p1x, p1y] = pkt(x1);
  const [p2x, p2y] = pkt(x2);
  const wszystkie = (b: number) => {
    const out: number[] = [];
    for (let k = -3; k <= 3; k++) {
      const t = b + 360 * k;
      if (t >= od - 1e-6 && t <= dol + 1e-6) out.push(t);
    }
    return out;
  };
  const s1 = brak ? [] : wszystkie(x1);
  const s2 = widac2 ? wszystkie(x2) : [];
  const zaw = !brak && pokaz >= 3;
  const L = R * (tel ? 1.22 : 1.3);

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Równanie ${fn} x = ${cTxt} na okręgu jednostkowym i na wykresie`}>
      <Naglowek
        l1={`${fn} x = ${cTxt}`}
        l2={brak ? "prosta nie ma punktów wspólnych z okręgiem" : styczna ? "jeden punkt wspólny z okręgiem" : pokaz === 1 ? "pierwszy punkt przecięcia prostej z okręgiem" : "dwa punkty przecięcia – dwie serie rozwiązań"}
        fs={fs}
        tel={tel}
      />
      <Osie cx={cx} cy={cy} R={R} fs={fs} zapas={0.2} />
      <SvgPart id="okrag" anchor={[cx + R * Math.cos(225 * RAD), cy - R * Math.sin(225 * RAD)]}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} />
      </SvgPart>

      <OsieWykresu X={X} Y={Y} od={od} dol={dol} ymax={ymax} fs={fs} tg={false} />
      <SvgPart id="wykres">
        <path d={sciezka(fn, od, dol, X, Y, ymax)} fill="none" stroke={KOLOR[fn]} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        <text x={gR} y={Y(ymax) + 4} textAnchor="end" fontSize={fs - 1} fontWeight={600} fill={KOLOR[fn]} fontFamily={FONT} pointerEvents="none">
          {`y = ${fn} x`}
        </text>
      </SvgPart>

      <SvgPart id="prosta">
        {fn === "sin" ? (
          <>
            <line x1={cx - L} y1={cy - c * R} x2={tel ? cx + L : gL - 8} y2={cy - c * R} stroke={P.accent} strokeWidth={2} strokeDasharray={brak ? "6 6" : undefined} />
            <Label x={cx - L + 2} y={cy - c * R + (c >= 0 ? 13 : -11)} color={P.accent} size={fs - 2} anchor="start">
              {`y = ${cTxt}`}
            </Label>
          </>
        ) : (
          <>
            <line x1={cx + c * R} y1={cy - L} x2={cx + c * R} y2={cy + L} stroke={P.accent} strokeWidth={2} strokeDasharray={brak ? "6 6" : undefined} />
            <Label x={cx + c * R} y={cy + L + 9} color={P.accent} size={fs - 2}>
              {`x = ${cTxt}`}
            </Label>
          </>
        )}
        <line x1={gL - 4} y1={Y(c)} x2={gR + 6} y2={Y(c)} stroke={P.accent} strokeWidth={2} strokeDasharray={brak ? "6 6" : undefined} />
      </SvgPart>

      {!brak && (
        <SvgPart id="seria-1">
          <path d={spirala(cx, cy, clamp(R * 0.22, 12, 24), x1, 0)} fill="none" stroke={P.accent} strokeWidth={2.2} />
          <line x1={cx} y1={cy} x2={p1x} y2={p1y} stroke={P.text} strokeWidth={2.2} strokeLinecap="round" />
          <circle cx={p1x} cy={p1y} r={7} fill={P.accent} stroke={BG} strokeWidth={2} />
          <Label x={p1x + 21 * Math.cos(x1 * RAD)} y={p1y - 21 * Math.sin(x1 * RAD)} color={P.accent} size={fs - 1}>
            {zapis(x1)}
          </Label>
          {zaw &&
            s1.map((t) => {
              const on = Math.abs(t - (x1 + 360 * kIn)) < 1e-6;
              return <circle key={t.toFixed(2)} cx={X(t)} cy={Y(cIn)} r={on ? 7 : 4.5} fill={P.accent} stroke={BG} strokeWidth={on ? 2 : 1.2} />;
            })}
        </SvgPart>
      )}
      {widac2 && (
        <SvgPart id="seria-2">
          <path d={spirala(cx, cy, clamp(R * 0.34, 20, 38), x2, 0)} fill="none" stroke={P.warn} strokeWidth={2.2} />
          <line x1={cx} y1={cy} x2={p2x} y2={p2y} stroke={P.text} strokeWidth={2.2} strokeLinecap="round" />
          <circle cx={p2x} cy={p2y} r={7} fill={P.warn} stroke={BG} strokeWidth={2} />
          <Label x={p2x + 21 * Math.cos(x2 * RAD)} y={p2y - 21 * Math.sin(x2 * RAD)} color={P.warn} size={fs - 1}>
            {zapis(x2)}
          </Label>
          {zaw &&
            s2.map((t) => {
              const on = Math.abs(t - (x2 + 360 * kIn)) < 1e-6;
              return <circle key={t.toFixed(2)} cx={X(t)} cy={Y(cIn)} r={on ? 7 : 4.5} fill={P.warn} stroke={BG} strokeWidth={on ? 2 : 1.2} />;
            })}
        </SvgPart>
      )}
      {zaw && (
        <SvgPart id="okres">
          {s1.slice(0, -1).map((t) => {
            const xa = X(t);
            const xb = X(t + 360);
            const yy = Y(cIn); // łuk nad prostą y = c
            const h = 20;
            return (
              <g key={t.toFixed(2)} pointerEvents="none">
                <path d={`M${xa + 6},${yy - 9} Q${(xa + xb) / 2},${yy - 9 - h} ${xb - 8},${yy - 10}`} fill="none" stroke={P.accent} strokeOpacity={0.8} strokeWidth={1.5} />
                <path d={`M${xb - 15},${yy - 16} L${xb - 8},${yy - 10} L${xb - 17},${yy - 7}`} fill="none" stroke={P.accent} strokeOpacity={0.8} strokeWidth={1.5} />
                <Label x={(xa + xb) / 2} y={yy - 9 - h * 0.5 - 9} color={P.accent} size={fs - 3}>
                  +2π
                </Label>
              </g>
            );
          })}
        </SvgPart>
      )}
      <circle cx={cx} cy={cy} r={3.5} fill={P.text} pointerEvents="none" />
      <Panel x={panX} y={panY} w={panW} rows={rows} fs={fs - 1} rowH={rowH} />
    </SvgStage>
  );
}
