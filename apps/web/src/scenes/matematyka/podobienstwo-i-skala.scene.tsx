/**
 * Podobieństwo i skala (SVG) – lekcja LO1 „Trójkąty podobne w zadaniach” (t-iv-1).
 *
 * Tryb „kafelki”: oryginał (kwadrat albo trójkąt równoboczny o boku 1 m) i jego powiększenie w skali k (1–4).
 * Powiększenie wykłada się kopiami oryginału – po kolei, aż do k² kopii (w trójkącie część kopii jest obrócona
 * o 180°). Odczyt: bok ×k, obwód ×k, pole ×k² (tyle kopii się zmieściło).
 * Tryb „cien” (metoda Talesa): Słońce, kij (osoba) i drzewo (latarnia). Promienie są równoległe, więc trójkąty
 * „wysokość – cień – promień” są podobne (kąt prosty i ten sam kąt padania – cecha KK). Etapy: 0 – cienie i zagadka
 * H = ?, 1 – dwa trójkąty i równe kąty, 2 – mały trójkąt rośnie k = S : s razy i nakłada się na duży,
 * 3 – wynik H = h · k. Liczby z lekcji: kij 1,5 m, cień 2 m, cień drzewa 12 m → H = 9 m; osoba 1,8 m, cień 2,4 m,
 * cień latarni 10 m → H = 7,5 m.
 *
 * Kolory: wysokości – fiolet (P.y), cienie (poziome) – błękit (P.x), promienie Słońca – żółte, wynik – akcent.
 *
 * Elementy (id → YAML `parts`):
 *   kafelki: "oryginal", "powiekszenie", "kopie", "obwod", "pole";
 *   cień: "slonce", "kij", "drzewo", "cien-kija", "cien-drzewa", "katy", "skala", "wynik".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("kafelki" | "cien"), figura ("kwadrat" | "trojkat"), k (1–4, całkowite),
 *   przyklad ("drzewo" | "latarnia"), etap (0–3).
 */
import { useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Btn, Label, RightMark, arcPath, useReveal } from "./trygonometria-trojkata-wspolne";

const SUN = "#ffcc33";
const S3 = Math.sqrt(3) / 2;

const PRZYKLADY = {
  drzewo: { h: 1.5, s: 2, S: 12, maly: "kij", duzy: "drzewo" },
  latarnia: { h: 1.8, s: 2.4, S: 10, maly: "osoba", duzy: "latarnia" },
} as const;

type Tri = [number, number][];
type T3 = [[number, number], [number, number], [number, number]];
const poly = (t: Tri) => `M${t.map((p) => `${p[0]},${p[1]}`).join(" L")} Z`;

/* ───────────────────────── kafelki ───────────────────────── */

function Kafelki({ W, H, narrow }: { W: number; H: number; narrow: boolean }) {
  const scene = useScene();
  const figura = String(useSceneValue("figura", "kwadrat")) === "trojkat" ? "trojkat" : "kwadrat";
  const k = Math.max(1, Math.min(4, Math.round(Number(useSceneValue("k", 2)) || 1)));
  const [replay, setReplay] = useState(0);
  const n = useReveal(k * k, 1, 260 * k * k, scene.motion > 0, `${replay}|${figura}`);
  const fs = narrow ? 14 : 15;

  const top = narrow ? 76 : 92;
  const bottom = narrow ? 46 : 56;
  const tri = figura === "trojkat";
  const hFac = tri ? S3 : 1;
  const gap = narrow ? 22 : 40;
  const u = Math.min((H - top - bottom) / (4 * hFac), (W - 2 * 14 - gap) / 5);
  const yb = H - bottom;
  const big = k * u;
  const xo = 14 + (W - 28 - gap - u - 4 * u) / 2; // lewy brzeg oryginału
  const xb = xo + u + gap; // lewy brzeg powiększenia

  /* kopie w kolejności odsłaniania */
  const copies: { t: Tri; flip: boolean }[] = [];
  if (!tri) {
    for (let r = 0; r < k; r++)
      for (let c = 0; c < k; c++) {
        const x = xb + c * u;
        const y = yb - (r + 1) * u;
        copies.push({ t: [[x, y], [x + u, y], [x + u, y + u], [x, y + u]], flip: false });
      }
  } else {
    const hh = u * S3;
    const apex: [number, number] = [xb + big / 2, yb - k * hh];
    // od dołu: rząd r (0 = górny) ma r + 1 trójkątów „do góry” i r odwróconych
    for (let r = k - 1; r >= 0; r--) {
      const top0 = (i: number): [number, number] => [apex[0] - (r * u) / 2 + i * u, apex[1] + r * hh];
      for (let i = 0; i <= r; i++) {
        const t0 = top0(i);
        copies.push({ t: [t0, [t0[0] + u / 2, t0[1] + hh], [t0[0] - u / 2, t0[1] + hh]], flip: false });
        if (i < r) {
          const t1 = top0(i + 1);
          copies.push({ t: [t0, t1, [t0[0] + u / 2, t0[1] + hh]], flip: true });
        }
      }
    }
  }
  const outline: Tri = tri
    ? [[xb, yb], [xb + big, yb], [xb + big / 2, yb - big * S3]]
    : [[xb, yb], [xb + big, yb], [xb + big, yb - big], [xb, yb - big]];
  const orig: Tri = tri
    ? [[xo, yb], [xo + u, yb], [xo + u / 2, yb - u * S3]]
    : [[xo, yb], [xo + u, yb], [xo + u, yb - u], [xo, yb - u]];
  const nb = tri ? 3 : 4; // liczba boków
  const done = n >= k * k;

  return (
    <>
      {/* ── nagłówek ── */}
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={narrow ? 26 : 30} fontSize={narrow ? 17 : 20} fontWeight={700} fill={P.accent}>
          {`skala k = ${k}`}
        </text>
      </g>
      <SvgPart id="obwod" anchor={[W - 20, narrow ? 50 : 58]}>
        <text x={14} y={narrow ? 52 : 60} fontSize={fs} fill={P.text} fontFamily={FONT} pointerEvents="none">
          {narrow
            ? `bok 1 m → ${k} m · obwód ${nb} m → ${nb * k} m`
            : `bok: 1 m → ${k} m (×${k}) · obwód: ${nb} m → ${nb * k} m (×${k})`}
        </text>
      </SvgPart>
      {/* przy k = 1 jest tylko oryginał – nie ma czego układać */}
      {k > 1 && (
        <Btn x={W - (narrow ? 112 : 150) - 10} y={10} w={narrow ? 112 : 150} label={narrow ? "Ułóż znów" : "Ułóż od nowa"} size={narrow ? 13.5 : 15} onClick={() => setReplay((r) => r + 1)} />
      )}

      {/* ── oryginał ── */}
      <SvgPart id="oryginal" anchor={[xo + u / 2, yb - u * hFac - 22]}>
        <path d={poly(orig)} fill={P.x} fillOpacity={0.35} stroke={P.x} strokeWidth={2} />
        <Label x={xo + u / 2} y={yb + 16} size={fs} color={P.muted} weight={500}>
          1 m
        </Label>
        <Label x={xo + u / 2} y={yb - u * hFac - 12} size={13} color={P.muted} weight={500}>
          oryginał
        </Label>
      </SvgPart>

      {/* ── kopie ── */}
      <SvgPart id="kopie" anchor={[xb + u / 2, yb - u * hFac / 2]}>
        {copies.slice(0, n).map((c, i) => (
          <path key={i} d={poly(c.t)} fill={P.x} fillOpacity={c.flip ? 0.2 : 0.35} stroke={P.x} strokeOpacity={0.9} strokeWidth={1.5} />
        ))}
      </SvgPart>

      {/* ── powiększenie ── */}
      <SvgPart id="powiekszenie" anchor={[xb + big + 14, yb - big * hFac]}>
        <path d={poly(outline)} fill="none" stroke={P.text} strokeWidth={2.6} />
        <Label x={xb + big / 2} y={yb + 16} size={fs} color={P.text}>
          {`${k} m`}
        </Label>
      </SvgPart>

      {/* ── pole ── */}
      <SvgPart id="pole" anchor={[W - 22, H - 22]}>
        <text x={W / 2} y={H - (narrow ? 12 : 16)} textAnchor="middle" fontSize={narrow ? 14.5 : 17} fontWeight={700} fontFamily={FONT} pointerEvents="none" fill={done ? P.accent : P.text}>
          {`kopii: ${n}${done ? (narrow ? ` = ${k}²` : ` = ${k}·${k} = ${k}²`) : ""} → pole ×${done ? k * k : "?"}`}
          {done && k > 1 && (
            <tspan fill={P.warn} fontWeight={500} fontSize={narrow ? 13 : 15}>{`  (nie ×${k}!)`}</tspan>
          )}
        </text>
      </SvgPart>
    </>
  );
}

/* ───────────────────────── cień Talesa ───────────────────────── */

function Cien({ W, H, narrow }: { W: number; H: number; narrow: boolean }) {
  const scene = useScene();
  const klucz = String(useSceneValue("przyklad", "drzewo")) === "latarnia" ? "latarnia" : "drzewo";
  const D = PRZYKLADY[klucz];
  const etap = Math.max(0, Math.min(3, Math.round(Number(useSceneValue("etap", 0)) || 0)));
  const fs = narrow ? 14 : 15;
  const k = D.S / D.s;
  const Hh = D.h * k;

  const p = useTween([etap >= 2 ? 1 : 0], 2.2, scene.motion > 0)[0] ?? 0;

  /* skala rysunku: metry → piksele */
  const top = narrow ? 62 : 78;
  const bottom = narrow ? 40 : 46;
  const gapM = 1.6;
  const spanM = D.s + gapM + D.S;
  const m = Math.min((W - 28 - 46) / spanM, (H - top - bottom) / (Hh + 0.4));
  const yg = H - bottom;
  const xK = 14 + 46 + (W - 28 - 46 - spanM * m) / 2; // podstawa kija
  const xT = xK + (D.s + gapM) * m; // podstawa drzewa

  const kij: T3 = [[xK, yg], [xK, yg - D.h * m], [xK + D.s * m, yg]];
  const drz: T3 = [[xT, yg], [xT, yg - Hh * m], [xT + D.S * m, yg]];
  const tan = D.h / D.s;
  const thDeg = (Math.atan(tan) * 180) / Math.PI;

  /* kopia małego trójkąta rośnie i przesuwa się na duży */
  const f = 1 + (k - 1) * p;
  const xc = xK + (xT - xK) * p;
  const kopia: Tri = [[xc, yg], [xc, yg - D.h * f * m], [xc + D.s * f * m, yg]];

  /* równoległe promienie: kierunek w dół w prawo pod kątem θ */
  const rays = [-3, -1.5, 0, 1.5, 3, 4.5].map((off) => {
    // prosta równoległa do promienia przez czubek drzewa, przesunięta w poziomie o off metrów
    const x0 = xT + (D.S + off) * m; // punkt na ziemi
    const len = (Hh + 4) / Math.sin(Math.atan(tan));
    const dx = Math.cos(Math.atan(tan)) * len * m;
    const dy = Math.sin(Math.atan(tan)) * len * m;
    return [x0, yg, x0 - dx, yg - dy] as const;
  });
  // Słońce na przedłużeniu promienia przez czubek drzewa, jak najdalej w lewo w górę (w granicach kadru)
  const ux = Math.cos(Math.atan(tan));
  const uy = Math.sin(Math.atan(tan));
  const ex = xT + D.S * m;
  const tSun = Math.min((ex - 24) / ux, (yg - 24) / uy);
  const sunX = ex - tSun * ux;
  const sunY = yg - tSun * uy;

  const rArc = narrow ? 18 : 24;
  const theta = (x: number) => (
    <g pointerEvents="none">
      <path d={`M${x},${yg} L${arcPath(x, yg, rArc, 180 - thDeg, 180).slice(1)} Z`} fill={P.accent} fillOpacity={0.18} />
      <path d={arcPath(x, yg, rArc, 180 - thDeg, 180)} fill="none" stroke={P.accent} strokeWidth={2.2} />
    </g>
  );
  const showTri = etap >= 1;

  return (
    <>
      <defs>
        <clipPath id="pis-clip">
          <rect x={0} y={top - 40} width={W} height={yg - top + 40} />
        </clipPath>
      </defs>

      {/* ── Słońce i promienie ── */}
      <SvgPart id="slonce" anchor={[Math.min(W - 24, sunX + 30), sunY + 24]}>
        <g clipPath="url(#pis-clip)" pointerEvents="none">
          {rays.map((r, i) => (
            <line key={i} x1={r[0]} y1={r[1]} x2={r[2]} y2={r[3]} stroke={SUN} strokeOpacity={0.18} strokeWidth={1.2} strokeDasharray="4 6" />
          ))}
        </g>
        <circle cx={sunX} cy={sunY} r={narrow ? 13 : 17} fill={SUN} fillOpacity={0.85} />
      </SvgPart>

      {/* ── ziemia ── */}
      <line x1={10} y1={yg} x2={W - 10} y2={yg} stroke={P.line} strokeWidth={2} pointerEvents="none" />

      {/* ── trójkąty ── */}
      {showTri && (
        <g pointerEvents="none">
          <path d={poly(kij)} fill={P.text} fillOpacity={0.08} />
          <path d={poly(drz)} fill={P.text} fillOpacity={0.08} />
        </g>
      )}
      {/* promienie przez czubki */}
      <line x1={kij[1][0]} y1={kij[1][1]} x2={kij[2][0]} y2={kij[2][1]} stroke={SUN} strokeWidth={2} pointerEvents="none" />
      <line x1={drz[1][0]} y1={drz[1][1]} x2={drz[2][0]} y2={drz[2][1]} stroke={SUN} strokeWidth={2} pointerEvents="none" />

      {/* ── kij / osoba ── */}
      <SvgPart id="kij" anchor={[xK - 30, yg - D.h * m - 18]}>
        <line x1={xK} y1={yg} x2={xK} y2={yg - D.h * m} stroke={P.y} strokeWidth={4} strokeLinecap="round" />
        {D.maly === "osoba" && <circle cx={xK} cy={yg - D.h * m + 5} r={5} fill={P.y} />}
        <Label x={xK - 8} y={yg - (D.h * m) / 2} size={fs} anchor="end" color={P.y}>
          {`${liczba(D.h)} m`}
        </Label>
      </SvgPart>
      <SvgPart id="cien-kija" anchor={[xK + (D.s * m) / 2, yg + 34]}>
        <line x1={xK} y1={yg} x2={xK + D.s * m} y2={yg} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
        <Label x={xK + (D.s * m) / 2} y={yg + 16} size={fs} color={P.x}>
          {`${liczba(D.s)} m`}
        </Label>
      </SvgPart>

      {/* ── drzewo / latarnia ── */}
      <SvgPart id="drzewo" anchor={[xT - 34, yg - Hh * m - 4]}>
        {D.duzy === "drzewo" ? (
          <>
            <ellipse cx={xT} cy={yg - Hh * m * 0.72} rx={Math.max(14, Hh * m * 0.17)} ry={Hh * m * 0.28} fill="#2ee59d" fillOpacity={0.12} stroke="#2ee59d" strokeOpacity={0.4} />
            <line x1={xT} y1={yg} x2={xT} y2={yg - Hh * m} stroke={P.y} strokeWidth={5} strokeLinecap="round" />
          </>
        ) : (
          <>
            <line x1={xT} y1={yg} x2={xT} y2={yg - Hh * m} stroke={P.y} strokeWidth={5} strokeLinecap="round" />
            <path d={`M${xT},${yg - Hh * m} l-12,4 l0,7 l12,0 Z`} fill={SUN} fillOpacity={0.6} />
          </>
        )}
        <Label x={xT - 10} y={yg - (Hh * m) / 2} size={fs + 1} anchor="end" color={etap >= 3 ? P.accent : P.y} weight={700}>
          {etap >= 3 ? `H = ${liczba(Hh)} m` : "H = ?"}
        </Label>
      </SvgPart>
      <SvgPart id="cien-drzewa" anchor={[xT + (D.S * m) / 2 + 40, yg + 26]}>
        <line x1={xT} y1={yg} x2={xT + D.S * m} y2={yg} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
        <Label x={xT + (D.S * m) / 2} y={yg + 16} size={fs} color={P.x}>
          {`${liczba(D.S)} m`}
        </Label>
      </SvgPart>

      {/* ── kąty: prosty i kąt padania promieni ── */}
      {showTri && (
        <SvgPart id="katy" anchor={[xT + D.S * m - rArc - 30, yg - rArc - 10]}>
          <RightMark x={xK} y={yg} d1={[1, 0]} d2={[0, -1]} size={narrow ? 8 : 10} />
          <RightMark x={xT} y={yg} d1={[1, 0]} d2={[0, -1]} size={narrow ? 10 : 13} />
          {theta(xK + D.s * m)}
          {theta(xT + D.S * m)}
          <Label x={xT + D.S * m - rArc - 12} y={yg - 9} size={fs} color={P.accent} anchor="end" weight={700}>
            α
          </Label>
          <Label x={xK + D.s * m - rArc - 8} y={yg - 9} size={fs} color={P.accent} anchor="end" weight={700}>
            α
          </Label>
        </SvgPart>
      )}

      {/* ── kopia małego trójkąta ── */}
      {etap >= 2 && (
        <SvgPart id="skala" anchor={[xc + (D.s * f * m) / 2 + 20, yg - (D.h * f * m) / 2 - 10]}>
          <path d={poly(kopia)} fill={P.accent} fillOpacity={0.12} stroke={P.accent} strokeWidth={2} strokeDasharray="7 5" />
        </SvgPart>
      )}

      {/* ── nagłówek: proporcja i wynik ── */}
      <SvgPart id="wynik" anchor={[W - 24, narrow ? 46 : 52]}>
        <g fontFamily={FONT} pointerEvents="none">
          <text x={14} y={narrow ? 24 : 28} fontSize={narrow ? 14.5 : 17} fontWeight={700} fill={etap >= 2 ? P.accent : P.text}>
            {etap < 1
              ? D.duzy === "drzewo"
                ? "Jak wysokie jest drzewo?"
                : "Jak wysoka jest latarnia?"
              : etap < 2
                ? "Kąt prosty + ten sam kąt α → trójkąty podobne (KK)"
                : `k = ${liczba(D.S)} : ${liczba(D.s)} = ${liczba(k)}`}
          </text>
          {etap >= 3 && (
            <text x={14} y={narrow ? 46 : 54} fontSize={narrow ? 14.5 : 17} fontWeight={700} fill={P.accent}>
              {`H = ${liczba(D.h)} · ${liczba(k)} = ${liczba(Hh)} m`}
            </text>
          )}
          {etap === 2 && (
            <text x={14} y={narrow ? 46 : 54} fontSize={fs} fill={P.muted}>
              {`mały trójkąt ×${liczba(k)} = duży trójkąt`}
            </text>
          )}
        </g>
      </SvgPart>
    </>
  );
}

export default function PodobienstwoISkala() {
  const tryb = String(useSceneValue("tryb", "kafelki")) === "cien" ? "cien" : "kafelki";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const H = size.w && size.w < 440 ? 380 : 440;
  const W = viewWidth(size, H, 330, 900);
  const narrow = W < 460;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "cien" ? "Pomiar wysokości z cienia" : "Powiększanie figury w skali k"}>
      {tryb === "cien" ? <Cien W={W} H={H} narrow={narrow} /> : <Kafelki W={W} H={H} narrow={narrow} />}
    </SvgStage>
  );
}
