/**
 * Siły międzycząsteczkowe: napięcie powierzchniowe, kształt kropli, menisk i włoskowatość (SVG, bez three.js).
 * zespół: f7 – fizyka kl. VII SP, lekcja „Cząsteczki się przyciągają: krople, menisk i napięcie powierzchniowe”.
 *
 * Tryby (`tryb`):
 *   "czasteczki" – woda przy powierzchni w ogromnym powiększeniu (cząsteczki jako kulki, układ lekko nieregularny).
 *                  Wybrana cząsteczka (`wybrana`: "srodek" | "powierzchnia", albo kliknięta) pokazuje strzałki
 *                  przyciągania do sąsiadów (żółte, jednakowej długości – sąsiedzi w tej samej odległości) i ich
 *                  wypadkową (różowa). W głębi przyciąganie z każdej strony – wypadkowa ≈ 0; na powierzchni sąsiedzi
 *                  są tylko z boków i od dołu – wypadkowa celuje w głąb cieczy. `blona`: warstwa powierzchniowa
 *                  zaznaczona jak napięta błona, wypadkowe przy każdej cząsteczce powierzchni.
 *   "kropla"     – kropla wody tej samej objętości (w rysunku: to samo pole przekroju) na podłożu `podloze`:
 *                  "lisc" (woskowy nalot, kąt zwilżania ok. 140°) albo "szklo" (czysta szyba, ok. 30°);
 *                  `plyn`: woda z płynem do naczyń (słabsze napięcie powierzchniowe – kropla płaska: 75° i 18°; kąty umowne, porównawcze).
 *                  Strzałki: spójność (woda–woda) i przyleganie (woda–podłoże) – długości umowne, porównawcze.
 *                  Obok kropla w powietrzu – kula (najmniejsza powierzchnia przy danej objętości).
 *   "menisk"     – szklana rurka o promieniu `r` (0,25–2 mm) w wodzie i w rtęci. Wysokość słupka z prawa Jurina:
 *                  woda (napięcie 0,073 N/m, kąt 0°): h ≈ 14,8 mm : r; rtęć (0,485 N/m, kąt 140°): h ≈ −5,6 mm : r.
 *                  Woda: menisk wklęsły i słupek wyżej niż w naczyniu; rtęć: menisk wypukły i słupek niżej.
 *                  Rurki narysowane szerzej, niż są naprawdę (umowność – podpis z promieniem).
 *
 * Elementy (id → YAML `parts`):
 *   czasteczki: "srodek", "powierzchnia", "sily", "wypadkowa", "blona", "powietrze"
 *   kropla:     "kropla", "spojnosc", "przyleganie", "podloze", "kula"
 *   menisk:     "woda", "rtec", "menisk-wklesly", "menisk-wypukly", "rurka"
 * Stan (`params` / `state` / `controls`): tryb ("czasteczki"), wybrana ("srodek"), blona (false),
 *   podloze ("lisc"), plyn (false), r (0.5).
 */
import { type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Strzalka, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize } from "./svg-wspolne";

const pl = (x: number, d = 1) => {
  const r = Math.round(x * 10 ** d) / 10 ** d;
  return (r < 0 ? "−" : "") + Math.abs(r).toLocaleString("pl-PL", { maximumFractionDigits: d });
};

function Napis({ x, y, t, c = F.text, size = 15, b = false, anchor = "start" }: { x: number; y: number; t: string; c?: string; size?: number; b?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={b ? 700 : 500} fill={c} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke" style={{ fontVariantNumeric: "tabular-nums" }}>
      {t}
    </text>
  );
}

/* ───────────────────────── tryb „czasteczki” ───────────────────────── */

interface Czastka {
  x: number;
  y: number;
  rz: number; // rząd (0 = powierzchnia)
}

function siatka(W: number, ySurf: number, yBottom: number, dx: number): Czastka[] {
  const rnd = seeded(11);
  const dy = dx * 0.87;
  const out: Czastka[] = [];
  const rows = Math.ceil((yBottom - ySurf) / dy) + 2;
  const cols = Math.ceil(W / dx) + 4;
  for (let j = 0; j < rows; j++) {
    for (let i = -2; i < cols; i++) {
      const jit = j === 0 ? 0.05 : 0.09;
      out.push({ x: i * dx + (j % 2 ? dx / 2 : 0) + (rnd() - 0.5) * jit * dx, y: ySurf + j * dy + (rnd() - 0.5) * jit * dx, rz: j });
    }
  }
  return out;
}

export default function SilyMiedzyczasteczkowe() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "czasteczki"));
  const wybrana = String(useSceneValue("wybrana", "srodek"));
  const blona = !!useSceneValue("blona", false);
  const podloze = String(useSceneValue("podloze", "lisc")) === "szklo" ? "szklo" : "lisc";
  const plyn = !!useSceneValue("plyn", false);
  const rIn = Number(useSceneValue("r", 0.5));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = Math.max(300, Math.round(size.w || 640));
  const H = Math.max(320, Math.round(size.h || 440));
  const narrow = W < 560;
  const fs = narrow ? 14.5 : 15.5;

  let tresc: ReactNode;

  if (tryb === "kropla") {
    // ───────────── kropla na podłożu ─────────────
    const kat = podloze === "lisc" ? (plyn ? 75 : 140) : plyn ? 18 : 30; // kąt zwilżania, stopnie (umownie)
    const th = (kat * Math.PI) / 180;
    // pole przekroju kropli (px²) – jedno dla wszystkich podłoży; najpłaściej rozlana kropla musi się zmieścić
    const fit = (deg: number) => {
      const t = (deg * Math.PI) / 180;
      const Rm = (W - 40) / (2 * Math.sin(t));
      return Rm * Rm * (t - Math.sin(t) * Math.cos(t));
    };
    const A = Math.min(Math.min(W * W, H * H) * 0.055, fit(18), fit(30));
    const R = Math.sqrt(A / (th - Math.sin(th) * Math.cos(th)));
    const pol = R * Math.sin(th); // połowa szerokości podstawy
    const hk = R * (1 - Math.cos(th)); // wysokość kropli
    const yB = H - 92;
    const cx = W * (narrow ? 0.5 : 0.56);
    const large = th > Math.PI / 2 ? 1 : 0;
    const d = `M${cx - pol},${yB} A${R},${R} 0 ${large} 1 ${cx + pol},${yB} Z`;
    const rk = Math.sqrt(A / Math.PI);
    const kx = narrow ? W - rk - 22 : 30 + rk;
    const ky = (narrow ? 84 : 74) + rk;
    // strzałki: spójność (w kropli) i przyleganie (przy podłożu) – długości porównawcze
    const sp = (plyn ? 0.55 : 1) * Math.min(30, R * 0.55);
    const pr = (podloze === "szklo" ? 1.15 : 0.35) * 30;
    const srod = { x: cx, y: yB - Math.min(hk * 0.5, 40) };
    const brzeg = { x: cx + pol - Math.min(18, pol * 0.3), y: yB - 6 };
    tresc = (
      <>
        <SvgPart id="podloze" anchor={[W - 30, yB + 26]}>
          <rect x={10} y={yB} width={W - 20} height={22} rx={4} fill={podloze === "lisc" ? "#3f6b3a" : F.cold} opacity={podloze === "lisc" ? 0.85 : 0.3} />
          <Napis x={W - 18} y={yB + 44} t={podloze === "lisc" ? "liść z woskowym nalotem" : "czysta szyba"} c={F.muted} size={14} anchor="end" />
        </SvgPart>
        <SvgPart id="kropla" anchor={[cx - pol - 18, yB - hk * 0.6]}>
          <path d={d} fill={F.minus} opacity={0.45} stroke={F.cold} strokeWidth={2} />
          <ellipse cx={cx - pol * 0.35} cy={yB - hk * 0.7} rx={Math.max(4, pol * 0.12)} ry={Math.max(2.5, hk * 0.08)} fill="#fff" opacity={0.35} />
        </SvgPart>
        <SvgPart id="spojnosc">
          <Strzalka from={srod} to={{ x: srod.x - sp, y: srod.y }} color={F.light} width={2.6} />
          <Strzalka from={srod} to={{ x: srod.x + sp, y: srod.y }} color={F.light} width={2.6} />
          <Strzalka from={srod} to={{ x: srod.x, y: srod.y - Math.min(sp, hk * 0.45) }} color={F.light} width={2.6} />
          <circle cx={srod.x} cy={srod.y} r={4.5} fill={F.light} />
          <Napis x={cx} y={yB - hk - 10} t="spójność" c={F.light} size={14} b anchor="middle" />
        </SvgPart>
        <SvgPart id="przyleganie">
          <Strzalka from={brzeg} to={{ x: brzeg.x, y: brzeg.y + pr }} color={F.mint} width={2.6} />
          <Napis x={Math.min(W - 16, brzeg.x + 12)} y={yB + 44 + 20} t={`przyleganie (${podloze === "lisc" ? "słabe" : "silne"})`} c={F.mint} size={14} b anchor={brzeg.x + 160 > W ? "end" : "start"} />
        </SvgPart>
        <SvgPart id="kula" anchor={[kx + rk + 14, ky - rk]}>
          <circle cx={kx} cy={ky} r={rk} fill={F.minus} opacity={0.45} stroke={F.cold} strokeWidth={2} />
          <Napis x={narrow ? W - 14 : 16} y={narrow ? ky - rk - 10 : ky + rk + 20} t="kropla w powietrzu" c={F.muted} size={14} anchor={narrow ? "end" : "start"} />
        </SvgPart>
        <Napis x={16} y={30} t={plyn ? "woda z płynem do naczyń" : "czysta woda"} c={F.text} size={fs} b />
      </>
    );
  } else if (tryb === "menisk") {
    // ───────────── menisk i włoskowatość ─────────────
    const r = clamp(Number.isFinite(rIn) ? rIn : 0.5, 0.25, 2);
    const hW = 14.8 / r; // mm
    const hHg = -5.6 / r; // mm
    const k = Math.min(2.4, (H - 210) / 62); // px na mm
    const yL = H - 120; // poziom cieczy w naczyniach
    const rp = 7 + r * 9; // promień rurki na rysunku (umownie)
    const pw = (W - 48) / 2;
    const panel = (x0: number, id: string, idM: string, nazwa: string, h: number, kolor: string, wkl: boolean) => {
      const cx = x0 + pw / 2;
      const yT = yL - h * k; // poziom w rurce (środek menisku ± ugięcie)
      const ug = Math.min(rp * 0.9, 12); // ugięcie menisku
      const meniskD = wkl
        ? `M${cx - rp},${yT - ug} Q${cx},${yT + ug} ${cx + rp},${yT - ug}`
        : `M${cx - rp},${yT + ug} Q${cx},${yT - ug} ${cx + rp},${yT + ug}`;
      const slup = wkl
        ? `M${cx - rp},${yL + 60} L${cx - rp},${yT - ug} Q${cx},${yT + ug} ${cx + rp},${yT - ug} L${cx + rp},${yL + 60} Z`
        : `M${cx - rp},${yL + 60} L${cx - rp},${yT + ug} Q${cx},${yT - ug} ${cx + rp},${yT + ug} L${cx + rp},${yL + 60} Z`;
      return (
        <g key={id}>
          <SvgPart id={id} anchor={[x0 + 22, yL + 30]}>
            <rect x={x0 + 4} y={yL} width={cx - rp - 2 - (x0 + 4)} height={64} fill={kolor} opacity={0.45} />
            <rect x={cx + rp + 2} y={yL} width={x0 + pw - 4 - (cx + rp + 2)} height={64} fill={kolor} opacity={0.45} />
            <path d={`M${x0 + 4},${yL - 30} L${x0 + 4},${yL + 64} L${x0 + pw - 4},${yL + 64} L${x0 + pw - 4},${yL - 30}`} fill="none" stroke={F.metal} strokeWidth={1.6} opacity={0.6} />
            <path d={slup} fill={kolor} opacity={0.75} />
            <Napis x={cx} y={yL + 92} t={nazwa} c={F.text} size={fs} b anchor="middle" />
          </SvgPart>
          <SvgPart id={idM} anchor={[cx + rp + 22, yT - 4]}>
            <path d={meniskD} fill="none" stroke={F.accent} strokeWidth={2.2} />
          </SvgPart>
          <SvgPart id="rurka">
            <line x1={cx - rp - 2} x2={cx - rp - 2} y1={yL - 175} y2={yL + 50} stroke={F.text} strokeWidth={2} opacity={0.75} />
            <line x1={cx + rp + 2} x2={cx + rp + 2} y1={yL - 175} y2={yL + 50} stroke={F.text} strokeWidth={2} opacity={0.75} />
          </SvgPart>
          {/* różnica poziomów */}
          <line x1={cx - rp - 34} x2={cx - rp - 6} y1={yL} y2={yL} stroke={F.light} strokeWidth={1.3} strokeDasharray="3 3" />
          <line x1={cx - rp - 34} x2={cx - rp - 6} y1={yT} y2={yT} stroke={F.light} strokeWidth={1.3} strokeDasharray="3 3" />
          <line x1={cx - rp - 26} x2={cx - rp - 26} y1={yL} y2={yT} stroke={F.light} strokeWidth={2} />
          <Napis x={cx - rp - 26} y={Math.min(yL, yT) - 8} t={`${h > 0 ? "+" : ""}${pl(h, 0)} mm`} c={F.light} size={14} b anchor="middle" />
        </g>
      );
    };
    tresc = (
      <>
        <Napis x={16} y={28} t={`promień rurki: ${fmt(r, 2)} mm`} c={F.muted} size={narrow ? 13.5 : 14.5} />
        {panel(16, "woda", "menisk-wklesly", "woda", hW, F.minus, true)}
        {panel(32 + pw, "rtec", "menisk-wypukly", "rtęć", hHg, F.metal, false)}
      </>
    );
  } else {
    // ───────────── cząsteczki przy powierzchni ─────────────
    const ySurf = narrow ? 128 : 118;
    const yBottom = H - 16;
    const dx = narrow ? 34 : 40;
    const rc = dx * 0.3;
    const cz = siatka(W, ySurf, yBottom, dx);
    const widoczna = (p: Czastka) => p.x > 18 && p.x < W - 18 && p.y < yBottom - rc;
    // wybór: "srodek" – cząsteczka w trzecim rzędzie, blisko środka; "powierzchnia" – w rzędzie 0; "pNN" – kliknięta
    const najblizsza = (rz: number) => {
      let best = -1;
      let bd = Infinity;
      cz.forEach((p, i) => {
        if (p.rz !== rz || !widoczna(p)) return;
        const dd = Math.abs(p.x - W * (rz === 0 ? 0.42 : 0.58));
        if (dd < bd) {
          bd = dd;
          best = i;
        }
      });
      return best;
    };
    const iSrodek = najblizsza(Math.min(3, Math.max(1, Math.floor((yBottom - ySurf) / (dx * 0.87) / 2))));
    const iPow = najblizsza(0);
    // element wybrany z listy „Odkrywaj” też wybiera cząsteczkę
    const wyb = scene.active === "srodek" || scene.active === "powierzchnia" ? scene.active : wybrana;
    let sel = -1;
    if (wyb === "srodek") sel = iSrodek;
    else if (wyb === "powierzchnia") sel = iPow;
    else if (/^p\d+$/.test(wyb)) sel = Number(wyb.slice(1));
    if (!(sel >= 0 && sel < cz.length)) sel = -1;
    const R = dx * 1.35; // zasięg sąsiedztwa
    const L = dx * 0.62; // długość strzałki do sąsiada
    const sasiedzi = (i: number) => cz.filter((q, j) => j !== i && Math.hypot(q.x - cz[i]!.x, q.y - cz[i]!.y) < R);
    const wyp = (i: number) => {
      const p = cz[i]!;
      let sx = 0;
      let sy = 0;
      for (const q of sasiedzi(i)) {
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        sx += ((q.x - p.x) / d) * L;
        sy += ((q.y - p.y) / d) * L;
      }
      return { x: sx, y: sy };
    };
    const P = sel >= 0 ? cz[sel]! : null;
    const naPow = P ? P.rz === 0 : false;
    const wsel = sel >= 0 ? wyp(sel) : { x: 0, y: 0 };
    const wLen = Math.hypot(wsel.x, wsel.y);
    const pow = cz.filter((p) => p.rz === 0 && widoczna(p));
    tresc = (
      <>
        <SvgPart id="powietrze" anchor={[W - 30, ySurf - 46]}>
          <rect x={0} y={44} width={W} height={ySurf - rc - 50} fill="transparent" />
          <Napis x={W - 18} y={ySurf - rc - 14} t="powietrze" c={F.dim} size={14} anchor="end" />
        </SvgPart>
        <rect x={0} y={ySurf - rc - 2} width={W} height={H} fill={F.minus} opacity={0.07} />
        {cz.map((p, i) =>
          widoczna(p) ? (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={rc}
              fill={i === sel ? F.accent : F.minus}
              opacity={i === sel ? 1 : 0.8}
              role="button"
              aria-label="wybierz cząsteczkę"
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                scene.setActive(null);
                scene.setValue("wybrana", `p${i}`);
              }}
            />
          ) : null,
        )}
        {blona && (
          <SvgPart id="blona">
            <path d={`M${pow.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" L")}`} fill="none" stroke={F.accent} strokeWidth={3} opacity={0.7} />
            {pow.map((p, i) => {
              const k = cz.indexOf(p);
              const w = wyp(k);
              return <Strzalka key={i} from={p} to={{ x: p.x + w.x * 0.45, y: p.y + w.y * 0.45 }} color={F.plus} width={2} />;
            })}
          </SvgPart>
        )}
        {P && (
          <>
            <SvgPart id="sily">
              {sasiedzi(sel).map((q, i) => {
                const d = Math.hypot(q.x - P.x, q.y - P.y);
                return <Strzalka key={i} from={P} to={{ x: P.x + ((q.x - P.x) / d) * L, y: P.y + ((q.y - P.y) / d) * L }} color={F.light} width={2.4} />;
              })}
            </SvgPart>
            <SvgPart id="wypadkowa">
              {wLen > 6 ? <Strzalka from={P} to={{ x: P.x + wsel.x, y: P.y + wsel.y }} color={F.plus} width={4} /> : <circle cx={P.x} cy={P.y} r={rc + 5} fill="none" stroke={F.plus} strokeWidth={2} strokeDasharray="3 3" />}
            </SvgPart>
            <circle cx={P.x} cy={P.y} r={rc + 3} fill="none" stroke={F.accent} strokeWidth={2} pointerEvents="none" />
          </>
        )}
        {[
          { id: "srodek", i: iSrodek },
          { id: "powierzchnia", i: iPow },
        ].map(({ id, i }) =>
          i >= 0 ? (
            <SvgPart key={id} id={id} anchor={[clamp(cz[i]!.x + dx * 1.1, 24, W - 24), cz[i]!.y - dx * 0.9]}>
              <circle cx={cz[i]!.x} cy={cz[i]!.y} r={rc + 6} fill="none" stroke={F.muted} strokeWidth={1.4} strokeDasharray="3 4" />
            </SvgPart>
          ) : null,
        )}
        <Napis x={16} y={26} t={P ? (naPow ? "cząsteczka na powierzchni:" : "cząsteczka w głębi wody:") : "kliknij dowolną cząsteczkę"} c={F.muted} size={fs} />
        {P && <Napis x={16} y={50} t={naPow ? "wypadkowa ciągnie w głąb wody" : wLen > 6 ? "wypadkowa prawie zero" : "przyciąganie się równoważy"} c={naPow ? F.plus : F.text} size={fs} b />}
      </>
    );
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      {tresc}
    </SvgStage>
  );
}
