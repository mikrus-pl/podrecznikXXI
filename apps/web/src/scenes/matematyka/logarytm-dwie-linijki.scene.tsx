/**
 * Dwie linijki logarytmiczne przyłożone do jednej osi (SVG) – obraz do wzoru na zamianę podstawy logarytmu.
 * Zespół: M1a, LO 1 rozsz. „zamiana-podstawy-logarytmu”.
 *
 * Oś liczb dodatnich od 1 do ok. 1000 w skali logarytmicznej (położenie liczby x to log x). Nad osią linijka „×10”:
 * kreski przy 1, 10, 100, 1000 i numery działek 0–3. Pod osią linijka „×a” (a = 2, 3, 4 albo e): kreski przy kolejnych
 * potęgach a i numery działek. Pionowa kreska przez obie linijki zaznacza liczbę b; taśma od 1 do b na każdej
 * linijce i odczyty: u góry log b (działki ×10), u dołu log_a b (działki ×a). Linijki różnią się tylko długością
 * działki, więc dolny odczyt to zawsze ten sam wielokrotność górnego: log_a b = log b / log a.
 * Zmiana podstawy a płynnie zmienia długość dolnej działki.
 * - `dzialkaA`: jedna działka ×a odmierzona na linijce ×10 – to log a (mianownik wzoru),
 * - `dzialka10`: jedna działka ×10 odmierzona na linijce ×a – to log_a 10 = 1 / log a (przelicznik, odwrotność).
 * Liczbę b można przeciągać po osi (przyciąga się do kresek obu linijek); dlatego `b` musi być w `controls`.
 *
 * Elementy (id → YAML `parts`): "linijka-10", "linijka-a", "liczba-b", "dzialka-a", "dzialka-10", "przelicznik".
 * Stan: b (liczba 1–1024), a (2 | 3 | 4 | "e"), druga (bool, domyślnie true – dolna linijka widoczna),
 *   dzialkaA (bool), dzialka10 (bool), wzor (bool, domyślnie true – wzór pod rysunkiem).
 */
import { useRef, type PointerEvent, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, sup, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const UMAX = 3.06; // prawy koniec osi: log 1000 = 3, log 1024 ≈ 3,01
const BMAX = 1024;
const TLO = "#0b0a17";

const isE = (v: number) => Math.abs(v - Math.E) < 1e-9;
const dokladnie = (v: number) => Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6;

/** Zapis liczby b: potęgi e jako e², poza tym po polsku z jednym miejscem po przecinku. */
function zapisB(b: number): string {
  for (let k = 1; k <= 7; k++) if (Math.abs(b - Math.E ** k) < 1e-9) return k === 1 ? "e" : `e${sup(k)}`;
  return b >= 1e4 ? liczba(b, 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : liczba(b, 1);
}
/** „log_a x” w SVG: podstawa w indeksie dolnym; 10 → log, e → ln. */
function Log({ a, arg, fs }: { a: number; arg: string; fs: number }) {
  if (isE(a)) return <tspan>{`ln ${arg}`}</tspan>;
  if (Math.abs(a - 10) < 1e-9) return <tspan>{`log ${arg}`}</tspan>;
  return (
    <>
      <tspan>log</tspan>
      <tspan baselineShift="sub" fontSize={fs * 0.68}>
        {liczba(a, 0)}
      </tspan>
      <tspan>{` ${arg}`}</tspan>
    </>
  );
}
/** Przybliżona szerokość napisu „log_a x” (w em). */
const logEm = (a: number, arg: string) => (isE(a) || Math.abs(a - 10) < 1e-9 ? 3 : 3 + 0.68 * liczba(a, 0).length) + 1 + arg.length;

export default function LogarytmDwieLinijki() {
  const scene = useScene();
  const aRaw = useSceneValue<unknown>("a", 2);
  const bRaw = useSceneValue<unknown>("b", 5);
  const druga = useSceneValue<unknown>("druga", true) !== false;
  const dzialkaA = !!useSceneValue<unknown>("dzialkaA", false);
  const dzialka10 = !!useSceneValue<unknown>("dzialka10", false);
  const wzorOn = useSceneValue<unknown>("wzor", true) !== false;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const drag = useRef(false);

  const aNum = aRaw === "e" ? Math.E : Number(aRaw);
  const a = Number.isFinite(aNum) && aNum > 1 ? aNum : 2;
  const bNum = Number(bRaw);
  const b = Math.min(BMAX, Math.max(1, Number.isFinite(bNum) ? bNum : 5));
  const la = Math.log10(a);
  const lb = Math.log10(b);
  const [laT, lbT] = useTween([la, lb], 9, scene.motion > 0) as [number, number];

  const W = viewWidth(size, H, 380, 960);
  const narrow = W < 500;
  const fsName = narrow ? 18 : 14;
  const fsVal = narrow ? 18 : 14;
  const fsExp = narrow ? 21 : 17;
  const fsPill = narrow ? 20 : 16;
  const L = narrow ? 26 : 44;
  const R = W - (narrow ? 26 : 44);
  const X = (u: number) => L + (u / UMAX) * (R - L);

  /* pionowo */
  const Y0 = 196; // oś
  const topBand = 58;
  const botBand = 334;
  const yExpT = narrow ? 126 : 128;
  const yValT = 176;
  const yBrT = 148; // klamra „działka ×a” na górnej linijce
  const yValB = narrow ? 230 : 228;
  const yBrB = 252; // klamra „działka ×10” na dolnej linijce
  const yExpB = narrow ? 286 : 282;
  const pillT = 32;
  const pillB = 358;

  /* przeciąganie b po osi */
  const ticksA = Array.from({ length: 40 }, (_, k) => k).filter((k) => k * la <= UMAX + 1e-9);
  const zOsi = (clientX: number, clientY: number) => {
    const q = svgPoint(svgRef.current, clientX, clientY);
    if (!q) return null;
    const u = Math.min(Math.log10(BMAX), Math.max(0, ((q.x - L) / (R - L)) * UMAX));
    const kandydaci = [1, 10, 100, 1000, ...(druga ? ticksA.map((k) => a ** k) : [])].filter((v) => v <= BMAX + 1e-9);
    for (const v of kandydaci) if (Math.abs(X(Math.log10(v)) - q.x) < 7) return v;
    const raw = 10 ** u;
    const v = raw < 10 ? Math.round(raw * 10) / 10 : raw < 100 ? Math.round(raw) : Math.round(raw / 10) * 10;
    return Math.min(BMAX, Math.max(1, v));
  };
  const ustaw = (e: PointerEvent<SVGRectElement>) => {
    const v = zOsi(e.clientX, e.clientY);
    if (v !== null && Math.abs(v - b) > 1e-9) scene.setValue("b", v);
  };
  const uchwyt = {
    onPointerDown: (e: PointerEvent<SVGRectElement>) => {
      e.stopPropagation();
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      drag.current = true;
      ustaw(e);
    },
    onPointerMove: (e: PointerEvent<SVGRectElement>) => {
      if (drag.current) ustaw(e);
    },
    onPointerUp: () => (drag.current = false),
    onPointerCancel: () => (drag.current = false),
  };

  /* liczby */
  const nA = lb / la; // log_a b
  const tb = zapisB(b);
  const ta = isE(a) ? "e" : liczba(a, 0);
  const odczyt = (v: number) => (dokladnie(v) ? `= ${liczba(v, 3)}` : `≈ ${liczba(v, 3)}`);
  const xb = X(lbT);

  /* podziałki */
  const krokPx = X(laT) - X(0);
  const etykietaA = (k: number) => (isE(a) ? (k === 0 ? "1" : k === 1 ? "e" : `e${sup(k)}`) : liczba(a ** k, 0));
  const najdluzsza = Math.max(...ticksA.map((k) => etykietaA(k).length));
  const coDrugaWart = krokPx < najdluzsza * fsVal * 0.6 + 8;
  const coDrugiNr = krokPx < fsExp * 1.3 + 4;

  /* pigułka z odczytem */
  const pill = (y: number, kolor: string, tresc: ReactNode, em: number) => {
    const w = em * fsPill * 0.56 + 22;
    const x = Math.min(R + 10 - w / 2, Math.max(L - 10 + w / 2, xb));
    return (
      <g pointerEvents="none">
        <rect x={x - w / 2} y={y - fsPill * 0.95} width={w} height={fsPill * 1.9} rx={fsPill * 0.95} fill={TLO} fillOpacity={0.92} stroke={kolor} strokeWidth={1.6} />
        <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize={fsPill} fontWeight={700} fill={kolor} fontFamily={FONT}>
          {tresc}
        </text>
      </g>
    );
  };

  /* klamra pozioma od 1 do u, z podpisem na prawo (albo nad, gdy brak miejsca) */
  const klamra = (u: number, y: number, kolor: string, podpis: ReactNode, em: number, gora: boolean) => {
    const x0 = X(0);
    const x1 = X(u);
    const h = gora ? -7 : 7;
    const fs = narrow ? 17 : 14;
    const tw = em * fs * 0.56;
    const naPrawo = x1 + 8 + tw <= R + 20;
    const tx = naPrawo ? x1 + 8 : (x0 + x1) / 2;
    const ty = naPrawo ? y : y - 12;
    return (
      <g pointerEvents="none">
        <path d={`M${x0},${y + h} V${y} H${x1} V${y + h}`} fill="none" stroke={kolor} strokeWidth={2.4} />
        {/* ciemne tło podpisu – kreska liczby b może biec pod nim */}
        <rect x={(naPrawo ? tx : tx - tw / 2) - 5} y={ty - fs * 0.72} width={tw + 10} height={fs * 1.44} rx={fs * 0.4} fill={TLO} fillOpacity={0.9} />
        <text
          x={tx}
          y={ty}
          dy="0.35em"
          textAnchor={naPrawo ? "start" : "middle"}
          fontSize={fs}
          fontWeight={700}
          fill={kolor}
          fontFamily={FONT}
        >
          {podpis}
        </text>
      </g>
    );
  };

  /* wzór: log_a b = log b / log a ≈ … / … ≈ … */
  const fsF0 = narrow ? 20 : 19;
  const wynikT = liczba(nA, 3);
  const licznikT = liczba(lb, 3);
  const mianT = liczba(la, 3);
  const sklad = (fs: number) => {
    const c = fs * 0.56;
    const w1 = logEm(a, tb) * c;
    const wFr = Math.max(logEm(10, tb), logEm(10, ta)) * c;
    const wNum = Math.max(licznikT.length, mianT.length) * c + 8;
    const wEnd = (wynikT.length + 2) * c;
    const G = fs * 1.15;
    return { w1, wFr, wNum, wEnd, G, total: w1 + G + wFr + G + wNum + G + wEnd };
  };
  let fsF = fsF0;
  if (sklad(fsF).total > W - 2 * L) fsF = Math.max(14, (fsF * (W - 2 * L)) / sklad(fsF).total);
  const sk = sklad(fsF);
  const fx = Math.max(8, W / 2 - sk.total / 2);
  const fy = 404;
  const xFr = fx + sk.w1 + sk.G;
  const xNum = xFr + sk.wFr + sk.G;
  const xEnd = xNum + sk.wNum + sk.G;
  const dokl = dokladnie(lb) && dokladnie(la) && dokladnie(nA);
  const ulamek = (x: number, w: number, gora: ReactNode, dol: ReactNode, kg: string, kd: string) => (
    <g>
      <text x={x + w / 2} y={fy - 8} textAnchor="middle" fontSize={fsF} fontWeight={700} fill={kg} fontFamily={FONT}>
        {gora}
      </text>
      <line x1={x + 3} x2={x + w - 3} y1={fy} y2={fy} stroke={P.text} strokeWidth={1.6} />
      <text x={x + w / 2} y={fy + fsF + 3} textAnchor="middle" fontSize={fsF} fontWeight={700} fill={kd} fontFamily={FONT}>
        {dol}
      </text>
    </g>
  );

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Dwie linijki logarytmiczne: liczba ${tb} na linijce razy 10 i na linijce razy ${ta}`}
    >
      <style>{`.ldl-uchwyt{cursor:ew-resize;touch-action:none}`}</style>

      {/* ── kreska liczby b – pod napisami linijek (napisy mają ciemną obwódkę) ── */}
      <SvgPart id="liczba-b">
        <line x1={xb} x2={xb} y1={pillT + fsPill * 0.95} y2={druga ? pillB - fsPill * 0.95 : Y0 + 10} stroke={P.accent} strokeWidth={3} strokeLinecap="round" pointerEvents="none" />
      </SvgPart>

      {/* ── linijka ×10 (nad osią) ── */}
      <SvgPart id="linijka-10" anchor={[R - 6, topBand + 14]}>
        <rect x={L - 14} y={topBand} width={R - L + 28} height={Y0 - 4 - topBand} rx={10} fill={P.x} fillOpacity={0.06} stroke={P.x} strokeOpacity={0.35} />
        <g pointerEvents="none" fontFamily={FONT}>
          <text x={L - 4} y={topBand + 22} fontSize={fsName} fontWeight={700} fill={P.x}>
            linijka ×10
          </text>
          <rect x={X(0)} y={Y0 - 12} width={Math.max(0, xb - X(0))} height={8} rx={3} fill={P.x} fillOpacity={0.45} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={X(k)} x2={X(k)} y1={Y0 - 4} y2={Y0 - 20} stroke={P.x} strokeWidth={2} />
              {k < 3 &&
                [2, 3, 4, 5, 6, 7, 8, 9].map((m) => (
                  <line key={m} x1={X(k + Math.log10(m))} x2={X(k + Math.log10(m))} y1={Y0 - 4} y2={Y0 - 10} stroke={P.x} strokeOpacity={0.45} strokeWidth={1.2} />
                ))}
              <text x={X(k)} y={yExpT} textAnchor="middle" fontSize={fsExp} fontWeight={700} fill={P.x} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                {k}
              </text>
              <text x={X(k)} y={yValT} textAnchor="middle" fontSize={fsVal} fill={P.muted} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                {liczba(10 ** k, 0)}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>

      {/* ── oś ── */}
      <line x1={L - 14} x2={R + 14} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={2.5} pointerEvents="none" />

      {/* ── linijka ×a (pod osią) ── */}
      {druga && (
        <SvgPart id="linijka-a" anchor={[R - 6, botBand - 14]}>
          <rect x={L - 14} y={Y0 + 4} width={R - L + 28} height={botBand - Y0 - 4} rx={10} fill={P.y} fillOpacity={0.07} stroke={P.y} strokeOpacity={0.4} />
          <g pointerEvents="none" fontFamily={FONT}>
            <text x={L - 4} y={botBand - 12} fontSize={fsName} fontWeight={700} fill={P.y}>
              {`linijka ×${ta}`}
            </text>
            <rect x={X(0)} y={Y0 + 4} width={Math.max(0, xb - X(0))} height={8} rx={3} fill={P.y} fillOpacity={0.5} />
            {ticksA.map((k) => {
              const x = X(k * laT);
              if (x > R + 12) return null;
              return (
                <g key={k}>
                  <line x1={x} x2={x} y1={Y0 + 4} y2={Y0 + 20} stroke={P.y} strokeWidth={2} />
                  {(!coDrugiNr || k % 2 === 0) && (
                    <text x={x} y={yExpB} textAnchor="middle" fontSize={fsExp} fontWeight={700} fill={P.y} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                      {k}
                    </text>
                  )}
                  {(!coDrugaWart || k % 2 === 0) && (
                    <text x={x} y={yValB} textAnchor="middle" fontSize={fsVal} fill={P.muted} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                      {etykietaA(k)}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </SvgPart>
      )}

      {/* ── jedna działka ×a odmierzona na linijce ×10 ── */}
      {druga && dzialkaA && (
        <SvgPart id="dzialka-a" anchor={[X(laT) + 14, yBrT - 26]}>
          <line x1={X(laT)} x2={X(laT)} y1={yBrT} y2={Y0 + 20} stroke={P.y} strokeWidth={1.4} strokeDasharray="4 4" pointerEvents="none" />
          {klamra(
            laT,
            yBrT,
            P.y,
            <>
              {isE(a) ? "log e" : `log ${ta}`}
              {` ≈ ${liczba(la, 3)}`}
            </>,
            (isE(a) ? 5 : 4 + ta.length) + 8,
            false,
          )}
        </SvgPart>
      )}

      {/* ── jedna działka ×10 odmierzona na linijce ×a ── */}
      {druga && dzialka10 && (
        <SvgPart id="dzialka-10" anchor={[X(1) + 14, yBrB + 26]}>
          <line x1={X(1)} x2={X(1)} y1={Y0 - 20} y2={yBrB} stroke={P.x} strokeWidth={1.4} strokeDasharray="4 4" pointerEvents="none" />
          {klamra(
            1,
            yBrB,
            P.x,
            <>
              <Log a={a} arg="10" fs={narrow ? 17 : 14} />
              {` = 1/${isE(a) ? "log e" : `log ${ta}`} ≈ ${liczba(1 / la, 2)}`}
            </>,
            logEm(a, "10") + 14,
            true,
          )}
        </SvgPart>
      )}

      {/* ── liczba b: kreska przez obie linijki, odczyty ── */}
      <SvgPart id="liczba-b" anchor={[Math.min(R, xb + 22), Y0 - 30]}>
        <circle cx={xb} cy={Y0} r={9} fill={P.accent} stroke={TLO} strokeWidth={3} pointerEvents="none" />
        {pill(
          pillT,
          P.x,
          <>
            {`log ${tb} `}
            <tspan fill={P.text}>{odczyt(lb)}</tspan>
          </>,
          5 + tb.length + 1 + odczyt(lb).length,
        )}
        {druga &&
          pill(
            pillB,
            P.y,
            <>
              <Log a={a} arg={tb} fs={fsPill} />
              <tspan fill={P.text}>{` ${odczyt(nA)}`}</tspan>
            </>,
            logEm(a, tb) + 1 + odczyt(nA).length,
          )}
      </SvgPart>

      {/* ── wzór ── */}
      {druga && wzorOn && (
        <SvgPart id="przelicznik" anchor={[Math.min(W - 16, fx + sk.total + 16), fy - 26]}>
          <g pointerEvents="none">
            <text x={fx} y={fy + 6} fontSize={fsF} fontWeight={700} fill={P.y} fontFamily={FONT}>
              <Log a={a} arg={tb} fs={fsF} />
            </text>
            <text x={fx + sk.w1 + sk.G / 2} y={fy + 6} textAnchor="middle" fontSize={fsF} fill={P.text} fontFamily={FONT}>
              =
            </text>
            {ulamek(xFr, sk.wFr, `log ${tb}`, isE(a) ? "log e" : `log ${ta}`, P.x, P.y)}
            <text x={xFr + sk.wFr + sk.G / 2} y={fy + 6} textAnchor="middle" fontSize={fsF} fill={P.text} fontFamily={FONT}>
              {dokl ? "=" : "≈"}
            </text>
            {ulamek(xNum, sk.wNum, licznikT, mianT, P.x, P.y)}
            <text x={xNum + sk.wNum + sk.G / 2} y={fy + 6} textAnchor="middle" fontSize={fsF} fill={P.text} fontFamily={FONT}>
              {dokladnie(nA) ? "=" : "≈"}
            </text>
            <text x={xEnd + 4} y={fy + 6} fontSize={fsF} fontWeight={700} fill={P.y} fontFamily={FONT}>
              {wynikT}
            </text>
          </g>
        </SvgPart>
      )}

      {/* uchwyty do przeciągania b (poza elementami, żeby przeciąganie nie zaznaczało elementu): pas wzdłuż osi
          i pas wzdłuż kreski b */}
      <rect className="ldl-uchwyt" x={L - 14} y={Y0 - 26} width={R - L + 28} height={52} fill="transparent" {...uchwyt} />
      <rect className="ldl-uchwyt" x={xb - 18} y={topBand} width={36} height={(druga ? botBand : Y0 + 20) - topBand} fill="transparent" {...uchwyt} />
    </SvgStage>
  );
}
