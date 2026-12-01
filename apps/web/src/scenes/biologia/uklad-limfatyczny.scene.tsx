// zespół: b78
/**
 * Układ limfatyczny i węzeł chłonny (2D, SVG) – biologia kl. VII, lekcja „Układ limfatyczny i odporność”.
 * Dwa widoki (`widok`):
 *
 *  "cialo" – sylwetka od przodu (ta sama co w scenach o odporności) z naczyniami limfatycznymi (miętowe linie
 *            ze strzałkami: limfa płynie w jedną stronę – z tkanek do dużych żył przy sercu), skupiskami węzłów
 *            chłonnych (szyjne, pachowe, pachwinowe, kilka w jamie brzusznej) i narządami limfatycznymi
 *            (migdałki, grasica, śledziona – fiolet). Osoba stoi twarzą do nas, więc jej lewa strona jest po prawej
 *            stronie rysunku: tam leży śledziona i tam główny przewód limfatyczny uchodzi do żyły (niebieskiej).
 *            Podpisy stoją w kolumnie po prawej; klik w podpis albo w element wybiera element.
 *  "wezel" – węzeł chłonny w przekroju (schemat): naczynia doprowadzające (z lewej, z zastawkami) wnoszą limfę
 *            z tkanek, naczynie odprowadzające (z prawej, z wnęki węzła) wynosi ją dalej. W grudkach przy brzegu
 *            siedzą limfocyty, w środku – komórki żerne. Etapy (`etap` 0…3) przy zakażeniu:
 *            0 limfa przynosi bakterie, 1 komórki żerne pochłaniają bakterie, 2 limfocyty rozpoznają bakterie,
 *            mnożą się i wytwarzają przeciwciała – węzeł się powiększa, 3 oczyszczona limfa z przeciwciałami
 *            płynie dalej.
 *
 * Kolory jak w scenach o odporności (`bariery-ochronne-wspolne`): bakterie – róż, komórki układu odpornościowego –
 * niebieski, przeciwciała – limonka (litera Y); limfa – mięta (jak w `transport-we-krwi`), żyły – niebieskofioletowe,
 * narządy limfatyczne – fiolet. Proporcje, liczba węzłów i komórek są umowne.
 *
 * Elementy (id → YAML `parts`):
 *   cialo: "migdalki", "wezly-szyjne", "ujscie", "grasica", "wezly-pachowe", "sledziona", "naczynia-limfatyczne",
 *          "wezly-pachwinowe";
 *   wezel: "naczynia-doprowadzajace", "limfocyty", "komorki-zerne", "naczynie-odprowadzajace".
 * Wybranie elementu z drugiego widoku samo przełącza widok.
 * Stan (`state` / `controls` / `params`):
 *   widok     ("cialo") – "cialo" | "wezel",
 *   etap          (0)   – etap zakażenia w widoku „wezel”, 0…3,
 *   przeplyw  (false)   – kropki limfy płyną naczyniami (wyłączony = nieruchomy rysunek; przy ograniczeniu ruchu stoi),
 *   uklad     ("auto")  – "waski" | "szeroki" wymusza szerokość rysunku.
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Antibody, C_AB, C_CELL, C_GERM, F, Germ, H, HALO, Sylwetka, bodyAxis, useSceneWidth, useSyncOnSelect, useVisible } from "./bariery-ochronne-wspolne";
import { B, FONT, clamp } from "./svg-wspolne";

const C_LYMPH = B.mint;
const C_ORGAN = B.violet;
const C_VEIN = "#7d93e0";

const CIALO_PARTS = new Set(["migdalki", "wezly-szyjne", "ujscie", "grasica", "wezly-pachowe", "sledziona", "naczynia-limfatyczne", "wezly-pachwinowe"]);
const WEZEL_PARTS = new Set(["naczynia-doprowadzajace", "limfocyty", "komorki-zerne", "naczynie-odprowadzajace"]);

type P = [number, number];

/** Punkt na łamanej w odległości `d` od początku (d obcięte do długości). */
function along(pts: P[], d: number): P {
  let rest = Math.max(0, d);
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i]!;
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (rest <= len) {
      const k = len ? rest / len : 0;
      return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
    }
    rest -= len;
  }
  return pts[pts.length - 1]!;
}

function lengthOf(pts: P[]) {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]);
  return s;
}

const poly = (pts: P[], dx = 0) => pts.map(([x, y]) => `${(x + dx).toFixed(1)},${y.toFixed(1)}`).join(" ");

/** Zegar przepływu: płynie tylko przy włączonym przepływie, gdy scena jest na ekranie i ruch nie jest ograniczony. */
function useFlowClock(on: boolean) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!on) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      setT((x) => x + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on]);
  return t;
}

/** Kropki limfy (i ewentualnie ładunek) płynące łamaną od początku do końca. */
function FlowDots({ pts, t, dx = 0, gap = 34, speed = 46, render }: { pts: P[]; t: number; dx?: number; gap?: number; speed?: number; render?: (x: number, y: number, i: number) => ReactNode }) {
  const L = lengthOf(pts);
  const n = Math.max(1, Math.floor(L / gap));
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const d = (((i * gap + t * speed) % L) + L) % L;
    const [x, y] = along(pts, d);
    out.push(render ? <g key={i}>{render(x + dx, y, i)}</g> : <circle key={i} cx={x + dx} cy={y} r={3.6} fill={C_LYMPH} />);
  }
  return <g pointerEvents="none">{out}</g>;
}

/** Strzałka kierunku przepływu w połowie odcinka łamanej. */
function Chevrons({ pts, dx = 0, every = 70 }: { pts: P[]; dx?: number; every?: number }) {
  const L = lengthOf(pts);
  const out: ReactNode[] = [];
  for (let d = every / 2; d < L - 10; d += every) {
    const [x0, y0] = along(pts, d - 4);
    const [x1, y1] = along(pts, d + 4);
    const a = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    const [x, y] = along(pts, d);
    out.push(<path key={d} d="M-5 -5 L2 0 L-5 5" transform={`translate(${(x + dx).toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})`} fill="none" stroke={C_LYMPH} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />);
  }
  return <g pointerEvents="none">{out}</g>;
}

/* ───────────────────────── widok „cialo” ───────────────────────── */

// łamane naczyń limfatycznych względem osi ciała – zawsze od tkanek do ujścia w żyle
const TRUNK: P[] = [[0, 452], [6, 420], [8, 330], [10, 245], [17, 190], [30, 163]];
const VESSELS: P[][] = [
  [[-96, 532], [-95, 410], [-90, 300], [-84, 224], [-62, 184], [-30, 163]], // ręka (prawa osoby – lewa strona rysunku)
  [[96, 532], [95, 410], [90, 300], [84, 224], [62, 184], [30, 163]], // ręka (lewa osoby)
  [[-50, 538], [-42, 516], [-22, 474], [0, 452], ...TRUNK.slice(1)], // noga prawa → przewód piersiowy
  [[50, 538], [42, 516], [22, 474], [0, 452], ...TRUNK.slice(1)], // noga lewa → przewód piersiowy
  [[-56, 372], [-26, 384], [-8, 392], [6, 400], ...TRUNK.slice(2)], // jelito → przewód piersiowy
  [[-38, 64], [-36, 104], [-26, 128], [-28, 148], [-30, 163]], // głowa – prawa strona osoby
  [[38, 64], [36, 104], [26, 128], [28, 148], [30, 163]], // głowa – lewa strona osoby
];

const NODES = {
  szyjne: [[-24, 128], [-28, 146], [24, 128], [28, 146]] as P[],
  pachowe: [[-82, 206], [-88, 224], [-74, 228], [82, 206], [88, 224], [74, 228]] as P[],
  pachwinowe: [[-42, 506], [-52, 522], [-32, 524], [42, 506], [52, 522], [32, 524]] as P[],
  brzuszne: [[-24, 386], [-6, 394], [8, 372]] as P[],
};

function Wezly({ cx, pts, r = 6.5 }: { cx: number; pts: P[]; r?: number }) {
  return (
    <g>
      {pts.map(([x, y], i) => (
        <ellipse key={i} cx={cx + x} cy={y} rx={r} ry={r * 0.78} fill="#1f3a34" stroke={C_LYMPH} strokeWidth={2.2} />
      ))}
    </g>
  );
}

interface Row {
  id: string;
  name: string;
  sub: string;
  y: number;
  to: P;
}

function Cialo({ W, t, flow }: { W: number; t: number; flow: boolean }) {
  const cx = bodyAxis(W);
  const listX = cx + 138;
  const rows: Row[] = [
    { id: "migdalki", name: "migdałki", sub: "przy wejściu do gardła", y: 52, to: [14, 112] },
    { id: "wezly-szyjne", name: "węzły szyjne", sub: "limfa z głowy i szyi", y: 110, to: [30, 140] },
    { id: "ujscie", name: "powrót do krwi", sub: "duże żyły przy sercu", y: 168, to: [32, 164] },
    { id: "grasica", name: "grasica", sub: "dojrzewają tu limfocyty", y: 226, to: [12, 188] },
    { id: "wezly-pachowe", name: "węzły pachowe", sub: "limfa z ręki", y: 284, to: [92, 222] },
    { id: "sledziona", name: "śledziona", sub: "oczyszcza krew", y: 342, to: [70, 304] },
    { id: "naczynia-limfatyczne", name: "naczynia limfatyczne", sub: "zbierają limfę z tkanek", y: 400, to: [92, 400] },
    { id: "wezly-pachwinowe", name: "węzły pachwinowe", sub: "limfa z nogi", y: 458, to: [54, 514] },
  ];
  const row = (id: string, color: string) => {
    const r = rows.find((q) => q.id === id)!;
    return (
      <g>
        <path d={`M${listX - 6} ${r.y - 8} L${cx + r.to[0]} ${r.to[1]}`} stroke={color} strokeWidth={1.4} opacity={0.5} fill="none" />
        <rect x={listX} y={r.y - 17} width={18} height={16} rx={4} fill={color} fillOpacity={0.85} />
        <text x={listX + 26} y={r.y} fontSize={F} fontWeight={700} fill={B.text} fontFamily={FONT}>
          {r.name}
        </text>
        <text x={listX + 26} y={r.y + 26} fontSize={F - 1} fill={B.muted} fontFamily={FONT}>
          {r.sub}
        </text>
      </g>
    );
  };
  const anchor = (id: string): P => {
    const r = rows.find((q) => q.id === id)!;
    return [listX + 9, r.y - 9];
  };

  return (
    <>
      <Sylwetka cx={cx} outline="rgba(255,255,255,0.3)" face />

      {/* żyły, do których wraca limfa (kontekst) */}
      <g transform={`translate(${cx} 0)`} fill="none" stroke={C_VEIN} strokeWidth={5} strokeLinecap="round" opacity={0.75} pointerEvents="none">
        <path d="M-92 182 Q-58 160 -30 163 L-4 200 M92 182 Q58 160 30 163 L4 200 M-22 122 L-30 163 M22 122 L30 163 M0 198 L0 232" />
      </g>

      <SvgPart id="naczynia-limfatyczne" anchor={anchor("naczynia-limfatyczne")}>
        <g>
          {VESSELS.map((v, i) => (
            <polyline key={i} points={poly(v, cx)} fill="none" stroke={C_LYMPH} strokeWidth={2.6} strokeOpacity={0.8} strokeLinejoin="round" strokeLinecap="round" />
          ))}
          {/* szeroka, przezroczysta obwódka – łatwiej trafić palcem */}
          {VESSELS.map((v, i) => (
            <polyline key={`h${i}`} points={poly(v, cx)} fill="none" stroke="#fff" strokeOpacity={0} strokeWidth={16} />
          ))}
          {/* strzałki kierunku: na wspólnym pniu (przewód piersiowy) tylko raz */}
          {!flow && VESSELS.map((v, i) => <Chevrons key={`c${i}`} pts={i === 2 || i === 3 ? v.slice(0, 4) : i === 4 ? v.slice(0, 4) : v} dx={cx} />)}
          {!flow && <Chevrons pts={TRUNK} dx={cx} />}
          <Wezly cx={cx} pts={NODES.brzuszne} r={5.5} />
          {row("naczynia-limfatyczne", C_LYMPH)}
        </g>
      </SvgPart>
      {flow && VESSELS.map((v, i) => <FlowDots key={`f${i}`} pts={v} dx={cx} t={t + i * 0.37} />)}

      <SvgPart id="ujscie" anchor={anchor("ujscie")}>
        <circle cx={cx + 30} cy={163} r={8} fill="none" stroke={C_VEIN} strokeWidth={3} />
        <circle cx={cx - 30} cy={163} r={6} fill="none" stroke={C_VEIN} strokeWidth={2.5} />
        {row("ujscie", C_VEIN)}
      </SvgPart>

      <SvgPart id="migdalki" anchor={anchor("migdalki")}>
        <g fill={C_ORGAN}>
          <ellipse cx={cx - 13} cy={112} rx={5} ry={7.5} />
          <ellipse cx={cx + 13} cy={112} rx={5} ry={7.5} />
        </g>
        {row("migdalki", C_ORGAN)}
      </SvgPart>

      <SvgPart id="grasica" anchor={anchor("grasica")}>
        <g fill={C_ORGAN} fillOpacity={0.85}>
          <ellipse cx={cx - 8} cy={190} rx={8.5} ry={17} transform={`rotate(8 ${cx - 8} 190)`} />
          <ellipse cx={cx + 8} cy={190} rx={8.5} ry={17} transform={`rotate(-8 ${cx + 8} 190)`} />
        </g>
        {row("grasica", C_ORGAN)}
      </SvgPart>

      <SvgPart id="sledziona" anchor={anchor("sledziona")}>
        <ellipse cx={cx + 62} cy={304} rx={13} ry={25} transform={`rotate(22 ${cx + 62} 304)`} fill={C_ORGAN} fillOpacity={0.85} />
        {row("sledziona", C_ORGAN)}
      </SvgPart>

      <SvgPart id="wezly-szyjne" anchor={anchor("wezly-szyjne")}>
        <Wezly cx={cx} pts={NODES.szyjne} />
        {row("wezly-szyjne", C_LYMPH)}
      </SvgPart>
      <SvgPart id="wezly-pachowe" anchor={anchor("wezly-pachowe")}>
        <Wezly cx={cx} pts={NODES.pachowe} />
        {row("wezly-pachowe", C_LYMPH)}
      </SvgPart>
      <SvgPart id="wezly-pachwinowe" anchor={anchor("wezly-pachwinowe")}>
        <Wezly cx={cx} pts={NODES.pachwinowe} />
        {row("wezly-pachwinowe", C_LYMPH)}
      </SvgPart>

      <text x={14} y={580} fontSize={F - 1} fill={B.dim} fontFamily={FONT} pointerEvents="none">
        osoba na rysunku stoi twarzą do Ciebie
      </text>
    </>
  );
}

/* ───────────────────────── widok „wezel” ───────────────────────── */

const STAGES = [
  "Limfa przynosi bakterie z tkanek",
  "Komórki żerne pochłaniają bakterie",
  "Limfocyty mnożą się, węzeł rośnie",
  "Oczyszczona limfa płynie dalej",
];

/** Zarys węzła (kształt fasoli) z wnęką po prawej; środek w (0, 0). */
const BEAN =
  "M-175 -6 C-176 -112 -52 -128 52 -112 C140 -98 186 -66 182 -30 C180 -10 150 -12 142 0 C150 12 180 10 182 30 C186 66 140 98 52 112 C-52 128 -176 112 -175 6 Z";

// grudki chłonne przy brzegu (limfocyty) i miejsca komórek żernych w środku
const FOLLICLES: P[] = [[-122, -52], [-58, -82], [12, -82], [-126, 48], [-58, 80], [12, 82]];
const MACRO: P[] = [[-36, 0], [42, -30], [52, 34]];

function Limfocyt({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <circle r={6.2} fill="rgba(111,205,230,0.2)" stroke={C_CELL} strokeWidth={1.6} />
      <circle r={4} fill={C_CELL} opacity={0.75} />
    </g>
  );
}

/** Komórka żerna – większa, o nieregularnym brzegu; w środku pochłonięte bakterie. */
function Zerna({ x, y, zjedzone }: { x: number; y: number; zjedzone: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-24 -4 C-26 -20 -8 -26 4 -22 C18 -26 28 -12 24 0 C30 12 18 26 4 22 C-10 28 -28 16 -24 -4 Z" fill="rgba(111,205,230,0.12)" stroke={C_CELL} strokeWidth={2.4} />
      <ellipse cx={-8} cy={-6} rx={8} ry={6} fill={C_CELL} opacity={0.55} />
      {Array.from({ length: zjedzone }, (_, i) => (
        <circle key={i} cx={6 + (i % 2) * 8} cy={4 + Math.floor(i / 2) * 8} r={3.4} fill={C_GERM} opacity={0.65} />
      ))}
    </g>
  );
}

function Wezel({ W, etap, t, flow }: { W: number; etap: number; t: number; flow: boolean }) {
  const cx = W / 2 - 10;
  const cy = 330;
  const grow = etap >= 2 ? 1.12 : 1;
  const k = etap >= 2 ? 12 : 7; // limfocytów w grudce
  const germsIn = etap === 0;
  const germsAfferent = etap <= 1;

  // naczynia doprowadzające (od lewej krawędzi do brzegu węzła) i odprowadzające (z wnęki w prawo)
  const left = 12;
  const aff: P[][] = [
    [[left, cy - 150], [cx - 200, cy - 140], [cx - 150 * grow, cy - 84 * grow]],
    [[left, cy], [cx - 240, cy], [cx - 174 * grow, cy]],
    [[left, cy + 150], [cx - 200, cy + 140], [cx - 150 * grow, cy + 84 * grow]],
  ];
  const eff: P[] = [[cx + 142 * grow, cy], [cx + 210, cy + 6], [W - 12, cy + 6]];

  const seedPos = (i: number, j: number, n: number): P => {
    const a = (j / n) * Math.PI * 2 + i;
    const rr = j % 3 === 0 ? 4 : 14 + (j % 2) * 6;
    return [Math.cos(a) * rr, Math.sin(a) * rr];
  };

  const tube = (pts: P[], key: string) => (
    <g key={key}>
      <polyline points={poly(pts)} fill="none" stroke={C_LYMPH} strokeOpacity={0.22} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={poly(pts)} fill="none" stroke={C_LYMPH} strokeOpacity={0.7} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );

  return (
    <>
      <text x={18} y={44} fontSize={F + 1} fontWeight={700} fill={B.text} fontFamily={FONT} pointerEvents="none">
        {`${etap + 1}. ${STAGES[etap]}`}
      </text>
      <text x={18} y={74} fontSize={F - 1} fill={B.muted} fontFamily={FONT} pointerEvents="none">
        węzeł chłonny w przekroju (schemat)
      </text>

      <SvgPart id="naczynia-doprowadzajace" anchor={[left + 40, cy - 150]}>
        {aff.map((p, i) => tube(p, `a${i}`))}
        {/* zastawki – limfa płynie tylko w stronę węzła */}
        {aff.map((p, i) => {
          const [x, y] = along(p, 70);
          return <path key={`z${i}`} d={`M${x - 6} ${y - 9} L${x + 4} ${y} L${x - 6} ${y + 9}`} fill="none" stroke={C_LYMPH} strokeWidth={2.4} strokeLinecap="round" />;
        })}
        {germsAfferent &&
          !flow &&
          aff.map((p, i) => (
            <g key={`g${i}`}>
              {[0.35, 0.62].map((f) => {
                const [x, y] = along(p, lengthOf(p) * f);
                return <Germ key={f} x={x} y={y} s={0.62} />;
              })}
            </g>
          ))}
      </SvgPart>

      <SvgPart id="naczynie-odprowadzajace" anchor={[W - 52, cy - 34]}>
        {tube(eff, "e")}
        {etap === 3 && !flow && [0.3, 0.6, 0.85].map((f) => {
          const [x, y] = along(eff, lengthOf(eff) * f);
          return <Antibody key={f} x={x} y={y - 2} s={0.8} rot={90} />;
        })}
      </SvgPart>

      {flow && aff.map((p, i) => <FlowDots key={`fa${i}`} pts={p} t={t + i * 0.5} gap={46} speed={40} render={(x, y, j) => (germsAfferent && j % 2 === 0 ? <Germ x={x} y={y} s={0.6} /> : <circle cx={x} cy={y} r={3.6} fill={C_LYMPH} />)} />)}
      {flow && <FlowDots pts={eff} t={t} gap={46} speed={40} render={(x, y, j) => (etap === 3 && j % 2 === 0 ? <Antibody x={x} y={y} s={0.8} rot={90} /> : <circle cx={x} cy={y} r={3.6} fill={C_LYMPH} />)} />}

      <g transform={`translate(${cx} ${cy}) scale(${grow})`} style={{ transition: "transform 0.6s ease" }}>
        <path d={BEAN} fill="#17262a" stroke={C_LYMPH} strokeWidth={3} />

        <SvgPart id="limfocyty" anchor={[-58, -82]}>
          {FOLLICLES.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r={etap >= 2 ? 30 : 25} fill="rgba(111,205,230,0.08)" stroke={C_CELL} strokeOpacity={0.35} strokeWidth={1.4} />
              {Array.from({ length: k }, (_, j) => {
                const [px, py] = seedPos(i, j, k);
                return <Limfocyt key={j} x={px} y={py} />;
              })}
              {etap >= 2 && <Antibody x={30} y={-14} s={0.85} rot={(i * 47) % 360} />}
            </g>
          ))}
        </SvgPart>

        <SvgPart id="komorki-zerne" anchor={[42, -30]}>
          {MACRO.map(([x, y], i) => (
            <Zerna key={i} x={x} y={y} zjedzone={etap === 0 ? 0 : etap === 1 ? 3 : 1} />
          ))}
        </SvgPart>

        {germsIn && [[-150, -40], [-158, 22], [-118, -4]].map(([x, y], i) => <Germ key={i} x={x!} y={y!} s={0.62} />)}
        {etap === 1 && [[-142, 10], [-96, -20]].map(([x, y], i) => <Germ key={i} x={x!} y={y!} s={0.62} />)}
      </g>

      {/* podpisy przy rysunku */}
      <g fontFamily={FONT} fontSize={F - 1} fill={B.muted} pointerEvents="none" stroke={HALO} strokeWidth={5} paintOrder="stroke">
        <text x={left} y={cy - 172}>z tkanek</text>
        <text x={W - 12} y={cy + 46} textAnchor="end">
          dalej, do krwi
        </text>
      </g>

      {/* legenda */}
      <g fontFamily={FONT} fontSize={F - 1} fill={B.muted} pointerEvents="none">
        <Germ x={30} y={H - 64} s={0.7} />
        <text x={48} y={H - 56}>bakteria</text>
        <Limfocyt x={168} y={H - 64} />
        <text x={184} y={H - 56}>limfocyt</text>
        <Antibody x={30} y={H - 26} s={0.85} />
        <text x={48} y={H - 18}>przeciwciało</text>
        <circle cx={198} cy={H - 26} r={4} fill={C_LYMPH} />
        <text x={210} y={H - 18}>limfa</text>
      </g>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function UkladLimfatyczny() {
  const scene = useScene();
  const widok = String(useSceneValue("widok", "cialo"));
  const etapIn = Number(useSceneValue<number>("etap", 0));
  const przeplyw = !!useSceneValue("przeplyw", false);
  const { ref, W } = useSceneWidth<SVGSVGElement>();
  const visible = useVisible(ref);

  useSyncOnSelect((id) => (CIALO_PARTS.has(id) ? { widok: "cialo" } : WEZEL_PARTS.has(id) ? { widok: "wezel" } : null));
  const sel = scene.active ?? scene.focus;
  const wezel = sel && WEZEL_PARTS.has(sel) ? true : sel && CIALO_PARTS.has(sel) ? false : widok === "wezel";
  const etap = clamp(Math.round(Number.isFinite(etapIn) ? etapIn : 0), 0, 3);

  const flow = przeplyw && scene.motion > 0;
  const t = useFlowClock(flow && visible);

  const opis = wezel
    ? `Węzeł chłonny w przekroju. Etap ${etap + 1}: ${STAGES[etap]}.`
    : "Układ limfatyczny: naczynia limfatyczne z całego ciała, węzły chłonne szyjne, pachowe, pachwinowe i w jamie brzusznej, migdałki, grasica i śledziona. Limfa wraca do krwi przez duże żyły przy sercu.";

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {wezel ? <Wezel W={W} etap={etap} t={t} flow={flow} /> : <Cialo W={W} t={t} flow={flow} />}
    </SvgStage>
  );
}
