/**
 * Oddziaływania między gatunkami (2D, SVG): para organizmów z lekcji i bilans korzyści i strat (+ / – / 0).
 *
 * Sześć par (jak w lekcji „Sąsiedzi w ekosystemie”):
 *   konkurencja     – lis i myszołów polują na te same norniki            (– / –),
 *   drapieżnictwo   – wilk i jeleń                                       (+ / –),
 *   roślinożerność  – gąsienica bielinka i kapusta                      (+ / –),
 *   pasożytnictwo   – kleszcz i pies                                     (+ / –),
 *   mutualizm       – pszczoła i kwiat jabłoni                          (+ / +),
 *   komensalizm     – remora i rekin                                     (+ / 0).
 * Strzałka między kartami pokazuje, co przechodzi od jednego organizmu do drugiego (pokarm, krew, nektar,
 * zapylenie, transport). Na dole – zasada znaku minus: grupa antagonistyczna (jest co najmniej jeden –)
 * i nieantagonistyczna (bez minusa) z zaznaczonym bieżącym oddziaływaniem.
 * Dla drapieżnictwa zamiast grup – przebieg liczebności jeleni i wilków w czasie według uproszczonego
 * modelu Lotki–Volterry (tylko dwa gatunki, stałe współczynniki, liczby umowne): dx/dt = a·x – b·x·y,
 * dy/dt = d·x·y – g·y; a = 0,55, g = 0,75 na rok, równowaga 500 jeleni i 40 wilków, start: 290 jeleni,
 * 45 wilków. Cykl trwa ok. 10 lat, szczyt liczebności wilków wypada ok. 2 lata po szczycie jeleni.
 *
 * Elementy (id → YAML `parts`): organizm-a, organizm-b, znaki, przeplyw, grupy, wykres.
 * Stan (`state` / `controls` / `params`):
 *   para      ("drapieznictwo") – "konkurencja" | "drapieznictwo" | "roslinozernosc" | "pasozytnictwo" |
 *                                 "mutualizm" | "komensalizm" (wybór też przyciskami u góry sceny),
 *   pary      ("")              – które pary pokazać w przyciskach u góry, np. "konkurencja,drapieznictwo"
 *                                 (pusto = wszystkie),
 *   ukryj     (false)           – zakrywa znaki, nazwę i grupę (powtórka); przycisk „Pokaż bilans” odsłania,
 *   czas      (30)              – lata od początku obserwacji na wykresie drapieżnik–ofiara (0…30),
 *   odtwarzaj (false)           – wykres rysuje się rok po roku (przycisk w scenie: start / pauza / dalej).
 */
import { useEffect, useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, useAutoplay, useStageAspect } from "./svg-wspolne";

type PairId = "konkurencja" | "drapieznictwo" | "roslinozernosc" | "pasozytnictwo" | "mutualizm" | "komensalizm";
type Sign = "+" | "–" | "0";

interface Org {
  name: string;
  glyph: string;
  sign: Sign;
  note: string[];
}
interface Pair {
  label: string;
  a: Org;
  b: Org;
  /** strzałki: od kogo do kogo i co przechodzi (R = wspólny zasób) */
  flows: { from: "a" | "b" | "r"; to: "a" | "b"; label: string }[];
  resource?: { glyph: string; name: string };
  antagonistic: boolean;
}

const ORDER: PairId[] = ["konkurencja", "drapieznictwo", "roslinozernosc", "pasozytnictwo", "mutualizm", "komensalizm"];

const PAIRS: Record<PairId, Pair> = {
  konkurencja: {
    label: "konkurencja",
    a: { name: "lis", glyph: "🦊", sign: "–", note: ["mniej norników", "dla siebie"] },
    b: { name: "myszołów", glyph: "🦅", sign: "–", note: ["mniej norników", "dla siebie"] },
    flows: [
      { from: "r", to: "a", label: "pokarm" },
      { from: "r", to: "b", label: "pokarm" },
    ],
    resource: { glyph: "🐭", name: "norniki" },
    antagonistic: true,
  },
  drapieznictwo: {
    label: "drapieżnictwo",
    a: { name: "wilk", glyph: "🐺", sign: "+", note: ["zdobywa", "pokarm"] },
    b: { name: "jeleń", glyph: "🦌", sign: "–", note: ["ginie", "zjedzony"] },
    flows: [{ from: "b", to: "a", label: "pokarm" }],
    antagonistic: true,
  },
  roslinozernosc: {
    label: "roślinożerność",
    a: { name: "gąsienica bielinka", glyph: "🐛", sign: "+", note: ["zjada liście"] },
    b: { name: "kapusta", glyph: "🥬", sign: "–", note: ["traci liście"] },
    flows: [{ from: "b", to: "a", label: "pokarm" }],
    antagonistic: true,
  },
  pasozytnictwo: {
    label: "pasożytnictwo",
    a: { name: "kleszcz", glyph: "kleszcz", sign: "+", note: ["pije krew,", "nie zabija"] },
    b: { name: "pies", glyph: "🐕", sign: "–", note: ["traci krew,", "może zachorować"] },
    flows: [{ from: "b", to: "a", label: "krew" }],
    antagonistic: true,
  },
  mutualizm: {
    label: "mutualizm",
    a: { name: "pszczoła", glyph: "🐝", sign: "+", note: ["nektar i pyłek", "na pokarm"] },
    b: { name: "kwiat jabłoni", glyph: "🌸", sign: "+", note: ["zapylenie,", "potem nasiona"] },
    flows: [
      { from: "b", to: "a", label: "nektar, pyłek" },
      { from: "a", to: "b", label: "zapylenie" },
    ],
    antagonistic: false,
  },
  komensalizm: {
    label: "komensalizm",
    a: { name: "remora", glyph: "🐟", sign: "+", note: ["transport", "i resztki jedzenia"] },
    b: { name: "rekin", glyph: "🦈", sign: "0", note: ["ani zysku,", "ani szkody"] },
    flows: [{ from: "b", to: "a", label: "transport, resztki" }],
    antagonistic: false,
  },
};

const GROUPS: { anta: boolean; title: string; sub: string; rows: [PairId, string][] }[] = [
  {
    anta: true,
    title: "antagonistyczne",
    sub: "co najmniej jeden –",
    rows: [
      ["roslinozernosc", "+/–"],
      ["drapieznictwo", "+/–"],
      ["pasozytnictwo", "+/–"],
      ["konkurencja", "–/–"],
    ],
  },
  {
    anta: false,
    title: "nieantagonistyczne",
    sub: "bez minusa",
    rows: [
      ["mutualizm", "+/+"],
      ["komensalizm", "+/0"],
    ],
  },
];

const SIGN_COL: Record<Sign, string> = { "+": B.mint, "–": B.pink, "0": B.muted };
const C_PREY = B.sun;
const C_PRED = B.violet;

/* ───────────────────────── model drapieżnik–ofiara ───────────────────────── */

const LV_T = 30;
function lotkaVolterra() {
  const a = 0.55;
  const g = 0.75;
  const b = a / 40;
  const d = g / 500;
  const f = (x: number, y: number) => [a * x - b * x * y, d * x * y - g * y] as const;
  let x = 290;
  let y = 45;
  const dt = 0.01;
  const pts: { t: number; x: number; y: number }[] = [];
  const n = Math.round(LV_T / dt);
  for (let i = 0; i <= n; i++) {
    if (i % 10 === 0) pts.push({ t: i * dt, x, y });
    const k1 = f(x, y);
    const k2 = f(x + (dt / 2) * k1[0], y + (dt / 2) * k1[1]);
    const k3 = f(x + (dt / 2) * k2[0], y + (dt / 2) * k2[1]);
    const k4 = f(x + dt * k3[0], y + dt * k3[1]);
    x += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    y += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
  }
  // pierwsze szczyty: jeleni i (po nim) wilków
  const peak = (key: "x" | "y", after: number) => {
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i]!;
      if (p.t > after && p[key] >= pts[i - 1]![key] && p[key] > pts[i + 1]![key]) return p;
    }
    return pts[0]!;
  };
  const px = peak("x", 0);
  const py = peak("y", px.t);
  return { pts, px, py };
}

/* ───────────────────────── rysunki ───────────────────────── */

function Tick({ x, y, r }: { x: number; y: number; r: number }) {
  const k = r / 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {[-1, 1].map((side) =>
        [-12, -4, 4, 12].map((dy, i) => (
          <path key={`${side}${i}`} d={`M${side * 8} ${dy} q${side * 12} ${-4 + i * 2} ${side * 20} ${4 + i * 4}`} fill="none" stroke="#5a3a2c" strokeWidth={3} strokeLinecap="round" />
        )),
      )}
      <ellipse cx={0} cy={4} rx={13} ry={17} fill="#7a3f2e" stroke="#3b1f17" strokeWidth={2} />
      <ellipse cx={0} cy={-2} rx={8} ry={8} fill="#4a271c" />
      <ellipse cx={0} cy={-17} rx={5} ry={5} fill="#3b1f17" />
    </g>
  );
}

function Glyph({ g, x, y, size }: { g: string; x: number; y: number; size: number }) {
  if (g === "kleszcz") return <Tick x={x} y={y - size * 0.32} r={size * 0.5} />;
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} pointerEvents="none">
      {g}
    </text>
  );
}

function Arrow({ x1, x2, y, color, label, fs, below }: { x1: number; x2: number; y: number; color: string; label: string; fs: number; below?: boolean }) {
  const dir = Math.sign(x2 - x1) || 1;
  const head = 12;
  return (
    <g pointerEvents="none">
      <line x1={x1} x2={x2 - dir * head} y1={y} y2={y} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <path d={`M${x2} ${y} l${-dir * head * 1.4} ${-head * 0.75} v${head * 1.5} Z`} fill={color} />
      <text x={(x1 + x2) / 2} y={below ? y + fs + 6 : y - 10} textAnchor="middle" fontSize={fs} fill={color} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

function Btn({ x, y, w, h, label, onClick, fs, active }: { x: number; y: number; w: number; h: number; label: string; onClick: () => void; fs: number; active?: boolean }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={B.accent} fillOpacity={active ? 0.16 : 0.06} stroke={active ? B.accent : B.line} strokeWidth={active ? 2.2 : 1.5} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={B.accent} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function OddzialywaniaMiedzygatunkowe() {
  const scene = useScene();
  const rawPara = useSceneValue<string>("para", "drapieznictwo");
  const para: PairId = (ORDER as string[]).includes(rawPara) ? (rawPara as PairId) : "drapieznictwo";
  const rawPary = String(useSceneValue<string>("pary", "") ?? "");
  const hide = !!useSceneValue("ukryj", false);
  const czas = clamp(Number(useSceneValue<number>("czas", LV_T)), 0, LV_T);
  const playing = useAutoplay("odtwarzaj", "czas", czas, { min: 0, max: LV_T, inc: 0.5, ms: 90 });
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;

  // ograniczenie ruchu: bez rysowania krok po kroku – od razu cały przebieg
  useEffect(() => {
    if (scene.motion === 0 && playing) {
      scene.setValue("czas", LV_T);
      scene.setValue("odtwarzaj", false);
    }
  }, [scene.motion, playing]); // eslint-disable-line react-hooks/exhaustive-deps

  const chips = useMemo(() => {
    const want = rawPary
      .split(",")
      .map((s) => s.trim())
      .filter((s): s is PairId => (ORDER as string[]).includes(s));
    const list = want.length ? ORDER.filter((id) => want.includes(id)) : ORDER;
    return list.includes(para) ? list : [...list, para];
  }, [rawPary, para]);

  const lv = useMemo(lotkaVolterra, []);
  const P = PAIRS[para];
  const predator = para === "drapieznictwo";

  const L = wide
    ? {
        vb: "0 0 960 540",
        chipY: 12,
        chipH: 52,
        chipGlyph: 26,
        cardA: { x: 30, y: 80, w: 290, h: 214 },
        cardB: { x: 640, y: 80, w: 290, h: 214 },
        glyph: 70,
        glyphY: 84,
        nameY: 128,
        noteY: 162,
        name: 22,
        note: 18,
        badgeR: 25,
        mid: { x1: 336, x2: 624, title: 150, group: 178, arrow: 232, arrow2: 266 },
        bottom: { y: 318, h: 206 },
        fs: 18,
      }
    : {
        vb: "0 0 600 600",
        chipY: 4,
        chipH: 52,
        chipGlyph: 26,
        cardA: { x: 12, y: 64, w: 280, h: 186 },
        cardB: { x: 308, y: 64, w: 280, h: 186 },
        glyph: 52,
        glyphY: 64,
        nameY: 100,
        noteY: 130,
        name: 24,
        note: 22,
        badgeR: 23,
        mid: { x1: 120, x2: 480, title: 288, group: 316, arrow: 354, arrow2: 390 },
        bottom: { y: 404, h: 194 },
        fs: 22,
      };

  /* ───── przyciski z parami ───── */
  const gap = wide ? 10 : 6;
  const chipW = Math.min(wide ? 148 : 140, (600 * (wide ? 1.6 : 1) - (wide ? 60 : 20) - gap * (chips.length - 1)) / chips.length);
  const chipsW = chips.length * chipW + gap * (chips.length - 1);
  const chipX0 = ((wide ? 960 : 600) - chipsW) / 2;

  const card = (c: { x: number; y: number; w: number; h: number }, o: Org, id: "organizm-a" | "organizm-b") => (
    <SvgPart id={id} anchor={[c.x + 26, c.y + 26]}>
      <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={18} fill={B.panel} stroke={B.line} />
      <Glyph g={o.glyph} x={c.x + c.w / 2} y={c.y + L.glyphY} size={L.glyph} />
      <text x={c.x + c.w / 2} y={c.y + L.nameY} textAnchor="middle" fontSize={L.name} fontWeight={700} fill={B.text} fontFamily={FONT}>
        {o.name}
      </text>
      {!hide &&
        o.note.map((ln, i) => (
          <text key={i} x={c.x + c.w / 2} y={c.y + L.noteY + i * (L.note + 6)} textAnchor="middle" fontSize={L.note} fill={B.muted} fontFamily={FONT}>
            {ln}
          </text>
        ))}
    </SvgPart>
  );

  const badge = (c: { x: number; y: number; w: number }, o: Org) => {
    const r = L.badgeR;
    const cx = c.x + c.w - r - 10;
    const cy = c.y + r + 10;
    return hide ? (
      <g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={B.muted} strokeWidth={2} strokeDasharray="5 5" />
        <text x={cx} y={cy + 11} textAnchor="middle" fontSize={30} fontWeight={700} fill={B.muted} fontFamily={FONT}>
          ?
        </text>
      </g>
    ) : (
      <g>
        <circle cx={cx} cy={cy} r={r} fill={SIGN_COL[o.sign]} fillOpacity={0.18} stroke={SIGN_COL[o.sign]} strokeWidth={2.5} />
        <text x={cx} y={cy + 13} textAnchor="middle" fontSize={36} fontWeight={800} fill={SIGN_COL[o.sign]} fontFamily={FONT}>
          {o.sign}
        </text>
      </g>
    );
  };

  /* ───── strzałki: co przechodzi między organizmami ───── */
  const ax = wide ? L.cardA.x + L.cardA.w : L.cardA.x + L.cardA.w / 2;
  const bx = wide ? L.cardB.x : L.cardB.x + L.cardB.w / 2;
  const flowArrows = () => {
    const m = L.mid;
    const left = wide ? m.x1 : ax - 10;
    const right = wide ? m.x2 : bx + 10;
    if (P.resource) {
      const cx = (left + right) / 2;
      const gy = m.arrow + (wide ? 34 : 8);
      return (
        <g>
          <Glyph g={P.resource.glyph} x={cx} y={gy + 6} size={wide ? 40 : 34} />
          <text x={cx} y={gy + 34} textAnchor="middle" fontSize={L.fs - 2} fill={B.text} fontFamily={FONT}>
            {P.resource.name}
          </text>
          <Arrow x1={cx - 32} x2={left} y={gy - 8} color={B.text} label={P.flows[0]!.label} fs={L.fs - (wide ? 2 : 0)} />
          <Arrow x1={cx + 32} x2={right} y={gy - 8} color={B.text} label={P.flows[1]!.label} fs={L.fs - (wide ? 2 : 0)} />
        </g>
      );
    }
    return (
      <g>
        {P.flows.map((f, i) => {
          const y = i === 0 ? m.arrow : m.arrow2;
          const fromX = f.from === "a" ? left : right;
          const toX = f.to === "a" ? left : right;
          return <Arrow key={i} x1={fromX} x2={toX} y={y} color={B.text} label={f.label} fs={L.fs - (wide ? 1 : 0)} below={wide && i === 1} />;
        })}
      </g>
    );
  };

  /* ───── wykres drapieżnik–ofiara ───── */
  const chart = () => {
    const bt = L.bottom;
    const C = wide
      ? { x0: 86, x1: 800, y0: bt.y + 62, y1: bt.y + bt.h - 34 }
      : { x0: 70, x1: 520, y0: bt.y + 74, y1: bt.y + bt.h - 34 };
    const X = (t: number) => C.x0 + (t / LV_T) * (C.x1 - C.x0);
    const Yx = (v: number) => C.y1 - (v / 1000) * (C.y1 - C.y0);
    const Yy = (v: number) => C.y1 - (v / 80) * (C.y1 - C.y0);
    const shown = lv.pts.filter((p) => p.t <= czas + 1e-9);
    const dx = shown.map((p, i) => `${i ? "L" : "M"}${X(p.t).toFixed(1)} ${Yx(p.x).toFixed(1)}`).join("");
    const dy = shown.map((p, i) => `${i ? "L" : "M"}${X(p.t).toFixed(1)} ${Yy(p.y).toFixed(1)}`).join("");
    const last = shown[shown.length - 1] ?? lv.pts[0]!;
    const label = playing ? "Pauza" : czas >= LV_T - 1e-9 ? "Od nowa" : czas > 0 ? "Dalej" : "Odtwarzaj";
    const toggle = () => {
      if (playing) {
        scene.setValue("odtwarzaj", false);
        return;
      }
      if (czas >= LV_T - 1e-9) scene.setValue("czas", 0);
      scene.setValue("odtwarzaj", true);
    };
    const showPeaks = czas >= lv.py.t;
    return (
      <SvgPart id="wykres" anchor={[C.x0 + 18, C.y0 + 14]}>
        <rect x={14} y={bt.y} width={(wide ? 960 : 600) - 28} height={bt.h} rx={16} fill={B.panel} stroke={B.line} />
        {/* legenda */}
        <g fontFamily={FONT} fontSize={L.fs}>
          <line x1={34} x2={62} y1={bt.y + 30} y2={bt.y + 30} stroke={C_PREY} strokeWidth={3.5} />
          <text x={70} y={bt.y + 36} fill={C_PREY} fontWeight={700}>
            jelenie
          </text>
          <line x1={wide ? 170 : 170} x2={wide ? 198 : 198} y1={bt.y + 30} y2={bt.y + 30} stroke={C_PRED} strokeWidth={3.5} />
          <text x={wide ? 206 : 206} y={bt.y + 36} fill={C_PRED} fontWeight={700}>
            wilki
          </text>
          {wide && (
            <text x={300} y={bt.y + 36} fill={B.muted}>
              rok {Math.round(czas)}: {Math.round(last.x / 10) * 10} jeleni, {Math.round(last.y)} wilków
            </text>
          )}
          {!wide && (
            <text x={34} y={bt.y + 64} fill={B.muted} fontSize={L.fs - 1}>
              rok {Math.round(czas)}: {Math.round(last.x / 10) * 10} jeleni, {Math.round(last.y)} wilków
            </text>
          )}
        </g>
        <Btn x={wide ? 780 : 420} y={bt.y + 10} w={wide ? 156 : 160} h={wide ? 44 : 50} label={label} onClick={toggle} fs={L.fs} active={playing} />
        {/* osie */}
        <g fontFamily={FONT} fontSize={L.fs - (wide ? 2 : 1)}>
          {[0, 500, 1000].map((v) => (
            <g key={v}>
              <line x1={C.x0} x2={C.x1} y1={Yx(v)} y2={Yx(v)} stroke={B.line} />
              <text x={C.x0 - 8} y={Yx(v) + 6} textAnchor="end" fill={C_PREY}>
                {v}
              </text>
            </g>
          ))}
          {[0, 40, 80].map((v) => (
            <text key={v} x={C.x1 + 8} y={Yy(v) + 6} fill={C_PRED}>
              {v}
            </text>
          ))}
          {[0, 10, 20, 30].map((t) => (
            <text key={t} x={X(t)} y={C.y1 + 24} textAnchor="middle" fill={B.muted}>
              {t === 30 ? (wide ? "30 lat" : "30") : t}
            </text>
          ))}
        </g>
        {showPeaks && (
          <g pointerEvents="none">
            <line x1={X(lv.px.t)} x2={X(lv.px.t)} y1={Yx(lv.px.x)} y2={C.y1} stroke={C_PREY} strokeDasharray="3 5" strokeWidth={1.6} />
            <line x1={X(lv.py.t)} x2={X(lv.py.t)} y1={Yy(lv.py.y)} y2={C.y1} stroke={C_PRED} strokeDasharray="3 5" strokeWidth={1.6} />
          </g>
        )}
        <path d={dx} fill="none" stroke={C_PREY} strokeWidth={3.5} strokeLinejoin="round" pointerEvents="none" />
        <path d={dy} fill="none" stroke={C_PRED} strokeWidth={3.5} strokeLinejoin="round" pointerEvents="none" />
        <circle cx={X(last.t)} cy={Yx(last.x)} r={6} fill={C_PREY} />
        <circle cx={X(last.t)} cy={Yy(last.y)} r={6} fill={C_PRED} />
      </SvgPart>
    );
  };

  /* ───── zasada znaku minus ───── */
  const groups = () => {
    const bt = L.bottom;
    const W = wide ? 960 : 600;
    const bw = (W - 28 - 14) / 2;
    const G = wide ? { t: 36, s: 62, r0: 98, dr: 30 } : { t: 32, s: 58, r0: 88, dr: 27 };
    return (
      <SvgPart id="grupy" anchor={[W - 40, bt.y + 22]}>
        {GROUPS.map((g, gi) => {
          const x = 14 + gi * (bw + 14);
          const here = !hide && g.anta === P.antagonistic;
          return (
            <g key={g.title} fontFamily={FONT}>
              <rect x={x} y={bt.y} width={bw} height={bt.h} rx={16} fill={here ? "rgba(200,242,87,0.06)" : B.panel} stroke={here ? B.accent : B.line} strokeWidth={here ? 2 : 1} />
              <text x={x + 18} y={bt.y + G.t} fontSize={L.name} fontWeight={700} fill={B.text}>
                {g.title}
              </text>
              <text x={x + 18} y={bt.y + G.s} fontSize={L.fs - 1} fill={B.muted}>
                {g.sub}
              </text>
              {g.rows.map(([id, sig], i) => {
                const cur = !hide && id === para;
                const y = bt.y + G.r0 + i * G.dr;
                return (
                  <g key={id}>
                    {cur && <circle cx={x + 24} cy={y - L.fs * 0.35} r={6} fill={B.accent} />}
                    <text x={x + 38} y={y} fontSize={L.fs} fontWeight={cur ? 700 : 400} fill={cur ? B.accent : B.text}>
                      {PAIRS[id].label}
                    </text>
                    <text x={x + bw - 18} y={y} textAnchor="end" fontSize={L.fs} fontWeight={700} fill={cur ? B.accent : B.muted}>
                      {sig}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </SvgPart>
    );
  };

  const reveal = () => scene.setValue("ukryj", false);

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={
        hide
          ? `${P.a.name} i ${P.b.name}: jaki to rodzaj oddziaływania?`
          : `${P.a.name} i ${P.b.name}: ${P.label} (${P.a.sign}/${P.b.sign}), oddziaływanie ${P.antagonistic ? "antagonistyczne" : "nieantagonistyczne"}.`
      }
    >
      {/* wybór pary */}
      {chips.map((id, i) => {
        const pr = PAIRS[id];
        const x = chipX0 + i * (chipW + gap);
        const on = id === para;
        return (
          <g
            key={id}
            role="button"
            tabIndex={0}
            aria-label={`${pr.a.name} i ${pr.b.name}`}
            aria-pressed={on}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              if (!on) scene.setValue("para", id);
            }}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && !on) {
                e.preventDefault();
                scene.setValue("para", id);
              }
            }}
          >
            <rect x={x} y={L.chipY} width={chipW} height={L.chipH} rx={L.chipH / 2} fill={on ? "rgba(200,242,87,0.12)" : B.panel} stroke={on ? B.accent : B.line} strokeWidth={on ? 2.2 : 1.2} />
            <Glyph g={pr.a.glyph} x={x + chipW / 2 - L.chipGlyph * 0.68} y={L.chipY + L.chipH / 2 + L.chipGlyph * 0.36} size={L.chipGlyph} />
            <Glyph g={pr.b.glyph} x={x + chipW / 2 + L.chipGlyph * 0.68} y={L.chipY + L.chipH / 2 + L.chipGlyph * 0.36} size={L.chipGlyph} />
          </g>
        );
      })}

      {card(L.cardA, P.a, "organizm-a")}
      {card(L.cardB, P.b, "organizm-b")}

      <SvgPart id="znaki" anchor={[L.cardA.x + L.cardA.w - 36, L.cardA.y + 82]}>
        {badge(L.cardA, P.a)}
        {badge(L.cardB, P.b)}
      </SvgPart>

      {/* nazwa oddziaływania */}
      <g fontFamily={FONT}>
        <text x={wide ? 480 : 300} y={L.mid.title} textAnchor="middle" fontSize={wide ? 28 : 30} fontWeight={800} fill={hide ? B.muted : B.accent}>
          {hide ? "" : P.label}
        </text>
        {!hide && (
          <text x={wide ? 480 : 300} y={L.mid.group} textAnchor="middle" fontSize={L.fs} fill={B.muted}>
            {P.a.sign}/{P.b.sign} · {P.antagonistic ? "antagonistyczne" : "nieantagonistyczne"}
          </text>
        )}
      </g>

      <SvgPart id="przeplyw" anchor={[wide ? 480 : 300, L.mid.arrow + (P.resource ? 70 : 34)]}>
        {flowArrows()}
      </SvgPart>

      {predator ? chart() : groups()}

      {hide && (
        <Btn
          x={(wide ? 960 : 600) / 2 - (wide ? 110 : 120)}
          y={L.mid.title - (wide ? 30 : 32)}
          w={wide ? 220 : 240}
          h={wide ? 44 : 48}
          label="Pokaż bilans"
          onClick={reveal}
          fs={L.fs + 1}
          active
        />
      )}
    </SvgStage>
  );
}
