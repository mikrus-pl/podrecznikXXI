// zespół: msp
/**
 * Zbiór liczb spełniających warunek na osi liczbowej: x ≥ 1,5, x < −3/4 itd. (SVG, kl. VII).
 *
 * Oś od `min` do `max` z podziałką `podzialka`. Warunek: `znak` ("<" | "≤" | ">" | "≥") i liczba graniczna `granica`
 * (liczba albo napis „-3/4”, „1,5”). Rysunek powstaje etapami (`etap`):
 *   0 – sama oś i zaznaczona liczba graniczna,
 *   1 – kółko: pełne (≤, ≥ – liczba graniczna należy do zbioru) albo puste (<, > – nie należy),
 *   2 – zamalowana półprosta w stronę liczb, które spełniają warunek (strzałka – bez końca).
 * Punkt próbny `x` (przeciąganie po osi albo suwak) – pod osią podstawienie, np. „2 ≥ 1,5 – prawda, należy”.
 * `lupa` – powiększenie ×10 okolicy liczby granicznej (podziałka co 0,01): widać, że liczby tuż obok granicy
 *   też należą do zbioru, a sama granica – zależnie od znaku.
 * Liczbę graniczną zapisaną jako ułamek (`granica: "-3/4"`) scena pokazuje piętrowo; gdy suwak zmieni ją na inną,
 * wraca do zapisu dziesiętnego.
 *
 * Elementy (id → YAML `parts`): "os", "granica", "kolko", "polprosta", "punkt", "lupa" (gdy włączona), "warunek".
 * Stan (`params` / `state` / `controls`): znak, granica, etap (0–2, domyślnie 2), x, punkt (bool, domyślnie true),
 *   lupa (bool), min, max (zakres osi, domyślnie −3 i 4), podzialka (0,1 | 0,25 | 0,5 | 1; domyślnie 0,5).
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";

const H = 400;
const TLO = "#0b0a17";
const ZNAKI = ["<", "≤", ">", "≥"] as const;
type Znak = (typeof ZNAKI)[number];

/** Liczba z napisu: „1,5”, „−3/4”, „-0.75”. */
function zNapisu(v: unknown): { v: number; frac: { n: number; d: number; minus: boolean } | null } {
  if (typeof v === "number") return { v, frac: null };
  const s = String(v ?? "").trim().replace("−", "-").replace(",", ".");
  const m = s.match(/^(-?)\s*(\d+)\s*\/\s*(\d+)$/);
  if (m) {
    const n = Number(m[2]);
    const d = Number(m[3]) || 1;
    const minus = m[1] === "-";
    return { v: (minus ? -1 : 1) * (n / d), frac: { n, d, minus } };
  }
  const x = Number(s);
  return { v: Number.isFinite(x) ? x : 1.5, frac: null };
}

const normZnak = (z: string): Znak => {
  const s = z.replace("<=", "≤").replace(">=", "≥");
  return (ZNAKI as readonly string[]).includes(s) ? (s as Znak) : "≥";
};

/** Liczba albo ułamek piętrowy wyśrodkowany w (x, y) – y to linia bazowa zwykłego tekstu. */
function Liczba({ x, y, fs, fill, v, frac, weight = 700 }: { x: number; y: number; fs: number; fill: string; v: number; frac: { n: number; d: number; minus: boolean } | null; weight?: number }) {
  if (!frac)
    return (
      <text x={x} y={y} textAnchor="middle" fontSize={fs} fontWeight={weight} fill={fill}>
        {liczba(v)}
      </text>
    );
  const f = fs * 0.78;
  const w = Math.max(String(frac.n).length, String(frac.d).length) * f * 0.62 + 6;
  const xm = frac.minus ? x + fs * 0.3 : x;
  return (
    <g>
      {frac.minus && (
        <text x={xm - w / 2 - 4} y={y} textAnchor="end" fontSize={fs} fontWeight={weight} fill={fill}>
          −
        </text>
      )}
      <text x={xm} y={y - f * 0.62} textAnchor="middle" fontSize={f} fontWeight={weight} fill={fill}>
        {frac.n}
      </text>
      <line x1={xm - w / 2} x2={xm + w / 2} y1={y - f * 0.38} y2={y - f * 0.38} stroke={fill} strokeWidth={1.8} />
      <text x={xm} y={y + f * 0.58} textAnchor="middle" fontSize={f} fontWeight={weight} fill={fill}>
        {frac.d}
      </text>
    </g>
  );
}

export default function ZbiorNaOsi() {
  const scene = useScene();
  const znak = normZnak(String(useSceneValue("znak", "≥")));
  const granicaIn = useSceneValue<unknown>("granica", 1.5);
  const etapRaw = Number(useSceneValue("etap", 2));
  const xRaw = Number(useSceneValue("x", 2));
  const punktOn = useSceneValue<boolean>("punkt", true) !== false;
  const lupa = !!useSceneValue("lupa", false);
  const minRaw = Number(useSceneValue("min", -3));
  const maxRaw = Number(useSceneValue("max", 4));
  const podzRaw = Number(useSceneValue("podzialka", 0.5));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 580;
  const fs = narrow ? 18 : 16;
  const anim = scene.motion !== 0;
  const dragging = useRef(false);

  const { v: g, frac } = zNapisu(granicaIn);
  const MIN = Number.isFinite(minRaw) ? Math.floor(minRaw) : -3;
  const MAX = Number.isFinite(maxRaw) && maxRaw > MIN ? Math.ceil(maxRaw) : MIN + 7;
  const podz = [0.1, 0.25, 0.5, 1].includes(podzRaw) ? podzRaw : 0.5;
  const etap = Math.round(Math.min(2, Math.max(0, Number.isFinite(etapRaw) ? etapRaw : 2)));
  const x = Math.min(MAX, Math.max(MIN, Number.isFinite(xRaw) ? xRaw : 2));

  const wPrawo = znak === ">" || znak === "≥";
  const domkniety = znak === "≥" || znak === "≤";
  const spelnia = (v: number) => {
    const e = 1e-9;
    if (znak === ">") return v > g + e;
    if (znak === "≥") return v >= g - e;
    if (znak === "<") return v < g - e;
    return v <= g + e;
  };
  const relacja = (v: number) => (Math.abs(v - g) < 1e-9 ? "=" : v > g ? ">" : "<");

  /* ── oś ── */
  const L = narrow ? 34 : 50;
  const R = W - L;
  const Y0 = 262;
  const X = (v: number) => L + ((v - MIN) / (MAX - MIN)) * (R - L);
  const xg = X(g);
  const pxNaJedn = (R - L) / (MAX - MIN);
  // podpisy co tyle, żeby między nimi było co najmniej ok. 44 jednostek rysunku
  const etykietaCo = [podz, 0.5, 1, 2, 5].find((c) => c >= podz && c * pxNaJedn >= 44) ?? 5;
  const kreski: number[] = [];
  for (let k = Math.ceil(MIN / podz - 1e-9); k * podz <= MAX + 1e-9; k++) kreski.push(Math.round(k * podz * 1000) / 1000);

  const setX = (cx: number, cy: number) => {
    const p = svgPoint(svgRef.current, cx, cy);
    if (!p) return;
    const raw = MIN + ((p.x - L) / (R - L)) * (MAX - MIN);
    const v = Math.min(MAX, Math.max(MIN, Math.round(raw * 20) / 20));
    // magnes na liczbę graniczną
    const snap = Math.abs(raw - g) < 0.06 ? g : v;
    if (Math.abs(snap - x) > 1e-9) scene.setValue("x", snap);
  };
  const drag = {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      if (!punktOn) return;
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setX(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => dragging.current && setX(e.clientX, e.clientY),
    onPointerUp: () => (dragging.current = false),
    onPointerCancel: () => (dragging.current = false),
  };

  /* ── nagłówek: warunek ── */
  const fsBig = narrow ? 32 : 34;
  const znakW = fsBig * 0.62;
  const gW = frac ? Math.max(String(frac.n).length, String(frac.d).length) * fsBig * 0.78 * 0.62 + (frac.minus ? fsBig * 0.9 : 0) + 6 : liczba(g).length * fsBig * 0.6;
  const calW = fsBig * 0.6 + 12 + znakW + 12 + gW;
  const hx = W / 2 - calW / 2;
  const gOpis = frac ? `${frac.minus ? "−" : ""}${frac.n}/${frac.d}` : liczba(g);
  const opis =
    etap === 0
      ? "zaznacz na osi liczbę graniczną"
      : etap === 1
        ? domkniety
          ? `kółko pełne – liczba ${gOpis} należy do zbioru`
          : `kółko puste – liczba ${gOpis} nie należy do zbioru`
        : wPrawo
          ? `${domkniety ? `${gOpis} i liczby większe` : `liczby większe od ${gOpis}`} – w prawo bez końca`
          : `${domkniety ? `${gOpis} i liczby mniejsze` : `liczby mniejsze od ${gOpis}`} – w lewo bez końca`;
  const fsOpis = Math.min(fs - 1, (W - 24) / (opis.length * 0.5));

  /* ── półprosta ── */
  const koniec = wPrawo ? R + 22 : L - 22;
  const yR = Y0;

  /* ── lupa ×10 wokół granicy ── */
  const LW = Math.min(W - 2 * L, 520);
  const lx0 = W / 2 - LW / 2;
  const ly = 148;
  const LX = (v: number) => lx0 + ((v - (g - 0.1)) / 0.2) * LW;
  const lupaKreski = Array.from({ length: 21 }, (_, i) => Math.round((g - 0.1 + i * 0.01) * 1000) / 1000);
  const sasiad = wPrawo ? g + 0.01 : g - 0.01;
  const lupaTekst = domkniety
    ? `${liczba(g)} należy, a ${liczba(wPrawo ? g - 0.01 : g + 0.01)} już nie`
    : `${liczba(g)} nie należy, a ${liczba(sasiad)} już tak`;

  /* ── punkt próbny ── */
  const tak = spelnia(x);
  const rel = relacja(x);
  const gTxt = frac ? `${frac.minus ? "−" : ""}${frac.n}/${frac.d}` : liczba(g);
  const fade = (on: boolean) => ({ opacity: on ? 1 : 0, transition: anim ? "opacity .45s" : "none" });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Zbiór liczb x ${znak} ${liczba(g)} na osi liczbowej`} style={{ touchAction: "none" }} fontFamily={FONT}>
      {/* warunek */}
      {/* warunek: pole do klikania jest elementem sceny, a napisy stoją poza nim – nie przygasają przy innym fokusie */}
      <SvgPart id="warunek" anchor={[hx - 26, 44]}>
        <rect x={hx - 8} y={14} width={calW + 16} height={58} rx={10} fill="transparent" />
      </SvgPart>
      <g>
        <g pointerEvents="none">
          <text x={hx} y={56} fontSize={fsBig} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} fontStyle="italic">
            x
          </text>
          <text x={hx + fsBig * 0.6 + 12 + znakW / 2} y={56} textAnchor="middle" fontSize={fsBig} fontWeight={700} fill={P.accent} fontFamily={FONT_DISPLAY}>
            {znak}
          </text>
          <Liczba x={hx + fsBig * 0.6 + 24 + znakW + gW / 2} y={56} fs={fsBig} fill={P.text} v={g} frac={frac} />
          <text x={W / 2} y={frac ? 100 : 92} textAnchor="middle" fontSize={fsOpis} fill={P.muted}>
            {opis}
          </text>
        </g>
      </g>

      {/* przeciąganie punktu po osi */}
      <rect x={L - 10} y={Y0 - 44} width={R - L + 20} height={88} fill="transparent" style={{ cursor: punktOn ? "ew-resize" : "default" }} {...drag} />

      <SvgPart id="os" anchor={[L + 4, Y0 + 52]}>
        <g pointerEvents="none">
          <line x1={L - 18} x2={R + 18} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
          <path d={`M${R + 26},${Y0} l-14,-7 v14 Z`} fill={P.line} />
          {kreski.map((v) => {
            const calk = Math.abs(v - Math.round(v)) < 1e-9;
            const etyk = Math.abs(v / etykietaCo - Math.round(v / etykietaCo)) < 1e-9;
            return (
              <g key={v}>
                <line x1={X(v)} x2={X(v)} y1={Y0 - (v === 0 ? 11 : calk ? 8 : 5)} y2={Y0 + (v === 0 ? 11 : calk ? 8 : 5)} stroke={P.line} strokeWidth={v === 0 ? 2.5 : calk ? 1.8 : 1.2} />
                {etyk && (
                  <text x={X(v)} y={Y0 + 32} textAnchor="middle" fontSize={calk ? fs - 2 : fs - 4} fill={v === 0 ? P.text : P.muted} fontWeight={v === 0 ? 700 : 400}>
                    {liczba(v)}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </SvgPart>

      {/* półprosta */}
      <SvgPart id="polprosta" anchor={[(xg + (wPrawo ? R : L)) / 2, Y0 - 30]}>
        <g style={fade(etap >= 2)} pointerEvents="none">
          <line x1={xg} x2={wPrawo ? R + 10 : L - 10} y1={yR} y2={yR} stroke={P.accent} strokeWidth={9} opacity={0.85} />
          <path d={wPrawo ? `M${koniec + 6},${yR} l-18,-11 v22 Z` : `M${koniec - 6},${yR} l18,-11 v22 Z`} fill={P.accent} />
        </g>
      </SvgPart>

      {/* liczba graniczna */}
      <SvgPart id="granica" anchor={[xg + (wPrawo ? -30 : 30), Y0 - 52]}>
        <g pointerEvents="none">
          <line x1={xg} x2={xg} y1={Y0 - 34} y2={Y0 - 14} stroke={P.accent} strokeWidth={2} />
          <Liczba x={xg} y={Y0 - 44} fs={fs + 1} fill={P.accent} v={g} frac={frac} />
        </g>
      </SvgPart>

      {/* kółko */}
      <SvgPart id="kolko" anchor={[xg + (wPrawo ? -26 : 26), Y0 + 30]}>
        <g style={fade(etap >= 1)} pointerEvents="none">
          <circle cx={xg} cy={Y0} r={11} fill={domkniety ? P.accent : TLO} stroke={P.accent} strokeWidth={3.5} />
        </g>
        {etap === 0 && <circle cx={xg} cy={Y0} r={5} fill={P.accent} pointerEvents="none" />}
      </SvgPart>

      {/* lupa */}
      {lupa && (
        <SvgPart id="lupa" anchor={[lx0 + 14, ly - 26]}>
          <g pointerEvents="none">
            <path d={`M${X(g - 0.1)},${Y0 - 12} L${lx0},${ly + 18} M${X(g + 0.1)},${Y0 - 12} L${lx0 + LW},${ly + 18}`} stroke={P.faint} strokeWidth={1.2} fill="none" />
            <rect x={lx0 - 8} y={ly - 22} width={LW + 16} height={60} rx={10} fill="rgba(10,9,26,0.92)" stroke={P.faint} />
            <line x1={lx0} x2={lx0 + LW} y1={ly} y2={ly} stroke={P.line} strokeWidth={2} />
            {lupaKreski.map((v, i) => (
              <g key={i}>
                <line x1={LX(v)} x2={LX(v)} y1={ly - (i % 5 === 0 ? 7 : 4)} y2={ly + (i % 5 === 0 ? 7 : 4)} stroke={P.line} strokeWidth={i % 5 === 0 ? 1.6 : 1} />
                {i % 10 === 0 && (
                  <text x={LX(v)} y={ly + 26} textAnchor="middle" fontSize={fs - 4} fill={i === 10 ? P.accent : P.muted} fontWeight={i === 10 ? 700 : 400}>
                    {liczba(v)}
                  </text>
                )}
              </g>
            ))}
            <line x1={LX(g)} x2={wPrawo ? lx0 + LW : lx0} y1={ly} y2={ly} stroke={P.accent} strokeWidth={7} opacity={etap >= 2 ? 0.85 : 0} />
            <circle cx={LX(g)} cy={ly} r={8} fill={domkniety ? P.accent : TLO} stroke={P.accent} strokeWidth={3} opacity={etap >= 1 ? 1 : 0} />
            <circle cx={LX(sasiad)} cy={ly} r={4} fill={P.x} />
            <text x={W / 2} y={ly - 30} textAnchor="middle" fontSize={Math.min(fs - 1, (W - 24) / (lupaTekst.length * 0.5 + 6))} fill={P.muted}>
              {`lupa ×10 · ${lupaTekst}`}
            </text>
          </g>
        </SvgPart>
      )}

      {/* punkt próbny */}
      {punktOn && (
        <SvgPart id="punkt" anchor={[X(x) + 30, Y0 + 54]}>
          {/* punkt próbny to wskaźnik pod osią – nie myli się z kółkiem na granicy */}
          <path d={`M${X(x)},${Y0 + 5} l-10,17 h20 Z`} fill={tak ? P.accent : P.warn} stroke={TLO} strokeWidth={2} pointerEvents="none" />
          <circle cx={X(x)} cy={Y0 + 16} r={24} fill="transparent" style={{ cursor: "grab" }} {...drag} />
          <text x={X(x)} y={Y0 + 58} textAnchor="middle" fontSize={fs - 1} fontWeight={700} fill={P.text} pointerEvents="none">
            {`x = ${liczba(x)}`}
          </text>
        </SvgPart>
      )}
      {/* podstawienie liczby próbnej – poza elementem sceny, żeby nie przygasało */}
      {punktOn && (
        <g>
          <text x={W / 2} y={H - 44} textAnchor="middle" fontSize={20} fontWeight={700} fill={tak ? P.accent : P.warn} pointerEvents="none">
            {`${liczba(x)} ${znak} ${gTxt} – ${tak ? "prawda" : "fałsz"}`}
          </text>
          <text x={W / 2} y={H - 16} textAnchor="middle" fontSize={fs - 2} fill={P.muted} pointerEvents="none">
            {tak
              ? `liczba ${liczba(x)} należy do zbioru`
              : rel === "="
                ? `nie należy – przy znaku ${znak} równość się nie liczy`
                : `nie należy do zbioru, bo ${liczba(x)} ${rel} ${gTxt}`}
          </text>
        </g>
      )}
    </SvgStage>
  );
}
