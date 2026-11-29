/**
 * Metoda tranzytu (SVG, bez three.js).
 *
 * U góry gwiazda tak, jak widzi ją teleskop (w wielkim powiększeniu), i planeta na orbicie. U dołu krzywa blasku –
 * jasność gwiazdy w czasie, rysowana na żywo. Zasłonięta część tarczy to pole wspólne dwóch kół (gwiazdy i planety),
 * więc spadek jasności w pełnym tranzycie = (R_planety / R_gwiazdy)²; wejście i zejście z tarczy dają pochyłe
 * zbocza dołka, a nachylona orbita – płytszy dołek przy brzegu albo brak tranzytu.
 * Umowność: gwiazda ma promień Słońca (109 promieni Ziemi), a orbita jest narysowana 3 promienie gwiazdy od jej
 * środka (w prawdziwych układach kilkanaście–kilkaset), dlatego tranzyt trwa tu ok. 1/8 okresu i widać go
 * nawet przy nachyleniu do ok. 21°. Bardzo mała planeta jest narysowana jako kropka większa niż w skali.
 *
 * Elementy (id → YAML `parts`): "gwiazda", "planeta", "orbita", "krzywa-blasku", "os-jasnosci", "glebokosc", "okres"
 * Klucze stanu (`controls` / `state` / `params`):
 *   rp – promień planety w promieniach Ziemi, 1–18 (Ziemia 1, Neptun ok. 4, Jowisz ok. 11), domyślnie 11
 *   okres – okres obiegu w dniach, 3–40, domyślnie 20
 *   nachylenie – nachylenie orbity w stopniach, 0–45: 0° – widzimy orbitę krawędzią; domyślnie 0
 *   widok – "tranzyt" (jeden przelot planety przed gwiazdą, oś czasu rozciągnięta) albo "dni" (60 dni obserwacji)
 *   t0 – dzień pierwszego tranzytu (domyślnie okres / 4: dla 20 dni – dni 5, 25, 45)
 *   od, do – którą część przebiegu (0–1) odtwarza krok przewodnika, domyślnie 0 i 1
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, Lines, Strzalka, runLabel, useRun, type Linia } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";

const H = 480;
/** promień gwiazdy (jak Słońce) w promieniach Ziemi */
const RG = 109;
/** promień orbity w modelu, w promieniach gwiazdy (umowny – patrz opis na górze) */
const A_ORB = 3;
/** dół osi jasności, % */
const Y_MIN = 97;
/** czas obserwacji w widoku „dni” */
const DNI = 60;
/** pół okna widoku „tranzyt” jako ułamek okresu (±50°) */
const OKNO = 50 / 360;

/** Ułamek tarczy gwiazdy (promień 1) zasłonięty przez tarczę planety (promień k) odległą o d. */
function zaslonieta(d: number, k: number): number {
  if (d >= 1 + k) return 0;
  if (d <= 1 - k) return k * k;
  const a = k * k * Math.acos(clamp((d * d + k * k - 1) / (2 * d * k), -1, 1));
  const b = Math.acos(clamp((d * d + 1 - k * k) / (2 * d), -1, 1));
  const c = 0.5 * Math.sqrt(Math.max(0, (-d + k + 1) * (d + k - 1) * (d - k + 1) * (d + k + 1)));
  return (a + b - c) / Math.PI;
}

/** Położenie planety na niebie w promieniach gwiazdy (y w dół rysunku) i czy jest przed gwiazdą. */
function polozenie(t: number, P: number, t0: number, beta: number) {
  const fi = (2 * Math.PI * (t - t0)) / P;
  return { x: A_ORB * Math.sin(fi), y: A_ORB * Math.cos(fi) * Math.sin(beta), przod: Math.cos(fi) > 0 };
}

/** Jasność gwiazdy w procentach w chwili t. */
function jasnosc(t: number, P: number, t0: number, k: number, beta: number) {
  const p = polozenie(t, P, t0, beta);
  return 100 * (1 - (p.przod ? zaslonieta(Math.hypot(p.x, p.y), k) : 0));
}

/** Procenty po polsku: większe spadki z jednym miejscem po przecinku, mniejsze – z dwoma. */
function proc(x: number, dokl: number) {
  return `${fmt(x, dokl)}%`;
}

export default function TranzytPlanety() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const motion = scene.motion > 0;

  const rp = clamp(Number(useSceneValue("rp", 11)) || 11, 1, 18);
  const P = clamp(Number(useSceneValue("okres", 20)) || 20, 3, 40);
  const nach = clamp(Number(useSceneValue("nachylenie", 0)) || 0, 0, 45);
  const widok = String(useSceneValue("widok", "dni")) === "tranzyt" ? "tranzyt" : "dni";
  const t0 = Number(useSceneValue("t0", P / 4)) || P / 4;
  const od = clamp(Number(useSceneValue("od", 0)) || 0, 0, 1);
  const doF = clamp(Number(useSceneValue("do", 1)) || 1, od, 1);

  const k = rp / RG;
  const beta = (nach * Math.PI) / 180;
  const b = A_ORB * Math.sin(beta); // najmniejsza odległość planety od środka tarczy (w promieniach gwiazdy)
  const jestTranzyt = b < 1 + k;
  const pelny = b <= 1 - k;
  const glebMax = 100 * zaslonieta(b, k); // największy spadek, %
  const dokl = glebMax >= 1 || glebMax === 0 ? 1 : 2;

  // okno czasu
  const tA = widok === "dni" ? 0 : t0 - OKNO * P;
  const tB = widok === "dni" ? DNI : t0 + OKNO * P;

  // przebieg: krok odtwarza część od–do
  const pelnyCzas = widok === "dni" ? 14 : 8;
  const dur = Math.max(0.6, (doF - od) * pelnyCzas);
  const run = useRun(`${widok}|${scene.step}|${od}|${doF}`, dur, motion);
  const btn = runLabel(run, dur, "obserwuj");
  const f = od + ((doF - od) * run.t) / dur;
  const t = tA + f * (tB - tA);

  // ── układ rysunku ──
  const Rs = 50;
  const cx = W / 2;
  const cy = 174;
  const a = A_ORB * Rs;
  const ry = a * Math.sin(beta);
  const pl = polozenie(t, P, t0, beta);
  const px = cx + pl.x * Rs;
  const py = cy + pl.y * Rs;
  const rPl = Math.max(2.2, k * Rs);
  const jTeraz = jasnosc(t, P, t0, k, beta);

  const gx0 = 62;
  const gx1 = W - 30;
  const gy0 = 344;
  const gy1 = 442;
  const X = (tt: number) => gx0 + ((tt - tA) / (tB - tA)) * (gx1 - gx0);
  const Y = (j: number) => gy0 + ((100 - j) / (100 - Y_MIN)) * (gy1 - gy0);

  // krzywa blasku do chwili t
  const N = widok === "dni" ? 1200 : 360;
  let d = "";
  const nTeraz = Math.round(f * N);
  for (let i = 0; i <= nTeraz; i++) {
    const tt = tA + (i / N) * (tB - tA);
    d += `${i ? "L" : "M"}${X(tt).toFixed(1)},${Y(Math.max(Y_MIN, jasnosc(tt, P, t0, k, beta))).toFixed(1)} `;
  }

  // tranzyty w oknie
  const tranzyty: number[] = [];
  if (jestTranzyt) for (let n = Math.ceil((tA - t0) / P - 1e-9); t0 + n * P <= tB + 1e-9; n++) tranzyty.push(t0 + n * P);
  const t1 = tranzyty.find((x) => x >= tA - 1e-9);
  const t2 = tranzyty.find((x) => t1 !== undefined && x > t1 + 1e-6);
  const widacGlebokosc = t1 !== undefined && t >= t1;
  const widacOkres = widok === "dni" && t1 !== undefined && t2 !== undefined && t >= t2 + 0.6 && zaslonieta(b, k) * 100 >= 0.06;
  const yDna = Y(Math.max(Y_MIN, 100 - glebMax));
  const malyDolek = glebMax < 0.06;
  const podDnem = widok === "tranzyt" && yDna < gy1 - 26;

  // napisy u góry
  let l1: Linia;
  if (widok === "tranzyt") {
    const dd = Math.hypot(pl.x, pl.y);
    if (!jestTranzyt) l1 = { t: "Planeta mija gwiazdę", b: true, c: F.muted };
    else if (!pl.przod || dd >= 1 + k) l1 = { t: t < t0 ? "Przed tranzytem" : "Po tranzycie", b: true };
    else if (dd <= 1 - k) l1 = { t: "Pełny tranzyt", b: true, c: F.accent };
    else if (!pelny) l1 = { t: "Planeta zahacza o brzeg", b: true, c: F.accent };
    else l1 = { t: t < t0 ? "Wejście na tarczę" : "Zejście z tarczy", b: true, c: F.accent };
  } else if (run.t < dur || !jestTranzyt) {
    l1 = { t: jestTranzyt ? `Dzień ${Math.floor(t)} z ${DNI}` : "Brak tranzytu", b: true, c: jestTranzyt ? F.text : F.muted };
  } else {
    l1 = { t: `Dołki co ${fmt(P, P % 1 ? 1 : 0)} dni`, b: true, c: F.accent };
  }
  const linie: Linia[] = [l1, { t: `jasność gwiazdy: ${proc(jTeraz, dokl)}`, c: jTeraz < 99.995 ? F.light : F.muted }];

  // pół orbity za gwiazdą (u góry rysunku) i przed nią (u dołu)
  const tyl = `M${cx - a},${cy} A${a},${ry} 0 0 1 ${cx + a},${cy}`;
  const przod = `M${cx - a},${cy} A${a},${ry} 0 0 0 ${cx + a},${cy}`;

  const planeta = (
    <SvgPart id="planeta" anchor={[clamp(px, 24, W - 24), clamp(py - 28, 70, 300)]}>
      <circle cx={px} cy={py} r={Math.max(12, rPl + 6)} fill="transparent" />
      <circle cx={px} cy={py} r={rPl} fill="#1d1b2e" stroke={F.muted} strokeWidth={1.2} />
    </SvgPart>
  );

  // znaczniki osi czasu
  const znaczniki: { x: number; t: string }[] = [];
  if (widok === "dni") for (let n = 0; n <= DNI; n += 10) znaczniki.push({ x: X(n), t: n === DNI ? `${n} dni` : String(n) });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Metoda tranzytu: planeta przechodzi przed gwiazdą, a jasność gwiazdy na chwilę spada">
      <Lines x={16} y={28} lines={linie} size={W < 460 ? 15 : 16} />
      <text x={16} y={306} fontSize={13} fill={F.dim} fontFamily={FONT}>
        w powiększeniu – teleskop widzi tylko punkt
      </text>

      {/* ── gwiazda i orbita ── */}
      <SvgPart id="orbita" anchor={[clamp(cx + a * 0.72, 24, W - 24), cy + ry * 0.69 + 20]}>
        <path d={tyl} fill="none" stroke={F.metal} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="5 5" />
        <path d={tyl} fill="none" stroke="transparent" strokeWidth={12} />
      </SvgPart>
      {!pl.przod && planeta}
      <SvgPart id="gwiazda" anchor={[cx - Rs * 0.72, cy - Rs * 0.72]}>
        <circle cx={cx} cy={cy} r={Rs} fill={F.light} />
      </SvgPart>
      <g pointerEvents="none">
        <path d={przod} fill="none" stroke={F.metal} strokeOpacity={0.7} strokeWidth={1.4} strokeDasharray="5 5" />
      </g>
      {pl.przod && planeta}

      {/* ── krzywa blasku ── */}
      <SvgPart id="os-jasnosci" anchor={[gx0 + 100, gy0 - 20]}>
        <text x={16} y={gy0 - 16} fontSize={13} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          jasność gwiazdy
        </text>
        {[100, 99, 98, 97].map((j) => (
          <g key={j}>
            <line x1={gx0} y1={Y(j)} x2={gx1} y2={Y(j)} stroke={F.line} strokeWidth={j === 100 ? 1.4 : 1} />
            <text x={gx0 - 8} y={Y(j) + 4.5} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {`${j}%`}
            </text>
          </g>
        ))}
        <line x1={gx0} y1={gy0 - 4} x2={gx0} y2={gy1 + 4} stroke={F.dim} strokeWidth={1.4} />
      </SvgPart>
      {znaczniki.map((z) => (
        <g key={z.t}>
          <line x1={z.x} y1={gy1} x2={z.x} y2={gy1 + 5} stroke={F.dim} strokeWidth={1.2} />
          <text x={z.x} y={gy1 + 21} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
            {z.t}
          </text>
        </g>
      ))}
      {widok === "tranzyt" && (
        <text x={gx1} y={gy1 + 21} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
          czas →
        </text>
      )}

      <SvgPart id="krzywa-blasku" anchor={[X(tA + 0.86 * (tB - tA)), gy0 - 18]}>
        <path d={d} fill="none" stroke={F.light} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
        <path d={d} fill="none" stroke="transparent" strokeWidth={14} />
        <circle cx={X(t)} cy={Y(Math.max(Y_MIN, jTeraz))} r={4.5} fill={F.light} stroke={F.ink} strokeWidth={1.5} />
      </SvgPart>

      {/* głębokość dołka */}
      {widacGlebokosc && t1 !== undefined && (
        <SvgPart
          id="glebokosc"
          anchor={malyDolek ? [clamp(X(t1) + 8, gx0 + 4, gx1 - 250) + 20, gy0 + 44] : podDnem ? [X(t1) + 66, yDna + 14] : [Math.max(gx0 + 6, X(t1) - 26), yDna + 18]}
        >
          {malyDolek ? (
            <text x={clamp(X(t1) + 8, gx0 + 4, gx1 - 250)} y={gy0 + 22} fontSize={13} fontWeight={600} fill={F.accent} fontFamily={FONT}>
              {`spadek tylko ${proc(glebMax, 2)} – na tym wykresie niewidoczny`}
            </text>
          ) : (
            <>
              <Strzalka from={{ x: X(t1) + (podDnem ? 0 : 10), y: gy0 + 2 }} to={{ x: X(t1) + (podDnem ? 0 : 10), y: yDna }} color={F.accent} width={2} />
              {/* jeden szeroki dołek: napis pod jego dnem; wąskie dołki (60 dni): napis z prawej */}
              <text
                x={podDnem ? X(t1) : X(t1) + 18}
                y={podDnem ? yDna + 19 : (gy0 + yDna) / 2 + 5}
                textAnchor={podDnem ? "middle" : "start"}
                fontSize={13}
                fontWeight={700}
                fill={F.accent}
                fontFamily={FONT}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {`spadek ${proc(glebMax, dokl)}`}
              </text>
            </>
          )}
        </SvgPart>
      )}

      {/* okres: odstęp między dwoma kolejnymi dołkami */}
      {widacOkres && t1 !== undefined && t2 !== undefined && (
        <SvgPart id="okres" anchor={[clamp(X(t2) + 24, 24, W - 24), gy1 - 12]}>
          <line x1={X(t1)} y1={gy1 - 12} x2={X(t2)} y2={gy1 - 12} stroke={F.accent} strokeWidth={2} />
          <line x1={X(t1)} y1={gy1 - 18} x2={X(t1)} y2={gy1 - 6} stroke={F.accent} strokeWidth={2} />
          <line x1={X(t2)} y1={gy1 - 18} x2={X(t2)} y2={gy1 - 6} stroke={F.accent} strokeWidth={2} />
          <line x1={X(t1)} y1={yDna + 3} x2={X(t1)} y2={gy1 - 18} stroke={F.accent} strokeOpacity={0.45} strokeWidth={1} strokeDasharray="3 3" />
          <line x1={X(t2)} y1={yDna + 3} x2={X(t2)} y2={gy1 - 18} stroke={F.accent} strokeOpacity={0.45} strokeWidth={1} strokeDasharray="3 3" />
          <text x={(X(t1) + X(t2)) / 2} y={gy1 - 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={F.accent} fontFamily={FONT}>
            {`okres ${fmt(P, P % 1 ? 1 : 0)} dni`}
          </text>
        </SvgPart>
      )}

      {!jestTranzyt && run.t >= dur && (
        <text x={(gx0 + gx1) / 2} y={gy0 + 30} textAnchor="middle" fontSize={13} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          planeta nie przechodzi przed tarczą gwiazdy
        </text>
      )}

      {motion && <Btn x={W - 16 - 124} y={10} w={124} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </SvgStage>
  );
}
