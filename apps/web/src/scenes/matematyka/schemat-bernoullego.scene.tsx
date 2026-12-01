// zespół: mlo
/**
 * Schemat Bernoullego: drzewo prób, ścieżki z k sukcesami i rozkład liczby sukcesów (SVG) – lekcja LO 4,
 * zakres rozszerzony, „Schemat Bernoullego”.
 *
 * n niezależnych prób, w każdej sukces z prawdopodobieństwem p (gałąź w lewo, akcent) albo porażka z q = 1 − p
 * (gałąź w prawo, szara). Dla n ≤ 4 rysuje się całe drzewo (2ⁿ ścieżek); ścieżki z liczbą sukcesów spełniającą
 * warunek (`zakres`) są podświetlone, a pod drzewem – ich liczba C(n, k). Każda taka ścieżka ma to samo
 * prawdopodobieństwo pᵏqⁿ⁻ᵏ (iloczyn wzdłuż gałęzi). Dla n > 4 drzewo zastępuje napis z liczbą ścieżek.
 * Słupki: P(Sₙ = j) dla j = 0…n (kliknięcie słupka ustawia k); podświetlone słupki są sumowane.
 * Pod spodem wzór z liczbami: C(n, k)·pᵏ·qⁿ⁻ᵏ, wynik dokładny (ułamek, gdy p ma mały mianownik) i przybliżony.
 *
 * Elementy (id → YAML `parts`): "drzewo", "sciezki", "slupki", "wzor".
 * Stan (`params` / `state` / `controls`): n (1–10), k (0–n), p (napis „1/6” albo liczba 0,3; domyślnie 1/6),
 *   zakres ("dokladnie" | "co-najmniej" | "co-najwyzej"), nazwy (napis „sukces;porażka” do podpisów, opcjonalnie).
 *   Kliknięcie słupka zmienia `k` przez setValue – w lekcji `k` najlepiej jako suwak.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, sup, useElementSize, viewWidth } from "./plansza";
import { Label } from "./trygonometria-trojkata-wspolne";
import { clamp, indeks, num } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
/** „z 1 sukcesem”, „z 3 sukcesami” */
const zSukcesami = (k: number) => (k === 1 ? "z 1 sukcesem" : `z ${k} sukcesami`);

function C(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}
/** p jako ułamek a/m (gdy się da) i jako liczba. */
function parseP(v: unknown): { a: number; m: number; p: number; t: string; tq: string } {
  const s = String(v ?? "1/6").trim().replace(",", ".");
  const fr = s.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (fr) {
    const a = Number(fr[1]);
    const m = Number(fr[2]);
    if (m > 0 && a >= 0 && a <= m) return { a, m, p: a / m, t: `${a}/${m}`, tq: `${m - a}/${m}` };
  }
  const x = clamp(Number(s), 0, 1);
  const p = Number.isFinite(x) ? x : 1 / 6;
  for (const m of [2, 4, 5, 10, 20, 100]) {
    const a = Math.round(p * m);
    if (Math.abs(a / m - p) < 1e-9) {
      const g = gcd(a, m) || 1;
      return { a: a / g, m: m / g, p, t: liczba(p, 2), tq: liczba(1 - p, 2) };
    }
  }
  return { a: NaN, m: NaN, p, t: liczba(p, 3), tq: liczba(1 - p, 3) };
}

export default function SchematBernoullego() {
  const scene = useScene();
  const n = clamp(Math.round(num(useSceneValue<unknown>("n", 4), 4)), 1, 10);
  const k = clamp(Math.round(num(useSceneValue<unknown>("k", 2), 2)), 0, n);
  const pp = parseP(useSceneValue<unknown>("p", "1/6"));
  const zakresIn = String(useSceneValue("zakres", "dokladnie"));
  const zakres = zakresIn === "co-najmniej" || zakresIn === "co-najwyzej" ? zakresIn : "dokladnie";
  const nazwyIn = String(useSceneValue("nazwy", "sukces;porażka"));
  const [nS, nF] = (nazwyIn.includes(";") ? nazwyIn.split(";") : ["sukces", "porażka"]) as [string, string];

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 520;
  // na telefonie płótno jest prawie kwadratowe – wysokość viewBox bliska wysokości płótna (napisy ~1 : 1)
  const H = narrow ? Math.round(clamp(size.h || 420, 390, 480)) : 470;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;

  const q = 1 - pp.p;
  const probs = Array.from({ length: n + 1 }, (_, j) => C(n, j) * pp.p ** j * q ** (n - j));
  const wybrane = (j: number) => (zakres === "dokladnie" ? j === k : zakres === "co-najmniej" ? j >= k : j <= k);
  const suma = probs.reduce((s, v, j) => s + (wybrane(j) ? v : 0), 0);
  const liczbaSciezek = Array.from({ length: n + 1 }, (_, j) => (wybrane(j) ? C(n, j) : 0)).reduce((s, v) => s + v, 0);

  /* dokładnie: wspólny mianownik mⁿ */
  const dokl = (() => {
    if (!Number.isFinite(pp.a) || !Number.isFinite(pp.m)) return null;
    const mn = pp.m ** n;
    if (mn > 1e12) return null;
    let l = 0;
    for (let j = 0; j <= n; j++) if (wybrane(j)) l += C(n, j) * pp.a ** j * (pp.m - pp.a) ** (n - j);
    const g = gcd(l, mn) || 1;
    return { l, mn, rl: l / g, rm: mn / g };
  })();

  /* ── układ ── */
  const pokazDrzewo = n <= 4;
  // telefon: nagłówek 50, drzewo, słupki, wzór (3 wiersze, ok. 70) – drzewo i słupki dzielą resztę
  const wolne = H - 50 - 74 - 56;
  const tree = narrow
    ? { x: 12, y: 50, w: W - 24, h: Math.round(wolne * 0.52) + 14 }
    : { x: 16, y: 58, w: Math.round(W * 0.48) - 16, h: H - 58 - 120 };
  const bars = narrow
    ? { x: 26, y: tree.y + tree.h + 26, w: W - 44, h: Math.round(wolne * 0.48) }
    : { x: Math.round(W * 0.52) + 14, y: 70, w: W - Math.round(W * 0.52) - 34, h: H - 70 - 150 };

  /* drzewo */
  type Wezel = { x: number; y: number; s: number };
  const poziomy: Wezel[][] = [];
  if (pokazDrzewo) {
    for (let L = 0; L <= n; L++) {
      const ile = 2 ** L;
      const row: Wezel[] = [];
      for (let i = 0; i < ile; i++) {
        // liczba sukcesów: bit 0 w kodzie gałęzi = sukces (lewo)
        let s = 0;
        for (let b = 0; b < L; b++) if (((i >> (L - 1 - b)) & 1) === 0) s++;
        const x = tree.x + ((i + 0.5) / ile) * tree.w;
        // liście kończą się wyżej niż ramka drzewa: pod nimi stoją ich liczby i zdanie o podświetlonych ścieżkach
        const y = tree.y + 10 + (L / n) * (tree.h - 50);
        row.push({ x, y, s });
      }
      poziomy.push(row);
    }
  }
  const liscie = poziomy[n] ?? [];

  /* słupki */
  const maxP = Math.max(...probs, 1e-9);
  const bw = bars.w / (n + 1);
  const yB = (v: number) => bars.y + bars.h - (v / maxP) * (bars.h - 22);

  /* wzór */
  const relacja = zakres === "dokladnie" ? "=" : zakres === "co-najmniej" ? "≥" : "≤";
  const lewa = `P(S${indeks("n")} ${relacja} ${k})`;
  const wzorJeden = `${C(n, k)} · (${pp.t})${sup(k)} · (${pp.tq})${sup(n - k)}`;
  const wynikT =
    dokl && dokl.rm <= 99999
      ? `${dokl.rm === 1 ? dokl.rl : `${dokl.rl}/${dokl.rm}`}${dokl.rm > 1 ? ` ≈ ${liczba(suma, 4)}` : ""}`
      : `≈ ${liczba(suma, 4)}`;
  const wiersze: { t: string; c: string; b?: boolean }[] =
    zakres === "dokladnie"
      ? [
          { t: `${lewa} = C(${n}, ${k}) · p${sup(k)} · q${sup(n - k)}`, c: P.muted },
          { t: `= ${wzorJeden}`, c: P.muted },
          { t: `${wynikT.startsWith("≈") ? "" : "= "}${wynikT}`, c: P.accent, b: true },
        ]
      : [
          {
            t: `${lewa} = ${Array.from({ length: n + 1 }, (_, j) => j)
              .filter(wybrane)
              .map((j) => `P(S${indeks("n")} = ${j})`)
              .join(" + ")}`,
            c: P.muted,
          },
          {
            t:
              zakres === "co-najmniej" && k > 0
                ? `= 1 − P(S${indeks("n")} ≤ ${k - 1})  (zdarzenie przeciwne)`
                : zakres === "co-najwyzej" && k < n
                  ? `= 1 − P(S${indeks("n")} ≥ ${k + 1})  (zdarzenie przeciwne)`
                  : "",
            c: P.muted,
          },
          { t: `${wynikT.startsWith("≈") ? "" : "= "}${wynikT}`, c: P.accent, b: true },
        ];
  // na wąskim ekranie długą sumę skracamy
  if (narrow && wiersze[0]!.t.length > 44) {
    const wyb = Array.from({ length: n + 1 }, (_, j) => j).filter(wybrane);
    wiersze[0]!.t = `${lewa} = P(S${indeks("n")} = ${wyb[0]}) + … + P(S${indeks("n")} = ${wyb[wyb.length - 1]})`;
  }
  const wzorY = H - (narrow ? 52 : 92);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Schemat Bernoullego: n = ${n}, p = ${pp.t}, ${lewa} ≈ ${liczba(suma, 4)}`}>
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={narrow ? 22 : 24} fontSize={fs + 1} fontWeight={700} fill={P.text}>
          {`n = ${n} prób,  p = ${pp.t},  q = ${pp.tq}`}
        </text>
        <text x={14} y={narrow ? 42 : 46} fontSize={fs - 1} fill={P.muted}>
          <tspan fill={P.accent}>{`● ${nS} (p)`}</tspan>
          <tspan>{"   "}</tspan>
          <tspan fill={P.muted}>{`● ${nF} (q)`}</tspan>
        </text>
      </g>

      {/* ── drzewo ── */}
      <SvgPart id="drzewo" anchor={[tree.x + tree.w - 14, tree.y + 6]}>
        {pokazDrzewo ? (
          <g pointerEvents="none">
            {poziomy.slice(0, n).map((row, L) =>
              row.map((w, i) => {
                const lewo = poziomy[L + 1]![2 * i]!;
                const prawo = poziomy[L + 1]![2 * i + 1]!;
                return (
                  <g key={`${L}-${i}`}>
                    <line x1={w.x} y1={w.y} x2={lewo.x} y2={lewo.y} stroke={P.accent} strokeOpacity={0.35} strokeWidth={1.4} />
                    <line x1={w.x} y1={w.y} x2={prawo.x} y2={prawo.y} stroke={P.muted} strokeOpacity={0.3} strokeWidth={1.4} />
                  </g>
                );
              }),
            )}
            <circle cx={poziomy[0]![0]!.x} cy={poziomy[0]![0]!.y} r={4} fill={P.text} />
            {n <= 2 &&
              poziomy.slice(0, n).map((row, L) =>
                row.map((w, i) => {
                  const lewo = poziomy[L + 1]![2 * i]!;
                  const prawo = poziomy[L + 1]![2 * i + 1]!;
                  return (
                    <g key={`e${L}-${i}`}>
                      <Label x={(w.x + lewo.x) / 2 - 8} y={(w.y + lewo.y) / 2} size={fs - 2} color={P.accent} anchor="end">
                        {pp.t}
                      </Label>
                      <Label x={(w.x + prawo.x) / 2 + 8} y={(w.y + prawo.y) / 2} size={fs - 2} color={P.muted} anchor="start">
                        {pp.tq}
                      </Label>
                    </g>
                  );
                }),
              )}
          </g>
        ) : (
          <g pointerEvents="none">
            <rect x={tree.x} y={tree.y} width={tree.w} height={tree.h - 20} rx={14} fill="rgba(242,241,248,0.03)" stroke={P.faint} />
            <text x={tree.x + tree.w / 2} y={tree.y + tree.h / 2 - 22} textAnchor="middle" fontSize={fs} fill={P.muted} fontFamily={FONT}>
              {`drzewo miałoby 2${sup(n)} = ${2 ** n} ścieżek`}
            </text>
            <text x={tree.x + tree.w / 2} y={tree.y + tree.h / 2 + 2} textAnchor="middle" fontSize={fs} fill={P.text} fontFamily={FONT}>
              {`ścieżek ${zSukcesami(k)}: C(${n}, ${k}) = ${C(n, k)}`}
            </text>
          </g>
        )}
      </SvgPart>

      <SvgPart id="sciezki" anchor={liscie.length ? [liscie[0]!.x, liscie[0]!.y + 24] : [tree.x + 20, tree.y + tree.h - 20]}>
        {pokazDrzewo && (
          <g pointerEvents="none">
            {/* podświetlone ścieżki: od liścia w górę */}
            {liscie.map((lf, i) => {
              if (!wybrane(lf.s)) return null;
              const pts: [number, number][] = [];
              let idx = i;
              for (let L = n; L >= 0; L--) {
                const w = poziomy[L]![idx]!;
                pts.push([w.x, w.y]);
                idx = idx >> 1;
              }
              return <path key={i} d={pts.map((p, j) => `${j ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={P.accent} strokeWidth={2.6} strokeLinejoin="round" />;
            })}
            {liscie.map((lf, i) => (
              <g key={`l${i}`}>
                <circle cx={lf.x} cy={lf.y} r={wybrane(lf.s) ? 6 : 4} fill={wybrane(lf.s) ? P.accent : "#0b0a1c"} stroke={wybrane(lf.s) ? P.accent : P.muted} strokeWidth={1.6} />
                {(n <= 3 || !narrow) && (
                  <text x={lf.x} y={lf.y + 18} textAnchor="middle" fontSize={fs - 3} fill={wybrane(lf.s) ? P.accent : P.dim} fontFamily={FONT}>
                    {lf.s}
                  </text>
                )}
              </g>
            ))}
            <text x={tree.x + tree.w / 2} y={tree.y + tree.h + 6} textAnchor="middle" fontSize={fs - 1} fill={P.accent} fontWeight={600} fontFamily={FONT}>
              {zakres === "dokladnie"
                ? `ścieżki ${zSukcesami(k)}: ${C(n, k)}, każda ma p${sup(k)}q${sup(n - k)}`
                : `podświetlone ścieżki: ${liczbaSciezek} z ${2 ** n}`}
            </text>
          </g>
        )}
      </SvgPart>

      {/* ── słupki ── */}
      <SvgPart id="slupki" anchor={[bars.x + bars.w - 10, bars.y - 6]}>
        <g>
          <line x1={bars.x - 6} y1={bars.y + bars.h} x2={bars.x + bars.w + 4} y2={bars.y + bars.h} stroke={P.line} strokeWidth={1.4} pointerEvents="none" />
          {probs.map((v, j) => {
            const x = bars.x + j * bw + bw * 0.14;
            const w = bw * 0.72;
            const on = wybrane(j);
            const y = yB(v);
            return (
              <g
                key={j}
                role="button"
                aria-label={`k = ${j}`}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (j !== k) scene.setValue("k", j);
                }}
              >
                <rect x={bars.x + j * bw} y={bars.y} width={bw} height={bars.h + 22} fill="transparent" />
                <rect x={x} y={y} width={w} height={Math.max(1, bars.y + bars.h - y)} rx={3} fill={on ? P.accent : P.muted} fillOpacity={on ? 0.85 : 0.3} />
                {(n <= 6 || j % 2 === 0 || j === k) && (
                  <text x={x + w / 2} y={bars.y + bars.h + 17} textAnchor="middle" fontSize={fs - 2} fill={on ? P.accent : P.dim} fontFamily={FONT} pointerEvents="none">
                    {j}
                  </text>
                )}
                {on && zakres === "dokladnie" && (
                  <Label x={x + w / 2} y={y - 12} size={fs - 2} color={P.accent}>
                    {liczba(v, 4)}
                  </Label>
                )}
              </g>
            );
          })}
          <text x={bars.x - 6} y={bars.y - 8} fontSize={fs - 2} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {`P(S${indeks("n")} = j) dla j = 0…${n} – kliknij słupek`}
          </text>
        </g>
      </SvgPart>

      {/* ── wzór ── */}
      <SvgPart id="wzor" anchor={[W - 24, wzorY - 4]}>
        <g fontFamily={FONT} pointerEvents="none">
          {wiersze
            .filter((w) => w.t)
            .map((w, i) => (
              <text key={i} x={14} y={wzorY + i * (narrow ? 22 : 24)} fontSize={i === 2 || w.b ? fs + 1 : fs} fontWeight={w.b ? 700 : 500} fill={w.c}>
                {w.t}
              </text>
            ))}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
