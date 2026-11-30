/**
 * Prądnica, transformator i linia przesyłowa – trzy widoki jednej sceny SVG (bez three.js).
 * zespół: F3
 *
 * tryb "pradnica"      – przekrój prądnicy (ramka obraca się między biegunami N–S) i rysowana na żywo sinusoida u(t);
 *                        poziomy U_max i U_sk = U_max/√2; opcjonalnie wykres u² (moc grzania) ze średnią w połowie.
 * tryb "transformator" – rdzeń, dwa uzwojenia, źródło AC albo DC, żarówka; wykresy strumienia Φ(t) i napięcia wtórnego
 *                        u₂(t) ∝ ΔΦ/Δt; U₂ = U₁·n₂/n₁, bilans mocy U₁·I₁ = U₂·I₂.
 * tryb "linia"         – ta sama moc P przesyłana linią o oporze R pod różnym napięciem: I = P/U, straty I²·R.
 *
 * Elementy (id → YAML `parts`):
 *   prądnica:      magnes, ramka, wykres, poziom-sk
 *   transformator: zrodlo-napiecia, uzwojenie-pierwotne, rdzen, uzwojenie-wtorne, odbiornik
 *   linia:         elektrownia, linia, miasto, straty
 * Wartości z `controls`/`state`/`params`:
 *   tryb     – "pradnica" | "transformator" | "linia" (domyślnie "pradnica")
 *   kat      – [prądnica] kąt obrotu ramki w stopniach, 0–720; 0° = płaszczyzna ramki prostopadła do B (domyślnie 0)
 *   ruch     – [prądnica, transformator] odtwarzanie: ramka się obraca / czas płynie; po przebiegu wyłącza się samo
 *   poziomy  – [prądnica] linie U_max i U_sk na wykresie (domyślnie true)
 *   kwadrat  – [prądnica] zamiast u(t) wykres u²(t) ze średnią (domyślnie false)
 *   usk, f   – [prądnica] napięcie skuteczne w V i częstotliwość w Hz (domyślnie 230 i 50)
 *   zrodlo   – [transformator] "ac" | "dc" (domyślnie "ac"); u1 – napięcie skuteczne AC (230), udc – napięcie DC (12)
 *   n1, n2   – [transformator] liczby zwojów (domyślnie 1600 i 80)
 *   i2       – [transformator] prąd odbiornika w A (domyślnie 0,8); bilans – pokaż I₁ i moce (domyślnie false)
 *   napiecie – [linia] napięcie przesyłu w kV (domyślnie 2); moc – P w MW (1); opor – R w Ω (2); baza – napięcie
 *              odniesienia w kV do porównania strat (2)
 *
 * Model: u(t) = U_max·sin α, α = 2π·t/T (ramka obraca się jednostajnie; u ∝ składowa prędkości boku w poprzek linii
 * pola). Transformator idealny; przy DC strumień narasta do stałej wartości (Φ ∝ 1 − e^(−t/τ)), więc u₂ ∝ ΔΦ/Δt to
 * krótki impuls o wysokości U_dc·n₂/n₁ i potem zero. Na rysunku uzwojeń jedna pętla to ok. 100 zwojów; oś czasu przy
 * DC jest umowna. Animacje są zwolnione (w sieci jeden okres trwa 20 ms).
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Lines, Strzalka, type Linia } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, rad, useElementSize, viewWidth } from "./svg-wspolne";

/**
 * Kadr sceny: na telefonie (płótno węższe niż 480 px) viewBox ma stałą szerokość 380 i wysokość dobraną
 * do płótna (ok. 400), żeby napisy nie malały; poza tym wysokość 520 i szerokość 380–900.
 */
function useKadr() {
  const [ref, size] = useElementSize<SVGSVGElement>();
  const tel = size.w > 0 && size.w < 480;
  const H = tel ? clamp(Math.round((380 * size.h) / size.w), 380, 520) : 520;
  const W = tel ? 380 : viewWidth(size, 520, 380, 900);
  return { ref, W, H };
}
const S_GREY = "#8a8ea8";

/**
 * Przebieg sterowany przełącznikiem `graj`: czas rośnie od bieżącego miejsca do `dur` i staje (woła `koniec`).
 * Zmiana `klucz` ustawia czas na `start`. Przy ograniczeniu ruchu – od razu stan końcowy.
 */
function usePrzebieg(graj: boolean, dur: number, klucz: string, start: number, motion: number, koniec: () => void): number {
  const [st, setSt] = useState({ klucz, t: start });
  if (st.klucz !== klucz) setSt({ klucz, t: start });
  const t = st.klucz === klucz ? st.t : start;
  const tRef = useRef(t);
  tRef.current = t;
  const koniecRef = useRef(koniec);
  koniecRef.current = koniec;
  useEffect(() => {
    if (!graj) return;
    if (motion === 0) {
      setSt((s) => ({ ...s, t: dur }));
      koniecRef.current();
      return;
    }
    let raf = 0;
    const from = tRef.current >= dur ? 0 : tRef.current;
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = from + Math.max(0, now - t0) / 1000;
      if (e >= dur) {
        setSt((s) => ({ ...s, t: dur }));
        koniecRef.current();
        return;
      }
      setSt((s) => ({ ...s, t: e }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [graj, klucz, dur, motion]);
  return t;
}

/** Ścieżka wykresu funkcji f(x), x ∈ [a, b] ⊂ [0, 1], w prostokącie (x0…x1) × (yc ± amp). */
function krzywa(f: (x: number) => number, a: number, b: number, x0: number, x1: number, yc: number, amp: number, n = 160): string {
  if (b <= a) return "";
  let d = "";
  const k = Math.max(2, Math.ceil(n * (b - a)));
  for (let i = 0; i <= k; i++) {
    const x = a + ((b - a) * i) / k;
    d += `${i === 0 ? "M" : "L"}${(x0 + (x1 - x0) * x).toFixed(1)},${(yc - amp * f(x)).toFixed(1)}`;
  }
  return d;
}

function T({ x, y, children, c = F.text, size = 15, anchor = "start", b = false }: { x: number; y: number; children: string; c?: string; size?: number; anchor?: "start" | "middle" | "end"; b?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={b ? 700 : 500} fill={c} textAnchor={anchor} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

const calk = (n: number) => Math.round(n).toLocaleString("pl-PL");

/* ───────────────────────── prądnica ───────────────────────── */

function Pradnica({ W, H }: { W: number; H: number }) {
  const scene = useScene();
  const kat = clamp(Number(useSceneValue("kat", 0)) || 0, 0, 720);
  const ruch = useSceneValue<unknown>("ruch", false) === true;
  const poziomy = useSceneValue<unknown>("poziomy", true) === true;
  const kwadrat = useSceneValue<unknown>("kwadrat", false) === true;
  const usk = Number(useSceneValue("usk", 230)) || 230;
  const f = Number(useSceneValue("f", 50)) || 50;

  const DUR = 9;
  const t = usePrzebieg(ruch, DUR, `${kat}`, (kat / 720) * DUR, scene.motion, () => scene.setValue("ruch", false));
  const alfa = (t / DUR) * 720;
  const a = rad(alfa);
  const sin = Math.sin(a);
  const cos = Math.cos(a);
  const umax = usk * Math.SQRT2;
  const okres = 1000 / f; // ms
  const u = umax * sin;

  const waski = W < 640;
  const tel = H < 450;
  const G = tel ? { cx: 94, cy: 98, r: 42 } : waski ? { cx: 96, cy: 122, r: 48 } : { cx: 150, cy: 190, r: 74 };
  const gx0 = waski ? 58 : 352;
  const gx1 = W - (waski ? 14 : 24);
  const gyc = tel ? 272 : waski ? 372 : 214;
  const amp = tel ? 70 : waski ? 88 : 128;
  const fs = waski ? 14.5 : 15.5;

  // boki ramki (przekrój): A u góry przy α = 0, obrót zgodnie z ruchem wskazówek zegara
  const A = { x: G.cx + G.r * sin, y: G.cy - G.r * cos };
  const B = { x: G.cx - G.r * sin, y: G.cy + G.r * cos };
  // prędkość boku A: (cos α, sin α) w układzie ekranu; w poprzek pola (pionowo) – tylko składowa sin α
  const vLen = waski ? 30 : 40;
  const znak = (s: number, p: { x: number; y: number }, key: string) =>
    Math.abs(sin) < 0.08 ? null : (
      <g key={key}>
        {s > 0 ? <circle cx={p.x} cy={p.y} r={2.6} fill={F.ink} /> : <path d={`M${p.x - 4},${p.y - 4} l8,8 M${p.x + 4},${p.y - 4} l-8,8`} stroke={F.ink} strokeWidth={2} />}
      </g>
    );

  const x = alfa / 720;
  const fu = (xx: number) => Math.sin(xx * 4 * Math.PI);
  const fu2 = (xx: number) => 2 * Math.sin(xx * 4 * Math.PI) ** 2 - 1; // u² rozciągnięte na cały prostokąt: −1 ↔ 0, +1 ↔ U²max
  const fn = kwadrat ? fu2 : fu;
  const px = gx0 + (gx1 - gx0) * x;
  const py = gyc - amp * fn(x);
  const ySk = gyc - amp / Math.SQRT2;
  const tx = waski ? 196 : 22;
  const ty = tel ? 58 : waski ? 62 : 324;

  const opis: Linia[] = [
    { t: `kąt obrotu α = ${fmt(alfa % 360 === 0 && alfa > 0 ? 360 : alfa % 360, 0)}°`, c: F.muted },
    { t: `strumień Φ = ${fmt(Math.abs(cos) < 0.005 ? 0 : cos, 2)}·Φmax`, c: F.violet },
    { t: `u = Umax·sin α = ${u >= 0 ? "+" : "−"}${fmt(Math.abs(u), 0)} V`, c: F.accent, b: true },
    { t: `czas t = ${fmt((alfa / 360) * okres, 1)} ms`, c: F.muted },
  ];

  return (
    <>
      <T x={16} y={24} c={F.muted} size={fs} b>
        Prądnica w przekroju
      </T>
      <SvgPart id="magnes" anchor={[G.cx - G.r - 32, G.cy - G.r - 22]}>
        <rect x={G.cx - G.r - 48} y={G.cy - G.r - 12} width={32} height={2 * G.r + 24} rx={6} fill={F.violet} />
        <rect x={G.cx + G.r + 16} y={G.cy - G.r - 12} width={32} height={2 * G.r + 24} rx={6} fill={S_GREY} />
        <T x={G.cx - G.r - 32} y={G.cy + 6} anchor="middle" c={F.ink} size={17} b>
          N
        </T>
        <T x={G.cx + G.r + 32} y={G.cy + 6} anchor="middle" c={F.ink} size={17} b>
          S
        </T>
        {[-0.66, -0.33, 0, 0.33, 0.66].map((k) => (
          <Strzalka key={k} from={{ x: G.cx - G.r - 12, y: G.cy + k * G.r * 1.25 }} to={{ x: G.cx + G.r + 12, y: G.cy + k * G.r * 1.25 }} color={F.violet} width={1.2} opacity={0.4} />
        ))}
      </SvgPart>
      <SvgPart id="ramka" anchor={[G.cx + 16, G.cy + 16]}>
        <circle cx={G.cx} cy={G.cy} r={G.r} fill="none" stroke={F.line} strokeDasharray="3 5" />
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={F.copper} strokeWidth={5} strokeLinecap="round" />
        <circle cx={G.cx} cy={G.cy} r={4} fill={F.dim} />
        <circle cx={A.x} cy={A.y} r={9} fill={F.text} />
        <circle cx={B.x} cy={B.y} r={9} fill={F.copper} />
        {znak(sin, A, "a")}
        {znak(-sin, B, "b")}
        {/* prędkość boku A i jej składowa w poprzek linii pola */}
        <Strzalka from={A} to={{ x: A.x + vLen * cos, y: A.y + vLen * sin }} color={F.muted} width={2} />
        <Strzalka from={A} to={{ x: A.x, y: A.y + vLen * sin }} color={F.accent} width={3} />
      </SvgPart>
      <Lines x={tx} y={ty} size={fs} lines={opis} />
      {!waski && (
        <T x={22} y={ty + 100} c={F.dim} size={13.5}>
          zielona strzałka: prędkość boku w poprzek linii pola
        </T>
      )}

      <SvgPart id="wykres" anchor={[gx1 - 16, gyc - amp - 16]}>
        <rect x={gx0} y={gyc - amp - 8} width={gx1 - gx0} height={2 * amp + 16} fill="transparent" />
        {/* osie */}
        <line x1={gx0} y1={kwadrat ? gyc + amp : gyc} x2={gx1} y2={kwadrat ? gyc + amp : gyc} stroke={F.muted} strokeWidth={1.2} />
        <line x1={gx0} y1={gyc - amp - 10} x2={gx0} y2={gyc + amp + 6} stroke={F.muted} strokeWidth={1.2} />
        {[0, 1, 2, 3, 4].map((i) => {
          const xx = gx0 + ((gx1 - gx0) * i) / 4;
          return (
            <g key={i}>
              <line x1={xx} y1={gyc + amp + 2} x2={xx} y2={gyc + amp + 8} stroke={F.muted} />
              <T x={xx} y={gyc + amp + 26} anchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} c={F.muted} size={13.5}>
                {`${fmt((i * okres) / 2, 0)}${i === 4 ? " ms" : ""}`}
              </T>
            </g>
          );
        })}
        <T x={gx0 + 6} y={gyc - amp - 14} c={F.muted} size={13.5}>
          {kwadrat ? "u² – od niego zależy moc grzania" : "u(t), V"}
        </T>
        {!kwadrat && poziomy && (
          <>
            <line x1={gx0} y1={gyc - amp} x2={gx1} y2={gyc - amp} stroke={F.dim} strokeDasharray="5 5" />
            <line x1={gx0} y1={gyc + amp} x2={gx1} y2={gyc + amp} stroke={F.dim} strokeDasharray="5 5" />
            <T x={gx1 - 4} y={gyc - amp + 17} anchor="end" c={F.muted} size={13.5}>
              {`Umax = ${fmt(umax, 0)} V`}
            </T>
            <T x={gx1 - 4} y={gyc + amp - 7} anchor="end" c={F.muted} size={13.5}>
              {`−${fmt(umax, 0)} V`}
            </T>
          </>
        )}
        <path d={krzywa(fn, 0, 1, gx0, gx1, gyc, amp)} fill="none" stroke={F.line} strokeWidth={1.5} />
        <path d={krzywa(fn, 0, x, gx0, gx1, gyc, amp)} fill="none" stroke={F.accent} strokeWidth={3} strokeLinejoin="round" />
        <line x1={px} y1={kwadrat ? gyc + amp : gyc} x2={px} y2={py} stroke={F.accent} strokeWidth={1} strokeDasharray="3 4" />
        <circle cx={px} cy={py} r={6} fill={F.accent} />
      </SvgPart>
      {poziomy && (
        <SvgPart id="poziom-sk" anchor={[gx0 + 18, (kwadrat ? gyc : ySk) - 16]}>
          {kwadrat ? (
            <>
              <line x1={gx0} y1={gyc} x2={gx1} y2={gyc} stroke={F.light} strokeWidth={2} />
              <T x={gx1 - 4} y={gyc - 8} anchor="end" c={F.light} size={13.5} b>
                średnia = ½·U²max = U²sk
              </T>
            </>
          ) : (
            <>
              <line x1={gx0} y1={ySk} x2={gx1} y2={ySk} stroke={F.light} strokeWidth={2} />
              <T x={gx0 + (gx1 - gx0) * 0.5} y={ySk - 7} anchor="middle" c={F.light} size={13.5} b>
                {`Usk = Umax/√2 = ${fmt(usk, 0)} V`}
              </T>
            </>
          )}
        </SvgPart>
      )}
    </>
  );
}

/* ───────────────────────── transformator ───────────────────────── */

function Zwoje({ x, y0, y1, n, th, color }: { x: number; y0: number; y1: number; n: number; th: number; color: string }) {
  const c = clamp(Math.round(n / 100), 1, 20);
  return (
    <>
      {Array.from({ length: c }, (_, i) => {
        const y = y0 + ((i + 0.5) * (y1 - y0)) / c;
        return <ellipse key={i} cx={x} cy={y} rx={th / 2 + 8} ry={3.2} fill="none" stroke={color} strokeWidth={2.4} />;
      })}
    </>
  );
}

function Transformator({ W, H }: { W: number; H: number }) {
  const scene = useScene();
  const zr = useSceneValue<string>("zrodlo", "ac") === "dc" ? "dc" : "ac";
  const n1 = clamp(Number(useSceneValue("n1", 1600)) || 1600, 1, 100000);
  const n2 = clamp(Number(useSceneValue("n2", 80)) || 80, 1, 100000);
  const u1 = Number(useSceneValue("u1", 230)) || 230;
  const udc = Number(useSceneValue("udc", 12)) || 12;
  const i2 = Math.max(0, Number(useSceneValue("i2", 0.8)) || 0);
  const bilans = useSceneValue<unknown>("bilans", false) === true;
  const ruch = useSceneValue<unknown>("ruch", false) === true;

  const DUR = 6;
  const t = usePrzebieg(ruch, DUR, `${zr}|${n1}|${n2}`, 0, scene.motion, () => scene.setValue("ruch", false));
  const wToku = ruch && t < DUR;
  const x = t / DUR;

  const ac = zr === "ac";
  const k = n2 / n1;
  const u2 = ac ? u1 * k : 0;
  const XS = 0.12; // chwila zamknięcia obwodu przy DC (ułamek osi czasu)
  const TAU = 0.07;
  const fFi = ac ? (xx: number) => Math.sin(xx * 4 * Math.PI) : (xx: number) => (xx < XS ? 0 : 1 - Math.exp(-(xx - XS) / TAU));
  const fU2 = ac ? (xx: number) => Math.cos(xx * 4 * Math.PI) : (xx: number) => (xx < XS ? 0 : Math.exp(-(xx - XS) / TAU));
  const fi = wToku ? fFi(x) : ac ? 0.7 : 1;
  const blask = ac ? clamp(0.25 + 0.75 * Math.sqrt(clamp(u2 / 230, 0, 1)), 0, 1) : wToku ? fU2(x) : 0;

  const waski = W < 640;
  const Wc = Math.min(W, 660);
  const X0 = (W - Wc) / 2;
  const cx = X0 + Wc / 2;
  const hw = waski ? 82 : 112;
  const tel = H < 450;
  const th = tel ? 26 : 30;
  const yT0 = tel ? 44 : 52;
  const yT1 = tel ? 150 : 190;
  const legL = cx - hw + th / 2;
  const legR = cx + hw - th / 2;
  const sx = X0 + (waski ? 34 : 60);
  const lx = X0 + Wc - (waski ? 34 : 60);
  const ym = (yT0 + yT1) / 2;
  const fs = waski ? 14.5 : 15.5;

  const pY = tel ? 206 : 276;
  const pA = tel ? 24 : 34;
  const p1 = { x0: X0 + 16, x1: cx - 14 };
  const p2 = { x0: cx + 14, x1: X0 + Wc - 16 };
  const xa = wToku ? x : 1;

  const liczby: Linia[] = ac
    ? [
        { t: `na każdy zwój: U₁/n₁ = ${fmt(u1, 0)} V / ${calk(n1)} = ${fmt(u1 / n1, 3)} V`, c: F.muted },
        { t: `U₂ = U₁·n₂/n₁ = ${fmt(u1, 0)} V · ${calk(n2)}/${calk(n1)} = ${fmt(u2, u2 < 100 ? 1 : 0)} V`, c: F.accent, b: true },
        ...(bilans
          ? [
              { t: `I₂ = ${fmt(i2, 1)} A  →  I₁ = I₂·n₂/n₁ = ${fmt(i2 * k, i2 * k < 1 ? 3 : 1)} A`, c: F.text },
              { t: `P₁ = U₁·I₁ = ${fmt(u1 * i2 * k, 1)} W = U₂·I₂ = P₂`, c: F.text },
            ]
          : []),
      ]
    : [
        { t: `źródło stałe: U₁ = ${fmt(udc, 0)} V`, c: F.muted },
        { t: "Φ przestaje się zmieniać: ΔΦ/Δt = 0", c: F.violet },
        { t: "U₂ = 0 V (impuls tylko przy włączaniu)", c: F.accent, b: true },
      ];

  const chevron = (px: number, py: number, dir: number) => <path d={`M${px - 6 * dir},${py - 6} L${px + 6 * dir},${py} L${px - 6 * dir},${py + 6}`} fill="none" stroke={F.violet} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />;
  const kier = fi >= 0 ? 1 : -1;

  return (
    <>
      <SvgPart id="rdzen" anchor={[cx, yT0 - 2]}>
        <path
          d={`M${cx - hw},${yT0} h${2 * hw} v${yT1 - yT0} h${-2 * hw} Z M${cx - hw + th},${yT0 + th} v${yT1 - yT0 - 2 * th} h${2 * hw - 2 * th} v${-(yT1 - yT0 - 2 * th)} Z`}
          fill="#3b3d57"
          fillRule="evenodd"
          stroke={F.metal}
          strokeWidth={1.2}
        />
        <g opacity={0.2 + 0.8 * Math.abs(fi)}>
          {chevron(cx - 26, yT0 + th / 2, kier)}
          {chevron(cx + 26, yT0 + th / 2, kier)}
          {chevron(cx - 26, yT1 - th / 2, -kier)}
          {chevron(cx + 26, yT1 - th / 2, -kier)}
        </g>
        <T x={cx} y={ym + 6} anchor="middle" c={F.violet} size={fs} b>
          {ac ? "Φ zmienny" : wToku && x < XS + 3 * TAU ? "Φ narasta" : "Φ stały"}
        </T>
      </SvgPart>

      <SvgPart id="uzwojenie-pierwotne" anchor={[legL - 30, yT0 + 18]}>
        <Zwoje x={legL} y0={yT0 + th + 4} y1={yT1 - th - 4} n={n1} th={th} color={F.copper} />
        <T x={legL} y={yT0 - 14} anchor="middle" c={F.copper} size={fs} b>
          {`n₁ = ${calk(n1)}`}
        </T>
      </SvgPart>
      <SvgPart id="uzwojenie-wtorne" anchor={[legR + 30, yT0 + 18]}>
        <Zwoje x={legR} y0={yT0 + th + 4} y1={yT1 - th - 4} n={n2} th={th} color={F.copper} />
        <T x={legR} y={yT0 - 14} anchor="middle" c={F.copper} size={fs} b>
          {`n₂ = ${calk(n2)}`}
        </T>
      </SvgPart>

      <SvgPart id="zrodlo-napiecia" anchor={[sx, ym - 34]}>
        <path d={`M${sx},${ym - 20} V${yT0 + th + 8} H${legL - th / 2 - 8} M${sx},${ym + 20} V${yT1 - th - 8} H${legL - th / 2 - 8}`} fill="none" stroke={F.metal} strokeWidth={2} />
        <circle cx={sx} cy={ym} r={20} fill={F.ink} stroke={F.metal} strokeWidth={2} />
        {ac ? (
          <path d={`M${sx - 11},${ym} q5.5,-11 11,0 t11,0`} fill="none" stroke={F.text} strokeWidth={2.2} />
        ) : (
          <path d={`M${sx - 9},${ym - 5} h18 M${sx - 5},${ym + 5} h10`} fill="none" stroke={F.text} strokeWidth={2.6} />
        )}
        <T x={sx} y={yT1 + 4} anchor="middle" c={F.text} size={fs}>
          {ac ? `${fmt(u1, 0)} V ~` : `${fmt(udc, 0)} V =`}
        </T>
      </SvgPart>

      <SvgPart id="odbiornik" anchor={[lx, ym - 34]}>
        <path d={`M${lx},${ym - 18} V${yT0 + th + 8} H${legR + th / 2 + 8} M${lx},${ym + 18} V${yT1 - th - 8} H${legR + th / 2 + 8}`} fill="none" stroke={F.metal} strokeWidth={2} />
        <circle cx={lx} cy={ym} r={26} fill={F.light} opacity={0.3 * blask} />
        <circle cx={lx} cy={ym} r={18} fill={blask > 0.02 ? F.light : F.ink} fillOpacity={blask > 0.02 ? 0.25 + 0.75 * blask : 1} stroke={F.metal} strokeWidth={2} />
        <path d={`M${lx - 7},${ym + 6} l4,-12 l3,10 l3,-10 l4,12`} fill="none" stroke={blask > 0.5 ? F.ink : F.muted} strokeWidth={1.5} />
        <T x={lx} y={yT1 + 4} anchor="middle" c={F.accent} size={fs} b>
          {`${fmt(wToku && !ac ? udc * k * fU2(x) : u2, u2 < 100 ? 1 : 0)} V`}
        </T>
      </SvgPart>

      {/* wykresy: strumień i napięcie wtórne */}
      {(
        [
          { p: p1, fn: fFi, c: F.violet, tyt: "strumień w rdzeniu Φ(t)" },
          { p: p2, fn: fU2, c: F.accent, tyt: "napięcie wtórne u₂(t)" },
        ] as const
      ).map(({ p, fn, c, tyt }, i) => (
        <g key={i}>
          <T x={p.x0} y={pY - pA - 14} c={c} size={13.5} b>
            {tyt}
          </T>
          <line x1={p.x0} y1={pY} x2={p.x1} y2={pY} stroke={F.muted} strokeWidth={1} />
          <line x1={p.x0} y1={pY - pA - 4} x2={p.x0} y2={pY + pA + 4} stroke={F.muted} strokeWidth={1} />
          {wToku && <path d={krzywa(fn, 0, 1, p.x0, p.x1, pY, pA)} fill="none" stroke={F.line} strokeWidth={1.5} />}
          <path d={krzywa(fn, 0, xa, p.x0, p.x1, pY, pA)} fill="none" stroke={c} strokeWidth={2.6} strokeLinejoin="round" />
          {wToku && <circle cx={p.x0 + (p.x1 - p.x0) * x} cy={pY - pA * fn(x)} r={5} fill={c} />}
          {!ac && (
            <T x={p.x0 + (p.x1 - p.x0) * XS} y={pY + pA + 18} anchor="middle" c={F.dim} size={13}>
              włączenie
            </T>
          )}
        </g>
      ))}
      <Lines x={X0 + 16} y={pY + pA + (tel ? 44 : 46)} size={waski ? 14 : fs} lines={liczby} />
    </>
  );
}

/* ───────────────────────── linia przesyłowa ───────────────────────── */

function moc(w: number): string {
  if (w >= 1e6) return `${fmt(w / 1e6, w % 1e6 === 0 ? 0 : 2)} MW`;
  if (w >= 1e3) return `${(w / 1e3).toLocaleString("pl-PL", { maximumFractionDigits: 2 })} kW`;
  return `${fmt(w, w % 1 === 0 ? 0 : 1)} W`;
}
function procent(p: number): string {
  if (p >= 10) return `${fmt(p, 0)}%`;
  if (p >= 0.1) return `${fmt(p, 1)}%`;
  const d = Math.min(6, Math.ceil(-Math.log10(p)) + 2);
  return `${p.toLocaleString("pl-PL", { maximumFractionDigits: d })}%`;
}

function LiniaPrzesylowa({ W, H }: { W: number; H: number }) {
  const U = Math.max(0.1, Number(useSceneValue("napiecie", 2)) || 2); // kV
  const P = (Number(useSceneValue("moc", 1)) || 1) * 1e6; // W
  const R = Number(useSceneValue("opor", 2)) || 2;
  const baza = Number(useSceneValue("baza", 2)) || 2;

  const I = P / (U * 1000);
  const straty = Math.min(P, I * I * R);
  const fr = straty / P;
  const razy = (U / baza) ** 2;

  const waski = W < 640;
  const Wc = Math.min(W, 700);
  const X0 = (W - Wc) / 2;
  const fs = waski ? 14.5 : 15.5;
  const bw = waski ? 86 : 96;
  const xL = X0 + 14;
  const xR = X0 + Wc - 14 - bw;
  const yTop = 70;
  const yW1 = 96;
  const yW2 = 128;
  const cieplo = Math.pow(fr, 0.3);
  const gr = clamp(1.5 + 2.2 * Math.log10(Math.max(1, I)), 1.5, 9);
  const xb0 = X0 + 16;
  const xb1 = X0 + Wc - 16;
  const tel = H < 450;
  const yB = tel ? 204 : 214;
  const wStr = Math.max(fr > 0 ? 2 : 0, (xb1 - xb0) * fr);

  const liczby: Linia[] = [
    { t: `I = P/U = ${calk(P)} W / ${calk(U * 1000)} V = ${fmt(I, I % 1 === 0 ? 0 : 1)} A`, c: F.text },
    { t: `straty: I²·R = (${fmt(I, I % 1 === 0 ? 0 : 1)} A)² · ${fmt(R, 0)} Ω = ${calk(straty)} W`, c: F.hot, b: true },
    { t: `czyli ${procent(fr * 100)} przesyłanej mocy`, c: F.hot },
    ...(Math.abs(U - baza) > 1e-9
      ? [{ t: `U ${fmt(U / baza, U % baza === 0 ? 0 : 1)}× wyższe → straty ${calk(razy)}× mniejsze`, c: F.accent }]
      : [{ t: "podnieś napięcie i porównaj straty", c: F.muted }]),
  ];

  return (
    <>
      <T x={X0 + Wc / 2} y={36} anchor="middle" c={F.muted} size={fs} b>
        {`Ta sama moc P = ${moc(P)}, ta sama linia R = ${fmt(R, 0)} Ω`}
      </T>
      <SvgPart id="linia" anchor={[X0 + Wc / 2, yW1 - 18]}>
        <line x1={xL + bw} y1={yW1} x2={xR} y2={yW1} stroke={F.hot} strokeWidth={14} opacity={0.35 * cieplo} strokeLinecap="round" />
        <line x1={xL + bw} y1={yW2} x2={xR} y2={yW2} stroke={F.hot} strokeWidth={14} opacity={0.35 * cieplo} strokeLinecap="round" />
        <line x1={xL + bw} y1={yW1} x2={xR} y2={yW1} stroke={F.metal} strokeWidth={2.5} />
        <line x1={xL + bw} y1={yW2} x2={xR} y2={yW2} stroke={F.metal} strokeWidth={2.5} />
        <Strzalka from={{ x: X0 + Wc / 2 - 36, y: yW1 + 16 }} to={{ x: X0 + Wc / 2 + 36, y: yW1 + 16 }} color={F.accent} width={gr} />
        <T x={X0 + Wc / 2} y={yW2 + 26} anchor="middle" c={F.accent} size={fs} b>
          {`I = ${fmt(I, I % 1 === 0 ? 0 : 1)} A`}
        </T>
      </SvgPart>
      <SvgPart id="elektrownia" anchor={[xL + bw / 2, yTop - 12]}>
        <rect x={xL} y={yTop} width={bw} height={84} rx={8} fill={F.panel} stroke={F.metal} strokeWidth={1.5} />
        <T x={xL + bw / 2} y={yTop + 34} anchor="middle" c={F.text} size={13.5}>
          elektrownia
        </T>
        <T x={xL + bw / 2} y={yTop + 58} anchor="middle" c={F.light} size={fs} b>
          {`${calk(U)} kV`}
        </T>
      </SvgPart>
      <SvgPart id="miasto" anchor={[xR + bw / 2, yTop - 12]}>
        <rect x={xR} y={yTop} width={bw} height={84} rx={8} fill={F.panel} stroke={F.metal} strokeWidth={1.5} />
        <T x={xR + bw / 2} y={yTop + 34} anchor="middle" c={F.text} size={13.5}>
          miasto
        </T>
        <T x={xR + bw / 2} y={yTop + 58} anchor="middle" c={F.accent} size={fs} b>
          {moc(P - straty)}
        </T>
      </SvgPart>
      <SvgPart id="straty" anchor={[xb1 - 10, yB - 14]}>
        <rect x={xb0} y={yB} width={xb1 - xb0} height={30} rx={6} fill={F.accent} opacity={0.85} />
        <rect x={xb1 - wStr} y={yB} width={wStr} height={30} rx={wStr > 12 ? 6 : 1} fill={F.hot} />
        <T x={xb0} y={yB + 52} c={F.accent} size={fs}>
          {`dociera: ${moc(P - straty)}`}
        </T>
        <T x={xb1} y={yB + 52} anchor="end" c={F.hot} size={fs}>
          {`ciepło w przewodach: ${moc(straty)}`}
        </T>
      </SvgPart>
      <Lines x={xb0} y={yB + (tel ? 92 : 96)} size={waski ? 14 : fs} lines={liczby} gap={tel ? 22 : 26} />
    </>
  );
}

export default function PradnicaITransformator() {
  const trybIn = useSceneValue<string>("tryb", "pradnica");
  const tryb = trybIn === "transformator" || trybIn === "linia" ? trybIn : "pradnica";
  const { ref: svgRef, W, H } = useKadr();
  const opis = tryb === "pradnica" ? "Prądnica i wykres napięcia przemiennego" : tryb === "transformator" ? "Transformator: uzwojenia, rdzeń i napięcie wtórne" : "Straty w linii przesyłowej przy różnym napięciu";
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {tryb === "pradnica" && <Pradnica W={W} H={H} />}
      {tryb === "transformator" && <Transformator W={W} H={H} />}
      {tryb === "linia" && <LiniaPrzesylowa W={W} H={H} />}
    </SvgStage>
  );
}
