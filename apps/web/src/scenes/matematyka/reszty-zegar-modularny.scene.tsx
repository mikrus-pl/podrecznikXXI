/**
 * Zegar reszt (SVG) – dzielenie z resztą liczb całkowitych, działania na resztach, kongruencje i klasy reszt.
 * Zespół R2a, lekcja LO 2 (rozszerzony) „dzielenie-z-reszta-i-kongruencje-intuicja”.
 *
 * Oś liczbowa nawinięta na zegar o d godzinach (0, 1, …, d − 1): liczba a jedzie po osi, a wskazówka obraca się razem
 * z nią – jeden pełny obrót to d jednostek. Liczba pełnych obrotów to iloraz q (ujemne a = obroty do tyłu), godzina,
 * na której staje wskazówka, to reszta r. Zegar nie ma ujemnych godzin – dlatego reszta jest zawsze nieujemna.
 *
 * Tryby (`tryb`):
 * - "dzielenie": zegar + oś liczbowa z przystankami (wielokrotnościami d). Przystanek q·d ≤ a (akcent) i krok r w prawo
 *   (łuk r na zegarze = odcinek r na osi). `pulapka` – dla r > 0 także „pułapka”: przystanek (q + 1)·d na prawo od a
 *   i ujemny krok r − d (róż, przekreślony). Przyciski „−1” / „+1” w scenie przesuwają a.
 * - "dzialania": dwie liczby a i b (`dzialanie`: "+" | "−" | "·" | "≡"). Ich godziny na zegarze; „+” – od godziny a
 *   robimy r_b kroków, „−” – r_b kroków do tyłu, „·” – r_b skoków po r_a godzin od zera. Wynik na samych resztach trafia
 *   w tę samą godzinę co wynik na liczbach. „≡” – a i b na tej samej godzinie ⟺ a − b to pełne obroty (a − b = k·d).
 *   `etap`: 0 – tylko a, 1 – a i b, 2 – działanie (domyślnie).
 * - "potegi": kolejne potęgi gᵏ (k = 1 … `n`) na zegarze d – skoki „· g”, cykl reszt (3ᵏ przy d = 8: 3, 1, 3, 1, …).
 * - "klasy": każda godzina zbiera całą klasę liczb dk + r (…, r − d, r, r + d, …); oś liczbowa w kolorach klas.
 *   Klik w godzinę wyróżnia jej klasę. `obraz: true` – strzałki r → reszta z r(r² + 2): wszystkie godziny trafiają w 0
 *   (dowód z lekcji: n(n² + 2) dzieli się przez 3).
 *
 * Kolory: akcent – reszta / wynik (to, na co patrzymy); P.x – liczba a; P.y – liczba b; róż – pułapka (ujemna „reszta”).
 *
 * Elementy (id → YAML `parts`):
 *   wspólne: "zegar", "wskazowka", "wzor";
 *   dzielenie: "os", "przystanek", "reszta", "pulapka", "przyciski";
 *   dzialania: "liczba-a", "liczba-b", "wynik";
 *   potegi: "cykl";
 *   klasy: "klasy", "obraz".
 * Stan (`params` / `state` / `controls`): tryb, d (dzielnik 2–12), a (−99…199), b (druga liczba), dzialanie,
 *   pulapka (bool), etap (0–2), g (podstawa potęgi), n (wykładnik 1–200), obraz (bool), klasa (wyróżniona klasa, −1 – brak).
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, sup, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { useStepLocal } from "./zegar-skoki-wspolne";

const H = 460;
const TLO = "#0b0a17";
/** kolory klas reszt (klasa 0 – akcent, bo „dzieli się”) */
const KLASA = [P.accent, P.x, P.y, "#e9b872", "#7fd6a8", "#e39bd0", "#9fb4ff", "#f0a07a", "#b8e986", "#d7b8ff", "#8fe3e0", "#f5c6a5"];

type Tryb = "dzielenie" | "dzialania" | "potegi" | "klasy";
type Dzialanie = "+" | "−" | "·" | "≡";

const mod = (a: number, d: number) => ((a % d) + d) % d;
/** 1 obrót, 2–4 obroty (bez 12–14), 5+ obrotów */
const obroty = (n: number) => {
  const k = Math.abs(n);
  if (k === 1) return "obrót";
  return k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14) ? "obroty" : "obrotów";
};
const num = (v: number) => liczba(v, 0);
const par = (v: number) => (v < 0 ? `(${num(v)})` : num(v));
/** zapis a = d · q + r */
const rozklad = (a: number, d: number) => {
  const q = Math.floor(a / d);
  return { q, r: a - q * d, t: `${num(a)} = ${d} · ${par(q)} + ${a - q * d}` };
};

/** kąt godziny h (może być ułamkowa i spoza 0…d) – 0 na górze, zgodnie z ruchem wskazówek */
const ang = (h: number, d: number) => -Math.PI / 2 + (2 * Math.PI * h) / d;
const pt = (cx: number, cy: number, R: number, h: number, d: number): [number, number] => [
  cx + R * Math.cos(ang(h, d)),
  cy + R * Math.sin(ang(h, d)),
];
/** łuk po okręgu od godziny h0 do h1 (|h1 − h0| < d) */
function luk(cx: number, cy: number, R: number, h0: number, h1: number, d: number) {
  const [x0, y0] = pt(cx, cy, R, h0, d);
  const [x1, y1] = pt(cx, cy, R, h1, d);
  const large = Math.abs(h1 - h0) / d > 0.5 ? 1 : 0;
  const sweep = h1 > h0 ? 1 : 0;
  return `M${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 ${large} ${sweep} ${x1.toFixed(1)},${y1.toFixed(1)}`;
}

/** potęgi g¹ … gⁿ modulo d */
function potegi(g: number, d: number, n: number) {
  const p: number[] = [];
  let v = 1;
  for (let k = 1; k <= n; k++) {
    v = mod(v * g, d);
    p.push(v);
  }
  return p;
}

export default function ResztyZegarModularny() {
  const scene = useScene();
  const uid = useId().replace(/:/g, "");
  const trybRaw = String(useSceneValue("tryb", "dzielenie"));
  const tryb: Tryb = trybRaw === "dzialania" || trybRaw === "potegi" || trybRaw === "klasy" ? trybRaw : "dzielenie";
  const d = Math.max(2, Math.min(12, Math.round(Number(useSceneValue("d", 5)) || 5)));
  const a = Math.max(-99, Math.min(199, Math.round(Number(useSceneValue("a", -17)) || 0)));
  const b = Math.max(-99, Math.min(999, Math.round(Number(useSceneValue("b", 24)) || 0)));
  const dzRaw = String(useSceneValue("dzialanie", "+"));
  const dz: Dzialanie = dzRaw === "-" || dzRaw === "−" ? "−" : dzRaw === "*" || dzRaw === "·" ? "·" : dzRaw === "=" || dzRaw === "≡" ? "≡" : "+";
  const pulapka = !!useSceneValue("pulapka", false);
  const etap = Math.max(0, Math.min(2, Math.round(Number(useSceneValue("etap", 2)))));
  const g = Math.max(2, Math.min(12, Math.round(Number(useSceneValue("g", 3)) || 3)));
  const nPot = Math.max(1, Math.min(200, Math.round(Number(useSceneValue("n", 4)) || 1)));
  const obraz = !!useSceneValue("obraz", false);
  const klasaIn = Math.round(Number(useSceneValue("klasa", -1)));
  const [wybrana, setWybrana] = useStepLocal<number | null>(klasaIn >= 0 && klasaIn < d ? klasaIn : null, `${tryb}|${d}|${klasaIn}`);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const wide = W >= 760;

  // liczba „jedzie” po osi, wskazówka obraca się razem z nią (płynnie; przy ograniczeniu ruchu – od razu)
  const aAnim = useTween([tryb === "dzielenie" ? a : 0], 5, scene.motion !== 0)[0] ?? a;

  /* ── układ ── */
  const R = wide ? 138 : tryb === "klasy" ? 78 : tryb === "dzielenie" ? 84 : 96;
  const cx = wide ? 46 + R + 14 : W / 2;
  const cy = wide ? 244 : tryb === "dzielenie" ? 206 : tryb === "klasy" ? 146 : tryb === "potegi" ? 306 : 300;
  const px0 = wide ? cx + R + 70 : 22; // panel tekstu / osi
  const px1 = W - 24;
  const fsBig = wide ? 28 : 24;
  const fs = wide ? 17 : 16;
  const hourR = d > 9 ? 13 : 16;

  const { q, r } = rozklad(a, d);

  /* ── tarcza (wspólna) ── */
  type Godzina = { fill: string; stroke: string; text: string; sw?: number };
  const tarcza = (styl: (h: number) => Godzina, onHour?: (h: number) => void) => (
    <g>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.faint} strokeWidth={2} pointerEvents="none" />
      {Array.from({ length: d }, (_, h) => {
        const [x, y] = pt(cx, cy, R, h, d);
        const s = styl(h);
        return (
          <g
            key={h}
            style={onHour ? { cursor: "pointer" } : undefined}
            onClick={
              onHour
                ? (e) => {
                    e.stopPropagation();
                    onHour(h);
                  }
                : undefined
            }
          >
            <circle cx={x} cy={y} r={hourR} fill={s.fill} stroke={s.stroke} strokeWidth={s.sw ?? 2} />
            <text x={x} y={y + 5.5} textAnchor="middle" fontSize={hourR > 14 ? 16 : 14} fontWeight={700} fill={s.text} fontFamily={FONT} pointerEvents="none">
              {h}
            </text>
            {onHour && <circle cx={x} cy={y} r={22} fill="transparent" />}
          </g>
        );
      })}
    </g>
  );
  const zwykla = (): Godzina => ({ fill: TLO, stroke: P.faint, text: P.muted });
  const wyrozniona = (kolor: string): Godzina => ({ fill: kolor, stroke: kolor, text: TLO, sw: 2.5 });

  const marker = (i: number, c: string) => (
    <marker key={i} id={`${uid}-m${i}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 Z" fill={c} />
    </marker>
  );
  const KOL: string[] = [P.accent, P.x, P.y, P.warn, P.muted];
  const mk = (c: string) => `url(#${uid}-m${Math.max(0, KOL.indexOf(c))})`;

  /* ═════════════════════════ tryb: dzielenie ═════════════════════════ */
  const dzielenie = () => {
    const w0 = q * d - d;
    const w1 = q * d + 2 * d;
    const lx0 = wide ? px0 + 64 : 78;
    const lx1 = wide ? px1 - 64 : W - 78;
    const ly = wide ? 300 : 368;
    const X = (v: number) => lx0 + ((v - w0) / (w1 - w0)) * (lx1 - lx0);
    const unit = (lx1 - lx0) / (w1 - w0);
    const aIn = aAnim >= w0 - 0.5 && aAnim <= w1 + 0.5;
    const pulOn = pulapka && r > 0;
    const [hx, hy] = pt(cx, cy, R - hourR - 12, aAnim, d);
    const ticks: number[] = [];
    for (let v = w0; v <= w1; v++) ticks.push(v);
    const fx = wide ? px0 : W / 2;
    const anchor = wide ? "start" : "middle";
    const bw = 52;
    return (
      <>
        {/* wzór */}
        <SvgPart id="wzor" anchor={wide ? [px1 - 20, 62] : [W - 26, 28]}>
          <g pointerEvents="none">
            <text x={fx} y={wide ? 78 : 34} textAnchor={anchor} fontSize={fsBig} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
              {num(a)} = {d} · {par(q)} + <tspan fill={P.accent}>{r}</tspan>
            </text>
            <text x={fx} y={wide ? 108 : 58} textAnchor={anchor} fontSize={fs} fill={P.accent} fontFamily={FONT} fontWeight={600}>
              {`0 ≤ ${r} < ${d}   ·   q = ${num(q)}, r = ${r}`}
            </text>
            {pulOn && (
              <g>
                <text x={fx} y={wide ? 140 : 82} textAnchor={anchor} fontSize={fs} fill={P.warn} fontFamily={FONT} fontWeight={600} textDecoration="line-through">
                  {`${num(a)} = ${d} · ${par(q + 1)} + (${num(r - d)})`}
                </text>
                {wide && (
                  <text x={fx} y={164} textAnchor={anchor} fontSize={15} fill={P.warn} fontFamily={FONT}>
                    {`rachunek się zgadza, ale ${num(r - d)} < 0 – to nie jest reszta`}
                  </text>
                )}
              </g>
            )}
          </g>
        </SvgPart>

        {/* zegar */}
        <SvgPart id="zegar" anchor={[cx + R * 0.78, cy - R * 0.78 - 8]}>
          {tarcza((h) => (h === r ? wyrozniona(P.accent) : zwykla()))}
          {/* łuk reszty: od godziny 0 do godziny r */}
          {r > 0 && (
            <path d={luk(cx, cy, R + hourR + 7, 0, r, d)} fill="none" stroke={P.accent} strokeWidth={4} strokeLinecap="round" markerEnd={mk(P.accent)} pointerEvents="none" />
          )}
          {/* liczba pełnych obrotów – po stronie przeciwnej do wskazówki, żeby jej nie przecinała */}
          <text x={cx} y={Math.sin(ang(a, d)) > 0 ? cy - R * 0.36 : cy + R * 0.5} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {q === 0 ? "0 pełnych obrotów" : `${Math.abs(q)} ${obroty(q)}${q < 0 ? " wstecz" : ""}`}
          </text>
        </SvgPart>
        <SvgPart id="wskazowka" anchor={[cx - R * 0.55, cy - R * 0.2]}>
          <g pointerEvents="none">
            <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={P.x} strokeWidth={4} strokeLinecap="round" />
            <circle cx={cx} cy={cy} r={7} fill={P.x} />
          </g>
        </SvgPart>

        {/* oś liczbowa z przystankami */}
        <SvgPart id="os" anchor={[lx1 - 4, ly - 34]}>
          <g pointerEvents="none">
            <line x1={lx0 - 10} x2={lx1 + 10} y1={ly} y2={ly} stroke={P.line} strokeWidth={2} />
            {ticks.map((v) => {
              const stop = mod(v, d) === 0;
              return (
                <g key={v}>
                  <line x1={X(v)} x2={X(v)} y1={ly - (stop ? 10 : 4)} y2={ly + (stop ? 10 : 4)} stroke={stop ? P.line : P.faint} strokeWidth={stop ? 2 : 1.2} />
                  {stop && v !== q * d && (
                    <text x={X(v)} y={ly + 30} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
                      {num(v)}
                    </text>
                  )}
                </g>
              );
            })}
            {unit >= 9 && (
              <text x={(X(w0) + X(w0 + d)) / 2} y={ly - 16} textAnchor="middle" fontSize={13} fill={P.dim} fontFamily={FONT}>
                {`${d} = obrót`}
              </text>
            )}
          </g>
        </SvgPart>
        <SvgPart id="przystanek" anchor={[X(q * d) - 26, ly + 52]}>
          <g pointerEvents="none">
            <circle cx={X(q * d)} cy={ly} r={7} fill={P.accent} />
            <text x={X(q * d)} y={ly + 30} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              {num(q * d)}
            </text>
            <text x={X(q * d)} y={ly + 50} textAnchor="middle" fontSize={13} fill={P.accent} fontFamily={FONT}>
              {`${d} · ${par(q)}`}
            </text>
          </g>
        </SvgPart>
        <SvgPart id="reszta" anchor={[(X(q * d) + X(a)) / 2, ly - 54]}>
          <g pointerEvents="none">
            {r > 0 && (
              <>
                <line x1={X(q * d)} x2={X(a) - 4} y1={ly - 14} y2={ly - 14} stroke={P.accent} strokeWidth={4} strokeLinecap="round" markerEnd={mk(P.accent)} />
                <text x={(X(q * d) + X(a)) / 2} y={ly - 24} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                  {`+${r}`}
                </text>
              </>
            )}
          </g>
        </SvgPart>
        {pulOn && (
          <SvgPart id="pulapka" anchor={[X((q + 1) * d) + 22, ly + 58]}>
            <g pointerEvents="none">
              <circle cx={X((q + 1) * d)} cy={ly} r={6} fill="none" stroke={P.warn} strokeWidth={2.5} />
              <line x1={X((q + 1) * d)} x2={X(a) + 4} y1={ly + 16} y2={ly + 16} stroke={P.warn} strokeWidth={3} strokeDasharray="5 4" markerEnd={mk(P.warn)} />
              <text x={(X((q + 1) * d) + X(a)) / 2} y={ly + 50} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.warn} fontFamily={FONT}>
                {`${num(r - d)} ✗`}
              </text>
            </g>
          </SvgPart>
        )}
        {/* liczba a na osi (jedzie razem ze wskazówką) */}
        {aIn && (
          <g pointerEvents="none">
            <circle cx={X(Math.max(w0 - 0.5, Math.min(w1 + 0.5, aAnim)))} cy={ly} r={9} fill={P.x} stroke={TLO} strokeWidth={2.5} />
          </g>
        )}
        <text x={X(a)} y={ly - (r > 0 ? 46 : 22)} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.x} fontFamily={FONT} pointerEvents="none">
          {`a = ${num(a)}`}
        </text>

        {/* przyciski −1 / +1 – po obu końcach osi */}
        <SvgPart id="przyciski" anchor={[lx1 + bw / 2 + 8, ly - 40]}>
          {[
            { t: "−1", v: a - 1, x: lx0 - 18 - bw },
            { t: "+1", v: a + 1, x: lx1 + 18 },
          ].map((p) => (
            <g
              key={p.t}
              role="button"
              tabIndex={0}
              aria-label={p.t === "−1" ? "Zmniejsz a o 1" : "Zwiększ a o 1"}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                scene.setValue("a", Math.max(-99, Math.min(199, p.v)));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  scene.setValue("a", Math.max(-99, Math.min(199, p.v)));
                }
              }}
            >
              <rect x={p.x} y={ly - 20} width={bw} height={40} rx={20} fill={P.accent} fillOpacity={0.12} stroke={P.accent} strokeWidth={2} />
              <text x={p.x + bw / 2} y={ly + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
                {p.t}
              </text>
            </g>
          ))}
        </SvgPart>
        {wide && (
          <text x={(lx0 + lx1) / 2} y={430} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {`przystanek ${num(q * d)} ≤ ${num(a)}, potem krok ${r} w prawo`}
          </text>
        )}
      </>
    );
  };

  /* ═════════════════════════ tryb: działania ═════════════════════════ */
  const dzialania = () => {
    const A = rozklad(a, d);
    const B = rozklad(b, d);
    const pokazB = etap >= 1;
    const pokazW = etap >= 2;
    let wynikLiczby = 0;
    let wynikReszt = 0;
    let zn = "+";
    if (dz === "+") {
      wynikLiczby = a + b;
      wynikReszt = A.r + B.r;
    } else if (dz === "−") {
      wynikLiczby = a - b;
      wynikReszt = A.r - B.r;
      zn = "−";
    } else if (dz === "·") {
      wynikLiczby = a * b;
      wynikReszt = A.r * B.r;
      zn = "·";
    }
    const WL = rozklad(wynikLiczby, d);
    const WR = rozklad(wynikReszt, d);
    const rw = dz === "≡" ? A.r : WR.r;
    const zgodne = A.r === B.r;
    const roznica = a - b;
    // opis w środku tarczy – po stronie, w którą nie celują wskazówki
    const wDol = (h: number) => Math.sin(ang(h, d)) > 0.2;
    const yOpis = wDol(A.r) || (pokazB && wDol(B.r)) ? cy - R * 0.36 : cy + R * 0.5;

    // skoki po tarczy
    const skoki: { h0: number; h1: number; rad: number }[] = [];
    if (pokazW && dz === "+") for (let i = 0; i < B.r; i++) skoki.push({ h0: A.r + i, h1: A.r + i + 1, rad: R + hourR + 9 });
    if (pokazW && dz === "−") for (let i = 0; i < B.r; i++) skoki.push({ h0: A.r - i, h1: A.r - i - 1, rad: R + hourR + 9 });
    if (pokazW && dz === "·") for (let i = 0; i < B.r; i++) skoki.push({ h0: i * A.r, h1: (i + 1) * A.r, rad: R + hourR + 8 + i * Math.min(7, 36 / Math.max(1, B.r)) });

    const linie: { t: string; c: string; w?: number }[] = [];
    linie.push({ t: `a = ${A.t}`, c: P.x, w: 700 });
    if (pokazB) linie.push({ t: `b = ${B.t}`, c: P.y, w: 700 });
    if (pokazW && dz !== "≡") {
      linie.push({ t: `liczby: ${num(a)} ${zn} ${par(b)} = ${WL.t}`, c: P.text });
      linie.push({ t: `reszty: ${A.r} ${zn} ${B.r} = ${WR.t}`, c: P.text });
      linie.push({ t: `ta sama reszta: ${rw}`, c: P.accent, w: 700 });
    }
    if (pokazW && dz === "≡") {
      const k = roznica / d;
      linie.push({ t: `a − b = ${num(roznica)}${zgodne ? ` = ${d} · ${par(k)}` : ""}`, c: P.text });
      linie.push(
        zgodne
          ? { t: `${num(a)} ≡ ${num(b)} (mod ${d}) – ta sama godzina`, c: P.accent, w: 700 }
          : { t: `${num(roznica)} nie dzieli się przez ${d} – różne godziny`, c: P.warn, w: 700 },
      );
    }
    const ly0 = wide ? 92 : 34;
    const lh = wide ? 34 : 27;
    const fsl = wide ? 17 : 16;
    const lx = wide ? px0 : W / 2;
    return (
      <>
        <SvgPart id="wzor" anchor={wide ? [px1 - 16, ly0 - 26] : [W - 24, 20]}>
          <g pointerEvents="none">
            {linie.map((l, i) => (
              <text key={i} x={lx} y={ly0 + i * lh} textAnchor={wide ? "start" : "middle"} fontSize={fsl} fontWeight={l.w ?? 500} fill={l.c} fontFamily={FONT}>
                {l.t}
              </text>
            ))}
          </g>
        </SvgPart>
        <SvgPart id="zegar" anchor={[cx - R * 0.78, cy - R * 0.78 - 8]}>
          {tarcza((h) => {
            if (pokazW && h === rw) return wyrozniona(P.accent);
            if (h === A.r) return { fill: TLO, stroke: P.x, text: P.x, sw: 3.5 };
            if (pokazB && h === B.r) return { fill: TLO, stroke: P.y, text: P.y, sw: 3.5 };
            return zwykla();
          })}
        </SvgPart>
        <SvgPart id="liczba-a" anchor={pt(cx, cy, R * 0.58, A.r, d)}>
          <g pointerEvents="none">
            {(() => {
              const [x, y] = pt(cx, cy, R - hourR - 6, A.r, d);
              return <line x1={cx} y1={cy} x2={x} y2={y} stroke={P.x} strokeWidth={4} strokeLinecap="round" />;
            })()}
          </g>
        </SvgPart>
        {pokazB && (
          <SvgPart id="liczba-b" anchor={pt(cx, cy, R * 0.45, B.r + 0.3, d)}>
            <g pointerEvents="none">
              {(() => {
                const [x, y] = pt(cx, cy, R - hourR - 22, B.r, d);
                return <line x1={cx} y1={cy} x2={x} y2={y} stroke={P.y} strokeWidth={4} strokeLinecap="round" strokeDasharray={B.r === A.r ? "7 5" : undefined} />;
              })()}
            </g>
          </SvgPart>
        )}
        <circle cx={cx} cy={cy} r={7} fill={P.text} pointerEvents="none" />
        {pokazW && (
          <SvgPart id="wynik" anchor={pt(cx, cy, R + hourR + 34, rw + 0.35, d)}>
            <g pointerEvents="none">
              {skoki.map((s, i) => (
                <path key={i} d={luk(cx, cy, s.rad, s.h0, s.h1, d)} fill="none" stroke={P.accent} strokeWidth={3} strokeLinecap="round" markerEnd={mk(P.accent)} />
              ))}
              {dz === "≡" && zgodne && roznica !== 0 && (
                <text x={cx} y={yOpis} textAnchor="middle" fontSize={15} fill={P.accent} fontFamily={FONT}>
                  {`${Math.abs(roznica / d)} ${obroty(roznica / d)}`}
                </text>
              )}
              {dz === "·" && B.r > 0 && (
                <text x={cx} y={yOpis} textAnchor="middle" fontSize={15} fill={P.accent} fontFamily={FONT}>
                  {`${B.r} ${B.r === 1 ? "skok" : B.r < 5 ? "skoki" : "skoków"} po ${A.r}`}
                </text>
              )}
              {(dz === "+" || dz === "−") && B.r > 0 && (
                <text x={cx} y={yOpis} textAnchor="middle" fontSize={15} fill={P.accent} fontFamily={FONT}>
                  {`${B.r} ${B.r === 1 ? "krok" : B.r < 5 ? "kroki" : "kroków"} ${dz === "+" ? "naprzód" : "wstecz"}`}
                </text>
              )}
            </g>
          </SvgPart>
        )}
      </>
    );
  };

  /* ═════════════════════════ tryb: potęgi ═════════════════════════ */
  const potegiWidok = () => {
    const p = potegi(g, d, nPot);
    const przejscia = new Map<string, { h0: number; h1: number }>();
    for (let k = 1; k < p.length; k++) przejscia.set(`${p[k - 1]}-${p[k]}`, { h0: p[k - 1]!, h1: p[k]! });
    const odwiedzone = new Set(p);
    const koniec = p[p.length - 1]!;
    // okres: pierwszy powrót reszty
    let okres = 0;
    const pelne = potegi(g, d, 2 * d + 2);
    for (let L = 1; L <= d && !okres; L++) if (pelne[L] === pelne[0] && pelne[L + 1] === pelne[1]) okres = L;
    const rows: { t: string; c: string; w?: number }[] = [];
    const maxRows = 4;
    for (let k = 1; k <= Math.min(nPot, maxRows); k++) {
      if (k === 1) rows.push({ t: `${g}¹ = ${g} → reszta ${p[0]}`, c: P.text });
      else rows.push({ t: `${g}${sup(k)} ≡ ${p[k - 2]} · ${g} = ${p[k - 2]! * g} → ${p[k - 1]}`, c: P.text });
    }
    if (nPot > maxRows) {
      rows.push({ t: "…", c: P.muted });
      if (okres) {
        const m = Math.floor(nPot / okres);
        const s = nPot - m * okres;
        rows.push({ t: `${nPot} = ${okres} · ${m}${s ? ` + ${s}` : ""} (reszty wracają co ${okres})`, c: P.muted });
      }
    }
    rows.push({ t: `${g}${sup(nPot)} ≡ ${koniec} (mod ${d})`, c: P.accent, w: 700 });
    const ly0 = wide ? 92 : 28;
    const lh = wide ? 32 : 24;
    const lx = wide ? px0 : W / 2;
    return (
      <>
        <SvgPart id="wzor" anchor={wide ? [px1 - 16, ly0 - 26] : [W - 24, 18]}>
          <g pointerEvents="none">
            {rows.map((l, i) => (
              <text key={i} x={lx} y={ly0 + i * lh} textAnchor={wide ? "start" : "middle"} fontSize={wide ? 19 : 16} fontWeight={l.w ?? 500} fill={l.c} fontFamily={FONT}>
                {l.t}
              </text>
            ))}
          </g>
        </SvgPart>
        <SvgPart id="zegar" anchor={[cx - R * 0.78, cy - R * 0.78 - 8]}>
          {tarcza((h) => (h === koniec ? wyrozniona(P.accent) : odwiedzone.has(h) ? { fill: TLO, stroke: P.x, text: P.x, sw: 3 } : zwykla()))}
        </SvgPart>
        <SvgPart id="cykl" anchor={[cx + R * 0.1, cy - 18]}>
          <g pointerEvents="none">
            {[...przejscia.values()].map((s, i) => {
              const [x1, y1] = pt(cx, cy, R - hourR - 4, s.h0, d);
              const [x2, y2] = pt(cx, cy, R - hourR - 6, s.h1, d);
              if (s.h0 === s.h1) {
                const [ox, oy] = pt(cx, cy, R - hourR - 22, s.h0, d);
                return <circle key={i} cx={ox} cy={oy} r={13} fill="none" stroke={P.accent} strokeWidth={2.5} />;
              }
              // łuk wygięty do środka, osobno dla kierunku tam i z powrotem
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              const nx = -(y2 - y1);
              const ny = x2 - x1;
              const nl = Math.hypot(nx, ny) || 1;
              const qx = mx + (nx / nl) * 26;
              const qy = my + (ny / nl) * 26;
              return <path key={i} d={`M${x1},${y1} Q${qx},${qy} ${x2},${y2}`} fill="none" stroke={P.accent} strokeWidth={2.5} markerEnd={mk(P.accent)} />;
            })}
            <text x={cx} y={cy + R * 0.5} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
              {`· ${g} przy każdym skoku`}
            </text>
          </g>
        </SvgPart>
        <circle cx={cx} cy={cy} r={5} fill={P.faint} pointerEvents="none" />
      </>
    );
  };

  /* ═════════════════════════ tryb: klasy ═════════════════════════ */
  const klasy = () => {
    const f = (v: number) => v * (v * v + 2);
    const od = -2 * d;
    const doL = 2 * d + d - 1;
    const lx0 = px0 + 6;
    const lx1 = px1 - 6;
    const ly = wide ? 380 : 408;
    const X = (v: number) => lx0 + ((v - od) / (doL - od)) * (lx1 - lx0);
    const step = (lx1 - lx0) / (doL - od);
    const labelEvery = step >= 20 ? 1 : step >= 11 ? 2 : 3;
    const rowsY0 = wide ? 70 : 262;
    const rowH = wide ? 34 : 28;
    const fsr = wide ? 18 : 15;
    const lista = (h: number) => {
      const v = [h - 2 * d, h - d, h, h + d, h + 2 * d].map(num).join(", ");
      return `…, ${v}, …`;
    };
    const nazwa = (h: number) => `${d}k${h ? ` + ${h}` : ""}`;
    return (
      <>
        <SvgPart id="klasy" anchor={wide ? [px1 - 16, rowsY0 - 22] : [W - 24, rowsY0 - 20]}>
          <g>
            {Array.from({ length: d }, (_, h) => {
              const on = wybrana === null || wybrana === h;
              const fr = f(h);
              const t = obraz ? `${nazwa(h)}: n(n² + 2) ≡ ${h}·${h * h + 2} = ${fr} → ${mod(fr, d)}` : `${nazwa(h)}:  ${lista(h)}`;
              return (
                <text
                  key={h}
                  x={wide ? px0 : 22}
                  y={rowsY0 + h * rowH}
                  fontSize={fsr}
                  fontWeight={600}
                  fill={KLASA[h]}
                  opacity={on ? 1 : 0.3}
                  fontFamily={FONT}
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setWybrana(wybrana === h ? null : h);
                  }}
                >
                  {t}
                </text>
              );
            })}
          </g>
        </SvgPart>
        <SvgPart id="zegar" anchor={[cx - R * 0.8, cy - R * 0.8 - 6]}>
          {tarcza(
            (h) => {
              const on = wybrana === null || wybrana === h;
              return on ? { fill: KLASA[h]!, stroke: KLASA[h]!, text: TLO, sw: 2.5 } : { fill: TLO, stroke: KLASA[h]!, text: KLASA[h]!, sw: 1.5 };
            },
            (h) => setWybrana(wybrana === h ? null : h),
          )}
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={14} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {`mod ${d}`}
          </text>
        </SvgPart>
        {obraz && (
          <SvgPart id="obraz" anchor={[cx + R * 0.15, cy + R * 0.55]}>
            <g pointerEvents="none">
              {Array.from({ length: d }, (_, h) => {
                const t = mod(f(h), d);
                const [x1, y1] = pt(cx, cy, R - hourR - 4, h, d);
                const [x2, y2] = pt(cx, cy, R - hourR - 6, t, d);
                if (h === t) {
                  const [ox, oy] = pt(cx, cy, R - hourR - 18, h, d);
                  return <circle key={h} cx={ox} cy={oy} r={10} fill="none" stroke={KLASA[h]} strokeWidth={2.5} />;
                }
                const mx = (x1 + x2) / 2;
                const my = (y1 + y2) / 2;
                const qx = mx + (cx - mx) * 0.45;
                const qy = my + (cy - my) * 0.45;
                return <path key={h} d={`M${x1},${y1} Q${qx},${qy} ${x2},${y2}`} fill="none" stroke={KLASA[h]} strokeWidth={2.5} markerEnd={mk(P.accent)} />;
              })}
            </g>
          </SvgPart>
        )}
        {/* oś liczbowa w kolorach klas */}
        <g pointerEvents="none">
          <line x1={lx0 - 8} x2={lx1 + 8} y1={ly} y2={ly} stroke={P.line} strokeWidth={1.5} />
          {Array.from({ length: doL - od + 1 }, (_, i) => od + i).map((v) => {
            const h = mod(v, d);
            const on = wybrana === null || wybrana === h;
            return (
              <g key={v} opacity={on ? 1 : 0.25}>
                <circle cx={X(v)} cy={ly} r={step >= 16 ? 6 : 4.5} fill={KLASA[h]} />
                {(v - od) % labelEvery === 0 && (
                  <text x={X(v)} y={ly + 24} textAnchor="middle" fontSize={13} fill={v === 0 ? P.text : P.muted} fontFamily={FONT}>
                    {num(v)}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </>
    );
  };

  const opis =
    tryb === "dzielenie"
      ? `Dzielenie ${num(a)} przez ${d}: iloraz ${num(q)}, reszta ${r}`
      : tryb === "dzialania"
        ? `Działania na resztach modulo ${d}`
        : tryb === "potegi"
          ? `Reszty z dzielenia potęg ${g} przez ${d}`
          : `Klasy reszt modulo ${d}`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <defs>{KOL.map((c, i) => marker(i, c))}</defs>
      {tryb === "dzielenie" && dzielenie()}
      {tryb === "dzialania" && dzialania()}
      {tryb === "potegi" && potegiWidok()}
      {tryb === "klasy" && klasy()}
    </SvgStage>
  );
}
