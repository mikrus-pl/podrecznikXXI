/**
 * Praca siły zmiennej jako pole pod wykresem F(x) (SVG, bez three.js). zespół: F1b
 *
 * Nad wykresem rysujemy ciało, na które działa siła – w tej samej skali osi x co wykres, więc położenie ciała
 * leży dokładnie nad bieżącym x. Przycisk („rozciągnij” / „przesuń”, pauza / dalej) przesuwa ciało od początku do
 * końca drogi, a pole pod wykresem zapełnia się razem z ruchem. Wszystkie liczby liczone z modelu.
 *
 * Wykresy (`wykres`):
 *   "stala"    – stała siła F na drodze s: prostokąt, W = F·s,
 *   "trapez"   – siła rośnie liniowo od 0 do F (0–4 m), jest stała (4–9 m) i maleje do 0 (9–12 m); pole dzielimy
 *                na trójkąt, prostokąt i trójkąt (60 J + 150 J + 45 J przy F = 30 N),
 *   "sprezyna" – ręka powoli rozciąga sprężynę o współczynniku k od wydłużenia x₁ do x₂ (w cm): F = k·x,
 *                pole trapezu W = ½·k·(x₂² − x₁²); od zera – trójkąt ½·k·x².
 * Paski (`paski` = n > 0): pole przybliżone n wąskimi prostokątami o wysokości siły na lewym brzegu paska;
 *   suma pasków zbliża się do pola, gdy paski są coraz węższe.
 * `rozklad` (sprężyna): trapez = prostokąt F₁·(x₂ − x₁) + trójkąt; `blad`: sam trójkąt ½k(x₂ − x₁)² – tyle daje
 *   błędny wzór, który pomija prostokąt pod spodem.
 *
 * Elementy (id → YAML `parts`): "cialo", "sila", "wykres", "pole", "paski", "rachunek".
 *
 * Stan (`params` / `state` / `controls`):
 *   wykres ("sprezyna"), F (30) N, s (12) m – dla "stala" i "trapez",
 *   k (500) N/m, x1 (0) cm, x2 (6) cm – dla "sprezyna" (x do 10 cm),
 *   paski (0), rozklad (false), blad (false).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp } from "./svg-wspolne";
import { useStage } from "./wozek-sily-wspolne";
import { Napisy, Wektor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const KOL = { f: F.light, pole: F.accent, pasek: F.cold, prost: F.violet } as const;

const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};
/** liczba po polsku bez zbędnych zer */
const lb = (x: number, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toLocaleString("pl-PL", { maximumFractionDigits: d });

/** „ładny” zakres osi i krok podziałki */
function os(max: number): { max: number; krok: number } {
  const p = 10 ** Math.floor(Math.log10(Math.max(max, 1e-9)));
  for (const k of [1, 2, 2.5, 5, 10]) {
    if (k * p * 5 >= max * 0.999) return { max: Math.ceil(max / (k * p) - 1e-9) * k * p, krok: k * p };
  }
  return { max, krok: max / 5 };
}

export default function PracaSilyZmiennej() {
  const scene = useScene();
  // viewBox w pikselach płótna (na telefonie najwyżej ok. 1,17 raza większy – napisy zostają czytelne)
  const { ref: svgRef, W, H } = useStage(340, 340, 860);
  const kompakt = H < 420;
  const motion = scene.motion > 0;

  const wykresIn = String(useSceneValue("wykres", "sprezyna"));
  const rodzaj: "stala" | "trapez" | "sprezyna" = wykresIn === "stala" || wykresIn === "trapez" ? wykresIn : "sprezyna";
  const F0 = clamp(num(useSceneValue("F", 30), 30), 1, 1000);
  const sDl = clamp(num(useSceneValue("s", 12), 12), 1, 100);
  const k = clamp(num(useSceneValue("k", 500), 500), 10, 5000);
  const x1In = clamp(num(useSceneValue("x1", 0), 0), 0, 10);
  const x2In = clamp(num(useSceneValue("x2", 6), 6), 0, 10);
  const paski = Math.round(clamp(num(useSceneValue("paski", 0), 0), 0, 60));
  const rozklad = !!useSceneValue("rozklad", false);
  const blad = !!useSceneValue("blad", false);

  const sprezyna = rodzaj === "sprezyna";
  // dziedzina: sprężyna – cm (praca w J liczona w metrach), pozostałe – m
  const xa = sprezyna ? Math.min(x1In, x2In) : 0;
  const xb = sprezyna ? Math.max(x1In, x2In) : rodzaj === "trapez" ? 12 : sDl;
  const xMax = sprezyna ? 10 : Math.max(12, sDl);
  const sila = (x: number): number => {
    if (sprezyna) return (k * x) / 100;
    if (rodzaj === "stala") return x <= sDl ? F0 : 0;
    if (x <= 4) return (F0 * x) / 4;
    if (x <= 9) return F0;
    return x <= 12 ? (F0 * (12 - x)) / 3 : 0;
  };
  const jm = sprezyna ? 0.01 : 1; // metry na jednostkę osi x
  /** pole pod wykresem od xa do x (J) – dokładnie */
  const pole = (x: number): number => {
    if (sprezyna) return 0.5 * k * ((x * jm) ** 2 - (xa * jm) ** 2);
    if (rodzaj === "stala") return F0 * Math.min(x, sDl);
    const c = clamp(x, 0, 12);
    let w = (F0 / 8) * Math.min(c, 4) ** 2;
    if (c > 4) w += F0 * (Math.min(c, 9) - 4);
    if (c > 9) w += F0 * 1.5 - (F0 / 6) * (12 - c) ** 2;
    return w;
  };

  // ── przebieg ──
  const dur = 2.4;
  const run = useRun(`${rodzaj}|${F0}|${sDl}|${k}|${xa}|${xb}|${scene.step}`, dur, motion);
  const btn = runLabel(run, dur, sprezyna ? "rozciągnij" : "przesuń");
  const pr = run.t / dur;
  const xc = xa + (xb - xa) * pr;
  const koniec = pr >= 1 - 1e-9;

  // ── wykres ──
  const fs = 15;
  const gap = kompakt ? 19 : 21;
  /** na małym płótnie dwa wiersze rachunku, na dużym – do czterech */
  const yTxtKon = 24 + (kompakt ? 1 : 3) * gap;
  const yO = yTxtKon + 40; // oś ciała nad wykresem
  const gx0 = 64;
  const gx1 = W - 22;
  const gyT = yO + 64;
  const gyB = H - 84;
  const Fmax = Math.max(sprezyna ? (k * xMax) / 100 : F0, 1);
  const osY = os(Fmax * 1.08);
  const px = (x: number) => gx0 + ((gx1 - gx0) * x) / xMax;
  const py = (f: number) => gyB - ((gyB - gyT) * f) / osY.max;
  const pathF = (od: number, doX: number, n = 80) => {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const x = od + ((doX - od) * i) / n;
      d += `${i ? "L" : "M"}${px(x).toFixed(1)},${py(sila(x)).toFixed(1)}`;
    }
    return d;
  };
  const obszar = (od: number, doX: number) => (doX - od < 1e-9 ? "" : `${pathF(od, doX)} L${px(doX).toFixed(1)},${gyB} L${px(od).toFixed(1)},${gyB} Z`);
  const krokX = sprezyna ? 1 : 1;
  const tickiX: number[] = [];
  for (let x = 0; x <= xMax + 1e-9; x += krokX) tickiX.push(x);
  const tickiY: number[] = [];
  for (let f = 0; f <= osY.max + 1e-9; f += osY.krok) tickiY.push(f);
  const coX = W < 470 ? 2 : 1;

  // paski (lewy brzeg)
  const paskiEl: { x: number; w: number; f: number }[] = [];
  let sumaPaskow = 0;
  if (paski > 0 && xb > xa) {
    const dx = (xb - xa) / paski;
    for (let i = 0; i < paski; i++) {
      const xl = xa + i * dx;
      const f = sila(xl);
      sumaPaskow += f * dx * jm;
      if (xl < xc - 1e-9) paskiEl.push({ x: xl, w: Math.min(dx, xc - xl), f });
    }
  }

  // ── ciało nad wykresem ──
  const fNow = sila(xc);
  const kFpx = (kompakt ? 50 : 70) / Fmax;
  let cialo;
  if (sprezyna) {
    const sciana = 18;
    const koniecX = px(xc);
    const zwoje = 12;
    let d = `M${sciana},${yO}`;
    const dl = koniecX - 10 - sciana;
    for (let i = 0; i <= zwoje; i++) {
      const xx = sciana + 8 + ((dl - 8) * i) / zwoje;
      const yy = i === 0 || i === zwoje ? yO : yO + (i % 2 ? -11 : 11);
      d += ` L${xx.toFixed(1)},${yy}`;
    }
    d += ` L${koniecX.toFixed(1)},${yO}`;
    cialo = (
      <g>
        <rect x={sciana - 10} y={yO - 30} width={10} height={60} fill="rgba(255,255,255,0.12)" stroke={F.metal} strokeWidth={1.4} />
        <path d={d} fill="none" stroke={F.metal} strokeWidth={2.4} strokeLinejoin="round" />
        <rect x={koniecX - 3} y={yO - 16} width={8} height={32} rx={2} fill="#2b2943" stroke={F.metal} strokeWidth={1.8} />
        <line x1={px(0)} y1={yO + 22} x2={px(0)} y2={yO + 34} stroke={F.dim} strokeWidth={1.4} strokeDasharray="3 3" />
      </g>
    );
  } else {
    const bx = px(xc);
    cialo = (
      <g>
        <line x1={px(0) - 30} y1={yO + 20} x2={gx1} y2={yO + 20} stroke={F.dim} strokeWidth={1.6} />
        <rect x={bx - 36} y={yO - 18} width={36} height={38} rx={4} fill="#2b2943" stroke={F.metal} strokeWidth={2} />
      </g>
    );
  }
  const silaFrom: Pt = { x: px(xc) + (sprezyna ? 5 : 0), y: yO };

  // ── napisy ──
  const jW = (w: number) => `${lb(w, w < 10 ? 2 : 0)} J`;
  const linie: Napis[] = [];
  const wCale = pole(xb);
  if (sprezyna) {
    const F1 = sila(xa);
    const F2 = sila(xb);
    linie.push({ t: `k = ${lb(k, 0)} N/m: F_1 = k·x_1 = ${lb(F1, 1)} N, F_2 = k·x_2 = ${lb(F2, 1)} N`, c: F.muted });
    linie.push(
      xa < 1e-9
        ? { t: `W = ½·k·x_2² = ${jW(wCale)} (pole trójkąta)`, c: KOL.pole, b: true }
        : { t: `W = (F_1 + F_2)/2 · (x_2 − x_1) = ${jW(wCale)}`, c: KOL.pole, b: true },
    );
    if (blad && xa > 0) linie.push({ t: `błędnie ½k(x_2 − x_1)² = ${jW(0.5 * k * ((xb - xa) * jm) ** 2)} – sam trójkąt`, c: F.plus, b: true });
    else if (rozklad && xa > 0) linie.push({ t: `prostokąt ${jW(F1 * (xb - xa) * jm)} + trójkąt ${jW(0.5 * (F2 - F1) * (xb - xa) * jm)}`, c: F.text });
  } else if (rodzaj === "stala") {
    linie.push({ t: `F = ${lb(F0, 1)} N na drodze s = ${lb(sDl, 1)} m`, c: F.muted });
    linie.push({ t: `W = F·s = ${jW(wCale)} (pole prostokąta)`, c: KOL.pole, b: true });
  } else {
    linie.push({ t: `siła rośnie, jest stała i maleje (F_{max} = ${lb(F0, 1)} N)`, c: F.muted });
    linie.push({ t: `W = ${jW(pole(4))} + ${jW(pole(9) - pole(4))} + ${jW(pole(12) - pole(9))} = ${jW(wCale)}`, c: KOL.pole, b: true });
  }
  if (paski > 0) linie.push({ t: `${paski} pasków: suma ≈ ${jW(sumaPaskow)} (pole: ${jW(wCale)})`, c: KOL.pasek, b: true });
  if (!koniec) linie.push({ t: `x = ${lb(xc, 1)} ${sprezyna ? "cm" : "m"}, F = ${lb(fNow, 1)} N, praca dotąd ${jW(pole(xc))}`, c: F.muted });

  // rozkład trapezu sprężyny: prostokąt pod spodem i trójkąt na górze
  const F1 = sila(xa);
  const xcl = Math.max(xa, xc);
  const prostokat = sprezyna && (rozklad || blad) && xa > 0 && xcl > xa;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      <SvgPart id="rachunek">
        <Napisy x={16} y={24} lines={kompakt ? linie.slice(1, 3) : linie.slice(0, 4)} size={fs} gap={gap} />
      </SvgPart>
      <SvgPart id="cialo" anchor={[px(xc) + 26, yO - 34]}>
        {cialo}
      </SvgPart>
      <SvgPart id="sila" anchor={[silaFrom.x + fNow * kFpx + 18, yO + 22]}>
        <Wektor from={silaFrom} to={{ x: silaFrom.x + fNow * kFpx, y: yO }} color={KOL.f} label={`F = ${lb(fNow, 1)} N`} size={14} dy={-20} />
      </SvgPart>
      <SvgPart id="wykres" anchor={[gx1 - 12, gyT + 4]}>
        <rect x={10} y={gyT - 26} width={W - 20} height={gyB - gyT + 58} rx={10} fill={F.panel} />
        {tickiY.map((f) => (
          <g key={`y${f}`}>
            <line x1={gx0} x2={gx1} y1={py(f)} y2={py(f)} stroke={F.line} />
            <text x={gx0 - 6} y={py(f) + 4} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
              {lb(f, 1)}
            </text>
          </g>
        ))}
        {tickiX.map((x, i) => (
          <g key={`x${x}`}>
            <line x1={px(x)} x2={px(x)} y1={gyB} y2={gyB + 4} stroke={F.muted} />
            {i % coX === 0 && (
              <text x={px(x)} y={gyB + 17} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
                {lb(x, 1)}
              </text>
            )}
          </g>
        ))}
        <line x1={gx0} y1={gyB} x2={gx1 + 4} y2={gyB} stroke={F.muted} strokeWidth={1.4} />
        <line x1={gx0} y1={gyB} x2={gx0} y2={gyT - 10} stroke={F.muted} strokeWidth={1.4} />
        <text x={gx0 - 6} y={gyT - 12} textAnchor="end" fontSize={13.5} fontWeight={600} fill={F.text} fontFamily={FONT}>
          F, N
        </text>
        <text x={gx1} y={gyB + 32} textAnchor="end" fontSize={13.5} fontWeight={600} fill={F.text} fontFamily={FONT}>
          {sprezyna ? "x, cm" : "x, m"}
        </text>
      </SvgPart>
      <SvgPart id="pole" anchor={[px((xa + xb) / 2), py(sila((xa + xb) / 2) * 0.5)]}>
        {prostokat ? (
          <>
            <rect x={px(xa)} y={py(F1)} width={px(xcl) - px(xa)} height={gyB - py(F1)} fill={KOL.prost} fillOpacity={blad ? 0.12 : 0.32} stroke={KOL.prost} strokeWidth={1.4} strokeDasharray={blad ? "5 4" : undefined} />
            <path
              d={`M${px(xa)},${py(F1)} L${px(xcl)},${py(sila(xcl))} L${px(xcl)},${py(F1)} Z`}
              fill={blad ? F.plus : KOL.pole}
              fillOpacity={0.36}
              stroke={blad ? F.plus : KOL.pole}
              strokeWidth={1.6}
            />
          </>
        ) : (
          <path d={obszar(xa, Math.max(xa, xc))} fill={KOL.pole} fillOpacity={paski > 0 ? 0.14 : 0.3} stroke="none" />
        )}
        {rodzaj === "trapez" && koniec && paski === 0 && (
          <g fontFamily={FONT} fontSize={14} fontWeight={700} fill={F.text} textAnchor="middle">
            <line x1={px(4)} y1={py(F0)} x2={px(4)} y2={gyB} stroke={F.text} strokeOpacity={0.4} strokeDasharray="4 4" />
            <line x1={px(9)} y1={py(F0)} x2={px(9)} y2={gyB} stroke={F.text} strokeOpacity={0.4} strokeDasharray="4 4" />
            <text x={px(2.9)} y={py(F0 * 0.28)}>{jW(pole(4))}</text>
            <text x={px(6.5)} y={py(F0 * 0.45)}>{jW(pole(9) - pole(4))}</text>
            <text x={px(10)} y={py(F0 * 0.22)}>{jW(pole(12) - pole(9))}</text>
          </g>
        )}
      </SvgPart>
      {paski > 0 && (
        <SvgPart id="paski" anchor={[px(xa) + 14, py(sila(xa + (xb - xa) * 0.3)) - 16]}>
          {paskiEl.map((p, i) => (
            <rect key={i} x={px(p.x)} y={py(p.f)} width={Math.max(0, px(p.x + p.w) - px(p.x))} height={gyB - py(p.f)} fill={KOL.pasek} fillOpacity={0.22} stroke={KOL.pasek} strokeWidth={paski > 24 ? 0.6 : 1.1} />
          ))}
        </SvgPart>
      )}
      <path d={pathF(0, xMax, 160)} fill="none" stroke={KOL.f} strokeWidth={2.6} />
      <line x1={px(xc)} y1={yO + 24} x2={px(xc)} y2={gyB} stroke={F.text} strokeOpacity={0.35} strokeDasharray="3 4" />
      <circle cx={px(xc)} cy={py(fNow)} r={5} fill={KOL.f} stroke={F.ink} strokeWidth={1.5} />
      <Btn x={16} y={H - 46} w={sprezyna ? 154 : 128} label={btn.label} icon={btn.icon} on={run.toggle} />
    </SvgStage>
  );
}
