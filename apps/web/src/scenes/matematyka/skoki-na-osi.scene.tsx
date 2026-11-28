/**
 * Rachunek pamięciowy jako skoki po pustej osi liczbowej (SVG).
 *
 * Jeden rachunek naraz (np. 28 + 15, 83 − 27). Uczeń klika „Następny skok” – nad osią rysuje się łuk z wartością
 * skoku, na osi pojawia się miejsce lądowania, a pod osią rośnie zapis rachunku (jedno równanie na skok).
 * Oś jest „pusta”: bez podziałki, odległości tylko w przybliżeniu proporcjonalne (małe skoki są poszerzone, żeby
 * było je widać). Skoki w prawo (dodawanie) są niebieskie, w lewo (odejmowanie) – fioletowe, wynik – w akcencie.
 *
 * Sposoby (`sposob`):
 *   "dopelnianie" – najpierw do pełnej dziesiątki, potem reszta (28 + 2 + 13),
 *   "kawalki"     – po kawałku: najpierw dziesiątki, potem jedności (83 − 20 − 3 − 4),
 *   "kasjerka"    – odejmowanie jako dopełnianie w górę od odjemnika do odjemnej; wynik = suma skoków (klamra „razem”),
 *   "prawie"      – liczba prawie okrągła: skok o pełną dziesiątkę/setkę jest za daleki, mały skok poprawki
 *                   (rysowany POD osią, w przeciwną stronę) wraca na miejsce – stąd „oddaj 1”.
 * `porownaj: true` – dwa pasy osi jeden pod drugim: ten sam rachunek dwoma sposobami (sposob i drugi).
 *
 * Elementy (id → YAML `parts`): "wynik" (rachunek u góry), "os", "skok" (łuki skoków), "ladowanie" (liczby na osi),
 *   "poprawka" (skok poprawki, tylko sposób „prawie”), "razem" (klamra sumy skoków, tylko „kasjerka”),
 *   "zapis" (równania pod osią / zapis w pasie), "przyciski".
 * Stan (`params` / `state` / `controls`):
 *   rachunek ("28+15" | "47+36" | "83-27" | "50-33" | "100-64" | "64+19" | "72-29" | "345+99" | "520-198"),
 *   sposob ("dopelnianie" | "kawalki" | "kasjerka" | "prawie"; gdy rachunek nie ma tego sposobu – pierwszy dostępny),
 *   drugi (sposób w drugim pasie przy porównaniu; domyślnie pierwszy inny), porownaj (bool),
 *   skok (ile skoków widać; domyślnie wszystkie). Kliknięcia „Następny skok” są lokalne i wracają do `skok`
 *   z kroku przy zmianie kroku, rachunku albo sposobu.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { Pill, useStepLocal } from "./zegar-skoki-wspolne";

const H = 460;

type Sposob = "dopelnianie" | "kawalki" | "kasjerka" | "prawie";
interface Droga {
  start: number;
  skoki: number[];
}
interface Rachunek {
  a: number;
  b: number;
  op: "+" | "−";
  drogi: Partial<Record<Sposob, Droga>>;
}

const R: Record<string, Rachunek> = {
  "28+15": { a: 28, b: 15, op: "+", drogi: { dopelnianie: { start: 28, skoki: [2, 13] }, kawalki: { start: 28, skoki: [10, 5] } } },
  "47+36": { a: 47, b: 36, op: "+", drogi: { kawalki: { start: 47, skoki: [30, 6] }, dopelnianie: { start: 47, skoki: [3, 33] } } },
  "83-27": { a: 83, b: 27, op: "−", drogi: { kawalki: { start: 83, skoki: [-20, -3, -4] }, kasjerka: { start: 27, skoki: [3, 50, 3] } } },
  "50-33": { a: 50, b: 33, op: "−", drogi: { kasjerka: { start: 33, skoki: [7, 10] }, kawalki: { start: 50, skoki: [-30, -3] } } },
  "100-64": { a: 100, b: 64, op: "−", drogi: { kasjerka: { start: 64, skoki: [6, 30] }, kawalki: { start: 100, skoki: [-60, -4] } } },
  "64+19": { a: 64, b: 19, op: "+", drogi: { prawie: { start: 64, skoki: [20, -1] }, dopelnianie: { start: 64, skoki: [6, 13] }, kawalki: { start: 64, skoki: [10, 6, 3] } } },
  "72-29": { a: 72, b: 29, op: "−", drogi: { prawie: { start: 72, skoki: [-30, 1] }, kawalki: { start: 72, skoki: [-20, -2, -7] }, kasjerka: { start: 29, skoki: [1, 40, 2] } } },
  "345+99": { a: 345, b: 99, op: "+", drogi: { prawie: { start: 345, skoki: [100, -1] }, dopelnianie: { start: 345, skoki: [5, 50, 44] }, kawalki: { start: 345, skoki: [90, 5, 4] } } },
  "520-198": { a: 520, b: 198, op: "−", drogi: { prawie: { start: 520, skoki: [-200, 2] }, kasjerka: { start: 198, skoki: [2, 300, 20] }, kawalki: { start: 520, skoki: [-100, -90, -8] } } },
};

const NAZWA: Record<Sposob, string> = {
  dopelnianie: "dopełnianie do dziesiątki",
  kawalki: "po kawałku",
  kasjerka: "metoda kasjerki",
  prawie: "okrągła liczba i poprawka",
};

const KROTKO: Record<Sposob, string> = {
  dopelnianie: "dopełnianie",
  kawalki: "po kawałku",
  kasjerka: "kasjerka",
  prawie: "z poprawką",
};

const znak = (v: number) => (v >= 0 ? "+" : "−");
const sk = (v: number) => `${znak(v)} ${Math.abs(v)}`;
const kolorSkoku = (v: number) => (v >= 0 ? P.x : P.y);

/** Pusta oś: położenia liczb w przybliżeniu proporcjonalne, ale żaden odstęp nie jest węższy niż `minGap`. */
function mapa(vals: number[], x0: number, x1: number, minGap: number): (v: number) => number {
  const v = [...new Set(vals)].sort((p, q) => p - q);
  const d = v.slice(1).map((x, i) => x - v[i]!);
  const avail = x1 - x0;
  const fixed = d.map(() => false);
  let k = 0;
  for (let it = 0; it < 8; it++) {
    const nFixed = fixed.filter(Boolean).length;
    const rest = d.reduce((s, di, i) => (fixed[i] ? s : s + di), 0);
    k = rest > 0 ? (avail - nFixed * minGap) / rest : 0;
    let changed = false;
    d.forEach((di, i) => {
      if (!fixed[i] && di * k < minGap) {
        fixed[i] = true;
        changed = true;
      }
    });
    if (!changed) break;
  }
  const xs = [0];
  d.forEach((di, i) => xs.push(xs[i]! + (fixed[i] ? minGap : di * k)));
  const total = xs[xs.length - 1]!;
  const off = x0 + Math.max(0, (avail - total) / 2);
  return (val: number) => off + (xs[v.indexOf(val)] ?? 0);
}

/** Notatka przy równaniu skoku. */
function notatka(s: Sposob, r: Rachunek, i: number, c: number, v: number): string {
  const n = c + v;
  if (s === "prawie") {
    const nad = Math.abs(r.drogi.prawie!.skoki[1]!);
    if (i === 0) return r.op === "+" ? `dodano o ${nad} za dużo` : `odjęto o ${nad} za dużo`;
    return r.op === "+" ? `zabieramy ${nad}` : `oddajemy ${nad}`;
  }
  if (s === "kasjerka") return n === r.a ? `doszliśmy do ${r.a}` : n % 10 === 0 ? "do pełnej dziesiątki" : "";
  if (s === "kawalki") {
    if (Math.abs(v) % 100 === 0) return "setki";
    if (Math.abs(v) % 10 === 0) return "dziesiątki";
    return n % 10 === 0 ? "do pełnej dziesiątki" : "jedności";
  }
  // dopełnianie
  if (n % 100 === 0) return "do pełnej setki";
  if (n % 10 === 0) return "do pełnej dziesiątki";
  return "reszta";
}

interface Lane {
  sposob: Sposob;
  droga: Droga;
  axisY: number;
  hmax: number;
  compact: boolean;
}

export default function SkokiNaOsi() {
  const scene = useScene();
  const klucz = String(useSceneValue("rachunek", "28+15"));
  const r = R[klucz] ?? R["28+15"]!;
  const dostepne = Object.keys(r.drogi) as Sposob[];
  const chce = String(useSceneValue("sposob", dostepne[0]!)) as Sposob;
  const sposob: Sposob = r.drogi[chce] ? chce : dostepne[0]!;
  const chce2 = String(useSceneValue("drugi", "")) as Sposob;
  const drugi: Sposob = r.drogi[chce2] && chce2 !== sposob ? chce2 : (dostepne.find((s) => s !== sposob) ?? sposob);
  const porownaj = !!useSceneValue("porownaj", false) && drugi !== sposob;
  const skokIn = Math.max(0, Math.round(Number(useSceneValue("skok", 99)) || 0));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 560;
  const anim = scene.motion > 0;

  const wynik = r.op === "+" ? r.a + r.b : r.a - r.b;
  const lanes: Lane[] = porownaj
    ? [
        { sposob, droga: r.drogi[sposob]!, axisY: 178, hmax: 50, compact: true },
        { sposob: drugi, droga: r.drogi[drugi]!, axisY: 346, hmax: 50, compact: true },
      ]
    : [{ sposob, droga: r.drogi[sposob]!, axisY: 212, hmax: 70, compact: false }];
  const maxSkok = Math.max(...lanes.map((l) => l.droga.skoki.length));
  const [skokLoc, setSkok] = useStepLocal(Math.min(skokIn, maxSkok), `${klucz}|${sposob}|${drugi}|${porownaj}|${skokIn}`);
  const ile = Math.min(skokLoc, maxSkok);
  const gotowe = lanes.every((l) => ile >= l.droga.skoki.length);

  // wspólna mapa położeń dla wszystkich pasów (w porównaniu te same liczby stoją jedna nad drugą)
  const wszystkie: number[] = [];
  lanes.forEach((l) => {
    let c = l.droga.start;
    wszystkie.push(c);
    l.droga.skoki.forEach((v) => {
      c += v;
      wszystkie.push(c);
    });
  });
  const margin = narrow ? 34 : 60;
  const X = mapa(wszystkie, margin, W - margin, narrow ? 50 : 60);

  const fs = narrow ? 16 : 16;
  const pfs = narrow ? 16 : 15;

  /* ── jeden pas osi ── */
  const drawLane = (l: Lane, li: number) => {
    const { droga, axisY, hmax, compact } = l;
    const pts = [droga.start];
    droga.skoki.forEach((v) => pts.push(pts[pts.length - 1]! + v));
    const n = Math.min(ile, droga.skoki.length);
    const kierunek = Math.sign(droga.skoki[0]!);
    const koniec = pts[n]!;
    const done = n >= droga.skoki.length;
    const xs = pts.map(X);
    const xMin = Math.min(...xs) - 24;
    const xMax = Math.min(W - 6, Math.max(...xs) + 36);
    const prefix = `${li}`;

    const arcs = droga.skoki.slice(0, n).map((v, i) => {
      const x1 = xs[i]!;
      const x2 = xs[i + 1]!;
      const below = Math.sign(v) !== kierunek; // poprawka – pod osią
      const dx = Math.abs(x2 - x1);
      const h = below ? Math.min(compact ? 22 : 30, Math.max(18, dx * 0.4)) : Math.min(hmax, Math.max(26, dx * 0.42));
      const y0 = below ? axisY + 12 : axisY - 12;
      const cy = below ? y0 + 2 * h : y0 - 2 * h;
      const mx = (x1 + x2) / 2;
      const peak = below ? y0 + h : y0 - h;
      // grot: kierunek od punktu kontrolnego do końca
      const ang = Math.atan2(y0 - cy, x2 - mx);
      const a1 = ang + Math.PI - 0.45;
      const a2 = ang + Math.PI + 0.45;
      const hl = 10;
      const col = kolorSkoku(v);
      const labelY = below ? peak + 15 : peak - 15;
      const el = (
        <g key={`${prefix}-${l.sposob}-${klucz}-${i}`} className={anim ? "sn-in" : undefined}>
          <path
            d={`M${x1},${y0} Q${mx},${cy} ${x2},${y0}`}
            fill="none"
            stroke={col}
            strokeWidth={3}
            strokeLinecap="round"
            pathLength={1}
            className={anim ? "sn-draw" : undefined}
          />
          <path d={`M${x2},${y0} L${x2 + hl * Math.cos(a1)},${y0 + hl * Math.sin(a1)} M${x2},${y0} L${x2 + hl * Math.cos(a2)},${y0 + hl * Math.sin(a2)}`} stroke={col} strokeWidth={3} strokeLinecap="round" fill="none" />
          <Pill x={mx} y={labelY} text={sk(v)} color={col} size={pfs} />
        </g>
      );
      return { el, below, mx, peak, labelY, v };
    });

    const main = arcs.filter((a) => !a.below);
    const popr = arcs.filter((a) => a.below);
    const firstMain = main[main.length - 1];

    // „za daleko”: po skoku o okrągłą liczbę, zanim przyjdzie poprawka
    const zaDaleko = l.sposob === "prawie" && n === 1;
    const nad = Math.abs(droga.skoki[1] ?? 0);

    // zapis w pasie (porównanie) – jeden łańcuch
    let chain = "";
    if (l.sposob === "kasjerka") {
      const parts = droga.skoki.slice(0, n).map((v) => `${v}`);
      chain = n === 0 ? `od ${droga.start} do ${r.a}?` : `${parts.join(" + ")}${done ? ` = ${droga.skoki.reduce((s, v) => s + v, 0)}` : " …"}`;
    } else {
      chain = `${droga.start}${droga.skoki.slice(0, n).map((v) => ` ${sk(v)}`).join("")}${done ? ` = ${koniec}` : n > 0 ? ` = ${koniec} …` : ""}`;
    }

    return (
      <g key={`lane-${li}`}>
        {compact && (
          <SvgPart id={li === 0 ? "zapis" : "zapis-2"} anchor={[W - margin, axisY - hmax - 50]}>
            <text x={margin - 14} y={axisY - hmax - 44} fontSize={16} fill={P.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {`${KROTKO[l.sposob]}: `}
              <tspan fontWeight={700} fontSize={17} fill={done ? P.accent : P.text}>
                {chain}
              </tspan>
            </text>
          </SvgPart>
        )}

        {/* oś */}
        <SvgPart id={li === 0 ? "os" : "os-2"} anchor={[W - margin + 6, axisY + 26]}>
          <line x1={Math.max(6, Math.min(margin - 24, xMin))} x2={xMax} y1={axisY} y2={axisY} stroke={P.line} strokeWidth={2} />
          <path d={`M${xMax},${axisY} l-10,-6 M${xMax},${axisY} l-10,6`} stroke={P.line} strokeWidth={2} fill="none" strokeLinecap="round" />
          <line x1={margin - 18} x2={W - margin + 18} y1={axisY} y2={axisY} stroke="transparent" strokeWidth={20} />
        </SvgPart>

        {/* łuki skoków */}
        <SvgPart id={li === 0 ? "skok" : "skok-2"} anchor={firstMain ? [firstMain.mx + 26, firstMain.labelY - 14] : undefined}>
          {main.map((a) => a.el)}
        </SvgPart>
        {popr.length > 0 && (
          <SvgPart id={li === 0 ? "poprawka" : "poprawka-2"} anchor={[popr[0]!.mx + 30, popr[0]!.labelY + 4]}>
            {popr.map((a) => a.el)}
          </SvgPart>
        )}
        {zaDaleko && (
          <g className={anim ? "sn-in" : undefined}>
            <line x1={xs[1]!} x2={xs[2]!} y1={axisY + 22} y2={axisY + 22} stroke={P.warn} strokeWidth={2} strokeDasharray="4 4" />
            <line x1={xs[1]!} x2={xs[1]!} y1={axisY + 16} y2={axisY + 28} stroke={P.warn} strokeWidth={2} />
            <line x1={xs[2]!} x2={xs[2]!} y1={axisY + 16} y2={axisY + 28} stroke={P.warn} strokeWidth={2} />
            <text x={(xs[1]! + xs[2]!) / 2} y={axisY + 46} textAnchor="middle" fontSize={16} fontWeight={600} fill={P.warn} fontFamily={FONT}>
              {`o ${nad} za daleko`}
            </text>
          </g>
        )}

        {/* klamra „razem” – metoda kasjerki */}
        {l.sposob === "kasjerka" && done && !compact && (
          <SvgPart id="razem" anchor={[Math.max(xs[0]!, xs[n]!) + 4, axisY + 62]}>
            <g className={anim ? "sn-in" : undefined}>
              <path
                d={`M${xs[0]!},${axisY + 22} L${xs[0]!},${axisY + 36} L${xs[n]!},${axisY + 36} L${xs[n]!},${axisY + 22}`}
                fill="none"
                stroke={P.accent}
                strokeWidth={2}
              />
              <Pill x={(xs[0]! + xs[n]!) / 2} y={axisY + 36} text={`razem ${droga.skoki.reduce((s, v) => s + v, 0)}`} color={P.accent} size={pfs} />
            </g>
          </SvgPart>
        )}

        {/* liczby na osi */}
        <SvgPart id={li === 0 ? "ladowanie" : "ladowanie-2"} anchor={[xs[n]! + (n === 0 ? 0 : 0), axisY + (popr.length || zaDaleko ? -36 : 34)]}>
          {pts.slice(0, n + 1).map((p, i) => {
            const last = i === n;
            const isWynik = done && last && l.sposob !== "kasjerka";
            const isStart = i === 0;
            const col = isWynik ? P.accent : isStart ? P.text : P.muted;
            return (
              <g key={`${prefix}-${i}`} className={anim && i > 0 ? "sn-in" : undefined}>
                <Pill x={xs[i]!} y={axisY} text={`${p}`} color={col} size={pfs} />
              </g>
            );
          })}
          {l.sposob === "kasjerka" && (
            <>
              {/* cel – odjemna, do której dopełniamy */}
              {n < droga.skoki.length && (
                <g opacity={0.6}>
                  <Pill x={xs[droga.skoki.length]!} y={axisY} text={`${r.a}`} color={P.muted} size={pfs} bold={false} />
                </g>
              )}
            </>
          )}
        </SvgPart>
      </g>
    );
  };

  /* ── zapis pod osią (jeden pas) ── */
  const lines: { t: string; note: string; color: string }[] = [];
  if (!porownaj) {
    const d = r.drogi[sposob]!;
    let c = d.start;
    d.skoki.slice(0, ile).forEach((v, i) => {
      lines.push({ t: `${c} ${sk(v)} = ${c + v}`, note: notatka(sposob, r, i, c, v), color: kolorSkoku(v) });
      c += v;
    });
    if (sposob === "kasjerka" && ile >= d.skoki.length) {
      lines.push({ t: `skoki razem: ${d.skoki.join(" + ")} = ${wynik}`, note: "", color: P.accent });
    }
  }

  /* ── nagłówek ── */
  const head = `${r.a} ${r.op} ${r.b} = ${gotowe ? wynik : "?"}`;
  const sub = porownaj
    ? "ten sam rachunek – dwa sposoby"
    : sposob === "kasjerka"
      ? `kasjerka: ile dodać do ${r.b}, żeby mieć ${r.a}?`
      : sposob === "prawie"
        ? `${NAZWA[sposob]}: ${r.b} to prawie ${r.b + Math.abs(r.drogi.prawie!.skoki[1]!)}`
        : NAZWA[sposob];

  /* ── przyciski ── */
  const buttons: { key: string; label: string; on: () => void; tone: "accent" | "muted" }[] = [];
  if (!gotowe) buttons.push({ key: "dalej", label: "Następny skok ▸", on: () => setSkok(ile + 1), tone: "accent" });
  if (ile > 0) buttons.push({ key: "reset", label: "↺ od nowa", on: () => setSkok(0), tone: "muted" });
  const bfs = 16;
  const bws = buttons.map((b) => b.label.length * bfs * 0.56 + 30);
  const gapB = 12;
  const totalB = bws.reduce((p, q) => p + q, 0) + gapB * Math.max(0, buttons.length - 1);
  let bx = (W - totalB) / 2;
  const by = 408;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Skoki na osi liczbowej: ${head}`}>
      <style>{`
        .sn-draw { stroke-dasharray: 1; animation: sn-draw .65s cubic-bezier(.3,.7,.2,1) both; }
        .sn-in { animation: sn-in .45s ease-out both; }
        @keyframes sn-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        @keyframes sn-in { from { opacity: 0; } to { opacity: 1; } }
        .sn-btn { cursor: pointer; }
        .sn-btn:hover rect { fill-opacity: .28; }
        @media (prefers-reduced-motion: reduce) { .sn-draw, .sn-in { animation: none; } }
      `}</style>

      <SvgPart id="wynik" anchor={[W / 2 + (narrow ? 104 : 124), 30]}>
        <text x={W / 2} y={38} textAnchor="middle" fontSize={narrow ? 28 : 30} fontWeight={700} fill={gotowe ? P.accent : P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {head}
        </text>
        {!porownaj && (
          <text x={W / 2} y={64} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
            {sub}
          </text>
        )}
      </SvgPart>

      {lanes.map(drawLane)}

      {!porownaj && lines.length > 0 && (
        <SvgPart id="zapis" anchor={[W / 2 + (narrow ? 150 : 190), 296]}>
          {lines.map((ln, i) => (
            <text key={i} x={W / 2} y={308 + i * 24} textAnchor="middle" fontSize={fs + 1} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }} className={anim && i === lines.length - 1 ? "sn-in" : undefined}>
              <tspan fontWeight={700} fill={ln.color === P.accent ? P.accent : P.text}>
                {ln.t}
              </tspan>
              {ln.note && (
                <tspan fill={ln.color} fontSize={fs - 1}>
                  {`  · ${ln.note}`}
                </tspan>
              )}
            </text>
          ))}
        </SvgPart>
      )}
      {!porownaj && lines.length === 0 && (
        <text x={W / 2} y={308} textAnchor="middle" fontSize={16} fill={P.muted} fontFamily={FONT}>
          {`start w ${r.drogi[sposob]!.start} – kliknij „Następny skok”`}
        </text>
      )}

      {buttons.length > 0 && (
        <SvgPart id="przyciski" anchor={[Math.min(W - 22, bx + totalB + 24), by + 20]}>
          {buttons.map((bt, i) => {
            const w = bws[i]!;
            const x = bx;
            bx += w + gapB;
            const col = bt.tone === "accent" ? P.accent : P.muted;
            return (
              <g
                key={bt.key}
                className="sn-btn"
                role="button"
                aria-label={bt.label}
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
      )}
    </SvgStage>
  );
}
