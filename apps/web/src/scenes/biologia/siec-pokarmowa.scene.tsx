/**
 * Struktura troficzna ekosystemu (2D, SVG) – trzy widoki jednej sceny (lekcja t-ii-2):
 *
 * 1. `kaskada` – kaskada troficzna po usunięciu (albo powrocie) gatunku kluczowego. Dwa ekosystemy z lekcji:
 *    las wodorostów (wydry morskie → jeżowce → brunatnice; las daje schronienie rybom, krabom i ślimakom)
 *    oraz Yellowstone (wilki → jelenie wapiti → wierzby i osiki; z zarośli korzystają bobry i ptaki śpiewające).
 *    Słupki = liczebność względna (umowna); zmienia się poziom po poziomie, od góry (efekt domina).
 *    Strzałka biegnie od pokarmu do tego, kto go zjada (jak w lekcji: trawa → mysz → lis).
 * 2. `siec` – ubogi łańcuch (tundra: rośliny → lemingi → lisy polarne i sowy śnieżne) kontra rozbudowana
 *    sieć (las liściasty: trawy, krzewy → myszy, norniki, zające, chrząszcze → lisy, puszczyki, myszołowy,
 *    łasice). Choroba dziesiątkuje gryzonie (lemingi / myszy). Model: drapieżnik = 0,15 + 0,85 · średnia
 *    liczebność jego ofiar; inny roślinożerca (norniki) przejmuje część roli myszy.
 * 3. `piramida` – piramida energii łąki: 10 000 kJ u producentów, na każdy kolejny poziom przechodzi
 *    `procent` energii (domyślnie 10%), reszta ucieka jako ciepło (i trafia do destruentów).
 *    Szerokości stopni w skali logarytmicznej (każdy stopień niżej = tyle samo razy więcej energii).
 *
 * Elementy (id → YAML `parts`):
 *   kaskada:  drapieznik, roslinozerca, producent, zalezne, strzalki
 *   siec:     drapiezniki, roslinozercy, producenci, zaleznosci
 *   piramida: poziom-0 … poziom-5, cieplo
 * Stan (`state` / `controls` / `params`):
 *   widok      ("kaskada") – "kaskada" | "siec" | "piramida",
 *   ekosystem  ("kelp")    – "kelp" | "yellowstone" (widok kaskada),
 *   kluczowy   (true)      – gatunek kluczowy obecny (przycisk w scenie przełącza),
 *   siec       ("lancuch") – "lancuch" | "siec" (widok siec),
 *   choroba    (false)     – choroba dziesiątkuje gryzonie (przycisk w scenie przełącza),
 *   procent    (10)        – jaka część energii przechodzi na kolejny poziom (5…20),
 *   energia    (10000)     – energia producentów w kJ.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, useStageAspect } from "./svg-wspolne";

const C_PROD = B.mint;
const C_HERB = B.sun;
const C_PRED = B.pink;
const C_DEP = B.cyan;

/* ───────────────────────── liczby po polsku ───────────────────────── */

function num(x: number) {
  let v: number;
  if (x >= 100) v = Math.round(x);
  else if (x >= 10) v = Math.round(x * 10) / 10;
  else v = Number(x.toPrecision(2));
  const [int, frac] = v.toString().split(".");
  const grouped = int!.length > 3 ? int!.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : int!;
  return frac ? `${grouped},${frac}` : grouped;
}

/* ───────────────────────── przycisk w scenie ───────────────────────── */

function Button({ x, y, w, label, onClick, fs }: { x: number; y: number; w: number; label: string; onClick: () => void; fs: number }) {
  return (
    <g
      role="button"
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <rect x={x} y={y} width={w} height={48} rx={24} fill={B.accent} fillOpacity={0.14} stroke={B.accent} strokeWidth={1.8} />
      <text x={x + w / 2} y={y + 31} textAnchor="middle" fontSize={fs} fontWeight={700} fill={B.accent} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/** słupek liczebności: szary ślad = stan wyjściowy, kolor = teraz; zmiana płynie z opóźnieniem (domino) */
function Bar({ x, y, w, h, v, ref0, color, delay, anim }: { x: number; y: number; w: number; h: number; v: number; ref0: number; color: string; delay: number; anim: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="rgba(255,255,255,0.06)" />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={h / 2}
        fill={color}
        opacity={0.9}
        style={{
          transform: `scaleX(${clamp(v, 0, 1.25) / 1.25})`,
          transformBox: "fill-box",
          transformOrigin: "left center",
          transition: anim ? `transform 0.8s ease ${delay}s` : undefined,
        }}
      />
      <line x1={x + (w * ref0) / 1.25} x2={x + (w * ref0) / 1.25} y1={y - 5} y2={y + h + 5} stroke={B.text} strokeWidth={2} opacity={0.6} />
    </g>
  );
}

/* ───────────────────────── rysunki gatunków ───────────────────────── */

function Glyph({ kind, x, y, r }: { kind: string; x: number; y: number; r: number }) {
  const emoji: Record<string, string> = { wydra: "🦦", wilk: "🐺", jelen: "🦌", bobr: "🦫", ryba: "🐟" };
  const ring = <circle cx={x} cy={y} r={r} fill="rgba(255,255,255,0.05)" stroke={B.line} strokeWidth={1.5} />;
  if (emoji[kind])
    return (
      <g>
        {ring}
        <text x={x} y={y + r * 0.36} textAnchor="middle" fontSize={r * 1.05}>
          {emoji[kind]}
        </text>
      </g>
    );
  if (kind === "jezowiec")
    return (
      <g>
        {ring}
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return <line key={i} x1={x + Math.cos(a) * r * 0.3} y1={y + Math.sin(a) * r * 0.3} x2={x + Math.cos(a) * r * 0.78} y2={y + Math.sin(a) * r * 0.78} stroke="#b59cf0" strokeWidth={2.2} strokeLinecap="round" />;
        })}
        <circle cx={x} cy={y} r={r * 0.36} fill="#6a4fb0" stroke="#b59cf0" strokeWidth={1.5} />
      </g>
    );
  if (kind === "kelp")
    return (
      <g>
        {ring}
        {[-0.35, 0, 0.35].map((dx, i) => (
          <path
            key={i}
            d={`M${x + dx * r} ${y + r * 0.7} q${r * 0.25} ${-r * 0.35} 0 ${-r * 0.7} t0 ${-r * 0.6}`}
            fill="none"
            stroke="#b39445"
            strokeWidth={r * 0.16}
            strokeLinecap="round"
          />
        ))}
      </g>
    );
  if (kind === "wierzba")
    return (
      <g>
        {ring}
        <rect x={x - r * 0.08} y={y} width={r * 0.16} height={r * 0.62} fill="#8a6a45" />
        <ellipse cx={x} cy={y - r * 0.12} rx={r * 0.56} ry={r * 0.46} fill="#4fa877" />
      </g>
    );
  return ring;
}

/* ───────────────────────── 1. kaskada troficzna ───────────────────────── */

interface Row {
  id: "drapieznik" | "roslinozerca" | "producent" | "zalezne";
  name: string;
  role: string;
  glyph: string;
  glyph2?: string;
  on: number;
  off: number;
  color: string;
}

const ECO: Record<"kelp" | "yellowstone", { title: string; key: string; rows: Row[] }> = {
  kelp: {
    title: "las wodorostów",
    key: "wydry",
    rows: [
      { id: "drapieznik", name: "wydry morskie", role: "drapieżnik – gatunek kluczowy", glyph: "wydra", on: 1, off: 0, color: C_PRED },
      { id: "roslinozerca", name: "jeżowce", role: "roślinożercy", glyph: "jezowiec", on: 0.3, off: 1.2, color: C_HERB },
      { id: "producent", name: "brunatnice (kelp)", role: "producenci", glyph: "kelp", on: 1, off: 0.08, color: C_PROD },
      { id: "zalezne", name: "ryby, kraby, ślimaki", role: "las daje im schronienie i pokarm", glyph: "ryba", on: 1, off: 0.2, color: C_DEP },
    ],
  },
  yellowstone: {
    title: "Yellowstone",
    key: "wilki",
    rows: [
      { id: "drapieznik", name: "wilki", role: "drapieżnik – gatunek kluczowy", glyph: "wilk", on: 1, off: 0, color: C_PRED },
      { id: "roslinozerca", name: "jelenie wapiti", role: "roślinożercy", glyph: "jelen", on: 0.65, off: 1.1, color: C_HERB },
      { id: "producent", name: "wierzby i osiki", role: "producenci nad rzekami", glyph: "wierzba", on: 1, off: 0.15, color: C_PROD },
      { id: "zalezne", name: "bobry i ptaki śpiewające", role: "zarośla: pokarm, budulec, gniazda", glyph: "bobr", on: 1, off: 0.1, color: C_DEP },
    ],
  },
};

function Kaskada({ wide, anim, fsBtn }: { wide: boolean; anim: boolean; fsBtn: number }) {
  const scene = useScene();
  const eco = useSceneValue<string>("ekosystem", "kelp") === "yellowstone" ? "yellowstone" : "kelp";
  const on = !!useSceneValue("kluczowy", true);
  const E = ECO[eco];
  const rowH = wide ? 118 : 128;
  const top = wide ? 34 : 82;
  const gx = wide ? 60 : 52;
  const gr = wide ? 34 : 34;
  const tx = wide ? 112 : 102;
  const barX = tx;
  const barW = wide ? 500 : 470;
  const nameFs = wide ? 25 : 27;
  const roleFs = wide ? 21 : 24;
  const ry = (i: number) => top + i * rowH;
  const btnLabel = on ? `Usuń ${E.key}` : `Przywróć ${E.key}`;
  const toggle = () => scene.setValue("kluczowy", !on);

  return (
    <g>
      {/* nagłówek */}
      {wide ? (
        <g fontFamily={FONT}>
          <text x={680} y={64} fontSize={27} fontWeight={700} fill={B.text}>
            {E.title}
          </text>
          <text x={680} y={98} fontSize={21} fill={B.muted}>
            {on ? `${E.key} są w ekosystemie` : `${E.key} usunięte`}
          </text>
          <Button x={680} y={124} w={250} label={btnLabel} onClick={toggle} fs={fsBtn} />
          <text x={680} y={232} fontSize={20} fill={B.muted}>
            <tspan x={680}>strzałka: od pokarmu</tspan>
            <tspan x={680} dy={26}>do tego, kto go zjada</tspan>
          </text>
          <text x={680} y={316} fontSize={20} fill={B.muted}>
            <tspan x={680}>słupek: liczebność</tspan>
            <tspan x={680} dy={26}>(umowna), kreska –</tspan>
            <tspan x={680} dy={26}>stan z gatunkiem</tspan>
            <tspan x={680} dy={26}>kluczowym</tspan>
          </text>
        </g>
      ) : (
        <g fontFamily={FONT}>
          <text x={24} y={44} fontSize={28} fontWeight={700} fill={B.text}>
            {E.title}
          </text>
          <Button x={330} y={12} w={250} label={btnLabel} onClick={toggle} fs={fsBtn} />
        </g>
      )}

      {/* strzałki: pokarm → zjadający */}
      <SvgPart id="strzalki" anchor={[gx - 26, ry(1) - 14]}>
        {[
          [2, 1],
          [1, 0],
        ].map(([from, to]) => {
          const y1 = ry(from!) + 42 - gr - 6;
          const y2 = ry(to!) + 42 + gr + 6;
          const dead = !on && to === 0;
          return (
            <g key={`${from}-${to}`} opacity={dead ? 0.25 : 0.9}>
              <line x1={gx} x2={gx} y1={y1} y2={y2 + 8} stroke={B.text} strokeWidth={2.5} strokeDasharray={dead ? "5 5" : undefined} />
              <path d={`M${gx - 8} ${y2 + 12} L${gx} ${y2} L${gx + 8} ${y2 + 12}`} fill="none" stroke={B.text} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        {/* zależność „mieszkańców” od producentów – nie pokarmowa strzałka, tylko łącznik */}
        <line x1={gx} x2={gx} y1={ry(2) + 42 + gr + 6} y2={ry(3) + 42 - gr - 6} stroke={C_DEP} strokeWidth={2} strokeDasharray="3 5" opacity={0.8} />
      </SvgPart>

      {E.rows.map((r, i) => {
        const v = on ? r.on : r.off;
        const y = ry(i);
        const diff = on ? 0 : r.off - r.on;
        const sub =
          r.id === "roslinozerca" && eco === "yellowstone"
            ? on
              ? "roślinożercy · unikają dolin rzek"
              : "roślinożercy · pasą się nad rzekami"
            : r.role;
        return (
          <SvgPart key={r.id} id={r.id} anchor={[gx + gr * 0.8, ry(i) + 42 - gr * 0.8]}>
            <Glyph kind={r.glyph} x={gx} y={y + 42} r={gr} />
            <text x={tx} y={y + 30} fontSize={nameFs} fontWeight={700} fill={B.text} fontFamily={FONT}>
              {r.name}
            </text>
            {diff !== 0 && (
              <text x={barX + barW} y={y + 30} textAnchor="end" fontSize={nameFs - 2} fontWeight={700} fill={r.color} fontFamily={FONT}>
                {r.off <= 0.001 ? "brak" : diff > 0 ? "▲ więcej" : "▼ mniej"}
              </text>
            )}
            <text x={tx} y={y + 58} fontSize={roleFs} fill={B.muted} fontFamily={FONT}>
              {sub}
            </text>
            <Bar x={barX} y={y + 74} w={barW} h={18} v={v} ref0={r.on} color={r.color} delay={i * 0.75} anim={anim} />
          </SvgPart>
        );
      })}
    </g>
  );
}

/* ───────────────────────── 2. łańcuch kontra sieć ───────────────────────── */

interface Node {
  name: string;
  victim?: boolean;
  /** odporność na chorobę ofiary: inny roślinożerca przejmuje część jego roli */
  boost?: number;
}
const WEBS = {
  lancuch: {
    title: "ubogi łańcuch: tundra",
    victim: "lemingi",
    prod: [{ name: "rośliny tundry" }] as Node[],
    herb: [{ name: "lemingi", victim: true }] as Node[],
    pred: [{ name: "lisy polarne" }, { name: "sowy śnieżne" }] as Node[],
    /** [skąd, dokąd]: p = producent, h = roślinożerca, d = drapieżnik */
    eats: [
      ["p0", "h0"],
      ["h0", "d0"],
      ["h0", "d1"],
    ],
  },
  siec: {
    title: "rozbudowana sieć: las liściasty",
    victim: "myszy",
    prod: [{ name: "trawy i zioła" }, { name: "borówki, jeżyny" }] as Node[],
    herb: [{ name: "myszy", victim: true }, { name: "norniki", boost: 1.1 }, { name: "zające" }, { name: "chrząszcze" }] as Node[],
    pred: [{ name: "lisy" }, { name: "puszczyki" }, { name: "myszołowy" }, { name: "łasice" }] as Node[],
    eats: [
      ["p0", "h0"],
      ["p0", "h1"],
      ["p0", "h2"],
      ["p1", "h2"],
      ["p1", "h3"],
      ["p0", "h3"],
      ["h0", "d0"],
      ["h1", "d0"],
      ["h2", "d0"],
      ["h3", "d0"],
      ["p1", "d0"],
      ["h0", "d1"],
      ["h1", "d1"],
      ["h3", "d1"],
      ["h0", "d2"],
      ["h1", "d2"],
      ["h2", "d2"],
      ["h0", "d3"],
      ["h1", "d3"],
    ],
  },
} as const;

function Siec({ wide, anim, fsBtn }: { wide: boolean; anim: boolean; fsBtn: number }) {
  const scene = useScene();
  const kind = useSceneValue<string>("siec", "lancuch") === "siec" ? "siec" : "lancuch";
  const sick = !!useSceneValue("choroba", false);
  const Wb = WEBS[kind];

  // liczebności (1 = stan wyjściowy)
  const val: Record<string, number> = {};
  Wb.prod.forEach((_, i) => (val[`p${i}`] = 1));
  Wb.herb.forEach((n, i) => (val[`h${i}`] = sick ? (n.victim ? 0.1 : (n.boost ?? 1)) : 1));
  Wb.pred.forEach((_, i) => {
    const prey = Wb.eats.filter(([, to]) => to === `d${i}`).map(([from]) => val[from]!);
    const food = prey.reduce((a, b) => a + b, 0) / Math.max(1, prey.length);
    val[`d${i}`] = sick ? Math.min(1, 0.15 + 0.85 * food) : 1;
  });

  const area = wide ? { x0: 20, x1: 650 } : { x0: 6, x1: 594 };
  const rowsY = wide ? { d: 40, h: 210, p: 380 } : { d: 92, h: 250, p: 408 };
  const nh = wide ? 84 : 82;
  const nodeFs = wide ? 23 : 23;
  const place = (n: number, i: number) => {
    const gap = wide ? 14 : 8;
    const w = Math.min(wide ? 200 : 270, (area.x1 - area.x0 - gap * (n - 1)) / n);
    const total = n * w + (n - 1) * gap;
    const x = (area.x0 + area.x1) / 2 - total / 2 + i * (w + gap);
    return { x, w };
  };
  const pos = (key: string) => {
    const t = key[0] as "p" | "h" | "d";
    const i = Number(key.slice(1));
    const list = t === "p" ? Wb.prod : t === "h" ? Wb.herb : Wb.pred;
    const { x, w } = place(list.length, i);
    return { x, w, y: rowsY[t], cx: x + w / 2 };
  };

  const worst = Wb.pred.reduce((m, _, i) => Math.min(m, val[`d${i}`]!), 1);
  const status = !sick
    ? ["Każdy drapieżnik ma tyle pokarmu, ile", "potrzebuje. Kliknij przycisk choroby."]
    : worst < 0.5
      ? ["Lisy polarne i sowy śnieżne nie mają", "innego pokarmu – ich liczebność się załamuje."]
      : ["Drapieżniki przełączają się na inne ofiary,", "norniki przejmują część roli myszy."];

  const nodes = (t: "p" | "h" | "d", list: readonly Node[], color: string) =>
    list.map((n, i) => {
      const key = `${t}${i}`;
      const p = pos(key);
      const v = val[key]!;
      return (
        <g key={key}>
          <rect x={p.x} y={p.y} width={p.w} height={nh} rx={14} fill="#11122a" stroke={n.victim && sick ? B.accent : B.line} strokeWidth={n.victim && sick ? 2.5 : 1.5} />
          <text x={p.cx} y={p.y + 34} textAnchor="middle" fontSize={nodeFs} fontWeight={700} fill={B.text} fontFamily={FONT}>
            {n.name}
          </text>
          <Bar x={p.x + 14} y={p.y + 52} w={p.w - 28} h={14} v={v} ref0={1} color={color} delay={t === "d" ? 0.8 : 0} anim={anim} />
        </g>
      );
    });

  return (
    <g>
      {wide ? (
        <g fontFamily={FONT}>
          <text x={680} y={58} fontSize={24} fontWeight={700} fill={B.text}>
            <tspan x={680}>{kind === "lancuch" ? "ubogi łańcuch:" : "rozbudowana sieć:"}</tspan>
            <tspan x={680} dy={32}>{kind === "lancuch" ? "tundra" : "las liściasty"}</tspan>
          </text>
          <Button x={680} y={124} w={256} label={sick ? `Wylecz ${Wb.victim}` : `Choroba: ${Wb.victim}`} onClick={() => scene.setValue("choroba", !sick)} fs={fsBtn} />
          <text x={680} y={226} fontSize={20} fill={B.muted}>
            {wrap(status.join(" "), 24).map((l, i) => (
              <tspan key={i} x={680} dy={i ? 27 : 0}>
                {l}
              </tspan>
            ))}
          </text>
        </g>
      ) : (
        <g fontFamily={FONT}>
          <text x={20} y={44} fontSize={25} fontWeight={700} fill={B.text}>
            {kind === "lancuch" ? "tundra" : "las liściasty"}
          </text>
          <Button x={290} y={12} w={292} label={sick ? `Wylecz ${Wb.victim}` : `Choroba: ${Wb.victim}`} onClick={() => scene.setValue("choroba", !sick)} fs={fsBtn} />
          <text x={300} y={542} textAnchor="middle" fontSize={24} fill={B.muted}>
            {status.map((l, i) => (
              <tspan key={i} x={300} dy={i ? 32 : 0}>
                {l}
              </tspan>
            ))}
          </text>
        </g>
      )}

      <SvgPart id="zaleznosci" anchor={[pos("h0").cx + 20, (rowsY.h + nh + rowsY.p) / 2]}>
        {Wb.eats.map(([from, to]) => {
          const a = pos(from);
          const b = pos(to);
          const x1 = a.cx + (b.cx - a.cx) * 0.12;
          const x2 = b.cx - (b.cx - a.cx) * 0.12;
          const y1 = a.y;
          const y2 = b.y + nh;
          const weak = val[from]! < 0.5;
          const ang = Math.atan2(y2 - y1, x2 - x1);
          const hx = (s: number) => x2 - Math.cos(ang + s) * 12;
          const hy = (s: number) => y2 - Math.sin(ang + s) * 12;
          return (
            <g key={`${from}-${to}`} opacity={weak ? 0.22 : 0.6}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={B.text} strokeWidth={1.8} strokeDasharray={weak ? "4 5" : undefined} />
              <path d={`M${hx(0.45)} ${hy(0.45)} L${x2} ${y2} L${hx(-0.45)} ${hy(-0.45)}`} fill="none" stroke={B.text} strokeWidth={1.8} />
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="drapiezniki" anchor={[pos(`d${Wb.pred.length - 1}`).x + pos(`d${Wb.pred.length - 1}`).w - 6, rowsY.d - 4]}>
        {nodes("d", Wb.pred, C_PRED)}
      </SvgPart>
      <SvgPart id="roslinozercy" anchor={[pos(`h${Wb.herb.length - 1}`).x + pos(`h${Wb.herb.length - 1}`).w - 6, rowsY.h - 4]}>
        {nodes("h", Wb.herb, C_HERB)}
      </SvgPart>
      <SvgPart id="producenci" anchor={[pos(`p${Wb.prod.length - 1}`).x + pos(`p${Wb.prod.length - 1}`).w - 6, rowsY.p - 4]}>
        {nodes("p", Wb.prod, C_PROD)}
      </SvgPart>
    </g>
  );
}

/** łamanie tekstu na linie o długości ≤ n znaków */
function wrap(s: string, n: number) {
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if ((cur + " " + w).trim().length > n && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out;
}

/* ───────────────────────── 3. piramida energii ───────────────────────── */

const LEVELS = [
  { id: "poziom-0", name: "producenci", ex: "trawy i zioła", color: C_PROD },
  { id: "poziom-1", name: "konsumenci I rz.", ex: "owady roślinożerne", color: C_HERB },
  { id: "poziom-2", name: "konsumenci II rz.", ex: "żaby", color: C_PRED },
  { id: "poziom-3", name: "konsumenci III rz.", ex: "zaskrońce", color: C_PRED },
  { id: "poziom-4", name: "konsumenci IV rz.", ex: "myszołów, bocian", color: C_PRED },
  { id: "poziom-5", name: "kolejny poziom?", ex: "za mało energii", color: B.dim },
] as const;

function Piramida({ wide, anim }: { wide: boolean; anim: boolean }) {
  const proc = clamp(Number(useSceneValue<number>("procent", 10)), 1, 50);
  const E0 = Math.max(1, Number(useSceneValue<number>("energia", 10000)));
  const k = proc / 100;
  const L = wide
    ? { W: 960, head: 40, top: 66, rowH: 76, barH: 54, nameX: 30, cx: 520, wMax: 320, wMin: 34, valX: 930, fs: 22, big: 25 }
    : { W: 600, head: 34, top: 58, rowH: 91, barH: 58, nameX: 14, cx: 348, wMax: 150, wMin: 20, valX: 590, fs: 24, big: 26 };
  const lo = -2;
  const hi = Math.log10(E0);
  const width = (e: number) => L.wMin + (L.wMax - L.wMin) * clamp((Math.log10(Math.max(e, 1e-9)) - lo) / (hi - lo), 0, 1);
  const n = LEVELS.length;
  const rowY = (i: number) => L.top + (n - 1 - i) * L.rowH;

  return (
    <g fontFamily={FONT}>
      <text x={L.nameX} y={L.head} fontSize={L.big} fontWeight={700} fill={B.text}>
        piramida energii łąki
      </text>
      <text x={L.valX} y={L.head} textAnchor="end" fontSize={L.big} fontWeight={700} fill={B.accent}>
        w górę: {num(proc)}%
      </text>

      {LEVELS.map((lv, i) => {
        const e = E0 * Math.pow(k, i);
        const w = width(e);
        const y = rowY(i);
        const ghost = i === n - 1;
        return (
          <SvgPart key={lv.id} id={lv.id} anchor={[L.cx + w / 2 + 4, y + 8]}>
            <rect
              x={L.cx - w / 2}
              y={y + (L.rowH - L.barH) / 2}
              width={w}
              height={L.barH}
              rx={10}
              fill={lv.color}
              fillOpacity={ghost ? 0.08 : 0.85}
              stroke={ghost ? B.dim : "none"}
              strokeDasharray={ghost ? "6 5" : undefined}
              strokeWidth={1.5}
              style={{ transition: anim ? "x 0.6s ease, width 0.6s ease" : undefined }}
            />
            <text x={L.nameX} y={y + L.rowH / 2 - 4} fontSize={L.fs} fontWeight={700} fill={ghost ? B.dim : B.text}>
              {lv.name}
            </text>
            <text x={L.nameX} y={y + L.rowH / 2 + 24} fontSize={L.fs - 1} fill={B.muted}>
              {lv.ex}
            </text>
            <text x={L.valX} y={y + L.rowH / 2 + (ghost ? 8 : -4)} textAnchor="end" fontSize={L.big} fontWeight={700} fill={ghost ? B.dim : lv.color}>
              {ghost ? `ok. ${num(e)} kJ` : `${num(e)} kJ`}
            </text>
          </SvgPart>
        );
      })}

      {/* to, co nie przechodzi wyżej: ciepło z oddychania komórkowego i martwa materia dla destruentów */}
      <SvgPart id="cieplo" anchor={[L.valX - 6, rowY(1) + L.rowH / 2 + 4]}>
        {LEVELS.slice(0, n - 1).map((lv, i) => {
          const e = E0 * Math.pow(k, i);
          const y = rowY(i);
          return (
            <text key={lv.id} x={L.valX} y={y + L.rowH / 2 + 24} textAnchor="end" fontSize={L.fs - 1} fill={B.muted}>
              −{num(e * (1 - k))} ciepło
            </text>
          );
        })}
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function SiecPokarmowa() {
  const scene = useScene();
  const view = useSceneValue<string>("widok", "kaskada");
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.3;
  const anim = scene.motion > 0;
  const vb = wide ? "0 0 960 540" : view === "piramida" ? "0 0 600 610" : "0 0 600 600";
  const label =
    view === "piramida"
      ? "Piramida energii łąki: na każdy kolejny poziom troficzny przechodzi część energii, reszta ucieka jako ciepło."
      : view === "siec"
        ? "Porównanie ubogiego łańcucha pokarmowego i rozbudowanej sieci pokarmowej po chorobie jednego gatunku gryzoni."
        : "Kaskada troficzna: zmiana liczebności kolejnych poziomów po usunięciu lub powrocie gatunku kluczowego.";

  return (
    <SvgStage ref={ref} viewBox={vb} role="img" aria-label={label}>
      {view === "piramida" ? (
        <Piramida wide={wide} anim={anim} />
      ) : view === "siec" ? (
        <Siec wide={wide} anim={anim} fsBtn={wide ? 22 : 24} />
      ) : (
        <Kaskada wide={wide} anim={anim} fsBtn={wide ? 22 : 24} />
      )}
    </SvgStage>
  );
}
