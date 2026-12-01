/**
 * Odczyt z wykresów ruchu: prędkość i droga z wykresów s(t) i v(t), zmiana prędkości i przyspieszenie z v(t)
 * (SVG, bez three.js). zespół: f7 – fizyka kl. VII SP, lekcja „Czytamy wykresy ruchu”.
 *
 * Ruch składa się z odcinków (`etapy`): w każdym prędkość zmienia się liniowo od v₀ do v₁ (v₀ = v₁ – ruch
 * jednostajny, inaczej – jednostajnie zmienny). Droga liczy się ze wzoru s = s₀ + v₀·τ + a·τ²/2, więc wykres s(t)
 * zgadza się z v(t). Skok prędkości między odcinkami (np. jazda → postój) to umowność zadań szkolnych – rysujemy
 * go cienką kropkowaną kreską.
 *
 * Odczyt (`odczyt`):
 *   "odcinek" – uczeń wybiera odcinek (przyciski z numerami pod wykresem albo klik w linię wykresu).
 *               Na s(t): trójkąt przyrostów (Δt – żółty, Δs – fioletowy) i v = Δs : Δt (w ruchu zmiennym: v_śr).
 *               Na v(t): w ruchu jednostajnym prostokąt pod wykresem – jego pole to droga s = v · Δt;
 *               w ruchu zmiennym trójkąt Δt, Δv i a = Δv : Δt.
 *   "punkty"  – dwa znaczniki t₁ i t₂ na osi czasu wykresu v(t) (przeciąganie albo strzałki na klawiaturze):
 *               Δv = v(t₂) − v(t₁), Δt = t₂ − t₁, a = Δv : Δt.
 *   "brak"    – sam wykres (uczeń czyta sam).
 *
 * Elementy (id → YAML `parts`): "wykres-s", "wykres-v", "odcinek" (podświetlony odcinek i przyciski wyboru),
 *   "trojkat" (przyrosty na wykresie), "pole" (prostokąt pod v(t)), "znaczniki" (t₁ i t₂), "rachunek".
 * Stan (`params` / `state` / `controls`):
 *   etapy ([[120, 5], [60, 0], [180, 4]]) – odcinki [czas w s, v₀ w m/s, (v₁ w m/s)],
 *   wykres ("oba" | "s" | "v"), odczyt ("odcinek" | "punkty" | "brak"),
 *   odcinek (0) – numer wybranego odcinka od 0 (−1 = żaden), t1 (0), t2 (4) – znaczniki w s,
 *   wynik (true) – false: w ramce tylko dane z wykresu i pytajnik zamiast wyniku (uczeń liczy sam).
 */
import { useRef, type PointerEvent, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, svgPoint, useElementSize } from "./svg-wspolne";

interface Etap {
  t0: number;
  t1: number;
  v0: number;
  v1: number;
  s0: number;
  s1: number;
  a: number;
}

const DOMYSLNE = [
  [120, 5],
  [60, 0],
  [180, 4],
];

function zbuduj(raw: unknown): Etap[] {
  const arr = Array.isArray(raw) ? raw : DOMYSLNE;
  const out: Etap[] = [];
  let t = 0;
  let s = 0;
  for (const e of arr) {
    if (!Array.isArray(e)) continue;
    const dt = Number(e[0]);
    const v0 = Number(e[1]);
    const v1 = e.length > 2 ? Number(e[2]) : v0;
    if (!(dt > 0) || !Number.isFinite(v0) || !Number.isFinite(v1)) continue;
    const s1 = s + ((v0 + v1) / 2) * dt;
    out.push({ t0: t, t1: t + dt, v0, v1, s0: s, s1, a: (v1 - v0) / dt });
    t += dt;
    s = s1;
  }
  return out.length ? out : zbuduj(DOMYSLNE);
}

const indeks = (E: Etap[], t: number) => {
  for (let i = 0; i < E.length; i++) if (t < E[i]!.t1 - 1e-9) return i;
  return E.length - 1;
};
const sAt = (E: Etap[], t: number) => {
  const e = E[indeks(E, t)]!;
  const u = clamp(t, e.t0, e.t1) - e.t0;
  return e.s0 + e.v0 * u + (e.a * u * u) / 2;
};
const vAt = (E: Etap[], t: number) => {
  const e = E[indeks(E, t)]!;
  return e.v0 + e.a * (clamp(t, e.t0, e.t1) - e.t0);
};

/** Liczba po polsku: przecinek, minus „−”, bez zbędnych zer. */
const pl = (x: number, d = 2) => {
  const r = Math.round(x * 10 ** d) / 10 ** d;
  return (r < 0 ? "−" : "") + Math.abs(r).toLocaleString("pl-PL", { maximumFractionDigits: d });
};

/** Krok podziałki z listy „ładnych” liczb, tak żeby podpisów było najwyżej `n`. */
function krok(max: number, n: number, lista: number[]) {
  const raw = max / Math.max(1, n);
  for (const k of lista) if (k >= raw - 1e-9) return k;
  return lista[lista.length - 1]!;
}
const KROKI_T = [1, 2, 5, 10, 20, 30, 60, 120, 300, 600];
const KROKI_Y = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 250, 500, 1000, 2000, 5000];

interface Os {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  max: number;
  step: number;
}

export default function WykresRuchuOdczyt() {
  const scene = useScene();
  const E = zbuduj(useSceneValue<unknown>("etapy", DOMYSLNE));
  const wykres = String(useSceneValue("wykres", "oba"));
  const odczyt = String(useSceneValue("odczyt", "odcinek"));
  const odcIn = Number(useSceneValue("odcinek", 0));
  const t1In = Number(useSceneValue("t1", 0));
  const t2In = Number(useSceneValue("t2", 4));
  const wynik = useSceneValue<unknown>("wynik", true) !== false;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = Math.max(300, Math.round(size.w || 640));
  const H = Math.max(320, Math.round(size.h || 460));
  const narrow = W < 560;

  const tMax = E[E.length - 1]!.t1;
  const sMaxD = Math.max(...E.map((e) => e.s1), 1);
  const vMaxD = Math.max(...E.map((e) => Math.max(e.v0, e.v1)), 1);
  const pokazS = wykres !== "v";
  const pokazV = wykres !== "s";
  const punkty = odczyt === "punkty";
  const odc = odczyt === "odcinek" && Number.isInteger(odcIn) && odcIn >= 0 && odcIn < E.length ? odcIn : -1;
  const kT = (x: number) => clamp(Math.round(x), 0, tMax);
  const t1 = kT(Number.isFinite(t1In) ? t1In : 0);
  const t2 = kT(Number.isFinite(t2In) ? t2In : 4);

  // ── układ ──
  // niskie płótno (telefon): ciaśniejszy rachunek, odstępy i przyciski
  const compact = H < 420;
  const left = 56;
  const right = W - 46;
  const nRach = 3;
  const yRach = 12;
  const gapR = compact ? 19 : 22;
  const top = yRach + 16 + (nRach - 1) * gapR + 24;
  const bottomAll = H - (punkty || odczyt === "odcinek" ? (compact ? 52 : 60) : 30);
  const gap = compact ? 36 : 46;
  const ile = (pokazS ? 1 : 0) + (pokazV ? 1 : 0);
  const hPlot = (bottomAll - top - (ile - 1) * gap) / ile - 20;
  const os = (k: number, max: number, lista: number[]): Os => {
    const y1 = top + k * (hPlot + 20 + gap);
    const y0 = y1 + hPlot;
    const step = krok(max, Math.max(3, Math.floor(hPlot / 22)), lista);
    return { x0: left, x1: right, y0, y1, max: Math.ceil(max / step - 1e-9) * step, step };
  };
  const osS = pokazS ? os(0, sMaxD, KROKI_Y) : null;
  const osV = pokazV ? os(pokazS ? 1 : 0, vMaxD, KROKI_Y) : null;
  const tStep = krok(tMax, Math.max(2, Math.floor((right - left) / 44)), KROKI_T);
  const X = (t: number) => left + ((right - left) * t) / tMax;
  const tOfX = (x: number) => ((x - left) / (right - left)) * tMax;
  const Y = (o: Os, v: number) => o.y0 - ((o.y0 - o.y1) * v) / o.max;

  // ── osie i siatka ──
  const osie = (o: Os, sym: string, unit: string): ReactNode => {
    const yt: number[] = [];
    for (let v = 0; v <= o.max + 1e-9; v += o.step) yt.push(v);
    const tt: number[] = [];
    for (let t = 0; t <= tMax + 1e-9; t += tStep) tt.push(t);
    const minorT = tStep % 2 === 0 ? tStep / 2 : tStep;
    const tm: number[] = [];
    for (let t = 0; t <= tMax + 1e-9; t += minorT) tm.push(t);
    const minorY = o.step / 2;
    const ym: number[] = [];
    for (let v = 0; v <= o.max + 1e-9; v += minorY) ym.push(v);
    return (
      <g fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        {tm.map((t) => (
          <line key={`gt${t}`} x1={X(t)} x2={X(t)} y1={o.y1} y2={o.y0} stroke={F.line} strokeWidth={1} opacity={tt.includes(t) ? 1 : 0.5} />
        ))}
        {ym.map((v) => (
          <line key={`gy${v}`} x1={o.x0} x2={o.x1} y1={Y(o, v)} y2={Y(o, v)} stroke={F.line} strokeWidth={1} opacity={yt.some((q) => Math.abs(q - v) < 1e-9) ? 1 : 0.5} />
        ))}
        <line x1={o.x0} x2={o.x1 + 6} y1={o.y0} y2={o.y0} stroke={F.muted} strokeWidth={1.5} />
        <line x1={o.x0} x2={o.x0} y1={o.y0} y2={o.y1 - 10} stroke={F.muted} strokeWidth={1.5} />
        {yt.map((v) => (
          <text key={`ly${v}`} x={o.x0 - 7} y={Y(o, v) + 4.5} textAnchor="end" fontSize={13} fill={F.muted}>
            {pl(v)}
          </text>
        ))}
        {tt.map((t) => (
          <text key={`lt${t}`} x={X(t)} y={o.y0 + 17} textAnchor="middle" fontSize={13} fill={F.muted}>
            {pl(t)}
          </text>
        ))}
        <text x={6} y={o.y1 - 11} textAnchor="start" fontSize={14} fontWeight={600} fill={F.text}>
          {sym} [{unit}]
        </text>
        <text x={o.x1 + 16} y={o.y0 + 17} textAnchor="start" fontSize={13} fill={F.muted}>
          t [s]
        </text>
      </g>
    );
  };

  // ── linie wykresów ──
  const sciezkaS = (o: Os, e: Etap) => {
    const n = e.a === 0 ? 1 : 24;
    let d = "";
    for (let i = 0; i <= n; i++) {
      const t = e.t0 + ((e.t1 - e.t0) * i) / n;
      const u = t - e.t0;
      d += `${i ? "L" : "M"}${X(t).toFixed(1)},${Y(o, e.s0 + e.v0 * u + (e.a * u * u) / 2).toFixed(1)}`;
    }
    return d;
  };
  const wybierz = (i: number) => scene.setValue("odcinek", odc === i ? -1 : i);
  const klikOdcinek = (i: number) =>
    odczyt === "odcinek"
      ? {
          role: "button",
          "aria-label": `odcinek ${i + 1}`,
          style: { cursor: "pointer" },
          onClick: (ev: { stopPropagation: () => void }) => {
            ev.stopPropagation();
            wybierz(i);
          },
        }
      : {};

  const linieS = osS
    ? E.map((e, i) => (
        <g key={i} {...klikOdcinek(i)}>
          <path d={sciezkaS(osS, e)} fill="none" stroke="transparent" strokeWidth={18} />
          <path d={sciezkaS(osS, e)} fill="none" stroke={i === odc ? F.accent : F.cold} strokeWidth={i === odc ? 4 : 3} strokeLinecap="round" />
        </g>
      ))
    : null;
  const linieV = osV
    ? E.map((e, i) => {
        const nast = E[i + 1];
        return (
          <g key={i} {...klikOdcinek(i)}>
            <line x1={X(e.t0)} y1={Y(osV, e.v0)} x2={X(e.t1)} y2={Y(osV, e.v1)} stroke="transparent" strokeWidth={18} />
            <line x1={X(e.t0)} y1={Y(osV, e.v0)} x2={X(e.t1)} y2={Y(osV, e.v1)} stroke={i === odc ? F.accent : F.cold} strokeWidth={i === odc ? 4 : 3} strokeLinecap="round" />
            {nast && Math.abs(nast.v0 - e.v1) > 1e-9 && <line x1={X(e.t1)} y1={Y(osV, e.v1)} x2={X(e.t1)} y2={Y(osV, nast.v0)} stroke={F.dim} strokeWidth={1.4} strokeDasharray="2 4" />}
          </g>
        );
      })
    : null;

  // ── przyrosty i rachunek ──
  const rach: { t: string; c: string; b?: boolean }[] = [];
  const nic = wynik ? "" : " = ?";
  let trojkatS: ReactNode = null;
  let naV: ReactNode = null;
  /** wartość leży na podpisanej kresce osi – osobny podpis byłby zbędny i nachodziłby na podziałkę */
  const naKresce = (o: Os, v: number) => Math.abs(v / o.step - Math.round(v / o.step)) < 1e-9;
  /** podpis pionowego boku trójkąta: z prawej, gdy jest miejsce, inaczej w środku trójkąta przy rogu */
  const podpisPion = (A: { x: number; y: number }, B: { x: number; y: number }, tekst: string) => {
    const zPrawej = B.x + 96 < W - 4;
    const rosnie = B.y < A.y;
    return (
      <text
        x={zPrawej ? B.x + 6 : B.x - 6}
        y={zPrawej ? (A.y + B.y) / 2 + 5 : rosnie ? A.y - 8 : A.y + 18}
        textAnchor={zPrawej ? "start" : "end"}
        fontSize={13.5}
        fontWeight={700}
        fill={F.violet}
        fontFamily={FONT}
        stroke={F.ink}
        strokeWidth={3}
        paintOrder="stroke"
      >
        {tekst}
      </text>
    );
  };
  const prowadnica = (o: Os, t: number, v: number, kolor: string, podpis: boolean) => (
    <g key={`p${t}-${v}`}>
      <line x1={o.x0} y1={Y(o, v)} x2={X(t)} y2={Y(o, v)} stroke={kolor} strokeWidth={1.3} strokeDasharray="4 4" opacity={0.8} />
      <line x1={X(t)} y1={Y(o, v)} x2={X(t)} y2={o.y0} stroke={kolor} strokeWidth={1.3} strokeDasharray="4 4" opacity={0.8} />
      {podpis && !naKresce(o, v) && (
        <text x={o.x0 + 4} y={Y(o, v) - 5} fontSize={13} fontWeight={700} fill={kolor} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
          {pl(v)}
        </text>
      )}
    </g>
  );

  if (odc >= 0) {
    const e = E[odc]!;
    const dt = e.t1 - e.t0;
    const ds = e.s1 - e.s0;
    const dv = e.v1 - e.v0;
    const jedn = e.a === 0;
    const wyn = (x: string) => (wynik ? ` = ${x}` : nic);
    if (osS) {
      const A = { x: X(e.t0), y: Y(osS, e.s0) };
      const B = { x: X(e.t1), y: Y(osS, e.s1) };
      trojkatS = (
        <SvgPart id="trojkat">
          {prowadnica(osS, e.t0, e.s0, F.muted, false)}
          {prowadnica(osS, e.t1, e.s1, F.violet, true)}
          {e.s0 > 0 && !naKresce(osS, e.s0) && (
            <text x={osS.x0 + 4} y={Y(osS, e.s0) + 15} fontSize={13} fontWeight={700} fill={F.muted} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
              {pl(e.s0)}
            </text>
          )}
          {!jedn && <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={F.accent} strokeWidth={1.6} strokeDasharray="6 4" />}
          <line x1={A.x} y1={A.y} x2={B.x} y2={A.y} stroke={F.light} strokeWidth={2.6} />
          <line x1={B.x} y1={A.y} x2={B.x} y2={B.y} stroke={F.violet} strokeWidth={2.6} />
          {osS.y0 - A.y > 24 && (
            <text x={(A.x + B.x) / 2} y={A.y + 16} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={F.light} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
              Δt = {pl(dt)} s
            </text>
          )}
          {Math.abs(B.y - A.y) > 14 && podpisPion(A, B, `Δs = ${pl(ds)} m`)}
        </SvgPart>
      );
    }
    if (osV) {
      if (jedn) {
        naV = (
          <SvgPart id="pole">
            {e.v0 > 0 && <rect x={X(e.t0)} y={Y(osV, e.v0)} width={X(e.t1) - X(e.t0)} height={osV.y0 - Y(osV, e.v0)} fill={F.accent} opacity={0.18} stroke={F.accent} strokeWidth={1.2} />}
            {prowadnica(osV, e.t0, e.v0, F.accent, true)}
            <line x1={X(e.t0)} y1={osV.y0 + 1} x2={X(e.t1)} y2={osV.y0 + 1} stroke={F.light} strokeWidth={3} />
            {e.v0 > 0 && osV.y0 - Y(osV, e.v0) > 22 && (
              <text x={(X(e.t0) + X(e.t1)) / 2} y={(Y(osV, e.v0) + osV.y0) / 2 + 5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={F.accent} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
                {wynik ? `s = ${pl(e.v0 * dt)} m` : "s = ?"}
              </text>
            )}
          </SvgPart>
        );
      } else {
        const A = { x: X(e.t0), y: Y(osV, e.v0) };
        const B = { x: X(e.t1), y: Y(osV, e.v1) };
        naV = (
          <SvgPart id="trojkat">
            {prowadnica(osV, e.t0, e.v0, F.muted, e.v0 > 0)}
            {prowadnica(osV, e.t1, e.v1, F.violet, true)}
            <line x1={A.x} y1={A.y} x2={B.x} y2={A.y} stroke={F.light} strokeWidth={2.6} />
            <line x1={B.x} y1={A.y} x2={B.x} y2={B.y} stroke={F.violet} strokeWidth={2.6} />
            {Math.abs(B.y - A.y) > 14 && podpisPion(A, B, `Δv = ${pl(dv)} m/s`)}
            {osV.y0 - A.y > 24 && (
              <text x={(A.x + B.x) / 2} y={A.y + 16} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={F.light} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
                Δt = {pl(dt)} s
              </text>
            )}
          </SvgPart>
        );
      }
    }
    // rachunek: najwyżej trzy krótkie linie
    if (jedn) {
      if (osS) {
        rach.push({ t: `z s(t): Δs = ${pl(e.s1)} m − ${pl(e.s0)} m = ${pl(ds)} m`, c: F.text });
        rach.push({ t: `v = Δs : Δt = ${pl(ds)} m : ${pl(dt)} s${wyn(`${pl(ds / dt)} m/s`)}`, c: F.accent, b: true });
      }
      if (osV) {
        if (!osS) rach.push({ t: `z v(t): v = ${pl(e.v0)} m/s, Δt = ${pl(dt)} s`, c: F.text });
        rach.push({ t: `${osS ? "z v(t): " : ""}s = v · Δt = ${pl(e.v0)} m/s · ${pl(dt)} s${wyn(`${pl(e.v0 * dt)} m`)}`, c: osS ? F.muted : F.accent, b: !osS });
      }
    } else {
      if (osV) {
        rach.push({ t: `z v(t): Δv = ${pl(e.v1)} m/s − ${pl(e.v0)} m/s = ${pl(dv)} m/s`, c: F.text });
        rach.push({ t: `a = Δv : Δt = ${pl(dv)} m/s : ${pl(dt)} s${wyn(`${pl(dv / dt)} m/s²`)}`, c: F.accent, b: true });
      }
      if (osS) {
        if (osV) rach.push({ t: `z s(t): Δs = ${pl(ds)} m w czasie ${pl(dt)} s`, c: F.muted });
        else {
          rach.push({ t: `z s(t): Δs = ${pl(e.s1)} m − ${pl(e.s0)} m = ${pl(ds)} m`, c: F.text });
          rach.push({ t: `v_śr = Δs : Δt = ${pl(ds)} m : ${pl(dt)} s${wyn(`${pl(ds / dt)} m/s`)}`, c: F.accent, b: true });
        }
      }
    }
  } else if (punkty && osV) {
    const a = Math.min(t1, t2);
    const b = Math.max(t1, t2);
    const va = vAt(E, a);
    const vb = b >= tMax ? E[E.length - 1]!.v1 : vAt(E, b);
    const A = { x: X(a), y: Y(osV, va) };
    const B = { x: X(b), y: Y(osV, vb) };
    naV = (
      <SvgPart id="trojkat">
        {prowadnica(osV, a, va, F.muted, true)}
        {prowadnica(osV, b, vb, F.violet, true)}
        {b > a && (
          <>
            <line x1={A.x} y1={A.y} x2={B.x} y2={A.y} stroke={F.light} strokeWidth={2.6} />
            <line x1={B.x} y1={A.y} x2={B.x} y2={B.y} stroke={F.violet} strokeWidth={2.6} />
          </>
        )}
      </SvgPart>
    );
    if (b === a) rach.push({ t: "Rozsuń znaczniki t₁ i t₂ pod wykresem.", c: F.muted });
    else {
      const dv = vb - va;
      rach.push({ t: `Δv = ${pl(vb)} m/s − ${pl(va)} m/s = ${pl(dv)} m/s`, c: F.text });
      rach.push({ t: `Δt = ${pl(b)} s − ${pl(a)} s = ${pl(b - a)} s`, c: F.text });
      rach.push({ t: `a = Δv : Δt = ${pl(dv)} m/s : ${pl(b - a)} s${wynik ? ` = ${pl(dv / (b - a))} m/s²` : nic}`, c: F.accent, b: true });
    }
  } else if (odczyt === "odcinek") {
    rach.push({ t: "Wybierz odcinek: kliknij numer", c: F.muted }, { t: "pod wykresem albo linię wykresu.", c: F.muted });
  }

  // ── przeciąganie znaczników t₁, t₂ ──
  const drag = useRef<string | null>(null);
  const onDown = (key: string) => (ev: PointerEvent<SVGGElement>) => {
    ev.stopPropagation();
    drag.current = key;
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
  };
  const onMove = (ev: PointerEvent<SVGGElement>) => {
    const key = drag.current;
    if (!key) return;
    const p = svgPoint(svgRef.current, ev.clientX, ev.clientY);
    if (!p) return;
    const v = kT(tOfX(p.x));
    if (v !== (key === "t1" ? t1 : t2)) scene.setValue(key, v);
  };
  const onUp = (ev: PointerEvent<SVGGElement>) => {
    drag.current = null;
    (ev.currentTarget as Element).releasePointerCapture?.(ev.pointerId);
  };
  const yUchwyt = osV ? osV.y0 + 38 : 0;
  const uchwyt = (key: "t1" | "t2", t: number, label: string, color: string) => (
    <g
      key={key}
      role="slider"
      aria-label={`znacznik ${label}`}
      aria-valuenow={t}
      tabIndex={0}
      style={{ cursor: "grab", touchAction: "none" }}
      onPointerDown={onDown(key)}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onClick={(ev) => ev.stopPropagation()}
      onKeyDown={(ev) => {
        if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
          ev.preventDefault();
          const v = kT(t + (ev.key === "ArrowLeft" ? -1 : 1));
          if (v !== t) scene.setValue(key, v);
        }
      }}
    >
      <rect x={X(t) - 22} y={yUchwyt - 30} width={44} height={52} fill="transparent" />
      <line x1={X(t)} y1={yUchwyt - 19} x2={X(t)} y2={yUchwyt - 16} stroke={color} strokeWidth={2} />
      <circle cx={X(t)} cy={yUchwyt} r={16} fill={F.ink} stroke={color} strokeWidth={2.2} />
      <text x={X(t)} y={yUchwyt} dy="0.36em" textAnchor="middle" fontSize={14} fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );

  // ── przyciski odcinków ──
  const yGuz = H - (compact ? 25 : 30);
  const rGuz = compact ? 15 : 17;
  const guziki =
    odczyt === "odcinek"
      ? E.map((e, i) => {
          const cx = (X(e.t0) + X(e.t1)) / 2;
          const sel = i === odc;
          return (
            <g
              key={i}
              role="button"
              aria-label={`odcinek ${i + 1}`}
              aria-pressed={sel}
              tabIndex={0}
              style={{ cursor: "pointer" }}
              onClick={(ev) => {
                ev.stopPropagation();
                wybierz(i);
              }}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  wybierz(i);
                }
              }}
            >
              <line x1={X(e.t0) + 3} x2={X(e.t1) - 3} y1={yGuz} y2={yGuz} stroke={sel ? F.accent : F.line} strokeWidth={2} />
              <circle cx={cx} cy={yGuz} r={rGuz} fill={sel ? F.accent : F.ink} stroke={sel ? F.accent : F.muted} strokeWidth={1.8} />
              <text x={cx} y={yGuz} dy="0.36em" textAnchor="middle" fontSize={15} fontWeight={700} fill={sel ? F.ink : F.text} fontFamily={FONT}>
                {i + 1}
              </text>
            </g>
          );
        })
      : null;

  const rachSize = compact ? 13.5 : narrow ? 14 : 15;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      <SvgPart id="rachunek" anchor={[W - 24, yRach + 14]}>
        {rach.map((l, i) => (
          <text key={i} x={16} y={yRach + 16 + i * gapR} fontSize={rachSize} fontWeight={l.b ? 700 : 500} fill={l.c} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
            {l.t}
          </text>
        ))}
      </SvgPart>
      {osS && (
        <SvgPart id="wykres-s" anchor={[osS.x0 + 26, osS.y1 + 8]}>
          {osie(osS, "s", "m")}
        </SvgPart>
      )}
      {osV && (
        <SvgPart id="wykres-v" anchor={[osV.x0 + 26, osV.y1 + 8]}>
          {osie(osV, "v", "m/s")}
        </SvgPart>
      )}
      {trojkatS}
      {naV}
      <SvgPart id="odcinek">
        {linieS}
        {linieV}
        {guziki}
      </SvgPart>
      {punkty && osV && (
        <SvgPart id="znaczniki">
          {uchwyt("t1", t1, "t₁", F.muted)}
          {uchwyt("t2", t2, "t₂", F.violet)}
        </SvgPart>
      )}
    </SvgStage>
  );
}
