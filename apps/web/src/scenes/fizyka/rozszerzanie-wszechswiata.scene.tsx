/**
 * Rozszerzający się Wszechświat – model balonu z naklejkami (SVG, bez three.js).
 *
 * Kratka to rozciągliwa guma balonu (sama przestrzeń), owale – papierowe naklejki-galaktyki. Suwak czasu mnoży
 * wszystkie odległości przez tę samą liczbę `skala`; galaktyki nie rosną. Rysunek jest zawsze „z punktu widzenia”
 * wybranej galaktyki: ona stoi w miejscu, a pozostałe się od niej oddalają – każda o (skala − 1) · d₀, czyli
 * dalsze szybciej (v ∝ d, prawo Hubble’a). Przełączenie obserwatora pokazuje, że z każdej galaktyki widać to samo.
 * Galaktyki A, B, C leżą w jednej linii jak w lekcji: B 3 cm od A, C 6 cm od A (odległości mierzone po gumie).
 *
 * Elementy (id → YAML `parts`): "siatka", "galaktyka-a", "galaktyka-b", "galaktyka-c", "inne-galaktyki",
 *   "odleglosci", "przesuniecia"
 * Klucze stanu (`controls` / `state` / `params`):
 *   skala – ile razy urosły odległości (czas), 0,5–2, domyślnie 1 (1 = start; mniej niż 1 – cofamy film)
 *   obserwator – "A" | "B" | "C", domyślnie "A"
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Lines, Strzalka, type Linia, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const S_MIN = 0.5;
const S_MAX = 2;

type Nazwa = "A" | "B" | "C";
/** położenia galaktyk w cm (po gumie) w chwili skala = 1 */
const NAZWANE: Record<Nazwa, Pt> = { A: { x: 0, y: 0 }, B: { x: 3, y: 0 }, C: { x: 6, y: 0 } };
const ID: Record<Nazwa, string> = { A: "galaktyka-a", B: "galaktyka-b", C: "galaktyka-c" };

/**
 * Pozostałe galaktyki: powtarzalne „losowe” położenia w kafelku TX × TY cm, z dala od linii A–B–C i od siebie
 * nawzajem. Kafelek powtarza się we wszystkie strony, więc guma nie ma brzegu – przy cofaniu filmu galaktyk
 * na rysunku robi się coraz gęściej, a nie pojawia się pusta „krawędź Wszechświata”.
 */
const TX = 27;
const TY = 17;
interface Inna {
  p: Pt;
  kat: number;
  r: number;
}
function kafelek(): { zwykle: Inna[]; luka: Inna[] } {
  const rnd = seeded(29);
  const zwykle: Inna[] = [];
  for (let i = 0; i < 400 && zwykle.length < 22; i++) {
    const p = { x: -12 + rnd() * TX, y: -8.5 + rnd() * TY };
    if (Math.abs(p.y) < 2 && p.x > -1.6 && p.x < 7.6) continue;
    const blisko = [...zwykle.map((g) => g.p), ...Object.values(NAZWANE)].some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 2.3);
    if (blisko) continue;
    zwykle.push({ p, kat: rnd() * 180, r: 0.75 + rnd() * 0.35 });
  }
  // w pozostałych kafelkach miejsce po A, B, C też zajmują galaktyki
  const luka = [
    { p: { x: 0.3, y: 0.4 }, kat: 40, r: 0.9 },
    { p: { x: 3.4, y: -0.5 }, kat: 120, r: 0.8 },
    { p: { x: 6.2, y: 0.6 }, kat: 75, r: 1 },
  ];
  return { zwykle, luka };
}

/** Krotność po polsku: 2, 1,5, 1,25, 0,3. */
function razy(x: number) {
  const r = Math.round(x * 100) / 100;
  if (Number.isInteger(r)) return String(r);
  return fmt(r, Math.round(r * 100) % 10 ? 2 : 1);
}

/** Odległość w cm po polsku: całe – bez przecinka, inne – z jednym miejscem. */
function cm(x: number) {
  const r = Math.round(x * 10) / 10;
  return Math.abs(r - Math.round(r)) < 1e-9 ? String(Math.round(r)) : fmt(r, 1);
}

function Galaktyka({ x, y, r, kat, kolor }: { x: number; y: number; r: number; kat: number; kolor: string }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${kat.toFixed(0)})`}>
      <ellipse rx={10 * r} ry={5.2 * r} fill={kolor} fillOpacity={0.28} stroke={kolor} strokeOpacity={0.8} strokeWidth={1.2} />
      <ellipse rx={4 * r} ry={2.6 * r} fill={kolor} />
    </g>
  );
}

export default function RozszerzanieWszechswiata() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const motion = scene.motion > 0;

  const sCel = clamp(Number(useSceneValue("skala", 1)) || 1, S_MIN, S_MAX);
  const obsRaw = String(useSceneValue("obserwator", "A")).toUpperCase();
  const obs: Nazwa = obsRaw === "B" || obsRaw === "C" ? obsRaw : "A";
  const oCel = NAZWANE[obs];
  // płynne rozciąganie i płynna zmiana obserwatora
  const [s, ox, oy] = useTween([sCel, oCel.x, oCel.y], 4, motion) as [number, number, number];

  const tile = useMemo(kafelek, []);

  // 1 cm gumy w pikselach: przy skali 2 galaktyka C (oglądana z A) i A (oglądana z C) muszą się zmieścić
  const u = Math.min(30, (W / 2 - 26) / 9);
  const c0 = { x: W / 2, y: 206 };
  // obserwator stoi tam, gdzie był na początku (przy skali 1 rysunek jest dla każdego obserwatora ten sam)
  const O = { x: c0.x + (ox - NAZWANE.B.x) * u, y: c0.y + (oy - NAZWANE.B.y) * u };
  const ekran = (p: Pt, sk = s): Pt => ({ x: O.x + sk * (p.x - ox) * u, y: O.y + sk * (p.y - oy) * u });
  // przesunięcia rysujemy tylko przy rozszerzaniu (przy cofaniu filmu strzałki zbiegałyby się do obserwatora
  // i podsuwały myśl, że to on jest środkiem)
  const ruch = s > 1.03;

  // ramka rysunku (pod napisami)
  const top = 64;
  const bottom = H - 8;
  const wKadrze = (p: Pt, m = 0) => p.x > -m && p.x < W + m && p.y > top - m && p.y < bottom + m;

  // wszystkie inne galaktyki z kafelków, które mogą być widoczne teraz albo na starcie (skala 1)
  const smin = Math.min(s, 1);
  const zasX = (W / 2 + 40) / (smin * u) + 12;
  const zasY = (bottom - top) / (smin * u) + 12;
  const inne: Inna[] = [];
  for (let i = Math.floor((ox - zasX) / TX); i <= Math.ceil((ox + zasX) / TX); i++)
    for (let j = Math.floor((oy - zasY) / TY); j <= Math.ceil((oy + zasY) / TY); j++) {
      const lista = i === 0 && j === 0 ? tile.zwykle : [...tile.zwykle, ...tile.luka];
      for (const g of lista) inne.push({ ...g, p: { x: g.p.x + i * TX, y: g.p.y + j * TY } });
    }

  // kratka gumy co 1 cm
  const krok = s * u;
  const kx0 = Math.floor(ox + (0 - O.x) / krok) - 1;
  const kx1 = Math.ceil(ox + (W - O.x) / krok) + 1;
  const ky0 = Math.floor(oy + (top - O.y) / krok) - 1;
  const ky1 = Math.ceil(oy + (bottom - O.y) / krok) + 1;
  let kratka = "";
  for (let k = kx0; k <= kx1; k++) {
    const X = O.x + (k - ox) * krok;
    kratka += `M${X.toFixed(1)},${top} V${bottom} `;
  }
  for (let k = ky0; k <= ky1; k++) {
    const Y = O.y + (k - oy) * krok;
    if (Y < top || Y > bottom) continue;
    kratka += `M0,${Y.toFixed(1)} H${W} `;
  }

  // odległości od obserwatora do dwóch pozostałych nazwanych galaktyk: bliższa – pasek nad linią, dalsza – pod
  const cele = (["A", "B", "C"] as Nazwa[])
    .filter((n) => n !== obs)
    .map((n) => ({ n, d0: Math.hypot(NAZWANE[n].x - oCel.x, NAZWANE[n].y - oCel.y) }))
    .sort((a, b) => a.d0 - b.d0);
  const pPocz = ekran(oCel);
  const paski = cele.map((c, i) => {
    const P = ekran(NAZWANE[c.n]);
    const y = i === 0 ? pPocz.y - 44 : pPocz.y + 56;
    const d = c.d0 * sCel;
    const zm = d - c.d0;
    return { ...c, x1: pPocz.x, x2: P.x, y, gora: i === 0, d, zm };
  });

  const start = Math.abs(sCel - 1) < 0.01;
  const linie: Linia[] = [
    { t: `Obserwator w galaktyce ${obs}`, b: true },
    {
      t: start ? "start: odległości jak na początku" : sCel > 1 ? `odległości urosły ${razy(sCel)} razy` : `cofamy film: odległości ×${razy(sCel)}`,
      c: start ? F.muted : F.accent,
    },
  ];

  const clip = `rw-clip-${useId().replace(/:/g, "")}`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Model balonu: przestrzeń rozciąga się, a galaktyki oddalają się od siebie">
      <defs>
        <clipPath id={clip}>
          <rect x={0} y={top} width={W} height={bottom - top} rx={12} />
        </clipPath>
      </defs>
      <Lines x={16} y={28} lines={linie} size={W < 460 ? 15 : 16} />

      <g clipPath={`url(#${clip})`}>
        <SvgPart id="siatka" anchor={[clamp(W - 40, 24, W - 24), top + 30]}>
          <rect x={0} y={top} width={W} height={bottom - top} fill={F.metal} fillOpacity={0.035} />
          <path d={kratka} stroke={F.metal} strokeOpacity={0.2} strokeWidth={1} fill="none" />
        </SvgPart>

        {/* przesunięcia: skąd (kółko – miejsce na starcie) dokąd przesunęła się każda galaktyka */}
        {ruch && (
          <SvgPart id="przesuniecia" anchor={(() => {
            // znacznik przy strzałce jednej z galaktyk w dolnej części rysunku (z dala od A, B, C i pasków)
            for (const g of inne) {
              const a = ekran(g.p, 1);
              const b = ekran(g.p);
              const L = Math.hypot(b.x - a.x, b.y - a.y);
              if (L > 30 && a.y > c0.y + 110 && wKadrze(a, -40) && wKadrze(b, -40))
                return [(a.x + b.x) / 2 - ((b.y - a.y) / L) * 20, (a.y + b.y) / 2 + ((b.x - a.x) / L) * 20] as [number, number];
            }
            return [W - 40, bottom - 30] as [number, number];
          })()}>
            {[...inne.map((g) => g.p), ...cele.map((c) => NAZWANE[c.n])].map((p, i) => {
              const a = ekran(p, 1);
              const b = ekran(p);
              // strzałki tylko dla galaktyk, które na starcie były na rysunku (przy cofaniu filmu – bez gąszczu strzałek)
              if (!wKadrze(a, -6)) return null;
              return (
                <g key={i}>
                  <circle cx={a.x} cy={a.y} r={3.2} fill="none" stroke={F.accent} strokeOpacity={0.7} strokeWidth={1.2} />
                  <Strzalka from={a} to={b} color={F.accent} width={2} opacity={0.85} />
                </g>
              );
            })}
          </SvgPart>
        )}

        <SvgPart id="inne-galaktyki" anchor={(() => {
          // znacznik przy jednej z galaktyk w górnej części rysunku
          const g = inne.map((x) => ekran(x.p)).find((p) => wKadrze(p, -40) && p.y < c0.y - 80) ?? { x: 40, y: top + 40 };
          return [g.x + 18, g.y - 16] as [number, number];
        })()}>
          {inne.map((g, i) => {
            const p = ekran(g.p);
            if (!wKadrze(p, 20)) return null;
            return <Galaktyka key={i} x={p.x} y={p.y} r={g.r} kat={g.kat} kolor={F.metal} />;
          })}
        </SvgPart>
      </g>

      {/* odległości po gumie od obserwatora */}
      <SvgPart id="odleglosci" anchor={[clamp((paski[1]!.x1 + paski[1]!.x2) / 2, 80, W - 80), paski[1]!.y + 46]}>
        {paski.map((b) => {
          const xm = (b.x1 + b.x2) / 2;
          const tekst = Math.abs(b.zm) < 0.01 ? `${cm(b.d0)} cm` : `${cm(b.d0)} → ${cm(b.d)} cm`;
          const przyrost = Math.abs(b.zm) < 0.01 ? "" : ` (${b.zm > 0 ? "+" : "−"}${cm(Math.abs(b.zm))})`;
          const ty = b.gora ? b.y - 9 : b.y + 20;
          return (
            <g key={b.n}>
              <line x1={b.x1} y1={b.y} x2={b.x2} y2={b.y} stroke={F.text} strokeOpacity={0.75} strokeWidth={1.6} />
              <line x1={b.x1} y1={b.y - 6} x2={b.x1} y2={b.y + 6} stroke={F.text} strokeOpacity={0.75} strokeWidth={1.6} />
              <line x1={b.x2} y1={b.y - 6} x2={b.x2} y2={b.y + 6} stroke={F.text} strokeOpacity={0.75} strokeWidth={1.6} />
              <text
                x={clamp(xm, 80, W - 80)}
                y={ty}
                textAnchor="middle"
                fontSize={14}
                fontWeight={600}
                fill={F.text}
                fontFamily={FONT}
                stroke={F.ink}
                strokeWidth={5}
                strokeLinejoin="round"
                paintOrder="stroke"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {`${obs}–${b.n}: ${tekst}`}
                {przyrost && (
                  <tspan fill={F.accent} fontWeight={700}>
                    {przyrost}
                  </tspan>
                )}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* galaktyki A, B, C – rysowane na wierzchu; obserwator w obwódce */}
      {(["A", "B", "C"] as Nazwa[]).map((n) => {
        const p = ekran(NAZWANE[n]);
        const jaObs = n === obs;
        return (
          <SvgPart key={n} id={ID[n]} anchor={[clamp(p.x, 24, W - 24), p.y + 26]}>
            <circle cx={p.x} cy={p.y} r={16} fill="transparent" />
            {jaObs && <circle cx={p.x} cy={p.y} r={15} fill="none" stroke={F.accent} strokeWidth={2.2} />}
            <Galaktyka x={p.x} y={p.y} r={1.15} kat={n === "A" ? 20 : n === "B" ? 150 : 60} kolor={F.light} />
            <text x={p.x} y={p.y - 19} textAnchor="middle" fontSize={15} fontWeight={700} fill={jaObs ? F.accent : F.light} fontFamily={FONT}>
              {n}
            </text>
          </SvgPart>
        );
      })}
    </SvgStage>
  );
}
