/**
 * Prostokąty dzielników i skoki wielokrotności (SVG).
 *
 * Widok „prostokaty”: liczba n to n kwadratowych kafelków (babeczek). Układamy je w `rzedy` równych rzędów.
 * Gdy n dzieli się przez liczbę rzędów, powstaje pełny prostokąt rzedy × kolumny – to para dzielników n
 * (24 → 1 × 24, 2 × 12, 3 × 8, 4 × 6). Gdy się nie dzieli, zostają kafelki luzem (reszta) i prostokąt się nie domyka.
 * Pod spodem wszystkie dzielniki n połączone w pary (metoda par); odkrywają się, gdy liczba rzędów dojdzie do mniejszej
 * liczby z pary. Przycisk „następny prostokąt” przeskakuje do następnej liczby rzędów, która daje pełny prostokąt.
 * Liczba pierwsza daje tylko pasek 1 × n.
 *
 * Widok „skoki”: dwie żabki skaczą po osi od zera – co `a` i co `b` – i lądują na wielokrotnościach.
 * Wspólne lądowania (wspólne wielokrotności) są podświetlone. `b: 0` – tylko jedna żabka.
 *
 * Elementy (id → YAML `parts`): prostokat, rzedy, kolumny, reszta, pary, nastepny, skoki-a, skoki-b, wspolne.
 * Stan: widok ("prostokaty" | "skoki"), n (1–60), rzedy (1–n), a, b (długości skoków, b = 0 – brak), zakres (koniec osi).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { P, useElementSize, viewWidth } from "./plansza";
import { Btn, KOLOR_A, KOLOR_B, T, clampInt, dzielniki, odm, pierwsza } from "./prostokaty-dzielnikow-wspolne";

const H = 440;

export default function ProstokatyDzielnikow() {
  const widok = String(useSceneValue("widok", "prostokaty")) === "skoki" ? "skoki" : "prostokaty";
  return widok === "skoki" ? <Skoki /> : <Prostokaty />;
}

/* ───────────────────────── prostokąty ───────────────────────── */

function Prostokaty() {
  const scene = useScene();
  const n = clampInt(useSceneValue("n", 24), 1, 60, 24);
  const r = clampInt(useSceneValue("rzedy", 1), 1, n, 1);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 560;

  const q = Math.floor(n / r);
  const rem = n % r;
  const pelny = rem === 0;
  const colsAll = q + (rem ? 1 : 0);
  const D = dzielniki(n);
  const obrocony = pelny && r > n / r;

  /* obszar kafelków */
  const top = 92;
  const left = 54;
  const areaW = W - left - 24;
  const areaH = H - top - 150;
  const cs = Math.min(46, areaW / colsAll, areaH / r);
  const gap = Math.max(1, cs * 0.14);
  const gridW = colsAll * cs;
  const gridH = r * cs;
  const gx = left + (areaW - gridW) / 2;
  const gy = top + (areaH - gridH) / 2;

  const tiles = Array.from({ length: n }, (_, i) => {
    const luzem = i >= q * r;
    const row = luzem ? i - q * r : i % r;
    const col = luzem ? q : Math.floor(i / r);
    return { i, luzem, x: gx + col * cs, y: gy + row * cs };
  });
  const braki = rem ? r - rem : 0;

  /* napis u góry */
  let tytul: string;
  let podtytul: string;
  if (n === 1) {
    tytul = "1 kafelek: tylko 1 × 1";
    podtytul = "jedynka ma jeden dzielnik";
  } else if (pelny) {
    tytul = `${r} ${odm(r, "rząd", "rzędy", "rzędów")} po ${q} = ${n}`;
    podtytul = pierwsza(n)
      ? `${n} daje tylko pasek – ma dwa dzielniki: 1 i ${n}`
      : obrocony
        ? `to ten sam prostokąt co ${q} × ${r}, tylko obrócony`
        : `${r} i ${q} to dzielniki liczby ${n}`;
  } else {
    tytul = `${n} : ${r} = ${q} r. ${rem}`;
    podtytul = `${rem} ${odm(rem, "kafelek zostaje", "kafelki zostają", "kafelków zostaje")} luzem – prostokąt się nie domyka`;
  }

  /* pary dzielników (metoda par) */
  const k = D.length;
  const chipW = Math.min(46, (W - 40) / k);
  const chipY = H - 118;
  const chipX = (W - chipW * k) / 2;
  const odkryty = (d: number) => Math.min(d, n / d) <= r;
  const wPary = (d: number) => pelny && (d === r || d === q);
  const nastepnyR = D.find((d) => d > r) ?? 1;

  const sel = scene.active ?? scene.focus;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${n} kafelków w ${r} rzędach: ${tytul}`}>
      <style>{`
        .pd-tile { transition: transform .5s cubic-bezier(.3,.7,.2,1), opacity .3s; }
        @media (prefers-reduced-motion: reduce) { .pd-tile { transition: none; } }
      `}</style>

      <T x={W / 2} y={32} fs={narrow ? 21 : 23} weight={700} fill={pelny ? P.accent : P.warn}>
        {tytul}
      </T>
      <T x={W / 2} y={56} fs={narrow ? 17 : 16} fill={P.muted}>
        {podtytul}
      </T>

      {/* kafelki */}
      <SvgPart id="prostokat" anchor={[gx + Math.min(gridW, q * cs) - 4, gy - 4]}>
        <rect x={gx - 4} y={gy - 4} width={q * cs + 8} height={gridH + 8} rx={8} fill="transparent" stroke={pelny ? P.accent : "none"} strokeOpacity={0.55} strokeWidth={2} />
        {tiles
          .filter((t) => !t.luzem)
          .map((t) => (
            <rect
              key={t.i}
              className="pd-tile"
              x={0}
              y={0}
              width={cs - gap}
              height={cs - gap}
              rx={Math.min(6, cs * 0.2)}
              fill={KOLOR_A}
              fillOpacity={0.78}
              style={{ transform: `translate(${t.x + gap / 2}px, ${t.y + gap / 2}px)` }}
            />
          ))}
      </SvgPart>

      <SvgPart id="reszta" anchor={[gx + q * cs + cs / 2, gy - 14]}>
        {rem > 0 && (
          <g>
            {tiles
              .filter((t) => t.luzem)
              .map((t) => (
                <rect
                  key={t.i}
                  className="pd-tile"
                  x={0}
                  y={0}
                  width={cs - gap}
                  height={cs - gap}
                  rx={Math.min(6, cs * 0.2)}
                  fill={P.warn}
                  fillOpacity={0.8}
                  style={{ transform: `translate(${t.x + gap / 2}px, ${t.y + gap / 2}px)` }}
                />
              ))}
            {Array.from({ length: braki }, (_, j) => (
              <rect key={`b${j}`} x={gx + q * cs + gap / 2} y={gy + (rem + j) * cs + gap / 2} width={cs - gap} height={cs - gap} rx={Math.min(6, cs * 0.2)} fill="none" stroke={P.warn} strokeOpacity={0.7} strokeDasharray="4 3" strokeWidth={1.5} />
            ))}
          </g>
        )}
        {/* niewidoczne: gdy reszty nie ma, i tak zostaw coś do kliknięcia */}
        {rem === 0 && <rect x={gx + gridW} y={gy} width={1} height={1} fill="transparent" />}
      </SvgPart>

      {/* podpisy boków */}
      <SvgPart id="rzedy" anchor={[gx - 30, gy + gridH / 2 - 28]}>
        <line x1={gx - 14} x2={gx - 14} y1={gy} y2={gy + gridH} stroke={sel === "rzedy" ? P.accent : P.faint} strokeWidth={2} />
        <T x={gx - 22} y={gy + gridH / 2 + 7} fs={20} weight={700} anchor="end" fill={sel === "rzedy" ? P.accent : P.text}>
          {r}
        </T>
      </SvgPart>
      <SvgPart id="kolumny" anchor={[gx + (q * cs) / 2 + 30, gy - 26]}>
        <line x1={gx} x2={gx + q * cs} y1={gy - 12} y2={gy - 12} stroke={sel === "kolumny" ? P.accent : P.faint} strokeWidth={2} />
        <T x={gx + (q * cs) / 2} y={gy - 20} fs={20} weight={700} fill={sel === "kolumny" ? P.accent : P.text}>
          {q}
        </T>
      </SvgPart>

      {/* metoda par */}
      <SvgPart id="pary" anchor={[chipX - 4, chipY - 14]}>
        <T x={W / 2} y={chipY - 14} fs={16} fill={P.muted}>
          {`dzielniki liczby ${n} – w parach`}
        </T>
        {D.map((d, i) => {
          const on = odkryty(d);
          const cur = wPary(d);
          const cx = chipX + i * chipW + chipW / 2;
          return (
            <g key={d}>
              <rect x={cx - chipW / 2 + 2} y={chipY} width={chipW - 4} height={30} rx={8} fill={cur ? P.accent : "rgba(242,241,248,0.06)"} fillOpacity={cur ? 0.18 : 1} stroke={cur ? P.accent : P.faint} strokeWidth={cur ? 2 : 1} />
              <T x={cx} y={chipY + 21} fs={chipW < 34 ? 14 : 16} weight={cur ? 700 : 500} fill={cur ? P.accent : on ? P.text : P.dim}>
                {on ? d : "?"}
              </T>
            </g>
          );
        })}
        {/* łuki łączące pary: i ↔ k−1−i */}
        {D.slice(0, Math.ceil(k / 2)).map((d, i) => {
          const j = k - 1 - i;
          const x1 = chipX + i * chipW + chipW / 2;
          const x2 = chipX + j * chipW + chipW / 2;
          const on = odkryty(d);
          const cur = wPary(d);
          const depth = 6 + (Math.ceil(k / 2) - i) * 3;
          if (i === j)
            return <circle key={`a${d}`} cx={x1} cy={chipY + 38} r={3} fill={cur ? P.accent : on ? P.muted : P.faint} />;
          return (
            <path
              key={`a${d}`}
              d={`M${x1},${chipY + 32} Q${(x1 + x2) / 2},${chipY + 32 + depth * 2} ${x2},${chipY + 32}`}
              fill="none"
              stroke={cur ? P.accent : on ? P.muted : P.faint}
              strokeOpacity={on ? 0.9 : 0.5}
              strokeWidth={cur ? 2.5 : 1.5}
              strokeDasharray={on ? undefined : "3 4"}
            />
          );
        })}
      </SvgPart>

      <SvgPart id="nastepny" anchor={[W / 2 + 112, H - 44]}>
        <Btn x={W / 2 - 104} y={H - 50} w={208} label={nastepnyR === 1 ? "od początku: 1 rząd" : "następny prostokąt"} primary onClick={() => scene.setValue("rzedy", nastepnyR)} />
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── skoki ───────────────────────── */

function Skoki() {
  const a = clampInt(useSceneValue("a", 3), 1, 30, 3);
  const b = clampInt(useSceneValue("b", 4), 0, 30, 4);
  const L = clampInt(useSceneValue("zakres", 24), 6, 60, 24);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 560;

  const x0 = 30;
  const x1 = W - 30;
  const sx = (v: number) => x0 + ((x1 - x0) * v) / L;
  const step = (x1 - x0) / L;
  const yA = 172;
  const yB = 242;
  const mA = Array.from({ length: Math.floor(L / a) }, (_, i) => (i + 1) * a);
  const mB = b ? Array.from({ length: Math.floor(L / b) }, (_, i) => (i + 1) * b) : [];
  const wspolne = b ? mA.filter((m) => m % b === 0) : [];
  const key = `${a}-${b}-${L}`;
  const wszystkie = step >= 17;
  const fsNum = step >= 24 ? 15 : 13;
  const arcH = (len: number) => Math.min(78, Math.max(16, len * step * 0.42));

  const lista = (ms: number[], col: string, kogo: number, y: number) => {
    const pokaz = ms.slice(0, narrow ? 6 : 9);
    return (
      <T x={W / 2} y={y} fs={narrow ? 17 : 17} fill={col}>
        {`co ${kogo}: ${pokaz.join(", ")}, …`}
      </T>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Skoki co ${a}${b ? ` i co ${b}` : ""} na osi od 0 do ${L}`}>
      <style>{`
        .pd-arc { stroke-dasharray: 1; stroke-dashoffset: 0; animation: pd-draw .32s ease-out both; }
        .pd-dot { animation: pd-pop .25s ease-out both; transform-box: fill-box; transform-origin: center; }
        @keyframes pd-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        @keyframes pd-pop { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: scale(1); } }
        @media (prefers-reduced-motion: reduce) { .pd-arc, .pd-dot { animation: none; } }
      `}</style>

      {/* wspólne lądowania – pasy przez obie osie */}
      <SvgPart id="wspolne" anchor={[wspolne.length ? sx(wspolne[0]!) + 18 : W - 40, yA - 150]}>
        {wspolne.map((m) => (
          <g key={`w${m}`}>
            <rect x={sx(m) - 11} y={yA - 8} width={22} height={yB - yA + 16} rx={11} fill={P.accent} fillOpacity={0.14} stroke={P.accent} strokeWidth={2} />
          </g>
        ))}
        {!wspolne.length && <rect x={W - 40} y={yA - 150} width={1} height={1} fill="transparent" />}
      </SvgPart>

      {/* osie */}
      {[yA, yB].map((y, i) => (
        <g key={y} pointerEvents="none" opacity={i === 1 && !b ? 0 : 1}>
          <line x1={x0 - 8} x2={x1 + 8} y1={y} y2={y} stroke={P.line} strokeWidth={2} />
          {Array.from({ length: L + 1 }, (_, v) => (
            <line key={v} x1={sx(v)} x2={sx(v)} y1={y - 4} y2={y + 4} stroke={P.faint} strokeWidth={1.5} />
          ))}
        </g>
      ))}

      {/* liczby między osiami */}
      <g pointerEvents="none">
        {Array.from({ length: L + 1 }, (_, v) => {
          const inA = v > 0 && v % a === 0;
          const inB = b > 0 && v > 0 && v % b === 0;
          if (!wszystkie && !inA && !inB && v !== 0) return null;
          const col = inA && inB ? P.accent : inA ? KOLOR_A : inB ? KOLOR_B : P.dim;
          return (
            <T key={v} x={sx(v)} y={(yA + yB) / 2 + 5} fs={inA && inB ? fsNum + 2 : fsNum} weight={inA || inB ? 700 : 400} fill={col}>
              {v}
            </T>
          );
        })}
      </g>

      {/* żabka a: łuki nad górną osią */}
      <SvgPart id="skoki-a" anchor={[sx(Math.min(a, L)) + 10, yA - arcH(a) - 14]}>
        <g key={`a${key}`}>
          {mA.map((m, i) => {
            const p = m - a;
            const h = arcH(a);
            return (
              <g key={m}>
                <path className="pd-arc" pathLength={1} style={{ animationDelay: `${i * 0.22}s` }} d={`M${sx(p)},${yA} C${sx(p)},${yA - h * 1.33} ${sx(m)},${yA - h * 1.33} ${sx(m)},${yA}`} fill="none" stroke={KOLOR_A} strokeWidth={2.5} />
                <circle className="pd-dot" style={{ animationDelay: `${i * 0.22 + 0.28}s` }} cx={sx(m)} cy={yA} r={5.5} fill={KOLOR_A} />
              </g>
            );
          })}
          <circle cx={sx(0)} cy={yA} r={5.5} fill="none" stroke={KOLOR_A} strokeWidth={2} />
        </g>
      </SvgPart>

      {/* żabka b: łuki pod dolną osią */}
      <SvgPart id="skoki-b" anchor={[sx(Math.min(b || 1, L)) + 10, yB + arcH(b || 1) + 14]}>
        {b > 0 && (
          <g key={`b${key}`}>
            {mB.map((m, i) => {
              const p = m - b;
              const h = arcH(b);
              return (
                <g key={m}>
                  <path className="pd-arc" pathLength={1} style={{ animationDelay: `${i * 0.22}s` }} d={`M${sx(p)},${yB} C${sx(p)},${yB + h * 1.33} ${sx(m)},${yB + h * 1.33} ${sx(m)},${yB}`} fill="none" stroke={KOLOR_B} strokeWidth={2.5} />
                  <circle className="pd-dot" style={{ animationDelay: `${i * 0.22 + 0.28}s` }} cx={sx(m)} cy={yB} r={5.5} fill={KOLOR_B} />
                </g>
              );
            })}
            <circle cx={sx(0)} cy={yB} r={5.5} fill="none" stroke={KOLOR_B} strokeWidth={2} />
          </g>
        )}
      </SvgPart>

      {/* opis */}
      <g pointerEvents="none">
        <T x={W / 2} y={30} fs={narrow ? 20 : 22} weight={700} fill={P.text}>
          {b ? `Skoki co ${a} i co ${b}` : `Skoki co ${a} – wielokrotności ${a}`}
        </T>
        {b ? (
          <>
            {lista(mA, KOLOR_A, a, H - 82)}
            {lista(mB, KOLOR_B, b, H - 54)}
            <T x={W / 2} y={H - 22} fs={narrow ? 17 : 17} weight={700} fill={P.accent}>
              {wspolne.length ? `razem lądują na: ${wspolne.join(", ")}` : `do ${L} nie lądują razem`}
            </T>
          </>
        ) : (
          lista(mA, KOLOR_A, a, H - 54)
        )}
      </g>
    </SvgStage>
  );
}
