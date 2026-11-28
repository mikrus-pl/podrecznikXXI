/**
 * Szacowanie przed liczeniem: czy starczy? (SVG)
 *
 * U góry kwoty z lekcji jako metki (np. 38 zł, 29 zł, 17 zł, 8 zł). Uczeń dodaje je po kolei („Dodaj kwotę”):
 * metka „przyciąga się” do okrągłej liczby (38 → 40), a na pasku oszacowania dokłada się odcinek tej długości –
 * suma oszacowana rośnie. Pod spodem pasek sumy dokładnej (zakryty, dopóki uczeń jej nie odkryje).
 * Pionowa linia granicy (100 zł w portfelu, 90 miejsc w sali, cel 1000 zł) pokazuje, czy się mieści.
 * Werdykt mówi, czy samo oszacowanie coś rozstrzyga:
 *   budżet (suma ma się zmieścić): w górę i ≤ granicy → na pewno tak; w dół i > granicy → na pewno nie;
 *   cel minimalny (suma ma dojść do granicy): w dół i ≥ granicy → na pewno tak; w górę i < granicy → na pewno nie;
 *   w pozostałych przypadkach (i przy zaokrąglaniu do najbliższej) – nie rozstrzyga; blisko granicy → policz dokładnie.
 *
 * Elementy (id → YAML `parts`): "kwoty" (metki), "szacunek" (pasek oszacowania), "dokladna" (pasek sumy dokładnej),
 *   "granica", "werdykt", "przyciski".
 * Stan (`params` / `state` / `controls`):
 *   zestaw ("nina" | "maja" | "zakupy50" | "kiermasz" | "kino"),
 *   kierunek ("gora" | "najblizej" | "dol"), dokladnie (bool – odkryta suma dokładna),
 *   ile (ile kwot już dodano; domyślnie wszystkie). „Dodaj kwotę” działa lokalnie i wraca do `ile` z kroku
 *   przy zmianie kroku albo zestawu; „Odkryj sumę” przestawia `dokladnie`.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Pill, useStepLocal } from "./zegar-skoki-wspolne";

const H = 440;

interface Zestaw {
  kwoty: number[];
  nazwy: string[];
  /** do czego zaokrąglamy: 10 albo 100 */
  rzad: number;
  granica: number;
  /** budżet: suma ma się zmieścić (≤ granicy); minimum: suma ma dojść do granicy (≥) */
  cel: "budzet" | "minimum";
  jedn: string;
  granicaNapis: string;
  tak: string;
  nie: string;
}

const Z: Record<string, Zestaw> = {
  nina: {
    kwoty: [38, 29, 17, 8],
    nazwy: ["proszek", "kawa", "ser", "chleb"],
    rzad: 10,
    granica: 100,
    cel: "budzet",
    jedn: "zł",
    granicaNapis: "w kieszeni 100 zł",
    tak: "pieniędzy wystarczy",
    nie: "pieniędzy zabraknie",
  },
  maja: {
    kwoty: [78, 56, 47],
    nazwy: ["klocki", "gra", "puzzle"],
    rzad: 10,
    granica: 200,
    cel: "budzet",
    jedn: "zł",
    granicaNapis: "budżet 200 zł",
    tak: "pieniędzy wystarczy",
    nie: "pieniędzy zabraknie",
  },
  zakupy50: {
    kwoty: [14, 16, 18],
    nazwy: ["rzecz 1", "rzecz 2", "rzecz 3"],
    rzad: 10,
    granica: 50,
    cel: "budzet",
    jedn: "zł",
    granicaNapis: "masz 50 zł",
    tak: "pieniędzy wystarczy",
    nie: "pieniędzy zabraknie",
  },
  kiermasz: {
    kwoty: [342, 418, 325],
    nazwy: ["kiermasz 1", "kiermasz 2", "kiermasz 3"],
    rzad: 100,
    granica: 1000,
    cel: "minimum",
    jedn: "zł",
    granicaNapis: "cel: 1000 zł",
    tak: "cel osiągnięty",
    nie: "celu nie osiągnięto",
  },
  kino: {
    kwoty: [28, 31, 29, 3],
    nazwy: ["klasa 1", "klasa 2", "klasa 3", "nauczyciele"],
    rzad: 10,
    granica: 90,
    cel: "budzet",
    jedn: "os.",
    granicaNapis: "90 miejsc",
    tak: "wszyscy usiądą",
    nie: "zabraknie miejsc",
  },
};

type Kierunek = "gora" | "najblizej" | "dol";
const KIER_NAZWA: Record<Kierunek, string> = { gora: "w górę", najblizej: "do najbliższej", dol: "w dół" };

function zaokr(v: number, rzad: number, k: Kierunek) {
  if (k === "gora") return Math.ceil(v / rzad) * rzad;
  if (k === "dol") return Math.floor(v / rzad) * rzad;
  return Math.floor(v / rzad + 0.5) * rzad;
}

export default function SzacowanieKwot() {
  const scene = useScene();
  const klucz = String(useSceneValue("zestaw", "nina"));
  const z = Z[klucz] ?? Z.nina!;
  const kRaw = String(useSceneValue("kierunek", "gora"));
  const kier: Kierunek = kRaw === "dol" || kRaw === "najblizej" ? kRaw : "gora";
  const dokladnie = !!useSceneValue("dokladnie", false);
  const n = z.kwoty.length;
  const ileIn = Math.max(0, Math.min(n, Math.round(Number(useSceneValue("ile", 99)) || 0)));
  const [ileLoc, setIle] = useStepLocal(ileIn, `${klucz}|${ileIn}`);
  const ile = Math.min(n, ileLoc);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 560;
  const anim = scene.motion > 0;

  const okr = z.kwoty.map((v) => zaokr(v, z.rzad, kier));
  const est = okr.slice(0, ile).reduce((s, v) => s + v, 0);
  const dok = z.kwoty.slice(0, ile).reduce((s, v) => s + v, 0);
  const wszystkie = ile === n;

  /* ── skala ── */
  const m = narrow ? 18 : 40;
  const maxUp = z.kwoty.reduce((s, v) => s + Math.ceil(v / z.rzad) * z.rzad, 0);
  const Smax = Math.ceil((Math.max(z.granica, maxUp) * 1.08) / z.rzad) * z.rzad;
  const x0 = m;
  const x1 = W - m;
  const X = (v: number) => x0 + ((x1 - x0) * v) / Smax;
  const pxPerRzad = (x1 - x0) / (Smax / z.rzad);
  const labelStep = [1, 2, 5, 10].map((k) => k * z.rzad).find((s) => (s / z.rzad) * pxPerRzad >= 46) ?? 10 * z.rzad;

  // końce odcinków (płynnie, gdy zmienia się kierunek albo dochodzi kwota)
  const estEnds: number[] = [];
  const dokEnds: number[] = [];
  {
    let a = 0;
    let b = 0;
    for (let i = 0; i < n; i++) {
      if (i < ile) {
        a += okr[i]!;
        b += z.kwoty[i]!;
      }
      estEnds.push(a);
      dokEnds.push(b);
    }
  }
  const estT = useTween(estEnds, 7, anim);
  const dokT = useTween(dokEnds, 7, anim);

  /* ── werdykt ── */
  let werdykt = "";
  let pod = "";
  let wCol: string = P.muted;
  const G = z.granica;
  const zn = (v: number) => `${v} ${z.jedn}`;
  if (!wszystkie) {
    werdykt = `dodaj wszystkie kwoty (${ile} z ${n})`;
    pod = "";
  } else if (dokladnie) {
    const ok = z.cel === "budzet" ? dok <= G : dok >= G;
    werdykt = `dokładnie ${zn(dok)}: ${ok ? z.tak : z.nie}`;
    wCol = ok ? P.accent : P.warn;
    pod = `oszacowanie ${KIER_NAZWA[kier]}: ${zn(est)}`;
  } else {
    const blisko = Math.abs(est - G) <= z.rzad;
    let pewne: boolean | null = null; // true = na pewno tak, false = na pewno nie, null = nie rozstrzyga
    if (z.cel === "budzet") {
      if (kier === "gora" && est <= G) pewne = true;
      if (kier === "dol" && est > G) pewne = false;
    } else {
      if (kier === "dol" && est >= G) pewne = true;
      if (kier === "gora" && est < G) pewne = false;
    }
    if (pewne !== null) {
      werdykt = `na pewno: ${pewne ? z.tak : z.nie}`;
      wCol = P.accent;
      const zaw = kier === "gora" ? "zawyżona" : "zaniżona";
      pod = `nawet ${zaw} suma: ${est} ${est <= G ? (est === G ? "=" : "<") : ">"} ${G}`;
    } else {
      werdykt = blisko ? "blisko granicy – policz dokładnie!" : "nie rozstrzyga – policz dokładnie";
      wCol = P.warn;
      pod =
        kier === "najblizej"
          ? `≈ ${est} – nie wiadomo, w którą stronę`
          : kier === "gora"
            ? `zawyżona suma: ${est} > ${G}`
            : `zaniżona suma: ${est} < ${G}`;
    }
  }

  /* ── metki ── */
  const gapT = narrow ? 6 : 12;
  const tagW = Math.min(130, (W - 2 * m - gapT * (n - 1)) / n);
  const tagsW = tagW * n + gapT * (n - 1);
  const tx0 = (W - tagsW) / 2;
  const tagY = 16;
  const tagH = 56;

  /* ── paski ── */
  const estY = 152;
  const dokY = 226;
  const barH = 30;
  const xs = Math.max(0, X(0));
  const gX = X(G);

  const estLabel = `${narrow ? "" : `${KIER_NAZWA[kier]}: `}${ile ? okr.slice(0, ile).join(" + ") : "0"} = ${zn(est)}${wszystkie ? "" : " …"}`;
  const dokLabel = dokladnie ? `dokładnie: ${ile ? z.kwoty.slice(0, ile).join(" + ") : "0"} = ${zn(dok)}${wszystkie ? "" : " …"}` : "dokładnie: ? (jeszcze nie liczymy)";
  const lfs = narrow ? 15 : 16;
  const wfs = narrow ? 15 : 16;

  /* ── przyciski ── */
  const buttons: { key: string; label: string; on: () => void; tone: "accent" | "muted" }[] = [];
  if (ile < n) buttons.push({ key: "dodaj", label: "Dodaj kwotę ▸", on: () => setIle(ile + 1), tone: "accent" });
  buttons.push({
    key: "odkryj",
    label: dokladnie ? "Ukryj sumę" : "Odkryj sumę",
    on: () => scene.setValue("dokladnie", !dokladnie),
    tone: ile < n ? "muted" : "accent",
  });
  if (ile > 0) buttons.push({ key: "reset", label: "↺", on: () => setIle(0), tone: "muted" });
  const bfs = 16;
  const bws = buttons.map((b) => Math.max(48, b.label.length * bfs * 0.56 + 26));
  const gapB = 10;
  const totalB = bws.reduce((p, q) => p + q, 0) + gapB * Math.max(0, buttons.length - 1);
  let bx = (W - totalB) / 2;
  const by = 394;

  const ticks: number[] = [];
  for (let v = 0; v <= Smax + 1e-9; v += z.rzad) ticks.push(v);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Szacowanie: ${estLabel}. ${werdykt}`}>
      <style>{`
        .sk-in { animation: sk-in .45s ease-out both; }
        @keyframes sk-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .sk-btn { cursor: pointer; }
        .sk-btn:hover rect { fill-opacity: .28; }
        @media (prefers-reduced-motion: reduce) { .sk-in { animation: none; } }
      `}</style>

      {/* metki z kwotami */}
      <SvgPart id="kwoty" anchor={[tx0 + tagsW - 6, tagY + tagH + 4]}>
        {z.kwoty.map((v, i) => {
          const x = tx0 + i * (tagW + gapT);
          const on = i < ile;
          const last = i === ile - 1;
          return (
            <g key={i} opacity={on ? 1 : 0.55}>
              <rect x={x} y={tagY} width={tagW} height={tagH} rx={10} fill={P.panel} stroke={last ? P.accent : on ? P.x : P.faint} strokeWidth={last ? 2 : 1.4} />
              <text x={x + tagW / 2} y={tagY + 20} textAnchor="middle" fontSize={14} fill={P.muted} fontFamily={FONT}>
                {z.nazwy[i]}
              </text>
              <text x={x + tagW / 2} y={tagY + 43} textAnchor="middle" fontSize={narrow ? 16 : 17} fontWeight={700} fill={P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {on ? (
                  <>
                    <tspan fill={P.y}>{v}</tspan>
                    <tspan fill={P.muted}>{" → "}</tspan>
                    <tspan key={`${kier}-${i}`} fill={P.x} className={anim ? "sk-in" : undefined}>
                      {okr[i]}
                    </tspan>
                  </>
                ) : (
                  <tspan fill={P.y}>{`${v} ${z.jedn}`}</tspan>
                )}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* podziałka (wspólna dla obu pasków) */}
      {ticks.map((v) => {
        const x = X(v);
        const lab = v % labelStep === 0 && Math.abs(x - gX) > 26;
        return (
          <g key={v}>
            <line x1={x} x2={x} y1={estY - 6} y2={dokY + barH + 6} stroke={P.grid} strokeWidth={1} />
            <line x1={x} x2={x} y1={dokY + barH + 6} y2={dokY + barH + 12} stroke={P.faint} strokeWidth={1.4} />
            {lab && (
              <text x={x} y={dokY + barH + 30} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={P.muted} fontFamily={FONT}>
                {v}
              </text>
            )}
          </g>
        );
      })}

      {/* pasek oszacowania */}
      <SvgPart id="szacunek" anchor={[Math.min(W - 24, X(estT[n - 1] ?? 0) + 20), estY + barH / 2]}>
        <text x={x0} y={estY - 12} fontSize={lfs} fontWeight={700} fill={P.x} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`≈ ${estLabel}`}
        </text>
        <rect x={xs} y={estY} width={x1 - x0} height={barH} rx={6} fill="rgba(242,241,248,0.04)" stroke={P.faint} strokeWidth={1} />
        {estT.map((e, i) => {
          const s = i === 0 ? 0 : estT[i - 1]!;
          const w = X(e) - X(s);
          if (w < 0.5) return null;
          return <rect key={i} x={X(s)} y={estY} width={w} height={barH} fill={P.x} fillOpacity={i % 2 ? 0.5 : 0.85} stroke="#0b0a1c" strokeWidth={1.5} />;
        })}
      </SvgPart>

      {/* pasek sumy dokładnej */}
      <SvgPart id="dokladna" anchor={[dokladnie ? Math.min(W - 24, X(dokT[n - 1] ?? 0) + 20) : x1 - 20, dokY + barH / 2]}>
        <text x={x0} y={dokY - 12} fontSize={lfs} fontWeight={dokladnie ? 700 : 500} fill={dokladnie ? P.y : P.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`= ${dokLabel}`}
        </text>
        <rect x={xs} y={dokY} width={x1 - x0} height={barH} rx={6} fill="rgba(242,241,248,0.04)" stroke={P.faint} strokeWidth={1} strokeDasharray={dokladnie ? undefined : "5 5"} />
        {dokladnie &&
          dokT.map((e, i) => {
            const s = i === 0 ? 0 : dokT[i - 1]!;
            const w = X(e) - X(s);
            if (w < 0.5) return null;
            return <rect key={i} x={X(s)} y={dokY} width={w} height={barH} fill={P.y} fillOpacity={i % 2 ? 0.5 : 0.85} stroke="#0b0a1c" strokeWidth={1.5} />;
          })}
      </SvgPart>

      {/* granica */}
      <SvgPart id="granica" anchor={[Math.min(W - 22, gX + 24), estY - 26]}>
        <line x1={gX} x2={gX} y1={estY - 4} y2={dokY + barH + 40} stroke={P.text} strokeWidth={2.5} strokeDasharray="6 4" />
        <line x1={gX} x2={gX} y1={estY - 4} y2={dokY + barH + 40} stroke="transparent" strokeWidth={18} />
        <Pill x={Math.min(W - 80, Math.max(80, gX))} y={dokY + barH + 52} text={z.granicaNapis} color={P.text} size={15} />
      </SvgPart>

      {/* werdykt */}
      <SvgPart id="werdykt" anchor={[Math.min(W - 22, W / 2 + (werdykt.length * wfs * 0.56 + wfs * 0.9) / 2 + 24), 348]}>
        <Pill x={W / 2} y={348} text={werdykt} color={wCol} size={wfs} />
        {pod && (
          <text x={W / 2} y={380} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
            {pod}
          </text>
        )}
      </SvgPart>

      <SvgPart id="przyciski" anchor={[Math.min(W - 22, bx + totalB + 24), by + 20]}>
        {buttons.map((bt, i) => {
          const w = bws[i]!;
          const x = bx;
          bx += w + gapB;
          const col = bt.tone === "accent" ? P.accent : P.muted;
          return (
            <g
              key={bt.key}
              className="sk-btn"
              role="button"
              aria-label={bt.label === "↺" ? "Od nowa" : bt.label}
              onClick={(e) => {
                e.stopPropagation();
                bt.on();
              }}
            >
              <rect x={x} y={by} width={w} height={42} rx={21} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={1.6} />
              <text x={x + w / 2} y={by + 27} textAnchor="middle" fontSize={bfs} fontWeight={600} fill={col} fontFamily={FONT}>
                {bt.label}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
