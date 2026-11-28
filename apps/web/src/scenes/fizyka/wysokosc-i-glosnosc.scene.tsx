/**
 * Laboratorium wysokości i głośności dźwięku (SVG). Dwa tryby (parametr `tryb`):
 *
 * tryb: "fala" – drgające źródło (struna albo kamerton), wykres fali i pasek cząsteczek powietrza pod wykresem (grzbiet wykresu leży
 *   dokładnie nad zagęszczeniem). Dwa niezależne suwaki: częstotliwość (odstęp zagęszczeń, rytm źródła, wskaźnik
 *   „niski – wysoki”) i amplituda (siła zagęszczeń, wysokość grzbietów, wskaźnik „cichy – głośny”).
 *   Elementy (id → YAML `parts`): "zrodlo", "wykres", "powietrze", "amplituda" (klamra A), "dlugosc-fali" (klamra λ),
 *     "wysokosc", "glosnosc" (wskaźniki).
 *   Stan: czestotliwosc (220–680 Hz, 440), amplituda (0–100%, 50), gra (bool, false – źródło drga),
 *     zrodlo ("kamerton" | "struna"; kamerton maleje, a struna skraca się pod palcem, gdy rośnie częstotliwość),
 *     klamry ("obie" | "A" | "lambda" | "brak"), wskazniki ("oba" | "wysokosc" – bez wskaźnika głośności).
 *   `gra` scena sama włącza po ruszeniu suwaka i wyłącza po 30 s bez zmian (woła `setValue`) – trzymaj je w `controls`.
 *
 * tryb: "butelki" – trzy jednakowe butelki A, B, C z wodą; dwa sposoby grania: stuknięcie łyżeczką (drga szkło
 *   z wodą) i dmuchnięcie w szyjkę (drga słup powietrza). Kolejność tonów odwraca się.
 *   Elementy: "butelka", "woda", "slup-powietrza", "sposob" (łyżeczka / strumień powietrza), "skala".
 *   Stan: sposob ("stuknij" | "dmuchnij"), wodaA, wodaB, wodaC (10–90%, domyślnie 20, 50, 80),
 *     graj ("" | "A" | "CBA"… – tylko `state` kroku: wymienione butelki drgają po kolei po wejściu w krok, bez dźwięku),
 *     skala (bool, true – skala „niżej – wyżej” i częstotliwości na przyciskach; false = zagadka bez podpowiedzi),
 *     codrga (bool, true – limonkowe oznaczenie tego, co drga, i podpis nad butelkami).
 *
 * Dźwięk: przycisk w scenie (domyślnie wyłączony). W trybie „fala” cichy ton o wybranej częstotliwości i głośności,
 * w trybie „butelki” krótka nuta po kliknięciu „▶”.
 *
 * Fizyka i umowności:
 *  - pasek to 3 m powietrza, fala biegnie 340 m/s; ruch zwolniony 340 razy (na ekranie 1 m w 1 s), więc
 *    długość fali na pasku to naprawdę λ = v/f (440 Hz → 0,77 m; 680 Hz → 0,50 m). Klamra λ MIERZY odstęp grzbietów.
 *  - suwak amplitudy ustawia amplitudę FALI (względne zagęszczenie, najwyżej 0,6); wychylenie cząsteczek wynosi wtedy
 *    A·λ/2π, czyli przy tej samej głośności niski ton kołysze cząsteczkami szerzej. Źródło jest narysowane umownie
 *    (osobna skala): jego wychylenie zależy tylko od suwaka amplitudy – tak jak w lekcji „mocniej szarpnięta struna”.
 *  - struna: f ~ 1/długość (220 Hz – cała struna, 440 Hz – połowa); kamerton: f ~ 1/długość².
 *  - butelki (liczby orientacyjne, model butelki 0,5 l): dmuchanie – rezonator Helmholtza, f = 190 Hz/√(1 − w);
 *    stukanie – szkło obciążone wodą, f = 1600 Hz/√(1 + 3w); w – część wysokości butelki zajęta przez wodę.
 */
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { Historia, KROK, PrzyciskDzwieku, logiczna, rozsyp, useTakt, useTon } from "./dzwonek-pod-kloszem-wspolne";

const H = 460;
const F_MIN = 220;
const F_MAX = 680;
const V_DZW = 340; // m/s
const PASEK_M = 3; // m powietrza na pasku
const ZWOLNIENIE = 340; // ruch zwolniony tyle razy: 1 m na ekranie w 1 s
const SCISK_MAX = 0.6; // względne zagęszczenie przy amplitudzie 100%
const BEZCZYNNOSC = 30;
const NG = 120; // próbek wykresu
const FAZA0 = 1.1;

/* ═════════════════════════ tryb „fala” ═════════════════════════ */

function Fala() {
  const scene = useScene();
  const f = clamp(Number(useSceneValue<unknown>("czestotliwosc", 440)) || 440, F_MIN, F_MAX);
  const amp = clamp(Number(useSceneValue<unknown>("amplituda", 50)) || 0, 0, 100);
  const gra = logiczna(useSceneValue<unknown>("gra", false));
  const struna = String(useSceneValue<unknown>("zrodlo", "kamerton")) === "struna";
  const klamry = String(useSceneValue<unknown>("klamry", "obie"));
  const obaWsk = String(useSceneValue<unknown>("wskazniki", "oba")) !== "wysokosc";
  const still = scene.motion === 0;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 720, 560);
  const pp = size.w && size.h ? Math.min(size.w / W, size.h / H) : 1;
  const fsS = clamp(13 / pp, 13, 21);
  const fsM = clamp(16 / pp, 16, 25);
  const btnH = clamp(40 / pp, 40, 64);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  /* układ */
  const g = useMemo(() => {
    const gx0 = 104;
    const gx1 = W - 12;
    const rowL = fsS + 12; // wiersz na klamrę λ
    const mRow = Math.max(fsS + 16, 40); // wiersz wskaźnika
    const my2 = H - 10 - mRow / 2;
    const my1 = obaWsk ? my2 - mRow : my2;
    // miejsce między górnym wierszem a wskaźnikami dzielimy na wykres i pasek; nadmiar – po równo nad i pod
    const top = btnH + 16;
    const avail = my1 - mRow / 2 - 8 - top;
    const strip = clamp(avail * 0.4, 84, 150);
    const AMP = Math.min(62, (avail - rowL - strip - 24) / 2); // wysokość grzbietu przy 100%
    const gy0 = top + Math.max(0, (avail - (rowL + 2 * AMP + 18 + strip)) / 2);
    const mid = gy0 + rowL + AMP + 4;
    const sy0 = mid + AMP + 14;
    const sy1 = sy0 + strip; // dół paska
    const perM = (gx1 - gx0) / PASEK_M;
    const V = perM; // jednostek na sekundę (1 m/s na ekranie)
    const cell = clamp(perM * (V_DZW / F_MAX) / 5.6, 8, 12);
    const pts = rozsyp(gx0 + 2, gx1 - 2, sy0 + 4, sy1 - 4, cell, 5).map((k) => ({ x: k.x, y: k.y, delay: (k.x - gx0) / V }));
    return { gx0, gx1, rowL, gy0, mRow, my1, my2, sy0, sy1, AMP, mid, perM, V, pts, r: cell * 0.25 };
  }, [W, fsS, btnH, obaWsk]);
  const { gx0, gx1, gy0, sy0, sy1, AMP, mid, perM, V, pts } = g;
  const AK = (SCISK_MAX * amp) / 100;
  const omT = (2 * Math.PI * f) / ZWOLNIENIE;
  const lambdaM = V_DZW / f;

  const sim = useRef({ src: new Historia(), phase: 0, ak: 0, om: omT, d: 0, acc: 0, quiet: 99, idle: 0 }).current;
  const [dzwiek, setDzwiek] = useState(false);
  const ton = useTon("czysty");

  const els = useRef<(SVGCircleElement | null)[]>([]);
  const bandEls = useRef<(SVGRectElement | null)[]>([]);
  const curveEl = useRef<SVGPathElement>(null);
  const guideEl = useRef<SVGPathElement>(null);
  const brA = useRef<SVGGElement>(null);
  const brAline = useRef<SVGPathElement>(null);
  const brAtext = useRef<SVGTextElement>(null);
  const brL = useRef<SVGGElement>(null);
  const brLline = useRef<SVGPathElement>(null);
  const brLtext = useRef<SVGTextElement>(null);
  const srcMove = useRef<SVGPathElement>(null);
  const srcMove2 = useRef<SVGPathElement>(null);
  const cArr = useRef(new Float32Array(NG + 1)).current;

  const skalaPaska = useRef(perM);
  useEffect(() => {
    if (skalaPaska.current === perM) return;
    skalaPaska.current = perM;
    sim.src.clear();
    sim.ak = 0;
    sim.phase = 0;
    sim.quiet = 99;
  }, [perM, sim]);

  // ruszenie suwaka samo włącza źródło (ale nie wtedy, gdy suwak przestawił krok przewodnika)
  const stepAt = useRef(0);
  const bylo = useRef({ f, amp });
  useEffect(() => {
    stepAt.current = performance.now();
  }, [scene.step]);
  useEffect(() => {
    if (bylo.current.f === f && bylo.current.amp === amp) return;
    bylo.current = { f, amp };
    sim.idle = 0;
    if (!gra && amp > 0 && performance.now() - stepAt.current > 600) scene.setValue("gra", true);
  }, [f, amp]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    sim.idle = 0;
  }, [gra, scene.step, scene.active, sim]);

  /* kształt źródła */
  const sx = 53; // oś kolumny źródła
  const sTop = gy0 + 6;
  const sBot = sy1 - 4;
  const strunaL = sBot - 10 - (sTop + 8);
  const yFinger = sBot - 10 - strunaL * (F_MIN / f);
  const prong = Math.min(sBot - sTop - 62, 170) * Math.sqrt(F_MIN / f);
  const yBase = sBot - 50;
  const EXC = struna ? 15 : 7; // wychylenie źródła przy amplitudzie 100% (umowna, osobna skala)
  const srcPath = (d: number): [string, string] => {
    const e = d * EXC;
    if (struna) return [`M${sx},${yFinger} Q${sx + 2 * e},${(yFinger + sBot - 10) / 2} ${sx},${sBot - 10}`, ""];
    // kamerton: ramiona rozchylają się i schodzą jednocześnie (ruch symetryczny)
    const yt = yBase - prong;
    const ym = yBase - prong * 0.45;
    return [`M${sx + 13},${yBase} Q${sx + 13},${ym} ${sx + 13 + e},${yt}`, `M${sx - 13},${yBase} Q${sx - 13},${ym} ${sx - 13 - e},${yt}`];
  };

  const krok = () => {
    const s = sim;
    s.om += (omT - s.om) * (1 - Math.exp(-8 * KROK));
    s.ak += ((gra ? AK : 0) - s.ak) * (1 - Math.exp(-5 * KROK));
    if (gra || s.ak > 0.002) s.phase += s.om * KROK;
    else s.phase = 0;
    const sn = Math.sin(s.phase);
    s.src.push(((s.ak * V) / s.om) * sn);
    s.d = (s.ak / SCISK_MAX) * sn;
    s.quiet = s.ak > 0.004 ? 0 : s.quiet + KROK;
  };

  const draw = () => {
    const s = sim;
    const a0 = (AK * V) / omT;
    const dAt = (x: number) => (still ? (gra ? a0 * Math.sin(FAZA0 - (omT * (x - gx0)) / V) : 0) : s.src.at((x - gx0) / V));
    for (let i = 0; i < pts.length; i++) {
      const q = pts[i]!;
      els.current[i]?.setAttribute("cx", (q.x + dAt(q.x)).toFixed(2));
    }
    // wykres: względne zagęszczenie −∂s/∂x liczone z tych samych przesunięć, które widać na pasku
    const dx = (gx1 - gx0) / NG;
    const e = 2;
    let path = "";
    let cMax = 0;
    for (let i = 0; i <= NG; i++) {
      const x = gx0 + i * dx;
      const xa = Math.max(gx0, x - e); // przy samym źródle różnica jednostronna
      const c = -(dAt(xa + 2 * e) - dAt(xa)) / (2 * e);
      cArr[i] = c;
      if (c > cMax) cMax = c;
      path += `${i ? "L" : "M"}${x.toFixed(1)},${(mid - (c / SCISK_MAX) * AMP).toFixed(1)}`;
    }
    curveEl.current?.setAttribute("d", path);
    const nb = NG / 2;
    for (let j = 0; j < nb; j++) {
      const c = (cArr[2 * j]! + cArr[2 * j + 1]! * 2 + cArr[2 * j + 2]!) / 4;
      bandEls.current[j]?.setAttribute("fill-opacity", (clamp(c / SCISK_MAX, 0, 1.2) * 0.34).toFixed(3));
    }
    // grzbiety (zagęszczenia): dwa pierwsze od lewej
    const tops: number[] = [];
    for (let i = 2; i < NG - 1 && tops.length < 2; i++) {
      const c = cArr[i]!;
      if (c > 0.55 * cMax && c > 0.02 && c >= cArr[i - 1]! && c > cArr[i + 1]!) {
        const den = cArr[i - 1]! - 2 * c + cArr[i + 1]!;
        tops.push(gx0 + (i + (den !== 0 ? (0.5 * (cArr[i - 1]! - cArr[i + 1]!)) / den : 0)) * dx);
        i += 4;
      }
    }
    const x1 = tops[0];
    const x2 = tops[1];
    const yTop = mid - (cMax / SCISK_MAX) * AMP;
    let guides = "";
    for (const x of tops) guides += `M${x.toFixed(1)},${yTop.toFixed(1)} V${sy1 - 2}`;
    guideEl.current?.setAttribute("d", guides);
    const showA = (klamry === "obie" || klamry === "A") && x1 !== undefined && mid - yTop > 9;
    if (brA.current) {
      const o = showA ? clamp((x1! - gx0 - 6) / 14, 0, 1) : 0;
      brA.current.setAttribute("opacity", o.toFixed(2));
      if (showA) {
        const x = x1!;
        brAline.current?.setAttribute("d", `M${x.toFixed(1)},${mid} V${yTop.toFixed(1)} M${(x - 5).toFixed(1)},${(yTop + 6).toFixed(1)} L${x.toFixed(1)},${yTop.toFixed(1)} L${(x + 5).toFixed(1)},${(yTop + 6).toFixed(1)} M${(x - 5).toFixed(1)},${mid} H${(x + 5).toFixed(1)}`);
        brAtext.current?.setAttribute("x", (x + 9).toFixed(1));
        brAtext.current?.setAttribute("y", ((mid + yTop) / 2).toFixed(1));
      }
    }
    const showL = (klamry === "obie" || klamry === "lambda") && x1 !== undefined && x2 !== undefined;
    if (brL.current) {
      const o = showL ? Math.min(clamp((x1! - gx0 - 6) / 14, 0, 1), clamp((gx1 - x2! - 3) / 12, 0, 1)) : 0;
      brL.current.setAttribute("opacity", o.toFixed(2));
      if (showL) {
        const y = gy0 + g.rowL - 4;
        brLline.current?.setAttribute("d", `M${x1!.toFixed(1)},${y + 7} V${y} H${x2!.toFixed(1)} V${y + 7}`);
        const t = brLtext.current;
        if (t) {
          const half = fsS * 3.2;
          t.setAttribute("x", clamp((x1! + x2!) / 2, gx0 + half, gx1 - half).toFixed(1));
          const txt = `λ = ${fmt((x2! - x1!) / perM, 2)} m`;
          if (t.firstChild && t.firstChild.nodeValue !== txt) t.firstChild.nodeValue = txt;
        }
      }
    }
    const [p1, p2] = srcPath(still ? (gra ? (amp / 100) * Math.sin(FAZA0) : 0) : s.d);
    srcMove.current?.setAttribute("d", p1);
    if (p2) srcMove2.current?.setAttribute("d", p2);
    if (dzwiek) ton.ustaw(f, gra ? amp / 100 : 0);
  };

  const tick = (dt: number) => {
    const s = sim;
    s.idle += dt;
    if (gra && s.idle > BEZCZYNNOSC) scene.setValue("gra", false);
    s.acc = Math.min(s.acc + dt, 0.2);
    while (s.acc >= KROK) {
      s.acc -= KROK;
      krok();
    }
    draw();
    const live = gra || s.ak > 0.004 || s.quiet < PASEK_M + 0.6;
    if (!live && dzwiek) ton.cisza();
    return live;
  };
  const visible = useTakt(svgRef, !still, `${gra}|${f}|${amp}|${scene.step}|${perM}|${dzwiek}|${struna}`, tick);
  useLayoutEffect(draw);
  useEffect(() => {
    if (!visible || !dzwiek || !gra) ton.cisza();
  }, [visible, dzwiek, gra, ton]);

  /* wskaźniki */
  const wL = 5 * fsS * 0.56 + 10;
  const wR = 6 * fsS * 0.58 + 10;
  const tx0 = 12 + wL;
  const tx1 = W - 12 - wR;
  const tPitch = Math.log(f / F_MIN) / Math.log(F_MAX / F_MIN);
  const tLoud = amp / 100;
  const meter = (id: string, y: number, t: number, lo: string, hi: string, fill: boolean) => {
    const x = tx0 + t * (tx1 - tx0);
    return (
      <SvgPart id={id} anchor={[tx0 + (tx1 - tx0) * (id === "wysokosc" ? 0.12 : 0.88), y]}>
        <rect x={8} y={y - g.mRow / 2 + 2} width={W - 16} height={g.mRow - 4} fill="transparent" />
        <text x={12} y={y} dominantBaseline="central" fontSize={fsS} fill={F.muted} fontFamily={FONT}>
          {lo}
        </text>
        <text x={W - 12} y={y} dominantBaseline="central" textAnchor="end" fontSize={fsS} fill={F.muted} fontFamily={FONT}>
          {hi}
        </text>
        <line x1={tx0} y1={y} x2={tx1} y2={y} stroke="rgba(255,255,255,0.14)" strokeWidth={6} strokeLinecap="round" />
        {fill && gra && <line x1={tx0} y1={y} x2={x} y2={y} stroke={F.accent} strokeWidth={6} strokeLinecap="round" opacity={0.55} style={{ transition: "all .2s" }} />}
        <circle cx={x} cy={y} r={Math.max(8, fsS * 0.55)} fill={gra ? F.accent : F.ink} stroke={gra ? F.ink : F.muted} strokeWidth={2} style={{ transition: "cx .2s" }} />
      </SvgPart>
    );
  };

  const nb = NG / 2;
  const bw = (gx1 - gx0) / nb;
  const excMax = (amp / 100) * EXC;
  const [rest1, rest2] = srcPath(0);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Dźwięk o częstotliwości ${f} Hz i amplitudzie ${amp}%: długość fali ${fmt(lambdaM, 2)} m. ${gra ? "Źródło drga." : "Źródło w spoczynku."}`}
      onPointerMove={() => {
        sim.idle = 0;
      }}
    >
      <defs>
        <clipPath id={`${uid}-p`}>
          <rect x={gx0} y={sy0} width={gx1 - gx0} height={sy1 - sy0} rx={10} />
        </clipPath>
        <clipPath id={`${uid}-g`}>
          <rect x={gx0} y={gy0} width={gx1 - gx0} height={sy0 - gy0} />
        </clipPath>
      </defs>

      {/* odczyt częstotliwości */}
      <text x={12} y={8 + btnH / 2} dominantBaseline="central" fontSize={fsM} fontWeight={700} fill={F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        f = {f} Hz
      </text>

      {/* ───── źródło ───── */}
      <SvgPart id="zrodlo" anchor={[sx + 26, sTop + 16]}>
        <rect x={8} y={sTop - 4} width={90} height={sBot - sTop + 8} fill="transparent" />
        {struna ? (
          <>
            <rect x={sx - 15} y={sTop} width={30} height={sBot - sTop} rx={7} fill="rgba(255,255,255,0.05)" stroke={F.line} strokeWidth={1} />
            <rect x={sx - 15} y={sTop + 5} width={30} height={5} rx={2} fill={F.metal} opacity={0.8} />
            <rect x={sx - 15} y={sBot - 12} width={30} height={5} rx={2} fill={F.metal} opacity={0.8} />
            <line x1={sx} y1={sTop + 8} x2={sx} y2={yFinger} stroke={F.copper} strokeWidth={2.4} opacity={0.45} />
            {gra && excMax > 0.5 && (
              <path
                d={`M${sx},${yFinger} Q${sx + 2 * excMax},${(yFinger + sBot - 10) / 2} ${sx},${sBot - 10} Q${sx - 2 * excMax},${(yFinger + sBot - 10) / 2} ${sx},${yFinger} Z`}
                fill={F.copper}
                opacity={0.16}
              />
            )}
            <path ref={srcMove} d={rest1} fill="none" stroke={F.copper} strokeWidth={3} strokeLinecap="round" />
            {f > F_MIN + 2 && (
              <g style={{ transition: still ? undefined : "transform .2s" }} transform={`translate(0 ${yFinger})`}>
                <rect x={sx - 44} y={-9} width={50} height={15} rx={7.5} fill="#cdb4a3" stroke={F.ink} strokeWidth={1.2} />
              </g>
            )}
          </>
        ) : (
          <>
            <path d={`M${sx - 13},${yBase} A13,13 0 0 0 ${sx + 13},${yBase}`} fill="none" stroke={F.copper} strokeWidth={7} strokeLinecap="round" />
            <line x1={sx} y1={yBase + 13} x2={sx} y2={sBot - 4} stroke={F.copper} strokeWidth={7} strokeLinecap="round" />
            <circle cx={sx} cy={sBot - 2} r={6} fill={F.copper} />
            <path ref={srcMove} d={rest1} fill="none" stroke={F.copper} strokeWidth={7} strokeLinecap="round" />
            <path ref={srcMove2} d={rest2} fill="none" stroke={F.copper} strokeWidth={7} strokeLinecap="round" />
          </>
        )}
      </SvgPart>

      {/* ───── wykres fali ───── */}
      <SvgPart id="wykres" anchor={[gx1 - 24, mid + AMP * 0.55]}>
        <rect x={gx0} y={mid - AMP - 2} width={gx1 - gx0} height={2 * AMP + 4} fill="transparent" />
        <line x1={gx0} y1={mid} x2={gx1} y2={mid} stroke={F.muted} strokeWidth={1.2} strokeDasharray="4 5" opacity={0.6} />
        <g clipPath={`url(#${uid}-g)`}>
          <path ref={guideEl} d="" stroke={F.accent} strokeWidth={1.2} strokeDasharray="3 5" opacity={0.55} fill="none" />
          <path ref={curveEl} d="" fill="none" stroke={F.accent} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        </g>
      </SvgPart>
      <SvgPart id="amplituda" anchor={[gx0 + (gx1 - gx0) * 0.3, mid - AMP * 0.5]}>
        <g ref={brA} opacity={0}>
          <path ref={brAline} d="" stroke={F.text} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text ref={brAtext} dominantBaseline="central" fontSize={fsM} fontWeight={700} fontStyle="italic" fill={F.text} fontFamily={FONT} paintOrder="stroke" stroke={F.ink} strokeWidth={4}>
            A
          </text>
        </g>
      </SvgPart>
      <SvgPart id="dlugosc-fali" anchor={[gx1 - 20, gy0 + 6]}>
        <g ref={brL} opacity={0}>
          <path ref={brLline} d="" stroke={F.text} strokeWidth={2} fill="none" strokeLinejoin="round" />
          <text ref={brLtext} y={gy0 + g.rowL - 11} textAnchor="middle" fontSize={fsS} fontWeight={600} fill={F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
            λ
          </text>
        </g>
      </SvgPart>

      {/* ───── pasek powietrza ───── */}
      <rect x={gx0} y={sy0} width={gx1 - gx0} height={sy1 - sy0} rx={10} fill="rgba(255,255,255,0.035)" stroke={F.line} strokeWidth={1.2} />
      <SvgPart id="powietrze" anchor={[gx0 + (gx1 - gx0) * 0.5, (sy0 + sy1) / 2]}>
        <g clipPath={`url(#${uid}-p)`}>
          {Array.from({ length: nb }, (_, j) => (
            <rect key={j} ref={(el) => void (bandEls.current[j] = el)} x={gx0 + j * bw} y={sy0} width={bw + 0.5} height={sy1 - sy0} fill={F.accent} fillOpacity={0} />
          ))}
          {pts.map((q, i) => (
            <circle key={i} ref={(el) => void (els.current[i] = el)} cx={q.x} cy={q.y} r={g.r} fill={F.metal} opacity={0.82} />
          ))}
        </g>
      </SvgPart>

      {meter("wysokosc", g.my1, tPitch, "niski", "wysoki", false)}
      {obaWsk && meter("glosnosc", g.my2, tLoud, "cichy", "głośny", true)}

      <PrzyciskDzwieku
        x={W - 10}
        y={8}
        h={btnH}
        fs={fsS}
        on={dzwiek}
        dostepny={ton.dostepny}
        onToggle={() => {
          if (dzwiek) {
            ton.cisza();
            setDzwiek(false);
          } else if (ton.start()) setDzwiek(true);
        }}
      />
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „butelki” ═════════════════════════ */

const LIT = ["A", "B", "C"] as const;
const TRWA = 1.7; // s – tyle drga zagrana butelka
const ODSTEP = 0.85; // s – odstęp przy graniu po kolei

/** Częstotliwość tonu butelki [Hz]; w – część wysokości zajęta przez wodę (0,1–0,9). */
function tonButelki(sposob: string, w: number) {
  return sposob === "dmuchnij" ? 190 / Math.sqrt(1 - w) : 1600 / Math.sqrt(1 + 3 * w);
}

function Butelki() {
  const scene = useScene();
  const sposob = String(useSceneValue<unknown>("sposob", "stuknij")) === "dmuchnij" ? "dmuchnij" : "stuknij";
  const wA = clamp(Number(useSceneValue<unknown>("wodaA", 20)) || 0, 10, 90) / 100;
  const wB = clamp(Number(useSceneValue<unknown>("wodaB", 50)) || 0, 10, 90) / 100;
  const wC = clamp(Number(useSceneValue<unknown>("wodaC", 80)) || 0, 10, 90) / 100;
  const graj = String(useSceneValue<unknown>("graj", ""));
  const skala = useSceneValue<unknown>("skala", true) !== false;
  const coDrga = useSceneValue<unknown>("codrga", true) !== false;
  const still = scene.motion === 0;
  const dm = sposob === "dmuchnij";
  const wody = [wA, wB, wC];
  const tony = wody.map((w) => tonButelki(sposob, w));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 720, 560);
  const pp = size.w && size.h ? Math.min(size.w / W, size.h / H) : 1;
  const fsS = clamp(13 / pp, 13, 21);
  const fsM = clamp(16 / pp, 16, 25);
  const btnH = clamp(40 / pp, 40, 64);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  /* układ */
  const yLab = 8 + btnH + fsS + 6;
  const y0 = yLab + 16; // wylot szyjki
  const yScale = H - 12 - Math.max(fsS, 16);
  const btnY = yScale - Math.max(fsS, 16) - 10 - btnH;
  const yb = btnY - 10; // dno
  const yn = y0 + (yb - y0) * 0.22; // koniec szyjki
  const ys = y0 + (yb - y0) * 0.34; // koniec ramion
  const BW = Math.min(40, W * 0.085);
  const NW = BW * 0.36;
  const cxs = [W / 6 + 2, W / 2, (5 * W) / 6 - 8];
  const yWater = (w: number) => yb - w * (yb - ys);
  const shape = (cx: number) =>
    `M${cx - NW},${y0} V${yn} C${cx - NW},${yn + 14} ${cx - BW},${ys - 16} ${cx - BW},${ys} V${yb - 10} Q${cx - BW},${yb} ${cx - BW + 10},${yb} H${cx + BW - 10} Q${cx + BW},${yb} ${cx + BW},${yb - 10} V${ys} C${cx + BW},${ys - 16} ${cx + NW},${yn + 14} ${cx + NW},${yn} V${y0}`;

  const dots = useMemo(
    () =>
      cxs.map((cx, i) =>
        rozsyp(cx - BW + 4, cx + BW - 4, y0 + 5, yb - 5, 10.5, 41 + i).filter((k) => {
          const hw = k.y < yn ? NW - 4 : k.y < ys ? NW - 4 + ((BW - NW) * (k.y - yn)) / (ys - yn) - 3 : BW - 5;
          return Math.abs(k.x - cx) < hw;
        }),
      ),
    [W, y0, yb, yn, ys, BW, NW], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const [dzwiek, setDzwiek] = useState(false);
  const ton = useTon("czysty");
  const clock = useRef(0);
  const plays = useRef<(number | null)[]>([null, null, null]);
  const [kick, setKick] = useState(0);
  // granie A, B, C po kolei – w trakcie przycisk zmienia się w „stop”
  const [seqOn, setSeqOn] = useState(false);
  const seqRef = useRef(false);
  const glassEl = useRef<(SVGGElement | null)[]>([]);
  const toolEl = useRef<(SVGGElement | null)[]>([]);
  const markEl = useRef<(SVGGElement | null)[]>([]);
  const dotEl = useRef<(SVGCircleElement | null)[][]>([[], [], []]);

  const zagraj = (ktore: number[], glos: boolean) => {
    ktore.forEach((i, k) => {
      plays.current[i] = clock.current + k * ODSTEP + 0.1;
      if (glos && dzwiek) ton.nuta(tony[i]!, dm ? "dmuch" : "stuk", k * ODSTEP + 0.1);
    });
    setKick((n) => n + 1);
  };
  // krok przewodnika może zagrać butelki (sam obraz, bez dźwięku)
  useEffect(() => {
    plays.current = [null, null, null];
    if (graj && !still) zagraj([...graj].map((c) => LIT.indexOf(c as "A")).filter((i) => i >= 0), false);
    else setKick((n) => n + 1);
  }, [scene.step, graj, sposob]); // eslint-disable-line react-hooks/exhaustive-deps

  const draw = () => {
    for (let i = 0; i < 3; i++) {
      const t0 = plays.current[i];
      const tau = t0 === null || t0 === undefined ? -1 : clock.current - t0;
      const on = tau >= 0 && tau < TRWA;
      const fv = tony[i]! / (dm ? 150 : 420); // drgania w zwolnieniu
      const env = !on ? 0 : dm ? Math.min(1, tau / 0.12, (TRWA - tau) / 0.3) : Math.exp(-tau / 0.5) * Math.min(1, (TRWA - tau) / 0.2);
      const osc = env * Math.sin(2 * Math.PI * fv * tau);
      const cx = cxs[i]!;
      const yw = yWater(wody[i]!);
      // stukanie: szkło z wodą wygina się na boki; dmuchanie: powietrze kołysze się w górę i w dół (najmocniej przy wylocie)
      glassEl.current[i]?.setAttribute("transform", dm ? "" : `translate(${cx} 0) scale(${(1 + 0.05 * osc).toFixed(4)} 1) translate(${-cx} 0)`);
      const list = dotEl.current[i]!;
      const ds = dots[i]!;
      for (let k = 0; k < ds.length; k++) {
        const q = ds[k]!;
        const el = list[k];
        if (!el) continue;
        const prof = dm ? clamp((yw - q.y) / (yw - y0), 0, 1) : 0;
        el.setAttribute("cy", (q.y - 8 * osc * prof).toFixed(2));
      }
      const tool = toolEl.current[i];
      if (tool) {
        if (dm) tool.setAttribute("opacity", (0.35 + 0.65 * env).toFixed(2));
        else {
          const hit = t0 === null || t0 === undefined ? 0 : clamp(1 - Math.abs(clock.current - t0 + 0.02) / 0.1, 0, 1);
          tool.setAttribute("transform", `rotate(${(9 - 9 * hit).toFixed(2)} ${cx + BW + 26} ${(ys + yb) / 2 + 46})`);
        }
      }
      markEl.current[i]?.setAttribute("transform", `scale(${(1 + 0.3 * env).toFixed(3)})`);
    }
  };
  const tick = (dt: number) => {
    clock.current += dt;
    draw();
    const dalej = plays.current.some((t0) => t0 !== null && clock.current - t0 < TRWA + 0.1);
    if (!dalej && seqRef.current) {
      seqRef.current = false;
      setSeqOn(false);
    }
    return dalej;
  };
  const zagrajPoKolei = () => {
    zagraj([0, 1, 2], true);
    if (!still) {
      seqRef.current = true;
      setSeqOn(true);
    }
  };
  const zatrzymaj = () => {
    plays.current = [null, null, null];
    ton.zgasNuty();
    seqRef.current = false;
    setSeqOn(false);
    setKick((n) => n + 1);
    draw();
  };
  useTakt(svgRef, !still, `${kick}|${sposob}`, tick);
  useLayoutEffect(draw);

  /* skala wysokości tonu – w obrębie bieżącego sposobu grania */
  const fLo = Math.min(tonButelki(sposob, 0.1), tonButelki(sposob, 0.9));
  const fHi = Math.max(tonButelki(sposob, 0.1), tonButelki(sposob, 0.9));
  const wLab = 5 * fsS * 0.56 + 12;
  const kx0 = 12 + wLab + 14;
  const kx1 = W - 12 - wLab - 14;
  const mr = Math.max(11, fsS * 0.74);
  const mx = tony.map((t) => kx0 + (Math.log(t / fLo) / Math.log(fHi / fLo)) * (kx1 - kx0));
  // znaczniki o tym samym tonie rozsuwamy w pionie
  const my = mx.map((x, i) => {
    let n = 0;
    for (let j = 0; j < i; j++) if (Math.abs(mx[j]! - x) < mr * 1.7) n++;
    return yScale - n * mr * 1.5;
  });
  const hz = (t: number) => `${Math.round(t / 10) * 10} Hz`;
  const bwBtn = 9 * fsS * 0.56 + 26;
  const seqW = 8 * fsS * 0.56 + 30;
  const kolor = F.accent;
  const znak = coDrga ? kolor : "rgba(214,232,255,0.55)"; // kolor tego, co drga

  const btn = (key: string, x: number, y: number, w: number, label: string, aria: string, on: () => void) => (
    <g
      key={key}
      role="button"
      tabIndex={0}
      aria-label={aria}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        on();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          on();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={btnH} rx={btnH / 2} fill={kolor} fillOpacity={0.13} stroke={kolor} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + btnH / 2} dominantBaseline="central" textAnchor="middle" fontSize={fsS} fontWeight={600} fill={kolor} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        {label}
      </text>
    </g>
  );

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Trzy butelki z wodą, sposób grania: ${dm ? "dmuchnięcie w szyjkę – drga słup powietrza" : "stuknięcie łyżeczką – drga szkło z wodą"}. Tony: A ${hz(tony[0]!)}, B ${hz(tony[1]!)}, C ${hz(tony[2]!)}.`}
    >
      <defs>
        {cxs.map((cx, i) => (
          <clipPath key={i} id={`${uid}-b${i}`}>
            <path d={`${shape(cx)} Z`} />
          </clipPath>
        ))}
      </defs>

      {seqOn ? btn("seq", 10, 8, seqW, "■ stop", "Zatrzymaj granie", zatrzymaj) : btn("seq", 10, 8, seqW, "▶ A, B, C", "Zagraj butelki A, B, C po kolei", zagrajPoKolei)}
      {coDrga && (
        <text x={W / 2} y={yLab} textAnchor="middle" fontSize={fsS} fontWeight={700} fill={kolor} fontFamily={FONT}>
          {dm ? "drga słup powietrza" : "drga szkło z wodą"}
        </text>
      )}

      {/* słup powietrza (to on drga przy dmuchaniu) */}
      <SvgPart id="slup-powietrza" anchor={[cxs[0]! - BW - 2, (y0 + yn) / 2 + 12]}>
        {cxs.map((cx, i) => {
          const yw = yWater(wody[i]!);
          return (
            <g key={i}>
              <g clipPath={`url(#${uid}-b${i})`}>
                <rect x={cx - BW} y={y0} width={2 * BW} height={Math.max(0, yw - y0)} fill={kolor} fillOpacity={dm && coDrga ? 0.16 : 0} style={{ transition: "all .25s" }} />
                {dots[i]!.map((q, k) => (
                  <circle key={k} ref={(el) => void (dotEl.current[i]![k] = el)} cx={q.x} cy={q.y} r={2.5} fill={dm && coDrga ? F.text : F.metal} opacity={q.y < yw - 4 ? (dm && coDrga ? 0.9 : 0.5) : 0} />
                ))}
              </g>
              {dm && coDrga && (
                <g stroke={kolor} strokeWidth={2} fill="none" strokeLinecap="round">
                  <path d={`M${cx + BW + 9},${y0 + 2} V${yw} M${cx + BW + 4},${y0 + 2} h10 M${cx + BW + 4},${yw} h10`} style={{ transition: "all .25s" }} />
                </g>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* szkło i woda (to one drgają przy stukaniu) */}
      {cxs.map((cx, i) => {
        const yw = yWater(wody[i]!);
        return (
          <g key={i} ref={(el) => void (glassEl.current[i] = el)}>
            <SvgPart id="woda" anchor={i === 2 ? [cx, (yw + yb) / 2 - 6] : undefined}>
              <g clipPath={`url(#${uid}-b${i})`}>
                <rect x={cx - BW} y={yw} width={2 * BW} height={Math.max(0, yb - yw)} fill={F.minus} fillOpacity={dm || !coDrga ? 0.42 : 0.62} style={{ transition: "all .25s" }} />
                <line x1={cx - BW} y1={yw} x2={cx + BW} y2={yw} stroke={dm || !coDrga ? F.minus : F.text} strokeWidth={2} opacity={0.9} style={{ transition: "all .25s" }} />
              </g>
            </SvgPart>
            <SvgPart id="butelka" anchor={i === 1 ? [cx - BW - 2, ys + 4] : undefined}>
              <path d={shape(cx)} fill="rgba(190,220,255,0.04)" stroke={dm ? "rgba(214,232,255,0.55)" : znak} strokeWidth={dm || !coDrga ? 2.4 : 3.2} strokeLinejoin="round" strokeLinecap="round" />
              <rect x={cx - NW - 3} y={y0 - 4} width={2 * NW + 6} height={7} rx={3.5} fill={dm ? "rgba(214,232,255,0.7)" : znak} />
            </SvgPart>
            <text x={cx} y={yb - 9} textAnchor="middle" fontSize={fsM} fontWeight={800} fill={F.text} fontFamily={FONT} paintOrder="stroke" stroke={F.ink} strokeWidth={3} style={{ pointerEvents: "none" }}>
              {LIT[i]}
            </text>
          </g>
        );
      })}

      {/* sposób grania: łyżeczka albo strumień powietrza */}
      <SvgPart id="sposob" anchor={dm ? [cxs[0]! - NW - 30, y0 - 4] : [cxs[0]! + BW + 22, (ys + yb) / 2 + 30]}>
        {cxs.map((cx, i) =>
          dm ? (
            <g key={i} ref={(el) => void (toolEl.current[i] = el)} opacity={0.35} stroke={kolor} strokeWidth={2.2} strokeLinecap="round" fill="none">
              <path d={`M${cx - NW - 34},${y0 - 9} H${cx - NW - 8} M${cx - NW - 30},${y0 - 3} H${cx - NW - 6} M${cx + NW + 8},${y0 - 9} h14 m-5,-4 l5,4 l-5,4`} />
            </g>
          ) : (
            <g key={i} ref={(el) => void (toolEl.current[i] = el)} transform={`rotate(9 ${cx + BW + 26} ${(ys + yb) / 2 + 46})`}>
              <line x1={cx + BW + 9} y1={(ys + yb) / 2 - 2} x2={cx + BW + 26} y2={(ys + yb) / 2 + 46} stroke={F.metal} strokeWidth={3.4} strokeLinecap="round" />
              <ellipse cx={cx + BW + 8} cy={(ys + yb) / 2 - 10} rx={6.5} ry={10} fill={F.metal} transform={`rotate(-14 ${cx + BW + 8} ${(ys + yb) / 2 - 10})`} />
            </g>
          ),
        )}
      </SvgPart>

      {/* przyciski grania */}
      {cxs.map((cx, i) => btn(`g${i}`, cx - bwBtn / 2, btnY, bwBtn, skala ? `▶ ${hz(tony[i]!)}` : `▶ ${LIT[i]}`, skala ? `Zagraj butelkę ${LIT[i]}: około ${hz(tony[i]!)}` : `Zagraj butelkę ${LIT[i]}`, () => zagraj([i], true)))}

      {/* skala: który ton niższy, który wyższy */}
      {skala && (
      <SvgPart id="skala" anchor={[(cxs[1]! + cxs[2]!) / 2, btnY + btnH / 2]}>
        <rect x={8} y={yScale - mr - 4} width={W - 16} height={2 * mr + 8} fill="transparent" />
        <text x={12} y={yScale} dominantBaseline="central" fontSize={fsS} fill={F.muted} fontFamily={FONT}>
          niżej
        </text>
        <text x={W - 12} y={yScale} dominantBaseline="central" textAnchor="end" fontSize={fsS} fill={F.muted} fontFamily={FONT}>
          wyżej
        </text>
        <line x1={kx0 - 10} y1={yScale} x2={kx1 + 10} y2={yScale} stroke="rgba(255,255,255,0.16)" strokeWidth={5} strokeLinecap="round" />
        {LIT.map((l, i) => (
          <g key={l} style={{ transition: still ? undefined : "transform .45s cubic-bezier(.3,.7,.2,1)", transform: `translate(${mx[i]}px, ${my[i]}px)` }}>
            <g ref={(el) => void (markEl.current[i] = el)}>
              <circle r={mr} fill={F.ink} stroke={kolor} strokeWidth={2.2} />
              <text dominantBaseline="central" textAnchor="middle" fontSize={Math.max(13, fsS * 0.9)} fontWeight={800} fill={kolor} fontFamily={FONT}>
                {l}
              </text>
            </g>
          </g>
        ))}
      </SvgPart>
      )}

      <PrzyciskDzwieku
        x={W - 10}
        y={8}
        h={btnH}
        fs={fsS}
        on={dzwiek}
        dostepny={ton.dostepny}
        onToggle={() => {
          if (dzwiek) setDzwiek(false);
          else if (ton.start()) setDzwiek(true);
        }}
      />
    </SvgStage>
  );
}

export default function WysokoscIGlosnosc() {
  const tryb = String(useSceneValue<unknown>("tryb", "fala"));
  return tryb === "butelki" ? <Butelki /> : <Fala />;
}
