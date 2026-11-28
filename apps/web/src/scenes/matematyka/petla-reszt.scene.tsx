/**
 * Pętla reszt – zamiana ułamka zwykłego na dziesiętny dzieleniem (SVG).
 *
 * Po lewej dzielenie licznika przez mianownik krok po kroku: reszta · 10 : mianownik = cyfra, nowa reszta.
 * Po prawej koło wszystkich możliwych reszt (1 … m − 1 na obwodzie, 0 w środku). Każdy krok to strzałka
 * od starej reszty do nowej. Reszta 0 kończy dzielenie (rozwinięcie skończone, np. 1/4 = 0,25).
 * Gdy reszta się powtórzy, strzałki zamykają pętlę – od tej chwili cyfry powtarzają się bez końca
 * i zapisujemy je w nawiasie: 1/3 = 0,(3), 5/6 = 0,8(3), 1/7 = 0,(142857).
 *
 * Elementy (id → YAML `parts`): dzielenie, kolo, reszta-zero, petla, wynik, dalej.
 * Stan: l (licznik), m (mianownik, 2–12), krok (ile cyfr po przecinku już policzono).
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";

const H = 480;

interface Krok {
  /** dzielna w tym kroku (reszta · 10) */
  n: number;
  cyfra: number;
  reszta: number;
}

/** Dzielenie l : m – część całkowita, kroki po przecinku, gdzie zaczyna się okres. */
function dziel(l: number, m: number) {
  const calosci = Math.floor(l / m);
  const r0 = l % m;
  const kroki: Krok[] = [];
  const gdzie = new Map<number, number>(); // reszta → numer kroku, po którym wystąpiła (0 = po części całkowitej)
  gdzie.set(r0, 0);
  let r = r0;
  let okresOd = -1; // numer pierwszej cyfry okresu (od 1)
  while (r !== 0 && kroki.length < 20) {
    const n = r * 10;
    const c = Math.floor(n / m);
    r = n % m;
    kroki.push({ n, cyfra: c, reszta: r });
    if (r !== 0 && gdzie.has(r)) {
      okresOd = gdzie.get(r)! + 1;
      break;
    }
    gdzie.set(r, kroki.length);
  }
  return { calosci, r0, kroki, okresOd };
}

export default function PetlaReszt() {
  const scene = useScene();
  const uid = useId().replace(/:/g, "");
  const m = Math.max(2, Math.min(12, Math.round(Number(useSceneValue("m", 7)) || 7)));
  const l = Math.max(1, Math.min(99, Math.round(Number(useSceneValue("l", 1)) || 1)));
  const krokRaw = Math.max(0, Math.round(Number(useSceneValue("krok", 0)) || 0));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const narrow = W < 660;
  const sel = scene.active ?? scene.focus;
  const dim = (id: string) => (sel && sel !== id ? 0.3 : 1);

  const { calosci, r0, kroki, okresOd } = dziel(l, m);
  const krok = Math.min(kroki.length, krokRaw);
  const done = krok === kroki.length;
  const koniecZero = done && (r0 === 0 || kroki[kroki.length - 1]?.reszta === 0);
  const petla = done && okresOd > 0;
  const cyfry = kroki.slice(0, krok).map((k) => k.cyfra);

  /* ── zapis wyniku ── */
  let wynik = `${l} : ${m} = ${calosci}`;
  if (r0 === 0) wynik = `${l} : ${m} = ${calosci}`;
  else if (petla) {
    const przed = cyfry.slice(0, okresOd - 1).join("");
    const okres = cyfry.slice(okresOd - 1).join("");
    wynik += `,${przed}(${okres})`;
  } else if (koniecZero) wynik += `,${cyfry.join("")}`;
  else wynik += `,${cyfry.join("")}…`;
  const rozwiniety = petla ? (() => {
    const okres = cyfry.slice(okresOd - 1).join("");
    const przed = cyfry.slice(0, okresOd - 1).join("");
    let s = przed;
    while (s.length < 9) s += okres;
    return `${calosci},${s.slice(0, Math.max(9, przed.length + okres.length * 2))}…`;
  })() : "";

  /* ── koło reszt ── */
  const cx = narrow ? W / 2 : W * 0.74;
  const cy = narrow ? 180 : 250;
  const R = narrow ? Math.min(96, W / 2 - 40) : Math.min(165, W * 0.22);
  const nodeR = narrow ? 15 : 19;
  const pos = (r: number): [number, number] => {
    if (r === 0) return [cx, cy];
    const ang = -Math.PI / 2 + ((r - 1) / (m - 1)) * Math.PI * 2;
    return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)];
  };
  // ciąg reszt: r0, potem reszty kolejnych kroków
  const reszty = [r0, ...kroki.slice(0, krok).map((k) => k.reszta)];
  const odwiedzone = new Set(reszty);
  const obecna = reszty[reszty.length - 1]!;
  const wPetli = new Set<number>();
  if (petla) for (let i = okresOd - 1; i < reszty.length; i++) wPetli.add(reszty[i]!);

  const strzalki = reszty.slice(1).map((r, i) => {
    const from = reszty[i]!;
    const stepNo = i + 1; // numer cyfry po przecinku
    const inLoop = petla && stepNo >= okresOd;
    const col = inLoop ? P.accent : petla ? P.y : P.x;
    return { from, to: r, cyfra: kroki[i]!.cyfra, col, stepNo };
  });

  /* ── lista kroków dzielenia ── */
  const lx = narrow ? 16 : 30;
  const ly0 = narrow ? 326 : 118;
  const lh = narrow ? 23 : 27;
  const maxRows = narrow ? 7 : 12;
  const rows: { t: string; c: string; w?: number }[] = [];
  rows.push({ t: `${l} : ${m} = ${calosci}, reszta ${r0}${r0 === 0 ? " – koniec" : ""}`, c: P.text });
  kroki.slice(0, krok).forEach((k, i) => {
    const stepNo = i + 1;
    const powt = petla && i === krok - 1;
    const inLoop = petla && stepNo >= okresOd;
    rows.push({
      t: `${k.n} : ${m} = ${k.cyfra}, reszta ${k.reszta}${k.reszta === 0 ? " – koniec" : powt ? " – już była!" : ""}`,
      c: inLoop ? P.accent : petla ? P.y : P.x,
      w: powt || k.reszta === 0 ? 700 : 500,
    });
  });
  const shown = rows.slice(-maxRows);
  const fsRow = narrow ? 16 : 17;

  const canNext = !done;
  const btnY = narrow ? 302 : H - 46;
  const btnX = narrow ? W - 112 : lx;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dzielenie ${l} przez ${m}: ${wynik}`}>
      <defs>
        {[P.x, P.y, P.accent].map((c, i) => (
          <marker key={i} id={`${uid}-m${i}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" fill={c} />
          </marker>
        ))}
      </defs>

      {/* wynik */}
      <SvgPart id="wynik" anchor={[narrow ? W / 2 + 110 : lx + 250, 28]}>
        <g opacity={dim("wynik")} pointerEvents="none">
          <text x={narrow ? W / 2 : lx} y={narrow ? 36 : 50} textAnchor={narrow ? "middle" : "start"} fontSize={narrow ? 24 : 32} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            {wynik}
          </text>
          {rozwiniety && (
            <text x={narrow ? W / 2 : lx} y={narrow ? 58 : 80} textAnchor={narrow ? "middle" : "start"} fontSize={narrow ? 13 : 16} fill={P.muted} fontFamily={FONT}>
              {`= ${rozwiniety}  okres: ${cyfry.slice(okresOd - 1).length} ${cyfry.slice(okresOd - 1).length === 1 ? "cyfra" : cyfry.slice(okresOd - 1).length < 5 ? "cyfry" : "cyfr"}`}
            </text>
          )}
          {koniecZero && (
            <text x={narrow ? W / 2 : lx} y={narrow ? 58 : 80} textAnchor={narrow ? "middle" : "start"} fontSize={narrow ? 13 : 16} fill={P.muted} fontFamily={FONT}>
              reszta 0 – rozwinięcie skończone
            </text>
          )}
        </g>
      </SvgPart>

      {/* kroki dzielenia */}
      <SvgPart id="dzielenie" anchor={[lx + (narrow ? 260 : 330), ly0 - 18]}>
        <g opacity={dim("dzielenie")} pointerEvents="none">
          {shown.map((r, i) => (
            <text key={i} x={lx} y={ly0 + i * lh} fontSize={fsRow} fontWeight={r.w ?? 500} fill={r.c} fontFamily={FONT}>
              {r.t}
            </text>
          ))}
        </g>
      </SvgPart>

      {/* przycisk: następny krok */}
      <SvgPart id="dalej" anchor={[btnX + 104, btnY - 4]}>
        <g
          style={{ cursor: canNext ? "pointer" : "default" }}
          opacity={canNext ? dim("dalej") : 0.35}
          onClick={(e) => {
            e.stopPropagation();
            if (canNext) scene.setValue("krok", krok + 1);
            else scene.setValue("krok", 0);
          }}
        >
          <rect x={btnX} y={btnY - 22} width={96} height={34} rx={17} fill="none" stroke={P.accent} strokeWidth={2} />
          <text x={btnX + 48} y={btnY + 1} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            {canNext ? "dalej ›" : "od nowa"}
          </text>
        </g>
      </SvgPart>

      {/* koło reszt */}
      <SvgPart id="kolo" anchor={[cx + R * 0.72, cy - R * 0.72 - 14]}>
        <g opacity={dim("kolo")}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.faint} strokeWidth={1.5} strokeDasharray="3 6" pointerEvents="none" />
          {!narrow && (
            <text x={cx} y={cy + R + nodeR + 30} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT} pointerEvents="none">
              możliwe reszty z dzielenia przez {m}: 0, 1, …, {m - 1}
            </text>
          )}
        </g>
      </SvgPart>

      {/* strzałki (pętla) */}
      <SvgPart id="petla" anchor={[cx - R - 6, cy]}>
        <g opacity={dim("petla")} pointerEvents="none">
          {strzalki.map((s, i) => {
            const [x1, y1] = pos(s.from);
            const [x2, y2] = pos(s.to);
            const mi = s.col === P.accent ? 2 : s.col === P.y ? 1 : 0;
            if (s.from === s.to) {
              // pętelka na jednej reszcie (np. 1 : 3)
              const ang = Math.atan2(y1 - cy, x1 - cx);
              const ox = x1 + Math.cos(ang) * (nodeR + 20);
              const oy = y1 + Math.sin(ang) * (nodeR + 20);
              return (
                <g key={i}>
                  <circle cx={ox} cy={oy} r={17} fill="none" stroke={s.col} strokeWidth={2.5} />
                  <text x={ox + Math.cos(ang) * 30} y={oy + Math.sin(ang) * 30 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={s.col} fontFamily={FONT}>
                    {s.cyfra}
                  </text>
                </g>
              );
            }
            // łuk lekko wygięty do środka koła; końce na brzegach kółek
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;
            const qx = mx + (cx - mx) * 0.35;
            const qy = my + (cy - my) * 0.35;
            const d1 = Math.hypot(qx - x1, qy - y1) || 1;
            const d2 = Math.hypot(x2 - qx, y2 - qy) || 1;
            const sx = x1 + ((qx - x1) / d1) * (nodeR + 2);
            const sy = y1 + ((qy - y1) / d1) * (nodeR + 2);
            const ex = x2 - ((x2 - qx) / d2) * (nodeR + 4);
            const ey = y2 - ((y2 - qy) / d2) * (nodeR + 4);
            // cyfra przy łuku, odsunięta od środka cięciwy
            const lx2 = 0.25 * sx + 0.5 * qx + 0.25 * ex;
            const ly2 = 0.25 * sy + 0.5 * qy + 0.25 * ey;
            const nx = -(ey - sy);
            const ny = ex - sx;
            const nl = Math.hypot(nx, ny) || 1;
            const side = (lx2 - cx) * nx + (ly2 - cy) * ny > 0 ? 1 : -1;
            return (
              <g key={i}>
                <path d={`M${sx},${sy} Q${qx},${qy} ${ex},${ey}`} fill="none" stroke={s.col} strokeWidth={2.5} markerEnd={`url(#${uid}-m${mi})`} />
                <circle cx={lx2 + (side * nx * 13) / nl} cy={ly2 + (side * ny * 13) / nl} r={11} fill="#0b0a17" fillOpacity={0.85} />
                <text x={lx2 + (side * nx * 13) / nl} y={ly2 + (side * ny * 13) / nl + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={s.col} fontFamily={FONT}>
                  {s.cyfra}
                </text>
              </g>
            );
          })}
        </g>
      </SvgPart>

      {/* węzły reszt */}
      <g pointerEvents="none">
        {Array.from({ length: m - 1 }, (_, i) => i + 1).map((r) => {
          const [x, y] = pos(r);
          const vis = odwiedzone.has(r);
          const cur = r === obecna && !koniecZero;
          const loop = wPetli.has(r);
          return (
            <g key={r} opacity={sel && sel !== "kolo" && sel !== "petla" ? 0.3 : 1}>
              <circle cx={x} cy={y} r={nodeR} fill={vis ? (loop ? P.accent : petla ? P.y : P.x) : "#0b0a17"} fillOpacity={vis ? 0.22 : 1} stroke={cur ? P.accent : vis ? (loop ? P.accent : petla ? P.y : P.x) : P.faint} strokeWidth={cur ? 3.5 : 2} />
              <text x={x} y={y + 5.5} textAnchor="middle" fontSize={narrow ? 14 : 16} fontWeight={700} fill={vis ? P.text : P.dim} fontFamily={FONT}>
                {r}
              </text>
            </g>
          );
        })}
      </g>
      <SvgPart id="reszta-zero" anchor={[cx + nodeR + 14, cy - nodeR - 6]}>
        <g opacity={dim("reszta-zero")} pointerEvents="none">
          <circle cx={cx} cy={cy} r={nodeR + 3} fill={koniecZero ? P.accent : "#0b0a17"} fillOpacity={koniecZero ? 0.3 : 1} stroke={koniecZero ? P.accent : P.muted} strokeWidth={koniecZero ? 3.5 : 2} />
          <text x={cx} y={cy + 5.5} textAnchor="middle" fontSize={narrow ? 14 : 16} fontWeight={700} fill={P.text} fontFamily={FONT}>
            0
          </text>
          {!narrow && (
            <text x={cx} y={cy + nodeR + 22} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT}>
              koniec
            </text>
          )}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
