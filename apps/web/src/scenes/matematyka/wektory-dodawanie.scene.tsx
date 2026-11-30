/**
 * Wektory na płaszczyźnie: współrzędne, dodawanie, odejmowanie i mnożenie przez liczbę (SVG) – zespół R3b
 * (matematyka LO kl. III, zakres rozszerzony). Krata o równych jednostkach; współrzędne, długości i wyniki
 * działań są liczone z wektorów (dokładnie: pierwiastki i ułamki).
 *
 * Tryby (`tryb`):
 * - "wspolrzedne": punkty A i B (przeciąganie po kratkach albo suwaki) i wektor AB = [x_B − x_A, y_B − y_A]:
 *   krok poziomy (błękit) i pionowy (fiolet) – „koniec minus początek”, długość z Pitagorasa. `kopia` – ten sam
 *   wektor zaczepiony w punkcie C (cx, cy) kończy się w D = C + AB (wektory równe: ta sama strzałka w innym miejscu).
 * - "suma": u i v; `regula` "trojkat" (v doczepiony do końca u) albo "rownoleglobok" (oba z O, przekątna).
 *   u + v = [uₓ + vₓ, u_y + v_y]; pod spodem porównanie |u + v| z |u| + |v| (nierówność trójkąta).
 * - "roznica": u − v = u + (−v): przeciwny wektor −v doczepiony do końca u; ten sam wynik to strzałka od końca v
 *   do końca u (oba z O).
 * - "skalar": k·u na prostej wektora u (`k` – suwak, także ułamki "1/2"); k > 0 – zgodny zwrot, k < 0 – przeciwny,
 *   k = 0 – wektor zerowy; |k·u| = |k|·|u|.
 * Końce wektorów u i v (oraz punkty A, B, C) można przeciągać po kratkach.
 *
 * Kolory: błękit (P.x) – u i kroki poziome, fiolet (P.y) – v i kroki pionowe, akcent – wynik (AB, u + v, u − v, k·u).
 *
 * Elementy (id → YAML `parts`): "wektor-u", "wektor-v", "suma", "rownoleglobok", "przeciwny", "roznica",
 *   "skladowe", "wektor-ku", "punkty", "kopia".
 * Stan (`params` / `state` / `controls`):
 *   tryb; ax, ay, bx, by, kopia, cx, cy (wspolrzedne); ux, uy, vx, vy (suma, roznica; skalar – tylko u);
 *   ox, oy (punkt zaczepienia, domyślnie 0, 0), regula ("trojkat" | "rownoleglobok"), k (skalar),
 *   xmin, xmax, ymin, ymax (params: widoczny zakres; oś krótsza się wydłuża – jednostki są równe).
 *   Przeciąganie przestawia ax, ay, bx, by, cx, cy, ux, uy, vx, vy – w lekcji najlepiej jako `controls`.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label } from "./trygonometria-trojkata-wspolne";
import { Siatka, Uchwyt, clamp, krokPodzialki, num, osie, useClipId, useDrag, type Osie } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

type Pt = [number, number];
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Liczba z YAML-a, także ułamek "1/2". */
function frac(v: unknown, d: number): number {
  if (typeof v === "string" && v.includes("/")) {
    const [l, m] = v.replace("−", "-").split("/");
    const a = Number(l);
    const b = Number(m);
    if (Number.isFinite(a) && Number.isFinite(b) && b !== 0) return a / b;
  }
  return num(v, d);
}
/** Ułamek o małym mianowniku albo liczba dziesiętna. */
function ul(v: number): string {
  for (let m = 1; m <= 12; m++) {
    const l = Math.round(v * m);
    if (Math.abs(v * m - l) < 1e-9) {
      const g = gcd(Math.abs(l), m) || 1;
      const a = l / g;
      const b = m / g;
      return b === 1 ? liczba(a, 0) : `${a < 0 ? "−" : ""}${Math.abs(a)}/${b}`;
    }
  }
  return liczba(v, 2);
}
/** √D dokładnie (D całkowite): 5, 2√5, √41. */
function pierw(D: number): string {
  if (!Number.isInteger(D) || D < 0) return liczba(Math.sqrt(D), 2);
  let s = 1;
  let t = D;
  for (let k = 2; k * k <= t; k++)
    while (t % (k * k) === 0) {
      t /= k * k;
      s *= k;
    }
  return t === 1 ? String(s) : `${s === 1 ? "" : s}√${t}`;
}
const dl = (x: number, y: number) => {
  const D = x * x + y * y;
  const ex = pierw(D);
  return Number.isInteger(D) && ex.includes("√") ? `${ex} ≈ ${liczba(Math.sqrt(D), 2)}` : ex;
};
const L = (v: number) => liczba(v, 2);
const par = (v: number) => (v < 0 ? `(${L(v)})` : L(v));
const wek = (x: number, y: number) => `[${L(x)}, ${L(y)}]`;
const pkt = (x: number, y: number) => `(${L(x)}, ${L(y)})`;

/** Strzałka wektora z grotem (współrzędne ekranu). */
function Strzalka({ a, b, kolor, w = 3, dash, op = 1 }: { a: Pt; b: Pt; kolor: string; w?: number; dash?: string; op?: number }) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  if (len < 2) return <circle cx={a[0]} cy={a[1]} r={4} fill={kolor} opacity={op} />;
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(14, len * 0.45);
  const bx = b[0] - ux * head;
  const by = b[1] - uy * head;
  return (
    <g opacity={op}>
      <line x1={a[0]} y1={a[1]} x2={bx} y2={by} stroke={kolor} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />
      <path d={`M${b[0]},${b[1]} L${bx - uy * head * 0.45},${by + ux * head * 0.45} L${bx + uy * head * 0.45},${by - ux * head * 0.45} Z`} fill={kolor} />
    </g>
  );
}

/** Podpis przy środku strzałki, odsunięty w bok (strona: +1 / −1). */
function podpisPrzy(a: Pt, b: Pt, strona: number, odl = 16): Pt {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  return [(a[0] + b[0]) / 2 - (dy / len) * odl * strona, (a[1] + b[1]) / 2 + (dx / len) * odl * strona];
}

export default function WektoryDodawanie() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "suma"));
  const ax = num(useSceneValue<unknown>("ax", 1), 1);
  const ay = num(useSceneValue<unknown>("ay", 2), 2);
  const bx = num(useSceneValue<unknown>("bx", 5), 5);
  const by = num(useSceneValue<unknown>("by", 5), 5);
  const kopia = !!useSceneValue("kopia", false);
  const cx = num(useSceneValue<unknown>("cx", -2), -2);
  const cy = num(useSceneValue<unknown>("cy", 0), 0);
  const ux = num(useSceneValue<unknown>("ux", 3), 3);
  const uy = num(useSceneValue<unknown>("uy", 1), 1);
  const vx = num(useSceneValue<unknown>("vx", 1), 1);
  const vy = num(useSceneValue<unknown>("vy", 4), 4);
  const ox = num(useSceneValue<unknown>("ox", 0), 0);
  const oy = num(useSceneValue<unknown>("oy", 0), 0);
  const regula = String(useSceneValue("regula", "trojkat"));
  const k = clamp(frac(useSceneValue<unknown>("k", 2), 2), -5, 5);
  const xmin = num(useSceneValue<unknown>("xmin", -4), -4);
  const xmax = num(useSceneValue<unknown>("xmax", 9), 9);
  const ymin = num(useSceneValue<unknown>("ymin", -3), -3);
  const ymax = num(useSceneValue<unknown>("ymax", 8), 8);
  const clipId = useClipId("wek");
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? Math.round(clamp(size.h || 420, 330, 420)) : 460;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;
  const T = useTween([ax, ay, bx, by, cx, cy, ux, uy, vx, vy, ox, oy, k], 7, scene.motion > 0);
  const [tax, tay, tbx, tby, tcx, tcy, tux, tuy, tvx, tvy, tox, toy, tk] = T as number[] as [
    number, number, number, number, number, number, number, number, number, number, number, number, number,
  ];

  /* nagłówek */
  const wiersze: { t: string; c?: string; b?: boolean }[] = [];
  if (tryb === "wspolrzedne") {
    const wx = bx - ax;
    const wy = by - ay;
    wiersze.push({ t: `A = ${pkt(ax, ay)},  B = ${pkt(bx, by)}`, b: true });
    wiersze.push({ t: `AB = [${L(bx)} − ${par(ax)}, ${L(by)} − ${par(ay)}] = ${wek(wx, wy)}`, c: P.accent, b: true });
    wiersze.push({ t: `|AB| = √(${par(wx)}² + ${par(wy)}²) = ${dl(wx, wy)}`, c: P.text });
    if (kopia) wiersze.push({ t: narrow ? `D = C + AB = ${pkt(cx + wx, cy + wy)}` : `C = ${pkt(cx, cy)}:  D = C + AB = ${pkt(cx + wx, cy + wy)},  CD = AB`, c: P.muted });
  } else if (tryb === "skalar") {
    const kx = k * ux;
    const ky = k * uy;
    wiersze.push({ t: `u = ${wek(ux, uy)},  k = ${ul(k)}`, b: true });
    wiersze.push({ t: `k·u = [${ul(k)}·${par(ux)}, ${ul(k)}·${par(uy)}] = [${ul(kx)}, ${ul(ky)}]`, c: P.accent, b: true });
    wiersze.push({ t: `|k·u| = |k|·|u| = ${ul(Math.abs(k))} · ${pierw(ux * ux + uy * uy)} ≈ ${L(Math.abs(k) * Math.hypot(ux, uy))}`, c: P.text });
    wiersze.push({
      t: Math.abs(k) < 1e-12 ? "k = 0: wektor zerowy" : k > 0 ? "k > 0: ten sam kierunek, zgodny zwrot" : "k < 0: ten sam kierunek, przeciwny zwrot",
      c: Math.abs(k) < 1e-12 ? P.warn : P.muted,
    });
  } else if (tryb === "roznica") {
    wiersze.push({ t: `u = ${wek(ux, uy)},  v = ${wek(vx, vy)},  −v = ${wek(-vx, -vy)}`, b: true });
    wiersze.push({ t: `u − v = ${narrow ? "" : "u + (−v) = "}[${L(ux)} − ${par(vx)}, ${L(uy)} − ${par(vy)}] = ${wek(ux - vx, uy - vy)}`, c: P.accent, b: true });
    wiersze.push({ t: "ta sama strzałka: od końca v do końca u", c: P.muted });
  } else {
    const sx = ux + vx;
    const sy = uy + vy;
    wiersze.push({ t: `u = ${wek(ux, uy)},  v = ${wek(vx, vy)}`, b: true });
    wiersze.push({ t: `u + v = [${L(ux)} + ${par(vx)}, ${L(uy)} + ${par(vy)}] = ${wek(sx, sy)}`, c: P.accent, b: true });
    const su = Math.hypot(ux, uy) + Math.hypot(vx, vy);
    const ss = Math.hypot(sx, sy);
    const rowne = Math.abs(su - ss) < 1e-9;
    wiersze.push({
      t: narrow
        ? `|u + v| ≈ ${L(ss)} ${rowne ? "=" : "<"} |u| + |v| ≈ ${L(su)}`
        : `|u + v| = ${dl(sx, sy)}   ${rowne ? "=" : "<"}   |u| + |v| = ${pierw(ux * ux + uy * uy)} + ${pierw(vx * vx + vy * vy)} ≈ ${L(su)}`,
      c: P.text,
    });
  }

  /* układ */
  const rowH = narrow ? 20 : 22;
  const top = (narrow ? 21 : 25) + Math.max(3, wiersze.length) * rowH - 4;
  const box = { x: narrow ? 12 : 16, y: top + 6, w: 0, h: 0 };
  box.w = W - box.x - (narrow ? 22 : 28);
  box.h = H - box.y - 16;
  const o: Osie = osie(box, xmin, xmax, ymin, ymax, true);
  const { X, Y } = o;
  const S = (x: number, y: number): Pt => [X(x), Y(y)];
  const krok = krokPodzialki(Math.max(o.x1 - o.x0, o.y1 - o.y0), narrow ? 8 : 14);

  /* przeciąganie (po kratkach, w granicach widoku) */
  const snap = (p: { x: number; y: number }): Pt => [
    clamp(Math.round(o.odX(p.x)), Math.ceil(o.x0), Math.floor(o.x1)),
    clamp(Math.round(o.odY(p.y)), Math.ceil(o.y0), Math.floor(o.y1)),
  ];
  const ustaw = (kx: string, ky: string, x: number, y: number, ox0: number, oy0: number) => {
    if (x !== ox0) scene.setValue(kx, x);
    if (y !== oy0) scene.setValue(ky, y);
  };
  const dragA = useDrag(svgRef, (p) => {
    const [x, y] = snap(p);
    ustaw("ax", "ay", x, y, ax, ay);
  });
  const dragB = useDrag(svgRef, (p) => {
    const [x, y] = snap(p);
    ustaw("bx", "by", x, y, bx, by);
  });
  const dragC = useDrag(svgRef, (p) => {
    const [x, y] = snap(p);
    ustaw("cx", "cy", x, y, cx, cy);
  });
  const dragU = useDrag(svgRef, (p) => {
    const [x, y] = snap(p);
    ustaw("ux", "uy", x - ox, y - oy, ux, uy);
  });
  const dragV = useDrag(svgRef, (p) => {
    const [x, y] = snap(p);
    const bazX = tryb === "suma" && regula !== "rownoleglobok" ? ox + ux : ox;
    const bazY = tryb === "suma" && regula !== "rownoleglobok" ? oy + uy : oy;
    ustaw("vx", "vy", x - bazX, y - bazY, vx, vy);
  });

  /* punkty (animowane) */
  const O = S(tox, toy);
  const U = S(tox + tux, toy + tuy);
  const V = S(tox + tvx, toy + tvy);
  const UV = S(tox + tux + tvx, toy + tuy + tvy);
  const UmV = S(tox + tux - tvx, toy + tuy - tvy);

  let rys: ReactNode = null;
  if (tryb === "wspolrzedne") {
    const A = S(tax, tay);
    const B = S(tbx, tby);
    const R = S(tbx, tay);
    const wx = bx - ax;
    const wy = by - ay;
    const C = S(tcx, tcy);
    const D = S(tcx + tbx - tax, tcy + tby - tay);
    const pA = podpisPrzy(A, B, 1, 20);
    rys = (
      <>
        <SvgPart id="skladowe" anchor={[(A[0] + R[0]) / 2, A[1] + (wy >= 0 ? 24 : -24)]}>
          {Math.abs(wx) > 1e-9 && <line x1={A[0]} y1={A[1]} x2={R[0]} y2={R[1]} stroke={P.x} strokeWidth={3.5} strokeLinecap="round" />}
          {Math.abs(wy) > 1e-9 && <line x1={R[0]} y1={R[1]} x2={B[0]} y2={B[1]} stroke={P.y} strokeWidth={3.5} strokeLinecap="round" />}
          {Math.abs(wx) > 1e-9 && (
            <Label x={(A[0] + R[0]) / 2} y={A[1] + (wy >= 0 ? 14 : -14)} size={fs} color={P.x} weight={700}>
              {`${wx > 0 ? "+" : "−"}${L(Math.abs(wx))}`}
            </Label>
          )}
          {Math.abs(wy) > 1e-9 && (
            <Label x={R[0] + (wx >= 0 ? 16 : -16)} y={(R[1] + B[1]) / 2} size={fs} color={P.y} weight={700} anchor={wx >= 0 ? "start" : "end"}>
              {`${wy > 0 ? "+" : "−"}${L(Math.abs(wy))}`}
            </Label>
          )}
        </SvgPart>
        {kopia && (
          <SvgPart id="kopia" anchor={[D[0] + 22, D[1] - 18]}>
            <Strzalka a={C} b={D} kolor={P.accent} w={3} op={0.75} />
            <Label x={C[0] - 12} y={C[1] + 14} size={fs} weight={700} anchor="end">
              C
            </Label>
            <Label x={D[0] + 12} y={D[1] - 12} size={fs} weight={700} anchor="start" color={P.accent}>
              {`D ${pkt(cx + wx, cy + wy)}`}
            </Label>
          </SvgPart>
        )}
        <SvgPart id="punkty" anchor={[A[0] - 24, A[1] + 22]}>
          <Strzalka a={A} b={B} kolor={P.accent} w={3.4} />
          <Label x={pA[0]} y={pA[1]} size={fs} color={P.accent} weight={700}>
            {wek(wx, wy)}
          </Label>
          <Label x={A[0] - 12} y={A[1] + 14} size={fs} weight={700} anchor="end">
            A
          </Label>
          <Label x={B[0] + 12} y={B[1] - 12} size={fs} weight={700} anchor="start">
            B
          </Label>
        </SvgPart>
        <g {...dragA} aria-label="Przeciągnij punkt A">
          <Uchwyt x={A[0]} y={A[1]} kolor={P.text} r={6} />
        </g>
        <g {...dragB} aria-label="Przeciągnij punkt B">
          <Uchwyt x={B[0]} y={B[1]} kolor={P.text} r={6} />
        </g>
        {kopia && (
          <g {...dragC} aria-label="Przeciągnij punkt C">
            <Uchwyt x={C[0]} y={C[1]} kolor={P.text} r={6} />
          </g>
        )}
      </>
    );
  } else if (tryb === "skalar") {
    const KU = S(tox + tk * tux, toy + tk * tuy);
    const len = Math.hypot(U[0] - O[0], U[1] - O[1]) || 1;
    const dir: Pt = [(U[0] - O[0]) / len, (U[1] - O[1]) / len];
    const far = 2000;
    const pU = podpisPrzy(O, U, 1, 18);
    const pK = podpisPrzy(O, KU, -1, 20);
    rys = (
      <>
        <line x1={O[0] - dir[0] * far} y1={O[1] - dir[1] * far} x2={O[0] + dir[0] * far} y2={O[1] + dir[1] * far} stroke={P.faint} strokeWidth={1.4} strokeDasharray="5 6" pointerEvents="none" />
        <SvgPart id="wektor-ku" anchor={[KU[0] + 22, KU[1] + 20]}>
          <Strzalka a={O} b={KU} kolor={P.accent} w={5} op={0.9} />
          {Math.abs(k) > 1e-9 && (
            <Label x={pK[0]} y={pK[1]} size={fs} color={P.accent} weight={700}>
              {`${ul(k)}·u`}
            </Label>
          )}
        </SvgPart>
        <SvgPart id="wektor-u" anchor={[U[0] + 20, U[1] - 20]}>
          <Strzalka a={O} b={U} kolor={P.x} w={2.6} />
          <Label x={pU[0]} y={pU[1]} size={fs} color={P.x} weight={700}>
            u
          </Label>
        </SvgPart>
        <g {...dragU} aria-label="Przeciągnij koniec wektora u">
          <Uchwyt x={U[0]} y={U[1]} kolor={P.x} r={5} />
        </g>
      </>
    );
  } else if (tryb === "roznica") {
    // podpisy po stronach, na których nie ma innych strzałek: u – nad, −v – z prawej, u − v – z lewej
    const pU = podpisPrzy(O, U, -1, 18);
    const pV = podpisPrzy(O, V, -1, 18);
    const pMV = podpisPrzy(U, UmV, -1, 18);
    const pR = podpisPrzy(O, UmV, 1, 22);
    rys = (
      <>
        <SvgPart id="roznica" anchor={[UmV[0] + 22, UmV[1] + 20]}>
          <Strzalka a={O} b={UmV} kolor={P.accent} w={3.6} />
          <Strzalka a={V} b={U} kolor={P.accent} w={2.4} dash="7 6" op={0.8} />
          <Label x={pR[0]} y={pR[1]} size={fs} color={P.accent} weight={700}>
            u − v
          </Label>
        </SvgPart>
        <SvgPart id="przeciwny" anchor={[pMV[0] + 18, pMV[1]]}>
          <Strzalka a={U} b={UmV} kolor={P.y} w={2.6} dash="6 5" />
          <Label x={pMV[0]} y={pMV[1]} size={fs} color={P.y} weight={700}>
            −v
          </Label>
        </SvgPart>
        <SvgPart id="wektor-u" anchor={[U[0] + 20, U[1] - 20]}>
          <Strzalka a={O} b={U} kolor={P.x} w={3} />
          <Label x={pU[0]} y={pU[1]} size={fs} color={P.x} weight={700}>
            u
          </Label>
        </SvgPart>
        <SvgPart id="wektor-v" anchor={[V[0] - 22, V[1] - 18]}>
          <Strzalka a={O} b={V} kolor={P.y} w={3} />
          <Label x={pV[0]} y={pV[1]} size={fs} color={P.y} weight={700}>
            v
          </Label>
        </SvgPart>
        <g {...dragU} aria-label="Przeciągnij koniec wektora u">
          <Uchwyt x={U[0]} y={U[1]} kolor={P.x} r={5} />
        </g>
        <g {...dragV} aria-label="Przeciągnij koniec wektora v">
          <Uchwyt x={V[0]} y={V[1]} kolor={P.y} r={5} />
        </g>
      </>
    );
  } else {
    const rown = regula === "rownoleglobok";
    const Vs = rown ? V : UV; // koniec v w rysunku
    const Vp = rown ? O : U; // początek v w rysunku
    const pU = podpisPrzy(O, U, 1, 18);
    const pV = podpisPrzy(Vp, Vs, rown ? -1 : 1, 18);
    const pS = podpisPrzy(O, UV, rown ? 1 : -1, 22);
    rys = (
      <>
        <SvgPart id="rownoleglobok" anchor={[UV[0] + 22, UV[1] - 18]}>
          {rown && (
            <>
              <path d={`M${O[0]},${O[1]} L${U[0]},${U[1]} L${UV[0]},${UV[1]} L${V[0]},${V[1]} Z`} fill={P.accent} fillOpacity={0.06} />
              <line x1={U[0]} y1={U[1]} x2={UV[0]} y2={UV[1]} stroke={P.y} strokeWidth={1.8} strokeDasharray="6 5" />
              <line x1={V[0]} y1={V[1]} x2={UV[0]} y2={UV[1]} stroke={P.x} strokeWidth={1.8} strokeDasharray="6 5" />
            </>
          )}
        </SvgPart>
        <SvgPart id="suma" anchor={[pS[0] + (rown ? 18 : -18), pS[1] + 18]}>
          <Strzalka a={O} b={UV} kolor={P.accent} w={3.8} />
          <Label x={pS[0]} y={pS[1]} size={fs} color={P.accent} weight={700}>
            u + v
          </Label>
        </SvgPart>
        <SvgPart id="wektor-u" anchor={[U[0] + 20, U[1] + 20]}>
          <Strzalka a={O} b={U} kolor={P.x} w={3} />
          <Label x={pU[0]} y={pU[1]} size={fs} color={P.x} weight={700}>
            u
          </Label>
        </SvgPart>
        <SvgPart id="wektor-v" anchor={[Vs[0] - 24, Vs[1] - 16]}>
          <Strzalka a={Vp} b={Vs} kolor={P.y} w={3} />
          <Label x={pV[0]} y={pV[1]} size={fs} color={P.y} weight={700}>
            v
          </Label>
        </SvgPart>
        <g {...dragU} aria-label="Przeciągnij koniec wektora u">
          <Uchwyt x={U[0]} y={U[1]} kolor={P.x} r={5} />
        </g>
        <g {...dragV} aria-label="Przeciągnij koniec wektora v">
          <Uchwyt x={Vs[0]} y={Vs[1]} kolor={P.y} r={5} />
        </g>
      </>
    );
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={wiersze[1]?.t ?? "Wektory"}>
      <defs>
        <clipPath id={clipId}>
          <rect x={box.x - 4} y={box.y - 4} width={box.w + 8} height={box.h + 8} />
        </clipPath>
      </defs>
      <g fontFamily={FONT} pointerEvents="none">
        {wiersze.map((w, i) => (
          <text key={i} x={14} y={(narrow ? 21 : 25) + i * rowH} fontSize={fs} fontWeight={w.b ? 700 : 500} fill={w.c ?? P.text}>
            {w.t}
          </text>
        ))}
      </g>
      <Siatka o={o} krokX={krok} krokY={krok} fs={fs - 1} />
      {tryb !== "wspolrzedne" && (
        <g pointerEvents="none">
          <circle cx={O[0]} cy={O[1]} r={4.5} fill={P.text} />
          {(Math.abs(ox) > 1e-9 || Math.abs(oy) > 1e-9) && (
            <Label x={O[0] - 10} y={O[1] + 14} size={fs - 1} anchor="end">
              O
            </Label>
          )}
        </g>
      )}
      <g clipPath={`url(#${clipId})`}>{rys}</g>
    </SvgStage>
  );
}
