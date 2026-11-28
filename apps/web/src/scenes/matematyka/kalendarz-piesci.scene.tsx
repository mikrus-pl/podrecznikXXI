/**
 * Kalendarz na kostkach pięści (SVG).
 *
 * Tryb „piesci” – dwie zaciśnięte pięści kciukami do środka. Liczymy miesiące od skrajnej lewej kostki:
 * kostka – dołek – kostka… Miesiąc na kostce ma 31 dni, w dołku – 30 (luty 28 albo 29). Po lipcu przechodzimy
 * na pierwszą kostkę drugiej dłoni, więc lipiec i sierpień mają po 31 dni. Pod spodem pasek roku: długość
 * odcinka = liczba dni miesiąca. Kliknięcie miesiąca na pasku przesuwa licznik.
 * Tryb „skok” – liczenie dni między datami: od daty startu skaczemy do końca miesiąca, potem resztę dni
 * w następnym miesiącu (25 kwietnia + 14 dni: 5 dni do końca kwietnia, zostaje 9 → 9 maja).
 * `wlacznie` – liczymy dni trwania wydarzenia razem z dniem pierwszym i ostatnim (29 maja – 3 czerwca: 3 + 3 = 6).
 *
 * Elementy (id → YAML `parts`):
 *   piesci: kostka, dolek, luty, lipiec-sierpien, pasek-roku,
 *   skok:   start, koniec-miesiaca, reszta-dni, pasek-roku, wynik.
 * Stan (`params` / `state` / `controls`):
 *   tryb ("piesci" | "skok"), miesiac (1–12: do którego miesiąca doliczyliśmy), przestepny (luty 29 dni),
 *   m, d (data startu: miesiąc 1–12 i dzień), n (ile dni dodajemy), wlacznie (bool), etap (0–2: ile skoków widać).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { MIESIACA, MIESIACE, MIES_KROTKO, RZYM, dniMiesiaca, odmiana } from "./zegar-skoki-wspolne";

const H = 440;

/** Kolor miesiąca: 31 dni – akcent (kostka), 30 – cyjan (dołek), luty – róż (wyjątek). */
const kolor = (m: number) => (m === 2 ? P.warn : dniMiesiaca(m) === 31 ? P.accent : P.x);

/** Gdzie leży miesiąc: [dłoń 0/1, pozycja 0…6 (parzyste = kostki, nieparzyste = dołki)]. */
const MIEJSCE: [number, number][] = [
  [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 0], [1, 1], [1, 2], [1, 3], [1, 4],
];

function PasekRoku({ x0, x1, y, h, przestepny, wybrane, narrow, onPick }: { x0: number; x1: number; y: number; h: number; przestepny: boolean; wybrane: (m: number) => "on" | "dim" | "off"; narrow: boolean; onPick?: (m: number) => void }) {
  const total = przestepny ? 366 : 365;
  const gap = 2;
  const unit = (x1 - x0 - gap * 11) / total;
  let x = x0;
  return (
    <g fontFamily={FONT}>
      {Array.from({ length: 12 }, (_, i) => {
        const m = i + 1;
        const dm = dniMiesiaca(m, przestepny);
        const w = dm * unit;
        const st = wybrane(m);
        const g = (
          <g
            key={m}
            style={{ cursor: onPick ? "pointer" : undefined }}
            onClick={
              onPick
                ? (e) => {
                    e.stopPropagation();
                    onPick(m);
                  }
                : undefined
            }
          >
            <rect x={x} y={y} width={w} height={h} rx={4} fill={kolor(m)} fillOpacity={st === "on" ? 0.75 : st === "dim" ? 0.1 : 0.3} stroke={st === "on" ? kolor(m) : "none"} strokeWidth={2} />
            <text x={x + w / 2} y={y + h / 2} dy="0.36em" textAnchor="middle" fontSize={narrow ? 12 : 14} fontWeight={700} fill={st === "on" ? "#0b0a1c" : P.text} opacity={st === "dim" ? 0.4 : 1} pointerEvents="none">
              {dm}
            </text>
            <text x={x + w / 2} y={y - 9} textAnchor="middle" fontSize={narrow ? 12 : 13} fill={st === "on" ? kolor(m) : P.muted} opacity={st === "dim" ? 0.45 : 1} pointerEvents="none">
              {narrow ? RZYM[i] : MIES_KROTKO[i]}
            </text>
          </g>
        );
        x += w + gap;
        return g;
      })}
    </g>
  );
}

export default function KalendarzPiesci() {
  const tryb = String(useSceneValue("tryb", "piesci"));
  return tryb === "skok" ? <Skok /> : <Piesci />;
}

/* ───────────────────────── tryb: pięści ───────────────────────── */

function Piesci() {
  const scene = useScene();
  const sel = scene.active ?? scene.focus;
  const miesiac = Math.max(1, Math.min(12, Math.round(Number(useSceneValue("miesiac", 12)) || 12)));
  const przestepny = !!useSceneValue("przestepny", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  const gapMid = narrow ? 16 : 34;
  const fw = Math.min(330, (W - 2 * (narrow ? 12 : 40) - gapMid) / 2); // szerokość pięści
  const fx = [W / 2 - gapMid / 2 - fw, W / 2 + gapMid / 2];
  const rk = fw / 12.5; // promień kostki
  const ky = narrow ? 112 : 118; // środek kostek
  const bodyTop = ky - rk * 0.15;
  const bodyH = narrow ? 92 : 112;

  /** x kostki/dołka: pozycja 0…6 na dłoni (dla prawej dłoni licząc od jej lewej – kciuk jest po lewej). */
  const kx = (hand: number, pos: number) => {
    const inner = fw * 0.08; // miejsce na kciuk po stronie środka
    const start = hand === 0 ? fx[0]! + rk * 1.2 : fx[1]! + inner + rk * 1.2;
    const span = fw - inner - rk * 2.4;
    return start + (pos / 6) * span;
  };

  const fist = (hand: number) => {
    const x = fx[hand]!;
    const thumbX = hand === 0 ? x + fw - fw * 0.2 : x;
    return (
      <g key={hand} pointerEvents="none">
        <rect x={x} y={bodyTop} width={fw} height={bodyH} rx={rk * 1.1} fill="rgba(242,241,248,0.07)" stroke={P.muted} strokeOpacity={0.6} strokeWidth={2} />
        {/* palce (linie między kostkami) */}
        {[1, 3, 5].map((pos) => (
          <path key={pos} d={`M${kx(hand, pos)},${ky + rk * 2.7} q${hand === 0 ? -4 : 4},${bodyH * 0.2} 0,${bodyH * 0.4}`} fill="none" stroke={P.muted} strokeOpacity={0.35} strokeWidth={1.6} />
        ))}
        {/* kciuk */}
        <rect x={thumbX} y={bodyTop + bodyH * 0.5} width={fw * 0.2} height={bodyH * 0.46} rx={fw * 0.08} fill="rgba(242,241,248,0.06)" stroke={P.muted} strokeOpacity={0.45} strokeWidth={1.6} />
        {/* kostki */}
        {[0, 2, 4, 6].map((pos) => (
          <circle key={pos} cx={kx(hand, pos)} cy={ky} r={rk} fill="#26234a" stroke={P.muted} strokeOpacity={0.7} strokeWidth={2} />
        ))}
      </g>
    );
  };

  const dm = (m: number) => dniMiesiaca(m, przestepny);
  const cur = miesiac;
  const nazwaMiejsca = (m: number) => (m === 2 ? "dołek, ale to luty" : MIEJSCE[m - 1]![1] % 2 === 0 ? "kostka" : "dołek");

  const label = (m: number) => {
    const [hand, pos] = MIEJSCE[m - 1]!;
    const x = kx(hand, pos);
    const kost = pos % 2 === 0;
    const counted = m <= cur;
    const on = m === cur;
    const yName = kost ? ky - rk - 12 : ky + rk * 2.35;
    const c = kolor(m);
    return (
      <g key={m} opacity={counted ? 1 : 0.18} pointerEvents="none" fontFamily={FONT}>
        {on && <circle cx={x} cy={kost ? ky : ky + rk * 0.95} r={rk * (kost ? 1.15 : 0.75)} fill="none" stroke={c} strokeWidth={3} />}
        {!kost && <circle cx={x} cy={ky + rk * 0.95} r={rk * 0.6} fill={c} fillOpacity={0.3} />}
        {kost && <circle cx={x} cy={ky} r={rk * 0.62} fill={c} fillOpacity={0.28} />}
        <text x={x} y={kost ? ky : ky + rk * 0.95} dy="0.36em" textAnchor="middle" fontSize={narrow ? 13 : 15} fontWeight={700} fill={c}>
          {dm(m)}
        </text>
        <text x={x} y={yName} textAnchor="middle" fontSize={narrow ? 12 : 14} fontWeight={on ? 700 : 500} fill={on ? c : P.text}>
          {narrow ? RZYM[m - 1] : MIES_KROTKO[m - 1]}
        </text>
      </g>
    );
  };

  const [l7x, l8x] = [kx(0, 6), kx(1, 0)];
  const barY = narrow ? 338 : 330;
  const total = przestepny ? 366 : 365;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Miesiące na kostkach: ${MIESIACE[cur - 1]} ma ${dm(cur)} dni`}>
      {fist(0)}
      {fist(1)}
      <SvgPart id="kostka" anchor={[kx(0, 0) - rk * 0.2, ky - rk - 40]}>
        <circle cx={kx(0, 0)} cy={ky} r={rk * 1.25} fill="transparent" stroke={P.accent} strokeWidth={sel === "kostka" ? 3 : 0} />
      </SvgPart>
      <SvgPart id="dolek" anchor={[kx(0, 3), ky + rk + 22]}>
        <circle cx={kx(0, 3)} cy={ky + rk * 0.95} r={rk * 0.95} fill="transparent" stroke={P.x} strokeWidth={sel === "dolek" ? 3 : 0} />
      </SvgPart>
      <SvgPart id="luty" anchor={[kx(0, 1), ky + rk + 22]}>
        <circle cx={kx(0, 1)} cy={ky + rk * 0.95} r={rk * 0.95} fill="transparent" stroke={P.warn} strokeWidth={sel === "luty" ? 3 : 0} />
      </SvgPart>
      <SvgPart id="lipiec-sierpien" anchor={[(l7x + l8x) / 2, ky - rk - 44]}>
        <rect x={l7x - rk * 1.3} y={ky - rk * 1.3} width={l8x - l7x + rk * 2.6} height={rk * 2.6} rx={rk * 1.3} fill="transparent" stroke={P.accent} strokeWidth={sel === "lipiec-sierpien" ? 3 : 0} strokeDasharray="6 5" />
        {cur >= 8 && (
          <path d={`M${l7x + rk * 0.7},${ky - rk * 1.05} Q${(l7x + l8x) / 2},${ky - rk * 2.2} ${l8x - rk * 0.7},${ky - rk * 1.05}`} fill="none" stroke={P.accent} strokeWidth={2} strokeDasharray="4 4" />
        )}
      </SvgPart>
      {Array.from({ length: 12 }, (_, i) => label(i + 1))}

      {/* opis bieżącego miesiąca */}
      <text x={W / 2} y={narrow ? 262 : 286} textAnchor="middle" fontSize={narrow ? 19 : 24} fontWeight={700} fill={kolor(cur)} fontFamily={FONT} pointerEvents="none">
        {`${RZYM[cur - 1]} ${MIESIACE[cur - 1]} – ${nazwaMiejsca(cur)} – ${dm(cur)} dni`}
      </text>

      <SvgPart id="pasek-roku" anchor={[W - 28, barY - 30]}>
        <PasekRoku
          x0={narrow ? 12 : 40}
          x1={W - (narrow ? 12 : 40)}
          y={barY}
          h={narrow ? 30 : 34}
          przestepny={przestepny}
          narrow={narrow}
          wybrane={(m) => (m === cur ? "on" : m < cur ? "off" : "dim")}
          onPick={(m) => scene.setValue("miesiac", m)}
        />
        <text x={W / 2} y={H - 18} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          {`7 · 31 + 4 · 30 + ${przestepny ? 29 : 28} = ${total} dni${przestepny ? " (rok przestępny)" : ""}`}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb: skok do końca miesiąca ───────────────────────── */

function Skok() {
  const scene = useScene();
  const sel = scene.active ?? scene.focus;
  const m = Math.max(1, Math.min(12, Math.round(Number(useSceneValue("m", 4)) || 4)));
  const przestepny = !!useSceneValue("przestepny", false);
  const dim = dniMiesiaca(m, przestepny);
  const d = Math.max(1, Math.min(dim, Math.round(Number(useSceneValue("d", 25)) || 1)));
  const n = Math.max(0, Math.min(27, Math.round(Number(useSceneValue("n", 14)) || 0)));
  const wlacznie = !!useSceneValue("wlacznie", false);
  const etap = Math.max(0, Math.min(2, Math.round(Number(useSceneValue("etap", 2)))));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  const m2 = (m % 12) + 1;
  const doKonca = dim - d; // skoki do ostatniego dnia miesiąca
  const przelom = n > doKonca;
  const reszta = przelom ? n - doKonca : 0;
  const endDay = przelom ? reszta : d + n;
  const endM = przelom ? m2 : m;

  // komórki: od dnia startu do dnia końca
  const cells: { day: number; mon: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const dd = d + i;
    cells.push(dd <= dim ? { day: dd, mon: m } : { day: dd - dim, mon: m2 });
  }
  const pad = narrow ? 14 : 44;
  const cw = Math.min(narrow ? 40 : 52, (W - 2 * pad) / cells.length);
  const sx = (W - cw * cells.length) / 2;
  const cy = narrow ? 150 : 156;
  const ch = narrow ? 40 : 46;
  const cx = (i: number) => sx + i * cw + cw / 2;
  const lastIdx = doKonca; // indeks ostatniego dnia miesiąca startu
  const fsDay = Math.min(narrow ? 14 : 17, cw * 0.48);

  const arc = (i0: number, i1: number, col: string, label: string, id: string, show: boolean) => {
    const xa = cx(i0);
    const xb = cx(i1);
    const hgt = Math.min(70, Math.max(26, (xb - xa) * 0.45));
    return (
      <SvgPart id={id} anchor={[(xa + xb) / 2 + 26, cy - hgt - 30]}>
        <g opacity={show ? 1 : 0} style={{ transition: "opacity .4s" }} pointerEvents="none">
          <path d={`M${xa},${cy - 4} C${xa},${cy - hgt * 1.3} ${xb},${cy - hgt * 1.3} ${xb},${cy - 4}`} fill="none" stroke={col} strokeWidth={sel === id ? 4 : 2.8} />
          <path d={`M${xb},${cy - 4} l-8,-9 M${xb},${cy - 4} l-1,-12`} stroke={col} strokeWidth={2.8} strokeLinecap="round" />
          <rect x={(xa + xb) / 2 - 38} y={cy - hgt - 24} width={76} height={24} rx={12} fill={P.panel} stroke={col} strokeOpacity={0.6} />
          <text x={(xa + xb) / 2} y={cy - hgt - 12} dy="0.36em" textAnchor="middle" fontSize={14} fontWeight={700} fill={col} fontFamily={FONT}>
            {label}
          </text>
        </g>
      </SvgPart>
    );
  };

  const brace = (i0: number, i1: number, col: string, label: string, id: string, show: boolean) => {
    const xa = sx + i0 * cw + 3;
    const xb = sx + (i1 + 1) * cw - 3;
    const y = cy + ch + 10;
    return (
      <SvgPart id={id} anchor={[(xa + xb) / 2 + 30, y + 30]}>
        <g opacity={show ? 1 : 0} style={{ transition: "opacity .4s" }} pointerEvents="none">
          <path d={`M${xa},${y} v8 H${xb} v-8`} fill="none" stroke={col} strokeWidth={2.4} />
          <text x={(xa + xb) / 2} y={y + 28} textAnchor="middle" fontSize={14} fontWeight={700} fill={col} fontFamily={FONT}>
            {label}
          </text>
        </g>
      </SvgPart>
    );
  };

  const nm1 = MIESIACE[m - 1]!;
  const dz = (k: number) => `${k} ${odmiana(k, ["dzień", "dni", "dni"])}`;
  const tytul = wlacznie ? `od ${d} ${MIESIACA[m - 1]} do ${endDay} ${MIESIACA[endM - 1]} włącznie` : `${d} ${MIESIACA[m - 1]} + ${dz(n)} = ?`;
  let l1 = "";
  let l2 = "";
  let wynik = "";
  if (wlacznie) {
    const a = przelom ? dim - d + 1 : n + 1;
    l1 = przelom ? `${nm1}: ${dim} − ${d} + 1 = ${dz(a)}` : `${endDay} − ${d} + 1 = ${dz(a)}`;
    l2 = przelom ? `${MIESIACE[m2 - 1]}: 1 … ${reszta} → ${dz(reszta)}` : "";
    wynik = przelom ? `razem ${a} + ${reszta} = ${dz(n + 1)}` : `razem ${dz(n + 1)}`;
  } else if (przelom) {
    l1 = `${nm1} ma ${dim} dni → do końca: ${dim} − ${d} = ${dz(doKonca)}`;
    l2 = `zostaje ${n} − ${doKonca} = ${dz(reszta)} w nowym miesiącu`;
    wynik = `${endDay} ${MIESIACA[endM - 1]}`;
  } else {
    l1 = `${d} + ${n} = ${d + n} – nie wychodzimy poza ${MIESIACE[m - 1]}`;
    wynik = `${endDay} ${MIESIACA[endM - 1]}`;
  }
  const fsTxt = narrow ? 15 : 18;
  const show1 = etap >= 1;
  const show2 = etap >= 2;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${tytul}: ${wynik}`}>
      <text x={W / 2} y={narrow ? 30 : 34} textAnchor="middle" fontSize={narrow ? 17 : 21} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        {tytul}
      </text>

      {/* nazwy miesięcy nad grupami komórek */}
      {[m, ...(przelom ? [m2] : [])].map((mm, gi) => {
        const i0 = gi === 0 ? 0 : lastIdx + 1;
        const i1 = gi === 0 ? Math.min(lastIdx, n) : n;
        const xm = (sx + i0 * cw + sx + (i1 + 1) * cw) / 2;
        return (
          <text key={mm} x={xm} y={wlacznie ? cy - 14 : cy + ch + 26} textAnchor="middle" fontSize={narrow ? 13 : 15} fill={kolor(mm)} fontFamily={FONT} pointerEvents="none">
            {MIESIACE[mm - 1]} ({dniMiesiaca(mm, przestepny)} dni)
          </text>
        );
      })}

      {/* komórki dni */}
      <g fontFamily={FONT} pointerEvents="none">
        {cells.map((c, i) => {
          const first = i === 0;
          const last = i === n;
          const inSecond = c.mon !== m;
          const counted = wlacznie || first || last;
          const col = kolor(c.mon);
          return (
            <g key={i}>
              <rect
                x={sx + i * cw + 1.5}
                y={cy}
                width={cw - 3}
                height={ch}
                rx={6}
                fill={col}
                fillOpacity={(last && show2) || first ? 0.5 : wlacznie && show1 && (!inSecond || show2) ? 0.3 : 0.1}
                stroke={first || (last && show2) ? col : "none"}
                strokeWidth={2.4}
              />
              <text x={cx(i)} y={cy + ch / 2} dy="0.36em" textAnchor="middle" fontSize={fsDay} fontWeight={counted ? 700 : 500} fill={P.text}>
                {c.day}
              </text>
            </g>
          );
        })}
        {przelom && <line x1={sx + (lastIdx + 1) * cw} y1={cy - 10} x2={sx + (lastIdx + 1) * cw} y2={cy + ch + 10} stroke={P.text} strokeWidth={2} strokeDasharray="4 4" />}
      </g>
      <SvgPart id="start" anchor={[cx(0) - 4, cy + ch + 34]}>
        <rect x={sx + 1.5} y={cy} width={cw - 3} height={ch} rx={6} fill="transparent" stroke={P.text} strokeWidth={sel === "start" ? 3 : 0} />
      </SvgPart>

      {wlacznie ? (
        <>
          {brace(0, przelom ? lastIdx : n, kolor(m), dz(przelom ? dim - d + 1 : n + 1), "koniec-miesiaca", show1)}
          {przelom && brace(lastIdx + 1, n, kolor(m2), dz(reszta), "reszta-dni", show2)}
        </>
      ) : przelom ? (
        <>
          {doKonca > 0 && arc(0, lastIdx, kolor(m), dz(doKonca), "koniec-miesiaca", show1)}
          {arc(lastIdx, n, kolor(m2), dz(reszta), "reszta-dni", show2)}
        </>
      ) : (
        n > 0 && arc(0, n, kolor(m), dz(n), "reszta-dni", show1)
      )}

      {/* opis */}
      <SvgPart id="wynik" anchor={[W - 26, (narrow ? 286 : 290) - 8]}>
        <g fontFamily={FONT} pointerEvents="none">
          <text x={W / 2} y={narrow ? 262 : 266} textAnchor="middle" fontSize={fsTxt} fill={show1 ? P.text : P.dim}>
            {show1 ? l1 : "…"}
          </text>
          <text x={W / 2} y={narrow ? 286 : 294} textAnchor="middle" fontSize={fsTxt} fill={show2 ? P.text : P.dim}>
            {show2 ? l2 : ""}
          </text>
          <text x={W / 2} y={narrow ? 318 : 332} textAnchor="middle" fontSize={narrow ? 22 : 28} fontWeight={700} fill={show2 || (!przelom && show1) ? P.accent : P.dim}>
            {show2 || (!przelom && show1) ? wynik : "?"}
          </text>
        </g>
      </SvgPart>

      <SvgPart id="pasek-roku" anchor={[W - 26, H - 62]}>
        <PasekRoku
          x0={narrow ? 12 : 40}
          x1={W - (narrow ? 12 : 40)}
          y={H - 48}
          h={narrow ? 26 : 30}
          przestepny={przestepny}
          narrow={narrow}
          wybrane={(mm) => (mm === m || (przelom && mm === m2) ? "on" : "dim")}
        />
      </SvgPart>
    </SvgStage>
  );
}
