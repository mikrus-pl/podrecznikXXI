/**
 * Drabina potęg (SVG).
 *
 * Szczeble to kolejne potęgi jednej podstawy: krok w górę = razy podstawa, krok w dół = podzielić przez podstawę.
 * Schodząc spod a¹ = a, dostajemy a⁰ = 1, a potem ułamki: a⁻¹ = 1/a, a⁻² = 1/a²… Pół kroku to taka liczba,
 * która użyta dwa razy daje cały krok – czyli pierwiastek z podstawy.
 * Obok drabiny wartość jako klocki (stały rozmiar klocka, więc widać, jak liczba rośnie i maleje);
 * dla wartości mniejszych od 1 – jeden klocek w powiększeniu, pocięty na równe części.
 *
 * Elementy (id → YAML `parts`): szczebel, w-gore, w-dol, jedynka, klocki, polowka.
 * Stan: a (podstawa: 2, 3 albo 9), k (wykładnik, także połówki), kmin, kmax (zakres drabiny), polowki (pokaż półszczeble).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 520;
const ULAMKI: Record<number, string> = { 2: "½", 3: "⅓", 4: "¼", 8: "⅛", 9: "⅑" };

/** Wykładnik do podpisu: całkowity z minusem, połówki jako ½ albo z przecinkiem. */
const wyk = (k: number) => (Math.abs(k) === 0.5 ? (k < 0 ? "−½" : "½") : liczba(k));

/** Wartość potęgi do podpisu: ułamki 1/n, liczby niecałkowite z „≈”. */
function wartosc(v: number): string {
  if (v >= 1) return Number.isInteger(Math.round(v * 1e6) / 1e6) ? liczba(v, 0) : `≈ ${liczba(v, 2)}`;
  const inv = 1 / v;
  if (Math.abs(inv - Math.round(inv)) < 1e-6) return ULAMKI[Math.round(inv)] ?? `1/${Math.round(inv)}`;
  return `≈ ${liczba(v, 2)}`;
}

/** Potęga z wykładnikiem podniesionym (tspan zamiast znaków górnych – działa też dla połówek). */
function Potega({ a, k, x, y, fs, color, anchor = "start" }: { a: number; k: number; x: number; y: number; fs: number; color: string; anchor?: "start" | "end" | "middle" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={700} fill={color} fontFamily={FONT}>
      {a}
      <tspan dy={-0.42 * fs} fontSize={0.62 * fs}>
        {wyk(k)}
      </tspan>
    </text>
  );
}

export default function DrabinaPoteg() {
  const scene = useScene();
  const a = Number(useSceneValue("a", 2)) || 2;
  const kmin = Number(useSceneValue("kmin", -3));
  const kmax = Number(useSceneValue("kmax", 5));
  const kRaw = Number(useSceneValue("k", 3));
  const k = Math.min(kmax, Math.max(kmin, Math.round(kRaw * 2) / 2));
  const polowki = !!useSceneValue("polowki", false) || !Number.isInteger(k);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 470, 940);
  const narrow = W < 640;
  const sel = scene.active ?? scene.focus;

  const [kAnim] = useTween([k], 7, scene.motion > 0);
  const v = a ** k;

  /* ── drabina ── */
  const T = 46;
  const B = H - (narrow ? 86 : 64);
  const railL = narrow ? 42 : 56;
  const railR = railL + (narrow ? 58 : 84);
  const Yk = (kk: number) => B - ((kk - kmin) / (kmax - kmin)) * (B - T);
  const rungs: number[] = [];
  for (let i = Math.ceil(kmin); i <= kmax; i++) rungs.push(i);
  const fsR = narrow ? 21 : 21;
  const labelX = railR + 16;

  /* ── panel z klockami ── */
  const PX = narrow ? railR + 142 : railR + 210;
  const PR = W - 22;
  const PT = 40;
  const PB = H - 120;
  const pw = PR - PX;
  const ph = PB - PT;
  const maxBlocks = Math.ceil(a ** kmax);
  const cols = Math.max(1, Math.ceil(Math.sqrt((maxBlocks * pw) / ph)));
  const rows = Math.ceil(maxBlocks / cols);
  const cell = Math.min(pw / cols, ph / rows, 74);
  const gap = Math.max(2, cell * 0.12);
  const gridW = cols * cell;
  const gx = PX + (pw - gridW) / 2;
  const full = v >= 1 ? Math.floor(v + 1e-9) : 0;
  const part = v >= 1 ? v - full : 0;
  const shown = Math.ceil(v - 1e-9);
  const blocks = Array.from({ length: maxBlocks }, (_, i) => i);
  // dla v < 1: jeden klocek w powiększeniu
  const big = Math.min(pw * 0.72, ph * 0.78, 250);
  const bigX = PX + (pw - big) / 2;
  const bigY = PT + (ph - big) / 2;
  const strips = v < 1 && Number.isInteger(k) ? Math.round(1 / v) : 0;

  /* ── opis pod klockami ── */
  let opis = "";
  if (Number.isInteger(k)) {
    if (k >= 2) opis = `${Array(k).fill(a).join(" · ")} = ${liczba(v, 0)}`;
    else if (k === 1) opis = `jedna ${a === 2 ? "dwójka" : `liczba ${a}`}: ${a}`;
    else if (k === 0) opis = `${a} : ${a} = 1 – nic nie zostało pomnożone`;
    else opis = `1${` : ${a}`.repeat(-k)} = ${wartosc(v)}`;
  } else {
    const half = a ** 0.5;
    opis = `pół kroku: ×${liczba(half, 2)}, bo ${liczba(half, 2)} · ${liczba(half, 2)} ${Number.isInteger(half) ? "=" : "≈"} ${a}`;
  }

  const hk = Math.min(kmax - 0.5, Math.floor(k) + 0.5);
  const arrowUp = k + 1 <= kmax;
  const arrowDown = k - 1 >= kmin;
  const yA = Yk(kAnim!);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Drabina potęg liczby ${a}: ${a} do potęgi ${wyk(k)} = ${wartosc(v)}`}>
      <style>{`
        .dp-blk { transition: opacity .45s, transform .45s cubic-bezier(.3,.7,.2,1.2); transform-box: fill-box; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .dp-blk { transition: none; } }
      `}</style>

      {/* szczeble i poręcze */}
      <g pointerEvents="none">
        <line x1={railL} x2={railL} y1={T - 18} y2={B + 14} stroke={P.faint} strokeWidth={4} strokeLinecap="round" />
        <line x1={railR} x2={railR} y1={T - 18} y2={B + 14} stroke={P.faint} strokeWidth={4} strokeLinecap="round" />
        {polowki &&
          rungs.slice(0, -1).map((r) => (
            <line key={`h${r}`} x1={railL + 8} x2={railR - 8} y1={Yk(r + 0.5)} y2={Yk(r + 0.5)} stroke={P.faint} strokeWidth={2} strokeDasharray="4 5" />
          ))}
        {rungs.map((r) => {
          const on = Math.abs(r - k) < 1e-9;
          return (
            <g key={r}>
              <line x1={railL} x2={railR} y1={Yk(r)} y2={Yk(r)} stroke={on ? P.accent : r === 0 ? P.text : P.line} strokeOpacity={on ? 1 : r === 0 ? 0.7 : 0.45} strokeWidth={on ? 5 : 3} strokeLinecap="round" />
              <Potega a={a} k={r} x={labelX} y={Yk(r) + 7} fs={fsR} color={on ? P.accent : P.muted} />
              <text x={labelX + (narrow ? 46 : 54)} y={Yk(r) + 7} fontSize={fsR} fontWeight={on ? 700 : 500} fill={on ? P.accent : P.muted} fontFamily={FONT}>
                = {wartosc(a ** r)}
              </text>
            </g>
          );
        })}
      </g>

      {/* jedynka: szczebel zerowy */}
      <SvgPart id="jedynka" anchor={[railL - 2, Yk(0) - 22]}>
        <rect x={railL - 6} y={Yk(0) - 12} width={railR - railL + 12} height={24} fill="transparent" />
        {sel === "jedynka" && <rect x={railL - 8} y={Yk(0) - 16} width={railR - railL + 16} height={32} rx={10} fill="none" stroke={P.accent} strokeWidth={2.5} />}
      </SvgPart>

      {/* strzałki do sąsiednich szczebli */}
      <SvgPart id="w-gore" anchor={[railL - 4, (Yk(k) + Yk(k + 1)) / 2 - 18]}>
        {arrowUp && (
          <g opacity={sel && sel !== "w-gore" ? 0.3 : 1}>
            <path d={`M${railL - 10},${Yk(k) - 6} C${railL - 30},${Yk(k) - 16} ${railL - 30},${Yk(k + 1) + 16} ${railL - 12},${Yk(k + 1) + 6}`} fill="none" stroke={P.accent} strokeWidth={2.5} />
            <path d={`M${railL - 12},${Yk(k + 1) + 6} l-2,9 l-6,-6 Z`} fill={P.accent} />
            <text x={railL + (railR - railL) / 2} y={(Yk(k) + Yk(k + 1)) / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              ×{a}
            </text>
          </g>
        )}
      </SvgPart>
      <SvgPart id="w-dol" anchor={[railL - 4, (Yk(k) + Yk(k - 1)) / 2 + 22]}>
        {arrowDown && (
          <g opacity={sel && sel !== "w-dol" ? 0.3 : 1}>
            <path d={`M${railL - 10},${Yk(k) + 6} C${railL - 30},${Yk(k) + 16} ${railL - 30},${Yk(k - 1) - 16} ${railL - 12},${Yk(k - 1) - 6}`} fill="none" stroke={P.y} strokeWidth={2.5} />
            <path d={`M${railL - 12},${Yk(k - 1) - 6} l-2,-9 l-6,6 Z`} fill={P.y} />
            <text x={railL + (railR - railL) / 2} y={(Yk(k) + Yk(k - 1)) / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.y} fontFamily={FONT}>
              :{a}
            </text>
          </g>
        )}
      </SvgPart>

      {/* półszczebel: pierwiastek z podstawy */}
      <SvgPart id="polowka" anchor={[railR + 4, Yk(hk) - 16]}>
        {polowki && (
          <g opacity={sel && sel !== "polowka" ? 0.3 : 1}>
            <line x1={railL + 8} x2={railR - 8} y1={Yk(hk)} y2={Yk(hk)} stroke={P.x} strokeWidth={3} strokeDasharray="5 5" />
            <rect x={railL} y={Yk(hk) - 10} width={railR - railL} height={20} fill="transparent" />
          </g>
        )}
      </SvgPart>

      {/* tu jesteśmy */}
      <SvgPart id="szczebel" anchor={[railR + 2, yA - 26]}>
        <circle cx={(railL + railR) / 2} cy={yA} r={11} fill={P.accent} stroke="#0b0a17" strokeWidth={3} />
      </SvgPart>

      {/* klocki */}
      <SvgPart id="klocki" anchor={[PR - 10, PT + 4]}>
        <rect x={PX} y={PT} width={pw} height={ph} fill="transparent" />
        {v >= 1 ? (
          blocks.map((i) => {
            const c = i % cols;
            const r = Math.floor(i / cols);
            const x = gx + c * cell + gap / 2;
            const y = PB - (r + 1) * cell + gap / 2;
            const s = cell - gap;
            const isPart = i === full && part > 1e-6;
            const vis = i < shown;
            return (
              <g key={i} className="dp-blk" style={{ opacity: vis ? 1 : 0, transform: vis ? "scale(1)" : "scale(.5)" }}>
                <rect x={x} y={y} width={s} height={s} rx={Math.min(8, s * 0.18)} fill={isPart ? "transparent" : P.accent} fillOpacity={0.85} stroke={P.accent} strokeWidth={isPart ? 2 : 0} strokeDasharray={isPart ? "4 4" : undefined} />
                {isPart && <rect x={x} y={y} width={s * part} height={s} rx={Math.min(8, s * 0.18)} fill={P.accent} fillOpacity={0.85} />}
              </g>
            );
          })
        ) : (
          <g>
            <rect x={bigX} y={bigY} width={big} height={big} rx={16} fill="none" stroke={P.accent} strokeWidth={3} />
            {strips > 1 &&
              Array.from({ length: strips - 1 }, (_, i) => (
                <line key={i} x1={bigX + ((i + 1) * big) / strips} x2={bigX + ((i + 1) * big) / strips} y1={bigY} y2={bigY + big} stroke={P.accent} strokeOpacity={0.5} strokeWidth={2} />
              ))}
            <clipPath id="dp-big">
              <rect x={bigX} y={bigY} width={big} height={big} rx={16} />
            </clipPath>
            <rect x={bigX} y={bigY} width={big * v} height={big} fill={P.accent} fillOpacity={0.85} clipPath="url(#dp-big)" />
            <text x={bigX + big / 2} y={bigY - 14} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
              jeden klocek w powiększeniu
            </text>
          </g>
        )}
      </SvgPart>

      {/* opis */}
      <g pointerEvents="none">
        <text x={PX + pw / 2} y={H - 74} textAnchor="middle" fontSize={narrow ? 26 : 30} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {a}
          <tspan dy={-0.42 * (narrow ? 26 : 30)} fontSize={0.62 * (narrow ? 26 : 30)}>
            {wyk(k)}
          </tspan>
          <tspan dy={0.42 * (narrow ? 26 : 30)}>{wartosc(v).startsWith("≈") ? ` ${wartosc(v)}` : ` = ${wartosc(v)}`}</tspan>
        </text>
        <text x={narrow ? W / 2 : PX + pw / 2} y={narrow ? H - 18 : H - 40} textAnchor="middle" fontSize={narrow ? 19 : 17} fill={P.muted} fontFamily={FONT}>
          {opis}
        </text>
      </g>
    </SvgStage>
  );
}
