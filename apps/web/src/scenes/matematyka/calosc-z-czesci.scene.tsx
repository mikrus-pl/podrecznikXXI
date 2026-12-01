// zespół: msp
/**
 * Całość z danej części – rysunek paskowy „od części do całości” (SVG, kl. V).
 *
 * Pasek to całość, której nie znamy. Dzielimy go na `d` równych części (mianownik); pierwsze `n` części (licznik)
 * to część, której wielkość znamy (`wartosc`). Etapy (`etap`):
 *   0 – pasek, znana część i znak zapytania nad całością,
 *   1 – jedna część: wartosc : n (liczba wpisuje się w każdą znaną część),
 *   2 – każda z d części jest taka sama (liczba trafia do pozostałych części),
 *   3 – całość: d · (wartosc : n) – klamra pod całym paskiem,
 *   4 – sprawdzenie: n/d z otrzymanej całości daje z powrotem `wartosc`.
 * Gdy jedna część to liczba całkowita do 12, a całość ma najwyżej 72 elementy, w częściach rysują się kropki
 * (np. osoby w klasie) – `kropki: false` je wyłącza.
 * Ułamek niewłaściwy (n > d) też działa: pasek ma wtedy więcej części niż całość, a klamra całości obejmuje d z nich.
 * `pulapka` – typowy błąd: ktoś liczy n/d ze znanej liczby (2/5 z 10 = 4). Różowy pasek wychodzi krótszy niż
 * sama znana część – całość nie może być mniejsza od swojej części.
 *
 * Elementy (id → YAML `parts`): "pasek", "znana", "jedna", "zapis", "pulapka" (gdy włączona).
 * Stan (`params` / `state` / `controls`): n (1–12), d (2–12), wartosc (liczba), etap (0–4), jednostka (napis, np. "zł"),
 *   jednostki ("osoba,osoby,osób" – trzy formy do odmiany, zamiast `jednostka`), calosc (nazwa całości, np. "klasa"),
 *   kropki (bool, domyślnie true), pulapka (bool).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";

const H = 400;

/** Forma rzeczownika po liczbie (1 – osoba, 2–4 – osoby, 5+ – osób; ułamki – forma „kilka”). */
function odmiana(v: number, formy: string[]): string {
  if (formy.length < 3) return formy[0] ?? "";
  if (!Number.isInteger(v)) return formy[1]!;
  const n = Math.abs(v);
  if (n === 1) return formy[0]!;
  const j = n % 10;
  const dz = n % 100;
  if (j >= 2 && j <= 4 && (dz < 12 || dz > 14)) return formy[1]!;
  return formy[2]!;
}

type Kawalek = { t: "tekst"; s: string; kolor?: string; gruby?: boolean } | { t: "ulamek"; n: number; d: number; kolor?: string };

/**
 * Wiersz z tekstem i (najwyżej jednym) ułamkiem piętrowym, wyśrodkowany w `cx`. Tekst przed ułamkiem jest
 * wyrównany do jego lewej krawędzi, tekst po nim – do prawej, więc szacunek szerokości liter wpływa tylko
 * na wyśrodkowanie całości, a nie na odstępy przy ułamku.
 */
function Wiersz({ cx, y, fs, czesci, kolor }: { cx: number; y: number; fs: number; czesci: Kawalek[]; kolor: string }) {
  const fsU = fs * 0.86;
  const iU = czesci.findIndex((k) => k.t === "ulamek");
  const est = (ks: Kawalek[]) => ks.reduce((s, k) => s + (k.t === "tekst" ? k.s.length * fs * (k.gruby ? 0.53 : 0.48) : 0), 0);
  const tspany = (ks: Kawalek[]) =>
    ks.map((k, i) =>
      k.t === "tekst" ? (
        <tspan key={i} fontWeight={k.gruby ? 700 : 400} fill={k.kolor ?? kolor}>
          {k.s}
        </tspan>
      ) : null,
    );
  if (iU < 0)
    return (
      <text x={cx} y={y} textAnchor="middle" fontSize={fs} fill={kolor} pointerEvents="none" xmlSpace="preserve">
        {tspany(czesci)}
      </text>
    );
  const u = czesci[iU] as Extract<Kawalek, { t: "ulamek" }>;
  const lewe = czesci.slice(0, iU);
  const prawe = czesci.slice(iU + 1);
  const wU = Math.max(String(u.n).length, String(u.d).length) * fsU * 0.62 + 8;
  const xm = cx + (est(lewe) - est(prawe)) / 2;
  const c = u.kolor ?? kolor;
  return (
    <g pointerEvents="none">
      {lewe.length > 0 && (
        <text x={xm - wU / 2 - 2} y={y} textAnchor="end" fontSize={fs} fill={kolor} xmlSpace="preserve">
          {tspany(lewe)}
        </text>
      )}
      <text x={xm} y={y - fs * 0.62} textAnchor="middle" fontSize={fsU} fontWeight={700} fill={c}>
        {u.n}
      </text>
      <line x1={xm - wU / 2 + 2} x2={xm + wU / 2 - 2} y1={y - fs * 0.38} y2={y - fs * 0.38} stroke={c} strokeWidth={1.8} />
      <text x={xm} y={y + fs * 0.5} textAnchor="middle" fontSize={fsU} fontWeight={700} fill={c}>
        {u.d}
      </text>
      {prawe.length > 0 && (
        <text x={xm + wU / 2 + 2} y={y} textAnchor="start" fontSize={fs} fill={kolor} xmlSpace="preserve">
          {tspany(prawe)}
        </text>
      )}
    </g>
  );
}

/** Klamra pozioma od x0 do x1; `gora` – dziobek w górę (klamra pod paskiem) albo w dół (nad paskiem). */
function klamra(x0: number, x1: number, y: number, gora: boolean): string {
  const s = gora ? -1 : 1;
  const m = (x0 + x1) / 2;
  const h = 9;
  return `M ${x0} ${y - s * h} Q ${x0} ${y} ${x0 + 10} ${y} L ${m - 8} ${y} Q ${m} ${y} ${m} ${y + s * h} Q ${m} ${y} ${m + 8} ${y} L ${x1 - 10} ${y} Q ${x1} ${y} ${x1} ${y - s * h}`;
}

export default function CaloscZCzesci() {
  const scene = useScene();
  const nRaw = Number(useSceneValue("n", 2));
  const dRaw = Number(useSceneValue("d", 5));
  const wRaw = Number(useSceneValue("wartosc", 10));
  const etapRaw = Number(useSceneValue("etap", 0));
  const jednostka = String(useSceneValue("jednostka", ""));
  const jednostki = String(useSceneValue("jednostki", ""));
  const nazwaCalosci = String(useSceneValue("calosc", "całość"));
  const kropkiOn = useSceneValue<boolean>("kropki", true) !== false;
  const pulapka = !!useSceneValue("pulapka", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 580;
  const fs = narrow ? 18 : 16;
  const anim = scene.motion !== 0;

  const n = Math.round(Math.min(12, Math.max(1, Number.isFinite(nRaw) ? nRaw : 2)));
  const d = Math.round(Math.min(12, Math.max(2, Number.isFinite(dRaw) ? dRaw : 5)));
  const wartosc = Number.isFinite(wRaw) && wRaw > 0 ? wRaw : 10;
  const etap = Math.round(Math.min(4, Math.max(0, Number.isFinite(etapRaw) ? etapRaw : 0)));

  const jedna = wartosc / n; // jedna część
  const calosc = jedna * d;
  const formy = jednostki ? jednostki.split(",").map((s) => s.trim()) : [];
  const jedn = (v: number) => (formy.length ? ` ${odmiana(v, formy)}` : jednostka ? ` ${jednostka}` : "");
  const ile = (v: number) => `${liczba(v)}${jedn(v)}`;

  // pasek: tyle części, ile większa z liczb n, d (ułamek niewłaściwy wychodzi poza całość)
  const m = Math.max(n, d);
  const L = narrow ? 26 : 48;
  const R = W - L;
  const pw = (R - L) / m;
  const yBar = 136;
  const hBar = 74;
  const xCz = (i: number) => L + i * pw;
  const xZnanaKon = xCz(n);
  const xCaloscKon = xCz(d);

  // kropki: jedna część jako liczba całkowita do 12, całość najwyżej 72
  const kropki = kropkiOn && Number.isInteger(jedna) && jedna >= 1 && jedna <= 12 && calosc <= 72;
  const kol = kropki ? Math.min(jedna, Math.max(1, Math.floor((pw - 8) / 13)), 4) : 1;
  const wierszeK = kropki ? Math.ceil(jedna / kol) : 0;
  const rK = kropki ? Math.min(5, (hBar - 30) / Math.max(1, wierszeK) / 2.6) : 0;

  const pokazJedna = etap >= 1;
  const pokazWszystkie = etap >= 2;
  const pokazCalosc = etap >= 3;
  const fade = (on: boolean) => ({ opacity: on ? 1 : 0, transition: anim ? "opacity .45s" : "none" });

  // zapis pod rysunkiem
  const U = (kolor?: string): Kawalek => ({ t: "ulamek", n, d, kolor });
  let w1: Kawalek[] = [];
  let w2: Kawalek[] = [];
  if (pulapka) {
    const zle = (n / d) * wartosc;
    w1 = [U(P.warn), { t: "tekst", s: ` z ${liczba(wartosc)} = ${ile(zle)}`, kolor: P.warn, gruby: true }];
    w2 = [{ t: "tekst", s: `${liczba(zle)} ${zle < wartosc ? "<" : ">"} ${liczba(wartosc)} – ${zle < wartosc ? "całość mniejsza od swojej części?" : "to nie jest całość"}`, kolor: P.muted }];
  } else if (etap === 0) {
    w1 = [U(P.accent), { t: "tekst", s: ` ${nazwaCalosci === "całość" ? "całości" : nazwaCalosci} = ${ile(wartosc)}`, gruby: true }];
    w2 = [{ t: "tekst", s: `${n} z ${d} równych części to razem ${ile(wartosc)}`, kolor: P.muted }];
  } else if (etap === 1) {
    w1 = [{ t: "tekst", s: `jedna część: ${liczba(wartosc)} : ${n} = ${ile(jedna)}`, gruby: true }];
    w2 = [{ t: "tekst", s: n === 1 ? "znana część to od razu jedna część" : `${n} równe części dzielą ${liczba(wartosc)} po równo`, kolor: P.muted }];
  } else if (etap === 2) {
    w1 = [{ t: "tekst", s: `każda z ${d} części: ${ile(jedna)}`, gruby: true }];
    w2 = [{ t: "tekst", s: "części są równe – wszystkie mają tyle samo", kolor: P.muted }];
  } else if (etap === 3) {
    w1 = [{ t: "tekst", s: `${nazwaCalosci}: ${d} · ${liczba(jedna)} = ${ile(calosc)}`, gruby: true, kolor: P.accent }];
    w2 = [{ t: "tekst", s: `szybciej: ${liczba(wartosc)} : `, kolor: P.muted }, U(P.muted), { t: "tekst", s: ` = ${liczba(calosc)}`, kolor: P.muted }];
  } else {
    w1 = [{ t: "tekst", s: "sprawdzenie: ", kolor: P.muted }, U(P.accent), { t: "tekst", s: ` · ${liczba(calosc)} = ${liczba(wartosc)} ✓`, gruby: true, kolor: P.accent }];
    w2 = [{ t: "tekst", s: `${liczba(calosc)} : ${d} = ${liczba(jedna)},  ${n} · ${liczba(jedna)} = ${liczba(wartosc)}`, kolor: P.muted }];
  }

  // pułapka: pasek długości n/d · wartosc w skali, w której znana część ma długość xZnanaKon − L
  const zle = (n / d) * wartosc;
  const zleW = ((xZnanaKon - L) * zle) / wartosc;
  const yPul = yBar + hBar + 58;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${n}/${d} całości to ${ile(wartosc)}. Całość: ${ile(calosc)}`} fontFamily={FONT}>
      {/* klamra nad znaną częścią */}
      <SvgPart id="znana" anchor={[(L + xZnanaKon) / 2, yBar - 62]}>
        <path d={klamra(L + 2, xZnanaKon - 2, yBar - 16, false)} fill="none" stroke={P.accent} strokeWidth={2.4} />
        <Wiersz cx={(L + xZnanaKon) / 2} y={yBar - 34} fs={fs} kolor={P.accent} czesci={[U(P.accent), { t: "tekst", s: ` = ${ile(wartosc)}`, gruby: true, kolor: P.accent }]} />
        {Array.from({ length: n }, (_, i) => (
          <rect key={i} x={xCz(i) + 1.5} y={yBar + 1.5} width={pw - 3} height={hBar - 3} rx={6} fill={P.accent} fillOpacity={0.24} />
        ))}
      </SvgPart>

      {/* cały pasek: d części całości (+ części ponad całość przy ułamku niewłaściwym) */}
      <SvgPart id="pasek" anchor={[L + 6, yBar + hBar + 30]}>
        {Array.from({ length: m }, (_, i) => (
          <rect
            key={i}
            x={xCz(i) + 1.5}
            y={yBar + 1.5}
            width={pw - 3}
            height={hBar - 3}
            rx={6}
            fill={i < n ? "none" : "rgba(242,241,248,0.04)"}
            stroke={i < d ? P.line : P.faint}
            strokeWidth={i < d ? 2 : 1.6}
            strokeDasharray={i < d ? undefined : "6 5"}
          />
        ))}
        {/* klamra całości pod paskiem */}
        <path d={klamra(L + 2, xCaloscKon - 2, yBar + hBar + 16, true)} fill="none" stroke={pokazCalosc ? P.accent : P.muted} strokeWidth={2.2} style={{ transition: anim ? "stroke .4s" : "none" }} />
        {!pulapka && (
          <text x={(L + xCaloscKon) / 2} y={yBar + hBar + 48} textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={pokazCalosc ? P.accent : P.text}>
            {pokazCalosc ? `${nazwaCalosci} = ${ile(calosc)}` : `${nazwaCalosci} = ?`}
          </text>
        )}
      </SvgPart>

      {/* jedna część: liczby i kropki w częściach */}
      <SvgPart id="jedna" anchor={[xCz(0) + pw / 2, yBar + hBar / 2]}>
        {Array.from({ length: m }, (_, i) => {
          const widac = i < n ? pokazJedna : pokazWszystkie;
          const cx = xCz(i) + pw / 2;
          const kolorL = i < n ? P.accent : P.text;
          return (
            <g key={i} style={fade(widac)} pointerEvents="none">
              <text x={cx} y={yBar + (kropki ? 22 : hBar / 2 + 7)} textAnchor="middle" fontSize={kropki ? fs - 2 : fs + 2} fontWeight={700} fill={kolorL}>
                {liczba(jedna)}
              </text>
              {kropki &&
                Array.from({ length: jedna }, (_, k) => {
                  const r = Math.floor(k / kol);
                  const c = k % kol;
                  const wRow = Math.min(kol, jedna - r * kol);
                  const x = cx + (c - (wRow - 1) / 2) * (rK * 2.6);
                  const y = yBar + 36 + r * (rK * 2.6);
                  return <circle key={k} cx={x} cy={y} r={rK} fill={i < n ? P.accent : P.x} opacity={0.9} />;
                })}
            </g>
          );
        })}
      </SvgPart>

      {/* pułapka: n/d liczone ze znanej liczby */}
      {pulapka && (
        <SvgPart id="pulapka" anchor={[L + zleW + 24, yPul + 12]}>
          <rect x={L} y={yPul} width={Math.max(4, zleW)} height={24} rx={5} fill={P.warn} fillOpacity={0.35} stroke={P.warn} strokeWidth={2} />
          <line x1={xZnanaKon} x2={xZnanaKon} y1={yBar + hBar} y2={yPul + 34} stroke={P.warn} strokeWidth={1.5} strokeDasharray="4 5" />
          <text x={L + zleW + 10} y={yPul + 18} fontSize={fs - 1} fontWeight={700} fill={P.warn}>
            {`„całość” = ${liczba(zle)}?`}
          </text>
        </SvgPart>
      )}

      {/* zapis */}
      {/* zapis: tekst poza elementem sceny, żeby nie przygasał, gdy krok skupia się na pasku */}
      <SvgPart id="zapis" anchor={[narrow ? 30 : W / 2 - 200, H - 62]}>
        <rect x={12} y={H - 80} width={W - 24} height={74} rx={10} fill="transparent" />
      </SvgPart>
      <Wiersz cx={W / 2} y={H - 54} fs={fs + 3} kolor={P.text} czesci={w1} />
      <Wiersz cx={W / 2} y={H - 20} fs={fs - 1} kolor={P.muted} czesci={w2} />
    </SvgStage>
  );
}
