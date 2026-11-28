/**
 * NWD i NWW – autobusy, wstążki i klocki pierwsze (SVG).
 *
 * Tryb „nww”: z przystanku o 8:00 ruszają razem dwa autobusy – linia A co `a` minut, linia B co `b` minut.
 * Na osi czasu zaznaczone są odjazdy (wielokrotności a i b). Wskazówka czasu `t` przesuwa się płynnie; przycisk
 * „jedź” dojeżdża do następnego wspólnego odjazdu. Pierwszy wspólny odjazd to NWW(a, b) – odsłania się, gdy zegar do niego dojedzie.
 *
 * Tryb „nwd”: dwie wstążki o długościach a i b cm tniemy na kawałki po `kawalek` cm. Gdy długość kawałka nie dzieli
 * którejś wstążki, zostaje ścinek. Pod spodem wspólne dzielniki (do kliknięcia); najdłuższy kawałek bez ścinków to NWD(a, b).
 *
 * Tryb „czynniki”: rozkłady a i b ustawione w kolumnach tak, że te same czynniki stoją jeden nad drugim.
 * Etapy: 0 – rozkłady, 1 – wspólne pary, 2 – NWD (iloczyn wspólnych), 3 – NWW (wszystkie kolumny) i sprawdzenie NWD · NWW = a · b.
 *
 * Elementy (id → YAML `parts`): linia-a, linia-b, wspolny, zegar, przycisk, wstazka-a, wstazka-b, scinek, dzielniki,
 * rozklad-a, rozklad-b, pary, nwd, nww.
 * Stan: tryb ("nww" | "nwd" | "czynniki"), a, b (2–60), t (minuty od startu), godzina (start, domyślnie 8),
 * kawalek (cm), etap (0–3).
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { P, useElementSize, viewWidth } from "./plansza";
import { Btn, KOLOR_A, KOLOR_B, T, clampInt, czynniki, dzielniki, nwd, nww, odm } from "./prostokaty-dzielnikow-wspolne";

const H = 440;

export default function NwdNww() {
  const tryb = String(useSceneValue("tryb", "nww"));
  if (tryb === "nwd") return <Wstazki />;
  if (tryb === "czynniki") return <Czynniki />;
  return <Autobusy />;
}

/** Wartość dojeżdżająca do celu ze stałą prędkością (jednostki na sekundę). */
function useJazda(cel: number, predkosc: number, ruch: boolean) {
  const [v, setV] = useState(cel);
  const cur = useRef(cel);
  useEffect(() => {
    if (!ruch) {
      cur.current = cel;
      setV(cel);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const d = cel - cur.current;
      const krok = Math.max(predkosc, Math.abs(d) * 1.2) * dt;
      cur.current = Math.abs(d) <= krok ? cel : cur.current + Math.sign(d) * krok;
      setV(cur.current);
      if (cur.current !== cel) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cel, predkosc, ruch]);
  return v;
}

const zegar = (h0: number, min: number) => {
  const m = Math.round(min);
  const h = h0 + Math.floor(m / 60);
  return `${h}:${String(m % 60).padStart(2, "0")}`;
};

/* ───────────────────────── NWW: autobusy ───────────────────────── */

function Autobusy() {
  const scene = useScene();
  const a = clampInt(useSceneValue("a", 12), 1, 60, 12);
  const b = clampInt(useSceneValue("b", 18), 1, 60, 18);
  const h0 = clampInt(useSceneValue("godzina", 8), 0, 23, 8);
  const L = nww(a, b);
  const TT = Math.min(240, Math.max(2 * Math.max(a, b), L <= 60 ? 2 * L : L <= 180 ? L + Math.max(a, b) : 240));
  const t = Math.min(TT, Math.max(0, Number(useSceneValue("t", 0)) || 0));
  const tv = useJazda(t, 14, scene.motion > 0);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 560;
  const sel = scene.active ?? scene.focus;

  const x0 = 52;
  const x1 = W - 26;
  const sx = (m: number) => x0 + ((x1 - x0) * m) / TT;
  const yA = 132;
  const yB = 206;
  const odjA = Array.from({ length: Math.floor(TT / a) + 1 }, (_, i) => i * a);
  const odjB = Array.from({ length: Math.floor(TT / b) + 1 }, (_, i) => i * b);
  const wspolne = odjA.filter((m) => m % b === 0);
  const dojechal = tv >= L - 1e-6 && L <= TT;
  const nastepnyWspolny = wspolne.find((m) => m > t + 1e-6);

  const krokEtykiet = [5, 6, 10, 12, 15, 20, 30, 60].find((s) => ((x1 - x0) * s) / TT >= (narrow ? 46 : 40)) ?? 60;
  const bus = (x: number, y: number, col: string, on: boolean, key: string) => (
    <g key={key}>
      <rect x={x - 9} y={y - 8} width={18} height={16} rx={4} fill={on ? col : "#0b0a17"} fillOpacity={on ? 0.9 : 0.6} stroke={col} strokeWidth={1.8} />
      <rect x={x - 6} y={y - 5} width={12} height={5} rx={1.5} fill="#0b0a17" fillOpacity={on ? 0.55 : 0} />
    </g>
  );

  const lista = (ms: number[]) => ms.slice(1, narrow ? 6 : 8).join(", ") + ", …";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Autobusy co ${a} i co ${b} minut; pierwszy wspólny odjazd po ${L} minutach`}>
      <T x={W / 2} y={30} fs={narrow ? 19 : 21} weight={700}>
        {`Start ${zegar(h0, 0)}: linia A co ${a} min, linia B co ${b} min`}
      </T>
      <T x={W / 2} y={54} fs={narrow ? 17 : 15} fill={P.muted}>
        {`teraz ${zegar(h0, tv)} (po ${Math.round(tv)} min)`}
      </T>

      {/* wspólne odjazdy */}
      <SvgPart id="wspolny" anchor={[sx(wspolne[1] ?? 0) + 16, yA - 44]}>
        <g pointerEvents="none">
          {wspolne.map((m) => {
            const widac = m === 0 || tv >= m - 1e-6;
            return (
              <g key={`w${m}`} opacity={widac ? 1 : 0.35}>
                <rect x={sx(m) - 14} y={yA - 20} width={28} height={yB - yA + 40} rx={14} fill={P.accent} fillOpacity={widac ? 0.13 : 0.03} stroke={P.accent} strokeWidth={widac ? 2 : 1} strokeDasharray={widac ? undefined : "4 4"} />
                {m > 0 && widac && (
                  <T x={sx(m)} y={yA - 28} fs={narrow ? 17 : 16} weight={700} fill={P.accent}>
                    {zegar(h0, m)}
                  </T>
                )}
              </g>
            );
          })}
        </g>
      </SvgPart>

      {/* linie */}
      {(
        [
          ["linia-a", yA, a, odjA, KOLOR_A, "A"],
          ["linia-b", yB, b, odjB, KOLOR_B, "B"],
        ] as const
      ).map(([id, y, co, odj, col, nazwa]) => (
        <SvgPart key={id} id={id} anchor={[x0 - 30, y - 26]}>
          <rect x={x0 - 44} y={y - 18} width={x1 - x0 + 52} height={36} fill="transparent" />
          <T x={x0 - 30} y={y + 7} fs={20} weight={700} fill={col}>
            {nazwa}
          </T>
          <line x1={x0} x2={x1} y1={y} y2={y} stroke={col} strokeOpacity={sel === id ? 0.9 : 0.45} strokeWidth={2} />
          {odj.map((m) => bus(sx(m), y, col, tv >= m - 1e-6, `${id}${m}`))}

        </SvgPart>
      ))}

      {/* oś minut */}
      <g pointerEvents="none">
        <line x1={x0} x2={x1} y1={yB + 46} y2={yB + 46} stroke={P.faint} strokeWidth={1.5} />
        {Array.from({ length: Math.floor(TT / krokEtykiet) + 1 }, (_, i) => i * krokEtykiet).map((m) => (
          <g key={m}>
            <line x1={sx(m)} x2={sx(m)} y1={yB + 42} y2={yB + 50} stroke={P.faint} strokeWidth={1.5} />
            <T x={sx(m)} y={yB + 68} fs={15} fill={P.dim}>
              {m}
            </T>
          </g>
        ))}
        <T x={x1} y={yB + 88} fs={15} anchor="end" fill={P.dim}>
          minuty po starcie
        </T>
      </g>

      {/* wskazówka czasu */}
      <SvgPart id="zegar" anchor={[sx(tv) + 14, yA - 62]}>
        <g pointerEvents="none">
          <line x1={sx(tv)} x2={sx(tv)} y1={yA - 50} y2={yB + 46} stroke={P.text} strokeOpacity={0.8} strokeWidth={2} />
          <circle cx={sx(tv)} cy={yA - 50} r={5} fill={P.text} />
        </g>
      </SvgPart>

      {/* opis */}
      <g pointerEvents="none">
        <T x={W / 2} y={H - 84} fs={narrow ? 17 : 16} fill={KOLOR_A}>
          {`A: ${lista(odjA)}`}
        </T>
        <T x={W / 2} y={H - 62} fs={narrow ? 17 : 16} fill={KOLOR_B}>
          {`B: ${lista(odjB)}`}
        </T>
      </g>
      <SvgPart id="przycisk" anchor={[W / 2 + 120, H - 26]}>
        {dojechal || L > TT ? (
          <T x={W / 2} y={H - 22} fs={narrow ? 16 : 18} weight={700} fill={P.accent}>
            {L > TT ? `razem dopiero po ${L} min – poza osią` : `razem po ${L} min (${zegar(h0, L)}): NWW(${a}, ${b}) = ${L}`}
          </T>
        ) : (
          <Btn x={W / 2 - 110} y={H - 46} w={220} label="▶ jedź do wspólnego" primary onClick={() => scene.setValue("t", nastepnyWspolny ?? L)} />
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── NWD: wstążki ───────────────────────── */

function Wstazki() {
  const scene = useScene();
  const a = clampInt(useSceneValue("a", 36), 1, 60, 36);
  const b = clampInt(useSceneValue("b", 48), 1, 60, 48);
  const k = clampInt(useSceneValue("kawalek", 4), 1, 60, 4);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 560;
  const sel = scene.active ?? scene.focus;

  const g = nwd(a, b);
  const x0 = 24;
  const x1 = W - 24;
  const px = (x1 - x0) / Math.max(a, b);
  const yA = 96;
  const yB = 182;
  const hh = 34;
  const wspolne = dzielniki(a).filter((d) => b % d === 0);
  const okA = a % k === 0;
  const okB = b % k === 0;

  const wstazka = (id: string, len: number, y: number, col: string) => {
    const n = Math.floor(len / k);
    const sc = len - n * k;
    return (
      <SvgPart id={id} anchor={[x0 + 10, y - 12]}>
        <g key={`${id}-${k}-${len}`}>
          {Array.from({ length: n }, (_, i) => (
            <rect key={i} x={x0 + i * k * px + 1.5} y={y} width={k * px - 3} height={hh} rx={Math.min(6, k * px * 0.2)} fill={col} fillOpacity={0.82} />
          ))}
          {Array.from({ length: Math.max(0, n - (sc ? 0 : 1)) }, (_, i) => (
            <line key={`c${i}`} className="nw-cut" pathLength={1} style={{ animationDelay: `${i * 0.06}s` }} x1={x0 + (i + 1) * k * px} x2={x0 + (i + 1) * k * px} y1={y - 8} y2={y + hh + 8} stroke={P.text} strokeOpacity={0.75} strokeWidth={1.5} />
          ))}
        </g>
        <T x={x0} y={y + hh + 26} fs={narrow ? 17 : 16} anchor="start" fill={col}>
          {`${len} cm${sc ? `: ${n} ${odm(n, "kawałek", "kawałki", "kawałków")} po ${k} cm i ścinek ${sc} cm` : `: ${n} ${odm(n, "kawałek", "kawałki", "kawałków")} po ${k} cm`}`}
        </T>
      </SvgPart>
    );
  };

  const scA = a % k;
  const scB = b % k;
  const scinek = (
    <SvgPart id="scinek" anchor={scA ? [x0 + a * px - 6, yA - 14] : scB ? [x0 + b * px - 6, yB - 14] : [x1 - 6, yA - 14]}>
      {scA > 0 && <rect x={x0 + (a - scA) * px + 1.5} y={yA} width={scA * px - 3} height={hh} rx={4} fill={P.warn} fillOpacity={0.25} stroke={P.warn} strokeWidth={1.8} strokeDasharray="4 3" />}
      {scB > 0 && <rect x={x0 + (b - scB) * px + 1.5} y={yB} width={scB * px - 3} height={hh} rx={4} fill={P.warn} fillOpacity={0.25} stroke={P.warn} strokeWidth={1.8} strokeDasharray="4 3" />}
      {!scA && !scB && <rect x={x1 - 6} y={yA} width={1} height={1} fill="transparent" />}
    </SvgPart>
  );

  const chipW = Math.min(52, (W - 40) / wspolne.length);
  const chipX = (W - chipW * wspolne.length) / 2;
  const chipY = 292;

  let werdykt: string;
  let kolor: string = P.text;
  if (okA && okB) {
    werdykt = k === g ? `najdłuższe bez ścinków: ${k} cm = NWD(${a}, ${b})` : `bez ścinków – ale da się dłużej`;
    kolor = k === g ? P.accent : P.text;
  } else {
    werdykt = `${k} cm nie dzieli ${!okA && !okB ? `ani ${a}, ani ${b}` : !okA ? a : b} – zostaje ścinek`;
    kolor = P.warn;
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wstążki ${a} cm i ${b} cm cięte na kawałki po ${k} cm`}>
      <style>{`
        .nw-cut { stroke-dasharray: 1; animation: nw-draw .25s ease-out both; }
        @keyframes nw-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .nw-cut { animation: none; } }
      `}</style>
      <T x={W / 2} y={34} fs={narrow ? 19 : 21} weight={700}>
        {`Kawałki po ${k} cm`}
      </T>
      <T x={W / 2} y={58} fs={narrow ? 17 : 15} fill={P.muted}>
        równe kawałki z obu wstążek, bez ścinków
      </T>
      {wstazka("wstazka-a", a, yA, KOLOR_A)}
      {wstazka("wstazka-b", b, yB, KOLOR_B)}
      {scinek}

      <SvgPart id="dzielniki" anchor={[chipX + wspolne.length * chipW + 4, chipY - 8]}>
        <T x={W / 2} y={chipY - 14} fs={narrow ? 17 : 15} fill={P.muted}>
          {`wspólne dzielniki ${a} i ${b} – kliknij`}
        </T>
        {wspolne.map((d, i) => {
          const cur = d === k;
          const max = d === g;
          const cx = chipX + i * chipW + chipW / 2;
          return (
            <g
              key={d}
              role="button"
              tabIndex={0}
              aria-label={`kawałki po ${d} cm`}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                scene.setValue("kawalek", d);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  scene.setValue("kawalek", d);
                }
              }}
            >
              <rect x={cx - chipW / 2 + 3} y={chipY} width={chipW - 6} height={34} rx={9} fill={cur ? P.accent : "rgba(242,241,248,0.06)"} fillOpacity={cur ? 0.18 : 1} stroke={cur || (max && sel === "dzielniki") ? P.accent : P.faint} strokeWidth={cur ? 2 : 1} />
              <T x={cx} y={chipY + 23} fs={17} weight={cur ? 700 : 500} fill={cur ? P.accent : P.text}>
                {d}
              </T>
            </g>
          );
        })}
      </SvgPart>

      <T x={W / 2} y={H - 74} fs={narrow ? 16 : 18} weight={700} fill={kolor}>
        {werdykt}
      </T>
      <Btn x={W / 2 - 120} y={H - 54} w={240} label="najdłuższe bez ścinków" primary={k !== g} disabled={k === g} onClick={() => scene.setValue("kawalek", g)} />
    </SvgStage>
  );
}

/* ───────────────────────── klocki pierwsze ───────────────────────── */

function Czynniki() {
  const scene = useScene();
  const a = clampInt(useSceneValue("a", 24), 2, 60, 24);
  const b = clampInt(useSceneValue("b", 36), 2, 60, 36);
  const etap = clampInt(useSceneValue("etap", 0), 0, 3, 0);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 560;

  const fa = czynniki(a);
  const fb = czynniki(b);
  // kolumny: czynniki NWW (każda liczba pierwsza tyle razy, ile w bogatszym rozkładzie)
  const primes = [...new Set([...fa, ...fb])].sort((x, y) => x - y);
  const cols: { p: number; inA: boolean; inB: boolean }[] = [];
  primes.forEach((p) => {
    const ca = fa.filter((x) => x === p).length;
    const cb = fb.filter((x) => x === p).length;
    for (let i = 0; i < Math.max(ca, cb); i++) cols.push({ p, inA: i < ca, inB: i < cb });
  });
  const g = nwd(a, b);
  const l = nww(a, b);

  const labW = narrow ? 76 : 96;
  const resW = narrow ? 50 : 64;
  const bs = Math.min(48, (W - labW - resW - 24) / cols.length);
  const cx0 = labW + 8 + (W - labW - resW - 16 - bs * cols.length) / 2;
  const cX = (i: number) => cx0 + i * bs + bs / 2;
  const rows = { a: 92, b: 160, nwd: 262, nww: 340 };
  const half = (bs - 8) / 2;

  const blok = (i: number, y: number, p: number, col: string, wsp: boolean, key: string, pop = false) => (
    <g key={key} className={pop ? "nw-pop" : undefined}>
      <rect x={cX(i) - half} y={y - half} width={2 * half} height={2 * half} rx={8} fill={wsp ? P.accent : col} fillOpacity={wsp ? 0.2 : 0.14} stroke={wsp ? P.accent : col} strokeWidth={2} />
      <T x={cX(i)} y={y + 7} fs={Math.min(22, bs * 0.46)} weight={700} fill={wsp ? P.accent : col}>
        {p}
      </T>
    </g>
  );
  const etykieta = (y: number, s: string, col: string) => (
    <T x={labW} y={y + 7} fs={narrow ? 17 : 20} weight={700} anchor="end" fill={col}>
      {s}
    </T>
  );
  const wynik = (y: number, s: string, col: string) => (
    <T x={W - 14} y={y + 7} fs={narrow ? 17 : 20} weight={700} anchor="end" fill={col}>
      {s}
    </T>
  );
  const iloczyn = (ps: number[]) => ps.join(" · ");

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Rozkłady ${a} i ${b}: NWD ${g}, NWW ${l}`}>
      <style>{`
        .nw-pop { animation: nw-pop .45s cubic-bezier(.2,.9,.3,1.25) both; transform-box: fill-box; transform-origin: center; }
        @keyframes nw-pop { from { opacity: 0; transform: translateY(-30px) scale(.7); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .nw-pop { animation: none; } }
      `}</style>
      <T x={W / 2} y={34} fs={narrow ? 17 : 19} fill={P.muted}>
        te same czynniki stoją jeden nad drugim
      </T>

      {/* pary wspólne */}
      <SvgPart id="pary" anchor={[cX(cols.findIndex((c) => c.inA && c.inB)) + half + 10, rows.a - half - 12]}>
        <g pointerEvents="none">
          {etap >= 1 &&
            cols.map((c, i) =>
              c.inA && c.inB ? <rect key={i} x={cX(i) - half - 4} y={rows.a - half - 4} width={2 * half + 8} height={rows.b - rows.a + 2 * half + 8} rx={12} fill="none" stroke={P.accent} strokeWidth={2} strokeDasharray="5 4" /> : null,
            )}
        </g>
      </SvgPart>

      <SvgPart id="rozklad-a" anchor={[labW - 30, rows.a - 26]}>
        {etykieta(rows.a, `${a} =`, KOLOR_A)}
        {cols.map((c, i) => (c.inA ? blok(i, rows.a, c.p, KOLOR_A, etap >= 1 && c.inB, `a${i}`) : null))}
      </SvgPart>
      <SvgPart id="rozklad-b" anchor={[labW - 30, rows.b - 26]}>
        {etykieta(rows.b, `${b} =`, KOLOR_B)}
        {cols.map((c, i) => (c.inB ? blok(i, rows.b, c.p, KOLOR_B, etap >= 1 && c.inA, `b${i}`) : null))}
      </SvgPart>

      <SvgPart id="nwd" anchor={[labW - 34, rows.nwd - 26]}>
        {etykieta(rows.nwd, "NWD =", etap >= 2 ? P.accent : P.dim)}
        {etap >= 2 ? (
          <>
            {cols.map((c, i) => (c.inA && c.inB ? blok(i, rows.nwd, c.p, P.accent, true, `d${i}-${a}-${b}`, true) : null))}
            {wynik(rows.nwd, `= ${g}`, P.accent)}
            {!cols.some((c) => c.inA && c.inB) && (
              <T x={(cx0 + cX(cols.length - 1)) / 2} y={rows.nwd + 7} fs={17} fill={P.accent}>
                brak wspólnych czynników
              </T>
            )}
          </>
        ) : (
          <T x={(cx0 + cX(cols.length - 1) + bs / 2) / 2} y={rows.nwd + 7} fs={16} fill={P.dim}>
            ?
          </T>
        )}
      </SvgPart>

      <SvgPart id="nww" anchor={[labW - 34, rows.nww - 26]}>
        {etykieta(rows.nww, "NWW =", etap >= 3 ? P.text : P.dim)}
        {etap >= 3 ? (
          <>
            {cols.map((c, i) => blok(i, rows.nww, c.p, c.inA ? KOLOR_A : KOLOR_B, false, `w${i}-${a}-${b}`, true))}
            {wynik(rows.nww, `= ${l}`, P.text)}
          </>
        ) : (
          <T x={(cx0 + cX(cols.length - 1) + bs / 2) / 2} y={rows.nww + 7} fs={16} fill={P.dim}>
            ?
          </T>
        )}
      </SvgPart>

      <g pointerEvents="none">
        <T x={W / 2} y={H - 34} fs={narrow ? 17 : 16} fill={P.muted}>
          {etap === 0
            ? `${a} = ${iloczyn(fa)},  ${b} = ${iloczyn(fb)}`
            : etap === 1
              ? `wspólne: ${iloczyn(cols.filter((c) => c.inA && c.inB).map((c) => c.p)) || "brak"}`
              : etap === 2
                ? `NWD – tylko klocki, które są w obu rozkładach`
                : `NWW: cała liczba ${a} i brakujące klocki z ${b}`}
        </T>
        {etap >= 3 && (
          <T x={W / 2} y={H - 10} fs={narrow ? 17 : 16} weight={600} fill={P.accent}>
            {`sprawdzenie: ${g} · ${l} = ${g * l} = ${a} · ${b}`}
          </T>
        )}
      </g>
      <rect
        x={0}
        y={H - 60}
        width={W}
        height={60}
        fill="transparent"
        style={{ cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          scene.setValue("etap", (etap + 1) % 4);
        }}
      />
    </SvgStage>
  );
}
