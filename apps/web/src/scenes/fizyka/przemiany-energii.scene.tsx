/**
 * Łańcuch przemian energii w zjawiskach i urządzeniach z lekcji t-3-9 (SVG, fizyka kl. VIII SP).
 *
 * Rysunek w stylu wykresu Sankeya, czytany z góry na dół: każdy węzeł to jedna forma energii w jednym miejscu
 * („woda za tamą – potencjalna grawitacji – 100 J”), a pas między węzłami ma szerokość proporcjonalną do ilości
 * energii. Przy każdej przemianie część energii odchodzi w prawo pomarańczowym pasem i spływa do wspólnego pasa
 * rozproszonego ciepła. Przycisk w scenie puszcza energię wzdłuż łańcucha (pauza / dalej / od początku), pod
 * rysunkiem bilans: energia na początku = energia w ostatnim węźle + suma ciepła.
 *
 * Liczby: zawsze startujemy ze 100 J („z każdych 100 J”), dalej zaokrąglone, typowe sprawności (mięśnie ok. 25 %,
 * łuk ok. 80 %, elektrownia wodna ok. 90 %, ładowanie telefonu ok. 80 %, lampka LED ok. 40 %, ekran telefonu
 * wysyła jako światło ok. 10 % energii). Bilans każdego węzła zgadza się co do dżula:
 * energia wchodząca = energia wychodząca + ciepło. Dźwięk (pisk hamulców, głośnik) to ułamek dżula – rysowany
 * cienką kreską, bez liczby.
 *
 * Układy (`uklad`): "hustawka" | "luk" | "rower" | "elektrownia" | "hamowanie" | "smartfon" – sześć łańcuchów
 * z przewodnika lekcji. (Panelu fotowoltaicznego i suszarki celowo nie ma – to zadanie 2 w lekcji.)
 *
 * Elementy (id → YAML `parts`): "poczatek" (pierwszy węzeł), "przemiany" (pasy i węzły pośrednie),
 *   "koniec" (ostatni węzeł i dźwięk), "cieplo" (pomarańczowe pasy i pas rozproszonego ciepła), "bilans".
 *
 * Stan (`params` / `state` / `controls`):
 *   uklad ("elektrownia") – który łańcuch,
 *   etap  (wszystkie)     – ile przemian pokazać (0 = tylko pierwszy węzeł). Po wejściu w krok energia sama
 *                           dopływa do tego etapu (z bieżącego miejsca, a po zmianie układu – od początku);
 *                           przycisk w scenie prowadzi ją dalej, do końca łańcucha.
 * Przy ograniczeniu ruchu (`scene.motion === 0`) od razu stan docelowy.
 */
import { useEffect, useId, useState } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { PlayButton, Txt } from "./kolejka-energii-wspolne";
import { F, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";

type Forma = "kinetyczna" | "grawitacji" | "sprezystosci" | "chemiczna" | "elektryczna" | "cieplna" | "swiatlo" | "dzwiek";
type Uklad = "hustawka" | "luk" | "rower" | "elektrownia" | "hamowanie" | "smartfon";

/** nazwy form energii w węzłach (słowo „energia” pomijamy – mówi o nim podpis sceny) */
const FORMY: Record<Forma, string[]> = {
  kinetyczna: ["kinetyczna"],
  grawitacji: ["potencjalna", "grawitacji"],
  sprezystosci: ["potencjalna", "sprężystości"],
  chemiczna: ["chemiczna"],
  elektryczna: ["elektryczna"],
  cieplna: ["cieplna"],
  swiatlo: ["fal świetlnych"],
  dzwiek: ["fal dźwiękowych"],
};

interface Wezel {
  forma: Forma;
  /** gdzie jest energia (krótko – podpis musi zmieścić się na telefonie) */
  gdzie: string;
  /** energia [J] */
  E: number;
}

interface Przemiana {
  do: Wezel;
  /** ile dżuli rozprasza się przy tej przemianie jako ciepło */
  strata: number;
  /** skąd to ciepło (pokazywane, gdy jest miejsce) */
  powod: string;
  /** dodatkowa forma o pomijalnej energii (dźwięk) */
  dzwiek?: string;
}

interface Lancuch {
  start: Wezel;
  przemiany: Przemiana[];
}

const LANCUCHY: Record<Uklad, Lancuch> = {
  hustawka: {
    start: { forma: "grawitacji", gdzie: "w górze", E: 100 },
    przemiany: [
      { do: { forma: "kinetyczna", gdzie: "na dole", E: 98 }, strata: 2, powod: "tarcie w zawiasach, opór powietrza" },
      { do: { forma: "grawitacji", gdzie: "druga strona", E: 96 }, strata: 2, powod: "tarcie w zawiasach, opór powietrza" },
    ],
  },
  luk: {
    start: { forma: "chemiczna", gdzie: "mięśnie", E: 100 },
    przemiany: [
      { do: { forma: "sprezystosci", gdzie: "napięty łuk", E: 25 }, strata: 75, powod: "mięśnie się grzeją" },
      { do: { forma: "kinetyczna", gdzie: "strzała", E: 20 }, strata: 5, powod: "drgania łuku i cięciwy" },
    ],
  },
  rower: {
    start: { forma: "chemiczna", gdzie: "mięśnie", E: 100 },
    przemiany: [
      { do: { forma: "kinetyczna", gdzie: "koło i dynamo", E: 25 }, strata: 75, powod: "mięśnie się grzeją" },
      { do: { forma: "elektryczna", gdzie: "przewody", E: 15 }, strata: 10, powod: "dynamo się grzeje" },
      { do: { forma: "swiatlo", gdzie: "lampka", E: 6 }, strata: 9, powod: "lampka się grzeje" },
    ],
  },
  elektrownia: {
    start: { forma: "grawitacji", gdzie: "woda za tamą", E: 100 },
    przemiany: [
      { do: { forma: "kinetyczna", gdzie: "pędząca woda", E: 95 }, strata: 5, powod: "tarcie wody o rury" },
      { do: { forma: "elektryczna", gdzie: "generator", E: 90 }, strata: 5, powod: "turbina i generator się grzeją" },
    ],
  },
  hamowanie: {
    start: { forma: "kinetyczna", gdzie: "jadący rower", E: 100 },
    przemiany: [{ do: { forma: "cieplna", gdzie: "hamulce, opony", E: 100 }, strata: 0, powod: "", dzwiek: "pisk" }],
  },
  smartfon: {
    start: { forma: "elektryczna", gdzie: "gniazdko", E: 100 },
    przemiany: [
      { do: { forma: "chemiczna", gdzie: "akumulator", E: 80 }, strata: 20, powod: "ładowarka i akumulator się grzeją" },
      { do: { forma: "elektryczna", gdzie: "telefon", E: 76 }, strata: 4, powod: "akumulator się grzeje" },
      { do: { forma: "swiatlo", gdzie: "ekran", E: 8 }, strata: 68, powod: "procesor, ekran, obudowa", dzwiek: "głośnik" },
    ],
  },
};

const UKLADY = Object.keys(LANCUCHY) as Uklad[];
const asUklad = (v: unknown): Uklad => (UKLADY.includes(v as Uklad) ? (v as Uklad) : "elektrownia");

const H = 440;
/** sekundy na jedną przemianę */
const CZAS = 1.5;
/** grubość paska węzła */
const NL = 8;

const kolor = (f: Forma) => (f === "cieplna" ? F.hot : f === "dzwiek" ? F.metal : F.accent);
/** szacunkowa szerokość napisu krojem Inter */
const szer = (s: string, fs: number, bold = false) => s.length * fs * (bold ? 0.6 : 0.56);

/**
 * Postęp energii wzdłuż łańcucha (p = liczba przemian, które już zaszły; ułamek = przemiana w toku).
 * Zmiana układu – od zera do celu kroku; większy cel w tym samym układzie – od bieżącego miejsca; mniejszy – skok.
 * Przycisk: w trakcie – pauza, po pauzie – dalej (do końca łańcucha), na końcu – od początku.
 */
function usePostep(uklad: string, cel: number, n: number, motion: number) {
  const [st, setSt] = useState(() => ({ uklad, cel, p: cel, gra: false, doku: cel, id: 0 }));
  if (st.uklad !== uklad || st.cel !== cel) {
    const ten = st.uklad === uklad;
    const od = motion === 0 ? cel : !ten ? 0 : Math.min(st.p, cel);
    setSt({ uklad, cel, p: od, gra: od < cel, doku: cel, id: st.id + 1 });
  }
  useEffect(() => {
    if (!st.gra) return;
    if (motion === 0) {
      setSt((s) => ({ ...s, p: s.doku, gra: false }));
      return;
    }
    const p0 = st.p;
    const doku = st.doku;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(doku, p0 + Math.max(0, now - t0) / 1000 / CZAS);
      if (p >= doku) {
        setSt((s) => ({ ...s, p: doku, gra: false }));
        return;
      }
      setSt((s) => ({ ...s, p }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `p` i cel czytamy tylko przy starcie przebiegu albo wznowieniu (zmiana id / gra)
  }, [st.id, st.gra, motion]); // eslint-disable-line react-hooks/exhaustive-deps
  const nacisk = () =>
    setSt((s) => {
      if (s.gra) return { ...s, gra: false };
      if (s.p >= n - 1e-6) return { ...s, p: 0, gra: n > 0, doku: n, id: s.id + 1 };
      return { ...s, gra: true, doku: n, id: s.id + 1 };
    });
  return { p: clamp(st.uklad === uklad ? st.p : 0, 0, n), gra: st.gra, nacisk };
}

export default function PrzemianyEnergii() {
  const scene = useScene();
  const uklad = asUklad(useSceneValue<unknown>("uklad", "elektrownia"));
  const L = LANCUCHY[uklad];
  const N = L.przemiany.length;
  const etapRaw = Number(useSceneValue<unknown>("etap", N));
  const cel = clamp(Number.isFinite(etapRaw) ? Math.round(etapRaw) : N, 0, N);
  const run = usePostep(uklad, cel, N, scene.motion);
  const uid = "pe" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const p = run.p;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900);
  const waski = W < 560;
  const fs = waski ? 16.5 : 15.5;
  const fsm = waski ? 16 : 14.5;
  const lh = fs * 1.2;
  const k = waski ? 0.7 : 0.9; // jednostek rysunku na dżul
  const mX = 14;

  const wezly = [L.start, ...L.przemiany.map((q) => q.do)];
  const straty = L.przemiany.map((q) => q.strata);
  const S = straty.reduce((a, b) => a + b, 0);
  const sPrzed = straty.map((_, i) => straty.slice(0, i).reduce((a, b) => a + b, 0));
  const linie = (w: Wezel) => [
    { t: w.gdzie, f: fsm, c: F.muted, b: false },
    ...FORMY[w.forma].map((t) => ({ t, f: fs, c: F.text, b: true })),
    { t: `${w.E} J`, f: fs + 1, c: kolor(w.forma), b: true },
  ];

  /* ── układ: podpisy po lewej, pasy energii, kolumna ciepła po prawej ── */
  const kolPodpisow = Math.max(...wezly.flatMap((w) => linie(w).map((l) => szer(l.t, l.f, l.b))));
  const szerE = k * L.start.E;
  const szerC = k * S;
  const stale = kolPodpisow + 12 + szerE + szerC;
  const naPasy = clamp(W - 2 * mX - stale, 96, 360);
  const ox = mX + Math.max(0, (W - 2 * mX - stale - naPasy) / 2);
  const xb = ox + kolPodpisow + 12; // lewa krawędź pasów
  const colR = ox + stale + naPasy; // prawa krawędź kolumny ciepła
  const yTop = 52;
  const yDol = H - 110;
  const Dv = Math.min(180, (yDol - yTop) / Math.max(1, N));
  const yOff = (yDol - yTop - N * Dv) / 2; // krótki łańcuch – na środku wysokości
  const yW = (i: number) => yTop + yOff + i * Dv;
  const yEnd = H - 76; // koniec kolumny ciepła

  const f = (i: number) => clamp(p - i, 0, 1); // postęp przemiany nr i
  const widac = (i: number) => (i === 0 ? 1 : smooth((f(i - 1) - 0.72) / 0.28)); // węzeł nr i

  /* ── pasy ciepła ── */
  const galezie = L.przemiany.map((q, i) => {
    if (q.strata <= 0) return null;
    const wb = Math.max(1.6, k * q.strata);
    const xc0 = xb + k * q.do.E + wb / 2 + (q.dzwiek ? 2.6 : 0);
    const yb = yW(i) + NL;
    const xs = colR - k * sPrzed[i]! - wb / 2;
    const r = wb / 2 + 3;
    const yc = yb + r;
    const r2 = Math.max(0.5, Math.min(r, (yEnd - yc) / 2, (xs - xc0 - r) / 2));
    const d = `M${xc0},${yb} A${r},${r} 0 0 0 ${xc0 + r},${yc} L${xs - r2},${yc} A${r2},${r2} 0 0 1 ${xs},${yc + r2} L${xs},${yEnd}`;
    // podpis: tuż na prawo od węzła, nad pasem; powód – gdy zmieści się przed pasami spływającymi wcześniej
    const lx = xb + k * wezly[i]!.E + 10;
    const granica = colR - k * sPrzed[i]! - 6;
    const ile = `+${q.strata} J`;
    const powodX = lx + szer(ile, fs, true) + 8;
    const powod = szer(q.powod, fsm) <= granica - powodX ? q.powod : "";
    return { i, d, wb, lx, ly: yW(i) + 5, ile, powod, powodX };
  });

  /* ── bilans po k zakończonych przemianach ── */
  const kk = Math.floor(p + 1e-6);
  const front = wezly[kk]!;
  const cieploDotad = straty.slice(0, kk).reduce((a, b) => a + b, 0);
  const koniecCieplo = kk === N && front.forma === "cieplna";
  const dzwiekKonca = L.przemiany[N - 1]?.dzwiek;
  const stan = run.gra ? "pauza" : p >= N - 1e-6 ? "powrot" : "start";
  const etykieta = run.gra ? "Zatrzymaj" : p >= N - 1e-6 ? "Od początku" : p <= 1e-6 ? "Puść energię" : "Dalej";
  const bx = mX + 62;
  const by = H - 28;
  const dzwiekWBilansie = kk === N && !!dzwiekKonca && !waski;
  const bilansTekst =
    kk === 0
      ? `na początku: ${front.E} J`
      : `${waski ? "" : "bilans: "}${L.start.E} J = ${front.E} J` +
        (koniecCieplo ? " ciepła" : ` + ${cieploDotad} J ciepła`) +
        (dzwiekWBilansie ? " + ułamek dżula dźwięku" : "");
  const bilansW = szer(bilansTekst, fs + 0.5, true);
  // znacznik za napisem, a gdy się nie zmieści – nad jego początkiem
  const bilansAnchor: [number, number] = bx + bilansW + 26 <= W - 24 ? [bx + bilansW + 26, H - 34] : [bx + 22, H - 62];

  const podpis = (w: Wezel, i: number) => {
    const ls = linie(w);
    const bh = (ls.length - 1) * lh + fs;
    const y1 = yW(i) + NL / 2 - bh / 2 + fs * 0.8;
    return ls.map((l, j) => (
      <Txt key={j} x={xb - 12} y={y1 + j * lh} fs={l.f} c={l.c} w={l.b ? 700 : 500} a="end">
        {l.t}
      </Txt>
    ));
  };
  const pasek = (w: Wezel, i: number) => <rect x={xb} y={yW(i)} width={Math.max(2, k * w.E)} height={NL} rx={2} fill={kolor(w.forma)} />;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Łańcuch przemian energii: pasy o szerokości proporcjonalnej do energii i rozpraszane ciepło">
      {/* pasy rozproszonego ciepła */}
      {S > 0 && (
        <SvgPart id="cieplo" anchor={[Math.min(W - 26, colR - szerC / 2), Math.min(yEnd - 26, (yW(0) + yEnd) / 2 + 40)]}>
          {galezie.map((g) => {
            if (!g) return null;
            const fi = f(g.i);
            if (fi <= 0) return null;
            const a = smooth((fi - 0.25) / 0.35);
            return (
              <g key={g.i}>
                <path d={g.d} fill="none" stroke="transparent" strokeWidth={Math.max(16, g.wb)} />
                <path d={g.d} pathLength={1} fill="none" stroke={F.hot} strokeOpacity={0.82} strokeWidth={g.wb} strokeDasharray={`${fi} 2`} />
                <g opacity={a}>
                  <Txt x={g.lx} y={g.ly} fs={fs} c={F.hot} w={700}>
                    {g.ile}
                  </Txt>
                  {g.powod && (
                    <Txt x={g.powodX} y={g.ly} fs={fsm} c={F.muted} w={500}>
                      {g.powod}
                    </Txt>
                  )}
                </g>
              </g>
            );
          })}
          <g opacity={smooth((p - (straty.findIndex((s) => s > 0) + 0.55)) / 0.3)}>
            <Txt x={colR} y={yEnd + fs + 4} fs={fsm} c={F.hot} w={600} a="end">
              {waski ? "rozproszone ciepło" : "ciepło rozproszone w otoczeniu"}
            </Txt>
          </g>
        </SvgPart>
      )}

      {/* pasy energii między węzłami i węzły pośrednie */}
      <SvgPart id="przemiany" anchor={[xb + Math.max(k * wezly[1]!.E, 30) / 2 + 4, (yW(0) + NL + yW(1)) / 2]}>
        {L.przemiany.map((q, i) => {
          const fi = f(i);
          const y1 = yW(i) + NL;
          const hgt = (yW(i + 1) - y1) * clamp(fi / 0.85, 0, 1);
          const c0 = kolor(wezly[i]!.forma);
          const c1 = kolor(q.do.forma);
          const bw = Math.max(1.6, k * q.do.E);
          const yMid = (y1 + yW(i + 1)) / 2;
          return (
            <g key={i}>
              {c0 !== c1 && (
                // pas zmienia barwę razem z formą energii (np. ruch → ciepło przy hamowaniu)
                <linearGradient id={`${uid}-g${i}`} gradientUnits="userSpaceOnUse" x1={0} y1={y1} x2={0} y2={yW(i + 1)}>
                  <stop offset="0.15" stopColor={c0} />
                  <stop offset="0.85" stopColor={c1} />
                </linearGradient>
              )}
              <rect x={xb} y={y1} width={Math.max(18, k * q.do.E)} height={yW(i + 1) - y1} fill="transparent" />
              {hgt > 0 && <rect x={xb} y={y1} width={bw} height={hgt} fill={c0 !== c1 ? `url(#${uid}-g${i})` : c1} fillOpacity={0.5} />}
              {/* strzałka kierunku przepływu */}
              {bw >= 22 && fi >= 0.85 && (
                <path d={`M${xb + bw / 2 - 7},${yMid - 4} l7,7 l7,-7`} fill="none" stroke={F.ink} strokeOpacity={0.55} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
              )}
            </g>
          );
        })}
        {wezly.slice(1, N).map((w, j) => (
          <g key={j} opacity={widac(j + 1)}>
            {pasek(w, j + 1)}
            {podpis(w, j + 1)}
          </g>
        ))}
      </SvgPart>

      <SvgPart id="poczatek" anchor={[xb + szerE / 2, yW(0) - 20]}>
        <rect x={ox} y={yW(0) - 40} width={xb - ox + szerE} height={80} fill="transparent" />
        {pasek(wezly[0]!, 0)}
        {podpis(wezly[0]!, 0)}
      </SvgPart>

      <SvgPart id="koniec" anchor={[xb + Math.max(k * wezly[N]!.E, 30) / 2, yW(N) + 34]}>
        <g opacity={widac(N)}>
          <rect x={ox} y={yW(N) - 40} width={xb - ox + Math.max(k * wezly[N]!.E, 20)} height={80} fill="transparent" />
          {pasek(wezly[N]!, N)}
          {podpis(wezly[N]!, N)}
        </g>
        {dzwiekKonca && (
          <g>
            {(() => {
              const x = xb + k * wezly[N]!.E + 1.2;
              const y1 = yW(N - 1) + NL;
              const y2 = yW(N) + NL / 2;
              const d = `M${x},${y1} L${x},${y2 - 8} A8,8 0 0 0 ${x + 8},${y2} L${x + 20},${y2}`;
              return <path d={d} pathLength={1} fill="none" stroke={F.metal} strokeWidth={1.8} strokeDasharray={`${f(N - 1)} 2`} />;
            })()}
            <g opacity={widac(N)}>
              <Txt x={xb + k * wezly[N]!.E + 26} y={yW(N) + NL / 2 - (waski ? 3 : -5)} fs={fsm} c={F.metal} w={600}>
                {waski ? "dźwięk:" : `dźwięk (${dzwiekKonca}): ułamek dżula`}
              </Txt>
              {waski && (
                <Txt x={xb + k * wezly[N]!.E + 26} y={yW(N) + NL / 2 - 3 + lh} fs={fsm} c={F.metal} w={500}>
                  ułamek dżula
                </Txt>
              )}
            </g>
          </g>
        )}
      </SvgPart>

      {/* przycisk i bilans */}
      <PlayButton cx={mX + 25} cy={H - 34} stan={stan} label={etykieta} onPress={run.nacisk} />
      <SvgPart id="bilans" anchor={bilansAnchor}>
        <rect x={bx - 4} y={H - 58} width={Math.min(W - bx - mX, bilansW + 8)} height={44} fill="transparent" />
        <text x={bx} y={by} fontSize={fs + 0.5} fontFamily={FONT} fontWeight={600} fill={F.muted} style={{ fontVariantNumeric: "tabular-nums", pointerEvents: "none" }}>
          {kk === 0 ? (
            <>
              {"na początku: "}
              <tspan fill={kolor(front.forma)} fontWeight={700}>
                {front.E} J
              </tspan>
            </>
          ) : (
            <>
              {!waski && "bilans: "}
              <tspan fill={F.text} fontWeight={700}>
                {L.start.E} J
              </tspan>
              {" = "}
              <tspan fill={kolor(front.forma)} fontWeight={700}>
                {front.E} J{koniecCieplo ? " ciepła" : ""}
              </tspan>
              {!koniecCieplo && (
                <>
                  {" + "}
                  <tspan fill={F.hot} fontWeight={700}>
                    {cieploDotad} J ciepła
                  </tspan>
                </>
              )}
              {dzwiekWBilansie && " + ułamek dżula dźwięku"}
            </>
          )}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
